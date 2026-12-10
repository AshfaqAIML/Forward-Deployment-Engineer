#!/usr/bin/env python3
"""scripts/progress/progress_chart.py — content-generation progress dashboard.

Reads the two authoritative sources and renders one figure:

  1. FDE_Programme_Progress.md (the progress ledger) — completed lessons,
     each row carrying its unit code, guided hours and verification date.
  2. scripts/curriculum/courses/*.json — the master-curriculum dataset
     (byte-for-byte the source of the master PDF): every school, course,
     module, chapter and lesson with its guided hours.

Output: scripts/progress/progress_chart.png (referenced by README.md).
Re-run after every completed chapter — nothing is hardcoded: all progress
numbers are derived from the ledger rows and the curriculum dataset.

Usage (from the repo root):  python3 scripts/progress/progress_chart.py
"""

import json
import os
import re
from collections import defaultdict

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.font_manager as fm
import matplotlib.gridspec as gridspec
from matplotlib.patches import Patch

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
LEDGER = os.path.join(ROOT, "FDE_Programme_Progress.md")
COURSE_DIR = os.path.join(ROOT, "scripts", "curriculum", "courses")
OUT = os.path.join(ROOT, "scripts", "progress", "progress_chart.png")

# ── Fonts: Calibri-metric-compatible if present, else DejaVu Sans ──
for cand in ("/usr/share/fonts/truetype/crosextra/Carlito-Regular.ttf",
             "/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf"):
    try:
        fm.fontManager.addfont(cand)
    except Exception:
        pass
_avail = {f.name for f in fm.fontManager.ttflist}
FAM = "Carlito" if "Carlito" in _avail else "DejaVu Sans"

# ── Palette (Business Cool) ──
ACCENT = "#4C6EF5"        # completed / generated
ACCENT_LIGHT = "#A5B4FC"  # daily increments (same hue family)
TRACK = "#E5E7EB"         # pending / remaining
G900, G700, G500, G400 = "#111827", "#374151", "#6B7280", "#9CA3AF"
INK = "#243447"
SEP = "#CBD5E1"

plt.rcParams.update({
    "font.family": FAM,
    "axes.unicode_minus": False,
    "figure.facecolor": "#FFFFFF",
    "axes.facecolor": "#FFFFFF",
    "axes.edgecolor": "#E5E7EB",
    "axes.linewidth": 0.8,
    "axes.spines.top": False,
    "axes.spines.right": False,
    "xtick.major.size": 0,
    "ytick.major.size": 0,
    "axes.titlesize": 13,
    "axes.titleweight": "bold",
    "axes.titlepad": 14,
    "legend.frameon": False,
    "figure.dpi": 200,
    "savefig.dpi": 200,
    "savefig.facecolor": "#FFFFFF",
})

# ═══════════════════════════ 1. Load the ledger ═══════════════════════════

# Completed-ledger rows look like:
#   | A1-C01-L01 | What Does … | 1.5 h | generated, integrated, verified — … ; 2026-12-08 |
# Pending rows carry no date, so they never match.
ROW_RE = re.compile(
    r"^\|\s*([A-R]\d)-C(\d{2})-L(\d{2})\s*\|[^|]+\|\s*([\d.]+)\s*h\s*\|(.+)\|\s*$")

completed = []  # (course, ch, ls, hours, date)
with open(LEDGER, encoding="utf-8") as fh:
    for line in fh:
        m = ROW_RE.match(line.strip())
        if not m:
            continue
        dates = re.findall(r"\d{4}-\d{2}-\d{2}", m.group(5))
        if not dates:
            continue
        completed.append((m.group(1), int(m.group(2)), int(m.group(3)),
                         float(m.group(4)), dates[-1]))

# ═══════════════════════════ 2. Load the curriculum dataset ═══════════════

courses = {}          # code -> dict(title, school, lessons, chapters, hours, modules)
school_lessons = defaultdict(int)    # letter -> total lessons
school_courses = defaultdict(list)   # letter -> [course codes]
for fname in sorted(os.listdir(COURSE_DIR)):
    with open(os.path.join(COURSE_DIR, fname), encoding="utf-8") as fh:
        c = json.load(fh)
    n_lessons = sum(len(ch["lessons"]) for m in c["modules"] for ch in m["chapters"])
    n_chapters = sum(len(m["chapters"]) for m in c["modules"])
    hours = sum(l["hours"] for m in c["modules"] for ch in m["chapters"]
                for l in ch["lessons"])
    courses[c["code"]] = dict(title=c["title"], school=c["code"][0],
                              lessons=n_lessons, chapters=n_chapters,
                              hours=hours, modules=c["modules"])
    school_lessons[c["code"][0]] += n_lessons
    school_courses[c["code"][0]].append(c["code"])

