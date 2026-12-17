import json
import uuid
from datetime import date
from pathlib import Path
from typing import Any

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException

from ..checklist_service import run_checklist_job
from ..database import db_connect, get_checklist_review_payload, get_requirement_workflows, utc_now, workspace_folder
from ..schemas import ChecklistReviewIssueCreate, RequirementReviewCreate, RequirementWorkflowNoteCreate, RequirementWorkflowUpdate
from ..auth_service import current_user, get_job_access, get_workspace_access, require_csrf

router = APIRouter()


@router.post("/api/v1/workspaces/{workspace_id}/checklist", status_code=202)
async def start_checklist(workspace_id: str, background_tasks: BackgroundTasks, user: dict = Depends(require_csrf)) -> dict[str, Any]:
    get_workspace_access(workspace_id, user, write=True)
    workspace_folder(workspace_id)
    with db_connect() as db:
        db.execute("BEGIN IMMEDIATE")
        active_job = db.execute(
            "SELECT id,status FROM jobs WHERE workspace_id=? AND status IN ('queued','processing') ORDER BY created_at DESC LIMIT 1",
            (workspace_id,),
        ).fetchone()
        if active_job is not None:
            return {"jobId": active_job["id"], "status": active_job["status"], "reused": True}
        count = db.execute(
            "SELECT COUNT(*) FROM documents WHERE workspace_id=? AND extraction_status IN ('ready','needs_review')",
            (workspace_id,),
        ).fetchone()[0]
        if count == 0:
            raise HTTPException(status_code=409, detail="Upload and extract at least one PDF first")
        job_id = uuid.uuid4().hex
        now = utc_now()
        db.execute(
            "INSERT INTO jobs (id,workspace_id,status,created_at,updated_at) VALUES (?,?, 'queued',?,?)",
            (job_id, workspace_id, now, now),
        )
    background_tasks.add_task(run_checklist_job, job_id, workspace_id)
    return {"jobId": job_id, "status": "queued", "reused": False}


@router.get("/api/v1/workspaces/{workspace_id}/checklist/active")
async def active_checklist(workspace_id: str, user: dict = Depends(current_user)) -> dict[str, Any] | None:
    get_workspace_access(workspace_id, user)
    workspace_folder(workspace_id)
    with db_connect() as db:
        row = db.execute(
            "SELECT id,status,created_at,updated_at FROM jobs WHERE workspace_id=? AND status IN ('queued','processing') ORDER BY created_at DESC LIMIT 1",
            (workspace_id,),
        ).fetchone()
    if row is None:
        return None
    return {"jobId": row["id"], "status": row["status"], "createdAt": row["created_at"], "updatedAt": row["updated_at"]}


@router.get("/api/v1/jobs/{job_id}")
async def get_job(job_id: str, user: dict = Depends(current_user)) -> dict[str, Any]:
    get_job_access(job_id, user)
    with db_connect() as db:
        row = db.execute("SELECT * FROM jobs WHERE id=?", (job_id,)).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Job not found")
    result = json.loads(row["result_json"]) if row["result_json"] else None
    return {
        "id": row["id"],
        "workspaceId": row["workspace_id"],
        "status": row["status"],
        "checklist": result,
        "checklistPath": Path(row["markdown_path"]).name if row["markdown_path"] else None,
        "workflow": get_requirement_workflows(row["id"], result),
        "review": get_checklist_review_payload(row["id"], result),
        "error": row["error_message"],
        "updatedAt": row["updated_at"],
    }


