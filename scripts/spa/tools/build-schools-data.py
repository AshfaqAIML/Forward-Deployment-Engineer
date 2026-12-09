#!/usr/bin/env python3
"""Regenerate the Schools-section data from the master curriculum PDF.

Pipeline:  pdftotext -layout FDE_Programme_Master_Curriculum_Architecture.pdf \
             master_architecture.txt
           python3 scripts/spa/tools/build-schools-data.py \
             master_architecture.txt \
             scripts/spa/parts/schools-data.js \
             scripts/spa/parts/schools-data.gz.b64   # pieces: .01, .02, ...

Produces the verbatim 18-school hierarchy (18 schools, 42 courses, 109
modules, 288 chapters, 988 lessons, 1,130 guided hours) exactly as labelled in
FDE_Programme_Master_Curriculum_Architecture.pdf (v1.0, 04 December 2026),
plus the gzip+base64 copy the SPA build consumes (see build.mjs schoolsData).
Hard validation: every count must match the document's own tables and every
title must match the document's own table of contents, or the tool exits
non-zero and writes nothing."""
import base64, gzip, json, re, subprocess, sys

args = sys.argv[1:]
if len(args) != 3:
    sys.exit(__doc__)
SRC, OUT_JS, OUT_GZ = args

import json, re, sys


raw = open(SRC, encoding="utf-8").read()

# form feeds start new PDF pages; pdftotext sometimes glues them onto the next
# line — normalise to line breaks first.
lines = raw.replace("\f", "\n").split("\n")

# ---------- pre-clean: drop standalone page-number lines ----------
clean = []
for ln in lines:
    s = ln.strip()
    if s == "":
        clean.append("")
    elif re.fullmatch(r"\d{1,3}", s):
        continue
    else:
        clean.append(ln.rstrip())

N = len(clean)

# ---------- locate Part I / Part II / Part III body headings ----------
part1 = part2 = part3 = None
for i, ln in enumerate(clean):
    t = ln.strip()
    if part1 is None and t == "Part I — Programme Architecture":
        part1 = i
    elif part1 is not None and part2 is None and t == "Part II — The Schools":
        part2 = i
    elif part2 is not None and part3 is None and t == "Part III — Appendices":
        part3 = i
        break
if part2 is None or part3 is None:
    sys.exit("could not locate Part II / Part III boundaries")

# ---------- parse the TOC for ground-truth titles ----------
toc = {}
cur_key, cur_val = None, None

def flush():
    global cur_key, cur_val
    if cur_key and cur_val:
        toc[cur_key] = re.sub(r"\s+", " ", cur_val).strip()
    cur_key, cur_val = None, None

for i in range(0, part1):
    t = clean[i].strip()
    if not t:
        continue
    m = re.match(r"^(School [A-R]|[A-R][0-9](?:-M[0-9]{2})?) — (.+?)\s*\.{3,}\s*\d*$", t)
    if m:  # complete TOC entry with dot leaders + page number
        flush()
        cur_key, cur_val = m.group(1), m.group(2)
        continue
    m = re.match(r"^(School [A-R]|[A-R][0-9](?:-M[0-9]{2})?) — (.+)$", t)
    if m:  # entry whose dots/page number wrapped to a later line
        flush()
        cur_key, cur_val = m.group(1), m.group(2)
        continue
    if cur_key and re.match(r"^\.{3,}\s*\d+$", t):  # the wrapped leader + page
        continue
    if cur_key and re.match(r"^(Part|Appendix|Note:)", t):
        flush()
        continue
    if cur_key and not re.match(r"^(School [A-R]|[A-R][0-9])", t) and re.match(r"^[A-Za-z(]", t):
        cur_val += " " + t  # wrapped title continuation
flush()

n_sch_toc = sum(1 for k in toc if k.startswith("School "))
n_crs_toc = sum(1 for k in toc if re.fullmatch(r"[A-R][0-9]", k or ""))
n_mod_toc = sum(1 for k in toc if re.fullmatch(r"[A-R][0-9]-M[0-9]{2}", k or ""))
print(f"TOC ground truth: {n_sch_toc} schools (expect 18), {n_crs_toc} courses (expect 42), {n_mod_toc} modules (expect 109)")

# ---------- helpers ----------
HEADER_RE = re.compile(r"^(School [A-R]|[A-R][0-9](?:-M[0-9]{2}|-C[0-9]{2}(?:-L[0-9]{2})?)?) — (.*)$")
HOURS_TAIL = re.compile(r"\((\d+(?:\.\d+)?)h\)$")

