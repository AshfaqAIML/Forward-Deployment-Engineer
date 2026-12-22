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
| Completed units | A1-C01-L01 — What Does a Forward Deployed Engineer Actually Do? (1.5 h) · A1-C01-L02 — From Field Engineering to Forward Deployment: Origins of the Role (1 h) · A1-C01-L03 — Where FDEs Sit: Org Charts, Teams and Triggering Conditions (0.5 h) · A1-C02-L01 — Morning on Site: Stand-Ups, Customer Check-Ins and Daily Planning (1 h) · A1-C02-L02 — Midday Deep Work: Integration Tasks, Data Investigation and Problem Solving (1 h) · A1-C02-L03 — Afternoon Demos, Handovers and the End-of-Day Status Report (1 h) · A1-C03-L01 — Deliverable Types: Integrations, Configurations, Analyses, Runbooks and Enablement (1 h) · A1-C03-L02 — FDE versus Software Engineer: Product Code versus Site Code (1 h) · A1-C03-L03 — FDE versus Data Scientist, ML Engineer and Implementation Consultant (1 h) · A1-C04-L01 — The Foundation Layer: Model Providers and GPU Infrastructure (1 h) · A1-C04-L02 — Platforms and SaaS: Applied AI Products for Business Users (1 h) · A1-C04-L03 — The Services Layer: Consultancies, Integrators and Managed Services (1 h) · A1-C05-L01 — The Adoption Curve: Awareness, Pilot, Proof and Production Scale (1.5 h) · A1-C05-L02 — Why AI Pilots Stall: Data Readiness, Trust, Skills and Compliance (1 h) · A1-C05-L03 — Where Value Concentrates: Use Cases That Reach Production (0.5 h) · A1-C06-L01 — Buyer Personas: Who Signs and What They Fear (1 h) · A1-C06-L02 — User Personas: The People Who Actually Touch the System (1 h) · A1-C06-L03 — Stakeholder Mapping for a Live Engagement (1 h) · A1-C07-L01 — Programme Architecture: Stages, Schools and the Hour Map (1 h) · A1-C07-L02 — Stage-by-Stage Tour: From Computing Foundations to Customer Delivery (1 h) · A1-C07-L03 — The Assessment Model: Quizzes, Assignments, Projects and Gates (1 h) · A1-C07-L04 — Portfolio-First Learning: Evidence over Certificates (1 h) · A1-C08-L01 — The Weekly Study Workflow: Plan, Learn, Build, Reflect, Publish (1 h) · A1-C08-L02 — Your Learning Environment: Notes, Tasks and Reference Tracking (1 h) · A1-C08-L03 — Drafting the Personal Learning Plan (1 h) · A2-C01-L01 — Email Anatomy: Subject Lines, Opening Context and One Clear Ask (1 h) · A2-C01-L02 — The Weekly Status Update: Progress, Plan, Risks and Asks (1.5 h) · A2-C01-L03 — Tone, Register and Plain Language for Customer-Facing Engineers (1 h) · A2-C01-L04 — The Editing Pass: Cutting Words, Formatting for Skimmers, Proofreading (0.5 h) · A2-C02-L01 — Before the Meeting: Agendas, Roles and Desired Outcomes (1 h) · A2-C02-L02 — Live Note-Taking: Capturing Decisions, Actions and Open Questions (1 h) · A2-C02-L03 — Publishing Minutes and Chasing Action Items (1 h) · A2-C02-L04 — Async-First Collaboration: Channels, Threads and Time Zones (1 h) · A2-C03-L01 — Documentation Types: READMEs, Runbooks, Decision Records (1 h) · A2-C03-L02 — Writing for Rereaders: Structure, Headings and Searchability (1.5 h) · A2-C03-L03 — The Documentation Habit: Personal Knowledge Bases and Team Norms (0.5 h) · A2-C04-L01 — Earning Trusted-Advisor Status: Consulting Behaviours That Work (1 h) · A2-C04-L02 — Expectation Management: Scope, Timelines and Bad News Early (1.5 h) · A2-C04-L03 — Saying No, Offering Alternatives and Escalating Well (0.5 h) · A2-C05-L01 — Roles on a Delivery Team: FDE, PM, SWE and Customer Counterparts (1 h) · A2-C05-L02 — Remote Collaboration Tools, Hybrid Meetings and Etiquette (1 h) · A2-C05-L03 — Time Management for Field Engineers: Calendars, Focus and Travel (1 h) · A2-C06-L01 — Giving and Receiving Feedback: The SBI Model in Practice (1 h) · A2-C06-L02 — Professional Ethics: Data Privacy, Honesty and Scope Boundaries (1 h) · A2-C06-L03 — Your First 90 Days as a Junior FDE (1 h) · B1-C01-L01 — What a Computer Actually Is: Input, Processing, Output (1.5 h) · B1-C01-L02 — Inside the CPU: The Fetch-Decode-Execute Cycle (1.5 h) · B1-C01-L03 — From Registers to Hard Drives: The Memory Hierarchy (1 h) |
| Current position | B1-C01-L03 — generated, integrated, rendered and verified (2026-12-21); **chapter B1-C01 complete (3 of 3 lessons, 4 guided hours); Course B1 at 3 of 24 lessons, B1-M01 at 1 chapter complete; School A remains complete (45 of 45)** |
| Next entry | **B1-C02-L01 — Counting in Binary: How Two Digits Represent Any Number (1 h)** — Chapter B1-C02: Bits, Bytes and Number Systems: How Computers Represent Everything (3.5 h; three lessons); continue Course B1, School B, prefix `fdc`, school key `T`, course id `fde_b1` |
| Pending units | 940 of 988, in master-curriculum order: School A is finished; School B is in progress — continue Schools B–R in course order (B1 → B2 → B3 → C1 → … → R2), chapter numbers continuous within each course, lesson numbers continuous within each chapter |
| Implementation status | Platform lessons `fda-1` … `fda-25` + `fdb-1` … `fdb-20` + `fdc-1` … `fdc-3` are integrated in SPA sources and backend seed; B1 adds 3 published lessons and 3 quizzes (82 lessons + 82 quizzes total). Split SPA rebuild is byte-reproducible at 42 chunks; generated JavaScript syntax checks pass. Migration `0013_school_key_mapping` separates the 2026 curriculum school key from the shared track phase while preserving legacy A–G equality. GitHub Actions run `50738102669` passed the full backend suite (115/115) and the headless Chrome SPA smoke test. Course `fde_b1` is `in_progress`; seed catalogue has 55 courses (12 available: 6 published + 6 in progress; 43 planned). Editorial files: learner Markdown/DOCX/PDF and instructor answer-key Markdown/DOCX/PDF delivered separately; SVG figures and source register are committed under `download/fde-chapters/B1-C01/`. |
| Progress snapshot | Programme: 48 of 988 lessons (4.9%). School A: 45 of 45 — **complete, the programme's first finished school**. Course A1: 25 of 25 — complete. Course A2: 20 of 20 — complete. Course B1: 3 of 24 — in progress; B1-C01 complete and B1-M01 has started. Modules complete: 5 of 109. Chapters complete: 15 of 288. Next: B1-C02 — Bits, Bytes and Number Systems: How Computers Represent Everything. |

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
   edition (docx + pdf). The SPA load-time validator, course build,
   `catalogue_check.py` and the full backend suite (`FDE_DB=pglite npm test`)
   must all pass after every unit.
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
   (fda-1 = A1-C01-L01; fda-2 = A1-C01-L02; a fresh prefix per course:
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
| A1-C03-L01 | Deliverable Types: Integrations, Configurations, Analyses, Runbooks and Enablement | 1.0 h | generated, integrated, verified — platform lesson `fda-7` + docx/pdf edition; quiz `quiz-fda-7` (3 questions); full-coverage check passing; 2026-12-09 |
| A1-C03-L02 | FDE versus Software Engineer: Product Code versus Site Code | 1.0 h | generated, integrated, verified — platform lesson `fda-8` + docx/pdf edition; quiz `quiz-fda-8` (3 questions); full-coverage check passing; 2026-12-09 |
| A1-C03-L03 | FDE versus Data Scientist, ML Engineer and Implementation Consultant | 1.0 h | generated, integrated, verified — platform lesson `fda-9` + docx/pdf edition; quiz `quiz-fda-9` (3 questions); full-coverage check passing; 2026-12-09 |
| A1-C04-L01 | The Foundation Layer: Model Providers and GPU Infrastructure | 1.0 h | generated, integrated, verified — platform lesson `fda-10` + docx/pdf edition; quiz `quiz-fda-10` (3 questions); full-coverage check passing; 2026-12-09 |
| A1-C04-L02 | Platforms and SaaS: Applied AI Products for Business Users | 1.0 h | generated, integrated, verified — platform lesson `fda-11` + docx/pdf edition; quiz `quiz-fda-11` (3 questions); full-coverage check passing; 2026-12-09 |
| A1-C04-L03 | The Services Layer: Consultancies, Integrators and Managed Services | 1.0 h | generated, integrated, verified — platform lesson `fda-12` + docx/pdf edition; quiz `quiz-fda-12` (3 questions); full-coverage check passing; 2026-12-09 |
| A1-C05-L01 | The Adoption Curve: Awareness, Pilot, Proof and Production Scale | 1.5 h | generated, integrated, verified — platform lesson `fda-13`; quiz `quiz-fda-13` (3 questions); coverage_check_c05 FULL COVERAGE; document edition delivered with the A1-C06 round (docx + pdf); 2026-12-09 |
| A1-C05-L02 | Why AI Pilots Stall: Data Readiness, Trust, Skills and Compliance | 1.0 h | generated, integrated, verified — platform lesson `fda-14`; quiz `quiz-fda-14` (3 questions); coverage_check_c05 FULL COVERAGE; document edition delivered with the A1-C06 round (docx + pdf); 2026-12-09 |
| A1-C05-L03 | Where Value Concentrates: Use Cases That Reach Production | 0.5 h | generated, integrated, verified — platform lesson `fda-15`; quiz `quiz-fda-15` (3 questions); coverage_check_c05 FULL COVERAGE; document edition delivered with the A1-C06 round (docx + pdf); 2026-12-09 |
| A1-C06-L01 | Buyer Personas: Who Signs and What They Fear | 1.0 h | generated, integrated, verified — platform lesson `fda-16`; quiz `quiz-fda-16` (3 questions); coverage_check_c06 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A1-C06-L02 | User Personas: The People Who Actually Touch the System | 1.0 h | generated, integrated, verified — platform lesson `fda-17`; quiz `quiz-fda-17` (3 questions); coverage_check_c06 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A1-C06-L03 | Stakeholder Mapping for a Live Engagement | 1.0 h | generated, integrated, verified — platform lesson `fda-18`; quiz `quiz-fda-18` (3 questions); coverage_check_c06 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A1-C07-L01 | Programme Architecture: Stages, Schools and the Hour Map | 1.0 h | generated, integrated, verified — platform lesson `fda-19`; quiz `quiz-fda-19` (3 questions); coverage_check_c07 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A1-C07-L02 | Stage-by-Stage Tour: From Computing Foundations to Customer Delivery | 1.0 h | generated, integrated, verified — platform lesson `fda-20`; quiz `quiz-fda-20` (3 questions); coverage_check_c07 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A1-C07-L03 | The Assessment Model: Quizzes, Assignments, Projects and Gates | 1.0 h | generated, integrated, verified — platform lesson `fda-21`; quiz `quiz-fda-21` (3 questions); coverage_check_c07 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A1-C07-L04 | Portfolio-First Learning: Evidence over Certificates | 1.0 h | generated, integrated, verified — platform lesson `fda-22`; quiz `quiz-fda-22` (3 questions); coverage_check_c07 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A1-C08-L01 | The Weekly Study Workflow: Plan, Learn, Build, Reflect, Publish | 1.0 h | generated, integrated, verified — platform lesson `fda-23`; quiz `quiz-fda-23` (3 questions); coverage_check_c08 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A1-C08-L02 | Your Learning Environment: Notes, Tasks and Reference Tracking | 1.0 h | generated, integrated, verified — platform lesson `fda-24`; quiz `quiz-fda-24` (3 questions); coverage_check_c08 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A1-C08-L03 | Drafting the Personal Learning Plan | 1.0 h | generated, integrated, verified — platform lesson `fda-25`; quiz `quiz-fda-25` (3 questions); coverage_check_c08 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A1-C08 complete, module A1-M03 complete, Course A1 complete |
| A2-C01-L01 | Email Anatomy: Subject Lines, Opening Context and One Clear Ask | 1.0 h | generated, integrated, verified — platform lesson `fdb-1`; quiz `quiz-fdb-1` (3 questions); coverage_check_a2c01 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — Course A2 opens (first lesson of the 20-lesson course) |
| A2-C01-L02 | The Weekly Status Update: Progress, Plan, Risks and Asks | 1.5 h | generated, integrated, verified — platform lesson `fdb-2`; quiz `quiz-fdb-2` (3 questions); coverage_check_a2c01 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A2-C01-L03 | Tone, Register and Plain Language for Customer-Facing Engineers | 1.0 h | generated, integrated, verified — platform lesson `fdb-3`; quiz `quiz-fdb-3` (3 questions); coverage_check_a2c01 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A2-C01-L04 | The Editing Pass: Cutting Words, Formatting for Skimmers, Proofreading | 0.5 h | generated, integrated, verified — platform lesson `fdb-4`; quiz `quiz-fdb-4` (3 questions); coverage_check_a2c01 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C01 complete (4 of 4, the programme's second four-lesson chapter) |
| A2-C02-L01 | Before the Meeting: Agendas, Roles and Desired Outcomes | 1.0 h | generated, integrated, verified — platform lesson `fdb-5`; quiz `quiz-fdb-5` (3 questions); coverage_check_a2c02 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A2-C02-L02 | Live Note-Taking: Capturing Decisions, Actions and Open Questions | 1.0 h | generated, integrated, verified — platform lesson `fdb-6`; quiz `quiz-fdb-6` (3 questions); coverage_check_a2c02 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A2-C02-L03 | Publishing Minutes and Chasing Action Items | 1.0 h | generated, integrated, verified — platform lesson `fdb-7`; quiz `quiz-fdb-7` (3 questions); coverage_check_a2c02 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A2-C02-L04 | Async-First Collaboration: Channels, Threads and Time Zones | 1.0 h | generated, integrated, verified — platform lesson `fdb-8`; quiz `quiz-fdb-8` (3 questions); coverage_check_a2c02 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C02 complete (4 of 4) — Course A2 at 8 of 20 |
| A2-C03-L01 | Documentation Types: READMEs, Runbooks, Decision Records | 1.0 h | generated, integrated, verified — platform lesson `fdb-9`; quiz `quiz-fdb-9` (3 questions); coverage_check_a2c03 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C03 opens (first lesson of the module's final chapter) |
| A2-C03-L02 | Writing for Rereaders: Structure, Headings and Searchability | 1.5 h | generated, integrated, verified — platform lesson `fdb-10`; quiz `quiz-fdb-10` (3 questions); coverage_check_a2c03 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A2-C03-L03 | The Documentation Habit: Personal Knowledge Bases and Team Norms | 0.5 h | generated, integrated, verified — platform lesson `fdb-11`; quiz `quiz-fdb-11` (3 questions); coverage_check_a2c03 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C03 complete (3 of 3), module A2-M01 complete — Course A2 at 11 of 20 |
| A2-C04-L01 | Earning Trusted-Advisor Status: Consulting Behaviours That Work | 1.0 h | generated, integrated, verified — platform lesson `fdb-12`; quiz `quiz-fdb-12` (3 questions); coverage_check_a2c04 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C04 opens (first lesson of module A2-M02, Consulting Mindset, Teamwork and Remote Collaboration) |
| A2-C04-L02 | Expectation Management: Scope, Timelines and Bad News Early | 1.5 h | generated, integrated, verified — platform lesson `fdb-13`; quiz `quiz-fdb-13` (3 questions); coverage_check_a2c04 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A2-C04-L03 | Saying No, Offering Alternatives and Escalating Well | 0.5 h | generated, integrated, verified — platform lesson `fdb-14`; quiz `quiz-fdb-14` (3 questions); coverage_check_a2c04 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C04 complete (3 of 3), module A2-M02 open at one of three chapters — Course A2 at 14 of 20 |
| A2-C05-L01 | Roles on a Delivery Team: FDE, PM, SWE and Customer Counterparts | 1.0 h | generated, integrated, verified — platform lesson `fdb-15`; quiz `quiz-fdb-15` (3 questions); coverage_check_a2c05 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C05 opens (second chapter of module A2-M02, Consulting Mindset, Teamwork and Remote Collaboration) |
| A2-C05-L02 | Remote Collaboration Tools, Hybrid Meetings and Etiquette | 1.0 h | generated, integrated, verified — platform lesson `fdb-16`; quiz `quiz-fdb-16` (3 questions); coverage_check_a2c05 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A2-C05-L03 | Time Management for Field Engineers: Calendars, Focus and Travel | 1.0 h | generated, integrated, verified — platform lesson `fdb-17`; quiz `quiz-fdb-17` (3 questions); coverage_check_a2c05 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C05 complete (3 of 3), module A2-M02 open at two of three chapters — Course A2 at 17 of 20 |
| A2-C06-L01 | Giving and Receiving Feedback: The SBI Model in Practice | 1.0 h | generated, integrated, verified — platform lesson `fdb-18`; quiz `quiz-fdb-18` (3 questions); coverage_check_a2c06 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C06 opens (the final chapter of module A2-M02, Consulting Mindset, Teamwork and Remote Collaboration) |
| A2-C06-L02 | Professional Ethics: Data Privacy, Honesty and Scope Boundaries | 1.0 h | generated, integrated, verified — platform lesson `fdb-19`; quiz `quiz-fdb-19` (3 questions); coverage_check_a2c06 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |
| A2-C06-L03 | Your First 90 Days as a Junior FDE | 1.0 h | generated, integrated, verified — platform lesson `fdb-20`; quiz `quiz-fdb-20` (3 questions); coverage_check_a2c06 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C06 complete (3 of 3), module A2-M02 complete, Course A2 complete (20 of 20), **School A complete (45 of 45 — the programme's first finished school)** |

| B1-C01-L01 | What a Computer Actually Is: Input, Processing, Output | 1.5 h | generated, integrated, verified — platform lesson `fdc-1` + quiz `quiz-fdc-1` (3 questions); learner Markdown/DOCX/PDF edition; 2026-12-21 |
| B1-C01-L02 | Inside the CPU: The Fetch-Decode-Execute Cycle | 1.5 h | generated, integrated, verified — platform lesson `fdc-2` + quiz `quiz-fdc-2` (3 questions); learner Markdown/DOCX/PDF edition; 2026-12-21 |
| B1-C01-L03 | From Registers to Hard Drives: The Memory Hierarchy | 1.0 h | generated, integrated, verified — platform lesson `fdc-3` + quiz `quiz-fdc-3` (3 questions); learner Markdown/DOCX/PDF edition; 2026-12-21 — B1-C01 complete (3/3); 18-page learner PDF and 4-page instructor PDF verified; CI 115/115 and headless Chrome smoke test passed |

## Pending School A units (none remaining — the school is complete, 45 of 45)

| Unit | Lesson title | Hours | Status |
|---|---|---|---|
| A2-C01-L01 | Email Anatomy: Subject Lines, Opening Context and One Clear Ask | 1.0 h | **done** — see ledger above |
| A2-C01-L02 | The Weekly Status Update: Progress, Plan, Risks and Asks | 1.5 h | **done** — see ledger above |
| A2-C01-L03 | Tone, Register and Plain Language for Customer-Facing Engineers | 1.0 h | **done** — see ledger above |
| A2-C01-L04 | The Editing Pass: Cutting Words, Formatting for Skimmers, Proofreading | 0.5 h | **done** — see ledger above |
| A2-C02-L01 | Before the Meeting: Agendas, Roles and Desired Outcomes | 1.0 h | **done** — see ledger above |
| A2-C02-L02 | Live Note-Taking: Capturing Decisions, Actions and Open Questions | 1.0 h | **done** — see ledger above |
| A2-C02-L03 | Publishing Minutes and Chasing Action Items | 1.0 h | **done** — see ledger above |
| A2-C02-L04 | Async-First Collaboration: Channels, Threads and Time Zones | 1.0 h | **done** — see ledger above |
| A2-C03-L01 | Documentation Types: READMEs, Runbooks, Decision Records | 1.0 h | **done** — see ledger above |
| A2-C03-L02 | Writing for Rereaders: Structure, Headings and Searchability | 1.5 h | **done** — see ledger above |
| A2-C03-L03 | The Documentation Habit: Personal Knowledge Bases and Team Norms | 0.5 h | **done** — see ledger above |
| A2-C04-L01 | Earning Trusted-Advisor Status: Consulting Behaviours That Work | 1.0 h | **done** — see ledger above |
| A2-C04-L02 | Expectation Management: Scope, Timelines and Bad News Early | 1.5 h | **done** — see ledger above |
| A2-C04-L03 | Saying No, Offering Alternatives and Escalating Well | 0.5 h | **done** — see ledger above |
| A2-C05-L01 | Roles on a Delivery Team: FDE, PM, SWE and Customer Counterparts | 1.0 h | **done** — see ledger above |
| A2-C05-L02 | Remote Collaboration Tools, Hybrid Meetings and Etiquette | 1.0 h | **done** — see ledger above |
| A2-C05-L03 | Time Management for Field Engineers: Calendars, Focus and Travel | 1.0 h | **done** — see ledger above |
| A2-C06-L01 | Giving and Receiving Feedback: The SBI Model in Practice | 1.0 h | **done** — see ledger above |
| A2-C06-L02 | Professional Ethics: Data Privacy, Honesty and Scope Boundaries | 1.0 h | **done** — see ledger above |
| A2-C06-L03 | Your First 90 Days as a Junior FDE | 1.0 h | **done** — see ledger above |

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
  COVERAGE); integrated as platform lessons `fda-2` (60 min) and `fda-3` (30
  min) with quizzes `quiz-fda-2`/`quiz-fda-3` (seed positions 2 and 3 in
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
  binding rules — every topic, concept, term, example and hands-on element
  of their syllabus entries covered, machine-checked by `coverage_check_c02.py`:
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
- **2026-12-09 — fourth execution (chapter A1-C03 round, platform state landed
  directly).** Client instruction: "next" — chapter A1-C03 (L01–L03) in one
  response, integrated, verified, committed and pushed to GitHub. All three
  lessons generated under the same binding rules — every topic, concept,
  term, example and hands-on element of their syllabus entries covered,
  machine-checked by `coverage_check_c03.py`: FULL COVERAGE (lesson fields +
  all six chapter terms + all three chapter examples, applications and
  exercises; the eight-outcome mapping sourced from the programme's own
  Part-I 'Programme Learning Outcomes' list, 11 items, with the three
  specialist-platform exclusions named honestly). Integrated as platform
  lessons `fda-7`/`fda-8`/`fda-9` (60 min each, seed positions 1–3 in chapter
  A1-C03, new chapter title) with quizzes `quiz-fda-7/8/9` and full
  simplerExample/nextChallenge enrichment; tests updated to 43 seeded lessons
  and 43 quizzes (40→43, including the 500/43 and 400/43 percentage
  assertions); one dependency reinstall (@electric-sql/pglite lost to a
  sandbox recycle) then 113/113 backend tests; SPA rebuilt (641 KB); sync.py
  A–D green; catalogue_check 45/45; headless render of all three lesson pages
  green with no page errors (`lesson_render_check_c03.py`), screenshots
  non-blank; document editions (docx + PDF) for all three units generated and
  verified page-by-page (7–9 pages, no placeholders, `verify_pdf.py`
  ALL CHECKS PASSED). Delivery to GitHub: the chapter's lesson texts
  (`fda7/8/9_lesson.js`) and the round's scripts (generation, integration,
  seed-update, coverage and render checkers, docgen, zip builder) pushed
  directly in staged commits, together with the three patched backend test
  files (re-patched from the repo copies: 43 lessons / 43 quizzes) and the
  updated progress records (FDE_Programme_Progress.md, TRACKING.md). The bulk
  platform files whose bytes cannot travel the text-only tool channel —
  data1.js (fda-1…9), the 43-lesson backend seed, the rebuilt SPA (frontend
  html + backend public/index.html) — and the eighteen document editions
  (C01/C02/C03 docx + pdf) ride in `download/FDE_GitHub_Sync_2026-12-09.zip`
  (byte-verified from disk, SHA256SUMS, one-command push scripts); it
  supersedes the 2026-12-08 zips. Progress record, TRACKING.md and the ledger
  updated. Chapter A1-C03 complete. Stopped — awaiting NEXT (next entry:
  A1-C04-L01).
- **2026-12-09 — fifth execution (chapter A1-C04 round, Module A1-M02 opens).**
  Client instruction: "next" — chapter A1-C04 (L01–L03) in one response,
  integrated, verified, committed and pushed to GitHub. All three lessons
  generated under the same binding rules — every topic, concept, term, example
  and hands-on element of their syllabus entries covered, machine-checked by
  `coverage_check_c04.py`: FULL COVERAGE (lesson fields for all three units +
  all six chapter terms, all three chapter examples, all three chapter
  applications and all three chapter exercises). The chapter's through-line
  artefact is the learner's personal three-layer industry map, completed
  lesson by lesson (foundation row → platform/SaaS row → services row + hiring
  marks), with the Meridian Bank case study carried through and the next
  chapter (A1-C05, the adoption curve) signposted in the closer. Integrated as
  platform lessons `fda-10`/`fda-11`/`fda-12` (60 min each, seed positions 1–3
  in the new chapter A1-C04 of module A1-M02, which the course page groups
  automatically) with quizzes `quiz-fda-10/11/12` and full
  simplerExample/nextChallenge enrichment; tests updated to 46 seeded lessons
  and 46 quizzes (43→46, including the 500/46 and 400/46 percentage
  assertions); one dependency reinstall (@electric-sql/pglite lost to a
  sandbox recycle) then 113/113 backend tests (`FDE_DB=pglite npm test`); SPA
  rebuilt (705 KB); sync.py A–D green; catalogue_check 45/45; headless render
  of all three lesson pages + the course page (new module group and chapter
  card) green with no page errors (`lesson_render_check_c04.py`); document
  editions (docx + PDF) for all three units generated and verified page-by-page
  (7–8 pages, no placeholders, `verify_pdf.py` ALL CHECKS PASSED). Delivery to
  GitHub: the chapter's lesson texts (`fda10/11/12_lesson.js`) pushed as commit
  c716ac6b (git blob hashes byte-verified against the local files after a
  mid-session sandbox recycle — identical); the round's scripts (integrate,
  seed-update, coverage and render checkers, docgen, zip builder), the three
  patched backend test files (46 lessons / 46 quizzes) and the updated progress
  records (FDE_Programme_Progress.md, TRACKING.md) pushed in staged commits.
  The bulk platform files whose bytes cannot travel the text-only tool channel
  — data1.js (fda-1…12), the 46-lesson backend seed, the rebuilt SPA (frontend
  html + backend public/index.html) — and the twenty-four document editions
  (C01/C02/C03/C04 docx + pdf) ride in the rebuilt
  `download/FDE_GitHub_Sync_2026-12-09.zip` (cumulative, byte-verified from
  disk, SHA256SUMS, one-command push scripts); it supersedes all earlier zips.
  Progress record, TRACKING.md and the ledger updated. Chapter A1-C04
  complete. Stopped — awaiting NEXT (next entry: A1-C05-L01).
- **2026-12-09 — sixth execution (chapter A1-C05 round + professional README +
  live-site root-cause fix).** Client instruction: "next" — chapter A1-C05
  (L01–L03), integrated, verified, committed and pushed to GitHub; in the same
  execution the client also requested the repository's professional README
  (architecture, website schools, courses details, architecture pipeline, maps
  and graphs, "keep the preview and code always visible on the one side").
  All three lesson texts (authored under the binding rules — every topic,
  term, example and hands-on element of their syllabus entries covered,
  verified by `coverage_check_c05.py`: FULL COVERAGE, 57 field checks) were
  landed as `fda13/14/15_lesson.js` (commits 3bf60dc, 975b9be, dc716ea), with
  the checker itself pushed as commit 564f026 — all git blob hashes
  byte-verified identical to the authored files. README delivered in two
  steps: first the full professional document (commit 7a2dc41d — permanent
  Preview ↔ Code side-by-side navigation table, system architecture Mermaid
  diagram, the 2026 master curriculum architecture with code scheme and four
  stages, all 18 schools, all 42 courses, per-school technology stack,
  prerequisite dependency map, guided-hours xychart, stage distribution,
  machine-verified content production pipeline, assessment architecture and
  capstone rubric, progress status, repository map, quickstart, verification
  gates, curriculum generations, workflow rules; arithmetic machine-verified:
  1,130 h, 42 courses, stage shares), then a status refresh after the C05
  integration landed (commit 9b0d031 — A1-C05 marked complete, badges at
  15/988 lessons and 114/114 tests, seed 49 lessons + 49 quizzes, the
  `scripts/spa/` build-system row). This round completed the platform
  integration: SPA data part rebuilt with all fifteen lessons (766 KB),
  backend seed at 49 lessons + 49 quizzes with full
  simplerExample/nextChallenge enrichment, tests updated 46→49 (500/49,
  400/49 percentage assertions), 114/114 backend tests
  (`FDE_DB=pglite npm test`), sync.py A–D green; catalogue_check 45/45;
  headless render of all three lesson pages + course page + courses page green
  (`lesson_render_check_c05.py`, also verified over http against the split
  deployment).
  **Live-site diagnosis and permanent fix.** Root cause of the missing
  content on https://forward-deployment-engineer.vercel.app: every rebuilt
  SPA since round one rode in "sync zips" that were never pushed, so Vercel
  kept serving the pre-2026 build (last landed 2026-12-07). Fix landed in-repo:
  `scripts/spa/` now carries the full split-deployment build system —
  `manifest.json` + `build.mjs` assemble `public/index.html` +
  `public/app/*.js` (23 chunks) byte-for-byte reproducibly from the pinned
  legacy build (unchanged parts), four unified-diff patches (data1-catalogue,
  data6, data9, views1 — the 2026 changes), the 2026 glue, `fda1_lesson.js`
  (previously repo-missing) and the authored lesson texts; all pushes
  blob-verified byte-identical. The Node backend serves the split edition via
  the new `/app/:name` route (`src/routes/static.js` + `test/static.test.js`,
  114/114). Activation step (requires the account owner — the integration
  lacks workflow-write permission): add `.github/workflows/build-spa.yml`
  (content in the delivery zip) or grant the GitHub App "Workflows: read and
  write" — the workflow then regenerates and commits the deployment on every
  source push, and Vercel deploys it. Document editions for C05 ride the next
  round. Stopped — awaiting NEXT (next entry: A1-C06-L01).
- **2026-12-10 — seventh execution (chapter A1-C06 round; module A1-M02 closes;
  first full-files git push).** Client instruction: "next" — chapter A1-C06
  (L01–L03), integrated, verified, committed and pushed to GitHub. All three
  lessons authored under the binding rules — every topic, concept, term,
  example and hands-on element of their syllabus entries covered,
  machine-verified by `coverage_check_c06.py`: FULL COVERAGE (lesson fields
  for all three units + all six chapter terms, all three chapter examples,
  all three chapter applications and all three chapter exercises; the chapter
  through-line artefact is the Meridian Bank stakeholder pack: buyer persona
  cards, the user persona card with its adoption pitch, and the full
  eleven-stakeholder influence-interest map with RACI and communication
  cadences). Integrated as platform lessons `fda-16`/`fda-17`/`fda-18`
  (60 min each, seed positions 1–3 in chapter A1-C06) with quizzes
  `quiz-fda-16/17/18` and full simplerExample/nextChallenge enrichment; one
  erratum from the C05 round corrected in the seed (quiz-fda-15's
  nextChallenge now quotes the chapter's real title). Tests updated to 52
  seeded lessons and 52 quizzes (49→52, including the 500/52 and 400/52
  percentage assertions and the static bridge chunk 23→24), 114/114 backend
  tests (`FDE_DB=pglite npm test`). The split deployment grew to 26 chunks
  (nine fda pairs 04–12 push data2..views3 to 13–23, bridge 24, Schools
  25–26); the repo rebuild is byte-identical; `verify_c06_sources.py` shows
  the web data1 and the deployed chunks carry the same 18 lessons. Render
  checks ALL GREEN over both editions; smoke_test_spa 21/21; catalogue_check
  45/45 after repairing one stale needle that also failed against the
  pristine Round-74 production deployment (the check's "Lesson 1 —"
  expectation predated the lit1 view change). Document editions for C05
  (pending from the sixth execution) and C06: six docx + six pdf, verify_pdf
  ALL CHECKS PASSED. GitHub delivery: **the first full-files git push**
  (commit b468753) — lesson texts, round tooling, build system, the
  26-chunk deployment, the 52-lesson seed with its tests, and the twelve
  document editions all landed directly; the repo's backend is
  self-consistent again (its tests previously expected 46 lessons over a
  34-lesson seed); records in the round's second commit. sync.py A, C, D
  green; B fails by inherited design (the deployed edition is owned by
  `scripts/spa/build.mjs` since Round 74). Chapter A1-C06 complete —
  **module A1-M02 complete**. Stopped — awaiting NEXT (next entry:
  A1-C07-L01).
- **2026-12-10 — eighth execution (chapter A1-C07 round; module A1-M03 opens; first four-lesson chapter).** Client instruction: "next" — chapter A1-C07 (L01–L04, four lessons — the programme's first four-lesson chapter), integrated, verified, committed and pushed to GitHub. All four lessons authored under the binding rules — every topic, concept, term, example and hands-on element of their syllabus entries covered, machine-verified by `coverage_check_c07.py`: FULL COVERAGE (lesson fields for all four units + all six chapter terms, all three chapter examples, all three chapter applications and all four chapter exercises; the chapter's through-line artefact is the learner's personal orientation pack: the annotated programme map with twelve interest marks, the graduation letter with its capstone paragraph, the annotated assessment map for a sample course, and the portfolio teardown notes with five reusable patterns — the four inputs that A1-C08 turns into the Personal Learning Plan). Programme facts taught from the PDF v1.0's own architecture only (stages S1–S4 with titles, weeks 12/9/17/10, hours 270/220/405/235, schools A–D/E–G/H–N/O–R, pace ~24 h/wk, the six-level assessment model, the capstone rubric and pass rule, the seventeen-project ladder, the 42-course sequence with weeks; the four-point rubric scale and AI-use policy exist only in the pre-v1.0 draft and were deliberately not taught). Integrated as platform lessons `fda-19`/`fda-20`/`fda-21`/`fda-22` (60 min each, seed positions 1–4 in chapter A1-C07 of the new module A1-M03 group) with quizzes `quiz-fda-19/20/21/22` and full simplerExample/nextChallenge enrichment; tests updated to 56 seeded lessons and 56 quizzes (52→56, including the 500/56 and 400/56 percentage assertions and the static bridge chunk 24→26), 114/114 backend tests (`FDE_DB=pglite npm test`) — after one seed-side fix discovered by the suite: `update_seed_lessons_c07.mjs` must be followed by `apply_to_seed.mjs`, which attaches the new codes to `moduleChapters` (without it the quiz insert carries a NULL lesson_id and fails the `quizzes_check` constraint). The split deployment grew to 28 chunks (eleven fda pairs 04–14 push data2..views3 to 15–25, bridge 26, Schools 27–28); `scripts/web/build.py`'s transient chunk map renumbered alongside (its single-file edition rebuilt at 995 KB); the workspace-versus-repo chunk tree verified — 11 identical, 14 renamed-but-identical, chunk 12 differing only by fda-19's comment header at its tail (the standard chunk-boundary behaviour), 13/14 the new pairs. sync.py A, C, D green; B fails by inherited design (the deployed edition is owned by `scripts/spa/build.mjs` since Round 74). catalogue_check 45/45. Render checks ALL GREEN over both editions (`lesson_render_check_c07.py`: the single-file edition over file:// and the split deployment over http — course page with the new A1-M03 module group, all four lesson pages with quiz blocks, courses page, schools overview and the school-A page with its "Taught on the platform" chips; the Schools section is split-edition-only by design since Round 74, so its checks are gated on a served base URL); screenshots non-blank. MCS_TAUGHT needed no change — A1 has mapped to `fde_a1` since Round 74, so the new chapter shows taught automatically. Document editions: four docx + four pdf (8 pages each), `verify_pdf.py` ALL CHECKS PASSED, no placeholders, all five H1 sections present. Progress record and TRACKING updated. Chapter A1-C07 complete — **module A1-M03 open, Course A1 at 22 of 25 lessons**. Stopped — awaiting NEXT (next entry: A1-C08-L01).
- **2026-12-10 — ninth execution (chapter A1-C08 round; Course A1 complete).**
  Client instruction: "next" — chapter A1-C08 (L01–L03), integrated, verified,
  committed and pushed to GitHub. All three lessons authored under the binding
  rules — every topic, concept, term, example and hands-on element of their
  syllabus entries covered, machine-verified by `coverage_check_c08.py`: FULL
  COVERAGE (lesson fields for all three units + all six chapter terms — study
  workflow, spaced repetition, time blocking, learning plan, reflection log,
  commitment device — all three chapter examples, all three chapter
  applications and all three chapter exercises; the chapter's through-line is
  the study system itself: the personal weekly template with named time blocks
  for the five loop steps, the three-board learning environment seeded with
  programme notes and tasks, and the critiqued Personal Learning Plan with
  monthly checkpoints — Course A1's third assignment, collected by the final
  assessment). Integrated as platform lessons `fda-23`/`fda-24`/`fda-25`
  (60 min each, seed positions 1–3 in chapter A1-C08) with quizzes
  `quiz-fda-23/24/25` and full simplerExample/nextChallenge enrichment;
  tests updated to 59 seeded lessons and 59 quizzes (56→59, including the
  500/59 and 400/59 percentage assertions and the static bridge chunk
  26→28), 114/114 backend tests (`FDE_DB=pglite npm test`). The split
  deployment grew to 30 chunks (twelve fda pairs 04–15 plus the single fda-25
  at 16 push data2..views3 to 17–27, bridge 28, Schools 29–30);
  `scripts/web/build.py`'s chunk map renumbered alongside (its single-file
  edition rebuilt at 1,067 KB); the rebuild verified against the last committed
  deployment — 13 chunks byte-identical, 16 renamed or new, and one chunk
  (14-fda-21-22.js) differing only by the standard chunk-boundary behaviour
  (fda-23's comment header riding at its tail), the phenomenon documented in
  the C07 round. sync.py A, C, D green; B fails by inherited design (the
  deployed edition is owned by `scripts/spa/build.mjs` since Round 74).
  catalogue_check 45/45. Render checks ALL GREEN over both editions
  (`lesson_render_check_c08.py`: the single-file edition over file:// and the
  split deployment over http — course page with the new A1-C08 chapter, all
  three lesson pages with quiz blocks, courses page, schools overview, the
  school-A page with its taught chips, and the #/mcourse/A1 accordion expanded
  to module A1-M03 and chapter A1-C08 with its lesson rows; the Schools
  section is split-edition-only by design since Round 74, so its checks are
  gated on a served base URL); screenshots non-blank; all 30 chunks HTTP 200;
  smoke_test_spa 21/21 (the one expected health-API 404 on a static server).
  MCS_TAUGHT needed no change — A1 has mapped to `fde_a1` since Round 74, so
  the new chapter shows taught automatically. Document editions: three docx +
  three pdf (8 pages each), `verify_pdf.py` ALL CHECKS PASSED, no
  placeholders, all five H1 sections present. Progress record and TRACKING
  updated. Chapter A1-C08 complete — **module A1-M03 complete and Course A1
  complete (25 of 25 lessons — the programme's first finished course)**.
  Stopped — awaiting NEXT (next entry: A2-C01-L01).

- **2026-12-10 — Round 78 (chapter A2-C01 round, Course A2 opens).** Client
  instruction: "next" — chapter A2-C01 (L01–L04) in one response, integrated,
  verified, committed and pushed to GitHub. All four lessons generated under
  the binding rules — every topic, concept, term, example and hands-on
  element of their syllabus entries covered, machine-checked by
  `coverage_check_a2c01.py`: FULL COVERAGE (lesson fields + all six chapter
  terms + the three chapter examples, applications and exercises across the
  chapter). The course's running case study — Meridian Bank's document
  automation pilot (12 weeks, Priya Raman the sponsor, Marco Delgado the busy
  IT lead, Nadia Haddad the frontline reviewer, Wei Chen the PM; the R-07
  sandbox rate-limit story supplies the chapter's demonstrations) — is
  defined once in `a2_meridian_case_facts.py` and reused verbatim across the
  four lessons. Integrated as platform lessons `fdb-1` (60 min), `fdb-2`
  (90 min), `fdb-3` (60 min) and `fdb-4` (30 min) — the first `fdb`-prefix
  course after `fda` — with quizzes `quiz-fdb-1`…`quiz-fdb-4` and full
  simplerExample/nextChallenge enrichment; seed at 63 lessons + 63 quizzes
  (moduleChapters entry for the new chapter filled; fde_a2 course record
  flipped to in_progress in seed, catalogue and syllabus); tests updated to
  63 (percentage assertions 500/63 and 400/63; rbac 10→11 and contentPublish
  11→12 available-course counts) — 114/114 backend tests. Build system: the
  SPA build gained the per-course lesson-prefix generalization (fd+prefix,
  pairs never span courses), manifest `fdbFiles`, and chunk renumber 17-fdb-
  01-02/18-fdb-03-04 pushing data2..views3 to 19-29, bridge to 30 and Schools
  to 31-32 (32 chunks, 29 fd lessons embedded). data1-catalogue.patch carries
  the fde_a2 in_progress flip (edited directly — the December-restructure
  groupLabel changes live only in the patch, so regeneration from
  scripts/web/data1.js would regress them; the new
  `scripts/spa/tools/regen-patches.mjs` regenerates data6 only, with the
  trap documented). data6.patch: fde_a2 syllabus planned → live, note
  updated. schools-views.js: School A statebox now reads "A1 is complete on
  the platform (25 lessons) and A2 is now being taught, from its first
  chapter". Verification: catalogue_check 45/45 (honest counts line now
  6 published · 5 in progress · 43 planned · 1 optional); sync.py A/C/D green
  (B superseded as documented since Round 74); headless render of all four
  lesson pages + fde_a2 course page + courses page green on BOTH the
  single-file edition and the served split deployment (schools pages,
  taught chips, mcourse/A2 accordion with the new chapter all verified
  against the live backend server); smoke_test_spa 21/21; document editions
  (docx + PDF) for all four units generated and verified page-by-page
  (8–9 pages, no placeholders, no blank pages, `verify_pdf.py` ALL CHECKS
  PASSED, the 40-word/150-word/90-word demonstration texts machine-counted
  exact before embedding). Chapter A2-C01 complete — Course A2 open at
  4 of 20. Stopped — awaiting NEXT (next entry: A2-C02-L01).

- **2026-12-10 — Round 79 (chapter A2-C02 round, module A2-M01 at two of three
  chapters).** Client instruction: "next" — chapter A2-C02 (L01–L04) in one
  response, integrated, verified, committed and pushed to GitHub. All four
  lessons generated under the binding rules — every topic, concept, term,
  example and hands-on element of their syllabus entries covered,
  machine-checked by `coverage_check_a2c02.py`: FULL COVERAGE (81/81 — lesson
  fields for all four units + all six chapter terms, the three chapter
  examples, applications and exercises across the chapter). The running case
  continues the Meridian pilot from chapter A2-C01: the R-08 email from lesson
  fdb-2 earns a sponsor-called 30-minute checkpoint (Priya: "this one deserves
  thirty minutes of everyone's time"), which the chapter then works end to end
  — the outcomes agenda with timeboxes that finished in 22 minutes (chapter
  example 1), the five-minute recorded exchange with three decisions and four
  named-owner actions captured live under projection (chapter example 2, the
  readback correcting "88 percent" to "88 percent for the appraisal fields —
  pack-level 92 stands"), the minutes published inside the 24-hour rule with
  the CR-122 chase thread as the first overdue action, and the async close:
  Marco's daily-triage proposal and the vendor's weekly platform-health call
  reshaped into threads (chapter example 3 — the async update thread that
  replaced a weekly status call), with the three time zones (Meridian Eastern,
  delivery team London, vendor support Bengaluru) introduced for the
  time-zone-fairness material. New case facts this round: the vendor support
  lead Anjali Mehta (Bengaluru), the reviewers Tomas and Amara (leads) with
  three more from Nadia's team, CR-122 (the preprocessing quote: $4,800, five
  working days — priced for the readout's production recommendation), the
  two-column collateral-pattern ticket PLAT-2311, and the UAT timeline
  (kickoff Monday of week 9, dry run Tuesday of week 10, live review Thursday
  and Friday of week 10) — all kept consistent with the A2-C01 facts
  (R-07/CR-118/IT-4471, the weeks 9-10 acceptance window, the week-12 readout).
  Integrated as platform lessons `fdb-5`/`fdb-6`/`fdb-7`/`fdb-8` (60 min
  each, seed positions 1–4 in chapter A2-C02 of the fde_a2 moduleChapters
  group) with quizzes `quiz-fdb-5/6/7/8` and full simplerExample/nextChallenge
  enrichment; seed at 67 lessons + 67 quizzes (63→67; moduleChapters entry
  filled; fde_a2 course record stays in_progress — no course-level flips this
  round, so rbac/contentPublish counts unchanged); tests updated to 67
  (percentage assertions 500/67 and 400/67; static bridge chunk 30→32) —
  114/114 backend tests. Build system: manifest fdbFiles grew to eight entries
  (suffix contract re-tipped: fdb-4 now carries the double separator, fdb-8 the
  tail) and chunkPlan to 34 chunks — the new fdb pairs 19-fdb-05-06 and
  20-fdb-07-08 push data2..views3 to 21-31, the bridge to 32 and Schools to
  33-34; build.mjs's tail list and comment renumbered to match.
  schools-views.js: School A statebox now reads "A1 is complete on the
  platform (25 lessons) and A2 is now being taught, through its first two
  chapters (8 of 20 lessons)". No patch changes (data1-catalogue and data6
  carry no A2-C02 deltas). Verification: catalogue_check 45/45 (honest counts
  line unchanged — 6 published · 5 in progress · 43 planned); sync.py A/C/D
  green (B superseded as documented since Round 74); headless render of all
  four lesson pages + fde_a2 course page + courses page green on BOTH the
  single-file edition and the served split deployment (schools pages, taught
  chips, the two-chapter statebox, mcourse/A2 accordion with the new chapter
  all verified; the /api/v1/health 404 on a static server filtered as the
  documented expected exception); smoke_test_spa 21/21; document editions
  (docx + pdf) for all four units generated and verified page-by-page (9-10
  pages, all five H1 sections, no placeholders, no blank pages — one quiz
  explanation trimmed after the first PDF pass left a three-line widow on
  L03's page 10, and the quiz-answer spacing tightened, after which all four
  PDFs verify clean). Chapter A2-C02 complete — Course A2 at 8 of 20, module
  A2-M01 at two of three chapters. Stopped — awaiting NEXT (next entry:
  A2-C03-L01 — Documentation Types: READMEs, Runbooks, Decision Records).

- **2026-12-10 — Round 80 (chapter A2-C03 round, module A2-M01 complete).** Client
  instruction: "next" — chapter A2-C03 (L01–L03) in one response, integrated,
  verified, committed and pushed to GitHub. All three lessons generated under
  the binding rules — every topic, concept, term, example and hands-on
  element of their syllabus entries covered, machine-checked by
  `coverage_check_a2c03.py`: FULL COVERAGE (65/65 — lesson fields for all three
  units + all six chapter terms, the three chapter examples, applications and
  exercises across the chapter). The running case stays in UAT week 9: Priya's
  kickoff line ("what I want in week twelve is a recommendation we can act on
  without you in the room") opens the chapter as the handover motive; the
  02:14 token-expiry stall (the platform session token lives four hours, the
  evening check-in at about 22:15 puts the expiry mid-batch; vendor ticket
  PLAT-2407) supplies the runbook drama — Peter Novak's failed wall-of-text
  night (612-word email, 'night batch stuff', phone call to Marco, recovery
  at 02:58), the five-pass restructure into the scannable two-page version and
  the one-page cut (the peer test passed cold by Wei Chen, twenty-six
  minutes, no questions), and the solo recovery at 02:41 when the stall
  recurred Wednesday night; the README payoff lands Thursday when Sofia
  Reyes, Marco's new engineer, runs the UAT pipeline on day one from the
  uat-rig README while the vendor patch is verified; DR-01/DR-02 (written the
  day of the R-08 checkpoint) prevent the preprocessing relitigation in
  ninety seconds at the UAT kickoff. L03 closes the module with the
  documentation habit — capture-then-organise, the four team norms, the
  quarterly prune, the Friday 16:30 slot as a habit loop, the five-year-old
  four-thousand-page wiki story with the naming-discipline proof, and the
  commitment ritual. New case facts this round recorded in
  `a2_meridian_case_facts.py` (A2C03 section). Integrated as platform
  lessons `fdb-9` (60 min), `fdb-10` (90 min) and `fdb-11` (30 min) — seed
  positions 1–3 in chapter A2-C03 of the fde_a2 moduleChapters group — with
  quizzes `quiz-fdb-9/10/11` and full simplerExample/nextChallenge
  enrichment; seed at 70 lessons + 70 quizzes (67→70; moduleChapters entry
  filled; fde_a2 course record stays in_progress — no course-level flips this
  round, so rbac/contentPublish counts unchanged); tests updated to 70
  (percentage assertions 500/70 and 400/70; static bridge chunk 32→34) —
  **114/114** backend tests. Build system: manifest fdbFiles grew to eleven
  entries (suffix contract re-tipped: fdb-8 now carries the double separator,
  fdb-11 the tail) and chunkPlan to **36 chunks** — the new fdb batch
  21-fdb-09-10 plus single 22-fdb-11 push data2..views3 to 23-33, the bridge
  to 34 and Schools to 35-36; build.mjs's tail list and comment renumbered to
  match. schools-views.js: School A statebox now reads "A1 is complete on the
  platform (25 lessons) and A2 is now being taught, through its first three
  chapters (11 of 20 lessons)". No patch changes (data1-catalogue and data6
  carry no A2-C03 deltas). Verification: catalogue_check 45/45 (honest counts
  line unchanged — 6 published · 5 in progress · 43 planned); sync.py A/C/D
  green (B superseded as documented since Round 74); headless render of all
  three lesson pages + fde_a2 course page + courses page green on BOTH the
  single-file edition (1372 KB) and the served split deployment (schools
  pages, taught chips, the three-chapter statebox, mcourse/A2 accordion with
  the new chapter all verified); smoke_test_spa 21/21; document editions
  (docx + pdf) for all three units generated and verified (9/10/8 pages, all
  five H1 sections, quiz + answer key + exercise present, no placeholders,
  no blank pages — ink-coverage sweep and text-layer scan clean,
  verify_pdf.py ALL CHECKS PASSED). Chapter A2-C03 complete — module A2-M01
  complete, Course A2 at 11 of 20. Stopped — awaiting NEXT (next entry:
  A2-C04-L01 — Earning Trusted-Advisor Status: Consulting Behaviours That
  Work, which opens module A2-M02, Consulting Mindset, Teamwork and Remote
  Collaboration).

- **2026-12-10 — Round 82 (chapter A2-C04 round, module A2-M02 opens).**
  Client instruction: "next" — chapter A2-C04 (L01–L03) in one response,
  integrated, verified, committed and pushed to GitHub. All three lessons
  generated under the binding rules — every topic, concept, term, example and
  hands-on element of their syllabus entries covered, machine-checked by
  `coverage_check_a2c04.py`: FULL COVERAGE (65/65 — lesson fields for all three
  units + all six chapter terms, the three chapter examples, applications and
  exercises, distributed across the chapter). Story: week 10 of the Meridian
  pilot — the readout preview with the CFO's office (the unrequested
  competitive analysis and the nine-thousand-pack candour line), the
  Monday-morning retention discovery (decision log, 30 days, CR-123, the
  nightly export), the misrouted data-access request (SEC-2291, the blameless
  escalation answered within 48 hours) and the coffee-machine scope-creep
  request (Rafael Ortiz, CR-124, the no-with-alternatives reply); new case
  facts appended to `a2_meridian_case_facts.py` (A2C04 section + cast
  additions). Integration: `integrate_a2c04.py` appends the three authored
  files verbatim to `scripts/web/data1.js` (catalogue verified in_progress —
  no flips); `update_seed_lessons_a2c04.mjs` adds fdb-12 (60 min), fdb-13
  (90 min), fdb-14 (30 min) with full simplerExample/nextChallenge
  enrichment; seed at 73 lessons + 73 quizzes (70→73; moduleChapters
  A2-M02's first chapter filled; fde_a2 course record stays in_progress);
  tests updated to 73 (percentage assertions 500/73 and 400/73; static
  bridge chunk 34→35) — **114/114** backend tests. Build system: manifest
  fdbFiles grew to fourteen entries (suffix contract re-tipped: fdb-11 now
  carries the double separator, fdb-14 the tail) and chunkPlan to **37
  chunks** — with an even fourteen fdb lessons the pairs become
  22-fdb-11-12 and 23-fdb-13-14 (no singleton chunk remains), pushing
  data2..views3 to 24-34, the bridge to 35 and Schools to 36-37; build.mjs's
  tail list and comment renumbered to match. schools-views.js: School A
  statebox now reads "A1 is complete on the platform (25 lessons) and A2 is
  now being taught, through its first four chapters (14 of 20 lessons)". No
  patch changes (data1-catalogue and data6 carry no A2-C04 deltas).
  Verification: catalogue_check 45/45 (honest counts line unchanged);
  sync.py A/C/D green (B superseded as documented since Round 74);
  headless render of all three lesson pages + fde_a2 course page + courses
  page green on BOTH the single-file edition (1464 KB) and the served split
  deployment (schools pages, taught chips, the four-chapter statebox,
  mcourse/A2 accordion with the new module and chapter all verified);
  smoke_test_spa 21/21; document editions (docx + pdf) for all three units
  generated and verified (verify_pdf.py ALL CHECKS PASSED). Chapter A2-C04
  complete — module A2-M02 open at one of three chapters, Course A2 at 14 of
  20. Stopped — awaiting NEXT (next entry: A2-C05-L01 — Roles on a Delivery
  Team: FDE, PM, SWE and Customer Counterparts, chapter two of module
  A2-M02).

- **2026-12-10 — Round 83 (chapter A2-C05 round, chapter two of module A2-M02).**
  Client instruction: "next" — chapter A2-C05 (L01–L03) in one response,
  integrated, verified, committed and pushed to GitHub. All three lessons
  generated under the binding rules — every topic, concept, term, example and
  hands-on element of their syllabus entries covered, machine-checked by
  `coverage_check_a2c05.py`: FULL COVERAGE (66/66 — lesson fields for all three
  units + all six chapter terms, the three chapter examples, applications and
  exercises, distributed across the chapter). Story: week 11 of the Meridian
  pilot — the findings-consolidation week and the CR-124 feasibility squad
  (five people, three organisations, three time zones: Imani, Wei Chen,
  Jonas Weber the vendor SWE from Berlin, Elena Vargas the solutions architect
  from Chicago, Rafael as the customer counterpart; convened by Alan
  Whitfield) — the hybrid kickoff with remote voices equal throughout, the
  Wednesday 08:15 RACI session surfacing two hidden dependencies (the
  unowned field-mapping row; the unnamed underwriting-platform integration,
  15 working days' lead time), the working-norms decision thread landed
  with its five-line summary, Jonas's six-minute async video, and Imani's
  time-blocked 40-hour week (two site visits, three customer calls, eight
  protected focus hours); new case facts appended to
  `a2_meridian_case_facts.py` (A2C05 section + cast additions). Integration:
  `integrate_a2c05.py` appends the three authored files verbatim to
  `scripts/web/data1.js` (3621 lines; catalogue verified in_progress — no
  flips); `update_seed_lessons_a2c05.mjs` adds fdb-15/16/17 (60 min each)
  with full simplerExample/nextChallenge enrichment; seed at 76 lessons + 76
  quizzes (73→76; moduleChapters A2-M02's second chapter filled); tests
  updated to 76 (percentage assertions 500/76 and 400/76; static bridge
  chunk 35→37) — **114/114** backend tests. Build system: manifest fdbFiles
  grew to seventeen entries (suffix contract re-tipped: fdb-14 now carries
  the double separator, fdb-17 the tail) and chunkPlan to **39 chunks** —
  the fifth fdb batch pairs 15-16 (24-fdb-15-16) and carries the single
  17 (25-fdb-17), pushing data2..views3 to 26-36, the bridge to 37 and
  Schools to 38-39; build.mjs's tail list and comment renumbered to match.
  schools-views.js: School A statebox now reads "A1 is complete on the
  platform (25 lessons) and A2 is now being taught, through its first five
  chapters (17 of 20 lessons)". No patch changes (data1-catalogue and data6
  carry no A2-C05 deltas). Verification: catalogue_check 45/45 (honest
  counts line unchanged); sync.py A/C/D green (B superseded as documented
  since Round 74); headless render of all three lesson pages + fde_a2 course
  page + courses page green on BOTH the single-file edition (1558 KB) and
  the served 39-chunk split deployment (schools pages, taught chips, the
  five-chapter statebox, mcourse/A2 accordion with the new chapter all
  verified); smoke_test_spa 21/21; document editions (docx + pdf) for all
  three units generated and verified (verify_pdf.py ALL CHECKS PASSED).
  Chapter A2-C05 complete — module A2-M02 open at two of three chapters,
  Course A2 at 17 of 20. Stopped — awaiting NEXT (next entry: A2-C06-L01 —
  Giving and Receiving Feedback: The SBI Model in Practice, the module's
  final chapter).

- **2026-12-10 — Round 84 (chapter A2-C06 round, the final chapter of module
  A2-M02 — Course A2 and School A complete).**
  Client instruction: "next" — chapter A2-C06 (L01–L03) in one response,
  integrated, verified, committed and pushed to GitHub. All three lessons
  generated under the binding rules — every topic, concept, term, example and
  hands-on element of their syllabus entries covered, machine-checked by
  `coverage_check_a2c06.py`: FULL COVERAGE (67/67 — lesson fields for all three
  units + all six chapter terms, the three chapter examples, applications and
  exercises, distributed across the chapter). Story: week 12 of the Meridian
  pilot — the readout week — the steering-group readout lands Thursday 14:00
  (Imani co-presents the cost section; the phased recommendation accepted,
  CR-124 approved as a paid change order, the nightly export retained as a
  governance asset; the exit test passed — the bank acts on the work without
  the FDE in the room); L01: the SBI feedback exchange that resolved Elena
  Vargas's late stand-up joins without hard feelings (Monday 08:09, Tuesday
  08:11, Wednesday 08:08; the 12-minute one-to-one; the specific request
  'join by 07:58 or flag Monday'), the receiving half (Wei Chen's SBI on
  Imani's readout draft — the four-move reception: notes, one clarifying
  question, thanks, the visible act), the specific feedback request (Sofia
  scoring the 90-second readout opening) and the observer's five-row rubric;
  L02: the grey-zone data request from Diane Kessler's chief of staff
  (per-analyst handling times, names attached, deadline tomorrow 14:00 — the
  MSA's data schedule and the Works Council agreement; the four-sentence reply
  and the no-names decile view; the variance was a rota question), honest
  reporting (the candour line on readout page one — below about 9,000 packs a
  month manual is cheaper), Jonas's template-library IP case (written consent
  from both IP sides), the Miami summit gifts case (the $100 cap, the minutes
  test, decline the setting and keep the conversation) and the ethical
  escalation anatomy; L03: Imani's own first-90-days plan marked for what
  worked (the night-operator shadowing, the one-page daily log, the admin's
  real process map) and what was fantasy (reading the 4,000-page wiki end to
  end, owning the claims workstream by week six), Sofia's projected 30-60-90
  (the nightly export check and Peter; the runbook refresh and the start-here
  index), the three kinds of mentor (assigned, informal, craft) and the
  school outcomes self-check; new case facts appended to
  `a2_meridian_case_facts.py` (A2C06 section). Integration:
  `integrate_a2c06.py` appends the three authored files verbatim to
  `scripts/web/data1.js` (3814 lines; catalogue verified in_progress — no
  flips); `update_seed_lessons_a2c06.mjs` adds fdb-18/19/20 (60 min each)
  with full simplerExample/nextChallenge enrichment; seed at 79 lessons + 79
  quizzes (76→79; moduleChapters A2-M02's third chapter filled); tests
  updated to 79 (percentage assertions 500/79 and 400/79; static bridge
  chunk 37→38) — **114/114** backend tests. Build system: manifest fdbFiles
  grew to twenty entries (suffix contract re-tipped: fdb-17 now carries the
  double separator, fdb-20 the tail) and chunkPlan to **40 chunks** — the
  final fdb batch pairs 17-18 (25-fdb-17-18) and 19-20 (26-fdb-19-20),
  pushing data2..views3 to 27-37, the bridge to 38 and Schools to 39-40;
  build.mjs's tail list and comment renumbered to match. schools-views.js:
  School A statebox now reads "A1 is complete on the platform (25 lessons)
  and A2 is complete too (20 of 20 lessons, all six chapters)" — the school
  marked complete. No patch changes (data1-catalogue and data6 carry no
  A2-C06 deltas). Verification: catalogue_check 45/45 (honest counts line
  unchanged); sync.py A/C/D green (B superseded as documented since Round
  74); headless render of all three lesson pages + fde_a2 course page +
  courses page green on BOTH the single-file edition (1651 KB) and the
  served 40-chunk split deployment (schools pages, taught chips, the
  complete-school statebox, mcourse/A2 accordion with the new chapter all
  verified); smoke_test_spa 21/21; document editions (docx + pdf) for all
  three units generated and verified (verify_pdf.py ALL CHECKS PASSED).
  Chapter A2-C06 complete — module A2-M02 complete, Course A2 complete at
  20 of 20, **School A complete at 45 of 45 (the programme's first finished
  school)**. Stopped — awaiting NEXT (next entry: B1-C01-L01 — What a
  Computer Actually Is: Input, Processing, Output, 1.5 h — Course B1 opens,
  How Computers, Operating Systems and the Internet Work, School B, fresh
  prefix fdc, school key T, course id fde_b1).


- **2026-12-21 — Round 85 (chapter B1-C01 release completion; Course B1 opens).**
  Client instruction: `nxt`. Course B1 and chapter B1-C01 were confirmed
  against `scripts/curriculum/courses/B1.json`: B1 is 30 guided hours with
  24 lessons; B1-C01 is the 4-hour opening chapter with the three lessons
  recorded above. Platform lesson identifiers are `fdc-1` through
  `fdc-3`, with `quiz-fdc-1` through `quiz-fdc-3`.

  Integration: the three lesson sources are registered in the split SPA; B1
  is included in the catalogue and school mapping as School key T under the
  shared 2026 track phase S; backend seed contains 82 lessons and 82
  lesson-check quizzes. Migration `0013_school_key_mapping` expands school
  keys and retains strict A–G legacy stage matching. Regression test confirms
  School T may belong to a phase-S course but is rejected against a legacy
  A-phase stage. Test expectations were updated for the current curriculum
  seed and 42-chunk deployment.

  Verification: the split SPA was rebuilt from source and the committed
  public bundle matched byte-for-byte; all 42 generated JavaScript chunks
  passed syntax checks; `npm ci` succeeded; backend suite passed **115/115**;
  headless Chrome loaded the split SPA successfully. CI run:
  [50738102669](https://github.com/AshfaqAIML/Forward-Deployment-Engineer/actions/runs/50738102669).

  Editorial release: learner Markdown/DOCX/PDF and instructor answer-key
  Markdown/DOCX/PDF were generated and delivered as separate files (no ZIP).
  Learner DOCX rendered to 18 pages; instructor DOCX to 4 pages. Each
  DOCX-derived PDF matched the independent render with zero changed pages.
  Learner accessibility audit: zero high, medium or low findings. Three
  original SVG diagrams passed XML validation. The repository publishes the
  chapter README, source register, release-verification report and the
  three SVG sources; the instructor answer key remains outside the public
  repo. Chapter B1-C01 complete — Course B1 at 3 of 24 lessons; B1-M01 has
  its first chapter complete. **Programme progress: 48/988 lessons; 940
  lessons remain.** Stopped — awaiting NEXT (next entry: B1-C02-L01 —
  Counting in Binary: How Two Digits Represent Any Number, 1 h).
- **2026-12-21 — repository navigation round (GitHub reading experience).**
  Client instruction: the GitHub tree must offer real navigation from school →
  course → module → chapter → lesson, with the leaf being the actual content
  as a Markdown file. Work completed, purely additive on top of the
  restructure head (`ebaf6eb`):

  - **Lesson texts (`.md`) for every produced lesson** — 48 files: A1 L01–L25,
    A2 L01–L20, B1-C01 L01–L03, rendered from the authoritative SPA lesson
    payloads (`scripts/fde_programme/fda*/fdb*/fdc*_lesson.js` → the deployed
    data parts), NOT from `seed/content.json` (the seed carries `[object
    Object]` artefacts where template-literal glossary terms were inlined;
    the SPA sources are clean — the three A1-C01 files from the restructure
    were regenerated from the clean source and renamed to the uniform
    `FDE_<course>_C<cc>_L<ll>_<Title>.md` convention, 80-char safe).
  - **Chapter texts (`.md`) for every published foundation-track chapter** —
    109 files: Course 1 (38), Course 2 M1–M2 (15), Course 3 M1 (6), Course 4
    M1–M2 (11), Course 5 (39), rendered from the 16-section house-format
    sources in `scripts/curriculum_data/` (parts a–e merged per chapter;
    objectives, familiar, lessons with terms/figures/exercises, terminology,
    worked examples, visual learning, practical application, common
    mistakes, guided practice, exercises, revision, engineering connection,
    answer key). Figures embed from `scripts/assets/` by relative path —
    all 109 chapters verified figure-complete.
  - **Missing content sources landed** — the Round 68/69 curriculum_data
    files that never reached GitHub (ps M3–M6, lg M2: 160 JS files) and
    their 130 figure assets, copied from the workspace; the repo now carries
    the complete source set (587 data files, 461 assets).
  - **Navigation wiring** — all 15 produced-chapter READMEs in `curriculum/`
    now link every lesson row to its `.md` (platform ids filled; B1-C01
    refreshed from stale "Pending" to its true complete state, editions
    delivered separately per `download/fde-chapters/B1-C01/`); all 68
    foundation-track module READMEs link every published chapter to its
    `.md`; root README table and content-progress badge updated (48/988
    lessons, 15 chapters live — matching this ledger). Chapter README
    editions lists gained the `.md` entries; 11 chapters keep older-titled
    DOCX/PDF editions beside current-titled `.md` (md follows the module
    README titles, the authority).
  - **Generators kept in-repo** — `scripts/gen_navigation_md/` (SPA lesson
    extractor, lesson renderer, chapter renderer, README wiring, navigation
    verifier) so the whole surface is reproducible.

  Verification: navigation verifier green — 696 Markdown files checked, zero
  broken links or images; chain school → course → module → chapter → lesson
  walkable for every produced unit; 109/109 published foundation chapters
  linked; 48/48 lessons linked; 0 missing figures; 0 `[object Object]`
  strings; `download/fde-academy-backend/` untouched (no CI/Vercel surface
  changed). Tests: not applicable (no runtime code changed).

  Files changed: 450 added (48 lesson md, 109 chapter md, 160 curriculum_data
  JS, 130 figure assets, 3 generator scripts + extractor + their README), 86
  modified (15 chapter READMEs incl. B1-C01, 68 module READMEs, root README,
  this worklog) and 2 renamed (the regenerated A1-C01-L01/L02 md files).
  Stopped — awaiting NEXT (next content entry unchanged: B1-C02-L01 —
  Counting in Binary: How Two Digits Represent Any Number, 1 h).

- **2026-12-22 — platform reader layout round (content view UX).** The
  user reported it on the lesson reader and suspected (correctly) that it
  ran site-wide: the reading column was capped at ~74ch (~590px) inside a
  1200px stage, so content sat in a narrow strip that ran far down the
  page with a large dead gap before the option panels (chapter navigation,
  progress, notes) — and on narrower screens the panels stacked below the
  entire lesson.
  - **`scripts/spa/parts/layout.css`** (new, injected into the shell by
    `build.mjs`): stage widened to 1320px; split columns rebalanced
    (`minmax(0,1fr) 300px` / `280px minmax(0,1fr)`); no ch-cap inside
    splits; body type up to 16px/1.78; option panels sticky beside the
    content while it scrolls; single-column restatement of the 1023px
    breakpoint (the later-in-stylesheet rules would otherwise keep the
    grid two-column on small screens) using `minmax(0,1fr)` so wide
    tables scroll inside their own boxes instead of stretching the page.
  - **`scripts/spa/parts/ui-options.js`** (new chunk `app/43-ui-options.js`):
    a Show ⇄ Hide options button, fixed bottom-right, present only on
    pages that actually have option panels (MutationObserver on #app);
    one click collapses every split to a single full-width column, the
    choice persists in `localStorage` (`fde.readerOpts`) across visits.
  - Rebuilt with `node scripts/spa/build.mjs`: 43 chunks, all
    syntax-checked; deterministic — only `public/index.html` (+72 lines)
    and the new `43-ui-options.js` changed against the committed build.
  - Verification (agent-browser, local static serve of
    `download/fde-academy-backend/public`): at 1440x900 on `#/lesson/fda-1`
    the reading column is 912px with the panels 28px away at 300px,
    sticky at top 76px; hide → full-width 1240px, reload keeps it; at
    390x844 a 362px single column with the panels stacked below the
    content and no horizontal scroll. Routes spot-checked: lesson readers
    (fda-1, fdc-1), course pages, course library (280px filters + 932px
    list), roadmap, dashboard, books, `#/mcourse/B1` — the button appears
    exactly where panels exist and nowhere else. Lesson quizzes, notes and
    bookmarks untouched.
  - Note: the live deployment at forward-deployment-engineer.vercel.app
    still serves the pre-B1-C01 build (40 chunks); this round travels to
    production only when the project is deployed (its Vercel link is
    currently disconnected from GitHub).
  Files changed: 2 added source parts (`layout.css`, `ui-options.js`),
  `build.mjs` (inject + chunk 43), `manifest.json` (chunkPlan), rebuilt
  `public/index.html`, new `public/app/43-ui-options.js`, this ledger.
  Stopped — awaiting NEXT (next content entry unchanged: B1-C02-L01 —
  Counting in Binary: How Two Digits Represent Any Number, 1 h).
