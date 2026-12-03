#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 4 figures — 'File Names, Extensions
and File Types'. WM-1 house style. Figures:
  fig1  The two-part name: report-2026-02.docx read part by part — the
        label, the dot, the extension — with the common extensions'
        guest map and the forbidden characters marked.
  fig2  The costume trap and the honest map: renaming does not convert
        (the costume vs the contents), the double-extension trick
        named, and the 'show extensions' setting.
Arithmetic in scripts/lit1_m4_math_check.py (name parts, date parts)."""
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

# ---------------- Figure 1: the two-part name ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The two-part name, read part by part — label first, type last",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# the name in segments
segs = [("report", 6, 20, TEAL, "the label: what it is, in plain words"),
        ("-2026-02", 28, 20, ORANGE, "the date, ISO order: big to small"),
        (".docx", 50, 14, INK, "the extension: the type, after the dot")]
box(ax, 4, 62, 92, 18, border=MUTED, fill=WHITE)
for text, x, w, color, label in segs:
    ax.add_patch(FancyBboxPatch((x, 68), w, 8, boxstyle="round,pad=0.3,rounding_size=0.8",
                 linewidth=2.0, edgecolor=color, facecolor=CREAM))
    ax.text(x + w / 2, 72, text, ha="center", va="center", fontsize=12,
            fontweight="bold", color=color, family="monospace")
    ax.annotate(label, xy=(x + w / 2, 67.5), xytext=(x + w / 2, 63.8),
                ha="center", va="center", fontsize=8.8, fontweight="bold", color=color,
                arrowprops=dict(arrowstyle="-", color=color, lw=1.3))
ax.text(50, 58.5, "one file's whole story, in its name: what it is, when it is from, what kind it is",
        ha="center", va="center", fontsize=9.6, color=INK, fontweight="bold")

# the guest map
ax.text(50, 51, "THE EXTENSION DECIDES THE GUEST — the household reads the type and seats the right program:",
        ha="center", va="center", fontsize=9.8, fontweight="bold", color=INK)
pairs = [(".docx", "word processor"), (".pdf", "the reader"), (".jpg", "the photo viewer"),
         (".mp3", "the music player"), (".xlsx", "the spreadsheet"), (".mp4", "the video player")]
x = 3
for ext, guest in pairs:
    box(ax, x, 33, 15.2, 12, border=TEAL, fill="#DDF0ED")
    ax.text(x + 7.6, 40, ext, ha="center", va="center", fontsize=10.5,
            fontweight="bold", color=TEAL, family="monospace")
    ax.text(x + 7.6, 35.5, guest, ha="center", va="center", fontsize=7.8, color=MUTED)
    x += 16

# naming rules
box(ax, 4, 12, 44, 16, border=TEAL, fill=WHITE)
ax.text(26, 24.5, "THE LABEL'S CRAFT", ha="center", va="center",
        fontsize=9.6, fontweight="bold", color=TEAL)
ax.text(26, 20.5, "plain words that say what it is; the date", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26, 17.5, "in ISO order (2026-02, not Feb-26); hyphens", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26, 14.5, "or underscores, never spaces if the file travels;", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(26, 13.0, "and versions: 'final' is a mood — dates are facts", ha="center", va="center",
        fontsize=8.6, color=MUTED)

box(ax, 52, 12, 44, 16, border=RED, fill=WHITE)
ax.text(74, 24.5, "THE FORBIDDEN CHARACTERS", ha="center", va="center",
        fontsize=9.6, fontweight="bold", color=RED)
ax.text(74, 20.5, "the seven letters the keeper keeps for itself:", ha="center", va="center",
        fontsize=8.6, color=INK)
ax.text(74, 16.5, "/  \\  :  *  ?  \"  <  >", ha="center", va="center",
        fontsize=11, fontweight="bold", color=RED, family="monospace")
ax.text(74, 13, "no file or folder may use them — they are the", ha="center", va="center",
        fontsize=8.4, color=MUTED)
ax.text(74, 10.5 + 3, "address's punctuation, not yours", ha="center", va="center",
        fontsize=8.4, color=MUTED)

ax.text(50, 5.5, "The test, before any file is named: could a stranger tell what it is, when it is from, and what kind it is — in five seconds?",
        ha="center", va="center", fontsize=9.8, color=INK, fontweight="bold")
save(fig, "lit1_m4_ch4_fig1_name.png")

# ---------------- Figure 2: the costume trap ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "The costume trap — and the honest map beneath it",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# renaming does not convert
box(ax, 4, 56, 45, 28, border=ORANGE, fill="#FDE8DF")
ax.text(26.5, 79, "RENAMING IS NOT CONVERTING", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=INK)
ax.text(26.5, 73.5, "changing a file's extension changes only", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(26.5, 70.5, "the costume: letter.txt renamed to letter.pdf", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(26.5, 67.5, "is still a text file wearing a PDF's label —", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(26.5, 64.5, "the reader opens it and sees nonsense.", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(26.5, 59.5, "Conversion is a job for a program (an export, a", ha="center", va="center",
        fontsize=8.4, color=MUTED)
ax.text(26.5, 56.8, "Save As) — never for the rename button.", ha="center", va="center",
        fontsize=8.4, color=MUTED)

# the double-extension trick
box(ax, 51, 56, 45, 28, border=RED, fill=WHITE)
ax.text(73.5, 79, "THE DOUBLE-EXTENSION TRICK", ha="center", va="center",
        fontsize=10.2, fontweight="bold", color=RED)
ax.text(73.5, 73.5, "a file named 'photo.jpg.exe' is an exe", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(73.5, 70.5, "wearing a photograph's costume: the true", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(73.5, 67.5, "type is the LAST extension. If your machine", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(73.5, 64.5, "hides extensions, the trick is invisible.", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(73.5, 59.5, "The setting: 'show file extensions' ON —", ha="center", va="center",
        fontsize=8.4, color=MUTED)
ax.text(73.5, 56.8, "and the true type, read before any open.", ha="center", va="center",
        fontsize=8.4, color=MUTED)

# the show-extensions setting panel
box(ax, 4, 30, 92, 20, border=TEAL, fill=WHITE)
ax.text(50, 45.5, "ONE SETTING, SET ONCE, FAMILY-WIDE: show file extensions (the file explorer's view options)",
        ha="center", va="center", fontsize=10.0, fontweight="bold", color=TEAL)
ax.text(50, 40.5, "with extensions visible, every file's true type is readable — the costume trick dies,",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 37, "the type-guest map becomes teachable, and 'what kind is this?' is answered by reading, not opening.",
        ha="center", va="center", fontsize=9.0, color=INK)
ax.text(50, 33.5, "Both households have the setting; the course's drills assume it is ON.",
        ha="center", va="center", fontsize=8.8, color=MUTED)

ax.text(50, 22.5, "The chapter's standing rule, said once more: read the extension before opening anything —",
        ha="center", va="center", fontsize=10.0, color=INK, fontweight="bold")
ax.text(50, 18.5, "the type is the file's whole biography, written in three or four letters.",
        ha="center", va="center", fontsize=10.0, color=MUTED)
ax.text(50, 11, "The safety module returns to the trick with the scammer's full anatomy — this chapter teaches the",
        ha="center", va="center", fontsize=9.0, color=MUTED, style="italic")
ax.text(50, 7.5, "reading; that one teaches the playbook.",
        ha="center", va="center", fontsize=9.0, color=MUTED, style="italic")
save(fig, "lit1_m4_ch4_fig2_costume.png")

with open(os.path.join(OUT, "lit1_m4_ch4_figs.json"), "w") as f:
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