@router.put("/api/v1/jobs/{job_id}/requirements/{item_id}/workflow")
async def update_requirement_workflow(
    job_id: str, item_id: str, body: RequirementWorkflowUpdate, user: dict = Depends(require_csrf)
) -> dict[str, Any]:
    get_job_access(job_id, user, write=True)
    deadline = body.deadline.strip()
    if deadline:
        try:
            date.fromisoformat(deadline)
        except ValueError as error:
            raise HTTPException(status_code=422, detail="Deadline must be a valid ISO date") from error
    with db_connect() as db:
        job = db.execute("SELECT status,result_json FROM jobs WHERE id=?", (job_id,)).fetchone()
        if job is None:
            raise HTTPException(status_code=404, detail="Checklist job not found")
        if job["status"] not in {"completed", "superseded"} or not job["result_json"]:
            raise HTTPException(status_code=409, detail="Checklist is not ready for review")
        checklist = json.loads(job["result_json"])
        valid_items = {
            str(item.get("id"))
            for item in checklist.get("items", [])
            if isinstance(item, dict) and item.get("id")
        }
        if item_id not in valid_items:
            raise HTTPException(status_code=404, detail="Requirement not found in this checklist")
        updated_at = utc_now()
        db.execute(
            """INSERT INTO requirement_workflows
            (job_id,item_id,work_status,division,assignee,deadline,note,updated_at)
            VALUES (?,?,?,?,?,?,?,?)
            ON CONFLICT(job_id,item_id) DO UPDATE SET
                work_status=excluded.work_status,
                division=excluded.division,
                assignee=excluded.assignee,
                deadline=excluded.deadline,
                note=excluded.note,
                updated_at=excluded.updated_at""",
            (
                job_id,
                item_id,
                body.workStatus,
                body.division.strip(),
                body.assignee.strip(),
                deadline,
                body.note.strip(),
                updated_at,
            ),
        )
    return {
        "workflow": {
            "workStatus": body.workStatus,
            "division": body.division.strip(),
            "assignee": body.assignee.strip(),
            "deadline": deadline,
            "note": body.note.strip(),
            "updatedAt": updated_at,
        }
    }


@router.post("/api/v1/jobs/{job_id}/requirements/{item_id}/workflow/notes", status_code=201)
async def add_requirement_workflow_note(
    job_id: str, item_id: str, body: RequirementWorkflowNoteCreate, user: dict = Depends(require_csrf)
) -> dict[str, Any]:
    get_job_access(job_id, user, write=True)
    note = body.note.strip()
    if not note:
        raise HTTPException(status_code=422, detail="Note cannot be empty")
    with db_connect() as db:
        job = db.execute("SELECT status,result_json FROM jobs WHERE id=?", (job_id,)).fetchone()
        if job is None:
            raise HTTPException(status_code=404, detail="Checklist job not found")
        if job["status"] not in {"completed", "superseded"} or not job["result_json"]:
            raise HTTPException(status_code=409, detail="Checklist is not ready for review")
        checklist = json.loads(job["result_json"])
        valid_items = {
            str(item.get("id"))
            for item in checklist.get("items", [])
            if isinstance(item, dict) and item.get("id")
        }
        if item_id not in valid_items:
            raise HTTPException(status_code=404, detail="Requirement not found in this checklist")
        updated_at = utc_now()
        db.execute(
            """INSERT INTO requirement_workflows (job_id,item_id,updated_at)
            VALUES (?,?,?) ON CONFLICT(job_id,item_id) DO NOTHING""",
            (job_id, item_id, updated_at),
        )
        cursor = db.execute(
            "INSERT INTO requirement_workflow_notes (job_id,item_id,note,created_at) VALUES (?,?,?,?)",
            (job_id, item_id, note, updated_at),
        )
        note_id = cursor.lastrowid
    return {"note": {"id": note_id, "note": note, "createdAt": updated_at}}


@router.get("/api/v1/workspaces/{workspace_id}/checklist/latest")
async def latest_checklist(workspace_id: str, user: dict = Depends(current_user)) -> dict[str, Any] | None:
    get_workspace_access(workspace_id, user)
    workspace_folder(workspace_id)
    with db_connect() as db:
        row = db.execute(
            "SELECT * FROM jobs WHERE workspace_id=? AND status='completed' ORDER BY updated_at DESC LIMIT 1",
            (workspace_id,),
        ).fetchone()
    if row is None:
        return None
    return {
        "jobId": row["id"],
        "workspaceId": workspace_id,
        "checklist": json.loads(row["result_json"]),
        "checklistPath": Path(row["markdown_path"]).name if row["markdown_path"] else None,
        "workflow": get_requirement_workflows(row["id"], json.loads(row["result_json"])),
        "review": get_checklist_review_payload(row["id"], json.loads(row["result_json"])),
    }


