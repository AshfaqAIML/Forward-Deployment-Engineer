#!/usr/bin/env python3
"""Round 11 Phase-8 deliverables from the verified curriculum registry.
Generates: Master Curriculum docx (incl. prereq map, project pathway,
completion status, missing-content report, verification results),
Syllabus Catalogue docx (all 48), and Catalogue xlsx."""
import json
from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

D = json.load(open("/tmp/curriculum_full.json"))
courses = {c["id"]: c for c in D["courses"]}
stages = {s["id"]: s for s in D["stages"]}
INK = RGBColor(0x1A, 0x23, 0x30)
ACC = RGBColor(0x8F, 0x52, 0x29)
GRAY = RGBColor(0x64, 0x74, 0x8B)

def style_doc(doc):
    st = doc.styles["Normal"]
    st.font.name = "Calibri"; st.font.size = Pt(10.5); st.font.color.rgb = INK
    st.paragraph_format.line_spacing_rule = WD_LINE_SPACING.MULTIPLE
    st.paragraph_format.line_spacing = 1.3
    st.paragraph_format.space_after = Pt(6)
    for h, sz in (("Heading 1", 20), ("Heading 2", 15), ("Heading 3", 12.5), ("Heading 4", 11)):
        s = doc.styles[h]; s.font.name = "Calibri"; s.font.size = Pt(sz)
        s.font.color.rgb = INK; s.font.bold = True
        s.paragraph_format.space_before = Pt(14 if h == "Heading 1" else 10)
        s.paragraph_format.space_after = Pt(5)

def set_cell_bg(cell, hexcolor):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd"); shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto"); shd.set(qn("w:fill"), hexcolor)
    tcPr.append(shd)

def add_table(doc, headers, rows, widths=None, fontsize=9.5):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = "Table Grid"; t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = True
    for i, h in enumerate(headers):
        cell = t.rows[0].cells[i]; cell.text = ""
        r = cell.paragraphs[0].add_run(h); r.bold = True; r.font.size = Pt(fontsize)
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        set_cell_bg(cell, "1A2330")
    for row in rows:
        cells = t.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = ""
            r = cells[i].paragraphs[0].add_run(str(v)); r.font.size = Pt(fontsize)
    for row in t.rows:
        trPr = row._tr.get_or_add_trPr()
        cant = OxmlElement("w:cantSplit"); trPr.append(cant)
    doc.add_paragraph()
    return t

def P(doc, text, bold=False, size=None, color=None, italic=False):
    p = doc.add_paragraph()
    r = p.add_run(text); r.bold = bold; r.italic = italic
    if size: r.font.size = Pt(size)
    if color: r.font.color.rgb = color
    return p

# ============ DOC 1: MASTER CURRICULUM ============
doc = Document()
style_doc(doc)
for sec in doc.sections:
    sec.top_margin = sec.bottom_margin = Inches(0.8)
    sec.left_margin = sec.right_margin = Inches(0.9)

P(doc, "FDE ACADEMY", bold=True, size=12, color=ACC).alignment = WD_ALIGN_PARAGRAPH.CENTER
p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("Master Curriculum\nFrom Zero Knowledge to Real-World Engineering")
r.bold = True; r.font.size = Pt(26); r.font.color.rgb = INK
P(doc, "Seven Schools · 18 Stages · 48 Courses", size=13, color=GRAY).alignment = WD_ALIGN_PARAGRAPH.CENTER
P(doc, "Version 1.0 — 30 November 2026 · Expansion of the approved 18-stage blueprint "
       "(21 subject areas, 1,500 guided hours) into the seven-school architecture",
  size=10, color=GRAY).alignment = WD_ALIGN_PARAGRAPH.CENTER
P(doc, "Status: 8 of 48 courses live with full lessons (34 lessons, verified); 40 planned with "
       "complete published syllabi (≈1,070 guided hours). Nothing is presented as complete before it is.",
  size=10, italic=True, color=GRAY).alignment = WD_ALIGN_PARAGRAPH.CENTER
doc.add_page_break()

