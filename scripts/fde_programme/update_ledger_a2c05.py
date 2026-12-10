#!/usr/bin/env python3
"""Update FDE_Programme_Progress.md for the completed chapter A2-C05 round
(Round 83). Applies the same update pattern the A2-C04 round used."""
import re

P = "/home/z/my-project/FDE_Programme_Progress.md"
s = open(P, encoding="utf-8").read()
orig = s

# ---- 1. header table: Completed units (append the three A2-C05 units) ----
old = "A2-C04-L01 — Earning Trusted-Advisor Status: Consulting Behaviours That Work (1 h) · A2-C04-L02 — Expectation Management: Scope, Timelines and Bad News Early (1.5 h) · A2-C04-L03 — Saying No, Offering Alternatives and Escalating Well (0.5 h) |"
new = ("A2-C04-L01 — Earning Trusted-Advisor Status: Consulting Behaviours That Work (1 h) · "
       "A2-C04-L02 — Expectation Management: Scope, Timelines and Bad News Early (1.5 h) · "
       "A2-C04-L03 — Saying No, Offering Alternatives and Escalating Well (0.5 h) · "
       "A2-C05-L01 — Roles on a Delivery Team: FDE, PM, SWE and Customer Counterparts (1 h) · "
       "A2-C05-L02 — Remote Collaboration Tools, Hybrid Meetings and Etiquette (1 h) · "
       "A2-C05-L03 — Time Management for Field Engineers: Calendars, Focus and Travel (1 h) |")
assert old in s, "completed-units tail not found"
s = s.replace(old, new)

# ---- 2. Current position ----
old = "| Current position | A2-C04-L03 — generated, integrated, verified (2026-12-10); **chapter A2-C04 complete (3 of 3 lessons) — module A2-M02 opens at one of three chapters, Course A2 at 14 of 20** |"
new = "| Current position | A2-C05-L03 — generated, integrated, verified (2026-12-10); **chapter A2-C05 complete (3 of 3 lessons) — module A2-M02 open at two of three chapters, Course A2 at 17 of 20** |"
assert old in s, "current position not found"
s = s.replace(old, new)

# ---- 3. Next entry ----
old = "| Next entry | **A2-C05-L01 — Roles on a Delivery Team: FDE, PM, SWE and Customer Counterparts (1 h)** |"
new = "| Next entry | **A2-C06-L01 — Giving and Receiving Feedback: The SBI Model in Practice (1 h)** |"
assert old in s, "next entry not found"
s = s.replace(old, new)

# ---- 4. Pending units ----
old = "| Pending units | 949 of 988, in master-curriculum order: the remaining 6 School A lessons are all of Course A2 (see ledger below), then every unit of Schools B–R in course order (B1 → B2 → B3 → C1 → … → R2), chapter numbers continuous within each course, lesson numbers continuous within each chapter |"
new = "| Pending units | 946 of 988, in master-curriculum order: the remaining 3 School A lessons are all of Course A2 (see ledger below), then every unit of Schools B–R in course order (B1 → B2 → B3 → C1 → … → R2), chapter numbers continuous within each course, lesson numbers continuous within each chapter |"
assert old in s, "pending units not found"
s = s.replace(old, new)

# ---- 5. Implementation status ----
old = "| Implementation status | Platform lessons `fda-1` … `fda-25` + `fdb-1` … `fdb-14`: SPA sources + CI build system live in-repo (`scripts/spa/`, byte-exact regeneration of `public/index.html` + `public/app/*.js`, 37 chunks since A2-C04 — the fdb prefix's fourth batch pairs 11-12 and 13-14, so the fdb lessons fill 17-23 and no singleton chunk remains); backend seed at 73 lessons + 73 quizzes in-repo with 114/114 tests; sync.py A green (B inherited-superseded: the deployed edition is owned by `scripts/spa/build.mjs` since Round 74); catalogue_check 45/45 (honest counts 6 published · 5 in progress · 43 planned); full syllabus-coverage verification passing for all twelve chapters (A1 C01–C08, A2 C01–C04); document editions delivered for A1 C01–C08 and A2 C01–C04; Courses-section fde_a2 in_progress, Schools section shows A1 complete + A2 taught (14 of 20, first four chapters) |"
new = "| Implementation status | Platform lessons `fda-1` … `fda-25` + `fdb-1` … `fdb-17`: SPA sources + CI build system live in-repo (`scripts/spa/`, byte-exact regeneration of `public/index.html` + `public/app/*.js`, 39 chunks since A2-C05 — the fdb prefix's fifth batch pairs 15-16 and carries the single fdb-17, so the fdb lessons fill 17-25); backend seed at 76 lessons + 76 quizzes in-repo with 114/114 tests; sync.py A green (B inherited-superseded: the deployed edition is owned by `scripts/spa/build.mjs` since Round 74); catalogue_check 45/45 (honest counts 6 published · 5 in progress · 43 planned); full syllabus-coverage verification passing for all thirteen chapters (A1 C01–C08, A2 C01–C05); document editions delivered for A1 C01–C08 and A2 C01–C05; Courses-section fde_a2 in_progress, Schools section shows A1 complete + A2 taught (17 of 20, first five chapters) |"
assert old in s, "implementation status not found"
s = s.replace(old, new)

