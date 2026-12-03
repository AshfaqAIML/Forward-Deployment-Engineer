#!/usr/bin/env python3
"""Course 1 (lit1) Module 5 Chapter 3 figures — 'Websites and Web
Browsers'. WM-1 house style. Figures:
  fig1  The browser's window: the furniture named — tabs, address bar,
        back/forward, reload, bookmarks — one task per tab.
  fig2  A website is a place: the home page as the front door, the
        site's rooms behind it, the menu linking them, one roof/address.
Arithmetic in scripts/lit1_m5_math_check.py (rooms count)."""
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

# ---------------- Figure 1: the browser's window ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The browser's window — the furniture, named, one task per tab",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# tabs
box(ax, 6, 80, 22, 6, border=TEAL, fill="#DDF0ED")
ax.text(17, 83, "the library's site", ha="center", va="center", fontsize=8.4, color=INK)
box(ax, 30, 80, 22, 6, border=MUTED, fill=WHITE)
ax.text(41, 83, "the school's site", ha="center", va="center", fontsize=8.4, color=MUTED)
ax.text(56, 83, "+ (a new tab = a new errand)", ha="left", va="center", fontsize=8.0,
        color=MUTED, style="italic")
ax.text(50, 75.5, "tabs: several errands at once, none lost — one task per tab is the discipline",
        ha="center", va="center", fontsize=8.8, color=MUTED, style="italic")

# the address bar
box(ax, 6, 64, 88, 8, border=TEAL, fill="#DDF0ED")
ax.text(10, 68, "ADDRESS BAR:", ha="left", va="center", fontsize=8.6, fontweight="bold", color=TEAL)
ax.text(26, 68, "https://www.library.town/events/summer-reading", ha="left", va="center",
        fontsize=9.6, fontweight="bold", color=INK, family="monospace")
ax.text(50, 59.5, "the page's address, typed or followed — READ before trusting (Chapter 4's checklist)",
        ha="center", va="center", fontsize=8.8, color=MUTED, style="italic")

# the page area
box(ax, 6, 28, 88, 28, border=INK, fill=WHITE)
ax.text(50, 50.5, "(the page, drawn by the browser)", ha="center", va="center",
        fontsize=8.6, color=MUTED, style="italic")
ax.text(50, 44, "SUMMER READING — THE TOWN LIBRARY", ha="center", va="center",
        fontsize=9.6, fontweight="bold", color=INK)
ax.text(50, 38.5, "the text, the images, the LINKS (orange — Chapter 2's doors)", ha="center", va="center",
        fontsize=8.6, color=INK)

# controls row
ctl = [("← BACK", "one page back"), ("FORWARD →", "one page forward"), ("RELOAD", "fetch it again"),
       ("★ BOOKMARK", "keep the address")]
x = 6
for t, s in ctl:
    box(ax, x, 14, 21, 10, border=TEAL, fill=WHITE)
    ax.text(x + 10.5, 20, t, ha="center", va="center", fontsize=8.8, fontweight="bold", color=TEAL)
    ax.text(x + 10.5, 16, s, ha="center", va="center", fontsize=7.6, color=MUTED)
    x += 22.7

box(ax, 6, 4, 88, 7, border=MUTED, fill="#E8E8E4")
ax.text(50, 7.5, "THE TRIO, KEPT SEPARATE (Chapter 1): the browser is a program on your machine — the site is a shop's computer — the internet is the roads.",
        ha="center", va="center", fontsize=8.6, color=INK)
save(fig, "lit1_m5_ch3_fig1_window.png")

# ---------------- Figure 2: a website is a place ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "A website is a place — one roof, one address, many rooms",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# the roof
box(ax, 8, 40, 84, 42, border=TEAL, fill=WHITE, lw=2.4)
ax.text(50, 76, "www.library.town — THE SITE (one roof, one address)", ha="center", va="center",
        fontsize=10.5, fontweight="bold", color=INK)

# home page (front door)
box(ax, 12, 56, 26, 14, border=ORANGE, fill="#FDE8DF")
ax.text(25, 65.5, "THE HOME PAGE", ha="center", va="center", fontsize=9.2, fontweight="bold", color=ORANGE)
ax.text(25, 60.5, "the front door — where", ha="center", va="center", fontsize=7.8, color=INK)
ax.text(25, 57.5, "every visit begins", ha="center", va="center", fontsize=7.8, color=INK)

# rooms
rooms = [("Events", 44), ("Catalogue", 63), ("Hours", 44), ("Join", 63)]
room_y = 58
labels = [("the summer list", 44), ("search the shelves", 63), ("when we're open", 44), ("membership", 63)]
for (t, x), (s, _) in zip(rooms, labels):
    box(ax, x, room_y, 17, 12, border=TEAL, fill="#DDF0ED")
    ax.text(x + 8.5, room_y + 8, t, ha="center", va="center", fontsize=8.8, fontweight="bold", color=INK)
    ax.text(x + 8.5, room_y + 4, s, ha="center", va="center", fontsize=7.2, color=MUTED)
    ax.add_patch(FancyArrowPatch((38, 62), (x - 0.5, room_y + 6), arrowstyle="-|>",
                 mutation_scale=9, linewidth=1.4, color=MUTED, alpha=0.6))
ax.text(50, 47.5, "the rooms = the site's other pages, reached by the MENU (the site's own links, usually across the top)",
        ha="center", va="center", fontsize=8.8, color=MUTED, style="italic")

# the address pattern
box(ax, 8, 26, 84, 10, border=TEAL, fill="#DDF0ED")
ax.text(50, 33, "SAME ROOF, DIFFERENT AISLES — the site's addresses share their front:",
        ha="center", va="center", fontsize=9.2, fontweight="bold", color=INK)
ax.text(50, 28.5, "library.town  ·  library.town/events  ·  library.town/catalogue  ·  library.town/join",
        ha="center", va="center", fontsize=8.8, color=INK, family="monospace")

box(ax, 6, 6, 88, 14, border=ORANGE, fill="#FDE8DF")
ax.text(50, 16.5, "READING A SITE, THEN: the roof's name in the address says WHOSE place it is (Chapter 4's first check);",
        ha="center", va="center", fontsize=9.2, fontweight="bold", color=INK)
ax.text(50, 12.5, "the menu is the map; the home page is the door; and a link that leaves the roof",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 8.5, "(a different name in the address) is a visit to ANOTHER shop — judged by Chapter 4's checklist on arrival.",
        ha="center", va="center", fontsize=9.0, color=MUTED)
save(fig, "lit1_m5_ch3_fig2_site.png")

with open(os.path.join(OUT, "lit1_m5_ch3_figs.json"), "w") as f:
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
