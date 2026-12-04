#!/usr/bin/env python3
"""Loader: assembles the FDE Master Curriculum programme from data files.

Data layout (under scripts/curriculum/):
    school_<letter>.py          SCHOOL profile (expected_courses lists course codes)
    school_<letter>_c<NN>.py     COURSE content (NN zero-padded, e.g. c01, c02)
    school_<letter>_c<NN>b.py    optional EXTRA_MODULES continuation file

Codes are computed here (never in the data files):
    course  -> e.g. B2                    (from filename: school_b_c02.py)
    module  -> B2-M01                     (order within course)
    chapter -> B2-C04                     (course-wide sequential across modules)
    lesson  -> B2-C04-L03                 (order within chapter)

Hours are the sum of lesson hours at every level.
"""
import glob
import importlib.util
import os
import re

CURR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "curriculum")
LETTERS = list("abcdefghijklmnopqr")  # lowercase for filenames; codes use .upper()
ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII",
         "XIII", "XIV", "XV", "XVI", "XVII", "XVIII"]


def _load(path):
    key = os.path.basename(path).replace(".", "_").replace("-", "_")
    spec = importlib.util.spec_from_file_location(key, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _course_files(letter):
    pattern = os.path.join(CURR, f"school_{letter}_c*.py")
    files = [f for f in glob.glob(pattern) if not re.search(r"_c\d{2}b\.py$", f)]
    return sorted(files)


def _extra_files(letter):
    pattern = os.path.join(CURR, f"school_{letter}_c*b.py")
    return sorted(glob.glob(pattern))


def _course_code_from_path(path):
    m = re.search(r"_c(\d{2})", os.path.basename(path))
    if not m:
        raise ValueError(f"cannot derive course code from {path}")
    return m.group(1)


def load_programme():
    schools = []
    for letter in LETTERS:
        profile_path = os.path.join(CURR, f"school_{letter}.py")
        if not os.path.exists(profile_path):
            continue
        S = dict(_load(profile_path).SCHOOL)
        S["code"] = S["code"].upper()
        S["part"] = ROMAN[len(schools)]
        courses = []
        for cpath in _course_files(letter):
            mod = _load(cpath)
            C = dict(mod.COURSE)
            num = _course_code_from_path(cpath)
            C["code"] = f"{letter.upper()}{int(num)}"
            C["school_code"] = letter.upper()
            modules = list(C.get("modules", []))
            # continuation files: same NN with b suffix
            bfile = cpath.replace(".py", "b.py")
            if os.path.exists(bfile):
                emod = _load(bfile)
                if hasattr(emod, "EXTRA_MODULES"):
                    modules.extend(emod.EXTRA_MODULES)
            ch_seq = 0
            tot_hours = 0.0
            tot_chapters = 0
            tot_lessons = 0
            for mi, M in enumerate(modules):
                M = dict(M)
                M["code"] = f"{C['code']}-M{mi + 1:02d}"
                m_chapters = []
                m_hours = 0.0
                for ch in M["chapters"]:
                    ch = dict(ch)
                    ch_seq += 1
                    ch["code"] = f"{C['code']}-C{ch_seq:02d}"
                    ch["module_code"] = M["code"]
                    lessons = []
                    l_hours = 0.0
                    for li, L in enumerate(ch["lessons"]):
                        L = dict(L)
                        L["code"] = f"{ch['code']}-L{li + 1:02d}"
                        l_hours += float(L.get("hours", 1))
                        lessons.append(L)
                    ch["lessons"] = lessons
                    ch["hours"] = round(l_hours, 2)
                    m_hours += l_hours
                    m_chapters.append(ch)
                M["chapters"] = m_chapters
                M["hours"] = round(m_hours, 2)
                M["chapter_count"] = len(m_chapters)
                M["lesson_count"] = sum(len(c["lessons"]) for c in m_chapters)
                tot_hours += m_hours
                tot_chapters += len(m_chapters)
                tot_lessons += M["lesson_count"]
                modules[mi] = M  # store the processed copy back into the list
            C["modules"] = modules
            C["hours"] = round(tot_hours, 2)
            C["chapter_count"] = tot_chapters
            C["lesson_count"] = tot_lessons
            courses.append(C)
        S["courses"] = courses
        S["modules"] = [m for c in courses for m in c["modules"]]
        S["hours"] = round(sum(c["hours"] for c in courses), 2)
        S["chapter_count"] = sum(c["chapter_count"] for c in courses)
        S["lesson_count"] = sum(c["lesson_count"] for c in courses)
        schools.append(S)

    totals = {
        "schools": len(schools),
        "courses": sum(len(s["courses"]) for s in schools),
        "modules": sum(len(s["modules"]) for s in schools),
        "chapters": sum(s["chapter_count"] for s in schools),
        "lessons": sum(s["lesson_count"] for s in schools),
        "hours": round(sum(s["hours"] for s in schools), 2),
    }
    by_stage = {}
    for s in schools:
        for c in s["courses"]:
            st = c["stage"]
            d = by_stage.setdefault(st, {"courses": 0, "hours": 0.0})
            d["courses"] += 1
            d["hours"] += c["hours"]
    totals["by_stage"] = by_stage
    return {"schools": schools, "totals": totals}


def course_by_code(prog, code):
    for s in prog["schools"]:
        for c in s["courses"]:
            if c["code"] == code:
                return c
    return None


def all_lessons(prog):
    for s in prog["schools"]:
        for c in s["courses"]:
            for m in c["modules"]:
                for ch in m["chapters"]:
                    for L in ch["lessons"]:
                        yield {"school": s, "course": c, "module": m, "chapter": ch, "lesson": L}


if __name__ == "__main__":
    prog = load_programme()
    t = prog["totals"]
    for s in prog["schools"]:
        print(f"{s['code']}: {s['title']} | courses={len(s['courses'])} "
              f"modules={len(s['modules'])} chapters={s['chapter_count']} "
              f"lessons={s['lesson_count']} hours={s['hours']:g}")
    print(f"TOTAL {t['schools']} schools {t['courses']} courses {t['modules']} modules "
          f"{t['chapters']} chapters {t['lessons']} lessons {t['hours']:g}h")
