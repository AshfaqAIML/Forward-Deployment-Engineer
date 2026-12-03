#!/usr/bin/env python3
"""Course 1 (lit1) Module 6 Chapter 7 figures — 'Introduction to the
Command Line'. WM-1 house style. Figures:
  fig1  The terminal: the prompt (where am I, who's listening), the
        command as a sentence (verb + thing), the window's direct line.
  fig2  The five commands: pwd / ls / cd / mkdir / cat as cards, with
        the Windows accents noted and the no-bin caution beneath.
Arithmetic in scripts/lit1_m6_math_check.py (commands, path steps)."""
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
RED = "#C0392B"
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

# ---------------- Figure 1: the terminal ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The terminal — the household's direct line: commands as sentences, the prompt as the place",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# the terminal window
box(ax, 6, 40, 88, 44, border=INK, fill="#222828", lw=2.6)
lines = [
    ("C:\\Users\\Ada>", "the PROMPT: where you are, and that the household is listening", "#9ad1c8"),
    ("cd Documents", "the command: a verb ('walk') and a thing ('into Documents')", "#e8e4d8"),
    ("cd School", "another walk, deeper (the paths of Module 4 Ch6, typed)", "#e8e4d8"),
    ("dir", "the verb 'list what's here' (Windows' accent) — the drawer's contents, written", "#e8e4d8"),
    ("type school-visit-letter.docx", "the verb 'read aloud' — the file's contents, printed", "#e8e4d8"),
]
y = 76
for cmd, note, col in lines:
    ax.text(10, y, cmd, ha="left", va="center", fontsize=9.4, fontweight="bold",
            color=col, family="monospace")
    ax.text(50, y - 3.4, note, ha="left", va="center", fontsize=7.2, color="#8a9494")
    y -= 8

box(ax, 6, 24, 88, 12, border=TEAL, fill="#DDF0ED")
ax.text(50, 31.5, "WHY LEARN IT: the professionals' road (the FDE's craft — the servers have no mouse),",
        ha="center", va="center", fontsize=9.4, fontweight="bold", color=INK)
ax.text(50, 27.5, "the power tool the explorer wraps (every click was a command), and the habit of PRECISE speech —",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 23.5, "the machine is literal (Module 1's clerk), and the terminal is where literalness is the interface.",
        ha="center", va="center", fontsize=9.0, color=MUTED)

box(ax, 6, 6, 88, 14, border=RED, fill="#FDE8DF")
ax.text(50, 15.5, "THE CAUTION, FIRST: the terminal has NO BIN", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=RED)
ax.text(50, 11.5, "the delete command is real the moment Enter is pressed — no recovery room (Chapter 5's bin is the",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 7.5, "explorer's furniture, not the terminal's). The drill's rule: walk and read and make — delete nothing while learning.",
        ha="center", va="center", fontsize=9.0, color=MUTED)
save(fig, "lit1_m6_ch7_fig1_terminal.png")

# ---------------- Figure 2: the five commands ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The five commands — the household's first sentences, both accents",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

cmds = [
    ("pwd / cd", "'where am I?' — the prompt prints", "the current address (Module 4 Ch6's)", TEAL, 1),
    ("dir / ls", "'what's here?' — the drawer's", "contents, written", TEAL, 2),
    ("cd", "'walk' — into the named folder, or '..' one level up", "(the tree walked by sentence)", TEAL, 3),
    ("mkdir", "'make a drawer' — the folder created,", "then seen in the explorer (both windows, one tree)", ORANGE, 4),
    ("cat / type", "'read aloud' — the file's contents", "printed, opened by the reading", TEAL, 5),
]
y = 74
for t, l1, l2, c, n in cmds:
    box(ax, 4, y - 12, 60, 14, border=c, fill="#DDF0ED" if c == TEAL else "#FDE8DF")
    ax.text(7, y - 3, f"{n}.", ha="left", va="center", fontsize=11, fontweight="bold", color=c)
    ax.text(13, y - 3, t, ha="left", va="center", fontsize=9.8, fontweight="bold", color=INK, family="monospace")
    ax.text(13, y - 7, l1, ha="left", va="center", fontsize=8.2, color=INK)
    ax.text(13, y - 10.5, l2, ha="left", va="center", fontsize=8.2, color=MUTED)
    y -= 16

# accents
box(ax, 68, 38, 29, 42, border=ORANGE, fill="#FDE8DF")
ax.text(82.5, 74.5, "TWO ACCENTS", ha="center", va="center", fontsize=10, fontweight="bold", color=ORANGE)
ax.text(82.5, 69.5, "same craft, different words", ha="center", va="center", fontsize=8.4, color=INK)
ax.text(82.5, 64, "walk:  cd  (both)", ha="center", va="center", fontsize=8.4, color=INK, family="monospace")
ax.text(82.5, 60.5, "list:  dir  /  ls", ha="center", va="center", fontsize=8.4, color=INK, family="monospace")
ax.text(82.5, 57, "read:  type  /  cat", ha="center", va="center", fontsize=8.4, color=INK, family="monospace")
ax.text(82.5, 53.5, "make:  mkdir  (both)", ha="center", va="center", fontsize=8.4, color=INK, family="monospace")
ax.text(82.5, 48, "Module 3 Ch4's lesson,", ha="center", va="center", fontsize=7.8, color=MUTED)
ax.text(82.5, 45, "at sentence scale: the", ha="center", va="center", fontsize=7.8, color=MUTED)
ax.text(82.5, 42, "route is the truth; the", ha="center", va="center", fontsize=7.8, color=MUTED)
ax.text(82.5, 39, "word is the household's.", ha="center", va="center", fontsize=7.8, color=MUTED)

box(ax, 6, 14, 88, 18, border=TEAL, fill=WHITE)
ax.text(50, 27.5, "THE MINI-TOUR (the first session, rehearsed)", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(50, 23.5, "pwd (where am I?) → cd Documents → cd School → dir/ls (the letters!) → cat/type the letter →",
        ha="center", va="center", fontsize=9.0, color=INK, fontweight="bold")
ax.text(50, 20, "cd .. (up one level) → the explorer opened beside it: BOTH windows on the same tree —",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 16.5, "the walk done by sentence and by click, proving they are two dialects of one craft.",
        ha="center", va="center", fontsize=9.0, color=MUTED)

ax.text(50, 8.5, "The course's close: Modules 1-6 recited — the machine, the files, the roads, the safety, the tools, the direct line.",
        ha="center", va="center", fontsize=9.6, color=INK, fontweight="bold")
save(fig, "lit1_m6_ch7_fig2_commands.png")

with open(os.path.join(OUT, "lit1_m6_ch7_figs.json"), "w") as f:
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
