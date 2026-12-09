# Product Roadmap

Last updated: 9 December 2026. This roadmap captures the team's discussions and the current implementation. The V1.5–V1.7 labels are a working sequence, not frozen release scopes or delivery dates.

## Current baseline — V1.4

DocIntel is an internal tender-screening workspace with:

- Persistent workspaces, PDF uploads, server-side file storage, SQLite metadata, and page-marked Markdown extraction.
- Local OCR for scanned PDF pages and on-demand local visual review of PDF pages containing images. Results need human verification; CPU analysis can take several minutes per page.
- Hermes-generated, source-cited checklist drafts with priority, coverage notes, questions, structured personnel details, and source-page links.
- Checklist-specific review feedback, missing-requirement reports, and coordination tracking with status, department, PIC, deadline, context, and timestamped updates.
- English/Indonesian UI and a compact category/accordion presentation for requirement details.

Current limits: no sign-in or workspace ACL; PDF-only upload at 100 MiB per file; no internal company-data matching; no proposal-document generation; no agreed backup/restore, retention, malware scanning, monitoring, production TLS, or hostname. Review feedback stays with its checklist version and is not automatically sent into future generations.

## V1.5 — In progress: maintainability and sales validation

- **Implemented:** extracted checklist view/source reading, checklist review, and coordination into `app/checklist-view.js`, `app/checklist-review.js`, and `app/coordination.js`. The entry point is down from 1,206 to 777 lines.
- Continue moving workspace and document flows out of `app/app.js` while preserving the current behavior.
- Have Sales validate checklist coverage, duplicates, priority, citations, personnel quantities/qualifications, and conflicts between the RFP and its annexes.
- Use reviewed examples to improve extraction and checklist instructions. Keep corrections tender-specific by default; only internal reviewers should curate genuinely reusable patterns.
- Keep requirement detail scannable: group related items, keep individual roles and independently verifiable conditions separate, and show details when a user opens an item.

**Ready to move on when:** the team has a reviewed sample benchmark and the browser code can be changed by feature area without growing one central file further.

## V1.6 (proposed) — Workspace access and sharing

- Choose the sign-in path: Zimbra SSO if the available integration is suitable, or an administrator-managed allowlist as an interim option.
- Define workspace roles and sharing: private workspaces are editable by their owner; an explicitly shared workspace can be viewed read-only by the permitted audience.
- Read-only users cannot create workspaces, upload documents, generate checklists, or change review/coordination data.
- Enforce access in the backend for every workspace and document operation; hiding buttons in the browser is not access control.
- Record who created, shared, changed, or reviewed workspace content.

**Ready to move on when:** access boundaries are tested with separate accounts, including direct API requests, and the team has agreed who can invite users and share a workspace.

## V1.7 (proposed) — Document intake and operational readiness

- Select additional formats from real Sales examples (for example DOCX, XLSX, and standalone images) and preserve page/sheet/file provenance in extracted content and citations.
- Decide the size and handling policy for engineering drawings above the current 100 MiB PDF limit; benchmark storage, upload reliability, and processing time before raising the cap.
- Agree model/provider use, tender-data handling, retention, cost limits, and user disclosure.
- Set production hostname and TLS, backup/restore, monitoring, storage capacity, and malware scanning/quarantine policy before wider rollout.

**Ready to move on when:** each supported format has a reviewed extraction benchmark and the operating team can restore the service and its data from backup.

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

- Which Zimbra SSO protocol and group/role mapping are available?
- Who can access a shared workspace, and can access be revoked per person or group?
- Which non-PDF formats and drawing sizes are common enough to support first?
- Which internal data sources may be used, by which roles, and under what retention rules?
- What measurable checklist and local-model quality/latency thresholds will Sales accept?
