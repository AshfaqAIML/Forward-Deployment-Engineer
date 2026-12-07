#!/usr/bin/env python3
"""Course 5 (ps) Module 1 figures — 6 chapters, WM-1 house style.
Ch1: fig1 exercise/problem shape, fig2 test+troubles+page, fig3 boundary+road
Ch2: fig1 question hunt, fig2 unit+siblings, fig3 retell/variants/coat
Ch3: fig1 fact hunt+list, fig2 wanted/helpers/distractor/hole, fig3 plan+book+tally
Ch4: fig1 sources+limit words, fig2 kill+passport+orders, fig3 judges+nets+funnel
Ch5: fig1 coat+parts, fig2 feeding+order, fig3 audit+fold+stop
Ch6: fig1 retell meter, fig2 table walk, fig3 map+chooser+diploma"""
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

# ============ Ch1 What Is a Problem? ============
def ch1_fig1():
    fig, ax = fig_base("The cooler morning: exercise against problem")
    panel(ax, 3, 52, 45, 38, "THE EXERCISE (method known)", TEAL, LT)
    T(ax, 25, 80, "count Saturday's rolls", size=9.5, bold=True)
    T(ax, 25, 73, "5 crates x 24 rolls = 120", size=10, mono=True, color=TEAL)
    T(ax, 25, 64, "corridor walked a hundred times", size=8.5, color=MUTED)
    T(ax, 25, 58, "needs: care — nothing else", size=8.5, color=MUTED)
    panel(ax, 52, 52, 45, 38, "THE PROBLEM (no ready method)", ORANGE, LO)
    T(ax, 74.5, 81, "GOAL: cold juice by 10:00", size=9, bold=True, color=TEAL)
    T(ax, 74.5, 75, "OBSTACLE: cooler dead at 8:15", size=9, bold=True, color=RED)
    T(ax, 74.5, 69, "48 bottles warming, promise already crossed", size=8, color=MUTED)
    T(ax, 74.5, 63, "METHOD: none on the shelf", size=9, bold=True, color=ORANGE)
    T(ax, 74.5, 57, "work moves: shelf (recall) -> page (reading)", size=8, color=MUTED)
    panel(ax, 8, 6, 84, 36, "THE PROBLEM'S SHAPE", BLUE, LB)
    box(ax, 13, 14, 20, 16, border=BLUE, fill=WHITE)
    T(ax, 23, 25, "START", size=9, bold=True, color=BLUE)
    T(ax, 23, 20, "48 bottles at 12 deg", size=7.5, mono=True)
    T(ax, 23, 16.5, "rising 1 deg / 10 min", size=7.5, mono=True)
    arrow(ax, 34, 22, 42, 22)
    box(ax, 42, 14, 22, 16, border=RED, fill=LR)
    T(ax, 53, 25, "OBSTACLE", size=9, bold=True, color=RED)
    T(ax, 53, 20, "cooler dead — named", size=7.5, mono=True)
    T(ax, 53, 16.5, "with numbers", size=7.5, mono=True)
    arrow(ax, 65, 22, 73, 22)
    box(ax, 73, 14, 18, 16, border=TEAL, fill=LT)
    T(ax, 82, 25, "GOAL", size=9, bold=True, color=TEAL)
    T(ax, 82, 20, "cold juice by 10:00", size=7.5, mono=True)
    strip(ax, 8.5, "the test: 'do I already know the method?' — yes: exercise · no: problem", TEAL)
    save(fig, "ps_m1_ch1_fig1_shape.png")

def ch1_fig2():
    fig, ax = fig_base("The test, the four troubles, the problem book")
    panel(ax, 3, 50, 30, 42, "THE TEST AS A FUNNEL", TEAL, LT)
    box(ax, 8, 78, 20, 9, border=TEAL, fill=WHITE)
    T(ax, 18, 82.5, "every question", size=8)
    arrow(ax, 18, 77, 18, 72, color=MUTED, lw=1.6)
    box(ax, 6, 63, 24, 8, border=TEAL, fill=WHITE)
    T(ax, 18, 67, "know the method?", size=8, bold=True)
    arrow(ax, 12, 62, 9, 56, color=MUTED, lw=1.6)
    arrow(ax, 24, 62, 27, 56, color=MUTED, lw=1.6)
    box(ax, 4, 52, 11, 4.5, border=TEAL, fill=LT); T(ax, 9.5, 54.2, "EXERCISE", size=7.5, bold=True, color=TEAL)
    box(ax, 21, 52, 11, 4.5, border=ORANGE, fill=LO); T(ax, 26.5, 54.2, "PROBLEM", size=7.5, bold=True, color=ORANGE)
    panel(ax, 36, 50, 28, 42, "THE FOUR TROUBLES", ORANGE, LO)
    for i, (t, c) in enumerate([("missing facts — Ch 3", TEAL), ("unclear question — Ch 2", BLUE),
                                ("too big — Ch 5", ORANGE), ("no method — Mod 2-6", RED)]):
        box(ax, 39, 74 - i * 7.5, 22, 5.5, border=c, fill=WHITE)
        T(ax, 50, 76.8 - i * 7.5, t, size=7.8, color=c)
    T(ax, 50, 53.5, "a problem may hide more than one", size=7.5, color=MUTED)
    panel(ax, 67, 50, 30, 42, "THE PROBLEM BOOK'S FIVE LINES", BLUE, LB)
    for i, (ln, txt) in enumerate([("1 ASKED", "the question, exact"),
                                   ("2 KNOWN", "facts with units"),
                                   ("3 UNKNOWN", "wanted + helpers"),
                                   ("4 RULES", "limits, with teeth"),
                                   ("5 PLAN", "five minutes small")]):
        T(ax, 70.5, 83 - i * 6.5, ln, size=7.8, bold=True, color=BLUE, ha="left")
        T(ax, 82, 83 - i * 6.5, txt, size=7.5, color=INK, ha="left")
    strip(ax, 40, "the page check: a question, not a worry · units on facts · limits, not wishes · an action for a plan", TEAL)
    ax2y = 34
    box(ax, 8, 6, 84, 28, border=TEAL, fill=WHITE)
    T(ax, 50, 29, "THE COOLER'S PAGE (as written on the day)", size=9.5, bold=True, color=TEAL)
    rows = [("ASKED", "how do we get 24+ bottles to at most 8 deg by 10:00?"),
            ("KNOWN", "48 bottles; chest -12 deg holds ~24; van 9:00; ice 10 coins/bag; float 40"),
            ("UNKNOWN", "chest's true capacity; the van's ice; the bottles' exact degrees"),
            ("RULES", "float 40 coins; the promise is COLD"),
            ("PLAN", "move 24 bottles into the chest NOW")]
    for i, (a, b) in enumerate(rows):
        T(ax, 12, 24.5 - i * 4.2, a, size=8, bold=True, color=BLUE, ha="left")
        T(ax, 21, 24.5 - i * 4.2, b, size=7.6, mono=True, ha="left")
    save(fig, "ps_m1_ch1_fig2_troubles.png")

