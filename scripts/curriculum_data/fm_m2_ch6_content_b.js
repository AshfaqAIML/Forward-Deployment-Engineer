// Course 2 (fm) — Module 2 Chapter 6 content, part B: Lesson 2
// (the primality test by the stopping rule; Eratosthenes' sieve)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The test and the sieve: finding every prime",
      paras: [
        "The atoms are classified; this lesson hunts them systematically. The PRIMALITY TEST runs Chapter 5's factor hunt with the sharpest question — does ANY prime up to the square root divide the number? — and the stopping rule that makes it short. The SIEVE of Eratosthenes turns the test inside-out: instead of testing one number against many candidates, cross out the multiples of each prime and let the survivors be the atoms — an algorithm, twenty-two centuries old, that finds every prime to any limit with a pencil and patience.",
      ],
      concepts: [
        {
          term: "The primality test — primes to the square root",
          what: "To test whether n is prime: divide n by each PRIME candidate (2, 3, 5, 7, 11...) up to √n. If any divides cleanly, n is composite (the candidate is a factor); if none does, n is prime. Why primes only: a composite candidate's factors are smaller primes, already tested — testing 4 after 2 is re-testing 2's work. Why stop at the square root: factor pairs mirror (Chapter 5) — any factor above √n has a partner below it, already found; if nothing below divides, nothing does. The drill: 91 — √91 ≈ 9.54, candidates 2, 3, 5, 7: 91 ÷ 7 = 13 ✓ — composite, the famous trap unmasked.",
          why: "Because the test is the craft the whole chapter serves: every classification beyond sight runs on it, and its two efficiencies (primes only; stop at the root) shrink the work enormously — testing 97 needs only four divisions (2, 3, 5, 7), not ninety-five; testing 199 needs 2, 3, 5, 7, 11, 13 (six, since √199 ≈ 14.1). The test also teaches the stopping rule's REASON again, in its sharpest form: the mirror argument is not a speed tip but a proof — a factor above the root forces a partner below it, so the lower half is the whole story.",
          where: "Classifying any number beyond sight (91, 97, 119, 143...); the edge checks of factor hunts (a large odd non-multiple of 3 or 5); the foundation of primality in computing (the machine's test, scaled to hundreds of digits).",
          connects: "Chapter 5's mirror and stopping rule, sharpened; the sieve (next concept) is the test run over a whole grid at once; the machine's primality tests (the cryptography that Course 1 met) are this craft at enormous scale.",
          how: "Test four numbers, candidates said: 97 — √97 ≈ 9.8: candidates 2, 3, 5, 7: 97 odd, digit sum 16 (not 3), ends 7 (not 5), 97 ÷ 7 = 13 r 6: none divides: PRIME. 119 — √119 ≈ 10.9: candidates 2, 3, 5, 7: 119 ÷ 7 = 17 ✓: composite (7 × 17). 143 — √143 ≈ 12: candidates 2, 3, 5, 7, 11: 143 ÷ 11 = 13 ✓: composite (11 × 13 — the trap's sibling). 101 — √101 ≈ 10: candidates 2, 3, 5, 7: none divides: PRIME.",
        },
        {
          term: "The sieve of Eratosthenes — cross out, and the survivors are prime",
          what: "The sieve finds every prime up to a limit in one pass: write the numbers 1 to the limit (say 50); circle 2 and cross out every second number from 2 (4, 6, 8...); circle 3 and cross out every third from 3 (6, 9, 12...); circle 5, cross out every fifth (10, 15, 20...); circle 7, cross out every seventh (14, 21, 28...); and STOP at 7 — because the next prime (11) has 11² = 121 > 50: every composite up to 50 has a prime factor at most 7. The survivors — circled and untouched — are the primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47: fifteen primes under 50.",
          why: "Because the sieve is ALGORITHM in its purest ancient form: a rule repeated mechanically (circle the next unmarked, cross its multiples) that produces certain knowledge — and it is the ancestor of every prime-finding program (the machine's sieve is this grid, with bits instead of pencil marks). The stop at √50 is the stopping rule again, at grid scale: every composite below 50 is struck by a prime at most √50 ≈ 7.07 — so the sieve's work ends when the primes pass the root. And the sieve TEACHES structure as it runs: watching 6 struck twice (by 2 and 3), the learner SEES that composites have recipes and primes have none.",
          where: "Generating prime lists (the reference table for tests and trees); the historical foundation of computational prime-finding; the classroom craft that makes the atoms visible in bulk.",
          connects: "The test's logic, inverted (test many-by-one becomes strike one-over-many); the stopping rule at grid scale; the machine's algorithms (Course 1's world — the sieve is among the oldest programs ever written).",
          how: "Run the sieve to 50 on paper, passes said: pass 2 — circle 2, strike 4, 6, 8...50 (the evens); pass 3 — circle 3, strike 9, 15, 21... (the odd multiples: 6 already struck); pass 5 — circle 5, strike 25, 35 (10- and 15-multiples already gone); pass 7 — circle 7, strike 49; STOP (11² = 121 > 50). Read the survivors: the fifteen primes, and say the stop's reason: 'every composite to 50 has a factor at most 7.'",
        },
        {
          term: "Why the sieve works — the composite's confession",
          what: "The sieve's certainty rests on one fact: EVERY composite n has a prime factor at most √n. The reason: n = a × b for some pair, and at least one of a, b is ≤ √n (if both were above the root, their product would exceed n: a > √n and b > √n forces a × b > n); and that smaller factor, if composite, contains a still-smaller prime — so some prime ≤ √n divides n. Therefore striking every multiple of every prime up to √limit removes every composite — and only composites: a prime is never a multiple of a smaller number, so it survives every pass. The sieve's grid ends certain: survivors are atoms.",
          why: "Because the algorithm's WHY is as teachable as its HOW, and the chapter refuses magic: the sieve works because composites confess (they carry a small prime factor) and primes cannot (they have no factors to carry). This is the same mirror argument as the test's stopping rule — now stated as a guarantee about every composite at once. The proof-shape is also the course's first taste of a GENERAL argument (not 'this number is composite' but 'every composite has this property') — mathematics' signature move, met in miniature.",
          where: "The sieve's certainty; the test's stopping rule, proved as a universal; the foundation for the factor tree's completeness (Lesson 3: every branch CAN end in primes, because every composite breaks).",
          connects: "Chapter 5's mirror, promoted to a theorem; the test and sieve as one argument in two costumes; the Fundamental Theorem (Lesson 3) — the atoms' uniqueness, standing on this existence.",
          how: "Walk the argument once on a case: 221 (the near-prime above the grid) — √221 ≈ 14.9, so IF 221 is composite, some prime ≤ 14 divides it: test 2, 3, 5, 7, 11, 13: 221 ÷ 13 = 17 ✓ — the confession: 13 × 17. And the impossible case: if no prime to the root divides, no pair exists (both factors above the root would multiply past the number) — prime, by the argument's exhaustion. Say the sentence: 'composites confess a small prime; primes have nothing to confess.'",
        },
      ],
      figure: {
        file: "fm_m2_ch6_fig2_sieve.png",
        caption: "Figure 2.17 — The test and the sieve: the primality test on 91 (√91 ≈ 9.5: candidates 2, 3, 5, 7 — the 7 strikes: 91 = 7 × 13, the trap unmasked) and on 97 (no candidate divides: prime); Eratosthenes' grid to 50 with the passes drawn (the 2s struck, the 3s struck, the 5s, the 7s — stop at 7, for 11² = 121 > 50) and the fifteen survivors circled; and the confession argument — 'every composite has a prime factor at most its square root.'",
        reading: [
          "Reading the picture: the left panel is the test on the two famous numbers — 91's candidates listed and the 7 highlighted (the strike: 91 = 7 × 13), 97's candidates listed with all four rejected (prime). The stopping rule printed between them: 'test the primes to the square root; the mirror guarantees the rest.'",
          "Read the centre panel as the grid: numbers 1 to 50, the passes colour-coded (2's strikes one colour, 3's another, 5's, 7's), the crossings visibly overlapping on numbers like 12 and 30 (struck by every pass — the rich recipes), and the fifteen survivors circled and listed beneath. The STOP is drawn as a line after 7's pass, with its reason: '11² = 121 > 50.'",
          "Use the right panel as the argument: a composite drawn as a pair (a × b) straddling the root — the smaller one highlighted, and the chain 'smaller factor → its prime inside' drawn to an atom. The sentence: 'composites confess a small prime; primes have nothing to confess — the sieve listens, and the survivors are the atoms.'",
        ],
      },
      exercise: {
        title: "Exercise — Test and sieve",
        task: "Part one: test 119 and 143 — candidates said, verdicts with the factor found. Part two: run the sieve to 30 — the passes (2, 3, 5), the stop and its reason, the survivors listed. Part three: the confession, walked — if 221 is composite, what must be true, and what is it?",
        hint: "119: √119 ≈ 10.9: candidates 2, 3, 5, 7: 119 = 7 × 17: composite. 143: candidates 2, 3, 5, 7, 11: 143 = 11 × 13: composite. Sieve to 30: pass 2 (strike evens), 3 (strike 9, 15, 21, 27), 5 (strike 25); stop at 5 (7² = 49 > 30): survivors 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — ten primes. 221: some prime ≤ 14 must divide it: 13 × 17 = 221.",
        solution: [
          "The tests: 119 — √119 ≈ 10.9, candidates 2, 3, 5, 7: odd (not 2), digit sum 11 (not 3), ends 9 (not 5), 119 ÷ 7 = 17 ✓: COMPOSITE, 7 × 17. 143 — √143 ≈ 12, candidates 2, 3, 5, 7, 11: odd, digit sum 8, ends 3, 143 ÷ 7 = 20 r 3, 143 ÷ 11 = 13 ✓: COMPOSITE, 11 × 13 — the trap's sibling, unmasked at the last candidate.",
          "The sieve to 30: pass 2 — circle 2, strike 4, 6, ..., 30. Pass 3 — circle 3, strike 9, 15, 21, 27 (the evens already gone). Pass 5 — circle 5, strike 25. STOP: the next prime is 7, and 7² = 49 > 30 — every composite to 30 has a factor at most 5. Survivors: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — ten primes under 30.",
          "The confession walked: IF 221 is composite, it is a × b for some pair — and at least one of a, b is ≤ √221 ≈ 14.9; that smaller factor carries a prime ≤ 14. So test the primes to 14: 2, 3, 5, 7, 11, 13 — and 221 ÷ 13 = 17 ✓: composite, 13 × 17, the confession made at the final candidate. Had all six rejected, the pair could not exist (both factors above 14.9 would multiply past 221) — prime by exhaustion.",
        ],
      },
    },
  ],

  terminology: [
    ["Prime", "A number with exactly two factors — 1 and itself: 2, 3, 5, 7, 11, 13... the atoms of arithmetic."],
    ["Composite", "A number with three or more factors — breakable into a product: 4 = 2 × 2, 6 = 2 × 3, 91 = 7 × 13."],
    ["Factor count", "The definition's test: count the factors. Two: prime. Three or more: composite. One: the loner, 1."],
    ["The loner (1)", "Exactly one factor (1 and itself coincide): neither prime nor composite — excluded to protect uniqueness."],
    ["The excluded zero", "Every number divides 0: an endless factor list — outside the classification entirely."],
    ["Only even prime", "2 — every other even number has 2 as a factor, so 'even and above 2' means composite at a glance."],
    ["At-sight sorting", "Three glances (even? ends-5? digit-sum-3?) that settle every number under 30 except the primes themselves."],
    ["Primality test", "Divide by each PRIME candidate up to the square root: any clean division means composite; none means prime. 97 survives 2, 3, 5, 7: prime."],
    ["Primes-only candidates", "Composite candidates need not be tested: their prime factors were tested earlier — testing 4 after 2 re-tests 2's work."],
    ["Stopping rule (√n)", "Factor pairs mirror: any factor above √n has a partner below it. Test only to the root — the lower half is the whole story."],
    ["The 91 trap", "The famous near-prime: 91 = 7 × 13, caught only at the last candidate under √91 ≈ 9.5 — the reason the test runs ALL the way to the root."],
    ["Sieve of Eratosthenes", "The grid algorithm: circle each next unmarked number, strike its multiples; the survivors are prime. To 50: stop at 7 (11² = 121 > 50)."],
    ["The confession argument", "Every composite has a prime factor at most its square root — at least one of any factor pair is ≤ √n, and it carries a prime. Composites confess; primes cannot."],
    ["Sieve pass", "One prime's striking round: circle the prime, strike its multiples upward. The passes overlap on rich recipes (12 struck by 2 and 3)."],
    ["Survivors", "The sieve's unstruck numbers — the primes to the limit: fifteen under 50, ten under 30."],
    ["General argument", "A proof about EVERY number of a kind (not 'this composite' but 'every composite has a small prime factor') — mathematics' signature move, met in miniature."],
  ],

};
