#!/usr/bin/env python3
"""Extract heading -> footer page number map from the rendered PDF into pages.json."""
import json, re, subprocess, sys

ROOT = "/home/z/my-project/scripts/curriculum"
PDF = "/home/z/my-project/download/FDE_Programme_Master_Curriculum_Architecture.pdf"

def build_entries():
    SK = json.load(open(f"{ROOT}/skeleton.json", encoding="utf-8"))
    SCHOOLS = []
    for sc in SK["schools"]:
        courses = [json.load(open(f"{ROOT}/courses/{c['code']}.json", encoding="utf-8")) for c in sc["courses"]]
        SCHOOLS.append({"def": sc, "courses": courses})
    ents = [(1, "Document Control"), (2, "How to Use This Document"), (2, "Identification Code Scheme"),
            (1, "Table of Contents"),
            (1, "Part I — Programme Architecture"),
            (2, "1. Programme Vision and Learner Profile"), (3, "Programme Learning Outcomes"),
            (2, "2. Programme Structure — Four Stages"), (2, "3. The 18 Schools at a Glance"),
            (2, "4. Prerequisite Dependency Map"), (2, "5. Curriculum Progression"),
            (2, "6. Competency Coverage Map"), (2, "7. Project Progression Ladder"),
            (2, "8. Assessment and Progression Strategy"), (3, "Capstone Assessment Rubric"),
            (2, "9. Recommended Learning Sequence"), (2, "10. Programme Technology Stack"),
            (1, "Part II — The Schools")]
    for sc in SCHOOLS:
        ents.append((1, sc["def"]["title"]))
        for c in sc["courses"]:
            ents.append((2, f"{c['code']} — {c['title']}"))
            for m in c["modules"]:
                ents.append((3, f"{m['code']} — {m['title']}"))
    ents += [(1, "Part III — Appendices"),
             (2, "Appendix A — Module Index"), (2, "Appendix B — Project Catalogue"),
             (2, "Appendix C — Official References and Technical Sources"),
             (2, "Appendix D — Dataset, Companion Files and Change Control")]
    return ents

def norm(s):
    return re.sub(r"\s+", "", s)

text = subprocess.run(["pdftotext", "-layout", PDF, "-"], capture_output=True, text=True).stdout
pages = text.split("\f")
norm_pages = []
for pg in pages:
    lines = [ln for ln in pg.splitlines() if not re.search(r"\.{4,}", ln)]  # drop TOC dot-leader lines
    norm_pages.append(norm("\n".join(lines)))

pages_map = {}
min_p = 1  # 0-based index; skip cover (index 0)
missing = []
for level, title in build_entries():
    key = norm(title)
    found = None
    for i in range(min_p, len(norm_pages)):
        if key in norm_pages[i]:
            found = i
            break
    if found is None:
        missing.append(title)
        continue
    pages_map[title] = found  # footer number = pdf page index (cover=0 unnumbered, doc control=index1 -> footer 1)
    min_p = found
print(f"entries resolved: {len(pages_map)}, missing: {missing[:5]}")
if missing:
    sys.exit(1)
json.dump(pages_map, open(f"{ROOT}/pages.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print("pages.json written; sample:", list(pages_map.items())[:3], "...", list(pages_map.items())[-2:])
