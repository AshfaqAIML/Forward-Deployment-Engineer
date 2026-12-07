#!/usr/bin/env python3
"""Course 5 (ps) Module 2 arithmetic battery (Ch1-7).

Two layers:
1. Hand-written canon battery for the module's spine and Chapter 7 (the
   ladder: shelf, rush, storeroom), in the M1 tradition.
2. An expression scanner that parses every 'a op b = c' (and longer chains
   like '30 x 8 + 12 x 4 + 4 x 3 = 300') printed in any ps_m2 content file
   and recomputes it - covering all seven chapters, including expressions
   the hand battery does not list.

A mismatch in either layer exits 1.
"""
import re
import glob

PASS = FAIL = 0
def chk(name, got, want):
    global PASS, FAIL
    ok = (abs(got - want) < 1e-9) if isinstance(got, (int, float)) and isinstance(want, (int, float)) else got == want
    if ok: PASS += 1
    else: FAIL += 1; print(f"  MISMATCH {name}: {got!r} vs {want!r}")

# ---- Canon ----
CRATE, TRAY, PACK = 24, 12, 6
CRATE_KG, TRAY_KG, PACK_KG = 8, 4, 3
ROLL_C, BUN_C, JUICE_C = 1, 2, 3
VAN_LIMIT, FLOAT = 300, 40
ROWS_PER_SHELF = 4

# ---------- Layer 1: canon + Chapter 7 hand battery ----------
# Module spine (re-verified)
chk("ch1 till at close", 96 + 54 + 108 + FLOAT, 298)
chk("ch1 takings", 96 + 54 + 108, 258)
chk("ch1 change 3 bottles", 20 - 3 * 3, 11)
chk("ch1 van plan A", 30 * CRATE_KG + 12 * TRAY_KG + 4 * PACK_KG, 300)

# Ch7: the juice shelf ladder (18 packs, 4 to a row)
chk("row 1", 1 * ROWS_PER_SHELF, 4)
chk("row 2", 2 * ROWS_PER_SHELF, 8)
chk("row 3", 3 * ROWS_PER_SHELF, 12)
chk("row 4", 4 * ROWS_PER_SHELF, 16)
chk("row 5 holds", 5 * ROWS_PER_SHELF, 20)
chk("18/4 decimal costume", 18 / ROWS_PER_SHELF, 4.5)
chk("18 packs remainder", 18 - 4 * ROWS_PER_SHELF, 2)
chk("22 remainder", 22 - 5 * ROWS_PER_SHELF, 2)
chk("22/4", 22 / ROWS_PER_SHELF, 5.5)
chk("36 packs rows exact", 36 / ROWS_PER_SHELF, 9)
chk("38 packs", 38 - 9 * ROWS_PER_SHELF, 2)
chk("30 packs 7-row shelf", 30 - 4 * 7, 2)   # 4 full rows of 7 = 28, 2 stand over

# Ch7: the bottle rule (packs of 6)
chk("1 pack", 1 * PACK, 6)
chk("2 packs", 2 * PACK, 12)
chk("3 packs", 3 * PACK, 18)
chk("6 packs", 6 * PACK, 36)
chk("24 packs", 24 * PACK, 144)
chk("60 packs", 60 * PACK, 360)
chk("8 packs", 8 * PACK, 48)

# Ch7: the morning rush (2 tills, 3 min a sale, step = pair)
chk("15 pairs", 15 * 3, 45)
chk("odd 31 rounds", 16 * 3, 48)
chk("13 pairs", 13 * 3, 39)
chk("odd 27 rounds", 14 * 3, 42)
chk("one-till lie", 30 * 3, 90)
chk("odd 31 lie", 31 * 3, 93)
chk("2 customers honest", 1 * 3, 3)
chk("4 customers honest", 2 * 3, 6)

# Ch7: the storeroom hunts (60 kg canon; 52 kg next door)
chk("try 5 kg", 5 * CRATE_KG, 40)
chk("try 5 room (60)", 60 - 5 * CRATE_KG, 20)
chk("try 7 kg", 7 * CRATE_KG, 56)
chk("try 7 room (60)", 60 - 7 * CRATE_KG, 4)
chk("try 8 kg", 8 * CRATE_KG, 64)
chk("try 8 over (60)", 8 * CRATE_KG - 60, 4)
chk("60/8 costume", 60 / CRATE_KG, 7.5)
chk("52/8 costume", 52 / CRATE_KG, 6.5)
chk("52 try 5 room", 52 - 5 * CRATE_KG, 12)
chk("52 try 6 kg", 6 * CRATE_KG, 48)
chk("52 try 6 room", 52 - 6 * CRATE_KG, 4)
chk("52 try 7 over", 7 * CRATE_KG - 52, 4)