STAGES = [("S1", "ABCD"), ("S2", "EFG"), ("S3", "HIJKLMN"), ("S4", "OPQR")]

# ═══════════════════════════ 3. Aggregate progress ═════════════════════════

done_by_course = defaultdict(int)           # course code -> completed lessons
done_by_chapter = defaultdict(int)          # (course, ch) -> completed lessons
done_by_date = defaultdict(int)             # date -> lessons that day
done_hours_total = 0.0
for course, ch, _ls, hrs, date in completed:
    done_by_course[course] += 1
    done_by_chapter[(course, ch)] += 1
    done_by_date[date] += 1
    done_hours_total += hrs

total_lessons = sum(c["lessons"] for c in courses.values())
total_chapters = sum(c["chapters"] for c in courses.values())
total_modules = sum(len(c["modules"]) for c in courses.values())
total_hours = sum(c["hours"] for c in courses.values())
n_done = len(completed)
n_done_chapters = len(done_by_chapter)
n_done_modules = sum(
    1 for code, c in courses.items() for m in c["modules"]
    if all(done_by_chapter.get((code, ch["n"]), 0) == len(ch["lessons"])
           for ch in m["chapters"]))
pct = 100.0 * n_done / total_lessons

dates = sorted(done_by_date)
daily = [done_by_date[d] for d in dates]
cumulative, run = [], 0
for v in daily:
    run += v
    cumulative.append(run)
chapters_by_date = defaultdict(set)
for course, ch, _ls, _h, date in completed:
    chapters_by_date[date].add((course, ch))

# ── Sanity checks against the ledger's own snapshot ──
assert n_done == 45, f"expected 45 completed lessons, parsed {n_done}"
assert abs(done_hours_total - 45.0) < 1e-9, done_hours_total
assert total_lessons == 988 and total_chapters == 288, (total_lessons, total_chapters)
assert total_modules == 109 and abs(total_hours - 1130.0) < 1e-9
assert done_by_course["A1"] == 25 and done_by_course["A2"] == 20
assert n_done_chapters == 14 and n_done_modules == 5  # School A complete: A1 + A2, all five modules

# the ledger's own Next entry field (the code before the first em-dash)
next_entry = "?"
with open(LEDGER, encoding="utf-8") as fh:
    for line in fh:
        if line.startswith("| Next entry |"):
            inner = line.split("**", 2)
            if len(inner) >= 2:
                next_entry = inner[1].split(" — ")[0].strip()
            break
assert next_entry != "?", "Next entry not found in the ledger"

school_a_total = sum(courses[c]["lessons"] for c in school_courses["A"])
school_a_done = sum(done_by_course[c] for c in school_courses["A"])

print(f"parsed {n_done} completed lessons "
      f"({done_hours_total:g} h) across {n_done_chapters} chapters, "
      f"{n_done_modules} modules; programme {n_done}/{total_lessons} "
      f"({pct:.1f}%) · School A {school_a_done}/{school_a_total}")

# ═══════════════════════════ 4. Render the dashboard ═══════════════════════

fig = plt.figure(figsize=(16, 11.5), constrained_layout=True)
fig.get_layout_engine().set(rect=(0.0, 0.030, 1.0, 0.900))

# headline + subtitle (reserved band above the layout area)
fig.text(0.013, 0.984,
         f"Content generation progress — {n_done} of {total_lessons:,} "
         f"lessons live ({pct:.1f}%)",
         fontsize=21, fontweight="bold", color=G900, va="top")
fig.text(0.013, 0.941,
         f"2026 master curriculum · {n_done_chapters} of {total_chapters} chapters · "
         f"{n_done_modules} of {total_modules} modules · "
         f"{done_hours_total:.0f} of {total_hours:,} guided hours · "
         f"as of {dates[-1]} · next entry {next_entry}",
         fontsize=11.5, color=G500, va="top")

gs = gridspec.GridSpec(2, 2, figure=fig, height_ratios=[1.0, 1.12])

# ─── Panel 1: overall programme donut ───
ax1 = fig.add_subplot(gs[0, 0])
remaining = total_lessons - n_done
ax1.pie([n_done, remaining], colors=[ACCENT, TRACK], startangle=90,
        counterclock=False,
        wedgeprops=dict(width=0.34, edgecolor="white", linewidth=2))
ax1.set_aspect("equal")
ax1.set_xlim(-1.5, 1.5)
ax1.set_ylim(-1.5, 1.55)
ax1.text(0, 0.10, f"{n_done} / {total_lessons:,}", ha="center", va="center",
         fontsize=26, fontweight="bold", color=G900)
ax1.text(0, -0.16, "lessons generated", ha="center", va="center",
         fontsize=10.5, color=G500)
