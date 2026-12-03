#!/usr/bin/env python3
"""Course 1 (lit1) Module 5 Chapter 2 figures — 'What Is the World Wide
Web?'. WM-1 house style. Figures:
  fig1  The roads and the web: the internet's roads carrying several
        services, the web highlighted as the pages-and-links passenger.
  fig2  A web page, drawn: the address bar above, the page's anatomy
        (title, text, images), and the LINKS as the page's doors.
Arithmetic in scripts/lit1_m5_math_check.py (services count)."""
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

# ---------------- Figure 1: the roads and the web ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The roads and the web — the internet carries many services; the web is one of them",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# the roads (the big box)
box(ax, 4, 44, 92, 40, border=INK, fill=WHITE, lw=2.4)
ax.text(50, 78.5, "THE INTERNET — THE ROADS (Chapter 1)", ha="center", va="center",
        fontsize=10.5, fontweight="bold", color=INK)
ax.text(50, 74, "many computers, connected, agreeing on one letter-language — the roads carry everything",
        ha="center", va="center", fontsize=8.8, color=MUTED)

# the services riding the roads
svc = [("THE WEB", "pages with links —\nwhat the window reads", TEAL, "#DDF0ED", 8, 0),
       ("EMAIL", "the letters between\nhouses (Chapter 7)", MUTED, WHITE, 32, 0),
       ("CALLS & VIDEO", "voices and faces,\nriding as packets", MUTED, WHITE, 56, 0),
       ("THE VAULT", "the cloud's copies,\nkept elsewhere (Ch. 8)", MUTED, WHITE, 79, 0)]
for t, s, c, fl, x, dy in svc:
    box(ax, x, 58 + dy, 19, 13, border=c, fill=fl, lw=2.6 if c == TEAL else 1.8)
    ax.text(x + 9.5, 67.5 + dy, t, ha="center", va="center", fontsize=9.0,
            fontweight="bold", color=INK)
    ax.text(x + 9.5, 62 + dy, s, ha="center", va="center", fontsize=7.6,
            color=MUTED)
ax.text(50, 48.5, "the roads do not know or care what rides them — every service is letters, addressed and answered",
        ha="center", va="center", fontsize=8.8, color=MUTED, style="italic")

# the distinction panel
box(ax, 4, 20, 92, 18, border=TEAL, fill="#DDF0ED")
ax.text(50, 33.5, "THE DISTINCTION, SAID PLAINLY", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(50, 28.5, "the internet is the ROADS — the connection of millions of computers.", ha="center", va="center",
        fontsize=9.4, color=INK)
ax.text(50, 25, "the web is ONE PASSENGER — the pages-and-links service: documents that open doors to documents.",
        ha="center", va="center", fontsize=9.4, color=INK)
ax.text(50, 22, "say it in the town's words: the roads are the streets; the web is the biggest shop in town.",
        ha="center", va="center", fontsize=9.2, color=TEAL, fontweight="bold")

box(ax, 6, 5, 88, 11, border=ORANGE, fill="#FDE8DF")
ax.text(50, 12.5, "WHY THE DISTINCTION MATTERS: 'the internet is down' and 'the web won't load' are different diagnoses —",
        ha="center", va="center", fontsize=9.4, fontweight="bold", color=INK)
ax.text(50, 8.5, "the roads can carry your email while the web's shop is closed — Chapter 1's four suspects, asked one service at a time.",
        ha="center", va="center", fontsize=8.8, color=MUTED)
save(fig, "lit1_m5_ch2_fig1_roadsweb.png")

# ---------------- Figure 2: a web page, drawn ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "A web page, drawn — a file the window reads, full of text, images, and doors",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# the address bar
box(ax, 6, 82, 88, 8, border=MUTED, fill="#E8E8E4")
ax.text(10, 86, "ADDRESS:", ha="left", va="center", fontsize=8.6, fontweight="bold", color=MUTED)
ax.text(22, 86, "https://www.library.town/events/summer-reading", ha="left", va="center",
        fontsize=9.4, fontweight="bold", color=INK, family="monospace")
ax.text(50, 78, "every page has its own address — Chapter 4 reads it part by part",
        ha="center", va="center", fontsize=8.6, color=MUTED, style="italic")

# the page
box(ax, 6, 24, 88, 50, border=TEAL, fill=WHITE)
ax.text(50, 68, "SUMMER READING — THE TOWN LIBRARY", ha="center", va="center",
        fontsize=10.5, fontweight="bold", color=INK)
ax.text(50, 62.5, "(the page's title — the first thing the eye lands on)", ha="center", va="center",
        fontsize=7.8, color=MUTED, style="italic")
# text block
ax.text(12, 56, "The reading room opens at nine. Story hour", ha="left", va="center",
        fontsize=8.8, color=INK)
ax.text(12, 53, "runs every Saturday; the summer list is", ha="left", va="center",
        fontsize=8.8, color=INK)
ax.text(12, 50, "posted each June and free to all.", ha="left", va="center",
        fontsize=8.8, color=INK)
ax.text(50, 47.5, "(the page's text — the reading)", ha="center", va="center",
        fontsize=7.8, color=MUTED, style="italic")
# image placeholder
box(ax, 62, 48, 26, 12, border=TEAL, fill="#DDF0ED")
ax.text(75, 54, "[ the photograph ]", ha="center", va="center", fontsize=8.4, color=TEAL)
ax.text(75, 50.5, "an image — a SEPARATE parcel,", ha="center", va="center", fontsize=7.4, color=MUTED)
ax.text(75, 47.5, "fetched after the text", ha="center", va="center", fontsize=7.4, color=MUTED)
# links
box(ax, 12, 32, 34, 9, border=ORANGE, fill="#FDE8DF")
ax.text(29, 38, "→ the summer list", ha="center", va="center", fontsize=9.0,
        fontweight="bold", color=ORANGE, family="monospace")
ax.text(29, 34.5, "a LINK — a door to another page", ha="center", va="center", fontsize=7.6, color=INK)
box(ax, 52, 32, 34, 9, border=ORANGE, fill="#FDE8DF")
ax.text(69, 38, "→ opening hours", ha="center", va="center", fontsize=9.0,
        fontweight="bold", color=ORANGE, family="monospace")
ax.text(69, 34.5, "another door — its own address", ha="center", va="center", fontsize=7.6, color=INK)
ax.text(50, 27.5, "the links are the web's whole magic: every door opens another document, by address",
        ha="center", va="center", fontsize=8.8, color=INK, fontweight="bold")

# the file nature line
box(ax, 6, 6, 88, 13, border=TEAL, fill=WHITE)
ax.text(50, 14.5, "THE QUIET FACT: a page is a FILE — named, typed (.html), kept on a shop's computer,",
        ha="center", va="center", fontsize=9.6, fontweight="bold", color=INK)
ax.text(50, 10.5, "fetched by the browser and drawn on the screen. Module 4's craft names it; the window merely reads it.",
        ha="center", va="center", fontsize=9.0, color=MUTED)
save(fig, "lit1_m5_ch2_fig2_page.png")

with open(os.path.join(OUT, "lit1_m5_ch2_figs.json"), "w") as f:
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
