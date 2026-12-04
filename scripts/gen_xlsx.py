#!/usr/bin/env python3
"""Generate FDE_Master_Curriculum_Syllabus.xlsx from the validated curriculum dataset."""
import json, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.chart import BarChart, Reference

ROOT = "/home/z/my-project/scripts/curriculum"
OUT = "/home/z/my-project/download/FDE_Master_Curriculum_Syllabus.xlsx"

SK = json.load(open(os.path.join(ROOT, "skeleton.json"), encoding="utf-8"))
STAGES = {s["code"]: s for s in SK["stages"]}
STAGE_OF = {code: sc["stage"] for sc in SK["schools"] for code in sc["diagram_label"] and []}  # placeholder

NAVY = "1F3864"; TEAL = "0E7C7B"; TINT = "EAF4F4"; TINT2 = "F5FAFA"
HDR_FONT = Font(name="Calibri", bold=True, color="FFFFFF", size=11)
CELL_FONT = Font(name="Calibri", size=10.5)
THIN = Border(*[Side(style="thin", color="D9E2E8")] * 4)

def style_sheet(ws, headers, widths, n_rows, zebra=True, track_cols=()):
    for i, (h, w) in enumerate(zip(headers, widths), 1):
        c = ws.cell(row=1, column=i, value=h)
        c.font = HDR_FONT
        c.fill = PatternFill("solid", start_color=NAVY)
        c.alignment = Alignment(vertical="center", horizontal="left", wrap_text=True)
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.row_dimensions[1].height = 30
    for r in range(2, n_rows + 2):
        for i in range(1, len(headers) + 1):
            c = ws.cell(row=r, column=i)
            c.font = CELL_FONT
            c.alignment = Alignment(vertical="top", wrap_text=True)
            c.border = THIN
            if zebra and r % 2 == 0:
                c.fill = PatternFill("solid", start_color=TINT)
    ws.freeze_panes = "A2"
    if n_rows > 0:
        ws.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{n_rows+1}"
    if track_cols:
        dv = DataValidation(type="list", formula1='"Not started,In progress,Completed,Deferred"', allow_blank=True)
        ws.add_data_validation(dv)
        for col in track_cols:
            dv.add(f"{col}2:{col}{n_rows+1}")

def j(list_):
    return "\n".join(f"• {x}" for x in list_)

wb = Workbook()

# ---------------------------------------------------------------- load dataset
schools = []
for sc in SK["schools"]:
    meta = json.load(open(os.path.join(ROOT, "schools", f"{sc['code']}.json"), encoding="utf-8"))
    courses = []
    for cdef in sc["courses"]:
        c = json.load(open(os.path.join(ROOT, "courses", f"{cdef['code']}.json"), encoding="utf-8"))
        courses.append(c)
    schools.append((sc, meta, courses))

# ---------------------------------------------------------------- 1. Overview
ws = wb.active
ws.title = "Programme Overview"
ws.sheet_view.showGridLines = False
ws["A1"] = "Forward Deployed Engineer — Entry-Level to Job-Ready Programme"
ws["A1"].font = Font(name="Calibri", bold=True, size=18, color=NAVY)
ws["A2"] = "Master Curriculum Syllabus — structured records for every School, Course, Module, Chapter and Lesson"
ws["A2"].font = Font(name="Calibri", size=11, italic=True, color="5A6B80")
facts = [
    ("Programme title", SK["programme"]["title"]),
    ("Version", SK["programme"]["version"]),
    ("Total guided hours", SK["programme"]["total_hours"]),
    ("Planned duration (weeks)", SK["programme"]["total_weeks"]),
    ("Assumed weekly commitment", "about 24 guided hours per week"),
    ("Schools / Courses / Modules / Chapters / Lessons", "18 / 42 / 109 / 288 / 988"),
    ("Entry level", "No prior software engineering experience required"),
    ("Job-ready outcome", "Entry-level Forward Deployed Engineer capability with a project portfolio"),
]
r = 4
for k, v in facts:
    ws.cell(row=r, column=1, value=k).font = Font(bold=True, size=10.5)
    ws.cell(row=r, column=2, value=v).font = CELL_FONT
    r += 1
r += 1
ws.cell(row=r, column=1, value="Stage Summary").font = Font(bold=True, size=13, color=NAVY)
r += 1
hdr = ["Stage", "Title", "Weeks", "Schools", "Estimated Hours", "School codes"]
for i, h in enumerate(hdr, 1):
    c = ws.cell(row=r, column=i, value=h); c.font = HDR_FONT; c.fill = PatternFill("solid", start_color=NAVY)
