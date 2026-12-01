#!/usr/bin/env python3
"""School A audit (READ-ONLY): inspect the companion DOCX/XLSX deliverables —
FDE Project Handbook, rubrics, combined algebra/logic/graphs book, practical
workbook, Everyday Mathematics — headings, tables, keyword coverage."""
from docx import Document
from openpyxl import load_workbook
import json

DL = "/home/z/my-project/download"

def inspect_docx(path, label, max_head=70, kws=()):
    print(f"\n===== {label}: {path.split('/')[-1]} =====")
    try:
        d = Document(path)
    except Exception as e:
        print("  FAILED:", e)
        return ""
    heads = [(p.style.name, p.text.strip()) for p in d.paragraphs
             if p.style.name.startswith("Heading") and p.text.strip()]
    words = sum(len(p.text.split()) for p in d.paragraphs)
    print(f"  paragraphs: {len(d.paragraphs)}  tables: {len(d.tables)}  headings: {len(heads)}  ~{words} words")
    for s, t in heads[:max_head]:
        print(f"   {s:<10} {t[:95]}")
    if len(heads) > max_head:
        print(f"   ... +{len(heads) - max_head} more headings")
    txt = "\n".join(p.text for p in d.paragraphs)
    for kw in kws:
        n = txt.count(kw)
        if n:
            print(f"   mentions '{kw}': {n}")
    return txt

inspect_docx(f"{DL}/FDE_Project_Handbook.docx", "FDE PROJECT HANDBOOK",
             kws=("quadratic", "p7-4", "P7.4", "capstone", "Capstone", "linear algebra",
                  "probability", "Probability", "handover", "Handover"))
inspect_docx(f"{DL}/Algebra_Logic_Graphs_and_Problem_Solving.docx", "COMBINED BOOK",
             kws=("quadratic", "Quadratic", "Venn", "tree", "spanning", "Euler"))
inspect_docx(f"{DL}/Algebra_Logic_Graphs_and_Problem_Solving_Practical_Workbook.docx",
             "PRACTICAL WORKBOOK", kws=("quadratic", "Quadratic", "answer", "Answer"))
inspect_docx(f"{DL}/Everyday_Mathematics_for_Future_Engineers.docx", "FM FULL BOOK",
             kws=("quadratic", "probability", "Probability", "negative", "Negative",
                  "currency", "unit", "Unit"))

print("\n===== RUBRICS XLSX =====")
try:
    wb = load_workbook(f"{DL}/FDE_Project_Rubrics.xlsx", read_only=True)
    for ws in wb.worksheets:
        print(f"  sheet '{ws.title}': {ws.max_row} rows x {ws.max_column} cols")
        for i, row in enumerate(ws.iter_rows(max_row=3, values_only=True)):
            print("   ", [str(c)[:40] if c else "" for c in row][:6])
except Exception as e:
    print("  FAILED:", e)

print("\n===== BOOK CATALOGUE JSON =====")
try:
    cat = json.load(open(f"{DL}/FDE_Academy_Book_Catalogue.json"))
    books = cat.get("books", cat) if isinstance(cat, dict) else cat
    if isinstance(books, list):
        for b in books:
            if isinstance(b, dict):
                print("  ", b.get("slug") or b.get("id"), "|", b.get("title"),
                      "| stage", b.get("stageNumber", b.get("stage")), "|", b.get("pages", "?"), "p")
            else:
                print("  ", b)
    else:
        print(json.dumps(cat, indent=1)[:800])
except Exception as e:
    print("  FAILED:", e)