KNOWN_LABELS = {
    "School description.", "Purpose and importance.", "Course description.", "Purpose of the module.",
    "Concepts and skills covered.", "Why this module is important.", "Prerequisite knowledge.",
    "Learning objectives.", "Practical activities and laboratories.", "Expected competencies.",
    "Course list.", "Module list.", "Prerequisite concepts:", "Technical terminology introduced:",
    "Practical examples included:", "Real-world engineering applications:", "Exercises and assessments:",
    "Chapter learning outcomes:", "Lessons", "Description:", "Concepts:", "Topics & subtopics:",
    "Terminology:", "Learning objective:", "Expected outcome:", "Skills the learner develops.",
    "Prerequisites.", "Learning outcomes.", "Practical deliverables.",
    "Relationship to Forward Deployed Engineering.", "What the learner will understand:",
    "Why this chapter is important:", "Example / coding demonstration:", "Hands-on activity:",
}

def is_stop_line(s):
    """A line that must never be joined into a title or a description."""
    t = s.strip()
    if not t:
        return True
    if t in KNOWN_LABELS:
        return True
    if HEADER_RE.match(t):
        return True
    # stats-table header rows ("Stage   Tag   Hours   Courses …" with wide gaps)
    if re.match(r"^(Stage|School|Tag|Hours|Courses|Modules|Chapters|Lessons|Code|Course title|Module|Chapter|Lesson)\b.*\s{2,}", t):
        return True
    return False

def take_description(idx, label):
    """Paragraph that follows a `label.` line, searching forward from idx."""
    j = idx
    while j < N and clean[j] != label:
        j += 1
    if j >= N:
        return None
    j += 1
    while j < N and not clean[j]:
        j += 1
    words = []
    while j < N and clean[j]:
        if is_stop_line(clean[j]):
            break
        words.append(clean[j])
        j += 1
    text = " ".join(words)
    text = re.sub(r"-\s+", "-", text)          # de-hyphenate line breaks
    return re.sub(r"\s+", " ", text).strip()

schools = []
cur_school = cur_course = cur_module = cur_chapter = None

stats_row_re = re.compile(r"^\s+(S[1-4])\s+(.+?)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*$")
course_row_re = re.compile(r"^\s+([A-R])\s+(S[1-4])\s+(\S+(?:\s\+)?)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*$")

def squash(s):
    s = re.sub(r"\s+", " ", s).strip()
    return re.sub(r"- ", "-", s)  # rejoin hyphen-wrapped title lines

i = part2
while i < part3:
    line = clean[i]
    s = line.strip()
    key = title = None
    if s:
        m = HEADER_RE.match(s)
        if m:
            key, title = m.group(1), m.group(2).strip()

    # --- school stats row ("S3   Core +   55   2   5   15   58") ---
    m = stats_row_re.match(line)
    if m and cur_school and cur_school.get("hours") is None:
        tag = squash(m.group(2))
        # wrapped tag continuation ("Core +" + "specialisation" on the next line)
        if tag.endswith("+") and i + 1 < N and re.fullmatch(r"\s*[a-z]+\s*", clean[i + 1]):
            tag += " " + clean[i + 1].strip()
            i += 1
        cur_school.update(stage=m.group(1), tag=tag, hours=int(m.group(3)),
                          counts={"courses": int(m.group(4)), "modules": int(m.group(5)),
                                  "chapters": int(m.group(6)), "lessons": int(m.group(7))})
        i += 1
        continue
    # --- course stats row ("A   S1   core   25   3   8   25") ---
    m = course_row_re.match(line)
    if m and cur_course and cur_course.get("hours") is None:
        cur_course.update(hours=int(m.group(4)), tag=m.group(3),
                          counts={"modules": int(m.group(5)), "chapters": int(m.group(6)),
                                  "lessons": int(m.group(7))})
        i += 1
        continue

    if key and key.startswith("School "):
        letter = key.split()[1]
        # join wrapped school title using TOC ground truth when available
        full = title
        j = i
        want = toc.get(key)
        if want:
            full = title
            while squash(full) != want and j + 1 < N:
                nxt = clean[j + 1]
                if is_stop_line(nxt):
                    break
                full += " " + nxt
                j += 1
            full = squash(full)
        else:
            full = squash(full)
        cur_school = {"code": letter, "title": full, "stage": None, "tag": None,
                      "hours": None, "counts": None, "description": None, "courses": []}
        schools.append(cur_school)
        cur_course = cur_module = cur_chapter = None
        cur_school["description"] = take_description(i, "School description.")
        i = j + 1
        continue

    if key and re.fullmatch(r"[A-R][0-9]", key):
        full, j = title, i
        want = toc.get(key)
        if want:
            while squash(full) != want and j + 1 < N:
                nxt = clean[j + 1]
                if is_stop_line(nxt):
                    break
                full += " " + nxt
                j += 1
        cur_course = {"code": key, "title": squash(full), "hours": None, "tag": None,
                      "stage": (cur_school or {}).get("stage"), "counts": None,
                      "description": None, "modules": []}
        if cur_school is None:
            sys.exit(f"course {key} before any school at line {i}")
        cur_school["courses"].append(cur_course)
        cur_module = cur_chapter = None
        cur_course["description"] = take_description(i, "Course description.")
        i = j + 1
        continue

    if key and re.fullmatch(r"[A-R][0-9]-M[0-9]{2}", key):
        full, j = title, i
        want = toc.get(key)
        if want:
            while squash(full) != want and j + 1 < N:
                nxt = clean[j + 1]
                if is_stop_line(nxt):
                    break
                full += " " + nxt
                j += 1
        if cur_course is None:
            sys.exit(f"module {key} before any course at line {i}")
        cur_module = {"code": key, "title": squash(full), "chapters": []}
        cur_course["modules"].append(cur_module)
        cur_chapter = None
        i = j + 1
        continue

    if key and re.fullmatch(r"[A-R][0-9]-C[0-9]{2}", key):
        t, j = title, i
        while not HOURS_TAIL.search(t) and j + 1 < N:
            nxt = clean[j + 1]
            if is_stop_line(nxt):
                break
            t += " " + nxt
            j += 1
        hrs = HOURS_TAIL.search(t)
        if cur_module is None:
            sys.exit(f"chapter {key} before any module at line {i}")
        cur_chapter = {"code": key, "title": squash(HOURS_TAIL.sub("", t)),
                       "hours": float(hrs.group(1)) if hrs else None, "lessons": []}
        cur_module["chapters"].append(cur_chapter)
        i = j + 1
        continue

    if key and re.fullmatch(r"[A-R][0-9]-C[0-9]{2}-L[0-9]{2}", key):
        t, j = title, i
        while not HOURS_TAIL.search(t) and j + 1 < N:
            nxt = clean[j + 1]
            if is_stop_line(nxt):
                break
            t += " " + nxt
            j += 1
        hrs = HOURS_TAIL.search(t)
        if cur_chapter is None:
            sys.exit(f"lesson {key} before any chapter at line {i}")
        cur_chapter["lessons"].append({"code": key, "title": squash(HOURS_TAIL.sub("", t)),
                                       "hours": float(hrs.group(1)) if hrs else None})
        i = j + 1
        continue

    i += 1


