"""Generate the five architecture diagrams as hand-laid SVG - print-first sizing.

All diagrams target an 820px-wide canvas so that labels remain >= 6pt when the
figure is printed full-width on A4 portrait (Word content width ~6.1in).

  D1 programme architecture  - 2-column grid of 18 school cards with stage bands
  D2 prerequisite map        - vertical spine, adjacent arrows + requires-pills
  D3 project ladder         - 2-column grid of 18 project cards
  D4 assessment framework   - 5 level cards, phased vertical
  D5 id scheme anatomy      - 5 code chips with callouts
"""

import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from meta import ASSESSMENT_LEVELS
from s01 import S1
from s02 import S2
from s03 import S3
from s04 import S4
from s05 import S5
from s06 import S6
from s07 import S7
from s08 import S8
from s09 import S9
from s10 import S10
from s11 import S11
from s12 import S12
from s13 import S13
from s14 import S14
from s15 import S15
from s16 import S16
from s17 import S17
from s18 import S18
from model import hours_school, chapters_school

SCHOOLS = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18]
BY_NUM = {s["num"]: s for s in SCHOOLS}
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "download", "diagrams")
os.makedirs(OUT, exist_ok=True)

W = 820  # standard print canvas width
NAVY = "#0B1C2C"
NAVY2 = "#14324F"
NAVY3 = "#1B4163"
NAVY4 = "#225076"
TEAL = "#3D8374"
TEAL_SOFT = "#529286"
TEAL_TINT = "#E7F0ED"
INK = "#16283A"
GRAY = "#5A6B77"
LINE = "#5F7A8C"
CARD_BG = "#FFFFFF"
CARD_EDGE = "#C9D8DC"
STAGE_HEADERS = [NAVY, NAVY2, NAVY3, NAVY4]
STAGE_BANDS = ["#EDF2F5", "#E6EDF2", "#DFE9EE", "#D8E5EB"]
FONT = "Segoe UI, DejaVu Sans, Arial, sans-serif"
MONO = "Consolas, DejaVu Sans Mono, monospace"


def school_stage(num):
    return 1 if num <= 6 else 2 if num <= 12 else 3 if num <= 17 else 4


def stage_of(s):
    return school_stage(s["num"])


def wrap(text, width):
    words = text.split()
    lines, cur = [], ""
    for w in words:
        if len(cur) + len(w) + (1 if cur else 0) <= width:
            cur = (cur + " " + w).strip()
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def fmt(h):
    return f"{h:g}"


def svg_open(w, h):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" '
            f'viewBox="0 0 {w} {h}">\n'
            f'<rect width="{w}" height="{h}" fill="#FFFFFF"/>\n')


def title_block(title, subtitle, y0=0):
    parts = [f'<text x="{W/2:.0f}" y="{y0+34}" text-anchor="middle" font-family="{FONT}" '
             f'font-size="21" font-weight="700" fill="{NAVY}">{esc(title)}</text>']
    if subtitle:
        parts.append(f'<text x="{W/2:.0f}" y="{y0+56}" text-anchor="middle" font-family="{FONT}" '
                     f'font-size="12" fill="{GRAY}">{esc(subtitle)}</text>')
    return "\n".join(parts) + "\n"


def save(name, content):
    path = os.path.join(OUT, name)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"  {name}: {os.path.getsize(path)/1024:.1f} KB")


STAGE_SUMMARY = {}
for s in SCHOOLS:
    st = stage_of(s)
    d = STAGE_SUMMARY.setdefault(st, {"hours": 0.0, "chapters": 0, "schools": 0})
    d["hours"] += hours_school(s)
    d["chapters"] += len(chapters_school(s))
    d["schools"] += 1

STAGE_LONG = ["Absolute Beginner Foundations", "Core Software and Data Engineering",
              "AI Application Engineering and Deployment",
              "Customer-Facing Engineering and Production Projects"]


# ===========================================================================
# D1 - Programme architecture: stage bands + 2-column school card grid
# ===========================================================================

