#!/usr/bin/env python3
"""Integrate chapter A2-C05 lessons fdb-15..fdb-17 into scripts/web/data1.js.
Appends the three authored lesson files (verbatim, comment header included)
after the existing fdb-14 block, then syntax-checks the part.
Follows integrate_a2c04.py, minus the catalogue flip: fde_a2 already flipped
planned -> in_progress with chapter A2-C01, so this round only verifies it."""
import subprocess

BASE = "/home/z/my-project"
WEB = f"{BASE}/scripts/web"
FILES = ["fdb15_lesson.js", "fdb16_lesson.js", "fdb17_lesson.js"]

data1 = open(f"{WEB}/data1.js", encoding="utf-8").read()
assert data1.rstrip().endswith("});"), "data1.js must end with the fdb-14 close"
assert 'id: "fdb-15"' not in data1, "fdb-15 already integrated"
assert 'id: "fdb-17"' not in data1, "fdb-17 already integrated"

added = []
for f in FILES:
    body = open(f"{BASE}/scripts/fde_programme/{f}", encoding="utf-8").read().rstrip()
    assert body.endswith("});"), f"{f} must end with the lesson close"
    added.append("\n" + body + "\n")

with open(f"{WEB}/data1.js", "w", encoding="utf-8") as fh:
    fh.write(data1.rstrip() + "\n" + "".join(added))

# the course stays in_progress (flipped in the A2-C01 round) — verify only
d1 = open(f"{WEB}/data1.js", encoding="utf-8").read()
needle = '{ id: "fde_a2", code: null, stage: "ps1", school: "S", subjectKey: "fde", status: "in_progress", sort: 53,'
if needle in d1:
    print("catalogue: fde_a2 already in_progress (verified)")
else:
    raise SystemExit("fde_a2 catalogue entry not found in data1.js")

r = subprocess.run(["node", "--check", f"{WEB}/data1.js"], capture_output=True, text=True)
if r.returncode != 0:
    raise SystemExit("SYNTAX FAIL in data1.js:\n" + r.stderr)
for f in FILES:
    print("integrated", f)
print("data1.js OK,", len(d1.splitlines()), "lines")
