# FDE Programme — Content-Generation Progress Record

The persistent progress record for the revised content-generation workflow (the
2026 master curriculum). Authoritative across sessions: never rely on
conversation history — read this file, compare it against the master
curriculum dataset, and continue from `Next entry`.

---

| Field | Value |
|---|---|
| Programme | Forward Deployed Engineer — Entry-Level to Job-Ready Programme |
| Curriculum source | `upload/FDE_Programme_Master_Curriculum_Architecture.pdf` — v1.0, issued 04 December 2026 (18 schools · 42 courses · 109 modules · 288 chapters · 988 lessons · 1,130 guided hours). Structured dataset: `scripts/curriculum/` (byte-for-byte the source of the PDF — verified). |
| Website prompt source | `upload/FDE Website Content.pdf` — Prompts 1–11 (global instructions + content-creation prompt series) |
| Initial content-generation entry | A1-C01-L01 (page 22 of the master curriculum PDF) |
| Completed units | A1-C01-L01 — What Does a Forward Deployed Engineer Actually Do? (1.5 h) · A1-C01-L02 — From Field Engineering to Forward Deployment: Origins of the Role (1 h) · A1-C01-L03 — Where FDEs Sit: Org Charts, Teams and Triggering Conditions (0.5 h) · A1-C02-L01 — Morning on Site: Stand-Ups, Customer Check-Ins and Daily Planning (1 h) · A1-C02-L02 — Midday Deep Work: Integration Tasks, Data Investigation and Problem Solving (1 h) · A1-C02-L03 — Afternoon Demos, Handovers and the End-of-Day Status Report (1 h) |
| Current position | A1-C02-L03 — generated, integrated, verified (2026-12-08); **chapter A1-C02 complete (3 of 3 lessons)** |
| Next entry | **A1-C03-L01 — Deliverable Types: Integrations, Configurations, Analyses, Runbooks and Enablement (1 h)** |
| Pending units | 982 of 988, in master-curriculum order: the remaining 39 School A lessons (see ledger below), then every unit of Schools B–R in course order (B1 → B2 → B3 → C1 → … → R2), chapter numbers continuous within each course, lesson numbers continuous within each chapter |
| Implementation status | Platform lessons `fda-1` … `fda-6` live (SPA + backend seed + DB); document editions delivered for all six units; quizzes + answer keys verified; 113/113 backend tests (seed: 40 lessons, 40 quizzes); all frontend integrity checks green; full syllabus-coverage verification passing for both chapters |
| Progress snapshot | Programme: 6 of 988 lessons (0.6%). School A: 6 of 45 lessons. Course A1: 6 of 25. Chapters A1-C01 and A1-C02: 3 of 3 each — complete. |

---

## Workflow rules (binding)

