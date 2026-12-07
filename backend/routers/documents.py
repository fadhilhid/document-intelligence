import json
import uuid
from pathlib import Path
from typing import Any

from fastapi import APIRouter, File, HTTPException, UploadFile
from fastapi.responses import FileResponse
from starlette.concurrency import run_in_threadpool

from ..config import DATA_DIR
from ..database import db_connect, document_payload, get_workspace_payload, utc_now, workspace_folder
from ..document_service import allocate_stored_name, extract_pdf_to_markdown, write_upload

router = APIRouter()


@router.post("/api/v1/workspaces/{workspace_id}/documents", status_code=201)
async def upload_documents(workspace_id: str, files: list[UploadFile] = File(...)) -> dict[str, Any]:
    workspace_folder(workspace_id)
    if not files:
        raise HTTPException(status_code=422, detail="Choose at least one PDF")
    if len(files) > 30:
        raise HTTPException(status_code=413, detail="Upload at most 30 PDFs at a time")

    folder = workspace_folder(workspace_id)
    originals_dir = folder / "originals"
    markdown_dir = folder / "markdown"
    created: list[dict[str, Any]] = []
    failures: list[str] = []
    for upload in files:
        pdf_path: Path | None = None
        markdown_path: Path | None = None
        try:
            document_id = uuid.uuid4().hex
            original_name = Path(upload.filename or "dokumen.pdf").name
            stored_name = allocate_stored_name(workspace_id, original_name)
            pdf_path = originals_dir / stored_name
            markdown_path = markdown_dir / f"{Path(stored_name).stem}.md"
            size_bytes = await write_upload(upload, pdf_path)
            extraction = await run_in_threadpool(extract_pdf_to_markdown, pdf_path, markdown_path)
            extraction_status = "needs_review" if extraction["reviewPages"] else "ready"
        except HTTPException as error:
            failures.append(f"{Path(upload.filename or 'File').name}: {error.detail}")
            continue
        except Exception as error:
            if pdf_path is not None:
                pdf_path.unlink(missing_ok=True)
            if markdown_path is not None:
                markdown_path.unlink(missing_ok=True)
            failures.append(f"{Path(upload.filename or 'File').name}: extraction failed ({type(error).__name__})")
            continue

        created_at = utc_now()
        with db_connect() as db:
            db.execute(
                """INSERT INTO documents
                (id,workspace_id,original_name,stored_name,size_bytes,page_count,pages_without_text,extraction_status,pdf_path,markdown_path,ocr_pages,review_pages,ocr_confidence,visual_pages,created_at)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
                (
                    document_id,
                    workspace_id,
                    original_name,
                    stored_name,
                    size_bytes,
                    extraction["pageCount"],
                    json.dumps(extraction["pagesWithoutText"]),
                    extraction_status,
                    str(pdf_path),
                    str(markdown_path),
                    json.dumps(extraction["ocrPages"]),
                    json.dumps(extraction["reviewPages"]),
                    json.dumps(extraction["ocrConfidence"]),
                    json.dumps(extraction["visualPages"]),
                    created_at,
                ),
            )
        with db_connect() as db:
            row = db.execute("SELECT * FROM documents WHERE id=?", (document_id,)).fetchone()
        created.append(document_payload(row))

    if created:
        with db_connect() as db:
            db.execute(
                "UPDATE jobs SET status='superseded', error_message='Workspace documents changed while this checklist was being generated. Start a new checklist.', updated_at=? WHERE workspace_id=? AND status IN ('queued','processing','completed')",
                (utc_now(), workspace_id),
            )
    if not created and failures:
        raise HTTPException(status_code=422, detail="; ".join(failures))
    return {"documents": created, "errors": failures, "workspace": get_workspace_payload(workspace_id)}


@router.get("/api/v1/workspaces/{workspace_id}/documents/{document_id}/source")
async def get_document_source(workspace_id: str, document_id: str) -> FileResponse:
    with db_connect() as db:
        row = db.execute(
            "SELECT original_name,pdf_path FROM documents WHERE id=? AND workspace_id=?",
            (document_id, workspace_id),
        ).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Document not found")
    path = Path(row["pdf_path"]).resolve()
    if not path.is_relative_to(DATA_DIR) or not path.is_file():
        raise HTTPException(status_code=404, detail="Source PDF is unavailable")
    return FileResponse(path, media_type="application/pdf", filename=row["original_name"], content_disposition_type="inline")


@router.post("/api/v1/workspaces/{workspace_id}/documents/{document_id}/visual-review")
async def request_visual_review(workspace_id: str, document_id: str, page: int) -> dict[str, Any]:
    with db_connect() as db:
        row = db.execute(
            "SELECT pdf_path,page_count,visual_review_json FROM documents WHERE id=? AND workspace_id=?",
            (document_id, workspace_id),
        ).fetchone()
        if row is None:
            raise HTTPException(status_code=404, detail="Document not found")
        if page < 1 or page > row["page_count"]:
            raise HTTPException(status_code=422, detail="Page number is outside this document")
        try:
            reviews = json.loads(row["visual_review_json"] or "{}")
        except json.JSONDecodeError:
            reviews = {}
        state = reviews.get(str(page), {}).get("status")
        if state in {"queued", "processing", "completed"}:
            return {"page": page, "status": state}
        reviews[str(page)] = {"status": "queued", "updatedAt": utc_now()}
        db.execute("UPDATE documents SET visual_review_json=? WHERE id=?", (json.dumps(reviews), document_id))
        pdf_path = Path(row["pdf_path"]).resolve()
    if not pdf_path.is_relative_to(DATA_DIR) or not pdf_path.is_file():
        raise HTTPException(status_code=404, detail="Source PDF is unavailable")
    from ..visual_review_service import enqueue_visual_review

    enqueue_visual_review(pdf_path, document_id, page)
    return {"page": page, "status": "queued"}


@router.get("/api/v1/workspaces/{workspace_id}/documents/{document_id}/visual-review")
async def get_visual_review(workspace_id: str, document_id: str, page: int) -> dict[str, Any]:
    with db_connect() as db:
        row = db.execute(
            "SELECT visual_review_json FROM documents WHERE id=? AND workspace_id=?",
            (document_id, workspace_id),
        ).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Document not found")
    try:
        reviews = json.loads(row["visual_review_json"] or "{}")
    except json.JSONDecodeError:
        reviews = {}
    return {"page": page, **reviews.get(str(page), {"status": "not_started"})}


@router.delete("/api/v1/workspaces/{workspace_id}/documents/{document_id}", status_code=204)
async def delete_document(workspace_id: str, document_id: str) -> None:
    with db_connect() as db:
        row = db.execute(
            "SELECT * FROM documents WHERE id=? AND workspace_id=?", (document_id, workspace_id)
        ).fetchone()
        if row is None:
            raise HTTPException(status_code=404, detail="Document not found")
        db.execute("DELETE FROM documents WHERE id=?", (document_id,))
    for key in ("pdf_path", "markdown_path"):
        path = Path(row[key]).resolve()
        if path.is_relative_to(DATA_DIR):
            path.unlink(missing_ok=True)
    with db_connect() as db:
        db.execute(
            "UPDATE jobs SET status='superseded', error_message='Workspace documents changed while this checklist was being generated. Start a new checklist.', updated_at=? WHERE workspace_id=? AND status IN ('queued','processing','completed')",
            (utc_now(), workspace_id),
        )
