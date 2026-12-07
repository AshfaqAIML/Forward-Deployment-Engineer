#!/usr/bin/env python3
"""Course 2 (fm) Module 1 figures part 2 — chapters 4-7, WM-1 house style.
Run after fm_m1_figures.py (chapters 1-3). File names match the data files:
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
LT = "#DDF0ED"
LO = "#FDE8DF"
LY = "#F6E8C8"
BLUE = "#2E6E8E"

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

def number_line(ax, x0, x1, y, labels, color=INK):
    """Draw a number line from x0 to x1 at height y with labels (list of (value,label))."""
    ax.plot([x0, x1], [y, y], color=color, lw=2.0)
    vals = [v for v, _ in labels]
    vmin, vmax = min(vals), max(vals)
    for v, lab in labels:
        x = x0 + (x1 - x0) * (v - vmin) / (vmax - vmin)
        ax.plot([x, x], [y - 1.8, y + 1.8], color=color, lw=1.8)
        ax.text(x, y - 4.6, lab, ha="center", fontsize=8.4, color=INK, fontweight="bold")

# =============== Chapter 4 ===============
# fig1: street extended below zero
fig, ax = base_fig()
title(ax, "The street extended below zero — the mirror around 0")
box(ax, 4, 52, 92, 38, border=TEAL, fill=WHITE)
labels = [(v, str(v)) for v in range(-5, 6)]
number_line(ax, 8, 92, 66, labels)
ax.text(50, 84.5, "positives walk RIGHT · negatives walk LEFT · equal steps · one mirror",
        ha="center", fontsize=9.0, color=MUTED)
# morning-to-noon walk
arrow(ax, 26.5, 72, 62, 72, color=ORANGE, lw=2.6)
ax.text(44, 75.5, "−3 + 10 = +7  (the thermometer's morning: cross zero, land at 7)",
        ha="center", fontsize=8.6, color=ORANGE, fontweight="bold")
ax.text(26.5, 61.5, "−3", ha="center", fontsize=10, color=BLUE, fontweight="bold")
ax.text(62, 61.5, "+7", ha="center", fontsize=10, color=TEAL, fontweight="bold")
# comparison note
ax.text(50, 56.5, "further LEFT is smaller: −7 < −2 < 0 < 2 — the deeper debt, the smaller the number",
        ha="center", fontsize=8.8, color=RED)
# absolute value + opposite
box(ax, 4, 26, 45, 22, border=ORANGE, fill=LY)
ax.text(26.5, 44, "ABSOLUTE VALUE — distance from zero", ha="center", fontsize=9.2,
        fontweight="bold", color=ORANGE)
ax.text(26.5, 37, "|−3| = 3  and  |+3| = 3", ha="center", fontsize=10.5,
        fontweight="bold", color=INK)
ax.text(26.5, 30, "both three steps from zero — the size,\nsign-free (the debt's severity)", ha="center",
        fontsize=7.8, color=MUTED)
box(ax, 51, 26, 45, 22, border=BLUE, fill="#E3EDF2")
ax.text(73.5, 44, "OPPOSITE — the number across zero", ha="center", fontsize=9.2,
        fontweight="bold", color=BLUE)
ax.text(73.5, 37, "opp(3) = −3   ·   opp(−3) = 3", ha="center", fontsize=10.5,
        fontweight="bold", color=INK)
ax.text(73.5, 30, "reflect twice and you are home:\n−(−5) = +5 (the mirror of the mirror)", ha="center",
        fontsize=7.8, color=MUTED)
# debt inset
box(ax, 4, 4, 92, 19, border=RED, fill=LO)
ax.text(50, 19.5, "THE MONEY STREET — 'even' at zero, ahead right, behind left", ha="center",
        fontsize=9.6, fontweight="bold", color=RED)
ax.text(50, 12.5, "open Tuesday at −40 (owing the flour supplier) · till takes 60:  −40 + 60 = +20 (twenty ahead)",
        ha="center", fontsize=8.6, color=INK)
ax.text(50, 7, "the ledger's whole vocabulary is position on a street where zero means 'even'",
        ha="center", fontsize=8.2, color=MUTED)
save(fig, "fm_m1_ch4_fig1_street.png")

# fig2: the walks
fig, ax = base_fig()
title(ax, "The walks — adding and subtracting as travel")
# panel 1
box(ax, 4, 60, 45, 32, border=TEAL, fill=WHITE)
ax.text(26.5, 88, "−3 + 10 = +7", ha="center", fontsize=11.5, fontweight="bold", color=TEAL)
labels1 = [(-4, "−4"), (-3, ""), (0, "0"), (7, "+7"), (8, "")]
number_line(ax, 8, 44, 78, labels1)
arrow(ax, 12.5, 82, 33, 82, color=TEAL, lw=2.4)
ax.text(26.5, 65.5, "start at −3, walk 10 RIGHT — 3 steps thaw to zero,\n7 land above it: the morning becoming noon", ha="center",
        fontsize=7.8, color=MUTED)
# panel 2
box(ax, 51, 60, 45, 32, border=BLUE, fill=WHITE)
ax.text(73.5, 88, "5 + (−8) = −3", ha="center", fontsize=11.5, fontweight="bold", color=BLUE)
labels2 = [(-4, "−4"), (-3, ""), (0, "0"), (5, "5"), (6, "")]
number_line(ax, 55, 91, 78, labels2)
arrow(ax, 84.5, 82, 63.5, 82, color=BLUE, lw=2.4)
ax.text(73.5, 65.5, "start at 5, walk 8 LEFT — 5 steps reach zero,\n3 go below it: the overdraft entered", ha="center",
        fontsize=7.8, color=MUTED)
# panel 3: double minus
box(ax, 4, 30, 45, 27, border=ORANGE, fill=LO)
ax.text(26.5, 52.5, "THE DOUBLE MINUS — 5 − (−3) = 8", ha="center", fontsize=9.8,
        fontweight="bold", color=ORANGE)
ax.text(26.5, 46, "subtract the SIGN-number −3: remove a 3-debt", ha="center", fontsize=8.4, color=INK)
ax.text(26.5, 40.5, "a debt of 3, FORGIVEN, is a gain of 3:\nthe effect is a walk 3 RIGHT → land at 8", ha="center",
        fontsize=8.0, color=INK)
ax.text(26.5, 33.5, "two reversals make a return: −(−4) = +4", ha="center",
        fontsize=8.2, color=TEAL, fontweight="bold")
# panel 4: the week ledger
box(ax, 51, 30, 45, 27, border=INK, fill=LY)
ax.text(73.5, 52.5, "THE SIGNED WEEK — chained walks", ha="center", fontsize=9.8,
        fontweight="bold", color=INK)
week = [("0 +80 →", "80"), ("−40 →", "40"), ("+95 →", "135"), ("−60 →", "75"), ("+55 →", "130")]
for i, (mv, land) in enumerate(week):
    y = 46 - i * 3.8
    ax.text(55.5, y, mv, ha="left", fontsize=7.8, color=INK)
    ax.text(90, y, land, ha="right", fontsize=7.8, color=TEAL, fontweight="bold")
ax.text(73.5, 32.5, "two-route check: gains 230 − losses 100 = 130 ✓", ha="center",
        fontsize=7.8, color=MUTED)
# bottom: compression
box(ax, 4, 4, 92, 24, border=TEAL, fill=LT)
ax.text(50, 23, "THE COMPRESSION, SPOKEN ONCE", ha="center", fontsize=9.8,
        fontweight="bold", color=TEAL)
ax.text(50, 16.5, "subtracting a number = adding its opposite", ha="center", fontsize=10.5,
        fontweight="bold", color=INK)
ax.text(50, 9.5, "5 − (−3) = 5 + 3  ·  −3 − 4 = −3 + (−4)  ·  every subtraction is an addition in disguise —\nthe costume flip. One rule, every case.",
        ha="center", fontsize=8.4, color=MUTED)
save(fig, "fm_m1_ch4_fig2_walks.png")

# fig3: sign rules proved twice
fig, ax = base_fig()
title(ax, "The sign rules — proved twice")
# pattern table
box(ax, 4, 42, 46, 50, border=TEAL, fill=WHITE)
ax.text(27, 88.5, "PROOF ONE — THE PATTERN MARCH", ha="center", fontsize=10.0,
        fontweight="bold", color=TEAL)
rows = [("3 × (−2)", "−6"), ("2 × (−2)", "−4"), ("1 × (−2)", "−2"),
        ("0 × (−2)", "0"), ("(−1) × (−2)", "+2"), ("(−2) × (−2)", "+4"), ("(−3) × (−2)", "+6")]
for i, (expr, val) in enumerate(rows):
    y = 83 - i * 6.2
    neg = val.startswith("+")
    ax.text(13, y, expr, ha="left", fontsize=9.2, color=INK, family="monospace")
    ax.text(35, y, val, ha="center", fontsize=10.5, fontweight="bold",
            color=TEAL if neg else RED)
    if i < 6:
        arrow(ax, 41, y - 1.5, 41, y - 4.5, color=ORANGE, lw=1.4, mut=8)
ax.text(27, 39.5, "each step down the first factor moves the product 2 RIGHT —\npast zero in the factor, the products live ABOVE zero",
        ha="center", fontsize=7.2, color=MUTED)
# flip proof
box(ax, 54, 42, 42, 50, border=BLUE, fill="#E3EDF2")
ax.text(75, 88.5, "PROOF TWO — THE FLIP COUNT", ha="center", fontsize=10.0,
        fontweight="bold", color=BLUE)
flips = [("3 × 2 = 6", "no costume", "6", INK),
         ("(−3) × 2", "one costume: FLIP", "−6", RED),
         ("(−3) × (−2)", "two costumes: flip of flip", "+6", TEAL)]
for i, (expr, note, val, col) in enumerate(flips):
    y = 79 - i * 12
    ax.text(75, y, expr, ha="center", fontsize=10.5, fontweight="bold", color=INK, family="monospace")
    ax.text(75, y - 4, note, ha="center", fontsize=7.8, color=MUTED)
    ax.text(75, y - 8, val, ha="center", fontsize=11.5, fontweight="bold", color=col)
ax.text(75, 44.5, "each negative factor is one reflection;\nflips compose — even count reads positive",
        ha="center", fontsize=7.4, color=MUTED)
# bottom: size then sign
box(ax, 4, 4, 92, 34, border=INK, fill=LY)
ax.text(50, 33.5, "THE WORKING DISCIPLINE — size first, sign second", ha="center",
        fontsize=9.8, fontweight="bold", color=INK)
ax.text(26, 26, "(−3) × (−4)", ha="center", fontsize=12, fontweight="bold", color=INK, family="monospace")
ax.text(26, 19, "SIZE:  |−3| × |−4| = 3 × 4 = 12\n(unsigned, Chapter 2's honest multiply)", ha="center",
        fontsize=8.4, color=INK)
ax.text(73, 26, "SIGN:  two costumes → two flips", ha="center", fontsize=12,
        fontweight="bold", color=INK)
ax.text(73, 19, "even count → positive\n(one reverses, two restore)", ha="center", fontsize=8.4, color=INK)
arrow(ax, 44, 26, 56, 26, color=ORANGE, lw=2.6)
ax.text(50, 10, "two questions, two answers, one product:  (−3) × (−4) = +12   ·   division identical: (−6) ÷ (−2) = +3",
        ha="center", fontsize=9.2, color=TEAL, fontweight="bold")
save(fig, "fm_m1_ch4_fig3_signs.png")

# =============== Chapter 5 ===============
# fig1: the tray reading
fig, ax = base_fig()
title(ax, "The tray teaches the reading — 3/4, and the honesty of equal parts")
# tray with 3/4 shaded
box(ax, 4, 58, 46, 32, border=TEAL, fill=WHITE)
ax.text(27, 86.5, "3/4 — THREE OF THE FOUR EQUAL PARTS", ha="center", fontsize=9.8,
        fontweight="bold", color=TEAL)
tray_x, tray_y, tw, th = 9, 62, 36, 18
for i in range(4):
    fill = LT if i < 3 else WHITE
    ax.add_patch(Rectangle((tray_x + i * tw / 4, tray_y), tw / 4, th,
                 facecolor=fill, edgecolor=INK, linewidth=1.8))
ax.text(27, 78.5, "denominator (4): counts the cuts — the piece size", ha="center", fontsize=7.4, color=INK)
ax.text(27, 59.5, "numerator (3): counts the taken", ha="center", fontsize=7.4, color=INK)
ax.text(27, 71, "the bar means 'out of' — and you can point at them", ha="center", fontsize=7.6,
        color=MUTED)
# fair vs unfair
box(ax, 54, 58, 42, 32, border=RED, fill=LO)
ax.text(75, 86.5, "EQUAL PARTS OR THE COUNT IS A LIE", ha="center", fontsize=9.8,
        fontweight="bold", color=RED)
ax.text(75, 80, "fair tray: 8 equal rolls — any 2 shade\nthe same amount: 2/8 is honest", ha="center",
        fontsize=7.8, color=INK)
ax.text(75, 71, "unfair: one giant piece, seven crumbs —\n'2 out of 8' describes nothing", ha="center",
        fontsize=7.8, color=RED)
ax.text(75, 62, "fractions assume fair cuts the way\nmoney assumes honest scales", ha="center",
        fontsize=7.8, color=MUTED)
# street with quarters
box(ax, 4, 22, 92, 32, border=INK, fill=WHITE)
ax.text(50, 50, "THE STREET GAINS HOUSES BETWEEN THE INTEGERS", ha="center",
        fontsize=9.8, fontweight="bold", color=INK)
labels5 = [(0, "0"), (1, ""), (2, "")]
ax.plot([8, 92], [38, 38], color=INK, lw=2.0)
marks = [(0, "0", INK), (0.25, "1/4", MUTED), (0.5, "1/2", ORANGE), (0.75, "3/4", MUTED), (1, "1", INK), (1.75, "7/4", TEAL), (2, "2", INK)]
for v, lab, col in marks:
    x = 8 + (v / 2) * 84
    ax.plot([x, x], [36.2, 39.8], color=col, lw=2.2)
    ax.text(x, 33.5, lab, ha="center", fontsize=9.0, color=col, fontweight="bold")
ax.text(29, 41.5, "2/4 lands exactly on 1/2's mark — the same address, different cuts (equivalence)",
        ha="center", fontsize=7.8, color=ORANGE)
ax.text(76, 41.5, "7/4 = one lane past 1 = 1 3/4 (improper = mixed)",
        ha="center", fontsize=7.8, color=TEAL)
ax.text(50, 25.5, "1/8 sits LEFT of 1/4 — more cuts, smaller pieces, left address: piece size runs OPPOSITE to denominator size",
        ha="center", fontsize=8.2, color=RED)
# bottom
box(ax, 4, 4, 92, 15, border=TEAL, fill=LT)
ax.text(50, 14.5, "proper (under one): 3/4 · improper (past one): 5/4 · mixed: 1 1/4 — four quarters make a whole: 4/4 = 1",
        ha="center", fontsize=8.6, color=INK)
ax.text(50, 8, "the conversion's engine: 5/4 is five quarter-rolls — four assemble one tray, one is left over",
        ha="center", fontsize=8.2, color=MUTED)
save(fig, "fm_m1_ch5_fig1_tray.png")

# fig2: equivalence + meeting ground
fig, ax = base_fig()
title(ax, "Same amount, different cuts — and the meeting ground")
# equivalence
box(ax, 4, 54, 92, 38, border=TEAL, fill=WHITE)
ax.text(50, 88.5, "EQUIVALENCE — one tray, three cuttings, the same shaded half", ha="center",
        fontsize=9.8, fontweight="bold", color=TEAL)
cuts = [("1/2", 1, 2, 10), ("2/4", 2, 4, 39), ("4/8", 4, 8, 68)]
for lab, num, den, x0 in cuts:
    tw2 = 24
    for i in range(den):
        fill = LT if i < num else WHITE
        ax.add_patch(Rectangle((x0 + i * tw2 / den, 70), tw2 / den, 10,
                     facecolor=fill, edgecolor=INK, linewidth=1.4))
    ax.text(x0 + tw2 / 2, 66, lab, ha="center", fontsize=11, fontweight="bold", color=INK)
arrow(ax, 35, 75, 38, 75, color=ORANGE, lw=2.2)
arrow(ax, 64, 75, 67, 75, color=ORANGE, lw=2.2)
ax.text(50, 62.5, "the arrows are the multiply-both rule:  1/2 —×2 both→ 2/4 —×2 again→ 4/8   (and ÷2 both, back: simplifying)",
        ha="center", fontsize=8.4, color=INK)
ax.text(50, 56.5, "whatever happens to the piece size happens to the piece count — the amount stands still",
        ha="center", fontsize=8.0, color=MUTED)
# meeting ground
box(ax, 4, 4, 92, 46, border=ORANGE, fill=LY)
ax.text(50, 45, "THE MEETING GROUND — 2/3 vs 3/4, resolved on twelfths", ha="center",
        fontsize=9.8, fontweight="bold", color=ORANGE)
# two strips of 12
for strip_i, (frac, shaded, y) in enumerate([("2/3 = 8/12", 8, 34), ("3/4 = 9/12", 9, 22)]):
    ax.text(8, y + 5, frac, ha="left", fontsize=10, fontweight="bold", color=INK)
    x0, tw3 = 14, 70
    for i in range(12):
        fill = LT if i < shaded else WHITE
        ax.add_patch(Rectangle((x0 + i * tw3 / 12, y), tw3 / 12, 7,
                     facecolor=fill, edgecolor=INK, linewidth=1.2))
ax.text(50, 16.5, "2/3 ×4 both = 8/12  ·  3/4 ×3 both = 9/12  →  8 < 9: three quarters wins by exactly ONE twelfth",
        ha="center", fontsize=8.6, color=INK)
ax.text(88.3, 34, "+1", ha="center", fontsize=8.5, color=ORANGE, fontweight="bold")
ax.text(50, 10.5, "once the pieces match, comparing is counting — and the same three moves (ground, rename, count) drive addition",
        ha="center", fontsize=8.2, color=MUTED)
ax.text(50, 6.5, "shortcuts: same bottom → compare tops · same top → bigger bottom is SMALLER (2/7 > 2/9)",
        ha="center", fontsize=8.2, color=TEAL)
save(fig, "fm_m1_ch5_fig2_equivalence.png")

# fig3: joining
fig, ax = base_fig()
title(ax, "Joining parts — same units, then re-cut units")
# same denominator
box(ax, 4, 56, 46, 36, border=TEAL, fill=WHITE)
ax.text(27, 88.5, "SAME DENOMINATOR — counts join, unit stands", ha="center", fontsize=9.4,
        fontweight="bold", color=TEAL)
ax.text(27, 82, "2/5 + 1/5 = 3/5  (the tray story: morning + two o'clock)", ha="center",
        fontsize=8.6, color=INK)
tray_x, tw4 = 9, 36
for i in range(5):
    fill = LT if i < 2 else ("#F8D8C4" if i == 2 else WHITE)
    ax.add_patch(Rectangle((tray_x + i * tw4 / 5, 68), tw4 / 5, 10,
                 facecolor=fill, edgecolor=INK, linewidth=1.4))
ax.text(13, 66, "morning 2/5 (teal) + two o'clock 1/5 (orange) = 3/5 sold — 2/5 left", ha="left",
        fontsize=7.4, color=MUTED)
ax.text(27, 60.5, "the bottom is the UNIT — units join counts, never each other\n(2 kg + 1 kg = 3 kg, not 3 kg²-something)",
        ha="center", fontsize=7.8, color=INK)
# different denominators
box(ax, 54, 56, 42, 36, border=RED, fill=LO)
ax.text(75, 88.5, "UNLIKE UNITS — the kg + litres warning", ha="center", fontsize=9.4,
        fontweight="bold", color=RED)
ax.text(75, 81.5, "1/2 + 1/3 = ?   halves and thirds are\ndifferent units — they cannot join directly", ha="center",
        fontsize=8.0, color=INK)
ax.text(75, 72, "re-cut onto SIXTHS:  1/2 = 3/6  ·  1/3 = 2/6\nthen join the counts:  3/6 + 2/6 = 5/6", ha="center",
        fontsize=8.2, color=INK, fontweight="bold")
ax.text(75, 62.5, "order of moves: re-cut BEFORE joining —\njoining first (2/5) is kg + litres", ha="center",
        fontsize=7.6, color=MUTED)
# fraction of
box(ax, 4, 4, 92, 48, border=INK, fill=LY)
ax.text(50, 47.5, "A FRACTION OF A QUANTITY — divide by the bottom, multiply by the top:  3/4 of 20",
        ha="center", fontsize=9.8, fontweight="bold", color=INK)
rows_y = 38
for r in range(4):
    y = rows_y - r * 7.5
    for c in range(5):
        fill = LT if r < 3 else WHITE
        ax.add_patch(Rectangle((30 + c * 8, y), 8, 6, facecolor=fill,
                     edgecolor=INK, linewidth=1.4))
    ax.text(27, y + 3, f"row {r+1}", ha="right", fontsize=7.4, color=MUTED)
ax.text(78, 36.5, "divide by the BOTTOM: 20 ÷ 4 = 5\n(each row: the piece size)", ha="left",
        fontsize=8.4, color=INK)
ax.text(78, 22.5, "multiply by the TOP: 3 × 5 = 15\n(three rows: the pieces taken)", ha="left",
        fontsize=8.4, color=INK)
ax.text(50, 7, "3/4 of 20 = 15  ·  a proper fraction of a number is always LESS than the number  ·  the two numbers finally do their two jobs",
        ha="center", fontsize=8.4, color=TEAL, fontweight="bold")
save(fig, "fm_m1_ch5_fig3_addition.png")

# =============== Chapter 6 ===============
# fig1: ladder below one + coins + wardrobe
fig, ax = base_fig()
title(ax, "The ladder extended below one — tenths, hundredths, thousandths")
# ladder
box(ax, 4, 46, 52, 46, border=TEAL, fill=WHITE)
ax.text(30, 88.5, "4.307 DISSECTED — ONE LADDER, ONE BORDER", ha="center", fontsize=9.8,
        fontweight="bold", color=TEAL)
places = [("hundreds", "", ""), ("tens", "", ""), ("ones", "4", "4"),
          ("POINT", ".", ""), ("tenths", "3", "0.3"), ("hundredths", "0", "0.00"),
          ("thousandths", "7", "0.007")]
for i, (name, digit, val) in enumerate(places):
    y = 82 - i * 6.2
    if name == "POINT":
        ax.text(16, y, "· point", ha="center", fontsize=9, color=ORANGE, fontweight="bold")
        ax.text(38, y, "the family boundary", ha="left", fontsize=7.4, color=ORANGE)
        continue
    col = INK if digit else MUTED
    box(ax, 12, y - 2.4, 8, 4.8, border=INK, fill=LT if digit else WHITE, lw=1.4)
    ax.text(16, y, digit, ha="center", fontsize=10, fontweight="bold", color=col)
    ax.text(24, y, name, ha="left", fontsize=7.4, color=INK)
    ax.text(52, y, val, ha="right", fontsize=7.8, color=TEAL, fontweight="bold" if digit else "normal")
ax.text(30, 48.5, "each step right divides by ten — the SAME ladder,\ndescending below one (×10 ← · ÷10 →)",
        ha="center", fontsize=7.6, color=MUTED)
# coins
box(ax, 60, 46, 36, 46, border=ORANGE, fill=LO)
ax.text(78, 88.5, "THE COIN STRIP — 0.75", ha="center", fontsize=9.8,
        fontweight="bold", color=ORANGE)
ax.text(78, 81, "7 ten-pence pieces (tenths)\n+ 5 pennies (hundredths)", ha="center",
        fontsize=8.2, color=INK)
for i in range(7):
    ax.add_patch(plt.Circle((65 + i * 4.2, 72), 1.6, facecolor="#E8C97A",
                 edgecolor="#B8963E", linewidth=1.2))
for i in range(5):
    ax.add_patch(plt.Circle((66 + i * 4.2, 65), 1.3, facecolor="#C8C8C0",
                 edgecolor="#8A8A82", linewidth=1.2))
ax.text(78, 58, "= 3 quarters (the fraction costume)\none amount, three wardrobes", ha="center",
        fontsize=8.0, color=INK)
ax.text(78, 50, "the ten-pence piece IS a tenth —\nmoney was decimal place value\nbefore the point was written",
        ha="center", fontsize=7.4, color=MUTED)
# sight pairs
box(ax, 4, 4, 92, 38, border=INK, fill=LY)
ax.text(50, 37, "THE SIGHT PAIRS — one amount, three costumes, read at sight", ha="center",
        fontsize=9.8, fontweight="bold", color=INK)
pairs = [("1/2", "0.5", "50p"), ("1/4", "0.25", "25p"), ("3/4", "0.75", "75p"),
         ("1/5", "0.2", "20p"), ("1/10", "0.1", "10p"), ("1/100", "0.01", "1p")]
for i, (fr, dec, mon) in enumerate(pairs):
    px = 10 + i * 14.5
    box(ax, px, 16, 12, 14, border=TEAL, fill=WHITE, lw=1.6)
    ax.text(px + 6, 26.5, fr, ha="center", fontsize=10.5, fontweight="bold", color=TEAL)
    ax.text(px + 6, 22.5, dec, ha="center", fontsize=9.5, color=INK)
    ax.text(px + 6, 18.5, mon, ha="center", fontsize=8.5, color=MUTED)
ax.text(50, 10, "money takes two places, always: 'seven fifty' → 7.50 · 'twelve pounds five' → 12.05 (the zero holds the tenths)",
        ha="center", fontsize=8.4, color=INK)
ax.text(50, 6, "the costume trap: 12.5 (twelve and a half) is NOT 12.50 (twelve pounds fifty)",
        ha="center", fontsize=8.0, color=RED)
save(fig, "fm_m1_ch6_fig1_ladder.png")

# fig2: computing — anchored columns + shifts + form/signature
fig, ax = base_fig()
title(ax, "Computing with the point — anchored, then moved on purpose")
# anchored columns
box(ax, 4, 44, 46, 48, border=TEAL, fill=WHITE)
ax.text(27, 88.5, "ANCHORED COLUMNS — point under point", ha="center", fontsize=9.6,
        fontweight="bold", color=TEAL)
ax.text(14, 81, "4.20", ha="center", fontsize=10.5, color=INK, family="monospace")
ax.text(14, 76, "12.50", ha="center", fontsize=10.5, color=INK, family="monospace")
ax.text(14, 71, "31.30", ha="center", fontsize=10.5, color=INK, family="monospace")
ax.text(20, 71, "+", fontsize=11, color=INK)
ax.plot([10, 19], [68.5, 68.5], color=INK, lw=1.8)
ax.text(14, 63, "48.00", ha="center", fontsize=11.5, fontweight="bold", color=TEAL, family="monospace")
ax.plot([14.5, 14.5], [59, 86], color=ORANGE, lw=1.6, linestyle="--", alpha=0.85)
ax.text(30, 63, "the vertical point-line:\nif it passes through every\npoint, the columns are honest",
        ha="left", fontsize=7.2, color=ORANGE)
ax.text(27, 54.5, "hundredths 0+0+0 · tenths 2+5+3 = 10 (carry)\nones 4+2+1+1 = 8 · tens 3", ha="center",
        fontsize=7.2, color=MUTED)
ax.text(27, 47.5, "50.00 − 13.25 = 36.75 — borrowed down,\npoint anchored throughout", ha="center",
        fontsize=7.6, color=INK)
# shifts
box(ax, 54, 44, 42, 48, border=BLUE, fill="#E3EDF2")
ax.text(75, 88.5, "THE LADDER TRAVELLED — ×10, ÷10", ha="center", fontsize=9.6,
        fontweight="bold", color=BLUE)
shifts = [("0.75", "× 10 →", "7.5", "tenths became ones"),
          ("7.5", "× 10 →", "75", "ones became tens"),
          ("75", "÷ 10 →", "7.5", "tens became ones"),
          ("0.75", "÷ 10 →", "0.075", "leading zero guards the crossing")]
for i, (a, op, b, note) in enumerate(shifts):
    y = 82 - i * 9
    ax.text(58, y, a, ha="left", fontsize=9.5, color=INK, family="monospace")
    ax.text(66, y, op, ha="left", fontsize=8.5, color=ORANGE, fontweight="bold")
    ax.text(78, y, b, ha="left", fontsize=10, color=TEAL, fontweight="bold", family="monospace")
    ax.text(58, y - 3.5, note, ha="left", fontsize=6.8, color=MUTED)
ax.text(75, 46.5, "digits unchanged; the places do\nthe arithmetic (one rung per zero)",
        ha="center", fontsize=7.4, color=MUTED)
# form + signature
box(ax, 4, 4, 92, 36, border=INK, fill=LY)
ax.text(50, 35, "FORM COMPUTES, SIGNATURE PROVES — 0.3 × 0.2 and 0.75 ÷ 0.05", ha="center",
        fontsize=9.8, fontweight="bold", color=INK)
ax.text(27, 27.5, "0.3 × 0.2", ha="center", fontsize=11, fontweight="bold", color=INK, family="monospace")
ax.text(27, 21.5, "FORM: 3 × 2 = 6; one place + one place = two\nSIGNATURE: small × small must be SMALLER → 0.06",
        ha="center", fontsize=8.0, color=INK)
ax.text(27, 14.5, "0.06 ✓  (0.6 is the classic slip the signature catches)", ha="center",
        fontsize=8.4, color=TEAL, fontweight="bold")
ax.text(73, 27.5, "0.75 ÷ 0.05", ha="center", fontsize=11, fontweight="bold", color=INK, family="monospace")
ax.text(73, 21.5, "FORM: the balance move — shift both points two right: 75 ÷ 5\nSIGNATURE: five-pence pieces in 75p — MORE coins than pennies",
        ha="center", fontsize=8.0, color=INK)
ax.text(73, 14.5, "15 ✓  (dividing by a number under one ENLARGES)", ha="center",
        fontsize=8.4, color=TEAL, fontweight="bold")
ax.text(50, 7.5, "a decimal answer is only trusted when both agree — the form computes, the signature confirms",
        ha="center", fontsize=8.2, color=MUTED)
save(fig, "fm_m1_ch6_fig2_columns.png")

# fig3: honest rounding
fig, ax = base_fig()
title(ax, "Honest rounding — the rule, and the directions money demands")
# 5-up rule
box(ax, 4, 56, 92, 36, border=TEAL, fill=WHITE)
ax.text(50, 88.5, "THE 5-UP RULE, BELOW THE POINT — the deciding digit, one place right of the target",
        ha="center", fontsize=9.6, fontweight="bold", color=TEAL)
rounds = [("2.675", "→ 2.68", "nearest penny: the 5 says UP (halfway, by agreement)"),
          ("4.26", "→ 4.30", "nearest ten pence: the 6 says UP"),
          ("13.25", "→ 13.00", "nearest pound: the 2 says DOWN")]
for i, (a, b, note) in enumerate(rounds):
    y = 82 - i * 8
    ax.text(9, y, a, ha="left", fontsize=10, color=INK, family="monospace", fontweight="bold")
    ax.text(24, y, b, ha="left", fontsize=10, color=TEAL, family="monospace", fontweight="bold")
    ax.text(38, y, note, ha="left", fontsize=8.0, color=MUTED)
ax.text(50, 58.5, "the direction is read from the DIGIT, not the mood — and it is STATED with the figure",
        ha="center", fontsize=8.4, color=INK)
# floor / ceiling
box(ax, 4, 22, 45, 30, border=RED, fill=LO)
ax.text(26.5, 48.5, "THE FLOOR — cover stories round UP", ha="center", fontsize=9.4,
        fontweight="bold", color=RED)
ax.text(26.5, 41.5, "87 rolls ÷ 6 per bag = 14.5 bags' worth", ha="center", fontsize=8.4, color=INK)
ax.text(26.5, 34.5, "BUY 15 — bags are bought whole,\n14 leaves three rolls homeless", ha="center",
        fontsize=8.4, color=INK, fontweight="bold")
ax.text(26.5, 26.5, "the computed number is the FLOOR:\nmaterials, packaging, capacity —\nnever underprovide", ha="center",
        fontsize=7.8, color=MUTED)
box(ax, 51, 22, 45, 30, border=BLUE, fill="#E3EDF2")
ax.text(73.5, 48.5, "THE CEILING — fair stories round DOWN", ha="center", fontsize=9.4,
        fontweight="bold", color=BLUE)
ax.text(73.5, 41.5, "40.00 ÷ 3 = 13.333... per friend", ha="center", fontsize=8.4, color=INK)
ax.text(73.5, 34.5, "EACH PAYS 13.33 — the split comes to 39.99,\nthe till absorbs the penny", ha="center",
        fontsize=8.4, color=INK, fontweight="bold")
ax.text(73.5, 26.5, "the computed number is the CEILING:\nsplits, payouts, claims — never\npay out beyond the basis", ha="center",
        fontsize=7.8, color=MUTED)
# mid-computation warning
box(ax, 4, 4, 92, 15, border=RED, fill=WHITE)
ax.text(50, 15, "THE CARDINAL SIN — ROUNDING MID-COMPUTATION", ha="center", fontsize=9.4,
        fontweight="bold", color=RED)
ax.text(50, 8.5, "'2.675 → 2.68 each, × 3 = 8.04' loses a penny: the honest line is 3 × 2.675 = 8.025 → 8.03, rounded ONCE, at the END — carry full precision; round only the final figure",
        ha="center", fontsize=8.0, color=INK)
save(fig, "fm_m1_ch6_fig3_rounding.png")

# =============== Chapter 7 ===============
# fig1: powers
fig, ax = base_fig()
title(ax, "Powers — the shorthand for repeated multiplication")
# anatomy
box(ax, 4, 58, 46, 34, border=TEAL, fill=WHITE)
ax.text(27, 88.5, "THE ANATOMY OF A POWER", ha="center", fontsize=9.8,
        fontweight="bold", color=TEAL)
ax.text(20, 79, "10", ha="center", fontsize=24, fontweight="bold", color=INK, family="monospace")
ax.text(24.5, 84, "3", ha="center", fontsize=14, fontweight="bold", color=ORANGE, family="monospace")
ax.text(35, 84, "= exponent (counts the copies)", ha="left", fontsize=7.6, color=ORANGE)
ax.text(35, 78.5, "= base (the thing multiplied)", ha="left", fontsize=7.6, color=INK)
ax.text(27, 71, "10³ = 10 × 10 × 10 = 1,000   (three copies of 10)", ha="center",
        fontsize=9.0, color=INK, fontweight="bold")
ax.text(27, 64.5, "the exponent counts COPIES: 2³ = 8, not 6 —\nexpand once, aloud, every new power met", ha="center",
        fontsize=7.8, color=RED)
# squares + cube
box(ax, 54, 58, 42, 34, border=ORANGE, fill=LY)
ax.text(75, 88.5, "SQUARED AND CUBED — THE PICTURES", ha="center", fontsize=9.8,
        fontweight="bold", color=ORANGE)
gx, gy, cell = 57, 68, 3.4
for r in range(5):
    for c in range(5):
        ax.add_patch(Rectangle((gx + c * cell, gy + (4 - r) * cell), cell, cell,
                     facecolor=LT, edgecolor=INK, linewidth=0.8))
ax.text(72, 72, "7² = 49\na square of side 7\n(seven rows of seven)",
        ha="left", fontsize=7.8, color=INK)
ax.text(75, 62.5, "2³ = 8 — a cube of edge 2 (two layers of two-by-two)\nm², m³: the units are the geometry",
        ha="center", fontsize=7.8, color=INK)
# powers of ten ladder
box(ax, 4, 4, 92, 50, border=INK, fill=WHITE)
ax.text(50, 49.5, "THE POWERS OF TEN — Chapter 1's ladder, named rung by rung", ha="center",
        fontsize=9.8, fontweight="bold", color=INK)
rungs10 = [(r"$10^{0}$", "1", "the ground floor"), (r"$10^{1}$", "10", "one zero"),
           (r"$10^{2}$", "100", "two zeros · centi's size family (÷100)"),
           (r"$10^{3}$", "1,000", "three zeros · KILO (a kilometre is 10³ m)"),
           (r"$10^{6}$", "1,000,000", "six zeros — a million")]
for i, (pow_, val, note) in enumerate(rungs10):
    y = 43 - i * 7.5
    ax.text(12, y, pow_, ha="left", fontsize=11.5, fontweight="bold", color=TEAL, family="monospace")
    ax.text(30, y, val, ha="left", fontsize=10.5, fontweight="bold", color=INK, family="monospace")
    ax.text(52, y, note, ha="left", fontsize=8.0, color=MUTED)
    if i < 4:
        arrow(ax, 18, y - 1.8, 18, y - 5.2, color=ORANGE, lw=1.5, mut=9)
ax.text(50, 6.5, "the exponent counts the zeros — and exponents ADD when powers of ten multiply:\n" + r"10² × 10³ = $10^{5}$  (100 × 1,000 = 100,000)",
        ha="center", fontsize=8.4, color=INK)
save(fig, "fm_m1_ch7_fig1_powers.png")

# fig2: roots + areas
fig, ax = base_fig()
title(ax, "Roots and areas — the reverse question, walked against covered")
# root panel
box(ax, 4, 52, 46, 40, border=TEAL, fill=WHITE)
ax.text(27, 88.5, "THE SQUARE ROOT — the side from the area", ha="center", fontsize=9.6,
        fontweight="bold", color=TEAL)
ax.text(27, 81, "√49 = 7", ha="center", fontsize=15, fontweight="bold", color=INK, family="monospace")
ax.text(27, 74.5, "'the square whose area is 49 has side 7'\nchecked by squaring: 7² = 49 ✓", ha="center",
        fontsize=8.0, color=MUTED)
sight = "√1=1 · √4=2 · √9=3 · √16=4 · √25=5\n√36=6 · √49=7 · √64=8 · √81=9 · √100=10"
ax.text(27, 65, sight, ha="center", fontsize=8.6, color=INK, family="monospace")
ax.text(27, 57.5, "the sight roots — the squares ladder read backwards", ha="center",
        fontsize=7.4, color=MUTED)
ax.text(27, 54, "betweeners: √50 just over 7 · √20 about 4.5 (bracket, then place)", ha="center",
        fontsize=7.6, color=ORANGE)
# walked vs covered
box(ax, 54, 52, 42, 40, border=ORANGE, fill=LY)
ax.text(75, 88.5, "THE AWNING'S TWO QUESTIONS", ha="center", fontsize=9.6,
        fontweight="bold", color=ORANGE)
# perimeter sketch (border walk)
ax.add_patch(Rectangle((58, 74), 24, 8, facecolor=WHITE, edgecolor=TEAL, linewidth=2.6))
arrow(ax, 58, 85, 70, 85, color=TEAL, lw=1.8, mut=8)
arrow(ax, 82, 85, 82, 81, color=TEAL, lw=1.8, mut=8)
ax.text(70, 66.5, "PERIMETER (walked): 2 × (2.5 + 2) = 9 m\nplain units — piping's question, borders joined",
        ha="center", fontsize=7.8, color=INK)
# area sketch (tiled)
for r in range(2):
    for c in range(2):
        ax.add_patch(Rectangle((58 + c * 12, 58 + r * 5), 12, 5,
                     facecolor=LT, edgecolor=INK, linewidth=1.2))
ax.text(75, 54, "AREA (covered): 2.5 × 2 = 5 m² — squared units,\nthe metre-squares drawn (five tiles' worth)", ha="center",
        fontsize=7.8, color=INK)
# bottom: coincidence
box(ax, 4, 4, 92, 44, border=INK, fill=WHITE)
ax.text(50, 43, "WALKED OR COVERED? — the cue question that chooses the measurement", ha="center",
        fontsize=9.8, fontweight="bold", color=INK)
ax.text(28, 35.5, "walked → PERIMETER, plain units\nfence · skirting · frame · piping · border", ha="center",
        fontsize=8.4, color=TEAL)
ax.text(72, 35.5, "covered → AREA, squared units\ncarpet · fabric · paint · turf · seed", ha="center",
        fontsize=8.4, color=ORANGE)
ax.text(50, 26, "the 4 × 4 room: perimeter 16 m, area 16 m² — the SAME number, different units, by coincidence", ha="center",
        fontsize=8.4, color=INK)
ax.text(50, 20.5, "the 5 × 3 room: perimeter 2 × (5+3) = 16 m, area 5 × 3 = 15 m² — coincidence gone, distinction real", ha="center",
        fontsize=8.4, color=INK)
ax.text(50, 11, "trust the UNITS, not the number match — area is never a length: 5 m + 2 m = 7 m cannot be an area",
        ha="center", fontsize=8.6, color=RED, fontweight="bold")
ax.text(50, 6.5, "a square is a rectangle with equal sides: its area is side × side = side² — the notation's geometry",
        ha="center", fontsize=8.0, color=MUTED)
save(fig, "fm_m1_ch7_fig2_roots.png")

# fig3: units + conversions + currency
fig, ax = base_fig()
title(ax, "The three beats, the metric ladder, and the currency round trip")
# three beats
box(ax, 4, 56, 30, 36, border=TEAL, fill=WHITE)
ax.text(19, 88.5, "THE THREE BEATS", ha="center", fontsize=9.6, fontweight="bold", color=TEAL)
beats = [("1 · ESTIMATE", "round first, WRITE it:  ≈ 80"),
         ("2 · COMPUTE", "the exact working:  87"),
         ("3 · COMPARE", "spoken: 'close — accept'\n(870 vs 80: RECOMPUTE)")]
for i, (b, note) in enumerate(beats):
    y = 80 - i * 9
    ax.text(19, y, b, ha="center", fontsize=9.0, fontweight="bold", color=INK)
    ax.text(19, y - 3.8, note, ha="center", fontsize=7.4, color=MUTED)
ax.text(19, 58.5, "the written estimate catches\nthe size error no calculator catches", ha="center",
        fontsize=7.2, color=TEAL)
# metric ladder
box(ax, 38, 56, 58, 36, border=ORANGE, fill=LY)
ax.text(67, 88.5, "THE METRIC LADDER — prefixes as rungs", ha="center", fontsize=9.6,
        fontweight="bold", color=ORANGE)
conv = [("12,500 g", "÷ 1,000 (three rungs up)", "12.5 kg"),
        ("2.5 m", "× 100 (two rungs down)", "250 cm"),
        ("0.75 l", "× 1,000 (three rungs down)", "750 ml")]
for i, (a, op, b) in enumerate(conv):
    y = 81 - i * 7.5
    ax.text(41, y, a, ha="left", fontsize=9.0, color=INK, family="monospace", fontweight="bold")
    ax.text(60, y, op, ha="left", fontsize=7.4, color=MUTED)
    ax.text(87, y, b, ha="right", fontsize=9.0, color=TEAL, family="monospace", fontweight="bold")
ax.text(67, 59.5, "kilo = 10³ · centi = a hundredth · milli = a thousandth —\nbigger unit, FEWER of them; smaller unit, more",
        ha="center", fontsize=7.6, color=INK)
# currency round trip
box(ax, 4, 22, 92, 30, border=BLUE, fill="#E3EDF2")
ax.text(50, 48.5, "THE CURRENCY ROUND TRIP — at 1.17 euros per pound", ha="center",
        fontsize=9.8, fontweight="bold", color=BLUE)
ax.text(20, 40, "200 pounds", ha="center", fontsize=10.5, fontweight="bold", color=INK, family="monospace")
arrow(ax, 31, 40, 44, 40, color=TEAL, lw=2.4)
ax.text(37.5, 43, "× 1.17", ha="center", fontsize=8.5, color=TEAL, fontweight="bold")
ax.text(56, 40, "234 euros", ha="center", fontsize=10.5, fontweight="bold", color=INK, family="monospace")
arrow(ax, 66, 40, 79, 40, color=ORANGE, lw=2.4)
ax.text(72.5, 43, "÷ 1.17", ha="center", fontsize=8.5, color=ORANGE, fontweight="bold")
ax.text(90, 40, "200 pounds", ha="center", fontsize=10.5, fontweight="bold", color=TEAL, family="monospace")
ax.text(50, 32, "signatures both ways: 'euros weaker, expect MORE of them' (234 > 200 ✓) · 'pounds stronger, expect FEWER' (✓)",
        ha="center", fontsize=8.2, color=INK)
ax.text(50, 26, "the round trip returns the original — the conversion's own reverse-check · a flipped rate (0.85/pound) gives 170: FEWER, as each euro costs more",
        ha="center", fontsize=7.6, color=MUTED)
# toolkit close
box(ax, 4, 4, 92, 15, border=INK, fill=WHITE)
ax.text(50, 15, "THE MODULE'S TOOLKIT — places · operations · order · both ways · parts · money costume · shorthand & measurement",
        ha="center", fontsize=8.6, fontweight="bold", color=INK)
ax.text(50, 8, "one spine: estimate, compute, compare — with the direction stated.  Ten symbols, one rule, every amount there is.",
        ha="center", fontsize=9.0, color=TEAL, fontweight="bold")
save(fig, "fm_m1_ch7_fig3_units.png")

for ch in [4, 5, 6, 7]:
    with open(os.path.join(OUT, f"fm_m1_ch{ch}_figs.json"), "w") as f:
        json.dump({k: v for k, v in manifest.items() if k.startswith(f"fm_m1_ch{ch}_")}, f)
print("--- chapters 4-7 done (12 figures) ---")
