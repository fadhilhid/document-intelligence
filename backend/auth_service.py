from __future__ import annotations

import hashlib
import secrets
from datetime import datetime, timedelta, timezone

from fastapi import Cookie, Depends, Header, HTTPException, Request
from pwdlib import PasswordHash

from .config import SESSION_COOKIE_SECURE
from .database import db_connect, utc_now

password_hash = PasswordHash.recommended()
SESSION_COOKIE = "docintel_session"
SESSION_HOURS = 12


def normalize_email(email: str) -> str:
    return email.strip().casefold()


def hash_password(value: str) -> str:
    return password_hash.hash(value)


def verify_password(value: str, encoded: str) -> bool:
    try:
        return password_hash.verify(value, encoded)
    except Exception:
        return False


def new_session(user_id: int) -> tuple[str, str]:
    token = secrets.token_urlsafe(32)
    csrf = secrets.token_urlsafe(32)
    now = datetime.now(timezone.utc)
    with db_connect() as db:
        db.execute(
            "INSERT INTO auth_sessions(token_hash,user_id,csrf_token,expires_at,created_at) VALUES (?,?,?,?,?)",
            (hashlib.sha256(token.encode()).hexdigest(), user_id, csrf, (now + timedelta(hours=SESSION_HOURS)).isoformat(), utc_now()),
        )
    return token, csrf


def set_session_cookie(response, token: str) -> None:
    response.set_cookie(
        SESSION_COOKIE, token, httponly=True, secure=SESSION_COOKIE_SECURE,
        samesite="strict", path="/", max_age=SESSION_HOURS * 3600,
    )


async def current_user(request: Request, docintel_session: str | None = Cookie(default=None)) -> dict:
    if not docintel_session:
        raise HTTPException(status_code=401, detail="Sign in required")
    token_hash = hashlib.sha256(docintel_session.encode()).hexdigest()
    expired = False
    with db_connect() as db:
        row = db.execute(
            """SELECT u.id,u.email,u.role,u.must_change_password,s.csrf_token,s.expires_at
               FROM auth_sessions s JOIN users u ON u.id=s.user_id
               WHERE s.token_hash=? AND u.is_active=1""", (token_hash,),
        ).fetchone()
        expired = row is not None and row["expires_at"] <= datetime.now(timezone.utc).isoformat()
    if row is None or expired:
        with db_connect() as db:
            db.execute("DELETE FROM auth_sessions WHERE token_hash=?", (token_hash,))
        raise HTTPException(status_code=401, detail="Session expired")
    request.state.session_hash = token_hash
    request.state.csrf_token = row["csrf_token"]
    return {"id": row["id"], "email": row["email"], "role": row["role"], "mustChangePassword": bool(row["must_change_password"])}


async def require_csrf(
    request: Request,
    x_csrf_token: str | None = Header(default=None),
    user: dict = Depends(current_user),
) -> dict:
    expected = getattr(request.state, "csrf_token", "")
    if not x_csrf_token or not secrets.compare_digest(x_csrf_token, expected):
        raise HTTPException(status_code=403, detail="Invalid CSRF token")
    return user


def get_workspace_access(workspace_id: str, user: dict, write: bool = False) -> dict:
    with db_connect() as db:
        row = db.execute("SELECT id,owner_id,is_shared FROM workspaces WHERE id=?", (workspace_id,)).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Workspace not found")
    owner = row["owner_id"] == user["id"]
    legacy_admin = row["owner_id"] is None and user["role"] == "admin"
    if not (owner or legacy_admin or (not write and row["is_shared"])):
        raise HTTPException(status_code=404, detail="Workspace not found")
    return {"canEdit": owner or legacy_admin, "isShared": bool(row["is_shared"])}


def get_job_access(job_id: str, user: dict, write: bool = False) -> dict:
    with db_connect() as db:
        row = db.execute("SELECT workspace_id FROM jobs WHERE id=?", (job_id,)).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Checklist job not found")
    return get_workspace_access(row["workspace_id"], user, write)
