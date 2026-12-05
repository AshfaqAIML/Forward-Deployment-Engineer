#!/usr/bin/env python3
"""Generate the two master-curriculum SVG diagrams (v1.0) plus PNG renders.

D1: FDE programme architecture map - 18 school cards in 6 stage columns.
D2: ID scheme anatomy - the seven levels with the worked A1 example chain.

Design: charts-skill universal rules (zero overlap via computed layout, low-saturation
navy/teal palette matching the deliverable family, 2 fonts, generous whitespace).
"""
import json, os, html

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = "/home/z/my-project/download/diagrams_v1"
os.makedirs(OUT, exist_ok=True)

DATA = json.load(open(os.path.join(HERE, "curriculum_v1.json"), encoding="utf-8"))
SCHOOLS = DATA["schools"]

NAVY = "#1F3864"; NAVY2 = "#2C4A7C"; TEAL = "#0E7C7B"; TEAL_L = "#6FB5B4"
TINT = "#E8F1F5"; TINT2 = "#F5FAFA"; INK = "#1F2A3A"; GRAY = "#5A6B80"
FONT = "Calibri, 'DejaVu Sans', 'Noto Sans', Arial, sans-serif"


def esc(s):
    return html.escape(str(s), quote=True)


def wrap(text, maxchars):
    words, lines, cur = text.split(), [], ""
    for w in words:
        if len(cur) + len(w) + 1 <= maxchars:
            cur = (cur + " " + w).strip()
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines[:3]


