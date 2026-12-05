#!/usr/bin/env python3
"""Build, validate and export the FDE Master Curriculum v1.0.

Reads the seven data files (Schools A-R), applies the unified ID convention
([Course]-M[NN], [Course]-C[NN], [Course]-C[NN]-L[NN] with chapters numbered
continuously within each course), validates the structure against the audited
source-of-truth counts (18 schools / 61 courses / 299 modules), estimates hour
ranges, and exports curriculum_v1.json for the docx/xlsx/svg generators.
"""
import json, os, sys, re

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import d_ab, d_cd, d_efg, d_hijk, d_lmn, d_opq, d_r

SCHOOLS = (d_ab.SCHOOLS + d_cd.SCHOOLS + d_efg.SCHOOLS + d_hijk.SCHOOLS
           + d_lmn.SCHOOLS + d_opq.SCHOOLS + d_r.SCHOOLS)

STAGES = ["Orientation", "Beginner", "Core", "Intermediate", "Advanced", "Job readiness"]

# Lesson-duration model (hours correction C-16): minutes per lesson, by course.
DEFAULT_MINUTES = (45, 75)
PROJECT_COURSES = {"R1": (90, 150), "R2": (90, 150), "R4": (90, 180)}


def build():
    out_schools = []
    ids = set()
    counts = {"schools": 0, "courses": 0, "modules": 0, "chapters": 0, "lessons": 0}
    for s in SCHOOLS:
        letter = s["letter"]
        assert letter not in ids, f"duplicate school {letter}"
        ids.add(letter)
        counts["schools"] += 1
        school = {
            "letter": letter,
            "title": s["title"],
            "stage": s["stage"],
            "objective": s["objective"],
            "project": s["project"],
            "courses": [],
        }
        for course_t in s["courses"]:
            code, title, prereq, modules = course_t[0], course_t[1], course_t[2], course_t[3]
            course_note = course_t[4] if len(course_t) > 4 else None
            assert re.fullmatch(r"[A-R]\d", code), f"bad course code {code}"
            assert code[0] == letter, f"course {code} under wrong school {letter}"
            assert code not in ids, f"duplicate course code {code}"
            ids.add(code)
            counts["courses"] += 1
            lo_min, hi_min = PROJECT_COURSES.get(code, DEFAULT_MINUTES)
            course = {"code": code, "title": title, "prereq": prereq,
                      "note": course_note, "modules": [],
                      "hours_lo": 0.0, "hours_hi": 0.0}
            chapter_n = 0
            for m_i, mod_t in enumerate(modules, 1):
                m_title, chapters = mod_t[0], mod_t[1]
                m_note = mod_t[2] if len(mod_t) > 2 else None
                m_code = f"{code}-M{m_i:02d}"
                counts["modules"] += 1
                module = {"code": m_code, "title": m_title, "note": m_note,
                          "chapters": [], "hours_lo": 0.0, "hours_hi": 0.0}
                for ch_t in chapters:
                    ch_title, lessons = ch_t[0], ch_t[1]
                    chapter_n += 1
                    ch_code = f"{code}-C{chapter_n:02d}"
                    counts["chapters"] += 1
                    chapter = {"code": ch_code, "title": ch_title, "lessons": []}
                    for l_i, l_title in enumerate(lessons, 1):
                        l_code = f"{ch_code}-L{l_i:02d}"
                        assert l_code not in ids, f"duplicate lesson id {l_code}"
                        ids.add(l_code)
                        counts["lessons"] += 1
                        chapter["lessons"].append({"code": l_code, "title": l_title})
                    module["hours_lo"] += round(len(lessons) * lo_min / 60.0 * 2) / 2
                    module["hours_hi"] += round(len(lessons) * hi_min / 60.0 * 2) / 2
                    module["chapters"].append(chapter)
                course["hours_lo"] += module["hours_lo"]
                course["hours_hi"] += module["hours_hi"]
                course["modules"].append(module)
            school["courses"].append(course)
        out_schools.append(school)
    return out_schools, counts, ids


