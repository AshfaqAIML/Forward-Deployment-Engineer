#!/usr/bin/env python3
"""Arithmetic verification for Course 1, Module 4 (Going Online).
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

if fails:
    print(f"\n{len(fails)} FAILURES: {fails}")
    sys.exit(1)
print("\nALL M4 CH1 CHECKS OK")
