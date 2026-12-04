"""Build the FDE Curriculum Inventory workbook (xlsx).

Sheets: Overview, Curriculum Inventory, Lesson Inventory, School Summary,
Dependency Map, Competency Map, Project Map, References, Review.

Design: xlsx skill design system (B2 origin, header row 4, alternating fills,
no grid lines). Palette: navy/teal per user specification (overrides default
primary hue; token structure preserved). Font: Calibri per user specification.
"""

import os, sys, json

SKILL = "/home/z/my-project/skills/xlsx"
for sub in [SKILL, os.path.join(SKILL, "templates")]:
    if sub not in sys.path:
        sys.path.insert(0, sub)

import base
from base import (setup_sheet, style_header_row, style_data_row, style_total_row,
                  font_caption, font_subheader, align_text, align_number)
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font
from openpyxl.utils import get_column_letter

# user-specified palette and font (navy / teal / white)
base.FONT_NAME = "Calibri"
base.HEADER_BOLD = True
base.PRIMARY = "14324F"        # professional navy
base.PRIMARY_LIGHT = "D9E8E4"  # light teal tint
base.SECONDARY = base.PRIMARY_LIGHT

HERE = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(HERE, "curriculum.json"), encoding="utf-8") as f:
    D = json.load(f)

OUT = os.path.join(os.path.dirname(HERE), "..", "download", "FDE_Curriculum_Inventory.xlsx")
OUT = os.path.normpath(OUT)

wb = Workbook()

WRAP_TOP = Alignment(horizontal="left", vertical="top", wrap_text=True)
CENTER = Alignment(horizontal="center", vertical="center")


def section_title(ws, row, col, text, span):
    c = ws.cell(row=row, column=col, value=text)
    c.font = font_subheader()
    ws.merge_cells(start_row=row, start_column=col, end_row=row, end_column=col + span - 1)


def write_headers(ws, headers, row=4):
    for i, h in enumerate(headers, start=2):
        ws.cell(row=row, column=i, value=h)
    style_header_row(ws, row_num=row, col_start=2, col_end=1 + len(headers))


def caption(ws, row, text):
    c = ws.cell(row=row, column=2, value=text)
    c.font = font_caption()
    c.alignment = align_text()


# ============================================================
# Sheet 1: Overview
# ============================================================
ws = wb.active
ws.title = "Overview"
setup_sheet(ws, title="Forward Deployed Engineer - Curriculum Programme Overview", last_col=6)

section_title(ws, 4, 2, "Programme Totals", 2)
write_headers(ws, ["Metric", "Value"], row=5)
totals_rows = [
    ("Schools", "=COUNTA('School Summary'!B5:B22)"),
    ("Courses", "=SUM('School Summary'!E5:E22)"),
    ("Modules", "=SUM('School Summary'!F5:F22)"),
    ("Chapters", "=SUM('School Summary'!G5:G22)"),
    ("Lessons", "=SUM('School Summary'!H5:H22)"),
    ("Learning hours (core, optional and specialization)", "=SUM('School Summary'!I5:I22)"),
]
for i, (m, v) in enumerate(totals_rows):
    ws.cell(row=6 + i, column=2, value=m)
    cell = ws.cell(row=6 + i, column=3, value=v)
    style_data_row(ws, row_num=6 + i, col_start=2, col_end=3, row_index=i)
    cell.alignment = align_number()
    cell.number_format = "#,##0.#"

section_title(ws, 14, 2, "Hours by Stage", 4)
write_headers(ws, ["Stage", "Stage Name", "Chapters", "Hours"], row=15)
for i, st in enumerate(D["stages"]):
    r = 16 + i
    ws.cell(row=r, column=2, value=st["num"])
    ws.cell(row=r, column=3, value=st["name"])
    ws.cell(row=r, column=4, value=f"=COUNTIF('Curriculum Inventory'!$C$5:$C$397,B{r})")
    ws.cell(row=r, column=5, value=f"=SUMIF('Curriculum Inventory'!$C$5:$C$397,B{r},'Curriculum Inventory'!$L$5:$L$397)")
    style_data_row(ws, row_num=r, col_start=2, col_end=5, row_index=i)
    for col in (2, 4, 5):
        ws.cell(row=r, column=col).alignment = align_number()
    ws.cell(row=r, column=5).number_format = "#,##0.#"
