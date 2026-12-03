import json
import uuid
from datetime import date
from pathlib import Path
from typing import Any

from fastapi import APIRouter, BackgroundTasks, HTTPException

from ..checklist_service import run_checklist_job
from ..database import db_connect, get_requirement_workflows, utc_now, workspace_folder
from ..schemas import RequirementWorkflowNoteCreate, RequirementWorkflowUpdate

router = APIRouter()


@router.post("/api/v1/workspaces/{workspace_id}/checklist", status_code=202)
async def start_checklist(workspace_id: str, background_tasks: BackgroundTasks) -> dict[str, str]:
    workspace_folder(workspace_id)
    with db_connect() as db:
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
    return {"jobId": job_id, "status": "queued"}


@router.get("/api/v1/jobs/{job_id}")
async def get_job(job_id: str) -> dict[str, Any]:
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
        "error": row["error_message"],
        "updatedAt": row["updated_at"],
    }


@router.put("/api/v1/jobs/{job_id}/requirements/{item_id}/workflow")
async def update_requirement_workflow(
    job_id: str, item_id: str, body: RequirementWorkflowUpdate
) -> dict[str, Any]:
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
    job_id: str, item_id: str, body: RequirementWorkflowNoteCreate
) -> dict[str, Any]:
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
async def latest_checklist(workspace_id: str) -> dict[str, Any] | None:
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
        "checklist": json.loads(row["result_json"]),
        "checklistPath": Path(row["markdown_path"]).name if row["markdown_path"] else None,
        "workflow": get_requirement_workflows(row["id"], json.loads(row["result_json"])),
    }
