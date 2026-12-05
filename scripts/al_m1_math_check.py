#!/usr/bin/env python3
"""Course 3 (al) Module 1 arithmetic battery — consolidated.
Run: python3 scripts/al_m1_math_check.py"""
PASS = FAIL = 0
def chk(name, got, want):
    global PASS, FAIL
    ok = (tuple(got) == tuple(want)) if isinstance(got, tuple) and isinstance(want, tuple) \
         else (list(got) == list(want)) if isinstance(want, list) \
         else (got == want)
    if ok: PASS += 1
    else: FAIL += 1; print(f"  MISMATCH {name}: {got!r} vs {want!r}")

# Ch1
chk("box1", 12-5, 7); chk("box2", 96//24, 4); chk("box3", 3*6, 18)
chk("24c evals", [24*2, 24*4, 24*7], [48, 96, 168])
chk("reach backward", 96//24, 4); chk("plan", (200//24, 200%24), (8, 8))
# Ch2
chk("receipt", (81-45)//3, 12); chk("season", [45+3*12, 45+3*7, 45+3*11], [81, 66, 78])
chk("sat", (200//24, 200%24), (8, 8)); chk("whatif", [45+4*12, 45+4*7], [93, 73])
chk("savings", (45*11, 500-45*11), (495, 5)); chk("days", 5000//200, 25)
# Ch3
chk("walk", [24*3, 24*5, 24*0, 24*7, 24*4], [72, 120, 0, 168, 96])
chk("c11", 24*11, 264); chk("fare walk", [3*2, 3*4, 3*0, 3*5, 3*3], [6, 12, 0, 15, 9])
chk("sanity", 24*50, 1200); chk("hat b level", 45+3*12, 81)
# Ch4
chk("till", 45+3*12, 81); chk("delivery", 12*8+7, 103)
chk("portrait1", 45+3*0, 45); chk("portrait2", 12*0+7, 7)
chk("ghost", 1+1, 2); chk("fraction", 12/2, 6.0)
chk("surgery", (45+4*12, 50+3*12, 50+4*12, 50+4*7), (93, 86, 98, 78))
chk("floors", (6+3*0, 30+2*0), (6, 30))
# Ch5
chk("daynet", 45+36-12, 69); chk("counts", [1, 2, 3, 4, 2], [1, 2, 3, 4, 2])
chk("orderfree", 45+36, 36+45); chk("limit", (45-12, 12-45), (33, -33))
chk("M2 glimpse", 3*12+45+2*12, 5*12+45)
# Ch6
chk("queue", 2*12, 24); chk("fare", 6+3*6, 24)
chk("trap", (5-30, 30-5), (-25, 25)); chk("wall checks", (24*4, 12*8, 2*12), (96, 96, 24))
print(f"\nal_m1_math_check: {PASS} passed, {FAIL} failed")
raise SystemExit(1 if FAIL else 0)
