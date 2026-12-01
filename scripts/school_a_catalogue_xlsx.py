#!/usr/bin/env python3
"""School A Master Curriculum — course catalogue workbook (xlsx skill).
Sheets: Courses (10 + orientation + electives), Lessons (all 119, status
marked), Coverage (116 brief topics -> lessons), Edges (dependency register).
Data source: the verified school_a_master.js + topic_coverage.js; a node
one-liner dumps them to JSON for this script. Style: templates/base.py,
professional palette, B2 origin."""
import json
import subprocess
import sys
import os

XLSX_SKILL_DIR = "/home/z/my-project/skills/xlsx"
for sub in [XLSX_SKILL_DIR, os.path.join(XLSX_SKILL_DIR, "templates")]:
    if sub not in sys.path:
        sys.path.insert(0, sub)
from base import *  # noqa: F401,F403 — design tokens + style factories
from openpyxl import Workbook
from openpyxl.utils import get_column_letter

# ---- dump the verified design data to JSON ----
dump = subprocess.run(
    ["node", "-e", """
const { COURSES_1_5, COURSES_6_10, EXTRAS, PROGRESSION, COUNTS } = require('/home/z/my-project/scripts/curriculum_data/school_a_master.js');
const COVERAGE = require('/home/z/my-project/scripts/curriculum_data/school_a_topic_coverage.js');
const all = [...COURSES_1_5, ...COURSES_6_10];
const lessons = [];
for (const c of all) for (const m of c.modules) for (const ch of m.chapters) for (const l of ch.lessons)
  lessons.push({ course: c.id, courseTitle: c.title, module: m.title, chapter: ch.title,
                 code: l.code || "", title: l.title, minutes: l.minutes, status: l.status });
const edges = [];
for (const c of all) {
  for (const p of c.prereqs) edges.push({ from: p, to: c.id, type: "existing (preserved)", why: "" });
}
for (const e of COUNTS.newRegistryEdges) edges.push(e);
const extras = Object.entries(EXTRAS).filter(([k, v]) => v.id).map(([k, v]) => v);
console.log(JSON.stringify({ courses: all, lessons, coverage: COVERAGE, edges, extras, counts: COUNTS, progression: PROGRESSION }));
"""],
    capture_output=True, text=True, check=True)
D = json.loads(dump.stdout)

PROMISE = {
    "lit1": "Use a computer with confidence and stay safe and recoverable",
    "fm": "Everyday numbers, rebuilt from the ground up",
    "algebra": "Letters, equations and curves, one honest step at a time",
    "logic": "Say exactly what you mean, and know why you are right",
    "ps": "A method for problems nobody has handed you before",
    "graphs": "Connections between things, as mathematics",
    "stat1": "Data, chance, and honest conclusions",
    "linalg1": "Vectors and matrices: the language models speak",
    "calc1": "How learning curves find their valley (optional)",
    "handbook": "Where foundations meet real engineering problems",
}
PREREQ_TEXT = {
    "lit1": "start", "fm": "start", "algebra": "fm", "logic": "algebra",
    "ps": "graphs", "graphs": "logic", "stat1": "ps",
    "linalg1": "algebra (proposed)", "calc1": "algebra (proposed)", "handbook": "—",
}

wb = Workbook()

# ================= Sheet 1: Courses =================
ws = wb.active
ws.title = "Courses"
headers = ["No.", "Code", "Course title", "Promise (one line)", "Stage", "Track",
           "Existing lessons", "New lessons", "Total lessons", "Hours",
           "Prerequisites", "Status after design"]
last_col = len(headers) + 1
setup_sheet(ws, title="School A — Course Catalogue (Master Curriculum, architecture phase)", last_col=last_col)
for col_idx, h in enumerate(headers, start=2):
    ws.cell(row=4, column=col_idx, value=h)
style_header_row(ws, row_num=4, col_start=2, col_end=last_col)

rows = []
for c in D["courses"]:
    status = ("Companion resource" if c["id"] == "handbook" else
              "Live + expansion" if c["status"].startswith("live") else
              "Planned + redesign" if c["id"] == "stat1" else
              "New course" if "new" in c["status"] else c["status"])
    rows.append([
        c["catalogNo"], c["id"], c["title"], PROMISE[c["id"]],
        c["stage"] if c["stage"] else "—", c["track"],
        "16 chapters" if c["id"] == "handbook" else c["existingLessons"],
        "3 chapters" if c["id"] == "handbook" else c["newLessons"],
        "—" if c["id"] == "handbook" else c["lessonCount"],
        "—" if c["id"] == "handbook" else c["hours"],
        PREREQ_TEXT[c["id"]], status,
    ])
