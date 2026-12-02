#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 6 figures — 'Understanding File
Paths'. WM-1 house style. Figures:
  fig1  The path as an address: the tree's route written as one line,
        Windows and Linux accents side by side — root, folders, file —
        read part by part.
  fig2  The save dialog and the found file: reading the address before
        saving (Save As), and the search's found files showing their
        addresses — the paths made visible.
Arithmetic in scripts/lit1_m4_math_check.py (path parts)."""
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

def box(ax, x, y, w, h, border=TEAL, fill=WHITE, lw=2.2):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.5,rounding_size=1.2",
                 linewidth=lw, edgecolor=border, facecolor=fill, mutation_aspect=1))

# ---------------- Figure 1: the path as an address ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The path is the tree's address — written as one line, read part by part",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# Windows accent
box(ax, 4, 58, 92, 24, border=TEAL, fill=WHITE)
ax.text(50, 77.5, "THE WINDOWS ACCENT", ha="center", va="center",
        fontsize=10, fontweight="bold", color=TEAL)
segs_w = [("C:\\", 8, 10, ORANGE, "the drive"),
          ("Users\\Ada", 20, 20, TEAL, "the household"),
          ("Documents", 42, 20, TEAL, "the drawer"),
          ("School", 64, 14, TEAL, "the folder"),
          ("letter.docx", 80, 14, INK, "the file")]
for text, x, w, color, label in segs_w:
    ax.text(x + w / 2, 70, text, ha="center", va="center", fontsize=9.6,
            fontweight="bold", color=color, family="monospace")
    ax.text(x + w / 2, 64.5, label, ha="center", va="center", fontsize=7.8, color=MUTED)
ax.text(50, 60.5, "read left to right: the drive, then the rooms, then the file — the backslashes are the doorways",
        ha="center", va="center", fontsize=8.4, color=MUTED, style="italic")

# Linux accent
box(ax, 4, 30, 92, 24, border=ORANGE, fill="#FDE8DF")
ax.text(50, 49.5, "THE LINUX ACCENT", ha="center", va="center",
        fontsize=10, fontweight="bold", color=ORANGE)
segs_l = [("/", 8, 6, ORANGE, "the root"),
          ("home/Ada", 16, 22, TEAL, "the household"),
          ("Documents", 40, 20, TEAL, "the drawer"),
          ("School", 62, 14, TEAL, "the folder"),
          ("letter.docx", 78, 16, INK, "the file")]
for text, x, w, color, label in segs_l:
    ax.text(x + w / 2, 40, text, ha="center", va="center", fontsize=9.6,
            fontweight="bold", color=color, family="monospace")
    ax.text(x + w / 2, 34.5, label, ha="center", va="center", fontsize=7.8, color=MUTED)
ax.text(50, 32.5, "same address, different punctuation: the forward slashes, and the root written as /",
        ha="center", va="center", fontsize=8.4, color=MUTED, style="italic")

# the craft panel
box(ax, 6, 5, 88, 20, border=TEAL, fill=WHITE)
ax.text(50, 21, "THE PATH'S CRAFT — three facts, used for life:", ha="center", va="center",
        fontsize=9.8, fontweight="bold", color=INK)
ax.text(50, 16.5, "1) every file has exactly one full address (its route from the root);", ha="center", va="center",
        fontsize=9.0, color=INK)
ax.text(50, 13, "2) the address is read left to right — each step is a folder, the last step is the file;", ha="center", va="center",
        fontsize=9.0, color=INK)
ax.text(50, 9.5, "3) the explorer's address bar SHOWS the path — click it once, and where you are becomes written.",
        ha="center", va="center", fontsize=9.0, color=INK)
save(fig, "lit1_m4_ch6_fig1_path.png")

# ---------------- Figure 2: the save dialog and the found file ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The path, used — read it before saving; read it after searching",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# save dialog
box(ax, 4, 54, 92, 30, border=TEAL, fill=WHITE)
ax.text(50, 79, "THE SAVE DIALOG — the machine asking 'where shall this live?'", ha="center",
        va="center", fontsize=10, fontweight="bold", color=INK)
ax.add_patch(FancyBboxPatch((8, 66), 84, 7, boxstyle="round,pad=0.3,rounding_size=0.8",
             linewidth=2.0, edgecolor=TEAL, facecolor="#DDF0ED"))
ax.text(10, 69.5, "SAVE IN:  C:\\Users\\Ada\\Documents\\School", ha="left", va="center",
        fontsize=9.6, fontweight="bold", color=INK, family="monospace")
ax.text(10, 62, "the address bar shows where the file WILL live — read it before pressing Save:", ha="left",
        va="center", fontsize=8.8, color=INK)
ax.text(10, 58.5, "the blind save ('it went somewhere') is the lost file's birth — the read save never loses one.",
        ha="left", va="center", fontsize=8.8, color=MUTED)

# search found
box(ax, 4, 22, 92, 26, border=ORANGE, fill="#FDE8DF")
ax.text(50, 43.5, "THE SEARCH'S FOUND FILES — the results list shows each file's address",
        ha="center", va="center", fontsize=10, fontweight="bold", color=ORANGE)
found = [("school-visit-letter.docx", "C:\\Users\\Ada\\Documents\\School"),
         ("scan-bill-2026-02-15.pdf", "C:\\Users\\Ada\\Documents\\Receipts"),
         ("addresslist.txt", "C:\\Users\\Ada\\Documents\\Home\\Contacts")]
y = 36
for name, path in found:
    ax.text(10, y, name, ha="left", va="center", fontsize=8.8, color=INK, family="monospace")
    ax.text(40, y, path, ha="left", va="center", fontsize=8.2, color=MUTED, family="monospace")
    y -= 5.5
ax.text(50, 24.5, "found a file by search? the address tells you where it truly lives — and whether it belongs there.",
        ha="center", va="center", fontsize=8.8, color=INK)

# the craft lines
box(ax, 6, 5, 88, 13, border=TEAL, fill=WHITE)
ax.text(50, 13.5, "THE PATH HABIT, FAMILY-WIDE: read the address before saving; read the address after searching;",
        ha="center", va="center", fontsize=9.6, fontweight="bold", color=INK)
ax.text(50, 9.5, "and when helping a family member on another machine, speak the path aloud — the tree's route travels on paper.",
        ha="center", va="center", fontsize=9.0, color=MUTED)
save(fig, "lit1_m4_ch6_fig2_dialog.png")

with open(os.path.join(OUT, "lit1_m4_ch6_figs.json"), "w") as f:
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
