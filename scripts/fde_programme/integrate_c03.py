#!/usr/bin/env python3
"""Integrate chapter A1-C03 lessons fda-7/8/9 into scripts/web/data1.js.
Appends the three authored lesson files (verbatim, comment header included)
after the existing fda-6 block, then syntax-checks the part."""
import subprocess

BASE = "/home/z/my-project"
WEB = f"{BASE}/scripts/web"
FILES = ["fda7_lesson.js", "fda8_lesson.js", "fda9_lesson.js"]

data1 = open(f"{WEB}/data1.js", encoding="utf-8").read()
assert data1.rstrip().endswith("});"), "data1.js must end with the fda-6 close"
assert 'id: "fda-7"' not in data1, "fda-7 already integrated"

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
