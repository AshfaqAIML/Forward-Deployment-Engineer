#!/usr/bin/env python3
"""Course 1 (lit1) Module 3 Chapter 4 figures — 'How Windows and Linux
Work'. WM-1 house style. Figures:
  fig1  Two households on one foundation: the Windows house (company
        hotel, teal) and the Linux house (community hostel, plum),
        same five duty rooms, different furniture — standing on the
        same hardware strip.
  fig2  One file, two addresses: the same picture file on the Windows
        catalogue (lettered drives, C:) and on the Linux catalogue
        (one root, /home), read side by side.
Arithmetic in scripts/lit1_m3_math_check.py (1991 -> 35 years in 2026)."""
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
PLUM = "#7B4B94"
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

# ---------------- Figure 1: two households, one foundation ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "Two households, one foundation — the same machine can host either",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# the two houses
box(ax, 6, 42, 40, 44, "", "", border=TEAL, fill="#DDF0ED")
ax.text(26, 81, "THE WINDOWS HOUSE", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=TEAL)
ax.text(26, 76.5, "a company's hotel — made by Microsoft,\narrives inside most new PCs, one familiar face",
        ha="center", va="center", fontsize=8.8, color=MUTED)
box(ax, 54, 42, 40, 44, "", "", border=PLUM, fill="#EBDDF2")
ax.text(74, 81, "THE LINUX HOUSE", ha="center", va="center",
        fontsize=12.5, fontweight="bold", color=PLUM)
ax.text(74, 76.5, "a community's hostel — begun in 1991,\nrecipe published, furnished by distributions",
        ha="center", va="center", fontsize=8.8, color=MUTED)

rooms_l = [("WAKE", "its own boot,\nits own face"), ("SHARE", "the worker sliced,\nthe desk handed out"),
           ("CATALOGUE", "drives by letter:\nC: and friends"), ("GUARD", "a built-in guard,\n'are you sure?' prompts"),
           ("DELIVER", "the front desk,\nwide app shelf")]
rooms_r = [("WAKE", "its own boot,\nits own face"), ("SHARE", "the worker sliced,\nthe desk handed out"),
           ("CATALOGUE", "one tree from the\nroot: /home"), ("GUARD", "the owner is separate:\nchanges ask for the key"),
           ("DELIVER", "the front desk,\npackage stores")]
for i, ((tl, sl), (tr, sr)) in enumerate(zip(rooms_l, rooms_r)):
    y = 66 - i * 8.6
    box(ax, 9.5, y - 3.6, 12.5, 8.4, tl, "", border=TEAL, fill=WHITE, title_size=8.6)
    ax.text(26, y + 1.2, tl, ha="center", va="center", fontsize=8.8, fontweight="bold", color=INK)
    ax.text(40, y + 1.2, sl, ha="left", va="center", fontsize=7.8, color=MUTED)
    ax.text(58, y + 1.2, tr, ha="center", va="center", fontsize=8.8, fontweight="bold", color=INK)
    ax.text(71, y + 1.2, sr, ha="left", va="center", fontsize=7.8, color=MUTED)

ax.add_patch(FancyArrowPatch((46.5, 64), (53.5, 64), arrowstyle="-|>",
             mutation_scale=15, linewidth=2.0, color=MUTED))
ax.text(50, 68, "same five duties,\ndifferent furniture", ha="center", va="center",
        fontsize=8.5, color=MUTED, style="italic")

# shared hardware
box(ax, 6, 26, 88, 10, "THE SAME HARDWARE — Module 2's machine: worker, desk, keeper, parts",
    border=INK, fill="#E8E8E4", title_size=10.5)
ax.text(50, 19.5, "The machine does not care which household it hosts: the OS is software (Chapter 1's touch test),",
        ha="center", va="center", fontsize=10, color=INK, fontweight="bold")
ax.text(50, 14.5, "so one computer can run Windows, or Linux, or (with room and care) both.",
        ha="center", va="center", fontsize=10, color=MUTED)
