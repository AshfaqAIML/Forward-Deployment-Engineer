#!/usr/bin/env python3
"""Course 5 (ps) Module 2 figures — 7 chapters, WM-1 house style.
Ch1: fig1 the four jobs/blades, fig2 chooser+trap+chain, fig3 page/unit/shelf
Ch2: fig1 chain anatomy, fig2 Rosa's round chained, fig3 breaks+backwards
Ch3: fig1 inverse road, fig2 the till walked home, fig3 mixed road+Tool 3
Ch4: fig1 three families, fig2 the bar family, fig3 timeline+map+Tool 4
Ch5: fig1 the grid's anatomy, fig2 the table checks itself, fig3 answers+Tool 5
Ch6: fig1 friendly numbers, fig2 assumptions+directions, fig3 the net+Tool 6
Ch7: fig1 the ladder, fig2 the week's three ladders, fig3 full shelf+bridge"""
import json, os
import matplotlib.font_manager as fm
fm.fontManager.addfont('/usr/share/fonts/truetype/chinese/NotoSansSC-Regular.ttf')
fm.fontManager.addfont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch

plt.rcParams['font.sans-serif'] = ['Noto Sans SC', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

TEAL, ORANGE, RED, INK = "#15857A", "#FF6A3B", "#C0392B", "#1A2B32"
MUTED, CREAM, WHITE = "#6B7480", "#F4F1E9", "#FFFFFF"
LT, LO, LY, LB = "#DDF0ED", "#FDE8DF", "#F6E8C8", "#E3EDF2"
BLUE, LG, LR = "#2E6E8E", "#EFF5EF", "#FBE9E7"

OUT = "/home/z/my-project/scripts/assets"
manifest = {}

def save(fig, name):
    path = os.path.join(OUT, name)
    fig.savefig(path, facecolor=CREAM)
    plt.close(fig)
    from PIL import Image
    manifest[name] = list(Image.open(path).size)

def box(ax, x, y, w, h, border=TEAL, fill=WHITE, lw=2.0):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.4,rounding_size=1.0",
                 linewidth=lw, edgecolor=border, facecolor=fill, mutation_aspect=1))

def arrow(ax, x1, y1, x2, y2, color=ORANGE, lw=2.2):
    ax.add_patch(FancyArrowPatch((x1, y1), (x2, y2), arrowstyle='-|>',
                 mutation_scale=13, linewidth=lw, color=color))

def T(ax, x, y, s, size=9, color=INK, bold=False, ha="center", mono=False, rot=0):
    ax.text(x, y, s, ha=ha, va="center", fontsize=size, color=color, rotation=rot,
            fontweight="bold" if bold else "normal",
            family="monospace" if mono else None)

def fig_base(title, size=12.0):
    fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
    ax = fig.add_subplot(111); ax.set_facecolor(CREAM)
    ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
    T(ax, 50, 95.5, title, size=size, bold=True)
    return fig, ax

def panel(ax, x, y, w, h, head, border=TEAL, fill=WHITE):
    box(ax, x, y, w, h, border=border, fill=fill)
    T(ax, x + w/2, y + h - 3.5, head, size=9.5, bold=True, color=border)

def strip(ax, y, text, color=TEAL, size=9.0):
    T(ax, 50, y, text, size=size, bold=True, color=color)

def shelf_hook(ax, x, y, label, color=TEAL, w=44):
    box(ax, x, y, w, 6.2, border=color, fill=WHITE)
    T(ax, x + w/2, y + 3.1, label, size=7.4, bold=True, color=color)

# ============ Ch1 Choosing the Correct Mathematical Operation ============
def ch1_fig1():
    fig, ax = fig_base("The four jobs and their four blades")
    panel(ax, 3, 50, 45, 42, "JOIN — addition (piles into a whole)", TEAL, LT)
    T(ax, 25.5, 82, "signal words: in all · together · total", size=7.6, color=MUTED)
    T(ax, 25.5, 74, "96 + 54 + 108 = 258 day coins", size=9.5, mono=True, color=TEAL)
    T(ax, 25.5, 66.5, "day takings: three piles, one whole", size=8, color=INK)
    T(ax, 25.5, 60, "the answer is the WHOLE", size=8.5, bold=True, color=TEAL)
    T(ax, 25.5, 55, "answer's unit: coins", size=7.6, color=MUTED)
    panel(ax, 52, 50, 45, 42, "REMOVE — subtraction (lose or measure)", ORANGE, LO)
    T(ax, 74.5, 82, "signal words: left · change · more...than", size=7.6, color=MUTED)
    T(ax, 74.5, 75, "take-away: 20 − 6 = 14 coins of change", size=8.6, mono=True, color=ORANGE)
    T(ax, 74.5, 68.5, "comparison: 96 − 27 = 69 more rolls", size=8.6, mono=True, color=ORANGE)
    T(ax, 74.5, 62, "a pile loses vs a gap measured", size=8, color=INK)
    T(ax, 74.5, 56.5, "TWO costumes, one blade", size=8.5, bold=True, color=ORANGE)
    panel(ax, 3, 6, 45, 38, "REPEAT — multiplication", BLUE, LB)
    T(ax, 25.5, 35, "signal words: each · per · every", size=7.6, color=MUTED)
    T(ax, 25.5, 27.5, "tray 12 × 2 = 24 coins", size=9.5, mono=True, color=BLUE)
    T(ax, 25.5, 21, "every item carries the amount", size=8, color=INK)
    T(ax, 25.5, 15.5, "a rate hides a repeat inside", size=8, color=INK)
    T(ax, 25.5, 11, "the answer: a repeated join", size=8.5, bold=True, color=BLUE)
    panel(ax, 52, 6, 45, 38, "SHARE — division", RED, LR)
    T(ax, 74.5, 35, "signal words: split · per · how many each", size=7.6, color=MUTED)
    T(ax, 74.5, 27.5, "fair-share: 54 ÷ 3 = 18 each", size=8.6, mono=True, color=RED)
    T(ax, 74.5, 21, "grouping: 120 ÷ 24 = 5 crates", size=8.6, mono=True, color=RED)
    T(ax, 74.5, 15.5, "an amount-each vs a count", size=8, color=INK)
    T(ax, 74.5, 11, "TWO costumes again", size=8.5, bold=True, color=RED)
    strip(ax, 47.5, "the chooser asks the QUESTION, not the words: 'what is it DOING to the quantities?'", TEAL)
    save(fig, "ps_m2_ch1_fig1_jobs.png")

def ch1_fig2():
    fig, ax = fig_base("The chooser, the trap, the two-step chain")
    panel(ax, 3, 50, 30, 42, "THE CHOOSER AT THE JUNCTION", TEAL, LT)
    box(ax, 8, 78, 20, 8, border=TEAL, fill=WHITE)
    T(ax, 18, 82, "what is the question", size=7.6)
    T(ax, 18, 79.5, "DOING?", size=8.5, bold=True, color=TEAL)
    arrow(ax, 18, 77.5, 18, 73, color=MUTED, lw=1.6)
    for i, (j, c, y) in enumerate([("JOIN +", TEAL, 69), ("REMOVE −", ORANGE, 64.5),
                                    ("REPEAT ×", BLUE, 60), ("SHARE ÷", RED, 55.5)]):
        box(ax, 5.5, y - 1.8, 25, 3.8, border=c, fill=WHITE)
        T(ax, 18, y, j + f"  · verdict {i+1}", size=7.8, bold=True, color=c)
    T(ax, 18, 52.5, "Tuesday's five questions, all stamped", size=7.3, color=MUTED)
    panel(ax, 36, 50, 28, 42, "THE TRAP, SPRUNG", RED, LR)
    T(ax, 50, 79, "'how many MORE buns than trays?'", size=8.2, bold=True)
    box(ax, 41, 70, 18, 5.5, border=RED, fill=LR)
    T(ax, 50, 72.8, "MORE", size=9, bold=True, color=RED, rot=4)
    T(ax, 50, 66.5, "bait word: baits PLUS", size=7.8, color=RED)
    T(ax, 50, 62.5, "honest job: the GAP between", size=7.8, color=INK)
    T(ax, 50, 59.5, "two standing piles", size=7.8, color=INK)
    T(ax, 50, 54, "48 − 4 = 44 more buns", size=9, mono=True, color=TEAL)
    T(ax, 50, 52.5, "words: the clothes · job: the body", size=7.3, color=MUTED)
    panel(ax, 67, 50, 30, 42, "THE TWO-STEP SALE", BLUE, LB)
    T(ax, 82, 79, "'three bottles, pays with 20'", size=8, bold=True)
    box(ax, 70, 66, 24, 9, border=BLUE, fill=WHITE)
    T(ax, 82, 72, "STEP 1 — repeat", size=8, bold=True, color=BLUE)
    T(ax, 82, 68.5, "3 × 3 = 9 owed", size=8.6, mono=True)
    arrow(ax, 82, 65.5, 82, 61.5, color=MUTED, lw=1.6)
    box(ax, 70, 52.5, 24, 9, border=ORANGE, fill=WHITE)
    T(ax, 82, 58.5, "STEP 2 — remove", size=8, bold=True, color=ORANGE)
    T(ax, 82, 55, "20 − 9 = 11 change", size=8.6, mono=True)
    T(ax, 82, 52.5, "name BOTH jobs before either runs", size=7.3, color=MUTED)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 39, "THE OPERATION CHAIN — named outputs, never bare numbers", size=9.5, bold=True, color=TEAL)
    rows = [("roll coins", "96 × 1 = 96"), ("bun coins", "27 × 2 = 54"),
            ("juice coins", "36 × 3 = 108"), ("day total", "96 + 54 + 108 = 258"),
            ("till at close", "258 + 40 = 298")]
    for i, (n, v) in enumerate(rows):
        T(ax, 14, 33 - i * 5, n, size=8.4, bold=True, color=BLUE, ha="left")
        T(ax, 32, 33 - i * 5, v, size=8.4, mono=True, ha="left")
    T(ax, 66, 30.5, "check: reorder the join", size=8, color=INK, ha="left")
    T(ax, 66, 25.5, "108 + 96 + 54 = 258 ✓", size=8.4, mono=True, color=TEAL, ha="left")
    T(ax, 66, 20.5, "choose backwards:", size=8, color=INK, ha="left")
    T(ax, 66, 16, "258 − 108 = 150", size=8.4, mono=True, color=TEAL, ha="left")
    T(ax, 66, 11.5, "150 − 96 = 54 ✓ (bun coins)", size=8.4, mono=True, color=TEAL, ha="left")
    save(fig, "ps_m2_ch1_fig2_chooser.png")

