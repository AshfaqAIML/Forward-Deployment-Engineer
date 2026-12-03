#!/usr/bin/env python3
"""Round 45 — text-level restructure of Module 5 to the client's actual
8-chapter list ("Understanding the Internet"). Runs AFTER
restructure_m5_files.sh (which renamed ch3->4, ch4->7, ch5->8 and
retired old ch2). This script:
  1. applies exact narrative replacements (8-chapter road, recitations,
     Module 6 references, course-close phrasing) — with FINAL numbers
     baked in,
  2. token-renumbers the remaining mechanical references
     (Chapter N's, Chapter N of 5, Figure 5.X, lit1_m5_chN_ file refs,
     Module 5 Chapter N header comments) under collision protection,
  3. reports any leftovers for manual follow-up.
"""
import glob
import re
import sys

FILES = sorted(glob.glob(
    "/home/z/my-project/scripts/curriculum_data/lit1_m5_ch*_content_*.js"))

# ---------- 1. exact narrative replacements (final numbers baked in) ----------
EXACT = [
    # ---- module title ----
    ("Module 5 — Going Online", "Module 5 — Understanding the Internet"),
    # ---- ch1: road + counts + course-close phrasing ----
    ("One true model, learned once, carried through five chapters and three more modules.",
     "One true model, learned once, carried through eight chapters and the modules that follow."),
    ("exactly this: five chapters, each adding one skill to one shared model",
     "exactly this: eight chapters, each adding one skill to one shared model"),
    ("safety module that closes the course stands on",
     "safety module that follows stands on"),
    ("safety module that ends the course.",
     "safety module that follows."),
    ("Read the module as one journey with stops. The roads (this chapter) — the model every page assumes. The window and the finding (Chapters 2-3) — reaching the right shop, by address, with judgement. The writing (Chapter 4) — the letters that leave the house representing you, written well. The keeping and sharing (Chapter 5) — the family's copies, in the vault, with the doors set deliberately. And beyond the module, the course's map continues: the office-craft module teaches the documents and tables that travel these roads as attachments; the safety module closes the course by turning Chapter 3's judgement into full professional habits.",
     "Read the module as one journey with stops. The roads (this chapter) — the model every page assumes. The web (Chapter 2) — what the roads carry: the pages-and-links service the window reads. The window and the websites (Chapter 3) — the browser's furniture, and the sites it visits. The addresses (Chapter 4) — read part by part, judged before trusted. The searching (Chapter 5) — the town's index, asked well, its answers read honestly. The parcels (Chapter 6) — arriving and leaving: downloads filed home, uploads sent deliberately. The writing (Chapter 7) — the letters that leave the house representing you, written well. The keeping and sharing (Chapter 8) — the family's copies, in the vault, with the doors set deliberately. And beyond the module: Module 6 — Digital Safety and Productivity — turns this module's judgement into full professional habits."),
    ("the trust skills of Chapter 3 are the stated foundation of the safety module (the syllabus's own promise), and the craft of Chapters 4-5 feeds directly into the working modules",
     "the trust skills of Chapter 4 are the stated foundation of Module 6 (the syllabus's own promise), and the craft of Chapters 6-8 feeds directly into the working modules"),
    # ---- old ch4 (now ch7): office craft -> Module 6 ----
    ("After this module, the course goes to the office craft — the office-craft module's tables and formats, the everyday documents the family's letters carry — and then to the safety module, the course's close.",
     "After this module, the course goes to Module 6 — Digital Safety and Productivity — whose documents chapter carries the tables and formats the family's letters mention, and whose safety half builds on this module's judgement."),
    ("closes the course on the judgement this module laid as its foundation.",
     "builds on the judgement this module laid as its foundation."),
    ("the office-craft module's documents and formats are this discipline at file scale",
     "Module 6's documents chapter is this discipline at file scale"),
    ("the office-craft module teaches the full format choice",
     "Module 6's documents chapter teaches the full format choice"),
    ("the office-craft module teaches the full wardrobe",
     "Module 6's documents chapter teaches the full wardrobe"),
    # ---- old ch5 (now ch8): recitation rewritten for eight chapters ----
    ("The module closes by reciting its five chapters as one story, one sentence each: the roads (Chapter 1 — the internet is computers passing letters; every family act is packets, and slowness lives in four places). The window (Chapter 2 — the browser is a program with furniture; the trio separated three times; the shelf kept deliberately). The judgement (Chapter 3 — the address read name-envelope-aisle; the checklist's six questions; the two-source check; trust as a scale). The writing (Chapter 4 — the label first, the one-job body, the corridor rule, the parcel expected; the desk kept in five minutes). The keeping (this chapter — the vault honestly named, sync with its edge, the doors walked, the time machine under everything). Five skills, one voice — the family's online life, drawn whole.",
     "The module closes by reciting its eight chapters as one story, one sentence each: the roads (Chapter 1 — the internet is computers passing letters; every family act is packets, and slowness lives in four places). The web (Chapter 2 — what the roads carry: the pages-and-links service the window reads, distinct from the roads themselves). The window and the websites (Chapter 3 — the browser is a program with furniture; websites are places with rooms; the shelf kept deliberately). The addresses (Chapter 4 — the URL read name-envelope-aisle; the checklist's six questions; trust as a scale). The searching (Chapter 5 — the town's index asked with good keywords; the results page read honestly, sponsored set apart). The parcels (Chapter 6 — arriving and leaving: downloads filed home, uploads sent deliberately). The writing (Chapter 7 — the label first, the one-job body, the corridor rule, the parcel expected). The keeping (this chapter — the vault honestly named, sync with its edge, the doors walked, the time machine under everything). Eight skills, one voice — the family's online life, drawn whole."),
    ("Because the module's promise was never five separate skills; it was one life, made navigable — and the recitation is the proof. A family that can say the story (from the click to the vault, from the lookalike to the restore) owns the model that every later course stands on: the office-craft module assumes the family can share its documents and attach its tables; the safety module assumes the checklist and the scale; School D (Networks and Cloud) deepens the vault's mechanics.",
     "Because the module's promise was never eight separate skills; it was one life, made navigable — and the recitation is the proof. A family that can say the story (from the click to the vault, from the lookalike to the restore) owns the model that every later course stands on: Module 6 assumes the checklist and the scale (its safety half) and the sharing and the formats (its documents half); School D (Networks and Cloud) deepens the vault's mechanics."),
    ("Recite it in two passes. Pass one, with the book open: the five sentences, each with its chapter's one artifact (the town map, the browser's furniture card, the checklist card, the letter's anatomy, the vault's doors). Pass two, without: the five sentences in order, one artifact named each, and the closing sentence said — the family goes online with a model, not a mist: the roads carry it, the window frames it, the judgement guards it, the writing speaks it, the keeping stores it. Then the road: the office-craft module (tables that add their own numbers, formats that carry work), and the safety module — the course's close, standing on this module's foundation.",
     "Recite it in two passes. Pass one, with the book open: the eight sentences, each with its chapter's one artifact (the town map, the web page's anatomy, the browser's furniture card, the address card, the results page, the parcel's journey, the letter's anatomy, the vault's doors). Pass two, without: the eight sentences in order, one artifact named each, and the closing sentence said — the family goes online with a model, not a mist: the roads carry it, the web dresses it, the window frames it, the judgement guards it, the searching finds it, the parcels move it, the writing speaks it, the keeping stores it. Then the road: Module 6 — Digital Safety and Productivity — stands on exactly this foundation."),
    ("the office-craft module and the safety module stand on it; and the syllabus's own arc — basics, online, working, safe — is kept exactly.",
     "Module 6 stands on it; and the syllabus's own arc — basics, online, safe and productive — is kept exactly."),
    ("recite the module's five skills as one story, one sentence each, and name where the course goes next",
     "recite the module's eight skills as one story, one sentence each, and name where the course goes next"),
    ("The recitation: roads, window, judgement, writing, keeping — then the office-craft module and the safety module.",
     "The recitation: roads, web, window, addresses, searching, parcels, writing, keeping — then Module 6."),
    ("The course goes next to the office-craft module — tables that add their own numbers, and the formats that carry work between people — and then to the safety module, the course's close, standing on exactly this foundation.",
     "The course goes next to Module 6 — Digital Safety and Productivity — standing on exactly this foundation."),
    ("closes the course on the judgement this module laid: the checklist, the scale",
     "builds on the judgement this module laid: the checklist, the scale"),
    # ---- generic office-craft mappings (any survivors) ----
    ("the office-craft module's formats chapter", "Module 6's documents chapter"),
    ("the office-craft module's tables and formats", "Module 6's documents chapter (tables and formats)"),
    ("the office-craft module assumes the family can share", "Module 6 assumes the family can share"),
    ("the office-craft module assumes this module", "Module 6 assumes this module"),
    ("the office-craft module and the safety module will each assume", "Module 6 will assume"),
    ("the office-craft module (tables that add their own numbers, formats that carry work)", "Module 6 (tables that add their own numbers, formats that carry work — its documents chapter)"),
    ("the office-craft module teaches the documents and tables", "Module 6's documents chapter teaches the documents and tables"),
    ("the office-craft module", "Module 6's documents chapter"),
    ("the office craft — tables", "Module 6 — tables"),
    ("what the office-craft module and the safety module", "what Module 6"),
]

