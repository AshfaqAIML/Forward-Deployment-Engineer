#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 5 figures — 'Cloud Storage and
Working Together Online'. WM-1 house style. Figures:
  fig1  The vault and sync, honestly: the family's machines and the
        cloud's shelf (someone else's computer), sync's arrows both
        ways, the delete-sync sharp edge named, and the 3-2-1 note
        (the cloud is ONE of three copies).
  fig2  The permission doors and the time machine: view / comment /
        edit drawn as the three doors they are, 'anyone with the link'
        as the unlocked gate, and version history as the timeline with
        the restore arrow.
Arithmetic in scripts/lit1_m4_math_check.py (doors=3; 3-2-1 recap)."""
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

# ---------------- Figure 1: the vault and sync, honestly ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The vault and the sync, drawn — the same file, on every machine, kept by somebody else's computer",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# the family's machines
box1 = FancyBboxPatch((4, 46), 24, 26, boxstyle="round,pad=0.5,rounding_size=1.5",
                      linewidth=2.2, edgecolor=TEAL, facecolor="#DDF0ED")
ax.add_patch(box1)
ax.text(16, 66, "THE LAPTOP", ha="center", va="center", fontsize=10.5, fontweight="bold", color=INK)
ax.text(16, 60, "your copy, on the keeper", ha="center", va="center", fontsize=8.6, color=MUTED)
ax.text(16, 56.5, "(Module 1's filing cabinet)", ha="center", va="center", fontsize=8.6, color=MUTED)
ax.text(16, 51, "edit here -> sync copies it", ha="center", va="center", fontsize=8.6, color=TEAL)

box2 = FancyBboxPatch((4, 14), 24, 26, boxstyle="round,pad=0.5,rounding_size=1.5",
                      linewidth=2.2, edgecolor=TEAL, facecolor="#DDF0ED")
ax.add_patch(box2)
ax.text(16, 34, "THE PHONE", ha="center", va="center", fontsize=10.5, fontweight="bold", color=INK)
ax.text(16, 28, "the same file, arrived", ha="center", va="center", fontsize=8.6, color=MUTED)
ax.text(16, 24.5, "by sync, on its own", ha="center", va="center", fontsize=8.6, color=MUTED)
ax.text(16, 19, "edit here -> sync copies it", ha="center", va="center", fontsize=8.6, color=TEAL)

# the vault
vault = FancyBboxPatch((58, 30), 38, 40, boxstyle="round,pad=0.5,rounding_size=1.5",
                       linewidth=2.4, edgecolor=ORANGE, facecolor="#FDE8DF")
ax.add_patch(vault)
ax.text(77, 63, "THE VAULT (the cloud)", ha="center", va="center",
        fontsize=11, fontweight="bold", color=INK)
ax.text(77, 57.5, "a server — somebody else's computer,", ha="center", va="center",
        fontsize=8.8, color=MUTED)
ax.text(77, 54, "keeping your files on ITS keeper", ha="center", va="center",
        fontsize=8.8, color=MUTED)
ax.text(77, 47, "you prove who you are (the account),", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(77, 43.5, "the way you prove who you are at the bank", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.add_patch(FancyBboxPatch((63, 33), 28, 7, boxstyle="round,pad=0.3,rounding_size=0.8",
             linewidth=1.8, edgecolor=ORANGE, facecolor=WHITE))
ax.text(77, 36.5, "your files' shelf — still yours, kept elsewhere",
        ha="center", va="center", fontsize=8.6, color=INK)

# sync arrows
ax.add_patch(FancyArrowPatch((28.5, 59), (57.5, 55), arrowstyle="-|>",
             mutation_scale=14, linewidth=2.2, color=TEAL, connectionstyle="arc3,rad=0.08"))
ax.text(43, 62.5, "upload — copy to the vault", ha="center", va="center",
        fontsize=8.8, color=TEAL, fontweight="bold")
ax.add_patch(FancyArrowPatch((57.5, 44), (28.5, 26), arrowstyle="-|>",
             mutation_scale=14, linewidth=2.2, color=TEAL, connectionstyle="arc3,rad=0.08"))
ax.text(43, 30.5, "download — copy from the vault", ha="center", va="center",
        fontsize=8.8, color=TEAL, fontweight="bold")
ax.text(43, 47.5, "SYNC: the quiet copying that keeps every copy identical",
        ha="center", va="center", fontsize=9.6, color=INK, fontweight="bold")

# the sharp edge
ax.add_patch(FancyBboxPatch((4, 2), 92, 10, boxstyle="round,pad=0.4,rounding_size=1.2",
             linewidth=2.2, edgecolor=ORANGE, facecolor=WHITE))
ax.text(50, 8.6, "THE SHARP EDGE, NAMED BEFORE IT BITES: sync deletes as well as saves —",
        ha="center", va="center", fontsize=9.8, fontweight="bold", color=INK)
ax.text(50, 4.8, "delete the file on the laptop and it vanishes from the phone and the vault too (usually with a grace period in the trash).",
        ha="center", va="center", fontsize=9.0, color=MUTED)
save(fig, "lit1_m4_ch5_fig1_vault.png")

# ---------------- Figure 2: the permission doors and the time machine ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The three doors, and the time machine — sharing set deliberately, mistakes made recoverable",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

doors = [
    ("VIEW", TEAL, "can read, cannot change",
     "the landlord's key: sees the flat,", "touches nothing — for news and notice"),
    ("COMMENT", ORANGE, "can talk, cannot rewrite",
     "sticky notes on the walls: feedback", "anchored to your sentences"),
    ("EDIT", INK, "can change the work itself",
     "the flatmate's key: trusted, chosen,", "and given to co-authors — not to everyone"),
]
x = 3
for title, color, cap, like1, like2 in doors:
    ax.add_patch(FancyBboxPatch((x, 56), 29, 26, boxstyle="round,pad=0.5,rounding_size=1.5",
                 linewidth=2.4, edgecolor=color, facecolor=WHITE))
    ax.add_patch(FancyBboxPatch((x + 10.5, 62), 8, 14, boxstyle="round,pad=0.3,rounding_size=1.0",
                 linewidth=2.0, edgecolor=color, facecolor=CREAM))
    ax.text(x + 14.5, 69, title, ha="center", va="center", fontsize=10.5,
            fontweight="bold", color=color)
    ax.text(x + 14.5, 57.5, cap, ha="center", va="center", fontsize=8.0, color=MUTED)
    ax.text(x + 14.5, 50.0, like1, ha="center", va="center", fontsize=7.6, color=MUTED)
    ax.text(x + 14.5, 46.5, like2, ha="center", va="center", fontsize=7.6, color=MUTED)
    x += 32.5

ax.text(50, 92.5, "the shared notebook in the flat: everyone may write (edit), some add sticky notes (comment),",
        ha="center", va="center", fontsize=9.0, color=MUTED, style="italic")
ax.text(50, 89.0, "the landlord may only read (view) — pick the door by the person, not by the speed",
        ha="center", va="center", fontsize=9.0, color=MUTED, style="italic")

# anyone with the link
ax.add_patch(FancyBboxPatch((3, 30), 44, 12, boxstyle="round,pad=0.4,rounding_size=1.2",
             linewidth=2.2, edgecolor=ORANGE, facecolor="#FDE8DF"))
ax.text(25, 38.0, "'ANYONE WITH THE LINK' — a door with no lock:", ha="center", va="center",
        fontsize=9.4, fontweight="bold", color=INK)
ax.text(25, 34.0, "whoever the link reaches may open it; links leak by forwarding,",
        ha="center", va="center", fontsize=8.4, color=MUTED)
ax.text(25, 31.2, "so it is for public things and announced moments — chosen, never default",
        ha="center", va="center", fontsize=8.4, color=MUTED)

# version history
ax.add_patch(FancyBboxPatch((51, 30), 46, 12, boxstyle="round,pad=0.4,rounding_size=1.2",
             linewidth=2.2, edgecolor=TEAL, facecolor="#DDF0ED"))
ax.text(74, 38.0, "VERSION HISTORY — the time machine:", ha="center", va="center",
        fontsize=9.4, fontweight="bold", color=INK)
ax.text(74, 34.0, "the document's earlier states, saved automatically;",
        ha="center", va="center", fontsize=8.4, color=MUTED)
ax.text(74, 31.2, "a broken paragraph walks back to yesterday's version, intact",
        ha="center", va="center", fontsize=8.4, color=MUTED)

# the timeline
ax.add_patch(FancyBboxPatch((3, 8), 94, 16, boxstyle="round,pad=0.4,rounding_size=1.2",
             linewidth=1.8, edgecolor=MUTED, facecolor=WHITE))
ax.text(50, 20.5, "THE DOCUMENT'S TIMELINE, DRAWN:", ha="center", va="center",
        fontsize=9.0, fontweight="bold", color=INK)
points = [("Mon", "first draft"), ("Tue", "comments in"), ("Wed", "suggestions taken"),
          ("Thu", "para deleted by accident"), ("Fri", "RESTORED from Tuesday")]
px = 12
labels = []
for d, note in points:
    labels.append((d, note))
for i, (d, note) in enumerate(labels):
    cx = 14 + i * 18
    ax.add_patch(FancyBboxPatch((cx - 5, 12), 10, 5, boxstyle="round,pad=0.2,rounding_size=0.6",
                 linewidth=1.6, edgecolor=TEAL if i < 4 else ORANGE, facecolor=CREAM))
    ax.text(cx, 14.5, d, ha="center", va="center", fontsize=8.2, fontweight="bold", color=INK)
    ax.text(cx, 10.0, note, ha="center", va="center", fontsize=7.4, color=MUTED)
    if i < 4:
        ax.add_patch(FancyArrowPatch((cx + 5.3, 14.5), (cx + 12.7, 14.5), arrowstyle="-|>",
                     mutation_scale=11, linewidth=1.6, color=MUTED))
ax.add_patch(FancyArrowPatch((80, 11.5), (50, 11.5), arrowstyle="-|>",
             mutation_scale=12, linewidth=2.0, color=ORANGE, linestyle="--"))
ax.text(65, 8.6, "the restore arrow: Friday walks back to Tuesday's version, and nothing is lost",
        ha="center", va="center", fontsize=8.6, color=ORANGE, fontweight="bold")

ax.text(50, 3.5, "The doors and the machine, together: share by the person and the job; break anything, and walk it back.",
        ha="center", va="center", fontsize=9.8, color=INK, fontweight="bold")
save(fig, "lit1_m4_ch5_fig2_doors.png")

with open(os.path.join(OUT, "lit1_m4_ch5_figs.json"), "w") as f:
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
