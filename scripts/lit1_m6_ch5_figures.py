#!/usr/bin/env python3
"""Course 1 (lit1) Module 6 Chapter 5 figures — 'Safe Software
Installation and Updates'. WM-1 house style. Figures:
  fig1  The official doors vs the fake download button: the page's five
        buttons, one real — the store's door walked.
  fig2  The patch cycle: why updates matter (the walls mended), the
        auto-update setting, and the sources' trust map.
Arithmetic in scripts/lit1_m6_math_check.py (buttons, versions)."""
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

# ---------------- Figure 1: the doors and the buttons ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The doors and the buttons — five say 'download', one is the real door",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# the fake page
box(ax, 4, 46, 92, 36, border=INK, fill=WHITE)
ax.text(50, 76.5, "a 'free photo editor' page, as the web draws it", ha="center", va="center",
        fontsize=9.6, fontweight="bold", color=INK)
btns = [("DOWNLOAD NOW", 8), ("START DOWNLOAD", 26), ("Download Here", 44),
        ("FREE DOWNLOAD", 62), ("download (small, grey, plain)", 80)]
for i, (t, x) in enumerate(btns):
    real = (i == 4)
    box(ax, x, 58, 17.5, 10, border=TEAL if real else RED,
        fill="#DDF0ED" if real else "#FDE8DF", lw=2.6 if real else 1.6)
    ax.text(x + 8.75, 63, t, ha="center", va="center", fontsize=6.6,
            fontweight="bold" if real else False, color=INK if real else RED)
ax.text(50, 53, "four loud doors are ADVERTISEMENTS for strangers' guests; the real door is the quiet one —",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 49.5, "and the honest page's true button links to the store or the maker's own site, never to a 'runner'.",
        ha="center", va="center", fontsize=8.8, color=MUTED)

# the official doors
box(ax, 6, 24, 88, 18, border=TEAL, fill="#DDF0ED")
ax.text(50, 37.5, "THE OFFICIAL DOORS, RANKED", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=INK)
ax.text(50, 33, "1) the STORE (the household's app store — curated, signed, the updates automatic);",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 29.5, "2) the MAKER'S OWN SITE (the guest's author — the download page, read whole);",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 26, "3) nothing else. 'Free' is not the trap — the UNKNOWN SOURCE is.",
        ha="center", va="center", fontsize=9.0, color=TEAL, fontweight="bold")

box(ax, 6, 6, 88, 14, border=ORANGE, fill="#FDE8DF")
ax.text(50, 15.5, "AT INSTALL: the checkboxes read (the bundles bring friends — unticked), the permissions asked",
        ha="center", va="center", fontsize=9.2, fontweight="bold", color=INK)
ax.text(50, 11.5, "(the least the guest needs — the torch asking for contacts is a refusal),",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 8.5, "and the install's ceremony is Module 3 Chapter 5's, grown: the official doors, walked.",
        ha="center", va="center", fontsize=8.8, color=MUTED)
save(fig, "lit1_m6_ch5_fig1_buttons.png")

# ---------------- Figure 2: the patch cycle ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The patch cycle — the walls mended before the weather arrives",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

cycle = [
    ("1. THE HOLE", "a flaw is found in a guest's wall", "(the maker learns it first)", MUTED, 4),
    ("2. THE PATCH", "the maker mends it and ships", "the update — the wall rebuilt", TEAL, 35.5),
    ("3. THE INSTALL", "the household's machines take", "the patch (auto-update: on)", TEAL, 67),
]
for t, l1, l2, c, x in cycle:
    box(ax, x, 56, 29, 22, border=c, fill=WHITE)
    ax.text(x + 14.5, 71, t, ha="center", va="center", fontsize=9.8, fontweight="bold", color=c)
    ax.text(x + 14.5, 64, l1, ha="center", va="center", fontsize=8.4, color=INK)
    ax.text(x + 14.5, 59.5, l2, ha="center", va="center", fontsize=8.4, color=MUTED)
    if x < 67:
        ax.add_patch(FancyArrowPatch((x + 29.5, 67), (x + 35, 67), arrowstyle="-|>",
                     mutation_scale=12, linewidth=2.0, color=MUTED))
ax.text(50, 49.5, "the flaw the patch closes is PUBLIC the moment it ships — the un-patched machine",
        ha="center", va="center", fontsize=9.6, color=RED, fontweight="bold")
ax.text(50, 45.5, "is the house with the known-open door, and the doors' addresses are printed in the news.",
        ha="center", va="center", fontsize=9.6, color=RED, fontweight="bold")

box(ax, 6, 24, 88, 16, border=TEAL, fill="#DDF0ED")
ax.text(50, 35.5, "THE SETTING, ONCE: auto-updates ON for the system and the guests (the browser, the office, the reader),",
        ha="center", va="center", fontsize=9.4, fontweight="bold", color=INK)
ax.text(50, 31.5, "the restarts timed (the household's quiet hour), the version checked when a review of the guests is due",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 27.5, "(2.4.2 is mended where 2.4.1 was open — the number IS the patch's receipt).",
        ha="center", va="center", fontsize=9.0, color=MUTED)

box(ax, 6, 6, 88, 14, border=INK, fill=WHITE)
ax.text(50, 15.5, "THE AUDIT, QUARTERLY (with the hour): the guests listed, the sources named (store or maker?),",
        ha="center", va="center", fontsize=9.6, fontweight="bold", color=INK)
ax.text(50, 11.5, "the updates confirmed on, the strangers' guests uninstalled (Module 3 Ch5's data question, revisited:)",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 8, "the guest's files are not the guest's luggage — the family's stay, the guest goes).",
        ha="center", va="center", fontsize=8.8, color=MUTED)
save(fig, "lit1_m6_ch5_fig2_patches.png")

with open(os.path.join(OUT, "lit1_m6_ch5_figs.json"), "w") as f:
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
