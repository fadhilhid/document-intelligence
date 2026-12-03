import shutil
import uuid
from typing import Any

from fastapi import APIRouter, HTTPException

from ..database import db_connect, get_workspace_payload, slugify, utc_now, workspace_folder
from ..schemas import WorkspaceCreate

router = APIRouter()


@router.get("/api/v1/health")
async def health() -> dict[str, str]:
    return {"status": "ok", "service": "docintel-local-prototype"}


@router.get("/api/v1/workspaces")
async def list_workspaces() -> list[dict[str, Any]]:
    with db_connect() as db:
        rows = db.execute("SELECT id FROM workspaces ORDER BY created_at DESC").fetchall()
    return [payload for row in rows if (payload := get_workspace_payload(row["id"])) is not None]


@router.post("/api/v1/workspaces", status_code=201)
async def create_workspace(body: WorkspaceCreate) -> dict[str, Any]:
    name = body.name.strip()
    if not name:
        raise HTTPException(status_code=422, detail="Workspace name is required")
    workspace_id = uuid.uuid4().hex
    created_at = utc_now()
    with db_connect() as db:
        db.execute(
            "INSERT INTO workspaces (id,name,slug,buyer,closing_date,created_at) VALUES (?,?,?,?,?,?)",
            (workspace_id, name, slugify(name, "tender"), body.buyer.strip(), body.closingDate.strip(), created_at),
        )
    workspace_folder(workspace_id).mkdir(parents=True, exist_ok=True)
    return get_workspace_payload(workspace_id) or {}


@router.delete("/api/v1/workspaces/{workspace_id}", status_code=204)
async def delete_workspace(workspace_id: str) -> None:
    folder = workspace_folder(workspace_id)
    with db_connect() as db:
        db.execute("DELETE FROM workspaces WHERE id=?", (workspace_id,))
    if folder.exists():
        import shutil

        shutil.rmtree(folder)
