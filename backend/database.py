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
                owner_id INTEGER REFERENCES users(id),
                is_shared INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT NOT NULL UNIQUE COLLATE NOCASE,
                password_hash TEXT NOT NULL,
                role TEXT NOT NULL DEFAULT 'sales',
                is_active INTEGER NOT NULL DEFAULT 1,
                must_change_password INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS auth_sessions (
                token_hash TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                csrf_token TEXT NOT NULL,
                expires_at TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            CREATE INDEX IF NOT EXISTS idx_auth_sessions_user ON auth_sessions(user_id);
            CREATE TABLE IF NOT EXISTS auth_login_limits (
                email TEXT PRIMARY KEY COLLATE NOCASE,
                failures INTEGER NOT NULL DEFAULT 0,
                window_started_at TEXT NOT NULL,
                blocked_until TEXT NOT NULL DEFAULT ''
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
                ocr_pages TEXT NOT NULL DEFAULT '[]',
                review_pages TEXT NOT NULL DEFAULT '[]',
                ocr_confidence TEXT NOT NULL DEFAULT '{}',
                visual_pages TEXT NOT NULL DEFAULT '[]',
                visual_review_json TEXT NOT NULL DEFAULT '{}',
                file_type TEXT NOT NULL DEFAULT 'pdf',
                original_path TEXT NOT NULL DEFAULT '',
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
            CREATE TABLE IF NOT EXISTS checklist_review_events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                job_id TEXT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
                item_id TEXT,
                review_type TEXT NOT NULL,
                comment TEXT NOT NULL DEFAULT '',
                suggested_requirement TEXT NOT NULL DEFAULT '',
                duplicate_of_item_id TEXT NOT NULL DEFAULT '',
                source_document_id TEXT,
                source_page INTEGER,
                source_locator TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            );
            CREATE INDEX IF NOT EXISTS idx_checklist_review_events_job_item
                ON checklist_review_events(job_id,item_id,id DESC);
            """
        )
        workflow_columns = {row["name"] for row in db.execute("PRAGMA table_info(requirement_workflows)")}
        workspace_columns = {row["name"] for row in db.execute("PRAGMA table_info(workspaces)")}
        if "owner_id" not in workspace_columns:
            db.execute("ALTER TABLE workspaces ADD COLUMN owner_id INTEGER REFERENCES users(id)")
        if "is_shared" not in workspace_columns:
            db.execute("ALTER TABLE workspaces ADD COLUMN is_shared INTEGER NOT NULL DEFAULT 0")
        if "deadline" not in workflow_columns:
            db.execute("ALTER TABLE requirement_workflows ADD COLUMN deadline TEXT NOT NULL DEFAULT ''")
        document_columns = {row["name"] for row in db.execute("PRAGMA table_info(documents)")}
        for column, declaration in (
            ("ocr_pages", "TEXT NOT NULL DEFAULT '[]'"),
            ("review_pages", "TEXT NOT NULL DEFAULT '[]'"),
            ("ocr_confidence", "TEXT NOT NULL DEFAULT '{}'"),
            ("visual_pages", "TEXT NOT NULL DEFAULT '[]'"),
            ("visual_review_json", "TEXT NOT NULL DEFAULT '{}'"),
            ("file_type", "TEXT NOT NULL DEFAULT 'pdf'"),
            ("original_path", "TEXT NOT NULL DEFAULT ''"),
        ):
            if column not in document_columns:
                db.execute(f"ALTER TABLE documents ADD COLUMN {column} {declaration}")
        db.execute("UPDATE documents SET original_path=pdf_path WHERE original_path=''")
        review_columns = {row["name"] for row in db.execute("PRAGMA table_info(checklist_review_events)")}
        if "source_locator" not in review_columns:
            db.execute("ALTER TABLE checklist_review_events ADD COLUMN source_locator TEXT NOT NULL DEFAULT ''")
        for document in db.execute("SELECT id,visual_review_json FROM documents"):
            try:
                review = json.loads(document["visual_review_json"] or "{}")
            except json.JSONDecodeError:
                review = {}
            if not isinstance(review, dict):
                review = {}
            changed = False
            for page_review in review.values():
                if isinstance(page_review, dict) and page_review.get("status") in {"queued", "processing"}:
                    page_review.update(status="failed", error="server_restarted")
                    changed = True
            if changed:
                db.execute("UPDATE documents SET visual_review_json=? WHERE id=?", (json.dumps(review), document["id"]))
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


def get_checklist_review_payload(job_id: str, checklist: dict[str, Any] | None) -> dict[str, Any]:
    checklist_items = checklist.get("items", []) if isinstance(checklist, dict) else []
    item_ids = {
        str(item.get("id"))
        for item in checklist_items
        if isinstance(item, dict) and item.get("id")
    }
    latest_reviews: dict[str, dict[str, Any]] = {}
    issues: list[dict[str, Any]] = []
    with db_connect() as db:
        rows = db.execute(
            """SELECT e.*,d.original_name AS source_document_name
               FROM checklist_review_events e
               LEFT JOIN documents d ON d.id=e.source_document_id
               WHERE e.job_id=? ORDER BY e.id""",
            (job_id,),
        ).fetchall()
    for row in rows:
        event = {
            "id": row["id"],
            "reviewType": row["review_type"],
            "comment": row["comment"],
            "suggestedRequirement": row["suggested_requirement"],
            "duplicateOfItemId": row["duplicate_of_item_id"],
            "createdAt": row["created_at"],
        }
        if row["item_id"] is None and row["review_type"] == "missing_requirement":
            issues.append(
                {
                    **event,
                    "documentId": row["source_document_id"],
                    "document": row["source_document_name"] or "",
                    "page": row["source_page"],
                    "sourceLocator": row["source_locator"] if "source_locator" in row.keys() else "",
                }
            )
        elif row["item_id"] in item_ids:
            latest_reviews[row["item_id"]] = event
    return {"items": latest_reviews, "issues": issues}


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


def get_workspace_payload(workspace_id: str, user_id: int | None = None) -> dict[str, Any] | None:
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
        "isShared": bool(workspace["is_shared"]),
        "canEdit": user_id is not None and workspace["owner_id"] == user_id,
        "files": [document_payload(document) for document in documents],
    }


def document_payload(document: sqlite3.Row) -> dict[str, Any]:
    try:
        empty_pages = json.loads(document["pages_without_text"])
    except (TypeError, json.JSONDecodeError):
        empty_pages = []
    def load_json_list(column: str) -> list[int]:
        try:
            value = json.loads(document[column])
            return [int(page) for page in value if str(page).isdigit() and int(page) > 0]
        except (KeyError, TypeError, json.JSONDecodeError):
            return []

    try:
        confidence = json.loads(document["ocr_confidence"])
    except (KeyError, TypeError, json.JSONDecodeError):
        confidence = {}
    try:
        visual_pages = json.loads(document["visual_pages"])
    except (KeyError, TypeError, json.JSONDecodeError):
        visual_pages = []
    try:
        visual_review = json.loads(document["visual_review_json"])
    except (KeyError, TypeError, json.JSONDecodeError):
        visual_review = {}
    return {
        "id": document["id"],
        "name": document["original_name"],
        "storedName": document["stored_name"],
        "fileType": document["file_type"] if "file_type" in document.keys() else "pdf",
        "size": document["size_bytes"],
        "pageCount": document["page_count"],
        "pagesWithoutText": empty_pages,
        "ocrPages": load_json_list("ocr_pages"),
        "reviewPages": load_json_list("review_pages"),
        "ocrConfidence": confidence if isinstance(confidence, dict) else {},
        "visualPages": visual_pages if isinstance(visual_pages, list) else [],
        "visualReview": visual_review if isinstance(visual_review, dict) else {},
        "status": document["extraction_status"],
    }
