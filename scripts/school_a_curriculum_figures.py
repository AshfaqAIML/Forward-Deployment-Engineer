#!/usr/bin/env python3
"""School A Master Curriculum figures (Playwright + CSS, Layout C phased —
landscape orientation: five stage/rule columns left→right, arrows between
phases). Fig 1: course dependency map. Fig 2: learning progression rules.
Palette: _rules.md pale backgrounds + saturated borders only. Aspect ratio
targeted at ~1.5:1 so both embed full-width on A4 portrait without overflow."""
import asyncio
import os
from playwright.async_api import async_playwright

OUT = "/home/z/my-project/scripts/assets"
os.makedirs(OUT, exist_ok=True)

SHELL = """<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8">
<style>
* {{ margin: 0; padding: 0; box-sizing: border-box; }}
:root {{
  --text: #111827; --text-sub: #6B7280; --text-muted: #9CA3AF;
  --bg: #FFFFFF; --surface: #F9FAFB; --border: #E5E7EB; --connector: #94A3B8;
}}
body {{ font-family: 'Helvetica Neue', Arial, 'Segoe UI', sans-serif;
  background: var(--bg); color: var(--text); -webkit-font-smoothing: antialiased; }}
#root {{ width: fit-content; min-width: 1240px; margin: 0 auto; padding: 44px 40px; background: #FFFFFF; }}
.flow-title {{ font-size: 24px; font-weight: 700; color: #111827; text-align: center; }}
.flow-subtitle {{ font-size: 13.5px; color: var(--text-sub); text-align: center; margin-top: 7px; margin-bottom: 30px; }}
.stage-row {{ display: flex; gap: 0; align-items: stretch; justify-content: center; }}
.phase-group {{ background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px;
  padding: 15px 14px; width: 224px; display: flex; flex-direction: column; }}
.phase-title {{ font-size: 15px; font-weight: 700; padding: 8px 12px; border-radius: 7px; margin-bottom: 12px; }}
.phase-title .stage-tag {{ display: block; font-size: 10.5px; font-weight: 700; opacity: 0.72;
  letter-spacing: 0.6px; margin-bottom: 2px; }}
.phase-steps {{ display: flex; flex-direction: column; gap: 7px; flex: 1; }}
.phase-step {{ font-size: 13px; color: var(--text); padding: 8px 11px; background: white;
  border-radius: 6px; border: 1px solid var(--border); }}
.step-name {{ font-weight: 600; font-size: 13px; display: block; line-height: 1.35; }}
.step-meta {{ font-size: 11.5px; color: var(--text-sub); display: block; margin-top: 3px; line-height: 1.35; }}
.badge {{ display: inline-block; font-size: 9.5px; font-weight: 700; letter-spacing: 0.3px;
  padding: 2px 7px; border-radius: 9px; margin-top: 5px; }}
.badge.live {{ background: #D1FAE5; color: #065F46; border: 1px solid #10B981; }}
.badge.planned {{ background: #FEF3C7; color: #92400E; border: 1px solid #D97706; }}
.badge.new {{ background: #DBEAFE; color: #1E40AF; border: 1px solid #3B82F6; }}
.badge.optional {{ background: #EDE9FE; color: #5B21B6; border: 1px solid #8B5CF6; }}
.badge.elective {{ background: #F1F5F9; color: #475569; border: 1px solid #94A3B8; }}
.gate {{ font-size: 11px; color: #475569; background: #EFF6FF; border: 1px dashed #64748B;
  border-radius: 6px; padding: 7px 10px; margin-top: 11px; line-height: 1.45; }}
.gate b {{ color: #1E3A5F; }}
.arrow-right {{ display: flex; align-items: center; justify-content: center;
  color: #94A3B8; font-size: 24px; padding: 0 6px; }}
.panel {{ width: 1220px; margin: 26px auto 0; background: #FFFFFF; border: 1px solid #E5E7EB;
  border-radius: 10px; padding: 15px 18px; }}
.panel-title {{ font-size: 13.5px; font-weight: 700; color: #374151; margin-bottom: 10px; }}
.panel-grid {{ display: grid; grid-template-columns: 1fr 1fr; gap: 9px 20px; }}
.edge-row {{ font-size: 12px; color: #4B5563; padding: 7px 10px; border-left: 3px solid #94A3B8;
  background: #F8FAFC; border-radius: 0 6px 6px 0; line-height: 1.5; }}
.edge-row b {{ color: #111827; }}
.edge-row .why {{ color: #6B7280; }}
.legend {{ display: flex; gap: 18px; justify-content: center; margin: 24px auto 0; padding: 11px 20px;
  background: #F9FAFB; border-radius: 8px; border: 1px solid #E5E7EB; width: fit-content; }}
.legend-item {{ display: flex; align-items: center; gap: 7px; font-size: 12px; color: #4B5563; }}
.legend-dot {{ width: 11px; height: 11px; border-radius: 3px; border: 2px solid; }}
/* same-hue blue-gray progression (Scheme B) */
.ph1 .phase-title {{ background: #F8FAFC; color: #334155; border-left: 4px solid #94A3B8; }}
.ph2 .phase-title {{ background: #F1F5F9; color: #334155; border-left: 4px solid #7B8FA3; }}
.ph3 .phase-title {{ background: #E8EDF3; color: #2D4156; border-left: 4px solid #6B809A; }}
.ph4 .phase-title {{ background: #E2E8F0; color: #283C52; border-left: 4px solid #5B7590; }}
.ph5 .phase-title {{ background: #DAE1EB; color: #23364D; border-left: 4px solid #4B6A87; }}
</style></head>
<body><div id="root">{content}</div></body></html>"""

