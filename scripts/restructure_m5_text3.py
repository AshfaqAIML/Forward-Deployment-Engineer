#!/usr/bin/env python3
"""Round 45c — third patch pass: ch1's road previews rewritten for the
8-chapter layout, ch4's road and intro fixed, ch8's last 'five skills',
the wrapped header comment, and headerLine chapter numbers."""
import glob
import re

FILES = sorted(glob.glob(
    "/home/z/my-project/scripts/curriculum_data/lit1_m5_ch*_content_*.js"))

EXACT = [
    # ch1 L3 concept road preview -> eight chapters
    ('what: "This chapter built the roads; the module\'s remaining chapters teach the riding, one skill each. Chapter 2: the window — the browser as the family\'s correspondent, mastered deliberately: tabs, history, bookmarks, the address bar against the search box, and the three-way separation (browser, search engine, internet) that untangles the most confused trio in computing. Chapter 3: reading and judging — the address read part by part, the padlock\'s honest meaning (a private line, not an honest shop), lookalike domains named, and the trust checklist that turns \'is this site trustworthy?\' into a procedure. Chapter 4: writing — email that gets read: subjects that earn their opening, bodies with one job, attachments sent deliberately. Chapter 5: keeping and sharing — the cloud honestly (someone else\'s computer), sync with its sharp edge named, and the permission doors (view, comment, edit) walked with a real document."',
     'what: "This chapter built the roads; the module\'s remaining chapters teach the riding, one skill each. Chapter 2: the web — what the roads carry, the pages-and-links service the window reads, distinct from the roads themselves. Chapter 3: the window and the websites — the browser as the family\'s correspondent, mastered deliberately (tabs, history, bookmarks, the address bar), and the websites as places: pages, rooms, links. Chapter 4: the addresses — read part by part, the padlock\'s honest meaning (a private line, not an honest shop), lookalike domains named, and the trust checklist that turns \'is this site trustworthy?\' into a procedure. Chapter 5: the searching — the town\'s index asked with good keywords, its answers read honestly, sponsored set apart. Chapter 6: the parcels — arriving and leaving: downloads filed home, uploads sent deliberately. Chapter 7: writing — email that gets read: subjects that earn their opening, bodies with one job, attachments sent deliberately. Chapter 8: keeping and sharing — the cloud honestly (someone else\'s computer), sync with its sharp edge named, and the permission doors (view, comment, edit) walked with a real document."'),
    # ch1 C-answer chapter map -> eight chapters
    ('"The chapters, placed on the map: Chapter 2 gives the window its portrait — the browser, the correspondent that writes the letters, mastered deliberately (tabs, history, bookmarks, the address bar against the search box) with the trio separated three times: the browser is a program, the search engine is a finding service, the internet is the roads. Chapter 3 teaches the reading and the judgement — the address part by part (the envelope type, the shop\'s name, the aisle inside), the padlock\'s honest meaning (a private line, not an honest shop), the lookalike names, and the checklist that turns \'can I trust this?\' into a procedure. Chapter 4 teaches the writing — email that gets read: subjects that earn their opening, bodies with one job, attachments sent deliberately, tone that gets answers. Chapter 5 teaches the keeping and sharing — the cloud honestly named (someone else\'s computer, a vault in a shop), sync with its sharp edge (deleting on one machine deletes everywhere), the permission doors (view, comment, edit) walked with a real document, and version history as the time machine."',
     '"The chapters, placed on the map: Chapter 2 gives the web its portrait — what the roads carry: the pages-and-links service, the internet\'s most-visited passenger, distinct from the roads themselves. Chapter 3 gives the window and the websites their portrait — the browser mastered deliberately (tabs, history, bookmarks, the address bar) and the websites as places: pages, rooms, links, the home page. Chapter 4 teaches the reading and the judgement — the address part by part (the envelope type, the shop\'s name, the aisle inside), the padlock\'s honest meaning (a private line, not an honest shop), the lookalike names, and the checklist that turns \'can I trust this?\' into a procedure. Chapter 5 teaches the searching — the index asked with good keywords (nouns plus the distinguishing word), the results page read honestly, sponsored set apart. Chapter 6 teaches the parcels — arriving (the download, the Downloads drawer, the name read before opening) and leaving (the upload: the attachment, the form, the cloud). Chapter 7 teaches the writing — email that gets read: subjects that earn their opening, bodies with one job, attachments sent deliberately, tone that gets answers. Chapter 8 teaches the keeping and sharing — the cloud honestly named (someone else\'s computer, a vault in a shop), sync with its sharp edge (deleting on one machine deletes everywhere), the permission doors (view, comment, edit) walked with a real document, and version history as the time machine."'),
    # ch4 (URLs) road concept
    ('The course\'s road from here: Chapter 4 teaches the writing — email that gets read, where the family\'s messages become as deliberate as its reading (and where the disguised links of Lesson 3\'s encounters arrive most often, now met by trained readers). Chapter 5 teaches the keeping and sharing — the cloud honestly, sync\'s sharp edge, the permission doors. the next module takes the family to Module 6 — tables that add their own numbers and the formats that carry work between people. And the course closes with the safety module, where this chapter\'s checklist is joined by the full professional kit: passphrases and managers, two-step login, backups — the habits, practised, that keep the family\'s accounts and files as deliberate as its reading.',
     'The course\'s road from here: Chapter 5 teaches the searching — the town\'s index asked well, its answers read with this chapter\'s checklist. Chapter 6 teaches the parcels — the downloads filed home and the uploads sent deliberately, where this chapter\'s address reading guards every arrival. Chapter 7 teaches the writing — email that gets read, where the family\'s messages become as deliberate as its reading (and where the disguised links of Lesson 3\'s encounters arrive most often, now met by trained readers). Chapter 8 teaches the keeping and sharing — the cloud honestly, sync\'s sharp edge, the permission doors. And Module 6 closes the course\'s arc with the safety half, where this chapter\'s checklist is joined by the full professional kit: passphrases and managers, two-step login, backups — the habits, practised, that keep the family\'s accounts and files as deliberate as its reading.'),
    # ch4 intro: Chapter 2 -> Chapter 3; safety module phrasing
    ('Chapter 2 furnished the window and taught the family to find shops deliberately. But finding is not trusting, and this chapter teaches the difference — the skill the whole course has been walking toward and the one the closing safety module will build on.',
     'Chapter 3 furnished the window and taught the family to find shops deliberately. But finding is not trusting, and this chapter teaches the difference — the skill the whole course has been walking toward and the one Module 6\'s safety half will build on.'),
    # ch4 engineering ending: Chapter 5 keeps -> Chapter 8 keeps
    ('— and then Chapter 5 keeps and shares what the family has made: the cloud, honestly named, with the permission doors walked.',
     '— and then Chapters 6 and 8 move and keep what the family has made: the parcels filed, the cloud honestly named, with the permission doors walked.'),
    # ch8 intro para3: five skills -> eight
    ('the five skills recited as one story, and the course\'s road ahead named.',
     'the eight skills recited as one story, and the course\'s road ahead named.'),
    # ch4 wrapped header comment
    ('(Module 5 — Going\n// Online). Chapter 4 of 8', '(Module 5 —\n// Understanding the Internet). Chapter 4 of 8'),
    # headerLines still carrying old chapter numbers / titles
    ('Module 5, Chapter 3: Reading web addresses and judging trust',
     'Module 5, Chapter 4: Understanding web addresses (URLs)'),
    ('Module 5, Chapter 4: Email that gets read',
     'Module 5, Chapter 7: Email and online communication'),
    ('Module 5, Chapter 5: Cloud storage and working together online',
     'Module 5, Chapter 8: Cloud storage and online collaboration'),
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

# residual bare-chapter-number and title scan (bare = not possessive, not header comment)
PAT = re.compile(r"Chapter [2-5](?!['\s]*(?:of|—|-|\d))[^'s]")
for path in FILES:
    with open(path, encoding="utf-8") as f:
        text = f.read()
    for m in PAT.finditer(text):
        line_no = text[:m.start()].count("\n") + 1
        line = text.splitlines()[line_no - 1].strip()
        frag = line[:150]
        print(f"BARE-REF {path.split('/')[-1]}:{line_no}: {frag}")
print("bare-ref scan done")
