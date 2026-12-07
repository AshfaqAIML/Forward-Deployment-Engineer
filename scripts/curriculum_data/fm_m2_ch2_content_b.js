// Course 2 (fm) — Module 2 Chapter 2 content, part B: Lesson 2
// (the columns: the borrow as ladder descent; borrow chains; the
// zero-borrow trap; money differences anchored) + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The borrow, mastered: chains, zeros, and money",
      paras: [
        "The grammar is owned; this lesson does the disciplined work. Module 1 met the borrow as a spoken exchange; this chapter takes it to professional depth: the borrow as the ladder DESCENDED (one hundred becoming ten tens, one ten becoming ten ones), the borrow CHAIN where the borrowing travels two columns, the famous ZERO-TRAP (300 − 148, where a zero must borrow from two places left because its right-hand neighbour has nothing to give), and money differences anchored to the penny. The discipline is the remove's stricter law: right to left, the minuend on top, a small-over-big column borrows — never swaps.",
      ],
      concepts: [
        {
          term: "The borrow — the ladder descended, spoken",
          what: "The column method for subtraction: minuend on top, positions aligned, work right to left; when a column's top digit is smaller than its bottom digit, BORROW — take one from the next column left, which arrives as TEN in the current column. 144 − 57 (Module 1's drill, now Ben's): ones — 4 under 7: borrow one ten ('ten ones arrive'): 14 − 7 = 7. Tens — 3 under 5: borrow one hundred ('ten tens arrive'): 13 − 5 = 8. Hundreds — 0 − 0: 0. Difference: 87. Every borrow is the ten-times ladder travelled DOWNWARD at the fixed rate — the exact reverse of Chapter 1's carry — and the exchange sentence is spoken on each: the sentence is what stops the column from quietly swapping.",
          why: "Because the swap-instinct ('7 is bigger than 4, so 7 − 4 = 3') is the most confident error in school arithmetic: it gives 83 for 144 − 57 — plausible-looking, wrong by 4, and invisible to the writer. The spoken borrow defeats it mechanically: 'four under seven — BORROW: fourteen minus seven is seven' cannot be said and then swapped. The borrow is also the chapter's one piece of genuine structure (a place-value operation, not a trick): owning it as the ladder descended prepares the chain and the zero-trap, where the same exchange simply travels further.",
          how: "Work three differences with every borrow spoken: 144 − 57 = 87 (two borrows, both said). 352 − 168 = 184 (ones 2 under 8: borrow — 12 − 8 = 4; tens 4 under 6: borrow — 14 − 6 = 8; hundreds 2 − 1 = 1). 618 − 273 = 345 (ones 8 under 3: no borrow — 5; tens 1 under 7: borrow — 11 − 7 = 4; hundreds 5 − 2 = 3). Note the third: a sum can borrow in one column and not its neighbour — each column is judged alone.",
          where: "Every written subtraction: stock falls, variances, change by columns, the ledger's weekly reconciliations.",
          connects: "Chapter 1's carry, reversed (they cancel — the proof by addition-back); Module 1 Chapter 1's ladder, descended; the zero-trap (two concepts ahead) is this exchange meeting an empty room.",
        },
        {
          term: "Borrow chains — the exchange travels two columns",
          what: "A borrow CHAIN happens when the column that should lend has nothing to spare (a zero, or already borrowed-from) and the borrow must travel further left before returning. 4,306 − 2,968: ones — 6 under 8: borrow; the tens is 0, nothing to give: the borrow travels to the HUNDREDS (the 3 becomes 2), the tens becomes 10, then immediately lends one to the ones (the tens becomes 9, the ones 16): 16 − 8 = 8. Tens — 9 under 6: no borrow needed: 3. Hundreds — 2 under 9: borrow from the thousands (4 → 3): 12 − 9 = 3. Thousands — 3 − 2 = 1. Difference: 1,338. The chain is one borrow that PASSED THROUGH a zero, collecting ten as it went — drawn as an arrow travelling two columns and returning.",
          why: "Because chains are where the spoken-sentence discipline pays its rent: the head that tries to hold 'borrow from... the tens is zero... so the hundreds... but then the tens...' silently drops a step, and the answer is wrong by exactly ten. The written version — cross out the 3, write 2; write 10 above the tens; cross out the 10, write 9; write 16 above the ones — makes every step a visible object, and the sentence 'the borrow travelled through the zero: the hundreds paid, the tens relayed' names the structure. Chains also pre-load the zero-trap: the same relay logic, at larger scale, is the next concept's whole subject.",
          how: "Work two chains in writing, every crossing-out shown: 4,306 − 2,968 = 1,338 (the chain at the tens' zero; then a clean borrow at the hundreds). 5,204 − 1,847 = 3,357 (ones 4 under 7: borrow — tens is 0, chain to hundreds: 12 − 10... work it: hundreds 2 → 1, tens 10 → 9, ones 14 − 7 = 7; tens 9 − 4 = 5; hundreds 1 under 8: borrow from thousands (5 → 4): 11 − 8 = 3; thousands 4 − 1 = 3 → 3,357). Estimate both first: ≈ 4,300 − 3,000 = 1,300; ≈ 5,200 − 1,800 = 3,400 — the landings sit inside.",
          where: "Long stock differences; the year-end counts; any subtraction where zeros sit in the minuend — which real ledgers are full of.",
          connects: "The single borrow, extended one hop; the zero-trap is the chain's most famous case; the reverse-check (1,338 + 2,968 = 4,306) is the chain's proof — and the addition-back exercises Chapter 1's cascades.",
        },
        {
          term: "The zero-borrow trap — 300 − 148, defused",
          what: "The chapter's famous trap: 300 − 148. Ones — 0 under 8: borrow; the tens is 0, nothing to give: travel to the hundreds (3 → 2); the tens becomes 10, then relays one to the ones (tens 9, ones 10): 10 − 8 = 2. Tens — 9 under 4: 5. Hundreds — 2 under 1: 1. Difference: 152. The trap's teeth: the beginner sees '0 − 8' and either swaps (8 − 0 = 8: wrong by 6 in that column) or panics at the double-zero and invents an 11 (the 'borrow from nothing' guess). The defusal is the chain's logic named as a rule: A ZERO THAT CANNOT LEND BORROWS FROM THE FIRST NON-ZERO LEFT, AND EVERY ZERO IT PASSED BECOMES NINE — because each passed-through zero first received ten (becoming 10) and then gave one away (becoming 9).",
          why: "Because 300 − 148 is not a contrived drill — it is the shape of real money: a 300 float against a 148.50 basket, a 2,000 budget against 1,847 spent, a 5.00 note against 3.48 (the same trap, smaller). The 'passed zeros become nines' rule converts the panic into a two-second read: 'zeros under pressure become nines; the first non-zero drops by one.' And the trap's deepest lesson is structural: the borrow rule works because of place value, and place value does not break when a room is empty — the ladder's exchange rate holds through the zeros, and the nines are the ladder's receipt.",
          how: "Defuse three zero-traps, the rule spoken each time: 300 − 148 = 152 ('the 3 pays: becomes 2; the zero tens became 10, lent one, is 9; the ones received ten'). 2,000 − 1,847 = 153 (the same shape: 2 → 1, the hundreds' zero → 9, the tens' zero → 9, the ones 10: 10 − 7 = 3; 9 − 4 = 5; 9 − 8 = 1; 1 − 1 = 0 → 153). 5.00 − 3.48 = 1.52 (the money costume: anchored points, the hundredths' zero borrows through — 'pennies under pressure'). Verify each by addition-back: 152 + 148 = 300 ✓; 153 + 1,847 = 2,000 ✓; 1.52 + 3.48 = 5.00 ✓.",
          where: "Round floats against awkward baskets; round budgets against real spends; any '100 − 67' shape that money and time constantly produce.",
          connects: "The borrow chain's famous case; the addition-back proof exercises the zero-carry (a sum landing 152 + 148 = 300 re-meets the zeros from the friendly side); the counting-up method (Lesson 3) is the trap's alternative road: 148 + 2 = 150, + 150 = 300 — no zeros harmed.",
        },
        {
          term: "Money differences — anchored, spoken, countable-back",
          what: "Money subtraction runs the same columns with the points anchored: 50.00 − 13.25 — hundredths: 0 under 5: borrow one tenth ('ten hundredths arrive'): 10 − 5 = 5. Tenths: 0 under 2 (the borrowed-from 0 is now −1): borrow one one: 10 − 1 lent = 9 − 2 = 7. Ones: 0 under 3 (again −1): borrow one ten: 9 − 3 = 6. Tens: 4 − 1 = 3. Difference: 36.75 — and the count-back proves it in public: '13.25, and 75 makes 14; and 6 makes 20; and 30 makes 50.' The two-place floor holds as in Chapter 1: trailing zeros written (50.00, never 50), the vertical point-line drawn, the difference stated to the penny.",
          why: "Because change-giving is the one arithmetic the public watches being done, and the anchored columns are what keep the watched moment calm: the misaligned point under an audience is the stuff of viral videos and lost trust. The count-back is not decoration either — it is the missing-addend reframe performed aloud, so the customer verifies the difference WITH the trader (each spoken landmark is a checkpoint both parties can follow). Ben's Tuesday power-cut runs exactly this pair: the columns for the record, the count-up for the counter.",
          how: "Work three money differences, anchored and spoken, then count each back: 50.00 − 13.25 = 36.75 (count-back: 13.25 + 0.75 = 14, + 6 = 20, + 30 = 50). 100.00 − 62.48 = 37.52 (hundredths 10 − 8 = 2; tenths 9 − 4 = 5; ones 9 − 2 = 7; tens 3 — count-back: 62.48 + 0.52 = 63, + 37 = 100). 20.00 − 5.99 = 14.01 (the near-six trap: hundredths 10 − 9 = 1; tenths 9 − 9 = 0; ones 9 − 5 = 4; tens 1 — count-back: 5.99 + 0.01 = 6, + 14 = 20).",
          where: "Every change-giving; refund calculations; 'how much of the budget is left?'; the ledger's weekly close.",
          connects: "Chapter 1's anchored-point discipline, on the remove side; the count-up is Lesson 3's public method previewed; the reverse (36.75 + 13.25 = 50.00) is the proof that closes the till.",
        },
      ],
      figure: {
        file: "fm_m2_ch2_fig2_borrow.png",
        caption: "Figure 2.5 — The borrow, mastered: 144 − 57 with both exchanges spoken ('ten ones arrive'; 'ten tens arrive'); the borrow chain 4,306 − 2,968 with the travelling exchange drawn through the zero (hundreds 3 → 2, tens 0 → 10 → 9, ones 6 → 16); the zero-trap 300 − 148 with the rule printed ('passed zeros become nines'); and the anchored money difference 50.00 − 13.25 = 36.75 with the count-back beneath.",
        reading: [
          "Reading the picture: the top-left panel is the spoken borrow — the two exchanges of 144 − 57 drawn as arrows descending the ladder, each labelled with its sentence. The sentence is the discipline: it cannot be said and then swapped.",
          "Read the top-right panel as the chain: the borrow at the ones needs a lender; the tens is 0; the arrow travels to the hundreds (3 crossed out, 2 written), returns with ten (the tens' 10 written), then relays one onward (9 and 16). The crossing-outs are the working — visible, checkable, nothing held in the head.",
          "Use the bottom panels as the trap and the public proof: 300 − 148 with the zeros' fate printed beneath them (0 → 9, 0 → 9, 3 → 2 — 'passed zeros become nines'), and the money difference with its point-line and its spoken count-back (13.25 + 0.75 = 14; + 6 = 20; + 30 = 50). The columns for the record; the count-up for the counter.",
        ],
      },
      exercise: {
        title: "Exercise — Borrows, chains, and the trap",
        task: "Part one: work 352 − 168 with every borrow spoken. Part two: the chain 5,204 − 1,847 — estimate first, columns with all crossing-outs, reverse-check. Part three: defuse the trap 2,000 − 1,847 with the zeros' rule spoken, then prove it by addition back.",
        hint: "352 − 168: ones borrow (12 − 8 = 4); tens borrow (14 − 6 = 8); hundreds 2 − 1 = 1 → 184. Chain: ≈ 3,400; ones 14 − 7 = 7; tens 9 − 4 = 5; hundreds borrow (11 − 8 = 3); thousands 4 − 1 = 3 → 3,357; check 3,357 + 1,847 = 5,204. Trap: zeros become nines: 10 − 7 = 3; 9 − 4 = 5; 9 − 8 = 1; 1 − 1 = 0 → 153; check 153 + 1,847 = 2,000.",
        solution: [
          "352 − 168, spoken: ones — 2 under 8: 'borrow one ten — ten ones arrive: twelve minus eight is four.' Tens — 4 under 6: 'borrow one hundred — ten tens arrive: fourteen minus six is eight.' Hundreds — 2 − 1 = 1. Difference: 184. Check: 184 + 168 = 352 ✓.",
          "The chain 5,204 − 1,847: estimate ≈ 5,200 − 1,800 = 3,400. Columns — ones: 4 under 7: borrow; tens is 0: CHAIN to the hundreds (2 → 1); tens 0 → 10 → 9 (one relayed); ones 14 − 7 = 7. Tens: 9 − 4 = 5. Hundreds: 1 under 8: borrow from thousands (5 → 4): 11 − 8 = 3. Thousands: 4 − 1 = 3. Difference: 3,357 — 'close to 3,400, accept.' Reverse: 3,357 + 1,847 = 5,204 ✓ (a carry cascade, Chapter 1's craft, closing Chapter 2's).",
          "The trap 2,000 − 1,847: the rule spoken — 'the first non-zero (the 2) pays: 2 → 1; the passed zeros become nines.' Columns: ones 10 − 7 = 3; tens 9 − 4 = 5; hundreds 9 − 8 = 1; thousands 1 − 1 = 0. Difference: 153. Proof: 153 + 1,847 = 2,000 ✓ — the zeros re-met from the friendly side, and the round number rebuilt.",
        ],
      },
    },
  ],

  terminology: [
    ["Subtraction", "The remove verb: a quantity taken from a quantity, or the gap between them — 42 − 18 = 24."],
    ["Minuend", "The starting number — where you stand: 42 in 42 − 18. It leads; it goes on top of the columns."],
    ["Subtrahend", "The number removed — the walk: 18 in 42 − 18."],
    ["Difference", "The result — the landing, or the gap: 24 in 42 − 18 = 24."],
    ["Directionality", "Subtraction's law: order matters. 42 − 18 = 24, but 18 − 42 = −24 — below zero, on the debt street."],
    ["Chain rule (left to right)", "A run of removes works left to right, each landing the next start: 50 − 20 − 5 = 25 — or join the subtrahends first: 50 − 25."],
    ["Missing addend", "The reframe: 42 − 18 asks 'what addend joins 18 to make 42?' — subtraction is the join, queried backwards."],
    ["Counting up", "Answering a subtraction by walking forward from subtrahend to minuend in landmarks — the market's change-giving."],
    ["Borrow", "The column exchange: take one from the next column left, which arrives as TEN — the ten-times ladder descended."],
    ["Borrow chain", "A borrow that travels two columns, passing through a zero that relays: 4,306 − 2,968 = 1,338."],
    ["Zero-borrow trap", "The famous case: 300 − 148 — a zero that cannot lend borrows from the first non-zero left, and every passed zero becomes NINE."],
    ["Passed zeros become nines", "The trap's rule: each zero received ten (→ 10) and gave one away (→ 9) — the ladder's receipt."],
    ["Anchored difference", "Money subtraction with the points stacked and trailing zeros written: 50.00 − 13.25 = 36.75."],
    ["Count-back", "The spoken proof of change: '13.25, and 75 makes 14, and 6 makes 20, and 30 makes 50' — the missing addend performed aloud."],
    ["Variance", "The working world's name for a difference between plan and truth: planned 950, took 861.40 — variance 88.60."],
    ["Addition-back check", "The proof: difference + subtrahend must rebuild the minuend — 87 + 57 = 144 proves 144 − 57 = 87."],
  ],

};
