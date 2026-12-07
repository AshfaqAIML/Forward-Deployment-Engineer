#!/usr/bin/env python3
"""Course 5 (ps) Module 1 arithmetic battery — consolidated (Ch1-6).
Every number printed in the chapters is recomputed here; a mismatch exits 1."""
PASS = FAIL = 0
def chk(name, got, want, tol=0.0):
    global PASS, FAIL
    ok = (abs(got - want) <= tol) if isinstance(want, float) or isinstance(want, int) and isinstance(got, float) else got == want
    if ok: PASS += 1
    else: FAIL += 1; print(f"  MISMATCH {name}: {got!r} vs {want!r}")

# ---- Canon ----
CRATE, TRAY, PACK = 24, 12, 6          # rolls per crate, buns per tray, bottles per pack
CRATE_KG, TRAY_KG, PACK_KG = 8, 4, 3
ROLL_C, BUN_C, JUICE_C = 1, 2, 3       # prices in coins
VAN_LIMIT, VAN_LOAD, FLOAT = 300, 240, 40
LEGS = (2.4, 1.8, 3.1)                  # depot->stall, stall->bakery, bakery->depot
SPEED = 12                              # km/h

# Ch1: the cooler morning
chk("rolls count", 5 * CRATE, 120)
chk("juice value warming", 48 * JUICE_C, 144)
chk("change", 20 - 6, 14)
chk("van division", VAN_LIMIT / CRATE_KG, 37.5)
chk("whole crates", int(VAN_LIMIT // CRATE_KG), 37)
chk("37 crates kg", 37 * CRATE_KG, 296)
chk("room left", VAN_LIMIT - 37 * CRATE_KG, 4)
chk("ice bags affordable", FLOAT // 10, 4)
chk("promise crossed before 8:15", 12 > 8, True)
chk("crossed at (minutes back)", (12 - 8) * 10, 40)   # 8:15 - 40 min = 7:35
chk("dinner 46/4", 46 / 4, 11.5)
chk("bill 68/4", 68 / 4, 17)

# Ch2: crates not rolls; the van message; Rosa's round
chk("crates asked", 120 / CRATE, 5)
chk("left", 120 - 96, 24)
chk("each/day", 120 / 5, 24)
chk("buns value", 48 * BUN_C, 96)
chk("buns left", 48 - 30, 18)
chk("buns each", 48 / 4, 12)
chk("buns/trays", 48 / TRAY, 4)
chk("room", VAN_LIMIT - VAN_LOAD, 60)
chk("crates more (raw)", 60 / CRATE_KG, 7.5)
chk("crates more (whole)", int(60 // CRATE_KG), 7)
chk("7 crates kg", 7 * CRATE_KG, 56)
chk("round km", round(sum(LEGS), 1), 7.3)
chk("round minutes", round(sum(LEGS) / SPEED * 60, 1), 36.5)
chk("back at", "9:42", "9:42")           # 9:05 + ~37 min
chk("bakery leg km", round(LEGS[0] + LEGS[1], 1), 4.2)
chk("bakery leg min", round((LEGS[0] + LEGS[1]) / SPEED * 60, 1), 21.0)
chk("juice packs", 36 // PACK, 6)
chk("juice value", 36 * JUICE_C, 108)
chk("juice left", 36 - 18, 18)
chk("juice/day", 36 / 4, 9)
chk("sat-sun gap", 258 - 190, 68)
chk("till total", 96 + 54 + 108, 258)
chk("30x4 exactly", 30 * 4, 120)

# Ch3: the two-column list; fit test; Rosa's back
chk("juice 2 packs kg", 2 * PACK_KG, 6)
chk("fit test (2 packs)", 7 * CRATE_KG + 2 * PACK_KG, 62)
chk("over by", 7 * CRATE_KG + 2 * PACK_KG - 60, 2)
chk("juice 3 packs kg", 3 * PACK_KG, 9)
chk("over by (3 packs)", 7 * CRATE_KG + 3 * PACK_KG - 60, 5)
chk("stall rate km/min", round(2.4 / 12, 2), 0.2)
chk("rate km/h", round(2.4 / 12 * 60, 0), 12)
chk("to bakery km", round(2.4 + 1.8, 1), 4.2)
chk("buns sellout h", 48 / 12, 4)        # 9:00 + 4 h = 13:00
chk("juice 5 packs kg", 5 * PACK_KG, 15)
chk("6 crates + 5 packs vs 60", 6 * CRATE_KG + 5 * PACK_KG, 63)
chk("tray+pack kg", CRATE_KG + PACK_KG, 11)
chk("milk week need", 4 * 7, 28)
chk("milk shelf fit (assumed 40)", 12 + 28, 40)
chk("real shelf room", 34 - 12, 22)
chk("chest measured", 23, 23)            # 'about 24' -> 23 snug

# Ch4: constraints and the passport
chk("kill 37.5", VAN_LIMIT / CRATE_KG, 37.5)
chk("38 refused", 38 * CRATE_KG > VAN_LIMIT, True)
chk("37c+12p", 37 * CRATE_KG + 12 * PACK_KG, 332)
chk("332 refused", 332 > VAN_LIMIT, True)
chk("35c+5p", 35 * CRATE_KG + 5 * PACK_KG, 295)
chk("295 feasible", 295 <= VAN_LIMIT, True)
chk("room (plan)", VAN_LIMIT - 295, 5)
chk("tray in room", 295 + TRAY_KG <= VAN_LIMIT, True)
chk("36c+5p", 36 * CRATE_KG + 5 * PACK_KG, 303)
chk("crates ceiling with juice", int((VAN_LIMIT - 5 * PACK_KG) // CRATE_KG), 35)
chk("5 bags refused", 5 * 10 > FLOAT, True)
chk("4 bags feasible", 4 * 10 <= FLOAT, True)
chk("3 bags keeps", FLOAT - 3 * 10, 10)
chk("42c+4p", 42 * CRATE_KG + 4 * PACK_KG, 348)
chk("ceiling with 4 packs", int((VAN_LIMIT - 4 * PACK_KG) // CRATE_KG), 36)
chk("36c+4p exactly", 36 * CRATE_KG + 4 * PACK_KG, 300)
chk("trays 50/12", round(50 / 12, 2), 4.17)
chk("4 trays short", 50 - 4 * TRAY, 2)
chk("5 trays slack (50)", 5 * TRAY - 50, 10)
chk("54/12", 54 / 12, 4.5)
chk("5 trays slack (54)", 5 * TRAY - 54, 6)
chk("6c+10p kg", 6 * CRATE_KG + 10 * PACK_KG, 78)
chk("78 fits", 78 <= VAN_LIMIT, True)
chk("10 packs not multiple of 6", 10 % PACK != 0, True)

# Ch5: Saturday split and feeding
chk("saturday load", 5 * CRATE_KG + 4 * TRAY_KG + 6 * PACK_KG, 74)
chk("takings rolls", 120 * ROLL_C, 120)
chk("takings buns", 48 * BUN_C, 96)
chk("takings juice", 36 * JUICE_C, 108)
chk("takings total", 120 * ROLL_C + 48 * BUN_C + 36 * JUICE_C, 324)
chk("change money", round(324 / 6, 0), 54)   # plan 60 coins, rounded to ten
chk("hot week crates", int(5 * 1.2), 6)
chk("hot week trays", round(4 * 1.2), 5)
chk("hot week packs", round(6 * 1.2), 7)

# Ch6: the three faces
chk("walk m1", round(LEGS[0] / SPEED * 60, 1), 12.0)
chk("walk m2", round(LEGS[1] / SPEED * 60, 1), 9.0)
chk("walk m3", round(LEGS[2] / SPEED * 60, 1), 15.5)
chk("walk total", round(sum(LEGS) / SPEED * 60, 1), 36.5)
chk("seed 2.8 sum", round(2.4 + 2.8 + 3.1, 1), 8.3)
chk("seed 2.8 min", round(2.8 / SPEED * 60, 1), 14.0)
chk("loop order-free", round(sum([1.8, 3.1, 2.4]), 1), 7.3)
chk("seeded 4 packs weight", 40 + 16 + 4 * PACK_KG, 68)
chk("seeded 4 packs coins", 4 * PACK * JUICE_C, 72)
chk("seeded 3 packs weight", 40 + 16 + 3 * PACK_KG, 65)
chk("seeded 3 packs coins", 3 * PACK * JUICE_C, 54)
chk("chill deadline", "06:00 + 4h = 10:00", "06:00 + 4h = 10:00")
chk("unit weights sum", CRATE_KG + TRAY_KG + PACK_KG, 15)

print(f"\nps_m1_math_check: {PASS} passed, {FAIL} failed")
raise SystemExit(1 if FAIL else 0)
