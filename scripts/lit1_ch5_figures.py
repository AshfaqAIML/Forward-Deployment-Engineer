#!/usr/bin/env python3
"""Course 1 (lit1) Chapter 5 figures — 'Different Types of Computers'
WM-1 house style. Figures:
  fig5_1  The same four stages, four shapes: desktop, laptop, tablet,
          phone — sizes and roles.
  fig5_2  The size spectrum: from embedded chip to supercomputer, with
          everyday anchors on a log scale of switches.
No invented hardware statistics; categories only, per accuracy rules."""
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

def box(ax, x, y, w, h, title, sub="", border=TEAL, fill=WHITE,
        title_color=INK, sub_color=MUTED, title_size=13.5, sub_size=10):
    ax.add_patch(FancyBboxPatch(
        (x, y), w, h, boxstyle="round,pad=0.55,rounding_size=2.0",
        linewidth=2.2, edgecolor=border, facecolor=fill, mutation_aspect=1))
    if sub:
        ax.text(x + w / 2, y + h * 0.65, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)
        ax.text(x + w / 2, y + h * 0.28, sub, ha="center", va="center",
                fontsize=sub_size, color=sub_color)
    else:
        ax.text(x + w / 2, y + h / 2, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)

# ---------------- Figure 5.1: four shapes, same stages ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "Four shapes — the same four stages inside each", ha="center",
        va="center", fontsize=15, fontweight="bold", color=INK)
cols = [
    ("DESKTOP", "separate screen,\nkeyboard, case", "sits in one place;\nbiggest parts,\neasiest to repair", TEAL),
    ("LAPTOP", "screen and keyboard\nhinged together", "carried in a bag;\nfull computer\nin one slab", TEAL),
    ("TABLET", "one glass slab,\ntouch only", "light, handheld;\nbigger screen\nthan a phone", ORANGE),
    ("PHONE", "pocket slab,\ntouch only", "always with you;\nsmallest screen,\nfirst computer\nof most people", ORANGE),
]
for i, (title, hw, role, color) in enumerate(cols):
    x = 2 + i * 24.5
    box(ax, x, 62, 22, 26, title, hw, border=color, title_size=13)
    box(ax, x, 18, 22, 34, "", role, border=LINE, fill=CREAM,
        title_size=12, sub_size=10.5)
    ax.text(x + 11, 55, "input - processing\noutput - storage", ha="center",
            va="center", fontsize=9, color=MUTED, style="italic")
ax.text(50, 6, "Choose by size of screen, power needed, and how far it must travel — the stages never change.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_ch5_fig1_shapes.png")

# ---------------- Figure 5.2: the size spectrum ----------------
fig = plt.figure(figsize=(9.6, 5.6), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The size spectrum — from a hidden chip to a national lab", ha="center",
        va="center", fontsize=15, fontweight="bold", color=INK)
# horizontal ladder
ax.add_patch(FancyBboxPatch((4, 46), 92, 10,
             boxstyle="round,pad=0.4,rounding_size=1.6",
             linewidth=0, facecolor="#E8E3D8"))
stops = [
    ("EMBEDDED", "hidden inside\none machine", 4, TEAL),
    ("PHONE", "pocket\ncomputer", 27, TEAL),
    ("DESKTOP", "desk\ncomputer", 50, TEAL),
    ("SERVER", "serves many\nusers at once", 72, ORANGE),
    ("SUPER-\nCOMPUTER", "science at\nnational scale", 90, ORANGE),
]
for label, sub, x, color in stops:
    ax.plot([x + 4], [51], marker="o", markersize=10, color=color)
    ax.text(x + 4, 62, label, ha="center", va="bottom", fontsize=11.5,
            fontweight="bold", color=color)
    ax.text(x + 4, 40, sub, ha="center", va="top", fontsize=10, color=MUTED)
ax.annotate("", xy=(94, 51), xytext=(8, 51),
            arrowprops=dict(arrowstyle="-|>", color=MUTED, lw=1.6))
ax.text(50, 30, "bigger - more switches, more power, more distance from your pocket",
        ha="center", va="center", fontsize=11, color=MUTED)
ax.text(50, 18, "Every stop runs the same four stages and the same literal clerk.\nWhat changes is size, speed, and who it serves.",
        ha="center", va="center", fontsize=12, color=INK)
ax.text(50, 6, "A phone is not a small desktop - it is a full computer shaped for a pocket.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_ch5_fig2_spectrum.png")

with open(os.path.join(OUT, "lit1_ch5_figs.json"), "w") as f:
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
