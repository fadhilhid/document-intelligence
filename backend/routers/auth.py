from __future__ import annotations

import hashlib
import re
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, Request, Response
from pydantic import BaseModel, Field, model_validator
from ..config import SESSION_COOKIE_SECURE

from ..auth_service import (SESSION_COOKIE, current_user, hash_password, new_session,
                            normalize_email, password_hash, set_session_cookie,
                            verify_password, require_csrf)
from ..database import db_connect, utc_now

router = APIRouter(prefix="/api/v1/auth", tags=["authentication"])


class LoginBody(BaseModel):
    email: str = Field(min_length=3, max_length=254)
    password: str = Field(min_length=1, max_length=1024)


class PasswordChangeBody(BaseModel):
    newPassword: str = Field(min_length=12, max_length=1024)
    confirmPassword: str = Field(min_length=1, max_length=1024)

    @model_validator(mode="after")
    def validate_password_pair(self):
        if self.newPassword != self.confirmPassword:
            raise ValueError("Passwords do not match")
        if not re.search(r"[A-Z]", self.newPassword):
            raise ValueError("Password must include at least one uppercase letter")
        if not re.search(r"[^A-Za-z0-9]", self.newPassword):
            raise ValueError("Password must include at least one special character")
        return self


@router.post("/login")
async def login(body: LoginBody, response: Response) -> dict:
    email = normalize_email(body.email)
    now = datetime.now(timezone.utc)
    with db_connect() as db:
        limit = db.execute("SELECT * FROM auth_login_limits WHERE email=?", (email,)).fetchone()
        if limit and limit["blocked_until"] and limit["blocked_until"] > now.isoformat():
            raise HTTPException(status_code=429, detail="Too many sign-in attempts. Try again later.")
        user = db.execute("SELECT * FROM users WHERE email=? AND is_active=1", (email,)).fetchone()
    encoded = user["password_hash"] if user else password_hash.hash("docintel-invalid-login-dummy-password")
    valid = verify_password(body.password, encoded)
    if not user or not valid:
        with db_connect() as db:
            window_start = limit["window_started_at"] if limit else ""
            failures = limit["failures"] if limit else 0
            try:
                still_valid_window = window_start and now - datetime.fromisoformat(window_start) < timedelta(minutes=15)
            except ValueError:
                still_valid_window = False
            failures = failures + 1 if still_valid_window else 1
            blocked_until = (now + timedelta(minutes=15)).isoformat() if failures >= 8 else ""
            db.execute(
                """INSERT INTO auth_login_limits(email,failures,window_started_at,blocked_until) VALUES (?,?,?,?)
                   ON CONFLICT(email) DO UPDATE SET failures=excluded.failures,window_started_at=excluded.window_started_at,blocked_until=excluded.blocked_until""",
                (email, failures, window_start if still_valid_window else now.isoformat(), blocked_until),
            )
        raise HTTPException(status_code=401, detail="Email or password is incorrect")
    with db_connect() as db:
        db.execute("DELETE FROM auth_login_limits WHERE email=?", (email,))
    token, csrf = new_session(user["id"])
    set_session_cookie(response, token)
    return {"user": {"id": user["id"], "email": user["email"], "role": user["role"], "mustChangePassword": bool(user["must_change_password"])}, "csrfToken": csrf}


@router.get("/me")
async def me(request: Request, user: dict = Depends(current_user)) -> dict:
    return {"user": user, "csrfToken": request.state.csrf_token}


@router.post("/logout", status_code=204)
async def logout(request: Request, response: Response, user: dict = Depends(require_csrf)) -> None:
    with db_connect() as db:
        db.execute("DELETE FROM auth_sessions WHERE token_hash=?", (request.state.session_hash,))
    response.delete_cookie(SESSION_COOKIE, path="/", secure=SESSION_COOKIE_SECURE, httponly=True, samesite="strict")


@router.post("/change-password")
async def change_password(body: PasswordChangeBody, response: Response, user: dict = Depends(require_csrf)) -> dict:
    with db_connect() as db:
        db.execute("UPDATE users SET password_hash=?,must_change_password=0 WHERE id=?", (hash_password(body.newPassword), user["id"]))
        db.execute("DELETE FROM auth_sessions WHERE user_id=?", (user["id"],))
    token, csrf = new_session(user["id"])
    set_session_cookie(response, token)
    return {"user": {**user, "mustChangePassword": False}, "csrfToken": csrf}