# Ch7: trays of buns and the party tables
chk("72 buns trays", 72 / TRAY, 6)
chk("72 = 6 x 12", 6 * TRAY, 72)
chk("50/12 costume", round(50 / TRAY, 2), 4.17)
chk("50 buns remainder", 50 - 4 * TRAY, 2)
chk("54 guests tables", 6 * 8, 48)
chk("54 remainder", 54 - 48, 6)
chk("54/8 costume", 54 / 8, 6.75)

# Ch7: the van beside trays and packs (C1)
chk("trays+packs kg", 6 * TRAY_KG + 4 * PACK_KG, 36)
chk("crates room", VAN_LIMIT - 36, 264)
chk("33 crates", 33 * CRATE_KG, 264)
chk("33 exact fit", 264 + 36, 300)
chk("34 refused kg", 34 * CRATE_KG, 272)
chk("34 refused total", 272 + 36, 308)
chk("34 over by", 308 - VAN_LIMIT, 8)
chk("van plan B", 33 * CRATE_KG + 6 * TRAY_KG + 4 * PACK_KG, 300)
chk("plan B parts", 264 + 24 + 12, 300)

# Ch7: backwards re-checks (the till, from Ch1's canon)
chk("takings rebuilt", 298 - FLOAT, 258)
chk("bun line rebuilt", 258 - 96 - 108, 54)
chk("buns sold", 54 / BUN_C, 27)

# ---------- Layer 2: expression scanner over all ps_m2 files ----------
NUM = r"\d+(?:\.\d+)?"
OPS = {"\u2212": "-", "-": "-", "+": "+", "\u00d7": "*", "x": "*", "\u00f7": "/"}

def evaluate(expr):
    """Evaluate a chain like '30 * 8 + 12 * 4' with */ precedence, L2R."""
    tokens = re.findall(rf"({NUM})|([\u2212+\u00d7x\u00f7])", expr)
    if not tokens: return None
    nums, ops = [], []
    for n, o in tokens:
        if n: nums.append(float(n))
        elif o: ops.append(OPS[o])
    while "*" in ops or "/" in ops:
        i = next(i for i, o in enumerate(ops) if o in "*/")
        a, b = nums[i], nums[i + 1]
        if b == 0 and ops[i] == "/": return None       # skip unverifiable div
        nums[i:i + 2] = [a * b if ops[i] == "*" else a / b]
        ops.pop(i)
    total = nums[0]
    for o, n in zip(ops, nums[1:]):
        total = total + n if o == "+" else total - n
    return total

# match 'NUM (op NUM)+ = NUM' - at least one operation on the left
EXPR = re.compile(rf"({NUM}(?:\s*[\u2212+\u00d7x\u00f7]\s*{NUM})+)\s*=\s*(?:about\s+)?({NUM})")
# continuation of an expanded chain: '... = 240 + 48 + 12 = 300' -> the verdict
# is the FINAL number after the last '='
CHAIN = re.compile(rf"\s*(?:\s*[\u2212+\u00d7x\u00f7]\s*{NUM})+\s*=\s*(?:about\s+)?({NUM})")
CLOCK = re.compile(r"\b\d{1,2}:\d{2}(?:\.\d+)?\b")     # 8:14, 10:47.5, 22:56
# deliberate error specimens quoted inside mistakes/mistake-teaching text
WHITELIST = {
    "ps_m2_ch5_content_b.js": ["40 − 30 = 8"],   # 'a row that fails (...)'
}

files = sorted(glob.glob("/home/z/my-project/scripts/curriculum_data/ps_m2_ch*_content_*.js"))
scanned = 0
for path in files:
    fname = path.split("/")[-1]
    text = open(path, encoding="utf-8").read()
    text = CLOCK.sub("TIME", text)          # clock arithmetic: verified by hand
    pos = 0
    while (m := EXPR.search(text, pos)):
        lhs, rhs = m.group(1), m.group(2)
        val = evaluate(lhs)
        if val is None:
            pos = m.end(); continue
        # expanded chain: '= A + B + C = TOTAL' - verdict is the last number
        want = float(rhs)
        end = m.end()
        if (mc := CHAIN.match(text, m.end())):
            want = float(mc.group(1)); end = mc.end()
        scanned += 1
        ok = (abs(val - want) < 1e-9 or round(val, 2) == want or round(val, 1) == want)
        if not ok and any(w in text[max(0, m.start()-60):m.end()+10] for w in WHITELIST.get(fname, [])):
            ok = True   # quoted specimen of a deliberate error (marked in prose)
        if ok: PASS += 1
        else:
            FAIL += 1
            print(f"  MISMATCH {fname}: '{text[m.start():end].strip()[:90]}' -> {val:g} vs {want:g}")
        pos = end

print(f"\nps_m2_math_check: {PASS} passed, {FAIL} failed "
      f"({scanned} printed expressions scanned across {len(files)} files)")
raise SystemExit(1 if FAIL else 0)
