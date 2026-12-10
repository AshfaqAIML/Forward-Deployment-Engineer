#!/usr/bin/env python3
"""Verify fdb-1, fdb-2, fdb-3 and fdb-4 cover every field of their
master-curriculum syllabus entries: description concepts, topics, terms, example,
hands_on, objective, outcome. Each required element must appear (case-insensitive,
normalized) in the lesson's rendered text. Additionally verifies chapter-level
fields: all six chapter terms, the three chapter examples, the three chapter
applications and the three chapter exercises, distributed across the chapter.
Follows coverage_check_c08.py exactly."""
import json, re, subprocess, unicodedata

BASE = "/home/z/my-project"

# 1. syllabus entries from the authoritative dataset
A2 = json.load(open(f"{BASE}/scripts/curriculum/courses/A2.json"))
CH1 = A2["modules"][0]["chapters"][0]
assert CH1["n"] == 1, "chapter numbering mismatch"
entries = {l["n"]: l for l in CH1["lessons"]}
assert len(entries) == 4, "chapter A2-C01 has four lessons"

# 2. lesson text from the SPA sources (data1 carries the fdb lessons after
# integration; this check runs post-integrate — it reads data1.js directly)
node = subprocess.run(["node", "-e", """
const vm = require("vm"), fs = require("fs");
const ctx = vm.createContext({ console, FDE: { term: (k, l) => ({ k, l }), DATA: null } });
for (const f of ["data1.js","data2.js","data3.js","data4.js","data5.js","data6.js","data7.js","data8.js","data9.js"])
  vm.runInContext(fs.readFileSync(`scripts/web/${f}`, "utf8"), ctx, { filename: f });
const D = vm.runInContext("FDE.DATA", ctx);
const txt = id => {
  const l = D.lessons.find(x => x.id === id);
  const blockText = b => {
    if (b.t === "p" || b.t === "callout") return b.x;
    if (b.t === "exercise") return [b.prompt, b.hint, b.solution].join(" ");
    if (b.t === "table") return [b.caption, ...b.headers, ...b.rows.flat()].join(" ");
    return "";
  };
  return [l.title, ...l.objectives, ...l.blocks.map(blockText),
          ...l.quiz.flatMap(q => [q.q, ...q.options, q.why])].join(" ");
};
console.log(JSON.stringify({ "fdb-1": txt("fdb-1"), "fdb-2": txt("fdb-2"), "fdb-3": txt("fdb-3"), "fdb-4": txt("fdb-4") }));
"""], capture_output=True, text=True, cwd=BASE, check=True)
texts = json.loads(node.stdout)