BY_ID = {
    "start":    {"name": "Start Here", "meta": "Orientation · 3 lessons", "badge": ("live", "LIVE")},
    "lit1":     {"name": "Computer Literacy & Digital Fundamentals", "meta": "21 lessons · 40 h", "badge": ("planned", "PLANNED · 11 already in syllabus")},
    "fm":       {"name": "Foundation Mathematics", "meta": "13 lessons · 30 h", "badge": ("live", "LIVE · +7 lessons")},
    "dlit1":    {"name": "Data Literacy", "meta": "Elective · 8 lessons", "badge": ("elective", "ELECTIVE · UNCHANGED")},
    "spr1":     {"name": "Spreadsheet Engineering", "meta": "Elective · 8 lessons", "badge": ("elective", "ELECTIVE · UNCHANGED")},
    "algebra":  {"name": "Algebra: Expressions to Quadratics", "meta": "10 lessons · 20 h", "badge": ("live", "LIVE · +6 lessons")},
    "ct1":      {"name": "Computational Thinking", "meta": "Elective · 9 lessons", "badge": ("elective", "ELECTIVE · UNCHANGED")},
    "logic":    {"name": "Logic, Sets and Proof", "meta": "9 lessons · 18 h", "badge": ("live", "LIVE · +5 lessons")},
    "graphs":   {"name": "Graphs and Networks", "meta": "11 lessons · 15 h", "badge": ("live", "LIVE · +7 lessons")},
    "ps":       {"name": "Mathematical Problem Solving", "meta": "11 lessons · 20 h", "badge": ("live", "LIVE · +7 lessons")},
    "stat1":    {"name": "Probability and Statistics", "meta": "18 lessons · 35 h", "badge": ("new", "REDESIGN · +13 lessons")},
    "linalg1":  {"name": "Linear Algebra for AI", "meta": "13 lessons · 25 h", "badge": ("new", "NEW COURSE")},
    "calc1":    {"name": "Calculus for AI & Optimisation", "meta": "10 lessons · 20 h", "badge": ("optional", "NEW · OPTIONAL")},
}

