# Tender Package Workflow

## Working rule

Start with one general tender process, not separate tender categories. A workspace contains one opportunity and all of its related documents. The screenshot shared by the owner suggests a package with an RFP and several annexes; its filenames do not establish any tender requirements.

## Candidate requirement record

Each checklist row should contain:

- **Candidate requirement:** concise, faithful wording; do not broaden or strengthen the source.
- **Category:** prerequisite, submission/deliverable, technical/functional, commercial/legal, operational, or unclassified. Categories are organizational labels, not conclusions about compliance.
- **Source:** document ID, displayed filename, page number, and quoted/supporting excerpt.
- **Interpretation:** mandatory/conditional/unclear only when the source supports it; otherwise `Needs interpretation`.
- **Review state:** `Not reviewed`, `Confirmed`, `Needs correction`, or `Duplicate`. This is checklist review feedback, separate from fulfillment status.
- **Fulfillment:** `Not assessed`, `Can fulfill`, `Partially fulfill`, `Cannot fulfill`, `Not applicable`.
- **Response and evidence:** proposed response, internal evidence/document link, explanation, reviewer, owner, due date.
- **History:** actor, time, source extraction version, and changed fields.

## Coordination tracking in the v1 app

Coordination progress is separate from the tender fulfillment assessment. The app stores a work status per checklist version and requirement, with a free-text division/department, optional PIC, optional coordination deadline, and coordination note. Sales can also append timestamped coordination updates, such as a reason for delay, without replacing earlier updates. Work statuses are `Not assigned`, `Not started`, `In progress`, and `Done`. A `Done` work status means the team's coordination task is complete; it does not mean the bidder fulfills the tender requirement. Fulfillment remains `Not assessed` until a human evaluates company evidence.

## Review behavior

- Split requirements when the team can verify or assign each condition independently. In particular, create one checklist item per personnel role so roles such as Data Engineer and Data Scientist can be coordinated separately. Keep each role's stated quantity, education, experience, and certifications as structured details on that role's item. Do not infer missing values or internal division ownership.
- Preserve separate source statements when their meaning or conditions differ.
- A reviewer may combine duplicates, but the combined item retains links to every source occurrence.
- If two documents differ, show both statements and citations. Never pick a winner based on filenames or presumed document hierarchy.
- Mark a requirement mandatory only when supported by clear source language, and preserve the exact condition or exception.
- Do not convert a general description into a company obligation unless a reviewer accepts it.
- Low-quality OCR, missing page mapping, tables/figures, and ambiguous references go to manual review.
- A completion percentage must distinguish unreviewed items from fulfilled items; unknown is not equivalent to complete.

## Checklist citation and feedback flow

- A citation's PDF page link opens the cited source page alongside the requirement and its evidence note. The first version navigates to a page; it does not highlight a sentence because extraction does not retain source coordinates.
- A reviewer can mark an item `Confirmed`, `Needs correction`, or `Duplicate`, or reset it to `Not reviewed`. A correction requires a note and may include suggested wording. A duplicate points to another requirement ID. These review states are separate from tender fulfillment and coordination status.
- A reviewer can report a missed requirement by selecting a source document and page and describing the omitted statement. It remains a checklist-level issue rather than creating an accepted requirement automatically.
- Review events are attached to the checklist job/version. They are kept in the same SQLite database and do not change the generated checklist text or fulfillment value.
- Sales feedback is tender-specific and the review UI does not ask Sales whether it is reusable. Feedback is not included automatically in the next model request. Internal reviewers may later curate repeated, general patterns into explicit model guidance. Tender facts, citations, deadlines, and company status are never reused from an older checklist.
- If multiple uploaded documents have the same original filename, the source link stays unavailable until the citation can be mapped unambiguously to one document ID.

Checklist generation allows one active job per workspace. Reopening a workspace checks for and resumes monitoring an existing job; another start request reuses that job instead of spending model quota on a duplicate.

## Future export

The first useful export is a reviewable spreadsheet or PDF containing the requirement, source/page, review and fulfillment state, owner, due date, response, evidence, and unresolved questions. Choose formats after sales-team feedback.
