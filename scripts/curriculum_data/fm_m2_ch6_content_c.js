// Course 2 (fm) — Module 2 Chapter 6 content, part C: Lesson 3
// (the factor tree; prime factorisation as a recipe; uniqueness; the
// atoms' uses: squares, divisibility, GCD/LCM) + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The trees: recipes, uniqueness, and the atoms at work",
      paras: [
        "The atoms can be found; this lesson takes the molecules apart. The FACTOR TREE splits any composite again and again until every branch ends in a prime — the PRIME FACTORISATION, the number's unique recipe. The Fundamental Theorem (one recipe per number, order aside) is met honestly, and the atoms go to work: perfect squares from paired atoms, divisibility from contained atoms, and the GCD and LCM recomputed as the atoms' meetings — Chapter 5's tools, now with their inner engine exposed.",
      ],
      concepts: [
        {
          term: "The factor tree — any way down, same atoms at the leaves",
          what: "The factor tree splits a composite into factors, then splits the factors, until every branch ends in a prime. 60, three ways: (a) 60 = 6 × 10 → 6 = 2 × 3, 10 = 2 × 5 → leaves 2, 3, 2, 5. (b) 60 = 2 × 30 → 30 = 5 × 6 → 6 = 2 × 3 → leaves 2, 5, 2, 3. (c) 60 = 4 × 15 → 4 = 2 × 2, 15 = 3 × 5 → leaves 2, 2, 3, 5. Every tree lands on the same leaves (order aside): 60 = 2 × 2 × 3 × 5 — the prime factorisation, written with exponents as 2² × 3 × 5.",
          why: "Because the tree is the composite's confession, made structural: any split works because any factor pair works, and the leaves must be primes because the splitting cannot stop early (a composite leaf can split again — so you continue until it cannot). The tree's any-road-same-leaves property is the Fundamental Theorem's visual proof-in-miniature, and the exponents form (2² × 3 × 5) is the recipe's compact costume — the form the machine's world uses and the algebra course will formalise. The learner who has grown three trees to the same leaves does not need to be TOLD uniqueness: they have watched it happen.",
          where: "Taking any number to its atoms (the GCD/LCM engine, the square test, the divisibility check); the exponent form as the recipe's shorthand; the machine's factorisation problems (the security that rests on the trees being hard to grow for enormous numbers).",
          connects: "Chapter 5's factor pairs, chained downward; the exponent notation from Module 1 Chapter 7 (2² × 3 × 5 — powers in service of recipes); the Fundamental Theorem (next concept) — what the trees demonstrate.",
          how: "Grow 84's tree two ways: (a) 84 = 4 × 21 → 4 = 2 × 2, 21 = 3 × 7 → leaves 2, 2, 3, 7. (b) 84 = 2 × 42 → 42 = 6 × 7 → 6 = 2 × 3 → leaves 2, 2, 3, 7 — the same. Recipe: 84 = 2² × 3 × 7. Check by rebuilding: 4 × 3 × 7 = 84 ✓. Then one more: 90 = 9 × 10 → 3 × 3 × 2 × 5: 2 × 3² × 5 — rebuild: 2 × 9 × 5 = 90 ✓.",
        },
        {
          term: "Uniqueness — the Fundamental Theorem, plainly",
          what: "The FUNDAMENTAL THEOREM OF ARITHMETIC: every whole number above 1 has exactly ONE prime factorisation (order aside). 60 is 2² × 3 × 5 — and no other recipe exists: not 2 × 2 × 3 × 5 with an extra 7, not 2³ × 3 × 5, nothing else rebuilds it. The theorem has two halves: EXISTENCE (every number above 1 has a recipe — the tree always completes, because every composite breaks and primes need no breaking) and UNIQUENESS (only one recipe — the any-tree-same-leaves fact). The 1-exclusion is the theorem's fine print: with 1 counted prime, recipes would multiply endlessly (6 = 2 × 3 = 1 × 2 × 3 = ...) — the loner's exclusion is what keeps ONE recipe.",
          why: "Because uniqueness is what makes the atoms ATOMS: if recipes were not unique, prime factorisation would be a curiosity, not a foundation — but with it, every structural question about a number becomes a question about its recipe (does it divide? Do the atoms fit inside? Is it a square? Are the atoms paired?). The theorem is also the machine world's deepest debt to this chapter: multiplication of primes is easy and unique, but UN-multiplying an enormous product is (as far as anyone knows) hard — the asymmetry on which modern encryption stands (Course 1's RSA: the secret is a tree that would take the world's computers longer than the universe's age to grow). The chapter says it plainly: the theorem is why the atoms matter.",
          where: "Every structural question (the recipe is the number's DNA); the encryption asymmetry (easy to multiply, hard to factor — the modern world's lock); the GCD/LCM engine (next concept) runs on recipes.",
          connects: "The trees' demonstration, stated as a guarantee; the 1-exclusion's payoff (Lesson 1's thought-experiment, now the theorem's fine print); Course 1's security chapter — this theorem, at industrial scale.",
          how: "State the theorem in the chapter's words, both halves: 'every number above 1 HAS a recipe (the tree completes) — and only ONE (any tree, same leaves).' Then test the recipe's uniqueness feel on 60: try to build another — 2 × 2 × 3 × 5 = 60 ✓; 2 × 3 × 5 × 5 = 150 ✗ (too big); 2 × 2 × 2 × 3 = 24 ✗ (too small); 2 × 2 × 3 × 7 = 84 ✗ — the recipe is pinned by size from both sides: only one combination rebuilds exactly 60.",
        },
        {
          term: "The atoms at work — squares, divisibility, and the tools re-run",
          what: "The recipe answers structure questions at a glance. PERFECT SQUARES: a square's atoms all PAIR — 36 = 2 × 2 × 3 × 3 (the 2s pair, the 3s pair: √36 = 2 × 3 = 6); 48 = 2⁴ × 3 (the 2s pair, the 3 stands alone: NOT a square — but 48 × 3 = 144 = 2⁴ × 3² IS, the standing-alone atom showing exactly what to multiply by). DIVISIBILITY: a divides b exactly when a's atoms sit inside b's recipe — 12 = 2² × 3 sits inside 60 = 2² × 3 × 5 (60 needs 2, 2, 3 — all present): 12 divides 60 ✓; but 12's atoms do NOT sit inside 70 = 2 × 5 × 7 (the 3 is missing, and a second 2): 12 does not divide 70. THE TOOLS RE-RUN: GCD(12, 60) — the shared atoms at their LOWEST counts: 2² × 3 = 12; LCM(12, 60) — all atoms at their HIGHEST: 2² × 3 × 5 = 60. The recipe-engine behind Chapter 5's tools, exposed.",
          why: "Because the recipe converts three of the course's judgment questions into readings: squareness (pair the atoms), divisibility (contain the atoms), and the GCD/LCM (meet the atoms) — no trial divisions, no lists: the atoms ARE the structure. The GCD-from-recipe view also explains the seesaw (LCM × GCD = product): the lowest counts and highest counts together hold every atom the product holds — each atom's low + high = its total count in the two numbers, which is exactly the product's count. And the square test is the market's own ('is this batch count a square tray?') made atomic: pair the atoms, and the root is their half-recipe.",
          where: "Square tests (tray layouts: 144 = 2⁴ × 3², root 2² × 3 = 12); divisibility checks (does the pack size fit? read the atoms); GCD and LCM at any scale (the recipe method handles numbers the list methods choke on).",
          connects: "Chapter 5's GCD/LCM — the engine exposed (the lists were the atoms in disguise); Module 1 Chapter 7's squares and roots (the root as the half-recipe); the algebra's factorisation (Stage 3: the same tree-craft, lettered).",
          how: "Read three recipes: 36 = 2² × 3² — all paired: a square, root 2 × 3 = 6 ✓. 72 = 2³ × 3² — the 2s three-deep (one pair, one single): not a square; × 2 makes 144 ✓. GCD(72, 60): 72 = 2³ × 3², 60 = 2² × 3 × 5 — shared at lowest: 2² × 3 = 12; LCM at highest: 2³ × 3² × 5 = 360 — and the seesaw checks: 12 × 360 = 4,320 = 72 × 60 ✓.",
        },
      ],
      figure: {
        file: "fm_m2_ch6_fig3_trees.png",
        caption: "Figure 2.18 — The trees: 60 grown three ways (6 × 10, 2 × 30, 4 × 15) with every branch ending in the same leaves — 2, 2, 3, 5 — the recipe 2² × 3 × 5; the Fundamental Theorem stated in both halves (existence: the tree completes; uniqueness: any tree, same leaves — with 1's exclusion as the fine print); and the atoms at work — 36's paired atoms (the square, root 2 × 3), 12's atoms inside 60's (divisibility), and GCD/LCM as the atoms' lowest and highest counts.",
        reading: [
          "Reading the picture: the left panel is the triple tree — 60 at the root, three different first splits, and every path descending to leaves marked with the same four atoms (coloured consistently: the 2s one colour, the 3 another, the 5 a third). The caption beneath the leaves: 'any way down, the same atoms — the recipe is unique.'",
          "Read the centre panel as the theorem's two halves, stated as banners: EXISTENCE ('every composite splits, so the tree completes — every number above 1 has a recipe') and UNIQUENESS ('only one recipe rebuilds the number — try any other: too big, too small, wrong atoms'), with the 1-exclusion as the fine print at the base.",
          "Use the right panel as the atoms at work, three readings: 36's recipe drawn with its atoms paired (arrows linking the pairs, the root 2 × 3 = 6 emerging); 12's atoms nested inside 60's recipe (the containment: divisibility); and the GCD/LCM as two takes on a pair of recipes — lowest counts (12) and highest (360), with the seesaw 12 × 360 = 4,320 = 72 × 60 printed as the atoms' closing agreement.",
        ],
      },
      exercise: {
        title: "Exercise — Trees, recipes, readings",
        task: "Part one: grow 84's tree two ways — every leaf prime, both recipes identical, the rebuild checked. Part two: state the theorem's two halves in your own words, and test the uniqueness feel on 84 (try two wrong recipes and say why each fails). Part three: the readings — is 72 a square (recipe said, and what makes it one)? Does 18 divide 90 (atoms checked)? GCD(18, 90) and LCM(18, 90) from the recipes.",
        hint: "84 = 2² × 3 × 7 (4 × 21 or 2 × 42 — same leaves). Wrong recipes: 2 × 3 × 7 = 42 (too small — an atom short); 2² × 3 × 11 = 132 (too big — a wrong atom). 72 = 2³ × 3²: not a square (the 2s odd-counted); × 2 = 144 ✓. 18 = 2 × 3² sits in 90 = 2 × 3² × 5 ✓. GCD(18, 90) = 2 × 3² = 18; LCM = 2 × 3² × 5 = 90.",
        solution: [
          "The trees: (a) 84 = 4 × 21 → 2 × 2 × 3 × 7. (b) 84 = 2 × 42 → 2 × (6 × 7) → 2 × 2 × 3 × 7. Same leaves, order aside: 84 = 2² × 3 × 7. Rebuild: 4 × 3 × 7 = 84 ✓.",
          "The theorem, both halves: EXISTENCE — every number above 1 has a prime recipe: composites split (by definition) and the splitting cannot stop at a composite (it splits again), so every tree completes at primes. UNIQUENESS — only one recipe: two wrong tries on 84 — 2 × 3 × 7 = 42 (an atom short: too small by half) and 2² × 3 × 11 = 132 (a wrong atom: the 7 swapped for an 11, too big) — the true recipe is pinned by size from both sides: only 2² × 3 × 7 rebuilds exactly 84.",
          "The readings: 72 = 2³ × 3² — the 3s pair, the 2s are three-deep (a pair and a single): NOT a square; multiplying by one more 2 pairs everything: 144 = 2⁴ × 3² ✓ (and √144 = 2² × 3 = 12 — the half-recipe). 18 = 2 × 3² and 90 = 2 × 3² × 5 — 18's atoms (one 2, two 3s) sit inside 90's: 18 DIVIDES 90 ✓ (90 = 18 × 5). GCD(18, 90) = shared at lowest = 2 × 3² = 18; LCM(18, 90) = all at highest = 2 × 3² × 5 = 90 — the seesaw: 18 × 90 = 1,620 = 18 × 90 ✓.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — 91's identity, settled three ways",
      setup: "The famous trap, given a full trial: 91. Settle it by the at-sight kit, by the primality test, and by the tree — and say what each way contributes.",
      steps: [
        "The at-sight kit: 91 is odd (not 2's), ends 1 (not 5's), digit sum 10 (not 3's) — the three glances pass, and the number 'feels' prime. The kit's limit, named: it only tests 2, 3, 5 — and 91's factor hides beyond them.",
        "The primality test: √91 ≈ 9.54 — candidates 2, 3, 5, 7: 2, 3, 5 rejected (above); 91 ÷ 7 = 13 ✓ — COMPOSITE. The last candidate under the root catches what the three glances missed: the test must run ALL the way to the root.",
        "The tree: 91 = 7 × 13 — both leaves prime (7 and 13 are atoms), so the tree is complete in one split: the recipe 7 × 13.",
        "The verdict, three contributions: the kit (fast, but limited to 2, 3, 5), the test (certain, if run to the root — 91's lesson), the tree (the recipe: what 91 IS). 'The trap's moral: run the test to the square root — 91 = 7 × 13, composite, famous for it.'",
      ],
    },
    {
      title: "Worked example 2 — The sieve to 50, run and read",
      setup: "The training-table grid: run Eratosthenes' sieve to 50 — every pass named, the stop said, the survivors listed — and read two facts the grid shows that the list alone hides.",
      steps: [
        "Pass 2: circle 2; strike 4, 6, 8, ..., 50 — twenty-four numbers gone in one pass (the evens above 2).",
        "Pass 3: circle 3; strike 9, 15, 21, 27, 33, 39, 45 (the odd multiples: the even ones are already struck). Pass 5: circle 5; strike 25, 35 (10-, 15-, 20-... already gone). Pass 7: circle 7; strike 49. STOP: the next prime is 11, and 11² = 121 > 50 — every composite to 50 has a factor at most 7.",
        "The survivors: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 — fifteen primes under 50. And 1 is struck by convention's mark: the loner, crossed out first.",
        "Two facts the grid shows: (a) the primes thin out as the numbers grow — four survivors in the 10s, four in the 20s, two in the 30s (31, 37), three in the 40s (the thinned rows); (b) some numbers are struck by EVERY pass (30: by 2, 3 and 5 — the richest recipe 2 × 3 × 5) and some by none (the primes) — the grid IS the recipes' density map.",
      ],
    },
    {
      title: "Worked example 3 — 60's recipe, read three ways (the chapter's capstone)",
      setup: "The tree grown, the recipe written: 60 = 2² × 3 × 5. Read it three ways: the square question (is 60 a square? what is the nearest square?), the divisibility question (which of 12, 15, 16 divide it?), and the tools re-run (GCD(60, 72) and LCM(60, 72) from the recipes, with the seesaw check).",
      steps: [
        "The square question: 60 = 2² × 3 × 5 — the 2s pair, but the 3 and the 5 stand alone (unpaired): NOT a square. The nearest square above: multiply by the unpaired atoms (3 × 5 = 15): 900 = 2² × 3² × 5² = 30²; the nearest below: divide by an unpaired atom (÷ 5): 12... the honest read: 60 ÷ 15 = 4 = 2² — so 60 = 4 × 15, and the squares near it are 49 and 64. The recipe's answer: pair the atoms to make 900 (15 × the number), or read the pairs already there (2² = 4: the square factor inside 60).",
        "The divisibility question: 12 = 2² × 3 — its atoms (two 2s, one 3) all sit inside 60's recipe ✓: 12 divides 60 (60 = 12 × 5). 15 = 3 × 5 — both atoms present ✓: divides (60 = 15 × 4). 16 = 2⁴ — FOUR 2s needed, 60 has TWO ✗: does not divide (60 ÷ 16 = 3 r 12). The recipe reads all three at a glance.",
        "The tools re-run: 72 = 2³ × 3². GCD(60, 72) — shared atoms at lowest counts: 2² (both have at least two 2s) × 3 (both have at least one 3; the 5 belongs to 60 alone): 12. LCM(60, 72) — all atoms at highest: 2³ × 3² × 5 = 360.",
        "The seesaw check: GCD × LCM = 12 × 360 = 4,320 = 60 × 72 ✓ — the atoms' low and high counts together hold exactly the product's atoms. One recipe, four readings: square, divisibility, GCD, LCM — the number's DNA, read whole.",
      ],
    },
  ],

};
