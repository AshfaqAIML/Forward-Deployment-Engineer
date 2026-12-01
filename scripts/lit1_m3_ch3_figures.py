#!/usr/bin/env python3
"""Course 1 (lit1) Module 3 Chapter 3 figures — 'What Is an Operating
System?'. WM-1 house style. Figures:
  fig1  The manager's day: wake (boot steps) -> the working day
        (share, deliver, guard) -> sleep; one manager, all day.
  fig2  The catalogue as a tree: the keeper's index drawn as shelves,
        and a file's path read as an address from the root down.
Arithmetic in scripts/lit1_m3_math_check.py (slices qualitative)."""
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

def box(ax, x, y, w, h, title, sub="", border=TEAL, fill=WHITE,
        title_color=INK, sub_color=MUTED, title_size=13, sub_size=10):
    ax.add_patch(FancyBboxPatch(
        (x, y), w, h, boxstyle="round,pad=0.55,rounding_size=2.0",
        linewidth=2.2, edgecolor=border, facecolor=fill, mutation_aspect=1))
    if sub:
        ax.text(x + w / 2, y + h * 0.66, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)
        ax.text(x + w / 2, y + h * 0.26, sub, ha="center", va="center",
                fontsize=sub_size, color=sub_color)
    else:
        ax.text(x + w / 2, y + h / 2, title, ha="center", va="center",
                fontsize=title_size, fontweight="bold", color=title_color)

# ---------------- Figure 1: the manager's day ----------------
fig = plt.figure(figsize=(9.6, 5.7), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The manager's day — one operating system, from wake to sleep",
        ha="center", va="center", fontsize=14.5, fontweight="bold", color=INK)

# morning: the boot
box(ax, 3, 36, 27, 46, "", "", border=ORANGE, fill="#FDE8DF")
ax.text(16.5, 77, "WAKE — the boot", ha="center", va="center",
        fontsize=11.5, fontweight="bold", color=ORANGE)
for i, (t, s) in enumerate([
    ("1  Self-check", "every part reports ready"),
    ("2  Copy itself", "the OS moves keeper -> desk"),
    ("3  Greet the parts", "through each driver"),
    ("4  Draw the face", "the sign-on screen appears"),
    ("5  Open the desk", "guests may now be seated"),
]):
    y = 69 - i * 8
    ax.text(16.5, y, t, ha="center", va="center", fontsize=9.3, fontweight="bold", color=INK)
    ax.text(16.5, y - 3.1, s, ha="center", va="center", fontsize=8.2, color=MUTED)

# the working day
box(ax, 33, 36, 34, 46, "", "", border=TEAL, fill="#DDF0ED")
ax.text(50, 77, "THE WORKING DAY", ha="center", va="center",
        fontsize=11.5, fontweight="bold", color=TEAL)
for i, (t, s) in enumerate([
    ("SHARE", "the worker's time, sliced;\nthe desk, handed out"),
    ("DELIVER", "the front desk: files, screen,\nnetwork, sound, time"),
    ("GUARD", "the gates watched; guests\npoliced; the lock screen kept"),
]):
    y = 64 - i * 13
    box(ax, 36, y - 5.5, 28, 11.5, t, s, border=TEAL, fill=WHITE, title_size=10, sub_size=8.3)

# sleep
box(ax, 70, 36, 27, 46, "", "", border=INK, fill="#E8E8E4")
ax.text(83.5, 77, "SLEEP — the close", ha="center", va="center",
        fontsize=11.5, fontweight="bold", color=INK)
for i, (t, s) in enumerate([
    ("Guests to bed", "running apps closed or parked"),
    ("Everything saved", "the catalogue written back"),
    ("Parts powered down", "the house goes dark"),
    ("A light sleep", "the pocket's wake: no full boot"),
]):
    y = 68 - i * 9
    ax.text(83.5, y, t, ha="center", va="center", fontsize=9.3, fontweight="bold", color=INK)
    ax.text(83.5, y - 3.2, s, ha="center", va="center", fontsize=8.2, color=MUTED)

ax.add_patch(FancyArrowPatch((30.5, 59), (32.5, 59), arrowstyle="-|>",
             mutation_scale=16, linewidth=2.4, color=MUTED))
ax.add_patch(FancyArrowPatch((67.5, 59), (69.5, 59), arrowstyle="-|>",
             mutation_scale=16, linewidth=2.4, color=MUTED))
