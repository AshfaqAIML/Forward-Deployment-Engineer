#!/usr/bin/env python3
"""Verify fda-4, fda-5 and fda-6 cover every field of their master-curriculum
syllabus entries (A1-C02-L01..L03): description concepts, topics, terms,
example, hands_on, objective, outcome. Follows coverage_check_l02l03.py exactly."""
import json, re, subprocess, unicodedata

BASE = "/home/z/my-project"
A1 = json.load(open(f"{BASE}/scripts/curriculum/courses/A1.json"))
ch2 = A1["modules"][0]["chapters"][1]
entries = {l["n"]: l for l in ch2["lessons"]}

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
console.log(JSON.stringify({ "fda-4": txt("fda-4"), "fda-5": txt("fda-5"), "fda-6": txt("fda-6") }));
"""], capture_output=True, text=True, cwd=BASE, check=True)
texts = json.loads(node.stdout)

def norm(s):
    s = unicodedata.normalize("NFKD", str(s)).lower()
    s = re.sub(r"[\u2019']s\b", "", s)
    s = re.sub(r"[^a-z0-9 ]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()

def core(phrase):
    p = norm(phrase)
    for frame in ("learners will be able to ", "learners present ", "learners submit ",
                  "learners deliver ", "learners produce ", "learners study ",
                  "each learner produces ", "each learner produces a "):
        if p.startswith(frame):
            return p[len(frame):]
    return p

ID = {1: "fda-4", 2: "fda-5", 3: "fda-6"}
failures = []
for n, lid in ID.items():
    e = entries[n]
    body = norm(texts[lid])
    print(f"=== A1-C02-L0{n} — {e['title'][:60]}")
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
        words = [w for w in norm(t).split() if len(w) > 3]
        present = sum(1 for w in words if w in body)
        ok = present >= max(1, int(round(len(words) * 0.7)))
        print(("PASS" if ok else "FAIL"), f"topic ({present}/{len(words)} words): {t}")
        if not ok: failures.append((lid, "topic", t))
    for term in e["terms"]:
        ok = norm(term) in body
        print(("PASS" if ok else "FAIL"), f"term: {term}")
        if not ok: failures.append((lid, "term", term))
    ex_kw = {1: ["recorded stand-up", "data-access", "product engineer", "negotiates"],
             2: ["ticket", "nightly import", "mislabelled column"],
             3: ["status email", "progress", "plan", "risks", "asks", "mark"]}[n]
    ho_kw = {1: ["three-line stand-up update", "three-line daily plan", "case study day"],
             2: ["three clues", "one-paragraph", "root-cause"],
             3: ["five-sentence", "status report", "one risk", "next steps"]}[n]
    for kws, label in [(ex_kw, "example"), (ho_kw, "hands-on")]:
        missing = [k for k in kws if norm(k) not in body]
        print(("PASS" if not missing else "FAIL"), f"{label} elements", "" if not missing else f"missing {missing}")
        if missing: failures.append((lid, label, str(missing)))

ch_terms = ch2["terms"]
all_body = norm(" ".join(texts.values()))
print("=== chapter A1-C02 terminology (all six terms across the three lessons)")
for t in ch_terms:
    ok = norm(t) in all_body
    print(("PASS" if ok else "FAIL"), f"chapter term: {t}")
    if not ok: failures.append(("chapter", "term", t))

print()
print("RESULT:", "FULL COVERAGE" if not failures else f"GAPS: {failures}")
