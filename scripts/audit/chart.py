#!/usr/bin/env python3
"""Figure 1: chapter/lesson breakdown coverage by school (courses)."""
import json
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.font_manager as fm

# Calibri-metric-compatible font if present, else DejaVu
for cand in ("/usr/share/fonts/truetype/crosextra/Carlito-Regular.ttf",
             "/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf"):
    try:
        fm.fontManager.addfont(cand)
    except Exception:
        pass
avail = {f.name for f in fm.fontManager.ttflist}
fam = "Carlito" if "Carlito" in avail else "DejaVu Sans"
plt.rcParams["font.family"] = fam
plt.rcParams["axes.unicode_minus"] = False

stats = json.load(open("/home/z/my-project/scripts/audit/stats.json"))
schools = stats["school_list"]  # ordered A..R

labels = [f"{s['letter']} — {s['title']}" for s in schools]
full = [s["courses_full"] for s in schools]
modonly = [s["courses_module_only"] for s in schools]

NAVY = "#16243A"
LIGHT = "#B9C7D4"
TEAL = "#0E7490"

y = range(len(schools))
fig, ax = plt.subplots(figsize=(8.6, 6.4), dpi=200, constrained_layout=True)
b1 = ax.barh(y, full, height=0.62, color=NAVY, label="Courses with chapter + lesson breakdown")
b2 = ax.barh(y, modonly, left=full, height=0.62, color=LIGHT,
             label="Courses at module level only")

ax.set_yticks(list(y))
ax.set_yticklabels(labels, fontsize=8.5)
ax.invert_yaxis()
ax.set_xlabel("Number of courses", fontsize=9.5)
ax.set_xlim(0, 5.4)
ax.set_xticks(range(0, 6))
ax.tick_params(axis="x", labelsize=9)

# value labels
for i, (f, m) in enumerate(zip(full, modonly)):
    if f:
        ax.text(f / 2, i, str(f), va="center", ha="center", color="white",
                fontsize=8.5, fontweight="bold")
    if m:
        ax.text(f + m / 2, i, str(m), va="center", ha="center", color="#33475B",
                fontsize=8.5, fontweight="bold")

ax.spines[["top", "right"]].set_visible(False)
ax.spines[["left", "bottom"]].set_color("#9AA6B2")
ax.grid(axis="x", color="#E1E7ED", linewidth=0.8)
ax.set_axisbelow(True)

ax.legend(loc="lower left", bbox_to_anchor=(0.0, 1.005), ncol=2, frameon=False,
          fontsize=9, handlelength=1.4, handleheight=1.0, columnspacing=1.6)

fig.savefig("/home/z/my-project/scripts/audit/detail_chart.png")
print("chart saved, family:", fam)
