#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 3 figures — 'Reading Web Addresses
and Judging Trust'. WM-1 house style. Figures:
  fig1  Anatomy of a web address: https://www.example.com/school-a/
        lessons read part by part — the envelope type, the shop's name,
        the aisles inside — with the lookalike tells marked.
  fig2  The trust checklist, as a card: six questions in order, with the
        honest signs and the warning signs on either side, and the
        two-source check at the bottom.
Arithmetic in scripts/lit1_m4_math_check.py (parts=3; checklist=6)."""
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

# ---------------- Figure 1: anatomy of a web address ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "Read the address before you trust the shop — every part has a meaning",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# the address, in segments
segs = [("https://", 4, 16, TEAL, "the envelope type"),
        ("www.example.com", 21, 32, ORANGE, "the shop's name"),
        ("/school-a/lessons", 54, 30, INK, "the aisles inside")]
ax.add_patch(FancyBboxPatch((2, 62), 96, 16, boxstyle="round,pad=0.5,rounding_size=1.5",
             linewidth=2.0, edgecolor=MUTED, facecolor=WHITE))
for text, x, w, color, label in segs:
    ax.add_patch(FancyBboxPatch((x, 66), w, 8, boxstyle="round,pad=0.3,rounding_size=0.8",
                 linewidth=2.0, edgecolor=color, facecolor=CREAM))
    ax.text(x + w / 2, 70, text, ha="center", va="center", fontsize=11.5,
            fontweight="bold", color=color, family="monospace")
    ax.annotate(label, xy=(x + w / 2, 65.5), xytext=(x + w / 2, 57.5),
                ha="center", va="center", fontsize=9.2, fontweight="bold", color=color,
                arrowprops=dict(arrowstyle="-", color=color, lw=1.4))

# part-by-part reading
rows = [
    ("https", TEAL, "the envelope type: a private line to the shop — privacy, promised.",
     "It does NOT say the shop is honest. Scammers buy private lines too. The padlock means the line, never the shopkeeper."),
    ("www.example.com", ORANGE, "the shop's name (the domain): THE part to read slowly.",
     "Read it backwards-ish: the ending (.com, .org, the country code) is the neighbourhood; the name before it is the shop. One letter off = a different shop."),
    ("/school-a/lessons", INK, "the aisles inside: where in the shop this page sits.",
     "Deep paths are normal (lessons inside school-a inside the site). A long random ending can also be a disguise — read the NAME, not the noise."),
]
y = 46
for term, color, meaning, note in rows:
    ax.add_patch(FancyBboxPatch((2, y - 9), 96, 12, boxstyle="round,pad=0.4,rounding_size=1.2",
                 linewidth=1.8, edgecolor=color, facecolor=WHITE))
    ax.text(5, y + 0.5, term, ha="left", va="center", fontsize=10.5,
            fontweight="bold", color=color, family="monospace")
    ax.text(5, y - 3.0, meaning, ha="left", va="center", fontsize=9.3, color=INK)
    ax.text(5, y - 6.5, note, ha="left", va="center", fontsize=8.8, color=MUTED)
    y -= 13.5

ax.text(50, 4.5, "The habit: read the name, then the envelope, then the aisle — in that order, every time money or secrets are involved.",
        ha="center", va="center", fontsize=10.0, color=INK, fontweight="bold")
save(fig, "lit1_m5_ch3_fig1_url.png")

# ---------------- Figure 2: the trust checklist ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The trust checklist — six questions, in order, before believing a page",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

checks = [
    ("1", "WHO wrote this, and why?", "a named writer and an about page beat nobody at all; ask what the page wants from you"),
    ("2", "WHEN was it written?", "a date somewhere real; undated pages age invisibly — old advice looks new"),
    ("3", "WHAT is the source?", "does the page say where its facts came from — or just assert them?"),
    ("4", "HOW is it written?", "wild spelling and shouting are a shop's costume; calm prose is usually proud prose"),
    ("5", "ANY wild claims?", "'cures everything', 'ten times faster', 'doctors hate it' — the bigger the claim, the slower the click"),
    ("6", "ANY urgency?", "'today only', 'act now', 'your account closes in 2 hours' — invented emergencies do not survive ten minutes"),
]
y = 78
for n, q, note in checks:
    ax.add_patch(FancyBboxPatch((2, y - 6), 96, 10, boxstyle="round,pad=0.35,rounding_size=1.0",
                 linewidth=1.8, edgecolor=TEAL, facecolor=WHITE))
    ax.add_patch(FancyBboxPatch((4.5, y - 4), 5.5, 6, boxstyle="round,pad=0.25,rounding_size=0.6",
                 linewidth=1.8, edgecolor=TEAL, facecolor="#DDF0ED"))
    ax.text(7.2, y - 1, n, ha="center", va="center", fontsize=11, fontweight="bold", color=TEAL)
    ax.text(13, y, q, ha="left", va="center", fontsize=10.5, fontweight="bold", color=INK)
    ax.text(13, y - 3.4, note, ha="left", va="center", fontsize=8.8, color=MUTED)
    y -= 10.5

box = FancyBboxPatch((2, 3), 96, 13, boxstyle="round,pad=0.4,rounding_size=1.2",
                     linewidth=2.2, edgecolor=ORANGE, facecolor="#FDE8DF")
ax.add_patch(box)
ax.text(50, 12.5, "THE TWO-SOURCE CHECK — the habit that outranks every other question:",
        ha="center", va="center", fontsize=10.5, fontweight="bold", color=INK)
ax.text(50, 7.5, "a big claim gets one more search and a second tab; if the second honest source disagrees, slow down.",
        ha="center", va="center", fontsize=9.6, color=INK)
save(fig, "lit1_m5_ch3_fig2_checklist.png")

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