def ch1_fig3():
    fig, ax = fig_base("The page grows, the unit checks, the shelf opens")
    panel(ax, 3, 50, 30, 42, "THE OPERATION LINE (page grown)", TEAL, LT)
    T(ax, 18, 79, "PLAN — the plan line, upgraded:", size=8, bold=True, color=TEAL)
    for i, t in enumerate(["roll coins 96 × 1 = 96", "bun coins 27 × 2 = 54",
                           "juice coins 36 × 3 = 108", "day total = 258",
                           "till at close = 298"]):
        T(ax, 6, 73 - i * 5.4, t, size=7.7, mono=True, ha="left")
    T(ax, 18, 51.5, "jobs named · outputs named · order chosen", size=7.3, color=MUTED)
    panel(ax, 36, 50, 28, 42, "THE UNIT COSTUME TEST", ORANGE, LO)
    T(ax, 50, 79, "48 ÷ 4 = 12 — but 12 WHAT?", size=8.6, bold=True)
    for i, (c, t, ok) in enumerate([(LT, "12 buns per tray — a RATE", True),
                                    (LR, "12 trays — a COUNT", False),
                                    (LR, "12 coins — a price", False)]):
        box(ax, 40, 70 - i * 8, 20, 6.4, border=TEAL if ok else RED, fill=c)
        T(ax, 50, 73.2 - i * 8, t, size=7.8, bold=True, color=TEAL if ok else RED)
    T(ax, 50, 53, "only one costume fits the question asked", size=7.6, color=MUTED)
    T(ax, 50, 50.5, "the unit is the answer's second half", size=7.6, bold=True, color=ORANGE)
    panel(ax, 67, 50, 30, 42, "THE STRATEGY SHELF OPENS", BLUE, LB)
    shelf_hook(ax, 70, 72, "TOOL 1 — THE OPERATION CHOOSER", TEAL)
    T(ax, 82, 68, "name the job · chain named outputs ·", size=7.3, color=INK)
    T(ax, 82, 65.5, "check the unit · ten seconds, out loud", size=7.3, color=INK)
    for i in range(3):
        box(ax, 70 + (i % 2) * 14, 56 - (i // 2) * 6, 12, 4.6, border=MUTED, fill=WHITE, lw=1.2)
        T(ax, 76 + (i % 2) * 14, 58.3 - (i // 2) * 6, f"hook {i+2}", size=7, color=MUTED)
    T(ax, 82, 52.5, "six hooks wait — one tool per chapter", size=7.4, bold=True, color=BLUE)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 39, "CHOOSING BACKWARDS — every answer rebuilt with its undo partner", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 31, "the change said 11 coins", size=8.6, color=INK)
    arrow(ax, 50, 29.5, 50, 25.5, color=MUTED, lw=1.8)
    T(ax, 50, 22.5, "11 + 9 = 20, the note ✓", size=9.5, mono=True, color=TEAL)
    T(ax, 50, 17.5, "9 ÷ 3 = 3 coins, the price ✓", size=9.5, mono=True, color=TEAL)
    T(ax, 50, 11, "the day total said 258 — rebuilt: 258 − 108 − 54 = 96, the rolls ✓", size=8.4, mono=True, color=TEAL)
    save(fig, "ps_m2_ch1_fig3_trap.png")

# ============ Ch2 Solving Problems Step by Step ============
def ch2_fig1():
    fig, ax = fig_base("The chain's anatomy: one job, one name, one check")
    panel(ax, 3, 50, 45, 42, "A STEP — ONE JOB, ONE NAMED OUTPUT", TEAL, LT)
    T(ax, 25.5, 81, "Rosa's link 2, alone under the lamp:", size=8, color=INK)
    box(ax, 8, 64, 36, 13, border=BLUE, fill=WHITE)
    T(ax, 26, 74, "ride depot -> stall", size=8.4, bold=True, color=BLUE)
    T(ax, 26, 69.5, "2.4 km at 12 km/h -> 12 minutes of riding", size=8.4, mono=True)
    T(ax, 26, 62, "one job (repeat the rate) · one named output", size=8, color=MUTED)
    T(ax, 26, 56, "12 min = 2.4 km / 12 km/h × 60", size=8, mono=True, color=TEAL)
    T(ax, 26, 51.5, "the name ('riding minutes') is the joint", size=7.8, bold=True, color=TEAL)
    panel(ax, 52, 50, 45, 42, "NAMED OUTPUTS — THE CHAIN'S JOINTS", ORANGE, LO)
    T(ax, 74.5, 82, "ride legs 12 + 9 + 15.5 -> 36.5 riding min", size=7.9, mono=True)
    T(ax, 74.5, 75.5, "stops 15 + 10 + 20 -> 45 stop minutes", size=7.9, mono=True)
    T(ax, 74.5, 69, "round 36.5 + 45 -> 81.5 round minutes", size=7.9, mono=True, color=ORANGE)
    T(ax, 74.5, 62, "each arrow's output feeds the next joint:", size=7.9, color=INK)
    T(ax, 74.5, 58, "riding minutes + stop minutes -> round minutes", size=7.7, mono=True, color=INK)
    T(ax, 74.5, 52.5, "an unnamed step skipped its chooser", size=7.8, bold=True, color=RED)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 39, "WRITE BEFORE RUN — the board with blank names, then the step check", size=9.3, bold=True, color=TEAL)
    for i, s in enumerate(["1. ride depot->stall  ( ____ min )", "2. stop at stall  ( ____ min )",
                           "3. ride stall->bakery  ( ____ min )", "4. bakery collection  ( ____ min )",
                           "5. ride bakery->depot  ( ____ min )", "6. unpack and sign  ( ____ min )"]):
        T(ax, 13, 34 - i * 3.6, s, size=7.9, mono=True, ha="left")
    T(ax, 68, 32, "the step check, on link 5:", size=8, color=INK, ha="left")
    T(ax, 68, 27.5, "3.1 km / 12 km/h × 60 = 15.5 min", size=8.2, mono=True, color=TEAL, ha="left")
    T(ax, 68, 23, "turned around: 15.5 / 60 × 12 = 3.1 km ✓", size=8.2, mono=True, color=TEAL, ha="left")
    T(ax, 68, 18.5, "a link verified before the next", size=7.8, color=INK, ha="left")
    T(ax, 68, 15, "link stands on it", size=7.8, color=INK, ha="left")
    save(fig, "ps_m2_ch2_fig1_chain.png")

def ch2_fig2():
    fig, ax = fig_base("Rosa's round, chained: road, scoreboard, slack")
    panel(ax, 3, 50, 30, 42, "THE MIXED CHAIN AS A ROAD", TEAL, LT)
    T(ax, 18, 81, "depot", size=8, bold=True, color=BLUE)
    arrow(ax, 18, 79, 18, 74, color=BLUE, lw=1.8)
    T(ax, 21, 76.5, "2.4 km -> 12 min", size=7.3, mono=True)
    T(ax, 18, 71.5, "stall (stop 15)", size=7.8, bold=True, color=ORANGE)
    arrow(ax, 18, 69.5, 18, 64.5, color=BLUE, lw=1.8)
    T(ax, 21, 67, "1.8 km -> 9 min", size=7.3, mono=True)
    T(ax, 18, 62, "bakery (stop 10)", size=7.8, bold=True, color=ORANGE)
    arrow(ax, 18, 60, 18, 55, color=BLUE, lw=1.8)
    T(ax, 20.5, 57.5, "3.1 km -> 15.5", size=7.3, mono=True)
    T(ax, 18, 52.5, "depot (stop 20)", size=7.8, bold=True, color=ORANGE)
    T(ax, 18, 51, "legs join to 7.3 km · riding 36.5 min", size=7.2, mono=True, color=TEAL)
    panel(ax, 36, 50, 28, 42, "THE RUNNING TOTAL", BLUE, LB)
    T(ax, 50, 80, "scoreboard after every link:", size=8, bold=True, color=BLUE)
    for i, (s, v) in enumerate([("ride 12", "15"), ("stop 15", "27"), ("ride 9", "37"),
                                 ("stop 10", "46"), ("ride 15.5", "66"), ("stop 20", "81.5")]):
        T(ax, 43, 73 - i * 6.2, s, size=7.8, mono=True, ha="left", color=INK)
        arrow(ax, 53, 73 - i * 6.2, 56, 73 - i * 6.2, color=MUTED, lw=1.4)
        T(ax, 59, 73 - i * 6.2, v, size=8.4, bold=True, mono=True, color=TEAL, ha="left")
    T(ax, 50, 51, "81.5 round minutes", size=8.4, bold=True, color=ORANGE)
    panel(ax, 67, 50, 30, 42, "THE DEADLINE JOINT", ORANGE, LO)
    T(ax, 82, 80, "9:30 out of the depot", size=8.2, bold=True)
    T(ax, 82, 74, "11:00 ice van at the bakery", size=8.2, bold=True, color=RED)
    T(ax, 82, 68.5, "available: 11:00 − 9:30 = 90 min", size=7.9, mono=True)
    T(ax, 82, 63.5, "chained: 81.5 min", size=7.9, mono=True)
    T(ax, 82, 58.5, "slack: 90 − 81.5 = 8.5 min", size=8.6, bold=True, mono=True, color=TEAL)
    T(ax, 82, 53, "slack written UNDER the total", size=7.5, color=MUTED)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 39, "THE ORDER ARROWS — what feeds what, before anything runs", size=9.3, bold=True, color=TEAL)
    T(ax, 50, 32, "legs feed the rate:  2.4 + 1.8 + 3.1 = 7.3 km  ->  36.5 riding min", size=8.4, mono=True, color=TEAL)
    T(ax, 50, 26.5, "empties counted BEFORE the bakery fills:  4 trays empty -> 40 buns loaded", size=8.2, mono=True, color=INK)
    T(ax, 50, 21, "(the wrong order loads 40 where 20 were needed — 20 dead weight)", size=7.8, color=RED)
    T(ax, 50, 15, "stops joined only after the stalls are met:  15 + 10 + 20 = 45 stop min", size=8.2, mono=True, color=TEAL)
    T(ax, 50, 10, "riding + stops = 36.5 + 45 = 81.5 — the round, chained", size=8.4, mono=True, color=ORANGE)
    save(fig, "ps_m2_ch2_fig2_round.png")

def ch2_fig3():
    fig, ax = fig_base("Where chains die — and the backwards road")
    panel(ax, 3, 50, 30, 42, "THE SKIPPED STEP", RED, LR)
    T(ax, 18, 80, "the scoreboard jumps:", size=8.2, bold=True, color=RED)
    for i, v in enumerate(["27", "37", "46"]):
        T(ax, 9 + i * 9, 72 - i * 1.2, v, size=9, bold=True, mono=True, color=INK)
    arrow(ax, 27, 71, 35, 68, color=RED, lw=2.4)
    T(ax, 31, 75, "no link!", size=7.6, bold=True, color=RED)
    T(ax, 18, 62, "46 -> 80 with nothing between", size=8, mono=True, color=RED)
    T(ax, 18, 55, "the head-number caught by the", size=7.9, color=INK)
    T(ax, 18, 52, "running total, not by luck", size=7.9, color=INK)
    panel(ax, 36, 50, 28, 42, "THE WRONG ORDER", ORANGE, LO)
    T(ax, 50, 80, "bakery collected BEFORE", size=8, bold=True, color=ORANGE)
    T(ax, 50, 76.5, "empties are counted:", size=8, bold=True, color=ORANGE)
    T(ax, 50, 70, "4 trays collected x 10 buns", size=7.9, mono=True, color=INK)
    T(ax, 50, 65.5, "= 40 buns loaded", size=7.9, mono=True, color=INK)
    T(ax, 50, 60, "needed: 2 trays x 10 = 20", size=7.9, mono=True, color=TEAL)
    T(ax, 50, 54.5, "40 − 20 = 20 buns dead weight", size=8, bold=True, mono=True, color=RED)
    T(ax, 50, 51, "the link fed by a fact not yet known", size=7.4, color=MUTED)
    panel(ax, 67, 50, 30, 42, "THE BACKWARDS ROAD", BLUE, LB)
    T(ax, 82, 80, "every given rebuilt at its link:", size=8, bold=True, color=BLUE)
    for i, v in enumerate(["81.5", "66", "46", "37", "27", "15", "0"]):
        T(ax, 71 + i * 3.6, 72.5 - i * 3.2, v, size=7.8, bold=True, mono=True, color=TEAL)
        if i < 6:
            arrow(ax, 72.6 + i * 3.6, 71.4 - i * 3.2, 74.4 + i * 3.6, 70.2 - (i+1) * 3.2 + 1.6, color=MUTED, lw=1.3)
    T(ax, 82, 54.5, "81.5 − 20 = 61.5? no: each arrow undoes", size=7.4, color=MUTED)
    T(ax, 82, 52, "ONE link, in reverse order", size=7.6, bold=True, color=BLUE)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 37.5, "TOOL 2 MOUNTED — THE STEP CHAIN", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 30, "one job per step · names before numbers · running total · check each link", size=8.6, mono=True, color=INK)
    T(ax, 50, 24.5, "read the slack · walk it backwards", size=8.6, mono=True, color=INK)
    T(ax, 50, 17, "Tool 1 (chooser) mounted before it — the shelf reads top to bottom:", size=7.8, color=MUTED)
    T(ax, 50, 11, "choosing tells you WHAT to run · the chain tells you HOW to run it", size=8.4, bold=True, color=TEAL)
    save(fig, "ps_m2_ch2_fig3_breaks.png")

