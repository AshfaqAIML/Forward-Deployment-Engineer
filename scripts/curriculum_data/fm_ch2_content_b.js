// Course 2 (fm) — Module 1 Chapter 2 content, part B: Lesson 2
// (column addition and subtraction: carrying and borrowing)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The columns: addition and subtraction by hand",
      paras: [
        "The operation is chosen; this lesson works it. Chapter 1's place-value table becomes the column layout: positions aligned, ones under ones, tens under tens. You meet carrying (ten ones becoming one ten, travelling up the ladder) and borrowing (one ten becoming ten ones, travelling down), and the reverse-check that makes every answer self-verifying.",
      ],
      concepts: [
        {
          term: "Column addition — joining, position by position",
          what: "To add multi-digit numbers: write them in columns (ones under ones, tens under tens — the separator aligned), add each column from the RIGHT, and when a column's sum reaches ten or more, write the ones digit and CARRY the tens digit to the next column left. The stall's till: 4.20 + 12.50 + 31.30 — align the points, add the hundredths (0+0+0), the tenths (2+5+3 = 10: write 0, carry 1), the ones (4+2+1+1 = 8), the tens (3): 48.00. Carrying is the ten-times ladder in motion: ten in one column IS one in the next.",
          why: "Because aligned columns make addition a row of single-digit facts — the only arithmetic the hand does — and the carry rule is place value keeping the books: a column's overflow belongs one rung up, and moving it there is not a trick but the definition of the positions. The beginner's two failures (misaligned numbers, forgotten carries) both dissolve in the layout discipline: align first (the separator is the anchor), carry in writing (the small digit ABOVE the next column, never in the head).",
          how: "Add the stall's morning numbers by hand: 89 + 55. Columns: ones 9 + 5 = 14 — write 4, carry 1; tens 8 + 5 + 1 = 14 — write 4, carry 1; hundreds 1. Answer: 144. Check by estimation (≈ 90 + 60 = 150 — close) and, when subtraction is learned, by the reverse (144 − 55 = 89). Three columns, one carry, the whole method.",
          where: "Till totals, order sums, stock counts across days; every later chapter's totals.",
          connects: "Chapter 1's dissection table is this layout; Chapter 6's money addition is the identical discipline with the point aligned; carrying previews multiplication's carries (Lesson 3).",
        },
        {
          term: "Carrying — ten of a position becomes one of the next",
          what: "Carrying is the written rule for column overflow: when a column's sum is ten or more, the ones digit stays in the column and the rest travels left. In 89 + 55 the ones column sums to 14 — 4 stays, 1 (meaning ten ones) travels to the tens column, where it counts as ONE TEN. The ladder's exchange rate makes the travel honest: ten ones = one ten, ten tens = one hundred. Carrying never 'creates' value — it converts it, at the fixed rate the positions set.",
          why: "Because the carry is where beginners lose trust ('why does 1 mean 10 here and 1 there?'), and the ladder answers: the 1's MEANING is set by the column it lands in. The exchange view also fixes the most common carry error — carrying 1 when the column summed to 19 (the carry is 1, the stay-digit 9: 19 = 1 ten + 9 ones). Every carry is one sentence of arithmetic: 'column sums to 14: one ten up, four ones stay.'",
          how: "Run three carries in writing, saying the sentence each time: 9 + 5 = 14 ('one ten up, four stay'); 8 + 5 + 1 = 14 again ('one hundred up, four tens stay'); 6 + 7 = 13, then 4 + 8 + 1 = 13 in 467 + 486 — two carries in one sum, each said aloud. The saying slows the hand enough to make the writing right.",
          where: "Every addition whose columns overflow; multiplication's partial products (Lesson 3); the 'regrouping' of every schoolroom since place value was invented.",
          connects: "The carry is the ten-times ladder climbed; the borrow (next concept) is the same ladder descended — two directions of one exchange.",
        },
        {
          term: "Column subtraction — removing, with borrowing",
          what: "To subtract: align columns, work from the right, and when the top digit is smaller than the bottom, BORROW — take one from the next column left, which becomes ten in the current column. The stall's noon count: 144 − 57. Ones: 4 < 7 — borrow from the tens (the 4 tens become 3): 14 − 7 = 7. Tens: 3 < 5 — borrow from the hundreds (1 hundred becomes 10 tens): 13 − 5 = 8. Hundreds: 0 − 0 = 0. Answer: 87. The check is the reverse: 87 + 57 = 144 — the removal rebuilt the original.",
          why: "Because subtraction's borrowing is the beginner's most-feared move, and the fear shrinks the moment borrowing is seen as the ladder's other direction: the borrowed '1' is not a magic wand, it is ten ones arriving from the tens column (or ten tens from the hundreds), at the fixed exchange rate. The reverse-check (add the answer back) is the confidence machine: a subtraction verified by addition is a fact, not a hope — and the check costs less than the original sum.",
          how: "Work 144 − 57 in writing with the borrows said aloud: 'ones: 4 under 7 — borrow one ten: fourteen minus seven is seven; tens: three under five — borrow one hundred: thirteen minus five is eight; hundreds: nothing minus nothing is nothing — 87.' Then reverse: 87 + 57 — ones 7 + 7 = 14 (4, carry 1); tens 8 + 5 + 1 = 14 (4, carry 1); hundreds 1 — 144. The round trip holds.",
          where: "Change-giving, stock differences, budget gaps; every 'how much less / how many left' question.",
          connects: "The borrow is the carry reversed (they cancel: borrow then add-back is the identity); Chapter 4's negative numbers explain what would have happened without the borrow (4 − 7 = −3 — the debt the borrow prevents).",
        },
        {
          term: "The reverse check — every answer verified a second way",
          what: "Every operation has an undo: addition undoes subtraction (87 + 57 = 144 verifies 144 − 57 = 87), subtraction undoes addition (144 − 55 = 89 verifies 89 + 55 = 144). The discipline: never trust a lone answer — reverse it before writing it down as final. The reverse check is stronger than re-reading the working (re-reading repeats the same slip; reversing tests the RESULT against a different operation). One caution: the reverse must be computed honestly, not by copying — the check only counts if it starts from the answer and rebuilds the given.",
          why: "Because the course's whole verification culture (and the platform's own batteries) rests on this: an answer that survives reversal is proved; an answer that merely looks plausible is a guess wearing digits. The beginner's 'I checked it' usually means 'I read it again' — the reverse check replaces reading with arithmetic. And the habit scales: Chapter 5's fractions check by multiplication (a common-denominator sum reversed), Chapter 6's money checks by the till's own totals; the reverse is the universal proof.",
          how: "Run the pair both ways once: compute 144 − 57 = 87, then verify 87 + 57 = 144. Compute 6 × 24 = 144 (next lesson), then verify 144 ÷ 6 = 24. Say the structure aloud each time: 'the undo of remove is join; the undo of repeat is share.' Two sentences, every operation, checked forever.",
          where: "Every final answer in this course and out of it; till reconciliation at close; order forms before sending.",
          connects: "The platform's exercises grade by exact answer — the reverse check is how the learner grades themselves BEFORE the platform does; Chapter 7's discipline makes it the second of the three beats (estimate, compute, verify).",
        },
      ],
      figure: {
        file: "fm_m1_ch2_fig2_columns.png",
        caption: "Figure 2.2 — The columns at work: 144 − 57 with both borrows shown as ladder-travelling exchanges (one hundred → ten tens; one ten → ten ones), and the reverse check 87 + 57 = 144 rebuilding the original beside it.",
        reading: [
          "Reading the picture: the left panel is the subtraction laid out in columns — the ones borrow (4 under 7: one ten arrives, fourteen minus seven is seven) and the tens borrow (3 under 5: one hundred arrives as ten tens, thirteen minus five is eight) are drawn as arrows travelling DOWN the ten-times ladder, each labelled with its exchange sentence.",
          "Read the right panel as the confidence machine: 87 + 57 rebuilt in columns, the two carries drawn climbing the ladder — the exact reverses of the borrows — landing on 144. The borrow and the carry are the same exchange in opposite directions; doing both is the round trip that proves the answer.",
          "Use the bottom strip as the three-beat rhythm made concrete: estimate (140 − 60 = 80), compute (87), compare ('close — accept'). The figure is the chapter's method in one drawing: aligned columns, said-aloud exchanges, a reversed proof.",
        ],
      },
      exercise: {
        title: "Exercise — The noon count, worked and proved",
        task: "Part one: estimate 144 − 57 with rounded numbers. Part two: work 144 − 57 in columns, saying both borrows aloud as exchange sentences. Part three: verify by the reverse (add 87 + 57) and state the round trip in one sentence.",
        hint: "Estimate: 140 − 60 = 80. Borrow one: ones 4 < 7, so one ten arrives: 14 − 7 = 7. Borrow two: tens 3 < 5, so one hundred arrives as ten tens: 13 − 5 = 8. Reverse: 87 + 57 — ones 14 (4, carry 1), tens 14 (4, carry 1), hundreds 1.",
        solution: [
          "The estimate: round 144 to 140 and 57 to 60 — 140 − 60 = 80. The real answer should be near 80 and near 90; anything like 800 or 8 is a size error the estimate catches.",
          "The working, borrows said: ones — 4 under 7: borrow one ten ('ten ones arrive'): 14 − 7 = 7. Tens — 3 under 5: borrow one hundred ('ten tens arrive'): 13 − 5 = 8. Hundreds — 0 − 0 = 0. Answer: 87 rolls remain at noon. Two borrows, two exchange sentences, no magic.",
          "The proof: 87 + 57 — ones 7 + 7 = 14 (write 4, carry one ten); tens 8 + 5 + 1 = 14 (write 4, carry one hundred); hundreds 1 — 144. The round trip in one sentence: 'the removal, rebuilt by joining, returns the original — 87 is proved.'",
        ],
      },
    },
  ],

  terminology: [
    ["Operation", "One of the four moves on quantities: addition (join), subtraction (remove), multiplication (repeat), division (share)."],
    ["Addition", "Joining quantities together; the story cues: altogether, in total, combined."],
    ["Subtraction", "Removing one quantity from another, or finding the difference; the cues: left, remaining, difference, change."],
    ["Multiplication", "Repeating equal groups; 6 × 24 is six groups of 24; the cues: each crate holds, rows of, per box."],
    ["Division", "Sharing a total equally, or grouping into equal sets; 87 ÷ 6 asks how many sixes are in 87; the cues: shared equally, per box, each gets."],
    ["Sum", "The result of an addition — 89 + 55 has sum 144."],
    ["Difference", "The result of a subtraction — the gap between two numbers; 144 − 57 has difference 87."],
    ["Product", "The result of a multiplication — 6 × 24 has product 144."],
    ["Quotient", "The result of a division — 87 ÷ 6 has quotient 14 (with remainder 3)."],
    ["Carry", "The column overflow rule in addition: when a column sums to ten or more, the ones digit stays and the rest travels one column left (ten ones = one ten)."],
    ["Borrow", "The column rule in subtraction: when the top digit is smaller, take one from the next column left, worth ten in the current column (one ten = ten ones)."],
    ["Remainder", "The amount left over after division that cannot make another whole group — 87 ÷ 6 = 14 remainder 3; three real rolls, not noise."],
    ["Estimate", "A quick rounded calculation done before the exact one, used to check the answer's size: 144 − 57 ≈ 140 − 60 = 80."],
    ["Reverse check", "Verifying a result by undoing it with the opposite operation: 87 + 57 = 144 proves 144 − 57 = 87."],
    ["Story cue", "A word or phrase in a word problem that signals the operation: 'altogether' (add), 'left' (subtract), 'each holds' (multiply), 'shared equally' (divide)."],
    ["Direction test", "The check for the two-faced word 'each': given the per-item and asked the total → multiply; given the total and asked the count → divide."],
  ],

};
