#!/usr/bin/env python3
"""Structural verification of the Course 1 book DOCX."""
import re
import sys
from docx import Document

DOC = "/home/z/my-project/download/FDE_Academy_Course_1_Book_Computer_Literacy.docx"
doc = Document(DOC)

h1 = [p.text for p in doc.paragraphs if p.style.name == "Heading 1"]
h2 = [p.text for p in doc.paragraphs if p.style.name == "Heading 2"]
h3 = [p.text for p in doc.paragraphs if p.style.name == "Heading 3"]
print("H1:", len(h1), [t[:40] for t in h1])
print("H2 (chapters):", len(h2))
chaps = [t for t in h2 if t.startswith("Chapter ")]
print("  chapter-number H2s:", len(chaps), "| first:", chaps[:2], "| last:", chaps[-2:])
print("  non-chapter H2s:", [t for t in h2 if not t.startswith("Chapter ")][:6])
print("H3 (sections):", len(h3))
print("Tables:", len(doc.tables))
imgs = sum(1 for s in doc.element.body.iter() if s.tag.endswith("}blip"))
print("Inline images:", imgs)

# placeholder/artifact scan
bad = re.compile(r"(XXX|TODO|待补充|【|____|\|---|undefined|NaN)", re.I)
hits = []
for p in doc.paragraphs:
    if bad.search(p.text or ""):
        hits.append(("para", p.text[:90]))
for t in doc.tables:
    for r in t.rows:
        for c in r.cells:
            if bad.search(c.text or ""):
                hits.append(("cell", c.text[:90]))
print("Placeholder/artifact hits:", len(hits))
for kind, txt in hits[:8]:
    print("  ", kind, "->", txt)

# renumbering spot checks
full = "\n".join(p.text for p in doc.paragraphs)
checks = [
    ("Chapters 1-2 now global (m1ch3 ref)", "Chapters 1-2" in full),
    ("M6 ref to Chapter 31 (was 'Chapter 8')", "Chapter 31" in full),
    ("old module-scoped labels gone: 'Figure 2.6 ' caption style", not re.search(r"Figure 2\.6 —", full)),
    ("new global labels present: Figure 12.1", "Figure 12.1" in full),
    ("Figure 38.x absent (M6 ch7 = ch 38)", "Figure 38.1" in full),
    ("no 'Chapter 39+' overflow", not re.search(r"Chapter (39|40)\b", full)),
    ("glossary header present", "Glossary" in h1),
]
for name, ok in checks:
    print(("PASS " if ok else "FAIL ") + name)

words = sum(len(p.text.split()) for p in doc.paragraphs)
tw = sum(len(c.text.split()) for t in doc.tables for r in t.rows for c in r.cells)
print("Word count (paragraphs + tables):", words + tw)