# ============ Ch3 Working Backwards ============
def ch3_fig1():
    fig, ax = fig_base("The inverse road: four undo pairs, one rule")
    panel(ax, 3, 50, 45, 42, "THE FOUR UNDO PAIRS — TWO-WAY STREETS", TEAL, LT)
    box(ax, 7, 74, 17, 7, border=TEAL, fill=WHITE)
    T(ax, 15.5, 77.5, "JOIN +", size=8.2, bold=True, color=TEAL)
    arrow(ax, 24.5, 78.5, 32, 78.5, color=MUTED, lw=1.8)
    arrow(ax, 32, 75.5, 24.5, 75.5, color=MUTED, lw=1.8)
    box(ax, 32, 74, 17, 7, border=ORANGE, fill=WHITE)
    T(ax, 40.5, 77.5, "REMOVE −", size=8.2, bold=True, color=ORANGE)
    T(ax, 15.5, 71, "96 + 54 + 108 = 258", size=7.6, mono=True)
    T(ax, 40.5, 71, "258 − 108 − 54 = 96", size=7.6, mono=True)
    box(ax, 7, 57, 17, 7, border=BLUE, fill=WHITE)
    T(ax, 15.5, 60.5, "REPEAT ×", size=8.2, bold=True, color=BLUE)
    arrow(ax, 24.5, 61.5, 32, 61.5, color=MUTED, lw=1.8)
    arrow(ax, 32, 58.5, 24.5, 58.5, color=MUTED, lw=1.8)
    box(ax, 32, 57, 17, 7, border=RED, fill=WHITE)
    T(ax, 40.5, 60.5, "SHARE ÷", size=8.2, bold=True, color=RED)
    T(ax, 15.5, 54, "27 × 2 = 54", size=7.6, mono=True)
    T(ax, 40.5, 54, "54 ÷ 2 = 27", size=7.6, mono=True)
    T(ax, 25.5, 51.5, "every operation has a partner that rebuilds", size=7.3, color=MUTED)
    panel(ax, 52, 50, 45, 42, "SOCKS AND SHOES — LAST DONE, FIRST UNDONE", ORANGE, LO)
    T(ax, 74.5, 80, "the till's worlds, walked home:", size=8, bold=True, color=ORANGE)
    for i, (w, n) in enumerate([("298 — at close", RED), ("190 — after buns", ORANGE),
                                ("136 — after rolls", BLUE), ("40 — the float", TEAL)]):
        box(ax, 57, 72 - i * 6.6, 36, 5, border=n, fill=WHITE)
        T(ax, 75, 74.5 - i * 6.6, w, size=7.9, bold=True, color=n)
        if i < 3:
            arrow(ax, 68, 71.4 - i * 6.6, 68, 68.8 - i * 6.6, color=MUTED, lw=1.5)
    T(ax, 74.5, 52.5, "the morning undoes the evening in reverse", size=7.6, color=MUTED)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38.5, "THE DIRECTION TEST — at the road's mouth, before any walking", size=9.4, bold=True, color=TEAL)
    T(ax, 50, 31, "end known, start wanted? — walk BACKWARDS", size=8.8, mono=True, color=ORANGE)
    T(ax, 50, 25.5, "start known, end wanted? — walk FORWARD", size=8.8, mono=True, color=TEAL)
    T(ax, 50, 20, "both ends known? — the MIXED road (Lesson 3)", size=8.8, mono=True, color=BLUE)
    T(ax, 50, 13, "the undo chain written with world-named outputs: 'takings 258' — never '258'", size=8, color=INK)
    save(fig, "ps_m2_ch3_fig1_undo.png")