def ch1_fig3():
    fig, ax = fig_base("Boundary, stream, road")
    panel(ax, 3, 50, 30, 42, "TRICK vs HONEST PROBLEM", RED, LR)
    box(ax, 6, 76, 24, 11, border=RED, fill=WHITE)
    T(ax, 18, 83, "the trick", size=8.5, bold=True, color=RED)
    T(ax, 18, 79, "a kilo of buns or a kilo of bread?", size=7.5, mono=True)
    T(ax, 18, 77.4, "designed for a stumble", size=7, color=MUTED)
    box(ax, 6, 61, 24, 12, border=TEAL, fill=LT)
    T(ax, 18, 69.5, "the honest problem", size=8.5, bold=True, color=TEAL)
    T(ax, 18, 65.5, "cold juice by 10:00", size=7.5, mono=True)
    T(ax, 18, 63, "nothing hidden for sport", size=7, color=MUTED)
    panel(ax, 36, 50, 28, 42, "THE MONTH'S STREAM", BLUE, LB)
    stream = [("cooler dies", "PROBLEM", ORANGE), ("'next week' promise", "PROBLEM", ORANGE),
              ("Rosa's two rounds", "PROBLEM", ORANGE), ("van 300 kg", "exercise", TEAL),
              ("double-ordered bottle", "PROBLEM", ORANGE)]
    for i, (t, stamp, c) in enumerate(stream):
        T(ax, 39.5, 83 - i * 7, t, size=7.8, ha="left")
        box(ax, 53, 81 - i * 7, 9, 4, border=c, fill=LT if c == TEAL else LO)
        T(ax, 57.5, 83 - i * 7, stamp, size=6.8, bold=True, color=c)
    panel(ax, 67, 50, 30, 42, "THE COURSE'S ROAD", TEAL, LT)
    stops = ["1 UNDERSTANDING — here", "2 STRATEGIES", "3 PATTERNS", "4 STRUCTURE", "5 CHECKING", "6 MODELLING"]
    for i, s in enumerate(stops):
        c = TEAL if i == 0 else MUTED
        T(ax, 82, 85 - i * 6, s, size=8 if i == 0 else 7.5, bold=(i == 0), color=c)
        if i < 5: arrow(ax, 82, 83.2 - i * 6, 82, 80.8 - i * 6, color=MUTED, lw=1.4)
    T(ax, 82, 52.5, "the problem book rides the whole way", size=7.2, color=MUTED)
    strip(ax, 42, "run the test on everything; page the real problems the day they land", TEAL)
    box(ax, 8, 6, 84, 30, border=ORANGE, fill=WHITE)
    T(ax, 50, 31.5, "THE WEEK'S CONTRACT (inside cover)", size=9.5, bold=True, color=ORANGE)
    for i, s in enumerate(["1. every arriving question gets the ten-second test",
                           "2. every real problem gets a five-line page the day it arrives",
                           "3. Sunday, five minutes: read the week's pages, label the troubles"]):
        T(ax, 12, 27.5 - i * 6, s, size=8.5, ha="left")
    T(ax, 50, 8.5, "small and daily beats big and never", size=8, color=MUTED, bold=True)
    save(fig, "ps_m1_ch1_fig3_road.png")

# ============ Ch2 Understanding What a Question Is Asking ============
def ch2_fig1():
    fig, ax = fig_base("Finding the question: sentence, word, unit")
    panel(ax, 3, 50, 42, 42, "ROSA'S NOTE, HUNTED", TEAL, LT)
    for i, (s, q) in enumerate([("Depot to stall is 2.4 km and takes 12 min", False),
                                ("stall to bakery 1.8 km", False),
                                ("bakery back to depot 3.1 km", False),
                                ("the van is slow this week", False),
                                ("So HOW LONG does my round take at 12 km/h?", True)]):
        T(ax, 6.5, 85 - i * 6.8, s, size=7.6, mono=True, ha="left",
          color=INK if q else MUTED, bold=q)
        if q: box(ax, 5, 55.8, 38, 6.5, border=ORANGE, fill=LO, lw=2.4)
    T(ax, 24, 53, "question boxed · asking word circled · unit: MINUTES", size=7.6, bold=True, color=ORANGE)
    panel(ax, 48, 50, 49, 42, "THE FIVE ASKING WORDS (and the shape they drag)", BLUE, LB)
    words = [("HOW MANY", "things — crates, bottles"), ("HOW MUCH", "money or amount"),
             ("HOW LONG", "time — minutes, hours"), ("WHICH", "a choice, with reasons"),
             ("WHEN", "a moment — a day, an hour")]
    for i, (w, s) in enumerate(words):
        y = 85 - i * 6.8
        box(ax, 51, y - 2.2, 13, 5, border=BLUE, fill=WHITE)
        T(ax, 57.5, y, w, size=7.8, bold=True, color=BLUE, mono=True)
        T(ax, 66, y, s, size=7.8, ha="left", color=INK)
    strip(ax, 40, "the underline habit: question underlined, word circled, unit named", TEAL)
    box(ax, 8, 6, 84, 28, border=ORANGE, fill=WHITE)
    T(ax, 50, 29.5, "THE COURSE'S FIRST LAW OF SOLVING", size=9.5, bold=True, color=ORANGE)
    T(ax, 50, 21.5, "NO ARITHMETIC BEFORE THE UNDERLINE", size=13, bold=True, color=RED, mono=True)
    T(ax, 50, 12.5, "ten seconds before solving — the ten-hour mistake, prevented", size=8.5, color=MUTED)
    save(fig, "ps_m1_ch2_fig1_find.png")

def ch2_fig2():
    fig, ax = fig_base("The unit and the siblings")
    panel(ax, 3, 50, 42, 42, "ONE FACT SET, THREE SIBLINGS", TEAL, LT)
    box(ax, 12, 82, 24, 6.5, border=TEAL, fill=WHITE)
    T(ax, 24, 85.2, "5 crates x 24 rolls = 120", size=8.2, mono=True, bold=True, color=TEAL)
    sib = [("TOTAL", "5 x 24 = 120 rolls", "x"), ("LEFT", "120 - 96 = 24 rolls", "-"),
           ("EACH", "120 / 5 = 24 a day", "/")]
    for i, (nm, ar, op) in enumerate(sib):
        x = 6.5 + i * 13.6
        arrow(ax, 24, 81, x + 5.5, 74, color=MUTED, lw=1.5)
        box(ax, x, 64, 12, 10, border=BLUE, fill=LB)
        T(ax, x + 6, 71.2, nm, size=8, bold=True, color=BLUE)
        T(ax, x + 6, 67, ar, size=6.6, mono=True)
        T(ax, x + 6, 61.5, "op: " + op, size=7.5, bold=True, color=ORANGE)
    T(ax, 24, 53.5, "same facts — the asking word picks the arithmetic", size=7.6, color=MUTED)
    panel(ax, 48, 50, 49, 42, "THE UNIT BRIDGE", BLUE, LB)
    box(ax, 52, 78, 16, 9, border=BLUE, fill=WHITE); T(ax, 60, 82.5, "120 rolls", size=9, mono=True)
    arrow(ax, 68.5, 82.5, 79, 82.5, color=ORANGE)
    T(ax, 73.7, 85.5, "/ 24", size=8, bold=True, color=ORANGE, mono=True)
    box(ax, 79.5, 78, 15, 9, border=TEAL, fill=LT); T(ax, 87, 82.5, "5 crates", size=9, mono=True, bold=True, color=TEAL)
    arrow(ax, 79.5, 79.5, 68.5, 79.5, color=MUTED, lw=1.4)
    T(ax, 73.7, 76, "x 24 (back)", size=7.2, color=MUTED, mono=True)
    T(ax, 72, 68.5, "divide to go up · multiply to come back", size=7.6, color=MUTED)
    box(ax, 51, 53, 44, 12, border=ORANGE, fill=LO)
    T(ax, 73, 61.5, "THE WRONG-QUESTION FORK", size=8.5, bold=True, color=ORANGE)
    T(ax, 73, 57.5, "'120 rolls' — perfect arithmetic, wrong unit", size=8, mono=True, color=RED)
    T(ax, 73, 55, "'5 crates' — the ask, answered", size=8, mono=True, color=TEAL)
    strip(ax, 40, "the unit rule: an answer that does not wear the asked unit is wrong", TEAL)
    box(ax, 8, 6, 84, 28, border=TEAL, fill=WHITE)
    T(ax, 50, 29, "THE VAN MESSAGE, AIMED", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 23.5, "'how many MORE crates fit?' — 60 kg free / 8 kg a crate = 7.5", size=8.6, mono=True)
    T(ax, 50, 18.5, "whole crates only -> 7 crates (56 kg used, 4 kg spare)", size=8.6, mono=True, color=TEAL)
    T(ax, 50, 11.5, "guards: underline (MORE CRATES) -> bridge -> unit check", size=7.8, color=MUTED)
    save(fig, "ps_m1_ch2_fig2_unit.png")

