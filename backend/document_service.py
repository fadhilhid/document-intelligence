import json
import logging
import posixpath
import re
import zipfile
from io import BytesIO
from pathlib import Path
from xml.etree import ElementTree as ET

import pymupdf as fitz
from fastapi import HTTPException, UploadFile

from .config import DATA_DIR, MAX_UPLOAD_BYTES, MAX_UPLOAD_MB
from .database import db_connect, slugify
from .ocr_service import recognize_page

logger = logging.getLogger(__name__)
SUPPORTED_TYPES = {"pdf", "docx", "xlsx"}
MAX_ARCHIVE_MEMBERS = 5000
MAX_ARCHIVE_UNPACKED_BYTES = 300 * 1024 * 1024
MAX_ARCHIVE_MEMBER_BYTES = 100 * 1024 * 1024
MAX_SPREADSHEET_CELLS = 100_000


def file_type_from_name(filename: str) -> str:
    file_type = Path(filename).suffix.lower().lstrip(".")
    if file_type not in SUPPORTED_TYPES:
        raise HTTPException(status_code=415, detail="Supported formats: PDF, DOCX, XLSX")
    return file_type


def _validate_archive(path: Path, file_type: str) -> zipfile.ZipFile:
    try:
        archive = zipfile.ZipFile(path)
        entries = archive.infolist()
    except (OSError, zipfile.BadZipFile) as error:
        raise HTTPException(status_code=415, detail=f"{path.name} is not a valid {file_type.upper()} file") from error
    if len(entries) > MAX_ARCHIVE_MEMBERS or len({entry.filename for entry in entries}) != len(entries):
        archive.close()
        raise HTTPException(status_code=415, detail=f"{path.name} contains an invalid Office archive")
    total_size = 0
    for entry in entries:
        if entry.flag_bits & 0x1 or entry.file_size > MAX_ARCHIVE_MEMBER_BYTES:
            archive.close()
            raise HTTPException(status_code=415, detail=f"{path.name} contains an unsupported or oversized archive entry")
        total_size += entry.file_size
        if total_size > MAX_ARCHIVE_UNPACKED_BYTES:
            archive.close()
            raise HTTPException(status_code=413, detail=f"{path.name} expands beyond the Office document limit")
        if entry.file_size > 1024 * 1024 and entry.compress_size and entry.file_size / entry.compress_size > 200:
            archive.close()
            raise HTTPException(status_code=415, detail=f"{path.name} has an unsafe compression ratio")
    names = {entry.filename for entry in entries}
    required = {"[Content_Types].xml", "word/document.xml"} if file_type == "docx" else {"[Content_Types].xml", "xl/workbook.xml"}
    if not required.issubset(names):
        archive.close()
        raise HTTPException(status_code=415, detail=f"{path.name} is not a supported {file_type.upper()} document")
    return archive


def _read_xml(archive: zipfile.ZipFile, member: str, limit: int = MAX_ARCHIVE_MEMBER_BYTES) -> ET.Element:
    info = archive.getinfo(member)
    if info.file_size > limit:
        raise ValueError(f"Office XML part is too large: {member}")
    return ET.fromstring(archive.read(member))


def _xml_text(element: ET.Element, namespace: str) -> str:
    return "".join(node.text or "" for node in element.iter(f"{{{namespace}}}t")).strip()


def extract_docx_to_markdown(source_path: Path, markdown_path: Path) -> dict[str, object]:
    namespace = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
    markdown_path.parent.mkdir(parents=True, exist_ok=True)
    output_lines = [f"# Extracted document: {source_path.name}", "", "Source references use DOCX heading, paragraph, and table row locators. Pagination is not inferred.", ""]
    paragraph_number = 0
    table_number = 0
    current_heading = "Document body"
    with _validate_archive(source_path, "docx") as archive:
        document = _read_xml(archive, "word/document.xml")
        body = document.find(f"{{{namespace}}}body")
        if body is None:
            raise ValueError("DOCX body is missing")
        for block in list(body):
            if block.tag == f"{{{namespace}}}p":
                text = _xml_text(block, namespace)
                if not text:
                    continue
                paragraph_number += 1
                style = block.find(f"{{{namespace}}}pPr/{{{namespace}}}pStyle")
                style_name = style.attrib.get(f"{{{namespace}}}val", "") if style is not None else ""
                if style_name.lower().startswith("heading"):
                    current_heading = text[:300]
                    level_match = re.search(r"(\d+)$", style_name)
                    level = min(int(level_match.group(1)), 6) if level_match else 2
                    output_lines.extend(["#" * max(2, level + 1) + " " + text, ""])
                else:
                    output_lines.extend([f"[DOCX section: {current_heading}; paragraph {paragraph_number}]", text, ""])
            elif block.tag == f"{{{namespace}}}tbl":
                table_number += 1
                rows = block.findall(f"{{{namespace}}}tr")
                for row_number, row in enumerate(rows, start=1):
                    cells = [" ".join(filter(None, (_xml_text(p, namespace) for p in cell.findall(f".//{{{namespace}}}p")))) for cell in row.findall(f"{{{namespace}}}tc")]
                    if any(cells):
                        output_lines.extend([f"[DOCX section: {current_heading}; table {table_number}, row {row_number}]", " | ".join(cells), ""])
    if len(output_lines) <= 4:
        raise ValueError("No readable text was found in this DOCX file")
    markdown_path.write_text("\n".join(output_lines), encoding="utf-8")
    return {"pageCount": 0, "pagesWithoutText": [], "ocrPages": [], "reviewPages": [], "ocrConfidence": {}, "visualPages": []}


