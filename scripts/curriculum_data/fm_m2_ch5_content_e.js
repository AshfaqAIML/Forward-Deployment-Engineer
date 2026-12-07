// Course 2 (fm) — Module 2 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the anatomy, the tools, the tests — tested from hunting to meeting to simplifying. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Hunt the factors of 36 by the mirror — candidates in order, both members of each pair, the stop said — and say whether 36 is a square and how the factor count shows it.", hint: "Pairs: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6 (the mirror MEETS). Test to 6 (6² = 36: stop). Factors: 1, 2, 3, 4, 6, 9, 12, 18, 36 — nine, an ODD count: the square's signature." },
      { q: "B2. The coin, both readings of each: 6 × 7 = 42 and 9 × 11 = 99 — and the flip-test corrected: 'Is 11 a multiple of 99?'", hint: "6 and 7 are factors of 42; 42 is a multiple of each. 9 and 11 are factors of 99; 99 is a multiple of each. Flip: NO — 11 is a FACTOR of 99; 99 is the MULTIPLE. Factors at most the number; multiples at least it." },
      { q: "B3. Test at sight, reasons said: 4,032 — multiples of 2? 3? 4? 9? 10?", hint: "Ends 2: even (2 ✓; 10 ✗). Digit sum 4 + 0 + 3 + 2 = 9: a multiple of 9 AND of 3 ✓. Last two 32: 32 ÷ 4 = 8 ✓. So 2, 3, 4 and 9 — not 10." },
    ],
    intermediate: [
      { q: "I1. LCM(6, 8) by the larger-chain walk — and the use named: trays that box by 6 and crate by 8. Then the seesaw check: LCM × GCD = product.", hint: "Walk the 8s: 8 (not ÷ 6), 16 (not), 24 (÷ 6 = 4 ✓): LCM = 24. GCF(6, 8) = 2. Seesaw: 24 × 2 = 48 = 6 × 8 ✓." },
      { q: "I2. GCF(42, 56) by the top-down test — and the double use: the largest equal box count for a 42-jar and a 56-jar batch, and the fully reduced label fraction 42/56.", hint: "The smaller's factors from the top: 42 fails (56 ÷ 42 unclean), 21 fails (56 ÷ 21 unclean), 14 works (56 ÷ 14 = 4): GCD = 14. Boxes: 14 (3 jars and 4 jars each). Label: 42/56 ÷ 14 = 3/4." },
      { q: "I3. The full test sieve on 5,835 and 1,001 — every verdict with its reason (2, 3, 4, 5, 9, 10).", hint: "5,835: ends 5 (5 ✓; 2, 10 ✗); digit sum 21 → 3 (3 ✓; 9 ✗); last two 35: 35 ÷ 4 unclean (4 ✗). 1,001: ends 1 (2, 5, 10 ✗); digit sum 2 (3, 9 ✗); last two 01 (4 ✗) — none of the six (the famous 7 × 11 × 13)." },
    ],
    challenging: [
      { q: "C1. The batch of 60, fully structured: all factor pairs (the pack menu), the pairs that fit boxes of at most 8, and the LCM question it feeds — the smallest tray that boxes by 6 AND crates by 8, checked on the menu.", hint: "Pairs of 60: 1 × 60, 2 × 30, 3 × 20, 4 × 15, 5 × 12, 6 × 10 (7 fails; 8² = 64 > 60). Fitting ≤ 8: box sizes 1, 2, 3, 4, 5, 6. LCM(6, 8) = 24 — and 24 IS on 60's... no: 24 does not divide 60 — the honest check: the 60-tray boxes by 6 (6 × 10) but NOT by 8 (60 ÷ 8 = 7 r 4); the smallest tray doing both is the LCM 24 itself, off this menu. The menu and the meeting answer different questions." },
      { q: "C2. The three-batch coordination: 24, 36 and 48 jars to box into the SAME count of equal boxes — find every workable box count, the greatest, and the per-batch fills at the greatest.", hint: "The box count must divide all three: the common factors of 24, 36, 48 — {1, 2, 3, 4, 6, 12} — workable counts: 1, 2, 3, 4, 6, 12; the greatest: 12. Fills at 12: 24 ÷ 12 = 2, 36 ÷ 12 = 3, 48 ÷ 12 = 4 jars per box." },
      { q: "C3. Essay: the anatomy's two ends. Connect factors and multiples as one relationship (the coin), the LCM and GCD as its two working tools (the meeting and the split, tied by the seesaw), and the divisibility tests as the anatomy read at sight; end with the chapter's sentence: 'factor and multiple are one fact read from both ends — and the tools meet where the readings agree.'", hint: "The coin: 4 × 6 = 24 read from the small side (factors) and the large side (multiples). The tools: the LCM finds where two multiple-chains first agree; the GCD finds where two factor-lists last overlap — and LCM × GCD = product ties them. The tests: last digit, digit sum, last two — the membership questions answered by glances. The sentence closes: structure, not trial." },
    ],
  },

  revision: [
    "A factor divides cleanly: 4 is a factor of 24 (24 ÷ 4 = 6, no remainder); 5 is not (24 ÷ 5 = 4 r 4).",
    "Every factor pair is an array rectangle: 24 = 1 × 24, 2 × 12, 3 × 8, 4 × 6 — the shapes the number can take.",
    "The mirror: pairs straddle the square root — hunt candidates 1, 2, 3... to √n; each clean division gives BOTH members; stop when candidate² > n.",
    "A perfect square's factor count is ODD — the mirror pair meets: 36 = 6 × 6, nine factors.",
    "A multiple is the times-table row: 6, 12, 18, 24, 30... — the skip-counting chain, unending.",
    "The coin: '4 is a factor of 24' and '24 is a multiple of 4' are ONE fact. Factors at most the number; multiples at least it.",
    "A common multiple is a shared table-row: 12 and 24 for 4 and 6; the LCM is the first — the meeting day, the fitting tray, the fractions' common denominator.",
    "The larger-chain walk: LCM(8, 12) — the 12s tested: 12 fails ÷ 8, 24 works: 24.",
    "A common factor is a shared divisor; the GCD is the greatest — the largest fair split, the one-step simplifier.",
    "The top-down GCD test: the smaller's factors from the top, the first that divides the larger: GCF(24, 36) = 12.",
    "The seesaw: LCM × GCD = the product — 12 × 2 = 24 = 4 × 6; a shortcut and a check, one structure.",
    "Coprime numbers (GCD 1) meet at their product: LCM(3, 4) = 12 — no shared factor, the latest possible meeting.",
    "Last-digit tests: 2 (ends 0, 2, 4, 6, 8), 5 (ends 0, 5), 10 (ends 0) — the tens subtract away; the last digit decides.",
    "Digit-sum tests: 3 and 9 — 'every ten hides a nine': the number and its digit sum carry the same remainder.",
    "The 4-test on the last two digits (every hundred divides by 4); the 8-test on the last three — the powers of two, one digit deeper apiece.",
    "7 has no easy test — the honest note: some candidates earn their trial division.",
    "The stall's chains: the pack menu (factor pairs), the calendar (LCM rhythm), the simplification (GCD engine) — structure spent on real plans.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the LCM is the scheduler's constant — the batch cadence, the payroll cycle, the cache-refresh interval that must re-align (two jobs every 4 and 6 hours collide on the LCM: 12 — and the collision is either scheduled or it is an incident). The GCD is the reducer's engine — every ratio in every report ('42 of 56 rows passed') simplified by it, fully, in one step. And the divisibility tests are the data-quality glances: a 'unique ID' column where every value should divide by 10, checked at sight before any join runs. Structure questions are the FDE's quietest and most common work.",
    "Programming: the GCD is literally in the standard library (math.gcd, and the LCM beside it) because it is that load-bearing — fraction libraries reduce by it, cryptography is BUILT on it (Course 1's RSA: the key schedule's whole security rests on GCD structure over enormous numbers), and the LCM schedules everything from garbage collection to animation frame-rates. The digit-sum test is the checksum in costume: modulo-9 arithmetic IS the cast, and the cast IS a remainder — the machine's parity bits and hash checks run the same idea at scale.",
    "Data work: 'does it segment evenly?' is a factor question (can 1,440 rows split into 12 equal panels? 1,440 = 12 × 120 ✓ — the factor structure answers before any split runs), and the common-denominator work of combining rates (per-day × per-week) is LCM work wearing units. The GCD reduces ratios honestly ('the model is 18/24 = 3/4 as large' — reduced, not approximated), and the at-sight tests catch the classic data bug: the column that should be all-even and isn't.",
    "AI: batching and sharding run on factor structure (N examples, batch size B: the last partial batch of N mod B — the remainder, and the drop-vs-keep decision), and the learning-rate schedules re-align on LCMs (warmup every k steps, decay every m: the combined rhythm is LCM(k, m)). The tokeniser's vocabulary sizes are chosen partly by divisibility (clean power-of-two buckets for the hardware), and the checksummed training runs carry this chapter's cast logic in spirit on every shard.",
    "Your next step in this module: Chapter 6 — Prime and Composite Numbers. The factor lists' atoms, isolated: the numbers that cannot be broken (2, 3, 5, 7...), the composites they build, the sieve that finds them, and the factor tree that takes any number apart to its atoms — the anatomy's finest cut, and the foundation of the machine's own security.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The hunt of 36: test 1 (1 × 36), 2 (2 × 18), 3 (3 × 12), 4 (4 × 9), 6 (6 × 6 — the mirror MEETS); stop at 6 (6² = 36: the candidate's square equals the number — the hunt's boundary). Factors: 1, 2, 3, 4, 6, 9, 12, 18, 36.",
        "The square question: 36 = 6 × 6 IS a perfect square, and the factor count shows it — NINE factors, an odd count: the mirror pair meets at the root, unpaired. (Non-squares have even counts: 24's eight.) The signature is structural, not memorised.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The coin, both readings: 6 × 7 = 42 — '6 is a factor of 42, and 42 is a multiple of 6; 7 is a factor of 42, and 42 is a multiple of 7.' One multiplication, four true statements.",
        "9 × 11 = 99 — '9 and 11 are factors of 99; 99 is a multiple of each.' And the flip-test: 'Is 11 a multiple of 99?' NO — the roles are reversed: 11 is the FACTOR (the divider, at most the number); 99 is the MULTIPLE (the divided-into, at least its factors). The size-and-role sentence settles every flip.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "4,032, tested at sight: ends 2 — EVEN, a multiple of 2; not a multiple of 10 (does not end 0). Digit sum 4 + 0 + 3 + 2 = 9 — a multiple of 9 (4,032 = 9 × 448), and hence of 3 (4,032 = 3 × 1,344). Last two digits 32: 32 ÷ 4 = 8 ✓ — a multiple of 4 (4,032 = 4 × 1,008).",
        "The verdicts with reasons: 2 ✓ (ends 2 — the tens subtract away); 3 ✓ and 9 ✓ (digit sum 9 — every ten hides a nine); 4 ✓ (last two 32 — every hundred divides by 4); 10 ✗ (ends 2, not 0). Five memberships, zero divisions — the sieve at work.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "LCM(6, 8) by the larger-chain walk: the 8s — 8 (8 ÷ 6 unclean: not a multiple of 6), 16 (16 ÷ 6 unclean), 24 (24 ÷ 6 = 4 ✓): LCM = 24. The use named: the 24-tray is the smallest that boxes by 6 (four boxes) AND crates by 8 (three crates) — the fitting tray.",
        "The seesaw: GCF(6, 8) = 2 (the shared factors of 6 and 8 are 1 and 2); LCM × GCD = 24 × 2 = 48 = 6 × 8 ✓ — the product, as the identity demands. Both roads, one meeting.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "GCF(42, 56), top-down: the smaller's factors from the top — 42 fails (56 ÷ 42 unclean), 21 fails (56 ÷ 21 unclean), 14 works (56 ÷ 14 = 4): GCD = 14.",
        "The double use: the box count — 14 boxes: the 42-jar batch fills 3 per box (42 ÷ 14), the 56-jar fills 4 per box (56 ÷ 14): the largest equal box count both batches serve. The label: 42/56 ÷ 14 = 3/4 — the batches' ratio, fully reduced in one step by the same 14. One structure, two uses, both spent.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "5,835, the full sieve: ends 5 — a multiple of 5 (5,835 = 5 × 1,167); NOT even, NOT a multiple of 10. Digit sum 5 + 8 + 3 + 5 = 21, and 2 + 1 = 3 — a multiple of 3 (5,835 = 3 × 1,945), NOT of 9 (21 is not a multiple of 9). Last two digits 35: 35 ÷ 4 = 8 r 3 — not a multiple of 4.",
        "1,001, the sieve's honest failure: ends 1 (not 2, 5, or 10); digit sum 2 (not 3 or 9); last two 01 (not 4) — none of the six tests fires. 1,001 earns its trial divisions — and its atoms are the awkward family: 1,001 = 7 × 11 × 13, three primes with no easy test, the number the sieve famously fails.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The batch of 60, hunted by the mirror: pairs 1 × 60, 2 × 30, 3 × 20, 4 × 15, 5 × 12, 6 × 10 — then 7 fails (60 = 7 × 8 + 4) and 8² = 64 > 60: stop. Twelve factors, six pairs, six tests.",
        "The shelf's limit (boxes of at most 8): the box sizes on the menu are the smaller members — 1, 2, 3, 4, 5, 6 all fit; the menu serves six box sizes.",
        "The LCM question, checked against the menu: the smallest tray that boxes by 6 AND crates by 8 is LCM(6, 8) = 24 — and 24 is NOT on 60's menu (24 does not divide 60: 60 = 24 × 2 + 12): the 60-tray boxes by 6 (6 × 10) but crates by 8 only with a remainder (60 ÷ 8 = 7 r 4). The menu and the meeting answer different questions: the factor list says what ONE number does; the LCM says what TWO numbers share — and the 24-tray is a different tray.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The common factors of 24, 36 and 48: 24's factors {1, 2, 3, 4, 6, 8, 12, 24}; 36's {1, 2, 3, 4, 6, 9, 12, 18, 36}; 48's {1, 2, 3, 4, 6, 8, 12, 16, 24, 48} — the overlap: {1, 2, 3, 4, 6, 12}. Every workable box count: 1, 2, 3, 4, 6, or 12.",
        "The greatest: 12 — the GCD of all three. The fills at 12: 24 ÷ 12 = 2 jars, 36 ÷ 12 = 3 jars, 48 ÷ 12 = 4 jars per box — three batches, one box count, nothing left in any.",
        "The structure note: the GCD of three numbers is found exactly as of two — the shared divisors, greatest — and the fills (2, 3, 4) share no further factor but 1: the batches are coprime at the box level, the coordination as tight as it can be.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The coin is the chapter's foundation: 4 × 6 = 24 is one fact with two readings — from the small side ('4 and 6 are factors of 24': the dividers, at most the number), from the large side ('24 is a multiple of 4 and of 6': the divided-into, at least its factors). Factor and multiple are not two ideas but one relationship seen from its two ends — and every flip ('12 is a factor of 3') is the reading taken from the wrong end.",
        "The two tools are the relationship's working hands: the LCM asks where two MULTIPLE chains first agree (the 4s and 6s meet at 12 — the meeting day, the fitting tray, the fractions' common denominator: Module 1's twelfths, now with its name and reason), and the GCD asks where two FACTOR lists last overlap (24 and 36 share down to 12 — the largest fair split, the one-step simplifier: 8/12 ÷ 4 = 2/3, the engine Module 1 ran piecewise). The seesaw ties them: LCM × GCD = product — the meeting and the split are the two ends of one structure, exactly as factor and multiple are.",
        "The tests are the anatomy read at sight: the last digit settles 2, 5 and 10 (the tens subtract away — the leftover decides); the digit sum settles 3 and 9 (every ten hides a nine — the remainder travels); the last two digits settle 4 (every hundred divides by 4 — the halving road explained). Six memberships, zero divisions — and the honest note that 7 earns its trial: the sieve is powerful, not magical.",
        "The sentence, and the chapter closed: factor and multiple are one fact read from both ends — and the tools meet where the readings agree. The LCM is the multiple side's agreement; the GCD is the factor side's; the seesaw is their handshake. The anatomy is owned, and Chapter 6 takes it to the atoms.",
      ],
    },
  ],

};
