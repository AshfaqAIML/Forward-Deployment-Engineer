#!/usr/bin/env python3
"""Course 1 (lit1) Module 6 Chapter 2 figures — 'Understanding Two-Factor
Authentication'. WM-1 house style. Figures:
  fig1  The two locks: something you know + something you have — the
        code app's six digits and the 30-second clock.
  fig2  The 2FA ladder: the methods (app code, SMS, security key) and
        the backup codes (the spare key, printed and stored).
Arithmetic in scripts/lit1_m6_math_check.py (code space, windows)."""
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

# ---------------- Figure 1: the two locks ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The two locks — something you know, and something you have",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

# lock one
box(ax, 4, 54, 45, 26, border=TEAL, fill="#DDF0ED")
ax.text(26.5, 74.5, "LOCK ONE — what you KNOW", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=INK)
ax.text(26.5, 68.5, "the passphrase (Chapter 6's craft)", ha="center", va="center",
        fontsize=9.0, color=INK)
ax.text(26.5, 63, "stolen by leak, guess, or phishing —", ha="center", va="center",
        fontsize=8.6, color=MUTED)
ax.text(26.5, 59.5, "one lock alone opens the whole door", ha="center", va="center",
        fontsize=8.6, color=MUTED)

# lock two
box(ax, 51, 54, 45, 26, border=ORANGE, fill="#FDE8DF")
ax.text(73.5, 74.5, "LOCK TWO — what you HAVE", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=ORANGE)
ax.text(73.5, 68.5, "the code app's six digits, fresh every 30 seconds", ha="center", va="center",
        fontsize=9.0, color=INK)
ax.text(73.5, 63, "in the thief's hands? The digits are not —", ha="center", va="center",
        fontsize=8.6, color=MUTED)
ax.text(73.5, 59.5, "the door stays shut without BOTH locks", ha="center", va="center",
        fontsize=8.6, color=MUTED)

# the flow
box(ax, 8, 30, 84, 18, border=TEAL, fill=WHITE)
ax.text(50, 43.5, "THE LOGIN, WITH BOTH LOCKS", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(50, 38.5, "1) the passphrase, typed  →  2) the roof asks for the code  →", ha="center", va="center",
        fontsize=9.2, color=INK)
ax.text(50, 34.5, "3) the app's six digits, read and typed (30 seconds on the clock)  →  4) in.",
        ha="center", va="center", fontsize=9.2, color=INK)
ax.text(50, 31.5, "the digits: 6 places, ten choices each = 1,000,000 codes — and the clock resets them every 30 seconds.",
        ha="center", va="center", fontsize=8.8, color=TEAL, fontweight="bold")

# the email rule
box(ax, 6, 8, 88, 16, border=RED, fill=WHITE)
ax.text(50, 19.5, "THE AUDIT'S FIRST DOOR: THE MAIL", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=RED)
ax.text(50, 15, "whoever holds the mail can press 'forgot password' on EVERY other door —",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 11.5, "the mail with two locks is the household's master lock. The audit starts there,",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 8.5, "and the backup codes (the spare key) are printed and stored with the backup plan (Module 4 Ch7's page).",
        ha="center", va="center", fontsize=8.6, color=MUTED)
save(fig, "lit1_m6_ch2_fig1_twolocks.png")

# ---------------- Figure 2: the 2FA ladder ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The 2FA ladder — the second locks, from strongest to most convenient",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

methods = [
    ("THE SECURITY KEY", "the USB stick that IS the lock —", "the strongest: unphishable by design", TEAL, "#DDF0ED", 1),
    ("THE CODE APP", "six digits, fresh every 30 seconds —", "the household's standard: strong and simple", TEAL, "#DDF0ED", 2),
    ("THE SMS CODE", "the text message's code —", "weaker: the number can be stolen ('SIM swap') — use only where nothing else exists", ORANGE, "#FDE8DF", 3),
]
y = 76
for t, l1, l2, c, fl, n in methods:
    box(ax, 4, y - 12, 62, 14, border=c, fill=fl)
    ax.text(7, y - 3, f"{n}.", ha="left", va="center", fontsize=11, fontweight="bold", color=c)
    ax.text(13, y - 3, t, ha="left", va="center", fontsize=9.4, fontweight="bold", color=INK)
    ax.text(13, y - 7, l1, ha="left", va="center", fontsize=8.4, color=INK)
    ax.text(13, y - 10.5, l2, ha="left", va="center", fontsize=8.4, color=MUTED)
    y -= 16

# backup codes
box(ax, 68, 36, 29, 44, border=ORANGE, fill=WHITE)
ax.text(82.5, 74.5, "THE SPARE KEY", ha="center", va="center",
        fontsize=10, fontweight="bold", color=ORANGE)
ax.text(82.5, 69.5, "the BACKUP CODES — the roof's", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(82.5, 66.5, "one-time keys, shown when", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(82.5, 63.5, "2FA is turned on:", ha="center", va="center",
        fontsize=8.6, color=INK)
for i, code in enumerate(["4182-9920", "7731-0045", "5580-2377", "9014-6628"]):
    ax.text(82.5, 59.5 - i * 3.4, code, ha="center", va="center",
            fontsize=8.6, fontweight="bold", color=INK, family="monospace")
ax.text(82.5, 45, "printed (never screenshotted),", ha="center", va="center",
        fontsize=7.8, color=MUTED)
ax.text(82.5, 42, "stored with the backup plan —", ha="center", va="center",
        fontsize=7.8, color=MUTED)
ax.text(82.5, 39, "the lost phone's answer.", ha="center", va="center",
        fontsize=7.8, color=MUTED)

# the drill strip
box(ax, 6, 14, 88, 16, border=TEAL, fill=WHITE)
ax.text(50, 25.5, "THE DRILL: the lost phone, rehearsed", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(50, 21.5, "the phone is 'lost' deliberately (a rehearsal): the backup code used to log in,",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 18, "the app re-joined on the new phone, the OLD codes retired and fresh ones generated.",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 15, "walked once while calm, the drill is a routine — walked never, and it is a panic.",
        ha="center", va="center", fontsize=8.4, color=MUTED, style="italic")

ax.text(50, 8.5, "The audit's order: the mail first (the master lock), the bank second, the rest in turn — every important door gets two locks.",
        ha="center", va="center", fontsize=9.4, color=INK, fontweight="bold")
save(fig, "lit1_m6_ch2_fig2_ladder.png")

with open(os.path.join(OUT, "lit1_m6_ch2_figs.json"), "w") as f:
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