def ch3_fig2():
    fig, ax = fig_base("The till walked home: smudged line rebuilt")
    panel(ax, 3, 50, 55, 42, "THE UN-WALK — each un-step restores a named world", TEAL, LT)
    for i, (w, op, n) in enumerate([
            ("298 at close", "− 40 float", RED), ("258 takings", "− 96 rolls", ORANGE),
            ("162 after rolls", "− 108 juice", BLUE), ("54 bun coins", "÷ 2 price", TEAL),
            ("27 buns", "", INK)]):
        y = 77 - i * 7
        box(ax, 6, y - 2.2, 20, 5.6, border=n, fill=WHITE)
        T(ax, 16, y + 0.6, w, size=8, bold=True, color=n)
        if op:
            arrow(ax, 27, y, 37, y, color=MUTED, lw=1.7)
            T(ax, 42, y, op, size=7.8, mono=True, color=INK, ha="center")
    T(ax, 30, 52.5, "the smudged line: 'bun coins ?' -> 27 buns, rebuilt", size=7.7, color=MUTED)
    panel(ax, 61, 50, 36, 42, "THE PROOF, FORWARD", BLUE, LB)
    T(ax, 79, 80, "the bank slip rebuilt:", size=8, bold=True, color=BLUE)
    T(ax, 79, 73, "27 × 2 = 54 bun coins", size=8, mono=True, color=TEAL)
    T(ax, 79, 67.5, "96 + 54 + 108 = 258", size=8, mono=True, color=TEAL)
    T(ax, 79, 62, "258 + 40 = 298 at close", size=8, mono=True, color=TEAL)
    T(ax, 79, 55, "the walk-back's every step,", size=7.7, color=INK)
    T(ax, 79, 52, "run forward once, for proof", size=7.7, color=INK)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38.5, "THE LATEST DEPARTURE — and Sunday, walked from its return", size=9.3, bold=True, color=TEAL)
    T(ax, 26, 30, "chain 81.5 min -> leave by 9:38", size=8.2, mono=True, color=TEAL)
    T(ax, 26, 24.5, "bakery-slow 93.5 -> 9:26 (safe side)", size=8.2, mono=True, color=TEAL)
    T(ax, 26, 19, "the queue's four minutes priced", size=7.7, color=MUTED)
    T(ax, 73, 30, "Sunday: return by 12:15", size=8.2, mono=True, color=INK)
    T(ax, 73, 24.5, "12:15 − 81.5 -> 10:53 start", size=8.2, mono=True, color=ORANGE)
    T(ax, 73, 19, "proof: 10:53 + 81.5 = 12:14.5 ✓", size=7.9, mono=True, color=TEAL)
    T(ax, 50, 11, "every backwards answer earns a forward proof — no exceptions", size=8.2, bold=True, color=TEAL)
    save(fig, "ps_m2_ch3_fig2_till.png")

def ch3_fig3():
    fig, ax = fig_base("The mixed road, and Tool 3 mounted")
    panel(ax, 3, 50, 45, 42, "THE BANK RUN — TWO WALKS MEET", TEAL, LT)
    T(ax, 15, 79, "forward: 176 coins at 15:00", size=7.9, mono=True, color=TEAL)
    arrow(ax, 8, 74.5, 30, 74.5, color=TEAL, lw=2.0)
    T(ax, 38, 79, "backward: 300 by 19:00", size=7.9, mono=True, color=ORANGE)
    arrow(ax, 44, 68, 22, 68, color=ORANGE, lw=2.0)
    box(ax, 17, 63, 18, 6, border=BLUE, fill=LB)
    T(ax, 26, 66, "meet: 124 coins", size=7.9, bold=True, color=BLUE)
    T(ax, 26, 59, "over 4 open hours (15:00-19:00)", size=7.4, mono=True, color=INK)
    T(ax, 26, 53.5, "needed rate: 124 ÷ 4 = 31 coins/hour", size=8, mono=True, color=ORANGE)
    T(ax, 26, 51, "proof forward: 176 + 31 × 4 = 300 ✓", size=7.4, mono=True, color=TEAL)
    panel(ax, 52, 50, 45, 42, "THE DIRECTION TEST CATCHES", RED, LR)
    T(ax, 74.5, 80, "the wasted walk:", size=8.2, bold=True, color=RED)
    T(ax, 74.5, 74.5, "'36 crates at 8 kg — what does", size=7.9, color=INK)
    T(ax, 74.5, 71.5, "the van carry?'", size=7.9, color=INK)
    box(ax, 58, 63, 33, 6, border=RED, fill=LR)
    T(ax, 74.5, 66, "stamped FORWARD — invented end!", size=7.7, bold=True, color=RED)
    T(ax, 74.5, 58, "36 × 8 = 288 kg is a guess wearing", size=7.7, color=INK)
    T(ax, 74.5, 55, "arithmetic's coat", size=7.7, color=INK)
    T(ax, 74.5, 51.5, "many-faced answers: 20 − 11 = 9 owed", size=7.6, mono=True, color=TEAL)
    T(ax, 74.5, 48.5, "9 rolls · 3 juices · mixes — world names", size=7.3, color=MUTED)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38, "TOOL 3 MOUNTED — WORKING BACKWARDS", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 31, "run the direction test first — end known, start wanted", size=8.4, mono=True, color=INK)
    T(ax, 50, 25.5, "undo each step with its inverse, in reverse order — last done, first undone", size=8.4, mono=True, color=INK)
    T(ax, 50, 20, "prove every rebuilt answer with a forward walk", size=8.4, mono=True, color=INK)
    T(ax, 50, 14.5, "scope: smudged middles · latest departures · start times · needed rates (mixed road)", size=7.8, color=MUTED)
    T(ax, 50, 10, "the shelf: chooser · chain · BACKWARDS — four hooks still waiting", size=8.2, bold=True, color=TEAL)
    save(fig, "ps_m2_ch3_fig3_mixed.png")

# ============ Ch4 Drawing Diagrams ============
def ch4_fig1():
    fig, ax = fig_base("The three solving families: bar, timeline, map")
    panel(ax, 3, 50, 45, 42, "THE PART-WHOLE BAR", TEAL, LT)
    T(ax, 25.5, 80, "the van's 300 kg, drawn whole:", size=8, color=INK)
    barx, bary, barw, barh = 8, 66, 35, 9
    box(ax, barx, bary, barw, barh, border=TEAL, fill=WHITE, lw=2.4)
    box(ax, barx, bary, 28, barh, border=BLUE, fill=LB)
    T(ax, 22, 72.2, "240 crates", size=7.8, mono=True, color=BLUE)
    box(ax, barx + 28, bary, 4.7, barh, border=ORANGE, fill=LO)
    T(ax, 32.2, 72.2, "48", size=7.4, mono=True, color=ORANGE)
    box(ax, barx + 32.7, bary, 2.3, barh, border=RED, fill=LR)
    T(ax, 36.4, 72.2, "12", size=7, mono=True, color=RED)
    T(ax, 25.5, 61, "slices edge to edge: 240 + 48 + 12 = 300 ✓", size=7.7, mono=True, color=TEAL)
    T(ax, 25.5, 55.5, "gap IN the slices -> removal · empty top -> join", size=7.8, bold=True, color=TEAL)
    T(ax, 25.5, 51.5, "the drawing's shape chooses the operation", size=7.7, color=MUTED)
    panel(ax, 52, 50, 45, 42, "THE TIMELINE", BLUE, LB)
    ty = 74
    T(ax, 56, ty + 4, "the cooler morning:", size=8, color=INK, ha="left")
    for i, (tm, lab, c) in enumerate([("7:35", "promise crossed", RED), ("8:15", "cooler dies", RED),
                                        ("8:20", "bottles moved", TEAL), ("9:00", "van", BLUE),
                                        ("10:00", "crowd", ORANGE)]):
        x = 57 + i * 8.4
        T(ax, x, ty, tm, size=7.6, bold=True, mono=True, color=c)
        T(ax, x, ty - 4.4, lab, size=6.9, color=c)
        box(ax, x - 1, ty - 1.4, 2, 2.8, border=c, fill=WHITE, lw=1.6)
        if i < 4:
            arrow(ax, x + 1.4, ty, x + 7, ty, color=MUTED, lw=1.4)
    T(ax, 74.5, 61, "'when' questions are DISTANCES on the line", size=7.8, bold=True, color=BLUE)
    T(ax, 74.5, 56, "8:20 -> 10:00 = 100 minutes of cover needed", size=7.6, mono=True, color=INK)
    T(ax, 74.5, 51.5, "the line makes waits countable", size=7.5, color=MUTED)
    panel(ax, 3, 6, 45, 38, "THE MAP", ORANGE, LO)
    T(ax, 25.5, 37, "Rosa's loop, drawn:", size=8, color=INK)
    box(ax, 8, 30, 12, 6, border=BLUE, fill=WHITE)
    T(ax, 14, 33, "depot", size=7.8, bold=True, color=BLUE)
    box(ax, 30, 30, 12, 6, border=TEAL, fill=WHITE)
    T(ax, 36, 33, "stall", size=7.8, bold=True, color=TEAL)
    box(ax, 19, 14, 12, 6, border=ORANGE, fill=WHITE)
    T(ax, 25, 17, "bakery", size=7.8, bold=True, color=ORANGE)
    T(ax, 24, 36.5, "2.4", size=7.2, mono=True, color=INK)
    T(ax, 36.5, 25, "1.8", size=7.2, mono=True, color=INK)
    T(ax, 12, 25, "3.1", size=7.2, mono=True, color=INK)
    T(ax, 25.5, 11, "loop: 2.4 + 1.8 + 3.1 = 7.3 km in the middle", size=7.8, mono=True, color=ORANGE)
    panel(ax, 52, 6, 45, 38, "THE AIMING RULE", RED, LR)
    T(ax, 74.5, 36, "draw FIRST, arithmetic second:", size=8.6, bold=True, color=RED)
    T(ax, 74.5, 30, "1. unknown amount -> BAR", size=8.2, mono=True, color=INK)
    T(ax, 74.5, 25, "2. unknown time -> TIMELINE", size=8.2, mono=True, color=INK)
    T(ax, 74.5, 20, "3. unknown route -> MAP", size=8.2, mono=True, color=INK)
    T(ax, 74.5, 13.5, "a drawing can be argued with;", size=7.8, bold=True, color=TEAL)
    T(ax, 74.5, 10, "a memory cannot", size=7.8, bold=True, color=TEAL)
    save(fig, "ps_m2_ch4_fig1_families.png")