def make_d1():
    m = 30
    cw = (W - 2 * m - 16) / 2  # two columns
    ch_ = 86
    cv = [svg_open(W, 200)]
    cv.append(title_block(
        "Programme Architecture: Four Stages, Eighteen Schools",
        "Forward Deployed Engineer - Entry-Level to Job-Ready Learning Programme.  "
        f"{fmt(sum(hours_school(s) for s in SCHOOLS))} learning hours, "
        f"{sum(len(chapters_school(s)) for s in SCHOOLS)} chapters, "
        f"{sum(len(c['lessons']) for s in SCHOOLS for c in chapters_school(s))} lessons."))
    y = 76
    x_left, x_right = m, m + cw + 16
    for st in (1, 2, 3, 4):
        schools = [s for s in SCHOOLS if stage_of(s) == st]
        # stage header band
        cv.append(f'<rect x="{m}" y="{y}" width="{W-2*m}" height="30" rx="5" fill="{STAGE_HEADERS[st-1]}"/>')
        cv.append(f'<text x="{m+12}" y="{y+20}" font-family="{FONT}" font-size="13.5" font-weight="700" '
                  f'fill="#FFFFFF">STAGE {st} - {esc(STAGE_LONG[st-1])}</text>')
        info = f"S{['1-6','7-12','13-17','18'][st-1]}   {STAGE_SUMMARY[st]['schools']} schools   {STAGE_SUMMARY[st]['chapters']} ch   {fmt(STAGE_SUMMARY[st]['hours'])} h"
        cv.append(f'<text x="{W-m-12}" y="{y+20}" text-anchor="end" font-family="{FONT}" font-size="12" fill="#D7E3E0">{esc(info)}</text>')
        y += 38
        rows = (len(schools) + 1) // 2
        for i, s in enumerate(schools):
            row, col = i // 2, i % 2
            x = x_left if col == 0 else x_right
            yy = y + row * (ch_ + 9)
            cv.append(f'<rect x="{x}" y="{yy}" width="{cw}" height="{ch_}" rx="7" fill="{CARD_BG}" '
                      f'stroke="{CARD_EDGE}" stroke-width="1.2"/>')
            cv.append(f'<rect x="{x}" y="{yy}" width="5" height="{ch_}" rx="2.5" fill="{TEAL_SOFT}"/>')
            # badge + hours
            cv.append(f'<rect x="{x+12}" y="{yy+9}" width="40" height="18" rx="9" fill="{TEAL_TINT}"/>')
            cv.append(f'<text x="{x+32}" y="{yy+22}" text-anchor="middle" font-family="{FONT}" font-size="11.5" '
                      f'font-weight="700" fill="{TEAL}">S{s["num"]}</text>')
            nco = len(s["courses"])
            nch = len(chapters_school(s))
            cv.append(f'<text x="{x+cw-10}" y="{yy+22}" text-anchor="end" font-family="{FONT}" font-size="11.5" '
                      f'fill="{GRAY}">{fmt(hours_school(s))} h  ·  {nco} courses  ·  {nch} ch</text>')
            lines = wrap(s["name"], 46)[:2]
            ny = yy + 42
            for ln in lines:
                cv.append(f'<text x="{x+12}" y="{ny}" font-family="{FONT}" font-size="12.5" font-weight="600" '
                          f'fill="{INK}">{esc(ln)}</text>')
                ny += 16
            # skill keywords line, truncated to card width
            skills = " · ".join(s["skills"][:4])
            if len(skills) > 64:
                skills = skills[:61].rstrip(" ,·") + "..."
            cv.append(f'<text x="{x+12}" y="{yy+ch_-8}" font-family="{FONT}" font-size="10.5" '
                      f'fill="{GRAY}">{esc(skills)}</text>')
        y += rows * (ch_ + 9) + 12
    H = y + 6
    cv[0] = svg_open(W, H)
    cv.append("</svg>\n")
    save("D1_programme_architecture.svg", "".join(cv))


# ===========================================================================
# D2 - Prerequisite dependency map: vertical spine
# ===========================================================================