1. **One chapter per execution.** Generate every lesson of one chapter
   (typically three, in the master curriculum's exact sequence) in a single
   response, as the client instructed from chapter A1-C01 onward. Never skip,
   reorder, duplicate or merge entries; never split a chapter across responses.
2. **Source of truth.** Every title, hour, topic, subtopic, term, example,
   hands-on activity, objective and outcome comes from the master curriculum
   (PDF page 22 onward; dataset `scripts/curriculum/courses/*.json`). Nothing
   is invented, simplified, rearranged or substituted.
3. **Coverage.** The generated content must cover every topic and subtopic of
   the unit's syllabus entry. No placeholder text, no generic summaries.
4. **Integration.** Each unit lands in two editions with identical wording:
   the platform lesson (SPA data parts + backend seed) and the document
   edition (docx + pdf in `download/`). The SPA load-time validator,
   `sync.py`, `catalogue_check.py` and the backend suite (113 tests,
   `FDE_DB=pglite npm test`) must all pass after every unit.
5. **Verification before marking done.** A unit is marked complete only after:
   content generated, integrated, rendered (headless Chromium page check),
   verified against its syllabus entry, and recorded here.
6. **Stop and wait.** After each chapter: update this record, then stop and wait
   for the client's explicit **NEXT** instruction.
7. **Platform identifiers.** 2026-track school key `S` (DB stores school keys
   as char(1); A–G belong to the 2025-26 foundation track). New-curriculum
   schools A–G map to S, T, U, V, W, X, Y; schools H–R use their real letters
   (free). Stage ids `ps1…ps4` as their schools open (ps1 = Stage S1, number
   19). Course ids `fde_<code>` (fde_a1, fde_a2, …), catalogue-code-less (like
   `start`). Lesson ids: 2–3 letters + number, matching `^[a-z]+-\d+$`
   (fda-1 = A1-C01-L01; fda-2 will be A1-C01-L02; a fresh prefix per course:
   fda = A1, fdb = A2, fdb1? — no: use fda…fdz; when exhausted, fdaa…).
   Lesson order within a course follows the curriculum; quiz codes
   `quiz-<lesson id>`; seed lessons carry `stageNumber` of their ps-stage.

## Completed-unit ledger

| Unit | Lesson title | Hours | Status |
|---|---|---|---|
| A1-C01-L01 | What Does a Forward Deployed Engineer Actually Do? | 1.5 h | generated, integrated, verified — platform lesson `fda-1` + docx/pdf edition; quiz `quiz-fda-1` (3 questions); 2026-12-08 |
| A1-C01-L02 | From Field Engineering to Forward Deployment: Origins of the Role | 1.0 h | generated, integrated, verified — platform lesson `fda-2` + docx/pdf edition; quiz `quiz-fda-2` (3 questions); full-coverage check passing; 2026-12-08 |
| A1-C01-L03 | Where FDEs Sit: Org Charts, Teams and Triggering Conditions | 0.5 h | generated, integrated, verified — platform lesson `fda-3` + docx/pdf edition; quiz `quiz-fda-3` (3 questions); full-coverage check passing; 2026-12-08 |
| A1-C02-L01 | Morning on Site: Stand-Ups, Customer Check-Ins and Daily Planning | 1.0 h | generated, integrated, verified — platform lesson `fda-4` + docx/pdf edition; quiz `quiz-fda-4` (3 questions); full-coverage check passing; 2026-12-08 |
| A1-C02-L02 | Midday Deep Work: Integration Tasks, Data Investigation and Problem Solving | 1.0 h | generated, integrated, verified — platform lesson `fda-5` + docx/pdf edition; quiz `quiz-fda-5` (3 questions); full-coverage check passing; 2026-12-08 |
| A1-C02-L03 | Afternoon Demos, Handovers and the End-of-Day Status Report | 1.0 h | generated, integrated, verified — platform lesson `fda-6` + docx/pdf edition; quiz `quiz-fda-6` (3 questions); full-coverage check passing; 2026-12-08 |

## Pending School A units (in order — 39 remaining)

| Unit | Lesson title | Hours | Status |
|---|---|---|---|
| A1-C03-L01 | Deliverable Types: Integrations, Configurations, Analyses, Runbooks and Enablement | 1.0 h | pending (next chapter) |
| A1-C03-L02 | FDE versus Software Engineer: Product Code versus Site Code | 1.0 h | pending |
| A1-C03-L03 | FDE versus Data Scientist, ML Engineer and Implementation Consultant | 1.0 h | pending |
| A1-C04-L01 | The Foundation Layer: Model Providers and GPU Infrastructure | 1.0 h | pending |
| A1-C04-L02 | Platforms and SaaS: Applied AI Products for Business Users | 1.0 h | pending |
| A1-C04-L03 | The Services Layer: Consultancies, Integrators and Managed Services | 1.0 h | pending |
| A1-C05-L01 | The Adoption Curve: Awareness, Pilot, Proof and Production Scale | 1.5 h | pending |
| A1-C05-L02 | Why AI Pilots Stall: Data Readiness, Trust, Skills and Compliance | 1.0 h | pending |
| A1-C05-L03 | Where Value Concentrates: Use Cases That Reach Production | 0.5 h | pending |
| A1-C06-L01 | Buyer Personas: Who Signs and What They Fear | 1.0 h | pending |
| A1-C06-L02 | User Personas: The People Who Actually Touch the System | 1.0 h | pending |
| A1-C06-L03 | Stakeholder Mapping for a Live Engagement | 1.0 h | pending |
| A1-C07-L01 | Programme Architecture: Stages, Schools and the Hour Map | 1.0 h | pending |
| A1-C07-L02 | Stage-by-Stage Tour: From Computing Foundations to Customer Delivery | 1.0 h | pending |
| A1-C07-L03 | The Assessment Model: Quizzes, Assignments, Projects and Gates | 1.0 h | pending |
| A1-C07-L04 | Portfolio-First Learning: Evidence over Certificates | 1.0 h | pending |
| A1-C08-L01 | The Weekly Study Workflow: Plan, Learn, Build, Reflect, Publish | 1.0 h | pending |
| A1-C08-L02 | Your Learning Environment: Notes, Tasks and Knowledge Base | 1.0 h | pending |
| A1-C08-L03 | The Personal Learning Plan: Drafting Yours | 1.0 h | pending |
| A2-C01-L01 | Email Anatomy: Subject Lines, Opening Context and One Clear Ask | 1.0 h | pending |
| A2-C01-L02 | The Weekly Status Update: Progress, Plan, Risks and Asks | 1.5 h | pending |
| A2-C01-L03 | Tone, Register and Plain Language for Customer-Facing Engineers | 1.0 h | pending |
| A2-C01-L04 | The Editing Pass: Cutting Words, Formatting for Skimmers, Proofreading | 0.5 h | pending |
| A2-C02-L01 | Before the Meeting: Agendas, Roles and Desired Outcomes | 1.0 h | pending |
| A2-C02-L02 | Live Note-Taking: Capturing Decisions, Actions and Open Questions | 1.0 h | pending |
| A2-C02-L03 | Publishing Minutes and Chasing Action Items | 1.0 h | pending |
| A2-C02-L04 | Async-First Collaboration: Channels, Threads and Time Zones | 1.0 h | pending |
| A2-C03-L01 | Documentation Types: READMEs, Runbooks and Decision Records | 1.0 h | pending |
| A2-C03-L02 | Writing for Rereaders: Structure, Headings and Searchability | 1.5 h | pending |
| A2-C03-L03 | The Documentation Habit: Personal Knowledge Bases and Team Norms | 0.5 h | pending |
| A2-C04-L01 | Earning Trusted-Advisor Status: Consulting Behaviours That Work | 1.0 h | pending |
| A2-C04-L02 | Expectation Management: Scope, Timelines and Bad News Early | 1.5 h | pending |
| A2-C04-L03 | Saying No, Offering Alternatives and Escalating Well | 0.5 h | pending |
| A2-C05-L01 | Roles on a Delivery Team: FDE, PM, SWE and Customer Counterparts | 1.0 h | pending |
| A2-C05-L02 | Remote Collaboration Tools, Hybrid Meetings and Etiquette | 1.0 h | pending |
| A2-C05-L03 | Time Management for Field Engineers: Calendars, Focus and Travel | 1.0 h | pending |
| A2-C06-L01 | Giving and Receiving Feedback: The SBI Model in Practice | 1.0 h | pending |
| A2-C06-L02 | Professional Ethics: Data Privacy, Honesty and Scope Boundaries | 1.0 h | pending |
| A2-C06-L03 | Your First 90 Days as a Junior FDE | 1.0 h | pending |

After School A: Schools B–R in course order (B1, B2, B3, C1, C2, C3, D1, D2,
E1, E2, E3, F1, F2, F3, G1, G2, H1, H2, I1, I2, J1, J2, K1, K2, L1, L2, M1,
M2, M3, N1, N2, N3, O1, O2, P1, P2, Q1, Q2, R1, R2) — chapter numbers
continuous within each course, lesson numbers continuous within each chapter,
exactly as the master curriculum specifies them.

## Round log

- **2026-12-08 — first execution.** Prompts 1–3 implemented and verified
  (audit report, School A master curriculum architecture + dependency map,
  School A detailed syllabus catalogue — all compiled from the authoritative
  PDF, nothing invented). Revised Prompt 4 executed for A1-C01-L01: complete
  educational content covering all four topics, all terminology, the
  demonstration and the hands-on activity; integrated as platform lesson
  `fda-1` (school S / stage ps1 / courses fde_a1 + fde_a2 entered, migration
  0012, seed + quizzes regenerated, tests updated to the new honest counts,
  113/113 green) and as the document edition. This record created. Stopped —
  awaiting NEXT.
- **2026-12-08 — second execution (chapter completion round).** Client
  instruction: complete chapter A1-C01 in one response (L01–L03) and push to
  GitHub. A1-C01-L02 and A1-C01-L03 generated under the same binding rules —
  every topic, concept, term, example and hands-on element of their syllabus
  entries covered (machine-checked by `coverage_check_l02l03.py`: FULL
  COVERAGE); integrated as platform lessons `fda-2` (60 min) and `fda-3`
  (30 min) with quizzes `quiz-fda-2`/`quiz-fda-3` (seed positions 2 and 3 in
  chapter A1-C01); tests updated to 37 seeded lessons; SPA rebuilt; sync.py
  A–D green; catalogue_check 45/45; headless render of all three lesson pages
  green with no page errors; 113/113 backend tests; document editions (docx +
  PDF) for both units verified page-by-page. Progress record and TRACKING.md
  updated. Delivery to GitHub: pushed directly in four commits — migrations
  0012 + this record (b90fee34), TRACKING.md (8173ad0, byte-verified), and the
  complete lesson texts `fda2_lesson.js`/`fda3_lesson.js` (ee8267f). The
  remaining platform files (data1/6/9, views, checks, tests, rebuilt SPA,
  seed with 37 lessons, document editions) are packaged byte-verified in
  `download/FDE_GitHub_Sync_2026-12-08.zip` with one-command push scripts
  (`push-to-github.cmd` / `.sh`) — run one of them from a clone of
  `AshfaqAIML/Forward-Deployment-Engineer` to land them on main. Chapter
  A1-C01 complete. Stopped — awaiting NEXT (next entry: A1-C02-L01).
- **2026-12-08 — third execution (chapter A1-C02 round, GitHub landed directly).**
  Client instruction: "nxt chptr" — chapter A1-C02 (L01–L03) in one response,
  then commit and push to GitHub. All three lessons generated under the same
  binding rules — every topic, concept, term, example and hands-on element of
  their syllabus entries covered, machine-checked by `coverage_check_c02.py`:
  FULL COVERAGE (lesson fields + all six chapter terms). Integrated as
  platform lessons `fda-4`/`fda-5`/`fda-6` (60 min each, seed positions 1–3
  in chapter A1-C02) with quizzes `quiz-fda-4/5/6`; tests updated to 40 seeded
  lessons (37→40); SPA rebuilt; sync.py A–D green; catalogue_check 45/45;
  headless render of all three lesson pages green with no page errors
  (`lesson_render_check_c02.py`); 113/113 backend tests; document editions
  (docx + PDF) for all three units generated and verified page-by-page
  (8 pages each, no placeholders, structure verified). Lesson texts pushed
  directly to GitHub in two commits (9278f833 + 7c1411f7); the ledger landed
  at 9f9a0ff6; the remaining platform files ride in the rebuilt
  `download/FDE_GitHub_Sync_2026-12-08.zip` with one-command push scripts.
  Progress record, TRACKING.md and the ledger updated; workflow rules 1 and 6
  amended to the chapter-per-execution granularity the client set. Chapter
  A1-C02 complete. Stopped — awaiting NEXT (next entry: A1-C03-L01).