def norm(s):
    s = unicodedata.normalize("NFKD", str(s)).lower()
    s = re.sub(r"[\u2019']s\b", "", s)   # possessives: role's -> role
    s = re.sub(r"[^a-z0-9 ]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()

def core(phrase):
    """Strip the syllabus's objective/outcome frames; the lesson body uses the
    natural imperative (the established fda-1 pattern), the document edition
    carries the verbatim sentence in its specification table."""
    p = norm(phrase)
    for frame in ("learners will be able to ", "learners submit ", "learners produce ",
                  "learners produce a ", "learners complete ", "learners add ",
                  "learners deliver ", "each learner produces ", "each learner produces a ",
                  "learners draft ", "learners draft a ", "learners demonstrate ",
                  "learners demonstrate a "):
        if p.startswith(frame):
            return p[len(frame):]
    return p

ID = {1: "fdb-1", 2: "fdb-2", 3: "fdb-3", 4: "fdb-4"}
failures = []
for n, lid in ID.items():
    e = entries[n]
    body = norm(texts[lid])
    print(f"=== A2-C01-L0{n} — {e['title'][:60]}")
    # title verbatim
    for label, field in [("title", e["title"]), ("objective", e["objective"]), ("outcome", e["outcome"])]:
        needle = core(field) if label in ("objective", "outcome") else norm(field)
        ok = needle in body
        print(("PASS" if ok else "FAIL"), f"{label}: {field[:70]}")
        if not ok: failures.append((lid, label, field))
    for c in e["concepts"]:
        ok = norm(c) in body
        print(("PASS" if ok else "FAIL"), f"concept: {c}")
        if not ok: failures.append((lid, "concept", c))
    for t in e["topics"]:
        # topic coverage: key phrase words (>=70% of significant words present)
        words = [w for w in norm(t).split() if len(w) > 3]
        present = sum(1 for w in words if w in body)
        ok = present >= max(1, int(round(len(words) * 0.7)))
        print(("PASS" if ok else "FAIL"), f"topic ({present}/{len(words)} words): {t}")
        if not ok: failures.append((lid, "topic", t))
    for term in e["terms"]:
        ok = norm(term) in body
        print(("PASS" if ok else "FAIL"), f"term: {term}")
        if not ok: failures.append((lid, "term", term))
    # example + hands_on: distinctive phrases per lesson
    ex_kw = {1: ["dissect", "forty word email", "instant yes", "anatomical parts",
                 "buried", "rambling"],
             2: ["surfaced a slipping milestone early", "kept the customer confidence",
                 "forwarded", "whole division", "risk register"],
             3: ["convert one integration update", "three versions",
                 "engineer", "cfo", "frontline user", "jargon audit"],
             4: ["editing pass", "shrink to ninety", "one hundred fifty", "clean words",
                 "checklist"]}[n]
    ho_kw = {1: ["rewrite a buried", "rambling email", "bluf structured draft",
                 "one clear ask", "four point anatomy rubric"],
             2: ["draft a full weekly update", "meridian case", "improve it after",
                 "structured peer review", "four section rubric"],
             3: ["run a jargon audit", "sample update", "rewrite two sentences",
                 "three registers"],
             4: ["run the pre send checklist", "two drafts", "record every error caught",
                 "thirty percent length cut", "zero proofreading errors"]}[n]
    for kws, label in [(ex_kw, "example"), (ho_kw, "hands-on")]:
        missing = [k for k in kws if k not in body]
        print(("PASS" if not missing else "FAIL"), f"{label} elements", "" if not missing else f"missing {missing}")
        if missing: failures.append((lid, label, str(missing)))

# ---- chapter-level fields across the whole chapter ----
print("=== chapter A2-C01 fields (all four lessons combined)")
chapter_body = norm(" ".join(texts.values()))
for term in CH1["terms"]:
    ok = norm(term) in chapter_body
    print(("PASS" if ok else "FAIL"), f"chapter term: {term}")
    if not ok: failures.append(("chapter", "term", term))
for ex in CH1["examples"]:
    words = [w for w in norm(ex).split() if len(w) > 3]
    present = sum(1 for w in words if w in chapter_body)
    ok = present >= max(1, int(round(len(words) * 0.7)))
    print(("PASS" if ok else "FAIL"), f"chapter example ({present}/{len(words)}): {ex[:60]}")
    if not ok: failures.append(("chapter", "example", ex))
for app in CH1["applications"]:
    words = [w for w in norm(app).split() if len(w) > 3]
    present = sum(1 for w in words if w in chapter_body)
    ok = present >= max(1, int(round(len(words) * 0.7)))
    print(("PASS" if ok else "FAIL"), f"chapter application ({present}/{len(words)}): {app[:60]}")
    if not ok: failures.append(("chapter", "application", app))
for exr in CH1["exercises"]:
    words = [w for w in norm(exr).split() if len(w) > 3]
    present = sum(1 for w in words if w in chapter_body)
    ok = present >= max(1, int(round(len(words) * 0.7)))
    print(("PASS" if ok else "FAIL"), f"chapter exercise ({present}/{len(words)}): {exr[:60]}")
    if not ok: failures.append(("chapter", "exercise", exr))

print()
print("RESULT:", "FULL COVERAGE" if not failures else f"GAPS: {failures}")
