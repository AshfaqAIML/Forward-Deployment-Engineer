// Course 2 (fm) — Module 2 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the laws, the columns, the head and the checks — tested from naming to cascading to signing a page. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the parts of 149 + 267 = 416, and state the three laws of freedom in one line each.", hint: "Addends 149 and 267, sum 416. Commutative: order free (149 + 267 = 267 + 149). Associative: grouping free. Identity: + 0 changes nothing." },
      { q: "B2. Work 68 + 27 with the exchange sentence spoken on the carry — then the same sum by the head, making a landmark.", hint: "Columns: ones 8 + 7 = 15 ('five stay, one ten up'); tens 6 + 2 + 1 = 9 → 95. Head: 68 + 2 makes 70; 70 + 25 = 95." },
      { q: "B3. Use each head-strategy once, the move spoken: 8 + 7 (making ten); 29 + 46 (compensation); 42 + 31 (breaking apart).", hint: "8 needs 2: 10 + 5 = 15. 29 → 30: 30 + 46 = 76, return 1: 75. 42 + 31: 40 + 30 = 70; 2 + 1 = 3; 73." },
    ],
    intermediate: [
      { q: "I1. The cascade: 2,785 + 1,689 — estimate first, columns with every carry written, cast, compare.", hint: "Estimate ≈ 4,500. Ones 14; tens 7 + 8 + 1 = 16; hundreds 7 + 6 + 1 = 14; thousands 2 + 1 + 1 = 4 → 4,474. Casts: 2+7+8+5 = 22 → 4; 1+6+8+9 = 24 → 6; 4 + 6 = 10 → 1; total 4+4+7+4 = 19 → 1 ✓." },
      { q: "I2. Run the four-row till with a written running total, anchored: 62.15 + 38.90 + 47.50 + 21.45 — and cast the page.", hint: "Running: 101.05, 148.55, 170.00. Casts (ignore points): 6215 → 5; 3890 → 2; 4750 → 7; 2145 → 3; join 5 + 2 + 7 + 3 = 17 → 8; total 17000 → 8 ✓." },
      { q: "I3. Prove the commutative law on a real pile and DISPROVE it for subtraction: 42 + 18 vs 18 + 42, then 42 − 18 vs 18 − 42 — say what the second pair shows.", hint: "Both orders give 60 (the tray turned). But 42 − 18 = 24 while 18 − 42 goes below zero — subtraction is directional: order matters, the larger must lead (until the debt numbers of Chapter 2's last lesson arrive)." },
    ],
    challenging: [
      { q: "C1. The week's page, signed end to end: takings 186.40, 154.75, 198.20, 175.60, 242.85 — estimate, running total, cast, and the rent question (rent 950).", hint: "Estimate ≈ 960. Running: 341.15, 539.35, 714.95, 957.80. Casts: 1, 4, 2, 1, 3 → 11 → 2; total 957.80 → 29 → 11 → 2 ✓. Rent: covered, 7.80 spare." },
      { q: "C2. Design a nines-cast card for a colleague: state the rule in three lines, show one worked example, and write the honest limitation (what the cast cannot catch) with its counter-example.", hint: "Rule: digit-sum every addend, reduce (nine casts to nothing), join the casts, reduce again; the total's cast must match. Example: 347 + 528 = 875 (casts 5, 6 → 2; total 2 ✓). Limitation: digit-swaps preserve the cast — 347 typed 374 still casts 5. So: the cast screens, the reverse proves." },
      { q: "C3. Essay: addition as the root of the arithmetic family. Connect subtraction (the join undone), multiplication (repeated joins, Chapter 3), and the running total to the associative law; end with the chapter's sentence: 'any order, any grouping, zeros skipped — and every sum signed.'", hint: "Subtraction finds the missing addend (42 − 18 asks 'what joins 18 to make 42?'). Multiplication is equal addends (6 × 24 = 24 + 24 + ...). The running total is the associative law on a page. The sentence: the three freedoms plus the checking discipline — the craft complete." },
    ],
  },

  revision: [
    "Addition joins quantities: 24 + 18 = 42 — addends, plus sign, sum; the story says 'brought together.'",
    "The commutative law: order does not change the sum — 24 + 18 = 18 + 24; the tray turned. The counter chooses the friendly order.",
    "The associative law: grouping does not change the sum — (20 + 13) + 7 = 20 + (13 + 7); the running total is this law on a page.",
    "Zero is the identity: 42 + 0 = 42 — empty rows skipped, never feared.",
    "Column craft: positions aligned, right to left, every carry WRITTEN and SPOKEN — 'fifteen: five stay, one ten up.'",
    "A carry is a ladder exchange at the fixed rate: ten ones become one ten. The sentence pins it to its column.",
    "Carry cascades chain: 1,847 + 2,968 = 4,815 — three carries, all written, the chain unbroken; the estimate stands guard (≈ 4,800).",
    "Many addends run by running total: 341.15 → 539.35 → 714.95 → 957.80 — every landing written, drift findable in its line.",
    "The friendly pairs first: the freedom laws license pairing rows that near-make tens and hundreds — count the easy money first.",
    "Money joins anchor the points: rewrite to two places, stack point-under-point, draw the vertical line — 4.85 + 2.37 = 7.22.",
    "Making tens: move the piece that completes a landmark — 47 + 38 = 50 + 35 = 85; the move is a regrouping, the sum stands still.",
    "Compensation: round, add, return — 29 + 46 = 30 + 46 − 1 = 75. The borrow and the return are one move with two beats.",
    "Breaking apart: join by place — 347 + 528 = 800 + 60 + 15 = 875; Module 1's dissection, run forward in the head.",
    "The reverse check: subtract an addend back out — 875 − 528 = 347; the join undone is the join proved.",
    "The nines cast: digit-sum each addend, reduce (nine casts to nothing), join, reduce; the total must match — 347 → 5, 528 → 6, casts 2; 875 → 2 ✓.",
    "The cast catches a wrong digit; it MISSES digit-swaps (347 vs 374 cast alike) — so the cast screens and the reverse proves, and the professional runs both.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's reconciliation files are this chapter at scale — hash totals on files (the nines cast's industrial descendant: 'sum the record counts, compare with the transfer total'), running totals on ledger pages (every landing written, every drift findable in its line), and the multi-road check on anything that ships ('the SQL total, the spreadsheet total, and the report total must agree — three roads, one landing'). The dropped carry becomes the reconciliation break that costs an afternoon; the written-carry discipline becomes the audit trail that saves it.",
    "Programming: the associative law is why parallel summation works at all — a cluster splits a million-row sum into shards, adds each (any grouping), and joins the partials: the law guarantees the result. Floating-point breaks the spirit of the law (0.1 + 0.2 + 0.3 ≠ 0.3 + 0.2 + 0.1 in float — order changes rounding), which is why financial code sums pennies as integers and sorts before summing: the commutative law, defended by design.",
    "Data work: every dashboard is a running total wearing pixels — the 'total revenue' tile is a sum whose subtotals live in the query plan, and the analyst's sanity check is the cast in spirit (sum the parts, compare the whole). The classic data bug is the drifting join: a row counted twice by a merge (the eye-skip of the tall column) — and the fix is the running total's discipline at query level: group, subtotal, reconcile.",
    "AI: training loss is averaged over batches — a many-addend sum whose running average must not drift over millions of steps, and the gradient accumulators are running totals with the associative law load-bearing (accumulated in any shard order). The nines cast has a direct descendant too: gradient checksums in distributed training ('do the shards' gradients sum to the expected norm?') — a wrong digit in one shard caught in seconds, not epochs.",
    "Your next step in this module: Chapter 2 — Subtraction, the join undone. Ben's training continues with the remove verb: the missing addend, the borrow as the ladder descended, and the change-giving that meets the public every day. Addition's reverse-check becomes subtraction's definition; the family tree grows its second branch.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The parts: addends 149 and 267, plus sign between, sum 416.",
        "The three laws, one line each: commutative — order free: 149 + 267 = 267 + 149 (the tray turned). Associative — grouping free: add three addends in any bracketing, the sum stands. Identity — zero changes nothing: 416 + 0 = 416. Three freedoms, and together they license every reordering and running total in the chapter.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The columns, spoken: ones — 8 + 7 = 15: 'five stay, one ten up' (the 5 written, the small 1 above the tens). Tens — 6 + 2 + 1 = 9. Sum: 95.",
        "The head, by landmark: 68 needs 2 to make 70, and 27 has 2 to spare — 70 + 25 = 95. One move, no carries held, the same landing as the page: the two roads agreeing is itself a check.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "Making ten: 8 + 7 — the 8 needs 2, the 7 has 2 to spare: 10 + 5 = 15.",
        "Compensation: 29 + 46 — round the 29 up: 30 + 46 = 76; return the borrowed 1: 75. Both beats of the move spoken.",
        "Breaking apart: 42 + 31 — tens 40 + 30 = 70; ones 2 + 1 = 3; joined: 73. Three strategies, three moves, three landings — the head's toolkit, named.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Estimate: 2,800 and 1,700 — about 4,500. The columns, every carry written: ones 5 + 9 = 14 (write 4, carry 1); tens 8 + 8 + 1 = 17 (write 7, carry 1); hundreds 7 + 6 + 1 = 14 (write 4, carry 1); thousands 2 + 1 + 1 = 4. Sum: 4,474 — and the compare: 'about 4,500, exact 4,474 — close, accept.'",
        "The cast: 2,785 → 2+7+8+5 = 22 → 4; 1,689 → 1+6+8+9 = 24 → 6; casts join 4 + 6 = 10 → 1. The total 4,474 → 4+4+7+4 = 19 → 10 → 1 ✓. The sum stands, screened and framed.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The running total, anchored: 62.15 + 38.90 = 101.05; + 47.50 = 148.55; + 21.45 = 170.00. Three subtotals on the page, every landing written.",
        "The cast (points ignored for the check): 6215 → 6+2+1+5 = 14 → 5; 3890 → 20 → 2; 4750 → 16 → 7; 2145 → 12 → 3; casts join 5 + 2 + 7 + 3 = 17 → 8. The total 17000 → 8 ✓. The page stands — and the round 170.00 itself is a small signal that the rows paired kindly (38.90 + 21.10 would have been the perfect pair; the running total earned the round honestly).",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The law proved: with any two piles (42 and 18 of anything), counting pile-A-first gives 60; pile-B-first gives 60; counted loose together, 60. The tray turns; the amount does not move. 42 + 18 = 18 + 42 = 60.",
        "The counter-example: 42 − 18 = 24, but 18 − 42 cannot be done in the counting numbers — the second asks 'what joins 42 to make 18?' and no counting number does. Subtraction is directional: the larger must lead (the below-zero answers are Chapter 2's debt numbers, arriving later in the module's story).",
        "What the pair shows: the commutative law is a privilege of the join, not a property of all operations. Order-free grouping is exactly what lets the trader count the easy money first — and exactly what the remove verb must live without, which is why its discipline (right to left, borrowing, the larger first) is stricter.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "Estimate: 190 + 150 + 200 + 180 + 240 ≈ 960 — the page must land near 960, and the rent question (950) is 'near-miss: check carefully.'",
        "The running total: 186.40 + 154.75 = 341.15; + 198.20 = 539.35; + 175.60 = 714.95; + 242.85 = 957.80 — four landings written, every carry spoken, the page auditable.",
        "The cast: 18640 → 1; 15475 → 4; 19820 → 2; 17560 → 1; 24285 → 3; casts 1 + 4 + 2 + 1 + 3 = 11 → 2. Total 95780 → 9+5+7+8+0 = 29 → 11 → 2 ✓.",
        "The rent answer: 957.80 against 950 — covered, with 957.80 − 950 = 7.80 spare. Estimate 960 (close), cast 2 = 2 (stands), reverse available — the page is signed.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The card, three lines: (1) Digit-sum every addend and reduce to one digit, casting out nines (nine casts to nothing). (2) Join the addends' casts and reduce again. (3) The total's cast must match — a mismatch means a wrong digit; rework.",
        "The worked example: 347 + 528 = 875. Casts: 347 → 3+4+7 = 14 → 5; 528 → 5+2+8 = 15 → 6; joined 5 + 6 = 11 → 2. The total: 875 → 8+7+5 = 20 → 2 ✓ — the sum stands.",
        "The honest limitation: the cast cannot catch digit-swaps — 347 mistyped as 374 still casts to 5, so a transposition inside one addend slides through. The card's closing line, therefore: 'the cast screens, the reverse proves' — anything that matters gets the subtraction check as well.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The root: addition is the join, and every other operation in the family is defined against it. Subtraction is the join undone — 42 − 18 asks 'what addend joins 18 to make 42?' (answer 24), which is why the reverse-check works: subtracting rebuilds the missing addend. The family's first branch grows downward from the root.",
        "Multiplication is the join repeated: 6 × 24 is 24 + 24 + 24 + 24 + 24 + 24 — six equal addends, compressed. The associative law is what makes the compression legal (any grouping of the six joins gives the product), and it is why the running total on a page of equal rows (six bags at 24) may be totalled as 6 × 24 without re-adding: the law already guarantees the agreement.",
        "The running total is the associative law made visible: a five-row page adds in printed order, friendly pairs, or largest-first — every bracketing lands on the same total, and the page's subtotals are the bracketings written down. The trader who re-orders the page is not taking a risk; the law is holding the rope.",
        "The sentence, and the craft complete: any order, any grouping, zeros skipped — the three freedoms that make addition the most forgiving operation — and every sum signed: estimate framing, columns with spoken carries, the cast screening, the reverse proving. Ben's first verb is mastered, and the module continues with its mirror.",
      ],
    },
  ],

};
