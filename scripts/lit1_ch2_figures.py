#!/usr/bin/env python3
"""Course 1 (lit1) Chapter 2 figures — 'Why Do We Use Computers?'
WM-1 house style (cream background, pale fills, saturated borders).
Figures:
  fig2_1  The writing race: same 900-word essay, by hand vs typed.
  fig2_2  The partnership: what computers do best vs what people do best.
All numbers verified in scripts/lit1_m1_math_check.py."""
import json
import os

import matplotlib.font_manager as fm
fm.fontManager.addfont('/usr/share/fonts/truetype/chinese/NotoSansSC-Regular.ttf')
fm.fontManager.addfont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch

plt.rcParams['font.sans-serif'] = ['Noto Sans SC', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

TEAL = "#15857A"
ORANGE = "#FF6A3B"
INK = "#1A2B32"
MUTED = "#6B7480"
CREAM = "#F4F1E9"
WHITE = "#FFFFFF"
LINE = "#D5D0C8"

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

# ---------------- Figure 2.1: the writing race ----------------
fig = plt.figure(figsize=(9.6, 5.4), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 60)
ax.set_ylim(0, 10)
ax.set_axis_off()
ax.text(30, 9.4, "The same 900-word essay, written two ways", ha="center",
        va="center", fontsize=15, fontweight="bold", color=INK)
bars = [
    ("By hand", "about 20 words per minute", 45, ORANGE, 6.6),
    ("Typed on a computer", "about 40 words per minute", 22.5, TEAL, 3.9),
]
for label, sub, minutes, color, y in bars:
    ax.add_patch(FancyBboxPatch((0.5, y - 0.85), minutes, 1.7,
                 boxstyle="round,pad=0.15,rounding_size=0.5",
                 linewidth=0, facecolor=color, alpha=0.92))
    ax.text(1.4, y + 0.32, label, ha="left", va="center", fontsize=13.5,
            fontweight="bold", color=WHITE)
    ax.text(1.4, y - 0.34, sub, ha="left", va="center", fontsize=10.5,
            color="#F4F1E9")
    ax.text(minutes + 1.1, y, f"{minutes} minutes", ha="left", va="center",
            fontsize=13, fontweight="bold", color=color)
ax.annotate("", xy=(45.6, 2.6), xytext=(22.9, 2.6),
            arrowprops=dict(arrowstyle="-|>", color=MUTED, lw=1.8))
ax.text(34.2, 2.05, "22.5 minutes saved", ha="center", va="center",
        fontsize=11.5, color=MUTED)
ax.text(30, 0.7, "The computer did not write better words. It gave the writer time back.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_ch2_fig1_race.png")

# ---------------- Figure 2.2: the partnership ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100)
ax.set_ylim(0, 100)
ax.set_axis_off()

def card(x, header, items, border):
    ax.add_patch(FancyBboxPatch((x, 34), 44, 58,
                 boxstyle="round,pad=0.6,rounding_size=2.2",
                 linewidth=2.4, edgecolor=border, facecolor=WHITE))
    ax.add_patch(FancyBboxPatch((x + 1.8, 79.5), 40.4, 9.5,
                 boxstyle="round,pad=0.4,rounding_size=1.8",
                 linewidth=0, facecolor=border))
    ax.text(x + 22, 84.2, header, ha="center", va="center", fontsize=13.5,
            fontweight="bold", color=WHITE)
    for i, item in enumerate(items):
        ax.text(x + 5.5, 71 - i * 9.5, chr(0x2022) + "  " + item, ha="left",
                va="center", fontsize=12, color=INK)

card(2.5, "COMPUTERS ARE GREAT AT",
     ["Speed — billions of steps a second",
      "Exact memory — never forget a file",
      "Endless repetition — never bored",
      "Precision — the arithmetic is exact"], TEAL)
card(53.5, "PEOPLE ARE GREAT AT",
     ["Choosing goals — what is worth doing",
      "Judgement — is this sensible?",
      "Meaning — what did the writer mean?",
      "Care — sitting with a worried person"], ORANGE)
ax.text(50, 24, "+", ha="center", va="center", fontsize=26, color=MUTED)
ax.add_patch(FancyBboxPatch((16, 5), 68, 12,
             boxstyle="round,pad=0.5,rounding_size=2.0",
             linewidth=2.0, edgecolor=INK, facecolor=CREAM))
ax.text(50, 11, "THE PARTNERSHIP:  people decide what and why — computers handle the how-fast and how-many",
        ha="center", va="center", fontsize=11.5, fontweight="bold", color=INK)
save(fig, "lit1_ch2_fig2_partnership.png")

with open(os.path.join(OUT, "lit1_ch2_figs.json"), "w") as f:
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
print("ALL FIGURES VERIFIED ✓")
