#!/usr/bin/env python3
"""Generate FDE_Master_Curriculum_v1.0_Matrix.xlsx - the master curriculum spreadsheet.

Sheets: Overview, Master Index, Courses, Modules, Chapters, Lessons, Projects,
Assessment Model, Correction Register, Versions.
Design: xlsx skill design system (B2 origin, header row 4, alternating fills, no grid
lines). User-specified style from the original request: Calibri font, navy/teal palette.
"""
import json, os, sys

SKILL = "/home/z/my-project/skills/xlsx"
for sub in [SKILL, os.path.join(SKILL, "templates")]:
    if sub not in sys.path:
        sys.path.insert(0, sub)

import base
from base import (setup_sheet, style_header_row, style_data_row, style_total_row,
                  font_caption, font_subheader, align_text, align_number)

# user-specified palette and font (recorded in the original request)
base.FONT_NAME = "Calibri"
base.HEADER_BOLD = True
base.PRIMARY = "1F3864"        # professional navy
base.PRIMARY_LIGHT = "D9E8E4"  # light teal tint
base.SECONDARY = base.PRIMARY_LIGHT

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font
from openpyxl.utils import get_column_letter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = "/home/z/my-project/download/FDE_Master_Curriculum_v1.0_Matrix.xlsx"

DATA = json.load(open(os.path.join(HERE, "curriculum_v1.json"), encoding="utf-8"))
SCHOOLS = DATA["schools"]
STAGES = ["Orientation", "Beginner", "Core", "Intermediate", "Advanced", "Job readiness"]

SCHOOL_PREREQ = {"A": "-", "B": "A", "C": "B", "D": "C", "E": "D", "F": "E", "G": "F",
                 "H": "E", "I": "H", "J": "I", "K": "J", "L": "K", "M": "L", "N": "M",
                 "O": "A", "P": "G", "Q": "P", "R": "A-Q (all schools)"}

VERSIONS = [
    ("Python", "3.13.x (3.12+ supported)", "C2, D, E, F, G, H, I, J, K, L"),
    ("PostgreSQL", "16 or later (reference: 17/18)", "E2, F4, K2, M3, R4"),
    ("FastAPI", "0.165.x (0.115+ supported)", "F4, H4, J3, M3"),
    ("React", "19.x", "F3"),
    ("TypeScript", "5.x", "F2"),
    ("Node.js", "24 LTS (22 LTS acceptable)", "F2, F3 toolchain"),
    ("PyTorch", "2.15.x (2.4+ supported)", "I2"),
    ("scikit-learn", "1.x", "H3, H4"),
    ("Docker Engine / Desktop", "27.x / 4.x", "M2, M3, R1, R2, R4"),
    ("Docker Compose", "v2 (CLI plugin)", "M2"),
    ("Git", "2.45+", "D2, R3"),
    ("GitHub Actions", "current", "M4"),
    ("pgvector", "0.8.x", "K2"),
    ("psycopg", "3.x", "E2"),
    ("SQLAlchemy", "2.x", "F4"),
    ("Alembic", "1.x", "F4, M3"),
    ("Terraform", "1.x", "M4"),
    ("VS Code", "current stable", "C2, D, R1"),
]

ASSESSMENT = [
    ("Lesson knowledge check", "Lesson", "Formative, untimed quiz of 3-5 questions", "No gate - self-check", "Not weighted"),
    ("Module quiz", "Module", "Multiple-choice quiz on module content", "80% to advance; unlimited retakes after review", "30% of course"),
    ("Module lab", "Module", "Hands-on exercise completing the module's practical work", "Complete/incomplete; resubmit within one week", "30% of course"),
    ("Course project", "Course", "Project marked against the published rubric (functionality, code quality, security, documentation, delivery) on a 1-4 scale", "Average >= 3 and no dimension below 2; revise once within two weeks", "40% of course"),
    ("School project", "School", "Capstone project of the school, rubric published in advance (see Projects sheet)", "Counted within the final course assessment of the school", "Within course project"),
    ("R4 assessment gates", "Programme", "Seven published gates per Course R4 (programming; database and API; full-stack; AI and RAG; deployment; discovery and design; final defence)", "Each gate has its own pass criterion (see Course R4); rubrics published in advance; one retake per gate after remediation", "Job-readiness gate"),
    ("Retake policy (programme-wide)", "Programme", "Retakes are granted after a review session; labs resubmit within one week; projects revise once within two weeks; R4 gates retake once", "-", "-"),
]

