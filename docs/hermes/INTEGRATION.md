# DocIntel and Hermes integration

## Flow

1. The browser calls the DocIntel FastAPI endpoints on the same origin and uploads workspace details and PDF, DOCX, or XLSX files.
2. The backend stores each original file below `var/docintel/tenders/` using a sanitized filename that preserves the format extension. The original display name stays in metadata.
3. PDF text and local OCR are extracted into Markdown with explicit page headings. DOCX text is extracted with heading, paragraph, and table-row locators; XLSX text is extracted with worksheet names and cell addresses. Original files are not modified. Image-only content inside Office files is not OCRed.
4. When a user clicks **Build requirement checklist**, the backend creates a background job and asks the Hermes API server to read only those Markdown files using the installed `docintel-tender-checklist` skill.
5. Hermes returns a compact sales screening checklist. The backend saves JSON metadata and a generated Markdown artifact, then the browser polls the job and displays the result for human review.

Document extraction runs on the server and does not call an LLM. Checklist generation asks Hermes to read the extracted Markdown, preserving each format's source locator and the source language. That inference uses the provider configured in Hermes, including its usage allowance and data policy.

## App API and Hermes API

The web app calls its own FastAPI backend using same-origin paths. It does not call Hermes directly, and the Hermes API key never reaches the browser. FastAPI also serves the OpenAPI reference at `http://<DOCINTEL_HOST>:8000/docs` when the app is running. Replace `<DOCINTEL_HOST>` locally with the approved server hostname or private IP; do not commit the real value. All business endpoints require a local DocIntel session; only health checks and sign-in are unauthenticated.

| DocIntel endpoint | Purpose |
|---|---|
| `GET /api/v1/health` | Check that the app backend responds |
| `POST /api/v1/auth/login` | Sign in with an operator-provisioned local account |
| `GET /api/v1/auth/me` | Read the current account and CSRF token |
| `POST /api/v1/auth/logout` | Revoke the current session |
| `GET, POST /api/v1/workspaces` | List accessible or create private workspaces |
| `PUT /api/v1/workspaces/{id}/sharing` | Let the owner share a workspace read-only with signed-in users |
| `POST /api/v1/workspaces/{id}/documents` | Upload PDF, DOCX, or XLSX documents as multipart form field `files` |
| `POST /api/v1/workspaces/{id}/checklist` | Start checklist generation; returns a job ID |
| `GET /api/v1/workspaces/{id}/checklist/active` | Check whether checklist generation is already running |
| `GET /api/v1/jobs/{job_id}` | Poll job status and read the completed checklist |
| `GET /api/v1/workspaces/{id}/checklist/latest` | Load the latest completed checklist |

The backend separately calls Hermes at `http://localhost:8642/v1/chat/completions` using the bearer key configured on the server. Hermes must be on the same server as DocIntel because it reads the Markdown files by their server-side paths. Keep port `8642` private on loopback; only the DocIntel port needs to be reachable by sales devices.

## Hermes API server setup

The Hermes API server is not enabled automatically by this project. Configure it in the Hermes profile that has the DocIntel skill:

```dotenv
API_SERVER_ENABLED=true
API_SERVER_KEY=<a-long-random-secret>
API_SERVER_HOST=localhost
API_SERVER_PORT=8642
```

Keep the API server on loopback. It exposes the Hermes agent's full toolset, so do not publish port `8642` to the LAN or internet. Start the Hermes gateway under the same account/profile that has the `docintel-tender-checklist` skill, and keep it running while DocIntel is processing jobs.

Set `HERMES_API_KEY` in the DocIntel backend environment to the same secret as `API_SERVER_KEY`. Never put either key in `app/` or browser JavaScript. `backend/.env.example` lists the other backend settings; it is a template, not an automatically loaded secrets file.

## Install and run the server app

Run these commands on the server from the project root:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r backend/requirements.txt
export DOCINTEL_DATA_DIR="$PWD/var/docintel"
export HERMES_API_KEY="<same-secret-as-API_SERVER_KEY>"
export HERMES_BASE_URL="http://localhost:8642/v1"
export HERMES_MODEL="hermes-agent"
uvicorn backend.main:app --host 0.0.0.0 --port 8000
```

Use the approved server hostname or private IP locally in `http://<DOCINTEL_HOST>:8000` from a sales-team device; do not commit the real value. The browser app and its API share this host and port. Allow inbound port `8000` only from the sales VPN/subnet in the server firewall. Keep Hermes port `8642` bound to loopback. **HTTP does not encrypt passwords or session cookies.** Before network use, put DocIntel behind an approved HTTPS reverse proxy and set `DOCINTEL_COOKIE_SECURE=true` in the DocIntel service environment. Direct Uvicorn access uses HTTP and should be limited to local development. The backend creates `var/docintel/tenders/` and `var/docintel/docintel.sqlite3` on first start. The configured size limit is 100 MiB per file; local OCR and visual analysis apply to PDFs, while Office files are text-extracted with section/sheet/cell locators. Large engineering drawings remain outside this pilot limit until storage and processing capacity are decided.

## Keep both processes running with systemd

The server uses systemd user services for both Hermes and DocIntel. Hermes is installed with `hermes gateway install --start-now --start-on-login`; its API key stays in the Hermes profile. DocIntel reads only `HERMES_API_KEY` from the private file `~/.config/docintel/docintel.env` (permissions `0600`). Do not copy the full Hermes `.env` into the DocIntel service.

Install the checked-in DocIntel unit and enable it for the `bisdev` user:

```bash
install -D -m 0644 deploy/systemd/docintel.service ~/.config/systemd/user/docintel.service
systemctl --user daemon-reload
systemctl --user enable --now docintel.service
sudo loginctl enable-linger bisdev
```

Linger lets these enabled user services start at boot and continue after SSH logout. Check both services with `hermes gateway status` and `systemctl --user status docintel.service`. Follow logs with `journalctl --user -u hermes-gateway -f` or `journalctl --user -u docintel.service -f`. If `API_SERVER_KEY` changes, update the DocIntel secret file and restart both affected processes.

## Create local accounts

DocIntel does not connect to office Zimbra and does not offer public registration. Provision accounts from the project root on the server. The CLI prompts for the password interactively:

```bash
.venv/bin/python -m backend.auth_admin create-admin admin@example.com
.venv/bin/python -m backend.auth_admin create-user sales@example.com
```

Run `create-admin` once. The first administrator takes ownership of existing workspaces without an owner. Create Sales accounts with `create-user`; the user must change the initial password on first sign-in. Operators can reset or disable an account with `reset-password <email>` and `disable-user <email>`. Passwords are never command-line arguments. There is no self-service password reset; an operator must reset the password.

Workspaces are private to the owner by default. An owner can explicitly share a workspace read-only with all other signed-in accounts. The backend checks ownership and read-only access for documents, checklist generation, reviews, and coordination changes; hiding buttons in the browser is only a usability layer. Network access still needs firewall/VPN restrictions and HTTPS.

## Limits

- Page text extraction runs on the server and is page-aware, but this prototype does not OCR scanned pages.
- Hermes' API server does not accept PDF file uploads. DocIntel passes server-side Markdown paths to the Hermes agent; both services must run on the same server and the Hermes profile must be able to read the configured data directory.
- The first checklist is a compact sales screening, not a complete technical compliance matrix. Every fulfilment status is forced to `Not assessed`.
- Checklist candidates are drafts. Review citations and source coverage before acting on them.
- Jobs are persisted in SQLite, but work running during a backend restart is marked failed and can be started again.