def ch4_fig2():
    fig, ax = fig_base("The bar family: whole, slices, gaps, audits")
    panel(ax, 3, 50, 45, 42, "THE VAN BAR — EXACT FIT, AND THE 5-KG ROOM", TEAL, LT)
    box(ax, 8, 72, 35, 8, border=TEAL, fill=WHITE, lw=2.4)
    box(ax, 8, 72, 32.7, 8, border=BLUE, fill=LB)
    T(ax, 24, 76, "280 crates+trays", size=7.6, mono=True, color=BLUE)
    box(ax, 40.7, 72, 2.3, 8, border=ORANGE, fill=LO)
    T(ax, 42, 76, "15", size=7, mono=True, color=ORANGE)
    T(ax, 25.5, 68, "the 35-and-5 order: 280 + 15 = 295", size=7.6, mono=True, color=INK)
    T(ax, 25.5, 63.5, "a drawn STRIP of 5 kg room", size=7.7, bold=True, color=TEAL)
    T(ax, 25.5, 59, "the tray (4 kg) fits inside it", size=7.5, mono=True, color=INK)
    T(ax, 25.5, 55, "the crate (8 kg) does not — the strip decides", size=7.4, color=RED)
    panel(ax, 52, 50, 45, 42, "THE STOCK BAR + THE COMPARISON BAR", BLUE, LB)
    box(ax, 57, 72, 35, 7.5, border=TEAL, fill=WHITE, lw=2.4)
    box(ax, 57, 72, 28, 7.5, border=BLUE, fill=LB)
    T(ax, 71, 76, "96 sold", size=7.6, mono=True, color=BLUE)
    T(ax, 88, 76, "gap ?", size=7.2, mono=True, color=RED)
    T(ax, 74.5, 68, "whole 120 rolls — the gap says REMOVE: 120 − 96 = 24", size=7.5, mono=True, color=INK)
    box(ax, 57, 51, 35, 7.5, border=TEAL, fill=WHITE, lw=2.4)
    box(ax, 57, 51, 29.4, 7.5, border=BLUE, fill=LB)
    T(ax, 71.5, 55, "rolls 96", size=7.6, mono=True, color=BLUE)
    T(ax, 87.8, 55, "69 gap", size=7.2, mono=True, color=ORANGE)
    T(ax, 74.5, 47, "buns 27 under the gap", size=7.4, color=MUTED)
    T(ax, 74.5, 42.5, "the 69-roll gap: where the long bar runs alone", size=7.4, color=MUTED)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38.5, "THE AUDIT LINE — the parts re-add to the whole, under all three", size=9.4, bold=True, color=TEAL)
    T(ax, 50, 31, "van bar:      240 + 48 + 12 = 300 ✓  (exact fit, zero room)", size=8.6, mono=True, color=TEAL)
    T(ax, 50, 25, "stock bar:    24 + 96 = 120 ✓", size=8.6, mono=True, color=TEAL)
    T(ax, 50, 19, "comparison:   27 + 69 = 96 ✓", size=8.6, mono=True, color=TEAL)
    T(ax, 50, 11, "label everything: units on every box, arrow and slice — then audit the parts back to the whole", size=7.9, color=INK)
    save(fig, "ps_m2_ch4_fig2_bars.png")

def ch4_fig3():
    fig, ax = fig_base("The timeline and the map solve")
    panel(ax, 3, 50, 47, 42, "THE COOLER'S CLOCK, SHADED", TEAL, LT)
    ty = 74
    for i, (tm, lab, c) in enumerate([("7:35", "crossed 8 deg", RED), ("8:15", "dies at 12 deg", RED),
                                        ("8:20", "moved", TEAL), ("9:00", "van", BLUE),
                                        ("10:00", "crowd", ORANGE)]):
        x = 6.5 + i * 9.4
        T(ax, x, ty, tm, size=7.6, bold=True, mono=True, color=c)
        T(ax, x, ty - 4.6, lab, size=6.8, color=c)
        box(ax, x - 1, ty - 1.4, 2, 2.8, border=c, fill=WHITE, lw=1.6)
        if i < 4:
            arrow(ax, x + 1.4, ty, x + 8, ty, color=MUTED, lw=1.4)
    box(ax, 15.9, ty + 1, 1.5, 6, border=RED, fill=LR, lw=1.2)
    T(ax, 25.5, ty + 6.5, "the 40-min broken-promise stretch (7:35-8:15)", size=7.2, mono=True, color=RED)
    box(ax, 34.7, ty + 1, 12.8, 6, border=ORANGE, fill=LO, lw=1.2)
    T(ax, 26, ty - 11, "the 105-min death-to-crowd stretch (8:15-10:00)", size=7.2, mono=True, color=ORANGE)
    T(ax, 26, ty - 18, "shaded stretches: time BETWEEN events,", size=7.6, bold=True, color=TEAL)
    T(ax, 26, ty - 22, "countable, ownable, plannable", size=7.6, bold=True, color=TEAL)
    panel(ax, 53, 50, 44, 42, "ROSA'S SHORTCUT, PRICED", ORANGE, LO)
    box(ax, 57, 33, 11, 5.5, border=TEAL, fill=WHITE)
    T(ax, 62.5, 35.7, "stall", size=7.6, bold=True, color=TEAL)
    box(ax, 82, 33, 11, 5.5, border=BLUE, fill=WHITE)
    T(ax, 87.5, 35.7, "depot", size=7.6, bold=True, color=BLUE)
    box(ax, 69.5, 22, 11, 5.5, border=ORANGE, fill=WHITE)
    T(ax, 75, 24.7, "cold-store", size=7.4, bold=True, color=ORANGE)
    T(ax, 69.5, 30, "1.2", size=7, mono=True, color=INK)
    T(ax, 81, 28, "2.9", size=7, mono=True, color=INK)
    T(ax, 75, 17.5, "new loop: 1.2 + 2.9 = ...", size=7.4, mono=True, color=INK)
    T(ax, 75, 13.5, "old loop: 2.4 + 1.8 + 3.1 = 7.3 km", size=7.4, mono=True, color=MUTED)
    T(ax, 75, 9.5, "new whole: 4.1 + 2.4 = 6.5 km — 0.8 shorter", size=7.6, mono=True, color=ORANGE)
    T(ax, 75, 5.2, "0.8 km at 12 km/h = 4 riding minutes saved", size=7.4, mono=True, color=TEAL)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38, "THE DIAGRAM CHOOSER + TOOL 4 MOUNTED", size=9.5, bold=True, color=TEAL)
    T(ax, 24, 31.5, "unknown AMOUNT -> bar", size=8.4, mono=True, color=INK)
    T(ax, 24, 26.5, "unknown TIME -> timeline", size=8.4, mono=True, color=INK)
    T(ax, 24, 21.5, "unknown ROUTE -> map", size=8.4, mono=True, color=INK)
    T(ax, 26, 15, "draw before arithmetic · label everything", size=7.8, color=MUTED)
    T(ax, 26, 10.5, "audit at the end: parts re-add to the whole", size=7.8, color=MUTED)
    T(ax, 73, 31.5, "TOOLS 1-3 mounted:", size=7.8, bold=True, color=BLUE)
    T(ax, 73, 26.5, "chooser · chain · backwards", size=8.2, mono=True, color=INK)
    T(ax, 73, 21.5, "TOOL 4 — DRAWING DIAGRAMS", size=8.4, bold=True, color=ORANGE)
    T(ax, 73, 15, "bars hold one whole · timelines one story", size=7.6, color=INK)
    T(ax, 73, 10.5, "maps one route — three hooks waiting", size=7.6, color=INK)
    save(fig, "ps_m2_ch4_fig3_line_map.png")

# ============ Ch5 Making Tables ============
def ch5_fig1():
    fig, ax = fig_base("The grid's anatomy: rows, columns, cells")
    panel(ax, 3, 50, 55, 42, "THURSDAY'S GRID — ROWS AND COLUMNS AT WORK", TEAL, LT)
    cols = [("", 6, 7), ("STARTED", 13, 12), ("SOLD", 25, 9), ("LEFT", 34, 8), ("COINS", 42, 12)]
    for h, x, w in cols:
        if h:
            T(ax, x + w/2 - 0.5, 78, h, size=7.4, bold=True, color=TEAL)
    rows = [("rolls", "120", "108", "12", "108"), ("buns", "48", "42", "6", "84"),
            ("juice", "36", "36", "0", "108")]
    for r, (name, s, so, l, c) in enumerate(rows):
        y = 72 - r * 7.5
        T(ax, 10, y, name, size=8.2, bold=True, color=BLUE)
        for (v, x) in [(s, 18.5), (so, 29.5), (l, 38), (c, 47.5)]:
            box(ax, x - 5, y - 3, 10.5, 6, border=MUTED, fill=WHITE, lw=1.0)
            T(ax, x, y, v, size=8, mono=True, color=INK)
    T(ax, 30, 51, "things DOWN the rows · facts ACROSS the columns", size=7.6, bold=True, color=TEAL)
    panel(ax, 61, 50, 36, 42, "HEADERS AS QUESTIONS", BLUE, LB)
    T(ax, 79, 80, "each column asks ONE question", size=7.8, bold=True, color=BLUE)
    T(ax, 79, 74, "of every row, with its unit", size=7.8, color=INK)
    T(ax, 79, 67, "'how many STARTED?'", size=8, mono=True, color=INK)
    T(ax, 79, 61.5, "'how many were SOLD?'", size=8, mono=True, color=INK)
    T(ax, 79, 56, "'how many are LEFT?'", size=8, mono=True, color=INK)
    T(ax, 79, 50.5, "'how many COINS taken?'", size=8, mono=True, color=INK)
    T(ax, 79, 52.5, "units live IN the header", size=7.4, color=MUTED)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38.5, "THE MANY-ITEMS LAW + THE FILL DISCIPLINE", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 31, "3+ THINGS with 3+ FACTS each  ->  the table", size=8.8, mono=True, color=TEAL)
    T(ax, 50, 25, "fewer  ->  bar, timeline or map (Tool 4's family)", size=8.4, mono=True, color=INK)
    T(ax, 50, 18.5, "cells are sentences: 'rolls started 120' · 'juice left 0' · 'buns coins 84'", size=8, color=INK)
    T(ax, 50, 11.5, "fill one cell at a time, from the source — empty cells MARKED, never guessed", size=8, bold=True, color=ORANGE)
    save(fig, "ps_m2_ch5_fig1_grid.png")