def ch2_fig3():
    fig, ax = fig_base("Owning the question: retell, variants, the coat")
    panel(ax, 3, 50, 30, 42, "THE RETELL", TEAL, LT)
    box(ax, 5.5, 79, 25, 9, border=MUTED, fill=WHITE)
    T(ax, 18, 85, "the note, full length", size=7.5, color=MUTED)
    T(ax, 18, 81.5, "'...how long does my round take...'", size=6.8, mono=True, color=MUTED)
    arrow(ax, 18, 78, 18, 73.5, color=ORANGE)
    box(ax, 5.5, 62, 25, 11, border=TEAL, fill=LT)
    T(ax, 18, 70, "owned, in ten words", size=7.8, bold=True, color=TEAL)
    T(ax, 18, 66, "total 7.3 km — she wants minutes", size=7.2, mono=True)
    T(ax, 18, 55.5, "shorter, or not yet understood", size=7.5, bold=True, color=ORANGE)
    panel(ax, 36, 50, 28, 42, "THE VARIANT GARDEN", BLUE, LB)
    box(ax, 42, 81, 16, 6, border=BLUE, fill=WHITE)
    T(ax, 50, 84, "one fact set: 120 rolls", size=7.4, mono=True)
    vars_ = [("crates?", "120 / 24 = 5"), ("worth?", "48 x 2 = 96 c"), ("sold out?", "48 / 12 = 4 h")]
    for i, (q, a) in enumerate(vars_):
        arrow(ax, 50, 80, 43.5 + i * 6.5, 74.5, color=MUTED, lw=1.3)
        box(ax, 39 + i * 6.5, 64, 11.5, 10, border=TEAL, fill=LT)
        T(ax, 44.7 + i * 6.5, 71, q, size=7.2, bold=True, color=TEAL)
        T(ax, 44.7 + i * 6.5, 67, a, size=6.5, mono=True)
    T(ax, 50, 55.5, "same numbers — three asks, three units", size=7.4, color=MUTED)
    panel(ax, 67, 50, 30, 42, "THE TRENCH COAT", ORANGE, LO)
    box(ax, 70, 81, 24, 7, border=MUTED, fill=WHITE)
    T(ax, 82, 84.5, "'the Saturday numbers'", size=8, mono=True, color=MUTED)
    arrow(ax, 82, 80, 82, 75, color=ORANGE)
    for i, s in enumerate(["(1) how many rolls? 120", "(2) crates? 5", "(3) buns' worth? 96 c", "(4) bottles left? 18"]):
        T(ax, 70.5, 72 - i * 5.5, s, size=7.4, mono=True, ha="left")
    T(ax, 82, 52.8, "never guess — send the list back", size=7.4, bold=True, color=ORANGE)
    strip(ax, 40, "the numbered reply: (1) 5 crates · (2) 96 coins — in order, units worn", TEAL)
    box(ax, 8, 6, 84, 28, border=TEAL, fill=WHITE)
    T(ax, 50, 29, "THE RETELL'S TEST + THE 120-MORNING, FIXED", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 23, "Monday: '120 rolls' sent — perfect arithmetic, useless answer", size=8.4, mono=True, color=RED)
    T(ax, 50, 18, "with guards: underline CRATES -> 120 / 24 -> '5 crates'", size=8.4, mono=True, color=TEAL)
    T(ax, 50, 11.5, "slower by ten seconds — correct by a whole morning", size=8, color=MUTED)
    save(fig, "ps_m1_ch2_fig3_own.png")

# ============ Ch3 Identifying Known and Unknown Information ============
def ch3_fig1():
    fig, ax = fig_base("The fact hunt: prose to lines")
    panel(ax, 3, 46, 42, 46, "ROSA'S NOTE (prose)", MUTED, WHITE)
    for i, (s, f) in enumerate([("Depot to stall is 2.4 km and takes 12 min", 2),
                                ("stall to bakery 1.8 km", 1),
                                ("bakery back to depot 3.1 km", 1),
                                ("the van radio is broken again", 0),
                                ("my bag weighed 14 kg leaving the depot", 1)]):
        c = INK if f else RED
        T(ax, 6, 86 - i * 6.8, s, size=7.2, mono=True, ha="left", color=c)
        if not f: T(ax, 41, 86 - i * 6.8, "mood", size=7, color=RED, bold=True)
    T(ax, 24, 49, "double-barrel: one sentence, TWO facts", size=7.6, bold=True, color=ORANGE)
    panel(ax, 48, 46, 49, 46, "THE TWO-COLUMN LIST (one line per fact)", TEAL, LT)
    known = ["depot->stall 2.4 km", "depot->stall 12 min", "stall->bakery 1.8 km", "bakery->depot 3.1 km",
             "van at 240 kg (measured)", "limit 300 kg (rule)", "crate 8 kg (rule)", "juice pack 3 kg (rule)"]
    T(ax, 51, 87.5, "KNOWN", size=8.5, bold=True, color=TEAL, ha="left")
    T(ax, 76, 87.5, "UNKNOWN", size=8.5, bold=True, color=ORANGE, ha="left")
    for i, k in enumerate(known):
        T(ax, 51, 83 - i * 4.6, k, size=7.3, mono=True, ha="left")
    unk = ["do juice + rolls fit? (wanted)", "juice weight (helper)", "room left (helper)"]
    for i, u in enumerate(unk):
        box(ax, 74.5, 80.5 - i * 5.2, 21, 4.2, border=ORANGE, fill=LO if i == 0 else WHITE)
        T(ax, 85, 82.6 - i * 5.2, u, size=7.2, mono=True, bold=(i == 0))
    T(ax, 85, 60, "radio: no unit, no line", size=7.2, color=RED, bold=True)
    strip(ax, 36, "the unit rule: no bare numbers on the list — a line without its unit is not finished", TEAL)
    box(ax, 8, 6, 84, 24, border=BLUE, fill=LB)
    T(ax, 50, 25.5, "THE SOURCE TEST — who says so?", size=9.5, bold=True, color=BLUE)
    for i, (s, m) in enumerate([("distances — measured (Rosa's wheels)", "MEASURED"),
                                ("van limit — the plate", "RULE"),
                                ("'about 24 bottles' — Ben's eye", "ESTIMATE — mark it, measure it later")]):
        T(ax, 12, 20 - i * 4.6, s, size=7.8, ha="left")
        T(ax, 88, 20 - i * 4.6, m, size=7.2, bold=True, color=BLUE if i < 2 else ORANGE, ha="right")
    save(fig, "ps_m1_ch3_fig1_list.png")

