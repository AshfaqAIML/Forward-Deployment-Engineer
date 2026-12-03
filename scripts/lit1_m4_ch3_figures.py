#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 3 figures — 'Creating and
Organising Folders'. WM-1 house style. Figures:
  fig1  The build, drawn: the ceremony per folder and the family's tree
        standing at the end of the chapter's build — planned, built,
        populated.
  fig2  The gathering: the census's scattered parcels (Downloads, the
        phone, the camera card, the Desktop pile) flowing into their
        folders in the new tree — with the unknowns held for Chapter 4.
Arithmetic in scripts/lit1_m4_math_check.py (folders built, files
gathered)."""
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

# ---------------- Figure 1: the build ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The build, drawn — the sketch becomes the tree: ceremony per folder, cargo per folder",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# the plan column
box(ax, 3, 50, 27, 34, border=ORANGE, fill="#FDE8DF")
ax.text(16.5, 78.5, "1. THE SKETCH (on paper)", ha="center", va="center",
        fontsize=9.6, fontweight="bold", color=INK)
ax.text(16.5, 72.5, "the census's families,", ha="center", va="center", fontsize=8.6, color=INK)
ax.text(16.5, 69.5, "named in plain words:", ha="center", va="center", fontsize=8.6, color=INK)
for i, t in enumerate(["School", "Home", "Receipts"]):
    ax.text(16.5, 65 - i * 3.6, "· " + t, ha="center", va="center", fontsize=8.8,
            color=INK, fontweight="bold")
ax.text(16.5, 54.5, "defended: 2 levels, every", ha="center", va="center",
        fontsize=8.2, color=MUTED)
ax.text(16.5, 51.8, "folder earns its keep", ha="center", va="center", fontsize=8.2, color=MUTED)

# the build column
box(ax, 36, 50, 27, 34, border=TEAL, fill="#DDF0ED")
ax.text(49.5, 78.5, "2. THE BUILD (ceremony)", ha="center", va="center",
        fontsize=9.6, fontweight="bold", color=INK)
ax.text(49.5, 72.5, "per folder, three steps:", ha="center", va="center", fontsize=8.6, color=INK)
ax.text(49.5, 68.5, "open the parent,", ha="center", va="center", fontsize=8.8, color=INK)
ax.text(49.5, 65.5, "New Folder,", ha="center", va="center", fontsize=8.8, color=INK)
ax.text(49.5, 62.5, "name it immediately", ha="center", va="center", fontsize=8.8, color=INK)
ax.text(49.5, 57, "watched in the tree view:", ha="center", va="center", fontsize=8.2, color=MUTED)
ax.text(49.5, 54.3, "the map grows branch", ha="center", va="center", fontsize=8.2, color=MUTED)
ax.text(49.5, 51.6, "by branch", ha="center", va="center", fontsize=8.2, color=MUTED)

# the populate column
box(ax, 70, 50, 27, 34, border=TEAL, fill=WHITE)
ax.text(83.5, 78.5, "3. THE CARGO (gather)", ha="center", va="center",
        fontsize=9.6, fontweight="bold", color=INK)
ax.text(83.5, 72.5, "the scattered files", ha="center", va="center", fontsize=8.6, color=INK)
ax.text(83.5, 69.5, "move home, by kind:", ha="center", va="center", fontsize=8.6, color=INK)
ax.text(83.5, 65.5, "letters to School,", ha="center", va="center", fontsize=8.8, color=INK)
ax.text(83.5, 62.5, "records to Home,", ha="center", va="center", fontsize=8.8, color=INK)
ax.text(83.5, 59.5, "receipts to Receipts", ha="center", va="center", fontsize=8.8, color=INK)
ax.text(83.5, 54.5, "confirm both ends:", ha="center", va="center", fontsize=8.2, color=MUTED)
ax.text(83.5, 51.8, "arrived here, gone there", ha="center", va="center", fontsize=8.2, color=MUTED)

# the standing tree
box(ax, 6, 22, 88, 22, border=INK, fill=WHITE)
ax.text(50, 39.5, "THE TREE, STANDING AT CHAPTER'S END", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
tree = [("Documents", 12), ("School", 32), ("Home", 48), ("Receipts", 64), ("Pictures", 80)]
for i, (t, x) in enumerate(tree):
    box(ax, x, 27, 14, 7.5, border=TEAL, fill="#DDF0ED")
    ax.text(x + 7, 30.75, t, ha="center", va="center", fontsize=8.8, fontweight="bold", color=INK)
    if i > 0:
        ax.add_patch(FancyArrowPatch((19, 30.75), (x - 0.5, 30.75), arrowstyle="-",
                     linewidth=1.2, color=MUTED, alpha=0.4))

box(ax, 6, 5, 88, 12, border=TEAL, fill=WHITE)
ax.text(50, 13, "THE TIDY HABITS THAT KEEP IT: two minutes a week (new arrivals filed); the quarterly hour",
        ha="center", va="center", fontsize=9.6, fontweight="bold", color=INK)
ax.text(50, 8.8, "reads the tree against the sketch (the discipline's three questions) — and reorganising is a decision, not a hobby.",
        ha="center", va="center", fontsize=8.8, color=MUTED)
save(fig, "lit1_m4_ch3_fig1_build.png")

# ---------------- Figure 2: the gathering ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The gathering — the census's scattered parcels, brought home",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# sources on the left
srcs = [("DOWNLOADS", "the arrivals shoebox:\ninstallers, PDFs, tickets", 74),
        ("THE DESKTOP PILE", "the visible shoebox:\nwhatever landed in view", 52),
        ("PHONE + CAMERA CARD", "the fleet's uniques:\nphotographs never copied", 30)]
for t, s, y in srcs:
    box(ax, 3, y, 30, 16, border=ORANGE, fill="#FDE8DF")
    ax.text(18, y + 12, t, ha="center", va="center", fontsize=9.2, fontweight="bold", color=INK)
    ax.text(18, y + 6, s, ha="center", va="center", fontsize=7.8, color=MUTED)

# destinations on the right
dsts = [("Documents > School", "letters, reports, permissions", 74),
        ("Documents > Home", "records, scans, drafts", 56),
        ("Documents > Receipts", "the shoebox's PDFs, by year", 38),
        ("Pictures", "photographs, copied off the fleet", 20)]
for t, s, y in dsts:
    box(ax, 64, y, 33, 13, border=TEAL, fill="#DDF0ED")
    ax.text(80.5, y + 9, t, ha="center", va="center", fontsize=9.0, fontweight="bold", color=INK)
    ax.text(80.5, y + 4.5, s, ha="center", va="center", fontsize=7.8, color=MUTED)

# flows
for sy, dy in [(82, 80), (60, 62), (38, 44), (38, 26)]:
    ax.add_patch(FancyArrowPatch((34, sy), (63, dy), arrowstyle="-|>",
                 mutation_scale=12, linewidth=1.8, color=MUTED, alpha=0.65))

# the unknowns
box(ax, 20, 4, 60, 14, border=INK, fill=WHITE)
ax.text(50, 13.5, "HELD FOR CHAPTER 4: the unknowns (0 KB fragments, 'final_FINAL(2)s', strange endings)",
        ha="center", va="center", fontsize=9.4, fontweight="bold", color=INK)
ax.text(50, 9.0, "sorted into one Honest Wait folder — diagnosis before clicks: read the name, weigh the file, then decide.",
        ha="center", va="center", fontsize=8.6, color=MUTED)

ax.text(50, 30.5, "THE GATHERING'S RULE: every parcel is either filed home, or honestly waiting —",
        ha="center", va="center", fontsize=10.0, color=INK, fontweight="bold")
ax.text(50, 26.5, "nothing is deleted by reflex, and nothing is left loose.",
        ha="center", va="center", fontsize=10.0, color=MUTED)
save(fig, "lit1_m4_ch3_fig2_gather.png")

with open(os.path.join(OUT, "lit1_m4_ch3_figs.json"), "w") as f:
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