# orientation + electives (unchanged, listed for completeness)
rows.append(["—", "start", EXTRAS := D["extras"], "", "", "", "", "", "", "", "", ""][:12])  # placeholder replaced below
rows.pop()
extra_rows = [
    ["—", "start", "Start Here: Study Skills & Orientation", "The school's front door", 1, "core", 3, 0, 3, 1, "none", "Live (complete for its scope)"],
    ["—", "dlit1", "Data Literacy: Reading Business Numbers", "Read business numbers and charts well", 2, "elective", 0, 8, 8, 15, "fm", "Planned (unchanged)"],
    ["—", "spr1", "Spreadsheet Engineering", "Sheets that stay trustworthy", 2, "elective", 0, 8, 8, 18, "fm", "Planned (unchanged)"],
    ["—", "ct1", "Computational Thinking", "Decomposition, rules and steps on paper", 3, "elective", 0, 9, 9, 20, "algebra", "Planned (unchanged)"],
]
rows.extend(extra_rows)
for i, row_data in enumerate(rows):
    row_num = 5 + i
    for col_idx, value in enumerate(row_data, start=2):
        ws.cell(row=row_num, column=col_idx, value=value)
    style_data_row(ws, row_num=row_num, col_start=2, col_end=last_col, row_index=i)
# totals row (computed values for programmatic verification + formulas as comments)
tr = 5 + len(rows)
ws.cell(row=tr, column=2, value="TOTAL")
ws.cell(row=tr, column=8, value=sum(r[6] for r in rows if isinstance(r[6], int)))
ws.cell(row=tr, column=9, value=sum(r[7] for r in rows if isinstance(r[7], int)))
ws.cell(row=tr, column=10, value=sum(r[8] for r in rows if isinstance(r[8], int)))
ws.cell(row=tr, column=11, value=sum(r[9] for r in rows if isinstance(r[9], int)))
style_total_row(ws, row_num=tr, col_start=2, col_end=last_col)
notes_row = tr + 2
ws.cell(row=notes_row, column=2,
        value="Notes: 'Existing' = live lessons + planned syllabus lessons + carried-over stat1 lessons. Handbook is a companion resource (16 chapters, 3 to add). "
              "Source: scripts/curriculum_data/school_a_master.js (machine-verified). Design phase only — no platform changes.")
ws.cell(row=notes_row, column=2).font = font_caption()
for col, w in zip(range(2, 14), [5, 9, 34, 38, 7, 11, 9, 9, 8, 7, 14, 22]):
    ws.column_dimensions[get_column_letter(col)].width = w

# ================= Sheet 2: Lessons =================
ws2 = wb.create_sheet("Lessons")
h2 = ["Course", "Course title", "Module", "Chapter", "Code", "Lesson title", "Minutes", "Status"]
last2 = len(h2) + 1
setup_sheet(ws2, title="School A — Lesson Inventory (116 lessons across the ten courses: 22 live, 11 planned, 5 carried over, 78 new)", last_col=last2)
for col_idx, h in enumerate(h2, start=2):
    ws2.cell(row=4, column=col_idx, value=h)
style_header_row(ws2, row_num=4, col_start=2, col_end=last2)
status_short = {
    "live": "live (published)", "planned": "planned (syllabus exists)",
}
for i, l in enumerate(D["lessons"]):
    st = status_short.get(l["status"], l["status"])
    row_num = 5 + i
    vals = [l["course"], l["courseTitle"], l["module"], l["chapter"], l["code"] or "—",
            l["title"], l["minutes"], st]
    for col_idx, v in enumerate(vals, start=2):
        ws2.cell(row=row_num, column=col_idx, value=v)
    style_data_row(ws2, row_num=row_num, col_start=2, col_end=last2, row_index=i)
