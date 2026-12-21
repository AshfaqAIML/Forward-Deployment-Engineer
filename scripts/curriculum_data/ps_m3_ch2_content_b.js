// Course 5 (ps) — Module 3 Chapter 2 content, part B: Lesson 2
// (twos, times tables, growing backwards) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Steps in the wild: twos, tables and growing backwards",
      paras: [
        "The three families are the stall's own; this lesson meets their wild cousins. The twos of even and odd, the skip counting that turns out to be the times tables in market clothes, and the downhill patterns where the step subtracts — because growing backwards is still growing under a rule.",
      ],
      concepts: [
        {
          term: "The twos — even numbers and odd numbers",
          what: "THE TWOS are the market's oldest step family. EVEN numbers count by 2 from 2: 2, 4, 6, 8, 10 — the pattern of pairs, complete crates, and full rows. ODD numbers count by 2 from 1: 1, 3, 5, 7, 9 — the pattern of the leftover one, the odd bun after the tray is full. Both are step patterns with step +2; they differ only in their START — 2 against 1 — and the start decides everything about which numbers ever appear in the list: evens land on 10, odds never do.",
          why: "Because even and odd answer real questions every market day: can 50 buns sit in trays of 2 without a loner — 50 is even, so yes; does an odd number of bottles ever fill packs of 2 exactly — no, an odd never lands on an even pile. Module 2's remainder cases were even-and-odd wearing work clothes — 18 packs on 4-rows left 2 standing over — and the twos are also the learner's first proof that two patterns with the SAME step can still never meet, because their starts live in different families.",
          where: "Pairs and loners everywhere: trays of 12 split by 2s, till coins counted by 2s, market stalls down the left side (odd numbers) and right side (even numbers).",
          connects: "The start (next concept sharpens it: start and step are the two numbers that carry a pattern); Module 2's remainder cases (the odd one standing over); Chapter 4's constant-difference test (the twos are its smallest specimen).",
          how: "Walk the market street by 2s: stalls on the left run 1, 3, 5, 7, 9 — odd; stalls on the right run 2, 4, 6, 8, 10 — even. Two lists, one step (+2), two starts (1 and 2), and never a stall number in common: the starts keep the families apart forever, which is the start's whole sermon in one walk.",
        },
        {
          term: "Skip counting — the times tables in market clothes",
          what: "SKIP COUNTING is counting by a step bigger than 1 — by 6s, by 12s, by 24s — and every skip count IS a times table: counting 6, 12, 18, 24, 30 is reciting 6 × 1, 6 × 2, 6 × 3, 6 × 4, 6 × 5 — the six-times table, wearing a shelf strip instead of a schoolbook cover. The pack strip, the tray stack and the crate stair are the 6-, 12- and 24-times tables standing in the market, and the learner who hears a skip count hears a multiplication table reading its own entries out loud, in order.",
          why: "Because it demystifies both things at once. The times table stops being a schoolroom chant with no home and becomes the stall's own stock arithmetic: 'six packs, how many bottles?' is 6 × 6 = 36 — row six of the strip, said not counted. And the pattern stops being scenery and becomes a working tool: any 'how many in N of them' question is answered by finding the row, and Chapter 3 will give that row its proper name — the position.",
          where: "Every stock count in packs, trays and crates; every 'how many in N boxes' question; the times tables, all of them, living in the market's own shelves.",
          connects: "Chapter 3 (positions: the row number becomes a mathematical object); Module 2's repeat job (skip counting is repeat, seen from the counting side); the three families (Lesson 1's stairs, now revealed as tables).",
          how: "Hear the table inside the strip: count the packs aloud — '6, 12, 18, 24, 30, 36' — and write the rows beside them — '6 × 1 = 6, 6 × 2 = 12, 6 × 3 = 18, 6 × 4 = 24, 6 × 5 = 30, 6 × 6 = 36'. Two columns, one truth: the strip and the table are the same animal, and the shelf has been teaching arithmetic all along.",
        },
        {
          term: "Growing backwards — the negative step",
          what: "A NEGATIVE STEP is a step that subtracts: the list runs DOWNHILL by the same amount each time, and the rule sentence is written start-and-step like any other — 'float: start 40, step −5' walks 40, 35, 30, 25, 20, 15, 10, 5, 0; 'roll stock through the day: start 120, step −24' walks 120, 96, 72, 48, 24, 0. Everything true uphill is true downhill: the step must be constant at every pair (35 − 40 is a step of −5, and 30 − 35 is −5 again), and the prediction works the same — from 25, the next is 25 − 5 = 20, said before looking.",
          why: "Because half the market's real patterns drain, not fill: stock sells down, floats draw down, ice melts, hours run out. A beginner who has only met climbing steps reads a falling list as 'no pattern' and starts recounting from zero — the exact waste this module exists to retire. The negative step also adds the boundary question with teeth: downhill lists end at ZERO in the real world — the stock runs out, the float empties — and 'when does it reach zero?' is the honest boundary question, answered by walking the steps.",
          where: "Stock through a selling day, floats through a buying morning, anything used up at a steady rate; every countdown the market runs.",
          connects: "The boundary (Chapter 1's third find — downhill lists make it urgent); the subtraction job (Module 2's remove, wearing a pattern's coat); Chapter 4 (arithmetic sequences include negative steps as first-class family members).",
          how: "Walk the float down aloud: 'start 40, step −5' — 40 − 5 = 35, 35 − 5 = 30, 30 − 5 = 25, 25 − 5 = 20, and so on down to 5 − 5 = 0 — eight bags of ice, and the eighth empties the float. The step held at every pair, the boundary is zero, and the boundary QUESTION — 'how many bags until empty?' — was answered by the walk, not by a recount.",
        },
        {
          term: "The start — where the family begins to matter",
          what: "THE START is the pattern's first number, and with the step it is the second of the two numbers that carry the whole pattern: 'start 24, step 24' is the whole crate stair; 'start 1, step 2' is the whole odd family; 'start 40, step −5' is the whole float story. Same step, different start, different list: start 6 step +6 gives 6, 12, 18, but start 3 step +6 gives 3, 9, 15 — and only ONE of those lists ever says 12. Beginners watch the step and squint at the start; the market's habits watch both, because questions are asked about particular numbers, and only the start says which numbers ever arrive.",
          why: "Because the start decides membership: the even family never visits 9; a tray stack starting at 12 never holds 25 buns; a float starting at 40 with step −5 never reads 27. Knowing the start is also what makes Chapter 6's missing-value walks possible — a hidden number in the middle is found by walking from a KNOWN start, and a hidden start is found by walking backwards from a known later term. Two numbers, start and step: the whole pattern carried in the market's pocket.",
          where: "The first entry of every ledger column; the first row of every skip count; the top line of every Card 2 entry.",
          connects: "Start and step (Lesson 3's written rule); the twos (two families, one step, different starts); Chapter 6 (walking from the start to find what stains hide).",
          how: "Prove the start's power with two sentences: 'start 6, step +6' walks 6, 12, 18, 24 — and 'start 3, step +6' walks 3, 9, 15, 21. One step, two starts, two lists that never share a number — the same difference, 21 − 15 = 6, holding in both. The step says how the family moves; the start says who is in it.",
        },
      ],
      figure: {
        file: "ps_m3_ch2_fig2_wild.png",
        caption: "Figure 3.5 — Steps in the wild: the twos as the market street (left stalls odd — 1, 3, 5, 7, 9; right stalls even — 2, 4, 6, 8, 10; one step, two starts, no number in common); the skip-count panel (6, 12, 18, 24, 30, 36 beside its table rows 6 × 1 = 6 through 6 × 6 = 36 — the strip and the table, one animal); and the downhill panel — the float's negative step walking 40 − 5 = 35, 35 − 5 = 30, 30 − 5 = 25 down to 5 − 5 = 0, the zero boundary stamped at the bottom of the stair.",
        reading: [
          "Reading the picture: the left panel is the market street — odd stalls down one side, even stalls down the other, both stepping +2 from different starts, and the middle of the street empty of shared numbers.",
          "Read the middle panel as the unmasking: the pack strip and the six-times table drawn as two columns of the same ladder, arrows tying each rung 6, 12, 18 to its table row, because skip counting IS the times table in market clothes.",
          "Use the right panel as the downhill walk: the float stair descending by −5 with every step's subtraction printed, zero circled at the bottom — the boundary where the pattern's question changes from 'what next?' to 'when does it end?', which is the boundary's whole career.",
        ],
      },
      exercise: {
        title: "Exercise — Twos, tables and downhill walks",
        task: "Part one: (a) continue the odd family two places: 1, 3, 5, 7, __, __; (b) continue the even family two places: 2, 4, 6, __, __; (c) say which family 50 belongs to and how you know without counting the whole list. Part two: skip count by 12s five places — write both the list and the table rows underneath — and say what the fifth place names in the market. Part three: the stock list reads 90, 72, 54 — find the step, write start-and-step, and walk it forward two places and backward to zero.",
        hint: "Part one: the twos step +2; 50 splits into pairs with none over. Part two: 12 × 1 = 12 begins the list; the fifth place is a tray stack five high. Part three: the step is found between neighbours — 72 − 90 is a step of −18, and 54 − 72 agrees; walking forward subtracts, walking to zero keeps subtracting until the shelf is bare.",
        solution: [
          "The twos: (a) odd continues 7 + 2 = 9, then 9 + 2 = 11 — start 1, step +2; (b) even continues 6 + 2 = 8, then 8 + 2 = 10 — start 2, step +2; (c) 50 belongs to the even family — 50 splits into 25 pairs with none standing over, and the even family's start (2) and step (+2) land on it exactly, while the odd family never will.",
          "The skip count by 12s: the list runs 12, 24, 36, 48, 60; the table rows underneath run 12 × 1 = 12, 12 × 2 = 24, 12 × 3 = 36, 12 × 4 = 48, 12 × 5 = 60. The fifth place names the market's five-tray stack — 60 buns standing, said from the table row without climbing the stack: skip counting and the times table are the same animal, one in market clothes.",
          "The downhill stock: the step between neighbours is 72 − 90 = a step of −18 (written as 90 − 18 = 72 if the walk is preferred forward), and 54 − 72 agrees — the rule reads 'start 90, step −18'. Forward two places: 54 − 18 = 36, then 36 − 18 = 18. Backward to zero: 18 − 18 = 0 — five falls of 18, 90 down to 0, and the boundary answers 'when does it end?' — at the fifth step, when the shelf reads bare.",
        ],
      },
    },
  ],

  terminology: [
    ["Number pattern", "A list of numbers where the same amount repeats under a rule — the pattern of Chapter 1, wearing its counting costume."],
    ["Step", "How much the list changes each time, found by subtracting each term from the next: 48 − 24 = 24 means the crate stair steps 24."],
    ["Constant step", "A step that gives the same answer at every neighbouring pair — the demand every step pattern must satisfy before it can be trusted."],
    ["Start", "The pattern's first number; with the step, the two numbers that carry the whole pattern: start 24, step 24."],
    ["Step family", "All the patterns sharing a step: the stall's 24s, 12s and 6s — one shape, three number-sets."],
    ["Even numbers", "The family that counts by 2 from 2: 2, 4, 6, 8, 10 — pairs and complete trays, no loner standing over."],
    ["Odd numbers", "The family that counts by 2 from 1: 1, 3, 5, 7, 9 — always one standing over when pairs are made."],
    ["Skip counting", "Counting by a step bigger than 1: 6, 12, 18, 24 — the times table in market clothes."],
    ["Times table", "The multiplication rows 6 × 1 = 6, 6 × 2 = 12, 6 × 3 = 18 ... — the same list the skip count recites."],
    ["Negative step", "A step that subtracts: start 40, step −5 walks 40, 35, 30, 25 — the pattern of everything that drains."],
    ["Downhill pattern", "A list with a negative step: stock selling down, floats drawing down, hours running out."],
    ["Zero boundary", "The downhill pattern's natural boundary: the step keeps subtracting until the list reaches 0, and 'when?' is the boundary's question."],
    ["Near-miss list", "A list whose first pair looks like a step but whose later pairs disagree — 2, 4, 8 — failing the constant-step demand."],
    ["Step rule", "The pattern written in two numbers — start and step — plus the promise that the step never changes its mind."],
    ["Step finder", "Card 2: any two neighbours name the step; every pair must agree before the step is trusted."],
    ["Run-out time", "The downhill question: how many steps until the list reaches zero — answered by walking, not by recounting."],
    ["Rules-line entry (step form)", "A pattern entered on the problem-book rules line as start-and-step: 'roll crates — start 24, step +24: five crates 120, ten crates 240.'"],
  ],

};
