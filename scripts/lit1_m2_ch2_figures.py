#!/usr/bin/env python3
"""Course 1 (lit1) Module 2 Chapter 2 figures — 'The CPU: The Brain of
the Computer'. WM-1 house style. Figures:
  fig1  The CPU on the motherboard: the chip, its socket, its helpers.
  fig2  Cores: one worker vs four workers sharing the same in-tray.
No invented hardware statistics; qualitative comparisons only."""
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

# ---------------- Figure 1: the CPU on the motherboard ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The CPU at home — on the motherboard, with its helpers",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
# motherboard
ax.add_patch(FancyBboxPatch((6, 12), 88, 72,
             boxstyle="round,pad=0.6,rounding_size=2.4",
             linewidth=2.6, edgecolor=INK, facecolor="#EFEADF"))
ax.text(50, 78, "MOTHERBOARD — the foundation board", ha="center", va="center",
        fontsize=11.5, fontweight="bold", color=INK)
# CPU
box(ax, 30, 46, 40, 24, "THE CPU", "the processor — the worker",
    border=ORANGE, title_size=16, sub_size=11)
# socket label
ax.text(50, 42.5, "sits in a socket — its permanent seat", ha="center",
        va="center", fontsize=9.5, color=MUTED, style="italic")
# helpers
box(ax, 12, 20, 22, 15, "MEMORY (RAM)", "the desk beside it",
    border=TEAL, title_size=11, sub_size=9.5)
box(ax, 66, 20, 22, 15, "THE DRIVE", "the cabinet it fetches from",
    border=TEAL, title_size=11, sub_size=9.5)
ax.add_patch(FancyArrowPatch((34, 45), (24, 36), arrowstyle="-|>",
             mutation_scale=16, linewidth=2.0, color=MUTED))
ax.add_patch(FancyArrowPatch((66, 45), (76, 36), arrowstyle="-|>",
             mutation_scale=16, linewidth=2.0, color=MUTED))
ax.text(50, 6, "It fetches instructions and data, works on them, and answers — billions of times every second.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_m2_ch2_fig1_cpu.png")

# ---------------- Figure 2: cores ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "Cores — how many workers share the in-tray",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
# left: single core
box(ax, 4, 30, 40, 52, "", "", border=ORANGE)
ax.text(24, 76, "ONE CORE", ha="center", va="center", fontsize=13,
        fontweight="bold", color=ORANGE)
box(ax, 10, 58, 28, 13, "worker 1", "", border=ORANGE, title_size=11)
box(ax, 10, 36, 28, 13, "in-tray (one queue)", "", border=LINE, fill=CREAM,
    title_size=10, title_color=MUTED)
ax.text(24, 33.5, "tasks finish one by one", ha="center", va="center",
        fontsize=9.5, color=MUTED, style="italic")
# right: four cores
box(ax, 56, 30, 40, 52, "", "", border=TEAL)
ax.text(76, 76, "FOUR CORES", ha="center", va="center", fontsize=13,
        fontweight="bold", color=TEAL)
for i in range(2):
    for j in range(2):
        box(ax, 62 + j * 17, 58 - i * 15, 15, 13, f"worker {i*2+j+1}", "",
            border=TEAL, title_size=9.5)
box(ax, 62, 36, 32, 13, "shared in-tray (one queue)", "", border=LINE,
    fill=CREAM, title_size=10, title_color=MUTED)
ax.text(76, 33.5, "tasks finish four at a time", ha="center", va="center",
        fontsize=9.5, color=MUTED, style="italic")
ax.text(50, 18, "One worker, one queue, one task at a time — or four workers sharing one queue.",
        ha="center", va="center", fontsize=12, color=INK)
ax.text(50, 8, "A single big task still waits for one worker; many small tasks spread across all of them.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_m2_ch2_fig2_cores.png")

with open(os.path.join(OUT, "lit1_m2_ch2_figs.json"), "w") as f:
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