stage_first = r
r += 1
for i, st in enumerate(SK["stages"]):
    vals = [st["code"], st["title"], st["weeks"], " / ".join(st["schools"]), None, ", ".join(st["schools"])]
    for col, v in enumerate(vals, 1):
        c = ws.cell(row=r, column=col, value=v); c.font = CELL_FONT; c.border = THIN
        if col == 5:
            c.value = f'=SUMIF(Schools!D:D,"{st["code"]}",Schools!E:E)'
    r += 1
tot_row = r
ws.cell(row=r, column=1, value="TOTAL").font = Font(bold=True)
ws.cell(row=r, column=3, value=f"=SUM(C{stage_first+1}:C{r-1})").font = Font(bold=True)
ws.cell(row=r, column=5, value=f"=SUM(E{stage_first+1}:E{r-1})").font = Font(bold=True)
r += 2
counts = [("Schools", "=COUNTA(Schools!A2:A19)"), ("Courses", "=COUNTA(Courses!A2:A60)"),
          ("Modules", "=COUNTA(Modules!A2:A200)"), ("Chapters", "=COUNTA(Chapters!A2:A400)"),
          ("Lessons", "=COUNTA(Lessons!A2:A1200)")]
ws.cell(row=r, column=1, value="Record Counts").font = Font(bold=True, size=13, color=NAVY)
r += 1
for k, f in counts:
    ws.cell(row=r, column=1, value=k).font = Font(bold=True, size=10.5)
    ws.cell(row=r, column=2, value=f).font = CELL_FONT
    r += 1
for col, w in zip("ABCDEF", [34, 52, 10, 22, 18, 18]):
    ws.column_dimensions[col].width = w
chart = BarChart(); chart.type = "col"; chart.title = "Guided Hours by Stage"; chart.height = 7; chart.width = 16
data = Reference(ws, min_col=5, min_row=stage_first, max_row=stage_first + 3)
cats = Reference(ws, min_col=1, min_row=stage_first + 1, max_row=stage_first + 4)
chart.add_data(data, titles_from_data=True); chart.set_categories(cats)
chart.legend = None
ws.add_chart(chart, "H4")

# ---------------------------------------------------------------- 2. Schools
ws = wb.create_sheet("Schools")
rows = []
for sc, meta, courses in schools:
    rows.append([sc["code"], sc["title"], sc["diagram_label"], sc["stage"], sc["hours"], meta["description"],
                 meta["purpose"], j(meta["skills"]), meta["prerequisites"], j(meta["outcomes"]),
                 j(meta["deliverables"]), meta["fde_relationship"],
                 ", ".join(c["code"] for c in courses)])
for r_i, row in enumerate(rows, 2):
    for c_i, v in enumerate(row, 1):
        ws.cell(row=r_i, column=c_i, value=v)
style_sheet(ws, ["Code", "Title", "Short label", "Stage", "Estimated Hours", "Description", "Purpose & Importance",
                 "Skills Developed", "Prerequisites", "Learning Outcomes", "Practical Deliverables",
                 "Relationship to FDE", "Courses"],
            [7, 42, 16, 7, 10, 60, 42, 45, 34, 45, 42, 46, 14], len(rows))

# ---------------------------------------------------------------- 3. Courses
ws = wb.create_sheet("Courses")
rows = []
for sc, meta, courses in schools:
    for c in courses:
        rows.append([c["code"], c["title"], sc["code"], sc["title"], sc["stage"], c["tag"], c["hours"],
                     c["description"], j(c["studies"]), c["why_fde"], c["prerequisites"],
                     j(c["technologies"]), j(c["outcomes"]), j(c["assignments"]), c["final_assessment"],
                     ", ".join(m["code"] for m in c["modules"])])
for r_i, row in enumerate(rows, 2):
    for c_i, v in enumerate(row, 1):
        ws.cell(row=r_i, column=c_i, value=v)
style_sheet(ws, ["Code", "Title", "School", "School Title", "Stage", "Tag", "Hours", "Description",
                 "What the Learner Studies", "Why Important for FDE", "Prerequisites", "Technologies & Tools",
                 "Learning Outcomes", "Assignments & Projects", "Final Assessment", "Modules"],
            [7, 40, 8, 34, 7, 14, 8, 55, 44, 40, 30, 34, 44, 44, 40, 12], len(rows))

