#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 1 figures — 'What Is the Internet?'.
WM-1 house style. Figures:
  fig1  A world of connected computers: many households with front
        desks, roads with sorting offices, no single owner — and a
        letter cut into numbered pieces, each finding its own way.
  fig2  A page's journey: the request letter out, the page's answer
        back in 100 numbered pieces, assembled in order at the window —
        with the half-load moment marked.
Arithmetic in scripts/lit1_m4_math_check.py (3,000 KB / 100 = 30 KB)."""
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

def box(ax, x, y, w, h, title, sub="", border=TEAL, fill=WHITE,
        title_color=INK, sub_color=MUTED, title_size=13, sub_size=10):
    ax.add_patch(FancyBboxPatch(
        (x, y), w, h, boxstyle="round,pad=0.55,rounding_size=2.0",
        linewidth=2.2, edgecolor=border, facecolor=fill, mutation_aspect=1))
    if sub:
        ax.text(x + w / 2, y + h * 0.66, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)
        ax.text(x + w / 2, y + h * 0.26, sub, ha="center", va="center",
                fontsize=sub_size, color=sub_color)
    else:
        ax.text(x + w / 2, y + h / 2, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)

# ---------------- Figure 1: a world of connected computers ----------------
fig = plt.figure(figsize=(9.6, 5.9), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The internet, drawn — many computers, one shared language, no single owner",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# households
houses = [("YOUR HOUSE", 4, 60), ("A SHOP (server)", 38, 66), ("A FRIEND'S HOUSE", 72, 60),
          ("ANOTHER SHOP", 20, 18), ("A SCHOOL", 55, 14)]
for t, x, y in houses:
    is_shop = "shop" in t.lower() or "server" in t.lower()
    box(ax, x, y, 24, 15, t, "a computer, with a front desk",
        border=ORANGE if is_shop else TEAL, fill="#FDE8DF" if is_shop else "#DDF0ED",
        title_size=10.5, sub_size=8.2)

# sorting offices
so = [(33, 48), (66, 40), (50, 34), (80, 20)]
for x, y in so:
    box(ax, x, y, 14, 9, "sorting\noffice", "", border=INK, fill="#E8E8E4", title_size=7.8)
ax.text(40, 51.5, "sorting offices read only the address, and pass each letter onward",
        ha="left", va="center", fontsize=8.2, color=MUTED, style="italic")

# roads
roads = [((16, 60), (33, 55)), ((33, 48), (50, 71)), ((50, 71), (66, 69)),
         ((66, 40), (74, 55)), ((62, 23), (72, 60)), ((50, 34), (36, 26)),
         ((47, 55.5), (50, 34)), ((66, 40), (57, 23)), ((80, 20), (75, 14))]
for a, b in roads:
    ax.add_patch(FancyArrowPatch(a, b, arrowstyle="-", linewidth=1.8, color=MUTED, alpha=0.55))

# the letter in pieces
box(ax, 4, 82, 26, 12, "ONE PAGE, CUT INTO PIECES",
    "each piece numbered, addressed,\nand sent on its own way",
    border=ORANGE, fill=WHITE, title_size=10, sub_size=8.4)
for i, (px, py) in enumerate([(33, 84), (44, 88), (55, 84), (66, 88), (77, 84)]):
    ax.add_patch(FancyBboxPatch((px, py - 3), 8, 6, boxstyle="round,pad=0.3,rounding_size=1.0",
                 linewidth=1.8, edgecolor=ORANGE, facecolor="#FDE8DF"))
    ax.text(px + 4, py, str((i * 17) + 3), ha="center", va="center",
            fontsize=8.5, fontweight="bold", color=INK)
ax.add_patch(FancyArrowPatch((30, 88), (32.5, 87), arrowstyle="-|>",
             mutation_scale=13, linewidth=1.8, color=MUTED))
ax.text(62, 95.5, "different pieces may take different roads — that is fine;",
        ha="center", va="center", fontsize=8.6, color=MUTED)
ax.text(62, 91.8, "the numbers put them back in order at the end",
        ha="center", va="center", fontsize=8.6, color=MUTED)

ax.text(50, 4, "Nobody owns all of this. The roads are kept by many keepers, the language is shared by all —",
        ha="center", va="center", fontsize=10.5, color=INK, fontweight="bold")
ax.text(50, -1, "and your house joins by paying one company to connect your driveway to the nearest road.",
        ha="center", va="center", fontsize=10.5, color=MUTED)
save(fig, "lit1_m4_ch1_fig1_town.png")

# ---------------- Figure 2: a page's journey ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "A page's journey — the request out, the answer back, the assembly",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

steps = [
    ("1", "YOU ASK", "a letter goes out:\n'may I have this page?'", TEAL, "#DDF0ED"),
    ("2", "IT TRAVELS", "sorting offices read the\naddress and pass it on", INK, "#E8E8E4"),
    ("3", "THE SHOP ANSWERS", "the server cuts the page\ninto 100 numbered pieces", ORANGE, "#FDE8DF"),
    ("4", "PIECES RETURN", "the pieces take the roads\nhome — some roads are busy", ORANGE, "#FDE8DF"),
    ("5", "THE WINDOW ASSEMBLES", "pieces 1-86 click into place\nin numbered order", TEAL, "#DDF0ED"),
]
for i, (n, t, s, bd, fl) in enumerate(steps):
    x = 3 + i * 19.5
    box(ax, x, 58, 17, 26, "", "", border=bd, fill=fl)
    ax.text(x + 8.5, 77.5, n, ha="center", va="center", fontsize=16, fontweight="bold", color=bd)
    ax.text(x + 8.5, 71.5, t, ha="center", va="center", fontsize=9.3, fontweight="bold", color=INK)
    ax.text(x + 8.5, 63.5, s, ha="center", va="center", fontsize=8.2, color=MUTED)
    if i < 4:
        ax.add_patch(FancyArrowPatch((x + 17.4, 71), (x + 19.3, 71), arrowstyle="-|>",
                     mutation_scale=14, linewidth=2.2, color=MUTED))

# the half-load moment
box(ax, 20, 22, 60, 22, "THE HALF-LOAD MOMENT", "", border=ORANGE, fill=WHITE)
ax.text(50, 37, "pieces 87-100 are still travelling — the window shows what it has,",
        ha="center", va="center", fontsize=9.8, color=INK, fontweight="bold")
ax.text(50, 32.5, "leaving gaps where the missing pieces belong. The machine is not broken;",
        ha="center", va="center", fontsize=9.6, color=MUTED)
ax.text(50, 28, "the page is simply not all here yet. Wait a breath; refresh once if needed.",
        ha="center", va="center", fontsize=9.6, color=MUTED)
ax.add_patch(FancyArrowPatch((50, 57.5), (50, 44.5), arrowstyle="-|>",
             mutation_scale=15, linewidth=2.2, color=ORANGE))

ax.text(50, 13, "A 3,000 KB page in 100 pieces means each letter carries about 30 KB —",
        ha="center", va="center", fontsize=10.5, color=INK, fontweight="bold")
ax.text(50, 8.5, "small enough that a lost or slow piece costs one re-request, not the whole page.",
        ha="center", va="center", fontsize=10.5, color=MUTED)
ax.text(50, 2.5, "The numbers here are an illustration of the method, not a measurement of any real page.",
        ha="center", va="center", fontsize=9.2, color=MUTED, style="italic")
save(fig, "lit1_m4_ch1_fig2_journey.png")

with open(os.path.join(OUT, "lit1_m4_ch1_figs.json"), "w") as f:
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