@router.put("/api/v1/jobs/{job_id}/requirements/{item_id}/review")
async def save_requirement_review(job_id: str, item_id: str, body: RequirementReviewCreate, user: dict = Depends(require_csrf)) -> dict[str, Any]:
    get_job_access(job_id, user, write=True)
    comment = body.comment.strip()
    suggested = body.suggestedRequirement.strip() if body.reviewType == "correction_needed" else ""
    duplicate_id = body.duplicateOfItemId.strip()
    if body.reviewType == "correction_needed" and not comment:
        raise HTTPException(status_code=422, detail="Add a note describing the correction")
    with db_connect() as db:
        job = db.execute("SELECT status,result_json FROM jobs WHERE id=?", (job_id,)).fetchone()
        if job is None:
            raise HTTPException(status_code=404, detail="Checklist job not found")
        if job["status"] not in {"completed", "superseded"} or not job["result_json"]:
            raise HTTPException(status_code=409, detail="Checklist is not ready for review")
        checklist = json.loads(job["result_json"])
        items = checklist.get("items", [])
        valid_ids = {str(item.get("id")) for item in items if isinstance(item, dict) and item.get("id")}
        if item_id not in valid_ids:
            raise HTTPException(status_code=404, detail="Requirement not found in this checklist")
        if body.reviewType == "duplicate":
            if not duplicate_id or duplicate_id not in valid_ids or duplicate_id == item_id:
                raise HTTPException(status_code=422, detail="Choose another requirement in this checklist")
        else:
            duplicate_id = ""
        created_at = utc_now()
        cursor = db.execute(
            """INSERT INTO checklist_review_events
               (job_id,item_id,review_type,comment,suggested_requirement,duplicate_of_item_id,created_at)
               VALUES (?,?,?,?,?,?,?)""",
            (job_id, item_id, body.reviewType, comment, suggested, duplicate_id, created_at),
        )
        review = {
            "id": cursor.lastrowid,
            "reviewType": body.reviewType,
            "comment": comment,
            "suggestedRequirement": suggested,
            "duplicateOfItemId": duplicate_id,
            "createdAt": created_at,
        }
    return {"review": review}


@router.post("/api/v1/jobs/{job_id}/review-issues", status_code=201)
async def report_review_issue(job_id: str, body: ChecklistReviewIssueCreate, user: dict = Depends(require_csrf)) -> dict[str, Any]:
    get_job_access(job_id, user, write=True)
    description = body.description.strip()
    if not description:
        raise HTTPException(status_code=422, detail="Add a description of the missing requirement")
    with db_connect() as db:
        job = db.execute("SELECT status,result_json,workspace_id FROM jobs WHERE id=?", (job_id,)).fetchone()
        if job is None:
            raise HTTPException(status_code=404, detail="Checklist job not found")
        if job["status"] not in {"completed", "superseded"} or not job["result_json"]:
            raise HTTPException(status_code=409, detail="Checklist is not ready for review")
        document = db.execute(
            "SELECT original_name,page_count,file_type FROM documents WHERE id=? AND workspace_id=?",
            (body.documentId, job["workspace_id"]),
        ).fetchone()
        if document is None:
            raise HTTPException(status_code=404, detail="Source document not found in this workspace")
        source_locator = body.sourceLocator.strip()
        source_page = body.page
        if document["file_type"] == "pdf":
            if body.page is None or body.page > document["page_count"]:
                raise HTTPException(status_code=422, detail="Choose a valid PDF page number")
            source_locator = ""
        elif not source_locator:
            raise HTTPException(status_code=422, detail="Add a section, table, worksheet, or cell reference")
        else:
            source_page = None
        created_at = utc_now()
        cursor = db.execute(
            """INSERT INTO checklist_review_events
               (job_id,item_id,review_type,comment,source_document_id,source_page,source_locator,created_at)
               VALUES (?,NULL,'missing_requirement',?,?,?,?,?)""",
            (job_id, description, body.documentId, source_page, source_locator, created_at),
        )
        issue = {
            "id": cursor.lastrowid,
            "reviewType": "missing_requirement",
            "comment": description,
            "documentId": body.documentId,
            "document": document["original_name"],
            "page": source_page,
            "sourceLocator": source_locator,
            "createdAt": created_at,
        }
    return {"issue": issue}