tr2 = 5 + len(D["lessons"])
ws2.cell(row=tr2, column=2, value="TOTAL")
ws2.cell(row=tr2, column=8, value=f"=SUM(H5:H{tr2-1})")
style_total_row(ws2, row_num=tr2, col_start=2, col_end=last2)
note2 = tr2 + 2
ws2.cell(row=note2, column=2,
         value="Scope: the ten brief courses only. Start Here's 3 orientation lessons and the electives (dlit1, spr1, ct1: 25 planned lessons) "
               "are unchanged and listed on the Courses sheet. Live lessons keep their registry titles verbatim.")
ws2.cell(row=note2, column=2).font = font_caption()
for col, w in zip(range(2, 10), [9, 30, 26, 24, 7, 52, 8, 24]):
    ws2.column_dimensions[get_column_letter(col)].width = w

# ================= Sheet 3: Coverage =================
ws3 = wb.create_sheet("Coverage")
h3 = ["Course", "Brief topic", "Taught by lesson(s)"]
last3 = len(h3) + 1
setup_sheet(ws3, title="School A — Brief Coverage Map (116 brief topics, machine-verified)", last_col=last3)
for col_idx, h in enumerate(h3, start=2):
    ws3.cell(row=4, column=col_idx, value=h)
style_header_row(ws3, row_num=4, col_start=2, col_end=last3)
ri = 0
for cid, topics in D["coverage"].items():
    for topic, refs in topics:
        row_num = 5 + ri
        ws3.cell(row=row_num, column=2, value=cid)
        ws3.cell(row=row_num, column=3, value=topic)
        ws3.cell(row=row_num, column=4, value=refs.replace("; ", "\n"))
        style_data_row(ws3, row_num=row_num, col_start=2, col_end=last3, row_index=ri)
        ri += 1
tr3 = 5 + ri
ws3.cell(row=tr3, column=2, value="TOTAL")
ws3.cell(row=tr3, column=3, value=f"{ri} brief topics")
style_total_row(ws3, row_num=tr3, col_start=2, col_end=last3)
for col, w in zip(range(2, 5), [9, 40, 90]):
    ws3.column_dimensions[get_column_letter(col)].width = w

# ================= Sheet 4: Edges =================
ws4 = wb.create_sheet("Edges")
h4 = ["From", "To", "Type", "Why"]
last4 = len(h4) + 1
setup_sheet(ws4, title="School A — Dependency Edge Register (preserved, proposed, advisory)", last_col=last4)
for col_idx, h in enumerate(h4, start=2):
    ws4.cell(row=4, column=col_idx, value=h)
style_header_row(ws4, row_num=4, col_start=2, col_end=last4)
# dedupe: existing edges first, then new
seen = set()
edge_rows = []
for e in D["edges"]:
    key = (e["from"], e["to"], e["type"])
    if key in seen:
        continue
    seen.add(key)
    edge_rows.append([e["from"], e["to"], e["type"], e.get("why", "")])
# add the replaced edge explicitly
edge_rows.append(["ps", "prog1", "REPLACED by algebra → prog1",
                   "programming entry needs algebra, not the whole School A chain (progression rule 2)"])
edge_rows.append(["stat1", "ml1", "existing cross-school gate (preserved)",
                  "probability and statistics before Machine Learning (progression rule 3)"])
edge_rows.append(["fm", "bus1", "existing cross-school gate (preserved)", ""])
edge_rows.append(["dlit1", "bi1", "existing cross-school gate (preserved)", ""])
for i, r in enumerate(edge_rows):
    row_num = 5 + i
    for col_idx, v in enumerate(r, start=2):
        ws4.cell(row=row_num, column=col_idx, value=v)
    style_data_row(ws4, row_num=row_num, col_start=2, col_end=last4, row_index=i)
tr4 = 5 + len(edge_rows)
ws4.cell(row=tr4, column=2, value="TOTAL")
ws4.cell(row=tr4, column=3, value=f"{len(edge_rows)} edges on register")
style_total_row(ws4, row_num=tr4, col_start=2, col_end=last4)
for col, w in zip(range(2, 6), [11, 11, 34, 70]):
    ws4.column_dimensions[get_column_letter(col)].width = w

wb.properties.creator = "Z.ai"
OUT = "/home/z/my-project/download/FDE_Academy_School_A_Course_Catalogue.xlsx"
wb.save(OUT)
print("saved:", OUT)
print(f"courses rows: {len(rows)}, lessons: {len(D['lessons'])}, coverage topics: {ri}, edges: {len(edge_rows)}")