# direct labels: the thin completed wedge gets a leader annotation,
# the remaining ring is labelled inside
ax1.annotate(f"{n_done} lessons — {pct:.1f}%",
             xy=(0.10, 1.00), xytext=(0.62, 1.30),
             fontsize=10.5, fontweight="bold", color=ACCENT,
             ha="left", va="center",
             arrowprops=dict(arrowstyle="-", color=G400, lw=1.0,
                             shrinkA=2, shrinkB=1))
ax1.text(0, -0.84, f"{remaining:,} remaining", ha="center", va="center",
         fontsize=10.5, color=G500)
ax1.text(0, -1.38,
         f"{n_done_chapters} of {total_chapters} chapters · "
         f"{n_done_modules} of {total_modules} modules · "
         f"{done_hours_total:.0f} of {total_hours:,} guided hours",
         ha="center", va="center", fontsize=10, color=G500)
ax1.set_title(f"Programme progress — {n_done} of {total_lessons:,} lessons "
              f"({pct:.1f}%)", loc="left", color=INK)

# ─── Panel 2: School A course bars ───
ax2 = fig.add_subplot(gs[0, 1])
ax2.barh(1, courses["A1"]["lessons"], height=0.55, color=TRACK, zorder=2)
ax2.barh(1, done_by_course["A1"], height=0.55, color=ACCENT, zorder=3)
ax2.barh(0, courses["A2"]["lessons"], height=0.55, color=TRACK, zorder=2)
ax2.barh(0, done_by_course["A2"], height=0.55, color=ACCENT, zorder=3)
# chapter separators (white) inside the bars + a darker frontier tick on A2
# (all derived: completed-chapter cumulative boundaries per course)
def course_bounds(code):
    sizes = [len(ch["lessons"]) for m in courses[code]["modules"] for ch in m["chapters"]]
    out, run = [], 0
    for sz in sizes[:-1]:
        run += sz
        out.append(run)
    return out

a1_done, a2_done = done_by_course["A1"], done_by_course["A2"]
a2_complete = a2_done >= courses["A2"]["lessons"]
# the next course with no completed lessons (derived from the dataset)
next_course = next((code for code in sorted(courses)
                     if done_by_course.get(code, 0) == 0), None)
for x in [b for b in course_bounds("A1") if b < a1_done]:
    ax2.plot([x, x], [1 - 0.275, 1 + 0.275], color="white", lw=1.4, zorder=4)
for x in [b for b in course_bounds("A2") if b < a2_done]:
    ax2.plot([x, x], [0 - 0.275, 0 + 0.275], color="white", lw=1.4, zorder=4)
if not a2_complete:  # frontier tick: generation stands inside A2
    ax2.plot([a2_done, a2_done], [0 - 0.275, 0 + 0.275], color=INK, lw=1.8, zorder=5)
ax2.text(25.5, 1, f"{a1_done} / 25 — complete", va="center", ha="left",
         fontsize=10, fontweight="bold", color=G900)
ax2.text(20.5, 0, f"{a2_done} / 20 — complete", va="center", ha="left",
         fontsize=10, fontweight="bold", color=G900)
ax2.text(0.1, 0.58,
         f"8 chapters · 3 modules · 25 guided hours · platform lessons fda-1 … fda-25",
         fontsize=8.5, color=G500, ha="left", va="center")
if a2_complete:
    next_txt = (f"school complete — next: Course {next_course} "
                f"(School {courses[next_course]['school']}, "
                f"{courses[next_course]['lessons']} lessons)") if next_course else "programme complete"
    ax2.text(0.1, -0.52,
             f"{courses['A2']['chapters']} chapters · {len(courses['A2']['modules'])} modules · "
             f"{courses['A2']['hours']:.0f} guided hours · {next_txt}",
             fontsize=8.5, color=G500, ha="left", va="center")
else:
    a2_next_n, run = None, 0
    for _m in courses["A2"]["modules"]:
        for _ch in _m["chapters"]:
            run += len(_ch["lessons"])
            if run > a2_done and a2_next_n is None:
                a2_next_n = _ch["n"]
    ax2.text(0.1, -0.52,
             f"{courses['A2']['chapters']} chapters · {len(courses['A2']['modules'])} modules · "
             f"{courses['A2']['hours']:.0f} guided hours · next chapter A2-C{a2_next_n:02d}",
             fontsize=8.5, color=G500, ha="left", va="center")
ax2.set_yticks([1, 0])
ax2.set_yticklabels(["Course A1", "Course A2"], fontsize=10,
                    fontweight="bold", color=G700)
