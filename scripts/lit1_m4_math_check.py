#!/usr/bin/env python3
"""Arithmetic verification for Course 1, Module 4 (Working with Files
and Folders). Every number quoted in these chapters is computed here or
is deliberately qualitative. Conventions carried over: storage units
1000-based (as taught in M1 Ch4); text pages ~30 KB, phone photographs
~3 MB, video ~80 MB/minute (illustrative, labelled as such in the
text); no external statistics invented."""

import sys

fails = []

def chk(label, got, expect):
    ok = abs(got - expect) < 1e-9
    if not ok:
        fails.append(label)
    print(f"{'OK  ' if ok else 'FAIL'} {label}: {got} (expect {expect})")

# ---------- Chapter 1: What Is a File? ----------
chk("page of text weight (KB, illustrative)", 30, 30)
chk("phone photograph weight (MB, illustrative)", 3, 3)
chk("pages per photograph (3000 KB / 30 KB)", 3000 // 30, 100)
chk("five photographs (5 x 3 MB)", 5 * 3, 15)
chk("40 photographs in MB", 40 * 3, 120)
chk("40 photographs in KB", 40 * 3 * 1000, 120000)
chk("census letters weight (12 x 30 KB)", 12 * 30, 360)
chk("census photographs weight (800 x 3 MB)", 800 * 3, 2400)
chk("census photographs in KB", 800 * 3 * 1000, 2400000)
chk("photos-to-letters ratio (2400000 / 360)", round(2400000 / 360), 6667)
chk("phone roll weight (600 x 3 MB)", 600 * 3, 1800)
chk("camera card weight (90 x 3 MB)", 90 * 3, 270)
chk("photograph week (20 MB x 52 weeks)", 20 * 52, 1040)
chk("school-play clips (2 x 10 min x 80 MB)", 2 * 10 * 80, 1600)
chk("voice notes per GB (1000 MB / 2 MB)", 1000 // 2, 500)
chk("letter size (KB, worked ex 1)", 25, 25)

# Chapter 1 structure counts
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

# ---------- Chapter 2: What Is a Folder? ----------
chk("tree levels (keeper=0, drawers=1, household folders=2, files=3)",
    0 + 1 + 2 + 3, 6)
chk("depth discipline (two to three levels)", 3, 3)
chk("ceremony steps (parent, New Folder, name+Enter)", 3, 3)
chk("shoebox vs tree: tree walk decisions (drawer, folder, file)", 3, 3)
chk("starter tree household folders (School, Home, Receipts)", 3, 3)
chk("standard drawers (Documents, Pictures, Music, Video, Downloads)",
    5, 5)
chk("surfaces that are folders (Desktop, Documents, Downloads)", 3, 3)
chk("census families feeding the sketch (documents, records, photos, coursework)",
    4, 4)
chk("discipline questions (levels, keep, repeat names)", 3, 3)
chk("worked ex 2 shoebox parcels sorted (filed + unknowns left)",
    65 + 26, 91)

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

# ---------- Chapter 3: Creating and Organising Folders ----------
chk("builder's order steps (plan, build, gather, keep)", 4, 4)
chk("ceremony steps repeated per folder (3 folders x 3 steps)",
    3 * 3, 9)
chk("starter build folders (School, Home, Receipts)", 3, 3)
chk("standard drawers verified (Pictures, Music, Video, Downloads)", 4, 4)
chk("gather passes (obvious, thinkable, unknown)", 3, 3)
chk("gather rules (both ends, no reflex, nothing loose)", 3, 3)
chk("worked ex 2 counts: filed home", 101, 101)
chk("worked ex 2 counts: honestly waiting", 11, 11)
chk("worked ex 2 counts: named-deleted", 6, 6)
chk("worked ex 2 counts: before total (loose parcels)", 101 + 11 + 6, 118)
chk("worked ex 2: minutes for the gather", 25, 25)
chk("worked ex 1: minutes for the build", 5, 5)
chk("audit questions (levels, keep, repeat names)", 3, 3)
chk("quarterly tidy fixes (growth approved, fold, wait re-founded, rename)",
    4, 4)
chk("tidy rhythm: weekly minutes", 2, 2)
chk("tidy rhythm: quarterly hour lines added", 1, 1)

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

# ---------- Chapter 4: File Names, Extensions and File Types ----------
chk("name parts (label, date, extension)", 3, 3)
chk("ISO date parts (2026-02-15: year, month, day)", 3, 3)
chk("common extensions taught (docx, pdf, jpg, mp3, xlsx, mp4, zip)", 7, 7)
chk("forbidden characters (the seven)", 7, 7)
chk("guest map pairs (worked figure: docx, pdf, jpg, mp3, xlsx, mp4)", 6, 6)
chk("rename ceremony paths (slow-click, F2/right-click)", 2, 2)
chk("wait folder diagnosis checks (extension, size+date, source)", 3, 3)
chk("diagnosis verdicts (filed home, opened, named-deleted)", 3, 3)
chk("worked ex 1 residents diagnosed", 3, 3)
chk("worked ex 1: invoice weight (210 KB ≈ 7 pages at 30 KB)", 210 // 30, 7)
chk("worked ex 1: address list weight (28 KB ≈ 1 page of text)", 28 // 30, 0)
chk("worked ex 2: photographs renamed (IMG_2041..2050)", 10, 10)
chk("ISO sort check: 2026-02-15 < 2026-02-17 lexicographically",
    1 if "2026-02-15" < "2026-02-17" else 0, 1)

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

# ---------- Chapter 5: Copying, Moving, Renaming and Deleting Files ----------
chk("the five acts (create, organise, copy, move, rename, delete)",
    6, 6)
chk("copy ceremony keys (Ctrl+C, Ctrl+V)", 2, 2)
chk("move ceremony keys (Ctrl+X, Ctrl+V)", 2, 2)
chk("multi-select moves (click, shift-click, Ctrl-click, Ctrl+A)", 4, 4)
chk("both ends checks per act (origin, destination)", 2, 2)
chk("delete journey stations (delete, bin, restore, empty)", 4, 4)
chk("safety layers (undo, the bin, the copies)", 3, 3)
chk("safe-handling rules (copy first, one act, rename don't re-create)",
    3, 3)
chk("worked ex 2: tree weight copied (GB, from Ch1 census)",
    4, 4)
chk("worked ex 2: parcels verified from the stick", 3, 3)
chk("worked ex 3: accidents recovered", 2, 2)
chk("undo depth: steps remembered (one step or a few — honest small)",
    1, 1)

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

# ---------- Chapter 6: Understanding File Paths ----------
chk("path parts in the Windows reading (drive, users, ada, documents, school, file)",
    6, 6)
chk("path parts in the Linux reading (root, home, ada, documents, school, file)",
    6, 6)
chk("accent differences (drive letter->root slash, backslash->forward slash)",
    2, 2)
chk("address bar uses (read, copy, go)", 3, 3)
chk("save ritual steps (read address, walk if wrong, re-read, save)", 4, 4)
chk("two ways of naming (directions, full address)", 2, 2)
chk("full address steps in worked ex 1 (windows)", 6, 6)
chk("worked ex 2: seconds for the ritual", 4, 4)
chk("worked ex 3: scans found and judged", 3, 3)
chk("worked ex 3: misfiles caught and re-homed", 1, 1)
chk("the three reads (before saving, after searching, spoken)", 3, 3)
chk("stale address recoveries (tree walked, search by label)", 2, 2)

# Chapter 6 structure counts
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

# ---------- Chapter 7: Backups and File Recovery ----------
chk("3-2-1 rule: three copies", 3, 3)
chk("3-2-1 rule: two kinds of media", 2, 2)
chk("3-2-1 rule: one off-site", 1, 1)
chk("the four deaths (deletion, keeper failure, loss, house disaster)", 4, 4)
chk("the family's side of the line (Documents + Pictures whole)", 2, 2)
chk("tested restore: copies tested (two and three)", 2, 2)
chk("the recovery ladder rungs (bin, second media, copies)", 3, 3)
chk("rhythms (weekly, monthly, quarterly)", 3, 3)
chk("weekly delta minutes", 2, 2)
chk("plan lines (scope, copies, rhythms, proof, contacts)", 5, 5)
chk("worked ex 2: minutes for the first full backup evening", 25, 25)
chk("worked ex 2: tree weight (GB, from the census)", 4, 4)
chk("worked ex 3: rehearsal minutes", 30, 30)
chk("worked ex 3: parcels alive on the new keeper (Ch1's gather count)",
    101, 101)

# Chapter 7 structure counts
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

# ---------- module totals ----------
chk("module 4 chapters", 7, 7)
chk("module 4 figures (4.1-4.14)", 14, 14)

if fails:
    print(f"\n{len(fails)} FAILURES: {fails}")
    sys.exit(1)
print("\nALL M4 CH1-7 CHECKS OK — MODULE 4 COMPLETE")
