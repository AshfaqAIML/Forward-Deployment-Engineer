# B1-C01 Release Verification

**Chapter:** The Machine Underneath: CPUs, Memory and Storage  
**Recorded:** 21 December 2026  
**Repository:** `AshfaqAIML/Forward-Deployment-Engineer`

## Local editorial files

| Check | Result |
|---|---|
| Learner manuscript | Markdown, DOCX and PDF delivered individually |
| Learner DOCX render | 18 pages; visually inspected |
| Instructor answer key | Markdown, DOCX and PDF delivered individually; not published publicly |
| Instructor DOCX render | 4 pages; visually inspected |
| DOCX/PDF render comparison | 0 changed pages in both editions |
| Learner accessibility audit | 0 high, 0 medium, 0 low findings |
| Original diagrams | 3 SVG files; XML validation passed 3/3 |

## Repository and CI

The validation workflow rebuilds the split SPA from its checked-in sources, reconciles the generated public bundle, syntax-checks every generated JavaScript chunk, installs backend dependencies, runs the backend tests against PGlite, and starts the public SPA in headless Chrome.

Successful Actions runs: [50738102669](https://github.com/AshfaqAIML/Forward-Deployment-Engineer/actions/runs/50738102669) and [50738760535](https://github.com/AshfaqAIML/Forward-Deployment-Engineer/actions/runs/50738760535)

Recorded outcomes for that run:
- SPA rebuild succeeded; 48 interactive course lessons embedded (25 A1 + 20 A2 + 3 B1), with 42 output chunks.
- The regenerated public bundle matched the committed sources.
- Generated JavaScript syntax checks passed.
- Backend suite: 115 tests passed, 0 failed.
- Headless Chrome SPA smoke test passed.

The workflow-only follow-up restricts automatic bundle commits to pushes on `main`. Confirmation run 50738760535 also completed successfully, including the full backend suite and browser smoke test.

## Release boundary

The platform lesson source, backend seed, quizzes, migration and deployment bundle are integrated. The public repository includes this chapter README, source register and three original SVG diagrams. The learner Markdown/DOCX/PDF and private instructor key are supplied as individual conversation files rather than placed in this public directory.

This report records the observed checks; it is not a claim of production deployment to a live customer environment.