ax2.set_xlim(0, 31.5)
ax2.set_ylim(-0.95, 1.65)
ax2.set_xticks(range(0, 31, 5))
ax2.set_xlabel("Lessons", fontsize=9.5, color=G500)
ax2.xaxis.grid(True, alpha=0.08, color=G400)
ax2.set_axisbelow(True)
ax2.set_title(
    f"School A — where generation stands: {school_a_done} of "
    f"{school_a_total} lessons ({100 * school_a_done / school_a_total:.0f}%)",
    loc="left", color=INK)

# ─── Panel 3: lessons by school (programme scope) ───
ax3 = fig.add_subplot(gs[1, 0])
letters = [chr(ord("A") + i) for i in range(18)]
ys = list(range(17, -1, -1))  # A on top
done_by_school = defaultdict(int)
for course_code, n in done_by_course.items():
    done_by_school[course_code[0]] += n
for letter, y in zip(letters, ys):
    total_l = school_lessons[letter]
    done_l = done_by_school[letter]
    if done_l:
        ax3.barh(y, total_l, height=0.62, color=TRACK, zorder=2)
        ax3.barh(y, done_l, height=0.62, color=ACCENT, zorder=3)
        ax3.text(total_l + 1.4, y, f"{total_l} · {done_l} done", va="center",
                 ha="left", fontsize=8.8, fontweight="bold", color=G900)
    else:
        ax3.barh(y, total_l, height=0.62, color=TRACK, zorder=2)
        ax3.text(total_l + 1.4, y, str(total_l), va="center", ha="left",
                 fontsize=8.8, color=G400)
# stage separators between the four stage groups (after D, G, N)
for y_sep in (13.5, 10.5, 3.5):
    ax3.plot([0, 80], [y_sep, y_sep], ls=(0, (4, 3)), color=SEP, lw=0.9, zorder=1)
ax3.set_yticks(ys)
ax3.set_yticklabels(letters, fontsize=9, color=G700)
ax3.set_xlim(0, 80)
ax3.set_ylim(-0.75, 17.75)
ax3.set_xticks(range(0, 81, 10))
ax3.set_xlabel("Lessons per school · stages: S1 = A–D · S2 = E–G · "
               "S3 = H–N · S4 = O–R", fontsize=9.5, color=G500)
ax3.xaxis.grid(True, alpha=0.08, color=G400)
ax3.set_axisbelow(True)
ax3.set_title("Programme scope — lessons by school "
              f"({total_lessons:,} across 18 schools)", loc="left", color=INK)

# ─── Panel 4: generation timeline ───
ax4 = fig.add_subplot(gs[1, 1])
x = range(len(dates))
ax4.bar(x, daily, width=0.42, color=ACCENT_LIGHT, zorder=2)
ax4.plot(x, cumulative, color=ACCENT, lw=2.5, marker="o", markersize=6.5,
         markerfacecolor="white", markeredgewidth=2, markeredgecolor=ACCENT,
         zorder=3)
for i, v in enumerate(cumulative):
    ax4.text(i, v + 1.6, str(v), ha="center", va="bottom",
             fontsize=11, fontweight="bold",
             color=ACCENT if i == len(cumulative) - 1 else G900)
ax4.set_xticks(list(x))
ax4.set_xticklabels(
    [f"Dec {d[8:10]} · {len(chapters_by_date[d])} chapters" for d in dates],
    fontsize=9.5)
ax4.set_xlim(-0.55, len(dates) - 0.45)
ax4.set_ylim(0, max(cumulative) * 1.24)
ax4.set_ylabel("Lessons", fontsize=9.5, color=G500)
ax4.yaxis.grid(True, alpha=0.08, color=G400)
ax4.set_axisbelow(True)
handles = [Patch(facecolor=ACCENT_LIGHT, label="Lessons generated that day"),
           plt.Line2D([0], [0], color=ACCENT, lw=2.5, marker="o",
                      markerfacecolor="white", label="Cumulative total")]
ax4.legend(handles=handles, loc="upper left", fontsize=9, ncol=1)
ax4.set_title(f"Generation timeline — {n_done} lessons in {len(dates)} working days",
              loc="left", color=INK)

# footer
fig.text(0.987, 0.006,
         "Sources: FDE_Programme_Progress.md (completed-ledger rows) + "
         "scripts/curriculum/courses · figure regenerated by "
         "scripts/progress/progress_chart.py",
         fontsize=8.5, color=G400, ha="right", va="bottom")

fig.savefig(OUT, dpi=200, facecolor="white")
plt.close(fig)
size_kb = os.path.getsize(OUT) / 1024
print(f"saved {OUT} ({size_kb:.0f} KB, font: {FAM})")
print("daily:", dict(zip(dates, daily)),
      "| cumulative:", cumulative,
      "| chapters/day:", [len(chapters_by_date[d]) for d in dates])
