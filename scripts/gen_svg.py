#!/usr/bin/env python3
"""Generate the four curriculum SVG diagrams + cover banner, and PNG renders."""
import json, os, html

ROOT = "/home/z/my-project/scripts/curriculum"
OUT = "/home/z/my-project/download/diagrams"
os.makedirs(OUT, exist_ok=True)

SK = json.load(open(os.path.join(ROOT, "skeleton.json"), encoding="utf-8"))
SCHOOLS = {s["code"]: s for s in SK["schools"]}
STAGES = SK["stages"]

NAVY = "#1F3864"; NAVY2 = "#2C4A7C"; TEAL = "#0E7C7B"; TEAL_L = "#6FB5B4"
TINT = "#E8F1F5"; TINT2 = "#F5FAFA"; GOLD = "#C9A227"; INK = "#1F2A3A"
FONT = "Calibri, 'DejaVu Sans', 'Noto Sans', Arial, sans-serif"

def esc(s): return html.escape(str(s), quote=True)

def wrap(text, maxchars):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if len(t) <= maxchars: cur = t
        else:
            if cur: lines.append(cur)
            cur = w
    if cur: lines.append(cur)
    return lines[:3]

def text_block(x, y, lines, size, fill="#FFFFFF", weight="normal", anchor="start", lh=None):
    lh = lh or int(size * 1.25)
    s = ""
    for i, ln in enumerate(lines):
        s += (f'<text x="{x}" y="{y + i*lh}" font-family="{FONT}" font-size="{size}" '
              f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{esc(ln)}</text>')
    return s

def save(name, svg):
    p = os.path.join(OUT, name)
    open(p, "w", encoding="utf-8").write(svg + "</svg>")
    print("wrote", p)
    return p

def svg_header(w, h):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
            f'width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="#FFFFFF"/>'
            f'<style>text{{font-family:{FONT}}}</style>')

