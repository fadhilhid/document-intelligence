import shutil
import uuid
from typing import Any

from fastapi import APIRouter, Depends, HTTPException

from ..database import db_connect, get_workspace_payload, slugify, utc_now, workspace_folder
from ..schemas import WorkspaceCreate
from ..auth_service import current_user, get_workspace_access, require_csrf

router = APIRouter()


@router.get("/api/v1/health")
async def health() -> dict[str, str]:
    return {"status": "ok", "service": "docintel-local-prototype"}


@router.get("/api/v1/workspaces")
async def list_workspaces(user: dict = Depends(current_user)) -> list[dict[str, Any]]:
    with db_connect() as db:
        rows = db.execute("SELECT id FROM workspaces WHERE owner_id=? OR is_shared=1 ORDER BY created_at DESC", (user["id"],)).fetchall()
        if user["role"] == "admin":
            rows += db.execute("SELECT id FROM workspaces WHERE owner_id IS NULL ORDER BY created_at DESC").fetchall()
    return [payload for row in rows if (payload := get_workspace_payload(row["id"], user["id"])) is not None]


@router.post("/api/v1/workspaces", status_code=201)
async def create_workspace(body: WorkspaceCreate, user: dict = Depends(require_csrf)) -> dict[str, Any]:
    name = body.name.strip()
    if not name:
        raise HTTPException(status_code=422, detail="Workspace name is required")
    workspace_id = uuid.uuid4().hex
    created_at = utc_now()
    with db_connect() as db:
        db.execute(
            "INSERT INTO workspaces (id,name,slug,buyer,closing_date,owner_id,created_at) VALUES (?,?,?,?,?,?,?)",
            (workspace_id, name, slugify(name, "tender"), body.buyer.strip(), body.closingDate.strip(), user["id"], created_at),
        )
    workspace_folder(workspace_id).mkdir(parents=True, exist_ok=True)
    return get_workspace_payload(workspace_id, user["id"]) or {}


@router.delete("/api/v1/workspaces/{workspace_id}", status_code=204)
async def delete_workspace(workspace_id: str, user: dict = Depends(require_csrf)) -> None:
    get_workspace_access(workspace_id, user, write=True)
    folder = workspace_folder(workspace_id)
    with db_connect() as db:
        db.execute("DELETE FROM workspaces WHERE id=?", (workspace_id,))
    if folder.exists():
        import shutil

        shutil.rmtree(folder)


@router.put("/api/v1/workspaces/{workspace_id}/sharing")
async def update_workspace_sharing(workspace_id: str, body: dict[str, bool], user: dict = Depends(require_csrf)) -> dict[str, Any]:
    get_workspace_access(workspace_id, user, write=True)
    shared = bool(body.get("isShared", False))
    with db_connect() as db:
        db.execute("UPDATE workspaces SET is_shared=? WHERE id=?", (int(shared), workspace_id))
    return get_workspace_payload(workspace_id, user["id"]) or {}
