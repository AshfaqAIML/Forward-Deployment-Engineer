#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 7 figures — 'Backups and File
Recovery'. WM-1 house style. Figures:
  fig1  The 3-2-1 rule, drawn whole: the keeper (copy one), the second
        media (copy two), the off-site (copy three) — with what to back
        up (the family's side of the line) and the tested restore.
  fig2  The backup ritual and the recovery: the weekly two minutes, the
        monthly drive, the quarterly tested restore — and the recovery
        ladder (the bin, the copies, the calm).
Arithmetic in scripts/lit1_m4_math_check.py (3-2-1 recap; rhythms)."""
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

def box(ax, x, y, w, h, border=TEAL, fill=WHITE, lw=2.2):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.5,rounding_size=1.2",
                 linewidth=lw, edgecolor=border, facecolor=fill, mutation_aspect=1))

# ---------------- Figure 1: the 3-2-1 rule, drawn whole ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The 3-2-1 rule, drawn whole — three copies, two kinds of media, one off-site",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

copies = [
    ("COPY ONE", "the keeper", "the laptop's own folders —\nthe working originals (Chapter 3's tree)", TEAL, "#DDF0ED", 3),
    ("COPY TWO", "the second media", "the external drive or USB stick —\na different keeper in a different room", ORANGE, "#FDE8DF", 35),
    ("COPY THREE", "the off-site", "the vault — an online copy on somebody\nelse's keeper (the next module teaches it)", INK, "#E8E8E4", 67),
]
for t, s, d, c, fl, x in copies:
    box(ax, x, 46, 30, 30, border=c, fill=fl)
    ax.text(x + 15, 70, t, ha="center", va="center", fontsize=10, fontweight="bold", color=INK)
    ax.text(x + 15, 64.5, s, ha="center", va="center", fontsize=9.6, fontweight="bold", color=c)
    ax.text(x + 15, 56, d, ha="center", va="center", fontsize=8.2, color=MUTED)

ax.text(50, 41, "2 KINDS OF MEDIA: the keeper's drive + the external drive (different hardware, different fates)",
        ha="center", va="center", fontsize=9.6, color=INK, fontweight="bold")
ax.text(50, 37, "1 OFF-SITE: the vault (or a drive kept at a relative's) — the fire and the flood take the house, not the copies",
        ha="center", va="center", fontsize=9.6, color=INK, fontweight="bold")

# what to back up
box(ax, 4, 18, 45, 15, border=TEAL, fill=WHITE)
ax.text(26.5, 29, "WHAT TO BACK UP: the family's side of the line", ha="center", va="center",
        fontsize=9.6, fontweight="bold", color=TEAL)
ax.text(26.5, 24.5, "the documents, the photographs, the records —", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26.5, 21.5, "the unique parcels (Chapter 1's census, item by item).", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26.5, 18.5 - 3, "never the program's files (reinstallable — Module 3).", ha="center", va="center",
        fontsize=8.6, color=MUTED)

box(ax, 51, 18, 45, 15, border=ORANGE, fill=WHITE)
ax.text(73.5, 29, "THE PROOF: a backup is not a backup", ha="center", va="center",
        fontsize=9.6, fontweight="bold", color=ORANGE)
ax.text(73.5, 24.5, "until a restore has been tested — one file pulled", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(73.5, 21.5, "from each copy, opened, and confirmed whole.", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(73.5, 15.5, "the drill: quarterly, with the hour.", ha="center", va="center",
        fontsize=8.6, color=MUTED)

ax.text(50, 12, "The rule's arithmetic: the drive that dies takes ONE copy — the household's files survive on the other two.",
        ha="center", va="center", fontsize=10.0, color=INK, fontweight="bold")
ax.text(50, 7.5, "and no single failure — the drive, the stick, the account, the house — can take more than one.",
        ha="center", va="center", fontsize=9.4, color=MUTED)
save(fig, "lit1_m4_ch7_fig1_321.png")

# ---------------- Figure 2: the ritual and the recovery ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The ritual and the recovery — small coins, paid weekly; the ladder, climbed calmly",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# the rhythms
box(ax, 3, 56, 45, 28, border=TEAL, fill="#DDF0ED")
ax.text(25.5, 78.5, "THE RHYTHMS", ha="center", va="center", fontsize=10, fontweight="bold", color=INK)
ax.text(25.5, 72.5, "WEEKLY (two minutes): the new files copied", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(25.5, 69.5, "to the second media (the stick or the drive)", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(25.5, 64.5, "MONTHLY: the whole tree's copy refreshed", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(25.5, 61.5, "QUARTERLY (with the hour): the tested restore", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(25.5, 57.5, "— one file pulled from each copy, opened, confirmed", ha="center", va="center",
        fontsize=8.2, color=MUTED)

# the recovery ladder
box(ax, 52, 56, 45, 28, border=ORANGE, fill="#FDE8DF")
ax.text(74.5, 78.5, "THE RECOVERY LADDER (calm first)", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(74.5, 72.5, "1. THE BIN — the delete regretted this week:", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(74.5, 69.5, "   restore (Chapter 5's recovery room)", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(74.5, 65.5, "2. THE SECOND MEDIA — the keeper died:", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(74.5, 62.5, "   the drive's copy, restored to the new keeper", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(74.5, 58.5, "3. THE COPIES — everything else:", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(74.5, 55.5, "   the vault's shelf — the craft's last layer", ha="center", va="center",
        fontsize=8.8, color=INK)

# the close panel
box(ax, 4, 30, 92, 20, border=INK, fill=WHITE)
ax.text(50, 45.5, "THE MODULE'S CLOSE — the keeper's craft, whole:", ha="center", va="center",
        fontsize=10.0, fontweight="bold", color=INK)
ax.text(50, 40.5, "the file known (Ch1) · the tree built (Ch2-3) · the labels crafted (Ch4) · the acts learned (Ch5) ·",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 37, "the addresses read (Ch6) · the copies guaranteed (this chapter) — 'nothing I save is ever lost', kept.",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 33, "and the next module takes the family online — where the roads deliver new parcels weekly into this tree.",
        ha="center", va="center", fontsize=8.8, color=MUTED)

ax.text(50, 21, "The family's sentence, earned across seven chapters:",
        ha="center", va="center", fontsize=10.0, color=INK, fontweight="bold")
ax.text(50, 16.5, "the family's files are the only copies in the world — and now they are not the ONLY copies.",
        ha="center", va="center", fontsize=10.4, color=TEAL, fontweight="bold")
ax.text(50, 9.5, "The course continues: the next module teaches going online (the roads, the window, the judgement, the",
        ha="center", va="center", fontsize=9.0, color=MUTED)
ax.text(50, 5.5, "writing, the keeping) — and the safety module closes the course with the full professional kit.",
        ha="center", va="center", fontsize=9.0, color=MUTED)
save(fig, "lit1_m4_ch7_fig2_ritual.png")

with open(os.path.join(OUT, "lit1_m4_ch7_figs.json"), "w") as f:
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
