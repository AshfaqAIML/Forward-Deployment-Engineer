#!/usr/bin/env python3
"""Course 1 (lit1) Module 2 Chapter 3 figures — 'Understanding RAM and
Memory'. WM-1 house style. Figures:
  fig1  The desk and the cabinet: where work lives vs where files live.
  fig2  The crowded desk: programs competing for desk space, with the
        juggling toll.
Arithmetic verified in scripts/lit1_m2_math_check.py (RAM budgets)."""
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
LINE = "#D5D0C8"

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
        ax.text(x + w / 2, y + h * 0.65, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)
        ax.text(x + w / 2, y + h * 0.28, sub, ha="center", va="center",
                fontsize=sub_size, color=sub_color)
    else:
        ax.text(x + w / 2, y + h / 2, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)

# ---------------- Figure 1: the desk and the cabinet ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "Two kinds of keeping — the desk and the cabinet",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
# desk
box(ax, 4, 30, 44, 52, "", "", border=TEAL)
ax.text(26, 76, "MEMORY (RAM) — the desk", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=TEAL)
for i, item in enumerate(["holds work in progress",
                          "fast — reached at beat speed",
                          "temporary — cleared at power-off",
                          "size: a handful of GB"]):
    ax.text(9, 66 - i * 8, chr(0x2022) + "  " + item, ha="left",
            va="center", fontsize=10.5, color=INK)
# cabinet
box(ax, 52, 30, 44, 52, "", "", border=ORANGE)
ax.text(74, 76, "STORAGE — the cabinet", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=ORANGE)
for i, item in enumerate(["holds files: photos, songs, documents",
                          "slower — walked to at task speed",
                          "permanent — safe at power-off",
                          "size: hundreds of GB to TB"]):
    ax.text(57, 66 - i * 8, chr(0x2022) + "  " + item, ha="left",
            va="center", fontsize=10.5, color=INK)
# arrows
ax.add_patch(FancyArrowPatch((26, 28.5), (74, 28.5), arrowstyle="-|>",
             mutation_scale=18, linewidth=2.2, color=MUTED))
ax.text(50, 22, "SAVE: work walks from desk to cabinet", ha="center",
        va="center", fontsize=10.5, color=MUTED)
ax.add_patch(FancyArrowPatch((74, 16), (26, 16), arrowstyle="-|>",
             mutation_scale=18, linewidth=2.2, color=MUTED))
ax.text(50, 9.5, "OPEN: files walk from cabinet to desk to be worked on",
        ha="center", va="center", fontsize=10.5, color=MUTED)
save(fig, "lit1_m2_ch3_fig1_desk.png")

# ---------------- Figure 2: the crowded desk ----------------
fig = plt.figure(figsize=(9.6, 5.8), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The crowded desk — and the juggling toll",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
# 4 GB desk
box(ax, 4, 46, 44, 40, "", "", border=ORANGE)
ax.text(26, 80, "A 4 GB DESK", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=ORANGE)
ax.text(26, 73, "50 tabs x ~100 MB = 5,000 MB needed", ha="center",
        va="center", fontsize=9.5, color=MUTED)
box(ax, 9, 56, 34, 11, "work fits... barely", "", border=ORANGE,
    fill="#F8E3D9", title_size=10.5)
box(ax, 9, 50, 34, 5, "1,000 MB too much — juggling begins", "",
    border=ORANGE, fill="#F8E3D9", title_size=9)
# 8 GB desk
box(ax, 52, 46, 44, 40, "", "", border=TEAL)
ax.text(74, 80, "AN 8 GB DESK", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=TEAL)
ax.text(74, 73, "same 50 tabs: 3,000 MB to spare", ha="center",
        va="center", fontsize=9.5, color=MUTED)
box(ax, 57, 56, 34, 11, "work fits, with room", "", border=TEAL,
    fill="#DDF0ED", title_size=10.5)
box(ax, 57, 50, 34, 5, "no juggling — the clerk keeps working", "",
    border=TEAL, fill="#DDF0ED", title_size=9)
ax.text(50, 34, "When the desk overflows, the manager juggles: pieces of work are set aside and fetched back.",
        ha="center", va="center", fontsize=11, color=INK)
ax.text(50, 24, "Juggling is work about work — it produces nothing, and it is what 'slow' feels like.",
        ha="center", va="center", fontsize=11, color=INK)
ax.text(50, 12, "The fix is free: close what you are not using. The upgrade is cheap: a broader desk.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_m2_ch3_fig2_crowded.png")

with open(os.path.join(OUT, "lit1_m2_ch3_figs.json"), "w") as f:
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
