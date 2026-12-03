#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 1 figures — 'What Is a File?'.
WM-1 house style. Figures:
  fig1  A file, drawn: the named parcel on the keeper's shelf — name,
        extension, icon, size, and the contents-as-numbers idea.
  fig2  Files everywhere: the family's devices each holding files, with
        the program's files set beside the family's own files.
Arithmetic in scripts/lit1_m4_math_check.py (sizes 1000-based)."""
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
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.5,rounding_size=1.5",
                 linewidth=lw, edgecolor=border, facecolor=fill, mutation_aspect=1))

# ---------------- Figure 1: a file, drawn ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "A file, drawn — a named piece of information, kept on the keeper",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# the file card
box(ax, 6, 46, 52, 38, border=INK, fill=WHITE)
ax.text(32, 78, "school-report.docx", ha="center", va="center", fontsize=13,
        fontweight="bold", color=INK, family="monospace")
ax.text(32, 73.5, "the file's name — label first, type last (the extension)", ha="center",
        va="center", fontsize=8.8, color=MUTED)
ax.add_patch(FancyBboxPatch((10, 56), 12, 12, boxstyle="round,pad=0.3,rounding_size=1.0",
             linewidth=2.0, edgecolor=TEAL, facecolor="#DDF0ED"))
ax.text(16, 62, "DOC", ha="center", va="center", fontsize=10, fontweight="bold", color=TEAL)
ax.text(16, 58.5, "icon", ha="center", va="center", fontsize=7.8, color=MUTED)
ax.text(26, 67, "the icon — the parcel's face, showing its type", ha="left", va="center",
        fontsize=8.8, color=INK)
ax.text(26, 62, "the size — 240 KB: the room it takes on the keeper", ha="left", va="center",
        fontsize=8.8, color=INK)
ax.text(26, 57, "the date — last changed: the file's own diary line", ha="left", va="center",
        fontsize=8.8, color=INK)
ax.add_patch(FancyBboxPatch((10, 48), 44, 6, boxstyle="round,pad=0.25,rounding_size=0.8",
             linewidth=1.6, edgecolor=ORANGE, facecolor="#FDE8DF"))
ax.text(32, 51, "inside: the report's words, saved as numbers", ha="center", va="center",
        fontsize=8.6, color=INK)

# the kinds
ax.text(50, 39.5, "WHAT A FILE CAN HOLD — information, saved as numbers (Module 3's lesson, for everything):",
        ha="center", va="center", fontsize=10.0, color=INK, fontweight="bold")
kinds = [("text", "letters, reports", TEAL), ("images", "photographs, drawings", TEAL),
         ("sound", "songs, voice notes", TEAL), ("video", "films, clips", TEAL),
         ("programs", "the guests themselves", ORANGE)]
x = 4
for t, s, c in kinds:
    box(ax, x, 22, 17.6, 12, border=c, fill="#DDF0ED" if c == TEAL else "#FDE8DF")
    ax.text(x + 8.8, 30, t, ha="center", va="center", fontsize=9.6, fontweight="bold", color=INK)
    ax.text(x + 8.8, 25.5, s, ha="center", va="center", fontsize=7.8, color=MUTED)
    x += 18.8

# the keeper line
box(ax, 6, 6, 88, 11, border=TEAL, fill=WHITE)
ax.text(50, 13.5, "WHERE FILES LIVE: on the keeper — Module 2's filing cabinet, the drive that keeps",
        ha="center", va="center", fontsize=9.8, fontweight="bold", color=INK)
ax.text(50, 9.5, "everything when the machine is off. A file that is not saved is a thought; a file that is saved is a parcel on a shelf.",
        ha="center", va="center", fontsize=9.0, color=MUTED)
save(fig, "lit1_m4_ch1_fig1_file.png")

# ---------------- Figure 2: files everywhere ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "Files everywhere — and the family's files are not the machine's files",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

devs = [("THE LAPTOP", "reports, photographs,\nthe household's folders"),
        ("THE PHONE", "voice notes, photos,\nevery app is files too"),
        ("THE CAMERA CARD", "the holiday's photographs,\nwaiting to be copied"),
        ("THE USB STICK", "the copies that travel\n(chapter 7's second copy)")]
x = 3
for t, s in devs:
    box(ax, x, 58, 22.5, 22, border=TEAL, fill="#DDF0ED")
    ax.text(x + 11.25, 73, t, ha="center", va="center", fontsize=9.8, fontweight="bold", color=INK)
    ax.text(x + 11.25, 64.5, s, ha="center", va="center", fontsize=8.2, color=MUTED)
    x += 24.4

# the two families of files
box(ax, 3, 24, 45, 26, border=TEAL, fill=WHITE)
ax.text(25.5, 44.5, "THE FAMILY'S FILES", ha="center", va="center",
        fontsize=10.5, fontweight="bold", color=TEAL)
ax.text(25.5, 39.5, "yours: the documents, the photographs, the", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(25.5, 36, "records — made by the family, for the family", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(25.5, 30, "these are what the module teaches you to keep,", ha="center", va="center",
        fontsize=8.4, color=MUTED)
ax.text(25.5, 26.8, "name, organise, and back up — they cannot be", ha="center", va="center",
        fontsize=8.4, color=MUTED)
ax.text(25.5, 23.6, "re-downloaded, because nothing else has them", ha="center", va="center",
        fontsize=8.4, color=MUTED)

box(ax, 52, 24, 45, 26, border=ORANGE, fill=WHITE)
ax.text(74.5, 44.5, "THE PROGRAM'S FILES", ha="center", va="center",
        fontsize=10.5, fontweight="bold", color=ORANGE)
ax.text(74.5, 39.5, "the machine's: the guests of Module 3 — the", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(74.5, 36, "browser, the editor, the system's own files", ha="center", va="center",
        fontsize=8.8, color=INK)
ax.text(74.5, 30, "these are replaceable: lost or broken, they can", ha="center", va="center",
        fontsize=8.4, color=MUTED)
ax.text(74.5, 26.8, "be installed again from their official doors", ha="center", va="center",
        fontsize=8.4, color=MUTED)
ax.text(74.5, 23.6, "(Module 3 Chapter 5's ceremony) — never back them up", ha="center", va="center",
        fontsize=8.4, color=MUTED)

box(ax, 6, 6, 88, 12, border=INK, fill=WHITE)
ax.text(50, 14, "THE RULE THAT SORTS EVERY BACKUP DECISION (chapter 7):",
        ha="center", va="center", fontsize=9.8, fontweight="bold", color=INK)
ax.text(50, 9.5, "the family's files are the only copies in the world — the program's files can always be fetched again. Back up yours.",
        ha="center", va="center", fontsize=9.2, color=MUTED)
save(fig, "lit1_m4_ch1_fig2_everywhere.png")

with open(os.path.join(OUT, "lit1_m4_ch1_figs.json"), "w") as f:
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
