#!/usr/bin/env python3
"""Course 1 (lit1) Module 5 Chapter 5 figures — 'Searching for
Information Online'. WM-1 house style. Figures:
  fig1  The town's index: how a search engine works in three honest
        steps (read the web, keep the catalogue, rank the answers).
  fig2  The results page, read honestly: the search box, the sponsored
        box marked, the organic results, the snippet read first.
Arithmetic in scripts/lit1_m5_math_check.py (steps count)."""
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

# ---------------- Figure 1: the town's index ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The town's index — how a search engine works, in three honest steps",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

steps = [
    ("1. READ", "the web is walked, page by page,", "and every page's words are noted", TEAL, "#DDF0ED", 4),
    ("2. KEEP", "the notes go into one enormous", "catalogue — the index", ORANGE, "#FDE8DF", 35.5),
    ("3. RANK", "your keywords are looked up,", "and the likely pages are listed in order", INK, "#E8E8E4", 67),
]
for t, l1, l2, c, fl, x in steps:
    box(ax, x, 52, 29, 26, border=c, fill=fl)
    ax.text(x + 14.5, 70, t, ha="center", va="center", fontsize=11, fontweight="bold", color=INK)
    ax.text(x + 14.5, 62.5, l1, ha="center", va="center", fontsize=8.4, color=INK)
    ax.text(x + 14.5, 58.5, l2, ha="center", va="center", fontsize=8.4, color=INK)
    if x < 67:
        ax.add_patch(FancyArrowPatch((x + 29.5, 65), (x + 35, 65), arrowstyle="-|>",
                     mutation_scale=12, linewidth=2.0, color=MUTED))

ax.text(50, 45.5, "the honest consequences, said plainly:", ha="center", va="center",
        fontsize=10.0, color=INK, fontweight="bold")
box(ax, 6, 22, 88, 20, border=TEAL, fill=WHITE)
ax.text(50, 37, "1) the index is a LIBRARIAN'S catalogue, not a promise: it lists pages, it does not vouch for them (Chapter 4's checklist still runs);",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 33, "2) the index only knows what it has READ — a page it missed will not appear, however good it is;",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 29, "3) the ORDER of the list is the engine's guess at what you meant — a guess keyed to your WORDS,",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 25, "which is why the keyword craft (choosing nouns plus the distinguishing word) decides the answers you get.",
        ha="center", va="center", fontsize=8.8, color=TEAL, fontweight="bold")

box(ax, 6, 6, 88, 12, border=MUTED, fill="#E8E8E4")
ax.text(50, 14, "THE TWO BARS, KEPT SEPARATE (Chapter 3): the ADDRESS BAR takes places you know (typed exactly);",
        ha="center", va="center", fontsize=9.2, fontweight="bold", color=INK)
ax.text(50, 10, "the SEARCH BOX takes questions — and hands back a list of leads, not answers. The judgement stays yours.",
        ha="center", va="center", fontsize=9.0, color=MUTED)
save(fig, "lit1_m5_ch5_fig1_index.png")

# ---------------- Figure 2: the results page, read honestly ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The results page, read honestly — leads, not answers",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# search box
box(ax, 8, 82, 84, 7, border=TEAL, fill="#DDF0ED")
ax.text(11, 85.5, "summer reading hours town library", ha="left", va="center",
        fontsize=9.6, fontweight="bold", color=INK, family="monospace")
ax.text(50, 77.5, "the keywords: nouns plus the distinguishing word — no 'please', no full question",
        ha="center", va="center", fontsize=8.4, color=MUTED, style="italic")

# sponsored box
box(ax, 8, 56, 84, 17, border=ORANGE, fill="#FDE8DF")
ax.text(13, 68.5, "SPONSORED", ha="left", va="center", fontsize=8.2, fontweight="bold", color=ORANGE)
ax.text(13, 65.5, "Books R Us — summer sales!", ha="left", va="center", fontsize=8.8, color=INK)
ax.text(13, 62.5, "booksrus.example", ha="left", va="center", fontsize=7.8, color=MUTED, family="monospace")
ax.text(50, 58.5, "PAID placement — first on the page, last in trust: read the mark, judge like any shop (Chapter 4)",
        ha="center", va="center", fontsize=8.2, color=ORANGE)

# organic results
res = [("Summer reading — the town library", "www.library.town/events",
        "Story hour every Saturday; the summer list is posted each June..."),
       ("Opening hours — the town library", "www.library.town/hours",
        "The reading room opens at nine; closed Sundays.")]
y = 46
for title, addr, snip in res:
    ax.text(10, y, title, ha="left", va="center", fontsize=9.0, fontweight="bold", color=TEAL)
    ax.text(10, y - 3.5, addr, ha="left", va="center", fontsize=7.8, color=MUTED, family="monospace")
    ax.text(10, y - 7, snip, ha="left", va="center", fontsize=7.8, color=INK)
    y -= 14
ax.text(50, 26.5, "the organic results: the address read (whose roof?), the SNIPPET read before the click —",
        ha="center", va="center", fontsize=8.8, color=INK, fontweight="bold")
ax.text(50, 23, "the snippet is the index's own summary; the page is the truth (Chapter 4's checklist, on arrival).",
        ha="center", va="center", fontsize=8.6, color=MUTED)

box(ax, 8, 6, 84, 13, border=TEAL, fill=WHITE)
ax.text(50, 14.5, "THE HONEST READ, IN ORDER: 1) the sponsored mark, noted;  2) the address, read;",
        ha="center", va="center", fontsize=9.2, fontweight="bold", color=INK)
ax.text(50, 10.5, "3) the snippet, read;  4) the click;  5) the page judged by the checklist — leads, then judgement, then answers.",
        ha="center", va="center", fontsize=8.8, color=INK)
save(fig, "lit1_m5_ch5_fig2_results.png")

with open(os.path.join(OUT, "lit1_m5_ch5_figs.json"), "w") as f:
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