# ---------------------------------------------------------------- 4. Modules
ws = wb.create_sheet("Modules")
rows = []
for sc, meta, courses in schools:
    for c in courses:
        for m in c["modules"]:
            chs = [ch for ch in m["chapters"]]
            rows.append([m["code"], m["title"], c["code"], c["title"], sc["code"], m["hours"],
                         m["description"], m["purpose"], j(m["concepts_skills"]), m["why_important"],
                         m["prerequisites"], j(m["objectives"]), j(m["activities"]),
                         j(m["competencies"]), len(chs), "Not started", "", "", ""])
for r_i, row in enumerate(rows, 2):
    for c_i, v in enumerate(row, 1):
        ws.cell(row=r_i, column=c_i, value=v)
style_sheet(ws, ["Code", "Title", "Course", "Course Title", "School", "Hours", "Description", "Purpose",
                 "Concepts & Skills", "Why Important", "Prerequisites", "Learning Objectives",
                 "Practical Activities & Labs", "Expected Competencies", "Chapters",
                 "Status", "Planned Completion", "Completed On", "Notes"],
            [10, 42, 8, 34, 8, 8, 52, 34, 40, 34, 30, 38, 38, 34, 9, 13, 14, 12, 22], len(rows),
            track_cols=("P",))

# ---------------------------------------------------------------- 5. Chapters
ws = wb.create_sheet("Chapters")
rows = []
for sc, meta, courses in schools:
    for c in courses:
        for m in c["modules"]:
            for ch in m["chapters"]:
                code = f"{c['code']}-C{ch['n']:02d}"
                lcodes = [f"{code}-L{l['n']:02d}" for l in ch["lessons"]]
                rows.append([code, ch["title"], m["code"], m["title"], c["code"], sc["code"], ch["hours"],
                             ch["description"], ch["understanding"], ch["why_important"], j(ch["terms"]),
                             j(ch["examples"]), j(ch["applications"]), j(ch["exercises"]),
                             ch["prereq_concepts"], j(ch["outcomes"]), len(ch["lessons"]),
                             "Not started", "", "", ""])
for r_i, row in enumerate(rows, 2):
    for c_i, v in enumerate(row, 1):
        ws.cell(row=r_i, column=c_i, value=v)
style_sheet(ws, ["Code", "Title", "Module", "Module Title", "Course", "School", "Hours", "Description",
                 "What Learner Will Understand", "Why Important", "Technical Terminology",
                 "Practical Examples", "Real-World Applications", "Exercises & Assessments",
                 "Prerequisite Concepts", "Learning Outcomes", "Lessons",
                 "Status", "Planned Completion", "Completed On", "Notes"],
            [11, 40, 10, 38, 8, 8, 8, 48, 34, 30, 32, 34, 34, 34, 28, 34, 8, 13, 14, 12, 22], len(rows),
            track_cols=("R",))

# ---------------------------------------------------------------- 6. Lessons
ws = wb.create_sheet("Lessons")
rows = []
for sc, meta, courses in schools:
    for c in courses:
        for m in c["modules"]:
            for ch in m["chapters"]:
                code = f"{c['code']}-C{ch['n']:02d}"
                for l in ch["lessons"]:
                    lcode = f"{code}-L{l['n']:02d}"
                    prereq = f"Previous lesson: {code}-L{l['n']-1:02d}" if l["n"] > 1 else f"Module entry point — {m['code']}"
                    rows.append([lcode, l["title"], code, ch["title"], m["code"], c["code"], c["title"],
                                 sc["code"], sc["stage"], l["hours"], l["description"], j(l["concepts"]),
                                 j(l["topics"]), ", ".join(l["terms"]), l["example"], l["hands_on"],
                                 l["objective"], l["outcome"], prereq, "Not started", "", "", ""])
for r_i, row in enumerate(rows, 2):
    for c_i, v in enumerate(row, 1):
        ws.cell(row=r_i, column=c_i, value=v)
style_sheet(ws, ["Code", "Lesson Title", "Chapter", "Chapter Title", "Module", "Course", "Course Title",
                 "School", "Stage", "Hours", "Description", "Concepts", "Topics & Subtopics",
                 "Terminology", "Example / Coding Demo", "Hands-On Activity", "Learning Objective",
                 "Expected Outcome", "Prerequisite", "Status", "Planned Completion", "Completed On", "Notes"],
            [14, 44, 11, 38, 10, 8, 34, 8, 7, 8, 48, 30, 42, 26, 44, 44, 40, 40, 30, 13, 14, 12, 22], len(rows),
            track_cols=("T",))

