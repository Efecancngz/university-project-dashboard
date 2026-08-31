# University Project Dashboard

Team capstone project (SE 3318, Yaşar University) — a role-based platform for
managing a semester-long software engineering course: student groups,
advisor/committee assignment, sprint tracking with live JIRA/GitHub
integration, AI-assisted PR/issue validation, deliverable review, and
weighted grade calculation. Built by a 14-person team over one semester.

Original repository (full history, issues, PRs):
[SE3318-Spring-2025-2026/senior-app-6](https://github.com/SE3318-Spring-2025-2026/senior-app-6)
— this copy exists so the work is reachable from a single GitHub profile
instead of splitting a portfolio across two accounts.

## My Contribution

I owned the backend's external-integration layer and one of the frontend
pages, plus the final documentation pass. Verifiable via the original
repo's issue/PR history:

- [#48](https://github.com/SE3318-Spring-2025-2026/senior-app-6/issues/48) — External Tool Validation Services (JIRA/GitHub)
- [#149](https://github.com/SE3318-Spring-2025-2026/senior-app-6/issues/149) — JIRA Sprint Integration (active story & assignee retrieval)
- [#150](https://github.com/SE3318-Spring-2025-2026/senior-app-6/issues/150) — GitHub Sprint Integration (branch discovery, PR verification, diff retrieval)
- [#60](https://github.com/SE3318-Spring-2025-2026/senior-app-6/issues/60) — AdvisorService (review & respond flow)
- [#65](https://github.com/SE3318-Spring-2025-2026/senior-app-6/issues/65) — Professor Requests Inbox & Detail View (frontend)
- [#180](https://github.com/SE3318-Spring-2025-2026/senior-app-6/issues/180) — Tool binding overhaul (re-bind support, token health tracking)
- [#250](https://github.com/SE3318-Spring-2025-2026/senior-app-6/issues/250) — Final Grade Calculation Engine
- [#257](https://github.com/SE3318-Spring-2025-2026/senior-app-6/issues/257) — Coordinator Settings Page (system config + student upload)
- [#133](https://github.com/SE3318-Spring-2025-2026/senior-app-6/issues/133) — bugfix: JIRA bind endpoint returning 422 for valid tokens
- [#328](https://github.com/SE3318-Spring-2025-2026/senior-app-6/issues/328) — final documentation pass, syncing docs with the as-built system and OpenAPI contract

I also did substantial work on the process/architecture diagrams during the
design phase before implementation started — that work isn't attributable
to a specific issue or PR (it happened in shared design docs before the
repo's issue tracking took over), so it isn't linked above, but it's a real
part of what I contributed to this project.

## Requirements Specification

The rest of this document is the requirements specification produced
during the design phase (functional/non-functional requirements, then
business process mapping for each of the platform's core workflows).

---

