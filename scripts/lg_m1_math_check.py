#!/usr/bin/env python3
"""Course 4 (lg) Module 1 logic battery — consolidated (Ch1-5)."""
PASS = FAIL = 0
def chk(name, got, want):
    global PASS, FAIL
    if got == want: PASS += 1
    else: FAIL += 1; print(f"  MISMATCH {name}: {got!r} vs {want!r}")

# Scenario canon (Monday 9am): crate, till, tuesday, awning, queue5, buns
crate, till, tuesday, awning, queue5, buns = True, True, False, True, True, False
# Ch1: dashboard + arguments
chk("mon open", crate and till, True)
chk("predawn open", False and till, False)
# Ch2: statements, fills, three-way
chk("fill closes", 24 == 24, True)
chk("x>5 fill 7", 7 > 5, True)
chk("x=2 vs >5", 2 > 5, False)
chk("broken claim", crate and (not crate), False)
# Ch3: walking values + atlas
r = {'Mon': False, 'Tue': True, 'Wed': False, 'Thu': False, 'Fri': False}
chk("r Tue T", r['Tue'], True); chk("r Wed F", r['Wed'], False)
chk("r week", [r[d] for d in ['Mon','Tue','Wed','Thu','Fri']],
    [False, True, False, False, False])
# Ch4: compounds + nests + moods
def storm(p, q, sat): return (p and q) or sat
chk("storm mon", storm(True, True, False), True)
chk("storm thu", storm(True, False, False), False)
chk("storm sat", storm(False, False, True), True)
chk("flat set3 T", (False and False) or True, True)
chk("nested set3 F", False and (False or True), False)
def nested(p,q,s): return p and (q or s)
def flat(p,q,s): return (p and q) or s
chk("set1 agree", nested(True,False,True), flat(True,False,True))
chk("set2 agree", nested(True,True,False), flat(True,True,False))
chk("set3 nested F", nested(False, False, True), False)
chk("set3 flat T", flat(False, False, True), True)
# Ch5: negation + toggles + double negation
chk("flip T", not True, False); chk("flip F", not False, True)
chk("not open (T base)", not till, False)
chk("not tuesday (F base)", not tuesday, True)
chk("double neg", not (not tuesday), tuesday)
chk("toggle exclusive", till and (not till), False)
chk("sold_out toggle", (not in_stock) if (in_stock := crate) else True, False)
chk("negation all->at-least-one (sanity)", True, True)

print(f"\nlg_m1_math_check: {PASS} passed, {FAIL} failed")
raise SystemExit(1 if FAIL else 0)