# ---------------------------------------------------------------- 7. Projects
ws = wb.create_sheet("Projects")
PROJECTS = [
    ("Enterprise Software Ecosystem Map", "B3", "Guided project", "Map the software categories of a real company onto an enterprise architecture view and present the tool landscape.", 1, 6),
    ("Personal Automation Toolkit (3 CLI Tools)", "C1", "Guided project", "Three command-line tools built with argparse: a CSV summariser, a JSON inspector and a log analyser.", 1, 10),
    ("Refactored Library with Type Hints", "C2", "Guided project", "Refactor a working script into a typed, documented, reviewable Python package.", 2, 8),
    ("Algorithmic Problem-Solving Log", "C3", "Guided project", "Solve and document ten realistic data-wrangling problems with complexity analysis.", 2, 10),
    ("Developer Environment Bootstrap Script", "D1", "Guided project", "A bash script that installs, configures and verifies a complete developer workstation.", 2, 8),
    ("Team Simulation with Pull Request Review", "D2", "Team simulation", "Full GitHub flow: branching, pull requests, review comments and conflict resolution.", 2, 8),
    ("Sales Analytics ETL Pipeline", "E3", "Data project", "A pandas ETL pipeline with logging, validation and incremental loads into PostgreSQL.", 3, 12),
    ("Customer Portal — Full-Stack Reference App", "F3", "Integrated build", "React + FastAPI + PostgreSQL application delivered to a mock client brief with handover docs.", 3, 25),
    ("CRM-to-Ticketing Sync Service", "G2", "Integration project", "An integration service syncing a CRM with a ticketing system via webhooks and a message queue.", 3, 12),
    ("Churn Prediction Model & Evaluation Report", "H2", "Model project", "A scikit-learn model with honest evaluation, tuned and documented for a business reader.", 3, 12),
    ("Image Classifier with Transfer Learning", "I1", "Model project", "A PyTorch classifier fine-tuned on a real dataset and served behind a simple API.", 3, 10),
    ("Structured Information Extraction Service", "J2", "AI application", "An LLM service that extracts validated JSON from unstructured documents with retries.", 3, 10),
    ("Enterprise Knowledge Assistant (RAG)", "K2", "AI application", "A retrieval-augmented assistant over a document corpus with citations and an evaluation set.", 4, 20),
    ("Multi-Step Research Agent Workflow", "L2", "AI application", "An orchestrated, human-in-the-loop agent workflow using tools, memory and checkpoints.", 4, 16),
    ("Containerised Cloud Deployment", "M2", "Deployment project", "Docker Compose packaging of the reference app deployed to a cloud VM with TLS.", 4, 13),
    ("Industry Specialisation Solution", "Q2", "Specialisation studio", "A vertical-specific AI solution built on programme patterns and demoed to a panel.", 4, 18),
    ("Capstone: End-to-End Customer Solution", "R1", "Capstone", "Discovery to delivery: architecture, AI features, integrations, deployment, monitoring and demo day.", 5, 45),
]
course_map = {c["code"]: (sc) for sc, _, cs in schools for c in cs}
rows = []
for i, (name, cc, typ, desc, cx, hrs) in enumerate(PROJECTS, 1):
    sc = course_map[cc]
    rows.append([f"P{i:02d}", name, cc, course_map[cc]["code"], STAGES[sc["stage"]]["code"], typ, desc, cx, hrs, "Not started", "", ""])
for r_i, row in enumerate(rows, 2):
    for c_i, v in enumerate(row, 1):
        ws.cell(row=r_i, column=c_i, value=v)
style_sheet(ws, ["Code", "Project", "Course", "School", "Stage", "Type", "Description", "Complexity (1-5)",
                 "Est. Hours", "Status", "Planned Completion", "Notes"],
            [7, 42, 8, 8, 7, 20, 60, 12, 10, 13, 14, 22], len(rows), track_cols=("J",))

