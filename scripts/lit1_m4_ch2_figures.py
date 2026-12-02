#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 2 figures — 'Browsers, Websites,
and Search Engines'. WM-1 house style. Figures:
  fig1  The window, the shop, and the city: the trio beginners merge —
        the browser (a window on the town), the search engine (a finding
        service), the internet (the roads themselves) — separated three
        times, per the syllabus's special-attention note.
  fig2  The browser's furniture, annotated: tabs, the address bar against
        the search box (the most confused pair), back/forward, bookmarks
        bar, history — drawn as one labelled window.
Arithmetic in scripts/lit1_m4_math_check.py (trio=3; furniture=5)."""
import json
import os

import matplotlib.font_manager as fm
fm.fontManager.addfont('/usr/share/fonts/truetype/chinese/NotoSansSC-Regular.ttf')
fm.fontManager.addfont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch, Circle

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

def box(ax, x, y, w, h, title, sub="", border=TEAL, fill=WHITE,
        title_color=INK, sub_color=MUTED, title_size=13, sub_size=10):
    ax.add_patch(FancyBboxPatch(
        (x, y), w, h, boxstyle="round,pad=0.55,rounding_size=2.0",
        linewidth=2.2, edgecolor=border, facecolor=fill, mutation_aspect=1))
    if sub:
        ax.text(x + w / 2, y + h * 0.64, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)
        ax.text(x + w / 2, y + h * 0.24, sub, ha="center", va="center",
                fontsize=sub_size, color=sub_color)
    else:
        ax.text(x + w / 2, y + h / 2, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)

# ---------------- Figure 1: the window, the shop, and the city ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "Three things, named once and for all — the window, the shop, and the city",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# THE WINDOW (the browser)
box(ax, 2, 52, 30, 30, "", "", border=TEAL, fill="#DDF0ED")
ax.text(17, 74.5, "THE BROWSER", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=INK)
ax.text(17, 69.5, "a program on your machine —", ha="center", va="center",
        fontsize=9.2, color=MUTED)
ax.text(17, 66.0, "it writes the request letters", ha="center", va="center",
        fontsize=9.2, color=MUTED)
ax.text(17, 62.5, "and shows you the pages", ha="center", va="center",
        fontsize=9.2, color=MUTED)
ax.text(17, 57.5, "your window onto the town", ha="center", va="center",
        fontsize=9.4, color=INK, fontweight="bold")

# THE SHOP (the search engine)
box(ax, 35, 52, 30, 30, "", "", border=ORANGE, fill="#FDE8DF")
ax.text(50, 74.5, "THE SEARCH ENGINE", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=INK)
ax.text(50, 69.5, "a service that finds pages —", ha="center", va="center",
        fontsize=9.2, color=MUTED)
ax.text(50, 66.0, "you type words, it suggests", ha="center", va="center",
        fontsize=9.2, color=MUTED)
ax.text(50, 62.5, "addresses it thinks you mean", ha="center", va="center",
        fontsize=9.2, color=MUTED)
ax.text(50, 57.5, "the town's help desk, not the town", ha="center", va="center",
        fontsize=9.4, color=INK, fontweight="bold")

# THE CITY (the internet)
box(ax, 68, 52, 30, 30, "", "", border=INK, fill="#E8E8E4")
ax.text(83, 74.5, "THE INTERNET", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=INK)
ax.text(83, 69.5, "the roads themselves — all the", ha="center", va="center",
        fontsize=9.2, color=MUTED)
ax.text(83, 66.0, "cables, radios, and computers,", ha="center", va="center",
        fontsize=9.2, color=MUTED)
ax.text(83, 62.5, "owned by nobody in particular", ha="center", va="center",
        fontsize=9.2, color=MUTED)
ax.text(83, 57.5, "the city the window looks onto", ha="center", va="center",
        fontsize=9.4, color=INK, fontweight="bold")

# the flow arrows
ax.add_patch(FancyArrowPatch((32.5, 67), (34.5, 67), arrowstyle="-|>",
             mutation_scale=15, linewidth=2.4, color=MUTED))
ax.text(33.5, 70.5, "you type\nwords", ha="center", va="center",
        fontsize=8.2, color=MUTED)
ax.add_patch(FancyArrowPatch((65.5, 67), (67.5, 67), arrowstyle="-|>",
             mutation_scale=15, linewidth=2.4, color=MUTED))
ax.text(66.5, 70.5, "it reads\nthe roads", ha="center", va="center",
        fontsize=8.2, color=MUTED)
ax.add_patch(FancyArrowPatch((83, 51.5), (17, 51.5), arrowstyle="-|>",
             mutation_scale=15, linewidth=2.4, color=TEAL,
             connectionstyle="arc3,rad=0.12"))
ax.text(50, 44.0, "the page travels back through the roads to your window —",
        ha="center", va="center", fontsize=10.0, color=INK, fontweight="bold")
ax.text(50, 39.5, "the browser shows it; the search engine only helped you find it; the internet carried it.",
        ha="center", va="center", fontsize=10.0, color=MUTED)

# the three-times rule
box(ax, 6, 8, 88, 24, "", "", border=TEAL, fill=WHITE)
ax.text(50, 28.5, "THE SEPARATION, MADE PERMANENT",
        ha="center", va="center", fontsize=11, fontweight="bold", color=TEAL)
ax.text(50, 24.5, "1) When a page is slow, say which: the window (your machine), the shop (busy results),",
        ha="center", va="center", fontsize=9.4, color=INK)
ax.text(50, 20.5, "   or the roads (the connection).  2) When you type, say where: the address bar (you know the shop)",
        ha="center", va="center", fontsize=9.4, color=INK)
ax.text(50, 16.5, "   or the search box (you are asking).  3) When you trust, trust the shop you reached by address —",
        ha="center", va="center", fontsize=9.4, color=INK)
ax.text(50, 12.5, "   never the fact that 'the internet sent me here'. The trio, separated three times, stays separated.",
        ha="center", va="center", fontsize=9.4, color=MUTED)
save(fig, "lit1_m4_ch2_fig1_trio.png")

# ---------------- Figure 2: the browser's furniture ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The browser's furniture, named — every part has one job",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# the browser window frame
box(ax, 6, 26, 88, 58, "", "", border=INK, fill=WHITE)

# tabs
for i, (tx, tw, tlab, tab_active) in enumerate([(8, 16, "Weather (tab 1)", True),
                                                (26, 16, "Recipes (tab 2)", False),
                                                (44, 14, "News (tab 3)", False)]):
    ax.add_patch(FancyBboxPatch((tx, 76), tw, 6, boxstyle="round,pad=0.25,rounding_size=0.8",
                 linewidth=1.8, edgecolor=INK if tab_active else MUTED,
                 facecolor="#DDF0ED" if tab_active else CREAM))
    ax.text(tx + tw / 2, 79, tlab, ha="center", va="center",
            fontsize=8.4, fontweight="bold" if tab_active else "normal", color=INK)
ax.text(62.5, 79, "TABS — several pages, one window; one task per tab",
        ha="left", va="center", fontsize=8.6, color=TEAL, fontweight="bold")

# address bar vs search box: the most confused pair
ax.add_patch(FancyBboxPatch((8, 62), 52, 8, boxstyle="round,pad=0.3,rounding_size=1.0",
             linewidth=2.2, edgecolor=TEAL, facecolor="#DDF0ED"))
ax.text(10, 66, "ADDRESS BAR:", ha="left", va="center", fontsize=9.0,
        fontweight="bold", color=TEAL)
ax.text(25, 66, "https://www.example.com/recipes", ha="left", va="center",
        fontsize=9.2, color=INK)
ax.text(61.5, 66, "for when you KNOW the shop —", ha="left", va="center",
        fontsize=8.8, color=INK, fontweight="bold")
ax.text(61.5, 62.8, "type the address, go straight there", ha="left", va="center",
        fontsize=8.8, color=MUTED)

ax.add_patch(FancyBboxPatch((8, 48), 52, 8, boxstyle="round,pad=0.3,rounding_size=1.0",
             linewidth=2.2, edgecolor=ORANGE, facecolor="#FDE8DF"))
ax.text(10, 52, "SEARCH BOX:", ha="left", va="center", fontsize=9.0,
        fontweight="bold", color=ORANGE)
ax.text(24, 52, "lentil soup pressure cooker time", ha="left", va="center",
        fontsize=9.2, color=INK)
ax.text(61.5, 52, "for when you're ASKING —", ha="left", va="center",
        fontsize=8.8, color=INK, fontweight="bold")
ax.text(61.5, 48.8, "words in, suggestions out", ha="left", va="center",
        fontsize=8.8, color=MUTED)
ax.add_patch(FancyBboxPatch((8, 47), 84, 23, boxstyle="round,pad=0.3,rounding_size=1.2",
             linewidth=1.6, edgecolor=MUTED, facecolor="none", linestyle="--"))
ax.text(50, 43.6, "the most confused pair on the screen — one bar answers 'where I'm going',",
        ha="center", va="center", fontsize=9.0, color=INK, fontweight="bold")
ax.text(50, 40.4, "the other answers 'what should I try' — Chapter 3's lookalike-domain danger",
        ha="center", va="center", fontsize=9.0, color=MUTED)
ax.text(50, 37.2, "lives exactly in the difference", ha="center", va="center",
        fontsize=9.0, color=MUTED)

# back/forward + reload
ax.add_patch(Circle((13, 34), 1.6, facecolor=CREAM, edgecolor=INK, linewidth=1.8))
ax.text(13, 34, "<", ha="center", va="center", fontsize=10, fontweight="bold", color=INK)
ax.add_patch(Circle((18, 34), 1.6, facecolor=CREAM, edgecolor=MUTED, linewidth=1.6))
ax.text(18, 34, ">", ha="center", va="center", fontsize=10, color=MUTED)
ax.add_patch(Circle((23, 34), 1.6, facecolor=CREAM, edgecolor=TEAL, linewidth=1.8))
ax.text(23, 34, "R", ha="center", va="center", fontsize=9, fontweight="bold", color=TEAL)
ax.text(27, 34, "BACK / FORWARD — walk your own steps;  RELOAD — one polite re-ask",
        ha="left", va="center", fontsize=8.6, color=INK)

# bookmarks bar
ax.add_patch(FancyBboxPatch((8, 27.5), 84, 4.5, boxstyle="round,pad=0.25,rounding_size=0.8",
             linewidth=1.6, edgecolor=MUTED, facecolor=CREAM))
ax.text(10, 29.8, "BOOKMARKS BAR:  [FDE]  Academy lessons  ·  Recipe box  ·  Town library",
        ha="left", va="center", fontsize=8.6, color=INK)
ax.text(50, 22.5, "HISTORY — the log of where you have been (yesterday's page, findable again);",
        ha="center", va="center", fontsize=9.2, color=INK)
ax.text(50, 18.5, "BOOKMARKS — your own shortlist, kept deliberately in folders (the course's folder is called FDE)",
        ha="center", va="center", fontsize=9.2, color=INK)
ax.text(50, 13.0, "Furniture rule: one task per tab; known shops by address; new shops by search, then read the",
        ha="center", va="center", fontsize=9.2, color=MUTED)
ax.text(50, 9.5, "results honestly (the 'sponsored' labels first) — and bookmark the keepers, so you never re-ask.",
        ha="center", va="center", fontsize=9.2, color=MUTED)
save(fig, "lit1_m4_ch2_fig2_furniture.png")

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
