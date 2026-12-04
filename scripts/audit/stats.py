#!/usr/bin/env python3
"""Structural statistics for the FDE Master Curriculum proposal audit.
Parses the uploaded curriculum file and writes stats.json used by the report
generator. Every number cited in the audit report comes from here.
"""
import re
import json
import os

SRC = "/home/z/my-project/upload/Pasted Content_1796394032998.txt"
OUT = "/home/z/my-project/scripts/audit/stats.json"

text = open(SRC, encoding="utf-8").read()
lines = text.splitlines()

# ---------- Schools ----------
school_headers = []  # (line_no, letter, title)
for i, ln in enumerate(lines, 1):
    m = re.match(r"^## \*\*School ([A-R]) — (.+?)\*\*", ln)
    if m:
        school_headers.append((i, m.group(1), m.group(2)))

# Master index rows (near end of file): | A | Introduction to ... | Stage |
index_rows = []
for i, ln in enumerate(lines, 1):
    m = re.match(r"^\|\s*([A-R])\s*\|\s*(.+?)\s*\|\s*(Orientation|Beginner|Core|Intermediate|Advanced|Job readiness)\s*\|", ln)
    if m:
        index_rows.append({"letter": m.group(1), "title": m.group(2).strip(),
                           "stage": m.group(3), "line": i})

# Body vs index title mismatches
body_titles = {s[1]: s[2] for s in school_headers}
mismatches = []
for row in index_rows:
    body = body_titles.get(row["letter"])
    if body and body.strip() != row["title"].strip():
        mismatches.append({"letter": row["letter"], "index_title": row["title"],
                           "body_title": body, "index_line": row["line"]})

# ---------- Courses ----------
# Course headers appear in two forms:
#   "### **Course R1: Title**"  (School R uses ### headings)
#   "**Course A1: Title**"      (Schools A-Q use plain bold lines)
course_headers = []  # (line_no, code, title)
for i, ln in enumerate(lines, 1):
    m = re.match(r"^(?:#{2,3}\s*)?\*\*Course ([A-R]\d): (.+?)\*\*\s*$", ln)
    if m:
        course_headers.append((i, m.group(1), m.group(2)))

# Slices: each course runs until the next course header / school header / Part header
stop_lines = set()
for i, ln in enumerate(lines, 1):
    if re.match(r"^## \*\*School", ln) or re.match(r"^# \*\*Part", ln) \
       or re.match(r"^# \*\*Programme", ln) or re.match(r"^## \*\*How to populate", ln):
        stop_lines.add(i)

courses = []
for idx, (start, code, title) in enumerate(course_headers):
    # find end
    end = len(lines) + 1
    for j in range(start + 1, len(lines) + 1):
        nxt = any(c[0] == j for c in course_headers)
        if nxt or j in stop_lines:
            end = j
            break
    slc = "\n".join(lines[start - 1:end - 1])
    school = code[0]
    mods = sorted(set(re.findall(r"\b(%s-M\d{2})\b" % code, slc)))
    # chapter IDs with course prefix, e.g. A1-C01 (avoid matching lesson IDs)
    ch_ids = sorted(set(re.findall(r"\b(%s-C\d{2})(?!-L)" % code, slc)))
    # unprefixed chapter refs like "C01 Logical Reasoning" (A2 defect)
    # A2 format: "**A2-M01: Logical Thinking:** C01 Logical Reasoning; C02 ..."
    unpref = sorted(set(re.findall(r"(?<![A-Za-z0-9-])(C0\d)\b(?![0-9])", slc))) \
        if re.search(r"\*\*\s*C0\d|:\s*C0\d", slc) else []
    # chapters listed by title only, e.g. "Chapters: File Operations; Process Management."
    ch_field_items = []
    for cl in lines[start - 1:end - 1]:
        cm = re.match(r"^\s*-\s*Chapters:\s*(.+?)\.?\s*$", cl)
        if cm:
            ch_field_items += [t.strip() for t in cm.group(1).split(";") if t.strip()]
        cm2 = re.match(r"^\s*Chapters:\s*(.+?)\.?\s*$", cl)
        if cm2:
            ch_field_items += [t.strip() for t in cm2.group(1).split(";") if t.strip()]
    has_chapters_field = bool(ch_field_items) or ("Chapter titles" in slc) or bool(ch_ids) or bool(unpref)
    has_lessons = ("Lessons:" in slc) or ("Lesson titles" in slc)
    n_mods = len(mods)

    if ch_ids and has_lessons:
        detail = "full-id"          # modules + coded chapters + lesson titles
    elif has_chapters_field and has_lessons:
        detail = "full-noid"        # chapters & lessons listed but chapter IDs missing
    elif n_mods > 0 and not has_chapters_field and not has_lessons:
        detail = "module-level"     # module titles (+topic strings) only
    else:
        detail = "module-level"
    if detail == "full-noid":
        ch_uncoded = len(unpref) if unpref else len(ch_field_items)
    elif unpref:
        ch_uncoded = len(unpref)
    else:
        ch_uncoded = 0
    courses.append({
        "code": code, "title": title, "school": school, "line": start,
        "modules": n_mods, "chapters_id": len(ch_ids),
        "chapters_uncoded": ch_uncoded,
        "lessons_listed": has_lessons, "detail": detail,
    })

