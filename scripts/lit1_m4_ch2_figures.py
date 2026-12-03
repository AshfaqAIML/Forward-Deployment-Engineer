#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 2 figures — 'What Is a Folder?'.
WM-1 house style. Figures:
  fig1  The cabinet, drawn: keeper -> folders -> folders within ->
        files, the nesting drawn as the office cabinet it is.
  fig2  The family's tree: the household's folders drawn as a tree with
        files at the leaves, with the depth discipline marked.
Arithmetic in scripts/lit1_m4_math_check.py (tree counts)."""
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

# ---------------- Figure 1: the cabinet, drawn ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The cabinet, drawn — the keeper holds folders; folders hold folders; folders hold files",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# keeper box containing folders containing files
box(ax, 3, 26, 94, 58, border=INK, fill=WHITE, lw=2.4)
ax.text(50, 79.5, "THE KEEPER (the drive — the whole cabinet)", ha="center", va="center",
        fontsize=11, fontweight="bold", color=INK)

# level-1 folders
l1 = [("Documents", 6), ("Pictures", 28), ("Music", 50), ("Video", 65.5), ("Downloads", 79)]
for t, x in l1:
    box(ax, x, 62, 15.5, 11, border=TEAL, fill="#DDF0ED")
    ax.text(x + 7.75, 67.5, t, ha="center", va="center", fontsize=9.4, fontweight="bold", color=INK)
ax.text(50, 58.5, "level 1 — the keeper's own drawers", ha="center", va="center",
        fontsize=8.6, color=MUTED, style="italic")

# level-2 folders inside Documents
box(ax, 6, 34, 36, 20, border=TEAL, fill=CREAM)
ax.text(24, 50, "inside Documents:", ha="center", va="center", fontsize=8.6,
        fontweight="bold", color=INK)
l2 = [("School", 8.5), ("Home", 21.5), ("Receipts", 33.5)]
for t, x in l2:
    box(ax, x, 37, 10.5, 9, border=TEAL, fill=WHITE)
    ax.text(x + 5.25, 41.5, t, ha="center", va="center", fontsize=8.6, color=INK)
ax.text(24, 31.5, "level 2 — folders inside folders (the tree begins)", ha="center",
        va="center", fontsize=8.6, color=MUTED, style="italic")

# level-3: files inside School
box(ax, 8, 28.5, 33, 4.2, border=ORANGE, fill=WHITE)
ax.text(24.5, 30.6, "school-visit-letter.docx · report.docx · scan.pdf", ha="center",
        va="center", fontsize=7.8, color=INK, family="monospace")
ax.text(24, 23.5, "level 3 — the files themselves, at the tree's leaves", ha="center",
        va="center", fontsize=8.6, color=MUTED, style="italic")

# right panel: the likeness
box(ax, 44, 34, 52, 20, border=ORANGE, fill="#FDE8DF")
ax.text(70, 50, "THE OFFICE CABINET, SAME SHAPE", ha="center", va="center",
        fontsize=9.6, fontweight="bold", color=INK)
ax.text(70, 45, "cabinet = the keeper · drawer = a folder ·", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(70, 41.5, "folder within the drawer = a folder within a folder ·",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(70, 38, "paper = a file. The machine copied the office, exactly.", ha="center",
        va="center", fontsize=8.8, color=INK)

box(ax, 6, 5, 88, 13, border=TEAL, fill=WHITE)
ax.text(50, 13.5, "WHY FOLDERS EXIST: findability — a place for everything, and everything in its place.",
        ha="center", va="center", fontsize=10.0, fontweight="bold", color=INK)
ax.text(50, 9.0, "A thousand files in one folder is a shoebox; the same thousand files in a tree are findable in seconds. Chapter 3 builds the family's own tree.",
        ha="center", va="center", fontsize=8.8, color=MUTED)
save(fig, "lit1_m4_ch2_fig1_cabinet.png")

# ---------------- Figure 2: the family's tree ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The family's tree, drawn — one tree per household, three levels, files at the leaves",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# root
box(ax, 40, 80, 20, 8, border=INK, fill="#E8E8E4")
ax.text(50, 84, "the keeper", ha="center", va="center", fontsize=10, fontweight="bold", color=INK)

# level 1
l1 = [("Documents", 8), ("Pictures", 32), ("Music", 56), ("Video", 74)]
for t, x in l1:
    box(ax, x, 62, 16, 8, border=TEAL, fill="#DDF0ED")
    ax.text(x + 8, 66, t, ha="center", va="center", fontsize=9.6, fontweight="bold", color=INK)
    ax.add_patch(FancyArrowPatch((50, 79.5), (x + 8, 70.5), arrowstyle="-|>",
                 mutation_scale=10, linewidth=1.6, color=MUTED, alpha=0.6))

# level 2 under Documents
box(ax, 6, 44, 44, 10, border=TEAL, fill=WHITE)
l2 = [("School", 9), ("Home", 22), ("Receipts", 33.5)]
for t, x in l2:
    box(ax, x, 46, 11, 5.5, border=TEAL, fill="#DDF0ED")
    ax.text(x + 5.5, 48.75, t, ha="center", va="center", fontsize=8.8, color=INK)
ax.add_patch(FancyArrowPatch((16, 61.5), (28, 54.5), arrowstyle="-|>",
             mutation_scale=10, linewidth=1.6, color=MUTED, alpha=0.6))
ax.text(28, 41.5, "level 2 — the household's own folders (Chapter 3 plans these)", ha="center",
        va="center", fontsize=8.6, color=MUTED, style="italic")

# level 3 under School
box(ax, 6, 22, 44, 14, border=ORANGE, fill=WHITE)
ax.text(28, 32.5, "inside School:", ha="center", va="center", fontsize=8.6,
        fontweight="bold", color=INK)
files3 = ["school-visit-letter.docx", "report-term1.docx", "scan-permission.pdf"]
for i, f in enumerate(files3):
    ax.text(28, 28.5 - i * 3.2, f, ha="center", va="center", fontsize=8.0,
            color=INK, family="monospace")
ax.add_patch(FancyArrowPatch((14.5, 45.5), (28, 36.5), arrowstyle="-|>",
             mutation_scale=10, linewidth=1.6, color=MUTED, alpha=0.6))
ax.text(28, 18.5, "level 3 — files at the leaves; this address reads itself (Chapter 6)", ha="center",
        va="center", fontsize=8.6, color=MUTED, style="italic")

# depth discipline panel
box(ax, 55, 22, 42, 34, border=ORANGE, fill="#FDE8DF")
ax.text(76, 51.5, "THE DEPTH DISCIPLINE", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(76, 46.5, "two to three levels is the craft:", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(76, 42.5, "deep enough to sort, shallow enough", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(76, 39, "to see. Five folders deep, and the", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(76, 35.5, "file hides from its own family —", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(76, 32, "buried, not organised. If a folder holds", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(76, 28.5, "just one file, ask whether the folder", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(76, 25, "earns its keep (it usually does not).", ha="center", va="center",
        fontsize=8.8, color=INK)

box(ax, 6, 5, 88, 11, border=TEAL, fill=WHITE)
ax.text(50, 12.5, "THE HOUSEHOLD'S FIRST TREE, CHAPTER 3'S BUILD: Documents > School, Home, Receipts —",
        ha="center", va="center", fontsize=9.8, fontweight="bold", color=INK)
ax.text(50, 8.5, "plain names in the family's own language; the standard drawers (Pictures, Music, Video) kept for their kinds.",
        ha="center", va="center", fontsize=8.8, color=MUTED)
save(fig, "lit1_m4_ch2_fig2_tree.png")

with open(os.path.join(OUT, "lit1_m4_ch2_figs.json"), "w") as f:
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
