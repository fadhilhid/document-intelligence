# DocIntel

DocIntel is being shaped into a tender-package workspace for sales teams. A user groups an RFP and its annexes together, reviews extracted prerequisites with source citations, and tracks how the team will fulfill each requirement.

## Current state

This repository contains the DocIntel browser app, a FastAPI backend, and product/technical documents. The app persists tender workspaces on the server, stores uploaded PDF, DOCX, and XLSX files, extracts searchable Markdown with source locators, and can ask a configured Hermes API server for a compact sales screening checklist.

## Run the internal prototype

Follow [the Hermes integration guide](docs/hermes/INTEGRATION.md) to configure Hermes and the backend. DocIntel now uses locally provisioned accounts; it does not connect to Zimbra and has no public registration. An operator creates the first admin and Sales accounts through an interactive CLI. Each workspace is private to its owner until the owner explicitly shares it read-only with other signed-in users. Hermes stays bound to loopback. Put DocIntel behind HTTPS before sending credentials over the network; the current private-network HTTP setup does not encrypt passwords or session cookies in transit.

PDF pages use page citations and can be OCRed or visually reviewed locally with PaddleOCR. DOCX citations use headings, paragraphs, and table rows; XLSX citations use worksheet names and cell addresses. Office files are text-extracted locally; image-only content inside Office files is not OCRed. Original files are preserved, and checklist citations and reported omissions stay tied to the source document and checklist version. The initial checklist is a review draft, not a final compliance determination. Feedback is not automatically carried into new checklists; reusable guidance needs internal curation. Workspace ownership and read-only sharing are enforced by the backend. Full technical compliance review is not implemented.

## Local account setup

Install backend dependencies, then create the first administrator. The CLI prompts for the password twice, so it is not stored in shell history:

```bash
cd /path/to/document-intelligence
.venv/bin/python -m backend.auth_admin create-admin admin@example.com
```

Create each Sales account the same way, replacing `create-admin` with `create-user`. New Sales accounts must change the initial password at first sign-in. Operators can use `reset-password` or `disable-user` with the same command shape. Do not put passwords in command arguments, environment files, or Git.

The first admin account takes ownership of existing workspaces that have no owner yet. A workspace owner can explicitly share it read-only with all other signed-in DocIntel accounts; sharing does not make it public without login. HTTP is suitable only for a protected local trial. For network use, terminate TLS at an approved reverse proxy and set `DOCINTEL_COOKIE_SECURE=true` for the app service.

## Product and engineering documents

- `docs/01_PRD.md` — product requirements
- `docs/02_TRD.md` — technical requirements
- `docs/03_ARCHITECTURE.md` — proposed service and data flow
- `docs/04_TENDER_WORKFLOW.md` — package review and checklist behavior
- `docs/05_DATA_MODEL.md` — proposed core entities
- `docs/06_DELIVERY_PLAN.md` — current product roadmap based on the team's discussions
- `docs/07_OPEN_DECISIONS.md` — decisions that need evidence or owner input
- `docs/DESIGN.md` — visual and interaction direction
- `docs/review/MASTRAN_ITS_initial_checklist.md` — initial source-cited checklist draft for the supplied MASTRAN ITS tender package
- `docs/hermes/README.md` — Hermes Agent setup status
- `docs/hermes/INTEGRATION.md` — upload flow, API routes, Hermes connection, and IP:port deployment

The ARAReader checkout under `references/arareader` is reference material. It remains unmodified. Any source reuse requires license review and an explicit reuse decision.