def ch5_fig2():
    fig, ax = fig_base("The table checks itself: three audits")
    panel(ax, 3, 50, 55, 42, "THREE AUDITS, DRAWN AS ARROWS", TEAL, LT)
    rows = [("rolls", "120", "108", "12", "108"), ("buns", "48", "42", "6", "84"),
            ("juice", "36", "36", "0", "108")]
    for r, (name, s, so, l, c) in enumerate(rows):
        y = 75 - r * 8.5
        T(ax, 10, y, name, size=8.2, bold=True, color=BLUE)
        for (v, x) in [(s, 18.5), (so, 29.5), (l, 38), (c, 47.5)]:
            box(ax, x - 5, y - 3, 10.5, 6, border=MUTED, fill=WHITE, lw=1.0)
            T(ax, x, y, v, size=8, mono=True, color=INK)
    for r in range(3):
        y = 75 - r * 8.5
        arrow(ax, 23.5, y - 3.6, 36, y - 3.6, color=ORANGE, lw=1.5)
    T(ax, 24, 52.5, "row check: 120 − 108 = 12 · 48 − 42 = 6 · 36 − 36 = 0", size=7.4, mono=True, color=ORANGE)
    T(ax, 43, 83, "price check (coins):", size=7.3, bold=True, color=BLUE)
    panel(ax, 61, 50, 36, 42, "THE TWO ROADS TO ONE NUMBER", BLUE, LB)
    T(ax, 79, 79, "price check down COINS:", size=7.8, bold=True, color=BLUE)
    T(ax, 79, 73, "108 × 1 = 108", size=7.9, mono=True, color=TEAL)
    T(ax, 79, 68, "42 × 2 = 84", size=7.9, mono=True, color=TEAL)
    T(ax, 79, 63, "36 × 3 = 108", size=7.9, mono=True, color=TEAL)
    T(ax, 79, 56, "totals join across the bottom:", size=7.7, bold=True, color=INK)
    T(ax, 79, 50.5, "started 204 · sold 186 · left 18", size=7.6, mono=True, color=INK)
    T(ax, 79, 45.5, "coins: 108 + 84 + 108 = 300", size=8, bold=True, mono=True, color=ORANGE)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38.5, "THE DAY-SIZE ROW CHECK, AS ONE ARROW — and the till agrees", size=9.3, bold=True, color=TEAL)
    T(ax, 50, 31.5, "204 − 186 = 18 left, across the whole day", size=9, mono=True, color=TEAL)
    T(ax, 50, 25, "the price column's two roads to one number:", size=8.2, color=INK)
    T(ax, 50, 19.5, "the column joins to 300 coins   ·   the till counts 300 coins", size=8.6, mono=True, color=ORANGE)
    T(ax, 50, 12, "a table that checks itself needs no witness — three audits, run every time", size=8, bold=True, color=TEAL)
    save(fig, "ps_m2_ch5_fig2_checks.png")

def ch5_fig3():
    fig, ax = fig_base("Answers, plans, and Tool 5 mounted")
    panel(ax, 3, 50, 30, 42, "FINDINGS NOBODY ASKED FOR", TEAL, LT)
    for i, t in enumerate(["'buns left 6'", "'juice left 0 — sold out'",
                            "'the day took 300 coins'"]):
        box(ax, 6, 74 - i * 7, 24, 5.4, border=TEAL, fill=WHITE)
        T(ax, 18, 76.7 - i * 7, t, size=7.9, bold=True, color=TEAL)
    T(ax, 18, 56, "look-ups answer the asked;", size=7.7, color=INK)
    T(ax, 18, 52.5, "findings answer the unasked", size=7.7, bold=True, color=ORANGE)
    panel(ax, 36, 50, 28, 42, "TWO RANKINGS, COLUMNS NAMED", ORANGE, LO)
    T(ax, 50, 80, "by SOLD (traffic):", size=7.8, bold=True, color=ORANGE)
    T(ax, 50, 74.5, "rolls 108 · buns 42 · juice 36", size=7.9, mono=True, color=INK)
    T(ax, 50, 67.5, "by COINS (money):", size=7.8, bold=True, color=ORANGE)
    T(ax, 50, 62, "rolls 108 · juice 108 · buns 84", size=7.9, mono=True, color=INK)
    box(ax, 40, 55, 20, 4.6, border=RED, fill=LR)
    T(ax, 50, 57.3, "the money ranking TIES on top", size=7.2, bold=True, color=RED)
    T(ax, 50, 52, "name the column every ranking sorts by", size=7.3, color=MUTED)
    panel(ax, 67, 50, 30, 42, "THE ORDER FORM, FORWARD", BLUE, LB)
    for i, t in enumerate(["juice 0 -> 6 packs", "buns 6 -> 3 trays", "rolls 12 -> 4 crates"]):
        box(ax, 70, 74 - i * 6.4, 24, 4.8, border=BLUE, fill=WHITE)
        T(ax, 82, 76.4 - i * 6.4, t, size=7.8, bold=True, color=BLUE)
    T(ax, 82, 53.5, "weights: 32 + 12 + 18 = 62 kg", size=7.9, mono=True, color=INK)
    T(ax, 82, 50, "against the 300 rule — room drawn", size=7.4, color=MUTED)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38, "TOOL 5 MOUNTED — MAKING TABLES", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 31, "many-items law first · headers as questions, units in headers · fill from the source", size=8.1, mono=True, color=INK)
    T(ax, 50, 25.5, "compute the LEFT column · audit all three checks · read the findings nobody asked for", size=8.1, mono=True, color=INK)
    T(ax, 50, 18.5, "the shelf: chooser · chain · backwards · diagram · TABLE — two hooks waiting", size=8, bold=True, color=TEAL)
    T(ax, 50, 11.5, "bars hold one whole · timelines one story · tables hold ANY number of things", size=8, color=INK)
    save(fig, "ps_m2_ch5_fig3_answers.png")

# ============ Ch6 Using Estimation ============
def ch6_fig1():
    fig, ax = fig_base("Friendly numbers, the net, the magnitude")
    panel(ax, 3, 50, 30, 42, "FRIENDLY NUMBERS", TEAL, LT)
    for i, (a, b) in enumerate([("108", "110"), ("42", "40"), ("36", "40")]):
        T(ax, 10.5, 76 - i * 7, a, size=8.6, mono=True, color=INK)
        arrow(ax, 15, 76 - i * 7, 20, 76 - i * 7, color=MUTED, lw=1.5)
        T(ax, 25.5, 76 - i * 7, b, size=8.6, bold=True, mono=True, color=TEAL)
    T(ax, 18, 53.5, "each to the nearest ten", size=7.6, color=MUTED)
    T(ax, 18, 51, "prices stay honest: 42 -> 40", size=7.5, color=INK)
    panel(ax, 36, 50, 28, 42, "THE ESTIMATE-FIRST RULE", BLUE, LB)
    T(ax, 50, 79, "rough said ALOUD, written", size=7.9, bold=True, color=BLUE)
    T(ax, 50, 74.5, "BESIDE the exact's space:", size=7.9, bold=True, color=BLUE)
    box(ax, 40, 62, 20, 8, border=TEAL, fill=LT)
    T(ax, 50, 67, "about 310", size=8.6, bold=True, color=TEAL)
    T(ax, 50, 63.5, "(the net, rigged first)", size=7.2, color=MUTED)
    box(ax, 40, 53.5, 20, 6, border=BLUE, fill=WHITE)
    T(ax, 50, 56.5, "exact lands: 300", size=8.2, bold=True, mono=True, color=BLUE)
    T(ax, 50, 50.5, "110 + 80 + 120 = 310 · 108+96+... = 300", size=6.9, mono=True, color=MUTED)
    panel(ax, 67, 50, 30, 42, "THE ORDER OF MAGNITUDE", ORANGE, LO)
    T(ax, 82, 79, "about 300, not about 30", size=8.2, bold=True, color=ORANGE)
    T(ax, 82, 74, "and not about 3,000:", size=7.9, color=INK)
    T(ax, 82, 67, "the missing zero caught by", size=7.7, color=INK)
    T(ax, 82, 63.5, "the leading digit", size=7.7, color=INK)
    T(ax, 82, 57.5, "about 3 — about 30 — about 300", size=7.6, mono=True, color=MUTED)
    T(ax, 82, 52.5, "one digit, free", size=8, bold=True, color=ORANGE)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38.5, "THE SCOPE OF ROUGH — where the fence is the answer, and where exact is owed", size=9.2, bold=True, color=TEAL)
    T(ax, 50, 31.5, "planning and wide comparisons: the fence IS the answer", size=8.4, mono=True, color=TEAL)
    T(ax, 50, 25.5, "the net under every exact answer: the fence rides along, always", size=8.4, mono=True, color=INK)
    T(ax, 50, 19.5, "money changing hands · promises riding · orders filed: EXACT is owed", size=8.4, mono=True, color=ORANGE)
    T(ax, 50, 11.5, "'about' is a promise about SIZE — and the promise is checked against the leading digit", size=8, color=INK)
    save(fig, "ps_m2_ch6_fig1_friendly.png")

