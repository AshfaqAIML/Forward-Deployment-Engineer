// Course 2 (fm) — Module 2 Chapter 6 content, part A: meta, objectives,
// familiar example, Lesson 1 (what primes are; the definition by factor
// count; 1 and 0's special status; the first primes and composites).
// Arithmetic in scripts/fm_m2_math_check.py (prime checks, sieves, trees).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Arithmetic",
    chapter: "Prime and Composite Numbers",
    coverTitle: "Prime and Composite Numbers",
    coverMeta: [
      "Module 2 — Basic Arithmetic · Chapter 6 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 5's factor hunts — now the factor lists' atoms, isolated",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 2, Chapter 6: Prime and composite numbers · FDE Academy",
    intro: {
      para: "Chapter 5 ended on a preview: 36's factors split into atoms (2, 3 — the numbers that factor no further) and breakables (4, 6, 9... — the numbers that do). This chapter isolates the atoms. A PRIME is a number with exactly two factors — 1 and itself: 2, 3, 5, 7, 11, 13... the unbreakable numbers. A COMPOSITE is everything breakable — three factors or more: 4, 6, 8, 9, 10... And between them stands the loneliest number in mathematics: 1, which has exactly ONE factor, and is therefore neither prime nor composite — the classification's honest edge case, met with its reason.",
      para2: "The chapter's crafts are three. THE TEST: is a number prime? — the factor hunt of Chapter 5 with the sharpest possible question (does any candidate between 1 and the number divide it?), made fast by the sieve tests and the stopping rule. THE SIEVE: Eratosthenes' ancient grid — cross out the multiples, and the survivors are prime: the algorithm that finds every prime up to any limit, run by hand on the stall's training table. THE TREE: the factor tree that takes any composite apart to its atoms — 60 = 2 × 2 × 3 × 5 — the prime factorisation, the unique recipe that every number carries, and the foundation of the machine's own security (Course 1's encryption began in exactly these atoms).",
      para3: "Three lessons carry the chapter. Lesson 1 meets the atoms: the definition, the first primes, 1's special status, and the at-sight sorting of small numbers. Lesson 2 runs the test and the sieve: primality by the stopping rule (test the primes to the square root), and Eratosthenes' grid as an algorithm you can run with a pencil. Lesson 3 builds the trees: prime factorisation as a recipe, uniqueness (one recipe per number — the Fundamental Theorem's plain-English form), and the working uses: perfect squares from doubled atoms, divisibility from shared atoms, and the GCD/LCM recomputed from the atoms' meetings.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the atoms — prime, composite, sieve, factor tree, prime factorisation — is the language of the machine's arithmetic and the cryptography the modern world runs on.",
    workedIntro: "The worked examples run the stall's atomic questions: 91's identity (the most famous near-prime trap — 7 × 13, unmasked by the stopping rule); the sieve run to 50 (every prime found by crossing out); and 60 taken apart by the tree, its recipe read three ways.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Define a prime: exactly two factors — 1 and itself; and a composite: three or more factors.",
    "Say why 1 is NEITHER prime nor composite (exactly one factor — the loner), and why 0 is excluded (every number divides it — the opposite problem).",
    "List the primes under 30 from memory: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — and note 2 is the only even prime.",
    "Sort small numbers at sight: 9 (composite: 3 × 3), 11 (prime), 15 (composite: 3 × 5), 17 (prime), 21 (composite: 3 × 7).",
    "Test any number under 200 for primality by the stopping rule: test the prime candidates 2, 3, 5, 7, 11... only up to the square root.",
    "Run Eratosthenes' sieve: cross out the multiples of each prime from 2 upward, and read the survivors — every prime to any limit.",
    "Build a factor tree for any composite: 60 = 2 × 2 × 3 × 5 — every branch ending in a prime.",
    "Read a prime factorisation as a recipe: 60's atoms are two 2s, one 3, one 5 — and rebuild the number from it.",
    "State uniqueness in plain English: every number has exactly ONE prime recipe (order aside) — the Fundamental Theorem of Arithmetic, met honestly.",
    "Use the atoms for structure: a perfect square's atoms all pair (36 = 2 × 2 × 3 × 3); a divisibility is a shared-atom containment (12's atoms sit inside 60's).",
    "Recompute GCD and LCM from the atoms: the GCD takes the shared atoms at their lowest counts; the LCM takes all atoms at their highest — GCD(12, 60) = 12, LCM(12, 60) = 60, read from recipes.",
  ],

  familiar: {
    paras: [
      "The training table has a new sheet: the numbers 1 to 50 in a grid, and Amara's question — 'which of these cannot be broken?' Ben starts sorting by Chapter 5's hunts: 2 (factors 1, 2 — nothing between: unbreakable), 3 (1, 3 — unbreakable), 4 (1, 2, 4 — breaks: 2 × 2), 5 (1, 5 — unbreakable), 6 (breaks: 2 × 3), 7 (unbreakable)... and the pattern emerges: the unbreakables are 2, 3, 5, 7, 11, 13... — the PRIMES, the atoms of arithmetic. Everything else is built from them: 12 = 2 × 2 × 3, 60 = 2 × 2 × 3 × 5 — the composites, the molecules.",
      "Then the famous trap. Ben, confident, reaches 91 and calls it prime — 'it resisted 2, 3, 5... it feels unbreakable.' Amara smiles: 'Feel is not a factor test. What is the square root of 91?' About 9.5 — so the candidates run to 9: 2, 3, 5, 7... and 7: 91 ÷ 7 = 13. The wall cracks: 91 = 7 × 13, composite — the near-prime that catches everyone once, and the reason the stopping rule matters: a number only needs testing to its square root, but it needs testing ALL the way there. '91 is famous,' Amara says. 'It has caught more students than any number I know.'",
      "And the deepest fact on the table, said plainly: every composite breaks to a UNIQUE recipe. Take 60 apart — any way you like: 6 × 10, then 2 × 3 and 2 × 5: atoms 2, 2, 3, 5. Or 2 × 30, then 2 × 15, then 3 × 5: atoms 2, 2, 3, 5. Or 4 × 15: 2 × 2 and 3 × 5: the same atoms again. However the tree is grown, the leaves are the same: 60 = 2 × 2 × 3 × 5, and no other recipe exists. This is the Fundamental Theorem of Arithmetic — the guarantee that atoms are atoms — and it is why the machine's security works: multiplying two big primes is easy; finding the atoms of the product is (as far as anyone knows) hard.",
    ],
    transition: "We begin with the atoms themselves: the definition by factor count, the loner at 1, and the first primes met at sight.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The atoms: primes, composites, and the loner at 1",
      paras: [
        "This lesson isolates the atoms. The definition is by FACTOR COUNT: primes have exactly two factors, composites three or more, and 1 — with exactly one — is neither, the classification's honest edge. You meet the first primes (2, 3, 5, 7, 11...), the only-even-prime fact, and the at-sight sorting of every number under 30: the atom-instinct the chapter then sharpens into tests, sieves and trees.",
      ],
      concepts: [
        {
          term: "The definition — exactly two factors",
          what: "A PRIME has exactly TWO factors: 1 and itself. 7's factors are 1 and 7 — nothing between — prime. 13's are 1 and 13 — prime. A COMPOSITE has three or more: 12's factors are 1, 2, 3, 4, 6, 12 — six factors, and it breaks (2 × 6, 3 × 4): composite. The definition is a COUNT, not a feeling: list the factors (Chapter 5's hunt), count them, and the class is settled. The primes under 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — ten atoms, and every other number from 2 upward is built from them.",
          why: "Because the factor-count definition is the one that makes every edge case decidable (is 1 prime? Count: one factor — no. Is 2 composite? Two factors — no, prime. Is 9 prime? Factors 1, 3, 9 — three: composite) — where the 'unbreakable' feeling leads astray exactly at 91. The definition also frames the chapter's arc: primes are the atoms (the unbreakables), composites the molecules (the breakables), and factorisation is chemistry — taking molecules apart to their atoms, with recipes that are unique. The machine's world runs on this: every encryption handshake, every hash, every secure channel is arithmetic on the atoms.",
          where: "The primes are the building blocks of every number (the recipes); cryptography (the atoms of enormous products — Course 1's RSA, met again); the simplifications and structures of Chapters 5's tools, now atomic.",
          connects: "Chapter 5's factor hunts — the count settles the class; Chapter 3's multiplication — composites are products, primes the products' ingredients; the machine's security chapter (Course 1) is this arithmetic at industrial scale.",
          how: "Classify twelve numbers by the count: 2 (1, 2: two — PRIME), 3 (PRIME), 4 (1, 2, 4: three — composite), 5 (PRIME), 6 (composite), 7 (PRIME), 9 (1, 3, 9: three — composite, the first odd composite), 11 (PRIME), 15 (composite), 17 (PRIME), 21 (1, 3, 7, 21: four — composite), 25 (1, 5, 25: three — composite, the first odd square). Say the definition each time: 'exactly two factors: 1 and itself.'",
        },
        {
          term: "1 and 0 — the loner and the excluded",
          what: "1 is NEITHER prime nor composite: its factor list is exactly {1} — ONE factor, and the prime definition demands two (1 AND itself — but for 1, those are the same number). 1 breaks nothing (nothing to break: it is the unit) and builds everything by repetition (7 = 1 × 7 — the identity, Chapter 3). 0 is excluded from the whole classification for the opposite reason: EVERY whole number divides 0 (0 = 5 × 0, 0 = 7 × 0...), so 0's factor list is endless — the counting breaks. The classification runs from 2 upward, and its edges are honest: the unit below, the zero outside.",
          why: "Because the 1-question is the chapter's most common conceptual test, and the answer is structural, not arbitrary: if 1 WERE counted prime, uniqueness would die (6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3... — every number would have infinitely many recipes, and the atoms would stop being atoms). Excluding 1 is what MAKES the Fundamental Theorem true — the loner's status protects uniqueness, and the chapter says so plainly rather than 'because we said.' 0's exclusion is the wall's shadow again: 0's endless factor list and the division-by-zero wall are the same structure (everything divides nothing).",
          where: "The 1-question in every classification exercise; the uniqueness guarantee (the theorem's fine print); 0's exclusion as the wall's mirror.",
          connects: "Chapter 3's identity (1 as the harmless multiplier — here, the harmless atom-candidate excluded for the theorem's sake); Chapter 4's wall (0's endless divisibility); the Fundamental Theorem (Lesson 3) — the exclusion's payoff.",
          how: "Run the edge cases by the count: 1 — factors {1}: one factor: NEITHER (the prime definition needs two DIFFERENT... the clean statement: 1 and itself coincide — one factor, not two). 0 — every number divides it: the list is endless: EXCLUDED. 2 — {1, 2}: two: PRIME (the only even one, next concept). Then the uniqueness thought-experiment, said once: 'if 1 were prime, 6 = 2 × 3 and 6 = 1 × 2 × 3 — two recipes; the theorem dies. The loner is excluded to keep the atoms honest.'",
        },
        {
          term: "2, the only even prime — and the at-sight sorting",
          what: "2 is prime ({1, 2}) — and it is the ONLY even prime: every other even number has 2 as a factor (by the last-digit test), so it breaks (even = divisible by 2 = composite, from 4 upward). The fact has a working edge: 'even and bigger than 2' means composite at a GLANCE — the fastest sort in the chapter. The at-sight kit for numbers under 30: evens (except 2): composite; ends-in-5 (except 5): composite (divisible by 5); digit-sum-3 (except 3): composite — and the survivors (2, 3, 5, 7, 11, 13, 17, 19, 23, 29) are prime. Every number under 30 is sorted by three glances and the memorised survivors.",
          why: "Because the at-sight kit is the sieve in miniature (Lesson 2's grid, run in the head): the three easy tests eliminate every composite under 30 except 49's smaller siblings — the odd non-multiples of 3 and 5, which under 30 are exactly the primes plus 1. The kit trains the atom-instinct that the full test then formalises: '2, 3, 5's multiples gone; what survives is prime — until 49 (7 × 7), where a fourth test enters, and the chapter's stopping rule takes over.' The 2-fact also deserves its moment of wonder: the smallest prime is the only even one — parity and primality intersect exactly once, and every other atom is odd.",
          where: "Sorting small numbers at sight; the sieve's first three passes (2, 3, 5) run from this kit; mental factor-hunting's front line.",
          connects: "Chapter 5's last-digit and digit-sum tests — the kit IS those tests, aimed; Lesson 2's sieve formalises the kit into an algorithm; 49 (7 × 7) is the boundary where sight ends and the rule begins.",
          how: "Sort the twenties at sight: 20 (even: composite), 21 (digit sum 3: composite), 22 (even), 23 (survives 2, 3, 5: PRIME), 24 (even), 25 (ends 5: composite), 26 (even), 27 (digit sum 9: composite), 28 (even), 29 (survives: PRIME). Two primes in the twenties (23, 29), found by three glances each — and say the boundary: 'under 30, the three tests plus the survivors' list sorts everything.'",
        },
      ],
      figure: {
        file: "fm_m2_ch6_fig1_atoms.png",
        caption: "Figure 2.16 — The atoms: the classification by factor count (prime: exactly two — 7's list {1, 7}; composite: three or more — 12's six); 1 the loner ({1} — neither, protecting uniqueness: 'if 1 were prime, 6 = 1 × 2 × 3 — the recipes would never end') and 0 excluded (every number divides it); and the at-sight sorting of the twenties — three glances (even, ends-5, digit-sum-3) leaving the primes 23 and 29 standing.",
        reading: [
          "Reading the picture: the top panel is the definition as a count — two numbers with their factor lists drawn: 7 (1 and 7: two factors, the atom) and 12 (1, 2, 3, 4, 6, 12: six, the molecule). The caption: 'the class is a COUNT, not a feeling.'",
          "Read the middle panel as the edges: 1's list {1} — a single entry, neither prime nor composite, with the uniqueness thought-experiment printed ('if 1 were prime: 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3 — endless recipes; the exclusion keeps the atoms honest'); and 0's endless list sketched (5 × 0, 7 × 0, 11 × 0...) — the classification's outside.",
          "Use the bottom panel as the at-sight kit on one row of numbers: the twenties with three coloured strikes per number (even struck, ends-5 struck, digit-sum-3 struck) and the two survivors — 23 and 29 — standing unstruck: prime. The boundary note: 'at 49, sight ends; the stopping rule begins.'",
        ],
      },
      exercise: {
        title: "Exercise — Classify, edge, and sort",
        task: "Part one: classify by the count, factors listed: 9, 11, 15, 17, 21, 25. Part two: the edges — why is 1 neither? Why is 0 excluded? Say the uniqueness experiment. Part three: sort the teens at sight (13 to 19) — three glances each, survivors named.",
        hint: "9: {1, 3, 9} — composite. 11: {1, 11} — prime. 15: {1, 3, 5, 15} — composite. 17: prime. 21: {1, 3, 7, 21} — composite. 25: {1, 5, 25} — composite. 1: one factor (1 and itself coincide) — neither; the exclusion protects uniqueness. 0: everything divides it — excluded. Teens: 14 even, 15 ends-5, 16 even, 18 even & digit-sum-9, 21... the teens: 13, 17, 19 survive — prime.",
        solution: [
          "By the count: 9 — {1, 3, 9}: three factors: COMPOSITE (3 × 3). 11 — {1, 11}: two: PRIME. 15 — {1, 3, 5, 15}: four: COMPOSITE (3 × 5). 17 — {1, 17}: PRIME. 21 — {1, 3, 7, 21}: four: COMPOSITE (3 × 7). 25 — {1, 5, 25}: three: COMPOSITE (5 × 5, the first odd square). Four composites, two primes — every verdict from the count.",
          "The edges: 1 has exactly ONE factor (1 and itself coincide — the definition's two do not exist as different numbers): NEITHER prime nor composite. And the reason it matters: if 1 were prime, 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3... — endless recipes, and uniqueness (one recipe per number) would die; the exclusion protects the theorem. 0: EVERY number divides 0 (5 × 0 = 0, 7 × 0 = 0...), so its factor list is endless — the counting classification breaks, and 0 sits outside.",
          "The teens, at sight: 13 — odd, not ending 5, digit sum 4: survives: PRIME. 14 — even: composite. 15 — ends 5: composite. 16 — even: composite. 17 — survives: PRIME. 18 — even (and digit sum 9): composite. 19 — survives: PRIME. Three primes in the teens (13, 17, 19), each found by three glances — and every composite by one.",
        ],
      },
    },
  ],

};