doc.add_heading("1. Purpose and learner", level=1)
P(doc, "This document defines the complete FDE Academy curriculum: the master architecture, the "
       "learning sequence, every course syllabus reference, the prerequisite map, the project pathway, "
       "and the honest completion status of each part. It expands the approved Master Blueprint "
       "(18 stages, 21 subject areas) into seven schools and 48 courses, as required by the expansion brief.")
P(doc, "The learner starts with high-school-level knowledge and no programming experience. Every "
       "course is written in deliberately simple English while keeping technical accuracy. The exit "
       "profile is a forward deployed engineer: someone who sits with a customer, understands the real "
       "problem, designs and builds the solution (data, backend, AI where it genuinely helps), deploys "
       "and monitors it, and explains and hands it over in plain language.")

doc.add_heading("2. The seven schools", level=1)
P(doc, "The 18 stages are grouped into seven schools. A stage's phase letter (A–G, stored in the "
       "database on learning_stages) is its school — one source of truth in both the website and "
       "PostgreSQL. Schools build on each other; the order below is the intended journey.")
add_table(doc, ["School", "Name", "Stages", "Courses", "Live", "Focus"],
  [[f"School {s['key']}", s["name"], s["range"],
    len([c for c in D["courses"] if c["school"] == s["key"]]),
    len([c for c in D["courses"] if c["school"] == s["key"] and c["status"] == "live"]),
    s["blurb"].split("—")[0].strip()] for s in D["schools"]])

doc.add_heading("3. The 18-stage roadmap", level=1)
P(doc, "The stage sequence encodes the required learning order: computer literacy and mathematics "
       "first; Python introduced early (Stage 6–7) rather than after all advanced mathematics; "
       "databases, web and APIs before production deployment; data engineering before advanced AI; "
       "machine learning, deep learning, LLMs, RAG, agents, evaluation and production AI in sequence; "
       "and customer-facing practice integrated throughout, converging in the Stage-18 capstone.")
add_table(doc, ["#", "Stage", "School", "Courses (live)", "Assessment / artefacts"],
  [[str(s["n"]), s["title"], f"{s['phase']}",
    f"{len([c for c in D['courses'] if c['stage'] == s['id']])} "
    f"({len([c for c in D['courses'] if c['stage'] == s['id'] and c['status'] == 'live'])})",
    s["meta"]] for s in D["stages"]])

doc.add_heading("4. Course catalogue by school", level=1)
for sch in D["schools"]:
    doc.add_heading(f"School {sch['key']} — {sch['name']} ({sch['range']})", level=2)
    P(doc, sch["blurb"], italic=True, color=GRAY, size=10)
    cs = [c for c in D["courses"] if c["school"] == sch["key"]]
    add_table(doc, ["Code", "Course", "Stage", "Difficulty", "Track", "Effort", "Status"],
      [[c["id"], c["title"], str(c["stageN"]), c["difficulty"], c["track"],
        ("live" if c["status"] == "live" else f"{D['syllabi'][c['id']]['hours']} h"),
        "LIVE" if c["status"] == "live" else "Planned"] for c in cs], fontsize=9)

doc.add_heading("5. Prerequisite map", level=1)
P(doc, "Every edge below is machine-checkable (course requires prerequisite). The full graph has "
       f"{len(D['prereqs'])} edges, validated for unknown ids and cycles at website load time. "
       "Core path: start → fm → algebra → logic → graphs → ps → prog1 → py1 → py2 → db1 → api1 → "
       "net1 → cloud1 → ops1 → de1 → ml1 → ai1 → gen1 → rag1 → pev1 → sa1 → fde3 → cap1 → career1.")
edges = {}
for course, pre in D["prereqs"]:
    edges.setdefault(pre, []).append(course)
add_table(doc, ["Prerequisite", "Unlocks"],
  [[f"{courses[pre]['title']}", ", ".join(courses[c]["id"] for c in sorted(unlocks))]
   for pre, unlocks in sorted(edges.items())], fontsize=9)

