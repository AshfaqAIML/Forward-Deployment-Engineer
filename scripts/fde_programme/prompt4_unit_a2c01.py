#!/usr/bin/env python3
"""Prompt 4 (revised) — document editions for units A2-C01-L01, A2-C01-L02,
A2-C01-L03 and A2-C01-L04 (chapter A2-C01 — the first chapter of Course A2,
Professional Working Practices for Customer-Facing Engineers). Follows
prompt4_unit_a1c08.py exactly."""
import re, os, sys, json, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from report_common import new_doc, para, bullets, table, caption, cover_block, INK, SLATE, TEAL
from docx.shared import Pt, Cm

BASE = "/home/z/my-project"
UNITS = [
    {"spa_id": "fdb-1", "code": "A2-C01-L01", "lesson_n": 1, "hours_line": "1.0 guided hour (60 minutes)",
     "out_docx": "FDE_Programme_A2_C01_L01_Email_Anatomy_Subject_Lines_Opening_Context_and_One_Clear_Ask"},
    {"spa_id": "fdb-2", "code": "A2-C01-L02", "lesson_n": 2, "hours_line": "1.5 guided hours (90 minutes)",
     "out_docx": "FDE_Programme_A2_C01_L02_The_Weekly_Status_Update_Progress_Plan_Risks_and_Asks"},
    {"spa_id": "fdb-3", "code": "A2-C01-L03", "lesson_n": 3, "hours_line": "1.0 guided hour (60 minutes)",
     "out_docx": "FDE_Programme_A2_C01_L03_Tone_Register_and_Plain_Language_for_Customer_Facing_Engineers"},
    {"spa_id": "fdb-4", "code": "A2-C01-L04", "lesson_n": 4, "hours_line": "0.5 guided hour (30 minutes)",
     "out_docx": "FDE_Programme_A2_C01_L04_The_Editing_Pass_Cutting_Words_Formatting_for_Skimmers_Proofreading"},
]

A2 = json.load(open(f"{BASE}/scripts/curriculum/courses/A2.json"))
CH1 = A2["modules"][0]["chapters"][0]
assert CH1["n"] == 1, "chapter numbering mismatch"
MODULE_TITLE = A2["modules"][0]["title"]
COURSE_TITLE = A2["title"]
CHAPTER_TITLE = CH1["title"]
CHAPTER_CONTEXT = (
    "Chapter context carried into this lesson (A2-C01): practical examples — "
    + " · ".join(CH1["examples"])
    + ". Chapter terminology: " + ", ".join(CH1["terms"]) + "."
)

def spa_lesson(lid):
    out = subprocess.run(
        ["node", "-e", """
const vm = require("vm"), fs = require("fs");
const ctx = vm.createContext({ console, FDE: { term: (k, l) => ({ k, l }), DATA: null } });
for (const f of ["data1.js","data2.js","data3.js","data4.js","data5.js","data6.js","data7.js","data8.js","data9.js"])
  vm.runInContext(fs.readFileSync(`scripts/web/${f}`, "utf8"), ctx, { filename: f });
const D = vm.runInContext("FDE.DATA", ctx);
const l = D.lessons.find(x => x.id === process.argv[1]);
if (!l) throw new Error("lesson not found");
console.log(JSON.stringify({ lesson: l }));
""", lid], capture_output=True, text=True, cwd=BASE, check=True)
    return json.loads(out.stdout)["lesson"]

strip = lambda s: re.sub(r'<button class="glossterm"[^>]*>([^<]*)</button>', r"\1", str(s))
ANSWERS = []

def render_block(doc, b):
    t = b["t"]
    if t == "p":
        para(doc, strip(b["x"]), after=8)
    elif t == "table":
        rows = [[strip(str(c)) for c in r] for r in b["rows"]]
        table(doc, [strip(h) for h in b["headers"]], rows, font=9.0,
              widths=[16.6 / len(b["headers"])] * len(b["headers"]))
        if b.get("caption"):
            caption(doc, b["caption"])
    elif t == "callout":
        style = "Note" if b.get("style") != "warn" else "Warning — common mistakes"
        p = doc.add_paragraph()
        r = p.add_run(style + ". ")
        r.bold = True
        r.font.color.rgb = TEAL if b.get("style") != "warn" else INK
        r2 = p.add_run(strip(b["x"]))
        for run in (r, r2):
            run.font.size = Pt(10)
        p.paragraph_format.space_after = Pt(8)
    elif t == "exercise":
        p = doc.add_paragraph()
        r = p.add_run("Exercise. ")
        r.bold = True
        r.font.color.rgb = TEAL
        r2 = p.add_run(strip(b["prompt"]))
        for run in (r, r2):
            run.font.size = Pt(10.5)
        q = doc.add_paragraph()
        q.paragraph_format.left_indent = Cm(0.6)
        rr = q.add_run("Hint. " + strip(b["hint"]))
        rr.italic = True
        rr.font.size = Pt(9.5)
        q.paragraph_format.space_after = Pt(10)
        ANSWERS.append((strip(b["prompt"]), strip(b["solution"])))

