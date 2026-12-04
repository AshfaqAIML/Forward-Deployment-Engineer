#!/usr/bin/env python3
"""Validator for FDE Master Curriculum data files.

Usage:
    python3 validate.py curriculum/school_a_c01.py    # single course file
    python3 validate.py curriculum/school_a.py          # single school profile
    python3 validate.py all                            # full programme check

Exit code 0 = pass, 1 = failures found.
"""
import os
import re
import sys
import importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))
CURR = os.path.join(HERE, "curriculum")

LESSON_HOURS = {0.5, 0.75, 1, 1.0, 1.5, 2, 2.0}
BANNED_TITLES = {
    "basics", "advanced topics", "miscellaneous", "other topics", "overview",
    "introduction", "key concepts", "core concepts", "fundamentals",
    "getting started", "concepts", "topics", "applications", "summary",
}
BAD_CHARS = re.compile(r"[\u2018\u2019\u201c\u201d\u2013\u2014\u2026\u00b7\u2022\u2192\u2705\u274c\u2b50]")
MARKDOWN = re.compile(r"(\*\*|^#|\`|\|{2})")
NON_ASCII = re.compile(r"[^\x20-\x7E\n]")

COURSE_KEYS = ["title", "stage", "track", "description", "study", "why_fde", "prerequisites",
               "tech", "outcomes", "assessments", "assignments", "project", "modules"]
MODULE_KEYS = ["title", "description", "purpose", "concepts", "why", "prerequisites",
               "objectives", "activities", "competencies", "chapters"]
CHAPTER_KEYS = ["title", "description", "understand", "why", "topics", "terms", "examples",
                "demos", "applications", "exercises", "prerequisites", "outcomes", "lessons"]
LESSON_KEYS = ["title", "description", "concepts", "topics", "objectives", "terms",
               "examples", "demos", "activities", "outcome", "hours"]
SCHOOL_KEYS = ["code", "title", "stage", "tagline", "description", "purpose", "fde_relevance",
               "prerequisites", "skills", "outcomes", "deliverables", "expected_courses"]


