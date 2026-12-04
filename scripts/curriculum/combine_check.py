#!/usr/bin/env python3
"""Global cross-school consistency check for the curriculum dataset."""
import json, os, sys
from collections import Counter

ROOT = os.path.dirname(os.path.abspath(__file__))
sk = json.load(open(os.path.join(ROOT, "skeleton.json"), encoding="utf-8"))

lesson_titles = Counter()
chapter_titles = Counter()
lesson_codes = Counter()
n_course = n_mod = n_ch = n_les = 0
hours_total = 0.0

for school in sk["schools"]:
    X = school["code"]
    smeta = json.load(open(os.path.join(ROOT, "schools", f"{X}.json"), encoding="utf-8"))
    assert smeta["title"] == school["title"], X
    for course in school["courses"]:
        c = json.load(open(os.path.join(ROOT, "courses", f"{course['code']}.json"), encoding="utf-8"))
        n_course += 1
        for m in c["modules"]:
            n_mod += 1
            for ch in m["chapters"]:
                n_ch += 1
                chapter_titles[ch["title"]] += 1
                for les in ch["lessons"]:
                    n_les += 1
                    hours_total += les["hours"]
                    lesson_titles[les["title"]] += 1

dup_les = {t: n for t, n in lesson_titles.items() if n > 1}
dup_ch = {t: n for t, n in chapter_titles.items() if n > 1}
print(f"schools=18 courses={n_course} modules={n_mod} chapters={n_ch} lessons={n_les} lesson_hours_sum={hours_total}")
print(f"duplicate lesson titles: {len(dup_les)}")
for t, n in sorted(dup_les.items()):
    print(f"  {n}x  {t}")
print(f"duplicate chapter titles: {len(dup_ch)}")
for t, n in sorted(dup_ch.items()):
    print(f"  {n}x  {t}")
sys.exit(1 if (dup_les or dup_ch) else 0)