ws.cell(row=20, column=2, value="Total")
ws.cell(row=20, column=4, value="=SUM(D16:D19)")
ws.cell(row=20, column=5, value="=SUM(E16:E19)")
style_total_row(ws, row_num=20, col_start=2, col_end=5)
for col in (4, 5):
    ws.cell(row=20, column=col).alignment = align_number()
ws.cell(row=20, column=5).number_format = "#,##0.#"

section_title(ws, 22, 2, "Hours by Content Tag", 3)
write_headers(ws, ["Tag", "Chapters", "Hours"], row=23)
tags = [("Core", "Core"), ("Optional", "Optional"), ("Specialization", "Specialization")]
for i, (label, crit) in enumerate(tags):
    r = 24 + i
    ws.cell(row=r, column=2, value=label)
    ws.cell(row=r, column=3, value=f"=COUNTIF('Curriculum Inventory'!$M$5:$M$397,\"{crit}\")")
    ws.cell(row=r, column=4, value=f"=SUMIF('Curriculum Inventory'!$M$5:$M$397,\"{crit}\",'Curriculum Inventory'!$L$5:$L$397)")
    style_data_row(ws, row_num=r, col_start=2, col_end=4, row_index=i)
    for col in (3, 4):
        ws.cell(row=r, column=col).alignment = align_number()
    ws.cell(row=r, column=4).number_format = "#,##0.#"
caption(ws, 28, "All totals are live formulas over the Curriculum Inventory and School Summary sheets. "
               "Generated December 2026 - Version 1.0 for review.")
for col, w in {"B": 44, "C": 26, "D": 12, "E": 12, "F": 12}.items():
    ws.column_dimensions[col].width = w

# ============================================================
# Sheet 2: Curriculum Inventory (one row per chapter)
# ============================================================
ws = wb.create_sheet("Curriculum Inventory")
setup_sheet(ws, title="Curriculum Inventory - Every Chapter with Brief", last_col=17)
inv_headers = ["Chapter ID", "Stage", "School ID", "School", "Course ID", "Course",
               "Module ID", "Module", "Ch. No.", "Chapter Title", "Hours", "Tag",
               "Scope", "Intended Outcome", "Practical Exercise", "Lessons"]
write_headers(ws, inv_headers)
r = 5
idx = 0
for s in D["schools"]:
    for c in s["courses"]:
        for m in c["modules"]:
            for ch in m["chapters"]:
                vals = [ch["id"], s["stage"], s["id"], s["name"], c["id"], c["title"],
                        m["id"], m["title"], ch["num"], ch["title"], float(ch["hours"]) if "." in ch["hours"] else int(ch["hours"]),
                        ch["tag"], ch["scope"], ch["outcome"], ch["exercise"], len(ch["lessons"])]
                for i, v in enumerate(vals):
                    ws.cell(row=r, column=2 + i, value=v)
                style_data_row(ws, row_num=r, col_start=2, col_end=17, row_index=idx)
                for col in (3, 11, 12, 17):
                    ws.cell(row=r, column=col).alignment = align_number()
                ws.cell(row=r, column=11).number_format = "0.#"
                for col in (10, 14, 15, 16):
                    ws.cell(row=r, column=col).alignment = WRAP_TOP
                r += 1
                idx += 1
