#!/usr/bin/env python3
"""Round 45b — second patch pass for the Module 5 restructure: chapter
retitles (URLs / Email / Cloud), wrapped header comments, and the
remaining narrative seams. Reports leftovers."""
import glob
import re

FILES = sorted(glob.glob(
    "/home/z/my-project/scripts/curriculum_data/lit1_m5_ch*_content_*.js"))

EXACT = [
    # ---- chapter retitles ----
    ('chapter: "Reading Web Addresses and Judging Trust"',
     'chapter: "Understanding Web Addresses (URLs)"'),
    ('coverTitle: "Reading Web Addresses and Judging Trust"',
     'coverTitle: "Understanding Web Addresses (URLs)"'),
    ('Chapter 4: Reading web addresses and judging trust',
     'Chapter 4: Understanding web addresses (URLs)'),
    ('chapter: "Email That Gets Read"', 'chapter: "Email and Online Communication"'),
    ('coverTitle: "Email That Gets Read"', 'coverTitle: "Email and Online Communication"'),
    ('Chapter 7: Email that gets read', 'Chapter 7: Email and online communication'),
    ('chapter: "Cloud Storage and Working Together Online"',
     'chapter: "Cloud Storage and Online Collaboration"'),
    ('coverTitle: "Cloud Storage and Working Together Online"',
     'coverTitle: "Cloud Storage and Online Collaboration"'),
    ('Chapter 8: Cloud storage and working together online',
     'Chapter 8: Cloud storage and online collaboration'),
    # ---- wrapped header comments ("Going\n// Online") + chapter titles ----
    ('(Module 5 —\n// Going Online)', '(Module 5 —\n// Understanding the Internet)'),
    ('// Chapter: "Reading Web Addresses and Judging Trust" (Module 5 —',
     '// Chapter: "Understanding Web Addresses (URLs)" (Module 5 —'),
    ('// Chapter: "Email That Gets Read" (Module 5 —',
     '// Chapter: "Email and Online Communication" (Module 5 —'),
    ('// Chapter: "Cloud Storage and Working Together Online" (Module 5 —',
     '// Chapter: "Cloud Storage and Online Collaboration" (Module 5 —'),
    ('// Going Online). Chapter 8 of 8', '// Understanding the Internet). Chapter 8 of 8'),
    # ---- ch1_content_e ending ----
    ("And the safety module — the course's close — will build on exactly one chapter's foundation: Chapter 4's judgement.",
     "And Module 6 — the safety module — will build on exactly one chapter's foundation: Chapter 4's judgement."),
    ("The roads are drawn; the riding is four chapters; and the judgement you build on the way is what the whole course ends on.",
     "The roads are drawn; the riding is seven chapters; and the judgement you build on the way is what Module 6 builds on."),
    # ---- ch4 (URLs) road-ahead concept ----
    ("The road ahead — from this checklist to the course's close",
     "The road ahead — from this checklist to Module 6"),
    ("from the padlock to the course's close — tell this chapter as one story",
     "from the padlock to Module 6 — tell this chapter as one story"),
    # ---- ch8 (cloud) leftovers ----
    ("Then the module closes: the five skills recited as one story, the course's road named",
     "Then the module closes: the eight skills recited as one story, the course's road named"),
    ("the five chapters as one story (roads, window, judgement, writing, keeping)",
     "the eight chapters as one story (roads, web, window, addresses, searching, parcels, writing, keeping)"),
    ("The town map, the furniture card, the checklist card, the letter's anatomy, the vault's doors",
     "The town map, the web page's anatomy, the furniture card, the address card, the results page, the parcel's journey, the letter's anatomy, the vault's doors"),
    ("Module 6's documents chapter takes the voice to the office craft: the first spreadsheet table that adds its own numbers (the first taste of instructing the machine — programming's seed), and the file formats that carry work between people (CSV, PDF, DOCX — the parcels' professional wardrobe). Then the safety module",
     "Module 6 takes the voice further: the documents and the formats (CSV, PDF, DOCX — the parcels' professional wardrobe), the productivity tools, and the safety half — passphrases, two-step login, the scam checklist grown professional. Then the command line"),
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

LEFTOVER = re.compile(
    r"office-craft|office craft|closes the course|course's close|ends the course|"
    r"five chapters|five skills|five separate|Going ?\n?// ?Online|of 5\b|"
    r"Reading Web Addresses and Judging Trust|Email That Gets Read|"
    r"Working Together Online|email that gets read|working together online")
hits = 0
for path in FILES:
    with open(path, encoding="utf-8") as f:
        text = f.read()
    for m in LEFTOVER.finditer(text):
        line_no = text[:m.start()].count("\n") + 1
        line = text.splitlines()[line_no - 1].strip()
        print(f"LEFTOVER {path.split('/')[-1]}:{line_no}: {line[:170]}")
        hits += 1
print(f"leftover hits: {hits}")
