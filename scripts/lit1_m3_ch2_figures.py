#!/usr/bin/env python3
"""Course 1 (lit1) Module 3 Chapter 2 figures — 'System Software and
Application Software'. WM-1 house style. Figures:
  fig1  The two families: the system household (operating system at the
        centre, drivers and utilities as quiet helpers) and the
        application guests around it, all standing on the hardware.
  fig2  The layers: user on top, applications, system software, hardware
        at the bottom — with the print handshake flowing down (the
        request) and up (the result).
Arithmetic in scripts/lit1_m3_math_check.py (inventory counts, layers)."""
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

# ---------------- Figure 1: the two families ----------------
fig = plt.figure(figsize=(9.6, 5.9), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "The two families — the household and its guests, standing on the hardware",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# hardware foundation strip
box(ax, 8, 6, 84, 9, "THE HARDWARE — the touchable half (Module 2's machine)",
    border=INK, title_size=11)

# system household (centre)
box(ax, 32, 42, 36, 44, "", "", border=TEAL)
ax.text(50, 81, "SYSTEM SOFTWARE", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=TEAL)
ax.text(50, 76.5, "the machine's household", ha="center", va="center",
        fontsize=9.5, color=MUTED)
box(ax, 35.5, 63, 29, 10, "THE OPERATING SYSTEM", "the manager — runs the house\nfrom wake to sleep",
    border=TEAL, fill="#DDF0ED", title_size=10.5, sub_size=8.5)
box(ax, 35.5, 50.5, 29, 10, "DRIVERS", "quiet translators —\none per part, hardware's languages",
    border=TEAL, fill="#DDF0ED", title_size=10.5, sub_size=8.5)
ax.text(50, 46, "UTILITIES", ha="center", va="center",
        fontsize=10.5, fontweight="bold", color=TEAL)
ax.text(50, 43.4, "the quiet helpers — backup, clean-up, checking", ha="center", va="center",
        fontsize=8.5, color=MUTED)

# application guests (around)
box(ax, 4, 40, 22, 14, "PRODUCTIVITY", "write, count,\npresent", border=ORANGE,
    fill="#FDE8DF", title_size=9.5, sub_size=8)
box(ax, 74, 40, 22, 14, "COMMUNICATION", "message, call,\nmail", border=ORANGE,
    fill="#FDE8DF", title_size=9.5, sub_size=8)
box(ax, 4, 58, 22, 14, "CREATIVITY", "photos, music,\nvideo", border=ORANGE,
    fill="#FDE8DF", title_size=9.5, sub_size=8)
box(ax, 74, 58, 22, 14, "ENTERTAINMENT", "games, films,\nthe browser", border=ORANGE,
    fill="#FDE8DF", title_size=9.5, sub_size=8)
ax.text(50, 30, "APPLICATION SOFTWARE — the guests: programs with jobs of your choosing,",
        ha="center", va="center", fontsize=10.5, color=ORANGE, fontweight="bold")
ax.text(50, 25.5, "each one installed by you, each one a guest of the house — never the house itself",
        ha="center", va="center", fontsize=10.5, color=ORANGE)
ax.text(50, 17.5, "Every guest asks the household for what it needs: desk space, the worker's time,",
        ha="center", va="center", fontsize=9.5, color=MUTED, style="italic")
ax.text(50, 13.5, "files from the keeper, lines to the screen and the internet.",
        ha="center", va="center", fontsize=9.5, color=MUTED, style="italic")
save(fig, "lit1_m3_ch2_fig1_family.png")

# ---------------- Figure 2: the layers and the handshake ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "The layers — and one print job's journey through them",
        ha="center", va="center", fontsize=14.5, fontweight="bold", color=INK)

layers = [
    (68, "YOU — THE USER", "clicks, types, asks", ORANGE),
    (51, "APPLICATION SOFTWARE", "the app prepares the page: 'here is what should print'", TEAL),
    (34, "SYSTEM SOFTWARE — the operating system", "the manager checks the queue, finds the printer's driver", TEAL),
    (17, "HARDWARE", "the printer, the cable, the paper — the touchable half", INK),
]
for y, t, s, c in layers:
    box(ax, 14, y, 52, 13, t, s, border=c,
        fill="#FDE8DF" if c == ORANGE else ("#DDF0ED" if c == TEAL else "#E8E8E4"),
        title_size=10.5, sub_size=8.5)

# downward request arrows
for y1, y2, label in [(67.5, 64.5, "the request"), (50.5, 47.5, "the page"), (33.5, 30.5, "the job")]:
    ax.add_patch(FancyArrowPatch((30, y1), (30, y2), arrowstyle="-|>",
                 mutation_scale=16, linewidth=2.4, color=ORANGE))
    ax.text(30, (y1 + y2) / 2 + 2.2, label, ha="center", va="center",
            fontsize=8.5, color=ORANGE, fontweight="bold")
# the driver step inside system software
box(ax, 70, 34, 22, 13, "THE DRIVER", "translates the job into\nthe printer's own language", border=TEAL,
    fill="#DDF0ED", title_size=9.5, sub_size=8)
ax.add_patch(FancyArrowPatch((66.5, 40.5), (69.5, 40.5), arrowstyle="-|>",
             mutation_scale=14, linewidth=2.0, color=TEAL))
ax.add_patch(FancyArrowPatch((81, 33.5), (50, 30.5), arrowstyle="-|>",
             mutation_scale=14, linewidth=2.0, color=TEAL))
# upward result
ax.text(88, 64, "the result\ntravels back up:\npaper, picture,\nsound, answer",
        ha="center", va="center", fontsize=9, color=MUTED, style="italic")
ax.add_patch(FancyArrowPatch((75, 55), (75, 68), arrowstyle="-|>",
             mutation_scale=16, linewidth=2.0, color=MUTED))
ax.text(50, 7, "Four layers, one rule: each layer asks the one below it, and serves the one above it.",
        ha="center", va="center", fontsize=11, color=MUTED, style="italic")
ax.text(50, 2.5, "The app never touches the printer — the household does the delivering.",
        ha="center", va="center", fontsize=11, color=INK, fontweight="bold")
save(fig, "lit1_m3_ch2_fig2_layers.png")

with open(os.path.join(OUT, "lit1_m3_ch2_figs.json"), "w") as f:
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
