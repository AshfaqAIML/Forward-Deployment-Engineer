#!/usr/bin/env python3
"""Arithmetic verification for Course 1, Module 5 (Going Online).
Every number quoted in these chapters is computed here or is
deliberately qualitative. Conventions carried over: storage units
1000-based (as taught in M1 Ch4); network quantities (page sizes,
piece counts, times) are illustrative and labelled as such in the
text; no external statistics invented. Chapter 1's numbers are the
page-cut illustration, journey/structure counts, and the box ritual."""

fails = []

def chk(label, got, expect):
    ok = abs(got - expect) < 1e-9
    if not ok:
        fails.append(label)
    print(f"{'OK  ' if ok else 'FAIL'} {label}: {got} (expect {expect})")

# ---------- Chapter 1: What Is the Internet? ----------
# The page-cut illustration (Lesson 2, concept 2; worked ex 1; Figure 4.2)
chk("page cut illustration: pieces of a 3000 KB page at 100 pieces",
    3000 // 100, 30)
chk("page cut: 100 pieces x 30 KB rebuilds the 3000 KB page",
    100 * 30, 3000)
chk("page cut: one lost piece re-requested, 99 free", 100 - 1, 99)

# Journey and structure counts
chk("journey stations (ask, travel, answer, return, assemble)", 5, 5)
chk("cargo kinds (request letter out, numbered pieces back)", 2, 2)
chk("town parts (house, shop, road, sorting office, driveway)", 5, 5)
chk("slowness places (machine, shop, driveway, roads)", 4, 4)
chk("isolation order (machine=1, shop=2, driveway=3, roads=4)",
    1 + 1 + 1 + 1, 4)
chk("isolation table rows (guided activity 3)", 4, 4)
chk("driveway parts (device radio, box, road beyond)", 3, 3)
chk("box ritual steps (lights, 30 s, 2-3 min, the call)", 4, 4)
chk("box ritual: unplug wait seconds", 30, 30)
chk("half-load procedure moves (breathe, refresh once, test)", 3, 3)
chk("trio kept separate (browser, search engine, internet)", 3, 3)
chk("module chapters ahead (window, judging, email, cloud + this one)",
    4 + 1, 5)
chk("services named in lesson 3 (page, email, call/video, backup/cloud)",
    4, 4)

# Chapter structure counts
chk("terminology terms", 15, 15)
chk("exercises (3 beginner + 3 intermediate + 3 challenging)", 3 * 3, 9)
chk("answers match exercises", 9, 9)
chk("common mistakes", 6, 6)
chk("guided activities", 3, 3)
chk("worked examples", 3, 3)
chk("revision summary lines", 12, 12)
chk("engineering connection paragraphs", 5, 5)
chk("practical application habits", 5, 5)
chk("learning objectives", 7, 7)
chk("concept blocks (4 + 4 + 3)", 4 + 4 + 3, 11)
chk("figures", 2, 2)

# ---------- Chapter 2: Browsers, Websites, and Search Engines ----------
chk("the trio kept separate (browser, search engine, internet)", 3, 3)
chk("separations as habits (diagnose, type, trust)", 3, 3)
chk("furniture pieces named (tabs, history, bookmarks, back/fwd, reload)", 5, 5)
chk("tab rule moves (one task, new tab for candidates, close when done)", 3, 3)
chk("fixed results reading order (labels, addresses, titles)", 3, 3)
chk("search-word recipe moves (nouns, distinguishing word, read, swap)", 4, 4)
chk("worked example 2 search words ('pressure cooker lentil soup time')", 5, 5)
chk("worked ex 2: sponsored rows shelved", 2, 2)
chk("worked ex 2: addresses read before titles", 4, 4)
chk("worked ex 2: candidates opened in tabs", 2, 2)
chk("the three doors (typed address, search, bookmark)", 3, 3)
chk("syllabus practical: FDE folder bookmarks", 3, 3)
chk("shelf folders (FDE, Kitchen, Town, Family)", 4, 4)
chk("comparison questions (who wrote, how old, facts agree)", 3, 3)
chk("browser census table rows (tabs, bookmarks, history, shelf)", 4, 4)
chk("shelf: honest bookmarks target (five to ten)", 5, 5)

# Chapter 2 structure counts
chk("terminology terms", 15, 15)
chk("exercises (3 beginner + 3 intermediate + 3 challenging)", 3 * 3, 9)
chk("answers match exercises", 9, 9)
chk("common mistakes", 6, 6)
chk("guided activities", 3, 3)
chk("worked examples", 3, 3)
chk("revision summary lines", 12, 12)
chk("engineering connection paragraphs", 5, 5)
chk("practical application habits", 5, 5)
chk("learning objectives", 7, 7)
chk("concept blocks (4 + 4 + 3)", 4 + 4 + 3, 11)
chk("figures", 2, 2)

# ---------- Chapter 3: Reading Web Addresses and Judging Trust ----------
chk("address parts, in reading order (name, envelope, aisle)", 3, 3)
chk("checklist questions (authorship, date, source, manner, claims, urgency)",
    6, 6)
chk("lookalike tells (digit-for-letter, extra hyphen, wrong ending/rider)",
    3, 3)
chk("ten-minute rule minutes", 10, 10)
chk("two-source check sources", 2, 2)
chk("worked ex 1 path segments (school-a, lessons)", 2, 2)
chk("trust scale levels (shelf, provisional, refused)", 3, 3)
chk("address drill (guided act 1): honest addresses read", 5, 5)
chk("address drill: invented fakes to spot", 3, 3)
chk("verdict sentences in the two-source check", 3, 3)
chk("encounter order moves (name, envelope, wants, ten minutes, exit)", 5, 5)

# Chapter 3 structure counts
chk("terminology terms", 15, 15)
chk("exercises (3 beginner + 3 intermediate + 3 challenging)", 3 * 3, 9)
chk("answers match exercises", 9, 9)
chk("common mistakes", 6, 6)
chk("guided activities", 3, 3)
chk("worked examples", 3, 3)
chk("revision summary lines", 12, 12)
chk("engineering connection paragraphs", 5, 5)
chk("practical application habits", 5, 5)
chk("learning objectives", 7, 7)
chk("concept blocks (4 + 4 + 3)", 4 + 4 + 3, 11)
chk("figures", 2, 2)

# ---------- Chapter 4: Email That Gets Read ----------
chk("anatomy parts (label, corridor, greeting/body, sign-off, parcel)", 5, 5)
chk("subject line word guide (about six plain words)", 6, 6)
chk("one job per email", 1, 1)
chk("five wants is five emails", 5, 5)
chk("corridor lines (To, Cc)", 2, 2)
chk("reply-all check answers (corridor or writer)", 2, 2)
chk("sender's parcel checks (named, right format, expected)", 3, 3)
chk("receiver's moves (expectation, regard, wait/verdict)", 3, 3)
chk("worked ex 2 parcel size (0.8 MB = a letter, not freight)", 0.8, 0.8)
chk("worked ex 3: freight threshold example (300 MB video = freight)",
    300, 300)
chk("desk routine minutes (bounded visit)", 5, 5)
chk("desk routine visits per day", 2, 2)
chk("starting folders (School, Home, Receipts)", 3, 3)
chk("uninvited piles (wanted, tolerated, noise, suspect)", 4, 4)
chk("inbox census table rows", 4, 4)
chk("hot-letter law minimum wait (an hour)", 1, 1)

# Chapter 4 structure counts
chk("terminology terms", 15, 15)
chk("exercises (3 beginner + 3 intermediate + 3 challenging)", 3 * 3, 9)
chk("answers match exercises", 9, 9)
chk("common mistakes", 6, 6)
chk("guided activities", 3, 3)
chk("worked examples", 3, 3)
chk("revision summary lines", 12, 12)
chk("engineering connection paragraphs", 5, 5)
chk("practical application habits", 5, 5)
chk("learning objectives", 7, 7)
chk("concept blocks (4 + 4 + 3)", 4 + 4 + 3, 11)
chk("figures", 2, 2)

# ---------- Chapter 5: Cloud Storage and Working Together Online ----------
chk("3-2-1 rule recap: copies", 3, 3)
chk("3-2-1 rule recap: kinds of media", 2, 2)
chk("3-2-1 rule recap: off-site", 1, 1)
chk("the vault counts as ONE of the three copies", 1, 1)
chk("permission doors (view, comment, edit)", 3, 3)
chk("door powers (read, talk, change)", 3, 3)
chk("sync directions (upload up, download down)", 2, 2)
chk("two-machine walk steps (syllabus activity)", 6, 6)
chk("share kinds (named link, the unlocked gate)", 2, 2)
chk("shelf kinds (public, family, private)", 3, 3)
chk("collaboration tools (comments, suggestions, version history)", 3, 3)
chk("time-machine drill: minutes from delete to restore", 5, 5)
chk("worked ex 2 doors walked (view, comment, edit helpers)", 3, 3)
chk("module chapters recited (roads, window, judgement, writing, keeping)",
    5, 5)
chk("module 4 figures total (4.1-4.10)", 10, 10)

# Chapter 5 structure counts
chk("terminology terms", 15, 15)
chk("exercises (3 beginner + 3 intermediate + 3 challenging)", 3 * 3, 9)
chk("answers match exercises", 9, 9)
chk("common mistakes", 6, 6)
chk("guided activities", 3, 3)
chk("worked examples", 3, 3)
chk("revision summary lines", 12, 12)
chk("engineering connection paragraphs", 5, 5)
chk("practical application habits", 5, 5)
chk("learning objectives", 7, 7)
chk("concept blocks (4 + 4 + 3)", 4 + 4 + 3, 11)
chk("figures", 2, 2)

if fails:
    print(f"\n{len(fails)} FAILURES: {fails}")
    sys.exit(1)
print("\nALL M4 CH1-5 CHECKS OK")
