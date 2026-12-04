#!/usr/bin/env python3
"""Validate curriculum authoring files for one school against the skeleton.
Usage: python3 validate_school.py <SCHOOL_CODE> [--root DIR] [--skeleton FILE]
"""
import json, os, re, sys, argparse

def words(s):
    return len(str(s).split()) if s else 0

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("school")
    ap.add_argument("--root", default=os.path.dirname(os.path.abspath(__file__)))
    ap.add_argument("--skeleton", default=None)
    args = ap.parse_args()
    X = args.school.strip().upper()
    root = args.root
    sk_path = args.skeleton or os.path.join(root, "skeleton.json")
    skeleton = json.load(open(sk_path, encoding="utf-8"))
    stages = {s["code"]: s for s in skeleton["stages"]}
    school = next((s for s in skeleton["schools"] if s["code"] == X), None)
    if school is None:
        print(f"ERROR: school {X} not found in skeleton"); sys.exit(1)

    errors, warnings = [], []
    E = errors.append
    W = warnings.append

    # ---- school meta file ----
    smeta_path = os.path.join(root, "schools", f"{X}.json")
    if not os.path.exists(smeta_path):
        print(f"ERROR: missing {smeta_path}"); sys.exit(1)
    smeta = json.load(open(smeta_path, encoding="utf-8"))
    if smeta.get("title") != school["title"]:
        E(f"school title mismatch: {smeta.get('title')!r} != skeleton {school['title']!r}")
    for f, minw in [("description", 40), ("purpose", 15), ("fde_relationship", 20)]:
        if words(smeta.get(f, "")) < minw:
            E(f"school {X}: field '{f}' too short (<{minw} words)")
    for f, minc in [("skills", 6), ("outcomes", 5), ("deliverables", 3)]:
        if not isinstance(smeta.get(f), list) or len(smeta.get(f) or []) < minc:
            E(f"school {X}: field '{f}' needs >= {minc} items")
    if words(smeta.get("prerequisites", "")) < 3:
        E(f"school {X}: field 'prerequisites' missing/too short")

    lesson_titles_seen = {}
    chapter_titles_seen = {}
    total_ch = total_les = 0

    for course in school["courses"]:
        code = course["code"]
        cpath = os.path.join(root, "courses", f"{code}.json")
        if not os.path.exists(cpath):
            E(f"missing course file {cpath}"); continue
        c = json.load(open(cpath, encoding="utf-8"))
        for f in ["code", "school", "title", "hours", "tag", "description", "studies",
                  "why_fde", "prerequisites", "technologies", "outcomes", "assignments",
                  "final_assessment", "modules"]:
            if f not in c:
                E(f"{code}: missing field '{f}'")
        if c.get("title") != course["title"]:
            E(f"{code}: title mismatch with skeleton")
        if c.get("hours") != course["hours"]:
            E(f"{code}: hours {c.get('hours')} != skeleton {course['hours']}")
        if c.get("school") != X:
            E(f"{code}: school field must be '{X}'")
        if words(c.get("description", "")) < 30:
            E(f"{code}: description too short (<30 words)")
        if not isinstance(c.get("studies"), list) or len(c.get("studies") or []) < 4:
            E(f"{code}: 'studies' needs >= 4 items")
        if words(c.get("why_fde", "")) < 12:
            E(f"{code}: 'why_fde' too short")
        if words(c.get("prerequisites", "")) < 3:
            E(f"{code}: 'prerequisites' too short")
        for f, minc in [("technologies", 3), ("outcomes", 5), ("assignments", 2)]:
            if not isinstance(c.get(f), list) or len(c.get(f) or []) < minc:
                E(f"{code}: '{f}' needs >= {minc} items")
        if words(c.get("final_assessment", "")) < 6:
            E(f"{code}: 'final_assessment' too short")

        mods = c.get("modules", [])
        sk_mods = course["modules"]
        if [m.get("code") for m in mods] != [m["code"] for m in sk_mods]:
            E(f"{code}: module codes/order do not match skeleton: {[m.get('code') for m in mods]}")
        ch_n = 0
        for m, skm in zip(mods, sk_mods):
            mc = m.get("code", "?")
            if m.get("title") != skm["title"]:
                E(f"{mc}: title mismatch with skeleton")
            if m.get("hours") != skm["hours"]:
                E(f"{mc}: hours {m.get('hours')} != skeleton {skm['hours']}")
            if words(m.get("description", "")) < 25:
                E(f"{mc}: description too short (<25 words)")
            if words(m.get("purpose", "")) < 8:
                E(f"{mc}: 'purpose' too short")
            if words(m.get("why_important", "")) < 6:
                E(f"{mc}: 'why_important' too short")
            if words(m.get("prerequisites", "")) < 2:
                E(f"{mc}: 'prerequisites' too short")
            for f, minc in [("concepts_skills", 4), ("objectives", 3), ("activities", 2), ("competencies", 3)]:
                if not isinstance(m.get(f), list) or len(m.get(f) or []) < minc:
                    E(f"{mc}: '{f}' needs >= {minc} items")

            chapters = m.get("chapters", [])
            if not (2 <= len(chapters) <= 3):
                E(f"{mc}: has {len(chapters)} chapters; must be 2 or 3")
            ch_sum = 0.0
            for ch in chapters:
                ch_n += 1
                if ch.get("n") != ch_n:
                    E(f"{mc}: chapter 'n' must be {ch_n}, got {ch.get('n')}")
                cht = ch.get("title", "?")
                if cht in chapter_titles_seen:
                    E(f"duplicate chapter title within school: {cht!r}")
                chapter_titles_seen[cht] = code
                if words(cht) < 3:
                    E(f"{code}-C{ch_n:02d}: chapter title too short/vague: {cht!r}")
                if words(ch.get("description", "")) < 20:
                    E(f"{code}-C{ch_n:02d}: description too short (<20 words)")
                if words(ch.get("understanding", "")) < 8:
                    E(f"{code}-C{ch_n:02d}: 'understanding' too short")
                if words(ch.get("why_important", "")) < 4:
                    E(f"{code}-C{ch_n:02d}: 'why_important' too short")
                if words(ch.get("prereq_concepts", "")) < 3:
                    E(f"{code}-C{ch_n:02d}: 'prereq_concepts' too short")
                for f, minc in [("terms", 4), ("examples", 2), ("applications", 2), ("exercises", 2), ("outcomes", 3)]:
                    if not isinstance(ch.get(f), list) or len(ch.get(f) or []) < minc:
                        E(f"{code}-C{ch_n:02d}: '{f}' needs >= {minc} items")
                lessons = ch.get("lessons", [])
                if not (3 <= len(lessons) <= 5):
                    E(f"{code}-C{ch_n:02d}: has {len(lessons)} lessons; must be 3-5")
                les_sum = 0.0
                for i, les in enumerate(lessons, 1):
                    lt = les.get("title", "?")
                    if les.get("n") != i:
                        E(f"{code}-C{ch_n:02d}: lesson 'n' must be {i}, got {les.get('n')}")
                    if lt in lesson_titles_seen:
                        E(f"duplicate lesson title within school: {lt!r} (also in {lesson_titles_seen[lt]})")
                    lesson_titles_seen[lt] = code
                    if words(lt) < 3:
                        E(f"{code}-C{ch_n:02d}-L{i:02d}: lesson title too short/vague: {lt!r}")
                    if words(les.get("description", "")) < 15:
                        E(f"{code}-C{ch_n:02d}-L{i:02d} '{lt}': description too short (<15 words)")
                    for f, minc in [("concepts", 2), ("topics", 3), ("terms", 2)]:
                        if not isinstance(les.get(f), list) or len(les.get(f) or []) < minc:
                            E(f"{code}-C{ch_n:02d}-L{i:02d}: '{f}' needs >= {minc} items")
                    for f in ["example", "hands_on", "objective", "outcome"]:
                        if words(les.get(f, "")) < 4:
                            E(f"{code}-C{ch_n:02d}-L{i:02d}: '{f}' too short")
                    h = les.get("hours")
                    if not isinstance(h, (int, float)) or h is None:
                        E(f"{code}-C{ch_n:02d}-L{i:02d}: hours missing")
                    else:
                        if not (0.5 <= h <= 3.0) or abs(h * 2 - round(h * 2)) > 1e-9:
                            E(f"{code}-C{ch_n:02d}-L{i:02d}: hours {h} invalid (0.5-3.0 in 0.5 steps)")
                        les_sum += h
                if abs(les_sum - ch.get("hours", 0)) > 0.01:
                    E(f"{code}-C{ch_n:02d}: lesson hours sum {les_sum} != chapter hours {ch.get('hours')}")
                ch_sum += ch.get("hours", 0)
                total_les += len(lessons)
                total_ch += 1
            if abs(ch_sum - skm["hours"]) > 0.01:
                E(f"{mc}: chapter hours sum {ch_sum} != module hours {skm['hours']}")

    print(f"[{X}] courses={len(school['courses'])} chapters={total_ch} lessons={total_les}")
    for w in warnings:
        print("WARN:", w)
    if errors:
        for e in errors:
            print("ERROR:", e)
        print(f"FAIL — {len(errors)} error(s)")
        sys.exit(1)
    print("PASS")

if __name__ == "__main__":
    main()