def load_module(path):
    spec = importlib.util.spec_from_file_location("curdata_" + os.path.basename(path).replace(".", "_"), path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class Report:
    def __init__(self, name):
        self.name = name
        self.fails = []
        self.warns = []

    def fail(self, msg):
        self.fails.append(msg)

    def warn(self, msg):
        self.warns.append(msg)

    def dump(self):
        for w in self.warns:
            print(f"  WARN {w}")
        for f in self.fails:
            print(f"  FAIL {f}")
        status = "PASS" if not self.fails else "FAIL"
        print(f"[{status}] {self.name}  ({len(self.fails)} fail, {len(self.warns)} warn)")
        return 0 if not self.fails else 1


def is_str_list(v, n=1):
    return isinstance(v, list) and len(v) >= n and all(isinstance(x, str) for x in v)


def wc(s):
    return len(s.split()) if isinstance(s, str) else 0


def check_text(r, ctx, s, min_words=0):
    if not isinstance(s, str) or not s.strip():
        r.fail(f"{ctx}: empty or not a string")
        return
    if s != s.strip():
        r.fail(f"{ctx}: leading/trailing whitespace")
    if BAD_CHARS.search(s):
        r.fail(f"{ctx}: contains smart punctuation/emoji characters")
    if NON_ASCII.search(s):
        r.fail(f"{ctx}: contains non-ASCII characters")
    if MARKDOWN.search(s):
        r.fail(f"{ctx}: contains markdown artifacts")
    if min_words and wc(s) < min_words:
        r.fail(f"{ctx}: description too short ({wc(s)} words, need {min_words})")


def check_list(r, ctx, v, min_items, min_words=0, join=False):
    if not is_str_list(v, min_items):
        r.fail(f"{ctx}: expected list of >= {min_items} strings")
        return
    for i, item in enumerate(v):
        check_text(r, f"{ctx}[{i}]", item, min_words)


def check_title(r, ctx, t):
    if not isinstance(t, str) or len(t.strip()) < 12:
        r.fail(f"{ctx}: title too short/empty: {t!r}")
        return
    base = t.strip().lower().rstrip("!?.")
    if base in BANNED_TITLES:
        r.fail(f"{ctx}: banned vague title: {t!r}")
    if not t.strip()[0].isupper():
        r.fail(f"{ctx}: title should start with a capital letter: {t!r}")


def validate_lesson(r, idx, L):
    ctx = f"Lesson[{idx}]"
    if not isinstance(L, dict):
        r.fail(f"{ctx}: not a dict")
        return
    missing = [k for k in LESSON_KEYS if k not in L]
    if missing:
        r.fail(f"{ctx}: missing keys {missing}")
        return
    extra = [k for k in L if k not in LESSON_KEYS]
    if extra:
        r.warn(f"{ctx}: unknown keys {extra}")
    check_title(r, f"{ctx}.title", L["title"])
    check_text(r, f"{ctx}.description", L["description"], min_words=12)
    check_list(r, f"{ctx}.concepts", L["concepts"], 2)
    check_list(r, f"{ctx}.topics", L["topics"], 3)
    check_list(r, f"{ctx}.objectives", L["objectives"], 2)
    check_list(r, f"{ctx}.terms", L["terms"], 2)
    check_list(r, f"{ctx}.examples", L["examples"], 1)
    check_list(r, f"{ctx}.demos", L["demos"], 0)
    check_list(r, f"{ctx}.activities", L["activities"], 1)
    check_text(r, f"{ctx}.outcome", L["outcome"], min_words=8)
    if L["hours"] not in LESSON_HOURS:
        r.fail(f"{ctx}.hours: invalid value {L['hours']!r} (use 0.5/0.75/1/1.5/2)")
    if not L["demos"] and "code" not in L["title"].lower() and wc(L["description"]) > 0:
        pass  # demos optional; no check


def validate_chapter(r, idx, C):
    ctx = f"Chapter[{idx}]"
    if not isinstance(C, dict):
        r.fail(f"{ctx}: not a dict")
        return
    missing = [k for k in CHAPTER_KEYS if k not in C]
    if missing:
        r.fail(f"{ctx}: missing keys {missing}")
        return
    extra = [k for k in C if k not in CHAPTER_KEYS]
    if extra:
        r.warn(f"{ctx}: unknown keys {extra}")
    check_title(r, f"{ctx}.title", C["title"])
    check_text(r, f"{ctx}.description", C["description"], min_words=20)
    check_text(r, f"{ctx}.understand", C["understand"], min_words=10)
    check_text(r, f"{ctx}.why", C["why"], min_words=6)
    check_list(r, f"{ctx}.topics", C["topics"], 4)
    check_list(r, f"{ctx}.terms", C["terms"], 4)
    check_list(r, f"{ctx}.examples", C["examples"], 2)
    check_list(r, f"{ctx}.demos", C["demos"], 0)
    check_list(r, f"{ctx}.applications", C["applications"], 2)
    check_list(r, f"{ctx}.exercises", C["exercises"], 2)
    check_list(r, f"{ctx}.prerequisites", C["prerequisites"], 1)
    check_list(r, f"{ctx}.outcomes", C["outcomes"], 3)
    lessons = C["lessons"]
    if not isinstance(lessons, list) or len(lessons) < 3:
        r.fail(f"{ctx}: needs at least 3 lessons (found {len(lessons) if isinstance(lessons, list) else 0})")
        return
    if len(lessons) > 7:
        r.warn(f"{ctx}: {len(lessons)} lessons (keep 3-6, foundational may reach 7)")
    for i, L in enumerate(lessons):
        validate_lesson(r, i, L)
    seen = set()
    for i, L in enumerate(lessons):
        t = L.get("title", "").strip().lower()
        if t in seen:
            r.fail(f"{ctx} Lesson[{i}]: duplicate lesson title {L['title']!r}")
        seen.add(t)


def validate_module(r, idx, M):
    ctx = f"Module[{idx}]"
    if not isinstance(M, dict):
        r.fail(f"{ctx}: not a dict")
        return
    missing = [k for k in MODULE_KEYS if k not in M]
    if missing:
        r.fail(f"{ctx}: missing keys {missing}")
        return
    extra = [k for k in M if k not in MODULE_KEYS]
    if extra:
        r.warn(f"{ctx}: unknown keys {extra}")
    check_title(r, f"{ctx}.title", M["title"])
    check_text(r, f"{ctx}.description", M["description"], min_words=30)
    check_text(r, f"{ctx}.purpose", M["purpose"], min_words=10)
    check_list(r, f"{ctx}.concepts", M["concepts"], 5)
    check_text(r, f"{ctx}.why", M["why"], min_words=8)
    check_list(r, f"{ctx}.prerequisites", M["prerequisites"], 2)
    check_list(r, f"{ctx}.objectives", M["objectives"], 4)
    check_list(r, f"{ctx}.activities", M["activities"], 3)
    check_list(r, f"{ctx}.competencies", M["competencies"], 4)
    chapters = M["chapters"]
    if not isinstance(chapters, list) or not (2 <= len(chapters) <= 4):
        r.fail(f"{ctx}: needs 2-4 chapters (found {len(chapters) if isinstance(chapters, list) else 0})")
        return
    seen = set()
    for i, C in enumerate(chapters):
        validate_chapter(r, i, C)
        t = C.get("title", "").strip().lower()
        if t in seen:
            r.fail(f"{ctx}: duplicate chapter title {C['title']!r}")
        seen.add(t)


def validate_course_dict(r, C):
    missing = [k for k in COURSE_KEYS if k not in C]
    if missing:
        r.fail(f"course: missing keys {missing}")
        return
    extra = [k for k in C if k not in COURSE_KEYS]
    if extra:
        r.warn(f"course: unknown keys {extra}")
    check_title(r, "course.title", C["title"])
    if C["stage"] not in (1, 2, 3, 4):
        r.fail("course.stage must be 1-4")
    if C["track"] not in ("Core", "Specialization"):
        r.fail("course.track must be 'Core' or 'Specialization'")
    check_text(r, "course.description", C["description"], min_words=40)
    check_list(r, "course.study", C["study"], 6)
    check_text(r, "course.why_fde", C["why_fde"], min_words=25)
    if not isinstance(C["prerequisites"], list) or not all(isinstance(x, str) for x in C["prerequisites"]):
        r.fail("course.prerequisites must be a list of strings (may be empty)")
    check_list(r, "course.tech", C["tech"], 4)
    check_list(r, "course.outcomes", C["outcomes"], 6)
    check_list(r, "course.assessments", C["assessments"], 3)
    check_list(r, "course.assignments", C["assignments"], 3)
    check_text(r, "course.project", C["project"], min_words=10)
    modules = C["modules"]
    if not isinstance(modules, list) or not (2 <= len(modules) <= 5):
        r.fail(f"course.modules: needs 2-5 modules (found {len(modules) if isinstance(modules, list) else 0})")
        return
    seen = set()
    for i, M in enumerate(modules):
        validate_module(r, i, M)
        t = M.get("title", "").strip().lower()
        if t in seen:
            r.fail(f"course: duplicate module title {M['title']!r}")
        seen.add(t)
    # anti-template check: unique first four words of lesson descriptions
    first4 = {}
    for mi, M in enumerate(modules):
        for ci, C2 in enumerate(M.get("chapters", [])):
            for li, L in enumerate(C2.get("lessons", [])):
                key = " ".join(L["description"].split()[:4]).lower()
                where = f"M{mi} C{ci} L{li}"
                if key in first4:
                    r.fail(f"lesson descriptions repeat opening words ({first4[key]} vs {where}): '{L['title'][:40]}'")
                else:
                    first4[key] = where


def validate_course_file(path):
    r = Report(os.path.basename(path))
    try:
        mod = load_module(path)
    except Exception as e:
        r.fail(f"cannot import file: {e}")
        return r.dump()
    if hasattr(mod, "COURSE"):
        validate_course_dict(r, mod.COURSE)
    else:
        r.fail("no COURSE dict found")
    if hasattr(mod, "EXTRA_MODULES"):
        for i, M in enumerate(mod.EXTRA_MODULES):
            validate_module(r, i, M)
    return r.dump()


def validate_school_profile(path):
    r = Report(os.path.basename(path))
    try:
        mod = load_module(path)
    except Exception as e:
        r.fail(f"cannot import file: {e}")
        return r.dump()
    if not hasattr(mod, "SCHOOL"):
        r.fail("no SCHOOL dict found")
        return r.dump()
    S = mod.SCHOOL
    missing = [k for k in SCHOOL_KEYS if k not in S]
    if missing:
        r.fail(f"school: missing keys {missing}")
        return r.dump()
    check_title(r, "school.title", S["title"])
    check_text(r, "school.description", S["description"], min_words=40)
    check_text(r, "school.purpose", S["purpose"], min_words=25)
    check_text(r, "school.fde_relevance", S["fde_relevance"], min_words=25)
    check_list(r, "school.skills", S["skills"], 6)
    check_list(r, "school.outcomes", S["outcomes"], 5)
    check_list(r, "school.deliverables", S["deliverables"], 3)
    if not is_str_list(S["expected_courses"], 1):
        r.fail("school.expected_courses must be a non-empty list of course codes")
    if S["code"] not in "ABCDEFGHIJKLMNOPQR" or len(S["code"]) != 1:
        r.fail(f"school.code invalid: {S['code']!r}")
    if S["stage"] not in (1, 2, 3, 4):
        r.fail("school.stage must be 1-4")
    return r.dump()


def validate_all():
    sys.path.insert(0, HERE)
    import curriculum
    total_fail = 0
    try:
        prog = curriculum.load_programme()
    except Exception as e:
        print(f"[FAIL] programme assembly: {e}")
        return 1
    # global duplicate lesson titles
    seen = {}
    for s in prog["schools"]:
        for c in s["courses"]:
            for m in c["modules"]:
                for ch in m["chapters"]:
                    for L in ch["lessons"]:
                        t = L["title"].strip().lower()
                        if t in seen:
                            print(f"  FAIL duplicate lesson title across programme: '{L['title']}' ({seen[t]} and {L['code']})")
                            total_fail += 1
                        else:
                            seen[t] = L["code"]
    for s in prog["schools"]:
        got = [c["code"] for c in s["courses"]]
        want = s["expected_courses"]
        if got != want:
            print(f"  FAIL school {s['code']}: course files {got} != expected {want}")
            total_fail += 1
        chapters_n = sum(len(m["chapters"]) for c in s["courses"] for m in c["modules"])
        lessons_n = sum(len(ch["lessons"]) for c in s["courses"] for m in c["modules"] for ch in m["chapters"])
        print(f"  {s['code']}: {len(s['courses'])} courses, {len(s['modules'])} modules, "
              f"{chapters_n} chapters, {lessons_n} lessons, {s['hours']:g}h - {s['title']}")
    tot = prog["totals"]
    print(f"  TOTAL: {tot['schools']} schools | {tot['courses']} courses | {tot['modules']} modules | "
          f"{tot['chapters']} chapters | {tot['lessons']} lessons | {tot['hours']:g} guided hours")
    print("[PASS] programme assembly and global duplicate check" if total_fail == 0
          else f"[FAIL] programme check ({total_fail} failures)")
    return 0 if total_fail == 0 else 1


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    arg = sys.argv[1]
    if arg == "all":
        return validate_all()
    path = arg if os.path.isabs(arg) else os.path.join(HERE, arg)
    if not os.path.exists(path):
        print(f"file not found: {path}")
        return 2
    base = os.path.basename(path)
    if re.match(r"^school_[a-r]\.py$", base):
        return validate_school_profile(path)
    return validate_course_file(path)


if __name__ == "__main__":
    sys.exit(main())