def make_d2():
    m = 26
    node_w = W - 2 * m
    node_h = 38
    cv = [svg_open(W, 2200)]
    cv.append(title_block(
        "Prerequisite Dependency Map",
        "Study order runs top to bottom; arrows mark consecutive prerequisites, 'needs' pills list earlier ones."))
    y = 78
    # precompute: prereqs that are NOT the immediately preceding school number
    drawn = {s["num"]: [] for s in SCHOOLS}  # p -> list of targets drawn as arrows
    pills = {s["num"]: [] for s in SCHOOLS}
    for s in SCHOOLS:
        for p in s["prereqs"]:
            if p == s["num"] - 1:
                drawn[p].append(s["num"])
            else:
                pills[s["num"]].append(p)
    node_y = {}
    for st in (1, 2, 3, 4):
        schools = [s for s in SCHOOLS if stage_of(s) == st]
        inner_h = len(schools) * node_h + (len(schools) - 1) * 9
        # stage card
        cv.append(f'<rect x="{m-6}" y="{y}" width="{node_w+12}" height="{inner_h+42}" rx="9" '
                  f'fill="{STAGE_BANDS[st-1]}" stroke="none"/>')
        cv.append(f'<text x="{m+10}" y="{y+24}" font-family="{FONT}" font-size="13" font-weight="700" '
                  f'fill="{STAGE_HEADERS[st-1]}">STAGE {st} - {esc(STAGE_LONG[st-1].upper())}</text>')
        cv.append(f'<text x="{m+node_w-2}" y="{y+24}" text-anchor="end" font-family="{FONT}" font-size="12" '
                  f'fill="{STAGE_HEADERS[st-1]}">{fmt(STAGE_SUMMARY[st]["hours"])} h</text>')
        ny = y + 40
        for s in schools:
            node_y[s["num"]] = ny
            x = m
            cv.append(f'<rect x="{x}" y="{ny}" width="{node_w}" height="{node_h}" rx="6" fill="{CARD_BG}" '
                      f'stroke="{CARD_EDGE}" stroke-width="1.2"/>')
            cv.append(f'<rect x="{x}" y="{ny}" width="5" height="{node_h}" rx="2.5" fill="{TEAL_SOFT}"/>')
            cv.append(f'<text x="{x+14}" y="{ny+24}" font-family="{FONT}" font-size="12.5" font-weight="700" '
                      f'fill="{TEAL}">S{s["num"]}</text>')
            name = s["name"]
            if len(name) > 64:
                name = name[:61].rstrip(" ,") + "..."
            cv.append(f'<text x="{x+46}" y="{ny+24}" font-family="{FONT}" font-size="12" '
                      f'font-weight="600" fill="{INK}">{esc(name)}</text>')
            right = ""
            if pills[s["num"]]:
                right += "needs " + ", ".join(f"S{p}" for p in pills[s["num"]]) + "   "
            right += f"{fmt(hours_school(s))} h"
            cv.append(f'<text x="{x+node_w-12}" y="{ny+24}" text-anchor="end" font-family="{FONT}" '
                      f'font-size="11.5" fill="{GRAY}">{esc(right)}</text>')
            ny += node_h + 9
        y = ny + 8
    # arrows between consecutive schools (right side of spine)
    ax = m + node_w + 12
    for p, targets in drawn.items():
        for t in targets:
            if t not in node_y:
                continue
            y1 = node_y[p] + node_h
            y2 = node_y[t]
            cv.append(f'<line x1="{ax}" y1="{y1-2}" x2="{ax}" y2="{y2-2}" stroke="{LINE}" stroke-width="2.6"/>')
            cv.append(f'<path d="M {ax} {y2+2} L {ax-6} {y2-9} L {ax+6} {y2-9} Z" fill="{LINE}"/>')
    # legend
    ly = y + 6
    cv.append(f'<rect x="{m}" y="{ly}" width="{node_w}" height="30" rx="5" fill="#F4F8F7"/>')
    cv.append(f'<line x1="{m+12}" y1="{ly+15}" x2="{m+38}" y2="{ly+15}" stroke="{LINE}" stroke-width="1.9"/>')
    cv.append(f'<path d="M {m+46} {ly+15} L {m+36} {ly+10} L {m+36} {ly+20} Z" fill="{LINE}"/>')
    cv.append(f'<text x="{m+52}" y="{ly+19}" font-family="{FONT}" font-size="11.5" fill="{GRAY}">consecutive-school prerequisite</text>')
    cv.append(f'<text x="{m+300}" y="{ly+19}" font-family="{FONT}" font-size="11.5" fill="{TEAL}" '
              f'font-weight="600">needs S#</text>')
    cv.append(f'<text x="{m+362}" y="{ly+19}" font-family="{FONT}" font-size="11.5" fill="{GRAY}">earlier-school prerequisites - full table follows this figure</text>')
    H = ly + 42
    cv[0] = svg_open(W, H)
    cv.append("</svg>\n")
    save("D2_prerequisite_map.svg", "".join(cv))