def validate(schools, ids):
    errors, warnings = [], []
    # 1. School set
    letters = [s["letter"] for s in schools]
    if letters != [chr(ord("A") + i) for i in range(18)]:
        errors.append(f"school letters are not A-R in order: {letters}")
    # 2. Audited source counts
    n_courses = sum(len(s["courses"]) for s in schools)
    n_modules = sum(len(c["modules"]) for s in schools for c in s["courses"])
    if n_courses != 61:
        errors.append(f"course count {n_courses} != 61 (audited source count)")
    if n_modules != 299:
        errors.append(f"module count {n_modules} != 299 (audited source count)")
    # 3. Lesson ID convention applied everywhere
    lesson_ids = [l["code"] for s in schools for c in s["courses"]
                  for m in c["modules"] for ch in m["chapters"] for l in ch["lessons"]]
    bad = [l for l in lesson_ids if not re.fullmatch(r"[A-R]\d-C\d\d-L\d\d", l)]
    if bad:
        errors.append(f"{len(bad)} lesson IDs violate the convention, e.g. {bad[:3]}")
    # 4. Chapters per module and lessons per chapter (production-rule ranges)
    for s in schools:
        for c in s["courses"]:
            for m in c["modules"]:
                if not (2 <= len(m["chapters"]) <= 8):
                    warnings.append(f"{m['code']} has {len(m['chapters'])} chapters")
                for ch in m["chapters"]:
                    if not (2 <= len(ch["lessons"]) <= 6):
                        errors.append(f"{ch['code']} has {len(ch['lessons'])} lessons (rule: 2-6)")
    # 5. Prerequisite references point at existing courses
    all_codes = {c["code"] for s in schools for c in s["courses"]}
    order = {code: i for i, code in enumerate(
        [c["code"] for s in schools for c in s["courses"]])}
    for s in schools:
        for c in s["courses"]:
            if not c["prereq"] or c["prereq"].lower().startswith("none"):
                continue
            for ref in re.findall(r"[A-R]\d", c["prereq"]):
                if ref not in all_codes:
                    errors.append(f"{c['code']} references unknown prerequisite {ref}")
                elif order[ref] > order[c["code"]]:
                    errors.append(f"{c['code']} references later course {ref}")
    # 6. Titles unique within each course
    for s in schools:
        for c in s["courses"]:
            lesson_titles = [l["title"] for m in c["modules"]
                             for ch in m["chapters"] for l in ch["lessons"]]
            if len(lesson_titles) != len(set(lesson_titles)):
                dupes = {t for t in lesson_titles if lesson_titles.count(t) > 1}
                errors.append(f"{c['code']} duplicate lesson titles: {dupes}")
    # 7. Stage values
    for s in schools:
        if s["stage"] not in STAGES:
            errors.append(f"school {s['letter']} bad stage {s['stage']}")
    return errors, warnings


def stats(schools):
    lines = []
    tot = {"lo": 0.0, "hi": 0.0}
    for s in schools:
        slo = sum(c["hours_lo"] for c in s["courses"])
        shi = sum(c["hours_hi"] for c in s["courses"])
        tot["lo"] += slo; tot["hi"] += shi
        n_c = len(s["courses"])
        n_m = sum(len(c["modules"]) for c in s["courses"])
        n_l = sum(len(m["chapters"]) and len(ch["lessons"]) for c in s["courses"]
                  for m in c["modules"] for ch in m["chapters"])
        lines.append(f"{s['letter']} [{s['stage']:>13}] {n_c}c {n_m}m {n_l:>3}L  {slo:>6.1f}-{shi:>6.1f}h  {s['title'][:60]}")
    n_lessons = sum(len(ch["lessons"]) for s in schools for c in s["courses"]
                    for m in c["modules"] for ch in m["chapters"])
    lines.append("-" * 100)
    lines.append(f"TOTAL: 18 schools, {sum(len(s['courses']) for s in schools)} courses, "
                 f"{sum(len(c['modules']) for s in schools for c in s['courses'])} modules, "
                 f"{sum(len(m['chapters']) for s in schools for c in s['courses'] for m in c['modules'])} chapters, "
                 f"{n_lessons} lessons, {tot['lo']:.0f}-{tot['hi']:.0f} hours")
    return "\n".join(lines)


if __name__ == "__main__":
    schools, counts, ids = build()
    errors, warnings = validate(schools, ids)
    print("=== STRUCTURE ===")
    print(stats(schools))
    print()
    if warnings:
        print(f"WARNINGS ({len(warnings)}):")
        for w in warnings:
            print("  -", w)
    if errors:
        print(f"ERRORS ({len(errors)}):")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("VALIDATION: PASS (ID convention, counts, prerequisites, rules)")
    out = {
        "programme": {
            "title": "Forward Deployed Engineer - Entry-Level to Job-Ready Programme",
            "subtitle": "Master Curriculum v1.0 (corrected per quality audit)",
            "version": "1.0",
            "date": "6 December 2026",
            "hours_lo": sum(c["hours_lo"] for s in schools for c in s["courses"]),
            "hours_hi": sum(c["hours_hi"] for s in schools for c in s["courses"]),
        },
        "schools": schools,
    }
    path = os.path.join(HERE, "curriculum_v1.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(f"exported {path} ({os.path.getsize(path)//1024} KB)")
