# Product Roadmap

Last updated: 15 December 2026. This roadmap captures the team's discussions and the current implementation. The V1.5–V1.8 labels are a working sequence, not frozen release scopes or delivery dates.

## Current baseline — V1.4

DocIntel is an internal tender-screening workspace with:

- Persistent workspaces, PDF/DOCX/XLSX uploads, server-side file storage, SQLite metadata, and format-specific Markdown extraction with source locators.
- Local OCR for scanned PDF pages and on-demand local visual review of PDF pages containing images. Results need human verification; CPU analysis can take several minutes per page.
- Hermes-generated, source-cited checklist drafts with priority, coverage notes, questions, structured personnel details, and source-page links.
- Checklist-specific review feedback, missing-requirement reports, and coordination tracking with status, department, PIC, deadline, context, and timestamped updates.
- English/Indonesian UI and a compact category/accordion presentation for requirement details.

Current limits: local sign-in and workspace ACL are implemented as a private prototype, but network use still needs HTTPS/TLS; 100 MiB per file; local OCR and visual review cover PDFs, while image-only content inside Office files is not OCRed; no internal company-data matching; no proposal-document generation; no agreed backup/restore, retention, malware scanning, monitoring, or production hostname. Review feedback stays with its checklist version and is not automatically sent into future generations.

## V1.5 — In progress: maintainability and sales validation

- **Implemented:** extracted checklist view/source reading, checklist review, and coordination into `app/checklist-view.js`, `app/checklist-review.js`, and `app/coordination.js`. The entry point is down from 1,206 to 777 lines.
- Continue moving workspace and document flows out of `app/app.js` while preserving the current behavior.
- Have Sales validate checklist coverage, duplicates, priority, citations, personnel quantities/qualifications, and conflicts between the RFP and its annexes.
- Use reviewed examples to improve extraction and checklist instructions. Keep corrections tender-specific by default; only internal reviewers should curate genuinely reusable patterns.
- Keep requirement detail scannable: group related items, keep individual roles and independently verifiable conditions separate, and show details when a user opens an item.

**Ready to move on when:** the team has a reviewed sample benchmark and the browser code can be changed by feature area without growing one central file further.

## V1.6 — Additional document formats (current milestone)

- **Implemented in this milestone:** upload DOCX and XLSX alongside PDF, extract their text locally, and preserve paragraph/table-row or worksheet/cell locators in checklist citations and review reports.
- Keep original files unchanged. Office extraction does not OCR embedded images or calculate spreadsheet formulas; formula text and cached values are retained where available.
- Keep the 100 MiB per-file limit. Validate extraction and source references against representative Sales documents before widening format support.

**Ready to move on when:** Sales has checked extraction and citations on representative DOCX and XLSX files.

## V1.7 — Local accounts and workspace sharing

- **Implemented (prototype):** local email/password sign-in, Argon2 password hashes, server-side expiring sessions, CSRF protection on write endpoints, login attempt throttling, and interactive CLI account provisioning. No Zimbra connection and no public registration.
- **Implemented (prototype):** workspaces are private to their owner by default; owners may share them read-only with other signed-in users. The backend enforces read/write access for document, checklist, review, and coordination APIs.
- Existing unowned workspaces are assigned to the first administrator during bootstrap. New Sales accounts must change their initial password.
- Before network rollout, configure HTTPS/TLS and `DOCINTEL_COOKIE_SECURE=true`; current HTTP does not protect credentials or session cookies in transit. Keep firewall/VPN restrictions in place. Confirm account bootstrap, private/shared access, and read-only behavior with the operator and Sales.

**Ready to move on when:** HTTPS is active and account setup/access behavior has been confirmed on the deployed service.

## V1.8 (proposed) — DocIntel rebrand

- Choose the product name and logo with the team, then update the app identity and related documentation together.

**Ready to move on when:** the name and logo are approved and consistently applied across the app and docs.

## Operational work before wider rollout

- Complete HTTPS/TLS before network use of local credentials; Zimbra SSO remains out of scope pending coordination with the office IT team.
- Decide the size and handling policy for engineering drawings above the current 100 MiB per-file limit; benchmark storage, upload reliability, and processing time before raising it.
- Agree model/provider use, tender-data handling, retention, cost limits, and user disclosure.
- Set production hostname and TLS, backup/restore, monitoring, storage capacity, and malware scanning/quarantine policy.

## V2 — Cross-check against internal company data

- Connect only approved internal sources, such as project and finance records, after workspace access and data-governance controls are in place.
- Evaluate a local model on the Mini PC against representative, human-reviewed tenders and internal records; measure quality, latency, and resource use before choosing a model or scope.
- Show matches with links to the internal evidence and explain uncertainty, conflicts, and stale records.
- Keep company fulfilment as “Not assessed” unless the evidence supports an explicit human decision. A model match is evidence for review, not a compliance decision.

**Ready to move on when:** access to internal evidence is authorized, the benchmark meets agreed quality and performance thresholds, and reviewers can trace every proposed match to its source.

## V3 — Draft proposal and supporting documents

- Draft proposal sections and requested supporting documents from the reviewed tender checklist, approved internal evidence, and company templates.
- Keep source links and unresolved questions attached to each draft section; flag missing or conflicting information instead of filling gaps with guesses.
- Provide human editing and approval before export or submission. Never submit a tender response automatically.

**Ready to move on when:** the team approves the templates, source/approval workflow, and a benchmark of generated drafts reviewed by Sales and the relevant technical or legal teams.

## Deferred until user feedback supports it

- Generic checklist export to Excel/PDF; the current priority is a consistent, readable checklist and an effective review flow.
- ZIP package upload, full technical-compliance matrices, and ARAReader source reuse. Revisit these only when there is a clear need; review ARAReader's license before reusing any code.

## Decisions to keep visible

- Which product name and logo should replace DocIntel?
- Which engineering-drawing sizes are common enough to support next?
- Which internal data sources may be used, by which roles, and under what retention rules?
- What measurable checklist and local-model quality/latency thresholds will Sales accept?