# ===========================================================================
# D3 - Project progression: 2-column grid of 18 project cards
# ===========================================================================

def make_d3():
    m = 26
    cw = (W - 2 * m - 14) / 2
    ch_ = 82
    cv = [svg_open(W, 1400)]
    cv.append(title_block(
        "Project Progression: From First Repository to Deployed Capstone",
        "One flagship project per school; every project commits to the portfolio and is reused by later schools."))
    y = 74
    x_left, x_right = m, m + cw + 14
    for idx, s in enumerate(SCHOOLS):
        row, col = idx // 2, idx % 2
        x = x_left if col == 0 else x_right
        yy = y + row * (ch_ + 8)
        st = stage_of(s)
        cv.append(f'<rect x="{x}" y="{yy}" width="{cw}" height="{ch_}" rx="7" fill="{CARD_BG}" '
                  f'stroke="{CARD_EDGE}" stroke-width="1.2"/>')
        cv.append(f'<rect x="{x}" y="{yy}" width="7" height="{ch_}" rx="3.5" fill="{STAGE_HEADERS[st-1]}"/>')
        cv.append(f'<rect x="{x+16}" y="{yy+9}" width="36" height="17" rx="8" fill="{STAGE_HEADERS[st-1]}"/>')
        cv.append(f'<text x="{x+34}" y="{yy+21}" text-anchor="middle" font-family="{FONT}" font-size="10.5" '
                  f'font-weight="700" fill="#FFFFFF">P{s["num"]}</text>')
        cv.append(f'<text x="{x+58}" y="{yy+21}" font-family="{FONT}" font-size="11.5" font-weight="700" '
                  f'fill="{TEAL}">S{s["num"]}</text>')
        cv.append(f'<text x="{x+90}" y="{yy+21}" font-family="{FONT}" font-size="11" fill="{GRAY}">Stage {st}</text>')
        cv.append(f'<text x="{x+cw-10}" y="{yy+21}" text-anchor="end" font-family="{FONT}" font-size="11" '
                  f'fill="{GRAY}">{fmt(hours_school(s))} h school</text>')
        lines = wrap(s["project"]["name"], 47)[:2]
        cv.append(f'<text x="{x+16}" y="{yy+41}" font-family="{FONT}" font-size="12.5" font-weight="700" '
                  f'fill="{INK}">{esc(lines[0])}</text>')
        if len(lines) > 1:
            cv.append(f'<text x="{x+16}" y="{yy+57}" font-family="{FONT}" font-size="12.5" font-weight="700" '
                      f'fill="{INK}">{esc(lines[1])}</text>')
        what = s["project"]["what"].split(". ")[0].rstrip(".")
        wl = wrap(what, 66)
        if len(wl) > 1:
            wl = [wl[0][:63].rstrip(" ,;") + "..."]
        cv.append(f'<text x="{x+16}" y="{yy+ch_-9}" font-family="{FONT}" font-size="10.5" fill="{GRAY}">{esc(wl[0])}</text>')
    rows = (len(SCHOOLS) + 1) // 2
    y += rows * (ch_ + 8)
    cv.append(f'<rect x="{m}" y="{y+2}" width="{W-2*m}" height="28" rx="5" fill="#F4F8F7"/>')
    lx = m + 12
    for st in (1, 2, 3, 4):
        cv.append(f'<rect x="{lx}" y="{y+9}" width="12" height="11" rx="2" fill="{STAGE_HEADERS[st-1]}"/>')
        cv.append(f'<text x="{lx+17}" y="{y+19}" font-family="{FONT}" font-size="11" fill="{GRAY}">Stage {st}</text>')
        lx += 76
    cv.append(f'<text x="{W/2+90:.0f}" y="{y+19}" font-family="{FONT}" font-size="11" fill="{GRAY}">'
              'P1 to P18 build one cumulative portfolio repository</text>')
    H = y + 40
    cv[0] = svg_open(W, H)
    cv.append("</svg>\n")
    save("D3_project_ladder.svg", "".join(cv))