# ============================================================ FIGURE 1: PREREQ MAP
def fig_prereq():
    W, H = 1120, 1620
    BW, BH = 216, 96
    pos = {}
    def box(x, y, code, hours):
        svg = SK_school_svg(x, y, code, hours)
        pos[code] = (x, y)
        return svg
    s = svg_header(W, H)
    s += f'<text x="{W/2}" y="52" font-size="26" font-weight="bold" fill="{NAVY}" text-anchor="middle">Prerequisite Dependency Map — FDE Programme</text>'
    s += f'<text x="{W/2}" y="80" font-size="14" fill="#5A6B80" text-anchor="middle">Arrows show the flow of prerequisite knowledge between the 18 schools, grouped by the four stages of the programme.</text>'
    bands = [
        (110, 180, STAGES[0]), (430, 180, STAGES[1]),
        (750, 400, STAGES[2]), (1210, 180, STAGES[3]),
    ]
    for (y, hh, st) in bands:
        s += (f'<rect x="20" y="{y-42}" width="{W-40}" height="{hh+56}" rx="10" fill="{TINT2}" '
              f'stroke="#D7E4E4" stroke-width="1"/>')
        s += (f'<text x="36" y="{y-16}" font-size="15" font-weight="bold" fill="{TEAL}">'
              f'{esc("STAGE " + st["code"][1] + " — " + st["title"] + "  ·  " + str(st["weeks"]) + " weeks  ·  " + str(st["hours"]) + " hours")}</text>')
    def SK_school_svg(x, y, code, hours):
        sc = SCHOOLS[code]
        fill = {"S1": NAVY, "S2": TEAL, "S3": NAVY2, "S4": "#1B5E5C"}[sc["stage"]]
        b = (f'<rect x="{x}" y="{y}" width="{BW}" height="{BH}" rx="10" fill="{fill}" stroke="#FFFFFF" stroke-width="2"/>')
        b += f'<text x="{x+12}" y="{y+22}" font-size="13" font-weight="bold" fill="{GOLD}">School {code}</text>'
        label_lines = wrap(sc["diagram_label"], 24)
        ly = y + 44
        for ln in label_lines:
            b += f'<text x="{x+12}" y="{ly}" font-size="14.5" font-weight="bold" fill="#FFFFFF">{esc(ln)}</text>'
            ly += 18
        b += f'<text x="{x+BW-12}" y="{y+BH-12}" font-size="12.5" fill="#D9E6F2" text-anchor="end">{hours} h</text>'
        return b
    # stage rows
    for i, code in enumerate(["A", "B", "C", "D"]): s += box(36 + i*266, 130, code, SCHOOLS[code]["hours"])
    for i, code in enumerate(["E", "F", "G"]): s += box(103 + i*266, 450, code, SCHOOLS[code]["hours"])
    for i, code in enumerate(["H", "I", "J", "K"]): s += box(36 + i*266, 770, code, SCHOOLS[code]["hours"])
    for i, code in enumerate(["L", "M", "N"]): s += box(103 + i*266, 990, code, SCHOOLS[code]["hours"])
    for i, code in enumerate(["O", "P", "Q", "R"]): s += box(36 + i*266, 1300, code, SCHOOLS[code]["hours"])
    edges = [("A","B"),("B","C"),("B","D"),("B","E"),("C","E"),("C","F"),("C","H"),("C","J"),
             ("E","F"),("E","K"),("F","G"),("F","M"),("D","M"),("G","L"),("H","I"),("H","J"),
             ("H","K"),("J","K"),("J","L"),("K","L"),("K","P"),("K","Q"),("L","Q"),("M","N"),
             ("M","P"),("M","R"),("N","R"),("P","Q"),("P","R"),("Q","R")]
    s += f'<marker id="arr" markerWidth="9" markerHeight="9" refX="7" refY="3.2" orient="auto"><path d="M0,0 L7,3.2 L0,6.4 z" fill="{TEAL}"/></marker>'
    s += f'<g stroke="{TEAL}" stroke-width="1.6" fill="none" opacity="0.62">'
    for a, b in edges:
        ax, ay = pos[a]; bx, by = pos[b]
        if ay == by:  # same row -> horizontal
            x1, y1, x2, y2 = ax + BW, ay + BH/2, bx, by + BH/2
            s += f'<path d="M {x1} {y1} C {(x1+x2)/2} {y1-14}, {(x1+x2)/2} {y2+14}, {x2} {y2}" marker-end="url(#arr)"/>'
        else:
            x1, y1, x2, y2 = ax + BW/2, ay + BH, bx + BW/2, by
            dy = y2 - y1
            s += f'<path d="M {x1} {y1} C {x1} {y1+dy*0.45}, {x2} {y2-dy*0.45}, {x2} {y2}" marker-end="url(#arr)"/>'
    s += '</g>'
    s += text_block(W-36, H-28, ["18 schools · 42 courses · 109 modules · 288 chapters · 988 lessons · 1,130 guided hours"], 12.5, "#5A6B80", "normal", "end")
    return save("fde_prerequisite_dependency_map.svg", s)

# ============================================================ FIGURE 2: COMPETENCY MAP
COMPETENCIES = ["Programming", "Data & SQL", "Web & UI", "APIs & Integration", "Maths & Stats",
                "ML & Deep Learning", "GenAI & LLM", "RAG & Vectors", "Agents & Automation",
                "Cloud & DevOps", "Quality & Security", "Customer & Delivery"]
