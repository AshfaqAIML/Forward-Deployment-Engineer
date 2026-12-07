#!/usr/bin/env python3
"""Course 1 (lit1) Module 6 Chapter 6 figures — 'Digital Documents and
Productivity Tools'. WM-1 house style. Figures:
  fig1  The formats' wardrobe: txt / docx / pdf / csv / xlsx — what each
        keeps and loses, and when to send which.
  fig2  The productivity kit: one tool per job (notes, lists, calendar,
        cloud docs) and the live table's SUM.
Arithmetic in scripts/lit1_m6_math_check.py (SUM, CSV columns)."""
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

# ---------------- Figure 1: the formats' wardrobe ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The formats' wardrobe — every format keeps something and loses something",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

fmts = [
    (".txt", "the plain note", "keeps: the words alone", "loses: all styling", 3, TEAL),
    (".docx", "the editable letter", "keeps: words + styling, editable", "loses: looks can shift per machine", 22, TEAL),
    (".pdf", "the read-anywhere page", "keeps: the EXACT look, everywhere", "loses: easy editing (on purpose)", 41, ORANGE),
    (".csv", "the table as plain text", "keeps: rows and columns, any tool", "loses: formulas, styling", 60, TEAL),
    (".xlsx", "the LIVE table", "keeps: the numbers that CALCULATE", "loses: nothing — the machine's ledger", 79, ORANGE),
]
for ext, t, k, l, x, c in fmts:
    box(ax, x, 50, 18, 26, border=c, fill="#DDF0ED" if c == TEAL else "#FDE8DF")
    ax.text(x + 9, 68, ext, ha="center", va="center", fontsize=11, fontweight="bold", color=c, family="monospace")
    ax.text(x + 9, 63, t, ha="center", va="center", fontsize=7.8, fontweight="bold", color=INK)
    ax.text(x + 9, 57, k, ha="center", va="center", fontsize=6.8, color=INK)
    ax.text(x + 9, 53, l, ha="center", va="center", fontsize=6.8, color=MUTED)

# the send rule
box(ax, 6, 30, 88, 14, border=TEAL, fill=WHITE)
ax.text(50, 39.5, "WHEN TO SEND WHICH (the wardrobe's rule)", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(50, 35.5, "to be READ, not changed → PDF · to be EDITED → docx · to be CALCULATED → xlsx;",
        ha="center", va="center", fontsize=9.2, color=INK)
ax.text(50, 32, "to be READ BY ANY MACHINE → csv · to be SKIMMED → txt. One tool per job: the letter is not a spreadsheet.",
        ha="center", va="center", fontsize=9.2, color=INK)

# the live table
box(ax, 6, 6, 88, 20, border=INK, fill=WHITE)
ax.text(50, 21.5, "THE LIVE TABLE (xlsx) — the numbers that calculate", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
rows = [("B2", "12.50", "the bus fares"), ("B3", "8.20", "the library fine"), ("B4", "15.75", "the school trip"),
        ("B5", "4.30", "the photocopies"), ("B6", "=SUM(B2:B5)", "40.75 — and it FOLLOWS")]
for i, (a, b, c2) in enumerate(rows):
    y = 17.5 - i * 2.6
    ax.text(14, y, a, ha="left", va="center", fontsize=8.2, color=MUTED, family="monospace")
    ax.text(24, y, b, ha="left", va="center", fontsize=8.2, fontweight="bold" if i == 4 else False,
            color=TEAL if i == 4 else INK, family="monospace")
    ax.text(34, y, c2, ha="left", va="center", fontsize=8.0, color=INK)
ax.text(72, 15, "change B2 to 15.00 and the", ha="left", va="center", fontsize=8.2, color=MUTED)
ax.text(72, 12.5, "total becomes 43.25 — no", ha="left", va="center", fontsize=8.2, color=MUTED)
ax.text(72, 10, "retyping, no arithmetic:", ha="left", va="center", fontsize=8.2, color=MUTED)
ax.text(72, 7.5, "the machine's ledger, alive.", ha="left", va="center", fontsize=8.2, color=TEAL, fontweight="bold")
save(fig, "lit1_m6_ch6_fig1_wardrobe.png")

# ---------------- Figure 2: the productivity kit ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The productivity kit — one tool per job, the shortcuts as the speed",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

tools = [
    ("NOTES", "the thoughts' drawer —", "captured where they land", TEAL, 3),
    ("LISTS", "the errands' checkmarks —", "the shopping, the packing", TEAL, 27),
    ("CALENDAR", "the appointments' shelf —", "the dates kept, the reminders set", TEAL, 51),
    ("CLOUD DOCS", "the shared page — two people,", "one document (Chapter 8's doors)", ORANGE, 75),
]
for t, l1, l2, c, x in tools:
    box(ax, x, 56, 22, 20, border=c, fill="#DDF0ED" if c == TEAL else "#FDE8DF")
    ax.text(x + 11, 70, t, ha="center", va="center", fontsize=9.6, fontweight="bold", color=INK)
    ax.text(x + 11, 64, l1, ha="center", va="center", fontsize=7.8, color=INK)
    ax.text(x + 11, 60, l2, ha="center", va="center", fontsize=7.8, color=MUTED)

# shortcuts
box(ax, 6, 36, 88, 16, border=TEAL, fill=WHITE)
ax.text(50, 47.5, "THE SHORTCUTS — Module 4 Ch5's acts, at typing speed", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(50, 43.5, "Ctrl+C copy · Ctrl+X cut · Ctrl+V paste · Ctrl+Z undo · Ctrl+F find · Ctrl+S save —",
        ha="center", va="center", fontsize=9.6, color=INK, fontweight="bold")
ax.text(50, 39.5, "the acts the hands already know, minus the menus: the fastest furniture in every tool.",
        ha="center", va="center", fontsize=9.0, color=MUTED)

box(ax, 6, 14, 88, 18, border=ORANGE, fill="#FDE8DF")
ax.text(50, 27.5, "THE TEMPLATES AND THE TIME MACHINE", ha="center", va="center",
        fontsize=10, fontweight="bold", color=ORANGE)
ax.text(50, 23.5, "the letter's skeleton saved (start from last month's, not from blank) — the template",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 20, "is the family's voice, reusable; and the cloud docs' VERSION HISTORY (Chapter 8's time machine)",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 16.5, "makes every accident recoverable: the paragraph deleted in panic, walked back in one click.",
        ha="center", va="center", fontsize=9.0, color=MUTED)

ax.text(50, 8.5, "THE AUDIT: what does the family make weekly? (letters, lists, tables, notes) — one tool per job, the kit sized to the household.",
        ha="center", va="center", fontsize=9.4, color=INK, fontweight="bold")
save(fig, "lit1_m6_ch6_fig2_kit.png")

with open(os.path.join(OUT, "lit1_m6_ch6_figs.json"), "w") as f:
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