CORRECTIONS = [
    ("C-01", "P0", "One ID and listing convention document-wide; A2 rewritten (9.1)", "Applied"),
    ("C-02", "P0", "Chapter and lesson breakdowns completed for all 61 courses (598 chapters, 1,353 lessons)", "Applied"),
    ("C-03", "P0", "Lesson IDs applied to every lesson list", "Applied"),
    ("C-04", "P0", "C2-M05 re-scoped with local-only programme note (9.3)", "Applied"),
    ("C-05", "P0", "E2-M04 / F4-M05 split by context: scripts vs web ORM (9.4)", "Applied"),
    ("C-06", "P0", "Course O3 re-scoped to engagement-level solution design (9.5)", "Applied"),
    ("C-07", "P0", "R4 defined: chapters, pass criteria, entry rules, retake policy (9.7)", "Applied"),
    ("C-08", "P0", "Copy-paste artifacts removed; School K index title aligned with body title", "Applied"),
    ("C-09", "P0", "Alignment claims converted to a pre-publication verification step (9.11)", "Applied"),
    ("C-10", "P1", "D1 rewritten: SSH, scp, rsync added; concept-led lessons; scripting consolidated (9.2)", "Applied"),
    ("C-11", "P1", "Data privacy and PII module added (E3-M06)", "Applied"),
    ("C-12", "P1", "Big-O efficiency lessons added to C1-M04 (9.9)", "Applied"),
    ("C-13", "P1", "Team working methods added to D3-M01 (9.8)", "Applied"),
    ("C-14", "P1", "Regular expressions lesson added (E3-M03)", "Applied"),
    ("C-15", "P1", "Spiral boundaries documented for testing, RCA, auth, error handling, F4/G1 (D-03..D-08)", "Applied"),
    ("C-16", "P1", "Hour ranges per module; totals per course and school", "Applied"),
    ("C-17", "P1", "Programme-wide assessment model defined; rubric dimensions on every project", "Applied"),
    ("C-18", "P1", "Version pinning table added (see Versions sheet)", "Applied"),
    ("C-19", "P1", "Lesson template upgraded to the ten-field specification (9.12)", "Applied"),
    ("C-20", "P1", "Prerequisites per course and school; reference lab environment stated; C2 troubleshooting lesson added", "Applied"),
    ("C-21", "P2", "Precision fixes: FAISS taxonomy (9.6); FULL OUTER JOIN and UNION ALL (9.10); ML task/algorithm split; RAM vs storage rename; FDE origins rename", "Applied"),
    ("C-22", "P2", "Enrichment: NoSQL awareness module; responsible-AI module; HTTP caching lesson; fine-tuning on the optional list", "Partially applied (HTTP caching/CDN lesson in M3-M03; fine-tuning on the optional list; two modules scheduled post-approval)"),
    ("C-23", "P2", "Per-school official-documentation reference lists; programme glossary", "Scheduled post-approval"),
    ("C-24", "P2", "Module tagging (core/extension/optional); customer-touchpoint exercises in E/F/G school projects", "Partially applied (L3-M04 tagged advanced; remainder scheduled post-approval)"),
]


def sheet(wb, name, title, headers, rows, widths, number_cols=(), total_row=None, notes=None):
    ws = wb.create_sheet(name)
    last_col = len(headers) + 1
    setup_sheet(ws, title=title, last_col=last_col)
    for col, h in enumerate(headers, start=2):
        ws.cell(row=4, column=col, value=h)
    style_header_row(ws, row_num=4, col_start=2, col_end=last_col)
    r = 5
    for i, row in enumerate(rows):
        for col, v in enumerate(row, start=2):
            ws.cell(row=r, column=col, value=v)
        style_data_row(ws, row_num=r, col_start=2, col_end=last_col, row_index=i)
        for nc in number_cols:
            ws.cell(row=r, column=nc).alignment = align_number()
        r += 1
    if total_row:
        for col, v in enumerate(total_row, start=2):
            ws.cell(row=r, column=col, value=v)
        style_total_row(ws, row_num=r, col_start=2, col_end=last_col)
        for nc in number_cols:
            ws.cell(row=r, column=nc).alignment = align_number()
        r += 1
    if notes:
        r += 1
        for n in notes:
            c = ws.cell(row=r, column=2, value=n)
            c.font = font_caption()
            r += 1
    # column widths
    for col, w in enumerate(widths, start=2):
        ws.column_dimensions[get_column_letter(col)].width = w
    ws.freeze_panes = "C5"
    return ws