MATRIX = {
 "A":[0,0,0,0,0,0,1,0,0,0,0,3], "B":[1,0,0,1,1,0,0,0,0,0,0,1], "C":[3,1,0,0,0,0,0,0,0,0,1,1],
 "D":[1,0,0,0,0,0,0,0,0,2,1,1], "E":[1,3,0,1,0,0,0,0,0,1,1,1], "F":[2,2,3,3,0,0,0,0,0,1,1,1],
 "G":[1,2,0,3,0,0,0,0,1,1,1,2], "H":[1,1,0,0,3,3,0,0,0,0,1,1], "I":[1,0,0,0,2,3,1,0,0,1,1,1],
 "J":[1,1,0,1,1,1,3,1,1,1,1,1], "K":[1,2,0,1,1,1,2,3,1,2,1,2], "L":[2,1,0,2,0,0,2,1,3,2,1,2],
 "M":[1,1,1,1,0,1,0,0,1,3,2,1], "N":[2,1,1,1,0,1,1,1,0,2,3,1], "O":[0,1,0,0,0,0,0,0,0,0,0,3],
 "P":[1,1,1,1,1,1,1,1,1,1,1,3], "Q":[1,2,1,2,1,1,2,2,2,1,1,3], "R":[2,2,2,2,1,1,2,2,2,2,2,3],
}
def fig_competency():
    W, H = 1120, 1160
    s = svg_header(W, H)
    s += f'<text x="{W/2}" y="52" font-size="26" font-weight="bold" fill="{NAVY}" text-anchor="middle">Competency Coverage Map — Schools x Competency Areas</text>'
    s += f'<text x="{W/2}" y="80" font-size="14" fill="#5A6B80" text-anchor="middle">Circle size shows depth of coverage: small = introduced, medium = developed, large = mastered through projects.</text>'
    x0, y0, cw, rh = 258, 150, 70, 44
    # column headers
    for i, c in enumerate(COMPETENCIES):
        cx = x0 + i*cw + cw/2
        lines = wrap(c, 12)
        s += text_block(cx, 122, lines, 11.5, NAVY, "bold", "middle", 13)
    s += f'<line x1="{x0-6}" y1="146" x2="{x0+12*cw}" y2="146" stroke="{NAVY}" stroke-width="2"/>'
    # rows
    r = 0
    for code in "ABCDEFGHIJKLMNOPQR":
        y = y0 + r*rh
        if r % 2 == 0:
            s += f'<rect x="30" y="{y-24}" width="{W-60}" height="{rh}" fill="{TINT2}"/>'
        sc = SCHOOLS[code]
        s += text_block(42, y+2, [f"School {code} — {sc['diagram_label']}"], 13, INK, "bold")
        s += text_block(242, y+2, [f"{sc['hours']} h"], 11.5, "#5A6B80", "normal", "end")
        for i, lvl in enumerate(MATRIX[code]):
            cx = x0 + i*cw + cw/2
            if lvl == 0:
                s += f'<circle cx="{cx}" cy="{y-4}" r="2.5" fill="#D8E0E8"/>'
            else:
                rad, fill = {1: (5, TEAL_L), 2: (9, TEAL), 3: (13, NAVY)}[lvl]
                s += f'<circle cx="{cx}" cy="{y-4}" r="{rad}" fill="{fill}" stroke="#FFFFFF" stroke-width="1.5"/>'
        r += 1
    # legend
    ly = y0 + 18*rh + 40
    s += f'<line x1="30" y1="{ly-26}" x2="{W-30}" y2="{ly-26}" stroke="#D7E4E4" stroke-width="1"/>'
    lx = 60
    for lvl, lab, rad, fill in [(1, "Introduced", 5, TEAL_L), (2, "Developed", 9, TEAL), (3, "Mastered", 13, NAVY)]:
        s += f'<circle cx="{lx}" cy="{ly+14}" r="{rad}" fill="{fill}"/>'
        s += f'<text x="{lx+rad+10}" y="{ly+19}" font-size="13" fill="{INK}">{lab}</text>'
        lx += 170
    s += (f'<text x="{W-60}" y="{ly+19}" font-size="12.5" fill="#5A6B80" text-anchor="end">'
          f'12 competency areas x 18 schools — read a row to see what a school develops, a column to see who owns the competency.</text>')
    return save("fde_competency_map.svg", s)

