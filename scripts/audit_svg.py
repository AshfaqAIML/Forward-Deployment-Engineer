#!/usr/bin/env python3
"""Geometric audit of curriculum SVGs: text must fit its container; images must not be blank."""
import os, re, sys
import xml.etree.ElementTree as ET

OUT = "/home/z/my-project/download/diagrams"
NS = {"s": "http://www.w3.org/2000/svg"}

def est_width(text, font_size):
    return len(text) * font_size * 0.55  # conservative average glyph width

def audit_svg(path, boxes):
    """boxes: list of (x, y, w, h) containers that texts must fit into if their anchor point is inside."""
    root = ET.parse(path).getroot()
    problems = []
    for t in root.iter("{http://www.w3.org/2000/svg}text"):
        txt = "".join(t.itertext()).strip()
        if not txt:
            continue
        x = float(t.get("x")); y = float(t.get("y"))
        fs = float(t.get("font-size", 14))
        anchor = t.get("text-anchor", "start")
        w = est_width(txt, fs)
        x1 = x - w if anchor == "end" else x - w / 2 if anchor == "middle" else x
        x2 = x1 + w
        # against viewBox
        vb = [float(v) for v in root.get("viewBox").split()]
        if x1 < -2 or x2 > vb[2] + 2:
            problems.append(f"OUT-OF-CANVAS: '{txt[:50]}' x1={x1:.0f} x2={x2:.0f} canvas={vb[2]}")
        # against containers
        for (bx, by, bw, bh) in boxes:
            if bx <= x <= bx + bw and by <= y <= by + bh:
                if x1 < bx - 2 or x2 > bx + bw + 2:
                    problems.append(f"OVERFLOW box({bx},{by},{bw},{bh}): '{txt[:50]}' x1={x1:.0f} x2={x2:.0f}")
    return problems

def boxes_for_prereq():
    B = []
    W = 216; H = 96
    rows = [(130, "ABCD"), (450, "EFG"), (770, "HIJK"), (990, "LMN"), (1300, "OPQR")]
    for y, codes in rows:
        if len(codes) == 4: xs = [36 + i * 266 for i in range(4)]
        else: xs = [103 + i * 266 for i in range(len(codes))]
        for x in xs: B.append((x, y, W, H))
    return B

def pixel_check(png):
    try:
        from PIL import Image
    except ImportError:
        return "PIL unavailable"
    im = Image.open(png).convert("L")
    px = list(im.getdata())
    nonwhite = sum(1 for p in px if p < 245) / len(px)
    return f"non-white ratio {nonwhite:.3f}"

figs = {
    "fde_prerequisite_dependency_map": boxes_for_prereq(),
    "fde_competency_map": [(258 + i * 70, 150, 70, 44 * 18) for i in range(12)],
    "fde_curriculum_progression_map": [],
    "fde_project_progression_map": [(90, 120 + i * 82, 1120 - 140, 68) for i in range(17)],
    "cover_banner": [],
}
fail = False
for name, boxes in figs.items():
    svg = os.path.join(OUT, name + ".svg")
    png = os.path.join(OUT, name + ".png")
    probs = audit_svg(svg, boxes)
    print(f"== {name}: {len(probs)} problem(s) == {pixel_check(png)}")
    for p in probs[:12]:
        print("   ", p)
    if probs: fail = True
sys.exit(1 if fail else 0)
