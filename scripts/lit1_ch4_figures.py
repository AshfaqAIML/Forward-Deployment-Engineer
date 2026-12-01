#!/usr/bin/env python3
"""Course 1 (lit1) Chapter 4 figures — 'Input, Processing, Output and Storage'
WM-1 house style. Figures:
  fig4_1  One photograph's journey through all four stages, with sizes.
  fig4_2  The units ladder: byte -> KB -> MB -> GB, 1000-based.
All arithmetic verified in scripts/lit1_m1_math_check.py (1000-based units)."""
import json
import os

import matplotlib.font_manager as fm
fm.fontManager.addfont('/usr/share/fonts/truetype/chinese/NotoSansSC-Regular.ttf')
fm.fontManager.addfont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyArrowPatch, FancyBboxPatch

plt.rcParams['font.sans-serif'] = ['Noto Sans SC', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

TEAL = "#15857A"
ORANGE = "#FF6A3B"
INK = "#1A2B32"
MUTED = "#6B7480"
CREAM = "#F4F1E9"
WHITE = "#FFFFFF"

OUT = "/home/z/my-project/scripts/assets"
os.makedirs(OUT, exist_ok=True)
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
        title_color=INK, sub_color=MUTED, title_size=14, sub_size=10.5):
    ax.add_patch(FancyBboxPatch(
        (x, y), w, h, boxstyle="round,pad=0.6,rounding_size=2.2",
        linewidth=2.4, edgecolor=border, facecolor=fill, mutation_aspect=1))
    if sub:
        ax.text(x + w / 2, y + h * 0.66, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)
        ax.text(x + w / 2, y + h * 0.30, sub, ha="center", va="center",
                fontsize=sub_size, color=sub_color)
    else:
        ax.text(x + w / 2, y + h / 2, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)

def arrow(ax, x1, y1, x2, y2, color=TEAL, label="", lw=2.4, lab_dy=2.2,
          lab_size=10):
    ax.add_patch(FancyArrowPatch(
        (x1, y1), (x2, y2), arrowstyle="-|>", mutation_scale=18,
        linewidth=lw, color=color, shrinkA=2, shrinkB=2))
    if label:
        ax.text((x1 + x2) / 2, (y1 + y2) / 2 + lab_dy, label, ha="center",
                va="bottom", fontsize=lab_size, color=MUTED)

# ---------------- Figure 4.1: one photo's journey ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "One photograph's journey through the four stages", ha="center",
        va="center", fontsize=15, fontweight="bold", color=INK)
box(ax, 2, 62, 27, 24, "1. INPUT", "light enters the camera;\nthe picture becomes numbers")
box(ax, 30, 62, 27, 24, "2. PROCESSING", "the numbers are checked,\nshaped and prepared")
box(ax, 58, 62, 27, 24, "3. OUTPUT", "the screen lights its dots:\nyou see the photo")
box(ax, 30, 18, 27, 24, "4. STORAGE", "the file is kept on the drive\nuntil you delete it",
    border=ORANGE)
arrow(ax, 15, 61, 38, 40, color=MUTED, lw=1.8)
arrow(ax, 43.5, 61, 43.5, 42.6, color=ORANGE, label="saved at once", lab_dy=0.8)
arrow(ax, 71.5, 61, 71.5, 42.6, color=ORANGE, label="saved later", lab_dy=0.8)
arrow(ax, 29.4, 74, 29.8, 74)
arrow(ax, 57.4, 74, 57.8, 74)
ax.text(50, 8, "The same four stages carry every photo, message, and song you have.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_ch4_fig1_journey.png")

# ---------------- Figure 4.2: the units ladder ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "The units ladder — each step is one thousand times bigger",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
steps = [
    ("1 byte", "eight switches — about one letter", TEAL, 5),
    ("1 KB", "one thousand bytes — about half a page of text", TEAL, 26),
    ("1 MB", "one thousand KB — about one photo, or one minute of song", ORANGE, 47),
    ("1 GB", "one thousand MB — about a film, or a library of photos", ORANGE, 68),
]
for label, desc, color, y in steps:
    box(ax, 8, y, 84, 15, label, desc, border=color, title_size=15, sub_size=11)
    if y < 68:
        arrow(ax, 50, y + 15.6, 50, y + 19.4, color=MUTED, label="x 1000",
              lab_dy=0.2, lab_size=10)
ax.text(50, 2, "A phone with 16 GB of storage holds about 64,000 photos at 250 KB each.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_ch4_fig2_units.png")

with open(os.path.join(OUT, "lit1_ch4_figs.json"), "w") as f:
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
print("ALL FIGURES VERIFIED ✓")
