// Course 2 (fm) — Module 2 Chapter 1 content, part C: Lesson 3
// (head-strategies: making tens, compensation, breaking apart;
// the checks: reverse and the nines cast) + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The head-strategies, and the checks that sign the work",
      paras: [
        "The columns are mastered; this lesson moves the craft into the head and closes it with checks. The three head-strategies — making tens, compensation, breaking by place value — make a trader faster than a calculator on every sum under a hundred pounds, because the head travels by landmarks while the machine keys digit by digit. Then the two checks: the reverse (subtract the total back down) and the nines cast — the digit-sum check that catches a wrong digit on any page of sums without redoing a single column.",
      ],
      concepts: [
        {
          term: "Making tens — the landmark strategy",
          what: "The head adds best by LANDMARKS — round numbers it can hold without effort. Making tens: move whatever is needed from one addend to the other so a round number appears. 47 + 38: the 47 needs 3 to make 50, and the 38 has 3 to spare — 50 + 35 = 85. 8 + 7 = 15 (eight needs 2 to make 10: 10 + 5 = 15). 68 + 27: 68 + 2 makes 70, so 70 + 25 = 95 — the same sum the columns did, done in one glance with no carries held. The strategy is the commutative and associative laws in daily costume: moving 3 from 38 to 47 is a regrouping the sum does not care about.",
          why: "Because the head's working memory is small — it holds about two numbers comfortably — and a sum done 'digit by digit in the head' is a sum with unwritten carries, the exact failure the columns exist to prevent. The landmark road avoids carries entirely: 50 + 35 has none. Market traders, bar staff, schoolchildren in every country do this instinctively ('nine twenty and eighty make ten'), and the chapter names the instinct so it can be used on purpose: scan the addends, find what makes (or nearly makes) a ten, a hundred, a pound — and travel by it.",
          how: "Work five sums by landmarks, the move spoken: 47 + 38 = (47 + 3) + (38 − 3) = 50 + 35 = 85. 68 + 27 = 70 + 25 = 95. 155 + 79 = 155 + 80 − 1 = 234... (that is compensation, next — the making-tens version: 155 + 5 = 160, 79 − 5 = 74: 160 + 74 = 234). 2.60 + 1.70 = 2.60 + 1.40 makes 4, + 0.30: 4.30. 96 + 97: both near 100 — 100 + 100 − 4 − 3 = 193. Each move said: 'the 3 travels, the sum stands still.'",
          where: "Every mental sum in the working day: change-running, price-adding, quick stock counts; the under-a-hundred sums where the head beats the keypad.",
          connects: "The freedom laws are the licence (moving between addends is regrouping); compensation (next concept) is the same idea for near-round numbers; the three-beats rhythm still runs — the landmark IS a built-in estimate.",
        },
        {
          term: "Compensation — round up, then take it back",
          what: "When an addend is NEARLY round, round it, add the easy way, and compensate the difference: 29 + 46 → 30 + 46 = 76, then take back the 1 that was borrowed: 75. 198 + 357 → 200 + 357 = 557, minus 2: 555. 9.95 + 12.60 → 10.00 + 12.60 = 22.60, minus 0.05: 22.55. The rule in one sentence: 'add the rounded, subtract the borrowed' — and its mirror for rounding down: 41 + 26 → 40 + 26 = 66, plus the 1 dropped: 67. Compensation is making-tens applied to numbers that are already close to landmarks: the head borrows a small piece to reach the round number, and returns it after.",
          why: "Because the market's numbers cluster near round ones — prices at 4.99 and 9.95, hours at 39 and 41, quantities at 198 and 205 — and the calculator-keying trader pays the full digit price for each, while the compensating trader adds 200 minus 2 and is done before the machine wakes. The strategy also builds number sense that compounds: the trader who compensates daily develops a standing feel for 'how far from round' every common number is (the 0.05 gap at 9.95, the 2 at 198), and that feel is the raw material of estimation itself (Chapter 8's whole subject).",
          how: "Work five compensations, the borrow and return both spoken: 29 + 46 = 30 + 46 − 1 = 75. 198 + 357 = 200 + 357 − 2 = 555. 41 + 26 = 40 + 26 + 1 = 67. 9.95 + 12.60 = 10.00 + 12.60 − 0.05 = 22.55. 349 + 418 = 350 + 418 − 1 + ... cleanly: 349 + 418 → 350 + 418 = 768, minus 1: 767. Say the sentence on each: 'borrowed one to make thirty — returned it after.'",
          where: "Prices near .99 and .95; timesheets near full hours; any near-round quantity — the market's most common shape of number.",
          connects: "Making-tens is the same move for far-from-round pairs; the borrowed-and-returned piece is a preview of Chapter 8's estimation adjustments; the strategy is the head's version of 'estimate, compute, compare' compressed into one glance.",
        },
        {
          term: "Breaking apart — place value in the head",
          what: "The head adds multi-digit numbers by PLACE: break each addend into its positions and join by place value. 347 + 528: the hundreds 300 + 500 = 800; the tens 40 + 20 = 60; the ones 7 + 8 = 15; join the parts: 800 + 60 = 860, + 15 = 875. The method is Module 1's dissection (4,307 = 4,000 + 300 + 0 + 7) run forward as addition, and it is how experienced traders read a column of prices at speed: each column joined separately (the pounds, then the pence), the parts combined at the end. A variant for awkward numbers: break ONE addend — 268 + 145: 268 + 100 = 368, + 40 = 408, + 5 = 413 (the addend fed in place by place, like pouring).",
          why: "Because the head cannot hold a four-digit column sum, but it can hold three small sums and one join — the working-memory limit respected by design. Breaking apart is also the honest bridge between the two worlds of the chapter: it IS column addition, done in the head with the dissection named instead of written — the same positions, the same joins, no page. And it scales where the tricks do not: landmarks and compensation shine under a hundred, but a four-digit stock join in the head needs the place-by-place road, which works at any size.",
          how: "Work three sums by place, the breaks spoken: 347 + 528 — '300 and 500: 800; 40 and 20: 60; 7 and 8: 15; 860 and 15: 875.' 268 + 145 by feeding — '268 + 100: 368; + 40: 408; + 5: 413.' 1,250 + 3,180 — '1,000 and 3,000: 4,000; 250 and 180: 430; 4,430.' Then choose: which of the three would you do by landmarks instead? (The last, if the 250 and 180 were 250 and 150 — the friendly-pair instinct deciding the road.)",
          where: "Multi-digit mental sums; reading a column of prices by pounds and pence; stock counts by shelf-hundreds.",
          connects: "Module 1 Chapter 1's dissection, run forward; the column method's logic made mental; the choice of road (landmarks, compensation, or place-by-place) is the trader's developing judgement — Chapter 8's estimation curriculum.",
        },
        {
          term: "The checks — reverse and the nines cast",
          what: "Two checks sign a sum. THE REVERSE: subtract one addend from the total and rebuild the other — 875 − 528 = 347 ✓ (the join undone, Module 1's habit). THE NINES CAST: add the digits of each addend, reduce to a single digit (by casting out nines or adding digits again), add the addends' casts, cast that too, and the total's digit-cast must match: 347 → 3 + 4 + 7 = 14 → 5; 528 → 5 + 2 + 8 = 15 → 6; casts join: 5 + 6 = 11 → 2; the total 875 → 8 + 7 + 5 = 20 → 2 ✓ — the sum stands. The cast catches any single-digit error (a wrong digit changes the total's cast) and any transposition... not all transpositions — it cannot catch errors that move digits without changing their sum (347 vs 374: both cast to 5) — so the cast is a quick screen, and the reverse is the proof.",
          why: "Because a page of twenty sums needs a check that takes seconds, and the nines cast is that: digit-sum every number on the page (a skill that becomes a glance), compare the casts, and only the failures need reworking. The cast's mathematical heart is beautiful and worth saying: digit-sums are unchanged by casting out nines because 10 ≡ 1 (mod 9) — every power of ten leaves remainder 1 — so a number and its digit-sum carry the same remainder, and a correct addition preserves the remainders. The chapter says this in plain words: 'nines hide in every ten, so counting what is left exposes a lie.' The limitations are honest: the cast misses digit-swaps and missed-place errors — which is why the professional runs BOTH checks, cast for speed, reverse for proof.",
          how: "Cast three sums, then reverse one. 347 + 528 = 875: casts 5, 6 → 2; total cast 2 ✓. 1,847 + 2,968 = 4,815: 1+8+4+7 = 20 → 2; 2+9+6+8 = 25 → 7; casts 2 + 7 = 9 → 0 (nine casts to nothing); total 4+8+1+5 = 18 → 0 ✓. 62.15 + 38.90 = 101.05: ignore the point for the cast — 6+2+1+5 = 14 → 5; 3+8+9+0 = 20 → 2; casts 7; total 1+0+1+0+5 = 7 ✓. Then the reverse on the first: 875 − 528 = 347 — proved twice, signed.",
          where: "Checking a page of sums in seconds; the reconciliation habit; the foundation of the checksum idea in the digital world (the FDE's data pipelines run casts in spirit: parity bits, checksums, hash totals — 'does the total of the parts match the parts of the total?').",
          connects: "The reverse is Chapter 2's subtraction doing its checking duty; the cast generalises to the checksums of computing (Course 1's parity, the FDE's hash totals — digit-discipline, at industrial scale); the three-beats rhythm now has four guardians: estimate, columns, reverse, cast.",
        },
      ],
      figure: {
        file: "fm_m2_ch1_fig3_head.png",
        caption: "Figure 2.3 — The head-strategies and the checks: making tens (47 + 38 → 50 + 35 = 85, the 3 travelling); compensation (29 + 46 → 30 + 46 − 1 = 75, borrowed and returned); breaking apart (347 + 528 → 800 + 60 + 15 = 875, place by place); and the nines cast on one card (347 → 5, 528 → 6, casts 2; total 875 → 2 ✓ — nines hide in every ten).",
        reading: [
          "Reading the picture: three strategy panels, each with its move drawn. Making tens: the 3 slides from 38 to 47 along an arrow, 50 and 35 standing beneath — 'the move is a regrouping; the sum stands still.' Compensation: 29 grows to 30 (a +1 chip borrowed), the sum runs 30 + 46 = 76, and the chip returns (76 − 1 = 75) — 'borrowed, used, returned.'",
          "Read the third panel as the place-by-place road: 347 and 528 broken into their dissections, the hundreds joining (800), the tens (60), the ones (15), and the three parts landing on 875 — Module 1's dissection table, run forward in the head.",
          "Use the bottom card as the check that signs the page: the nines cast on 347 + 528 = 875 — digit-sums 5 and 6, casts joined to 2, the total's cast 2 — a match, drawn as two arrows meeting. The caption beneath: 'the cast catches a wrong digit; the reverse proves the sum; the professional runs both.'",
        ],
      },
      exercise: {
        title: "Exercise — Head and checks, together",
        task: "Part one: 47 + 38 and 29 + 46 by the head-strategies, the moves spoken. Part two: 268 + 145 by breaking apart, place by place. Part three: cast 1,847 + 2,968 = 4,815 (show every digit-sum and cast), then reverse-check 4,815 − 2,968 — and say what the cast can and cannot catch.",
        hint: "47 + 38 = 50 + 35 = 85 (the 3 travels). 29 + 46 = 30 + 46 − 1 = 75 (borrowed and returned). 268 + 145: 368, 408, 413. Cast: 1+8+4+7 = 20 → 2; 2+9+6+8 = 25 → 7; 2 + 7 = 9 → 0; total 4+8+1+5 = 18 → 0 ✓. Reverse: 4,815 − 2,968 = 1,847 ✓. The cast misses digit-swaps (same digit-sum).",
        solution: [
          "The head-strategies: 47 + 38 — the 47 needs 3 to make 50, the 38 has 3 to spare: 50 + 35 = 85. 29 + 46 — round the 29 up: 30 + 46 = 76, return the borrowed 1: 75. Both sums done in a glance, no carries held, the moves spoken as they were made.",
          "Breaking apart: 268 + 145 — feed the addend place by place: 268 + 100 = 368; + 40 = 408; + 5 = 413. (Or the both-broken road: 200 + 100 = 300; 60 + 40 = 100; 8 + 5 = 13; 300 + 100 + 13 = 413 — the same landing by the dissection route.)",
          "The checks: cast — 1,847: 1+8+4+7 = 20, cast 2; 2,968: 2+9+6+8 = 25, cast 7; casts join 2 + 7 = 9, which casts to 0; the total 4,815: 4+8+1+5 = 18, casts to 0 ✓ — the sum stands. Reverse — 4,815 − 2,968 = 1,847 ✓ — proved. What the cast catches: any single wrong digit (the total's cast would shift). What it misses: digit swaps and place slips that preserve the digit-sum (347 vs 374 both cast to 5) — which is why the reverse remains the proof, and the cast the fast screen.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The five-day takings, totalled and signed",
      setup: "Ben's first Monday: takings of 186.40, 154.75, 198.20, 175.60, 242.85. The week's rent is 950. Estimate first, run the running total, cast the page, and answer the rent question.",
      steps: [
        "Estimate: round each to the nearest ten — 190 + 150 + 200 + 180 + 240 ≈ 960. The total must land near 960, and the rent question is 'near 960 vs 950: covered, but check the columns.'",
        "The running total, anchored points: 186.40 + 154.75 = 341.15; + 198.20 = 539.35; + 175.60 = 714.95; + 242.85 = 957.80. Four subtotals written, every carry spoken, the page auditable line by line.",
        "The cast: 186.40 → 1+8+6+4+0 = 19 → 1; 154.75 → 22 → 4; 198.20 → 20 → 2; 175.60 → 19 → 1; 242.85 → 21 → 3; casts join: 1 + 4 + 2 + 1 + 3 = 11 → 2. The total 957.80 → 9+5+7+8+0 = 29 → 11 → 2 ✓ — the page stands.",
        "The rent answer: 957.80 against 950 — covered, with 7.80 spare (957.80 − 950). And the compare: estimate 960, exact 957.80 — close; cast ✓; the page is signed.",
      ],
    },
    {
      title: "Worked example 2 — The three-shelf count, three roads",
      setup: "The stock count: shelf A holds 234 jars, shelf B 158, shelf C 189. Amara asks Ben for the total — then asks him a second time, a different way. Run the count by columns, by head-strategy, and by a third road of Ben's choosing — and show all three agree.",
      steps: [
        "Road one, the columns: 234 + 158 = 392 (ones 12; tens 3 + 5 + 1 = 9; hundreds 3); 392 + 189 = 581 (ones 11; tens 9 + 8 + 1 = 18; hundreds 3 + 1 + 1 = 5). Total: 581 jars.",
        "Road two, the head: 234 + 158 — 234 + 6 makes 240... the landmark road: 234 + 160 = 394, minus 2: 392 ✓; then 392 + 189: 392 + 8 makes 400, 400 + 181 = 581 ✓. Two compensations, no page, the same landing.",
        "Road three, Ben's choice — the friendly pairing: 158 + 189 first (both odd, but 158 + 2 makes 160... he chooses the both-broken road: 150 + 180 = 330; 8 + 9 = 17; 347), then 234 + 347: 200 + 300 = 500; 34 + 47 = 81; 581 ✓.",
        "The agreement of three roads is itself the check: the columns proved, the head confirmed, the third road independent. Amara's verdict: 'when two roads agree, trust it; when three agree, sign it.' Total: 581 jars.",
      ],
    },
    {
      title: "Worked example 3 — The order check on the cable ties (the story closes)",
      setup: "The winter order that began Ben's story: 3,250 cable ties for the awning, plus 1,847 for the summer re-covering, plus 968 spare. Ben — who once wrote 3,250 as 325 — now checks the total: estimate, columns, cast, reverse, and the read-back that saved him once.",
      steps: [
        "Estimate: 3,250 and 1,800 and about 1,000: roughly 6,050 — call it about 6,000. The order must land near six thousand.",
        "The columns, every carry written: 3,250 + 1,847 = 5,097 (ones 7; tens 5 + 4 = 9; hundreds 2 + 8 = 10 — write 0, carry 1; thousands 3 + 1 + 1 = 5); 5,097 + 968 = 6,065 (ones 15; tens 9 + 6 + 1 = 16; hundreds 0 + 9 + 1 = 10; thousands 5 + 1 = 6). Total: 6,065.",
        "The cast: 3,250 → 10 → 1; 1,847 → 20 → 2; 968 → 23 → 5; casts 1 + 2 + 5 = 8. The total 6,065 → 17 → 8 ✓. The reverse: 6,065 − 968 = 5,097; 5,097 − 1,847 = 3,250 ✓ — the original order rebuilt, digit for digit.",
        "The read-back, spoken for the ledger: 'three thousand two hundred fifty, one thousand eight hundred forty-seven, nine hundred sixty-eight: six thousand and sixty-five — estimate about six thousand, cast eight-and-eight, reverse returns the 3,250.' The boy who dropped a digit now signs the page that carries it.",
      ],
    },
  ],

};