def extract_xlsx_to_markdown(source_path: Path, markdown_path: Path) -> dict[str, object]:
    main_ns = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
    rel_ns = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
    package_rel_ns = "http://schemas.openxmlformats.org/package/2006/relationships"
    markdown_path.parent.mkdir(parents=True, exist_ok=True)
    output_lines = [f"# Extracted document: {source_path.name}", "", "Source references use worksheet names and cell addresses. Formula text is preserved; formulas are not recalculated.", ""]
    with _validate_archive(source_path, "xlsx") as archive:
        shared_strings: list[str] = []
        if "xl/sharedStrings.xml" in archive.namelist():
            root = _read_xml(archive, "xl/sharedStrings.xml")
            shared_strings = [_xml_text(item, main_ns) for item in root.findall(f"{{{main_ns}}}si")]
        relationships: dict[str, str] = {}
        if "xl/_rels/workbook.xml.rels" in archive.namelist():
            rel_root = _read_xml(archive, "xl/_rels/workbook.xml.rels")
            for rel in rel_root.findall(f"{{{package_rel_ns}}}Relationship"):
                if rel.attrib.get("TargetMode") == "External":
                    continue
                target = rel.attrib.get("Target", "")
                normalized = posixpath.normpath(posixpath.join("xl", target.lstrip("/"))) if not target.startswith("/") else posixpath.normpath(target.lstrip("/"))
                if normalized.startswith("xl/worksheets/"):
                    relationships[rel.attrib.get("Id", "")] = normalized
        workbook = _read_xml(archive, "xl/workbook.xml")
        sheets = workbook.findall(f".//{{{main_ns}}}sheet")
        cell_count = 0
        for sheet_index, sheet in enumerate(sheets, start=1):
            sheet_name = sheet.attrib.get("name", f"Sheet {sheet_index}")
            target = relationships.get(sheet.attrib.get(f"{{{rel_ns}}}id", ""))
            if not target or target not in archive.namelist():
                output_lines.extend([f"## Sheet {sheet_index}: {sheet_name}", "", "[Worksheet content was not available for text extraction.]", ""])
                continue
            sheet_root = _read_xml(archive, target)
            output_lines.extend([f"## Sheet {sheet_index}: {sheet_name}", ""])
            rows_found = 0
            for row in sheet_root.findall(f".//{{{main_ns}}}sheetData/{{{main_ns}}}row"):
                row_text: list[str] = []
                for cell in row.findall(f"{{{main_ns}}}c"):
                    address = cell.attrib.get("r", "")
                    value_node = cell.find(f"{{{main_ns}}}v")
                    value = value_node.text if value_node is not None and value_node.text else ""
                    if cell.attrib.get("t") == "s" and value:
                        try:
                            value = shared_strings[int(value)]
                        except (ValueError, IndexError):
                            value = "[invalid shared string reference]"
                    elif cell.attrib.get("t") == "inlineStr":
                        inline = cell.find(f"{{{main_ns}}}is")
                        value = _xml_text(inline, main_ns) if inline is not None else ""
                    formula_node = cell.find(f"{{{main_ns}}}f")
                    if formula_node is not None and formula_node.text:
                        value = f"[formula: {formula_node.text}; cached value: {value or 'unavailable'}]"
                    if value:
                        cell_count += 1
                        if cell_count > MAX_SPREADSHEET_CELLS:
                            raise ValueError(f"Workbook exceeds {MAX_SPREADSHEET_CELLS} populated cells")
                        row_text.append(f"{address}: {value}")
                if row_text:
                    rows_found += 1
                    output_lines.extend([f"[XLSX sheet: {sheet_name}; row {row.attrib.get('r', '?')}]", " | ".join(row_text), ""])
            if rows_found == 0:
                output_lines.extend(["[No populated cells were found in this worksheet.]", ""])
    if cell_count == 0:
        raise ValueError("No readable cell values were found in this XLSX file")
    markdown_path.write_text("\n".join(output_lines), encoding="utf-8")
    return {"pageCount": 0, "pagesWithoutText": [], "ocrPages": [], "reviewPages": [], "ocrConfidence": {}, "visualPages": []}