last = r - 1
ws.cell(row=r, column=2, value="Total")
ws.cell(row=r, column=12, value=f"=SUM(L5:L{last})")
ws.cell(row=r, column=17, value=f"=SUM(Q5:Q{last})")
style_total_row(ws, row_num=r, col_start=2, col_end=17)
ws.cell(row=r, column=12).number_format = "0.#"
for col in (12, 17):
    ws.cell(row=r, column=col).alignment = align_number()
caption(ws, r + 2, "Filter and sort this sheet to review any slice of the programme. "
                   "Column M (Tag): Core = required for job-readiness; Optional = valuable, skippable; Specialization = role-specific depth.")
widths = {"B": 18, "C": 7, "D": 9, "E": 34, "F": 12, "G": 38, "H": 15, "I": 40,
          "J": 7, "K": 44, "L": 8, "M": 14, "N": 52, "O": 46, "P": 46, "Q": 9}
for col, w in widths.items():
    ws.column_dimensions[col].width = w
ws.freeze_panes = "C5"
ws.auto_filter.ref = f"B4:Q{last}"

# ============================================================
# Sheet 3: Lesson Inventory
# ============================================================
ws = wb.create_sheet("Lesson Inventory")
setup_sheet(ws, title="Lesson Inventory - Every Lesson Title", last_col=8)
write_headers(ws, ["Lesson ID", "Chapter ID", "Chapter Title", "Lesson No.", "Lesson Title", "School", "Stage"])
r = 5
idx = 0
for s in D["schools"]:
    for c in s["courses"]:
        for m in c["modules"]:
            for ch in m["chapters"]:
                for l in ch["lessons"]:
                    vals = [l["id"], ch["id"], ch["title"], l["n"], l["title"], s["id"], s["stage"]]
                    for i, v in enumerate(vals):
                        ws.cell(row=r, column=2 + i, value=v)
                    style_data_row(ws, row_num=r, col_start=2, col_end=8, row_index=idx)
                    for col in (5, 8):
                        ws.cell(row=r, column=col).alignment = CENTER
                    r += 1
                    idx += 1
last = r - 1
ws.cell(row=r, column=2, value="Total lessons")
ws.cell(row=r, column=3, value=f"=COUNTA(B5:B{last})")
style_total_row(ws, row_num=r, col_start=2, col_end=8)
for col, w in {"B": 24, "C": 19, "D": 46, "E": 10, "F": 58, "G": 10, "H": 8}.items():
    ws.column_dimensions[col].width = w
ws.freeze_panes = "C5"
ws.auto_filter.ref = f"B4:H{last}"

# ============================================================
# Sheet 4: School Summary
# ============================================================
ws = wb.create_sheet("School Summary")
setup_sheet(ws, title="School Summary - Profiles and Deliverables", last_col=15)
write_headers(ws, ["School ID", "School Name", "Stage", "Courses", "Modules", "Chapters",
                   "Lessons", "Hours", "Prerequisites", "Purpose", "Why It Matters for FDEs",
                   "School Project", "Skills Acquired"])
for i, s in enumerate(D["schools"]):
    r = 5 + i
    vals = [s["id"], s["name"], s["stage"], s["course_count"] if "course_count" in s else len(s["courses"]),
            sum(len(c["modules"]) for c in s["courses"]), s["chapter_count"], s["lesson_count"],
            float(s["hours"]) if "." in s["hours"] else int(s["hours"]),
            s["prereq_label"], s["purpose"], s["why"],
            s["project"]["name"] + ": " + s["project"]["what"],
            "; ".join(s["skills"])]
    for j, v in enumerate(vals):
        ws.cell(row=r, column=2 + j, value=v)
    style_data_row(ws, row_num=r, col_start=2, col_end=14, row_index=i)
    for col in (4, 5, 6, 7, 8, 9):
        ws.cell(row=r, column=col).alignment = align_number()
    ws.cell(row=r, column=9).number_format = "0.#"
    for col in (11, 12, 13, 14):
        ws.cell(row=r, column=col).alignment = WRAP_TOP
