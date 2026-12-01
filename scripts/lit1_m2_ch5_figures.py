#!/usr/bin/env python3
"""Course 1 (lit1) Module 2 Chapter 5 figures — 'Input Devices and
Output Devices'. WM-1 house style. Figures:
  fig1  The gate and the delivery: input devices one side, output
        devices the other, the machine between.
  fig2  The screen's grid: pixels, resolution, and the two-in-one
        touchscreen.
Arithmetic verified in scripts/lit1_m2_math_check.py (pixels)."""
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

# ---------------- Figure 1: the gate and the delivery ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The gate and the delivery — the devices you actually touch",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
# input column
box(ax, 2, 16, 28, 68, "", "", border=TEAL)
ax.text(16, 78, "INPUT — the gate", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=TEAL)
for i, item in enumerate(["keyboard — words in",
                          "mouse / trackpad — clicks in",
                          "touchscreen — taps in",
                          "microphone — sound in",
                          "camera — light in",
                          "scanner — paper in"]):
    ax.text(5, 70 - i * 8.4, chr(0x2022) + "  " + item, ha="left",
            va="center", fontsize=10, color=INK)
# machine
box(ax, 34, 34, 32, 32, "THE MACHINE", "the clerk, the desk,\nthe cabinet, the manager",
    border=INK, title_size=13, sub_size=9.5)
# output column
box(ax, 70, 16, 28, 68, "", "", border=ORANGE)
ax.text(84, 78, "OUTPUT — the delivery", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=ORANGE)
for i, item in enumerate(["screen — pictures out",
                          "speakers — sound out",
                          "headphones — sound out,\n  privately",
                          "printer — paper out",
                          "vibration — feel out"]):
    ax.text(73, 70 - i * 8.4, chr(0x2022) + "  " + item, ha="left",
            va="center", fontsize=10, color=INK)
ax.add_patch(FancyArrowPatch((30.5, 50), (33.5, 50), arrowstyle="-|>",
             mutation_scale=18, linewidth=2.4, color=TEAL))
ax.add_patch(FancyArrowPatch((66.5, 50), (69.5, 50), arrowstyle="-|>",
             mutation_scale=18, linewidth=2.4, color=ORANGE))
ax.text(50, 8, "One rule sorts them all: which way does the information cross — in at the gate, or out at the door?",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_m2_ch5_fig1_gate.png")

# ---------------- Figure 2: the screen's grid ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "A screen is a grid of dots — and a touchscreen is two devices in one",
        ha="center", va="center", fontsize=14.5, fontweight="bold", color=INK)
# pixel grid
box(ax, 6, 26, 46, 58, "", "", border=TEAL)
ax.text(29, 78, "THE GRID OF PIXELS", ha="center", va="center",
        fontsize=12, fontweight="bold", color=TEAL)
import random
random.seed(7)
for gy in range(7):
    for gx in range(10):
        cx, cy = 11 + gx * 4.0, 62 - gy * 4.2
        r = random.random()
        col = TEAL if r > 0.72 else ("#BFE3DF" if r > 0.45 else WHITE)
        ax.add_patch(plt.Rectangle((cx - 1.5, cy - 1.5), 3.0, 3.0,
                     facecolor=col, edgecolor=LINE, linewidth=0.7))
ax.text(29, 28.5, "each dot is one pixel, told its colour many times a second",
        ha="center", va="center", fontsize=9.5, color=MUTED)
# resolution + touch
box(ax, 58, 58, 36, 26, "RESOLUTION", "1920 x 1080 = 2,073,600 pixels\n(over two million dots)",
    border=ORANGE, title_size=12.5, sub_size=9.5)
box(ax, 58, 26, 36, 26, "THE TOUCHSCREEN", "output surface + input surface,\nstacked in one glass",
    border=TEAL, title_size=12.5, sub_size=9.5)
ax.text(50, 12, "More pixels = smaller dots = finer detail. The picture is built, it is not sent.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_m2_ch5_fig2_grid.png")

with open(os.path.join(OUT, "lit1_m2_ch5_figs.json"), "w") as f:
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