doc.add_heading("6. Project pathway", level=1)
P(doc, "Projects grow in difficulty from Level 1 to Level 7. Every school includes practical work; "
       "the final pathway is the ten-checkpoint end-to-end capstone (P7-4), which mirrors a real "
       "engagement: understand the customer problem → identify requirements and constraints → design "
       "the solution → build it → integrate APIs, database and AI → test security, correctness and "
       "reliability → deploy → monitor → explain to the customer → document and hand over.")
add_table(doc, ["ID", "Project", "Lvl", "Stage", "Customer", "Focus"],
  [[p["id"], p["title"], str(p["level"]), f"s{p['stageN']}", p["customer"],
    ", ".join(p["concepts"])] for p in D["projects"]], fontsize=8.5)

doc.add_heading("7. Content completion status", level=1)
live = [c for c in D["courses"] if c["status"] == "live"]
P(doc, f"Live today: {len(live)} courses, {sum(1 for _ in D and [])}34 lessons, 34 knowledge-check "
       f"quizzes, 6 books, 18 projects, 5 topic tests, 1 mock exam. Live course syllabi mirror their "
       f"published lesson content exactly (verified programmatically: lesson counts and minutes identical).")
add_table(doc, ["Live course", "Stage", "Lessons", "Minutes", "Books", "Projects"],
  [[c["title"], f"s{c['stageN']}",
    len([l for l in json.load(open('/home/z/my-project/download/fde-academy-backend/seed/content.json'))['lessons'] if l['courseCode'] == c['id']]),
    sum(l['minutes'] for l in json.load(open('/home/z/my-project/download/fde-academy-backend/seed/content.json'))['lessons'] if l['courseCode'] == c['id']),
    1 if c["id"] in ("fm", "algebra", "logic", "graphs", "ps", "prog1") else 0,
    ", ".join(p["id"] for p in D["projects"] if p["stage"] == c["stage"])]
   for c in live], fontsize=9)

doc.add_heading("8. Missing-content report", level=1)
P(doc, "What does not exist yet, stated plainly (per the brief: never display a course as complete "
       "when it is not):")
missing = [
    ("40 planned courses have syllabi but no lesson content", "All 40 are visible on the website with their complete syllabi and an honest 'Planned' banner; they seed into the database as draft (invisible to students). Authoring proceeds in stage order: lit1 (Stage 1) is next, then py1/py2/tools1."),
    ("Stage 8–15 gap in live lessons", "Live lessons currently cover Stages 1–7 and 16 only. Stages 8–15 depend on the planned courses above."),
    ("Books exist only for the six foundation courses", "The 21-book series from the blueprint (B01–B21) is not yet authored beyond the current six; planned courses reference companion books in their syllabi."),
    ("Topic tests cover 5 of 8 live courses", "ai1 and start have knowledge checks but no topic test; topic tests for planned courses arrive with their authoring rounds."),
    ("Coding/math exercises: 6 + 3", "The lab catalogue (6 coding, 3 maths, 4 specialised labs) grows with each authored course."),
]
for what, detail in missing:
    p = doc.add_paragraph(style="List Bullet"); r = p.add_run(what); r.bold = True; r.font.size = Pt(10)
    P(doc, detail, size=10).paragraph_format.left_indent = Inches(0.25)

doc.add_heading("9. Verification results (this round)", level=1)
for line in [
    "Curriculum registry validation: PASSED — 48 courses, 48 syllabi, 63 prerequisite edges, 7 schools, 18 stages, no empty stages, no cycles, no unknown ids; live-course syllabi match real lessons exactly (counts and minutes).",
    "Backend test suite: 113/113 passed (node --test, PGlite, full seed through the real src/db/seed.js with the 48-course registry).",
    "Frontend integrity (sync.py): all checks green — A sources rebuild the shipped SPA byte-for-byte; B backend copy identical; C 22 design tokens match between landing page and SPA; D all 16 landing deep links resolve.",
    "Browser smoke test (Playwright): 41/41 route and interaction checks pass, including the new planned-course pages (py1, cap1) and renumbered stages; no mobile overflow issues at 375px.",
    "Database honesty: planned courses seed as status=draft; the published-only catalog and curriculum tree expose exactly 8 courses / 34 lessons to students.",
]:
    p = doc.add_paragraph(style="List Bullet"); r = p.add_run(line); r.font.size = Pt(10)

