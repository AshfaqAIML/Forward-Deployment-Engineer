#!/usr/bin/env python3
"""Course 1 (lit1) Chapter 3 figures — 'How Does a Computer Work?'
WM-1 house style. Figures:
  fig3_1  The instruction cycle: fetch -> decode -> execute, looping.
  fig3_2  Two light switches -> four patterns (binary counting).
All arithmetic verified in scripts/lit1_m1_math_check.py."""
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
        title_color=INK, sub_color=MUTED, title_size=15, sub_size=11.5):
    ax.add_patch(FancyBboxPatch(
        (x, y), w, h, boxstyle="round,pad=0.6,rounding_size=2.2",
        linewidth=2.4, edgecolor=border, facecolor=fill, mutation_aspect=1))
    if sub:
        ax.text(x + w / 2, y + h * 0.63, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)
        ax.text(x + w / 2, y + h * 0.28, sub, ha="center", va="center",
                fontsize=sub_size, color=sub_color)
    else:
        ax.text(x + w / 2, y + h / 2, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)

def arrow(ax, x1, y1, x2, y2, color=TEAL, label="", lw=2.6, lab_dx=0,
          lab_dy=2.4, lab_ha="center", lab_size=10.5):
    ax.add_patch(FancyArrowPatch(
        (x1, y1), (x2, y2), arrowstyle="-|>", mutation_scale=20,
        linewidth=lw, color=color, shrinkA=2, shrinkB=2))
    if label:
        ax.text((x1 + x2) / 2 + lab_dx, (y1 + y2) / 2 + lab_dy, label,
                ha=lab_ha, va="bottom", fontsize=lab_size, color=MUTED)

# ---------------- Figure 3.1: the instruction cycle ----------------
fig = plt.figure(figsize=(9.6, 5.6), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "The instruction cycle — the processor's endless routine", ha="center",
        va="center", fontsize=15, fontweight="bold", color=INK)
box(ax, 4, 55, 26, 26, "FETCH", "pick up the next\ninstruction")
box(ax, 37, 55, 26, 26, "DECODE", "work out what it\nasks for")
box(ax, 70, 55, 26, 26, "EXECUTE", "do that one\nsmall thing")
arrow(ax, 30.6, 68, 36.4, 68)
arrow(ax, 63.6, 68, 69.4, 68)
# loop back
ax.add_patch(FancyArrowPatch((83, 54.4), (17, 54.4), connectionstyle="arc3,rad=0.25",
             arrowstyle="-|>", mutation_scale=20, linewidth=2.6, color=ORANGE))
ax.text(50, 34, "...and again, billions of times every second", ha="center",
        va="center", fontsize=12.5, color=ORANGE, fontweight="bold")
box(ax, 26, 8, 48, 16, "the program", "the list of instructions, in order, in memory",
    border=MUTED, title_size=13.5, sub_size=11)
ax.text(50, 2.5, "A GHz speed means one billion cycles per second: 2.5 GHz is two and a half billion.",
        ha="center", va="center", fontsize=11, color=MUTED, style="italic")
save(fig, "lit1_ch3_fig1_cycle.png")

# ---------------- Figure 3.2: two switches, four patterns ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "Two switches make four patterns — that is all counting is", ha="center",
        va="center", fontsize=15, fontweight="bold", color=INK)
patterns = [("off", "off", "0 0"), ("off", "on", "0 1"),
            ("on", "off", "1 0"), ("on", "on", "1 1")]
for i, (s1, s2, bits) in enumerate(patterns):
    x = 6 + i * 24
    box(ax, x, 58, 18, 22, bits, "", border=TEAL if "1" not in bits else ORANGE,
        title_size=20)
    ax.text(x + 9, 51, f"switch A: {s1}\nswitch B: {s2}", ha="center", va="top",
            fontsize=10.5, color=MUTED)
    ax.text(x + 9, 40, ["count: zero", "count: one", "count: two", "count: three"][i],
            ha="center", va="center", fontsize=11.5, color=INK, fontweight="bold")
ax.text(50, 26, "One switch gives 2 patterns. Two give 2 x 2 = 4. Ten give 1,024.",
        ha="center", va="center", fontsize=12.5, color=INK)
ax.text(50, 14, "The digits are only 0 and 1 — the binary system. Every photo, song and\nword in the machine is a very long row of these two digits.",
        ha="center", va="center", fontsize=11.5, color=MUTED)
save(fig, "lit1_ch3_fig2_switches.png")

with open(os.path.join(OUT, "lit1_ch3_figs.json"), "w") as f:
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