def ch3_fig2():
    fig, ax = fig_base("Sorting the unknown side")
    panel(ax, 3, 46, 45, 46, "THE WANTED AND THE HELPERS", TEAL, LT)
    box(ax, 7, 80, 38, 7.5, border=ORANGE, fill=LO)
    T(ax, 26, 84.5, "WANTED: do juice and rolls fit together?", size=8.4, bold=True, color=ORANGE)
    T(ax, 26, 81.5, "unit: yes or no — a condition", size=7.4, mono=True, color=ORANGE)
    chain = [("helper 1", "juice weight = packs x 3 kg"), ("helper 2", "room = 300 - 240 = 60 kg"),
             ("the fit test", "both -> the wanted yes-or-no")]
    for i, (h, t) in enumerate(chain):
        y = 71 - i * 9
        box(ax, 7, y - 3, 38, 6.5, border=TEAL, fill=WHITE)
        T(ax, 9.5, y, h, size=7.4, bold=True, color=TEAL, ha="left")
        T(ax, 26, y, t, size=7.4, mono=True, ha="left")
        if i < 2: arrow(ax, 26, y - 3.4, 26, y - 6, color=MUTED, lw=1.4)
    T(ax, 26, 48.8, "dependency order: build each helper when its ingredients exist", size=7.2, color=MUTED)
    panel(ax, 51, 70, 46, 22, "THE DISTRACTOR — marked, kept", RED, LR)
    box(ax, 54, 74, 22, 8, border=MUTED, fill=WHITE)
    T(ax, 65, 79.5, "the 14 kg bag", size=8.4, mono=True)
    T(ax, 65, 76.3, "true — serves another question", size=7, color=MUTED)
    arrow(ax, 76.5, 78, 79.5, 78, color=MUTED, lw=1.3)
    box(ax, 80, 74, 14, 8, border=RED, fill=LR)
    T(ax, 87, 78, "IDLE — kept", size=7.6, bold=True, color=RED)
    T(ax, 74, 71.8, "the trace: no chain passes through it", size=7.4, color=MUTED)
    panel(ax, 51, 46, 46, 22, "THE MISSING FACT — the hole", ORANGE, LO)
    box(ax, 54, 52, 40, 6, border=MUTED, fill=WHITE)
    T(ax, 74, 55, "chain stops: packs? — NOT ON THE LIST", size=8.2, mono=True, bold=True, color=RED)
    T(ax, 60, 48.6, "ASK (Rosa knows) or MEASURE (weigh them)", size=8, bold=True, color=TEAL, ha="left")
    T(ax, 88, 48.6, "never guess", size=8, bold=True, color=RED, ha="right")
    strip(ax, 36, "one wanted per page · helpers built in order · distractors marked, not deleted", TEAL)
    box(ax, 8, 6, 84, 24, border=TEAL, fill=WHITE)
    T(ax, 50, 25.5, "THE HOLE, CURED", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 20, "'how many packs?' -> Rosa: 'two packs, if they fit'", size=8.6, mono=True)
    T(ax, 50, 14.5, "juice = 6 kg; room = 60; 7 crates = 56; 56 + 6 = 62 kg of 60 — two over: NO", size=8.6, mono=True, color=RED)
    T(ax, 50, 9, "the ask cost one sentence — the guess would have cost the promise", size=7.6, color=MUTED)
    save(fig, "ps_m1_ch3_fig2_sort.png")

def ch3_fig3():
    fig, ax = fig_base("The list at work: plan, book, re-read")
    panel(ax, 3, 46, 30, 46, "THE CHAIN AS A LADDER", TEAL, LT)
    steps = [("packs? — ASK Rosa", ORANGE), ("'two packs'", TEAL), ("juice = 2 x 3 = 6 kg", TEAL),
             ("room = 300 - 240 = 60", TEAL), ("7 crates = 56 kg", TEAL), ("56 + 6 = 62 of 60: NO", RED)]
    for i, (s, c) in enumerate(steps):
        y = 85 - i * 6.8
        box(ax, 5.5, y - 2.2, 25, 4.8, border=c, fill=LO if c == ORANGE else (LR if c == RED else LT))
        T(ax, 18, y, s, size=7.4, mono=True, bold=(c != TEAL), color=c)
        if i < 5: arrow(ax, 18, y - 2.6, 18, y - 4.4, color=MUTED, lw=1.2)
    T(ax, 18, 48.5, "the first step READ off the chain", size=7.6, bold=True, color=TEAL)
    panel(ax, 36, 46, 30, 46, "LINES 2 AND 3, FILLED", BLUE, LB)
    for i, (ln, body) in enumerate([("KNOWN", "facts + units + sources"), ("", "chest 'about 24' — ESTIMATE"),
                                    ("UNKNOWN", "wanted on top,"), ("", "helpers beneath, in order")]):
        if ln: T(ax, 39, 84 - i * 7, ln, size=8, bold=True, color=BLUE, ha="left")
        T(ax, 39, 80.5 - i * 7, body, size=7.4, ha="left", color=INK)
    box(ax, 38.5, 50, 25, 14, border=BLUE, fill=WHITE)
    T(ax, 51, 60, "enough to start:", size=7.8, bold=True, color=BLUE)
    T(ax, 51, 56.5, "hunt until ONE link", size=7.4, mono=True)
    T(ax, 51, 53.5, "runs — then start", size=7.4, mono=True)
    panel(ax, 69, 46, 28, 46, "THE RE-READ'S TALLY", ORANGE, LO)
    T(ax, 83, 86, "the van question ate:", size=7.8, bold=True, color=ORANGE)
    eaten = ["240 kg — v", "300 kg — v", "8 kg/crate — v", "3 packs (asked) — v", "juice 6 kg — v"]
    idle = ["14 kg bag — o", "12 min — o", "1.8, 3.1 km — o", "radio — noise"]
    for i, e in enumerate(eaten): T(ax, 71.5, 81 - i * 4.2, e, size=7.2, mono=True, ha="left", color=TEAL)
    for i, e in enumerate(idle): T(ax, 71.5, 60 - i * 4.2, e, size=7.2, mono=True, ha="left", color=MUTED)
    T(ax, 83, 49.5, "6 eaten, 4 idle — the question's true shape", size=7.4, bold=True, color=ORANGE)
    strip(ax, 36, "perfect lists are written by finishing, not by starting", TEAL)
    box(ax, 8, 6, 84, 24, border=TEAL, fill=WHITE)
    T(ax, 50, 25.5, "THE CARRY RULE", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 20, "each part's answer goes back into the list's KNOWN column", size=8.6, mono=True)
    T(ax, 50, 14, "before the next part starts — the feeding, executed", size=8.6, mono=True, color=TEAL)
    T(ax, 50, 9, "the carry made the next part cheaper: '74 kg' turned the van question into one line", size=7.6, color=MUTED)
    save(fig, "ps_m1_ch3_fig3_plan.png")

# ============ Ch4 Identifying Constraints ============
def ch4_fig1():
    fig, ax = fig_base("The constraint: sources, limit words, the sort")
    panel(ax, 3, 46, 30, 46, "THREE SHELVES OF SOURCES", TEAL, LT)
    shelves = [("THE WORLD", "the van's plate · the gates", "no conversation moves it", BLUE),
               ("PEOPLE", "the 40-coin float · the promise", "negotiable with their owner", ORANGE),
               ("THE THINGS", "whole crates · packs of 6", "structural — designed with", TEAL)]
    for i, (h, exs, note, c) in enumerate(shelves):
        y = 80 - i * 13
        box(ax, 5.5, y - 8, 25, 11, border=c, fill=WHITE)
        T(ax, 18, y + 0.6, h, size=8.4, bold=True, color=c)
        T(ax, 18, y - 2.8, exs, size=6.8, mono=True)
        T(ax, 18, y - 6.2, note, size=6.8, color=MUTED)
    panel(ax, 36, 46, 30, 46, "SIX LIMIT WORDS, SIX FENCES", ORANGE, LO)
    words = [("AT MOST", "ceiling"), ("AT LEAST", "floor"), ("NO MORE THAN", "ceiling (twin)"),
             ("EXACTLY", "the fit"), ("BETWEEN", "the band"), ("WHOLE", "the step")]
    for i, (w, kind) in enumerate(words):
        y = 85 - i * 6.6
        box(ax, 38.5, y - 2.2, 17, 4.6, border=ORANGE, fill=WHITE)
        T(ax, 47, y, w, size=7.4, bold=True, color=ORANGE, mono=True)
        T(ax, 57.5, y, kind, size=7.4, ha="left", color=INK)
    panel(ax, 69, 46, 28, 46, "FACT OR CONSTRAINT?", BLUE, LB)
    T(ax, 83, 86, "facts describe", size=8.2, bold=True, color=TEAL)
    for i, s in enumerate(["240 kg on the ramp", "12 packs ordered", "the van is blue"]):
        T(ax, 71.5, 81 - i * 4.2, s, size=7.2, mono=True, ha="left", color=TEAL)
    T(ax, 83, 66, "constraints judge", size=8.2, bold=True, color=RED)
    for i, s in enumerate(["at most 300 kg", "whole crates only", "packs come in sixes"]):
        T(ax, 71.5, 61 - i * 4.2, s, size=7.2, mono=True, ha="left", color=RED)
    T(ax, 83, 49.5, "the same number can wear either coat", size=7.2, color=MUTED)
    strip(ax, 36, "circle the limit words like asking words — they are the question's other half", TEAL)
    box(ax, 8, 6, 84, 24, border=TEAL, fill=WHITE)
    T(ax, 50, 25.5, "WHAT A CONSTRAINT IS", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 20, "any rule that SHRINKS the set of acceptable answers — facts with teeth", size=8.8, mono=True)
    T(ax, 50, 12.5, "300 kg at most: bigger loads die · whole crates: halves die · float 40: costlier buys die · 8:00-12:00: late orders die", size=7.4, mono=True, color=MUTED)
    save(fig, "ps_m1_ch4_fig1_words.png")

