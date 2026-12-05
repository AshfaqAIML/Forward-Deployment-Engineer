// Course 2 (fm) — Module 2 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the grammar, the borrow, the head-roads — tested from naming to trapping to chaining. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the parts of 431 − 145 = 286, say which leads and why, and prove the difference by addition-back.", hint: "Minuend 431 (where you stand), subtrahend 145 (the walk), difference 286 (the landing). The minuend leads — subtraction is directional. Proof: 286 + 145 = 431." },
      { q: "B2. Work 144 − 57 with both borrows spoken as exchanges — then say what the swap-instinct would have answered in the ones column.", hint: "Ones: 4 under 7 — 'borrow one ten: fourteen minus seven is seven.' Tens: 3 under 5 — 'borrow one hundred: thirteen minus five is eight.' Answer 87. The swap-instinct: 7 − 4 = 3 (the road to 83 — wrong by 4)." },
      { q: "B3. Count up, landmarks spoken: 50 − 36 and 100 − 62.", hint: "36 + 4 = 40; + 10 = 50 → difference 14. 62 + 8 = 70; + 30 = 100 → difference 38." },
    ],
    intermediate: [
      { q: "I1. The chain: 5,204 − 1,847 — estimate first, columns with every crossing-out shown, reverse-check by the cascade addition.", hint: "Estimate ≈ 3,400. The chain at the ones: hundreds 2 → 1, tens 0 → 10 → 9, ones 14 − 7 = 7; tens 9 − 4 = 5; hundreds borrow: 11 − 8 = 3; thousands 4 − 1 = 3 → 3,357. Check: 3,357 + 1,847 = 5,204." },
      { q: "I2. Defuse the trap and prove it: 2,000 − 1,847 — rule spoken, then the addition-back. Then the same money shape: 20.00 − 13.76.", hint: "Rule: first non-zero pays (2 → 1), passed zeros become nines: 10 − 7 = 3; 9 − 4 = 5; 9 − 8 = 1; 1 − 1 = 0 → 153. Proof: 153 + 1,847 = 2,000. Money: 20.00 − 13.76 = 6.24 (hundredths 10 − 6 = 4; tenths 9 − 7 = 2; ones 9 − 3 = 6; tens 1) — proof 6.24 + 13.76 = 20.00." },
      { q: "I3. The two compensations: 452 − 197 (subtrahend-side) and 402 − 156 (minuend-side) — both beats spoken on each.", hint: "452 − 200 = 252; took 3 too many; give back: 255. 400 − 156 = 244; started 2 short; restore: 246." },
    ],
    challenging: [
      { q: "C1. The change-count, performed: a basket of 23.67 against a 50 note — the count-up with every landmark spoken, the pieces totalled, and the coins that deliver them (fewest coins from a standard drawer).", hint: "23.67 + 0.33 = 24.00; + 6 = 30.00; + 20 = 50.00. Pieces: 0.33 + 6 + 20 = 26.33. Coins: 33p as 20p + 10p + 2p + 1p; 6 as 5 + 1; 20 as one note — eight pieces, each landmark a checkpoint." },
      { q: "C2. The variance story, both roads: plan 950, truth 957.80 (days: 186.40, 154.75, 198.20, 175.60, 242.85 against a flat 190/day plan) — total variance by columns, daily variances joined, and the story the parts tell.", hint: "Total: 957.80 − 950 = +7.80. Daily: −3.60, −35.25, +8.20, −14.40, +52.85; joined: +7.80 ✓. The story: two bad days (the −35.25 worst) carried by Friday's +52.85." },
      { q: "C3. Essay: the mirror chapter. Connect the borrow to Chapter 1's carry (the same ladder, descended — and why the addition-back proof is the identity that ties them), the missing-addend reframe to the reverse-check, and the counting-up method to the debt street's existence; end with the chapter's sentence: 'the minuend leads, every column borrows, and the difference is proved by the join that rebuilds it.'", hint: "Borrow and carry are one exchange in two directions: 144 − 57 borrows exactly where 87 + 57 carries — and 87 + 57 = 144 IS the proof. The reframe makes that proof logical, not habitual. Counting up exists because the forward road never meets the zero-trap — and the debt street exists because some subtractions cannot be done in the counting numbers at all. The sentence closes the mirror." },
    ],
  },

  revision: [
    "Subtraction removes or differs: 42 − 18 = 24 — minuend (42, where you stand), subtrahend (18, the walk), difference (24, the landing).",
    "Subtraction is directional: 42 − 18 = 24, but 18 − 42 = −24 — below zero, on the debt street. The minuend leads, always.",
    "A chain of removes works left to right (or joins the subtrahends first): 50 − 20 − 5 = 25 — never nested.",
    "The missing addend: 42 − 18 asks 'what joins 18 to make 42?' — subtraction is the join, queried backwards.",
    "Column craft: minuend on top, right to left, and a bottom-heavy column BORROWS — never swaps. 144 − 57 = 87, both exchanges spoken.",
    "The borrow is the ladder descended: one hundred becomes ten tens; one ten becomes ten ones — the carry's exact mirror.",
    "Borrow chains travel: 4,306 − 2,968 = 1,338 — the ones' borrow passes through the tens' zero (hundreds 3 → 2; tens 0 → 10 → 9; ones 6 → 16).",
    "The zero-trap rule: a zero that cannot lend borrows from the first non-zero left, and every passed zero becomes NINE — 300 − 148 = 152; 2,000 − 1,847 = 153.",
    "Money differences anchor the points: 50.00 − 13.25 = 36.75; 20.00 − 5.99 = 14.01; 5.00 − 3.48 = 1.52.",
    "Counting up is the change-maker's method: '13.25, and 75 makes 14; and 6 makes 20; and 30 makes 50' — landmarks spoken, no borrows, the trap impossible.",
    "Compensation down: 83 − 29 = 83 − 30 + 1 = 54 — 'took too much, gave it back.' Minuend-side: 402 − 156 = 400 − 156 + 2 = 246.",
    "Feeding by place: 4,306 − 2,968 walked as −2,000, −900, −60, −8 — one running answer, four landings, no borrows held.",
    "The addition-back check: difference + subtrahend must rebuild the minuend — 87 + 57 = 144 — the identity that ties the mirror chapters.",
    "The nines cast screens differences too (the same digit-sum check as Chapter 1); the addition-back proves.",
    "Variance is the working world's difference: plan minus truth, with a sign — +7.80 above plan, −88.60 below.",
    "Two-step chains alternate the verbs on named lines: takings joined (957.80), rent removed (7.80) — the state on the page, the verbs changing.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the variance page IS the FDE's weekly report — plan versus actual, total and parts, with the parts explaining what the total hides ('the +52.85 Friday carried two bad days'). The zero-trap is the float reconciliation in miniature (a round float against an awkward drawer), and the addition-back check is the reconciliation itself: drawer + sales must rebuild the float-plus-takings, exactly, or the hunt begins. The counting-up method is the analyst's gap analysis: 'how far from here to the target?' — walked in landmarks, not cut in columns.",
    "Programming: subtraction's directionality is why underflow exists (the unsigned counter that wraps below zero — the debt street, entered without permission), and the borrow is literally hardware: the CPU's subtractor borrows across bits exactly as the columns do, and the 'borrow flag' is a register the machine sets when the walk goes below zero. Integer overflow bugs are this chapter's zero-trap, at nanosecond speed.",
    "Data work: every 'change over time' column is a subtraction (this week minus last week — signed, the direction MEANING something), and the classic pipeline bug is the order reversal (computing last minus this and reading the growth backwards). The two-road variance (total and parts) is the analyst's tie-out: the parts must sum to the total, or a row is double-counted or dropped — the running-total discipline of Chapter 1, mirrored.",
    "AI: loss functions are differences (prediction minus truth, squared and summed — the remove verb at the heart of learning), and a training run is a variance story watched live: the loss curve is the gap between plan and truth, falling. The sign discipline matters here more than anywhere: a loss that rises is a debt the run is entering, and the engineer who cannot read signs cannot read the training.",
    "Your next step in this module: Chapter 3 — Multiplication, the join repeated. Ben's training continues with the stall's batch arithmetic: equal groups compressed, the array picture, the times-tables as landmarks, and the two-digit methods that price every order. The chains of Chapters 1 and 2 gain their most powerful verb.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The parts: minuend 431 (Monday's stock — where the day stands), subtrahend 145 (the day's sales — the walk), difference 286 (the close — the landing). The minuend leads because subtraction is directional: it is the start, and reversing it lands on the debt street (145 − 431 = −286).",
        "The proof: 286 + 145 = 431 — the addition-back rebuilds the minuend exactly. The difference is not 'checked'; it is proved, by the join that made it.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The working, spoken: ones — '4 under 7: borrow one ten — ten ones arrive — fourteen minus seven is seven.' Tens — '3 under 5: borrow one hundred — ten tens arrive — thirteen minus five is eight.' Hundreds — 0 − 0 = 0. Difference: 87.",
        "The swap-instinct would have answered 3 in the ones (7 − 4, the bigger-from-smaller reversal), leading to 83 — wrong by exactly 4, and plausible-looking. The spoken borrow is incompatible with the swap: 'fourteen minus seven' cannot be said and then answered 3.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "50 − 36, counted up: '36... and 4 makes 40... and 10 makes 50' — the pieces 4 + 10 = 14.",
        "100 − 62, counted up: '62... and 8 makes 70... and 30 makes 100' — the pieces 8 + 30 = 38. Both walks borrow-free, both done in spoken landmarks: the head's native subtraction.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Estimate: 5,200 − 1,800 = 3,400 — the answer must land near it. The columns, crossing-outs shown: ones — 4 under 7: borrow; the tens is 0: the chain travels — the hundreds 2 → 1, the tens 0 → 10 → 9 (one relayed onward), the ones 14 − 7 = 7. Tens — 9 − 4 = 5. Hundreds — 1 under 8: borrow from the thousands (5 → 4): 11 − 8 = 3. Thousands — 4 − 1 = 3. Difference: 3,357 ('close to 3,400 — accept').",
        "The reverse-check, a cascade: 3,357 + 1,847 — ones 7 + 7 = 14 (carry); tens 5 + 4 + 1 = 10 (carry); hundreds 3 + 8 + 1 = 12 (carry); thousands 3 + 1 + 1 = 5 → 5,204 ✓. Chapter 1's craft closing Chapter 2's: the chain proved by the cascade that mirrors it.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The trap, rule spoken: 'the first non-zero pays — the 2 becomes 1 — and every zero it passed becomes nine.' Columns: ones 10 − 7 = 3; tens 9 − 4 = 5; hundreds 9 − 8 = 1; thousands 1 − 1 = 0. Difference: 153. Proof: 153 + 1,847 = 2,000 ✓ — the round number rebuilt.",
        "The money shape: 20.00 − 13.76, points anchored — hundredths: 0 under 6: borrow ('ten hundredths arrive'): 10 − 6 = 4; tenths: the relayed 9 − 7 = 2; ones: 9 − 3 = 6; tens: 1 − 1 = 0. Difference: 6.24. Proof: 6.24 + 13.76 = 20.00 ✓ — the same trap, in the drawer's costume.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Subtrahend-side: 452 − 197 — 'round the 197 to 200: 452 − 200 = 252; I removed 3 too many — give them back: 255.' Both beats spoken; the give-back is the strategy's second half.",
        "Minuend-side: 402 − 156 — 'round the 402 to 400: 400 − 156 = 244; I started 2 short — restore them: 246.' The mirror adjustment, the same two-beat discipline. (Checks: 255 + 197 = 452 ✓; 246 + 156 = 402 ✓.)",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The count-up, spoken: '23.67... and 33 makes 24.00... and 6 makes 30.00... and 20 makes 50.00.' The pieces: 0.33 + 6 + 20 = 26.33 — the change.",
        "The coins, fewest from a standard drawer: the 0.33 as 20p + 10p + 2p + 1p (four coins — 33 cannot be done in fewer); the 6 as 5 + 1 (two coins); the 20 as one note. Eight pieces in three landmark groups, each group a checkpoint: 'that's 24... that's 30... and 50.'",
        "The proof at the counter: 23.67 + 26.33 = 50.00 ✓ — the count-back delivered as the change itself, the public craft complete.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Road one, the total: truth joined (the running total: 341.15, 539.35, 714.95, 957.80); variance = 957.80 − 950 = +7.80 — the plan beaten, narrowly.",
        "Road two, the parts: each day against the flat 190 plan — Monday 186.40 − 190 = −3.60; Tuesday 154.75 − 190 = −35.25; Wednesday 198.20 − 190 = +8.20; Thursday 175.60 − 190 = −14.40; Friday 242.85 − 190 = +52.85. Joined: −3.60 − 35.25 + 8.20 − 14.40 + 52.85 = +7.80 ✓ — the roads agree exactly.",
        "The story the parts tell: two bad days — Tuesday's −35.25 (the rain) and Thursday's −14.40 — were carried by Friday's +52.85. The total says '+7.80, a good week'; the parts say 'a rescued week' — and the parts are what the FDE's report exists to show.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The borrow and the carry are one exchange in two directions: 144 − 57 borrows one ten at the ones exactly where 87 + 57 carries one ten — the same ladder, descended and climbed. That is why the addition-back is not a habit but an identity: the difference plus the subtrahend rebuilds the minuend BY THE SAME EXCHANGES, reversed — 87 + 57 = 144 walks back up every rung the subtraction walked down. The proof and the operation are two readings of one structure.",
        "The missing-addend reframe is what promotes the check to logic: 42 − 18 IS the question 'what joins 18 to make 42?' — so answering 24 and then verifying 18 + 24 = 42 is not a separate act of caution; it is the same fact, read forward. Every reverse-check in the course (and the algebra's 'check by substitution') is this reframe wearing costumes.",
        "Counting up exists because the forward road is structurally safer: it never borrows (so the zero-trap cannot occur: 148 + 2 = 150, + 150 = 300), never swaps (the walk is upward only), and lands on landmarks the head holds. And the debt street exists because some subtractions cannot be done in the counting numbers at all: 18 − 42 has no answer there — the answer −24 lives below zero, and the story must say whether that street is open. The method's safety and the street's existence are the same coin: subtraction's directionality, respected one way and paid one way.",
        "The sentence, and the mirror closed: the minuend leads — directionality owned, the order never reversed; every column borrows — the ladder descended, spoken, never swapped; and the difference is proved by the join that rebuilds it — the mirror chapters tied by the identity they share. Addition and subtraction are one tool now, and the module continues with its compression: the join repeated, next.",
      ],
    },
  ],

};