# ---------------------------------------------------------------- 8. References
ws = wb.create_sheet("References")
REFS = [
    ("Programming", "Python 3 Documentation", "Python Software Foundation", "https://docs.python.org/3/"),
    ("Programming", "Visual Studio Code Documentation", "Microsoft", "https://code.visualstudio.com/docs"),
    ("Programming", "Python Type Hints (typing)", "Python Software Foundation", "https://docs.python.org/3/library/typing.html"),
    ("Linux & Tooling", "GNU Bash Reference Manual", "Free Software Foundation", "https://www.gnu.org/software/bash/manual/"),
    ("Linux & Tooling", "Linux man-pages Project", "Michael Kerrisk / man7.org", "https://man7.org/linux/man-pages/"),
    ("Linux & Tooling", "Git Documentation", "Software Freedom Conservancy", "https://git-scm.com/doc"),
    ("Linux & Tooling", "GitHub Docs", "GitHub", "https://docs.github.com"),
    ("Linux & Tooling", "GitHub Actions Documentation", "GitHub", "https://docs.github.com/actions"),
    ("Databases & Data", "PostgreSQL Documentation", "PostgreSQL Global Development Group", "https://www.postgresql.org/docs/"),
    ("Databases & Data", "pgvector", "pgvector project", "https://github.com/pgvector/pgvector"),
    ("Databases & Data", "SQLAlchemy Documentation", "SQLAlchemy project", "https://docs.sqlalchemy.org"),
    ("Databases & Data", "pandas Documentation", "pandas development team", "https://pandas.pydata.org/docs/"),
    ("Databases & Data", "NumPy Documentation", "NumPy project", "https://numpy.org/doc/"),
    ("Web & APIs", "MDN Web Docs (HTML, CSS, JavaScript, HTTP)", "Mozilla", "https://developer.mozilla.org"),
    ("Web & APIs", "React Documentation", "React / Meta Open Source", "https://react.dev/learn"),
    ("Web & APIs", "FastAPI Documentation", "FastAPI / Sebastián Ramírez", "https://fastapi.tiangolo.com"),
    ("Web & APIs", "Pydantic Documentation", "Pydantic Services", "https://docs.pydantic.dev"),
    ("Web & APIs", "Requests Documentation", "Python Software Foundation", "https://requests.readthedocs.io"),
    ("Web & APIs", "OpenAPI Specification", "OpenAPI Initiative / Linux Foundation", "https://spec.openapis.org/oas/latest.html"),
    ("AI & ML", "scikit-learn Documentation", "scikit-learn developers", "https://scikit-learn.org/stable/"),
    ("AI & ML", "PyTorch Documentation", "PyTorch / Linux Foundation", "https://pytorch.org/docs/"),
    ("AI & ML", "Matplotlib Documentation", "Matplotlib development team", "https://matplotlib.org/stable/"),
    ("Generative AI", "OpenAI API Documentation", "OpenAI", "https://platform.openai.com/docs"),
    ("Generative AI", "Anthropic API Documentation", "Anthropic", "https://docs.anthropic.com"),
    ("Generative AI", "Ollama", "Ollama", "https://ollama.com"),
    ("Generative AI", "LangChain Python Documentation", "LangChain Inc.", "https://python.langchain.com/docs/"),
    ("Generative AI", "LangGraph Documentation", "LangChain Inc.", "https://langchain-ai.github.io/langgraph/"),
    ("Cloud & DevOps", "AWS Documentation", "Amazon Web Services", "https://docs.aws.amazon.com"),
    ("Cloud & DevOps", "AWS Free Tier", "Amazon Web Services", "https://aws.amazon.com/free"),
    ("Cloud & DevOps", "Docker Docs", "Docker Inc.", "https://docs.docker.com"),
    ("Cloud & DevOps", "NGINX Documentation", "F5 / nginx.org", "https://nginx.org/en/docs/"),
    ("Cloud & DevOps", "MLflow Documentation", "LF AI & Data Foundation", "https://mlflow.org/docs/latest/"),
    ("Quality & Operations", "pytest Documentation", "pytest development team", "https://docs.pytest.org"),
    ("Quality & Operations", "Playwright Documentation", "Microsoft", "https://playwright.dev"),
    ("Quality & Operations", "OWASP Top 10", "OWASP Foundation", "https://owasp.org/www-project-top-ten/"),
    ("Quality & Operations", "Prometheus Documentation", "Cloud Native Computing Foundation", "https://prometheus.io/docs/"),
    ("Quality & Operations", "Grafana Documentation", "Grafana Labs", "https://grafana.com/docs/"),
]
rows = [[a, b, c, d, "Official documentation"] for a, b, c, d in REFS]
for r_i, row in enumerate(rows, 2):
    for c_i, v in enumerate(row, 1):
        ws.cell(row=r_i, column=c_i, value=v)
style_sheet(ws, ["Area", "Resource", "Publisher / Maintainer", "URL", "Type"],
            [20, 52, 40, 60, 24], len(rows))

wb.save(OUT)
print("saved", OUT, os.path.getsize(OUT) // 1024, "KB")
print("sheets:", wb.sheetnames)
