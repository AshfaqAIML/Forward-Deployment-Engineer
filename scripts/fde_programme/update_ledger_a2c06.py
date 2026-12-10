#!/usr/bin/env python3
"""Update FDE_Programme_Progress.md for the completed chapter A2-C06 round
(Round 84). Applies the same update pattern the A2-C05 round used. Chapter
A2-C06 is the module's final chapter — completing it closes module A2-M02,
Course A2 (20 of 20) and School A (45 of 45)."""
import re

P = "/home/z/my-project/FDE_Programme_Progress.md"
s = open(P, encoding="utf-8").read()
orig = s

# ---- 1. header table: Completed units (append the three A2-C06 units) ----
old = "A2-C05-L01 — Roles on a Delivery Team: FDE, PM, SWE and Customer Counterparts (1 h) · A2-C05-L02 — Remote Collaboration Tools, Hybrid Meetings and Etiquette (1 h) · A2-C05-L03 — Time Management for Field Engineers: Calendars, Focus and Travel (1 h) |"
new = ("A2-C05-L01 — Roles on a Delivery Team: FDE, PM, SWE and Customer Counterparts (1 h) · "
       "A2-C05-L02 — Remote Collaboration Tools, Hybrid Meetings and Etiquette (1 h) · "
       "A2-C05-L03 — Time Management for Field Engineers: Calendars, Focus and Travel (1 h) · "
       "A2-C06-L01 — Giving and Receiving Feedback: The SBI Model in Practice (1 h) · "
       "A2-C06-L02 — Professional Ethics: Data Privacy, Honesty and Scope Boundaries (1 h) · "
       "A2-C06-L03 — Your First 90 Days as a Junior FDE (1 h) |")
assert old in s, "completed-units tail not found"
s = s.replace(old, new)

# ---- 2. Current position ----
old = "| Current position | A2-C05-L03 — generated, integrated, verified (2026-12-10); **chapter A2-C05 complete (3 of 3 lessons) — module A2-M02 open at two of three chapters, Course A2 at 17 of 20** |"
new = "| Current position | A2-C06-L03 — generated, integrated, verified (2026-12-10); **chapter A2-C06 complete (3 of 3 lessons) — module A2-M02 complete, Course A2 complete (20 of 20), School A complete (45 of 45 — the programme's first finished school)** |"
assert old in s, "current position not found"
s = s.replace(old, new)

# ---- 3. Next entry ----
old = "| Next entry | **A2-C06-L01 — Giving and Receiving Feedback: The SBI Model in Practice (1 h)** |"
new = "| Next entry | **B1-C01-L01 — What a Computer Actually Is: Input, Processing, Output (1.5 h)** — Course B1 opens (How Computers, Operating Systems and the Internet Work, School B, 24 lessons; fresh lesson prefix fdc, school key T, course id fde_b1 per workflow rule 7) |"
assert old in s, "next entry not found"
s = s.replace(old, new)

# ---- 4. Pending units ----
old = "| Pending units | 946 of 988, in master-curriculum order: the remaining 3 School A lessons are all of Course A2 (see ledger below), then every unit of Schools B–R in course order (B1 → B2 → B3 → C1 → … → R2), chapter numbers continuous within each course, lesson numbers continuous within each chapter |"
new = "| Pending units | 943 of 988, in master-curriculum order: School A is finished — every remaining unit belongs to Schools B–R in course order (B1 → B2 → B3 → C1 → … → R2), chapter numbers continuous within each course, lesson numbers continuous within each chapter |"
assert old in s, "pending units not found"
s = s.replace(old, new)

# ---- 5. Implementation status ----
old = "| Implementation status | Platform lessons `fda-1` … `fda-25` + `fdb-1` … `fdb-17`: SPA sources + CI build system live in-repo (`scripts/spa/`, byte-exact regeneration of `public/index.html` + `public/app/*.js`, 39 chunks since A2-C05 — the fdb prefix's fifth batch pairs 15-16 and carries the single fdb-17, so the fdb lessons fill 17-25); backend seed at 76 lessons + 76 quizzes in-repo with 114/114 tests; sync.py A green (B inherited-superseded: the deployed edition is owned by `scripts/spa/build.mjs` since Round 74); catalogue_check 45/45 (honest counts 6 published · 5 in progress · 43 planned); full syllabus-coverage verification passing for all thirteen chapters (A1 C01–C08, A2 C01–C05); document editions delivered for A1 C01–C08 and A2 C01–C05; Courses-section fde_a2 in_progress, Schools section shows A1 complete + A2 taught (17 of 20, first five chapters) |"
new = "| Implementation status | Platform lessons `fda-1` … `fda-25` + `fdb-1` … `fdb-20`: SPA sources + CI build system live in-repo (`scripts/spa/`, byte-exact regeneration of `public/index.html` + `public/app/*.js`, 40 chunks since A2-C06 — the fdb prefix's final batch pairs 17-18 and 19-20, so the fdb lessons fill 17-26 and Course A2 is complete); backend seed at 79 lessons + 79 quizzes in-repo with 114/114 tests; sync.py A green (B inherited-superseded: the deployed edition is owned by `scripts/spa/build.mjs` since Round 74); catalogue_check 45/45 (honest counts 6 published · 5 in progress · 43 planned); full syllabus-coverage verification passing for all fourteen chapters (A1 C01–C08, A2 C01–C06); document editions delivered for A1 C01–C08 and A2 C01–C06; Courses-section fde_a2 in_progress, Schools section shows School A complete (A1 25 of 25 + A2 20 of 20, all six chapters) |"
assert old in s, "implementation status not found"
s = s.replace(old, new)