ax.text(50, 7.5, "Honest comparing: no 'best household' — only fit: who uses it, what jobs, which apps must live there, who supports it.",
        ha="center", va="center", fontsize=9.5, color=MUTED, style="italic")
save(fig, "lit1_m3_ch4_fig1_houses.png")

# ---------------- Figure 2: one file, two addresses ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "One file, two addresses — the same picture on two households",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# Windows side
box(ax, 4, 22, 44, 60, "", "", border=TEAL, fill="#DDF0ED")
ax.text(26, 76, "THE WINDOWS CATALOGUE", ha="center", va="center",
        fontsize=11, fontweight="bold", color=TEAL)
ax.text(26, 71.5, "shelves named by letters — C: is the first",
        ha="center", va="center", fontsize=8.5, color=MUTED)
wsteps = [("C:", "the keeper, given a letter"),
          ("Users", "each person's shelves"),
          ("family", "one person's shelves"),
          ("Pictures", "the household's picture shelf"),
          ("holiday.png", "the file, at the end")]
for i, (t, s) in enumerate(wsteps):
    y = 63 - i * 8.4
    ax.add_patch(FancyBboxPatch((9, y - 3.2), 34, 6.6,
                 boxstyle="round,pad=0.4,rounding_size=1.2", linewidth=1.7,
                 edgecolor=TEAL if i < 4 else ORANGE,
                 facecolor=WHITE if i < 4 else "#FDE8DF"))
    ax.text(11, y, t, ha="left", va="center", fontsize=9.3, fontweight="bold", color=INK)
    ax.text(41.5, y, s, ha="right", va="center", fontsize=7.8, color=MUTED)
ax.text(26, 15, "C: \\ Users \\ family \\ Pictures \\ holiday.png",
        ha="center", va="center", fontsize=9.6, fontweight="bold", color=INK)
ax.text(26, 10.5, "backslashes lean back — the accent mark",
        ha="center", va="center", fontsize=8.2, color=MUTED, style="italic")

# Linux side
box(ax, 52, 22, 44, 60, "", "", border=PLUM, fill="#EBDDF2")
ax.text(74, 76, "THE LINUX CATALOGUE", ha="center", va="center",
        fontsize=11, fontweight="bold", color=PLUM)
ax.text(74, 71.5, "one tree from the root — no letters, one beginning",
        ha="center", va="center", fontsize=8.5, color=MUTED)
lsteps = [("/", "the root: the tree's one beginning"),
          ("home", "each person's shelves"),
          ("family", "one person's shelves"),
          ("Pictures", "the household's picture shelf"),
          ("holiday.png", "the file, at the end")]
for i, (t, s) in enumerate(lsteps):
    y = 63 - i * 8.4
    ax.add_patch(FancyBboxPatch((57, y - 3.2), 34, 6.6,
                 boxstyle="round,pad=0.4,rounding_size=1.2", linewidth=1.7,
                 edgecolor=PLUM if i < 4 else ORANGE,
                 facecolor=WHITE if i < 4 else "#FDE8DF"))
    ax.text(59, y, t, ha="left", va="center", fontsize=9.3, fontweight="bold", color=INK)
    ax.text(89.5, y, s, ha="right", va="center", fontsize=7.8, color=MUTED)
ax.text(74, 15, "/ home / family / Pictures / holiday.png",
        ha="center", va="center", fontsize=9.6, fontweight="bold", color=INK)
ax.text(74, 10.5, "slashes lean forward — the other accent",
        ha="center", va="center", fontsize=8.2, color=MUTED, style="italic")

ax.text(50, 5, "Same tree, same shelves, same file — two accents of one address. Read either aloud as a sentence and it walks the same.",
        ha="center", va="center", fontsize=10.5, color=INK, fontweight="bold")
save(fig, "lit1_m3_ch4_fig2_addresses.png")

with open(os.path.join(OUT, "lit1_m3_ch4_figs.json"), "w") as f:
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
