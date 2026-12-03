#!/usr/bin/env python3
"""Course 1 (lit1) Module 6 Chapter 4 figures — 'Protecting Personal
Information'. WM-1 house style. Figures:
  fig1  The privacy ladder: public -> personal -> sensitive, with
        examples at each rung and the audience mistake marked.
  fig2  The sharing checklist: who needs it, where it goes, forever? —
        and the settings sweep.
Arithmetic in scripts/lit1_m6_math_check.py (ladder, reuse)."""
import json
import os

import matplotlib.font_manager as fm
fm.fontManager.addfont('/usr/share/fonts/truetype/chinese/NotoSansSC-Regular.ttf')
fm.fontManager.addfont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch

plt.rcParams['font.sans-serif'] = ['Noto Sans SC', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

TEAL = "#15857A"
ORANGE = "#FF6A3B"
RED = "#C0392B"
INK = "#1A2B32"
MUTED = "#6B7480"
CREAM = "#F4F1E9"
WHITE = "#FFFFFF"

OUT = "/home/z/my-project/scripts/assets"
manifest = {}

def save(fig, name):
    path = os.path.join(OUT, name)
    fig.savefig(path, facecolor=CREAM)
    plt.close(fig)
    from PIL import Image
    w, h = Image.open(path).size
    manifest[name] = [w, h]
    print(f"{name}: {w}x{h}px")

def box(ax, x, y, w, h, border=TEAL, fill=WHITE, lw=2.2):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.5,rounding_size=1.2",
                 linewidth=lw, edgecolor=border, facecolor=fill, mutation_aspect=1))

# ---------------- Figure 1: the privacy ladder ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The privacy ladder — what the family shares, sorted by rung",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

rungs = [
    ("PUBLIC", "fine for the town square: the recipes,", "the public notices, the hobby posts", TEAL, "#DDF0ED", 62),
    ("PERSONAL", "for the chosen audience only: the", "family photographs, the school, the address", ORANGE, "#FDE8DF", 40),
    ("SENSITIVE", "for nobody by default: the passwords,", "the ID numbers, the medical, the finances", RED, "#FDE8DF", 18),
]
for t, l1, l2, c, fl, y in rungs:
    box(ax, 4, y, 92, 18, border=c, fill=fl)
    ax.text(9, y + 13, t, ha="left", va="center", fontsize=10.5, fontweight="bold", color=c)
    ax.text(9, y + 8, l1, ha="left", va="center", fontsize=9.0, color=INK)
    ax.text(9, y + 4, l2, ha="left", va="center", fontsize=9.0, color=INK)

ax.text(50, 12.5, "THE AUDIENCE MISTAKE: the profiles' default is the town square — every post spoken to EVERYONE",
        ha="center", va="center", fontsize=9.6, color=INK, fontweight="bold")
ax.text(50, 8.5, "unless the audience is set deliberately. The settings sweep (below) sets the doors; the ladder sorts the cargo.",
        ha="center", va="center", fontsize=9.0, color=MUTED)
save(fig, "lit1_m6_ch4_fig1_ladder.png")

# ---------------- Figure 2: the sharing checklist ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The sharing checklist — three questions before anything leaves the house",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

qs = [
    ("1. WHO NEEDS IT?", "the school needs the class; the", "bank needs the account — nobody needs the birthdate 'for fun'", TEAL, 4),
    ("2. WHERE DOES IT GO?", "the roof's privacy note says what", "it keeps and shares — read before the details travel", ORANGE, 35),
    ("3. FOREVER?", "the post deleted is the post COPIED —", "screenshots, shares, the archive: assume forever", RED, 66),
]
for t, l1, l2, c, x in qs:
    box(ax, x, 52, 29.5, 26, border=c, fill=WHITE)
    ax.text(x + 14.75, 70, t, ha="center", va="center", fontsize=9.4, fontweight="bold", color=c)
    ax.text(x + 14.75, 62, l1, ha="center", va="center", fontsize=7.8, color=INK)
    ax.text(x + 14.75, 56, l2, ha="center", va="center", fontsize=7.8, color=MUTED)

# the settings sweep
box(ax, 6, 26, 88, 22, border=TEAL, fill="#DDF0ED")
ax.text(50, 43, "THE SETTINGS SWEEP — the audience doors, set deliberately", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=INK)
ax.text(50, 38, "1) the profiles' audience set to the CHOSEN few (private by default, widened deliberately);",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 34.5, "2) the location sharing OFF (the photographs' hidden stamps too);",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 31, "3) the children's photographs: the family's rule spoken and kept (no faces to the public square);",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 27.5, "4) the old apps' permissions revoked (the torch app does not need the contacts).",
        ha="center", va="center", fontsize=9.0, color=INK)

box(ax, 6, 8, 88, 14, border=ORANGE, fill="#FDE8DF")
ax.text(50, 17.5, "THE BREACH MORNING", ha="center", va="center",
        fontsize=10, fontweight="bold", color=ORANGE)
ax.text(50, 13.5, "the 'your password appeared in a leak' notice — verified by BOOKMARK (never by the mail's link),",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 10, "then the key changed (the manager invents the new one), and every door that shared the key checked.",
        ha="center", va="center", fontsize=9.0, color=MUTED)
save(fig, "lit1_m6_ch4_fig2_checklist.png")

with open(os.path.join(OUT, "lit1_m6_ch4_figs.json"), "w") as f:
    json.dump(manifest, f)
print("manifest:", manifest)

from PIL import Image
for name in manifest:
    im = Image.open(os.path.join(OUT, name)).convert("L")
    h = im.histogram()
    nonwhite = 1 - h[255] / sum(h)
    dark = sum(h[:200]) / sum(h)
    print(f"{name}: size={im.size} non-white={nonwhite:.3f} dark-content={dark:.3f}")
    assert nonwhite > 0.3 and dark > 0.02, f"{name} looks blank!"
print("ALL FIGURES VERIFIED")