# Module grand total via unique IDs across whole doc
all_mods = sorted(set(re.findall(r"\b([A-R]\d-M\d{2})\b", text)))
all_ch_ids = sorted(set(re.findall(r"\b([A-R]\d-C\d{2})(?!-L)\b", text)))
all_lesson_ids = sorted(set(re.findall(r"\b([A-R]\d-C\d{2}-L\d{2})\b", text)))

# ---------- Editorial artifacts ----------
artifacts = []
for i, ln in enumerate(lines, 1):
    if "s2/favicons" in ln:
        artifacts.append({"line": i, "type": "leftover favicon image link"})
    if re.match(r"^OpenAI\+\d", ln.strip()):
        artifacts.append({"line": i, "type": "leftover citation marker '" + ln.strip()[:8] + "'"})
    if ln.strip().startswith("Do not split a"):
        artifacts.append({"line": i, "type": "truncation-verified final sentence is complete in file"})

# ---------- Per-school aggregation ----------
schools = []
for _, letter, title in school_headers:
    cs = [c for c in courses if c["school"] == letter]
    schools.append({
        "letter": letter, "title": title,
        "courses": len(cs),
        "modules": sum(c["modules"] for c in cs),
        "courses_full": sum(1 for c in cs if c["detail"] in ("full-id", "full-noid")),
        "courses_full_id": sum(1 for c in cs if c["detail"] == "full-id"),
        "courses_module_only": sum(1 for c in cs if c["detail"] == "module-level"),
        "course_codes": [c["code"] for c in cs],
    })

detail_counts = {
    "full-id": sum(1 for c in courses if c["detail"] == "full-id"),
    "full-noid": sum(1 for c in courses if c["detail"] == "full-noid"),
    "module-level": sum(1 for c in courses if c["detail"] == "module-level"),
}

stats = {
    "file_lines": len(lines),
    "schools": len(school_headers),
    "courses_total": len(courses),
    "modules_total": len(all_mods),
    "chapters_with_ids": len(all_ch_ids),
    "lesson_ids_in_doc": len(all_lesson_ids),
    "lesson_id_examples": all_lesson_ids,
    "detail_counts": detail_counts,
    "courses_with_chapter_lesson_detail": detail_counts["full-id"] + detail_counts["full-noid"],
    "courses_module_level_only": detail_counts["module-level"],
    "school_list": schools,
    "course_list": courses,
    "index_title_mismatches": mismatches,
    "artifacts": artifacts,
    "stage_labels": [r["stage"] for r in index_rows],
}

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(stats, f, indent=2, ensure_ascii=False)

# ---------- Console summary ----------
print("LINES:", len(lines))
print("SCHOOLS:", len(school_headers), "| stage rows in index:", len(index_rows))
print("COURSES:", len(courses))
print("MODULES (unique IDs):", len(all_mods))
print("CHAPTERS with proper course-prefixed IDs:", len(all_ch_ids))
print("  ->", all_ch_ids)
print("LESSON IDs in whole document:", all_lesson_ids)
print("DETAIL counts:", detail_counts)
print("Index/body title mismatches:", mismatches)
print("Artifacts:", [(a["line"], a["type"]) for a in artifacts])
print()
print("PER SCHOOL:")
for s in schools:
    print(f"  {s['letter']}: {s['courses']} courses, {s['modules']} modules, "
          f"full-detail {s['courses_full']} (id {s['courses_full_id']}), module-only {s['courses_module_only']}")
print()
print("COURSE DETAIL CLASSIFICATION:")
for c in courses:
    print(f"  {c['code']:>3} [{c['detail']:<12}] mods={c['modules']:<2} chID={c['chapters_id']:<2} "
          f"chNoID={c['chapters_uncoded']:<2} lessons={'Y' if c['lessons_listed'] else 'N'}  {c['title'][:55]}")
