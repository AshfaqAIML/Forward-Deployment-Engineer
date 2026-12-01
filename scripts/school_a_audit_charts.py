#!/usr/bin/env python3
"""School A audit figures (READ-ONLY audit; writes only chart PNGs to /tmp).
Fig 1: live vs planned lessons per course. Fig 2: teaching-prose words per
live lesson (the depth finding). English labels; WM-1 education palette."""
import json
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

D = json.load(open("/tmp/school_a_audit.json"))
TEAL, ORANGE, INK, GRID = "#15857A", "#FF6A3B", "#1A2B32", "#D5DBE3"

# ---- Figure 1: lessons per course, live vs planned ----
courses = [c for c in D["schoolA"]]
order = ["start", "lit1", "fm", "dlit1", "spr1", "algebra", "ct1", "logic", "graphs", "ps", "stat1"]
courses.sort(key=lambda c: order.index(c["id"]))
labels = [c["id"] for c in courses]
live = [len(c["lessons"]) for c in courses]
planned = [c["syllabus"]["plannedLessons"] if c["syllabus"] else 0 for c in courses]

fig, ax = plt.subplots(figsize=(8.2, 3.6), constrained_layout=True)
x = range(len(labels))
ax.bar(x, live, color=TEAL, label="Live lessons (published)")
ax.bar(x, planned, bottom=live, color=ORANGE, alpha=0.85, label="Planned lessons (syllabus only)")
for i, (l, p) in enumerate(zip(live, planned)):
    ax.text(i, l + p + 0.4, str(l + p), ha="center", fontsize=8.5, color=INK)
ax.set_xticks(list(x))
ax.set_xticklabels(labels, fontsize=9)
ax.set_ylabel("Lessons", fontsize=9)
ax.set_title("School A: published lessons vs planned lessons per course", fontsize=10.5, color=INK)
ax.legend(fontsize=8.5, loc="upper right")
ax.spines[["top", "right"]].set_visible(False)
ax.grid(axis="y", color=GRID, linewidth=0.6)
ax.set_axisbelow(True)
ax.tick_params(labelsize=8.5)
fig.savefig("/tmp/school_a_fig1.png", dpi=170)
plt.close(fig)

# ---- Figure 2: prose depth per live lesson ----
rows = []
for c in D["schoolA"]:
    for l in c["lessons"]:
        rows.append((l["id"], l["words"], l["minutes"], c["id"]))
rows.sort(key=lambda r: r[1])
course_color = {"start": "#9AB5B0", "fm": TEAL, "algebra": "#0E6B62", "logic": "#2C8C7F",
                "graphs": "#55A69A", "ps": "#7FBDB2"}
fig, ax = plt.subplots(figsize=(8.2, 5.2), constrained_layout=True)
ids = [r[0] for r in rows]
vals = [r[1] for r in rows]
cols = [course_color[r[3]] for r in rows]
ax.barh(range(len(ids)), vals, color=cols, height=0.72)
ax.set_yticks(range(len(ids)))
ax.set_yticklabels(ids, fontsize=8)
mean = sum(vals) / len(vals)
ax.axvline(mean, color=ORANGE, linewidth=1.4, linestyle="--")
ax.text(mean + 6, 1.2, f"mean {mean:.0f} words", color=ORANGE, fontsize=8.5)
ax.set_xlabel("Words of teaching prose per lesson", fontsize=9)
ax.set_title("Live lessons: depth of written explanation (25 lessons, 6 courses)", fontsize=10.5, color=INK)
ax.spines[["top", "right"]].set_visible(False)
ax.grid(axis="x", color=GRID, linewidth=0.6)
ax.set_axisbelow(True)
ax.tick_params(labelsize=8.5)
fig.savefig("/tmp/school_a_fig2.png", dpi=170)
plt.close(fig)

from PIL import Image
for f in ("fig1", "fig2"):
    p = f"/tmp/school_a_{f}.png"
    im = Image.open(p).convert("L")
    h = im.histogram()
    print(p, im.size, "non-white ratio", round(1 - h[255] / sum(h), 3))