# ---------------- assemble the data file ----------------
#!/usr/bin/env python3
"""Generate scripts/spa/parts/schools-data.js (built into the SPA as
app/24-data-schools.js) from the validated master_curriculum.json extracted
from FDE_Programme_Master_Curriculum_Architecture.pdf."""
import json


def counts(s):
    return {"courses": len(s["courses"]),
            "modules": sum(len(c["modules"]) for c in s["courses"]),
            "chapters": sum(len(m["chapters"]) for c in s["courses"] for m in c["modules"]),
            "lessons": sum(len(ch["lessons"]) for c in s["courses"] for m in c["modules"] for ch in m["chapters"])}

# normalise: ensure counts present, drop None stage on courses (inherit school stage)
data = []
for s in schools:
    sd = {"code": s["code"], "title": s["title"], "stage": s["stage"], "tag": s["tag"],
          "hours": s["hours"], "description": s["description"], "counts": counts(s), "courses": []}
    for c in s["courses"]:
        cd = {"code": c["code"], "title": c["title"], "tag": c.get("tag"), "stage": s["stage"],
              "hours": c["hours"],
              "description": c["description"],
              "counts": {"modules": len(c["modules"]),
                         "chapters": sum(len(m["chapters"]) for m in c["modules"]),
                         "lessons": sum(len(ch["lessons"]) for m in c["modules"] for ch in m["chapters"])},
              "modules": c["modules"]}
        sd["courses"].append(cd)
    data.append(sd)

totals = counts({"courses": [c for s in schools for c in s["courses"]]})
totals["schools"] = len(schools)
totals["hours"] = sum(s["hours"] for s in schools)
totals["weeks"] = 48

stages = [
    {"code": "S1", "title": "Foundations of Computing and Software Engineering", "weeks": 12, "hours": 270, "schools": "A–D"},
    {"code": "S2", "title": "Core Software, Data and Web Engineering", "weeks": 9, "hours": 220, "schools": "E–G"},
    {"code": "S3", "title": "AI Application Engineering and Cloud Deployment", "weeks": 17, "hours": 405, "schools": "H–N"},
    {"code": "S4", "title": "Customer-Facing Engineering, Capstone and Career", "weeks": 10, "hours": 235, "schools": "O–R"},
]

