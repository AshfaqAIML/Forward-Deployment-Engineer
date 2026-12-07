// Course 2 (fm) — Module 2 Chapter 6 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the atoms, the sieve and the trees. The first is the classification by factor count, with 1's loner status and the at-sight sorting. The second is the test and the grid: the 91 trap unmasked, Eratosthenes to 50 with its passes, and the confession argument. The third is the trees: 60 grown three ways to the same leaves, the theorem's two halves, and the atoms at work on squares, divisibility and the tools.",
    figures: [
      { number: "Figure 2.16", ref: "Lesson 1", note: "The classification by count (7's two factors: prime; 12's six: composite); 1 the loner and 0 excluded; the at-sight sorting of the twenties leaving 23 and 29 standing." },
      { number: "Figure 2.17", ref: "Lesson 2", note: "The test on 91 (candidates 2, 3, 5, 7 — the 7 strikes: 7 × 13) and 97 (all rejected: prime); the sieve to 50 with four passes and fifteen survivors; the confession: 'every composite has a prime factor at most its square root.'" },
      { number: "Figure 2.18", ref: "Lesson 3", note: "60's triple tree (same leaves 2, 2, 3, 5 — the recipe 2² × 3 × 5); the theorem's two halves; the atoms at work: 36 paired (square), 12 inside 60 (divides), GCD/LCM as lowest and highest counts with the seesaw." },
    ],
    tables: [
      "One table supports this chapter: the atom record in Guided practice (the number / the classification road / the recipe / the reading it served) — every number taken to its atoms and the reading that mattered named.",
    ],
  },

  practical: [
    "The pocket sieve: run Eratosthenes to 60 once on paper — passes named, stop said — and keep the survivor list as your reference table for the month. Every test and tree thereafter runs faster for having the atoms in the pocket.",
    "The trap-hunt: find this week's 91 — a number you would have called prime and is not (test any suspicious candidate by the stopping rule). The trap caught once is the trap recognised forever.",
    "One tree on a real quantity: a pack count, a batch size, a total — grown to its leaves, the recipe written with exponents, the rebuild checked. The recipe on the label of a number you actually use.",
    "The square reading on real layouts: three quantities from your week (a batch, a count, a total) — recipe-grown, atoms paired or not, the verdict said (square, or the multiplier that would make it one).",
    "The tools re-run on one pair: two numbers from your structures, GCD and LCM from the recipes (not the lists), and the seesaw checked. The engine exposed, run once by hand.",
  ],

  mistakes: [
    { mistake: "The feeling-test: '91 is prime — it looks like one.'", why: "The at-sight kit (odd, not-5, digit-sum-not-3) passes 91, and the passing feels like primality — but the kit only tests 2, 3 and 5, and 91's factors (7 × 13) hide beyond them. Feel is the residue of the three glances; certainty is the test run to the root.", fix: "The rule, said once: 'the test is not done until the candidates reach the square root.' 91: √91 ≈ 9.5 — candidates 2, 3, 5, 7 — and the 7 strikes. Any 'prime above 30' claim earns the full test: no feel, just the candidates, all the way." },
    { mistake: "1 counted prime: '1, 2, 3, 5, 7, 11... the primes.'", why: "The list 'looks right' with 1 at the head (small, unbreakable-seeming), and many school traditions half-encourage it. But 1's factor list is {1} — ONE factor — and the prime definition demands two (1 and itself, DIFFERENT); counting 1 prime also breaks uniqueness (6 = 2 × 3 = 1 × 2 × 3 — endless recipes).", fix: "The loner's card, said once: '1 has exactly one factor: neither prime nor composite — and that is what keeps one recipe per number.' Start the list at 2. The exclusion is not a technicality; it is the Fundamental Theorem's fine print." },
    { mistake: "Every odd number assumed prime (or every even assumed composite): '15 is prime; 2 is composite because it's even.'", why: "Two half-truths collide: 'primes are mostly odd' slides into 'odd means prime' (15 = 3 × 5, 21 = 3 × 7 — odd composites everywhere); and 'even numbers break' slides into '2 breaks' — but 2's only factors are 1 and 2: it IS the prime, the only even one.", fix: "The two cautions, paired: 'even and above 2: composite — one glance. Odd: NOT yet prime — run the kit (5s, 3s) and then the test to the root.' 15 falls at the digit-sum glance (1 + 5 = 6: divisible by 3); 2 stands as the smallest prime and the only even one — parity and primality intersect exactly once." },
    { mistake: "The sieve stopped late (or never): striking multiples of 11 in a grid to 50.", why: "The sieve feels 'safer' run longer — more passes, more certainty — but 11's first unstruck multiple is 121 (11 × 11; 22, 33, 44 already struck by 2, 3... the honest reason: every multiple of 11 up to 50 has a smaller factor and is already gone). The extra pass wastes work and dilutes the algorithm's teaching: the stop is where the logic ends.", fix: "The stop, said with its reason: 'stop when the prime's square exceeds the limit — 11² = 121 > 50: every composite to 50 has a factor at most 7.' The sieve's economy IS the stopping rule at grid scale; run it to the stop, and let the survivors speak." },
    { mistake: "The tree stopped early: 60 = 6 × 10 written as the recipe (6 and 10 are not prime).", why: "The first split succeeds (6 × 10 does rebuild 60) and the beginner writes it as final — but the leaves must be ATOMS: 6 and 10 are composites, still breakable, and the recipe '6 × 10' is not prime factorisation. The tree is complete only when every leaf resists.", fix: "The completion check, run on every leaf: 'can each leaf split further? 6 = 2 × 3; 10 = 2 × 5 — so no: keep splitting.' The tree ends at primes by definition, and the recipe (2² × 3 × 5) is the leaves, sorted and exponented — with the rebuild as the receipt: 4 × 3 × 5 = 60 ✓." },
    { mistake: "The recipe misread: '60 = 2² × 3 × 5, so 60 is divisible by 2 + 2 + 3 + 5 = 12... and by 2 × 5 = 10, so by 3... ' — the atoms combined by whim.", why: "The recipe's atoms are DIVISORS in combination, but not every combination divides — the divisibility rule is CONTAINMENT: a divides b when a's atoms sit inside b's. The beginner who multiplies arbitrary sub-collections sometimes lands right (2 × 5 = 10 does divide 60) and sometimes wrong (2² × 5 = 20 divides 60 ✓, but 3 × 5 = 15 ✓... the trap shape: 2³ = 8 — three 2s — does NOT divide 60, which has only two).", fix: "The containment read, not the whim: 'to test a divisor, grow ITS recipe and check every atom's count fits inside.' 8 = 2³ against 60 = 2² × 3 × 5: three 2s needed, two present — does not divide. The recipe answers by structure, not by sampling." },
  ],

  guided: [
    {
      title: "Activity 1 — The pocket sieve (15 minutes)",
      text: "Run Eratosthenes to 60 on paper: every pass named as it runs (2, 3, 5, 7 — and the stop's reason said aloud), the survivors circled and listed, 1 struck first as the loner. The activity is done when the survivor list reads SEVENTEEN primes to 60 — count yours and reconcile (the 40s hold three: 41, 43, 47).",
      tableNote: "Table 1 — My sieve passes",
      headers: ["The pass", "Circled", "Struck (first few)", "Why these"],
      widths: [16, 14, 34, 36],
      rows: [
        ["2", "2", "4, 6, 8, ...", "the evens above 2"],
        ["3", "3", "9, 15, 21, ...", "odd multiples (evens gone)"],
        ["5", "5", "25, 35", "10-multiples already struck"],
        ["7", "7", "49", "the last pass: 11² = 121 > 60... (check: 7² = 49 ≤ 60; 11² = 121 > 60)"],
        ["STOP", "", "", "next prime's square exceeds the limit"],
      ],
      tableAfter: "Read the finished grid as the algorithm's economy: four passes, each smaller than the last, and the stop where the logic ends. The survivor list is your pocket table — the atoms, in bulk, found by crossing out.",
    },
    {
      title: "Activity 2 — The trap collection (10 minutes)",
      text: "Test the four famous near-primes — 91, 119, 143, 221 — by the stopping rule, candidates said for each, verdicts with the factors found. Then add one candidate of your own (any odd non-multiple of 3 or 5 that you meet this week) and give it the full test. The trap collection is the test's muscle memory.",
    },
    {
      title: "Activity 3 — The atom record (15 minutes, the chapter's artifact)",
      text: "Take five numbers from your own week (counts, totals, quantities) and run each to its atoms: the tree grown, the recipe written with exponents, the rebuild checked — and one reading that mattered (square? divides what? GCD with a partner?). The record closes with the number whose recipe most surprised you.",
      tableNote: "Table 2 — My atom record",
      headers: ["The number (context)", "The tree's first split", "The recipe", "The reading it served"],
      widths: [28, 20, 22, 30],
      rows: [
        ["(example: 60, the batch)", "6 × 10", "2² × 3 × 5", "12 divides it (atoms inside)"],
        ["(my number 1)", "( )", "( )", "( )"],
        ["(my number 2)", "( )", "( )", "( )"],
        ["(my number 3)", "( )", "( )", "( )"],
        ["(my number 4)", "( )", "( )", "( )"],
        ["(my number 5)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished record: five numbers, five recipes, five readings — the anatomy at its finest cut. Chapter 7 returns from the atoms to the operations: BODMAS, the order law that runs the whole module under one rule.",
    },
  ],

};
