#!/usr/bin/env python3
"""Generate FDE_Programme_Master_Curriculum_Architecture.docx (A4, Calibri, navy/teal)."""
import json, os
from datetime import date
from docx import Document
from docx.enum.section import WD_SECTION_START
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, Inches, Mm, RGBColor

ROOT = "/home/z/my-project/scripts/curriculum"
DIA = "/home/z/my-project/download/diagrams"
OUT = "/home/z/my-project/download/FDE_Programme_Master_Curriculum_Architecture.docx"

SK = json.load(open(os.path.join(ROOT, "skeleton.json"), encoding="utf-8"))
STAGES = SK["stages"]

NAVY = RGBColor(0x1F, 0x38, 0x64)
NAVY2 = RGBColor(0x2C, 0x4A, 0x7C)
TEAL = RGBColor(0x0E, 0x7C, 0x7B)
INK = RGBColor(0x2A, 0x33, 0x40)
GRAY = RGBColor(0x5A, 0x6B, 0x80)
NAVY_HEX = "1F3864"; TINT_HEX = "EAF4F4"; TINT2_HEX = "F5FAFA"

doc = Document()

# ------------------------------------------------------------------ page setup A4
sec = doc.sections[0]
sec.page_width, sec.page_height = Mm(210), Mm(297)
for s in (sec,):
    s.left_margin = s.right_margin = Mm(20)
    s.top_margin, s.bottom_margin = Mm(20), Mm(18)

# ------------------------------------------------------------------ styles
normal = doc.styles["Normal"]
normal.font.name = "Calibri"; normal.font.size = Pt(10.5); normal.font.color.rgb = INK
normal.paragraph_format.space_after = Pt(4)
normal.paragraph_format.line_spacing = 1.12

def style_heading(name, size, color, bold=True, before=10, after=4):
    st = doc.styles[name]
    st.font.name = "Calibri"; st.font.size = Pt(size); st.font.bold = bold
    st.font.color.rgb = color
    st.paragraph_format.space_before = Pt(before); st.paragraph_format.space_after = Pt(after)
    st.paragraph_format.keep_with_next = True

style_heading("Heading 1", 17, NAVY, before=14, after=6)
style_heading("Heading 2", 14, NAVY, before=12, after=4)
style_heading("Heading 3", 12, TEAL, before=10, after=3)
style_heading("Heading 4", 10.5, NAVY2, before=8, after=2)
cap = doc.styles["Caption"]
cap.font.name = "Calibri"; cap.font.size = Pt(9); cap.font.italic = True; cap.font.color.rgb = GRAY
cap.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
for bs in ("List Bullet", "List Bullet 2"):
    st = doc.styles[bs]
    st.font.name = "Calibri"; st.font.size = Pt(10.5); st.font.color.rgb = INK
    st.paragraph_format.space_after = Pt(2)

def H(level, text):
    return doc.add_heading(text, level=level)

def P(text="", bold=False, italic=False, size=None, color=None, align=None, space_after=None):
    p = doc.add_paragraph()
    r = p.add_run(text)
    r.bold = bold; r.italic = italic
    if size: r.font.size = Pt(size)
    if color: r.font.color.rgb = color
    if align: p.alignment = align
    if space_after is not None: p.paragraph_format.space_after = Pt(space_after)
    return p

def bullets(items, style="List Bullet"):
    for it in items:
        doc.add_paragraph(it, style=style)