def ch4_fig2():
    fig, ax = fig_base("The killed answer and the cheap order")
    panel(ax, 3, 46, 30, 46, "THE KILL, IN FOUR BEATS", RED, LR)
    beats = [("the quotient: 300 / 8 = 37.5", "arithmetic's yes", MUTED),
             ("the judge: whole crates only", "the THINGS rule", RED),
             ("the survivor: 37 crates", "= 296 kg", TEAL),
             ("the room left: 4 kg", "recorded for next", TEAL)]
    for i, (a, b, c) in enumerate(beats):
        y = 84 - i * 9
        box(ax, 5.5, y - 3.4, 25, 7, border=c, fill=WHITE if c != RED else LR)
        T(ax, 18, y + 1, a, size=7.6, mono=True, color=c, bold=(c == RED))
        T(ax, 18, y - 1.8, b, size=6.8, color=MUTED)
        if i < 3: arrow(ax, 18, y - 3.8, 18, y - 5.6, color=MUTED, lw=1.3)
    panel(ax, 36, 46, 30, 46, "THE PASSPORT WINDOW", BLUE, LB)
    cands = [("38 crates — 304 kg", "REFUSED by the plate", RED),
             ("37.5 crates", "REFUSED by the whole rule", RED),
             ("37 crates — 296 kg", "FEASIBLE — stamped", TEAL)]
    for i, (a, v, c) in enumerate(cands):
        y = 82 - i * 11
        box(ax, 38.5, y - 4, 25, 8.5, border=c, fill=LR if c == RED else LT)
        T(ax, 51, y + 1.8, a, size=7.8, mono=True, bold=True, color=c)
        T(ax, 51, y - 1.6, v, size=7.4, bold=True, color=c)
    T(ax, 51, 51.5, "no partial passes — every line stamps or refuses", size=7.2, color=MUTED)
    panel(ax, 69, 46, 28, 46, "TWO ORDERS, TWO PRICES", TEAL, LT)
    box(ax, 71, 74, 24, 15, border=TEAL, fill=LT)
    T(ax, 83, 85.5, "THE CHEAP ORDER", size=8.4, bold=True, color=TEAL)
    T(ax, 83, 81.5, "rules circled first", size=7.4, mono=True)
    T(ax, 83, 78.5, "two minutes, no re-run", size=7.4, mono=True, color=TEAL)
    arrow(ax, 83, 73.4, 83, 68.4, color=MUTED, lw=1.4)
    box(ax, 71, 52, 24, 15, border=RED, fill=LR)
    T(ax, 83, 63.5, "THE EXPENSIVE ORDER", size=8.4, bold=True, color=RED)
    T(ax, 83, 59.5, "arithmetic sails to 37.5", size=7.4, mono=True)
    T(ax, 83, 56.5, "the ramp teaches — full re-run", size=7.4, mono=True, color=RED)
    T(ax, 83, 49.5, "same steps, wrong sequence = twice the price", size=7.0, color=MUTED)
    strip(ax, 36, "rules before arithmetic — a rule found early re-aims the sum", TEAL)
    box(ax, 8, 6, 84, 24, border=TEAL, fill=WHITE)
    T(ax, 50, 25.5, "THE KILL LINE, WRITTEN (audited, not waved)", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 19, "'37.5 crates — killed by whole crates only. Survivor: 37 = 296 kg. Room: 4 kg.'", size=8.8, mono=True)
    T(ax, 50, 11.5, "the page that records its kills is the page that can be audited", size=7.6, color=MUTED)
    save(fig, "ps_m1_ch4_fig2_kill.png")

def ch4_fig3():
    fig, ax = fig_base("Two judges, the hidden rules, the ally")
    panel(ax, 3, 46, 30, 46, "TWO JUDGES AT ONCE", RED, LR)
    box(ax, 5.5, 80, 25, 8, border=MUTED, fill=WHITE)
    T(ax, 18, 85.2, "37 crates + 12 packs", size=7.8, mono=True)
    T(ax, 18, 82, "296 + 36 = 332 kg", size=7.8, mono=True, bold=True, color=RED)
    arrow(ax, 18, 79, 18, 74, color=RED, lw=2)
    box(ax, 5.5, 66, 25, 7.5, border=RED, fill=LR)
    T(ax, 18, 70.5, "REFUSED: 332 > 300", size=7.8, bold=True, color=RED)
    arrow(ax, 18, 65.4, 18, 60.4, color=MUTED, lw=1.4)
    box(ax, 5.5, 50, 25, 9.5, border=TEAL, fill=LT)
    T(ax, 18, 56.5, "RE-PLAN: 35 + 5 = 295 kg", size=7.6, mono=True, bold=True, color=TEAL)
    T(ax, 18, 52.7, "7 packs deferred — stamped", size=7.0, color=MUTED)
    panel(ax, 36, 46, 30, 46, "THE FLUSH: TWO NETS", BLUE, LB)
    nets = [("THINGS — what comes in lumps?", "crates, packs, trays, bags: WHOLE", TEAL),
            ("CLOCK — what ends?", "gates 14:00 · juice keeps 3 days", ORANGE)]
    for i, (h, t, c) in enumerate(nets):
        y = 80 - i * 15
        box(ax, 38.5, y - 11, 25, 14, border=c, fill=WHITE)
        T(ax, 51, y + 0.5, h, size=7.8, bold=True, color=c)
        T(ax, 51, y - 3.2, t, size=7.2, mono=True)
        T(ax, 51, y - 7.4, "three silent rules fished onto the line", size=6.8, color=MUTED)
    panel(ax, 69, 46, 28, 46, "THE ALLY FUNNEL", TEAL, LT)
    funnel = [("any number of crates", 24, MUTED), ("0 - 37, whole", 18, BLUE), ("with juice riding: 35", 12, TEAL)]
    for i, (t, w, c) in enumerate(funnel):
        y = 80 - i * 10.5
        xs = 83 - w / 2
        box(ax, xs, y - 3.5, w, 7, border=c, fill=LT if c == TEAL else WHITE)
        T(ax, 83, y, t, size=7.2, mono=True, color=c, bold=(c == TEAL))
        if i < 2: T(ax, 83, y - 4.4, "the rule cut the set", size=6.6, color=MUTED)
    T(ax, 83, 50, "one line of arithmetic ends it", size=7.2, bold=True, color=TEAL)
    strip(ax, 36, "stuck? hunt the missing rule — one more fence usually ends the fog", TEAL)
    box(ax, 8, 6, 84, 24, border=TEAL, fill=WHITE)
    T(ax, 50, 25.5, "THE RE-READ AGAINST THE RULES LINE", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 20, "after EVERY edit: fresh eyes, every stamp re-earned", size=8.6, mono=True)
    T(ax, 50, 12.5, "the re-plan that fixed the plate can quietly break the clock — memory does not stamp; the written line does", size=7.4, color=MUTED)
    save(fig, "ps_m1_ch4_fig3_ally.png")