# ===========================================================================
# D4 - Assessment framework: phased vertical, 5 levels
# ===========================================================================

def make_d4():
    m = 28
    cv = [svg_open(W, 1500)]
    cv.append(title_block(
        "Assessment Framework: Five Levels of Evidence",
        "Every level produces an artifact measured against a published rubric.  Pass bar: Meets on every rubric row."))
    y = 74
    for i, lvl in enumerate(ASSESSMENT_LEVELS):
        form_lines = wrap(lvl["form"], 88)[:3]
        rub_lines = wrap("Rubric: " + lvl["rubric"], 92)[:3]
        h = 34 + len(form_lines) * 17 + 8 + len(rub_lines) * 15 + 14
        cv.append(f'<rect x="{m}" y="{y}" width="{W-2*m}" height="{h}" rx="8" fill="{CARD_BG}" '
                  f'stroke="{CARD_EDGE}" stroke-width="1.2"/>')
        cv.append(f'<rect x="{m}" y="{y}" width="8" height="{h}" rx="4" fill="{STAGE_HEADERS[min(i, 3)]}"/>')
        sw = max(110, int(len(lvl["scope"]) * 6.2) + 22)
        cv.append(f'<rect x="{W-m-sw}" y="{y+11}" width="{sw}" height="20" rx="10" fill="{TEAL_TINT}"/>')
        cv.append(f'<text x="{W-m-sw/2:.0f}" y="{y+25}" text-anchor="middle" font-family="{FONT}" font-size="10.5" '
                  f'font-weight="700" fill="{TEAL}">{esc(lvl["scope"])}</text>')
        cv.append(f'<text x="{m+18}" y="{y+27}" font-family="{FONT}" font-size="14" font-weight="700" '
                  f'fill="{NAVY2}">Level {i+1} - {esc(lvl["name"])}</text>')
        ty = y + 46
        for ln in form_lines:
            cv.append(f'<text x="{m+18}" y="{ty}" font-family="{FONT}" font-size="11.5" fill="{INK}">{esc(ln)}</text>')
            ty += 17
        ty += 4
        for ln in rub_lines:
            cv.append(f'<text x="{m+18}" y="{ty}" font-family="{FONT}" font-size="10.5" fill="{GRAY}">{esc(ln)}</text>')
            ty += 15
        if i < len(ASSESSMENT_LEVELS) - 1:
            cv.append(f'<path d="M {W/2} {y+h} L {W/2} {y+h+10}" stroke="{LINE}" stroke-width="1.8"/>')
            cv.append(f'<path d="M {W/2} {y+h+16} L {W/2-5} {y+h+8} L {W/2+5} {y+h+8} Z" fill="{LINE}"/>')
        y += h + 26
    cv.append(f'<rect x="{m}" y="{y-18}" width="{W-2*m}" height="46" rx="6" fill="{TEAL_TINT}"/>')
    cv.append(f'<text x="{W/2}" y="{y}" text-anchor="middle" font-family="{FONT}" font-size="11.5" fill="{NAVY2}">'
              'Four-point scale everywhere: Not yet - Developing - Meets (pass bar) - Exceeds.</text>')
    cv.append(f'<text x="{W/2}" y="{y+18}" text-anchor="middle" font-family="{FONT}" font-size="11.5" fill="{NAVY2}">'
              'Knowledge tests are closed-book and closed-AI; builds may use AI with written explanation.</text>')
    H = y + 40
    cv[0] = svg_open(W, H)
    cv.append("</svg>\n")
    save("D4_assessment_framework.svg", "".join(cv))


