#!/usr/bin/env python3
"""Course 2 (fm) Module 1 figures — chapters 1-7, WM-1 house style.
Figures (file names must match the data files' figure.file fields):
  Ch1: fig1 digits+street, fig2 place value
  Ch2: fig1 four verbs, fig2 columns, fig3 division+remainder
  Ch3: fig1 BIDMAS lanes, fig2 staircase+traps, fig3 formula shapes
  Ch4: fig1 street extended, fig2 walks, fig3 sign rules
  Ch5: fig1 tray reading, fig2 equivalence, fig3 joining
  Ch6: fig1 ladder below one, fig2 computing, fig3 rounding
  Ch7: fig1 powers, fig2 roots+areas, fig3 units+conversions
Arithmetic in scripts/fm_m1_math_check.py."""
import json
import os

import matplotlib.font_manager as fm
fm.fontManager.addfont('/usr/share/fonts/truetype/chinese/NotoSansSC-Regular.ttf')
fm.fontManager.addfont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch, Rectangle

plt.rcParams['font.sans-serif'] = ['Noto Sans SC', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

TEAL = "#15857A"
ORANGE = "#FF6A3B"
RED = "#C0392B"
INK = "#1A2B32"
MUTED = "#6B7480"
CREAM = "#F4F1E9"
WHITE = "#FFFFFF"
LT = "#DDF0ED"   # light teal fill
LO = "#FDE8DF"   # light orange fill
LY = "#F6E8C8"   # light yellow fill

OUT = "/home/z/my-project/scripts/assets"
os.makedirs(OUT, exist_ok=True)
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

def arrow(ax, x1, y1, x2, y2, color=ORANGE, lw=2.4, style='-|>', mut=14):
    ax.add_patch(FancyArrowPatch((x1, y1), (x2, y2), arrowstyle=style,
                 mutation_scale=mut, linewidth=lw, color=color))

def title(ax, text, y=94.5, size=13.5):
    ax.text(50, y, text, ha="center", va="center", fontsize=size,
            fontweight="bold", color=INK)

def base_fig(figsize=(9.6, 6.2)):
    fig = plt.figure(figsize=figsize, dpi=160, constrained_layout=True, facecolor=CREAM)
    ax = fig.add_subplot(111)
    ax.set_facecolor(CREAM)
    ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
    return fig, ax

# =============== Chapter 1 ===============
# fig1: the ten digits + the number line + odd/even
fig, ax = base_fig()
title(ax, "The ten digits and the street they live on")
box(ax, 4, 76, 92, 16, border=TEAL, fill=LT)
ax.text(50, 88, "THE WHOLE ALPHABET — TEN SYMBOLS, NO MORE", ha="center",
        fontsize=10.5, fontweight="bold", color=TEAL)
for i, d in enumerate("0123456789"):
    dx = 10 + i * 9
    box(ax, dx - 3.4, 79, 6.8, 6.2, border=INK if d != "0" else ORANGE,
        fill=WHITE, lw=2.0 if d != "0" else 3.0)
    ax.text(dx, 82.1, d, ha="center", va="center", fontsize=15, fontweight="bold",
            color=INK if d != "0" else ORANGE)
ax.text(50, 76.8, "the ZERO is drawn apart: it is not nothing — it is the placeholder that guards positions (407, not 47)",
        ha="center", fontsize=8.6, color=MUTED)

# number line
box(ax, 4, 38, 92, 33, border=MUTED, fill=WHITE, lw=1.6)
ax.text(50, 67.5, "THE STREET — whole numbers stepping right, equal strides", ha="center",
        fontsize=10.2, fontweight="bold", color=INK)
line_y = 56
ax.plot([8, 92], [line_y, line_y], color=INK, lw=2.0)
for i in range(9):
    x = 10 + i * 10
    ax.plot([x, x], [line_y - 2.2, line_y + 2.2], color=INK, lw=2.0)
    ax.text(x, line_y - 6.5, str(i), ha="center", fontsize=9.5, color=INK,
            fontweight="bold" if i % 2 == 0 else "normal")
    lab = "even" if i % 2 == 0 else "odd"
    ax.text(x, line_y + 4.6, lab, ha="center", fontsize=6.8,
            color=TEAL if i % 2 == 0 else ORANGE)
ax.text(50, 41.5, "further RIGHT means bigger · neighbours are one apart · the last digit settles odd/even (0,2,4,6,8 = even)",
        ha="center", fontsize=8.4, color=MUTED)
ax.text(50, 44.8, "3,250 and 325 are whole neighbourhoods apart — the comma marks the district boundary",
        ha="center", fontsize=8.8, color=RED)

# bottom: what's coming
box(ax, 4, 4, 92, 28, border=ORANGE, fill=LY)
ax.text(50, 28.5, "THE STREET IS NOT FINISHED", ha="center", fontsize=10.2,
        fontweight="bold", color=ORANGE)
ax.text(50, 22.5, "Chapter 4 extends it BELOW ZERO (temperatures, debts) — the street walks left of 0 too",
        ha="center", fontsize=8.8, color=INK)
ax.text(50, 17.5, "Chapters 5 and 6 build houses BETWEEN the ones you see (fractions, decimals)",
        ha="center", fontsize=8.8, color=INK)
ax.text(50, 10.5, "Place the stall's counts on it: 25 · 47 · 112 (past 100) · 3,250 (far off the page —\nand that distance IS the size)",
        ha="center", fontsize=8.8, color=INK)
save(fig, "fm_m1_ch1_fig1_digits.png")

# fig2: place value — the four-column table + ten-times ladder + the slide
fig, ax = base_fig()
title(ax, "Place value — the position decides the size")
# four-column table
box(ax, 4, 40, 54, 50, border=TEAL, fill=WHITE)
ax.text(31, 86.5, "4,307 IN THE FOUR-COLUMN TABLE", ha="center", fontsize=10.5,
        fontweight="bold", color=TEAL)
cols = [("thousands", 4, "4,000"), ("hundreds", 3, "300"), ("tens", 0, "0"),
        ("ones", 7, "7")]
cw = 11.5
for i, (name, digit, val) in enumerate(cols):
    cx = 8.5 + i * 12.5
    box(ax, cx, 66, cw, 14, border=INK, fill=LT if digit else WHITE)
    ax.text(cx + cw/2, 73, str(digit), ha="center", va="center", fontsize=17,
            fontweight="bold", color=INK)
    ax.text(cx + cw/2, 62.5, name, ha="center", fontsize=7.2, color=MUTED)
    ax.text(cx + cw/2, 58.5, val, ha="center", fontsize=8.6, fontweight="bold", color=TEAL)
ax.text(31, 51.5, "the pieces sum back: 4,000 + 300 + 0 + 7 = 4,307", ha="center",
        fontsize=9.0, color=INK)
ax.text(31, 46.5, "the ZERO is said aloud — empty positions are never skipped", ha="center",
        fontsize=8.2, color=ORANGE)

# ten-times ladder
box(ax, 62, 40, 34, 50, border=ORANGE, fill=WHITE)
ax.text(79, 86.5, "THE TEN-TIMES LADDER", ha="center", fontsize=10.5,
        fontweight="bold", color=ORANGE)
rungs = [("1,000", 79), ("100", 71.5), ("10", 64), ("1", 56.5)]
for lab, y in rungs:
    ax.plot([66, 92], [y - 3.4, y - 3.4], color=MUTED, lw=1.4)
    ax.text(67.5, y - 7.5, lab, ha="left", fontsize=10, fontweight="bold", color=INK)
ax.text(79, 49, "each rung up multiplies by ten\n1 ten beats 9 ones — the exchange rate is fixed",
        ha="center", fontsize=7.8, color=MUTED)
arrow(ax, 88, 78.5, 88, 55, color=ORANGE, lw=2.0)
ax.text(89.5, 66, "× 10", fontsize=8.5, color=ORANGE, fontweight="bold")

# the slide
box(ax, 4, 4, 92, 32, border=RED, fill=LO)
ax.text(50, 31.5, "THE NEAR-DISASTER — 3,250 READ AS 325", ha="center", fontsize=10.2,
        fontweight="bold", color=RED)
ax.text(22, 24, "3,250", ha="center", fontsize=20, fontweight="bold", color=INK)
ax.text(22, 17, "3 thousands, 2 hundreds,\n5 tens, 0 ones — correct",
        ha="center", fontsize=8.2, color=INK)
ax.text(50, 23.5, "→", ha="center", fontsize=22, color=RED)
ax.text(78, 24, "325", ha="center", fontsize=20, fontweight="bold", color=RED)
ax.text(78, 17, "the thousands digit missing —\nalmost TEN TIMES smaller",
        ha="center", fontsize=8.2, color=RED)
ax.text(50, 8.5, "the gap: 3,250 − 325 = 2,925 cable ties — one missing digit changed the order by thousands",
        ha="center", fontsize=9.0, color=INK)
save(fig, "fm_m1_ch1_fig2_place.png")

# =============== Chapter 2 ===============
# fig1: the four verbs + direction test + three beats
fig, ax = base_fig()
title(ax, "The four verbs — and the story cues that call them")
panels = [
    ("JOIN  (+)", "altogether · in total\ncombined · sum", "57 + 144 = 201\n\"how many passed\nthrough hands?\"", TEAL, LT),
    ("REMOVE  (−)", "left · remaining\ndifference · change", "144 − 57 = 87\n\"what remains?\"", ORANGE, LO),
    ("REPEAT  (×)", "each crate holds\nrows of · per box", "6 × 24 = 144\n\"six equal crates\"", TEAL, LT),
    ("SHARE  (÷)", "shared equally\nper box · each gets", "87 ÷ 6 = 14 r 3\n\"how many bags?\"", ORANGE, LO),
]
for i, (verb, cues, ex, border, fill) in enumerate(panels):
    px = 4 + (i % 2) * 47
    py = 58 - (i // 2) * 27
    box(ax, px, py, 45, 24, border=border, fill=fill)
    ax.text(px + 22.5, py + 20, verb, ha="center", fontsize=11, fontweight="bold", color=border)
    ax.text(px + 22.5, py + 14, cues, ha="center", fontsize=7.6, color=MUTED)
    ax.text(px + 22.5, py + 5.5, ex, ha="center", fontsize=8.8, color=INK, fontweight="bold")

# direction test strip
box(ax, 4, 22, 92, 22, border=INK, fill=WHITE)
ax.text(50, 41, "THE 'EACH' DIRECTION TEST — the word points both ways; the givens settle it",
        ha="center", fontsize=9.6, fontweight="bold", color=INK)
ax.text(27, 34, "per-item GIVEN, total ASKED\n→ MULTIPLY", ha="center", fontsize=8.8,
        color=TEAL, fontweight="bold")
ax.text(27, 28, "\"each box holds 6; there are 24 boxes —\nhow many rolls?\"  6 × 24 = 144",
        ha="center", fontsize=7.6, color=INK)
ax.text(50, 32.5, "vs", ha="center", fontsize=11, color=MUTED, fontweight="bold")
ax.text(73, 34, "total GIVEN, count ASKED\n→ DIVIDE", ha="center", fontsize=8.8,
        color=ORANGE, fontweight="bold")
ax.text(73, 28, "\"144 rolls into boxes of 6 —\nhow many boxes?\"  144 ÷ 6 = 24",
        ha="center", fontsize=7.6, color=INK)

# three beats
box(ax, 4, 4, 92, 15, border=TEAL, fill=LT)
ax.text(50, 15.5, "THE RHYTHM:  estimate → compute → compare", ha="center", fontsize=9.8,
        fontweight="bold", color=TEAL)
ax.text(50, 9, "144 − 57:  estimate 140 − 60 = 80  ·  compute 87  ·  \"close — accept\" (870 would be ten times off: RECOMPUTE)",
        ha="center", fontsize=8.4, color=INK)
save(fig, "fm_m1_ch2_fig1_verbs.png")

# fig2: the columns — 144 − 57 with borrows + reverse
fig, ax = base_fig()
title(ax, "The columns at work — borrows as ladder exchanges, then the proof by reverse")
# subtraction panel
box(ax, 4, 34, 44, 56, border=ORANGE, fill=WHITE)
ax.text(26, 85.5, "144 − 57, BORROWS SPOKEN", ha="center", fontsize=10.2,
        fontweight="bold", color=ORANGE)
col_x = [14, 24, 34]
digits_top = ["1", "4", "4"]
digits_bot = ["", "5", "7"]
for i in range(3):
    ax.text(col_x[i], 76, digits_top[i], ha="center", fontsize=17, fontweight="bold", color=INK)
    ax.text(col_x[i], 66, digits_bot[i], ha="center", fontsize=17, fontweight="bold", color=INK)
ax.plot([10, 38], [71.5, 71.5], color=INK, lw=2.0)
ax.text(42, 71.5, "−", fontsize=15, color=INK, fontweight="bold")
ax.text(26, 55, "87", ha="center", fontsize=21, fontweight="bold", color=TEAL)
ax.text(26, 47.5, "ones: 4 under 7 → borrow one TEN:\n14 − 7 = 7  (\"ten ones arrive\")", ha="center", fontsize=7.4, color=INK)
ax.text(26, 41, "tens: 3 under 5 → borrow one HUNDRED:\n13 − 5 = 8  (\"ten tens arrive\")", ha="center", fontsize=7.4, color=INK)
ax.text(26, 36.5, "each borrow is a ladder exchange at the fixed rate", ha="center", fontsize=7.2, color=MUTED)
arrow(ax, 12, 62, 22, 68, color=RED, lw=1.8, mut=10)
arrow(ax, 22, 62, 32, 68, color=RED, lw=1.8, mut=10)

# reverse panel
box(ax, 52, 34, 44, 56, border=TEAL, fill=WHITE)
ax.text(74, 85.5, "THE PROOF:  87 + 57 REBUILDS 144", ha="center", fontsize=10.2,
        fontweight="bold", color=TEAL)
col_x2 = [62, 72, 82]
ax.text(col_x2[0], 76, " ", ha="center", fontsize=17)
ax.text(col_x2[1], 76, "8", ha="center", fontsize=17, fontweight="bold", color=INK)
ax.text(col_x2[2], 76, "7", ha="center", fontsize=17, fontweight="bold", color=INK)
ax.text(col_x2[1], 66, "5", ha="center", fontsize=17, fontweight="bold", color=INK)
ax.text(col_x2[2], 66, "7", ha="center", fontsize=17, fontweight="bold", color=INK)
ax.plot([58, 86], [71.5, 71.5], color=INK, lw=2.0)
ax.text(90, 71.5, "+", fontsize=15, color=INK, fontweight="bold")
ax.text(74, 55, "144", ha="center", fontsize=21, fontweight="bold", color=TEAL)
ax.text(74, 47.5, "ones: 7 + 7 = 14 → write 4, carry one ten\n\"one ten up, four stay\"", ha="center", fontsize=7.4, color=INK)
ax.text(74, 41, "tens: 8 + 5 + 1 = 14 → write 4, carry one hundred\n\"one hundred up, four tens stay\"", ha="center", fontsize=7.4, color=INK)
ax.text(74, 36.5, "the carries are the borrows reversed — the round trip proves the answer", ha="center", fontsize=7.2, color=MUTED)
arrow(ax, 82, 62, 72, 68, color=TEAL, lw=1.8, mut=10)
arrow(ax, 72, 62, 62, 68, color=TEAL, lw=1.8, mut=10)

# bottom strip
box(ax, 4, 4, 92, 26, border=INK, fill=LY)
ax.text(50, 25.5, "THE THREE BEATS, MADE CONCRETE", ha="center", fontsize=9.8,
        fontweight="bold", color=INK)
ax.text(50, 18.5, "estimate:  round 144 → 140, 57 → 60:   140 − 60 = 80", ha="center", fontsize=9.2, color=INK)
ax.text(50, 13, "compute:  the columns, borrows said aloud → 87", ha="center", fontsize=9.2, color=INK)
ax.text(50, 7.5, "compare:  \"estimate 80, answer 87 — close: accept\"", ha="center", fontsize=9.2,
        color=TEAL, fontweight="bold")
save(fig, "fm_m1_ch2_fig2_columns.png")

# fig3: division's two directions + honest remainder + rounding decisions
fig, ax = base_fig()
title(ax, "Division — two directions, one honest remainder")
# sharing panel
box(ax, 4, 56, 45, 34, border=TEAL, fill=LT)
ax.text(26.5, 85, "SHARING: \"how many EACH?\"", ha="center", fontsize=10.2,
        fontweight="bold", color=TEAL)
ax.text(26.5, 77, "87 rolls among 6 shops", ha="center", fontsize=9.0, color=INK)
ax.text(26.5, 69, "14 each — and 3 left over", ha="center", fontsize=10.5,
        fontweight="bold", color=INK)
ax.text(26.5, 61.5, "6 × 14 = 84, and 87 − 84 = 3\ncannot make another whole share", ha="center",
        fontsize=7.8, color=MUTED)
# grouping panel
box(ax, 51, 56, 45, 34, border=ORANGE, fill=LO)
ax.text(73.5, 85, "GROUPING: \"how many GROUPS?\"", ha="center", fontsize=10.2,
        fontweight="bold", color=ORANGE)
ax.text(73.5, 77, "87 rolls into bags of 6", ha="center", fontsize=9.0, color=INK)
ax.text(73.5, 69, "14 bags — and 3 loose rolls", ha="center", fontsize=10.5,
        fontweight="bold", color=INK)
ax.text(73.5, 61.5, "same arithmetic (87 ÷ 6 = 14 r 3)\nthe story's DIRECTION differs", ha="center",
        fontsize=7.8, color=MUTED)
# reverse check
box(ax, 4, 40, 92, 12, border=INK, fill=WHITE)
ax.text(50, 49.5, "THE TWO-MOVE CHECK:  quotient × divisor, then + remainder", ha="center",
        fontsize=9.6, fontweight="bold", color=INK)
ax.text(50, 43.5, "14 × 6 = 84,  and  84 + 3 = 87  ✓  — division is the only operation whose reverse needs both moves",
        ha="center", fontsize=8.8, color=TEAL)
# the two decisions
box(ax, 4, 22, 45, 15, border=RED, fill=LO)
ax.text(26.5, 33.5, "DELIVER / HAVE → round DOWN", ha="center", fontsize=9.2,
        fontweight="bold", color=RED)
ax.text(26.5, 26.5, "250 flyers in bundles of 8:\n31 bundles go out, 2 stay in the bag", ha="center",
        fontsize=8.2, color=INK)
box(ax, 51, 22, 45, 15, border=TEAL, fill=LT)
ax.text(73.5, 33.5, "MUST COVER / NEED → round UP", ha="center", fontsize=9.2,
        fontweight="bold", color=TEAL)
ax.text(73.5, 26.5, "250 gift bags from packs of 8:\n31 packs (248) is short — BUY 32 (256)", ha="center",
        fontsize=8.2, color=INK)
# rule
box(ax, 4, 4, 92, 15, border=INK, fill=LY)
ax.text(50, 14.5, "THE VERB CHOOSES THE DIRECTION — the arithmetic just states the remainder",
        ha="center", fontsize=9.6, fontweight="bold", color=INK)
ax.text(50, 8, "the remainder is named FIRST (250 = 8 × 31 + 2), then the story decides: deliver (have) or must cover (need)",
        ha="center", fontsize=8.4, color=MUTED)
save(fig, "fm_m1_ch2_fig3_division.png")

# =============== Chapter 3 ===============
# fig1: BIDMAS lanes + collision + till rescue
fig, ax = base_fig()
title(ax, "BIDMAS — the traffic law for expressions")
# lanes
box(ax, 4, 40, 40, 52, border=TEAL, fill=WHITE)
ax.text(24, 88.5, "THE FOUR LANES (highest first)", ha="center", fontsize=10.0,
        fontweight="bold", color=TEAL)
lanes = [("B — Brackets", "the writer's package — open first", 81, LT),
         ("I — Indices", "powers (Chapter 7's 10²)", 73, WHITE),
         ("D / M — Divide & Multiply", "EQUAL partners — left to right →", 65, WHITE),
         ("A / S — Add & Subtract", "EQUAL partners — left to right →", 57, WHITE)]
for lab, sub, y, fill in lanes:
    box(ax, 7, y - 5, 34, 8.5, border=INK, fill=fill, lw=1.6)
    ax.text(9.5, y + 0.5, lab, ha="left", fontsize=7.4, fontweight="bold", color=INK)
    ax.text(9.5, y - 2.6, sub, ha="left", fontsize=6.2, color=MUTED)
ax.text(24, 49, "neither partner outranks the other —\nthe reading direction settles ties", ha="center",
        fontsize=7.0, color=MUTED)
# collision
box(ax, 48, 62, 48, 30, border=ORANGE, fill=LY)
ax.text(72, 88.5, "THE COLLISION", ha="center", fontsize=10.2, fontweight="bold", color=ORANGE)
ax.text(72, 82, "6 + 4 × 2 = ?", ha="center", fontsize=14, fontweight="bold", color=INK)
ax.text(59, 74.5, "left to right:\n(6+4) × 2 = 20", ha="center", fontsize=8.4, color=RED)
ax.text(85, 74.5, "the law:\n6 + (4×2) = 14", ha="center", fontsize=8.4,
        color=TEAL, fontweight="bold")
ax.text(72, 66.5, "both readings compute flawlessly — the expression was AMBIGUOUS\nuntil the world agreed: × lane above + lane → 14 (every calculator)",
        ha="center", fontsize=7.4, color=INK)
# till rescue
box(ax, 48, 40, 48, 20, border=TEAL, fill=LT)
ax.text(72, 56, "THE TILL LINE, RESCUED", ha="center", fontsize=10.0, fontweight="bold", color=TEAL)
ax.text(72, 51, "no brackets:  3.50 + 2.25 + 1.25 × 6  →  13.25 (machine's honest answer)", ha="center",
        fontsize=7.4, color=INK)
ax.text(72, 46.5, "with brackets:  (3.50 + 2.25 + 1.25) × 6  =  7.00 × 6  =  42.00 ✓", ha="center",
        fontsize=8.2, color=TEAL, fontweight="bold")
ax.text(72, 42.5, "one missing package undercharged by 28.75", ha="center", fontsize=7.6, color=RED)
# bottom: reading habit
box(ax, 4, 4, 92, 33, border=INK, fill=WHITE)
ax.text(50, 33, "THE READING HABIT — every 'then' in a story is a bracket in its formula", ha="center",
        fontsize=9.8, fontweight="bold", color=INK)
ax.text(28, 24, "\"add the prices, THEN multiply\"\n→  (prices) × customers", ha="center",
        fontsize=8.6, color=INK)
ax.text(72, 24, "\"take 20 off, THEN double\"\n→  (P − 20) × 2", ha="center", fontsize=8.6, color=INK)
ax.text(50, 12, "read formulas BACK into stories the same way: the brackets name the steps, the lanes order them",
        ha="center", fontsize=8.4, color=MUTED)
ax.text(50, 7, "the story tells you the brackets; the law tells you the rest", ha="center",
        fontsize=9.0, color=TEAL, fontweight="bold")
save(fig, "fm_m1_ch3_fig1_bidmas.png")

# fig2: staircase + traps + nesting
fig, ax = base_fig()
title(ax, "The staircase — one lane per line, and the traps defused")
# staircase
box(ax, 4, 52, 46, 40, border=TEAL, fill=WHITE)
ax.text(27, 88.5, "THE STAIRCASE:  20 + 3 × (12 − 4) ÷ 2", ha="center", fontsize=9.8,
        fontweight="bold", color=TEAL)
steps = [("Level B", "12 − 4 = 8  →  20 + 3 × 8 ÷ 2", 80),
         ("Level DM", "3 × 8 = 24;  24 ÷ 2 = 12  →  20 + 12", 72),
         ("Level AS", "20 + 12 = 32", 64)]
for lab, work, y in steps:
    box(ax, 7, y - 3.2, 40, 6.4, border=INK, fill=LT, lw=1.4)
    ax.text(9.5, y + 0.9, lab, ha="left", fontsize=7.0, fontweight="bold", color=TEAL)
    ax.text(9.5, y - 1.7, work, ha="left", fontsize=7.2, color=INK)
ax.text(27, 56.5, "one lane resolved per line, the WHOLE lane —\nevery line complete, every error findable in its line", ha="center",
        fontsize=7.2, color=MUTED)
# traps
box(ax, 54, 52, 42, 40, border=RED, fill=LO)
ax.text(75, 88.5, "THE TWO TRAPS, DEFUSED", ha="center", fontsize=9.8, fontweight="bold", color=RED)
ax.text(75, 82, "12 ÷ 3 × 2", ha="center", fontsize=11, fontweight="bold", color=INK)
ax.text(65, 76, "wrong: 12 ÷ 6 = 2\n('× first')", ha="center", fontsize=7.8, color=RED)
ax.text(85, 76, "right: 4 × 2 = 8\n(partners, left to right)", ha="center", fontsize=7.8,
        color=TEAL, fontweight="bold")
ax.text(75, 68, "20 − 6 + 4", ha="center", fontsize=11, fontweight="bold", color=INK)
ax.text(65, 62, "wrong: 20 − 10 = 10\n('+ first')", ha="center", fontsize=7.8, color=RED)
ax.text(85, 62, "right: 14 + 4 = 18\n(partners, left to right)", ha="center", fontsize=7.8,
        color=TEAL, fontweight="bold")
ax.text(75, 55.5, "D and M are equals; A and S are equals —\nequal lanes travel the reading direction", ha="center",
        fontsize=7.2, color=MUTED)
# nesting
box(ax, 4, 4, 92, 44, border=INK, fill=WHITE)
ax.text(50, 43.5, "NESTED BRACKETS — the deepest package opens first", ha="center",
        fontsize=9.8, fontweight="bold", color=INK)
nest_steps = [
    ("2 × ((8 − 3) × 4 + 1)", "start: two packages, one inside the other"),
    ("2 × (5 × 4 + 1)", "deepest opened: 8 − 3 = 5"),
    ("2 × (20 + 1)", "package's DM lane: 5 × 4 = 20"),
    ("2 × 21  =  42", "package's AS lane, then the outside ×"),
]
for i, (expr, note) in enumerate(nest_steps):
    y = 35 - i * 8.5
    ax.text(8, y, expr, ha="left", fontsize=9.6, color=INK, fontweight="bold",
            family="monospace")
    ax.text(62, y, note, ha="left", fontsize=7.8, color=MUTED)
ax.text(50, 6.5, "inside-out, one package at a time — the same way nested folders open within their parents",
        ha="center", fontsize=8.2, color=TEAL)
save(fig, "fm_m1_ch3_fig2_levels.png")

# fig3: the three formula shapes
fig, ax = base_fig()
title(ax, "The three formula shapes from the stall")
# party bill
box(ax, 4, 58, 45, 34, border=TEAL, fill=WHITE)
ax.text(26.5, 88, "THE PARTY BILL — package × party", ha="center", fontsize=9.6,
        fontweight="bold", color=TEAL)
ax.text(26.5, 81.5, "(3.50 + 2.25 + 1.25) × 6", ha="center", fontsize=10.5,
        fontweight="bold", color=INK, family="monospace")
ax.text(26.5, 75.5, "= 7.00 × 6 = 42.00 ✓", ha="center", fontsize=10.5,
        fontweight="bold", color=TEAL)
ax.text(26.5, 68.5, "broken twin (no brackets):  3.50 + 2.25 + 1.25 × 6 = 13.25\nthe multiplier grabs only the last term", ha="center",
        fontsize=7.4, color=RED)
ax.text(26.5, 62, "one missing bracket: 28.75 undercharged", ha="center", fontsize=8.0, color=INK)
# wage
box(ax, 51, 58, 45, 34, border=ORANGE, fill=WHITE)
ax.text(73.5, 88, "THE WAGE DAY — packages joined", ha="center", fontsize=9.6,
        fontweight="bold", color=ORANGE)
ax.text(73.5, 81.5, "(6 × 12.50) + (2 × 18.75)", ha="center", fontsize=10.5,
        fontweight="bold", color=INK, family="monospace")
ax.text(73.5, 75.5, "= 75.00 + 37.50 = 112.50 ✓", ha="center", fontsize=10.5,
        fontweight="bold", color=TEAL)
ax.text(73.5, 68.5, "the brackets are documentation — the law would manage without,\nbut the story's structure ('regular is one line') is visible at a glance",
        ha="center", fontsize=7.4, color=MUTED)
ax.text(73.5, 62, "+ a 10.00 bonus:  (…) + (…) + 10.00 = 122.50", ha="center",
        fontsize=8.0, color=INK)
# recipe chain
box(ax, 4, 4, 92, 50, border=INK, fill=LY)
ax.text(50, 49.5, "THE RECIPE CHAIN — share, scale, convert, price (each line named)", ha="center",
        fontsize=9.8, fontweight="bold", color=INK)
chain = [
    ("per person", "300 ÷ 4 = 75 g", "share"),
    ("scaled for 7", "75 × 7 = 525 g", "repeat"),
    ("in hundreds of grams", "525 ÷ 100 = 5.25", "convert"),
    ("costed at 0.80 per 100 g", "5.25 × 0.80 = 4.20", "price"),
]
for i, (name, work, verb) in enumerate(chain):
    y = 41 - i * 8.5
    ax.text(8, y, name, ha="left", fontsize=8.6, color=INK)
    ax.text(46, y, work, ha="left", fontsize=9.4, color=INK, fontweight="bold", family="monospace")
    box(ax, 74, y - 3, 20, 6, border=TEAL, fill=WHITE, lw=1.4)
    ax.text(84, y, verb, ha="center", fontsize=7.6, color=TEAL, fontweight="bold")
ax.text(50, 7, "the estimate stands guard: 'per person about 80 g → for 7 about 560 g → about 4.50' — close to 4.20 ✓",
        ha="center", fontsize=8.2, color=MUTED)
save(fig, "fm_m1_ch3_fig3_formulas.png")

with open(os.path.join(OUT, "fm_m1_ch1_figs.json"), "w") as f:
    json.dump({k: v for k, v in manifest.items() if k.startswith("fm_m1_ch1_")}, f)
with open(os.path.join(OUT, "fm_m1_ch2_figs.json"), "w") as f:
    json.dump({k: v for k, v in manifest.items() if k.startswith("fm_m1_ch2_")}, f)
with open(os.path.join(OUT, "fm_m1_ch3_figs.json"), "w") as f:
    json.dump({k: v for k, v in manifest.items() if k.startswith("fm_m1_ch3_")}, f)
print("--- chapters 1-3 done (8 figures) ---")
