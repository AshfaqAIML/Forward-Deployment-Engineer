"""Validate the curriculum data: IDs, prerequisites, hours, duplicates, totals."""

import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from meta import STAGES
from s01 import S1
from s02 import S2
from s03 import S3
from s04 import S4
from s05 import S5
from s06 import S6
from s07 import S7
from s08 import S8
from s09 import S9
from s10 import S10
from s11 import S11
from s12 import S12
from s13 import S13
from s14 import S14
from s15 import S15
from s16 import S16
from s17 import S17
from s18 import S18

SCHOOLS = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18]

STAGE_OF = {}
for s in SCHOOLS:
    num = s["num"]
    stage = 1 if num <= 6 else 2 if num <= 12 else 3 if num <= 17 else 4
    STAGE_OF[num] = stage

errors = []
warnings = []

# 1. School numbering 1..18
nums = [s["num"] for s in SCHOOLS]
if nums != list(range(1, 19)):
    errors.append(f"School numbering broken: {nums}")

all_titles = {}
for s in SCHOOLS:
    sn = s["num"]
    # 2. prerequisite references valid and backward-only
    for p in s["prereqs"]:
        if p not in nums:
            errors.append(f"S{sn}: prerequisite S{p} does not exist")
        elif p >= sn:
            errors.append(f"S{sn}: prerequisite S{p} is not backward")
    # 3. course numbering continuity
    cnums = [c["num"] for c in s["courses"]]
    if cnums != list(range(1, len(cnums) + 1)):
        errors.append(f"S{sn}: course numbering broken: {cnums}")
    for c in s["courses"]:
        mnums = [m["num"] for m in c["modules"]]
        if mnums != list(range(1, len(mnums) + 1)):
            errors.append(f"S{sn}-C{c['num']}: module numbering broken: {mnums}")
        for m in c["modules"]:
            chnums = [ch["num"] for ch in m["chapters"]]
            if chnums != list(range(1, len(chnums) + 1)):
                errors.append(f"S{sn}-C{c['num']}-M{m['num']}: chapter numbering broken: {chnums}")
            for ch in m["chapters"]:
                cid = f"S{sn}-C{c['num']}-M{m['num']}-Ch{ch['num']}"
                # 4. content sanity
                for field in ("title", "scope", "outcome", "exercise"):
                    v = ch.get(field)
                    if not v or not v.strip():
                        errors.append(f"{cid}: empty {field}")
                if ch["tag"] not in ("core", "optional", "specialization"):
                    errors.append(f"{cid}: bad tag {ch['tag']}")
                lessons = ch.get("lessons") or []
                if len(lessons) < 2:
                    warnings.append(f"{cid}: only {len(lessons)} lessons")
                if any((not l or not l.strip()) for l in lessons):
                    errors.append(f"{cid}: empty lesson title")
                if not isinstance(ch["hours"], (int, float)) or ch["hours"] <= 0:
                    errors.append(f"{cid}: bad hours {ch['hours']}")
                # 5. duplicate chapter titles within school
                t = (sn, ch["title"])
                if t in all_titles:
                    errors.append(f"Duplicate chapter title in S{sn}: {ch['title']!r}")
                all_titles[t] = cid
            if m["tag"] not in ("core", "optional", "specialization"):
                errors.append(f"S{sn}-C{c['num']}-M{m['num']}: bad module tag")
        if c["tag"] not in ("core", "optional", "specialization"):
            errors.append(f"S{sn}-C{c['num']}: bad course tag")

# 6. Global duplicate module/course titles check (informational)
mod_titles = {}
for s in SCHOOLS:
    for c in s["courses"]:
        for m in c["modules"]:
            key = (s["num"], m["title"])
            if key in mod_titles:
                errors.append(f"Duplicate module title in S{s['num']}: {m['title']!r}")
            mod_titles[key] = True

# ---- Summaries ----
def fmt(x):
    return f"{x:g}"

total_ch = 0
total_lessons = 0
total_hours = 0.0
tag_hours = {"core": 0.0, "optional": 0.0, "specialization": 0.0}
tag_ch = {"core": 0, "optional": 0, "specialization": 0}
stage_hours = {1: 0.0, 2: 0.0, 3: 0.0, 4: 0.0}
stage_ch = {1: 0, 2: 0, 3: 0, 4: 0}

print("=" * 96)
print(f"{'School':<52} {'Courses':>7} {'Modules':>8} {'Chapters':>8} {'Lessons':>8} {'Hours':>7}")
print("=" * 96)
for s in SCHOOLS:
    sch_hours = 0.0
    ch_count = 0
    ls_count = 0
    mod_count = 0
    for c in s["courses"]:
        for m in c["modules"]:
            mod_count += 1
            for ch in m["chapters"]:
                ch_count += 1
                ls_count += len(ch["lessons"])
                sch_hours += ch["hours"]
                tag_hours[ch["tag"]] += ch["hours"]
                tag_ch[ch["tag"]] += 1
    total_ch += ch_count
    total_lessons += ls_count
    total_hours += sch_hours
    stage_hours[STAGE_OF[s["num"]]] += sch_hours
    stage_ch[STAGE_OF[s["num"]]] += ch_count
    print(f"S{s['num']:<2} {s['name'][:48]:<48} {len(s['courses']):>7} {mod_count:>8} {ch_count:>8} {ls_count:>8} {fmt(sch_hours):>7}")

print("-" * 96)
print(f"{'TOTAL':<57} {sum(len(s['courses']) for s in SCHOOLS):>7} {len(mod_titles):>8} {total_ch:>8} {total_lessons:>8} {fmt(total_hours):>7}")
print()
print("Stage breakdown:")
for st in STAGES:
    print(f"  Stage {st['num']} ({st['name']}): schools {st['schools']}, {stage_ch[st['num']]} chapters, {fmt(stage_hours[st['num']])} hours")
print()
print(f"Tag split: core={tag_ch['core']} chapters / {fmt(tag_hours['core'])}h; "
      f"optional={tag_ch['optional']} ch / {fmt(tag_hours['optional'])}h; "
      f"specialization={tag_ch['specialization']} ch / {fmt(tag_hours['specialization'])}h")
print()
print("School projects (for project ladder):")
for s in SCHOOLS:
    print(f"  S{s['num']}: {s['project']['name']}")

print()
if warnings:
    print(f"WARNINGS ({len(warnings)}):")
    for w in warnings[:20]:
        print(f"  - {w}")
if errors:
    print(f"ERRORS ({len(errors)}):")
    for e in errors[:40]:
        print(f"  - {e}")
    sys.exit(1)
print("VALIDATION PASSED - no errors.")
