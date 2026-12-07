#!/usr/bin/env python3
"""Course 2 (fm) Module 1 (client list) arithmetic battery — consolidated.
Run: python3 scripts/fm_m1_math_check.py"""
from fractions import Fraction as F

PASS = FAIL = 0
def chk(name, got, want):
    global PASS, FAIL
    ok = (tuple(got) == tuple(want)) if isinstance(got, tuple) and isinstance(want, tuple) \
         else (list(got) == list(want)) if isinstance(want, list) \
         else (got == want)
    if ok: PASS += 1
    else: FAIL += 1; print(f"  MISMATCH {name}: {got!r} vs {want!r}")

# Ch1
chk("c1 tally read", 4*5+2, 22); chk("c1 gap", 18-12, 6)
chk("c1 XII decode", 10+2, 12); chk("c1 steps 4 to 12", 12-4, 8)
# Ch2
chk("c2 collapse 407", 407-47, 360); chk("c2 collapse 506", 506-56, 450)
chk("c2 407 structure", 4*100+0*10+7, 407); chk("c2 gap 60-40", 60-40, 20)
# Ch3
chk("c3 law walk", 0+4-9, -5); chk("c3 crossing", -4+9, 5)
chk("c3 7-(-3)", 7-(-3), 10); chk("c3 double flip", -(-6), 6)
chk("c3 week walk", [0,12,-8,0,-3,15], [0,0+12,12-20,-8+8,0-3,-3+18])
chk("c3 order", sorted([-6,4,-1,0,-9,2]), [-9,-6,-1,0,2,4])
# Ch4
chk("c4 3/2", F(3,2), F('1.5')); chk("c4 2.25=9/4", F('2.25'), F(9,4))
chk("c4 ladder increasing", [F(1,2)<F(7,12)<F(15,24)<F(31,48)<F(2,3)], [True])
chk("c4 shift trick", F(3,9), F(1,3)); chk("c4 0.2727=3/11", F(27,99), F(3,11))
chk("c4 1.41^2", round(1.41**2,4), 1.9881); chk("c4 1.414^2", round(1.414**2,6), 1.999396)
chk("c4 1.4142^2", round(1.4142**2,8), 1.99996164)
chk("c4 1.41421356", round(2**0.5, 8), 1.41421356); chk("c4 pi", round(3.14159265,8), 3.14159265)
chk("c4 sqrt3", round(3**0.5, 4), 1.7321)
# Ch5
chk("c5 0.85=17/20", F('0.85'), F(17,20)); chk("c5 sqrt49", 49**0.5, 7.0)
chk("c5 84.63=8463/100", F('84.63'), F(8463,100)); chk("c5 range", 11-(-2), 13)
# Ch6
chk("c6 sort", sorted([-1,0.85,-3,0.6,1,3.5,0.4]), [-3,-1,0.4,0.6,0.85,1,3.5])
chk("c6 price range", F('4.20')-F('0.85'), F('3.35'))
chk("c6 balance range", 15-(-30), 45); chk("c6 window", 8 < 10+40/60 < 12, True)
chk("c6 tolerance", 2.20 < 2.29 < 2.30, True)
# Ch7
chk("c7 4307", 4000+300+0+7, 4307); chk("c7 near 100", round(4307,-2), 4300)
chk("c7 near 10", round(4307,-1), 4310); chk("c7 near 1000", round(4307,-3), 4000)
chk("c7 2.2435", round(2.2435,2), 2.24); chk("c7 0.85 whole", round(0.85), 1)
from decimal import Decimal, ROUND_HALF_UP
def half_up(x, places=0):
    q = Decimal(1).scaleb(-places)
    return float(Decimal(str(x)).quantize(q, rounding=ROUND_HALF_UP))
chk("c7 2.25 conv (half-up)", half_up(2.25, 1), 2.3)  # the course's convention
chk("c7 247000", 200000+40000+7000, 247000); chk("c7 1200030", 1200030, 1000000+200000+30)
chk("c7 12547", (round(12547,-2), round(12547,-3), round(12547,-4)), (12500, 13000, 10000))
print(f"\nfm_m1_math_check: {PASS} passed, {FAIL} failed")
raise SystemExit(1 if FAIL else 0)