# ============================================================ FIGURE 3: PROGRESSION
def fig_progression():
    W, H = 1120, 1240
    s = svg_header(W, H)
    s += f'<text x="{W/2}" y="52" font-size="26" font-weight="bold" fill="{NAVY}" text-anchor="middle">Curriculum Progression — Stages, Schools and Hours</text>'
    s += f'<text x="{W/2}" y="80" font-size="14" fill="#5A6B80" text-anchor="middle">Recommended sequence across 48 weeks at roughly 24 guided hours per week (1,130 hours in total).</text>'
    x0, x1 = 330, W - 130
    max_h = 430  # widest bar (R1? no: C1=55, R1=70 capstone... max school hours = C 105)
    y = 116
    for st in STAGES:
        band_h = 66 + 46*len(st["schools"])
        s += f'<rect x="24" y="{y}" width="{W-48}" height="{band_h}" rx="10" fill="{TINT2}" stroke="#D7E4E4"/>'
        s += (f'<text x="42" y="{y+30}" font-size="15" font-weight="bold" fill="{TEAL}">Stage {st["code"][1]} — {esc(st["title"])}</text>')
        s += f'<text x="42" y="{y+52}" font-size="12.5" fill="#5A6B80">Weeks {st["_w1"]}–{st["_w2"]} · {st["hours"]} hours</text>'
        yy = y + 76
        for code in st["schools"]:
            sc = SCHOOLS[code]
            w = max(60, (x1 - x0) * (sc["hours"] / 430.0))
            fill = {"S1": NAVY, "S2": TEAL, "S3": NAVY2, "S4": "#1B5E5C"}[sc["stage"]]
            s += f'<rect x="{x0}" y="{yy-16}" width="{w}" height="30" rx="6" fill="{fill}"/>'
            s += f'<text x="{x0+12}" y="{yy+4}" font-size="13.5" font-weight="bold" fill="#FFFFFF">{esc(f"School {code} — {sc['diagram_label']}")}</text>'
            s += f'<text x="{x0+w+10}" y="{yy+4}" font-size="12.5" fill="{INK}">{sc["hours"]} h · {len(sc["courses"])} courses</text>'
            yy += 46
        y += band_h + 26
    s += (f'<rect x="24" y="{y}" width="{W-48}" height="54" rx="10" fill="{NAVY}"/>'
          f'<text x="{W/2}" y="{y+33}" font-size="15" font-weight="bold" fill="#FFFFFF" text-anchor="middle">'
          f'4 stages · 18 schools · 42 courses · 109 modules · 288 chapters · 988 lessons · 1,130 guided hours</text>')
    return save("fde_curriculum_progression_map.svg", s)

# ============================================================ FIGURE 4: PROJECT LADDER
PROJECTS = [
 ("Enterprise Software Ecosystem Map", "B3", "Map the software categories of a real company onto an enterprise architecture view.", 1),
 ("Personal Automation Toolkit — 3 CLI Tools", "C1", "Three command-line tools built with argparse: a CSV summariser, a JSON inspector and a log analyser.", 1),
 ("Refactored Library with Type Hints", "C2", "Refactor a working script into a typed, documented, reviewable Python package.", 2),
 ("Algorithmic Problem-Solving Log", "C3", "Solve and document ten realistic data-wrangling problems with complexity analysis.", 2),
 ("Developer Environment Bootstrap Script", "D1", "A bash script that installs, configures and verifies a complete developer workstation.", 2),
 ("Team Simulation with Pull Request Review", "D2", "Full GitHub flow: branching, pull requests, review comments and conflict resolution.", 2),
 ("Sales Analytics ETL Pipeline", "E3", "A pandas ETL pipeline with logging, validation and incremental loads into PostgreSQL.", 3),
 ("Customer Portal — Full-Stack Reference App", "F3", "React + FastAPI + PostgreSQL application delivered to a mock client brief with handover docs.", 3),
 ("CRM-to-Ticketing Sync Service", "G2", "An integration service syncing a CRM with a ticketing system via webhooks and a message queue.", 3),
 ("Churn Prediction Model & Evaluation Report", "H2", "A scikit-learn model with honest evaluation, tuned and documented for a business reader.", 3),
 ("Image Classifier with Transfer Learning", "I1", "A PyTorch classifier fine-tuned on a real dataset and served behind a simple API.", 3),
 ("Structured Information Extraction Service", "J2", "An LLM service that extracts validated JSON from unstructured documents with retries.", 3),
 ("Enterprise Knowledge Assistant (RAG)", "K2", "A retrieval-augmented assistant over a document corpus with citations and an eval set.", 4),
 ("Multi-Step Research Agent Workflow", "L2", "An orchestrated, human-in-the-loop agent workflow using tools, memory and checkpoints.", 4),
 ("Containerised Cloud Deployment", "M2", "Docker Compose packaging of the reference app deployed to a cloud VM with TLS.", 4),
 ("Industry Specialisation Solution", "Q2", "A vertical-specific AI solution built on programme patterns and demoed to a panel.", 4),
 ("Capstone: End-to-End Customer Solution", "R1", "Discovery to delivery: architecture, AI features, integrations, deployment, monitoring and demo day.", 5),
]
def fig_projects():
    W, H = 1120, 1520
    s = svg_header(W, H)
    s += f'<text x="{W/2}" y="52" font-size="26" font-weight="bold" fill="{NAVY}" text-anchor="middle">Project Progression — Milestone Portfolio Ladder</text>'
    s += f'<text x="{W/2}" y="80" font-size="14" fill="#5A6B80" text-anchor="middle">Seventeen graded projects grow in scope, autonomy and customer exposure until the capstone replicates a real FDE engagement.</text>'
    x0, y = 90, 120
    cardh, gap = 68, 14
    for i, (name, course, desc, cx) in enumerate(PROJECTS):
        y = 120 + i*(cardh+gap)
        fill = "#FFFFFF"
        s += f'<rect x="{x0}" y="{y}" width="{W-140}" height="{cardh}" rx="10" fill="{fill}" stroke="#D7E4E4" stroke-width="1.4"/>'
        s += f'<rect x="{x0}" y="{y}" width="10" height="{cardh}" rx="4" fill="{TEAL if cx <= 3 else NAVY}"/>'
        s += f'<text x="{x0+30}" y="{y+28}" font-size="15.5" font-weight="bold" fill="{NAVY}">{i+1}. {esc(name)}</text>'
        s += f'<text x="{x0+30}" y="{y+50}" font-size="12.5" fill="{INK}">{esc(desc)}</text>'
        s += f'<text x="{W-70}" y="{y+28}" font-size="12.5" font-weight="bold" fill="{TEAL}" text-anchor="end">Course {course}</text>'
        # complexity dots
        for d in range(5):
            r = 5 if d < cx else 3.2
            col = GOLD if d < cx else "#E2E8EF"
            s += f'<circle cx="{W-70- (4-d)*16}" cy="{y+46}" r="{r}" fill="{col}"/>'
        s += f'<text x="{W-70-100}" y="{y+50}" font-size="11" fill="#5A6B80" text-anchor="end">complexity</text>'
    ly = 120 + len(PROJECTS)*(cardh+gap) + 18
    s += (f'<text x="{W/2}" y="{ly}" font-size="12.5" fill="#5A6B80" text-anchor="middle">'
          f'Every project produces portfolio evidence: code, documentation and a written engineering decision record.</text>')
    return save("fde_project_progression_map.svg", s)