# ---- 6. Progress snapshot ----
old = "| Progress snapshot | Programme: 42 of 988 lessons (4.3%). School A: 42 of 45. Course A1: 25 of 25 — complete. Course A2: 17 of 20 — first five chapters (A2-C01 through A2-C05) complete. Modules A1-M01/M02/M03 and A2-M01 complete; A2-M02 open at chapter A2-C05 of three. Chapters A1-C01 through A1-C08 and A2-C01 through A2-C05 complete. Next: A2-C06 onward (the module's final chapter). |"
new = "| Progress snapshot | Programme: 45 of 988 lessons (4.6%). School A: 45 of 45 — **complete, the programme's first finished school**. Course A1: 25 of 25 — complete. Course A2: 20 of 20 — complete (all six chapters). Modules A1-M01/M02/M03 and A2-M01/M02 all complete (5 of 109). Chapters A1-C01 through A1-C08 and A2-C01 through A2-C06 complete (14 of 288). Next: Course B1 — How Computers, Operating Systems and the Internet Work (School B, 24 lessons). |"
assert old in s, "progress snapshot not found"
s = s.replace(old, new)

# ---- 7. completed-unit ledger rows (after the A2-C05-L03 row) ----
old = "| A2-C05-L03 | Time Management for Field Engineers: Calendars, Focus and Travel | 1.0 h | generated, integrated, verified — platform lesson `fdb-17`; quiz `quiz-fdb-17` (3 questions); coverage_check_a2c05 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C05 complete (3 of 3), module A2-M02 open at two of three chapters — Course A2 at 17 of 20 |"
new_rows = (
    old + "\n"
    "| A2-C06-L01 | Giving and Receiving Feedback: The SBI Model in Practice | 1.0 h | generated, integrated, verified — platform lesson `fdb-18`; quiz `quiz-fdb-18` (3 questions); coverage_check_a2c06 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C06 opens (the final chapter of module A2-M02, Consulting Mindset, Teamwork and Remote Collaboration) |\n"
    "| A2-C06-L02 | Professional Ethics: Data Privacy, Honesty and Scope Boundaries | 1.0 h | generated, integrated, verified — platform lesson `fdb-19`; quiz `quiz-fdb-19` (3 questions); coverage_check_a2c06 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |\n"
    "| A2-C06-L03 | Your First 90 Days as a Junior FDE | 1.0 h | generated, integrated, verified — platform lesson `fdb-20`; quiz `quiz-fdb-20` (3 questions); coverage_check_a2c06 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C06 complete (3 of 3), module A2-M02 complete, Course A2 complete (20 of 20), **School A complete (45 of 45 — the programme's first finished school)** |"
)
assert old in s, "A2-C05-L03 ledger row not found"
s = s.replace(old, new_rows)

# ---- 8. pending-units table: flip the three A2-C06 rows + section heading ----
old = "## Pending School A units (in order — 3 remaining, all Course A2)"
new = "## Pending School A units (none remaining — the school is complete, 45 of 45)"
assert old in s
s = s.replace(old, new)
for unit, hours in (("A2-C06-L01", "1.0 h"), ("A2-C06-L02", "1.0 h"), ("A2-C06-L03", "1.0 h")):
    old = f"| {unit} |"
    i = s.find(old)
    assert i > 0, f"pending row {unit} not found"
    j = s.find("| pending |", i)
    assert j > 0
    s = s[:j] + "| **done** — see ledger above |" + s[j + len("| pending |"):]

# ---- 9. round log: append the Round 84 entry ----
round84 = """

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
  prefix fdc, school key T, course id fde_b1)."""
s = s.rstrip() + round84 + "\n"

assert s != orig
open(P, "w", encoding="utf-8").write(s)
print("ledger updated:", len(s.splitlines()), "lines")