# ---------- 2. mechanical token renumbering ----------
def tokens(text):
    # protect cross-module refs and the header-comment pattern "Module 5 Chapter N content"
    protected = re.findall(r"Module [1-4] Chapter \d", text)
    for i, p in enumerate(set(protected)):
        text = text.replace(p, f"\x00P{i}\x00")
    # chapter possessive refs (bare Chapter N's, N in 2..5)
    for old, new in ((2, 3), (3, 4), (4, 7), (5, 8)):
        text = text.replace(f"Chapter {old}'s", f"\x00C{new}\x00")
    # parenthesised bare refs
    for old, new in ((2, 3), (3, 4), (4, 7), (5, 8)):
        text = text.replace(f"(Chapter {old})", f"(\x00C{new}\x00)")
    # module-5 header comments
    for old, new in ((2, 3), (3, 4), (4, 7), (5, 8)):
        text = text.replace(f"Module 5 Chapter {old} ", f"Module 5 Chapter {new} \x00K\x00").replace(" \x00K\x00", " ")
    # cover meta "Chapter N of 5"
    text = text.replace("Chapter 3 of 5", "\x00C4 of 8\x00")
    text = text.replace("Chapter 4 of 5", "\x00C7 of 8\x00")
    text = text.replace("Chapter 5 of 5", "\x00C8 of 8\x00")
    text = text.replace("Chapter 1 of 5", "Chapter 1 of 8")
    # figure numbers per renamed chapter group
    for old, new in (("5.3", "5.5"), ("5.4", "5.6"), ("5.5", "5.7"), ("5.6", "5.8"),
                     ("5.7", "5.13"), ("5.8", "5.14"), ("5.9", "5.15"), ("5.10", "5.16")):
        text = text.replace(f"Figure {old}", f"\x00F{new}\x00")
    # figure file refs
    for old, new in (("lit1_m5_ch3_", "4"), ("lit1_m5_ch4_", "7"), ("lit1_m5_ch5_", "8")):
        text = text.replace(old, f"\x00A{new}_\x00")
    # restore tokens
    text = re.sub(r"\x00C(\d+)\x00", r"Chapter \1's", text)
    text = text.replace("\x00C4 of 8\x00", "Chapter 4 of 8").replace("\x00C7 of 8\x00", "Chapter 7 of 8").replace("\x00C8 of 8\x00", "Chapter 8 of 8")
    text = re.sub(r"\x00F([\d.]+)\x00", r"Figure \1", text)
    text = re.sub(r"\x00A(\d+)_\x00", r"lit1_m5_ch\1_", text)
    for i, p in enumerate(set(protected)):
        text = text.replace(f"\x00P{i}\x00", p)
    return text

changed = 0
for path in FILES:
    with open(path, encoding="utf-8") as f:
        src = f.read()
    out = src
    for old, new in EXACT:
        if old in out:
            out = out.replace(old, new)
    out = tokens(out)
    if out != src:
        with open(path, "w", encoding="utf-8") as f:
            f.write(out)
        changed += 1

print(f"files changed: {changed}/{len(FILES)}")

# ---------- 3. leftover report ----------
LEFTOVER = re.compile(
    r"office-craft|office craft|closes the course|course's close|ends the course|"
    r"five chapters|five skills|five separate|Going Online|of 5|"
    r"Chapter 2's|Chapter 3's checklist|Chapter 4's email|Chapter 5's cloud|"
    r"Figure 5\.(3|4|5|6|9|10)\b|lit1_m5_ch2_|lit1_m5_ch3_fig|lit1_m5_ch5_fig")
for path in FILES:
    with open(path, encoding="utf-8") as f:
        for n, line in enumerate(f, 1):
            for m in LEFTOVER.finditer(line):
                frag = line.strip()[:150]
                print(f"LEFTOVER {path.split('/')[-1]}:{n}: {frag}")
                break
print("leftover scan done")
