// Course 2 (fm) — Module 2 Chapter 4 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the grammar, the cycle, the judgement — tested from naming to computing to deciding. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the four parts of 87 ÷ 6 = 14 r 3 in story words, and run the two-move check.", hint: "Dividend 87 (the rolls), divisor 6 (the shops or bag-size), quotient 14, remainder 3. Check: 14 × 6 + 3 = 87." },
      { q: "B2. Short division by the chant, carries written: 3,469 ÷ 7 — then the two-move check.", hint: "3 ÷ 7 = 0 r 3; 34 ÷ 7 = 4 r 6; 66 ÷ 7 = 9 r 3; 39 ÷ 7 = 5 r 4 → 495 r 4. Check: 495 × 7 = 3,465, + 4 = 3,469 ✓." },
      { q: "B3. The wall, in full: why is 7 ÷ 0 refused, both pictures and the mirror — and why is 0 ÷ 7 fine?", hint: "Among 0 shares: nothing handed to no one — no answer. Into groups of 0: the groups never fill — no answer. Mirror: what times 0 makes 7? The annihilator says nothing. Door: 0 ÷ 7 = 0 — nothing shared among seven is nothing each: defined." },
    ],
    intermediate: [
      { q: "I1. Run the cycle with the sentence spoken at every ask: 342 ÷ 12 — then the two-move check.", hint: "Widen: 34 ÷ 12 = 2 (24; 10, bring down 2); 102 ÷ 12 = 8 (96; 6). Quotient 28 r 6. Check: 28 × 12 = 336, + 6 = 342 ✓." },
      { q: "I2. The balance move, then the cycle: 96 ÷ 0.85 — to two decimal places, with the size signature said first.", hint: "Signature: dividing by less than one ENLARGES — the answer must exceed 96. Balance: 9,600 ÷ 85. Cycle: 960 ÷ 85 = 11 (935; 25; bring down → 250); 250 ÷ 85 = 2 (170; 80; → 800); 800 ÷ 85 = 9 (765; 35; → 350); 350 ÷ 85 = 4 (340; 10). Answer: 112.94 (2 dp)." },
      { q: "I3. The head-roads, spoken: 2,916 ÷ 4 by halving (with the doubling-back check); 450 ÷ 15 by friendly factors; 87 ÷ 6 by chunking.", hint: "Halvings: 1,458, 729; check 729 × 4 = 2,916. Factors: 450 ÷ 5 = 90, ÷ 3 = 30. Chunks: ten sixes 60 (27 left), four sixes 24 (3 left): 14 r 3." },
    ],
    challenging: [
      { q: "C1. The break-even, direct and reconciled: 96 ÷ 0.85 by balance and cycle to 2 dp — then the whole-roll check (112 × 0.85 and 113 × 0.85), and the one-sentence verdict that uses both.", hint: "96 ÷ 0.85 = 112.94 (2 dp) — the exact boundary. 112 × 0.85 = 95.20 (does not cover); 113 × 0.85 = 96.05 (passes). Verdict: 'the day pays from the 113th roll — the boundary exact to the penny, the first payable count whole.'" },
      { q: "C2. The three verbs on one number, full sentences: 250 ÷ 8 — exists (bundles delivered), covers (packs bought), exact — and then the per-unit chain beside it: 34.50 over 24 jars (exact, cover-price, and the phantom-margin check if rounded early).", hint: "Exists: 31 bundles, 2 stay. Covers: 32 packs (248 is short; 256 covers, 6 spare). Exact: 31.25. Chain: 34.50 ÷ 24 = 1.4375 exact; cover price 1.44; early-rounded check: 24 × 1.44 = 34.56 — six phantom cents." },
      { q: "C3. Essay: the mirror completed. Connect division to multiplication exactly as subtraction connected to addition (the missing-factor reframe; the two-move check as the reframe run forward), the balance move to the multiply-both licence, and the wall to the annihilator; end with the module's sentence: 'four verbs, two mirrors — and every answer rebuilt by its own inverse.'", hint: "Subtraction was the missing addend; division is the missing factor — and the checks (addition-back; quotient × divisor + remainder) are the mirrors run forward. The balance move scales both sides, exactly as fractions preserved value. The wall stands because 0 × anything = 0. The sentence: the module's operations now form two mirror-pairs, each with its identity, its laws and its check." },
    ],
  },

  revision: [
    "Division shares or groups: 87 ÷ 6 = 14 r 3 — dividend (87), divisor (6), quotient (14), remainder (3).",
    "Two directions: sharing ('how many each?' — the divisor is the number of shares) and grouping ('how many groups?' — the divisor is the group size). Same arithmetic; the story says which.",
    "The missing factor: 96 ÷ 0.85 asks 'what times 0.85 makes 96?' — division is multiplication, read backwards.",
    "The two-move check: quotient × divisor + remainder = dividend — 14 × 6 + 3 = 87 — all four parts in one sentence.",
    "Short division: left to right, each position's remainder carried small and spoken: 5,835 ÷ 6 = 972 r 3.",
    "The cycle: ASK (the missing factor, position by position) · MULTIPLY · SUBTRACT · BRING DOWN — four moves per quotient digit, the shopkeeper's sentence.",
    "Every dividend digit earns a quotient digit — some earn a ZERO: 3,507 ÷ 7 = 501 (the zero written, never skipped).",
    "Decimal finishes: the point and zeros added, the cycle continued — 87 ÷ 6 = 14.5; 34.50 ÷ 24 = 1.4375.",
    "The balance move: dividing by a decimal scales BOTH numbers — 96 ÷ 0.85 = 9,600 ÷ 85 — the multiply-both licence, working for division.",
    "Dividing by less than one ENLARGES: the size signature on quotients — 96 ÷ 0.85 must exceed 96.",
    "The wall: division by zero is undefined — 'what times 0 makes 5?' The annihilator says nothing does. The door is one-way: 0 ÷ 5 = 0 is fine.",
    "Chunking: friendly groups subtracted — 87 = 60 + 24 + 3 → ten sixes and four sixes, three over → 14 r 3; 96 ÷ 0.85 by money chunks → 112, 0.80 short of 113.",
    "The halving road: ÷ 4 as two halvings (2,916 → 1,458 → 729); friendly factors: ÷ 15 as ÷ 5 ÷ 3 (450 → 90 → 30).",
    "The remainder's three verbs: EXISTS — round down (31 bundles delivered); COVERS — round up (32 packs bought); EXACT — decimal finish (31.25). The verb decides; the sentence states the direction.",
    "Per-unit chains: join the costs, divide by the count, round ONCE at the final line — 34.50 ÷ 24 = 1.4375 exact; cover 1.44; early rounding mints phantom cents (24 × 1.44 = 34.56).",
    "The break-even, found directly: 96 ÷ 0.85 = 112.94 (2 dp) — the 113rd roll is the first that pays (113 × 0.85 = 96.05; 112 × 0.85 = 95.20).",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the per-unit cost is the FDE's daily bread — cost per transaction, per user, per row — and the premature-rounding bug is the classic dashboard error (unit costs rounded at the source, then summed: the phantom cents that make the total disagree with the ledger). The three-verb remainder kit is the engineer's provisioning logic: capacity planning rounds UP (must cover), delivered counts round DOWN (exists), and rates carry exact figures to the final line. And every rate in every model is a division guarded by the wall: the 'if count = 0' check before the average, the #DIV/0! that ships to a client only once in a career.",
    "Programming: integer division and modulo are this chapter, wired — 250 // 8 = 31 and 250 % 8 = 2 are the quotient and remainder as first-class values, and the zero-trap is the division-by-zero exception that crashes programs (the wall, enforced by hardware). The balance move is how float division relates to integer scaling, and the two-move check is the assert in division code: quotient × divisor + remainder == dividend, a one-line invariant that catches a whole class of bugs.",
    "Data work: every average is a division (sum ÷ count) and the empty-set average is the wall in production (the report that shows NaN or crashes the pipeline — the 'if count = 0' guard is the professional's seatbelt). Per-unit metrics (revenue per user, error per thousand) run the premature-rounding risk at scale, and the chunking habit is the analyst's sampling instinct: friendly blocks, running leftover, boundary visible.",
    "AI: batching is a division decision (how many batches for N examples, and the last partial batch — keep or drop: exists vs exact), and distributed training splits work by division across devices with the remainder honest (the shard that takes one extra step). Loss normalisation is a per-unit chain (sum of losses ÷ count of examples — rounded never, carried exact), and the wall appears in the wild wherever a denominator can go to zero (a metric on an empty class).",
    "Your next step in this module: Chapter 5 — Understanding Factors and Multiples. The division chapter's friendly factors (÷ 15 as ÷ 5 ÷ 3) open the door to the structure behind them: which numbers divide which, the factor pairs, the multiples' families, and the divisibility tests that make mental arithmetic fast. Ben's training moves from the verbs to the numbers' own anatomy.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The parts, in story words: dividend 87 — the rolls being shared (the total); divisor 6 — the shops (sharing) or the bag-size (grouping); quotient 14 — each shop's share, or the count of full bags; remainder 3 — the rolls that cannot make another full share.",
        "The two-move check: 14 × 6 + 3 = 84 + 3 = 87 ✓ — the quotient and divisor multiplied (Chapter 3), the remainder added (Chapter 1), the dividend rebuilt. All four parts in one sentence; the division is proved.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The chant, carries written: 3 ÷ 7 = 0 r 3 (nothing written; the 3 carried small beside the 4); 34 ÷ 7 = 4 r 6 ('four sevens are twenty-eight, six over'); 66 ÷ 7 = 9 r 3 ('nine sevens are sixty-three, three over'); 39 ÷ 7 = 5 r 4. Quotient: 495 remainder 4.",
        "The check: 495 × 7 = 3,465, + 4 = 3,469 ✓ — the two moves, the dividend rebuilt, the dropped carry that would have ruined it hunted and found absent.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The wall, both pictures: SHARING — '7 rolls among 0 shares: nothing is handed to no one — the question hands out nothing, and no answer exists.' GROUPING — '7 rolls into bags of 0: each bag holds nothing, so no number of bags ever holds 7 — no answer.'",
        "The mirror: 7 ÷ 0 asks 'what factor times 0 makes 7?' — and the annihilator (0 × anything = 0, Chapter 3) says nothing does. A question with no answer is refused, not invented-for.",
        "The one-way door: 0 ÷ 7 = 0 — nothing shared among seven is nothing each: defined, harmless. The wall belongs to the divisor alone: zero AS the divisor is the forbidden case, zero AS the dividend is just an empty start.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The cycle, sentence spoken: ASK 'how many twelves in 3?' — none, so widen: 'in 34?' — two. MULTIPLY 2 × 12 = 24. SUBTRACT 34 − 24 = 10. BRING DOWN the 2 → 102. ASK 'in 102?' — eight. MULTIPLY 8 × 12 = 96. SUBTRACT 102 − 96 = 6. BRING DOWN — nothing: the 6 is the remainder.",
        "Quotient: 28 r 6. The check: 28 × 12 = 336, + 6 = 342 ✓. Two asks, two cycles of the four moves, the sentence carrying the columns throughout.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The size signature, said first: 'dividing by less than one ENLARGES — the answer must be MORE than 96.' Any landing below 96 fails before the working begins.",
        "The balance move: × 100 both — 96 ÷ 0.85 = 9,600 ÷ 85 (the divisor whole, the quotient's value unchanged).",
        "The cycle: 960 ÷ 85 = 11 (11 × 85 = 935; 960 − 935 = 25; bring down → 250); 250 ÷ 85 = 2 (170; 80; → 800); 800 ÷ 85 = 9 (765; 35; → 350); 350 ÷ 85 = 4 (340; 10 — the finish at two places). Answer: 112.94 (2 dp) — 'more than 96, as the signature demanded; the boundary exact to the penny.'",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The halving road: 2,916 ÷ 4 — halve: 1,458; halve: 729. The doubling-back check: 729 × 4 = 2,916 ✓ (two doublings return the original — the road's own reverse).",
        "Friendly factors: 450 ÷ 15 — 'fifteen is five times three: ÷ 5 gives 90, ÷ 3 gives 30.' The licence: dividing by a product divides by its factors, in any order.",
        "Chunking: 87 ÷ 6 — 'ten sixes is 60 (27 left); four more sixes is 24 (3 left): fourteen, three over.' Three roads, three landings, all checked by their own reverses — the head's division, owned.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The direct computation: 96 ÷ 0.85 = 9,600 ÷ 85 = 112.94 (2 dp) — the exact break-even boundary, its tail repeating forever (112.9411...).",
        "The whole-roll check: 112 × 0.85 = 95.20 — does not cover the 96.00; 113 × 0.85 = 96.05 — passes it. The first payable count is 113.",
        "The one-sentence verdict: 'the day pays from the 113th roll — the boundary exact to the penny (112.94), the first payable count whole (113), and each way of saying it checks the other.' Chapter 3's promise and Chapter 4's computation, reconciled.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The three verbs on 250 ÷ 8 = 31 r 2 (exact 31.25): EXISTS — '31 complete bundles go out; 2 flyers stay in the bag' (round down — count what is there). COVERS — '31 packs hold 248, two short: BUY 32 — 256 covers, 6 spare' (round up — must be enough). EXACT — '31.25 bundles' worth: the truth between the decisions' (the decimal finish).",
        "The per-unit chain: 34.50 ÷ 24 = 1.4375 exact (the cycle finished to four places); the covering price: 1.44 — rounded UP at the final line, the price must cover.",
        "The phantom-margin check: rounding early to 1.44 and multiplying back gives 24 × 1.44 = 34.56 — six cents of cost that do not exist, minted by rounding before the final line. The discipline: carry 1.4375 exact, round once, and the chain's totals rebuild (1.4375 × 24 = 34.50 ✓).",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The mirrors, both levels: subtraction was the join's missing addend (42 − 18 asks 'what joins 18 to make 42?'), and division is the repeat's missing factor (96 ÷ 0.85 asks 'what times 0.85 makes 96?'). The checks are the mirrors run forward: addition-back rebuilds the minuend; quotient × divisor + remainder rebuilds the dividend — and the two-move check's SECOND move (adding the remainder) is division's honesty beyond addition's: the mirror returns the leftover too.",
        "The balance move is the multiply-both licence, working its third job: Module 1's fractions preserved value by scaling top and bottom; Module 1's decimals shifted the point; and now the division scales divisor and dividend together (96 ÷ 0.85 = 9,600 ÷ 85) — one licence, three costumes, the quotient's value standing still throughout.",
        "The wall is the annihilator's shadow: division by zero is refused because 0 × anything = 0 — no factor rebuilds a non-zero dividend, and a question with no answer is refused, not invented-for. The wall completes the module's map of the number zero: harmless joined, destructive repeated, forbidden divided-by — three jobs, told apart, all owned.",
        "The sentence, and the module's operations complete: four verbs, two mirrors — the join and its remove, the repeat and its share — and every answer rebuilt by its own inverse. Ben's training has all four verbs now; the next chapters sharpen the STRUCTURE (which numbers divide cleanly — factors; which cannot be broken — primes) and the ORDER (BODMAS) before the module's estimation capstone.",
      ],
    },
  ],

};