# ============ Ch5 Breaking a Large Problem into Smaller Parts ============
def ch5_fig1():
    fig, ax = fig_base("The monster and the parts list")
    panel(ax, 3, 46, 32, 46, "THE COAT", MUTED, WHITE)
    box(ax, 8, 70, 22, 14, border=MUTED, fill=LG)
    T(ax, 19, 79.5, "'sort out Saturday'", size=9, mono=True, bold=True)
    T(ax, 19, 75.5, "four questions folded in", size=7.2, color=MUTED)
    for i, s in enumerate(["stock? van? float? cover?"]):
        T(ax, 19, 72.5, s, size=7.4, mono=True, color=ORANGE)
    T(ax, 19, 62, "the knowing-question opens it:", size=7.6, bold=True, color=TEAL)
    T(ax, 19, 58.5, "'what must I KNOW to act?'", size=7.8, mono=True, color=TEAL)
    T(ax, 19, 52, "the fog is multiplicity, not depth", size=7.4, color=MUTED)
    panel(ax, 38, 46, 35, 46, "THE PARTS LIST (questions, not fog)", TEAL, LT)
    parts = [("1", "HOW MANY crates, trays, packs?", "counts"), ("2", "WHEN must the van come?", "a time"),
             ("3", "HOW MUCH float money?", "coins"), ("4", "WHO covers 10:00-11:00?", "a name")]
    for i, (n, q, u) in enumerate(parts):
        y = 84 - i * 8.6
        box(ax, 40.5, y - 3.2, 30, 7, border=TEAL, fill=WHITE)
        T(ax, 43, y + 0.8, n, size=8, bold=True, color=ORANGE, ha="left")
        T(ax, 46.5, y + 0.8, q, size=7.4, mono=True, ha="left")
        T(ax, 46.5, y - 1.8, "unit: " + u, size=6.8, color=MUTED, ha="left")
    panel(ax, 76, 46, 21, 46, "THE QUALITY GATE", ORANGE, LO)
    for i, s in enumerate(["'sort the stock'", "'handle the van'", "'do the money'"]):
        T(ax, 86.5, 84 - i * 6, s, size=7.2, mono=True, color=RED)
        T(ax, 86.5, 82 - i * 6, "— fog: crossed out", size=6.6, color=MUTED)
    T(ax, 86.5, 60, "a part is real when", size=7.2, bold=True, color=TEAL)
    T(ax, 86.5, 57, "Chapters 1-4's toolkit", size=7.2, bold=True, color=TEAL)
    T(ax, 86.5, 54, "can be pointed at it", size=7.2, bold=True, color=TEAL)
    T(ax, 86.5, 49, "fog cannot", size=7.2, color=RED, bold=True)
    strip(ax, 36, "the size feeling is a memory effect: four written rows do not slide", TEAL)
    box(ax, 8, 6, 84, 24, border=TEAL, fill=WHITE)
    T(ax, 50, 25.5, "ONE PART AT A TIME — the working discipline", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 20, "cover the rest · solve the visible part · CARRY its answer back as a known", size=8.6, mono=True)
    T(ax, 50, 12.5, "the interleaved habit re-creates the coat with better handwriting", size=7.6, color=MUTED)
    save(fig, "ps_m1_ch5_fig1_coat.png")

def ch5_fig2():
    fig, ax = fig_base("The feeding and the order")
    panel(ax, 3, 46, 56, 46, "SATURDAY'S ARROWS (the feeding)", TEAL, LT)
    parts = [("stock", 10, 74), ("van", 27, 86), ("float", 27, 62), ("people", 44, 74)]
    for nm, x, y in parts:
        box(ax, x, y - 3, 12, 6.5, border=TEAL, fill=LT)
        T(ax, x + 6, y, nm, size=8, bold=True, color=TEAL)
    arrow(ax, 22, 76, 27, 84, color=ORANGE, lw=2)
    arrow(ax, 22, 72, 27, 64.5, color=ORANGE, lw=2)
    arrow(ax, 39, 84.5, 44, 76.5, color=ORANGE, lw=2)
    T(ax, 24.5, 80.5, "the load eats", size=6.8, color=MUTED, ha="left")
    T(ax, 24.5, 67, "the sales estimate", size=6.8, color=MUTED, ha="left")
    T(ax, 41.5, 81, "the cover window", size=6.8, color=MUTED, ha="left")
    T(ax, 31, 50.5, "test: does A's ANSWER appear as B's KNOWN?", size=7.8, bold=True, color=ORANGE)
    T(ax, 31, 47.8, "74 kg built from the counts · 324-coin estimate from the sales · cover needs the arrival", size=7.0, mono=True, color=MUTED)
    panel(ax, 62, 70, 35, 22, "THE ORDER, READ OFF THE ARROWS", BLUE, LB)
    order = [("1", "stock — eats nothing, eaten twice"), ("2", "van — eats stock"), ("3", "float — eats stock"), ("4", "people — eats van (free)")]
    for i, (n, s) in enumerate(order):
        T(ax, 64.5, 87.5 - i * 4.6, n, size=8, bold=True, color=ORANGE, ha="left")
        T(ax, 68, 87.5 - i * 4.6, s, size=7.4, ha="left")
    T(ax, 79.5, 72.3, "a part runs when every part it eats is done", size=7.2, color=MUTED)
    panel(ax, 62, 46, 35, 22, "THE SKELETON = THE PLAN LINE", TEAL, LT)
    for i, s in enumerate(["'first the counts (they feed all);", "then the van slot (from 74 kg);",
                           "then the float (from 324);", "then the cover (from timing).'"]):
        T(ax, 64, 87 - i * 4.4, s, size=7.3, mono=True, ha="left")
    T(ax, 79.5, 48.8, "every clause names its feeding", size=7.2, bold=True, color=TEAL)
    strip(ax, 36, "wrong orders cost guesses and re-solves — the arrows decide, never the mood", TEAL)
    box(ax, 8, 6, 84, 24, border=BLUE, fill=LB)
    T(ax, 50, 25.5, "THE CARRY, SEEN", size=9.5, bold=True, color=BLUE)
    T(ax, 50, 20, "stock's answer '5-4-6' lands in the KNOWN column -> the van part is now one line (74 kg)", size=8.4, mono=True)
    T(ax, 50, 12.5, "each carried answer shortens the next part's hunt — the arrows, working", size=7.6, color=MUTED)
    save(fig, "ps_m1_ch5_fig2_feed.png")

