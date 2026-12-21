# Prime and Composite Numbers

> **Foundation Mathematics**
> **Module 2 — Basic Arithmetic**
> Module 2 — Basic Arithmetic · Chapter 6 of 8
> Learner: absolute beginner — very easy English throughout
> Builds on: Chapter 5's factor hunts — now the factor lists' atoms, isolated
> Date: 3 December 2026 · Version 1.0 · Content authoring phase

## Learning objectives

By the end of this chapter, you should be able to do all the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.

- Define a prime: exactly two factors — 1 and itself; and a composite: three or more factors.
- Say why 1 is NEITHER prime nor composite (exactly one factor — the loner), and why 0 is excluded (every number divides it — the opposite problem).
- List the primes under 30 from memory: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — and note 2 is the only even prime.
- Sort small numbers at sight: 9 (composite: 3 × 3), 11 (prime), 15 (composite: 3 × 5), 17 (prime), 21 (composite: 3 × 7).
- Test any number under 200 for primality by the stopping rule: test the prime candidates 2, 3, 5, 7, 11... only up to the square root.
- Run Eratosthenes' sieve: cross out the multiples of each prime from 2 upward, and read the survivors — every prime to any limit.
- Build a factor tree for any composite: 60 = 2 × 2 × 3 × 5 — every branch ending in a prime.
- Read a prime factorisation as a recipe: 60's atoms are two 2s, one 3, one 5 — and rebuild the number from it.
- State uniqueness in plain English: every number has exactly ONE prime recipe (order aside) — the Fundamental Theorem of Arithmetic, met honestly.
- Use the atoms for structure: a perfect square's atoms all pair (36 = 2 × 2 × 3 × 3); a divisibility is a shared-atom containment (12's atoms sit inside 60's).
- Recompute GCD and LCM from the atoms: the GCD takes the shared atoms at their lowest counts; the LCM takes all atoms at their highest — GCD(12, 60) = 12, LCM(12, 60) = 60, read from recipes.

## Introduction

Chapter 5 ended on a preview: 36's factors split into atoms (2, 3 — the numbers that factor no further) and breakables (4, 6, 9... — the numbers that do). This chapter isolates the atoms. A PRIME is a number with exactly two factors — 1 and itself: 2, 3, 5, 7, 11, 13... the unbreakable numbers. A COMPOSITE is everything breakable — three factors or more: 4, 6, 8, 9, 10... And between them stands the loneliest number in mathematics: 1, which has exactly ONE factor, and is therefore neither prime nor composite — the classification's honest edge case, met with its reason.

## Starting from something familiar

The training table has a new sheet: the numbers 1 to 50 in a grid, and Amara's question — 'which of these cannot be broken?' Ben starts sorting by Chapter 5's hunts: 2 (factors 1, 2 — nothing between: unbreakable), 3 (1, 3 — unbreakable), 4 (1, 2, 4 — breaks: 2 × 2), 5 (1, 5 — unbreakable), 6 (breaks: 2 × 3), 7 (unbreakable)... and the pattern emerges: the unbreakables are 2, 3, 5, 7, 11, 13... — the PRIMES, the atoms of arithmetic. Everything else is built from them: 12 = 2 × 2 × 3, 60 = 2 × 2 × 3 × 5 — the composites, the molecules.

Then the famous trap. Ben, confident, reaches 91 and calls it prime — 'it resisted 2, 3, 5... it feels unbreakable.' Amara smiles: 'Feel is not a factor test. What is the square root of 91?' About 9.5 — so the candidates run to 9: 2, 3, 5, 7... and 7: 91 ÷ 7 = 13. The wall cracks: 91 = 7 × 13, composite — the near-prime that catches everyone once, and the reason the stopping rule matters: a number only needs testing to its square root, but it needs testing ALL the way there. '91 is famous,' Amara says. 'It has caught more students than any number I know.'

And the deepest fact on the table, said plainly: every composite breaks to a UNIQUE recipe. Take 60 apart — any way you like: 6 × 10, then 2 × 3 and 2 × 5: atoms 2, 2, 3, 5. Or 2 × 30, then 2 × 15, then 3 × 5: atoms 2, 2, 3, 5. Or 4 × 15: 2 × 2 and 3 × 5: the same atoms again. However the tree is grown, the leaves are the same: 60 = 2 × 2 × 3 × 5, and no other recipe exists. This is the Fundamental Theorem of Arithmetic — the guarantee that atoms are atoms — and it is why the machine's security works: multiplying two big primes is easy; finding the atoms of the product is (as far as anyone knows) hard.

*We begin with the atoms themselves: the definition by factor count, the loner at 1, and the first primes met at sight.*

## Lesson 1 — The atoms: primes, composites, and the loner at 1

This lesson isolates the atoms. The definition is by FACTOR COUNT: primes have exactly two factors, composites three or more, and 1 — with exactly one — is neither, the classification's honest edge. You meet the first primes (2, 3, 5, 7, 11...), the only-even-prime fact, and the at-sight sorting of every number under 30: the atom-instinct the chapter then sharpens into tests, sieves and trees.

**Terms of this lesson**

**The definition — exactly two factors** — A PRIME has exactly TWO factors: 1 and itself. 7's factors are 1 and 7 — nothing between — prime. 13's are 1 and 13 — prime. A COMPOSITE has three or more: 12's factors are 1, 2, 3, 4, 6, 12 — six factors, and it breaks (2 × 6, 3 × 4): composite. The definition is a COUNT, not a feeling: list the factors (Chapter 5's hunt), count them, and the class is settled. The primes under 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — ten atoms, and every other number from 2 upward is built from them.

- *Why it matters*: Because the factor-count definition is the one that makes every edge case decidable (is 1 prime? Count: one factor — no. Is 2 composite? Two factors — no, prime. Is 9 prime? Factors 1, 3, 9 — three: composite) — where the 'unbreakable' feeling leads astray exactly at 91. The definition also frames the chapter's arc: primes are the atoms (the unbreakables), composites the molecules (the breakables), and factorisation is chemistry — taking molecules apart to their atoms, with recipes that are unique. The machine's world runs on this: every encryption handshake, every hash, every secure channel is arithmetic on the atoms.
- *Where you meet it*: The primes are the building blocks of every number (the recipes); cryptography (the atoms of enormous products — Course 1's RSA, met again); the simplifications and structures of Chapters 5's tools, now atomic.
- *How it works*: Classify twelve numbers by the count: 2 (1, 2: two — PRIME), 3 (PRIME), 4 (1, 2, 4: three — composite), 5 (PRIME), 6 (composite), 7 (PRIME), 9 (1, 3, 9: three — composite, the first odd composite), 11 (PRIME), 15 (composite), 17 (PRIME), 21 (1, 3, 7, 21: four — composite), 25 (1, 5, 25: three — composite, the first odd square). Say the definition each time: 'exactly two factors: 1 and itself.'
- *Connects to*: Chapter 5's factor hunts — the count settles the class; Chapter 3's multiplication — composites are products, primes the products' ingredients; the machine's security chapter (Course 1) is this arithmetic at industrial scale.

**1 and 0 — the loner and the excluded** — 1 is NEITHER prime nor composite: its factor list is exactly {1} — ONE factor, and the prime definition demands two (1 AND itself — but for 1, those are the same number). 1 breaks nothing (nothing to break: it is the unit) and builds everything by repetition (7 = 1 × 7 — the identity, Chapter 3). 0 is excluded from the whole classification for the opposite reason: EVERY whole number divides 0 (0 = 5 × 0, 0 = 7 × 0...), so 0's factor list is endless — the counting breaks. The classification runs from 2 upward, and its edges are honest: the unit below, the zero outside.

- *Why it matters*: Because the 1-question is the chapter's most common conceptual test, and the answer is structural, not arbitrary: if 1 WERE counted prime, uniqueness would die (6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3... — every number would have infinitely many recipes, and the atoms would stop being atoms). Excluding 1 is what MAKES the Fundamental Theorem true — the loner's status protects uniqueness, and the chapter says so plainly rather than 'because we said.' 0's exclusion is the wall's shadow again: 0's endless factor list and the division-by-zero wall are the same structure (everything divides nothing).
- *Where you meet it*: The 1-question in every classification exercise; the uniqueness guarantee (the theorem's fine print); 0's exclusion as the wall's mirror.
- *How it works*: Run the edge cases by the count: 1 — factors {1}: one factor: NEITHER (the prime definition needs two DIFFERENT... the clean statement: 1 and itself coincide — one factor, not two). 0 — every number divides it: the list is endless: EXCLUDED. 2 — {1, 2}: two: PRIME (the only even one, next concept). Then the uniqueness thought-experiment, said once: 'if 1 were prime, 6 = 2 × 3 and 6 = 1 × 2 × 3 — two recipes; the theorem dies. The loner is excluded to keep the atoms honest.'
- *Connects to*: Chapter 3's identity (1 as the harmless multiplier — here, the harmless atom-candidate excluded for the theorem's sake); Chapter 4's wall (0's endless divisibility); the Fundamental Theorem (Lesson 3) — the exclusion's payoff.

