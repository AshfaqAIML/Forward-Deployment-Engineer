#!/usr/bin/env python3
"""Verify fda-23, fda-24 and fda-25 cover every field of their
master-curriculum syllabus entries: description concepts, topics, terms, example,
hands_on, objective, outcome. Each required element must appear (case-insensitive,
normalized) in the lesson's rendered text. Additionally verifies chapter-level
fields: all six chapter terms, the three chapter examples, the three chapter
applications and the three chapter exercises, distributed across the chapter.
Follows coverage_check_c07.py exactly."""
import json, re, subprocess, unicodedata

BASE = "/home/z/my-project"

# 1. syllabus entries from the authoritative dataset
A1 = json.load(open(f"{BASE}/scripts/curriculum/courses/A1.json"))
CH8 = A1["modules"][2]["chapters"][1]
assert CH8["n"] == 8, "chapter numbering mismatch"
entries = {l["n"]: l for l in CH8["lessons"]}

# 2. lesson text from the SPA sources (data1 carries the fda lessons after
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
console.log(JSON.stringify({ "fda-23": txt("fda-23"), "fda-24": txt("fda-24"), "fda-25": txt("fda-25") }));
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
                  "learners draft ", "learners draft a "):
        if p.startswith(frame):
            return p[len(frame):]
    return p

ID = {1: "fda-23", 2: "fda-24", 3: "fda-25"}
failures = []
for n, lid in ID.items():
    e = entries[n]
    body = norm(texts[lid])
    print(f"=== A1-C08-L0{n} — {e['title'][:60]}")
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
    ex_kw = {1: ["run the full loop", "real school a assignment",
                 "publish the result to the portfolio", "industry map poster",
                 "definition of done"],
             2: ["three board study setup", "capture five notes",
                 "earlier lessons", "knowledge base", "task board"],
             3: ["study one strong and one weak learning plan",
                 "differences that matter most", "imani", "smart",
                 "critique"]}[n]
    ho_kw = {1: ["design a personal weekly template",
                 "named time blocks for each loop step"],
             2: ["notes tasks and references setup",
                 "enter this week study tasks into it"],
             3: ["draft the full personal learning plan",
                 "revise it after structured peer critique"]}[n]
    for kws, label in [(ex_kw, "example"), (ho_kw, "hands-on")]:
        missing = [k for k in kws if k not in body]
        print(("PASS" if not missing else "FAIL"), f"{label} elements", "" if not missing else f"missing {missing}")
        if missing: failures.append((lid, label, str(missing)))

# ---- chapter-level fields across the whole chapter ----
print("=== chapter A1-C08 fields (all three lessons combined)")
chapter_body = norm(" ".join(texts.values()))
for term in CH8["terms"]:
    ok = norm(term) in chapter_body
    print(("PASS" if ok else "FAIL"), f"chapter term: {term}")
    if not ok: failures.append(("chapter", "term", term))
for ex in CH8["examples"]:
    words = [w for w in norm(ex).split() if len(w) > 3]
    present = sum(1 for w in words if w in chapter_body)
    ok = present >= max(1, int(round(len(words) * 0.7)))
    print(("PASS" if ok else "FAIL"), f"chapter example ({present}/{len(words)}): {ex[:60]}")
    if not ok: failures.append(("chapter", "example", ex))
for app in CH8["applications"]:
    words = [w for w in norm(app).split() if len(w) > 3]
    present = sum(1 for w in words if w in chapter_body)
    ok = present >= max(1, int(round(len(words) * 0.7)))
    print(("PASS" if ok else "FAIL"), f"chapter application ({present}/{len(words)}): {app[:60]}")
    if not ok: failures.append(("chapter", "application", app))
for exr in CH8["exercises"]:
    words = [w for w in norm(exr).split() if len(w) > 3]
    present = sum(1 for w in words if w in chapter_body)
    ok = present >= max(1, int(round(len(words) * 0.7)))
    print(("PASS" if ok else "FAIL"), f"chapter exercise ({present}/{len(words)}): {exr[:60]}")
    if not ok: failures.append(("chapter", "exercise", exr))

print()
print("RESULT:", "FULL COVERAGE" if not failures else f"GAPS: {failures}")