def step(cid):
    c = BY_ID[cid]
    b = c["badge"]
    return (f'<div class="phase-step"><span class="step-name">{c["name"]}</span>'
            f'<span class="step-meta">{c["meta"]}</span>'
            f'<span class="badge {b[0]}">{b[1]}</span></div>')

def build_fig1():
    cols = [
        ("STAGE 1", "Getting started", ["start", "lit1"],
         "<b>Gate A1:</b> computer comfort and study habits."),
        ("STAGE 2", "Foundations", ["fm", "dlit1", "spr1"],
         "<b>Gate A2:</b> everyday mathematics confident; electives run alongside."),
        ("STAGE 3", "Symbols & structure", ["algebra", "ct1"],
         "<b>Gate A3:</b> algebra done — <b>programming may begin</b> (proposed edge algebra → prog1, School B)."),
        ("STAGE 4", "Precision", ["logic"], None),
        ("STAGE 5", "Connections, chance & the AI gate", ["graphs", "ps", "stat1", "linalg1", "calc1"],
         "<b>Gate A5 — AI mathematics gate:</b> stat1 required before ml1; linalg1 advisory before dl1/rag1; calc1 optional."),
    ]
    html = ['<div class="flow-title">School A — Course Dependency Map</div>',
            '<div class="flow-subtitle">Mathematics and Digital Foundations · five stages, left to right · badges distinguish existing content from proposed new content</div>',
            '<div class="stage-row">']
    for i, (tag, title, cids, gate) in enumerate(cols, 1):
        html.append(f'<div class="phase-group ph{i}"><div class="phase-title"><span class="stage-tag">{tag}</span>{title}</div>')
        html.append('<div class="phase-steps">')
        for cid in cids:
            html.append(step(cid))
        html.append('</div>')
        if gate:
            html.append(f'<div class="gate">{gate}</div>')
        html.append('</div>')
        if i < 5:
            html.append('<div class="arrow-right">→</div>')
    html.append('</div>')
    html.append('<div class="panel"><div class="panel-title">Registry edges — existing (preserved) and proposed (the only registry changes this design makes)</div><div class="panel-grid">')
    edges = [
        ("Existing, preserved", "start → lit1, fm · fm → algebra, dlit1, spr1 · algebra → logic, ct1 · logic → graphs · graphs → ps · ps → stat1", "the school's current chain, untouched"),
        ("Proposed replacement", "ps → prog1 becomes algebra → prog1", "programming entry needs algebra, not the whole chain (progression rule 2)"),
        ("Proposed new", "algebra → linalg1 · algebra → calc1", "both new courses build directly on the function machine"),
        ("Proposed advisory", "linalg1 → dl1 · linalg1 → rag1 (School F)", "shown on course pages, not enforced — the AI track stays open"),
        ("Existing cross-school gates", "stat1 → ml1 · fm → bus1 · dlit1 → bi1", "statistics before ML (rule 3) — preserved exactly"),
        ("FDE Project Handbook", "companion resource, stages 1–18, no edges", "16 chapters + 3 to add (PE-1, PF-1, P7-4)"),
    ]
    for kind, edge, why in edges:
        html.append(f'<div class="edge-row"><b>{kind}:</b> {edge}<br><span class="why">{why}</span></div>')
    html.append('</div></div>')
    html.append('<div class="legend">' + "".join(
        f'<div class="legend-item"><div class="legend-dot" style="border-color:{bc};background:{bg};"></div>{lbl}</div>'
        for bc, bg, lbl in [("#10B981", "#D1FAE5", "Live (published)"),
                            ("#D97706", "#FEF3C7", "Planned (syllabus)"),
                            ("#3B82F6", "#DBEAFE", "New / redesigned"),
                            ("#8B5CF6", "#EDE9FE", "Optional advanced"),
                            ("#94A3B8", "#F1F5F9", "Elective (unchanged)")]) + '</div>')
    return SHELL.format(content="".join(html))