def ch6_fig2():
    fig, ax = fig_base("Assumptions named, dangers rounded toward")
    panel(ax, 3, 50, 30, 42, "THE NAMED ASSUMPTION", TEAL, LT)
    T(ax, 18, 80, "Rosa's 7 km — one route,", size=7.9, bold=True, color=TEAL)
    T(ax, 18, 76, "two engines:", size=7.9, bold=True, color=TEAL)
    box(ax, 6, 66, 24, 6, border=BLUE, fill=LB)
    T(ax, 18, 69, "at 12 km/h: about 35 min", size=7.9, mono=True, color=BLUE)
    box(ax, 18, 58, 12, 5.4, border=ORANGE, fill=LO)
    T(ax, 24, 60.7, "the ASSUMPTION", size=7.2, bold=True, color=ORANGE)
    box(ax, 6, 50.5, 24, 6, border=RED, fill=LR)
    T(ax, 18, 53.5, "at 6 km/h: about 70 min", size=7.9, mono=True, color=RED)
    panel(ax, 36, 50, 28, 42, "ROUND TOWARD THE DANGER", ORANGE, LO)
    for i, (t, c) in enumerate([("OVER on spending", RED), ("OVER on loads", RED),
                                  ("OVER on times", RED), ("UNDER on takings", TEAL)]):
        box(ax, 39, 73.5 - i * 6.4, 22, 4.8, border=c, fill=WHITE)
        T(ax, 50, 75.9 - i * 6.4, t, size=7.7, bold=True, color=c)
    T(ax, 50, 51.5, "reality the pleasant surprise:", size=7.6, color=INK)
    T(ax, 50, 49, "the padded rough never breaks a promise", size=7.2, color=MUTED)
    panel(ax, 67, 50, 30, 42, "THE GAP REPORT — THREE VERDICTS", BLUE, LB)
    for i, (v, t) in enumerate([("CLOSE", "about 3 in 100"),
                                  ("LOOSE", "ten and more — recalibrate"),
                                  ("CAUGHT", "outside the net's reach")]):
        box(ax, 70, 73 - i * 7.5, 24, 5.6, border=BLUE, fill=WHITE)
        T(ax, 76.5, 75.8 - i * 7.5, v, size=8, bold=True, color=BLUE)
        T(ax, 86, 75.8 - i * 7.5, t, size=6.9, color=INK)
    T(ax, 82, 52, "the zero that went missing —", size=7.2, color=INK)
    T(ax, 82, 50, "the net's payday", size=7.2, color=INK)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38.5, "THE VAN'S FENCE — the whole-units rule, caught by the net", size=9.3, bold=True, color=TEAL)
    T(ax, 50, 31, "8 × 40 = 320 — OVER the 300 limit, refused", size=8.8, mono=True, color=RED)
    T(ax, 50, 25, "8 × 37 = 296 — under: a bit under 40 crates", size=8.8, mono=True, color=TEAL)
    T(ax, 50, 19, "the exact 37.5 lands inside the fence — and the whole-units rule cuts to 37", size=8.2, color=INK)
    T(ax, 50, 11.5, "fence first, then the exact, then the constraint names the answer — the three layers, one sentence", size=7.9, color=INK)
    save(fig, "ps_m2_ch6_fig2_assume.png")

def ch6_fig3():
    fig, ax = fig_base("The pair, the promise, and the net")
    panel(ax, 3, 50, 45, 42, "THE TWO-STAGE ANSWER, ONE BREATH", TEAL, LT)
    box(ax, 7, 66, 16, 9, border=TEAL, fill=LT)
    T(ax, 15, 71.5, "about 310", size=9, bold=True, color=TEAL)
    T(ax, 15, 67.5, "the rough", size=7.2, color=MUTED)
    arrow(ax, 24, 70, 31, 70, color=MUTED, lw=1.8)
    box(ax, 32, 66, 16, 9, border=BLUE, fill=LB)
    T(ax, 40, 71.5, "exactly 300", size=9, bold=True, color=BLUE)
    T(ax, 40, 67.5, "the exact", size=7.2, color=MUTED)
    T(ax, 25.5, 60, "the gap 10 — about 3 in 100 — CLOSE", size=8.4, mono=True, color=TEAL)
    T(ax, 25.5, 54, "promise only the padded rough:", size=7.8, bold=True, color=ORANGE)
    T(ax, 25.5, 51, "'about 310' survives every check", size=7.8, color=INK)
    panel(ax, 52, 50, 45, 42, "THE PADDED PROMISE", ORANGE, LO)
    T(ax, 74.5, 80, "the chain's exact: 10:47.5 to 10:52", size=7.9, mono=True, color=INK)
    box(ax, 58, 66, 33, 7, border=ORANGE, fill=LO)
    T(ax, 74.5, 69.5, "'back around eleven —", size=8, bold=True, color=ORANGE)
    T(ax, 74.5, 66.5, "usual pace, bakery permitting'", size=8, bold=True, color=ORANGE)
    T(ax, 74.5, 60, "the early arrival: the pleasant", size=7.7, color=INK)
    T(ax, 74.5, 57, "surprise the safe rounding bought", size=7.7, color=INK)
    T(ax, 74.5, 51.5, "padded toward safety, always", size=7.7, bold=True, color=TEAL)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38.5, "THE NET, UNDER ALL FIVE TOOLS — fences beneath every exact", size=9.3, bold=True, color=TEAL)
    tools = ["chooser (join·remove·repeat·share)", "chain (running total)", "backwards (undo, then prove)",
             "diagram (bar·timeline·map)", "table (audit x3)"]
    for i, t in enumerate(tools):
        y = 32.5 - i * 5.4
        T(ax, 26, y, t, size=7.7, bold=True, color=INK)
        T(ax, 74, y, "rough twin, lighter ink", size=7.4, color=MUTED)
        arrow(ax, 55, y - 1.6, 55, y - 3.4, color=MUTED, lw=1.2)
    T(ax, 50, 9.5, "TOOL 6 MOUNTED — USING ESTIMATION: fence first, aloud · name the assumption · pad toward danger · report the gap", size=8, bold=True, color=TEAL)
    save(fig, "ps_m2_ch6_fig3_net.png")

# ============ Ch7 Trying Simple Cases ============
def ch7_fig1():
    fig, ax = fig_base("The ladder: smallest case, next case, table, test")
    panel(ax, 3, 50, 30, 42, "THE SMALLEST CASE — THE RULE NAKED", TEAL, LT)
    for i, t in enumerate(["one row holds 4 packs", "one pair takes 3 minutes", "one crate weighs 8 kg"]):
        box(ax, 5.5, 75 - i * 7, 25, 5.4, border=TEAL, fill=WHITE)
        T(ax, 18, 77.7 - i * 7, t, size=7.9, bold=True, color=TEAL)
    T(ax, 18, 53.5, "nothing big in sight —", size=7.7, color=INK)
    T(ax, 18, 51.5, "the rule already present, hiding behind nothing", size=7.2, color=MUTED)
    panel(ax, 36, 50, 28, 42, "THE NEXT CASE — THE DIFFERENCE", BLUE, LB)
    T(ax, 50, 80, "rows 1 -> 2:  4 -> 8", size=8.2, mono=True, color=INK)
    box(ax, 43, 70, 14, 6, border=BLUE, fill=LB)
    T(ax, 50, 73, "+4 packs", size=8.6, bold=True, color=BLUE)
    T(ax, 50, 66.5, "customers 2 -> 4:  3 -> 6", size=8.2, mono=True, color=INK)
    box(ax, 43, 57, 14, 6, border=BLUE, fill=LB)
    T(ax, 50, 60, "+3 minutes", size=8.6, bold=True, color=BLUE)
    T(ax, 50, 51.5, "the rule lives BETWEEN the cases,", size=7.6, bold=True, color=BLUE)
    T(ax, 50, 49.5, "in what changed — the step chosen", size=7.2, color=MUTED)
    panel(ax, 67, 50, 30, 42, "THE CASE TABLE + THE HONEST TEST", ORANGE, LO)
    for i, (r, p) in enumerate([("1", "4"), ("2", "8"), ("3", "12"), ("4", "16")]):
        T(ax, 73, 76 - i * 5.4, r, size=8, mono=True, color=INK)
        T(ax, 79, 76 - i * 5.4, "row — " + p, size=8, mono=True, color=INK)
        T(ax, 88, 76 - i * 5.4, "+4 ✓", size=7.2, mono=True, color=TEAL)
    T(ax, 82, 51.5, "each rung checked; the rule read from the column:", size=7, color=MUTED)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38, "THE HONEST TEST — one more case than the rule needs", size=9.4, bold=True, color=TEAL)
    T(ax, 50, 30.5, "the rule says: five rows hold 5 × 4 = 20", size=8.8, mono=True, color=INK)
    box(ax, 34, 22, 32, 6.4, border=ORANGE, fill=LO)
    T(ax, 50, 25.2, "the FIFTH row is BUILT — it holds 2", size=8.2, bold=True, color=ORANGE)
    T(ax, 50, 16.5, "18 packs came, not 20: the rule HELD, the packs ran out", size=8.2, color=INK)
    T(ax, 50, 10, "the remainder, named at the top of the ladder — 'five rows, four full, the fifth holding two'", size=8, bold=True, color=TEAL)
    save(fig, "ps_m2_ch7_fig1_ladder.png")