doc.add_heading("10. Syllabus catalogue reference", level=1)
P(doc, "The complete syllabus of every course — target learner, prerequisites, learning outcomes, "
       "module → chapter → lesson breakdown, exercises, assessment strategy, tools and projects — is "
       "delivered in the companion document 'FDE_Academy_Master_Curriculum_Syllabus_Catalogue.docx' "
       "and as machine-readable data in 'FDE_Academy_Curriculum_Catalogue_v2.xlsx'.")
doc.save("/home/z/my-project/download/FDE_Academy_Master_Curriculum_v2.docx")
print("doc 1 saved")

# ============ DOC 2: SYLLABUS CATALOGUE (all 48) ============
doc2 = Document()
style_doc(doc2)
for sec in doc2.sections:
    sec.top_margin = sec.bottom_margin = Inches(0.7)
    sec.left_margin = sec.right_margin = Inches(0.8)
P(doc2, "FDE ACADEMY", bold=True, size=12, color=ACC).alignment = WD_ALIGN_PARAGRAPH.CENTER
p = doc2.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("Course Syllabus Catalogue\nAll 48 Courses, Seven Schools")
r.bold = True; r.font.size = Pt(24); r.font.color.rgb = INK
P(doc2, "30 November 2026 · 8 live + 40 planned (complete syllabi) · companion to the Master Curriculum v2",
  size=10, color=GRAY).alignment = WD_ALIGN_PARAGRAPH.CENTER
doc2.add_page_break()

for sch in D["schools"]:
    doc2.add_heading(f"School {sch['key']} — {sch['name']}", level=1)
    P(doc2, sch["blurb"], italic=True, color=GRAY, size=10)
    for c in [x for x in D["courses"] if x["school"] == sch["key"]]:
        syl = D["syllabi"][c["id"]]
        is_live = c["status"] == "live"
        doc2.add_heading(f"{c['title']} ({c['id']})", level=2)
        meta = (f"Stage {c['stageN']} · {c['difficulty']} · {c['track']} track · "
                f"{'LIVE — ' + str(len([l for l in json.load(open('/home/z/my-project/download/fde-academy-backend/seed/content.json'))['lessons'] if l['courseCode'] == c['id']])) + ' lessons published' if is_live else 'PLANNED — syllabus complete, authoring pending'}")
        P(doc2, meta, bold=True, size=10, color=ACC if not is_live else None)
        P(doc2, c["blurb"], size=10)
        pr = [courses[p]["title"] for cc, p in D["prereqs"] if cc == c["id"]]
        add_table(doc2, ["Item", "Detail"], [
            ["Target learner", syl["audience"]],
            ["Prerequisites", ", ".join(pr) if pr else c["prereq"]],
            ["Estimated effort", f"≈ {syl['hours']} guided hours" + ("" if is_live else " (planned)")],
            ["Tools & technologies", "; ".join(syl["tools"])],
            ["Assessment", syl["assessment"]],
            ["Projects", "; ".join(syl["projects"]) if syl["projects"] else "— (see stage projects)"],
        ], fontsize=9)
        P(doc2, "Learning outcomes", bold=True, size=10)
        for o in syl["outcomes"]:
            p = doc2.add_paragraph(style="List Bullet"); r = p.add_run(o); r.font.size = Pt(10)
        P(doc2, "Module structure", bold=True, size=10)
        for m in syl["modules"]:
            doc2.add_heading(m["title"], level=4)
            for ch in m["chapters"]:
                P(doc2, ch["title"], bold=True, size=9.5, color=GRAY)
                for l in ch["lessons"]:
                    tag = "published" if is_live else "planned"
                    p = doc2.add_paragraph(style="List Bullet")
                    r = p.add_run(f"{l['t']} ({l['m']} min · {tag})"); r.font.size = Pt(9.5)
