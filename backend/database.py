import json
import re
import sqlite3
import unicodedata
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Iterator

from fastapi import HTTPException

from .config import DB_PATH, TENDERS_DIR
def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


@contextmanager
def db_connect() -> Iterator[sqlite3.Connection]:
    connection = sqlite3.connect(DB_PATH, timeout=15)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    try:
        with connection:
            yield connection
    finally:
        connection.close()


def init_db() -> None:
    with db_connect() as db:
        db.executescript(
            """
            CREATE TABLE IF NOT EXISTS workspaces (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                slug TEXT NOT NULL,
                buyer TEXT NOT NULL DEFAULT '',
                closing_date TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS documents (
                id TEXT PRIMARY KEY,
                workspace_id TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
                original_name TEXT NOT NULL,
                stored_name TEXT NOT NULL,
                size_bytes INTEGER NOT NULL,
                page_count INTEGER NOT NULL DEFAULT 0,
                pages_without_text TEXT NOT NULL DEFAULT '[]',
                extraction_status TEXT NOT NULL,
                pdf_path TEXT NOT NULL,
                markdown_path TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS jobs (
                id TEXT PRIMARY KEY,
                workspace_id TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
                status TEXT NOT NULL,
                result_json TEXT,
                markdown_path TEXT,
                error_message TEXT,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS requirement_workflows (
                job_id TEXT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
                item_id TEXT NOT NULL,
                work_status TEXT NOT NULL DEFAULT 'not_assigned',
                division TEXT NOT NULL DEFAULT '',
                assignee TEXT NOT NULL DEFAULT '',
                deadline TEXT NOT NULL DEFAULT '',
                note TEXT NOT NULL DEFAULT '',
                updated_at TEXT NOT NULL,
                PRIMARY KEY (job_id, item_id)
            );
            CREATE TABLE IF NOT EXISTS requirement_workflow_notes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                job_id TEXT NOT NULL,
                item_id TEXT NOT NULL,
                note TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (job_id, item_id) REFERENCES requirement_workflows(job_id, item_id) ON DELETE CASCADE
            );
            """
        )
        workflow_columns = {row["name"] for row in db.execute("PRAGMA table_info(requirement_workflows)")}
        if "deadline" not in workflow_columns:
            db.execute("ALTER TABLE requirement_workflows ADD COLUMN deadline TEXT NOT NULL DEFAULT ''")
        db.execute(
            "UPDATE jobs SET status='failed', error_message='The server restarted before this job finished.', updated_at=? WHERE status IN ('queued','processing')",
            (utc_now(),),
        )


def get_requirement_workflows(job_id: str, checklist: dict[str, Any] | None) -> dict[str, dict[str, Any]]:
    items = checklist.get("items", []) if isinstance(checklist, dict) else []
    states = {
        str(item.get("id")): {
            "workStatus": "not_assigned",
            "division": "",
            "assignee": "",
            "deadline": "",
            "note": "",
            "updatedAt": "",
            "notes": [],
        }
        for item in items
        if isinstance(item, dict) and item.get("id")
    }
    if not states:
        return states
    with db_connect() as db:
        rows = db.execute(
            "SELECT item_id,work_status,division,assignee,deadline,note,updated_at FROM requirement_workflows WHERE job_id=?",
            (job_id,),
        ).fetchall()
        notes = db.execute(
            "SELECT item_id,note,created_at FROM requirement_workflow_notes WHERE job_id=? ORDER BY created_at DESC,id DESC",
            (job_id,),
        ).fetchall()
    for row in rows:
        if row["item_id"] in states:
            states[row["item_id"]] = {
                "workStatus": row["work_status"],
                "division": row["division"],
                "assignee": row["assignee"],
                "deadline": row["deadline"],
                "note": row["note"],
                "updatedAt": row["updated_at"],
                "notes": [],
            }
    for row in notes:
        if row["item_id"] in states:
            states[row["item_id"]]["notes"].append({"note": row["note"], "createdAt": row["created_at"]})
    return states


def slugify(value: str, fallback: str = "dokumen") -> str:
    normalized = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode("ascii")
    slug = re.sub(r"[^a-zA-Z0-9]+", "_", normalized.lower()).strip("_")
    return slug[:90] or fallback


def workspace_folder(workspace_id: str) -> Path:
    with db_connect() as db:
        row = db.execute("SELECT slug FROM workspaces WHERE id=?", (workspace_id,)).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Workspace not found")
    return TENDERS_DIR / f"{row['slug']}_{workspace_id[:8]}"


def get_workspace_payload(workspace_id: str) -> dict[str, Any] | None:
    with db_connect() as db:
        workspace = db.execute("SELECT * FROM workspaces WHERE id=?", (workspace_id,)).fetchone()
        if workspace is None:
            return None
        documents = db.execute(
            "SELECT * FROM documents WHERE workspace_id=? ORDER BY created_at, original_name", (workspace_id,)
        ).fetchall()
    return {
        "id": workspace["id"],
        "name": workspace["name"],
        "buyer": workspace["buyer"],
        "closingDate": workspace["closing_date"],
        "createdLabel": workspace["created_at"][:10],
        "files": [document_payload(document) for document in documents],
    }


def document_payload(document: sqlite3.Row) -> dict[str, Any]:
    try:
        empty_pages = json.loads(document["pages_without_text"])
    except (TypeError, json.JSONDecodeError):
        empty_pages = []
    return {
        "id": document["id"],
        "name": document["original_name"],
        "storedName": document["stored_name"],
        "size": document["size_bytes"],
        "pageCount": document["page_count"],
        "pagesWithoutText": empty_pages,
        "status": document["extraction_status"],
    }
