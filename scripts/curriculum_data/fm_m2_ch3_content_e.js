// Course 2 (fm) — Module 2 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the anatomy, the strips, the head-roads — tested from naming to building to chaining the break-even. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the parts of 6 × 24 = 144, expand the product to its join, and state the equal-groups test in one line.", hint: "Factors 6 and 24, product 144. The join: 24 + 24 + 24 + 24 + 24 + 24. The test: 'the story must say EQUAL — identical groups only; unequal addends do not compress.'" },
      { q: "B2. Work 7 × 58 by position with the carry sentence spoken, estimate first.", hint: "Estimate ≈ 420. Ones: 7 × 8 = 56 ('six stay, five tens carry'); tens: 7 × 5 = 35, + 5 = 40 ('zero stays, four hundreds carry'). Product: 406." },
      { q: "B3. The special numbers with their arrays: 7 × 1, 1 × 7, 7 × 0, 0 × 7 — and the place-value echo for 407.", hint: "7; 7; 0; 0 — one row of seven stands; seven empty trays hold nothing. Echo: 407 = 4 × 100 + 0 × 10 + 7 (the zero annihilates the tens while holding the place)." },
    ],
    intermediate: [
      { q: "I1. Build 47 × 23 from strips — both partial products shown, the shift named, the join, the estimate.", hint: "Strips: 47 × 3 = 141; 47 × 20 = 940 (the twenty's zero — shifted one place). Join: 141 + 940 = 1,081. Estimate ≈ 45 × 22 ≈ 990." },
      { q: "I2. The money products, three moves each: 2.5 × 3.20 and 0.25 × 0.4 — cleaned, unsigned, placed, size-signed.", hint: "2.5 × 3.20: clean to 3.2; unsigned 25 × 32 = 800; one + one = two places: 8.00; size 'about 8' ✓. 0.25 × 0.4: unsigned 25 × 4 = 100; two + one = three places: 0.100 = 0.1; size 'a quarter of 0.4' ✓." },
      { q: "I3. The head-roads, swaps spoken: 7 × 8 by doubling; 15 × 18 by halving-doubling; 7 × 99 by the trick; 6 × 7 rebuilt from an anchor.", hint: "7 × 8: 14, 28, 56. 15 × 18: 30 × 9 = 270. 7 × 99: 700 − 7 = 693. 6 × 7: 5 × 7 = 35, plus 7: 42." },
    ],
    challenging: [
      { q: "C1. The three-digit build: 214 × 156 — three strips, shifts named, joined; estimate first; and the annual shortcut on the side: 2,850 × 12.", hint: "Estimate ≈ 200 × 160 = 32,000. Strips: 214 × 6 = 1,284; 214 × 50 = 10,700 (one shift); 214 × 100 = 21,400 (two shifts). Join: 33,384. Annual: 2,850 × 2 = 5,700; 2,850 × 10 = 28,500; total 34,200." },
      { q: "C2. The break-even sketch, full chain: 144 rolls at 0.85, costs 96.00 — takings (three moves), profit, and the boundary checked at 113 and 112 rolls. State what the next chapter's verb will compute directly.", hint: "Takings: unsigned 144 × 85 = 12,240, two places → 122.40. Profit: 122.40 − 96.00 = 26.40. Boundary: 113 × 0.85 = 96.05 (covers); 112 × 0.85 = 95.20 (does not). The direct computation is 96 ÷ 0.85 ≈ 112.9 — division, next chapter." },
      { q: "C3. Essay: multiplication as the join, compressed. Connect the array to the two laws (turn = commutative; strip-cut = distributive), the partial-product method to the distributive law, and the break-even chain to the module's story; end with the chapter's sentence: 'equal groups, compressed; a rectangle's area is the sum of its strips.'", hint: "The array turns (6 × 24 = 24 × 6) and cuts (6 × (20 + 4) = 120 + 24) — the laws are area facts. The column method is the cut, written; the strips ARE the layout's rows. The break-even chain joins all three verbs so far: product (takings), remove (profit), and the previewed division (boundary). The sentence: compression and geometry, one verb." },
    ],
  },

  revision: [
    "Multiplication repeats equal groups: 6 × 24 = 144 — factors, product; the join compressed ('six groups of twenty-four').",
    "The equal-groups test: the story must say EQUAL — identical crates, a price per item; unequal addends do not compress.",
    "The array makes everything visible: 6 rows of 24 — the rows are the groups, the columns are the commutative law, the strip-cuts are the distributive law.",
    "Commutative: 6 × 24 = 24 × 6 — the array turned. Choose the friendlier order.",
    "Associative: factors regroup freely — × 25 as × 100 ÷ 4 (16 × 25 = 400); × 15 as × 10 + half; × 8 as three doublings.",
    "One is the identity (7 × 1 = 7); zero is the ANNIHILATOR (7 × 0 = 0) — zero joined is harmless, zero repeated is nothing.",
    "The placeholder's job is the annihilator's job: 407 = 4 × 100 + 0 × 10 + 7.",
    "One-digit method: right to left, carries spoken — 6 × 24: 'twenty-four: four stay, two tens up' → 144.",
    "Two-digit method, BUILT: 34 × 26 = (34 × 6) + (34 × 20) = 204 + 680 = 884 — the array's strips, stacked and joined.",
    "The shift is the zero's position: the 20-strip sits one place left; the 100-strip two — a slip of shift is a slip of tenfold.",
    "Three strips for three digits: 214 × 156 = 1,284 + 10,700 + 21,400 = 33,384.",
    "Money products, three moves: CLEAN (3.20 → 3.2), COUNT the places (one + one), PLACE and SIGN by size — 2.5 × 3.2 = 8.00.",
    "The size signature signs every point: 2.5 kg at about 3 is about 8 — 0.8 and 80 both fail.",
    "Doubling chains: × 2, × 4, × 8, × 16 as 1, 2, 3, 4 doublings — 7 × 8: 14, 28, 56.",
    "Halving-doubling: 12 × 35 = 6 × 70 = 420; 15 × 18 = 30 × 9 = 270 — halve one, double the other; the product stands.",
    "The distributive trick: 7 × 99 = 700 − 7 = 693; 34 × 11 = 340 + 34 = 374; 12 × 15 = 120 + 60 = 180.",
    "The tables are a landmark map, rebuilt not recited: 7 × 8 from 7 × 4 doubled; 6 × 7 from 5 × 7 + 7 — no islands.",
    "The break-even chain: takings (144 × 0.85 = 122.40), profit (− 96.00 = 26.40), boundary (113 rolls covers; 112 does not) — division finds it directly, next chapter.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): revenue = price × quantity is the FDE's first formula and its last — every model, every invoice, every projection is a product wearing a title. The partial-product method is the spreadsheet's SUMPRODUCT in miniature (rows of quantities × unit prices, joined), the shift discipline is the join-key's scale (a row in the wrong table is a strip in the wrong column — tenfold off), and the size signature is the analyst's standing sanity check ('this column should total about 40k'). The break-even chain is the business module's first model, and every FDE dashboard's profit tile is this chapter's chain at scale.",
    "Programming: multiplication is the machine's shift-and-add — the very strips of this chapter, wired (the multiplier circuit computes partial products and adds them, exactly as the layout teaches), and × 2, × 4, × 8 are literal bit-shifts (x << 1, x << 2, x << 3) — the doubling chains, in silicon. The commutative law is why one multiplier circuit serves both orders, and the overflow bug (a product too big for its integer type) is the size signature unheeded — the tenfold error, at nanosecond speed.",
    "Data work: every aggregate is a product family — impressions × rate, rows × bytes, users × events — and the classic pipeline bug is the unshifted strip (a per-thousand rate multiplied as a per-unit, or a monthly figure joined against weekly: the shift, dropped). The estimate-first habit is the analyst's gate on every total ('the campaign should spend about 5k/day — 50k means a rate column is mislabelled'), and the distributive trick is the GROUP BY's logic (slice, compute, join — the strips again).",
    "AI: the models are multiplication at industrial scale — each layer computes weights × activations (a product of matrices, which are arrays of arrays), and training's cost estimates run on exactly this chapter's arithmetic (parameters × passes × steps, size-signed before anyone commits a budget). The doubling family is the field's clock (compute doubles on a schedule), and the FDE who can halve-double in the head reads the growth curves without a calculator.",
    "Your next step in this module: Chapter 4 — Division, the repeat verb's mirror. Ben's training reaches the question the break-even asked: given the product and one factor, find the other — the sharing and grouping methods, the long division craft, the remainder's honest uses, and the forbidden wall (division by zero) that this chapter flagged. The family tree completes its fourth branch.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The parts: factors 6 and 24, product 144. The join: 24 + 24 + 24 + 24 + 24 + 24 = 144 — the product IS that join, compressed.",
        "The equal-groups test, one line: 'the story must say EQUAL — identical crates, a price per item; unequal addends (24 + 31 + 24) cannot compress, because no single factor repeats.' The test is the story-cue that tells the learner WHEN the verb applies.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Estimate: ≈ 7 × 60 = 420 — the product must land near it.",
        "The working, spoken: ones — 7 × 8 = 56: 'six stay, five tens carry.' Tens — 7 × 5 = 35, plus the carried 5 = 40: 'zero stays, four hundreds carry.' The carried 4 lands in the hundreds. Product: 406 — 'close to 420, accept.'",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The special numbers, with arrays: 7 × 1 = 7 (one row of seven — the group stands); 1 × 7 = 7 (seven single rolls); 7 × 0 = 0 (no groups: an empty page); 0 × 7 = 0 (seven empty trays: still nothing).",
        "The echo: 407 = 4 × 100 + 0 × 10 + 7 — the zero ANNIHILATES the tens contribution while holding the position for the 4 and the 7. The placeholder's job is the annihilator's job, inside the number: two jobs, one digit, told apart.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The strips, built: the 3-strip — 47 × 3 = 141; the 20-strip — 47 × 20 = 940, shifted one place left (the twenty's zero made visible as the shift).",
        "The join (Chapter 1's columns closing Chapter 3's product): 141 + 940 = 1,081. Estimate: ≈ 45 × 22 ≈ 990, call it about 1,000 — 'close, accept.' The method re-derivable: cut at the tens, work the strips, stack with the shift, join.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "2.5 × 3.20, three moves: CLEAN — 3.20 → 3.2 (the trailing zero is cosmetic); UNSIGNED — 25 × 32 = 800; COUNT and PLACE — one place + one place = two: 8.00. SIGN — '2.5 kg at about 3 must be about 8' ✓ (second road: 2 × 3.2 = 6.4, plus half of 3.2 = 1.6: 8.00).",
        "0.25 × 0.4, three moves: no trailing zeros to clean; UNSIGNED — 25 × 4 = 100; COUNT and PLACE — two places + one place = three: 0.100 = 0.1. SIGN — 'a quarter of 0.4 is 0.1' ✓. Both products placed once and signed by size — the discipline that makes the point-trap impossible.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The head-roads: 7 × 8 by doubling — '14, 28, 56' (three doublings, one running number). 15 × 18 by halving-doubling — 'halve the 15, double the 18: 30 × 9 = 270.'",
        "7 × 99 by the trick — 'seven hundreds minus one seven: 700 − 7 = 693.' 6 × 7 rebuilt — 'five sevens is 35, plus one more seven: 42.' Four roads, four swaps spoken, four landings — the map has no islands.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "Estimate: ≈ 200 × 160 = 32,000 — the product must land near it.",
        "The three strips: 214 × 6 = 1,284 (the ones-strip); 214 × 50 = 10,700 (the tens-strip, shifted one place — the fifty's zero); 214 × 100 = 21,400 (the hundreds-strip, shifted two). The join: 1,284 + 10,700 + 21,400 = 33,384 — 'close to 32,000, accept.'",
        "The annual shortcut: 2,850 × 12 — strips: 2,850 × 2 = 5,700 and 2,850 × 10 = 28,500; join: 34,200. ('The year's total, two strips' — and the shortcut generalises: × 12 is always × 10 + × 2, the distributive law as a calendar.)",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Takings, three moves: unsigned — 144 × 85 = 144 × 80 + 144 × 5 = 11,520 + 720 = 12,240; two places: 122.40; size — 'about 145 × 0.85 ≈ 123' ✓.",
        "Profit: 122.40 − 96.00 = 26.40 — 'close to the estimate of about 27.' The day pays, and by how much: twenty-six forty.",
        "The boundary, checked from the side: 113 × 0.85 = 96.05 — just covers the 96.00; 112 × 0.85 = 95.20 — does not. The first profitable count is 113 rolls. The direct computation — 96 ÷ 0.85 ≈ 112.9 — is a DIVISION: the next chapter's verb, which finds the boundary directly instead of checking beside it.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The array is the laws made physical: TURN it and the commutative law is a fact of paper (6 rows of 24 and 24 rows of 6 are the same rectangle — of course the products agree); CUT it into strips and the distributive law is a fact of area (a rectangle's area is the sum of its strips — 6 × (20 + 4) is a 6 × 20 block plus a 6 × 4 block). The laws are not rules to recall; they are pictures that cannot lie.",
        "The partial-product method is the distributive law, written: 34 × 26's layout (204 and 680, shifted and joined) is the array's cut — the 6-strip and the 20-strip, stacked. This is why the method can be re-derived when forgotten (what are the strips?) and debugged when wrong (which strip is bad?), and it is why the same structure returns in algebra ((x + 3)(x + 2) is the same cut, lettered) and in silicon (the multiplier circuit computes and adds strips).",
        "The break-even chain joins the module's verbs: the product prices the day (144 × 0.85), the remove finds the profit (− 96.00), and the boundary question — the exact count where profit is zero — needs the fourth verb (96 ÷ 0.85), which the next chapter provides. The chain is the business module's first model, and every later model in the course is this chain with more lines.",
        "The sentence: equal groups, compressed — multiplication is the join with equal addends; a rectangle's area is the sum of its strips — the distributive law, the method, and the array are one idea in three costumes. Ben's third verb is owned, and the mirror is one chapter away.",
      ],
    },
  ],

};
