#!/usr/bin/env python3
"""Course 1 (lit1) Module 6 Chapter 3 figures — 'Online Scams, Phishing
and Malware'. WM-1 house style. Figures:
  fig1  The scam's anatomy: the four moves of the doorstep script
        (urgency, authority, emotion, the too-good offer).
  fig2  Malware's doors: the four ways harm arrives, and the guards
        (updates, backups, the calm refusal).
Arithmetic in scripts/lit1_m6_math_check.py (flags, substitutions)."""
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

# ---------------- Figure 1: the scam's anatomy ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The scam's anatomy — four moves, one goal: rush the family past its judgement",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

moves = [
    ("1. URGENCY", "'act NOW — the account closes today!'", "the rush is the tool: judgement takes minutes", RED, 4),
    ("2. AUTHORITY", "'this is your bank / the tax office / support'", "real authorities never ask for keys by mail", ORANGE, 28.5),
    ("3. EMOTION", "'your parcel / your prize / your family photo'", "the feeling is chosen to steer the click", ORANGE, 53),
    ("4. TOO GOOD", "'you have won / claim your refund now'", "unearned good news is the oldest tell", RED, 77.5),
]
for t, l1, l2, c, x in moves:
    box(ax, x, 52, 21.5, 24, border=c, fill="#FDE8DF" if c == RED else WHITE)
    ax.text(x + 10.75, 70, t, ha="center", va="center", fontsize=9.2, fontweight="bold", color=c)
    ax.text(x + 10.75, 63.5, l1, ha="center", va="center", fontsize=7.4, color=INK)
    ax.text(x + 10.75, 57.5, l2, ha="center", va="center", fontsize=7.4, color=MUTED)

# the message, annotated
box(ax, 6, 26, 88, 20, border=INK, fill=WHITE)
ax.text(50, 41.5, "ONE MESSAGE, READ WITH THE ANATOMY", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(10, 36.5, "'URGENT: your account will be CLOSED within 24 hours. Confirm your password", ha="left",
        va="center", fontsize=8.6, color=INK, family="monospace")
ax.text(10, 33, "  at security-bank-verify.example NOW to avoid losing access. Support Team.'",
        ha="left", va="center", fontsize=8.6, color=INK, family="monospace")
ax.text(10, 28.5, "urgency (24 hours) · authority ('Support Team') · the COSTUME door (verify.example) — three moves, one refusal.",
        ha="left", va="center", fontsize=8.4, color=RED, fontweight="bold")

# the refusal
box(ax, 6, 8, 88, 14, border=TEAL, fill="#DDF0ED")
ax.text(50, 17.5, "THE REFUSAL, ALWAYS THE SAME SHAPE", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(50, 13.5, "nothing clicked · the roof checked by BOOKMARK (the real bank's page — no message needed)",
        ha="center", va="center", fontsize=8.8, color=INK)
ax.text(50, 10, "· the mail reported (junk) · the family told. The calm is the defence; the rush is theirs.",
        ha="center", va="center", fontsize=8.8, color=MUTED)
save(fig, "lit1_m6_ch3_fig1_anatomy.png")

# ---------------- Figure 2: malware's doors ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "Malware's doors — how harm arrives, and the guards that hold",
        ha="center", va="center", fontsize=13.5, fontweight="bold", color=INK)

doors = [
    ("THE ATTACHMENT", "the mail's parcel that runs:", "'invoice.pdf.exe' — the costume (Ch4 of M5)", RED, 4),
    ("THE FAKE BUTTON", "the page's five download buttons,", "one real — the ads' doors install 'free' guests", ORANGE, 28.5),
    ("THE POP-UP", "'your machine is infected — clean now!'", "the warning IS the infection's door", ORANGE, 53),
    ("THE USB", "the found stick's 'free movies' folder,", "plugged in and opened by reflex", RED, 77.5),
]
for t, l1, l2, c, x in doors:
    box(ax, x, 52, 21.5, 24, border=c, fill="#FDE8DF" if c == RED else WHITE)
    ax.text(x + 10.75, 70, t, ha="center", va="center", fontsize=8.8, fontweight="bold", color=c)
    ax.text(x + 10.75, 63.5, l1, ha="center", va="center", fontsize=7.4, color=INK)
    ax.text(x + 10.75, 57.5, l2, ha="center", va="center", fontsize=7.2, color=MUTED)

# the guards
box(ax, 6, 30, 88, 18, border=TEAL, fill="#DDF0ED")
ax.text(50, 43.5, "THE GUARDS, ALREADY OWNED", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=INK)
ax.text(50, 39, "1) the UPDATES (the walls mended — Chapter 5's patches, auto-on);", ha="center", va="center",
        fontsize=9.0, color=INK)
ax.text(50, 35.5, "2) the BACKUPS (3-2-1: the ransomware's hostage has a twin — Module 4 Ch7's copies);", ha="center", va="center",
        fontsize=9.0, color=INK)
ax.text(50, 32, "3) the CALM REFUSAL (the costume read, the pop-up closed, the found stick unopened).",
        ha="center", va="center", fontsize=9.0, color=INK)

# the morning after
box(ax, 6, 10, 88, 16, border=INK, fill=WHITE)
ax.text(50, 21.5, "IF A DOOR WAS OPENED (the honest morning-after)", ha="center", va="center",
        fontsize=10, fontweight="bold", color=INK)
ax.text(50, 17.5, "1) tell the family (shame is the scammer's ally);  2) change the keys, mail first;",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 14, "3) run the updates and the full scan;  4) watch the accounts (the bank, the mail) for days;",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 10.5, "5) the backups restore whatever the harm broke — the 3-2-1's whole purpose, kept.",
        ha="center", va="center", fontsize=9.0, color=MUTED)
save(fig, "lit1_m6_ch3_fig2_doors.png")

with open(os.path.join(OUT, "lit1_m6_ch3_figs.json"), "w") as f:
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