def ch5_fig3():
    fig, ax = fig_base("The audit and the stop rule")
    panel(ax, 3, 46, 42, 46, "COVER-THE-WHOLE, CLAUSE BY CLAUSE", ORANGE, LO)
    clauses = [("'move the stall' — furniture ✓", True), ("'to the corner pitch' — UNCOVERED", False),
               ("'next Tuesday' — timing ✓", True), ("carrying — ✓", True)]
    for i, (s, ok) in enumerate(clauses):
        y = 85 - i * 6.4
        T(ax, 6, y, s, size=7.6, mono=True, ha="left", color=TEAL if ok else RED, bold=not ok)
        if not ok: box(ax, 24, y - 1.8, 19, 4.2, border=RED, fill=LR, lw=2)
    T(ax, 24, 60.5, "the missing part, named:", size=7.8, bold=True, color=ORANGE)
    box(ax, 5.5, 51, 37, 8, border=ORANGE, fill=WHITE)
    T(ax, 24, 56.2, "WHO allows the pitch change?", size=8.2, mono=True, bold=True, color=ORANGE)
    T(ax, 24, 53, "unit: a name + a date — people-clauses hide", size=7.0, color=MUTED)
    T(ax, 24, 48.5, "the permit FEEDS ALL — it takes order 1", size=7.6, bold=True, color=TEAL)
    panel(ax, 48, 70, 24, 22, "THE FOLD", TEAL, LT)
    neworder = ["1 PERMIT (feeds all)", "2 furniture", "3 carrying", "4 timing"]
    for i, s in enumerate(neworder):
        T(ax, 50.5, 87.5 - i * 4.8, s, size=7.4, mono=True, ha="left", bold=(i == 0), color=TEAL if i == 0 else INK)
    T(ax, 60, 72.3, "insert + re-run arrows — no rebuild", size=7.0, color=MUTED)
    panel(ax, 48, 46, 24, 22, "THE STOP RULE", ORANGE, LO)
    T(ax, 60, 87.5, "'buy the ice' was six parts", size=7.2, mono=True, color=RED)
    T(ax, 60, 83.5, "restored to ONE line:", size=7.4, bold=True, color=TEAL)
    T(ax, 60, 79.5, "one errand, one rule", size=7.2, mono=True, color=TEAL)
    T(ax, 60, 76.5, "already stamped", size=7.2, mono=True, color=TEAL)
    T(ax, 60, 70.5, "a part is done when the", size=7.0, color=MUTED)
    T(ax, 60, 67.5, "toolkit trip costs more", size=7.0, color=MUTED)
    T(ax, 60, 64.5, "than the doing", size=7.0, color=MUTED)
    T(ax, 60, 56, "20 min of list-management", size=7.0, mono=True, color=RED)
    T(ax, 60, 53, "for a 10-min errand", size=7.0, mono=True, color=RED)
    T(ax, 60, 48.8, "the split-hammer, sheathed", size=7.2, bold=True, color=ORANGE)
    panel(ax, 75, 46, 22, 46, "THE BRIDGE NOTE", BLUE, LB)
    T(ax, 86, 85.5, "Module 1:", size=7.8, bold=True, color=BLUE)
    T(ax, 86, 82.5, "split to UNDERSTAND", size=7.6, mono=True, bold=True, color=BLUE)
    T(ax, 86, 77, "Module 4, Ch 21:", size=7.8, bold=True, color=MUTED)
    T(ax, 86, 74, "split to SOLVE", size=7.6, mono=True, color=MUTED)
    T(ax, 86, 68.5, "same tool,", size=7.2, color=MUTED)
    T(ax, 86, 65.5, "different altitude", size=7.2, color=MUTED)
    T(ax, 86, 58, "Module 2 will make", size=7.2, color=TEAL, bold=True)
    T(ax, 86, 55, "each part solvable", size=7.2, color=TEAL, bold=True)
    T(ax, 86, 49, "three altitudes, one coat", size=6.8, color=MUTED)
    strip(ax, 36, "audit against the coat's WORDS, not against your confidence", TEAL)
    box(ax, 8, 6, 84, 24, border=TEAL, fill=WHITE)
    T(ax, 50, 25.5, "THE AUDIT'S TWO BLADES", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 20, "nothing MISSING (every clause covered) · nothing DOUBLED (one question, one line)", size=8.6, mono=True)
    T(ax, 50, 12.5, "hunt the people-clauses deliberately: who permits, who helps, who knows", size=7.6, color=MUTED)
    save(fig, "ps_m1_ch5_fig3_audit.png")

# ============ Ch6 Representing Problems ============
def ch6_fig1():
    fig, ax = fig_base("The words-face: the retell")
    panel(ax, 3, 46, 42, 46, "THE TWO-SENTENCE SHAPE", TEAL, LT)
    box(ax, 6, 80, 36, 9, border=ORANGE, fill=LO)
    T(ax, 24, 86, "SENTENCE ONE — THE ASK", size=8, bold=True, color=ORANGE)
    T(ax, 24, 82.5, "'Rosa wants the round's minutes'", size=8, mono=True)
    box(ax, 6, 68, 36, 9, border=BLUE, fill=LB)
    T(ax, 24, 74, "SENTENCE TWO — THE MATERIAL", size=8, bold=True, color=BLUE)
    T(ax, 24, 70.5, "'7.3 km of legs at 12 km/h'", size=8, mono=True)
    T(ax, 24, 63.5, "each checkable without the other", size=7.6, color=MUTED)
    T(ax, 24, 57.5, "blend them and the target hides", size=7.6, bold=True, color=RED)
    T(ax, 24, 51.5, "the retell IS the page's first two sentences", size=7.6, color=TEAL, bold=True)
    panel(ax, 48, 70, 24, 22, "THE HONESTY METER", TEAL, LT)
    for i, (s, ok) in enumerate([("5 sentences -> 3", None), ("3 -> 2", None)]):
        T(ax, 60, 87 - i * 4.6, s, size=7.6, mono=True, ha="left")
    T(ax, 60, 76.8, "shorter — or not yet", size=7.4, bold=True, color=ORANGE)
    T(ax, 60, 73.8, "understood", size=7.4, bold=True, color=ORANGE)
    T(ax, 60, 68.5, "keep: ask, unit, rules", size=7.2, color=MUTED)
    T(ax, 60, 65.5, "lose: everything else", size=7.2, color=MUTED)
    panel(ax, 75, 70, 22, 22, "THE SLIDE-CATCHER", ORANGE, LO)
    T(ax, 86, 87.5, "attempt at speed:", size=7.4, mono=True, ha="left")
    T(ax, 86, 84.5, "'...how long...'", size=7.4, mono=True, ha="left")
    T(ax, 86, 80.5, "STALL: which minutes?", size=7.4, bold=True, color=RED, ha="left")
    arrow(ax, 86, 79, 86, 74.5, color=MUTED, lw=1.4)
    T(ax, 86, 72, "re-read for exactly", size=7.2, color=TEAL, ha="left")
    T(ax, 86, 69, "that detail", size=7.2, color=TEAL, ha="left")
    T(ax, 86, 64, "10 seconds, not a morning", size=6.8, color=MUTED, ha="left")
    panel(ax, 48, 46, 49, 22, "WHERE WORDS HAND OVER", BLUE, LB)
    hands = [("many items", "the stock list drowns"), ("many facts per item", "counts, weights, prices scatter"),
             ("shape", "the loop never shows in prose")]
    for i, (h, t) in enumerate(hands):
        x = 52 + i * 15.5
        T(ax, x, 63, h, size=7.6, bold=True, color=RED)
        T(ax, x, 59.8, t, size=7.0, color=MUTED)
        T(ax, x, 56.2, ["-> the table", "-> the table", "-> the diagram"][i], size=7.4, bold=True, color=TEAL)
    T(ax, 72.5, 49.5, "words keep: the ask and the reasoning — always first on the page", size=7.4, color=MUTED)
    strip(ax, 36, "the retell is both proof and probe — its failures are the map of the reading still to do", TEAL)
    box(ax, 8, 6, 84, 24, border=TEAL, fill=WHITE)
    T(ax, 50, 25.5, "MR. OSEI'S BRIEF, RETOLD AT THE RAMP", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 19.5, "'Load the van with as many whole crates as the rules allow, plus the juice packs riding.'", size=8.0, mono=True)
    T(ax, 50, 14.5, "'At most 300 kg with 240 aboard; crates 8 kg whole; packs of 6 at 3 kg; done by half twelve.'", size=8.0, mono=True)
    T(ax, 50, 9, "five pages -> two sentences — every rule survives, the ramp already knows", size=7.6, color=MUTED)
    save(fig, "ps_m1_ch6_fig1_retell.png")

