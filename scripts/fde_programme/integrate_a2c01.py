#!/usr/bin/env python3
"""Integrate chapter A2-C01 lessons fdb-1..fdb-4 into scripts/web/data1.js.
Appends the four authored lesson files (verbatim, comment header included)
after the existing fda-25 block, then syntax-checks the part.
Follows integrate_c08.py exactly."""
import subprocess

BASE = "/home/z/my-project"
WEB = f"{BASE}/scripts/web"
FILES = ["fdb1_lesson.js", "fdb2_lesson.js", "fdb3_lesson.js", "fdb4_lesson.js"]

data1 = open(f"{WEB}/data1.js", encoding="utf-8").read()
assert data1.rstrip().endswith("});"), "data1.js must end with the fda-25 close"
assert 'id: "fdb-1"' not in data1, "fdb-1 already integrated"

added = []
for f in FILES:
    body = open(f"{BASE}/scripts/fde_programme/{f}", encoding="utf-8").read().rstrip()
    assert body.endswith("});"), f"{f} must end with the lesson close"
    added.append("\n" + body + "\n")

with open(f"{WEB}/data1.js", "w", encoding="utf-8") as fh:
    fh.write(data1.rstrip() + "\n" + "".join(added))

# the chapter's lessons are landing: the course leaves 'planned'
old_status = '{ id: "fde_a2", code: null, stage: "ps1", school: "S", subjectKey: "fde", status: "planned", sort: 53,'
new_status = '{ id: "fde_a2", code: null, stage: "ps1", school: "S", subjectKey: "fde", status: "in_progress", sort: 53,'
d1 = open(f"{WEB}/data1.js", encoding="utf-8").read()
if old_status in d1:
    d1 = d1.replace(old_status, new_status)
    with open(f"{WEB}/data1.js", "w", encoding="utf-8") as fh:
        fh.write(d1)
    print("catalogue: fde_a2 status planned -> in_progress")
elif new_status in d1:
    print("catalogue: fde_a2 already in_progress")
else:
    raise SystemExit("fde_a2 catalogue entry not found in data1.js")

r = subprocess.run(["node", "--check", f"{WEB}/data1.js"], capture_output=True, text=True)
if r.returncode != 0:
    raise SystemExit("SYNTAX FAIL in data1.js:\n" + r.stderr)
for f in FILES:
    print("integrated", f)
print("data1.js OK,", len(open(f"{WEB}/data1.js", encoding="utf-8").read().splitlines()), "lines")
