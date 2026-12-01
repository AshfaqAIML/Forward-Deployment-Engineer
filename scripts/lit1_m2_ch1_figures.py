#!/usr/bin/env python3
"""Course 1 (lit1) Module 2 Chapter 1 figures — 'What Is Computer Hardware?'
WM-1 house style. Figures:
  m2_fig1  The hardware map: four stage categories (input, processing,
           output, storage) with example devices in each.
  m2_fig2  Inside vs outside: the internal parts and the peripherals.
No invented hardware statistics; categories and examples only."""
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

# ---------------- Figure 2.1.1: the hardware map ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "The hardware map — every part serves one of the four stages",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
quads = [
    ("INPUT HARDWARE", "carries information in", ["keyboard", "mouse / trackpad", "microphone", "camera", "scanner", "touchscreen"], TEAL, 51),
    ("PROCESSING HARDWARE", "does the work", ["processor (CPU)", "memory (RAM)", "motherboard", "graphics card"], ORANGE, 51),
    ("OUTPUT HARDWARE", "carries results out", ["screen (monitor)", "speakers", "printer", "headphones"], TEAL, 7),
    ("STORAGE HARDWARE", "keeps files safe", ["hard disk drive (HDD)", "solid state drive (SSD)", "USB stick", "memory card"], ORANGE, 7),
]
for title, sub, items, color, ytop in quads:
    x = 2 if ytop > 50 else 51
    y = ytop - 42
    box(ax, x, y, 47, 40, "", "", border=color)
    ax.add_patch(FancyBboxPatch((x + 1.6, y + 31.4), 43.8, 7.4,
                 boxstyle="round,pad=0.3,rounding_size=1.4",
                 linewidth=0, facecolor=color))
    ax.text(x + 23.5, y + 35.1, title, ha="center", va="center", fontsize=12,
            fontweight="bold", color=WHITE)
    ax.text(x + 23.5, y + 28.2, sub, ha="center", va="center", fontsize=10,
            color=MUTED)
    for i, item in enumerate(items[:5]):
        ax.text(x + 4.5, y + 22.5 - i * 5.2, chr(0x2022) + "  " + item,
                ha="left", va="center", fontsize=10.5, color=INK)
ax.text(50, 2.5, "Sort any part by asking: which of the four stages does it serve?",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_m2_ch1_fig1_map.png")

# ---------------- Figure 2.1.2: inside vs outside ----------------
fig = plt.figure(figsize=(9.6, 5.6), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "Inside and outside — internal parts and peripherals",
        ha="center", va="center", fontsize=15, fontweight="bold", color=INK)
# the case
ax.add_patch(FancyBboxPatch((8, 18), 38, 66,
             boxstyle="round,pad=0.6,rounding_size=2.4",
             linewidth=2.6, edgecolor=INK, facecolor=WHITE))
ax.text(27, 77, "THE CASE — inside", ha="center", va="center", fontsize=12.5,
        fontweight="bold", color=INK)
for i, item in enumerate(["motherboard — the foundation board",
                          "processor (CPU) — the worker",
                          "memory (RAM) — the desk",
                          "drive (HDD or SSD) — the cabinet",
                          "power supply — the battery of the wall",
                          "cooling fan — keeps it all calm"]):
    ax.text(12, 68 - i * 8.2, chr(0x2022) + "  " + item, ha="left", va="center",
            fontsize=10.5, color=INK)
# peripherals
ax.add_patch(FancyBboxPatch((54, 18), 38, 66,
             boxstyle="round,pad=0.6,rounding_size=2.4",
             linewidth=2.6, edgecolor=TEAL, facecolor=WHITE))
ax.text(73, 77, "PERIPHERALS — outside", ha="center", va="center", fontsize=12.5,
        fontweight="bold", color=TEAL)
for i, item in enumerate(["screen — shows the results",
                          "keyboard — carries your words in",
                          "mouse — carries your clicks in",
                          "printer — puts results on paper",
                          "speakers — carry sound out",
                          "USB stick — a portable cabinet drawer"]):
    ax.text(58, 68 - i * 8.2, chr(0x2022) + "  " + item, ha="left", va="center",
            fontsize=10.5, color=INK)
ax.text(50, 8, "A peripheral can be unplugged and the computer still runs; an internal part cannot.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_m2_ch1_fig2_inside.png")

with open(os.path.join(OUT, "lit1_m2_ch1_figs.json"), "w") as f:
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
