#!/usr/bin/env python3
"""Course 1 (lit1) Chapter 1 textbook figures — WM-1 house style (pale fills,
saturated borders, cream page background), matching the Round-13 curriculum
figure look. English-only labels; every label is explained in the chapter text.
Figures:
  fig1_1  The four stages: input -> processing -> output, storage below.
  fig1_2  Hardware vs software: the two halves (card + chips).
  fig1_3  The operating system as manager: four layers, wishes down, results up.
Writes PNGs to scripts/assets/ plus a size manifest JSON for the docx builder.
"""
import json
import os

import matplotlib.font_manager as fm
fm.fontManager.addfont('/usr/share/fonts/truetype/chinese/NotoSansSC-Regular.ttf')
fm.fontManager.addfont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyArrowPatch, FancyBboxPatch

plt.rcParams['font.sans-serif'] = ['Noto Sans SC', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

TEAL = "#15857A"       # WM-1 primary
ORANGE = "#FF6A3B"     # WM-1 accent
INK = "#1A2B32"
MUTED = "#6B7480"
CREAM = "#F4F1E9"      # page background
WHITE = "#FFFFFF"
LINE = "#D5D0C8"

OUT = "/home/z/my-project/scripts/assets"
os.makedirs(OUT, exist_ok=True)
manifest = {}

def new_fig(w, h):
    fig = plt.figure(figsize=(w, h), dpi=160, constrained_layout=True,
                     facecolor=CREAM)
    ax = fig.add_subplot(111)
    ax.set_facecolor(CREAM)
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 100)
    ax.set_axis_off()
    return fig, ax

def box(ax, x, y, w, h, title, sub="", border=TEAL, fill=WHITE,
        title_color=INK, sub_color=MUTED, title_size=15, sub_size=11.5):
    ax.add_patch(FancyBboxPatch(
        (x, y), w, h,
        boxstyle="round,pad=0.6,rounding_size=2.2",
        linewidth=2.4, edgecolor=border, facecolor=fill, mutation_aspect=1))
    if sub:
        ax.text(x + w / 2, y + h * 0.63, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)
        ax.text(x + w / 2, y + h * 0.28, sub, ha="center", va="center",
                fontsize=sub_size, color=sub_color)
    else:
        ax.text(x + w / 2, y + h / 2, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)

def arrow(ax, x1, y1, x2, y2, color=TEAL, label="", lw=2.6, lab_dy=2.4,
          lab_size=10.5, lab_ha="center"):
    ax.add_patch(FancyArrowPatch(
        (x1, y1), (x2, y2), arrowstyle="-|>", mutation_scale=20,
        linewidth=lw, color=color, shrinkA=2, shrinkB=2))
    if label:
        ax.text((x1 + x2) / 2, (y1 + y2) / 2 + lab_dy, label, ha=lab_ha,
                va="bottom", fontsize=lab_size, color=MUTED)

def save(fig, name):
    path = os.path.join(OUT, name)
    fig.savefig(path, facecolor=CREAM)
    plt.close(fig)
    from PIL import Image
    w, h = Image.open(path).size
    manifest[name] = [w, h]
    print(f"{name}: {w}x{h}px")

# ---------------- Figure 1.1: the four stages ----------------
fig, ax = new_fig(9.6, 5.9)
box(ax, 2, 58, 26, 26, "INPUT", "keyboard, mouse,\ntrackpad")
box(ax, 37, 58, 26, 26, "PROCESSING", "the processor\n(the CPU)")
box(ax, 72, 58, 26, 26, "OUTPUT", "screen, printer,\nspeakers")
box(ax, 37, 12, 26, 26, "STORAGE", "the drive\n(the filing cabinet)",
    border=ORANGE)
arrow(ax, 28.6, 71, 36.4, 71, label="the information\ntravels in", lab_dy=1.8)
arrow(ax, 63.6, 71, 71.4, 71, label="the answer\ncomes out", lab_dy=1.8)
arrow(ax, 50, 57.4, 50, 38.9, color=ORANGE, label="remember\n(save)", lab_dy=0.6)
arrow(ax, 56.5, 38.6, 56.5, 57.1, color=ORANGE, label="recall\n(load)",
      lab_dy=0.6, lab_ha="left")