def main():
    wb = Workbook()
    wb.remove(wb.active)
    wb.properties.creator = "Z.ai"

    n_courses = sum(len(s["courses"]) for s in SCHOOLS)
    n_modules = sum(len(c["modules"]) for s in SCHOOLS for c in s["courses"])
    n_chapters = sum(len(m["chapters"]) for s in SCHOOLS for c in s["courses"] for m in c["modules"])
    n_lessons = sum(len(ch["lessons"]) for s in SCHOOLS for c in s["courses"] for m in c["modules"] for ch in m["chapters"])
    h_lo = sum(c["hours_lo"] for s in SCHOOLS for c in s["courses"])
    h_hi = sum(c["hours_hi"] for s in SCHOOLS for c in s["courses"])

    # ---- Overview ----
    ws = wb.create_sheet("Overview")
    setup_sheet(ws, title="Forward Deployed Engineer Programme - Master Curriculum v1.0", last_col=7)
    info = [
        ("Programme", "Forward Deployed Engineer - Entry-Level to Job-Ready Programme"),
        ("Document", "Master Curriculum v1.0 (source of truth, corrected per quality audit of 4 December 2026)"),
        ("Structure", "Programme > School > Course > Module > Chapter > Lesson (7 levels)"),
        ("Schools / Courses / Modules / Chapters / Lessons", f"{len(SCHOOLS)} / {n_courses} / {n_modules} / {n_chapters} / {n_lessons}"),
        ("Estimated study hours", f"{h_lo:,.0f} - {h_hi:,.0f} (see the hour model below)"),
        ("ID convention", "[Course]-M[NN] modules, [Course]-C[NN] chapters (numbered continuously within each course), [Course]-C[NN]-L[NN] lessons"),
        ("Reference lab environment", "64-bit Windows 10/11, macOS 13+ or Ubuntu 22.04 LTS; Python 3.13; VS Code (current stable); current Chrome or Edge. Lessons must include Windows/macOS/Linux command variants wherever they differ."),
        ("Hour model", "Standard lessons 45-75 minutes; R1/R2 project lessons 90-150 minutes; R4 assessment lessons 90-180 minutes. Module hours are the sum of lesson durations; course and school totals are the sums of module ranges."),
    ]
    r = 4
    for k, v in info:
        ws.cell(row=r, column=2, value=k).font = font_subheader()
        c = ws.cell(row=r, column=3, value=v)
        c.font = base.font_body()
        c.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
        ws.merge_cells(start_row=r, start_column=3, end_row=r, end_column=7)
        ws.row_dimensions[r].height = 30
        r += 1
    r += 1
    ws.cell(row=r, column=2, value="Programme stages").font = font_subheader()
    r += 1
    stage_head = ["Stage", "Schools", "Courses", "Lessons", "Hours (low)", "Hours (high)"]
    for col, h in enumerate(stage_head, start=2):
        ws.cell(row=r, column=col, value=h)
    style_header_row(ws, row_num=r, col_start=2, col_end=7)
    r += 1
    i = 0
    for st in STAGES:
        ss = [s for s in SCHOOLS if s["stage"] == st]
        rows_l = sum(len(ch["lessons"]) for s in ss for c in s["courses"] for m in c["modules"] for ch in m["chapters"])
        lo = sum(c["hours_lo"] for s in ss for c in s["courses"])
        hi = sum(c["hours_hi"] for s in ss for c in s["courses"])
        vals = [st, ", ".join(s["letter"] for s in ss), sum(len(s["courses"]) for s in ss), rows_l, lo, hi]
        for col, v in enumerate(vals, start=2):
            ws.cell(row=r, column=col, value=v)
        style_data_row(ws, row_num=r, col_start=2, col_end=7, row_index=i)
        for nc in (5, 6, 7):
            ws.cell(row=r, column=nc).alignment = align_number()
        r += 1; i += 1
    for col, w in enumerate([34, 30, 10, 10, 12, 12], start=2):
        ws.column_dimensions[get_column_letter(col)].width = w

    # ---- Master Index ----
    mi_rows = []
    for s in SCHOOLS:
        sc = [c for c in s["courses"]]
        mi_rows.append([f"School {s['letter']}", s["title"], s["stage"], SCHOOL_PREREQ[s["letter"]],
                        len(sc), sum(len(c["modules"]) for c in sc),
                        sum(len(ch["lessons"]) for c in sc for m in c["modules"] for ch in m["chapters"]),
                        sum(c["hours_lo"] for c in sc), sum(c["hours_hi"] for c in sc)])
    sheet(wb, "Master Index", "Master index - 18 schools", 
          ["School", "Title", "Stage", "Prerequisite schools", "Courses", "Modules", "Lessons", "Hours (low)", "Hours (high)"],
          mi_rows, [10, 52, 14, 18, 9, 9, 9, 12, 12], number_cols=(6, 7, 8, 9, 10),
          total_row=["Total", "18 schools", "", "", n_courses, n_modules, n_lessons, h_lo, h_hi],
          notes=["Prerequisites at school level are guidance; the authoritative declarations are per course (see the Courses sheet)."])

    # ---- Courses ----
    co_rows = []
    for s in SCHOOLS:
        for c in s["courses"]:
            co_rows.append([c["code"], c["title"], f"School {s['letter']}", s["stage"], c["prereq"],
                            len(c["modules"]),
                            sum(len(m["chapters"]) for m in c["modules"]),
                            sum(len(ch["lessons"]) for m in c["modules"] for ch in m["chapters"]),
                            c["hours_lo"], c["hours_hi"],
                            c.get("note") or ""])
    sheet(wb, "Courses", "Courses - 61 courses with prerequisites and hours",
          ["Code", "Title", "School", "Stage", "Prerequisites", "Modules", "Chapters", "Lessons", "Hours (low)", "Hours (high)", "Note"],
          co_rows, [8, 44, 9, 13, 16, 9, 10, 9, 12, 12, 40], number_cols=(7, 8, 9, 10, 11))

    # ---- Modules ----
    mo_rows = []
    for s in SCHOOLS:
        for c in s["courses"]:
            for m in c["modules"]:
                mo_rows.append([m["code"], m["title"], c["code"], f"School {s['letter']}",
                                len(m["chapters"]),
                                sum(len(ch["lessons"]) for ch in m["chapters"]),
                                m["hours_lo"], m["hours_hi"], m.get("note") or ""])
    sheet(wb, "Modules", "Modules - 299 modules with hour ranges and boundary notes",
          ["Code", "Title", "Course", "School", "Chapters", "Lessons", "Hours (low)", "Hours (high)", "Boundary / programme note"],
          mo_rows, [10, 44, 8, 9, 10, 9, 12, 12, 52], number_cols=(6, 7, 8, 9))

    # ---- Chapters ----
    ch_rows = []
    for s in SCHOOLS:
        for c in s["courses"]:
            for m in c["modules"]:
                for ch in m["chapters"]:
                    ch_rows.append([ch["code"], ch["title"], m["code"], c["code"], f"School {s['letter']}",
                                    len(ch["lessons"])])
    sheet(wb, "Chapters", "Chapters - 598 chapters",
          ["Code", "Title", "Module", "Course", "School", "Lessons"],
          ch_rows, [14, 52, 10, 8, 9, 9], number_cols=(7,))

    # ---- Lessons ----
    le_rows = []
    for s in SCHOOLS:
        for c in s["courses"]:
            for m in c["modules"]:
                for ch in m["chapters"]:
                    for l in ch["lessons"]:
                        le_rows.append([l["code"], l["title"], ch["code"], m["code"], c["code"],
                                        f"School {s['letter']}", s["stage"]])
    sheet(wb, "Lessons", "Lessons - 1,353 lessons with unified IDs",
          ["Lesson ID", "Title", "Chapter", "Module", "Course", "School", "Stage"],
          le_rows, [16, 56, 14, 10, 8, 9, 13])

    # ---- Projects ----
    pr_rows = []
    for s in SCHOOLS:
        p = s["project"]
        pr_rows.append([f"School {s['letter']}", p["name"], p["brief"], "; ".join(p["rubric"])])
    sheet(wb, "Projects", "Projects - 18 school projects with rubric dimensions",
          ["School", "Project", "Brief", "Rubric dimensions (each dimension is scored 1-4; pass = average 3+, no dimension below 2)"],
          pr_rows, [10, 24, 56, 64],
          notes=["Every project brief publishes its rubric before work starts (assessment model, correction C-17)."])

    # ---- Assessment Model ----
    sheet(wb, "Assessment Model", "Programme-wide assessment model",
          ["Assessment", "Level", "Type", "Pass criterion / retake", "Weight"],
          [list(a) for a in ASSESSMENT], [26, 10, 46, 46, 16],
          notes=["Correction C-17 / M-09 / G-02 applied: assessment types, weights, pass criteria and retake policy are defined programme-wide.",
                 "R4 gate details (pass criteria per gate): see Course R4 in the Lessons sheet or the master curriculum document."])

    # ---- Correction Register ----
    sheet(wb, "Correction Register", "Quality-audit correction register (audit of 4 December 2026)",
          ["ID", "Priority", "Correction", "Status in v1.0"],
          [list(c) for c in CORRECTIONS], [7, 9, 64, 44],
          notes=["P0 = approval-blocking; P1 = required before lesson production; P2 = recommended.",
                 "All P0 and P1 corrections are applied in this version; P2 items with supplied rewrites are applied, the remainder are scheduled post-approval."])

    # ---- Versions ----
    sheet(wb, "Versions", "Tool version pinning (verify before lesson production starts)",
          ["Tool", "Pinned version", "Used in"],
          [list(v) for v in VERSIONS], [22, 30, 34],
          notes=["Correction C-18 / M-10 applied. Versions verified December 2026; re-verify at production start and after every major release."])

    wb.save(OUT)
    print(f"saved {OUT} ({os.path.getsize(OUT)//1024} KB)")


if __name__ == "__main__":
    main()
