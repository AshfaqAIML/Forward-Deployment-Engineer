#!/usr/bin/env python3
"""Course 1 (lit1) Module 6 Chapter 1 figures — 'Creating Strong
Passwords'. WM-1 house style. Figures:
  fig1  The keys and the locks: the weak key vs the four-word
        passphrase — length beats cleverness, the arithmetic shown.
  fig2  The key ring: the password manager, one key per door, the
        recovery answers invented and stored.
Arithmetic in scripts/lit1_m6_math_check.py (combinations)."""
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

# ---------------- Figure 1: the keys and the locks ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The keys and the locks — length beats cleverness, and the arithmetic says why",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# weak key panel
box(ax, 4, 52, 45, 30, border=RED, fill="#FDE8DF")
ax.text(26.5, 76.5, "THE WEAK KEY", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=RED)
ax.text(26.5, 70.5, "Password123", ha="center", va="center", fontsize=12,
        fontweight="bold", color=INK, family="monospace")
ax.text(26.5, 65, "guessable: it is IN the dictionary of tried keys", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26.5, 61.5, "(the birthday, the pet's name, the '123' — all tried first)", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26.5, 56.5, "13 characters, yet weak: LENGTH is not the only", ha="center", va="center",
        fontsize=8.4, color=MUTED)
ax.text(26.5, 53.5, "matter — the key must be UNEXPECTED", ha="center", va="center",
        fontsize=8.4, color=MUTED)

# passphrase panel
box(ax, 51, 52, 45, 30, border=TEAL, fill="#DDF0ED")
ax.text(73.5, 76.5, "THE PASSPHRASE", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=TEAL)
ax.text(73.5, 70.5, "copper-lantern-harbour-mitten", ha="center", va="center", fontsize=11,
        fontweight="bold", color=INK, family="monospace")
ax.text(73.5, 65, "four random words: long AND unexpected", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(73.5, 61.5, "sayable, typeable, memorable — and enormous inside", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(73.5, 56.5, "4 words from a 1,000-word list: 1,000^4 =", ha="center", va="center",
        fontsize=8.4, color=MUTED)
ax.text(73.5, 53.5, "1,000,000,000,000 combinations (a thousand billion)", ha="center", va="center",
        fontsize=8.4, fontweight="bold", color=TEAL)

# the uniqueness strip
box(ax, 4, 30, 92, 16, border=ORANGE, fill="#FDE8DF")
ax.text(50, 41.5, "ONE DOOR, ONE KEY — the reuse domino", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(50, 36.5, "the same key on six doors: ONE leaked key opens ALL SIX. The unique key: one leaked door stays one door.",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 32.5, "the domino is the reused key's whole danger — and the manager (below) makes unique keys effortless.",
        ha="center", va="center", fontsize=8.8, color=MUTED)

# the manager strip
box(ax, 6, 8, 88, 18, border=TEAL, fill=WHITE)
ax.text(50, 21.5, "THE KEY RING — the password manager", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=TEAL)
ax.text(50, 17, "one strong master passphrase guards the ring; the manager invents and remembers a unique key per door.",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 13, "the family memorises ONE sentence; the manager keeps the dozens. The recovery answers are invented (not true)",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 9.5, "and stored IN the ring — the true answers are public (the town knows the family's first school).",
        ha="center", va="center", fontsize=8.6, color=MUTED)
save(fig, "lit1_m6_ch1_fig1_keys.png")

# ---------------- Figure 2: the key ring ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The key ring, drawn — one master sentence, dozens of unique keys, the ring guarded",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# the manager box
box(ax, 8, 56, 84, 22, border=TEAL, fill="#DDF0ED")
ax.text(50, 72.5, "THE PASSWORD MANAGER (the ring)", ha="center", va="center",
        fontsize=10.5, fontweight="bold", color=INK)
ax.text(50, 67, "master passphrase: 'copper lanterns harbour seven mittens' — the ONE sentence the family memorises",
        ha="center", va="center", fontsize=8.8, color=INK, fontweight="bold")
ax.text(50, 62.5, "inside: a unique, machine-invented key per door — unreadable to humans, unguessable by design",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 58.5, "the ring is itself backed up (its export, printed — Module 4 Ch7's copies, for the login)", ha="center",
        va="center", fontsize=8.2, color=MUTED)

# the doors on the ring
doors = [("the mail", 10), ("the bank", 32), ("the school", 54), ("the vault", 76)]
for t, x in doors:
    box(ax, x, 38, 19, 12, border=TEAL, fill=WHITE)
    ax.text(x + 9.5, 46, t, ha="center", va="center", fontsize=9.2, fontweight="bold", color=INK)
    ax.text(x + 9.5, 41.5, "unique key,\ninvented by the ring", ha="center", va="center",
            fontsize=7.6, color=MUTED)
    ax.add_patch(FancyArrowPatch((x + 9.5, 55.5), (x + 9.5, 50.5), arrowstyle="-|>",
                 mutation_scale=10, linewidth=1.6, color=TEAL))
ax.text(50, 33, "every door its own key — the domino cut: one leaked door stays one door",
        ha="center", va="center", fontsize=9.4, color=INK, fontweight="bold")

# the habits
box(ax, 6, 8, 88, 20, border=INK, fill=WHITE)
ax.text(50, 23.5, "THE HABITS, FOUR", ha="center", va="center", fontsize=10, fontweight="bold", color=INK)
ax.text(50, 19, "1) never share a key (not by mail, not by chat — the roads read everything eventually);",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 15.5, "2) change a key on SUSPICION (the breach notice — verified by bookmark first);",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 12, "3) the recovery answers INVENTED ('first school': 'green-teapot-1974') and stored in the ring;",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 8.5, "4) the master passphrase is the family's ONE memorised sentence — written nowhere, said often.",
        ha="center", va="center", fontsize=8.8, color=MUTED)
save(fig, "lit1_m6_ch1_fig2_ring.png")

with open(os.path.join(OUT, "lit1_m6_ch1_figs.json"), "w") as f:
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
