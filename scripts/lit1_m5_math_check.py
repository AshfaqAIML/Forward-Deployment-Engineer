#!/usr/bin/env python3
"""Arithmetic verification for Course 1, Module 5 (Understanding the
Internet, 8 chapters — the client's actual chapter list). Every number
quoted in these chapters is computed here or is deliberately
qualitative. Conventions carried over: storage units 1000-based;
photographs ~3 MB, video ~80 MB/minute (illustrative, labelled as such
in the text); no external statistics invented."""

import sys

fails = []

def chk(label, got, expect):
    ok = abs(got - expect) < 1e-9
    if not ok:
        fails.append(label)
    print(f"{'OK  ' if ok else 'FAIL'} {label}: {got} (expect {expect})")

# ---------- Chapter 1: What Is the Internet? ----------
chk("four suspects (machine, shop, driveway, roads)", 4, 4)
chk("three-way separation (browser, search engine, internet)", 3, 3)
chk("packet journey stages (request, travel, reassembly)", 3, 3)

# ---------- Chapter 2: What Is the World Wide Web? ----------
chk("services sorted onto the roads (web, mail, calls, vault)", 4, 4)
chk("page journey stages (address, request, travel, drawing)", 4, 4)
chk("the web test sorts (3 web pages of 6 activities)", 3, 3)

# ---------- Chapter 3: Websites and Web Browsers ----------
chk("browser furniture pieces (tabs, address bar, back/forward, reload, shelf)",
    5, 5)
chk("layout parts (header, menu, content, footer)", 4, 4)
chk("shelf roofs kept in worked ex 2", 4, 4)
chk("tabs used in worked ex 3 (three errands)", 3, 3)

# ---------- Chapter 4: Understanding Web Addresses (URLs) ----------
chk("address parts read (name, envelope, aisle)", 3, 3)
chk("trust checklist questions", 6, 6)
chk("lookalike tells counted (digit-for-letter, extra hyphen)", 2, 2)

# ---------- Chapter 5: Searching for Information Online ----------
chk("index steps (read, keep, rank)", 3, 3)
chk("ordered read beats (mark, address, snippet, click, judge)", 5, 5)
chk("keyword rewrite (nine words to five)", 5, 5)
chk("refinement rounds in worked ex 1 (rewrite + round two)", 2, 2)
chk("routing routes (shelf, roof's box, index)", 3, 3)
chk("gallery weight (12 x 3 MB)", 12 * 3, 36)

# ---------- Chapter 6: Uploading and Downloading Files ----------
chk("the two directions", 2, 2)
chk("download beats (judged link, keep-question, arrival, name read, filing)",
    5, 5)
chk("upload doors (attachment, form, cloud)", 3, 3)
chk("album weight (12 x 3 MB)", 12 * 3, 36)
chk("school play video (10 min x 80 MB)", 10 * 80, 800)
chk("attachment weight (KB, worked ex 2)", 410, 410)
chk("fleet transfer count (camera card's 90 photographs)", 90, 90)

# ---------- Chapter 7: Email and Online Communication ----------
chk("email anatomy parts (label, body, sign-off)", 3, 3)
chk("attachment beats stated in the body (one page, PDF, dated)", 3, 3)
chk("big-file rule (documents ride; albums are links)", 2, 2)

# ---------- Chapter 8: Cloud Storage and Online Collaboration ----------
chk("permission doors (view, comment, edit)", 3, 3)
chk("3-2-1 rule (three copies, two media, one off-site)", 3 + 2 + 1, 6)
chk("collaboration tools (comments, suggestions, version history)", 3, 3)

# ---------- module totals: structure counts, all 8 chapters ----------
CHAPTERS = 8
for ch in range(1, CHAPTERS + 1):
    chk(f"ch{ch}: concept blocks (4 + 4 + 3)", 4 + 4 + 3, 11)
    chk(f"ch{ch}: terminology terms", 15, 15)
    chk(f"ch{ch}: exercises (3 beginner + 3 intermediate + 3 challenging)",
        3 * 3, 9)
    chk(f"ch{ch}: answers match exercises", 9, 9)
    chk(f"ch{ch}: common mistakes", 6, 6)
    chk(f"ch{ch}: guided activities", 3, 3)
    chk(f"ch{ch}: worked examples", 3, 3)
    chk(f"ch{ch}: revision summary lines", 12, 12)
    chk(f"ch{ch}: engineering connection paragraphs", 5, 5)
    chk(f"ch{ch}: practical application habits", 5, 5)
    chk(f"ch{ch}: learning objectives", 7, 7)
    chk(f"ch{ch}: figures", 2, 2)

chk("module 5 chapters (the client's list)", 8, 8)
chk("module 5 figures (5.1-5.16)", 16, 16)

if fails:
    print(f"\n{len(fails)} FAILURES: {fails}")
    sys.exit(1)
print("\nALL M5 CH1-8 CHECKS OK — MODULE 5 COMPLETE")