def extract_pdf_to_markdown(pdf_path: Path, markdown_path: Path) -> dict[str, object]:
    pages_without_text: list[int] = []
    ocr_pages: list[int] = []
    review_pages: list[int] = []
    ocr_confidence: dict[str, float] = {}
    visual_pages: list[int] = []
    markdown_path.parent.mkdir(parents=True, exist_ok=True)
    with fitz.open(pdf_path) as pdf:
        page_count = pdf.page_count
        with markdown_path.open("w", encoding="utf-8") as output:
            output.write(f"# Extracted document: {pdf_path.name}\n")
            for page_index, page in enumerate(pdf, start=1):
                text = page.get_text("text", sort=True).strip()
                if page.get_images(full=True):
                    visual_pages.append(page_index)
                output.write(f"\n---\n\n## PDF page {page_index}\n\n")
                if text:
                    output.write(text + "\n")
                else:
                    pages_without_text.append(page_index)
                    try:
                        recognized = recognize_page(page)
                    except Exception as error:
                        logger.exception("OCR failed for %s page %s", pdf_path.name, page_index)
                        recognized = None
                    if recognized and recognized.text:
                        ocr_pages.append(page_index)
                        review_pages.append(page_index)
                        if recognized.confidence is not None:
                            ocr_confidence[str(page_index)] = round(recognized.confidence, 4)
                        confidence_note = (
                            f" Average OCR confidence: {recognized.confidence:.2f}."
                            if recognized.confidence is not None
                            else ""
                        )
                        output.write(
                            "[OCR transcription from the page image. Verify against the original before relying on it."
                            f"{confidence_note}]\n\n"
                            + recognized.text
                            + "\n"
                        )
                    else:
                        review_pages.append(page_index)
                        output.write(
                            "[No selectable text or OCR text was recovered. Review the original page image.]\n"
                        )
    return {
        "pageCount": page_count,
        "pagesWithoutText": pages_without_text,
        "ocrPages": ocr_pages,
        "reviewPages": review_pages,
        "ocrConfidence": ocr_confidence,
        "visualPages": visual_pages,
    }


def safe_source_path(path_value: str) -> Path:
    path = Path(path_value).resolve()
    if not path.is_relative_to(DATA_DIR) or path.suffix.lower() != ".md" or not path.is_file():
        raise ValueError("Stored Markdown path is unavailable")
    return path


async def write_upload(upload: UploadFile, destination: Path) -> int:
    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary = destination.with_suffix(destination.suffix + ".part")
    total = 0
    first_bytes = b""
    try:
        file_type = file_type_from_name(upload.filename or "")
        with temporary.open("wb") as target:
            while chunk := await upload.read(1024 * 1024):
                if not first_bytes:
                    first_bytes = chunk[:8]
                total += len(chunk)
                if total > MAX_UPLOAD_BYTES:
                    raise HTTPException(status_code=413, detail=f"{upload.filename} exceeds {MAX_UPLOAD_MB} MB")
                target.write(chunk)
        if file_type == "pdf" and not first_bytes.startswith(b"%PDF-"):
            raise HTTPException(status_code=415, detail=f"{upload.filename} does not have a valid PDF header")
        if file_type in {"docx", "xlsx"}:
            with _validate_archive(temporary, file_type):
                pass
        temporary.replace(destination)
        return total
    except Exception:
        temporary.unlink(missing_ok=True)
        raise
    finally:
        await upload.close()


def allocate_stored_name(workspace_id: str, base_name: str, reserved_names: set[str] | None = None) -> str:
    slug = slugify(Path(base_name).stem)
    with db_connect() as db:
        existing = db.execute(
            "SELECT stored_name FROM documents WHERE workspace_id=?", (workspace_id,)
        ).fetchall()
    used = {Path(row["stored_name"]).stem for row in existing}
    used.update(Path(name).stem for name in reserved_names or set())
    candidate = slug
    suffix = 2
    while candidate in used:
        candidate = f"{slug}_{suffix}"
        suffix += 1
    return f"{candidate}{Path(base_name).suffix.lower()}"
