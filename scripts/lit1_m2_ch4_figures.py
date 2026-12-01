#!/usr/bin/env python3
"""Course 1 (lit1) Module 2 Chapter 4 figures — 'Hard Drives, SSDs and
Storage'. WM-1 house style. Figures:
  fig1  Two cabinet designs: HDD (spinning disk, arm) vs SSD (chips).
  fig2  The 3-2-1 backup rule: 3 copies, 2 kinds of media, 1 offsite.
Arithmetic verified in scripts/lit1_m2_math_check.py (TB conversions)."""
import json
import os

import matplotlib.font_manager as fm
fm.fontManager.addfont('/usr/share/fonts/truetype/chinese/NotoSansSC-Regular.ttf')
fm.fontManager.addfont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Circle, FancyArrowPatch

plt.rcParams['font.sans-serif'] = ['Noto Sans SC', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

TEAL = "#15857A"
ORANGE = "#FF6A3B"
INK = "#1A2B32"
MUTED = "#6B7480"
CREAM = "#F4F1E9"
WHITE = "#FFFFFF"
LINE = "#D5D0C8"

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
        ax.text(x + w / 2, y + h * 0.65, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)
        ax.text(x + w / 2, y + h * 0.28, sub, ha="center", va="center",
                fontsize=sub_size, color=sub_color)
    else:
        ax.text(x + w / 2, y + h / 2, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)

# ---------------- Figure 1: HDD vs SSD ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "Two cabinet designs — spinning disks or silent chips",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
# HDD side
box(ax, 4, 22, 44, 62, "", "", border=ORANGE)
ax.text(26, 78, "HDD — hard disk drive", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=ORANGE)
# platters
for r, col in [(9.5, "#E8DFD3"), (6.5, "#F0EAE0")]:
    ax.add_patch(Circle((20, 55), r, fill=True, facecolor=col,
                 edgecolor=ORANGE, linewidth=1.4))
ax.add_patch(Circle((20, 55), 1.2, facecolor=ORANGE, edgecolor=ORANGE))
ax.add_patch(FancyArrowPatch((20, 47), (20, 63), arrowstyle="-|>",
             mutation_scale=14, linewidth=1.6, color=ORANGE,
             connectionstyle="arc3,rad=0.0"))
ax.text(20, 41, "spinning magnetic disks", ha="center", va="center",
        fontsize=9.5, color=MUTED)
ax.plot([32, 39], [62, 66], color=INK, linewidth=2.2)
ax.plot([39, 42], [66, 58], color=INK, linewidth=2.2)
ax.text(37.5, 68.5, "a moving arm reads\nand writes", ha="center",
        va="bottom", fontsize=9.5, color=MUTED)
for i, item in enumerate(["mechanical — parts that move",
                          "larger sizes for less money",
                          "slower walks, more patience"]):
    ax.text(8, 32 - i * 5.2, chr(0x2022) + "  " + item, ha="left",
            va="center", fontsize=10.5, color=INK)
# SSD side
box(ax, 52, 22, 44, 62, "", "", border=TEAL)
ax.text(74, 78, "SSD — solid state drive", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=TEAL)
for i, (cx, cy) in enumerate([(63, 58), (72, 58), (81, 58), (63, 48), (72, 48), (81, 48)]):
    ax.add_patch(FancyBboxPatch((cx - 3.4, cy - 3.4), 6.8, 6.8,
                 boxstyle="round,pad=0.25,rounding_size=0.9",
                 linewidth=1.4, edgecolor=TEAL, facecolor="#DDF0ED"))
    ax.text(cx, cy, "chip", ha="center", va="center", fontsize=7.5, color=TEAL)
ax.text(72, 41, "memory chips — no moving parts", ha="center", va="center",
        fontsize=9.5, color=MUTED)
for i, item in enumerate(["silent, cool, shock-proof",
                          "faster walks, quicker boots",
                          "smaller sizes for more money"]):
    ax.text(56, 32 - i * 5.2, chr(0x2022) + "  " + item, ha="left",
            va="center", fontsize=10.5, color=INK)
ax.text(50, 10, "Both are cabinets: permanent, safe at power-off. The difference is how the shelves are built.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_m2_ch4_fig1_drives.png")

# ---------------- Figure 2: 3-2-1 backup rule ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The 3-2-1 backup rule — three copies, two kinds, one away",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
# the three copies
box(ax, 4, 46, 28, 34, "COPY 1", "the original —\non your machine", border=TEAL,
    title_size=13, sub_size=9.5)
box(ax, 36, 46, 28, 34, "COPY 2", "on a second kind of\nmedia — USB drive", border=TEAL,
    title_size=13, sub_size=9.5)
box(ax, 68, 46, 28, 34, "COPY 3", "offsite — cloud storage\nor a relative's home", border=ORANGE,
    title_size=13, sub_size=9.5)
# arrows from copy 1
ax.add_patch(FancyArrowPatch((19, 44), (43, 44), arrowstyle="-|>",
             mutation_scale=16, linewidth=2.0, color=MUTED))
ax.add_patch(FancyArrowPatch((19, 44), (72, 44), arrowstyle="-|>",
             mutation_scale=16, linewidth=2.0, color=MUTED, linestyle="--"))
ax.text(50, 36, "TWO KINDS OF MEDIA — the copies must not share one failure",
        ha="center", va="center", fontsize=10.5, color=INK)
ax.text(68, 30.5, "^ one copy away from the house", ha="center", va="center",
        fontsize=10.5, color=ORANGE)
ax.text(50, 20, "A fire, a flood, a theft, or a failed drive takes at most one kind of bad day with it.",
        ha="center", va="center", fontsize=11, color=INK)
ax.text(50, 10, "What to back up: what you cannot replace. What not to: what you can re-download.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_m2_ch4_fig2_backup.png")

with open(os.path.join(OUT, "lit1_m2_ch4_figs.json"), "w") as f:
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