# ===========================================================================
# D5 - Identification code anatomy
# ===========================================================================

def make_d5():
    m = 24
    cv = [svg_open(W, 470)]
    cv.append(title_block(
        "How Curriculum Codes Decompose",
        "Every content unit carries one hierarchical identification code, used in this document and the workbook."))
    segs = [
        ("S15", "School", "The top unit. 18 schools across 4 stages.", STAGE_HEADERS[0]),
        ("C1", "Course", "A skill block ending in an assessment.", STAGE_HEADERS[1]),
        ("M3", "Module", "Themed chapter group; the hour-budget unit.", STAGE_HEADERS[2]),
        ("Ch2", "Chapter", "A 2-4 hour study unit of 3-4 lessons.", STAGE_HEADERS[3]),
        ("L1", "Lesson", "One focused session: concept, example, practice.", TEAL),
    ]
    seg_w = 128
    gap = (W - 2 * m - 5 * seg_w) / 4
    y = 96
    for i, (code, name, desc, color) in enumerate(segs):
        x = m + i * (seg_w + gap)
        cv.append(f'<rect x="{x}" y="{y}" width="{seg_w}" height="52" rx="8" fill="{color}"/>')
        cv.append(f'<text x="{x+seg_w/2:.0f}" y="{y+33}" text-anchor="middle" font-family="{MONO}" font-size="22" '
                  f'font-weight="700" fill="#FFFFFF">{esc(code)}</text>')
        cv.append(f'<line x1="{x+seg_w/2:.0f}" y1="{y+52}" x2="{x+seg_w/2:.0f}" y2="{y+84}" stroke="{LINE}" stroke-width="1.5"/>')
        cv.append(f'<rect x="{x-6}" y="{y+84}" width="{seg_w+12}" height="24" rx="12" fill="{TEAL_TINT}"/>')
        cv.append(f'<text x="{x+seg_w/2:.0f}" y="{y+100}" text-anchor="middle" font-family="{FONT}" font-size="12.5" '
                  f'font-weight="700" fill="{TEAL}">{esc(name)}</text>')
        dlines = wrap(desc, 23)[:3]
        dy = y + 130
        for dl in dlines:
            cv.append(f'<text x="{x+seg_w/2:.0f}" y="{dy}" text-anchor="middle" font-family="{FONT}" font-size="10.5" '
                      f'fill="{GRAY}">{esc(dl)}</text>')
            dy += 14
    for i in range(1, 5):
        x = m + i * (seg_w + gap) - gap / 2
        cv.append(f'<text x="{x:.0f}" y="{y+33}" text-anchor="middle" font-family="{MONO}" font-size="22" '
                  f'font-weight="700" fill="{GRAY}">-</text>')
    ey = 288
    cv.append(f'<rect x="{m}" y="{ey}" width="{W-2*m}" height="56" rx="7" fill="#F4F8F7"/>')
    cv.append(f'<text x="{W/2}" y="{ey+23}" text-anchor="middle" font-family="{FONT}" font-size="12.5" '
              f'font-weight="700" fill="{NAVY2}">Reading the code:  S15-C1-M3-Ch2-L1</text>')
    cv.append(f'<text x="{W/2}" y="{ey+42}" text-anchor="middle" font-family="{FONT}" font-size="11" fill="{GRAY}">'
              'School 15 - Retrieval-Augmented Generation Systems, Course 1, Module 3, Chapter 2 (Hybrid Search), Lesson 1</text>')
    H = ey + 70
    cv[0] = svg_open(W, H)
    cv.append("</svg>\n")
    save("D5_id_scheme.svg", "".join(cv))


if __name__ == "__main__":
    print("Generating print-sized SVG diagrams into", OUT)
    make_d1()
    make_d2()
    make_d3()
    make_d4()
    make_d5()
    print("Done.")