def ch6_fig2():
    fig, ax = fig_base("The table-face: many items, many facts, one glance")
    panel(ax, 3, 42, 56, 50, "SATURDAY'S STOCK TABLE", TEAL, LT)
    cols = [(8, 14, "packs"), (22, 16, "unit size"), (38, 12, "total"), (50, 16, "weight all (kg)"), (66, 12, "price")]
    rows = [("rolls", "5", "24 rolls", "120", "40", "120 c"),
            ("buns", "4", "12 buns", "48", "16", "96 c"),
            ("juice", "6", "6 bottles", "36", "18", "108 c")]
    for x, w, h in cols:
        box(ax, x - w/2 + 2, 80, w - 2, 6, border=TEAL, fill=LT, lw=1.6)
        T(ax, x + 1, 83, h, size=7.4, bold=True, color=TEAL)
    for i, (nm, p, u, t, w, c) in enumerate(rows):
        y = 72.5 - i * 8.5
        T(ax, 6.5, y, nm, size=7.8, bold=True, ha="left")
        for (cx, cw, _), v in zip(cols, [p, u, t, w, c]):
            T(ax, cx + 1, y, v, size=7.6, mono=True)
    box(ax, 3.5, 44.5, 53, 6, border=ORANGE, fill=LO, lw=1.6)
    T(ax, 6.5, 47.5, "WALK", size=7.6, bold=True, color=ORANGE, ha="left")
    T(ax, 23, 47.5, "5x24=120  4x12=48  6x6=36  |  40+16+18 = 74 kg <= 300", size=7.4, mono=True, color=TEAL, bold=True)
    T(ax, 6.5, 43.8, "takings: 120 + 96 + 108 = 324 coins — the float part's estimate", size=7.4, mono=True, color=MUTED, ha="left")
    panel(ax, 62, 66, 35, 26, "THE COLUMN THAT CATCHES", RED, LR)
    T(ax, 79.5, 87.5, "seed: juice packs 6 -> 4", size=7.8, mono=True, bold=True, color=RED)
    T(ax, 79.5, 83.5, "weight-all re-adds: 68 != 74", size=7.4, mono=True, color=RED)
    T(ax, 79.5, 79.5, "takings re-multiply: 72 != 108", size=7.4, mono=True, color=RED)
    arrow(ax, 79.5, 77.5, 79.5, 73.5, color=MUTED, lw=1.4)
    box(ax, 65, 68, 29, 5, border=RED, fill=WHITE)
    T(ax, 79.5, 70.5, "two columns point at ONE row", size=7.6, bold=True, color=RED)
    panel(ax, 62, 46, 35, 18, "THE ANATOMY'S RULES", BLUE, LB)
    for i, s in enumerate(["items in rows · facts in columns", "headers carry units — once per column",
                           "one fact per cell: no prose in the grid"]):
        T(ax, 64, 80.5 - i * 4.6, s, size=7.4, mono=True, ha="left")
    T(ax, 79.5, 49.5, "the table is the known column, grown rectangular", size=7.0, color=MUTED)
    strip(ax, 36, "the table cannot carry the ask, the shape, or the order — its three handovers", TEAL)
    box(ax, 8, 6, 84, 24, border=TEAL, fill=WHITE)
    T(ax, 50, 25.5, "WHY THE WALK IS FREE", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 19.5, "computable columns get RUN by the eye — the check costs seconds, not a re-read", size=8.4, mono=True)
    T(ax, 50, 12, "run every computable column, every time — the errors point at their own row", size=7.8, color=MUTED)
    save(fig, "ps_m1_ch6_fig2_table.png")

def ch6_fig3():
    fig, ax = fig_base("The diagram, the chooser, the diploma")
    panel(ax, 3, 40, 40, 52, "ROSA'S ROUND, DRAWN", TEAL, LT)
    boxes = [("DEPOT", 6, 62), ("STALL", 22, 80), ("BAKERY", 38, 62), ("DEPOT", 22, 50)]
    for nm, x, y in boxes:
        box(ax, x, y - 3, 12, 6.5, border=TEAL, fill=LT)
        T(ax, x + 6, y, nm, size=7.8, bold=True, color=TEAL)
    arrow(ax, 18, 65, 22, 77, color=ORANGE, lw=1.8); T(ax, 18.5, 71.5, "2.4 km / 12 min", size=6.6, mono=True, rot=63)
    arrow(ax, 34, 77.5, 38.5, 65.5, color=ORANGE, lw=1.8); T(ax, 38.5, 71.5, "1.8 / 9", size=6.6, mono=True, rot=-63)
    arrow(ax, 38, 60, 27, 52.5, color=ORANGE, lw=1.8); T(ax, 34.5, 55.5, "3.1 / 15.5", size=6.6, mono=True, rot=35)
    arrow(ax, 17.5, 52.5, 10, 60, color=MUTED, lw=1.4, )
    T(ax, 22, 44.5, "the fourth box makes the loop SAY itself", size=7.8, bold=True, color=ORANGE)
    T(ax, 22, 41.5, "the bakery leg IS the ride home", size=7.8, mono=True, color=TEAL)
    panel(ax, 46, 66, 24, 26, "THE CHOOSER", BLUE, LB)
    faces = [("WORDS", "ask + reasons", TEAL), ("TABLE", "many items, facts", ORANGE), ("DIAGRAM", "flow, place, shape", BLUE)]
    for i, (f, j, c) in enumerate(faces):
        y = 87 - i * 7.4
        box(ax, 48, y - 2.4, 10, 5, border=c, fill=WHITE)
        T(ax, 53, y, f, size=7.4, bold=True, color=c)
        T(ax, 59.5, y, j, size=7.2, ha="left")
    T(ax, 58, 69.5, "test per job, spoken", size=7.0, color=MUTED)
    panel(ax, 73, 66, 24, 26, "ONE PROBLEM, ALL FACES", TEAL, LT)
    T(ax, 85, 87.5, "Saturday's page:", size=7.4, bold=True, ha="left")
    T(ax, 75.5, 83.5, "retell (the ask)", size=7.2, mono=True, ha="left", color=TEAL)
    T(ax, 75.5, 79.5, "table (the facts)", size=7.2, mono=True, ha="left", color=ORANGE)
    T(ax, 75.5, 75.5, "map (the round)", size=7.2, mono=True, ha="left", color=BLUE)
    T(ax, 85, 69.5, "faces combine —", size=7.2, color=MUTED, ha="left")
    T(ax, 85, 66.5, "they do not compete", size=7.2, color=MUTED, ha="left")
    panel(ax, 46, 46, 51, 18, "THE COMPLETED PAGE — MODULE 1'S DIPLOMA", ORANGE, LO)
    T(ax, 49, 60, "five lines:", size=7.6, bold=True, color=ORANGE, ha="left")
    T(ax, 60, 60, "asked · known · unknown · rules · plan (upgraded)", size=7.4, mono=True, ha="left")
    T(ax, 49, 55, "three faces:", size=7.6, bold=True, color=ORANGE, ha="left")
    T(ax, 60, 55, "retell · table · diagram (worn on purpose)", size=7.4, mono=True, ha="left")
    T(ax, 71.5, 49.5, "the diploma is the HABIT: every problem gets the page", size=7.6, bold=True, color=TEAL)
    strip(ax, 36, "representing is re-seeing: the facts were unchanged — the face did the work", TEAL)
    box(ax, 8, 6, 84, 24, border=TEAL, fill=WHITE)
    T(ax, 50, 25.5, "THE GRAMMAR IS SMALL ON PURPOSE", size=9.5, bold=True, color=TEAL)
    T(ax, 50, 19.5, "few boxes · one direction per arrow · every arrow labelled with its unit", size=8.4, mono=True)
    T(ax, 50, 12, "more than six boxes: the diagram wants a split, not more ink", size=7.8, color=MUTED)
    save(fig, "ps_m1_ch6_fig3_chooser.png")

# ============ run all ============
for f in [ch1_fig1, ch1_fig2, ch1_fig3, ch2_fig1, ch2_fig2, ch2_fig3,
          ch3_fig1, ch3_fig2, ch3_fig3, ch4_fig1, ch4_fig2, ch4_fig3,
          ch5_fig1, ch5_fig2, ch5_fig3, ch6_fig1, ch6_fig2, ch6_fig3]:
    f()
    print("done:", f.__name__)

by_ch = {}
for name in manifest:
    ch = name.split("_ch")[1][0]
    by_ch.setdefault(ch, {})[name] = manifest[name]
for ch, figs in sorted(by_ch.items()):
    with open(os.path.join(OUT, f"ps_m1_ch{ch}_figs.json"), "w") as fh:
        json.dump(figs, fh, indent=1)
    print(f"manifest ps_m1_ch{ch}_figs.json: {len(figs)} figs")

from PIL import Image
print("\nPIL verify:")
for name, size in sorted(manifest.items()):
    im = Image.open(os.path.join(OUT, name)).convert("L")
    h = im.histogram()
    nonwhite = 1 - h[255] / sum(h)
    print(f"  {name}: {size}, non-white {nonwhite:.2f}")
    assert nonwhite > 0.02, f"BLANK FIGURE: {name}"
print("\nALL FIGURES OK")