def build(unit):
    spec = CH1["lessons"][unit["lesson_n"] - 1]
    assert spec["n"] == unit["lesson_n"], "curriculum order mismatch"
    L = spa_lesson(unit["spa_id"])
    assert L["title"] == spec["title"], f"title mismatch: {L['title']} vs {spec['title']}"
    doc = new_doc()
    cover_block(
        doc, "FDE PROGRAMME — 2026 MASTER CURRICULUM · UNIT EDITION",
        f'{unit["code"]} — {spec["title"]}',
        f'Course A2 · Module A2-M01 · Chapter A2-C01 · Lesson {unit["lesson_n"]} · {unit["hours_line"]}',
        [
            ["Unit code", f'{unit["code"]} (master curriculum identification scheme)'],
            ["Curriculum source", "FDE_Programme_Master_Curriculum_Architecture.pdf, v1.0, issued 04 December 2026"],
            ["Placement", f"Course A2 — {COURSE_TITLE} · Module A2-M01 — {MODULE_TITLE} · Chapter A2-C01 — {CHAPTER_TITLE}"],
            ["Binding syllabus fields", "Topics: " + " · ".join(spec["topics"]) + ". Terms: " + ", ".join(spec["terms"]) + "."],
            ["Learning objective", spec["objective"]],
            ["Outcome", spec["outcome"]],
            ["Editions", f'Platform lesson {unit["spa_id"]} (this text, interactive, with knowledge check) and this document edition. Generated together — identical wording.'],
            ["Date", "10 December 2026"],
        ])
    doc.add_heading("Lesson specification (from the master curriculum)", level=1)
    table(doc, ["Field", "Specification"], [
        ["Description", spec["description"]],
        ["Concepts", " · ".join(spec["concepts"])],
        ["Topics and subtopics", " · ".join(spec["topics"])],
        ["Terminology", ", ".join(spec["terms"])],
        ["Example / demonstration", spec["example"]],
        ["Hands-on activity", spec["hands_on"]],
        ["Learning objective", spec["objective"]],
        ["Outcome", spec["outcome"]],
    ], widths=[4.2, 12.4], font=9.0)
    para(doc, CHAPTER_CONTEXT, size=9.5, color=SLATE)
    doc.add_heading("Learning objectives of this lesson", level=1)
    bullets(doc, L["objectives"], style="List Number")
    doc.add_heading("Teaching content", level=1)
    para(doc, "The content below is the lesson itself — the same text, block for block, as the platform lesson. Read it in order; every block introduces one idea at a time.", size=9.5, color=SLATE, after=10)
    for b in L["blocks"]:
        render_block(doc, b)
    doc.add_heading("Answer key (separate from the questions, as the syllabus requires)", level=1)
    para(doc, "Attempt every exercise honestly before reading further. The hints are progressive: read the hint, try again, and only then check the worked answer.", size=9.5, color=SLATE)
    for i, (prompt, solution) in enumerate(ANSWERS, 1):
        para(doc, f"Exercise {i}. {prompt[:120]}{'…' if len(prompt) > 120 else ''}", bold=True, size=10)
        para(doc, solution, size=10)
    doc.add_heading("Knowledge check (the platform quiz)", level=1)
    for i, q in enumerate(L["quiz"], 1):
        qp = para(doc, f"Q{i}. {q['q']}", bold=True, size=10.5, after=3)
        qp.paragraph_format.keep_with_next = True
        for j, opt in enumerate(q["options"]):
            op = para(doc, f"   {'ABCD'[j]}) {opt}", size=10, after=2)
            op.paragraph_format.keep_with_next = True
        para(doc, f"Answer: {'ABCD'[q['answer']]}. {q['why']}", size=9.5, color=SLATE, after=8)
    out = f'{BASE}/download/{unit["out_docx"]}.docx'
    doc.save(out)
    print("saved", out)

if __name__ == "__main__":
    for u in UNITS:
        ANSWERS.clear()
        build(u)
