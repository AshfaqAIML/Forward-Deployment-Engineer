// Course 2 (fm) — Module 2 Chapter 5 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the anatomy, the common ground and the tests. The first is the factor hunt as rectangles and mirrored pairs, with the multiples' chains and the coin. The second is the LCM's meeting chains and the GCD's overlapping factor lists, with the seesaw identity. The third is the divisibility tests as a sieve — last digit, digit sum, last two digits — and the stall's three structural chains.",
    figures: [
      { number: "Figure 2.13", ref: "Lesson 1", note: "The tray of 24 as four rectangles (1 × 24, 2 × 12, 3 × 8, 4 × 6); the mirrored pairs meeting at the square root; the multiples of 6 as the table's row; the coin — '3 is a factor of 12; 12 is a multiple of 3.'" },
      { number: "Figure 2.14", ref: "Lesson 2", note: "The chains of 4 and 6 meeting first at 12 (the LCM); the factor lists of 24 and 36 overlapping in {1, 2, 3, 4, 6, 12}, the 12 circled (the GCD — the largest fair split); the seesaw: LCM × GCD = product (12 × 2 = 24 = 4 × 6)." },
      { number: "Figure 2.15", ref: "Lesson 3", note: "The test sieve: last digit (2, 5, 10), digit sum (3, 9 — 'every ten hides a nine'), last two digits (4 — the halving road explained); the stall's chains: the 42-jar menu, the day-12 calendar, 8/12 ÷ GCD 4 = 2/3." },
    ],
    tables: [
      "One table supports this chapter: the structure record in Guided practice (the question / the tool / the working / the use) — factor hunts, LCMs and GCDs each carrying their tool's name and the use it served.",
    ],
  },

  practical: [
    "Hunt one number's factors in full by the mirror — a pack count, a total, an age — and read the pairs as a pack menu: every rectangle a way to box, the choice made by the shelf.",
    "The calendar run: find two repeating cycles in your own week (bus times, bin days, pay cycles) and compute their LCM — the day they re-align, written once and checked on the calendar itself.",
    "One fair split by the GCD: two totals you actually hold (snacks and drinks, hours and tasks) and the largest number of equal shares both can serve — the split that leaves nothing of either.",
    "The test sieve on five numbers from your own paperwork: each tested at sight for 2, 3, 4, 5, 9, 10 — the verdicts said with their reasons ('ends 0: 2, 5 and 10; digit sum 18: 9 and 3').",
    "One fraction met in the wild (a recipe's 18/24, a battery's 12/16) simplified fully by the GCD in one step — and checked by the mirror: the parts multiply back to the original.",
  ],

  mistakes: [
    { mistake: "The flipped coin: '12 is a factor of 3' (or '3 is a multiple of 12').", why: "The two words are interchangeable-sounding to a beginner, and the flip scrambles every structure built on them: the LCM searched among factors, the GCD among multiples, the fraction simplified by a non-divisor. The size cue helps but is not the point — the ROLE is: the factor divides, the multiple is divided into.", fix: "The sentence, said until automatic: 'factors at most the number; multiples at least the number — the factor is the divider, the multiple the divided-into.' Then the one-fact drill: 3 × 4 = 12 gives '3 and 4 are factors of 12; 12 is a multiple of both' — one multiplication, four true statements, and any flip reads false the moment it is said." },
    { mistake: "The naive full-length hunt: testing every candidate up to the number itself (factors of 60 sought through 59 tests).", why: "The mirror is invisible to the beginner: each factor past the square root is the PARTNER of one before it, already found. The full-length hunt wastes fifty tests on 60 — and worse, the long hunt invites skipped candidates and mis-tallied lists.", fix: "The stopping rule, said once: 'test to the square root; each clean division gives BOTH members; stop when the candidate's square exceeds the number.' For 60: six tests (1, 2, 3, 4, 5, 6), six pairs, twelve factors — and the square root's position marked as the mirror's centre on the working page." },
    { mistake: "The product-guess LCM: LCM(4, 6) answered 24.", why: "Multiplying the two numbers DOES give a common multiple — so the guess feels right — but the LEAST common multiple may come far earlier: 12, half the product. The guess overschedules (a meeting 'every 24 days' when the vans meet every 12) and, in fractions, doubles the denominators unnecessarily.", fix: "Find it, don't guess it: the chains listed to the first overlap (the 4s and 6s meet at 12), or the larger-chain walk (the 12s tested: 12 fails ÷ 8, 24 works), or the seesaw from the GCD (24 ÷ 2 = 12). And the standing check: the LCM of two numbers divides their product exactly — if the candidate does not divide the product, it is not even a common multiple." },
    { mistake: "The GCD from the top of the WRONG list: GCF(24, 36) answered 24 (or 36).", why: "The larger number is grabbed as 'the greatest' — but a common factor cannot exceed the smaller number, and 24 fails its own test: 36 ÷ 24 is unclean, so 24 is not even a factor of 36. The word 'greatest' misleads the eye to the biggest number in sight.", fix: "The top-down test on the SMALLER number's factors: 24's factors from the top — 24 fails (36 ÷ 24 unclean), 12 works (36 ÷ 12 = 3): GCD = 12. The sentence: 'the greatest COMMON factor is the greatest factor of the smaller that also divides the larger' — and any candidate that fails either division is out, however great it looks." },
    { mistake: "The digit-sum test applied to the wrong divisors: 'the digit sum is 12, so it's a multiple of 2' (or of 4).", why: "The tests are mixed up: the last DIGIT serves 2, 5 and 10; the last TWO digits serve 4; the DIGIT SUM serves 3 and 9. The beginner who digit-sums for evenness ('1 + 4 + 4 = 9, odd — so 144 is odd!') has applied the 3/9 machinery to the 2-question — and the answer is nonsense (144 is even).", fix: "The sieve, kept in order: LAST digit → 2, 5, 10; last TWO → 4; DIGIT SUM → 3 and 9 (and nothing else — 7 has no test, the honest note). Each test named with its divisor when used: 'ends 4: even (the 2-test); last two 44: 44 ÷ 4 = 11, so a multiple of 4; digit sum 9: a multiple of 9.' The tests are a matched set, not interchangeable glances." },
    { mistake: "The simplification by a non-common factor: 8/12 'simplified' by ÷ 3 (or ÷ 2 on the top only).", why: "A divisor that divides only one part breaks the fraction's value — 8 ÷ 3 is not whole, and 8/12 ÷ 2-top = 4/12 is a different number. The beginner hunts 'any number that goes into something' instead of 'the number that goes into BOTH' — and the GCD is precisely the both-number, found largest.", fix: "The GCD discipline: find the common factors of the two parts (8 and 12 share 1, 2, 4), divide BOTH parts by the greatest (4): 2/3 — the one-step full reduction. The check: the parts multiply back (2 × 4 = 8, 3 × 4 = 12 ✓) — and the fraction's value is unchanged, exactly Module 1's multiply-both licence run in reverse." },
  ],

  guided: [
    {
      title: "Activity 1 — One hunt, full mirror (10 minutes)",
      text: "Choose a number from your own week under 100 (a pack count, a total, a batch) and hunt its factors in full: candidates tested in order to the square root, both members of each pair written, the stop said, the perfect-square question answered (odd or even count?). Finish by reading the pairs as a pack menu.",
      tableNote: "Table 1 — My factor hunt",
      headers: ["Candidate", "Divides?", "The pair", "The mirror's position"],
      widths: [20, 18, 26, 36],
      rows: [
        ["1", "(always ✓)", "1 × ( )", "the long thin rectangle"],
        ["2", "( )", "( ) × ( )", "( )"],
        ["3", "( )", "( ) × ( )", "( )"],
        ["(continue to √n)", "( )", "( )", "STOP: candidate² > the number"],
        ["(factor count)", "(odd = a square / even = not)", "", ""],
      ],
      tableAfter: "Read the finished table as the hunt's craft made visible: each clean division a pair, each pair a rectangle, the mirror halving the work — and the count's parity naming the square. The menu at the bottom is the anatomy spent on the shelf.",
    },
    {
      title: "Activity 2 — The meeting and the split (10 minutes)",
      text: "Take two numbers from your own structures (two pack sizes, two cycle lengths, two totals) and run BOTH tools: the LCM by the chains or the larger-chain walk (with the use named — a meeting, a fitting), and the GCD by the top-down test (with its use — a split, a simplification). Verify with the seesaw: LCM × GCD must equal the product.",
    },
    {
      title: "Activity 3 — The structure record (15 minutes, the chapter's artifact)",
      text: "Collect (or invent honestly) five structure questions from your week — a packing, a scheduling, a splitting, a simplifying, a testing-at-sight — and run each through the craft: the question stated, the tool chosen (hunt, LCM, GCD, or test), the working shown, the use named. The record closes with the question whose answer most changed a plan.",
      tableNote: "Table 2 — My structure record",
      headers: ["The question (context)", "The tool", "The working (one line)", "The use it served"],
      widths: [30, 16, 30, 24],
      rows: [
        ["(example: vans every 4 and 6 days)", "LCM", "chains meet at 12", "the shared delivery rhythm"],
        ["(my question 1)", "( )", "( )", "( )"],
        ["(my question 2)", "( )", "( )", "( )"],
        ["(my question 3)", "( )", "( )", "( )"],
        ["(my question 4)", "( )", "( )", "( )"],
        ["(my question 5)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished record: five questions, five tools, five uses — the numbers' anatomy spent on real plans. Chapter 6 takes the anatomy to its atoms: the primes, the numbers that cannot be broken, and the composites they build.",
    },
  ],

};
