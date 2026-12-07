import json
import logging
from pathlib import Path

import pymupdf as fitz
from fastapi import HTTPException, UploadFile

from .config import DATA_DIR, MAX_UPLOAD_BYTES, MAX_UPLOAD_MB
from .database import db_connect, slugify
from .ocr_service import recognize_page

logger = logging.getLogger(__name__)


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
    if not (upload.filename or "").lower().endswith(".pdf"):
        raise HTTPException(status_code=415, detail=f"{upload.filename or 'File'} is not a PDF")

    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary = destination.with_suffix(destination.suffix + ".part")
    total = 0
    first_bytes = b""
    try:
        with temporary.open("wb") as target:
            while chunk := await upload.read(1024 * 1024):
                if not first_bytes:
                    first_bytes = chunk[:8]
                total += len(chunk)
                if total > MAX_UPLOAD_BYTES:
                    raise HTTPException(status_code=413, detail=f"{upload.filename} exceeds {MAX_UPLOAD_MB} MB")
                target.write(chunk)
        if not first_bytes.startswith(b"%PDF-"):
            raise HTTPException(status_code=415, detail=f"{upload.filename} does not have a valid PDF header")
        temporary.replace(destination)
        return total
    except Exception:
        temporary.unlink(missing_ok=True)
        raise
    finally:
        await upload.close()


def allocate_stored_name(workspace_id: str, base_name: str) -> str:
    slug = slugify(Path(base_name).stem)
    with db_connect() as db:
        existing = db.execute(
            "SELECT stored_name FROM documents WHERE workspace_id=?", (workspace_id,)
        ).fetchall()
    used = {Path(row["stored_name"]).stem for row in existing}
    candidate = slug
    suffix = 2
    while candidate in used:
        candidate = f"{slug}_{suffix}"
        suffix += 1
    return f"{candidate}.pdf"
