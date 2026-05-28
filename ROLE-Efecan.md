## Role: Efecan (Project Contributor)

**Summary:**
- Primary contributor responsible for maintaining the frontend and integration with backend services. Focuses on feature implementation, bug fixes, and coordinating mirrors and repository housekeeping tasks.

**Primary Responsibilities:**
- Implement and review frontend features (Nuxt 3 / Vue 3).
- Integrate frontend with backend APIs and ensure compatibility with Spring Boot services.
- Maintain repository hygiene: mirroring, remotes, and coordination for CI/workflows.
- Review PRs, respond to issues, and triage bugs reported by testers.

**Technical Areas:**
- Frontend: Nuxt 3, Tailwind CSS, Pinia, Vite/Nuxt build.
- Backend integration: REST API consumption, auth/JWT flows.
- Dev tooling: Git, GitHub (remotes, Actions), basic CI troubleshooting.

**Typical Tasks / Workflow:**
- Work on a feature branch, open PR to `main` or assigned branch.
- Keep local branches in sync with `origin/main` before pushing.
- Run local dev server: `cd frontend && npm install && npm run dev`.
- Coordinate mirror pushes and repository moves when needed.

**Communication & Availability:**
- Primary contact: Efecan (GitHub: Efecancngz)
- Preferred channels: GitHub issues/PR comments, email, LinkedIn.
- Note: I do not maintain regular office hours; email or LinkedIn messages are preferred for one-to-one contact.

**Notes & Expectations:**
- Tag relevant reviewers on PRs; avoid @mentioning large groups unnecessarily.
- When performing repo-level actions (mirror, force-reset), notify the team in an issue or comment first.

---
If you want different wording, specific contact details (email or LinkedIn URL), or a version in Turkish, tell me and I'll update the file.

## Contributions Summary

This single-file view consolidates role information and a traceable summary of the parts of the system I contributed to (sourced from `docs/`). Use the links below to validate acceptance criteria and specs.

- Role: Fullstack contributor (frontend + backend). Worked across DFDs, backend integrations, grading engine, and front-end wiring.
- High-level self-reported effort: ~90% of DFD diagrams, ~60% of API work, authored Phase 2 in `docs/phase1_2.md`.

### Key Issue Assignments (from docs)

- **P5-02** — JIRA Sprint Integration (backend): `JiraSprintService.fetchSprintStories(...)` — sprint story fetch per group. See: [docs/process5/issues_p5.md](docs/process5/issues_p5.md)
- **P5-03** — GitHub Sprint Integration (backend): `GithubSprintService` — branch discovery, PR checks, review comments, diffs. See: [docs/process5/issues_p5.md](docs/process5/issues_p5.md)
- **P7-05** — Final Grade Calculation Engine (backend service): `FinalGradeCalculationService.calculateFinalGrade(...)` — implements grading formula in `docs/phase1_2.md`, upserts to `FinalGrade` persistence. See: [docs/process7/p7_issues.md](docs/process7/p7_issues.md)
- Sprint roster entries: issues `#250` and `#257` listed next to my name in the P7 roster (Fullstack). See: [docs/process7/p7_issues.md](docs/process7/p7_issues.md#L1-L30)

### Diagrams & Design

- Contributed to (and authored many of) the DFD and process diagrams under `docs/diagrams/` and `docs/red_dfd/` (approx. 90% of the DFDs). Example:
	- [docs/diagrams/2dfd_lvl0.drawio](docs/diagrams/2dfd_lvl0.drawio)
	- [docs/red_dfd/process2_dfd_lvl1.drawio](docs/red_dfd/process2_dfd_lvl1.drawio)

### Phase Work

- Author of Phase 2 content in `docs/phase1_2.md` — this spec defines the final-grade formulas and API contracts used by P5/P7.

### Areas of System Impact

- Sprint tracking pipeline (Jira + GitHub integrations): story fetch, branch discovery, PR checks, PR diffs
- AI validation integration points (feeding PR reviews and diffs into LLM validator)
- Scrum grading persistence and APIs used by advisors (Point A / Point B flows)
- Final grade calculation engine and persistence (`FinalGrade` upsert and `GET /api/students/{id}/grade/calculate`)
- Frontend wiring for coordinator/professor sprint and grade views (P7 work)
- Diagrams and process documentation that informed architecture and acceptance criteria

### Representative doc references

- P5 issue spec: [docs/process5/issues_p5.md](docs/process5/issues_p5.md)
- P7 grading spec: [docs/process7/p7_issues.md](docs/process7/p7_issues.md)
- Phase spec: [docs/phase1_2.md](docs/phase1_2.md)
- Diagrams folder: [docs/diagrams/](docs/diagrams)

### Short profile sentence (suggested)

"Full‑stack contributor — sprint tracking & grading pipeline, JIRA/GitHub integrations, final grade engine; authored Phase 2 and most DFD diagrams."

If you want I can: add exact class/method mappings, provide a Turkish version, or commit & push this change to the current branch.