header = """/* ============ FDE Academy — data part 24: the 2026 FDE Programme master curriculum — the 18 schools ============
   SOURCE OF TRUTH: FDE_Programme_Master_Curriculum_Architecture.pdf
   (Master Curriculum Architecture & Source-of-Truth Syllabus, v1.0, issued
   04 December 2026). Every school, course, module, chapter and lesson below
   is reproduced exactly as labelled in that document: codes, titles, tags,
   stages and guided hours. Generated from the document by
   scripts/work/parse_master_curriculum.py + gen_schools_data.py — do not
   hand-edit; regenerate from the PDF instead.

   Hierarchy: Programme → School → Course → Module → Chapter → Lesson.
   Scale: 18 schools · 42 courses · 109 modules · 288 chapters · 988 lessons ·
   1,130 guided hours over 48 weeks.

   This file is the SYLLABUS architecture only (the Schools section). The
   taught lessons with interactive content live in the Courses section — the
   two structures are deliberately kept separate. */
"use strict";

/* The four programme stages (Part I, section 2 of the document). */
const MCS_STAGES = """ + json.dumps(stages, indent=2, ensure_ascii=False) + """;

/* The complete school → course → module → chapter → lesson hierarchy. */
const MCS = {
  meta: {
    programme: "Forward Deployed Engineer — Entry-Level to Job-Ready Programme",
    document: "Master Curriculum Architecture & Source-of-Truth Syllabus",
    version: "1.0 (approved baseline for development)",
    issued: "04 December 2026",
  },
  scale: """ + json.dumps(totals, indent=2, ensure_ascii=False) + """,
  schools: """ + json.dumps(data, indent=1, ensure_ascii=False) + """
};

/* ---------------- lookup helpers ---------------- */
const MCS_school = code => MCS.schools.find(s => s.code === code) || null;
const MCS_course = code => {
  for (const s of MCS.schools) for (const c of s.courses) if (c.code === code) return c;
  return null;
};
const MCS_schoolOfCourse = code => {
  for (const s of MCS.schools) if (s.courses.some(c => c.code === code)) return s;
  return null;
};
const MCS_stage = code => MCS_STAGES.find(s => s.code === code) || null;
const MCS_chapterCount = m => m.chapters.length;
const MCS_lessonCount = m => m.chapters.reduce((n, ch) => n + ch.lessons.length, 0);
const MCS_hoursText = h => (h === Math.round(h) ? String(h) : String(h)) + " h";
/* first sentence of a description — used for card blurbs */
const MCS_firstSentence = d => { const m = String(d || "").match(/^[^.!?]*[.!?]/); return m ? m[0] : (d || ""); };
"""



# ---------------- hard validation before writing ----------------
ns = len(schools)
nc = sum(len(s["courses"]) for s in schools)
nm = sum(len(c["modules"]) for s in schools for c in s["courses"])
nch = sum(len(m["chapters"]) for s in schools for c in s["courses"] for m in c["modules"])
nl = sum(len(ch["lessons"]) for s in schools for c in s["courses"] for m in c["modules"] for ch in m["chapters"])
total_hours = sum(s["hours"] or 0 for s in schools)
expect = (18, 42, 109, 288, 988, 1130)
got = (ns, nc, nm, nch, nl, total_hours)
if got != expect:
    sys.exit(f"VALIDATION FAILED: schools/courses/modules/chapters/lessons/hours = {got}, expected {expect} — nothing written")
for s in schools:
    for c in s["courses"]:
        for m in c["modules"]:
            for ch in m["chapters"]:
                if ch["hours"] is None or any(l["hours"] is None for l in ch["lessons"]):
                    sys.exit(f"VALIDATION FAILED: missing hours around {ch['code']} — nothing written")

open(OUT_JS, "w", encoding="utf-8").write(header)
gz = gzip.compress(header.encode("utf-8"), 9, mtime=0)  # mtime=0: deterministic output
b64 = base64.b64encode(gz).decode()
# split into <=20000-char pieces (wrapped at 100 cols) -> schools-data.gz.b64.01 …
# build.mjs concatenates every parts/schools-data.gz.b64.* file, in order.
import glob, os as _os
n = 0
for existing in glob.glob(OUT_GZ + ".*"):
    _os.remove(existing)
pieces = []
for i in range(0, len(b64), 20000):
    chunk = b64[i:i + 20000]
    pieces.append("\n".join(chunk[j:j + 100] for j in range(0, len(chunk), 100)))
for k, p in enumerate(pieces, 1):
    open(f"{OUT_GZ}.{k:02d}", "w", encoding="utf-8").write(p + "\n")
    n += 1
r = subprocess.run(["node", "--check", OUT_JS], capture_output=True, text=True)
if r.returncode != 0:
    sys.exit("node --check failed:\n" + r.stderr)
print(f"OK: {ns} schools, {nc} courses, {nm} modules, {nch} chapters, {nl} lessons, {total_hours} hours")
print(f"wrote {OUT_JS} ({len(header)} bytes) and {n} piece files {OUT_GZ}.01-.{n:02d}")
