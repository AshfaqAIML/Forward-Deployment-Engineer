#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 5 figures — 'Copying, Moving,
Renaming and Deleting Files'. WM-1 house style. Figures:
  fig1  Copy versus move, drawn: the same file in two places (copy)
        against the one file at a new address (move) — with the
        multi-select and the both-ends confirmation marked.
  fig2  The delete journey: delete -> the bin (the recovery room) ->
        restore / empty -> truly gone — with the safe-removal rule for
        the USB stick and the copy-before-experiments rule.
Arithmetic in scripts/lit1_m4_math_check.py (act counts)."""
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

# ---------------- Figure 1: copy versus move ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "Copy versus move — the one distinction every safe act depends on",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# copy panel
box(ax, 3, 50, 46, 34, border=TEAL, fill="#DDF0ED")
ax.text(26, 78.5, "COPY — the file, twice", ha="center", va="center",
        fontsize=10.5, fontweight="bold", color=INK)
ax.text(26, 73.5, "the original stays; a perfect duplicate appears", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(26, 70.5, "at the address you chose. Two parcels now —", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(26, 67.5, "and the copy is frozen at its moment (it will", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(26, 64.5, "not follow later edits — which is what backups are).", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(26, 58, "used for: backups, sending, experimenting safely", ha="center", va="center",
        fontsize=8.4, color=MUTED)
ax.text(26, 53.5, "keys: Ctrl+C then Ctrl+V (copy, paste)", ha="center", va="center",
        fontsize=8.4, color=MUTED)

# move panel
box(ax, 51, 50, 46, 34, border=ORANGE, fill="#FDE8DF")
ax.text(74, 78.5, "MOVE — the file, once, elsewhere", ha="center", va="center",
        fontsize=10.5, fontweight="bold", color=INK)
ax.text(74, 73.5, "the same parcel at a new address: the origin's", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(74, 70.5, "list shrinks, the destination's grows — one file,", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(74, 67.5, "no versions born, the both-ends confirmation", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(74, 64.5, "performed until the hands trust it.", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(74, 58, "used for: filing, gathering, reorganising", ha="center", va="center",
        fontsize=8.4, color=MUTED)
ax.text(74, 53.5, "keys: Ctrl+X then Ctrl+V (cut, paste) — or drag", ha="center", va="center",
        fontsize=8.4, color=MUTED)

# multi-select strip
box(ax, 3, 32, 94, 13, border=TEAL, fill=WHITE)
ax.text(50, 41, "THE MULTI-SELECT — the kind-drag's engine (Chapter 3's gather, at speed):",
        ha="center", va="center", fontsize=9.8, fontweight="bold", color=INK)
ax.text(50, 36.5, "click the first file · shift-click the last (a whole run selects) · Ctrl-click the stragglers ·",
        ha="center", va="center", fontsize=9.2, color=INK)
ax.text(50, 33.5, "Ctrl+A selects everything in the folder (carefully) — then one drag moves the whole family.",
        ha="center", va="center", fontsize=9.2, color=MUTED)

# undo
box(ax, 6, 10, 88, 16, border=INK, fill=WHITE)
ax.text(50, 21.5, "UNDO — the household's one-step regret: Ctrl+Z takes back the last act (a move, a rename, a delete",
        ha="center", va="center", fontsize=9.6, fontweight="bold", color=INK)
ax.text(50, 17.5, "to the bin) — use it the moment the mistake is seen, and do not rely on it as a strategy:",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 13.5, "undo remembers one step on some households, a few on others — the bin and the copies are the real safety net (Chapter 7).",
        ha="center", va="center", fontsize=8.8, color=MUTED)
save(fig, "lit1_m4_ch5_fig1_copymove.png")

# ---------------- Figure 2: the delete journey ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The delete journey — the bin is a recovery room, not a graveyard",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# the journey
steps = [("1", "DELETE", "the file leaves the folder —\nand lands in the bin", TEAL, 6),
         ("2", "THE BIN", "the recovery room: the file\nwaits, whole and restorable", TEAL, 30),
         ("3", "RESTORE", "right-click, Restore —\nthe parcel walks home", TEAL, 54),
         ("4", "EMPTY", "the bin emptied —\nthe parcel is truly gone", RED, 78)]
for n, t, s, c, x in steps:
    box(ax, x, 56, 17, 22, border=c, fill="#DDF0ED" if c == TEAL else "#FDE8DF")
    ax.text(x + 8.5, 72, n, ha="center", va="center", fontsize=13, fontweight="bold", color=c)
    ax.text(x + 8.5, 66.5, t, ha="center", va="center", fontsize=10, fontweight="bold", color=INK)
    ax.text(x + 8.5, 61, s, ha="center", va="center", fontsize=7.8, color=MUTED)
    if x < 78:
        ax.add_patch(FancyArrowPatch((x + 17.5, 67), (x + 23.5, 67), arrowstyle="-|>",
                     mutation_scale=13, linewidth=2.0, color=MUTED))
ax.text(50, 50, "the bin's honest limits: it holds what was deleted from THIS keeper's folders (a stick's delete may skip it),",
        ha="center", va="center", fontsize=9.0, color=MUTED)
ax.text(50, 46.5, "and it empties on schedule or by hand — the recovery room is temporary, the copies (Chapter 7) are permanent.",
        ha="center", va="center", fontsize=9.0, color=MUTED)

# the rules
box(ax, 4, 22, 45, 20, border=TEAL, fill=WHITE)
ax.text(26.5, 37.5, "THE SAFE-HANDLING RULES", ha="center", va="center",
        fontsize=9.8, fontweight="bold", color=TEAL)
ax.text(26.5, 32.5, "copy before experimenting: the risky act runs", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26.5, 29.5, "on the copy; the original never leaves the shelf", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26.5, 26, "rename, don't re-create (one parcel, better label;", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26.5, 23, "two versions of one letter is a mystery born)", ha="center", va="center",
        fontsize=8.6, color=MUTED)

box(ax, 51, 22, 45, 20, border=ORANGE, fill=WHITE)
ax.text(73.5, 37.5, "STICKS AND SAFE REMOVAL", ha="center", va="center",
        fontsize=9.8, fontweight="bold", color=ORANGE)
ax.text(73.5, 32.5, "the copy to the stick finishes when the stick is", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(73.5, 29.5, "ejected SAFELY (the tray icon, 'eject') — pulling it", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(73.5, 26, "mid-write is how copies die. Module 2 Chapter 6's", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(73.5, 23, "safe-removal lesson, applied to the fleet.", ha="center", va="center",
        fontsize=8.6, color=MUTED)

ax.text(50, 13, "The chapter's rule of acts: one act, one intent, both ends confirmed —",
        ha="center", va="center", fontsize=10.2, color=INK, fontweight="bold")
ax.text(50, 8.5, "and when the act is delete, the bin is trusted — but the copies (Chapter 7) are what make even the bin's failure survivable.",
        ha="center", va="center", fontsize=9.4, color=MUTED)
save(fig, "lit1_m4_ch5_fig2_delete.png")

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
