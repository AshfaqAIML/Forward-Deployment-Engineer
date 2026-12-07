// Course 2 (fm) — Module 1 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (choosing the operation; the four stories).
// Arithmetic in scripts/fm_m1_math_check.py (column sums, products, quotients).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "The Four Operations",
    coverTitle: "The Four Operations",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 2 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's place value — now the positions go to work",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 2: The four operations · FDE Academy",
    intro: {
      para: "Every business question about quantities runs on four verbs: add, subtract, multiply, divide. The skill this chapter teaches is not computing — a calculator computes — it is knowing WHICH operation a story is asking for, and then carrying it out by hand with the confidence that the columns cannot slip. The live lesson 'The four operations, in real shops' planted this flag; this chapter gives it three full lessons: choosing the operation from the story's cues, working the columns (carrying and borrowing as digits travelling the ten-times ladder), and division with remainders treated honestly — the leftover rolls are real rolls, not noise.",
      para2: "Amara's stall supplies every number: 144 rolls baked and 57 sold by noon (subtract to find what remains: 87); bags of 6 (divide: 14 bags, remainder 3 — three rolls left unbought); 6 crates of 24 (multiply: 144). The stories are chosen so the operation is visible in the noun and the verb — 'altogether' adds, 'left' subtracts, 'each' multiplies or divides — and the column layouts are chosen so Chapter 1's place-value table is recognisably the same drawing.",
      para3: "Three lessons carry the chapter. Lesson 1 teaches the choosing: the four story shapes and their cues. Lesson 2 teaches the working: column addition and subtraction with carrying and borrowing. Lesson 3 completes the set: multiplication as repeated equal groups, and division — sharing and grouping — with the remainder kept honest.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The four operations' names, the column-craft words (carry, borrow, remainder), and the story-cue vocabulary — the language every word problem in the rest of the course is written in.",
    workedIntro: "The worked examples run the stall's day: the afternoon bags (subtract then divide), the crate order (multiply), and the till's column check (add) — each solved one step at a time, with the answer verified a second way.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Name the four operations and say what each one does to quantities (join, remove, repeat, share).",
    "Hear a story and name the operation it asks for — from its nouns and verbs, not from guessing.",
    "Add several multi-digit numbers in columns, aligning positions, carrying across the ten-times ladder.",
    "Subtract in columns with borrowing, and check the answer by adding back.",
    "Multiply a multi-digit number by a one-digit number, position by position, carrying as you go.",
    "Divide by a one-digit number, treating the remainder honestly (state it, use it, never discard it).",
    "Estimate the answer before computing, and use the estimate to catch wrong-sized results.",
    "Check every result a second way (reverse the operation) before trusting it.",
  ],

  familiar: {
    paras: [
      "Friday at the stall. Amara baked 144 rolls in the morning; by noon 57 were sold. In the afternoon she sells the rest in bags of 6. A customer asks: 'how many bags can I still buy, and how many rolls will be left over?' The question is two operations wearing one sentence: first subtract to find what remains (144 − 57 = 87 rolls), then divide to find the bags (87 ÷ 6 = 14 bags, remainder 3). Three rolls sit unbought at the close — and the remainder, read honestly, is those three rolls: not a rounding error, not noise, three real rolls.",
      "The stall's morning runs the other two operations. The flour delivery arrives: 6 crates, each holding 24 rolls' worth of flour — multiply to find the total (6 × 24 = 144). The till at close: three columns of coins to join — 4.20 in coppers, 12.50 in silver, 31.30 in notes — add to find the day (48.00 exactly, when the columns are honest). Four verbs, one day: join, remove, repeat, share. Every number the stall touches is one of those four moves.",
      "And the choosing is the real skill, so the market gives us its cues. 'Altogether, in total, combined' — the story is joining: add. 'Left, remaining, difference' — removing: subtract. 'Each crate holds, rows of' — repeating: multiply. 'Shared equally, per box, each gets' — sharing or grouping: divide. The beginner who reads for the verbs stops fearing word problems: the story tells you what to do, in plain words, almost every time.",
    ],
    transition: "We begin with the choosing itself: the four operations, and the story shapes that ask for each.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Choosing the operation: the four story shapes",
      paras: [
        "This lesson separates the two skills beginners blur: computing (the calculator's job) and choosing (the mathematician's job). You meet the four operations as four verbs, the story cues that call each one, and the estimation habit that keeps every later answer honest-sized.",
      ],
      concepts: [
        {
          term: "The four verbs — join, remove, repeat, share",
          what: "Addition JOINS quantities: 57 sold + 144 baked is the story asking 'how many rolls passed through hands?' (201). Subtraction REMOVES or finds the difference: 144 baked − 57 sold asks 'what remains?' (87). Multiplication REPEATS equal groups: 6 crates of 24 asks 'six twenties-four, how many?' (144) — it is addition's shortcut, used when the groups are equal. Division SHARES or GROUPS: 87 rolls into bags of 6 asks 'how many sixes in eighty-seven?' (14, remainder 3) — it is multiplication's reverse. Two pairs, two reversals: subtraction undoes addition, division undoes multiplication.",
          why: "Because the four verbs cover every quantity question a business (or a life) asks: totals, remainders, batch sizes, fair shares. Naming them as VERBS — join, remove, repeat, share — rather than as symbols keeps the story and the operation attached: 'the story says LEFT, so the verb is REMOVE, so the operation is subtraction.' The beginner's word-problem fear is mostly verb-blindness, and the cure is reading the nouns and verbs before touching a digit.",
          how: "Take one stall day and find all four verbs in it: the delivery (6 crates × 24 — repeat), the baking total (morning 89 + evening 55 — join), the noon count (144 − 57 — remove), the afternoon bags (87 ÷ 6 — share). Say each as a sentence: 'the story says [cue], the verb is [verb], the operation is [operation].' Four sentences, one day, the whole chapter's first skill.",
          where: "Every word problem in this course; every till, order form, recipe and timetable outside it.",
          connects: "Chapter 3's order of operations is what happens when several of these verbs share one sentence; Chapter 7's estimation runs on the same join/remove/repeat/share instincts with rounded numbers.",
        },
        {
          term: "The story cues — the words that call each operation",
          what: "Word problems signal their operation, and the signals are consistent. ADDITION cues: 'altogether, in total, combined, sum, how many in all.' SUBTRACTION cues: 'left, remaining, difference, how many more, fewer, change (from a note).' MULTIPLICATION cues: 'each crate holds, rows of, per box costs, how many in 6 boxes of 24.' DIVISION cues: 'shared equally, per box, each gets, how many bags of 6.' One caution the live lesson taught: 'each' appears in both multiplication and division — the test is DIRECTION: 'each crate holds 24, how many in 6 crates' multiplies (the per-item amount is given, the total asked); '144 rolls into bags of 6, how many bags' divides (the total is given, the count asked).",
          why: "Because the cues turn reading into a lookup: the verb 'remains' is subtraction's nameplate, and noticing nameplates is a trainable habit, not a talent. The 'each' caution matters because it is the most common mis-route in beginner word problems — the word points both ways, and the direction test (which number is given, which asked) settles it. Cue-reading is also exactly how the platform's story problems are written, so the skill transfers to the knowledge checks directly.",
          how: "Build the cue table on one page and read six stories against it: 'The courier carries 250 flyers and delivers them in bundles of 8' — bundle story, total given, count asked: DIVIDE. 'Six trays of 12 rolls' — equal groups, total asked: MULTIPLY. 'The till holds 48.00 and the note paid was 50' — change story: SUBTRACT. Run each through the sentence: cue → verb → operation → direction check if 'each' appears.",
          where: "Every exercise in this chapter; every quiz question on the platform; recipes, budgets, delivery notes, wage slips.",
          connects: "The live lesson fm-1 built this exact table ('altogether → addition; left → subtraction; each crate holds → multiplication; shared equally → division'); this chapter extends it with the direction test and the two-step stories.",
        },
        {
          term: "Estimate first — the size check before the size",
          what: "Before computing, round the numbers and do the operation roughly: 144 − 57 ≈ 140 − 60 = 80 (the real answer 87 is close — right-sized). The estimate's job is not accuracy; it is a SIZE SIGNATURE: if the computed answer lands far from the estimate (870, 8.7), something slipped — a column, a zero, a decimal point. The habit's rhythm: estimate, compute, compare. Three beats, always. And the compare is spoken: 'answer 87, estimate 80 — close, accept; answer 870, estimate 80 — ten times off, RECOMPUTE.'",
          why: "Because the most dangerous arithmetic errors are not the wrong digit — they are the wrong SIZE (3,250 vs 325 again, now in answers), and the wrong size survives unchecked calculators happily. The estimate is the answer's ID card: roughly this tall, roughly this heavy. It costs five seconds with rounded numbers, and Chapter 1's rounding rule is exactly the tool it runs on — the two chapters interlock by design.",
          how: "Estimate three stall answers before computing them: 144 − 57 (≈ 140 − 60 = 80; computed 87 — close); 6 × 24 (≈ 6 × 25 = 150; computed 144 — close); 87 ÷ 6 (≈ 90 ÷ 6 = 15; computed 14 remainder 3 — close). Say the comparison aloud each time. The rhythm becomes automatic in a week of stalls.",
          where: "Before every exact answer in this course; at every till; in every 'is this bill even possible?' moment.",
          connects: "Chapter 1's rounding supplies the rule; Chapter 7 makes estimate-first a full discipline (the estimate is WRITTEN before the calculation); Chapter 6's money work uses it to catch decimal-point slips.",
        },
      ],
      figure: {
        file: "fm_m1_ch2_fig1_verbs.png",
        caption: "Figure 2.1 — The four verbs and their story cues: join (addition: altogether, in total), remove (subtraction: left, remaining), repeat (multiplication: each crate holds, rows of), share (division: shared equally, per box) — with the 'each' direction test in the middle strip.",
        reading: [
          "Reading the picture: four panels, one per verb, each with its symbols (+ − × ÷), its cue words, and a one-line stall example. Join: 57 + 144 — 'how many passed through hands?' Remove: 144 − 57 — 'what remains?' Repeat: 6 × 24 — 'six equal crates.' Share: 87 ÷ 6 — 'how many bags, remainder honest.'",
          "Read the middle strip as the chapter's caution: the word 'each' appears in both repeat and share — the direction test settles it. Given the per-item and asked for the total: multiply. Given the total and asked for the count: divide. Two arrows, two directions, one word.",
          "Use the bottom band as the rhythm to install: estimate, compute, compare — three beats on every problem, from now on. The figure is the chapter's whole first lesson in one drawing; pin it beside the cue table.",
        ],
      },
      exercise: {
        title: "Exercise — The operation, chosen and defended",
        task: "Part one: name the operation for each story and quote the cue — (a) 'Flour comes in sacks of 12; Amara orders 8 sacks' (b) 'The float was 20.00; the till now holds 48.00' (c) '250 flyers go out in bundles of 8 to the shops' (d) 'The morning bake was 89 rolls, the evening bake 55.' Part two: the story says 'each box holds 6; how many boxes for 144 rolls?' — apply the direction test. Part three: estimate before computing: is 87 ÷ 6 roughly 15? Compute it and compare.",
        hint: "Cues: 'sacks of 12, orders 8' — equal groups, total asked: multiply. 'Float 20, holds 48' — difference: subtract. 'Bundles of 8' — total given, count asked: divide. 'Morning 89, evening 55' — join: add. Direction test: given per-box (6), asked the count of boxes: divide. 87 ÷ 6 ≈ 90 ÷ 6 = 15; exact: 14 remainder 3.",
        solution: [
          "(a) 8 sacks of 12: equal groups, total asked — MULTIPLY, 8 × 12 = 96 rolls' worth. Cue: 'sacks of... orders 8.' (b) Float 20, till 48: the difference is the day's take — SUBTRACT, 48 − 20 = 28. Cue: 'was... now holds' (a change story is a removal). (c) 250 flyers in bundles of 8: total given, count asked — DIVIDE, 250 ÷ 8 = 31 bundles remainder 2. Cue: 'bundles of 8.' (d) 89 + 55: two bakes joining — ADD, 144 rolls. Cue: 'morning... evening' (the parts of one day).",
          "The direction test on 'each box holds 6; how many boxes for 144?': the per-item amount (6) is GIVEN, the total (144) is GIVEN, and the COUNT of boxes is ASKED — total given, count asked: DIVIDE, 144 ÷ 6 = 24 boxes. (If instead asked 'each box holds 6; there are 24 boxes — how many rolls?' the per-item and count would be given, the total asked: multiply.) One word, two directions; the givens and the ask settle it.",
          "The estimate and the truth: 87 ÷ 6 — round 87 to 90, and 90 ÷ 6 = 15. Compute exactly: 6 × 14 = 84, and 87 − 84 = 3, so 14 remainder 3 (14.5 bags' worth, but bags are whole). Compare aloud: estimate 15, answer 14 remainder 3 — close, right-sized, accept. The remainder is three real rolls, not noise.",
        ],
      },
    },
  ],

};
