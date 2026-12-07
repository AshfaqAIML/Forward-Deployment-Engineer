#!/usr/bin/env python3
"""Course 2 (fm) Module 2 arithmetic battery — consolidated.
All inline-verified checks from authoring, machine-re-run here.
(The per-part checks were run during authoring; this file preserves them.)
Run: python3 scripts/fm_m2_math_check.py"""
import math
from decimal import Decimal as D

PASS = FAIL = 0
def chk(name, got, want):
    global PASS, FAIL
    gt = list(got) if isinstance(got, (list, tuple)) else got
    wt = list(want) if isinstance(want, (list, tuple)) else want
    if gt == wt: PASS += 1
    else: FAIL += 1; print(f"  MISMATCH {name}: {got!r} vs {want!r}")

# Ch1
chk("c1 24+18", 24+18, 42); chk("c1 61+84+57", 61+84+57, 202)
chk("c1 cascade", 1847+2968, 4815); chk("c1 week", D('186.40')+D('154.75')+D('198.20')+D('175.60')+D('242.85'), D('957.80'))
def c0(n):
    s = sum(int(x) for x in str(n) if x.isdigit())
    while s > 9: s = sum(int(x) for x in str(s))
    return 0 if s == 9 else s
chk("c1 cast", c0(c0(18640)+c0(15475)+c0(19820)+c0(17560)+c0(24285)), c0(95780))
# Ch2
chk("c2 change", D('50.00')-D('13.25'), D('36.75')); chk("c2 trap", 300-148, 152)
chk("c2 trap2", 2000-1847, 153); chk("c2 countup", D('0.75')+D('6')+D('30'), D('36.75'))
# Ch3
chk("c3 34x26", 34*26, 884); chk("c3 214x156", 214*156, 33384)
chk("c3 money", D('2.5')*D('3.2'), D('8.0')); chk("c3 breakeven", D('144')*D('0.85')-D('96'), D('26.40'))
# Ch4
chk("c4 5835/6", divmod(5835,6), (972,3)); chk("c4 breakeven", (D('96')/D('0.85')).quantize(D('0.01')), D('112.94'))
chk("c4 34.50/24", D('34.50')/D('24'), D('1.4375')); chk("c4 phantom", 24*D('1.44'), D('34.56'))
chk("c4 3507/7", divmod(3507,7), (501,0))
# Ch5
def factors(n): return sorted({i for i in range(1,n+1) if n%i==0})
chk("c5 60", factors(60), [1,2,3,4,5,6,10,12,15,20,30,60])
chk("c5 lcm", math.lcm(4,6), 12); chk("c5 gcd", math.gcd(24,36), 12)
chk("c5 seesaw", math.lcm(4,6)*math.gcd(4,6), 24)
# Ch6
chk("c6 91", 7*13, 91); chk("c6 221", 13*17, 221)
chk("c6 gcd72,60", math.gcd(60,72), 12); chk("c6 lcm72,60", math.lcm(60,72), 360)
# Ch7
chk("c7 law", 3+4*2, 11); chk("c7 partner", 20-6+4, 18); chk("c7 partner2", 12/3*2, 8)
chk("c7 nest", 2*((8-3)*4+1), 42); chk("c7 bracket-power", (3+2)**2*4, 100)
chk("c7 oneline", D('144')*D('0.85')-D('96'), D('26.40'))
chk("c7 wage", D('122.50')*D('0.92'), D('112.70'))
# Ch8
chk("c8 order exact", D('47')*D('3.20')+D('12.5')*D('2.40')+2*18, D('216.40'))
chk("c8 basket", round(3*5-0.45+2*2.20+9.95, 2), 28.90)
chk("c8 rent", 650*12, 7800); chk("c8 taste", 250*0.15, 37.5)
print(f"\nfm_m2_math_check: {PASS} passed, {FAIL} failed")
raise SystemExit(1 if FAIL else 0)