def build_fig2():
    cols = [
        ("RULE 1", "Computer literacy & mathematics first", [
            ("lit1 and fm in parallel", "21 + 13 lessons from day one; neither requires the other; both before algebra."),
            ("The gap they close", "The audit found six later lessons silently assuming arithmetic no lesson taught — expanded fm teaches order of operations, negatives, rounding and units first."),
        ], "Gates A1/A2: a learner who can use the computer and trust their own arithmetic."),
        ("RULE 2", "Programming without advanced maths", [
            ("The one registry edit", "prog1's requirement moves from ps (top of the old chain) down to algebra."),
            ("Nothing is deleted", "ps keeps its place before stat1; AI-bound learners still meet statistics before ML."),
            ("Electives as companions", "ct1, dlit1 and spr1 run alongside School B without blocking anything."),
        ], "Gate A3: programming begins after algebra; the rest of School A continues in parallel."),
        ("RULE 3", "Probability & statistics before ML", [
            ("stat1 redesigned", "8-lesson syllabus widened to 18 lessons with the probability half the audit found missing."),
            ("The gate it feeds", "stat1 → ml1 stays exactly as registered — no one meets Machine Learning without statistics."),
        ], "Gates A4/A5: statistics and probability complete before the ML gate opens."),
        ("RULE 4", "Linear algebra before mathematical AI", [
            ("New course linalg1", "13 lessons, advanced track, edge algebra → linalg1 — the audit's deepest gap."),
            ("Advisory, not blocking", "linalg1 → dl1 and → rag1 are recommended but not enforced."),
        ], None),
        ("RULE 5", "Calculus stays optional", [
            ("Optional by design", "calc1: 10 lessons, edge algebra → calc1, marked optional everywhere."),
            ("Who it serves", "Learners who want to understand training, not only run it; required by nothing."),
        ], None),
    ]
    html = ['<div class="flow-title">School A — Learning Progression</div>',
            '<div class="flow-subtitle">The brief\'s five progression rules, made concrete in stages and gates</div>',
            '<div class="stage-row">']
    for i, (tag, title, steps, gate) in enumerate(cols, 1):
        html.append(f'<div class="phase-group ph{i}"><div class="phase-title"><span class="stage-tag">{tag}</span>{title}</div>')
        html.append('<div class="phase-steps">')
        for j, (name, desc) in enumerate(steps, 1):
            html.append(f'<div class="phase-step"><span class="step-name">{j}. {name}</span><span class="step-meta">{desc}</span></div>')
        html.append('</div>')
        if gate:
            html.append(f'<div class="gate">{gate}</div>')
        html.append('</div>')
        if i < 5:
            html.append('<div class="arrow-right">→</div>')
    html.append('</div>')
    return SHELL.format(content="".join(html))

async def shoot(html_path, out_path):
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1340, "height": 900}, device_scale_factor=2)
        await page.goto(f"file://{html_path}", wait_until="networkidle")
        await page.wait_for_timeout(400)
        el = page.locator("#root")
        bbox = await el.bounding_box()
        if bbox:
            await page.set_viewport_size({"width": max(1340, int(bbox["width"] + 60)),
                                          "height": int(bbox["height"] + 60)})
            await page.wait_for_timeout(200)
        await el.screenshot(path=out_path)
        await browser.close()
    from PIL import Image
    im = Image.open(out_path).convert("L")
    h = im.histogram()
    w, hh = im.size
    print(out_path, im.size, "aspect", round(w / hh, 2), "non-white ratio", round(1 - h[255] / sum(h), 3))

async def main():
    for name, builder in [("school_a_depmap", build_fig1), ("school_a_progression", build_fig2)]:
        hp = f"/tmp/{name}.html"
        with open(hp, "w") as f:
            f.write(builder())
        await shoot(hp, f"{OUT}/{name}.png")

asyncio.run(main())
