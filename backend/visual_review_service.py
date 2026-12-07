import json
import logging
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from threading import Lock, RLock
from typing import Any

import pymupdf as fitz

from .database import db_connect, utc_now

logger = logging.getLogger(__name__)
_executor = ThreadPoolExecutor(max_workers=1, thread_name_prefix="docintel-visual")
_engine: Any = None
_engine_lock = RLock()
_running: set[tuple[str, int]] = set()


def _get_engine() -> Any:
    global _engine
    if _engine is None:
        with _engine_lock:
            if _engine is None:
                from paddleocr import PaddleOCRVL

                _engine = PaddleOCRVL(
                    pipeline_version="v1.6",
                    device="cpu",
                    use_doc_orientation_classify=False,
                    use_doc_unwarping=False,
                    use_chart_recognition=True,
                    use_seal_recognition=False,
                    use_queues=False,
                )
    return _engine


def _result_json(result: Any) -> dict[str, Any]:
    payload = result.json
    if isinstance(payload, str):
        payload = json.loads(payload)
    return payload.get("res", payload) if isinstance(payload, dict) else {}


def _write_markdown_note(markdown_path: str, page_number: int, blocks: list[dict[str, str]]) -> None:
    path = Path(markdown_path).resolve()
    if not path.is_file():
        return
    marker = f"<!-- docintel-visual-review-page-{page_number} -->"
    lines = [marker, "", "### Local visual model output · unverified", ""]
    for block in blocks:
        lines.append(f"**{block['type']}**")
        lines.extend(f"> {line}" for line in block["text"].splitlines())
        lines.append("")
    lines.append("> Verify all extracted content against the original PDF page before using it.")
    note = "\n".join(lines).rstrip() + "\n"
    markdown = path.read_text(encoding="utf-8")
    marker_index = markdown.find(marker)
    if marker_index >= 0:
        next_page = markdown.find("\n---\n\n## PDF page ", marker_index)
        markdown = markdown[:marker_index] + markdown[next_page:] if next_page >= 0 else markdown[:marker_index]
    heading = f"## PDF page {page_number}\n"
    start = markdown.find(heading)
    if start < 0:
        return
    next_page = markdown.find("\n---\n\n## PDF page ", start + len(heading))
    insert_at = next_page if next_page >= 0 else len(markdown)
    markdown = markdown[:insert_at].rstrip() + "\n\n" + note + markdown[insert_at:]
    path.write_text(markdown, encoding="utf-8")


def _review_page(pdf_path: Path, document_id: str, page_number: int) -> None:
    key = (document_id, page_number)
    try:
        with db_connect() as db:
            row = db.execute("SELECT visual_review_json FROM documents WHERE id=?", (document_id,)).fetchone()
            if row is None:
                return
            reviews = json.loads(row["visual_review_json"] or "{}")
            reviews[str(page_number)] = {"status": "processing", "updatedAt": utc_now()}
            db.execute("UPDATE documents SET visual_review_json=? WHERE id=?", (json.dumps(reviews), document_id))
        with fitz.open(pdf_path) as pdf:
            page = pdf.load_page(page_number - 1)
            rect = page.rect
            scale = min(120 / 72, 1800 / max(rect.width, rect.height, 1))
            pixmap = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
            with tempfile.NamedTemporaryFile(prefix="docintel-visual-", suffix=".png", delete=False) as image_file:
                image_path = Path(image_file.name)
            pixmap.save(image_path)
        try:
            with _engine_lock:
                parsed = _result_json(_get_engine().predict(str(image_path), max_new_tokens=512)[0])
        finally:
            image_path.unlink(missing_ok=True)

        blocks = []
        for block in parsed.get("parsing_res_list", []):
            if not isinstance(block, dict):
                continue
            label = str(block.get("block_label", "")).strip()
            content = str(block.get("block_content", "")).strip()
            if content:
                blocks.append({"type": label or "content", "text": content[:3000]})
        entry = {
            "status": "completed",
            "blocks": blocks[:60],
            "note": "Local visual model output. Check the cited source page before relying on it.",
            "updatedAt": utc_now(),
        }
    except Exception as error:
        logger.exception("Local visual review failed for document %s page %s", document_id, page_number)
        entry = {"status": "failed", "error": type(error).__name__, "updatedAt": utc_now()}
    finally:
        with _running_lock:
            _running.discard(key)

    with db_connect() as db:
        row = db.execute("SELECT visual_review_json,markdown_path FROM documents WHERE id=?", (document_id,)).fetchone()
        if row is None:
            return
        try:
            reviews = json.loads(row["visual_review_json"] or "{}")
        except json.JSONDecodeError:
            reviews = {}
        reviews[str(page_number)] = entry
        db.execute("UPDATE documents SET visual_review_json=? WHERE id=?", (json.dumps(reviews), document_id))
        markdown_path = row["markdown_path"]
    if entry["status"] == "completed":
        _write_markdown_note(markdown_path, page_number, entry["blocks"])


_running_lock = Lock()


def enqueue_visual_review(pdf_path: Path, document_id: str, page_number: int) -> bool:
    key = (document_id, page_number)
    with _running_lock:
        if key in _running:
            return False
        _running.add(key)
        _executor.submit(_review_page, pdf_path, document_id, page_number)
    return True