def ch7_fig2():
    fig, ax = fig_base("The week's three ladders, climbed")
    panel(ax, 3, 50, 30, 42, "THE SHELF LADDER — THE REMAINDER", TEAL, LT)
    for i, p in enumerate(["4", "8", "12", "16"]):
        box(ax, 5, 76 - i * 4.6, 6 + i * 5, 3.4, border=BLUE, fill=LB, lw=1.4)
        T(ax, 8 + i * 2.3, 77.7 - i * 4.6, p, size=7, mono=True, color=BLUE)
    box(ax, 5, 53.5, 4.5, 3.4, border=ORANGE, fill=LO, lw=1.4)
    T(ax, 20, 55.2, "the fifth rung BUILT: 18 − 16 = 2", size=7.2, mono=True, color=ORANGE)
    T(ax, 18, 51, "18 ÷ 4 = 4.5 — refused", size=7.3, mono=True, color=RED)
    T(ax, 18, 49, "five rows, four full, fifth holds two", size=7.2, bold=True, color=TEAL)
    panel(ax, 36, 50, 28, 42, "THE RUSH STAIRCASE — THE ODD TEST", BLUE, LB)
    for i, (c, m) in enumerate([("2", "3"), ("4", "6"), ("6", "9"), ("30", "45")]):
        box(ax, 39 + i * 6, 55 + i * 5, 6, 5, border=BLUE, fill=LB, lw=1.4)
        T(ax, 42 + i * 6, 57.5 + i * 5, c, size=7.2, mono=True, color=INK)
        T(ax, 42 + i * 6, 55 + i * 5 - 1.5, m, size=7, mono=True, color=TEAL)
    box(ax, 63, 55, 5.5, 9, border=RED, fill=LR, lw=1.6)
    T(ax, 65.7, 62.5, "31?", size=7, bold=True, color=RED)
    T(ax, 50, 51.5, "15 pairs + 1 alone = 16 rounds", size=7.2, mono=True, color=INK)
    T(ax, 50, 49.3, "16 × 3 = 48 min — a whole rung", size=7.4, bold=True, color=ORANGE)
    panel(ax, 67, 50, 30, 42, "THE STOREROOM FENCE — THE HUNT", ORANGE, LO)
    for i, (t, w, r, ok) in enumerate([("5", "40", "room 20", True), ("7", "56", "room 4", True),
                                        ("8", "64", "OVER by 4", False)]):
        box(ax, 70, 74 - i * 8, 24, 6.4, border=TEAL if ok else RED, fill=WHITE)
        T(ax, 74.5, 77.2 - i * 8, t + " crates", size=7.6, bold=True, color=TEAL if ok else RED)
        T(ax, 83, 77.2 - i * 8, w + " kg", size=7.4, mono=True, color=INK)
        T(ax, 89, 77.2 - i * 8, r, size=6.8, color=TEAL if ok else RED)
    T(ax, 82, 51.5, "60 ÷ 8 = 7.5 — refused (7.5 crates cannot stand)", size=6.9, mono=True, color=RED)
    T(ax, 82, 49.3, "the fence closes: SEVEN, proven by the 8th's failure", size=7.1, bold=True, color=ORANGE)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38, "THREE AWKWARD NUMBERS, THREE HONEST TOPS", size=9.4, bold=True, color=TEAL)
    T(ax, 50, 31, "the remainder names the top of a PACKING ladder:  18 packs -> 5 rows (4 full + 2)", size=8.2, mono=True, color=TEAL)
    T(ax, 50, 25, "the whole-rung jump names the top of a QUEUE ladder:  31 = 15 pairs + 1 -> 16 rounds -> 48 min", size=8, mono=True, color=INK)
    T(ax, 50, 19, "the fence names the top of a ROOM ladder:  60 kg ÷ 8 kg -> 7 crates, 4 kg room, the 8th refused", size=8, mono=True, color=INK)
    T(ax, 50, 11, "the rule survives the awkward numbers by NAMING what the division would have rounded away", size=8, bold=True, color=ORANGE)
    save(fig, "ps_m2_ch7_fig2_three_ladders.png")

def ch7_fig3():
    fig, ax = fig_base("The shelf, full — and the bridge to patterns")
    panel(ax, 3, 50, 45, 42, "THE STRATEGY SHELF — SEVEN TOOLS, MOUNTED", TEAL, LT)
    tools = [("1 CHOOSER", "join·remove·repeat·share", TEAL), ("2 CHAIN", "one job per step, running total", BLUE),
             ("3 BACKWARDS", "end known, start wanted", ORANGE), ("4 DIAGRAMS", "bar·timeline·map", RED),
             ("5 TABLES", "many-items law, audit x3", TEAL), ("6 ESTIMATION", "fence first, name the assumption", BLUE),
             ("7 SIMPLE CASES", "shrink, watch, read the rule", ORANGE)]
    for i, (t, s, c) in enumerate(tools):
        y = 83 - i * 4.9
        box(ax, 5.5, y - 2, 40, 4, border=c, fill=WHITE, lw=1.3)
        T(ax, 13, y, t, size=6.9, bold=True, color=c)
        T(ax, 31, y, s, size=6.5, color=INK)
    T(ax, 25.5, 51.5, "the diploma: said in one breath, tool by tool, one use each", size=7, bold=True, color=TEAL)
    panel(ax, 52, 50, 45, 42, "THE TOOL CHOOSER — WHICH QUESTION?", BLUE, LB)
    for i, (q, t) in enumerate([("end known, start wanted?", "BACKWARDS"),
                                  ("3+ things, 3+ facts?", "TABLE"),
                                  ("amount · time · route?", "BAR · TIMELINE · MAP"),
                                  ("rule missing, sizes watchable?", "LADDER"),
                                  ("every answer, underneath?", "THE FENCE")]):
        T(ax, 57, 78 - i * 6.2, q, size=7.3, color=INK, ha="left")
        arrow(ax, 73, 78 - i * 6.2, 76, 78 - i * 6.2, color=MUTED, lw=1.3)
        T(ax, 78.5, 78 - i * 6.2, t, size=7.2, bold=True, color=BLUE, ha="left")
    T(ax, 74.5, 45.5, "one problem wears SEVERAL —", size=7, color=MUTED)
    T(ax, 74.5, 44, "the tools are neighbours, not menu items", size=7, color=MUTED)
    box(ax, 3, 6, 94, 38, border=TEAL, fill=WHITE)
    T(ax, 50, 38, "THE BRIDGE — the rule read off the cases IS a pattern", size=9.4, bold=True, color=TEAL)
    for i, v in enumerate(["4", "8", "12", "16"]):
        box(ax, 13 + i * 6.5, 27, 5.5, 5.5, border=BLUE, fill=LB)
        T(ax, 15.7 + i * 6.5, 29.7, v, size=8.4, bold=True, mono=True, color=BLUE)
        if i < 3:
            arrow(ax, 18.9 + i * 6.5, 29.7, 23.6 + i * 6.5, 29.7, color=MUTED, lw=1.5)
    T(ax, 28, 21.5, "+4 each rung — 'each row adds four'", size=8, mono=True, color=ORANGE)
    arrow(ax, 42, 25, 58, 25, color=ORANGE, lw=2.6)
    box(ax, 60, 19, 34, 12, border=ORANGE, fill=LO)
    T(ax, 77, 28, "MODULE 3 — PATTERNS", size=8.4, bold=True, color=ORANGE)
    T(ax, 77, 23.5, "the rule's full name: sequences,", size=7.2, color=INK)
    T(ax, 77, 21.5, "arithmetic, geometric — ahead", size=7.2, color=INK)
    T(ax, 50, 12.5, "Dee's line, on the rail: 'you already own its first name — it is the thing in the table'", size=8, bold=True, color=TEAL)
    save(fig, "ps_m2_ch7_fig3_shelf_bridge.png")

# ============ run all ============
for f in [ch1_fig1, ch1_fig2, ch1_fig3, ch2_fig1, ch2_fig2, ch2_fig3,
          ch3_fig1, ch3_fig2, ch3_fig3, ch4_fig1, ch4_fig2, ch4_fig3,
          ch5_fig1, ch5_fig2, ch5_fig3, ch6_fig1, ch6_fig2, ch6_fig3,
          ch7_fig1, ch7_fig2, ch7_fig3]:
    f()
    print("done:", f.__name__)

by_ch = {}
for name in manifest:
    ch = name.split("_ch")[1][0]
    by_ch.setdefault(ch, {})[name] = manifest[name]
for ch, figs in sorted(by_ch.items()):
    with open(os.path.join(OUT, f"ps_m2_ch{ch}_figs.json"), "w") as fh:
        json.dump(figs, fh, indent=1)
    print(f"manifest ps_m2_ch{ch}_figs.json: {len(figs)} figs")

from PIL import Image
print("\nPIL verify:")
for name, size in sorted(manifest.items()):
    im = Image.open(os.path.join(OUT, name)).convert("L")
    h = im.histogram()
    nonwhite = 1 - h[255] / sum(h)
    print(f"  {name}: {size}, non-white {nonwhite:.2f}")
    assert nonwhite > 0.02, f"BLANK FIGURE: {name}"
print("\nALL FIGURES OK")