# ============================================================ COVER BANNER
def banner():
    W, H = 2200, 340
    s = svg_header(W, H)
    s += f'<rect width="{W}" height="{H}" fill="{NAVY}"/>'
    s += f'<path d="M 0 {H} L 520 0 L 760 0 L 240 {H} Z" fill="{NAVY2}" opacity="0.55"/>'
    s += f'<path d="M 420 {H} L 940 0 L 1180 0 L 660 {H} Z" fill="{TEAL}" opacity="0.38"/>'
    s += f'<path d="M 900 {H} L 1420 0 L 1500 0 L 980 {H} Z" fill="{GOLD}" opacity="0.28"/>'
    s += f'<rect x="90" y="150" width="110" height="7" fill="{GOLD}"/>'
    s += f'<text x="90" y="118" font-size="30" fill="{GOLD}" letter-spacing="10" font-weight="bold">MASTER CURRICULUM ARCHITECTURE</text>'
    s += f'<text x="90" y="196" font-size="72" font-weight="bold" fill="#FFFFFF">Forward Deployed Engineer</text>'
    s += f'<text x="90" y="248" font-size="34" fill="#C9D7EA">Entry-Level to Job-Ready Programme</text>'
    s += f'<text x="90" y="296" font-size="22" fill="#8FA5C4">18 Schools · 42 Courses · 109 Modules · 288 Chapters · 988 Lessons · 1,130 Guided Hours</text>'
    return save("cover_banner.svg", s)

# ============================================================ WEEK ALLOCATION
def alloc_weeks():
    hours_per_week = SK["programme"]["total_hours"] / SK["programme"]["total_weeks"]
    wk = 1
    for st in STAGES:
        st["_w1"] = wk
        st["_w2"] = wk + round(st["hours"] / hours_per_week) - 1
        wk = st["_w2"] + 1

alloc_weeks()
fig_prereq()
fig_competency()
fig_progression()
fig_projects()
banner()
print("all SVGs generated")
