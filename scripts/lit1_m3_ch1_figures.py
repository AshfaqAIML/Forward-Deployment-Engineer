#!/usr/bin/env python3
"""Course 1 (lit1) Module 3 Chapter 1 figures — 'What Is Software?'.
WM-1 house style. Figures:
  fig1  The whole computer: hardware (touchable) + software (invisible)
        as the two halves — with the touch test.
  fig2  From click to app: the journey of one program, from its file
        in the keeper (storage) to the desk (RAM) to the worker (CPU)
        to the screen (output) — the whole module-2 map, software edition.
Arithmetic in scripts/lit1_m3_math_check.py (app sizes, file counts)."""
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

# ---------------- Figure 1: the two halves ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "The whole computer — the half you can touch, and the half you cannot",
        ha="center", va="center", fontsize=14.5, fontweight="bold", color=INK)

# left half: hardware
box(ax, 5, 34, 42, 52, "", "", border=INK)
ax.text(26, 82, "HARDWARE", ha="center", va="center",
        fontsize=13, fontweight="bold", color=INK)
ax.text(26, 77.5, "the touchable half", ha="center", va="center",
        fontsize=10, color=MUTED)
hw = [
    ("the case and its residents", "worker (CPU), desk (RAM), keeper (drives)"),
    ("the wall of ports", "USB, power, screen, audio, network"),
    ("everything outside", "keyboard, screen, mouse, printer, headphones"),
]
for i, (t, s) in enumerate(hw):
    py = 66 - i * 11.5
    ax.add_patch(FancyBboxPatch((8.5, py - 4.4), 35, 8.8,
                 boxstyle="round,pad=0.25,rounding_size=1.0",
                 linewidth=1.4, edgecolor=TEAL, facecolor="#DDF0ED"))
    ax.text(10.5, py + 1.7, t, ha="left", va="center", fontsize=9.5,
            fontweight="bold", color=TEAL)
    ax.text(10.5, py - 2.0, s, ha="left", va="center", fontsize=8, color=MUTED)

# right half: software
box(ax, 53, 34, 42, 52, "", "", border=ORANGE)
ax.text(74, 82, "SOFTWARE", ha="center", va="center",
        fontsize=13, fontweight="bold", color=ORANGE)
ax.text(74, 77.5, "the invisible half", ha="center", va="center",
        fontsize=10, color=MUTED)
sw = [
    ("the operating system", "the manager — one program that runs all day"),
    ("applications", "programs with jobs: write, browse, edit photos"),
    ("files and settings", "documents, photos, songs — saved instructions and data"),
]
for i, (t, s) in enumerate(sw):
    py = 66 - i * 11.5
    ax.add_patch(FancyBboxPatch((56.5, py - 4.4), 35, 8.8,
                 boxstyle="round,pad=0.25,rounding_size=1.0",
                 linewidth=1.4, edgecolor=ORANGE, facecolor="#FDE8DF"))
    ax.text(58.5, py + 1.7, t, ha="left", va="center", fontsize=9.5,
            fontweight="bold", color=ORANGE)
    ax.text(58.5, py - 2.0, s, ha="left", va="center", fontsize=8, color=MUTED)

# the join
ax.add_patch(FancyArrowPatch((47.3, 60), (52.7, 60), arrowstyle="<|-|>",
             mutation_scale=16, linewidth=2.2, color=INK))
ax.text(50, 64.5, "touch\ntest", ha="center", va="center", fontsize=8.5, color=INK)
ax.text(50, 26, "The touch test: if you can physically touch it, it is hardware. If you cannot, it is software.",
        ha="center", va="center", fontsize=11, color=INK)
ax.text(50, 19, "One machine, two halves — and neither half works alone.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
ax.text(50, 9, "Hardware is the body. Software is the instructions. A computer needs both.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_m3_ch1_fig1_halves.png")

# ---------------- Figure 2: from click to app ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "From click to app — one program's journey through the machine",
        ha="center", va="center", fontsize=14.5, fontweight="bold", color=INK)

# the keeper (storage)
box(ax, 4, 40, 24, 40, "THE KEEPER", "storage (Ch. 2)\nthe app's file lives here:\nits instructions,\nsaved as numbers",
    border=TEAL, title_size=11, sub_size=8.5)
# the desk (RAM)
box(ax, 38, 40, 24, 40, "THE DESK", "RAM (Ch. 2)\nthe instructions are\ncopied here —\nready for work",
    border=TEAL, title_size=11, sub_size=8.5)
# the worker (CPU)
box(ax, 72, 40, 24, 40, "THE WORKER", "CPU (Ch. 2)\nreads the instructions\nfrom the desk,\nmillions of times\nper second",
    border=ORANGE, title_size=11, sub_size=8.5)

# arrows
ax.add_patch(FancyArrowPatch((28.5, 60), (37.5, 60), arrowstyle="-|>",
             mutation_scale=18, linewidth=2.6, color=INK))
ax.text(33, 66, "1. the click", ha="center", va="center", fontsize=9,
        fontweight="bold", color=INK)
ax.text(33, 62.8, "the manager finds\nthe app's file", ha="center", va="center",
        fontsize=7.8, color=MUTED)
ax.add_patch(FancyArrowPatch((62.5, 60), (71.5, 60), arrowstyle="-|>",
             mutation_scale=18, linewidth=2.6, color=INK))
ax.text(67, 66, "2. the copy", ha="center", va="center", fontsize=9,
        fontweight="bold", color=INK)
ax.text(67, 62.8, "instructions copied\nto the desk", ha="center", va="center",
        fontsize=7.8, color=MUTED)
ax.add_patch(FancyArrowPatch((84, 39.5), (84, 30), arrowstyle="-|>",
             mutation_scale=18, linewidth=2.6, color=INK))
ax.text(84, 34.5, "3. the work", ha="center", va="center", fontsize=9,
        fontweight="bold", color=INK)

# bottom strip: manager + screen
box(ax, 30, 6, 40, 20, "THE MANAGER (the operating system)", "runs behind everything: finds files, copies instructions,\nkeeps the queues, draws the screen",
    border=TEAL, title_size=10, sub_size=8.5)
ax.add_patch(FancyArrowPatch((84, 25.5), (70.5, 16.5), arrowstyle="-|>",
             mutation_scale=16, linewidth=2.2, color=ORANGE))
ax.text(80, 21, "4. the picture", ha="center", va="center", fontsize=9,
        fontweight="bold", color=ORANGE)
ax.text(50, 2.5, "Every app you have ever opened made this exact journey — file, desk, worker, screen.",
        ha="center", va="center", fontsize=11, color=MUTED, style="italic")
save(fig, "lit1_m3_ch1_fig2_click.png")

with open(os.path.join(OUT, "lit1_m3_ch1_figs.json"), "w") as f:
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