ax.text(50, 27, "One manager, one machine, all day, every day: it wakes first, sleeps last,",
        ha="center", va="center", fontsize=11.5, color=INK, fontweight="bold")
ax.text(50, 22, "and between the two it shares, delivers, and guards — the five duties of Chapter 2,",
        ha="center", va="center", fontsize=11, color=MUTED)
ax.text(50, 17.5, "each now examined in full.",
        ha="center", va="center", fontsize=11, color=MUTED)
ax.text(50, 10, "The boot's order matters: household first, guests later — the layers picture in motion.",
        ha="center", va="center", fontsize=9.5, color=MUTED, style="italic")
save(fig, "lit1_m3_ch3_fig1_day.png")

# ---------------- Figure 2: the catalogue as a tree ----------------
fig = plt.figure(figsize=(9.6, 5.9), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The catalogue, drawn — folders as shelves, a path as an address",
        ha="center", va="center", fontsize=14.5, fontweight="bold", color=INK)

box(ax, 34, 78, 32, 10, "THE KEEPER", "the drive — and its index, kept by the OS",
    border=INK, title_size=11, sub_size=8.5)
# level 1 shelves
lvl1 = [("Documents", 8), ("Pictures", 38), ("Music", 68)]
for t, x in lvl1:
    box(ax, x, 57, 24, 10, t, "a shelf", border=TEAL, fill="#DDF0ED", title_size=10, sub_size=8)
ax.add_patch(FancyArrowPatch((50, 77.5), (20, 67.5), arrowstyle="-", linewidth=1.6, color=MUTED))
ax.add_patch(FancyArrowPatch((50, 77.5), (50, 67.5), arrowstyle="-", linewidth=1.6, color=MUTED))
ax.add_patch(FancyArrowPatch((50, 77.5), (80, 67.5), arrowstyle="-", linewidth=1.6, color=MUTED))
# level 2 inside Documents
box(ax, 3, 36, 22, 10, "Family", "a shelf inside\na shelf", border=TEAL, fill="#DDF0ED",
    title_size=10, sub_size=8)
ax.add_patch(FancyArrowPatch((20, 56.5), (14, 46.5), arrowstyle="-", linewidth=1.6, color=MUTED))
box(ax, 3, 15, 22, 10, "2026", "dated shelves\nfind things", border=TEAL, fill="#DDF0ED",
    title_size=10, sub_size=8)
ax.add_patch(FancyArrowPatch((14, 35.5), (14, 25.5), arrowstyle="-", linewidth=1.6, color=MUTED))
box(ax, 3, 3, 22, 9, "holiday-card.png", "a FILE — the thing\nitself, with an address",
    border=ORANGE, fill="#FDE8DF", title_size=9.5, sub_size=8)
ax.add_patch(FancyArrowPatch((14, 14.5), (14, 12.5), arrowstyle="-|>",
             mutation_scale=12, linewidth=1.6, color=MUTED))

# the path as address (right side)
ax.text(63, 57, "The file's address —", ha="left", va="center",
         fontsize=11, fontweight="bold", color=INK)
for i, seg in enumerate(["Documents", "Family", "2026", "holiday-card.png"]):
    y = 49 - i * 7.5
    ax.add_patch(FancyBboxPatch((63, y - 2.6), 29, 5.6,
                 boxstyle="round,pad=0.4,rounding_size=1.2",
                 linewidth=1.6, edgecolor=TEAL if i < 3 else ORANGE,
                 facecolor="#DDF0ED" if i < 3 else "#FDE8DF"))
    ax.text(64.5, y, ("shelf:  " if i < 3 else "file:      ") + seg,
            ha="left", va="center", fontsize=9.5,
            fontweight="bold", color=INK)
ax.text(63, 14, "Read aloud as a sentence: 'Documents, then Family,",
        ha="left", va="center", fontsize=9.5, color=MUTED, style="italic")
ax.text(63, 10.5, "then 2026, then the file holiday-card.'",
        ha="left", va="center", fontsize=9.5, color=MUTED, style="italic")
ax.text(50, -1, "The tree is the OS's own index of the keeper — drawn for your eyes. The search box reads the same index.",
        ha="center", va="center", fontsize=10, color=MUTED, style="italic")
save(fig, "lit1_m3_ch3_fig2_tree.png")

with open(os.path.join(OUT, "lit1_m3_ch3_figs.json"), "w") as f:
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
