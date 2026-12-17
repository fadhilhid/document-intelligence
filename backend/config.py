import os
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parents[1]
APP_DIR = PROJECT_DIR / "app"
DATA_DIR = Path(os.getenv("DOCINTEL_DATA_DIR", str(PROJECT_DIR / "var" / "docintel"))).expanduser().resolve()
TENDERS_DIR = DATA_DIR / "tenders"
DB_PATH = DATA_DIR / "docintel.sqlite3"
MAX_UPLOAD_MB = int(os.getenv("DOCINTEL_MAX_UPLOAD_MB", "100"))
MAX_UPLOAD_BYTES = MAX_UPLOAD_MB * 1024 * 1024
HERMES_BASE_URL = os.getenv("HERMES_BASE_URL", "http://127.0.0.1:8642/v1").rstrip("/")
HERMES_API_KEY = os.getenv("HERMES_API_KEY", "")
HERMES_MODEL = os.getenv("HERMES_MODEL", "hermes-agent")
HERMES_TIMEOUT_SECONDS = float(os.getenv("HERMES_TIMEOUT_SECONDS", "900"))
SESSION_COOKIE_SECURE = os.getenv("DOCINTEL_COOKIE_SECURE", "false").strip().lower() in {"1", "true", "yes"}

DATA_DIR.mkdir(parents=True, exist_ok=True)
TENDERS_DIR.mkdir(parents=True, exist_ok=True)
