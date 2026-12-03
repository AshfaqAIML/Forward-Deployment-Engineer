#!/usr/bin/env python3
"""Course 1 (lit1) Module 5 Chapter 6 figures — 'Uploading and
Downloading Files'. WM-1 house style. Figures:
  fig1  The two directions: download (roads -> keeper, lands in the
        Downloads drawer) and upload (keeper -> roads: the attachment,
        the form, the cloud).
  fig2  A download's journey: click -> the notice -> the drawer -> the
        name read (the costume check) -> filed home.
Arithmetic in scripts/lit1_m5_math_check.py (directions, ladder)."""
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

# ---------------- Figure 1: the two directions ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The two directions — every file on the roads is arriving or leaving",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# the roads band
box(ax, 4, 52, 92, 14, border=INK, fill="#E8E8E4")
ax.text(50, 61, "THE ROADS (the internet)", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(50, 56, "the web's pages, the mail, the vault — everything is files, addressed and travelling",
        ha="center", va="center", fontsize=8.6, color=MUTED)

# download side
box(ax, 4, 22, 45, 26, border=TEAL, fill="#DDF0ED")
ax.text(26.5, 42.5, "DOWNLOAD — arriving", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(26.5, 37.5, "a copy comes IN: the page's image, the", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26.5, 34.5, "form's PDF, the mail's attachment, the album.", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26.5, 29.5, "lands in the DOWNLOADS drawer", ha="center", va="center",
        fontsize=8.8, fontweight="bold", color=TEAL)
ax.text(26.5, 25.5, "(Module 4's arrivals drawer — then filed home)", ha="center", va="center",
        fontsize=8.2, color=MUTED)
ax.add_patch(FancyArrowPatch((70, 52), (40, 48.5), arrowstyle="-|>",
             mutation_scale=13, linewidth=2.2, color=TEAL))

# upload side
box(ax, 51, 22, 45, 26, border=ORANGE, fill="#FDE8DF")
ax.text(73.5, 42.5, "UPLOAD — leaving", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(73.5, 37.5, "a copy goes OUT: the letter's attachment,", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(73.5, 34.5, "the form's details, the tree's vault copy.", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(73.5, 29.5, "the original STAYS on your keeper", ha="center", va="center",
        fontsize=8.8, fontweight="bold", color=ORANGE)
ax.text(73.5, 25.5, "(a copy travels — Chapter 5's copy act, by road)", ha="center", va="center",
        fontsize=8.2, color=MUTED)
ax.add_patch(FancyArrowPatch((30, 48.5), (60, 52), arrowstyle="-|>",
             mutation_scale=13, linewidth=2.2, color=ORANGE))

# the family's rule
box(ax, 6, 6, 88, 12, border=TEAL, fill=WHITE)
ax.text(50, 13.5, "THE FAMILY'S RULE, BOTH DIRECTIONS: read the NAME before trusting, know the SOURCE,",
        ha="center", va="center", fontsize=9.4, fontweight="bold", color=INK)
ax.text(50, 9.5, "confirm BOTH ENDS — and the ladder arithmetic prices every parcel before it travels (a video is heavy; a letter is light).",
        ha="center", va="center", fontsize=8.8, color=MUTED)
save(fig, "lit1_m5_ch6_fig1_directions.png")

# ---------------- Figure 2: a download's journey ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "A download's journey — from the click to the tree, with the name read on the way",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

steps = [
    ("1", "THE CLICK", "a link on a page you\njudged (Chapter 4)", TEAL, "#DDF0ED", 4),
    ("2", "THE NOTICE", "the browser asks:\n'keep this file?' — the\nNAME is shown", TEAL, "#DDF0ED", 22),
    ("3", "THE ARRIVAL", "the parcel lands in the\nDOWNLOADS drawer\n(the arrivals shoebox)", ORANGE, "#FDE8DF", 40),
    ("4", "THE NAME READ", "the true ending visible:\n'reading-list.pdf' —\nnot 'reading-list.pdf.exe'", RED, "#FDE8DF", 58),
    ("5", "FILED HOME", "moved to its folder,\nboth ends confirmed\n(Chapter 5's move)", TEAL, "#DDF0ED", 76),
]
for n, t, s, c, fl, x in steps:
    box(ax, x, 52, 20, 24, border=c, fill=fl)
    ax.text(x + 10, 70, n, ha="center", va="center", fontsize=12, fontweight="bold", color=c)
    ax.text(x + 10, 64, t, ha="center", va="center", fontsize=8.8, fontweight="bold", color=INK)
    ax.text(x + 10, 57.5, s, ha="center", va="center", fontsize=7.4, color=MUTED)
    if x < 76:
        ax.add_patch(FancyArrowPatch((x + 20.5, 64), (x + 25.5, 64), arrowstyle="-|>",
                     mutation_scale=11, linewidth=1.8, color=MUTED))

ax.text(50, 45.5, "THE RECEIVING DISCIPLINE (the parcel procedure, at the browser):",
        ha="center", va="center", fontsize=9.8, fontweight="bold", color=INK)
box(ax, 6, 20, 88, 20, border=TEAL, fill=WHITE)
ax.text(50, 35, "the EXPECTATION ticked (what was fetched, from where?), the NAME read (the true ending — Module 4's setting ON),",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 31, "the SOURCE known (the judged page — never a pop-up's 'your file is ready'), the WEIGHT sane (0 KB is empty;",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 27, "a 'photo' that weighs nothing is broken), and the FILED HOME done same-day (the arrivals shoebox emptied).",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 22.5, "the costume trick ('photo.jpg.exe') dies at step 4 — the reading is the refusal.",
        ha="center", va="center", fontsize=8.6, color=RED, fontweight="bold")

box(ax, 6, 5, 88, 11, border=ORANGE, fill="#FDE8DF")
ax.text(50, 12.5, "AND UPLOADING IS THE SAME CRAFT, REVERSED: choose the file deliberately, read what the door asks for,",
        ha="center", va="center", fontsize=9.2, fontweight="bold", color=INK)
ax.text(50, 8.5, "send only what the form truly needs (Chapter 4 of Module 6 guards the personal details) — the copy leaves; the original stays.",
        ha="center", va="center", fontsize=8.8, color=MUTED)
save(fig, "lit1_m5_ch6_fig2_journey.png")

with open(os.path.join(OUT, "lit1_m5_ch6_figs.json"), "w") as f:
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