**2, the only even prime — and the at-sight sorting** — 2 is prime ({1, 2}) — and it is the ONLY even prime: every other even number has 2 as a factor (by the last-digit test), so it breaks (even = divisible by 2 = composite, from 4 upward). The fact has a working edge: 'even and bigger than 2' means composite at a GLANCE — the fastest sort in the chapter. The at-sight kit for numbers under 30: evens (except 2): composite; ends-in-5 (except 5): composite (divisible by 5); digit-sum-3 (except 3): composite — and the survivors (2, 3, 5, 7, 11, 13, 17, 19, 23, 29) are prime. Every number under 30 is sorted by three glances and the memorised survivors.

- *Why it matters*: Because the at-sight kit is the sieve in miniature (Lesson 2's grid, run in the head): the three easy tests eliminate every composite under 30 except 49's smaller siblings — the odd non-multiples of 3 and 5, which under 30 are exactly the primes plus 1. The kit trains the atom-instinct that the full test then formalises: '2, 3, 5's multiples gone; what survives is prime — until 49 (7 × 7), where a fourth test enters, and the chapter's stopping rule takes over.' The 2-fact also deserves its moment of wonder: the smallest prime is the only even one — parity and primality intersect exactly once, and every other atom is odd.
- *Where you meet it*: Sorting small numbers at sight; the sieve's first three passes (2, 3, 5) run from this kit; mental factor-hunting's front line.
- *How it works*: Sort the twenties at sight: 20 (even: composite), 21 (digit sum 3: composite), 22 (even), 23 (survives 2, 3, 5: PRIME), 24 (even), 25 (ends 5: composite), 26 (even), 27 (digit sum 9: composite), 28 (even), 29 (survives: PRIME). Two primes in the twenties (23, 29), found by three glances each — and say the boundary: 'under 30, the three tests plus the survivors' list sorts everything.'
- *Connects to*: Chapter 5's last-digit and digit-sum tests — the kit IS those tests, aimed; Lesson 2's sieve formalises the kit into an algorithm; 49 (7 × 7) is the boundary where sight ends and the rule begins.

![Figure 2.16 — The atoms: the classification by factor count (prime: exactly two — 7's list {1, 7}; composite: three or more — 12's six); 1 the loner ({1} — neither, protecting uniqueness: 'if 1 were prime, 6 = 1 × 2 × 3 — the recipes would never end') and 0 excluded (every number divides it); and the at-sight sorting of the twenties — three glances (even, ends-5, digit-sum-3) leaving the primes 23 and 29 standing.](../../../scripts/assets/fm_m2_ch6_fig1_atoms.png)

*Figure 2.16 — The atoms: the classification by factor count (prime: exactly two — 7's list {1, 7}; composite: three or more — 12's six); 1 the loner ({1} — neither, protecting uniqueness: 'if 1 were prime, 6 = 1 × 2 × 3 — the recipes would never end') and 0 excluded (every number divides it); and the at-sight sorting of the twenties — three glances (even, ends-5, digit-sum-3) leaving the primes 23 and 29 standing.*

> **How to read this figure** — ["Reading the picture: the top panel is the definition as a count — two numbers with their factor lists drawn: 7 (1 and 7: two factors, the atom) and 12 (1, 2, 3, 4, 6, 12: six, the molecule). The caption: 'the class is a COUNT, not a feeling.'", "Read the middle panel as the edges: 1's list {1} — a single entry, neither prime nor composite, with the uniqueness thought-experiment printed ('if 1 were prime: 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3 — endless recipes; the exclusion keeps the atoms honest'); and 0's endless list sketched (5 × 0, 7 × 0, 11 × 0...) — the classification's outside.", "Use the bottom panel as the at-sight kit on one row of numbers: the twenties with three coloured strikes per number (even struck, ends-5 struck, digit-sum-3 struck) and the two survivors — 23 and 29 — standing unstruck: prime. The boundary note: 'at 49, sight ends; the stopping rule begins.'"]

### Exercise — Classify, edge, and sort

Part one: classify by the count, factors listed: 9, 11, 15, 17, 21, 25. Part two: the edges — why is 1 neither? Why is 0 excluded? Say the uniqueness experiment. Part three: sort the teens at sight (13 to 19) — three glances each, survivors named.

> **Hint** — 9: {1, 3, 9} — composite. 11: {1, 11} — prime. 15: {1, 3, 5, 15} — composite. 17: prime. 21: {1, 3, 7, 21} — composite. 25: {1, 5, 25} — composite. 1: one factor (1 and itself coincide) — neither; the exclusion protects uniqueness. 0: everything divides it — excluded. Teens: 14 even, 15 ends-5, 16 even, 18 even & digit-sum-9, 21... the teens: 13, 17, 19 survive — prime.

> **Worked solution** — ['By the count: 9 — {1, 3, 9}: three factors: COMPOSITE (3 × 3). 11 — {1, 11}: two: PRIME. 15 — {1, 3, 5, 15}: four: COMPOSITE (3 × 5). 17 — {1, 17}: PRIME. 21 — {1, 3, 7, 21}: four: COMPOSITE (3 × 7). 25 — {1, 5, 25}: three: COMPOSITE (5 × 5, the first odd square). Four composites, two primes — every verdict from the count.', "The edges: 1 has exactly ONE factor (1 and itself coincide — the definition's two do not exist as different numbers): NEITHER prime nor composite. And the reason it matters: if 1 were prime, 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3... — endless recipes, and uniqueness (one recipe per number) would die; the exclusion protects the theorem. 0: EVERY number divides 0 (5 × 0 = 0, 7 × 0 = 0...), so its factor list is endless — the counting classification breaks, and 0 sits outside.", 'The teens, at sight: 13 — odd, not ending 5, digit sum 4: survives: PRIME. 14 — even: composite. 15 — ends 5: composite. 16 — even: composite. 17 — survives: PRIME. 18 — even (and digit sum 9): composite. 19 — survives: PRIME. Three primes in the teens (13, 17, 19), each found by three glances — and every composite by one.']

## Lesson 2 — The test and the sieve: finding every prime

The atoms are classified; this lesson hunts them systematically. The PRIMALITY TEST runs Chapter 5's factor hunt with the sharpest question — does ANY prime up to the square root divide the number? — and the stopping rule that makes it short. The SIEVE of Eratosthenes turns the test inside-out: instead of testing one number against many candidates, cross out the multiples of each prime and let the survivors be the atoms — an algorithm, twenty-two centuries old, that finds every prime to any limit with a pencil and patience.

**Terms of this lesson**

**The primality test — primes to the square root** — To test whether n is prime: divide n by each PRIME candidate (2, 3, 5, 7, 11...) up to √n. If any divides cleanly, n is composite (the candidate is a factor); if none does, n is prime. Why primes only: a composite candidate's factors are smaller primes, already tested — testing 4 after 2 is re-testing 2's work. Why stop at the square root: factor pairs mirror (Chapter 5) — any factor above √n has a partner below it, already found; if nothing below divides, nothing does. The drill: 91 — √91 ≈ 9.54, candidates 2, 3, 5, 7: 91 ÷ 7 = 13 ✓ — composite, the famous trap unmasked.

- *Why it matters*: Because the test is the craft the whole chapter serves: every classification beyond sight runs on it, and its two efficiencies (primes only; stop at the root) shrink the work enormously — testing 97 needs only four divisions (2, 3, 5, 7), not ninety-five; testing 199 needs 2, 3, 5, 7, 11, 13 (six, since √199 ≈ 14.1). The test also teaches the stopping rule's REASON again, in its sharpest form: the mirror argument is not a speed tip but a proof — a factor above the root forces a partner below it, so the lower half is the whole story.
- *Where you meet it*: Classifying any number beyond sight (91, 97, 119, 143...); the edge checks of factor hunts (a large odd non-multiple of 3 or 5); the foundation of primality in computing (the machine's test, scaled to hundreds of digits).
- *How it works*: Test four numbers, candidates said: 97 — √97 ≈ 9.8: candidates 2, 3, 5, 7: 97 odd, digit sum 16 (not 3), ends 7 (not 5), 97 ÷ 7 = 13 r 6: none divides: PRIME. 119 — √119 ≈ 10.9: candidates 2, 3, 5, 7: 119 ÷ 7 = 17 ✓: composite (7 × 17). 143 — √143 ≈ 12: candidates 2, 3, 5, 7, 11: 143 ÷ 11 = 13 ✓: composite (11 × 13 — the trap's sibling). 101 — √101 ≈ 10: candidates 2, 3, 5, 7: none divides: PRIME.
- *Connects to*: Chapter 5's mirror and stopping rule, sharpened; the sieve (next concept) is the test run over a whole grid at once; the machine's primality tests (the cryptography that Course 1 met) are this craft at enormous scale.

**The sieve of Eratosthenes — cross out, and the survivors are prime** — The sieve finds every prime up to a limit in one pass: write the numbers 1 to the limit (say 50); circle 2 and cross out every second number from 2 (4, 6, 8...); circle 3 and cross out every third from 3 (6, 9, 12...); circle 5, cross out every fifth (10, 15, 20...); circle 7, cross out every seventh (14, 21, 28...); and STOP at 7 — because the next prime (11) has 11² = 121 > 50: every composite up to 50 has a prime factor at most 7. The survivors — circled and untouched — are the primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47: fifteen primes under 50.

- *Why it matters*: Because the sieve is ALGORITHM in its purest ancient form: a rule repeated mechanically (circle the next unmarked, cross its multiples) that produces certain knowledge — and it is the ancestor of every prime-finding program (the machine's sieve is this grid, with bits instead of pencil marks). The stop at √50 is the stopping rule again, at grid scale: every composite below 50 is struck by a prime at most √50 ≈ 7.07 — so the sieve's work ends when the primes pass the root. And the sieve TEACHES structure as it runs: watching 6 struck twice (by 2 and 3), the learner SEES that composites have recipes and primes have none.
- *Where you meet it*: Generating prime lists (the reference table for tests and trees); the historical foundation of computational prime-finding; the classroom craft that makes the atoms visible in bulk.
- *How it works*: Run the sieve to 50 on paper, passes said: pass 2 — circle 2, strike 4, 6, 8...50 (the evens); pass 3 — circle 3, strike 9, 15, 21... (the odd multiples: 6 already struck); pass 5 — circle 5, strike 25, 35 (10- and 15-multiples already gone); pass 7 — circle 7, strike 49; STOP (11² = 121 > 50). Read the survivors: the fifteen primes, and say the stop's reason: 'every composite to 50 has a factor at most 7.'
- *Connects to*: The test's logic, inverted (test many-by-one becomes strike one-over-many); the stopping rule at grid scale; the machine's algorithms (Course 1's world — the sieve is among the oldest programs ever written).

**Why the sieve works — the composite's confession** — The sieve's certainty rests on one fact: EVERY composite n has a prime factor at most √n. The reason: n = a × b for some pair, and at least one of a, b is ≤ √n (if both were above the root, their product would exceed n: a > √n and b > √n forces a × b > n); and that smaller factor, if composite, contains a still-smaller prime — so some prime ≤ √n divides n. Therefore striking every multiple of every prime up to √limit removes every composite — and only composites: a prime is never a multiple of a smaller number, so it survives every pass. The sieve's grid ends certain: survivors are atoms.

- *Why it matters*: Because the algorithm's WHY is as teachable as its HOW, and the chapter refuses magic: the sieve works because composites confess (they carry a small prime factor) and primes cannot (they have no factors to carry). This is the same mirror argument as the test's stopping rule — now stated as a guarantee about every composite at once. The proof-shape is also the course's first taste of a GENERAL argument (not 'this number is composite' but 'every composite has this property') — mathematics' signature move, met in miniature.
- *Where you meet it*: The sieve's certainty; the test's stopping rule, proved as a universal; the foundation for the factor tree's completeness (Lesson 3: every branch CAN end in primes, because every composite breaks).
- *How it works*: Walk the argument once on a case: 221 (the near-prime above the grid) — √221 ≈ 14.9, so IF 221 is composite, some prime ≤ 14 divides it: test 2, 3, 5, 7, 11, 13: 221 ÷ 13 = 17 ✓ — the confession: 13 × 17. And the impossible case: if no prime to the root divides, no pair exists (both factors above the root would multiply past the number) — prime, by the argument's exhaustion. Say the sentence: 'composites confess a small prime; primes have nothing to confess.'
- *Connects to*: Chapter 5's mirror, promoted to a theorem; the test and sieve as one argument in two costumes; the Fundamental Theorem (Lesson 3) — the atoms' uniqueness, standing on this existence.

![Figure 2.17 — The test and the sieve: the primality test on 91 (√91 ≈ 9.5: candidates 2, 3, 5, 7 — the 7 strikes: 91 = 7 × 13, the trap unmasked) and on 97 (no candidate divides: prime); Eratosthenes' grid to 50 with the passes drawn (the 2s struck, the 3s struck, the 5s, the 7s — stop at 7, for 11² = 121 > 50) and the fifteen survivors circled; and the confession argument — 'every composite has a prime factor at most its square root.'](../../../scripts/assets/fm_m2_ch6_fig2_sieve.png)

*Figure 2.17 — The test and the sieve: the primality test on 91 (√91 ≈ 9.5: candidates 2, 3, 5, 7 — the 7 strikes: 91 = 7 × 13, the trap unmasked) and on 97 (no candidate divides: prime); Eratosthenes' grid to 50 with the passes drawn (the 2s struck, the 3s struck, the 5s, the 7s — stop at 7, for 11² = 121 > 50) and the fifteen survivors circled; and the confession argument — 'every composite has a prime factor at most its square root.'*

> **How to read this figure** — ["Reading the picture: the left panel is the test on the two famous numbers — 91's candidates listed and the 7 highlighted (the strike: 91 = 7 × 13), 97's candidates listed with all four rejected (prime). The stopping rule printed between them: 'test the primes to the square root; the mirror guarantees the rest.'", "Read the centre panel as the grid: numbers 1 to 50, the passes colour-coded (2's strikes one colour, 3's another, 5's, 7's), the crossings visibly overlapping on numbers like 12 and 30 (struck by every pass — the rich recipes), and the fifteen survivors circled and listed beneath. The STOP is drawn as a line after 7's pass, with its reason: '11² = 121 > 50.'", "Use the right panel as the argument: a composite drawn as a pair (a × b) straddling the root — the smaller one highlighted, and the chain 'smaller factor → its prime inside' drawn to an atom. The sentence: 'composites confess a small prime; primes have nothing to confess — the sieve listens, and the survivors are the atoms.'"]

### Exercise — Test and sieve

Part one: test 119 and 143 — candidates said, verdicts with the factor found. Part two: run the sieve to 30 — the passes (2, 3, 5), the stop and its reason, the survivors listed. Part three: the confession, walked — if 221 is composite, what must be true, and what is it?

> **Hint** — 119: √119 ≈ 10.9: candidates 2, 3, 5, 7: 119 = 7 × 17: composite. 143: candidates 2, 3, 5, 7, 11: 143 = 11 × 13: composite. Sieve to 30: pass 2 (strike evens), 3 (strike 9, 15, 21, 27), 5 (strike 25); stop at 5 (7² = 49 > 30): survivors 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — ten primes. 221: some prime ≤ 14 must divide it: 13 × 17 = 221.

> **Worked solution** — ["The tests: 119 — √119 ≈ 10.9, candidates 2, 3, 5, 7: odd (not 2), digit sum 11 (not 3), ends 9 (not 5), 119 ÷ 7 = 17 ✓: COMPOSITE, 7 × 17. 143 — √143 ≈ 12, candidates 2, 3, 5, 7, 11: odd, digit sum 8, ends 3, 143 ÷ 7 = 20 r 3, 143 ÷ 11 = 13 ✓: COMPOSITE, 11 × 13 — the trap's sibling, unmasked at the last candidate.", 'The sieve to 30: pass 2 — circle 2, strike 4, 6, ..., 30. Pass 3 — circle 3, strike 9, 15, 21, 27 (the evens already gone). Pass 5 — circle 5, strike 25. STOP: the next prime is 7, and 7² = 49 > 30 — every composite to 30 has a factor at most 5. Survivors: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — ten primes under 30.', 'The confession walked: IF 221 is composite, it is a × b for some pair — and at least one of a, b is ≤ √221 ≈ 14.9; that smaller factor carries a prime ≤ 14. So test the primes to 14: 2, 3, 5, 7, 11, 13 — and 221 ÷ 13 = 17 ✓: composite, 13 × 17, the confession made at the final candidate. Had all six rejected, the pair could not exist (both factors above 14.9 would multiply past 221) — prime by exhaustion.']

## Lesson 3 — The trees: recipes, uniqueness, and the atoms at work

The atoms can be found; this lesson takes the molecules apart. The FACTOR TREE splits any composite again and again until every branch ends in a prime — the PRIME FACTORISATION, the number's unique recipe. The Fundamental Theorem (one recipe per number, order aside) is met honestly, and the atoms go to work: perfect squares from paired atoms, divisibility from contained atoms, and the GCD and LCM recomputed as the atoms' meetings — Chapter 5's tools, now with their inner engine exposed.

**Terms of this lesson**

**The factor tree — any way down, same atoms at the leaves** — The factor tree splits a composite into factors, then splits the factors, until every branch ends in a prime. 60, three ways: (a) 60 = 6 × 10 → 6 = 2 × 3, 10 = 2 × 5 → leaves 2, 3, 2, 5. (b) 60 = 2 × 30 → 30 = 5 × 6 → 6 = 2 × 3 → leaves 2, 5, 2, 3. (c) 60 = 4 × 15 → 4 = 2 × 2, 15 = 3 × 5 → leaves 2, 2, 3, 5. Every tree lands on the same leaves (order aside): 60 = 2 × 2 × 3 × 5 — the prime factorisation, written with exponents as 2² × 3 × 5.

- *Why it matters*: Because the tree is the composite's confession, made structural: any split works because any factor pair works, and the leaves must be primes because the splitting cannot stop early (a composite leaf can split again — so you continue until it cannot). The tree's any-road-same-leaves property is the Fundamental Theorem's visual proof-in-miniature, and the exponents form (2² × 3 × 5) is the recipe's compact costume — the form the machine's world uses and the algebra course will formalise. The learner who has grown three trees to the same leaves does not need to be TOLD uniqueness: they have watched it happen.
- *Where you meet it*: Taking any number to its atoms (the GCD/LCM engine, the square test, the divisibility check); the exponent form as the recipe's shorthand; the machine's factorisation problems (the security that rests on the trees being hard to grow for enormous numbers).
- *How it works*: Grow 84's tree two ways: (a) 84 = 4 × 21 → 4 = 2 × 2, 21 = 3 × 7 → leaves 2, 2, 3, 7. (b) 84 = 2 × 42 → 42 = 6 × 7 → 6 = 2 × 3 → leaves 2, 2, 3, 7 — the same. Recipe: 84 = 2² × 3 × 7. Check by rebuilding: 4 × 3 × 7 = 84 ✓. Then one more: 90 = 9 × 10 → 3 × 3 × 2 × 5: 2 × 3² × 5 — rebuild: 2 × 9 × 5 = 90 ✓.
- *Connects to*: Chapter 5's factor pairs, chained downward; the exponent notation from Module 1 Chapter 7 (2² × 3 × 5 — powers in service of recipes); the Fundamental Theorem (next concept) — what the trees demonstrate.

**Uniqueness — the Fundamental Theorem, plainly** — The FUNDAMENTAL THEOREM OF ARITHMETIC: every whole number above 1 has exactly ONE prime factorisation (order aside). 60 is 2² × 3 × 5 — and no other recipe exists: not 2 × 2 × 3 × 5 with an extra 7, not 2³ × 3 × 5, nothing else rebuilds it. The theorem has two halves: EXISTENCE (every number above 1 has a recipe — the tree always completes, because every composite breaks and primes need no breaking) and UNIQUENESS (only one recipe — the any-tree-same-leaves fact). The 1-exclusion is the theorem's fine print: with 1 counted prime, recipes would multiply endlessly (6 = 2 × 3 = 1 × 2 × 3 = ...) — the loner's exclusion is what keeps ONE recipe.

- *Why it matters*: Because uniqueness is what makes the atoms ATOMS: if recipes were not unique, prime factorisation would be a curiosity, not a foundation — but with it, every structural question about a number becomes a question about its recipe (does it divide? Do the atoms fit inside? Is it a square? Are the atoms paired?). The theorem is also the machine world's deepest debt to this chapter: multiplication of primes is easy and unique, but UN-multiplying an enormous product is (as far as anyone knows) hard — the asymmetry on which modern encryption stands (Course 1's RSA: the secret is a tree that would take the world's computers longer than the universe's age to grow). The chapter says it plainly: the theorem is why the atoms matter.
- *Where you meet it*: Every structural question (the recipe is the number's DNA); the encryption asymmetry (easy to multiply, hard to factor — the modern world's lock); the GCD/LCM engine (next concept) runs on recipes.
- *How it works*: State the theorem in the chapter's words, both halves: 'every number above 1 HAS a recipe (the tree completes) — and only ONE (any tree, same leaves).' Then test the recipe's uniqueness feel on 60: try to build another — 2 × 2 × 3 × 5 = 60 ✓; 2 × 3 × 5 × 5 = 150 ✗ (too big); 2 × 2 × 2 × 3 = 24 ✗ (too small); 2 × 2 × 3 × 7 = 84 ✗ — the recipe is pinned by size from both sides: only one combination rebuilds exactly 60.
- *Connects to*: The trees' demonstration, stated as a guarantee; the 1-exclusion's payoff (Lesson 1's thought-experiment, now the theorem's fine print); Course 1's security chapter — this theorem, at industrial scale.

**The atoms at work — squares, divisibility, and the tools re-run** — The recipe answers structure questions at a glance. PERFECT SQUARES: a square's atoms all PAIR — 36 = 2 × 2 × 3 × 3 (the 2s pair, the 3s pair: √36 = 2 × 3 = 6); 48 = 2⁴ × 3 (the 2s pair, the 3 stands alone: NOT a square — but 48 × 3 = 144 = 2⁴ × 3² IS, the standing-alone atom showing exactly what to multiply by). DIVISIBILITY: a divides b exactly when a's atoms sit inside b's recipe — 12 = 2² × 3 sits inside 60 = 2² × 3 × 5 (60 needs 2, 2, 3 — all present): 12 divides 60 ✓; but 12's atoms do NOT sit inside 70 = 2 × 5 × 7 (the 3 is missing, and a second 2): 12 does not divide 70. THE TOOLS RE-RUN: GCD(12, 60) — the shared atoms at their LOWEST counts: 2² × 3 = 12; LCM(12, 60) — all atoms at their HIGHEST: 2² × 3 × 5 = 60. The recipe-engine behind Chapter 5's tools, exposed.

- *Why it matters*: Because the recipe converts three of the course's judgment questions into readings: squareness (pair the atoms), divisibility (contain the atoms), and the GCD/LCM (meet the atoms) — no trial divisions, no lists: the atoms ARE the structure. The GCD-from-recipe view also explains the seesaw (LCM × GCD = product): the lowest counts and highest counts together hold every atom the product holds — each atom's low + high = its total count in the two numbers, which is exactly the product's count. And the square test is the market's own ('is this batch count a square tray?') made atomic: pair the atoms, and the root is their half-recipe.
- *Where you meet it*: Square tests (tray layouts: 144 = 2⁴ × 3², root 2² × 3 = 12); divisibility checks (does the pack size fit? read the atoms); GCD and LCM at any scale (the recipe method handles numbers the list methods choke on).
- *How it works*: Read three recipes: 36 = 2² × 3² — all paired: a square, root 2 × 3 = 6 ✓. 72 = 2³ × 3² — the 2s three-deep (one pair, one single): not a square; × 2 makes 144 ✓. GCD(72, 60): 72 = 2³ × 3², 60 = 2² × 3 × 5 — shared at lowest: 2² × 3 = 12; LCM at highest: 2³ × 3² × 5 = 360 — and the seesaw checks: 12 × 360 = 4,320 = 72 × 60 ✓.
- *Connects to*: Chapter 5's GCD/LCM — the engine exposed (the lists were the atoms in disguise); Module 1 Chapter 7's squares and roots (the root as the half-recipe); the algebra's factorisation (Stage 3: the same tree-craft, lettered).

![Figure 2.18 — The trees: 60 grown three ways (6 × 10, 2 × 30, 4 × 15) with every branch ending in the same leaves — 2, 2, 3, 5 — the recipe 2² × 3 × 5; the Fundamental Theorem stated in both halves (existence: the tree completes; uniqueness: any tree, same leaves — with 1's exclusion as the fine print); and the atoms at work — 36's paired atoms (the square, root 2 × 3), 12's atoms inside 60's (divisibility), and GCD/LCM as the atoms' lowest and highest counts.](../../../scripts/assets/fm_m2_ch6_fig3_trees.png)

*Figure 2.18 — The trees: 60 grown three ways (6 × 10, 2 × 30, 4 × 15) with every branch ending in the same leaves — 2, 2, 3, 5 — the recipe 2² × 3 × 5; the Fundamental Theorem stated in both halves (existence: the tree completes; uniqueness: any tree, same leaves — with 1's exclusion as the fine print); and the atoms at work — 36's paired atoms (the square, root 2 × 3), 12's atoms inside 60's (divisibility), and GCD/LCM as the atoms' lowest and highest counts.*

> **How to read this figure** — ["Reading the picture: the left panel is the triple tree — 60 at the root, three different first splits, and every path descending to leaves marked with the same four atoms (coloured consistently: the 2s one colour, the 3 another, the 5 a third). The caption beneath the leaves: 'any way down, the same atoms — the recipe is unique.'", "Read the centre panel as the theorem's two halves, stated as banners: EXISTENCE ('every composite splits, so the tree completes — every number above 1 has a recipe') and UNIQUENESS ('only one recipe rebuilds the number — try any other: too big, too small, wrong atoms'), with the 1-exclusion as the fine print at the base.", "Use the right panel as the atoms at work, three readings: 36's recipe drawn with its atoms paired (arrows linking the pairs, the root 2 × 3 = 6 emerging); 12's atoms nested inside 60's recipe (the containment: divisibility); and the GCD/LCM as two takes on a pair of recipes — lowest counts (12) and highest (360), with the seesaw 12 × 360 = 4,320 = 72 × 60 printed as the atoms' closing agreement."]

### Exercise — Trees, recipes, readings

Part one: grow 84's tree two ways — every leaf prime, both recipes identical, the rebuild checked. Part two: state the theorem's two halves in your own words, and test the uniqueness feel on 84 (try two wrong recipes and say why each fails). Part three: the readings — is 72 a square (recipe said, and what makes it one)? Does 18 divide 90 (atoms checked)? GCD(18, 90) and LCM(18, 90) from the recipes.

> **Hint** — 84 = 2² × 3 × 7 (4 × 21 or 2 × 42 — same leaves). Wrong recipes: 2 × 3 × 7 = 42 (too small — an atom short); 2² × 3 × 11 = 132 (too big — a wrong atom). 72 = 2³ × 3²: not a square (the 2s odd-counted); × 2 = 144 ✓. 18 = 2 × 3² sits in 90 = 2 × 3² × 5 ✓. GCD(18, 90) = 2 × 3² = 18; LCM = 2 × 3² × 5 = 90.

> **Worked solution** — ['The trees: (a) 84 = 4 × 21 → 2 × 2 × 3 × 7. (b) 84 = 2 × 42 → 2 × (6 × 7) → 2 × 2 × 3 × 7. Same leaves, order aside: 84 = 2² × 3 × 7. Rebuild: 4 × 3 × 7 = 84 ✓.', 'The theorem, both halves: EXISTENCE — every number above 1 has a prime recipe: composites split (by definition) and the splitting cannot stop at a composite (it splits again), so every tree completes at primes. UNIQUENESS — only one recipe: two wrong tries on 84 — 2 × 3 × 7 = 42 (an atom short: too small by half) and 2² × 3 × 11 = 132 (a wrong atom: the 7 swapped for an 11, too big) — the true recipe is pinned by size from both sides: only 2² × 3 × 7 rebuilds exactly 84.', "The readings: 72 = 2³ × 3² — the 3s pair, the 2s are three-deep (a pair and a single): NOT a square; multiplying by one more 2 pairs everything: 144 = 2⁴ × 3² ✓ (and √144 = 2² × 3 = 12 — the half-recipe). 18 = 2 × 3² and 90 = 2 × 3² × 5 — 18's atoms (one 2, two 3s) sit inside 90's: 18 DIVIDES 90 ✓ (90 = 18 × 5). GCD(18, 90) = shared at lowest = 2 × 3² = 18; LCM(18, 90) = all at highest = 2 × 3² × 5 = 90 — the seesaw: 18 × 90 = 1,620 = 18 × 90 ✓."]

## Terminology

Every new word from this chapter, in one place, defined in easy English. The vocabulary of the atoms — prime, composite, sieve, factor tree, prime factorisation — is the language of the machine's arithmetic and the cryptography the modern world runs on.

| Term | Meaning |
| --- | --- |
| Prime | A number with exactly two factors — 1 and itself: 2, 3, 5, 7, 11, 13... the atoms of arithmetic. |
| Composite | A number with three or more factors — breakable into a product: 4 = 2 × 2, 6 = 2 × 3, 91 = 7 × 13. |
| Factor count | The definition's test: count the factors. Two: prime. Three or more: composite. One: the loner, 1. |
| The loner (1) | Exactly one factor (1 and itself coincide): neither prime nor composite — excluded to protect uniqueness. |
| The excluded zero | Every number divides 0: an endless factor list — outside the classification entirely. |
| Only even prime | 2 — every other even number has 2 as a factor, so 'even and above 2' means composite at a glance. |
| At-sight sorting | Three glances (even? ends-5? digit-sum-3?) that settle every number under 30 except the primes themselves. |
| Primality test | Divide by each PRIME candidate up to the square root: any clean division means composite; none means prime. 97 survives 2, 3, 5, 7: prime. |
| Primes-only candidates | Composite candidates need not be tested: their prime factors were tested earlier — testing 4 after 2 re-tests 2's work. |
| Stopping rule (√n) | Factor pairs mirror: any factor above √n has a partner below it. Test only to the root — the lower half is the whole story. |
| The 91 trap | The famous near-prime: 91 = 7 × 13, caught only at the last candidate under √91 ≈ 9.5 — the reason the test runs ALL the way to the root. |
| Sieve of Eratosthenes | The grid algorithm: circle each next unmarked number, strike its multiples; the survivors are prime. To 50: stop at 7 (11² = 121 > 50). |
| The confession argument | Every composite has a prime factor at most its square root — at least one of any factor pair is ≤ √n, and it carries a prime. Composites confess; primes cannot. |
| Sieve pass | One prime's striking round: circle the prime, strike its multiples upward. The passes overlap on rich recipes (12 struck by 2 and 3). |
| Survivors | The sieve's unstruck numbers — the primes to the limit: fifteen under 50, ten under 30. |
| General argument | A proof about EVERY number of a kind (not 'this composite' but 'every composite has a small prime factor') — mathematics' signature move, met in miniature. |

## Worked examples

The worked examples run the stall's atomic questions: 91's identity (the most famous near-prime trap — 7 × 13, unmasked by the stopping rule); the sieve run to 50 (every prime found by crossing out); and 60 taken apart by the tree, its recipe read three ways.

### Worked example 1 — 91's identity, settled three ways

The famous trap, given a full trial: 91. Settle it by the at-sight kit, by the primality test, and by the tree — and say what each way contributes.

1. The at-sight kit: 91 is odd (not 2's), ends 1 (not 5's), digit sum 10 (not 3's) — the three glances pass, and the number 'feels' prime. The kit's limit, named: it only tests 2, 3, 5 — and 91's factor hides beyond them.
2. The primality test: √91 ≈ 9.54 — candidates 2, 3, 5, 7: 2, 3, 5 rejected (above); 91 ÷ 7 = 13 ✓ — COMPOSITE. The last candidate under the root catches what the three glances missed: the test must run ALL the way to the root.
3. The tree: 91 = 7 × 13 — both leaves prime (7 and 13 are atoms), so the tree is complete in one split: the recipe 7 × 13.
4. The verdict, three contributions: the kit (fast, but limited to 2, 3, 5), the test (certain, if run to the root — 91's lesson), the tree (the recipe: what 91 IS). 'The trap's moral: run the test to the square root — 91 = 7 × 13, composite, famous for it.'

### Worked example 2 — The sieve to 50, run and read

The training-table grid: run Eratosthenes' sieve to 50 — every pass named, the stop said, the survivors listed — and read two facts the grid shows that the list alone hides.

1. Pass 2: circle 2; strike 4, 6, 8, ..., 50 — twenty-four numbers gone in one pass (the evens above 2).
2. Pass 3: circle 3; strike 9, 15, 21, 27, 33, 39, 45 (the odd multiples: the even ones are already struck). Pass 5: circle 5; strike 25, 35 (10-, 15-, 20-... already gone). Pass 7: circle 7; strike 49. STOP: the next prime is 11, and 11² = 121 > 50 — every composite to 50 has a factor at most 7.
3. The survivors: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 — fifteen primes under 50. And 1 is struck by convention's mark: the loner, crossed out first.
4. Two facts the grid shows: (a) the primes thin out as the numbers grow — four survivors in the 10s, four in the 20s, two in the 30s (31, 37), three in the 40s (the thinned rows); (b) some numbers are struck by EVERY pass (30: by 2, 3 and 5 — the richest recipe 2 × 3 × 5) and some by none (the primes) — the grid IS the recipes' density map.

### Worked example 3 — 60's recipe, read three ways (the chapter's capstone)

The tree grown, the recipe written: 60 = 2² × 3 × 5. Read it three ways: the square question (is 60 a square? what is the nearest square?), the divisibility question (which of 12, 15, 16 divide it?), and the tools re-run (GCD(60, 72) and LCM(60, 72) from the recipes, with the seesaw check).

1. The square question: 60 = 2² × 3 × 5 — the 2s pair, but the 3 and the 5 stand alone (unpaired): NOT a square. The nearest square above: multiply by the unpaired atoms (3 × 5 = 15): 900 = 2² × 3² × 5² = 30²; the nearest below: divide by an unpaired atom (÷ 5): 12... the honest read: 60 ÷ 15 = 4 = 2² — so 60 = 4 × 15, and the squares near it are 49 and 64. The recipe's answer: pair the atoms to make 900 (15 × the number), or read the pairs already there (2² = 4: the square factor inside 60).
2. The divisibility question: 12 = 2² × 3 — its atoms (two 2s, one 3) all sit inside 60's recipe ✓: 12 divides 60 (60 = 12 × 5). 15 = 3 × 5 — both atoms present ✓: divides (60 = 15 × 4). 16 = 2⁴ — FOUR 2s needed, 60 has TWO ✗: does not divide (60 ÷ 16 = 3 r 12). The recipe reads all three at a glance.
3. The tools re-run: 72 = 2³ × 3². GCD(60, 72) — shared atoms at lowest counts: 2² (both have at least two 2s) × 3 (both have at least one 3; the 5 belongs to 60 alone): 12. LCM(60, 72) — all atoms at highest: 2³ × 3² × 5 = 360.
4. The seesaw check: GCD × LCM = 12 × 360 = 4,320 = 60 × 72 ✓ — the atoms' low and high counts together hold exactly the product's atoms. One recipe, four readings: square, divisibility, GCD, LCM — the number's DNA, read whole.

## Visual learning

Three pictures carry the chapter, and they are the atoms, the sieve and the trees. The first is the classification by factor count, with 1's loner status and the at-sight sorting. The second is the test and the grid: the 91 trap unmasked, Eratosthenes to 50 with its passes, and the confession argument. The third is the trees: 60 grown three ways to the same leaves, the theorem's two halves, and the atoms at work on squares, divisibility and the tools.

- **Figure 2.16** (Lesson 1): The classification by count (7's two factors: prime; 12's six: composite); 1 the loner and 0 excluded; the at-sight sorting of the twenties leaving 23 and 29 standing.
- **Figure 2.17** (Lesson 2): The test on 91 (candidates 2, 3, 5, 7 — the 7 strikes: 7 × 13) and 97 (all rejected: prime); the sieve to 50 with four passes and fifteen survivors; the confession: 'every composite has a prime factor at most its square root.'
- **Figure 2.18** (Lesson 3): 60's triple tree (same leaves 2, 2, 3, 5 — the recipe 2² × 3 × 5); the theorem's two halves; the atoms at work: 36 paired (square), 12 inside 60 (divides), GCD/LCM as lowest and highest counts with the seesaw.

## Practical application

- The pocket sieve: run Eratosthenes to 60 once on paper — passes named, stop said — and keep the survivor list as your reference table for the month. Every test and tree thereafter runs faster for having the atoms in the pocket.
- The trap-hunt: find this week's 91 — a number you would have called prime and is not (test any suspicious candidate by the stopping rule). The trap caught once is the trap recognised forever.
- One tree on a real quantity: a pack count, a batch size, a total — grown to its leaves, the recipe written with exponents, the rebuild checked. The recipe on the label of a number you actually use.
- The square reading on real layouts: three quantities from your week (a batch, a count, a total) — recipe-grown, atoms paired or not, the verdict said (square, or the multiplier that would make it one).
- The tools re-run on one pair: two numbers from your structures, GCD and LCM from the recipes (not the lists), and the seesaw checked. The engine exposed, run once by hand.

## Common mistakes

| Mistake | Why it happens | The fix |
| --- | --- | --- |
| The feeling-test: '91 is prime — it looks like one.' | The at-sight kit (odd, not-5, digit-sum-not-3) passes 91, and the passing feels like primality — but the kit only tests 2, 3 and 5, and 91's factors (7 × 13) hide beyond them. Feel is the residue of the three glances; certainty is the test run to the root. | The rule, said once: 'the test is not done until the candidates reach the square root.' 91: √91 ≈ 9.5 — candidates 2, 3, 5, 7 — and the 7 strikes. Any 'prime above 30' claim earns the full test: no feel, just the candidates, all the way. |
| 1 counted prime: '1, 2, 3, 5, 7, 11... the primes.' | The list 'looks right' with 1 at the head (small, unbreakable-seeming), and many school traditions half-encourage it. But 1's factor list is {1} — ONE factor — and the prime definition demands two (1 and itself, DIFFERENT); counting 1 prime also breaks uniqueness (6 = 2 × 3 = 1 × 2 × 3 — endless recipes). | The loner's card, said once: '1 has exactly one factor: neither prime nor composite — and that is what keeps one recipe per number.' Start the list at 2. The exclusion is not a technicality; it is the Fundamental Theorem's fine print. |
| Every odd number assumed prime (or every even assumed composite): '15 is prime; 2 is composite because it's even.' | Two half-truths collide: 'primes are mostly odd' slides into 'odd means prime' (15 = 3 × 5, 21 = 3 × 7 — odd composites everywhere); and 'even numbers break' slides into '2 breaks' — but 2's only factors are 1 and 2: it IS the prime, the only even one. | The two cautions, paired: 'even and above 2: composite — one glance. Odd: NOT yet prime — run the kit (5s, 3s) and then the test to the root.' 15 falls at the digit-sum glance (1 + 5 = 6: divisible by 3); 2 stands as the smallest prime and the only even one — parity and primality intersect exactly once. |
| The sieve stopped late (or never): striking multiples of 11 in a grid to 50. | The sieve feels 'safer' run longer — more passes, more certainty — but 11's first unstruck multiple is 121 (11 × 11; 22, 33, 44 already struck by 2, 3... the honest reason: every multiple of 11 up to 50 has a smaller factor and is already gone). The extra pass wastes work and dilutes the algorithm's teaching: the stop is where the logic ends. | The stop, said with its reason: 'stop when the prime's square exceeds the limit — 11² = 121 > 50: every composite to 50 has a factor at most 7.' The sieve's economy IS the stopping rule at grid scale; run it to the stop, and let the survivors speak. |
| The tree stopped early: 60 = 6 × 10 written as the recipe (6 and 10 are not prime). | The first split succeeds (6 × 10 does rebuild 60) and the beginner writes it as final — but the leaves must be ATOMS: 6 and 10 are composites, still breakable, and the recipe '6 × 10' is not prime factorisation. The tree is complete only when every leaf resists. | The completion check, run on every leaf: 'can each leaf split further? 6 = 2 × 3; 10 = 2 × 5 — so no: keep splitting.' The tree ends at primes by definition, and the recipe (2² × 3 × 5) is the leaves, sorted and exponented — with the rebuild as the receipt: 4 × 3 × 5 = 60 ✓. |
| The recipe misread: '60 = 2² × 3 × 5, so 60 is divisible by 2 + 2 + 3 + 5 = 12... and by 2 × 5 = 10, so by 3... ' — the atoms combined by whim. | The recipe's atoms are DIVISORS in combination, but not every combination divides — the divisibility rule is CONTAINMENT: a divides b when a's atoms sit inside b's. The beginner who multiplies arbitrary sub-collections sometimes lands right (2 × 5 = 10 does divide 60) and sometimes wrong (2² × 5 = 20 divides 60 ✓, but 3 × 5 = 15 ✓... the trap shape: 2³ = 8 — three 2s — does NOT divide 60, which has only two). | The containment read, not the whim: 'to test a divisor, grow ITS recipe and check every atom's count fits inside.' 8 = 2³ against 60 = 2² × 3 × 5: three 2s needed, two present — does not divide. The recipe answers by structure, not by sampling. |

## Guided practice

### Activity 1 — The pocket sieve (15 minutes)

Run Eratosthenes to 60 on paper: every pass named as it runs (2, 3, 5, 7 — and the stop's reason said aloud), the survivors circled and listed, 1 struck first as the loner. The activity is done when the survivor list reads SEVENTEEN primes to 60 — count yours and reconcile (the 40s hold three: 41, 43, 47).

### Activity 2 — The trap collection (10 minutes)

Test the four famous near-primes — 91, 119, 143, 221 — by the stopping rule, candidates said for each, verdicts with the factors found. Then add one candidate of your own (any odd non-multiple of 3 or 5 that you meet this week) and give it the full test. The trap collection is the test's muscle memory.

### Activity 3 — The atom record (15 minutes, the chapter's artifact)

Take five numbers from your own week (counts, totals, quantities) and run each to its atoms: the tree grown, the recipe written with exponents, the rebuild checked — and one reading that mattered (square? divides what? GCD with a partner?). The record closes with the number whose recipe most surprised you.

## Exercises

Nine questions, easy to hard — the atoms, the sieve, the trees — tested from classifying to sieving to reading recipes. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.

**B1.** B1. Classify by the factor count, factors listed: 23, 27, 29, 33.

> **Hint** — 23: {1, 23} — prime. 27: {1, 3, 9, 27} — composite (3³). 29: {1, 29} — prime. 33: {1, 3, 11, 33} — composite (3 × 11).

**B2.** B2. The edges: why is 1 neither? Why is 0 excluded? Say the uniqueness experiment in one line.

> **Hint** — 1: exactly one factor (1 and itself coincide). 0: every number divides it — an endless list. Experiment: if 1 were prime, 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3... — recipes without end; the exclusion keeps one recipe per number.

**B3.** B3. At sight, the thirties: 31, 32, 33, 34, 35, 36, 37, 38, 39 — which are prime?

> **Hint** — 31: survives 2, 3, 5 — prime. 32: even. 33: digit sum 6. 34: even. 35: ends 5. 36: even. 37: survives — prime. 38: even. 39: digit sum 12. Two primes: 31 and 37.

**I1.** I1. Test to the root, candidates said: 97 and 119 — verdicts with factors found.

> **Hint** — 97: √97 ≈ 9.8 — candidates 2, 3, 5, 7: all reject (97 odd; digit sum 16; ends 7; 97 = 7 × 13 + 6): PRIME. 119: √119 ≈ 10.9 — candidates 2, 3, 5, 7: 119 ÷ 7 = 17 ✓: composite, 7 × 17.

**I2.** I2. Grow 90's tree two ways — both to prime leaves — and write the recipe with exponents, rebuild checked.

> **Hint** — Way 1: 90 = 9 × 10 → 3 × 3 × 2 × 5. Way 2: 90 = 2 × 45 → 2 × 9 × 5 → 2 × 3 × 3 × 5. Recipe: 2 × 3² × 5. Rebuild: 2 × 9 × 5 = 90 ✓.

**I3.** I3. The recipe readings on 72 = 2³ × 3²: is it a square (and what would make it one)? Does 24 divide it (24 = 2³ × 3 — atoms checked)?

> **Hint** — 72: the 2s are three-deep — not a square; × 2 makes 144 = 2⁴ × 3² ✓. 24 = 2³ × 3: its atoms (three 2s, one 3) all sit inside 72's recipe ✓ — 24 divides 72 (72 = 24 × 3).

**C1.** C1. The trap collection: 91, 143, 221 — full tests to the root, factors found; then the moral of the traps in one sentence.

> **Hint** — 91: candidates 2, 3, 5, 7 — the 7 strikes: 7 × 13. 143: candidates 2, 3, 5, 7, 11 — the 11 strikes: 11 × 13. 221: candidates 2, 3, 5, 7, 11, 13 — the 13 strikes: 13 × 17. Moral: the test is not done until the candidates reach the square root — each trap hides at the LAST candidate.

**C2.** C2. The recipe engine: 60 = 2² × 3 × 5 and 72 = 2³ × 3². Compute GCD(60, 72) and LCM(60, 72) from the recipes (lowest and highest counts), check the seesaw, and read whether 60 divides 72 (or 72 divides 60) — atoms said.

> **Hint** — GCD: 2² × 3 = 12 (the 5 belongs to 60 alone). LCM: 2³ × 3² × 5 = 360. Seesaw: 12 × 360 = 4,320 = 60 × 72 ✓. Neither divides the other: 72 needs three 2s (60 has two); 60 needs a 5 (72 has none).

**C3.** C3. Essay: the atoms and the security of the modern world. Connect the Fundamental Theorem (one recipe per number) to the asymmetry that encryption relies on (multiplying primes is easy; finding the recipe of an enormous product is hard), and the stopping rule to why small numbers are easy but big ones are not; end with the chapter's sentence: 'every number is a unique recipe of atoms — and the world's locks are built on the recipes being hard to read.'

> **Hint** — Uniqueness means the recipe EXISTS and is findable in principle; the test's stopping rule means small numbers fall quickly (candidates to √n); but √n grows with n, and for products of enormous primes the root is still enormous — the candidates are as many as the stars. Multiplication: one page. Factorisation: the world's computers for longer than the universe's age. The sentence closes it.

## Revision

- A prime has exactly TWO factors — 1 and itself: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — the atoms of arithmetic.
- A composite has three or more factors — breakable into a product: 4, 6, 8, 9, 10, 12 — the molecules.
- The class is a COUNT, not a feeling: list the factors, count them, the class is settled.
- 1 is the loner: exactly one factor — neither prime nor composite; its exclusion protects uniqueness (one recipe per number).
- 0 is excluded: every number divides it — an endless factor list; the classification runs from 2 upward.
- 2 is the ONLY even prime: 'even and above 2' means composite at a glance — parity and primality intersect exactly once.
- At-sight sorting under 30: three glances (even? ends-5? digit-sum-3?) — the survivors are the primes.
- The primality test: divide by each PRIME candidate up to √n — any clean division: composite; none: prime.
- Primes only as candidates: a composite candidate's prime factors were tested earlier — testing 4 after 2 re-tests 2's work.
- The stopping rule: factor pairs mirror — any factor above √n has a partner below. The lower half is the whole story.
- The 91 trap: 91 = 7 × 13, caught at the LAST candidate under √91 — the test must run all the way to the root.
- The sieve of Eratosthenes: circle each next unmarked, strike its multiples; stop when the prime's square exceeds the limit — to 50: stop at 7 (11² = 121 > 50); seventeen primes to 60.
- The confession: every composite has a prime factor at most its square root — composites confess a small prime; primes have nothing to confess.
- The factor tree: split until every leaf is prime — any way down, the same leaves: 60 = 2² × 3 × 5, however grown.
- The Fundamental Theorem: every number above 1 has EXACTLY ONE prime recipe (order aside) — existence (trees complete) and uniqueness (same leaves).
- The recipe readings: a square's atoms all pair (36 = 2² × 3², root 2 × 3 = 6); divisibility is atom containment (12's atoms sit inside 60's).
- The tools re-run: GCD = shared atoms at LOWEST counts; LCM = all atoms at HIGHEST — GCD(60, 72) = 12, LCM = 360 — and the seesaw holds: 12 × 360 = 4,320 = 60 × 72.
- The modern world's lock: multiplying primes is easy and unique; reading the recipe of an enormous product is (as far as anyone knows) hard — the asymmetry encryption stands on.

## Engineering connection

FDE work (Forward Deployed Engineering): the atoms are the data world's checksums and keys — hash functions are built to behave like one-way recipes (easy to compute, infeasible to invert), and the FDE's data pipelines shard and bucket by prime counts to avoid collision patterns (a hash table sized to a prime distributes more evenly than one sized to a composite — the atoms' fingerprints again). The GCD/LCM engine from recipes is the scheduler's tool at scale (job cadences that re-align), and the stopping rule is the engineer's complexity instinct: 'the candidates only run to the root' is why primality is cheap for small numbers and the foundation of cost for enormous ones.

Programming: primality and factorisation are the classic algorithms — the sieve is among the oldest programs ever written (and still the fastest way to find ALL primes to a limit), the stopping rule is the naive test's complexity bound, and the Miller-Rabin tests of production cryptography are the stopping rule's descendants wearing probability. RSA is this chapter at industrial scale: multiply two enormous primes (easy), publish the product, and the private key is the recipe nobody can read — Course 1's security chapter, now with the mathematics underneath it.

Data work: prime bucket counts for hash tables and sharded queues (the even-distribution property), coprime strides for sampling without collision (the LCM at work: strides sharing no factor never land on the same row until the full product), and the factor structures of timestamps (60 = 2² × 3 × 5 — why minutes and seconds compose so many ways). The at-sight tests are the data-quality glances: the column that should be all-prime IDs, checked by sieving in memory.

AI: the field's randomness is seeded and hashed through prime arithmetic (the reproducibility of every experiment rests on it), and the batching/clocking structures of training loops re-align on LCMs (the warmup and decay cycles of Chapter 5's note). The encryption that protects model weights and API keys in transit is the chapter's deepest export — the asymmetry that lets two parties who have never met share a secret, because recipes of enormous products are hard to read.

Your next step in this module: Chapter 7 — Order of Operations (BODMAS). The atoms return to the operations: the traffic law that runs all four verbs in one line — brackets, orders (the exponents this chapter used in its recipes), division and multiplication, addition and subtraction. Module 1 met the law; this module's version earns it — every rule the chapters have taught, under one mnemonic, with the worked practice that makes it reflex.

## Answer key

*Attempt every exercise before reading the answers — the attempt is the learning.*

**B1.** By the count: 23 — {1, 23}: two factors: PRIME. 27 — {1, 3, 9, 27}: four: COMPOSITE (27 = 3 × 9 = 3³ — the first odd cube). 29 — {1, 29}: PRIME. 33 — {1, 3, 11, 33}: four: COMPOSITE (3 × 11). Two primes, two composites — and every verdict from the count, not the look: 27 'feels' prime-ish (no small factor leaps out) but the count says composite, 3³.

**B2.** 1 is neither: its factor list is {1} — exactly ONE factor, and the prime definition demands two (1 and itself, which for the number 1 are the same entry). The loner breaks nothing and builds by repetition (Chapter 3's identity). 0 is excluded: every whole number divides 0 (5 × 0 = 0, 7 × 0 = 0...) — an endless factor list, and the counting classification breaks. The classification runs from 2 upward. The uniqueness experiment, one line: if 1 were prime, 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3... — recipes without end, and the atoms would stop being atoms; the exclusion is the Fundamental Theorem's fine print.

**B3.** The thirties, at sight: 31 — odd, ends 1, digit sum 4: survives the three glances: PRIME. 32 — even: composite. 33 — digit sum 6 (divisible by 3): composite. 34 — even. 35 — ends 5. 36 — even. 37 — odd, ends 7, digit sum 10: survives: PRIME. 38 — even. 39 — digit sum 12: composite. Two primes in the thirties (31 and 37), every composite killed by one glance — and the boundary note: the kit's three glances settle everything under 30 outright, and the thirties too (no 7-multiple composites under 40: 49 is the first).

**I1.** 97: √97 ≈ 9.8 — candidates 2, 3, 5, 7: odd (2 rejects); digit sum 16 (3 rejects); ends 7 (5 rejects); 97 ÷ 7 = 13 r 6 (7 rejects): no candidate divides — PRIME. (And 97 is the largest two-digit prime — the last of its kind.) 119: √119 ≈ 10.9 — candidates 2, 3, 5, 7: odd; digit sum 11; ends 9; 119 ÷ 7 = 17 ✓ — COMPOSITE, 7 × 17. The last candidate again: like 91 and 143, the factor hides at the root's edge.

**I2.** Way one: 90 = 9 × 10 → 9 = 3 × 3, 10 = 2 × 5 → leaves 3, 3, 2, 5. Way two: 90 = 2 × 45 → 45 = 9 × 5 → 9 = 3 × 3 → leaves 2, 3, 3, 5. Same atoms, order aside — the Fundamental Theorem demonstrated by hand. The recipe, exponented: 90 = 2 × 3² × 5. The rebuild: 2 × 9 × 5 = 90 ✓ — the receipt. (And the reading: 90 is not a square — the 2 and the 5 stand alone; 90 × 2 × 5 = 900 = 30², the pairing multiplier.)

**I3.** 72 = 2³ × 3² — the square question: the 3s pair (3²), the 2s are three-deep (a pair and a single standing): NOT a square. The pairing multiplier: one more 2 → 144 = 2⁴ × 3² ✓, and √144 = 2² × 3 = 12 — the half-recipe, the root. The divisibility: 24 = 2³ × 3 — its atoms (three 2s, one 3) all sit inside 72's recipe (three 2s present, two 3s present): 24 DIVIDES 72 — 72 = 24 × 3 ✓. Containment, read at a glance: no division performed.

**C1.** 91: √91 ≈ 9.5 — candidates 2, 3, 5, 7: odd; digit sum 10; ends 1; 91 ÷ 7 = 13 ✓ — COMPOSITE: 7 × 13. 143: √143 ≈ 12 — candidates 2, 3, 5, 7, 11: odd; digit sum 8; ends 3; 143 ÷ 7 = 20 r 3; 143 ÷ 11 = 13 ✓ — COMPOSITE: 11 × 13. 221: √221 ≈ 14.9 — candidates 2, 3, 5, 7, 11, 13: odd; digit sum 5; ends 1; 221 ÷ 7 = 31 r 4; 221 ÷ 11 = 20 r 1; 221 ÷ 13 = 17 ✓ — COMPOSITE: 13 × 17. The moral, one sentence: each trap hides at the LAST candidate under the root — the test is not done until the candidates reach the square root, and no 'feeling' substitutes for the final division.

**C2.** The recipes: 60 = 2² × 3 × 5; 72 = 2³ × 3². GCD — shared atoms at LOWEST counts: 2² (both have at least two 2s), 3¹ (both have at least one 3), and the 5 belongs to 60 alone (count 0 in 72): GCD = 2² × 3 = 12. LCM — all atoms at HIGHEST counts: 2³ (from 72), 3² (from 72), 5¹ (from 60): LCM = 2³ × 3² × 5 = 360. Seesaw: GCD × LCM = 12 × 360 = 4,320 = 60 × 72 ✓ — the atoms' low and high counts together hold exactly the product's atoms. The mutual divisibility: neither divides the other — 72 needs three 2s and 60 has only two (72 ∤ 60... the clean statement: 72's atoms do not sit inside 60's — the third 2 is missing); 60 needs a 5 and 72 has none (60's atoms do not sit inside 72's). Containment fails both ways — the recipes say it without a single division.

**C3.** The theorem's role: uniqueness guarantees that every number above 1 has exactly one prime recipe — the recipe EXISTS (trees complete) and is UNIQUE (same leaves). Existence means factorisation is always possible in principle; uniqueness means the answer, once found, is THE answer. The asymmetry: multiplying two primes is one page of Chapter 3's craft (the partial products, joined) — and the recipe of the product, unread, is just a big number. Reading it requires finding the atoms, and the stopping rule says the candidates run to the root: for small numbers that is nothing (97: four candidates), but for a product of two 300-digit primes the root is astronomically large and the candidates with it — as far as anyone knows, no shortcut exists. Easy one way, infeasible the other: the asymmetry. The lock: publish the product (the public key), keep the primes (the private key) — anyone can lock (multiply), only the key-holder can unlock (factor). Every secure website visit, every encrypted message, every signed transaction runs on this: Course 1's RSA handshake is this chapter at industrial scale — the atoms, guarding the modern world. The sentence, and the chapter closed: every number is a unique recipe of atoms — one recipe per number, findable by trees, readable by containment — and the world's locks are built on the recipes being hard to read. The learner who has grown the trees and met the traps owns both halves: the mathematics and its deepest application.
