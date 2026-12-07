// Course 2 (fm) — Module 2 Chapter 4 content, part B: Lesson 2
// (the craft: short division; the long division cycle run by the
// story-sentence; decimal finishes; the balance move)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The craft: short division, the long cycle, and decimal finishes",
      paras: [
        "The grammar is owned; this lesson runs it. Short division (one-digit divisors) carries remainders from position to position; the long division cycle — ask, multiply, subtract, bring down — is taught as the shopkeeper's sentence, a story told in columns rather than a ritual of arrows; and decimal finishes take quotients past the point where the story needs exactness — including the chapter's promised computation: 96 ÷ 0.85, the break-even, found directly at last.",
      ],
      concepts: [
        {
          term: "Short division — the one-digit carry craft",
          what: "Short division (one-digit divisor) works left to right, position by position, carrying each position's remainder into the next: 5,835 ÷ 6 — thousands: 5 ÷ 6 = 0 r 5 (write nothing, carry 5); hundreds: 53 ÷ 6 = 8 r 5 (write 8, carry 5); tens: 58 ÷ 6 = 9 r 4 (write 9, carry 4); ones: 45 ÷ 6 = 7 r 3 (write 7, remainder 3). Quotient: 972 remainder 3 — and the two-move check: 972 × 6 = 5,832, + 3 = 5,835 ✓. The method is the shopkeeper's chant: at each position, 'how many sixes in [the running number]?' — the answer written, the leftover carried to meet the next digit.",
          why: "Because short division is the division the market actually runs by hand (splits by 2-9: per-helper shares, per-pack counts, per-day rates), and its discipline is one rule: EVERY position's remainder is carried — written small beside the next digit, never held in the head. The beginner's classic error (dropping the carry: 5,835 ÷ 6 answered 982, the 4 lost between positions) is Chapter 1's dropped-carry in the fourth costume, and the cure is the same: the written remainder, the spoken position. The two-move check closes every one — and notice its shape: the check is a multiplication and an addition, Chapters 3 and 1 serving Chapter 4.",
          where: "Per-helper and per-pack splits by small numbers; unit pricing (total ÷ count); any one-digit divisor — the everyday divisions.",
          connects: "The carry discipline of Chapters 1 and 3, in the division costume; the position-by-position structure is place value working right to left (the mirror of multiplication's direction); the two-move check is the missing-factor reframe, run forward.",
          how: "Work three by the chant, carries written: 5,835 ÷ 6 = 972 r 3 (the drill, checked). 3,469 ÷ 7 — 3 ÷ 7 = 0 r 3; 34 ÷ 7 = 4 r 6; 66 ÷ 7 = 9 r 3; 39 ÷ 7 = 5 r 4: quotient 495 r 4 (check: 495 × 7 = 3,465, + 4 = 3,469 ✓). 2,916 ÷ 4 — 29 ÷ 4 = 7 r 1; 11 ÷ 4 = 2 r 3; 36 ÷ 4 = 9 r 0: quotient 729 exactly (check: 729 × 4 = 2,916 ✓ — and ÷ 4 is the halving road twice, Lesson 3's preview).",
        },
        {
          term: "The long division cycle — ask, multiply, subtract, bring down",
          what: "Two-digit and larger divisors run the CYCLE, taught as the shopkeeper's sentence. 87 ÷ 6 = 14 r 3, the long way, position by position: ASK — 'how many sixes in 8 (the leading digit)?' One. MULTIPLY — 1 × 6 = 6. SUBTRACT — 8 − 6 = 2. BRING DOWN — the 7 joins: 27. ASK again — 'how many sixes in 27?' Four. MULTIPLY — 4 × 6 = 24. SUBTRACT — 27 − 24 = 3. BRING DOWN — nothing left: the 3 is the remainder. Quotient (the asked-answers, read down the side): 14 r 3. The cycle is four moves, repeated once per digit of the quotient, and every move is a chapter already owned: ask is the missing factor (Chapter 3, queried), multiply is Chapter 3, subtract is Chapter 2, bring down is place value.",
          why: "Because long division taught as ritual (the arrows, the 'gotas' mnemonic) is forgotten the week after the exam — while taught as a SENTENCE ('how many sixes in eighty-seven? Fourteens: fourteen sixes are eighty-four, three over') it is the market's own question, worked position by position. The cycle's four moves are each a previously-owned verb, and that is the deep point: division is not a new skill but the whole module run in rotation — ask (the mirror), multiply (the repeat), subtract (the remove), bring down (the place). The learner who hears the sentence while writing the columns owns a method they can rebuild; the learner who memorises arrows owns a method that abandons them.",
          where: "Two-digit divisors: prices ÷ quantities, takings ÷ days, areas ÷ widths; any division the head cannot chunk; the base of the decimal finishes.",
          connects: "All three previous chapters, rotating; the story-sentence is Module 1 Chapter 2's Amara chant ('how many bags can I still buy?'), formalised; the cycle is Stage 3's polynomial long division, waiting in costume.",
          how: "Run the cycle on two, the sentence spoken at each ask: 87 ÷ 6 (the drill, above: ask 1, ask 4, remainder 3 — 'fourteen sixes, three over'). 342 ÷ 12 — ask: 'how many twelves in 3?' None — widen: 'in 34?' Two. 2 × 12 = 24; 34 − 24 = 10; bring down the 2: 102. Ask: 'how many twelves in 102?' Eight. 8 × 12 = 96; 102 − 96 = 6. Quotient: 28 r 6 (check: 28 × 12 = 336, + 6 = 342 ✓). Both cycles: four moves per digit, the sentence carrying the working.",
        },
        {
          term: "Decimal finishes — past the point, to what the story needs",
          what: "When the story needs more than a whole quotient, the cycle continues past the point: add a decimal point and zeros to the dividend (its value unchanged — 87 = 87.0 = 87.00) and bring down zeros as the cycle asks. 87 ÷ 6 continued: remainder 3, bring down 0 → 30; ask: 'sixes in 30?' Five; 5 × 6 = 30; subtract 0. Quotient: 14.5 — 87 ÷ 6 = 14.5 exactly (the remainder of Module 1's bags was half a bag all along). And the division that needs finishing for the stall: 96 ÷ 0.85 — the BALANCE MOVE first (Module 1 Chapter 6, returning): multiply divisor and dividend by 100 (0.85 → 85; 96 → 9,600 — the value of the quotient unchanged, both sides scaled together); then the cycle: 9,600 ÷ 85 — ask: 'eighty-fives in 960?' Eleven (11 × 85 = 935); 960 − 935 = 25; bring down 0 → 250; ask: 'in 250?' Two (2 × 85 = 170); 250 − 170 = 80; bring down 0 → 800; ask: 'in 800?' Nine (9 × 85 = 765); 800 − 765 = 35... and the honest finish at two places: 112.94 (to 2 dp), with the note that the pattern repeats forever — the exact boundary is 112.94-and-a-fraction rolls: the 113th roll is the first that pays, exactly as Chapter 3's check said.",
          why: "Because the break-even question — the chapter's opening promise — needs a decimal finish (112.94, not 'about 113'), and because decimal quotients are where division meets the money world: per-unit costs (34.50 ÷ 24 = 1.4375 → 1.44 per unit), rates, and the honest statement of repeating answers (96 ÷ 0.85 = 112.941176..., the sixes-and-sevens tail that the story rounds by its verb). The balance move earns its return: dividing by a decimal is illegal in the columns (the ask-step needs whole groups), so BOTH numbers scale by ten until the divisor is whole — the multiply-both licence of Module 1's fractions, now working for division.",
          where: "Exact rates and per-units; the break-even boundary; any quotient the story needs past the whole number; converting to decimals the divisions that 'don't go.'",
          connects: "The balance move is Module 1 Chapter 6's, returned with honour; the decimal finish is Module 1's tenths-hundredths, now generated by the cycle; the repeating tail (112.9411764705...) previews Chapter 5's fractions that cannot finish in decimals (1/3 = 0.333...).",
          how: "Finish two divisions past the point: 87 ÷ 6 = 14.5 (one zero brought down, the cycle once, exact). 34.50 ÷ 24 — the money finish: 34.50 ÷ 24 = 1.4375 → '1.44 per unit, rounded up at the final line — the price must cover.' And the promised one: 96 ÷ 0.85 by balance and cycle → 112.94 (2 dp), the sentence: 'one hundred twelve and ninety-four hundredths rolls — the 113th roll is the first that pays.'",
        },
      ],
      figure: {
        file: "fm_m2_ch4_fig2_cycle.png",
        caption: "Figure 2.11 — The craft: short division 5,835 ÷ 6 = 972 r 3 with the position-carries written small; the long cycle 87 ÷ 6 = 14 r 3 as four moves labelled (ASK 'how many sixes in 8?' · MULTIPLY 1 × 6 · SUBTRACT 8 − 6 · BRING DOWN the 7); the decimal finish 87 ÷ 6 = 14.5 (the zero brought down); and the promised computation 96 ÷ 0.85 — balance move (× 100 both) then the cycle to 112.94, the break-even found directly.",
        reading: [
          "Reading the picture: the left panel is short division — the dividend's digits with the small carried remainders written beside them (5, 5, 4 travelling position to position), the quotient digits appearing above, the final remainder 3 boxed. The chant beneath: 'how many sixes in fifty-three? Eight, five over.'",
          "Read the centre panel as the cycle, labelled move by move: the ask-answer written on top (1, then 4), each multiply beside it (6, then 24), each subtract beneath (2, then 3), the bring-down arrows pulling digits into the next ask. Four moves, two digits, the sentence carrying the columns: 'fourteen sixes, three over.'",
          "Use the right panels as the finishes: the decimal continuation (87.0 — the zero brought down, the cycle once more: 14.5, 'half a bag, as the fraction said') and the chapter's promised computation: 96 ÷ 0.85 with the balance move drawn (both numbers × 100: 9,600 ÷ 85) and the cycle run to 112.94 — the break-even boundary, found directly at last, with Chapter 3's 113-roll check standing beside it in agreement.",
        ],
      },
      exercise: {
        title: "Exercise — The cycle, run and finished",
        task: "Part one: 3,469 ÷ 7 by the chant, carries written, two-move check. Part two: 342 ÷ 12 by the cycle, the ask-sentence spoken at each step. Part three: the finishes — 87 ÷ 6 to its decimal exact; and 34.50 ÷ 24 to the penny, with the rounding sentence (the price must cover).",
        hint: "3,469 ÷ 7 = 495 r 4 (3 r 3; 34 → 4 r 6; 66 → 9 r 3; 39 → 5 r 4); check 495 × 7 + 4 = 3,469. Cycle: 34 ÷ 12 = 2 (24; 10, bring down 2); 102 ÷ 12 = 8 (96; 6): 28 r 6. Finishes: 87 ÷ 6 = 14.5; 34.50 ÷ 24 = 1.4375 → 1.44 (cover).",
        solution: [
          "3,469 ÷ 7, by the chant: 3 ÷ 7 = 0 r 3 (nothing written, the 3 carried); 34 ÷ 7 = 4 r 6 ('four sevens are twenty-eight, six over' — 4 written, 6 carried); 66 ÷ 7 = 9 r 3 ('nine sevens are sixty-three, three over'); 39 ÷ 7 = 5 r 4. Quotient: 495 remainder 4. Check: 495 × 7 = 3,465, + 4 = 3,469 ✓.",
          "342 ÷ 12, cycle spoken: ASK 'how many twelves in 3?' — none, widen to 34. ASK 'in 34?' — two. MULTIPLY 2 × 12 = 24. SUBTRACT 34 − 24 = 10. BRING DOWN the 2 → 102. ASK 'in 102?' — eight. MULTIPLY 8 × 12 = 96. SUBTRACT 102 − 96 = 6. Quotient: 28 r 6 (check: 28 × 12 = 336, + 6 = 342 ✓).",
          "The finishes: 87 ÷ 6 — remainder 3, the point and zero added, the cycle once more: 30 ÷ 6 = 5 exact: 14.5 (and the fraction agrees: 3/6 = 1/2 — half a bag, as Module 1's tray said). 34.50 ÷ 24 — the cycle: 345 ÷ 24 = 14 r 9 (14 × 24 = 336); bring down 0 → 90; 90 ÷ 24 = 3 r 18; bring down 0 → 180; 180 ÷ 24 = 7 r 12; bring down 0 → 120; 120 ÷ 24 = 5 exact: 1.4375 — and the rounding sentence: '1.44 per unit, rounded UP at the final line — the price must cover.'",
        ],
      },
    },
  ],

  terminology: [
    ["Division", "The share verb: a total split into equal shares, or grouped into equal sets — 87 ÷ 6 = 14 r 3."],
    ["Dividend", "The total being shared — 87 in 87 ÷ 6. In the mirror: the product."],
    ["Divisor", "The number of shares (sharing) or the size of each group (grouping) — 6 in 87 ÷ 6. In the mirror: the given factor."],
    ["Quotient", "The answer — 14 in 87 ÷ 6: the amount each (sharing) or the count of groups (grouping)."],
    ["Remainder", "The leftover that cannot make another full share — 3 in 87 ÷ 6: named, used, never discarded."],
    ["Sharing", "The first direction: the divisor is the NUMBER of shares — '438 among 6 helpers: how many each?'"],
    ["Grouping", "The second direction: the divisor is the SIZE of each group — '14 days into batches of 3: how many batches?'"],
    ["Missing factor", "The reframe: 96 ÷ 0.85 asks 'what factor times 0.85 makes 96?' — division is multiplication, read backwards."],
    ["Two-move check", "Quotient × divisor + remainder = dividend — 14 × 6 + 3 = 87: the reframe run forward, all four parts used."],
    ["Short division", "The one-digit method, left to right, each position's remainder carried small: 5,835 ÷ 6 = 972 r 3."],
    ["The cycle (long division)", "ASK 'how many divisors in the running number?' · MULTIPLY · SUBTRACT · BRING DOWN — four moves per quotient digit, the shopkeeper's sentence."],
    ["Shopkeeper's sentence", "The long division's spoken form: 'how many sixes in eighty-seven? Fourteens: fourteen sixes are eighty-four, three over.'"],
    ["Decimal finish", "Continuing the cycle past the point (zeros brought down): 87 ÷ 6 = 14.5; 34.50 ÷ 24 = 1.4375."],
    ["Balance move", "Dividing by a decimal: multiply divisor and dividend by the same power of ten — 96 ÷ 0.85 = 9,600 ÷ 85 — the quotient unchanged."],
    ["Repeating quotient", "A division whose decimal tail never ends: 96 ÷ 0.85 = 112.9411... — stated to the places the story needs, by its rounding verb."],
    ["Division by zero (undefined)", "The forbidden wall: 5 ÷ 0 asks 'what times 0 makes 5?' — the annihilator says nothing does. No answer exists; the question is refused."],
    ["One-way door", "0 ÷ 5 = 0 is defined (nothing each); 5 ÷ 0 is not — the wall belongs to the divisor alone."],
    ["Per-unit cost", "The working world's most-used quotient: total ÷ count — 34.50 ÷ 24 = 1.4375 → 1.44 (the price must cover)."],
  ],

};