# ---- 6. Progress snapshot ----
old = "| Progress snapshot | Programme: 39 of 988 lessons (3.9%). School A: 39 of 45. Course A1: 25 of 25 — complete. Course A2: 14 of 20 — first four chapters (A2-C01, A2-C02, A2-C03, A2-C04) complete. Modules A1-M01/M02/M03 and A2-M01 complete; A2-M02 open at chapter A2-C04 of three. Chapters A1-C01 through A1-C08 and A2-C01 through A2-C04 complete. Next: A2-C05 onward (chapter two of module A2-M02). |"
new = "| Progress snapshot | Programme: 42 of 988 lessons (4.2%). School A: 42 of 45. Course A1: 25 of 25 — complete. Course A2: 17 of 20 — first five chapters (A2-C01 through A2-C05) complete. Modules A1-M01/M02/M03 and A2-M01 complete; A2-M02 open at chapter A2-C05 of three. Chapters A1-C01 through A1-C08 and A2-C01 through A2-C05 complete. Next: A2-C06 onward (the module's final chapter). |"
assert old in s, "progress snapshot not found"
s = s.replace(old, new)

# ---- 7. completed-unit ledger rows (after the A2-C04-L03 row) ----
old = "| A2-C04-L03 | Saying No, Offering Alternatives and Escalating Well | 0.5 h | generated, integrated, verified — platform lesson `fdb-14`; quiz `quiz-fdb-14` (3 questions); coverage_check_a2c04 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C04 complete (3 of 3), module A2-M02 open at one of three chapters — Course A2 at 14 of 20 |"
new_rows = (
    old + "\n"
    "| A2-C05-L01 | Roles on a Delivery Team: FDE, PM, SWE and Customer Counterparts | 1.0 h | generated, integrated, verified — platform lesson `fdb-15`; quiz `quiz-fdb-15` (3 questions); coverage_check_a2c05 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C05 opens (second chapter of module A2-M02, Consulting Mindset, Teamwork and Remote Collaboration) |\n"
    "| A2-C05-L02 | Remote Collaboration Tools, Hybrid Meetings and Etiquette | 1.0 h | generated, integrated, verified — platform lesson `fdb-16`; quiz `quiz-fdb-16` (3 questions); coverage_check_a2c05 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 |\n"
    "| A2-C05-L03 | Time Management for Field Engineers: Calendars, Focus and Travel | 1.0 h | generated, integrated, verified — platform lesson `fdb-17`; quiz `quiz-fdb-17` (3 questions); coverage_check_a2c05 FULL COVERAGE; document edition (docx + pdf); 2026-12-10 — chapter A2-C05 complete (3 of 3), module A2-M02 open at two of three chapters — Course A2 at 17 of 20 |"
)
assert old in s, "A2-C04-L03 ledger row not found"
s = s.replace(old, new_rows)

# ---- 8. pending-units table: flip the three A2-C05 rows + section heading ----
old = "## Pending School A units (in order — 6 remaining, all Course A2)"
new = "## Pending School A units (in order — 3 remaining, all Course A2)"
assert old in s
s = s.replace(old, new)
for unit, hours in (("A2-C05-L01", "1.0 h"), ("A2-C05-L02", "1.0 h"), ("A2-C05-L03", "1.0 h")):
    old = f"| {unit} |"
    i = s.find(old)
    assert i > 0, f"pending row {unit} not found"
    j = s.find("| pending |", i)
    assert j > 0
    s = s[:j] + "| **done** — see ledger above |" + s[j + len("| pending |"):]

# ---- 9. round log: append the Round 83 entry ----
round83 = """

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
  final chapter)."""
s = s.rstrip() + round83 + "\n"

assert s != orig
open(P, "w", encoding="utf-8").write(s)
print("ledger updated:", len(s.splitlines()), "lines")