def d1_map():
    stages = []
    for st in ["Orientation", "Beginner", "Core", "Intermediate", "Advanced", "Job readiness"]:
        ss = [s for s in SCHOOLS if s["stage"] == st]
        lo = sum(c["hours_lo"] for s in ss for c in s["courses"])
        hi = sum(c["hours_hi"] for s in ss for c in s["courses"])
        stages.append((st, ss, lo, hi))

    W = 1760
    ML, MR, GAP = 44, 44, 18
    COLW = (W - ML - MR - GAP * (len(stages) - 1)) / len(stages)
    CARD_H, CARD_GAP = 158, 22
    MAXCARDS = max(len(s[1]) for s in stages)
    H = 196 + 30 + MAXCARDS * CARD_H + (MAXCARDS - 1) * CARD_GAP + 74

    p = []
    p.append(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="{FONT}">')
    p.append(f'<rect width="{W}" height="{H}" fill="#FFFFFF"/>')
    # title band
    p.append(f'<rect x="0" y="0" width="{W}" height="118" fill="{NAVY}"/>')
    p.append(f'<text x="{ML}" y="52" font-size="27" font-weight="bold" fill="#FFFFFF">Forward Deployed Engineer - Entry-Level to Job-Ready Programme</text>')
    p.append(f'<text x="{ML}" y="84" font-size="15" fill="#C7D5E2">Master Curriculum v1.0 - programme architecture: 18 schools, 61 courses, 299 modules, 598 chapters, 1,353 lessons</text>')
    p.append(f'<text x="{ML}" y="104" font-size="12.5" fill="#8FA3B8">Stages run left to right; every school card lists its courses. Estimated study hours: 1,063 - 1,827 (45-75 min per lesson; project lessons longer).</text>')

    x = ML
    y0 = 150
    for si, (st, ss, lo, hi) in enumerate(stages):
        # stage header
        p.append(f'<rect x="{x}" y="{y0}" width="{COLW}" height="34" rx="6" fill="{TINT}" stroke="{NAVY}" stroke-width="1"/>')
        p.append(f'<text x="{x + 12}" y="{y0 + 22}" font-size="14.5" font-weight="bold" fill="{NAVY}">{esc(st)}</text>')
        p.append(f'<text x="{x + COLW - 12}" y="{y0 + 22}" font-size="12" fill="{TEAL}" text-anchor="end">{lo:.0f}-{hi:.0f} h</text>')
        y = y0 + 34 + 16
        for s in ss:
            cs = s["courses"]
            n_m = sum(len(c["modules"]) for c in cs)
            n_l = sum(len(ch["lessons"]) for c in cs for m in c["modules"] for ch in m["chapters"])
            clo = sum(c["hours_lo"] for c in cs)
            chi = sum(c["hours_hi"] for c in cs)
            codes = " ".join(c["code"] for c in cs)
            p.append(f'<rect x="{x}" y="{y}" width="{COLW}" height="{CARD_H}" rx="8" fill="{TINT2}" stroke="{NAVY2}" stroke-width="1.2"/>')
            p.append(f'<rect x="{x}" y="{y}" width="6" height="{CARD_H}" rx="3" fill="{TEAL}"/>')
            p.append(f'<rect x="{x + 16}" y="{y + 14}" width="36" height="36" rx="7" fill="{NAVY}"/>')
            p.append(f'<text x="{x + 34}" y="{y + 39}" font-size="20" font-weight="bold" fill="#FFFFFF" text-anchor="middle">{s["letter"]}</text>')
            ty = y + 24
            for ln in wrap(s["title"], 30):
                p.append(f'<text x="{x + 64}" y="{ty}" font-size="13.5" font-weight="bold" fill="{INK}">{esc(ln)}</text>')
                ty += 18
            p.append(f'<text x="{x + 64}" y="{y + CARD_H - 40}" font-size="11.5" fill="{GRAY}">{len(cs)} courses: {esc(codes)}</text>')
            p.append(f'<text x="{x + 64}" y="{y + CARD_H - 22}" font-size="11.5" fill="{GRAY}">{n_m} modules, {n_l} lessons</text>')
            p.append(f'<text x="{x + COLW - 12}" y="{y + CARD_H - 12}" font-size="12" font-weight="bold" fill="{TEAL}" text-anchor="end">{clo:.0f}-{chi:.0f} h</text>')
            y += CARD_H + CARD_GAP
        # arrow to next stage
        if si < len(stages) - 1:
            ax = x + COLW + GAP / 2
            ay = y0 + 17
            p.append(f'<path d="M {ax - 5} {ay - 5} L {ax + 5} {ay} L {ax - 5} {ay + 5} Z" fill="{TEAL_L}"/>')
        x += COLW + GAP

    fy = H - 34
    p.append(f'<line x1="{ML}" y1="{fy - 18}" x2="{W - MR}" y2="{fy - 18}" stroke="{TINT}" stroke-width="2"/>')
    p.append(f'<text x="{ML}" y="{fy}" font-size="12" fill="{GRAY}">ID convention: [Course]-M[NN] = module, [Course]-C[NN] = chapter (numbered continuously within the course), [Course]-C[NN]-L[NN] = lesson. Example chain: A1-M01, A1-C01, A1-C01-L01.</text>')
    p.append(f'<text x="{W - MR}" y="{fy}" font-size="12" fill="{GRAY}" text-anchor="end">Master Curriculum v1.0 - 6 December 2026 - corrected per the quality audit of 4 December 2026</text>')
    p.append('</svg>')
    return "\n".join(p)


def d2_ids():
    levels = [
        ("PROGRAMME", "The complete learning system", "Forward Deployed Engineer - Entry-Level to Job-Ready Programme", NAVY),
        ("SCHOOL", "A major learning domain", "School A - Introduction to Forward Deployed Engineering", NAVY2),
        ("COURSE", "A complete subject", "Course A1 - Foundations of Forward Deployed Engineering", NAVY2),
        ("MODULE", "A major topic within a course", "Module A1-M01 - Understanding FDE", TEAL),
        ("CHAPTER", "A focused learning unit", "Chapter A1-C01 - Introduction to FDE", TEAL),
        ("LESSON", "An individual teaching unit", "Lesson A1-C01-L01 - What Is a Forward Deployed Engineer?", TEAL),
        ("SUBTOPICS", "Topics inside each lesson (lesson template field 4)", "The twelve syllabus points of the worked example, unchanged", TEAL_L),
    ]
    W, RH, PADX, PADY = 1080, 92, 56, 170
    H = PADY + len(levels) * RH + (len(levels) - 1) * 10 + 96
    p = []
    p.append(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="{FONT}">')
    p.append(f'<rect width="{W}" height="{H}" fill="#FFFFFF"/>')
    p.append(f'<rect x="0" y="0" width="{W}" height="118" fill="{NAVY}"/>')
    p.append(f'<text x="{PADX}" y="52" font-size="24" font-weight="bold" fill="#FFFFFF">The Seven Levels and the Identification Code Scheme</text>')
    p.append(f'<text x="{PADX}" y="82" font-size="14" fill="#C7D5E2">Master Curriculum v1.0 - unified convention (quality-audit correction C-01): one scheme, applied to all 299 modules, 598 chapters and 1,353 lessons</text>')
    y = PADY
    for i, (name, desc, example, color) in enumerate(levels):
        p.append(f'<rect x="{PADX}" y="{y}" width="{W - 2 * PADX}" height="{RH - 14}" rx="8" fill="{TINT2}" stroke="{color}" stroke-width="1.4"/>')
        p.append(f'<rect x="{PADX}" y="{y}" width="150" height="{RH - 14}" rx="8" fill="{color}"/>')
        p.append(f'<text x="{PADX + 75}" y="{y + (RH - 14) / 2 + 5}" font-size="15" font-weight="bold" fill="#FFFFFF" text-anchor="middle">{name}</text>')
        p.append(f'<text x="{PADX + 175}" y="{y + 30}" font-size="13.5" fill="{GRAY}">{esc(desc)}</text>')
        p.append(f'<text x="{PADX + 175}" y="{y + 54}" font-size="13.5" font-weight="bold" fill="{INK}">{esc(example)}</text>')
        if i < len(levels) - 1:
            cx = PADX + 75
            ay = y + RH - 14
            p.append(f'<path d="M {cx - 5} {ay + 2} L {cx} {ay + 10} L {cx + 5} {ay + 2} Z" fill="{TEAL_L}"/>')
        y += RH
    y += 6
    p.append(f'<rect x="{PADX}" y="{y}" width="{W - 2 * PADX}" height="66" rx="8" fill="{TINT}" stroke="{NAVY}" stroke-width="1"/>')
    p.append(f'<text x="{PADX + 16}" y="{y + 26}" font-size="13.5" font-weight="bold" fill="{NAVY}">ID grammar</text>')
    p.append(f'<text x="{PADX + 16}" y="{y + 44}" font-size="12" fill="{INK}">[Course]-M[NN] modules (A1-M01)   |   [Course]-C[NN] chapters, numbered continuously within each course (A1-C01)   |   [Course]-C[NN]-L[NN] lessons (A1-C01-L01)</text>')
    p.append(f'<text x="{PADX + 16}" y="{y + 60}" font-size="12" fill="{INK}">IDs are unique, immutable and never reused; retired content keeps its ID reserved.</text>')
    p.append('</svg>')
    return "\n".join(p)


if __name__ == "__main__":
    for name, svg in [("FDE_Programme_Architecture_Map_v1.0", d1_map()),
                      ("FDE_ID_Scheme_Anatomy_v1.0", d2_ids())]:
        path = os.path.join(OUT, name + ".svg")
        with open(path, "w", encoding="utf-8") as f:
            f.write(svg)
        print("wrote", path)
        try:
            import cairosvg
            png = path[:-4] + ".png"
            cairosvg.svg2png(url=path, write_to=png, scale=2.0)
            print("  png:", png)
        except Exception as e:
            print("  png render failed:", e)
