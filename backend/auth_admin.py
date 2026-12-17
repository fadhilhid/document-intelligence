"""Provision local DocIntel accounts without exposing passwords in shell history."""
from __future__ import annotations

import argparse
import getpass
import sys

from .auth_service import hash_password, normalize_email
from .database import db_connect, init_db, utc_now


def prompt_password() -> str:
    first = getpass.getpass("Password (minimum 12 characters): ")
    second = getpass.getpass("Repeat password: ")
    if len(first) < 12:
        raise ValueError("Password must be at least 12 characters")
    if first != second:
        raise ValueError("Passwords do not match")
    return first


def main() -> int:
    parser = argparse.ArgumentParser(description="Provision DocIntel local accounts")
    parser.add_argument("action", choices=("create-admin", "create-user", "reset-password", "disable-user"))
    parser.add_argument("email")
    args = parser.parse_args()
    email = normalize_email(args.email)
    if "@" not in email or len(email) > 254:
        parser.error("Provide a valid email address")
    init_db()
    try:
        with db_connect() as db:
            existing = db.execute("SELECT id,role FROM users WHERE email=?", (email,)).fetchone()
            if args.action == "create-admin":
                if existing:
                    raise ValueError("That account already exists")
                if db.execute("SELECT COUNT(*) FROM users").fetchone()[0]:
                    raise ValueError("An account already exists; use create-user for additional users")
                password = prompt_password()
                cursor = db.execute("INSERT INTO users(email,password_hash,role,created_at) VALUES (?,?,?,?)", (email, hash_password(password), "admin", utc_now()))
                db.execute("UPDATE workspaces SET owner_id=? WHERE owner_id IS NULL", (cursor.lastrowid,))
            elif args.action == "create-user":
                if existing:
                    raise ValueError("That account already exists")
                if db.execute("SELECT COUNT(*) FROM users WHERE role='admin' AND is_active=1").fetchone()[0] == 0:
                    raise ValueError("Create an active administrator account first")
                password = prompt_password()
                db.execute("INSERT INTO users(email,password_hash,role,must_change_password,created_at) VALUES (?,?,?,?,?)", (email, hash_password(password), "sales", 1, utc_now()))
            elif args.action == "reset-password":
                if not existing:
                    raise ValueError("Account not found")
                password = prompt_password()
                db.execute("UPDATE users SET password_hash=?,must_change_password=1 WHERE id=?", (hash_password(password), existing["id"]))
                db.execute("DELETE FROM auth_sessions WHERE user_id=?", (existing["id"],))
            else:
                if not existing:
                    raise ValueError("Account not found")
                if existing["role"] == "admin" and db.execute("SELECT COUNT(*) FROM users WHERE role='admin' AND is_active=1").fetchone()[0] <= 1:
                    raise ValueError("Cannot disable the last active administrator")
                db.execute("UPDATE users SET is_active=0 WHERE id=?", (existing["id"],))
                db.execute("DELETE FROM auth_sessions WHERE user_id=?", (existing["id"],))
    except (ValueError, EOFError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    print(f"Account operation complete: {args.action} {email}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
