#!/usr/bin/env python3
"""Course 1 (lit1) Module 4 Chapter 4 figures — 'Email That Gets Read'.
WM-1 house style. Figures:
  fig1  Anatomy of an email that gets read: the envelope's label (the
        subject), the To/Cc line, the greeting, the one-job body, the
        sign-off, and the attachment with its label — each part with
        its rule.
  fig2  The attachment discipline, both directions: the three checks
        before sending (named? right format? expected?), and the
        receiving side's refusal of the unexpected — with the
        'big file? share a link instead' note.
Arithmetic in scripts/lit1_m4_math_check.py (anatomy=4; checks=3)."""
import json
import os

import matplotlib.font_manager as fm
fm.fontManager.addfont('/usr/share/fonts/truetype/chinese/NotoSansSC-Regular.ttf')
fm.fontManager.addfont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch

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

# ---------------- Figure 1: anatomy of an email that gets read ----------------
fig = plt.figure(figsize=(9.6, 6.2), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94.5, "An email, drawn — every part has a job; the reader's desk is the design brief",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# the email card
ax.add_patch(FancyBboxPatch((6, 24), 56, 60, boxstyle="round,pad=0.6,rounding_size=1.5",
             linewidth=2.2, edgecolor=INK, facecolor=WHITE))

rows = [
    ("TO:", "mrs.adeyemi@school.example", TEAL, "one reader, named"),
    ("CC:", "(nobody — unless they truly need to watch)", MUTED, "the corridor rule"),
    ("SUBJECT:", "Parents' evening: Thursday slot request", ORANGE, "the envelope's label — earns the opening"),
    ("BODY:", "Dear Mrs Adeyemi,", INK, "greet the reader, by name"),
]
y = 77
for label, value, color, note in rows:
    ax.text(9, y, label, ha="left", va="center", fontsize=9.2, fontweight="bold", color=color)
    ax.text(17, y, value, ha="left", va="center", fontsize=9.0, color=INK, family="monospace")
    ax.text(17, y - 2.2, note, ha="left", va="center", fontsize=7.8, color=MUTED, style="italic")
    y -= 7.5

ax.text(9, 50, "BODY (one job):", ha="left", va="center", fontsize=9.2,
        fontweight="bold", color=INK)
body_lines = [
    "our son Tobi is in your Thursday group;",
    "could we take the 4:30 parents'-evening slot?",
    "any later slot also suits us. Thank you —",
    "K. Adeyemi (Tobi's dad), 07xx xxx xxxx",
]
yy = 46.5
for line in body_lines:
    ax.text(11, yy, line, ha="left", va="center", fontsize=8.8, color=INK, family="monospace")
    yy -= 3.4
ax.text(11, 32.5, "one email, one job — the reader can answer it in one line",
        ha="left", va="center", fontsize=8.2, color=TEAL, style="italic")

ax.add_patch(FancyBboxPatch((9, 25.5), 50, 4.5, boxstyle="round,pad=0.25,rounding_size=0.8",
             linewidth=1.6, edgecolor=ORANGE, facecolor="#FDE8DF"))
ax.text(11, 27.8, "ATTACHMENT: Tobi-thursday-request.pdf  (named, right format, expected)",
        ha="left", va="center", fontsize=8.2, color=INK)

# the rules panel
ax.add_patch(FancyBboxPatch((66, 24), 32, 60, boxstyle="round,pad=0.5,rounding_size=1.5",
             linewidth=2.0, edgecolor=TEAL, facecolor="#DDF0ED"))
rules = [
    ("THE SUBJECT", "the label that earns the opening: say the job in about six plain words — never 'hi', never '(no subject)'"),
    ("THE ONE-JOB BODY", "one email asks one thing; five wants = five emails — the reader can answer a one-job mail in one line"),
    ("THE GREETING + SIGN-OFF", "greet by name; sign with your name and a way back to you — the letter's manners carry its tone"),
    ("THE CORRIDOR RULE", "To: the one reader who must answer; Cc: only who must watch; reply-all: almost never"),
    ("THE TONE RULE", "plain, polite, short; angry drafts wait an hour and are read once more before sending"),
]
yy = 79
for title, text in rules:
    ax.text(68, yy, title, ha="left", va="center", fontsize=8.6, fontweight="bold", color=TEAL)
    words = text.split(" ")
    line1, line2 = " ".join(words[:9]), " ".join(words[9:])
    ax.text(68, yy - 3.0, line1, ha="left", va="center", fontsize=7.4, color=INK)
    if line2:
        ax.text(68, yy - 5.6, line2, ha="left", va="center", fontsize=7.4, color=INK)
    yy -= 11.5

ax.text(50, 17.5, "The test of every email before it sends: could a busy stranger, opening this once,",
        ha="center", va="center", fontsize=10.0, color=INK, fontweight="bold")
ax.text(50, 13.5, "tell in five seconds who it is from, what it wants, and what to do next?",
        ha="center", va="center", fontsize=10.0, color=MUTED)
ax.text(50, 6.5, "That is the whole craft — the envelope's label, the one-job body, the named greet-and-sign,",
        ha="center", va="center", fontsize=9.2, color=MUTED)
ax.text(50, 3.0, "and the parcel that was agreed before it was attached.",
        ha="center", va="center", fontsize=9.2, color=MUTED)
save(fig, "lit1_m5_ch4_fig1_anatomy.png")

# ---------------- Figure 2: the attachment discipline ----------------
fig = plt.figure(figsize=(9.6, 6.0), dpi=160, constrained_layout=True, facecolor=CREAM)
ax = fig.add_subplot(111)
ax.set_facecolor(CREAM)
ax.set_xlim(0, 100); ax.set_ylim(0, 100); ax.set_axis_off()
ax.text(50, 94, "Attachments, both directions — the parcel discipline",
        ha="center", va="center", fontsize=14, fontweight="bold", color=INK)

# sending side
ax.add_patch(FancyBboxPatch((2, 52), 47, 34, boxstyle="round,pad=0.5,rounding_size=1.5",
             linewidth=2.2, edgecolor=TEAL, facecolor="#DDF0ED"))
ax.text(25.5, 79, "SENDING — three checks, before every attach",
        ha="center", va="center", fontsize=10.5, fontweight="bold", color=TEAL)
checks = [
    ("1", "NAMED plainly?", "'Tobi-thursday-request.pdf', not 'scan_final_FINAL(2)' — the label is the findability"),
    ("2", "RIGHT FORMAT?", "PDF for a page that must look right anywhere; the spreadsheet's own format for live tables"),
    ("3", "EXPECTED?", "agreed in the body first — a parcel nobody expects reads as a trick, however innocent"),
]
yy = 72
for n, q, note in checks:
    ax.add_patch(FancyBboxPatch((6, yy - 4), 4.5, 6, boxstyle="round,pad=0.2,rounding_size=0.6",
                 linewidth=1.6, edgecolor=TEAL, facecolor=WHITE))
    ax.text(8.2, yy - 1, n, ha="center", va="center", fontsize=10, fontweight="bold", color=TEAL)
    ax.text(13, yy, q, ha="left", va="center", fontsize=9.4, fontweight="bold", color=INK)
    words = note.split(" ")
    l1, l2 = " ".join(words[:10]), " ".join(words[10:])
    ax.text(13, yy - 3.0, l1, ha="left", va="center", fontsize=7.6, color=MUTED)
    if l2:
        ax.text(13, yy - 5.4, l2, ha="left", va="center", fontsize=7.6, color=MUTED)
    yy -= 10.5

# receiving side
ax.add_patch(FancyBboxPatch((51, 52), 47, 34, boxstyle="round,pad=0.5,rounding_size=1.5",
             linewidth=2.2, edgecolor=ORANGE, facecolor="#FDE8DF"))
ax.text(74.5, 79, "RECEIVING — the trust side of the door",
        ha="center", va="center", fontsize=10.5, fontweight="bold", color=ORANGE)
rrows = [
    ("EXPECTED?", "you agreed to it, or you know the sender and the reason — both, ideally"),
    ("THE NAME READ", "the real ending matters: 'invoice.pdf' can be dressing on an exe; read before opening"),
    ("URGENT + UNEXPECTED", "the oldest trick's shape — Chapter 3's checklist runs on mail too; the ten-minute rule applies"),
]
yy = 72
for q, note in rrows:
    ax.text(54.5, yy, q, ha="left", va="center", fontsize=9.4, fontweight="bold", color=INK)
    words = note.split(" ")
    l1, l2 = " ".join(words[:10]), " ".join(words[10:])
    ax.text(54.5, yy - 3.0, l1, ha="left", va="center", fontsize=7.6, color=MUTED)
    if l2:
        ax.text(54.5, yy - 5.4, l2, ha="left", va="center", fontsize=7.6, color=MUTED)
    yy -= 10.5

# the big-file note
ax.add_patch(FancyBboxPatch((2, 30), 96, 14, boxstyle="round,pad=0.4,rounding_size=1.2",
             linewidth=2.0, edgecolor=INK, facecolor=WHITE))
ax.text(50, 39.5, "THE BIG-FILE QUESTION — a heavy parcel on a shared driveway slows every household on it:",
        ha="center", va="center", fontsize=9.8, fontweight="bold", color=INK)
ax.text(50, 35.5, "video, photo albums, whole folders travel better as a shared link (Chapter 5's cloud, the vault's door),",
        ha="center", va="center", fontsize=9.4, color=MUTED)
ax.text(50, 32.5, "leaving the driveway free and the recipient's keeper unburied — attach documents, share links for heavies.",
        ha="center", va="center", fontsize=9.4, color=MUTED)

ax.text(50, 20.5, "The discipline in one line: send only parcels that are named, right-sized, and expected;",
        ha="center", va="center", fontsize=10.0, color=INK, fontweight="bold")
ax.text(50, 16.0, "open only parcels that are all three — and let the unexpected wait for the ten-minute question.",
        ha="center", va="center", fontsize=10.0, color=MUTED)
ax.text(50, 8.0, "The safety module returns to the receiving side with the full anatomy of the trick — this chapter",
        ha="center", va="center", fontsize=9.0, color=MUTED, style="italic")
ax.text(50, 4.5, "teaches the refusal; that one teaches the scammer's whole playbook.",
        ha="center", va="center", fontsize=9.0, color=MUTED, style="italic")
save(fig, "lit1_m5_ch4_fig2_attachments.png")

with open(os.path.join(OUT, "lit1_m5_ch4_figs.json"), "w") as f:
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
