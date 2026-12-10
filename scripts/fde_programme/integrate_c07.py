#!/usr/bin/env python3
"""Integrate chapter A1-C07 lessons fda-19/20/21/22 into scripts/web/data1.js.
Appends the four authored lesson files (verbatim, comment header included)
after the existing fda-18 block, then syntax-checks the part.
Follows integrate_c06.py exactly."""
import subprocess

BASE = "/home/z/my-project"
WEB = f"{BASE}/scripts/web"
FILES = ["fda19_lesson.js", "fda20_lesson.js", "fda21_lesson.js", "fda22_lesson.js"]

data1 = open(f"{WEB}/data1.js", encoding="utf-8").read()
assert data1.rstrip().endswith("});"), "data1.js must end with the fda-18 close"
assert 'id: "fda-19"' not in data1, "fda-19 already integrated"

added = []
for f in FILES:
    body = open(f"{BASE}/scripts/fde_programme/{f}", encoding="utf-8").read().rstrip()
    assert body.endswith("});"), f"{f} must end with the lesson close"
    added.append("\n" + body + "\n")

with open(f"{WEB}/data1.js", "w", encoding="utf-8") as fh:
    fh.write(data1.rstrip() + "\n" + "".join(added))

r = subprocess.run(["node", "--check", f"{WEB}/data1.js"], capture_output=True, text=True)
if r.returncode != 0:
    raise SystemExit("SYNTAX FAIL in data1.js:\n" + r.stderr)
for f in FILES:
    print("integrated", f)
print("data1.js OK,", len(open(f"{WEB}/data1.js", encoding="utf-8").read().splitlines()), "lines")
