#!/usr/bin/env python3
"""Course 1 (lit1) Module 2 Chapter 6 figures — 'Ports, Cables and Other
Computer Parts'. WM-1 house style. Figures (module closing chapter):
  fig1  The corridor map: ports on the machine's wall, cables between
        the parts, wireless links drawn as dotted roads.
  fig2  The module's whole machine: every chapter's part in one picture
        (closing figure).
Arithmetic in scripts/lit1_m2_math_check.py (port counts, cable sums)."""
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

# ---------------- Figure 1: the corridor map ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The corridor map — doorways, corridors, and invisible roads",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
# the machine with ports
box(ax, 6, 30, 34, 52, "", "", border=INK)
ax.text(23, 76, "THE MACHINE'S WALL", ha="center", va="center",
        fontsize=12, fontweight="bold", color=INK)
ports = [
    ("USB", "the universal door:\nkeyboards, mice, sticks"),
    ("POWER", "the wall's electricity"),
    ("SCREEN PORT", "pictures out to a monitor"),
    ("AUDIO JACK", "sound out and in"),
    ("NETWORK", "the internet's doorway"),
]
for i, (name, desc) in enumerate(ports):
    py = 66 - i * 9.2
    ax.add_patch(FancyBboxPatch((9, py - 3.2), 28, 6.4,
                 boxstyle="round,pad=0.25,rounding_size=1.0",
                 linewidth=1.4, edgecolor=TEAL, facecolor="#DDF0ED"))
    ax.text(11, py + 1.4, name, ha="left", va="center", fontsize=9.5,
            fontweight="bold", color=TEAL)
    ax.text(11, py - 1.8, desc, ha="left", va="center", fontsize=8, color=MUTED)
# peripherals
box(ax, 62, 66, 32, 16, "PERIPHERALS", "screens, keyboards, printers,\nUSB sticks, drives",
    border=TEAL, title_size=12, sub_size=9)
box(ax, 62, 40, 32, 16, "WIRELESS LINKS", "keyboard, mouse, earbuds,\nthe home network",
    border=ORANGE, title_size=12, sub_size=9)
# cables
for py in (74, 48):
    ax.add_patch(FancyArrowPatch((40.5, py), (61.5, py), arrowstyle="-",
                 mutation_scale=14, linewidth=2.4, color=INK))
ax.text(51, 78.5, "cables — corridors", ha="center", va="center",
        fontsize=9.5, color=MUTED)
ax.text(51, 52.5, "cables", ha="center", va="center", fontsize=9.5, color=MUTED)
# wireless road (dashed)
ax.add_patch(FancyArrowPatch((40.5, 30), (78, 39.5), arrowstyle="-|>",
             mutation_scale=16, linewidth=2.0, color=ORANGE, linestyle="--"))
ax.text(56, 30.5, "wireless — the invisible road", ha="center", va="center",
        fontsize=9.5, color=ORANGE)
ax.text(50, 14, "Every peripheral friendship begins at a port and travels a corridor — or takes the invisible road.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
ax.text(50, 6, "The shapes are kind: for the common ports, the right plug is the one that fits.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_m2_ch6_fig1_ports.png")

# ---------------- Figure 2: the whole machine ----------------
fig = plt.figure(figsize=(9.6, 6.4), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "The whole machine — the module in one picture",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
# case
ax.add_patch(FancyBboxPatch((8, 26), 84, 60,
             boxstyle="round,pad=0.6,rounding_size=2.4",
             linewidth=2.6, edgecolor=INK, facecolor="#EFEADF"))
ax.text(50, 80, "THE CASE", ha="center", va="center",
        fontsize=12, fontweight="bold", color=INK)
# inside parts
box(ax, 13, 56, 24, 18, "CPU + cooler", "the worker\n(Ch. 2)", border=ORANGE,
    title_size=11, sub_size=9)
box(ax, 40, 56, 22, 18, "RAM", "the desk\n(Ch. 3)", border=ORANGE,
    title_size=11, sub_size=9)
box(ax, 64, 56, 22, 18, "DRIVE", "the cabinet\n(Ch. 4)", border=ORANGE,
    title_size=11, sub_size=9)
box(ax, 13, 32, 24, 16, "POWER SUPPLY", "the feeder", border=TEAL,
    title_size=10.5, sub_size=9)
box(ax, 40, 32, 22, 16, "FAN", "keeps it calm", border=TEAL,
    title_size=10.5, sub_size=9)
box(ax, 64, 32, 22, 16, "MOTHERBOARD", "under it all\n(Ch. 1)", border=TEAL,
    title_size=10.5, sub_size=9)
# ports on the wall
ax.text(50, 24.5, "PORTS on the wall (Ch. 6)", ha="center", va="center",
        fontsize=10.5, fontweight="bold", color=TEAL)
for i, p in enumerate(["USB", "USB", "POWER", "SCREEN", "AUDIO", "NET"]):
    ax.add_patch(FancyBboxPatch((24 + i * 9.2, 18), 8, 5.4,
                 boxstyle="round,pad=0.2,rounding_size=0.8",
                 linewidth=1.3, edgecolor=TEAL, facecolor="#DDF0ED"))
    ax.text(28 + i * 9.2, 20.7, p, ha="center", va="center", fontsize=7,
            color=TEAL, fontweight="bold")
# outside
ax.text(50, 12, "outside the case:  screens, keyboards, mice, printers, headphones  (Ch. 5)  +  cables and wireless roads",
        ha="center", va="center", fontsize=10.5, color=INK)
ax.text(50, 4, "One machine, six chapters, no mysteries left.",
        ha="center", va="center", fontsize=12, color=MUTED, style="italic")
save(fig, "lit1_m2_ch6_fig2_whole.png")

with open(os.path.join(OUT, "lit1_m2_ch6_figs.json"), "w") as f:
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
