#!/usr/bin/env python3
"""Reusable verification battery for Course 1 Module 1 textbook chapters.
Usage: python3 lit1_m1_verify.py <chNo> <pdfPath> <nLessons> <jsonSpec>
jsonSpec (single line, semicolon-separated) supplies per-chapter facts:
  expectedFigures (comma-sep, e.g. "Figure 2.1,Figure 2.2");
  termsToCheck (comma-sep terms that must appear in the terminology table);
  exerciseRefs (comma-sep, e.g. "B1,B2,B3,I1,I2,I3,C1,C2,C3");
  answerRefs (comma-sep, e.g. "B1,C3" — spot-check subset);
  conceptCount (expected labeled concept blocks);
  workedTitles (comma-sep substrings).
Also validates: cover fields, TOC, answer-key-last, no placeholders,
no markdown residue, per-page density, embedded image count."""
import json, re, subprocess, sys

ch, PDF, nLessons, spec = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]
parts = dict(kv.split("=", 1) for kv in spec.split(";"))
figs = parts.get("expectedFigures", "").split(",")
terms = [t for t in parts.get("termsToCheck", "").split(",") if t]
ex_refs = parts.get("exerciseRefs", "B1,B2,B3,I1,I2,I3,C1,C2,C3").split(",")
ans_refs = parts.get("answerRefs", "B1,C3").split(",")
concept_count = int(parts.get("conceptCount", "10"))
worked = [w for w in parts.get("workedTitles", "").split(",") if w]
n_sec = 13 + nLessons  # 3 fixed + nLessons + 10 tail sections; answer key is last
issues = []

n = int(subprocess.run(["pdfinfo", PDF], capture_output=True, text=True).stdout.split("Pages:")[1].split()[0])
full = subprocess.run(["pdftotext", PDF, "-"], capture_output=True, text=True).stdout
norm = re.sub(r"\s+", " ", full)
words = len(full.split())

# 16-section spine
sections = ["1. Chapter Introduction", "2. Learning Objectives", "3. Starting Point: A Familiar Example"]
sn = 3
lesson_titles = parts.get("lessonTitles", "").split("||")
for i in range(nLessons):
    sn += 1
    t = lesson_titles[i] if i < len(lesson_titles) and lesson_titles[i] else f"{sn}."
    sections.append(f"{sn}. {t}" if not t.startswith(str(sn)) else t)
tail = ["Important Terminology", "Worked Examples", "Visual Learning", "Practical Application",
        "Common Mistakes", "Guided Practice", "Independent Exercises", "Revision Summary",
        "Engineering Connection", "Answer Key — Independent Exercises"]
for t in tail:
    sn += 1
    sections.append(f"{sn}. {t}")
for s in sections:
    if s not in norm:
        issues.append("MISSING section: " + s)

# concept 5-aspect labels (per-aspect overrides: "What it means:12,...")
overrides = {}
for kv in parts.get("aspectOverrides", "").split(","):
    if ":" in kv:
        lbl, cnt = kv.split(":", 1)
        overrides[lbl.strip()] = int(cnt)
for lbl in ["What it means", "Why it is needed", "How it works", "Where it is used", "How it connects"]:
    cnt = norm.count(lbl)
    expect = overrides.get(lbl, concept_count)
    if cnt != expect:
        issues.append(f"aspect '{lbl}' x{cnt} (expected {expect})")

# terminology spot terms
for t in terms:
    if t not in norm:
        issues.append("MISSING term: " + t)

# exercises + answers
for q in ex_refs:
    if q + "." not in full:
        issues.append("MISSING exercise " + q)
for a in ans_refs:
    if f"Answer {a}" not in norm:
        issues.append("MISSING answer " + a)
if norm.count("Hint:") < len(ex_refs):
    issues.append(f"hint count {norm.count('Hint:')} < {len(ex_refs)}")

# answer key separate (last numbered section; exact heading avoids
# substring collisions like "6. Answer Key" matching "16. Answer Key")
key_pos = norm.find("Answer Key — Independent Exercises")
ex_pos = norm.find("Independent Exercises")
if not (0 < ex_pos < key_pos):
    issues.append("answer key not after exercises")

# figures
for f in figs:
    if f and f not in norm:
        issues.append("MISSING figure ref: " + f)

# worked examples
for w in worked:
    if w not in norm:
        issues.append("MISSING worked example: " + w)

# cover (exact-case squash)
p1 = subprocess.run(["pdftotext", "-f", "1", "-l", "1", PDF, "-"], capture_output=True, text=True).stdout
sq = re.sub(r"\s+", "", p1)
for t in parts.get("coverChecks", "").split(","):
    if t and t.replace(" ", "") not in sq:
        issues.append("MISSING cover field: " + t)

# TOC completeness (sections listed on TOC pages)
toc = "".join(subprocess.run(["pdftotext", "-f", str(p), "-l", str(p), PDF, "-"],
              capture_output=True, text=True).stdout for p in range(2, min(6, n)))
tn = re.sub(r"\s+", " ", toc)
for s in sections[:1] + sections[-3:] + [s for s in sections if "Lesson" in s]:
    if s.split(". ", 1)[-1] not in tn:
        issues.append("TOC missing: " + s)

# blank pages + density
counts = [len(subprocess.run(["pdftotext", "-f", str(p), "-l", str(p), PDF, "-"],
             capture_output=True, text=True).stdout.split()) for p in range(1, n + 1)]
low = [i + 1 for i, c in enumerate(counts) if c < 15 and i != 0]
if low:
    issues.append(f"near-blank pages: {low}")

# placeholders / markdown / encoding
for bad in ["TODO", "XXX", "undefined", "NaN", "【", "PROMPT 4", "[INSERT", "**", "|---|"]:
    if bad in full:
        issues.append("placeholder/leak: " + bad)

# embedded images
imgs = subprocess.run(["pdfimages", "-list", PDF], capture_output=True, text=True).stdout
n_imgs = len([l for l in imgs.splitlines() if " image " in l])  # excludes smask rows
n_imgs -= imgs.count(" smask ")  # subtract transparency masks
n_expected = len([f for f in figs if f])
if n_imgs != n_expected:
    issues.append(f"embedded images {n_imgs} != expected {n_expected}")

# avg sentence length (easy-English proxy)
sents = [s for s in re.split(r"[.!?]", full) if len(s.split()) > 2]
avg = sum(len(s.split()) for s in sents) / len(sents)

print(f"pages: {n}, words: {words}, avg sentence: {avg:.1f} words")
print(f"sections found: {len([s for s in sections if s in norm])}/{len(sections)}, images: {n_imgs}")
print("ISSUES:" if issues else f"ALL CHECKS PASS ✓ (chapter {ch})")
for i in issues:
    print(" -", i)
sys.exit(1 if issues else 0)
