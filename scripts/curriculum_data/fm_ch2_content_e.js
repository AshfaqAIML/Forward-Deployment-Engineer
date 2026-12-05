// Course 2 (fm) — Module 1 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the choosing, the columns, the remainder — tested from naming to working to deciding. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the four operations as verbs, with one cue word for each.", hint: "Join (addition: 'altogether'), remove (subtraction: 'left'), repeat (multiplication: 'each crate holds'), share (division: 'shared equally')." },
      { q: "B2. Work 89 + 55 in columns with the carry written, then reverse-check by subtraction.", hint: "Ones: 9 + 5 = 14 — write 4, carry 1. Tens: 8 + 5 + 1 = 14 — write 4, carry 1. Hundreds: 1. Reverse: 144 − 55 = 89." },
      { q: "B3. Estimate 6 × 24 first, then compute it. What is the estimate, and does the exact answer agree in size?", hint: "Estimate: 6 × 25 = 150. Exact: 6 × 4 = 24 (4, carry 2); 6 × 2 = 12, + 2 = 14 → 144. Close — right-sized." },
    ],
    intermediate: [
      { q: "I1. Work 144 − 57 in columns, saying both borrows as exchange sentences, and prove the answer by addition.", hint: "Ones: 4 under 7 — borrow one ten: 14 − 7 = 7. Tens: 3 under 5 — borrow one hundred (ten tens): 13 − 5 = 8. Answer 87; proof: 87 + 57 = 144." },
      { q: "I2. 'Each box holds 6 rolls; there are 24 boxes' versus '144 rolls go into boxes of 6' — name each operation and apply the direction test.", hint: "First: per-item (6) and count (24) given, total asked — MULTIPLY: 6 × 24 = 144. Second: total (144) given, count asked — DIVIDE: 144 ÷ 6 = 24. The word 'each/boxes of' points both ways; the givens settle it." },
      { q: "I3. A courier carries 250 flyers in bundles of 8. How many bundles go out, how many flyers stay — and if the shop must COVER 250 gift bags from packs of 8, how many packs are bought? Name the rule that chose each direction.", hint: "250 = 8 × 31 + 2. Deliver (have): 31 bundles, 2 stay. Must cover (need): 31 packs = 248 is short — buy 32 (256, 6 spare). The verb chooses: have rounds down, need rounds up." },
    ],
    challenging: [
      { q: "C1. The wage day: 6 hours at 12.50 plus 2 overtime hours at 18.75. Work it in named lines, estimate first, and give the total — then state the reverse check for the join.", hint: "Lines: 6 × 12.50 = 75.00; 2 × 18.75 = 37.50; 75.00 + 37.50 = 112.50. Estimate ≈ 72 + 38 = 110. Reverse: 112.50 − 37.50 = 75.00." },
      { q: "C2. A recipe for 4 needs 300 grams of flour. Scale it for 7 people, then say how many 250-gram packets must be bought to cover it — naming every operation and every rounding direction.", hint: "Per person: 300 ÷ 4 = 75 g (share). For 7: 75 × 7 = 525 g (repeat). Packets: 525 ÷ 250 = 2 remainder 25 (2 packets = 500, short) — must cover, so buy 3. Three operations, one chain, one round-up." },
      { q: "C3. Essay: the four verbs as the complete toolkit. Show that join/remove are reverses and repeat/share are reverses, connect the reverse-check habit to that structure, and end with the chapter's sentence: 'the story tells you which verb; the columns keep it honest.'", hint: "Subtraction undoes addition (144 − 57 + 57 = 144); division undoes multiplication ((6 × 24) ÷ 6 = 24, with the remainder clause when it is not exact). The reverse check works BECAUSE the pairs undo — proof by the opposite. The sentence: the story's cues choose, the columns carry, the reverse proves." },
    ],
  },

  revision: [
    "Every quantity question runs on four verbs: join (addition), remove (subtraction), repeat (multiplication), share (division).",
    "The story cues call the operation: 'altogether/in total' adds; 'left/remaining/difference' subtracts; 'each holds/rows of' multiplies; 'shared equally/per box' divides.",
    "The word 'each' points both ways — the direction test settles it: given the per-item, asked the total → multiply; given the total, asked the count → divide.",
    "Column work: align the positions (points and separators are the anchors), work from the right, write every carry and borrow.",
    "Carrying: a column's overflow travels left at the ladder's rate — ten ones = one ten. The carried digit MEANS what its new column says.",
    "Borrowing: one from the next column left arrives as ten in the current column — the ladder descended. Say the exchange sentence; the borrow cannot then reverse itself.",
    "Multiplication by one digit: position by position, carrying as in addition — 6 × 24: ones 24 (4 stay, 2 tens carry), tens 14 — product 144.",
    "Division has two directions: sharing ('how many each?') and grouping ('how many groups?') — same arithmetic, different story questions.",
    "The division check has two moves: quotient × divisor, then + remainder — 14 × 6 + 3 = 87.",
    "The remainder is a fact, not noise: name it, use it. 'Deliver/have' stories round down (31 bundles, 2 flyers stay); 'must cover/need' stories round up (32 packs, 6 spare).",
    "Estimate, compute, compare — three beats on every problem: 144 − 57 ≈ 140 − 60 = 80; exact 87; 'close — accept.'",
    "Reverse-check every answer: the undo of remove is join, the undo of repeat is share. An answer that survives reversal is proved, not hoped.",
    "Two-step stories: one named line per step ('remaining: 144 − 57 = 87'), the paper holding the state — Chapter 3's expressions are these lines compressed.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's spreadsheets are this chapter at scale — price × quantity on every line, subtotals joined, variances subtracted, and remainders decided honestly (how many full truck loads, and what ships in the partial load?). The direction rule is the FDE's capacity-planning verb: 'must cover' rounds up (server capacity, licence seats), 'have' rounds down (deliverables that exist today). A wrong rounding direction is a production incident wearing a decimal point.",
    "Programming: the four operations are the machine's arithmetic operators (+ − * /), and integer division is the machine's version of the remainder lesson — 250 // 8 = 31 and 250 % 8 = 2 are the quotient and remainder as separate values the code must read honestly. The carry/borrow mechanics live inside the CPU's adder circuits: place value, at nanosecond speed.",
    "Data work: aggregation IS the four verbs — SUM joins the rows, COUNT with filters shares, growth rates subtract, projections multiply. The analyst who estimates first (this table should be about 40k rows) catches the query that returns 4k or 400k — the size signature, at dataset scale. And the two-step trace is exactly how a pipeline is written: each stage named, its output checked, before the next stage consumes it.",
    "AI: model training runs on the four operations at industrial scale — loss curves are sums, gradient steps are subtractions, batches are multiplications, epochs divide the data. The estimate-first habit is how engineers sanity-check training numbers ('the loss should be falling from about 2.0, not exploding from 20'), and the remainder honesty is the batching question (the last partial batch: use it or drop it — a decision, not an accident).",
    "Your next step in this course: Chapter 3 puts the four verbs in one sentence — the order of operations (brackets, then × and ÷, then + and −) — the traffic law that makes 6 + 4 × 2 unambiguous, and the rule behind every formula the rest of the course writes.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The four verbs: JOIN (addition, +) — quantities brought together; cue: 'altogether.' REMOVE (subtraction, −) — taken away or differenced; cue: 'left.' REPEAT (multiplication, ×) — equal groups copied; cue: 'each crate holds.' SHARE (division, ÷) — a total split equally or grouped; cue: 'shared equally.'",
        "Two reversal pairs give the checking structure: subtraction undoes addition, division undoes multiplication — which is why every answer in this chapter can be proved by running its reverse.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The working: ones — 9 + 5 = 14: write 4, carry 1 ('one ten up, four stay'). Tens — 8 + 5 + 1 = 14: write 4, carry 1 ('one hundred up, four tens stay'). Hundreds — the final carry: 1. Sum: 144.",
        "The reverse-check: 144 − 55 — ones 4 − 5: borrow one ten, 14 − 5 = 9; tens 3 − 5: borrow one hundred, 13 − 5 = 8; hundreds 0 — 89. The join is proved: 89 + 55 = 144, and 144 − 55 rebuilds the 89.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The estimate: round 24 to 25 — 6 × 25 = 150. (Or 6 × 20 = 120 as a floor: the answer lives between 120 and 150.)",
        "The exact product: 6 × 4 = 24 — four ones stay, two tens carry; 6 × 2 = 12, plus the carried 2 = 14. Product: 144.",
        "The comparison: estimate 150, exact 144 — close, right-sized, accept. (And a free structural check: 144 is also 6 crates × 24, the stall's own morning number — the arithmetic agrees with the world.)",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The working, borrows said: ones — '4 under 7: borrow one ten — ten ones arrive: fourteen minus seven is seven.' Tens — '3 under 5: borrow one hundred — ten tens arrive: thirteen minus five is eight.' Hundreds — 0 − 0 = 0. Difference: 87 rolls remaining.",
        "The proof by addition: 87 + 57 — ones 7 + 7 = 14 (write 4, carry 1); tens 8 + 5 + 1 = 14 (write 4, carry 1); hundreds 1 — 144. The removal rebuilt the original: 87 is proved.",
        "Both borrows were ladder exchanges at the fixed rate (one ten = ten ones; one hundred = ten tens) — the same rate the carries use, in the opposite direction.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "First story — 'each box holds 6; there are 24 boxes': the per-item amount (6) and the count (24) are GIVEN, the total is ASKED. Direction: per-item given, total asked → MULTIPLY. 6 × 24 = 144 rolls.",
        "Second story — '144 rolls into boxes of 6': the total (144) is GIVEN, the count of boxes is ASKED. Direction: total given, count asked → DIVIDE. 144 ÷ 6 = 24 boxes (no remainder).",
        "The lesson of the pair: 'each' and 'boxes of' appear in both stories — the cue word alone cannot choose. The direction test reads the GIVENS and the ASK, and they always settle it.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The division: 250 = 8 × 31 + 2 (8 × 31 = 248; 248 + 2 = 250 — reverse-checked). Courier/deliver story (count what EXISTS): 31 complete bundles go out, 2 flyers stay in the bag. Round DOWN.",
        "The purchase story (must COVER 250): 31 packs hold 248 bags — two short — so the shop buys 32 packs (256 bags, 6 spare). Round UP.",
        "The rule that chose: the story's VERB. 'Deliver/have' counts what exists and rounds down; 'must cover/need' buys what suffices and rounds up. Same arithmetic, opposite decisions — both honest because the remainder (2) was named before either direction was taken.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The named lines, estimated first (≈ 72 + 38 = 110): 'regular: 6 × 12.50 = 75.00' — check: 6 × 12 = 72, plus 6 × 0.50 = 3 — 75.00. 'overtime: 2 × 18.75 = 37.50' — check: 2 × 18 = 36, plus 2 × 0.75 = 1.50 — 37.50.",
        "The total: 75.00 + 37.50 = 112.50 — points aligned, tenths 0 + 5 = 5, ones 5 + 5 = 10 (write 0, carry 1), tens 7 + 3 + 1 = 11 — 112.50. Compared to the estimate 110: close, accept.",
        "The reverse check for the join: 112.50 − 37.50 = 75.00 (the overtime removed rebuilds the regular line). The day's wage: 112.50 — proved two ways.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Line one — per person (SHARE): 300 ÷ 4 = 75 grams each. (Check: 75 × 4 = 300.)",
        "Line two — for 7 people (REPEAT): 75 × 7 = 525 grams. (Check: 75 × 7 = 525; estimate ≈ 70 × 7 = 490 — close.)",
        "Line three — packets (DIVIDE + the direction rule): 525 ÷ 250 = 2 remainder 25, because 2 × 250 = 500 and 525 − 500 = 25. Two packets (500 g) are 25 grams SHORT — and 'must cover' rounds UP: buy 3 packets (750 g, 225 g spare). Three operations chained (share, repeat, divide), every remainder named, the one rounding decision taken by the story's verb (must cover — not 'tidy').",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The structure: join and remove are reverses — removing 57 from 144 leaves 87, and joining 57 to 87 rebuilds 144 (144 − 57 + 57 = 144); remove is join run backwards, at the level of columns, where a borrow and a carry are the same ladder exchange in opposite directions.",
        "Repeat and share are reverses — repeating 24 six times makes 144, and sharing 144 into 6 equal groups recovers 24 ((6 × 24) ÷ 6 = 24); when the share is not exact, the remainder is the part the reverse must return: 14 × 6 + 3 = 87, the division's full undo.",
        "The reverse-check habit works BECAUSE of this structure: every operation has an undo, so every answer has a proof — run the opposite verb and see the given rebuilt. A lone answer is a draft; a reversed answer is a fact. This is the chapter's contribution to the course's verification culture (and the platform's own batteries: verify by rebuilding).",
        "And the sentence: the story tells you which verb — its cues and its direction test read the nouns and the givens; the columns keep it honest — aligned positions, written carries, spoken borrows, named remainders, and the reverse run before anything is called final.",
      ],
    },
  ],

};
