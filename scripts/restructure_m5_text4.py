#!/usr/bin/env python3
"""Round 45d — final ch1 bare-reference fixes for the 8-chapter layout."""
import glob
import re

FILES = glob.glob(
    "/home/z/my-project/scripts/curriculum_data/lit1_m5_ch1_content_*.js")

EXACT = [
    ("why Chapter 3 will teach you to read one part by part",
     "why Chapter 4 will teach you to read one part by part"),
    ("met properly in Chapter 2. And the arithmetic habit holds",
     "met properly in Chapter 3. And the arithmetic habit holds"),
    ("which Chapter 3 begins to teach", "which Chapter 4 begins to teach"),
    ("exactly the skill Chapter 3 teaches", "exactly the skill Chapter 4 teaches"),
    ("the danger that Chapter 3 harvests", "the danger that Chapter 4 harvests"),
    ("taught in Chapter 3, not a reflex anyone is born with",
     "taught in Chapter 4, not a reflex anyone is born with"),
    ("connects: \"Chapter 3 reads whole addresses part by part",
     "connects: \"Chapter 4 reads whole addresses part by part"),
    ("the envelope type Chapter 3 reads closely", "the envelope type Chapter 4 reads closely"),
    ("Chapter 3 teaches exactly those", "Chapter 4 teaches exactly those"),
    ("Chapter 2 lives in the window of your house; Chapter 3 reads the address on the envelope; Chapter 4 carries letters between houses; Chapter 5 keeps a vault in a shop.",
     "Chapter 2 rides the web's pages; Chapter 3 lives in the window of your house; Chapter 4 reads the address on the envelope; Chapter 5 asks the town's index; Chapter 6 moves the parcels; Chapter 7 carries letters between houses; Chapter 8 keeps a vault in a shop."),
    ("the family's correspondent — Chapter 2 gives it its full portrait",
     "the family's correspondent — Chapter 3 gives it its full portrait"),
    ("Chapter 2 hands the correspondent role its full portrait",
     "Chapter 3 hands the correspondent role its full portrait"),
    ("the cloud copies of Chapter 5. This lesson draws",
     "the cloud copies of Chapter 8. This lesson draws"),
    ("Chapter 4 (email) and Chapter 5 (the cloud) are the module's other two services, taught in full;",
     "Chapter 7 (email) and Chapter 8 (the cloud) are the module's other services, taught in full;"),
    ("place the module's four coming chapters on that map (Chapter 2 the window; Chapter 3 reading and judging; Chapter 4 writing; Chapter 5 keeping and sharing), saying what each adds",
     "place the module's seven coming chapters on that map (Chapter 2 the web; Chapter 3 the window and the websites; Chapter 4 reading and judging; Chapter 5 searching; Chapter 6 the parcels; Chapter 7 writing; Chapter 8 keeping and sharing), saying what each adds"),
    ("the envelope type (Chapter 3 reads it closely)", "the envelope type (Chapter 4 reads it closely)"),
    ("Chapter 2 gives the window its full portrait — the browser mastered deliberately",
     "Chapter 2 gives the web its portrait — what the roads carry. Chapter 3 gives the window its full portrait — the browser mastered deliberately"),
    ("Then Chapter 3 reads the address part by part and teaches the trust checklist",
     "Then Chapter 4 reads the address part by part and teaches the trust checklist"),
    ("That is why Chapter 3 exists: the checklist", "That is why Chapter 4 exists: the checklist"),
]

changed = 0
for path in FILES:
    with open(path, encoding="utf-8") as f:
        src = f.read()
    out = src
    for old, new in EXACT:
        if old in out:
            out = out.replace(old, new)
    if out != src:
        with open(path, "w", encoding="utf-8") as f:
            f.write(out)
        changed += 1
        print(f"changed: {path.split('/')[-1]}")
print(f"files changed: {changed}")

# residual old-mapping scan across ALL m5 content (old->new shifted refs only)
OLD_PAT = re.compile(
    r"Chapter 3 will teach|met properly in Chapter 2|Chapter 3 begins to teach|"
    r"skill Chapter 3 teaches|Chapter 3 harvests|taught in Chapter 3,|"
    r"Chapter 3 reads whole|envelope type Chapter 3 reads|Chapter 3 teaches exactly those|"
    r"Chapter 2 lives in the window|correspondent — Chapter 2 gives|"
    r"Chapter 2 hands the correspondent|cloud copies of Chapter 5\.|"
    r"Chapter 4 \(email\)|Chapter 2 the window|envelope type \(Chapter 3 reads|"
    r"Chapter 2 gives the window|why Chapter 3 exists|"
    r"Chapter 3's checklist|Chapter 4's email|Chapter 5's cloud|Chapter 2's window")
hits = 0
for path in sorted(glob.glob(
        "/home/z/my-project/scripts/curriculum_data/lit1_m5_ch*_content_*.js")):
    with open(path, encoding="utf-8") as f:
        text = f.read()
    for m in OLD_PAT.finditer(text):
        line_no = text[:m.start()].count("\n") + 1
        line = text.splitlines()[line_no - 1].strip()
        print(f"OLD-REF {path.split('/')[-1]}:{line_no}: {line[:150]}")
        hits += 1
print(f"old-ref hits: {hits}")
