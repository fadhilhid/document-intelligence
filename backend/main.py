from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from .config import APP_DIR
from .database import init_db
from .routers import auth, checklists, documents, workspaces

app = FastAPI(title="DocIntel server prototype", version="0.1.0")
init_db()

app.include_router(workspaces.router)
app.include_router(auth.router)
app.include_router(documents.router)
app.include_router(checklists.router)


@app.get("/")
async def index() -> FileResponse:
    return FileResponse(APP_DIR / "index.html")

app.mount("/", StaticFiles(directory=APP_DIR), name="static")