doc2.save("/home/z/my-project/download/FDE_Academy_Master_Curriculum_Syllabus_Catalogue.docx")
print("doc 2 saved")

# ============ XLSX ============
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
wb = Workbook()
HDR = PatternFill("solid", fgColor="1A2330")
HF = Font(color="FFFFFF", bold=True, size=10)
BF = Font(size=10)
TH = Border(*[Side(style="thin", color="D5DBE3")] * 4)
WRAP = Alignment(vertical="top", wrap_text=True)

def sheet(ws, headers, rows, widths):
    ws.append(headers)
    for i, h in enumerate(headers, 1):
        c = ws.cell(row=1, column=i); c.fill = HDR; c.font = HF
        c.alignment = Alignment(vertical="center", wrap_text=True)
        ws.column_dimensions[get_column_letter(i)].width = widths[i - 1]
    for row in rows:
        ws.append(row)
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.font = BF; c.border = TH; c.alignment = WRAP
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = ws.dimensions

seed = json.load(open("/home/z/my-project/download/fde-academy-backend/seed/content.json"))
lesson_counts = {}
lesson_minutes = {}
for l in seed["lessons"]:
    lesson_counts[l["courseCode"]] = lesson_counts.get(l["courseCode"], 0) + 1
    lesson_minutes[l["courseCode"]] = lesson_minutes.get(l["courseCode"], 0) + l["minutes"]

ws = wb.active; ws.title = "Courses"
sheet(ws, ["Code", "Title", "School", "School name", "Stage", "Subject", "Difficulty", "Track",
           "Status", "Lessons live", "Minutes live", "Planned hours", "Prerequisites"],
  [[c["id"], c["title"], c["school"],
    next(s["name"] for s in D["schools"] if s["key"] == c["school"]),
    c["stageN"], c["subject"], c["difficulty"], c["track"],
    "live" if c["status"] == "live" else "planned",
    lesson_counts.get(c["id"], 0), lesson_minutes.get(c["id"], 0),
    0 if c["status"] == "live" else D["syllabi"][c["id"]]["hours"],
    ", ".join(p for cc, p in D["prereqs"] if cc == c["id"])] for c in D["courses"]],
  [10, 42, 8, 34, 7, 16, 12, 10, 9, 11, 12, 12, 34])

ws2 = wb.create_sheet("Prerequisite map")
sheet(ws2, ["Course", "Requires (prerequisite)", "Course status", "Prereq status"],
  [[courses[cc]["title"], courses[p]["title"],
    "live" if courses[cc]["status"] == "live" else "planned",
    "live" if courses[p]["status"] == "live" else "planned"]
   for cc, p in D["prereqs"]], [42, 42, 12, 12])

ws3 = wb.create_sheet("Stages")
sheet(ws3, ["Stage", "Title", "School", "Courses", "Live courses", "Meta"],
  [[s["n"], s["title"], s["phase"],
    len([c for c in D["courses"] if c["stage"] == s["id"]]),
    len([c for c in D["courses"] if c["stage"] == s["id"] and c["status"] == "live"]),
    s["meta"]] for s in D["stages"]], [7, 40, 8, 9, 12, 52])

ws4 = wb.create_sheet("Projects")
sheet(ws4, ["ID", "Title", "Level", "Stage", "Customer", "Concepts"],
  [[p["id"], p["title"], p["level"], f"s{p['stageN']}", p["customer"], ", ".join(p["concepts"])]
   for p in D["projects"]], [8, 40, 7, 7, 30, 34])

ws5 = wb.create_sheet("Completion status")
rows5 = [[c["id"], c["title"], "live" if c["status"] == "live" else "planned",
          lesson_counts.get(c["id"], 0),
          "complete lessons, quizzes, progress tracking" if c["status"] == "live"
          else "syllabus published; lesson authoring pending (stage order)"]
         for c in D["courses"]]
sheet(ws5, ["Code", "Course", "Status", "Lessons live", "What exists today"], rows5,
      [10, 42, 10, 12, 60])
wb.save("/home/z/my-project/download/FDE_Academy_Curriculum_Catalogue_v2.xlsx")
print("xlsx saved")