r = 5 + len(D["schools"])
ws.cell(row=r, column=2, value="Total")
for col, letter in [(5, "E"), (6, "F"), (7, "G"), (8, "H"), (9, "I")]:
    ws.cell(row=r, column=col, value=f"=SUM({letter}5:{letter}{r-1})")
style_total_row(ws, row_num=r, col_start=2, col_end=14)
for col in (5, 6, 7, 8, 9):
    ws.cell(row=r, column=col).alignment = align_number()
ws.cell(row=r, column=9).number_format = "0.#"
for col, w in {"B": 9, "C": 40, "D": 7, "E": 9, "F": 9, "G": 9, "H": 9, "I": 8, "J": 15,
               "K": 56, "L": 56, "M": 60, "N": 52}.items():
    ws.column_dimensions[col].width = w
ws.freeze_panes = "D5"

# ============================================================
# Sheet 5: Dependency Map
# ============================================================
ws = wb.create_sheet("Dependency Map")
setup_sheet(ws, title="Prerequisite Dependency Map - Data View", last_col=8)
write_headers(ws, ["School ID", "School Name", "Stage", "Prerequisites", "Prerequisite Names", "Stage Gate"])
stage_gates = {st["num"]: st["gate"] for st in D["stages"]}
stage_names = {st["num"]: st["name"] for st in D["stages"]}
school_names = {s["id"]: s["name"] for s in D["schools"]}
for i, s in enumerate(D["schools"]):
    r = 5 + i
    pname = "; ".join(school_names[p] for p in s["prereq_ids"]) if s["prereq_ids"] else "None - first school"
    vals = [s["id"], s["name"], f"Stage {s['stage']} - {stage_names[s['stage']]}",
            s["prereq_label"], pname, stage_gates[s["stage"]]]
    for j, v in enumerate(vals):
        ws.cell(row=r, column=2 + j, value=v)
    style_data_row(ws, row_num=r, col_start=2, col_end=7, row_index=i)
    for col in (4, 6):
        ws.cell(row=r, column=col).alignment = WRAP_TOP
caption(ws, 5 + len(D["schools"]) + 1,
        "Rule enforced by the architecture: prerequisites always reference earlier schools. "
        "See Figure 2 (D2_prerequisite_map.svg) for the rendered diagram.")
for col, w in {"B": 10, "C": 42, "D": 38, "E": 13, "F": 60, "G": 64}.items():
    ws.column_dimensions[col].width = w

# ============================================================
# Sheet 6: Competency Map
# ============================================================
ws = wb.create_sheet("Competency Map")
setup_sheet(ws, title="Skills-to-Role Competency Map", last_col=8)
write_headers(ws, ["Skill Area"] + D["role_map"]["roles"])
for i, row in enumerate(D["role_map"]["rows"]):
    r = 5 + i
    for j, v in enumerate(row):
        ws.cell(row=r, column=2 + j, value=v)
    style_data_row(ws, row_num=r, col_start=2, col_end=7, row_index=i)
    for col in range(3, 8):
        ws.cell(row=r, column=col).alignment = CENTER
last = 4 + len(D["role_map"]["rows"])
caption(ws, last + 2, "Depth levels: Core = performs independently at entry level; Working = performs with occasional guidance; "
                     "Aware = understands concepts and vocabulary, limited hands-on. The target role is the entry-level FDE.")
for col, w in {"B": 46, "C": 20, "D": 16, "E": 20, "F": 15, "G": 18}.items():
    ws.column_dimensions[col].width = w
ws.freeze_panes = "C5"

