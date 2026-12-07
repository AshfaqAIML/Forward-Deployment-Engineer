#!/usr/bin/env python3
"""Course 1 (lit1) Module 3 Chapter 5 figures — 'Installing, Updating
and Removing Applications'. WM-1 house style. Figures:
  fig1  The guest's life-cycle: install -> use -> update -> remove,
        drawn as a circle with the discipline checkpoints marked
        (the checks before install; the official channel for updates;
        the proper removal at the desk).
  fig2  The install ceremony, drawn: the wrong door (a strange site's
        'free download', crossed out) against the right doors (the
        official store / the maker's site), and the household's
        behind-the-scenes work (copy to keeper, register, draw icon).
Arithmetic in scripts/lit1_m3_math_check.py (keeper space 46-2=44)."""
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
RED = "#C0392B"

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

# ---------------- Figure 1: the guest's life-cycle ----------------
fig = plt.figure(figsize=(9.6, 5.9), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 95, "The guest's life-cycle — and the three discipline checkpoints",
        ha="center", va="center", fontsize=14.5, fontweight="bold", color=INK)

box(ax, 3, 14, 28, 17, "INSTALL", "the ceremony: fetch from\nthe right door, the household\nseats the guest", border=TEAL,
    fill="#DDF0ED", title_size=12, sub_size=9)
box(ax, 36, 40, 28, 17, "USE", "the guest serves its job;\nyour data lives on the keeper\nthroughout", border=TEAL,
    fill="#DDF0ED", title_size=12, sub_size=9)
box(ax, 69, 14, 28, 17, "UPDATE", "the mends, in order:\nhousehold first, guests after,\nofficial channel only", border=ORANGE,
    fill="#FDE8DF", title_size=12, sub_size=9)
box(ax, 36, -12, 28, 17, "REMOVE", "the proper ceremony at the\nsettings' list — the bundle\nleaves, your data stays", border=INK,
    fill="#E8E8E4", title_size=12, sub_size=9)

for a, b in [((31, 30), (36, 48)), ((64, 50), (76, 32)), ((76, 14), (64, -3)), ((36, -3), (31, 15))]:
    ax.add_patch(FancyArrowPatch(a, b, arrowstyle="-|>",
                 mutation_scale=18, linewidth=2.6, color=MUTED))

# checkpoints
box(ax, 2, 36, 22, 12, "CHECK 1", "before install: source,\nlicence, household, room", border=ORANGE,
    fill=WHITE, title_size=9.5, sub_size=8)
ax.add_patch(FancyArrowPatch((14, 35), (14, 31.5), arrowstyle="-|>",
             mutation_scale=13, linewidth=1.8, color=ORANGE))
box(ax, 76, -13, 22, 12, "CHECK 2", "updates: official\nchannel, restart honestly", border=ORANGE,
    fill=WHITE, title_size=9.5, sub_size=8)
ax.add_patch(FancyArrowPatch((87, -1), (87, 2), arrowstyle="-|>",
             mutation_scale=13, linewidth=1.8, color=ORANGE))
box(ax, 2, -13, 22, 12, "CHECK 3", "removal: at the desk,\nnever by deleting folders", border=ORANGE,
    fill=WHITE, title_size=9.5, sub_size=8)
ax.add_patch(FancyArrowPatch((14, -1), (14, 2), arrowstyle="-|>",
             mutation_scale=13, linewidth=1.8, color=ORANGE))

ax.text(50, 68, "One circle, three checkpoints — the craft that travels whole to every household:",
        ha="center", va="center", fontsize=11.5, color=INK, fontweight="bold")
ax.text(50, 62.5, "the checks and ceremonies are the same on Windows, Linux, and the phones in your pockets;",
        ha="center", va="center", fontsize=10.5, color=MUTED)
ax.text(50, 57, "only the buttons are local.",
        ha="center", va="center", fontsize=10.5, color=MUTED)
ax.text(50, 83, "And the circle turns: space freed by removal is room for the next guest.",
        ha="center", va="center", fontsize=10, color=MUTED, style="italic")
save(fig, "lit1_m3_ch5_fig1_lifecycle.png")

# ---------------- Figure 2: the install ceremony, drawn ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "The install ceremony — right doors, wrong doors, and the household's own work",
        ha="center", va="center", fontsize=13.8, fontweight="bold", color=INK)

# wrong door
box(ax, 4, 62, 26, 22, "", "", border=RED, fill="#FBEAEA")
ax.text(17, 78, "THE WRONG DOOR", ha="center", va="center", fontsize=10.5, fontweight="bold", color=RED)
ax.text(17, 70.5, "a strange site's\n'free download',\nan urgent FIX-NOW —", ha="center", va="center",
        fontsize=8.8, color=MUTED)
ax.text(17, 65, "the oldest trick there is", ha="center", va="center", fontsize=8.8, color=MUTED, style="italic")
ax.plot([7, 27], [61, 85], linewidth=3, color=RED)
ax.plot([7, 27], [85, 61], linewidth=3, color=RED)

# right doors
box(ax, 36, 62, 27, 22, "THE RIGHT DOORS", "the household's own store,\nor the maker's own site\n(typed by name)", border=TEAL,
    fill="#DDF0ED", title_size=10.5, sub_size=9)
box(ax, 69, 62, 27, 22, "THE CHECKS", "official source; licence read;\nhousehold matched;\nroom on the keeper", border=ORANGE,
    fill="#FDE8DF", title_size=10.5, sub_size=9)
ax.add_patch(FancyArrowPatch((31, 73), (35.5, 73), arrowstyle="-|>",
             mutation_scale=15, linewidth=2.2, color=MUTED))
ax.add_patch(FancyArrowPatch((63.5, 73), (68.5, 73), arrowstyle="-|>",
             mutation_scale=15, linewidth=2.2, color=MUTED))

# household's work
ax.text(50, 51, "the household's own work, behind the ceremony:", ha="center", va="center",
        fontsize=11, fontweight="bold", color=INK)
steps = [("1", "COPY", "the bundle is copied onto the keeper's program shelves"),
         ("2", "REGISTER", "the guest is entered in the household's catalogue"),
         ("3", "DRAW", "the icon appears — a handle to call the guest by"),
         ("4", "THE PAUSE", "the admin question: the owner's blessing, read first")]
for i, (n, t, s) in enumerate(steps):
    x = 4 + i * 24
    box(ax, x, 24, 22, 20, "", "", border=TEAL if i < 3 else ORANGE,
        fill=WHITE if i < 3 else "#FDE8DF")
    ax.text(x + 11, 39.5, n, ha="center", va="center", fontsize=15, fontweight="bold",
            color=TEAL if i < 3 else ORANGE)
    ax.text(x + 11, 34, t, ha="center", va="center", fontsize=10.5, fontweight="bold", color=INK)
    ax.text(x + 11, 28.5, s, ha="center", va="center", fontsize=8.3, color=MUTED)

ax.text(50, 14, "You fetch from the right door; the household seats the guest — and the first run may ask politely",
        ha="center", va="center", fontsize=10.5, color=INK, fontweight="bold")
ax.text(50, 9, "for permissions (camera, files): read each ask, grant what the job needs, refuse what it does not.",
        ha="center", va="center", fontsize=10.5, color=MUTED)
ax.text(50, 3, "The receipt to keep: where it came from, which licence, what date — one line in the household's notebook.",
        ha="center", va="center", fontsize=9.5, color=MUTED, style="italic")
save(fig, "lit1_m3_ch5_fig2_ceremony.png")

with open(os.path.join(OUT, "lit1_m3_ch5_figs.json"), "w") as f:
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