def shade(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd"); shd.set(qn("w:val"), "clear"); shd.set(qn("w:fill"), fill)
    tcPr.append(shd)

def zebra(headers, rows, widths=None, font_size=9.5, zebra=True):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = "Table Grid"; t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    hdr = t.rows[0]
    for i, h in enumerate(headers):
        c = hdr.cells[i]; c.text = ""
        r = c.paragraphs[0].add_run(h)
        r.bold = True; r.font.size = Pt(font_size); r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        c.paragraphs[0].paragraph_format.space_after = Pt(0)
        shade(c, NAVY_HEX)
    for ri, row in enumerate(rows):
        cells = t.add_row().cells
        for ci, val in enumerate(row):
            c = cells[ci]; c.text = ""
            para = c.paragraphs[0]; para.paragraph_format.space_after = Pt(0)
            r = para.add_run(str(val))
            r.font.size = Pt(font_size)
            if zebra and ri % 2 == 1:
                shade(c, TINT_HEX)
    if widths:
        for ci, w in enumerate(widths):
            for row in t.rows:
                row.cells[ci].width = Inches(w)
    return t

def spacer(pt=2):
    p = doc.add_paragraph(); p.paragraph_format.space_after = Pt(pt)
    return p

def add_field(paragraph, instr, placeholder=""):
    for val, txt in (("begin", None), (None, instr), ("separate", None), (None, placeholder), ("end", None)):
        run = paragraph.add_run()
        if val:
            f = OxmlElement("w:fldChar"); f.set(qn("w:fldCharType"), val); run._r.append(f)
        elif txt == instr:
            t = OxmlElement("w:instrText"); t.set(qn("xml:space"), "preserve"); t.text = instr; run._r.append(t)
        elif txt:
            run.text = txt

def fig(png, caption, width=6.4):
    doc.add_picture(os.path.join(DIA, png), width=Inches(width))
    doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER
    c = doc.add_paragraph(caption, style="Caption")
    spacer(4)

def hf(h):
    return f"{h:g}h"

# ------------------------------------------------------------------ load dataset
SCHOOLS = []
for sc in SK["schools"]:
    meta = json.load(open(os.path.join(ROOT, "schools", f"{sc['code']}.json"), encoding="utf-8"))
    courses = [json.load(open(os.path.join(ROOT, "courses", f"{c['code']}.json"), encoding="utf-8"))
               for c in sc["courses"]]
    SCHOOLS.append({"def": sc, "meta": meta, "courses": courses})

# ------------------------------------------------------------------ TOC entries
PAGES_FILE = os.path.join(ROOT, "pages.json")
PAGES = {}
if os.path.exists(PAGES_FILE):
    PAGES = json.load(open(PAGES_FILE, encoding="utf-8"))

def build_toc_entries():
    ents = [(1, "Document Control"), (2, "How to Use This Document"), (2, "Identification Code Scheme"),
            (1, "Table of Contents"),
            (1, "Part I — Programme Architecture"),
            (2, "1. Programme Vision and Learner Profile"), (3, "Programme Learning Outcomes"),
            (2, "2. Programme Structure — Four Stages"), (2, "3. The 18 Schools at a Glance"),
            (2, "4. Prerequisite Dependency Map"), (2, "5. Curriculum Progression"),
            (2, "6. Competency Coverage Map"), (2, "7. Project Progression Ladder"),
            (2, "8. Assessment and Progression Strategy"), (3, "Capstone Assessment Rubric"),
            (2, "9. Recommended Learning Sequence"), (2, "10. Programme Technology Stack"),
            (1, "Part II — The Schools")]
    for sc in SCHOOLS:
        ents.append((1, sc["def"]["title"]))
        for c in sc["courses"]:
            ents.append((2, f"{c['code']} — {c['title']}"))
            for m in c["modules"]:
                ents.append((3, f"{m['code']} — {m['title']}"))
    ents += [(1, "Part III — Appendices"),
             (2, "Appendix A — Module Index"), (2, "Appendix B — Project Catalogue"),
             (2, "Appendix C — Official References and Technical Sources"),
             (2, "Appendix D — Dataset, Companion Files and Change Control")]
    return ents

# ============================================================ COVER (section 1)
doc.add_picture(os.path.join(DIA, "cover_banner.png"), width=Inches(6.5))
doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER
spacer(16)
P("Forward Deployed Engineer", bold=True, size=30, color=NAVY, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=2)
P("Entry-Level to Job-Ready Programme", size=16, color=TEAL, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=14)
P("Master Curriculum Architecture & Source-of-Truth Syllabus", size=13, color=GRAY, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=26)
zebra(["Attribute", "Detail"], [
    ["Programme title", SK["programme"]["title"]],
    ["Document type", "Master curriculum architecture — permanent source of truth"],
    ["Version", f"{SK['programme']['version']} (approved baseline for development)"],
    ["Issued", date.today().strftime("%d %B %Y")],
    ["Scale", "18 Schools · 42 Courses · 109 Modules · 288 Chapters · 988 Lessons"],
    ["Total guided hours", "1,130 hours over 48 weeks (about 24 hours per week)"],
    ["Companion files", "FDE_Master_Curriculum_Syllabus.xlsx (structured records and progress tracking) and four SVG architecture diagrams"],
], widths=[1.7, 4.8], font_size=10)

# ============================================================ SECTION 2 (rest)
sec2 = doc.add_section(WD_SECTION_START.NEW_PAGE)
sec2.page_width, sec2.page_height = Mm(210), Mm(297)
sec2.left_margin = sec2.right_margin = Mm(20)
sec2.top_margin, sec2.bottom_margin = Mm(20), Mm(18)
footer = sec2.footer
footer.is_linked_to_previous = False
fp = footer.paragraphs[0]; fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
add_field(fp, "PAGE", "1")
for r in fp.runs:
    r.font.size = Pt(9); r.font.color.rgb = GRAY; r.font.name = "Calibri"
sectPr = sec2._sectPr
pg = OxmlElement("w:pgNumType"); pg.set(qn("w:start"), "1")
cols = sectPr.find(qn("w:cols"))
if cols is not None: cols.addprevious(pg)
else: sectPr.append(pg)
settings = doc.settings.element
uf = OxmlElement("w:updateFields"); uf.set(qn("w:val"), "true")
settings.insert(0, uf)

# ---------------------------------------------------------------- document control
H(1, "Document Control")
P("This document is the master curriculum architecture for the Forward Deployed Engineer — Entry-Level to Job-Ready Programme. "
  "It is the permanent source of truth from which all subsequent textbooks, lesson content, coding laboratories, assessments and projects are developed. "
  "Every level of the teaching hierarchy — School, Course, Module, Chapter and Lesson — is defined here with descriptive titles, detailed descriptions, "
  "prerequisites, learning outcomes and estimated guided hours.", size=10.5)
H(2, "How to Use This Document")
bullets([
    "Part I defines the programme architecture: stages, outcomes, dependency map, competency coverage, project ladder, assessment strategy and the recommended learning sequence.",
    "Part II contains the full syllabus: each of the 18 schools with its courses, modules, chapters and every one of the 988 individually coded lessons.",
    "Part III provides the module index, project catalogue, official references and change-control rules.",
    "The companion workbook, FDE_Master_Curriculum_Syllabus.xlsx, mirrors this document as structured records with completion-tracking columns for every module, chapter and lesson.",
])
H(2, "Identification Code Scheme")
zebra(["Level", "Format", "Example", "Count"], [
    ["School", "Letter", "C", "18"],
    ["Course", "{School}{Number}", "C1", "42"],
    ["Module", "{Course}-M{NN}", "C1-M04", "109"],
    ["Chapter", "{Course}-C{NN}", "C1-C07", "288"],
    ["Lesson", "{Course}-C{NN}-L{NN}", "C1-C07-L02", "988"],
    ["Project", "P{NN}", "P13", "17"],
], widths=[1.1, 1.7, 1.6, 0.8])
P("Chapter numbers run continuously across all modules of a course, and lesson numbers run continuously within each chapter. "
  "Codes are stable identifiers: educational materials, repositories, assessments and progress records all reference them.", size=9.5, color=GRAY)

# ---------------------------------------------------------------- TOC
from docx.enum.text import WD_TAB_ALIGNMENT, WD_TAB_LEADER

def add_toc_field():
    entries = build_toc_entries()
    n = len(entries)
    for i, (level, text) in enumerate(entries):
        para = doc.add_paragraph()
        pf = para.paragraph_format
        pf.space_after = Pt(1.5 if level == 1 else 0)
        pf.space_before = Pt(4 if level == 1 else 0)
        pf.left_indent = Inches(0 if level == 1 else (0.22 if level == 2 else 0.45))
        pf.tab_stops.add_tab_stop(Inches(6.1), WD_TAB_ALIGNMENT.RIGHT, WD_TAB_LEADER.DOTS)
        if i == 0:
            rf = para.add_run()
            b = OxmlElement("w:fldChar"); b.set(qn("w:fldCharType"), "begin")
            it = OxmlElement("w:instrText"); it.set(qn("xml:space"), "preserve")
            it.text = 'TOC \\o "1-3" \\h \\z \\u'
            s = OxmlElement("w:fldChar"); s.set(qn("w:fldCharType"), "separate")
            rf._r.append(b); rf._r.append(it); rf._r.append(s)
        page = PAGES.get(text, "00")
        r = para.add_run(text)
        r.bold = (level == 1); r.font.size = Pt(10 if level == 1 else 9)
        if level == 1:
            r.font.color.rgb = NAVY
        rt = para.add_run("\t" + str(page))
        rt.font.size = Pt(10 if level == 1 else 9)
        if level == 1:
            rt.font.color.rgb = NAVY
        if i == n - 1:
            re_ = para.add_run()
            e = OxmlElement("w:fldChar"); e.set(qn("w:fldCharType"), "end")
            re_._r.append(e)

H(1, "Table of Contents")
add_toc_field()
P("Note: this table of contents is a live Word field — it updates automatically when the document is opened in Microsoft Word "
  "(allow the update prompt) or when fields are refreshed (Ctrl+A, then F9).", size=9, italic=True, color=GRAY)

# ============================================================ PART I
H(1, "Part I — Programme Architecture")

H(2, "1. Programme Vision and Learner Profile")
P("The Forward Deployed Engineer (FDE) is the customer-facing engineer of the modern AI industry: a professional who sits between "
  "the promise of a product and the reality of a customer's business, discovers what the customer actually needs, configures and extends "
  "the platform to fit, builds the integrations and applications that make it stick, and stays accountable until the solution is deployed, "
  "monitored and demonstrably working in production. This programme takes a learner with basic computer literacy — someone comfortable "
  "with files, folders and a web browser, but with no professional software engineering experience — to genuine entry-level FDE capability.")
P("The design follows three principles. First, no skipped prerequisites: every concept is taught before it is used, and advanced material "
  "never appears before its foundations. Second, practical throughout: every chapter carries hands-on activities, every course carries "
  "assignments, and seventeen graded projects build a portfolio from week one. Third, customer-facing from the start: communication, "
  "discovery and solution-design skills are woven through all four stages rather than bolted on at the end.")
H(3, "Programme Learning Outcomes")
P("By the end of the programme, the learner can:")
bullets([
    "Translate a customer's business problem into precise technical requirements and a scoped solution.",
    "Build, test and maintain software applications end to end in Python and JavaScript/TypeScript.",
    "Design relational databases, write production SQL, and process and integrate data at scale.",
    "Build and consume REST APIs and integrate enterprise systems such as CRM, ERP and ticketing platforms.",
    "Apply classical machine learning, deep learning and generative AI to real business workflows.",
    "Engineer LLM applications — prompt design, structured outputs, embeddings, vector search and RAG systems.",
    "Build agentic workflows with tool use, orchestration and human-in-the-loop controls.",
    "Deploy solutions to the cloud with Docker, CI/CD pipelines, TLS and managed services.",
    "Test, evaluate and secure applications, including AI-specific evaluation and responsible-AI practice.",
    "Monitor, debug and operate deployed systems with professional observability and incident habits.",
    "Communicate decisions to technical and non-technical audiences, and deliver a complete customer solution as a capstone.",
])

H(2, "2. Programme Structure — Four Stages")
zebra(["Stage", "Title", "Weeks", "Hours", "Schools", "Focus"],
      [[st["code"], st["title"], st["weeks"], st["hours"], ", ".join(st["schools"]), st["description"]] for st in STAGES],
      widths=[0.5, 1.7, 0.5, 0.5, 0.9, 2.7])
P("Stages S1–S3 are compulsory for all learners. Stage S4 contains the core customer-facing schools plus one elective specialisation "
  "(School I2 computer vision and School Q2 industry studio may be taken as guided electives where the learner's target market requires them).", size=9.5, color=GRAY)

H(2, "3. The 18 Schools at a Glance")
zebra(["School", "Title", "Stage", "Courses", "Hours"],
      [[sc["def"]["code"], sc["def"]["title"].split("— ", 1)[1], sc["def"]["stage"],
        len(sc["courses"]), sc["def"]["hours"]] for sc in SCHOOLS],
      widths=[0.6, 3.4, 0.55, 0.7, 0.6])

H(2, "4. Prerequisite Dependency Map")
P("The map below shows how knowledge flows between the 18 schools. Each arrow runs from a prerequisite school to the school that builds "
  "on it. The four stage bands give the recommended overall order; schools inside a band are ordered by their course sequence.")
fig("fde_prerequisite_dependency_map.png", "Figure 1 — Prerequisite dependency map across the 18 schools and four stages.")

H(2, "5. Curriculum Progression")
P("The progression view shows every school as a bar sized by its guided hours, positioned inside its stage and week range. "
  "The recommended pace is about 24 guided hours per week for 48 weeks; a part-time learner at 12–15 hours per week completes the same "
  "sequence in roughly eight to nine months longer.")
fig("fde_curriculum_progression_map.png", "Figure 2 — Curriculum progression: stages, schools, weeks and hours.")

H(2, "6. Competency Coverage Map")
P("Twelve competency areas define entry-level FDE capability. The map shows which schools develop each competency and to what depth: "
  "a small circle means the competency is introduced, a medium circle that it is developed through structured practice, and a large circle "
  "that it is mastered through applied project work.")
fig("fde_competency_map.png", "Figure 3 — Competency coverage: 18 schools against 12 competency areas.")

H(2, "7. Project Progression Ladder")
P("Seventeen graded projects anchor the portfolio. Each project is scoped so that it can be completed with the skills taught up to that "
  "point, and each adds one more dimension of professional realism — code review, client briefs, evaluation, deployment — until the capstone "
  "replicates a complete customer engagement from discovery to demo day.")
fig("fde_project_progression_map.png", "Figure 4 — Project progression ladder with complexity growth from guided exercises to the capstone.")

H(2, "8. Assessment and Progression Strategy")
P("Assessment is continuous, practical and cumulative. Each level of the hierarchy carries its own assessment instruments:")
zebra(["Level", "Assessment instrument", "Purpose"], [
    ["Lesson", "Hands-on activity and knowledge checks inside the lesson", "Immediate practice and feedback"],
    ["Chapter", "Chapter exercises (2–4 per chapter) spanning the chapter's lessons", "Confirm integrated understanding"],
    ["Module", "Practical laboratory / activity set and module competencies checklist", "Confirm applied skill"],
    ["Course", "2–4 practical assignments plus a final assessment (project, presentation or written exam)", "Confirm course outcomes"],
    ["Stage", "Stage-gate portfolio review: the learner presents stage projects and defends engineering decisions", "Progression decision"],
    ["Programme", "Capstone delivery, documentation package and demo day (rubric below)", "Job-readiness evidence"],
], widths=[0.8, 3.4, 2.4])
H(3, "Capstone Assessment Rubric")
zebra(["Dimension", "Weight", "What is assessed"], [
    ["Discovery & scoping", "15%", "Quality of requirements, stakeholder understanding and scope discipline"],
    ["Solution architecture", "15%", "Soundness of design, documented trade-offs and technology choices"],
    ["Implementation quality", "35%", "Working software: application, AI features, data and integrations"],
    ["Quality & security", "15%", "Test coverage, AI evaluation, security review and responsible-AI practice"],
    ["Delivery & communication", "20%", "Deployment, documentation, monitoring story and demo-day presentation"],
], widths=[1.6, 0.7, 4.3])
P("A learner passes the programme with a complete capstone (at least 60% overall with no dimension below 40%), a portfolio of the "
  "seventeen projects, and a stage-gate record signed off across all four stages.", size=9.5, color=GRAY)

H(2, "9. Recommended Learning Sequence")
alloc = []
cum = 0
weeks_used = 0
total_hours = SK["programme"]["total_hours"]
raw = []
for sc in SCHOOLS:
    for c in sc["courses"]:
        raw.append((sc, c))
order_map = {cd["code"]: cd["order"] for s in SK["schools"] for cd in s["courses"]}
raw.sort(key=lambda x: order_map[x[1]["code"]])
for sc, c in raw:
    w = max(1, round(c["hours"] * 48 / total_hours))
    raw2 = (c["hours"] * 48 / total_hours) - int(c["hours"] * 48 / total_hours)
    alloc.append([sc, c, w])
    weeks_used += w
# distribute missing weeks to largest courses
i = 0
order = sorted(range(len(alloc)), key=lambda k: -alloc[k][1]["hours"])
while weeks_used < 48:
    alloc[order[i % len(order)]][2] += 1
    weeks_used += 1
    i += 1
while weeks_used > 48:
    k = order[-(i % len(order)) - 1]
    if alloc[k][2] > 1:
        alloc[k][2] -= 1
        weeks_used -= 1
    i += 1
wk = 1
NOTES = {
    "D1": "Run alongside C1–C3 for terminal fluency", "D2": "Start using Git for all programme work",
    "N1": "May run alongside M3", "Q2": "Elective specialisation — choose one vertical",
    "R1": "Full-time focus weeks", "C1": "The programme's core language course",
    "H1": "Begin statistics before H2", "K2": "Flagship RAG build weeks",
}
seq_rows = []
for sc, c, w in alloc:
    seq_rows.append([order_map[c["code"]], c["code"], c["title"], sc["def"]["code"], f"{wk}–{wk + w - 1}", NOTES.get(c["code"], "—")])
    wk += w
zebra(["#", "Course", "Title", "School", "Weeks", "Sequencing note"], seq_rows,
      widths=[0.35, 0.6, 2.9, 0.55, 0.7, 1.5], font_size=9)

H(2, "10. Programme Technology Stack")
P("The stack is deliberately open, current and beginner-accessible; every tool is free or has a free tier suitable for the programme's "
  "exercises. Vendor-specific skills are framed through transferable concepts first.")
stack_rows = []
for sc in SCHOOLS:
    tech = []
    for c in sc["courses"]:
        for t in c.get("technologies", []):
            if t not in tech:
                tech.append(t)
    stack_rows.append([sc["def"]["code"], sc["def"]["title"].split("— ", 1)[1], ", ".join(tech[:10])])
zebra(["School", "Title", "Primary technologies, libraries and tools"], stack_rows,
      widths=[0.6, 2.5, 3.6], font_size=9)

# ============================================================ PART II
H(1, "Part II — The Schools")

def school_section(sc):
    scd, meta, courses = sc["def"], sc["meta"], sc["courses"]
    H(1, scd["title"])
    zebra(["Stage", "Tag", "Hours", "Courses", "Modules", "Chapters", "Lessons"], [[
        scd["stage"], "Core" if all(c["tag"] == "core" for c in courses) else "Core + specialisation",
        scd["hours"], len(courses),
        sum(len(c["modules"]) for c in courses),
        sum(len(ch) for c in courses for m in c["modules"] for ch in [m["chapters"]]),
        sum(len(ch["lessons"]) for c in courses for m in c["modules"] for ch in m["chapters"]),
    ]], widths=[0.7, 1.5, 0.7, 0.8, 0.8, 0.8, 0.8], font_size=9)
    spacer(3)
    P("School description.", bold=True, color=NAVY, size=10.5, space_after=1)
    P(meta["description"])
    P("Purpose and importance.", bold=True, color=NAVY, size=10.5, space_after=1)
    P(meta["purpose"])
    P("Skills the learner develops.", bold=True, color=NAVY, size=10.5, space_after=1)
    bullets(meta["skills"])
    P("Prerequisites.", bold=True, color=NAVY, size=10.5, space_after=1)
    P(meta["prerequisites"])
    P("Learning outcomes.", bold=True, color=NAVY, size=10.5, space_after=1)
    bullets(meta["outcomes"])
    P("Practical deliverables.", bold=True, color=NAVY, size=10.5, space_after=1)
    bullets(meta["deliverables"])
    P("Relationship to Forward Deployed Engineering.", bold=True, color=NAVY, size=10.5, space_after=1)
    P(meta["fde_relationship"])
    P("Course list.", bold=True, color=NAVY, size=10.5, space_after=1)
    zebra(["Code", "Course title", "Hours", "Tag"],
          [[c["code"], c["title"], c["hours"], c["tag"]] for c in courses],
          widths=[0.55, 4.4, 0.55, 1.0], font_size=9)

    for c in courses:
        course_section(scd, c)

def course_section(scd, c):
    H(2, f"{c['code']} — {c['title']}")
    zebra(["School", "Stage", "Tag", "Hours", "Modules", "Chapters", "Lessons"], [[
        scd["code"], scd["stage"], c["tag"], c["hours"],
        len(c["modules"]),
        sum(len(m["chapters"]) for m in c["modules"]),
        sum(len(ch["lessons"]) for m in c["modules"] for ch in m["chapters"]),
    ]], widths=[0.7, 0.7, 1.0, 0.7, 0.8, 0.9, 0.8], font_size=9)
    spacer(3)
    P("Course description.", bold=True, color=TEAL, size=10.5, space_after=1)
    P(c["description"])
    P("What the learner will study.", bold=True, color=TEAL, size=10.5, space_after=1)
    bullets(c["studies"])
    P("Why this subject matters for an FDE.", bold=True, color=TEAL, size=10.5, space_after=1)
    P(c["why_fde"])
    P("Prerequisites.", bold=True, color=TEAL, size=10.5, space_after=1)
    P(c["prerequisites"])
    P("Technologies, libraries and tools.", bold=True, color=TEAL, size=10.5, space_after=1)
    P(", ".join(c["technologies"]))
    P("Course learning outcomes.", bold=True, color=TEAL, size=10.5, space_after=1)
    bullets(c["outcomes"])
    P("Practical assignments and projects.", bold=True, color=TEAL, size=10.5, space_after=1)
    bullets(c["assignments"])
    P("Final assessment.", bold=True, color=TEAL, size=10.5, space_after=1)
    P(c["final_assessment"])
    P("Module map.", bold=True, color=TEAL, size=10.5, space_after=1)
    zebra(["Module", "Title", "Hours", "Chapters"],
          [[m["code"], m["title"], hf(m["hours"]), f"{m['code'][:2]}-C{chapter_span(m)[0]:02d}–{m['code'][:2]}-C{chapter_span(m)[1]:02d}"]
           for m in c["modules"]],
          widths=[0.9, 3.5, 0.6, 1.4], font_size=9)

    for m in c["modules"]:
        module_section(c, m)

def chapter_span(m):
    ns = [ch["n"] for ch in m["chapters"]]
    return (min(ns), max(ns))

def module_section(c, m):
    H(3, f"{m['code']} — {m['title']}")
    P(m["description"])
    P("Purpose of the module.", bold=True, color=NAVY2, size=10.5, space_after=1)
    P(m["purpose"])
    P("Concepts and skills covered.", bold=True, color=NAVY2, size=10.5, space_after=1)
    bullets(m["concepts_skills"])
    P("Why this module is important.", bold=True, color=NAVY2, size=10.5, space_after=1)
    P(m["why_important"])
    P("Prerequisite knowledge.", bold=True, color=NAVY2, size=10.5, space_after=1)
    P(m["prerequisites"])
    P("Learning objectives.", bold=True, color=NAVY2, size=10.5, space_after=1)
    bullets(m["objectives"])
    P("Practical activities and laboratories.", bold=True, color=NAVY2, size=10.5, space_after=1)
    bullets(m["activities"])
    P("Expected competencies.", bold=True, color=NAVY2, size=10.5, space_after=1)
    bullets(m["competencies"])
    spacer(2)
    for ch in m["chapters"]:
        chapter_section(c, m, ch)

def chapter_section(c, m, ch):
    code = f"{c['code']}-C{ch['n']:02d}"
    H(4, f"{code} — {ch['title']} ({hf(ch['hours'])})")
    P(ch["description"], size=10)
    lead("What the learner will understand", ch["understanding"], size=10)
    lead("Why this chapter is important", ch["why_important"], size=10)
    lead("Prerequisite concepts", ch["prereq_concepts"], size=10)
    lead("Technical terminology introduced", ", ".join(ch["terms"]), size=10)
    lead("Practical examples included", " · ".join(ch["examples"]), size=10)
    lead("Real-world engineering applications", " · ".join(ch["applications"]), size=10)
    P("Exercises and assessments:", bold=True, size=10, space_after=1)
    bullets(ch["exercises"], style="List Bullet 2")
    P("Chapter learning outcomes:", bold=True, size=10, space_after=1)
    bullets(ch["outcomes"], style="List Bullet 2")
    P("Lessons", bold=True, size=10, space_after=1)
    for les in ch["lessons"]:
        lcode = f"{code}-L{les['n']:02d}"
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(1); p.paragraph_format.keep_with_next = True
        r = p.add_run(f"{lcode} — {les['title']}")
        r.bold = True; r.font.size = Pt(10); r.font.color.rgb = NAVY
        r2 = p.add_run(f"  ({hf(les['hours'])})")
        r2.font.size = Pt(9); r2.font.color.rgb = GRAY
        lead("Description", les["description"], size=9.5)
        lead("Concepts", " · ".join(les["concepts"]), size=9.5)
        lead("Topics & subtopics", " · ".join(les["topics"]), size=9.5)
        lead("Terminology", ", ".join(les["terms"]), size=9.5)
        if les.get("example") and les["example"] != "—":
            lead("Example / coding demonstration", les["example"], size=9.5)
        lead("Hands-on activity", les["hands_on"], size=9.5)
        lead("Learning objective", les["objective"], size=9.5)
        lead("Expected outcome", les["outcome"], size=9.5, last=True)
    spacer(3)

def lead(label, value, size=10, last=False):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(1 if not last else 4)
    p.paragraph_format.left_indent = Inches(0.18)
    r = p.add_run(f"{label}: ")
    r.bold = True; r.font.size = Pt(size); r.font.color.rgb = NAVY2
    r2 = p.add_run(str(value))
    r2.font.size = Pt(size)
    return p

for sc in SCHOOLS:
    school_section(sc)

# ============================================================ PART III
H(1, "Part III — Appendices")

H(2, "Appendix A — Module Index")
rows = []
for sc in SCHOOLS:
    for c in sc["courses"]:
        for m in c["modules"]:
            rows.append([m["code"], m["title"], c["code"], sc["def"]["stage"], hf(m["hours"])])
zebra(["Module", "Title", "Course", "Stage", "Hours"], rows, widths=[1.0, 3.6, 0.7, 0.6, 0.6], font_size=8.5)

H(2, "Appendix B — Project Catalogue")
from_projects = []
PJS = json.load(open(os.path.join(ROOT, "projects.json"), encoding="utf-8")) if os.path.exists(os.path.join(ROOT, "projects.json")) else None
if PJS is None:
    import importlib.util
    PJS = [
        ("P01", "Enterprise Software Ecosystem Map", "B3", 1, "Map the software categories of a real company onto an enterprise architecture view."),
        ("P02", "Personal Automation Toolkit (3 CLI Tools)", "C1", 1, "Three command-line tools: a CSV summariser, a JSON inspector and a log analyser."),
        ("P03", "Refactored Library with Type Hints", "C2", 2, "Refactor a working script into a typed, documented, reviewable Python package."),
        ("P04", "Algorithmic Problem-Solving Log", "C3", 2, "Solve and document ten realistic data-wrangling problems with complexity analysis."),
        ("P05", "Developer Environment Bootstrap Script", "D1", 2, "A bash script that installs, configures and verifies a complete developer workstation."),
        ("P06", "Team Simulation with Pull Request Review", "D2", 2, "Full GitHub flow: branching, pull requests, review comments and conflict resolution."),
        ("P07", "Sales Analytics ETL Pipeline", "E3", 3, "A pandas ETL pipeline with logging, validation and incremental loads into PostgreSQL."),
        ("P08", "Customer Portal — Full-Stack Reference App", "F3", 3, "React + FastAPI + PostgreSQL application delivered to a mock client brief."),
        ("P09", "CRM-to-Ticketing Sync Service", "G2", 3, "An integration service syncing a CRM with a ticketing system via webhooks and a queue."),
        ("P10", "Churn Prediction Model & Evaluation Report", "H2", 3, "A scikit-learn model with honest evaluation, tuned and documented for a business reader."),
        ("P11", "Image Classifier with Transfer Learning", "I1", 3, "A PyTorch classifier fine-tuned on a real dataset and served behind a simple API."),
        ("P12", "Structured Information Extraction Service", "J2", 3, "An LLM service extracting validated JSON from unstructured documents with retries."),
        ("P13", "Enterprise Knowledge Assistant (RAG)", "K2", 4, "A retrieval-augmented assistant over a document corpus with citations and an eval set."),
        ("P14", "Multi-Step Research Agent Workflow", "L2", 4, "An orchestrated, human-in-the-loop agent workflow using tools, memory and checkpoints."),
        ("P15", "Containerised Cloud Deployment", "M2", 4, "Docker Compose packaging of the reference app deployed to a cloud VM with TLS."),
        ("P16", "Industry Specialisation Solution", "Q2", 4, "A vertical-specific AI solution built on programme patterns and demoed to a panel."),
        ("P17", "Capstone: End-to-End Customer Solution", "R1", 5, "Discovery to delivery: architecture, AI features, integrations, deployment and demo day."),
    ]
zebra(["Code", "Project", "Course", "Complexity", "Description"],
      [[p[0], p[1], p[2], f"{p[3]}/5", p[4]] for p in PJS],
      widths=[0.5, 2.2, 0.6, 0.7, 2.6], font_size=9)

H(2, "Appendix C — Official References and Technical Sources")
P("All teaching material developed from this curriculum must cite official documentation wherever a tool, library or service is used. "
  "The following canonical sources are the programme's default references.", size=10)
REFS = [
    ("Programming", [("Python 3 Documentation", "https://docs.python.org/3/"), ("Visual Studio Code Documentation", "https://code.visualstudio.com/docs")]),
    ("Linux, Git and tooling", [("GNU Bash Reference Manual", "https://www.gnu.org/software/bash/manual/"), ("Linux man-pages Project", "https://man7.org/linux/man-pages/"), ("Git Documentation", "https://git-scm.com/doc"), ("GitHub Docs", "https://docs.github.com"), ("GitHub Actions Documentation", "https://docs.github.com/actions")]),
    ("Databases and data", [("PostgreSQL Documentation", "https://www.postgresql.org/docs/"), ("pgvector", "https://github.com/pgvector/pgvector"), ("SQLAlchemy Documentation", "https://docs.sqlalchemy.org"), ("pandas Documentation", "https://pandas.pydata.org/docs/"), ("NumPy Documentation", "https://numpy.org/doc/")]),
    ("Web and APIs", [("MDN Web Docs", "https://developer.mozilla.org"), ("React Documentation", "https://react.dev/learn"), ("FastAPI Documentation", "https://fastapi.tiangolo.com"), ("Pydantic Documentation", "https://docs.pydantic.dev"), ("Requests Documentation", "https://requests.readthedocs.io"), ("OpenAPI Specification", "https://spec.openapis.org/oas/latest.html")]),
    ("AI and machine learning", [("scikit-learn Documentation", "https://scikit-learn.org/stable/"), ("PyTorch Documentation", "https://pytorch.org/docs/"), ("Matplotlib Documentation", "https://matplotlib.org/stable/")]),
    ("Generative AI", [("OpenAI API Documentation", "https://platform.openai.com/docs"), ("Anthropic API Documentation", "https://docs.anthropic.com"), ("Ollama", "https://ollama.com"), ("LangChain Python Documentation", "https://python.langchain.com/docs/"), ("LangGraph Documentation", "https://langchain-ai.github.io/langgraph/")]),
    ("Cloud and DevOps", [("AWS Documentation", "https://docs.aws.amazon.com"), ("AWS Free Tier", "https://aws.amazon.com/free"), ("Docker Docs", "https://docs.docker.com"), ("NGINX Documentation", "https://nginx.org/en/docs/"), ("MLflow Documentation", "https://mlflow.org/docs/latest/")]),
    ("Quality and operations", [("pytest Documentation", "https://docs.pytest.org"), ("Playwright Documentation", "https://playwright.dev"), ("OWASP Top 10", "https://owasp.org/www-project-top-ten/"), ("Prometheus Documentation", "https://prometheus.io/docs/"), ("Grafana Documentation", "https://grafana.com/docs/")]),
]
ref_rows = [[area, name, url] for area, lst in REFS for name, url in lst]
zebra(["Area", "Resource", "URL"], ref_rows, widths=[1.5, 2.6, 2.5], font_size=9)

H(2, "Appendix D — Dataset, Companion Files and Change Control")
bullets([
    "This document is generated from a validated curriculum dataset in which every hour total is verified: lesson hours sum exactly to chapter hours, chapters to modules, modules to courses, and courses to the 1,130-hour programme total.",
    "FDE_Master_Curriculum_Syllabus.xlsx contains one record per school (18), course (42), module (109), chapter (288) and lesson (988), with prerequisites, estimated hours, skills and completion-tracking columns.",
    "Four SVG architecture diagrams (prerequisite dependency map, curriculum progression, competency map and project progression) are delivered alongside this document and are embedded above as Figures 1–4.",
    "Change control: any change to titles, codes or hours must be made in the dataset first, re-validated, and then regenerated across the DOCX, XLSX and diagram deliverables so that all artifacts remain identical.",
])

doc.save(OUT)
print("saved", OUT, os.path.getsize(OUT) // 1024, "KB")