# ============================================================
# Sheet 7: Project Map
# ============================================================
ws = wb.create_sheet("Project Map")
setup_sheet(ws, title="Project Progression Map - Data View", last_col=7)
write_headers(ws, ["Project", "School ID", "School", "Stage", "Project Name", "What the Learner Builds", "Skills Proven"])
for i, s in enumerate(D["schools"]):
    r = 5 + i
    vals = [f"P{s['num']}", s["id"], s["name"], s["stage"], s["project"]["name"],
            s["project"]["what"], "; ".join(s["project"]["skills"])]
    for j, v in enumerate(vals):
        ws.cell(row=r, column=2 + j, value=v)
    style_data_row(ws, row_num=r, col_start=2, col_end=8, row_index=i)
    for col in (2, 4, 5):
        ws.cell(row=r, column=col).alignment = CENTER
    for col in (7, 8):
        ws.cell(row=r, column=col).alignment = WRAP_TOP
caption(ws, 5 + len(D["schools"]) + 1,
        "Projects are cumulative: every artifact commits to the portfolio repository created in School 1. "
        "See Figure 3 (D3_project_ladder.svg) for the rendered diagram.")
for col, w in {"B": 9, "C": 10, "D": 38, "E": 7, "F": 40, "G": 64, "H": 44}.items():
    ws.column_dimensions[col].width = w

# ============================================================
# Sheet 8: References
# ============================================================
ws = wb.create_sheet("References")
setup_sheet(ws, title="References - Official Documentation", last_col=4)
write_headers(ws, ["Domain Group", "Source", "URL"])
r = 5
idx = 0
for grp in D["references"]:
    for item in grp["items"]:
        ws.cell(row=r, column=2, value=grp["group"])
        ws.cell(row=r, column=3, value=item["name"])
        cell = ws.cell(row=r, column=4, value=item["url"])
        style_data_row(ws, row_num=r, col_start=2, col_end=4, row_index=idx)
        ws.cell(row=r, column=4).font = Font(name=base.FONT_NAME, size=11, color="1B5E8C", underline="single")
        r += 1
        idx += 1
for col, w in {"B": 30, "C": 58, "D": 56}.items():
    ws.column_dimensions[col].width = w

# ============================================================
# Sheet 9: Review (integrity cross-checks)
# ============================================================
ws = wb.create_sheet("Review")
ws.sheet_properties.tabColor = "FFC000"
setup_sheet(ws, title="Review - Live Integrity Cross-Checks", last_col=5)
write_headers(ws, ["Check", "Expected", "Actual", "Status"])
checks = [
    ("Total learning hours: Overview vs Inventory",
     "=SUM('Curriculum Inventory'!L5:L397)", "=Overview!C11"),
    ("Total chapters: Overview vs Inventory",
     "=COUNTA('Curriculum Inventory'!B5:B397)", "=Overview!C9"),
    ("Stage hours sum equals total hours",
     "=Overview!E20", "=Overview!C11"),
    ("Tag hours sum equals total hours",
     "=Overview!D24+Overview!D25+Overview!D26", "=Overview!C11"),
    ("School Summary hours equal Inventory hours",
     "=SUM('School Summary'!I5:I22)", "=SUM('Curriculum Inventory'!L5:L397)"),
    ("Lesson Inventory rows equal Lessons total",
     "=COUNTA('Lesson Inventory'!B5:B1576)", "=Overview!C10"),
]
for i, (name, exp, act) in enumerate(checks):
    r = 5 + i
    ws.cell(row=r, column=2, value=name)
    ws.cell(row=r, column=3, value=exp)
    ws.cell(row=r, column=4, value=act)
    ws.cell(row=r, column=5, value=f'=IF(ROUND(C{r},2)=ROUND(D{r},2),"PASS","FAIL")')
    style_data_row(ws, row_num=r, col_start=2, col_end=5, row_index=i)
    ws.cell(row=r, column=5).alignment = CENTER
for col, w in {"B": 46, "C": 18, "D": 18, "E": 10}.items():
    ws.column_dimensions[col].width = w

wb.properties.creator = "Z.ai"
wb.save(OUT)
print("Saved", OUT, f"({os.path.getsize(OUT)/1024:.0f} KB)")