ax.text(50, 3.5, "The same trip happens for every key you press.",
        ha="center", va="center", fontsize=11.5, color=MUTED, style="italic")
save(fig, "lit1_ch1_fig1_stages.png")

# ---------------- Figure 1.2: hardware vs software ----------------
fig, ax = new_fig(9.6, 6.2)
def half(x, header, header_fill, header_color, chips):
    ax.add_patch(FancyBboxPatch(
        (x, 16), 46, 76, boxstyle="round,pad=0.6,rounding_size=2.2",
        linewidth=2.4, edgecolor=TEAL, facecolor=WHITE))
    ax.add_patch(FancyBboxPatch(
        (x + 1.6, 78), 42.8, 11.5, boxstyle="round,pad=0.4,rounding_size=1.8",
        linewidth=0, edgecolor="none", facecolor=header_fill))
    ax.text(x + 23, 83.8, header, ha="center", va="center", fontsize=14.5,
            fontweight="bold", color=header_color)
    for i, chip in enumerate(chips):
        cx = x + 2.6 + (i % 2) * 21.6
        cy = 68.5 - (i // 2) * 13.5
        ax.add_patch(FancyBboxPatch(
            (cx, cy), 19.6, 10, boxstyle="round,pad=0.4,rounding_size=1.6",
            linewidth=1.4, edgecolor=LINE, facecolor=CREAM))
        ax.text(cx + 9.8, cy + 5, chip, ha="center", va="center",
                fontsize=11.5, color=INK)
half(2.5, "HARDWARE", TEAL, WHITE,
     ["Screen", "Keyboard", "Mouse or trackpad", "Processor (CPU)",
      "Memory (RAM)", "Storage (drive)"])
half(51.5, "SOFTWARE", ORANGE, WHITE,
     ["Operating system", "Browser", "Email app", "Music player",
      "Games", "Photo editor"])
ax.text(50, 8.5, "They need each other: software gives the orders, hardware follows them.",
        ha="center", va="center", fontsize=12, color=MUTED, style="italic")
save(fig, "lit1_ch1_fig2_halves.png")

# ---------------- Figure 1.3: the operating system as manager ----------------
fig, ax = new_fig(9.6, 6.2)
bands = [
    (78, "YOU", "the user — clicks, taps, types", WHITE, INK, MUTED, "#9AA3AC"),
    (58, "APPLICATIONS", "the programs you use: browser · email · game",
     WHITE, INK, MUTED, TEAL),
    (38, "OPERATING SYSTEM", "the manager — hands out desk space and filing permits",
     TEAL, WHITE, "#E8F2F0", TEAL),
    (18, "HARDWARE", "processor · memory · storage · screen",
     WHITE, INK, MUTED, ORANGE),
]
for y, title, sub, fill, tc, sc, border in bands:
    box(ax, 20, y, 60, 16, title, sub, border=border, fill=fill,
        title_color=tc, sub_color=sc, title_size=14.5, sub_size=11)
for y1 in (78, 58, 38):
    arrow(ax, 13.5, y1 + 1.5, 13.5, y1 - 2.5, color=MUTED, lw=2.0)
for y1 in (38, 58, 78):
    arrow(ax, 86.5, y1 - 1.5, 86.5, y1 + 2.5, color=MUTED, lw=2.0)
ax.text(8.5, 58, "your wishes\ntravel down", ha="center", va="center",
        fontsize=11, color=MUTED, rotation=90)
ax.text(92, 58, "results\ntravel up", ha="center", va="center",
        fontsize=11, color=MUTED, rotation=270)
save(fig, "lit1_ch1_fig3_manager.png")

with open(os.path.join(OUT, "lit1_ch1_figs.json"), "w") as f:
    json.dump(manifest, f)
print("manifest:", manifest)

# ---------------- PIL non-blank verification ----------------
for name in manifest:
    p = os.path.join(OUT, name)
    from PIL import Image
    im = Image.open(p).convert("L")
    h = im.histogram()
    nonwhite = 1 - h[255] / sum(h)
    dark = sum(h[:200]) / sum(h)
    print(f"{name}: size={im.size} non-white={nonwhite:.3f} dark-content={dark:.3f}")
    assert nonwhite > 0.5 and dark > 0.02, f"{name} looks blank!"
print("ALL FIGURES VERIFIED ✓")
