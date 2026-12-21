// Course 5 (ps) — Module 3 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (the step families: 24s, 12s and 6s).
// Arithmetic verified in scripts/ps_m3_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Patterns and Mathematical Reasoning",
    chapter: "Number Patterns",
    coverTitle: "Number Patterns",
    coverMeta: [
      "Module 3 — Patterns and Mathematical Reasoning · Chapter 2 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's hunt — the step becomes a number, and the number becomes a rule",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 3, Chapter 2: Number Patterns · FDE Academy",
    intro: {
      para: "Chapter 1 hunted patterns with a question and a test; this chapter gives the hunt its working numbers. A NUMBER PATTERN is a list where one amount repeats under a rule — and in the market's arithmetic, most of those rules are STEPS: the crate stair climbs by 24 rolls, the tray stack by 12 buns, the pack strip by 6 bottles. The step is where a pattern stops being scenery and becomes arithmetic: once the step is named as a number, every future case can be answered without recounting, and the market's counting work collapses to one multiplication.",
      para2: "The specimens are the whole stall. Saturday's crates: 24, 48, 72, 96 — a stair of twenty-fours. The tray stack beside it: 12, 24, 36 — a stair of twelves. The juice strip: 6, 12, 18 — a stair of sixes. And the market's own clock runs patterns too: the float drawn down by ice at 5 coins a bag — 40, 35, 30 — a stair that walks DOWNHILL, because steps can subtract as honestly as they add. Ben meets them all in one morning and learns the family resemblance: same amount, counted up (or down) by the same amount, again and again.",
      para3: "Three lessons carry the chapter. Lesson 1 meets the step families where they live — the 24s, the 12s, the 6s — and finds each family's step from its own numbers. Lesson 2 takes the steps into the wild: the twos of even and odd, the skip counting that turns out to be the times tables wearing market clothes, and the downhill patterns of stock selling down and floats drawing down. Lesson 3 writes the step rule properly — start and step — mounts Card 2 (the step finder: any two neighbours name the step), and stands at the door of Chapter 3, where the list itself gets its grown-up name: a sequence.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The four that carry the chapter are step, start, constant step, and step family — because a number pattern is a start, a step, and the promise that the step never changes its mind.",
    workedIntro: "The worked examples run the market's morning: the tray stack walked to its tenth level; the roll stock sold down hour by hour until the shelf reads zero; and Rosa's pay climbing by 3 coins a stop until the round pays 36. Each example ends the same way — the rule said, the next case predicted, the prediction checked.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a number pattern is: a list where one amount repeats under a rule.",
    "Find a pattern's step from its own numbers: subtract each term from the next, and demand the same answer every time.",
    "Walk the three market step families: the 24s of the crate stair, the 12s of the tray stack, the 6s of the pack strip.",
    "Write a step rule as start and step: 'start 24, step 24' or 'start 40, step −5' — two numbers that carry the whole pattern.",
    "Recognise the twos: even numbers count by 2 from 2, odd numbers count by 2 from 1.",
    "See the times tables hiding in skip counting: 6, 12, 18 is the six-times table at work.",
    "Read downhill patterns honestly: a negative step subtracts each time, and the boundary asks when the list reaches zero.",
    "Predict any next case from the step alone, before counting: 72 + 24 = 96, said from the rule.",
    "Use the step finder on any two neighbours: 48 then 72 means the step is 72 − 48 = 24.",
    "Say the difference between a step pattern and a list with no step, and check which one you are holding before predicting.",
    "Mount Card 2 — the step finder — and add step-rule entries to the problem-book rules line.",
  ],

  familiar: {
    paras: [
      "Sunday morning, and Amara has Ben restock the stall from the week's ledger. The ledger's columns are all stairs. Rolls by crate: 24, 48, 72, 96 — the Saturday stair again. Buns by tray: 12, 24, 36. Juice by pack: 6, 12, 18. Ben, fresh from Chapter 1, runs the hunt on each column and lands on the same finding three times: the lists climb by the SAME amount every step — +24, +12, +6 — and the amount is a number you can say out loud. The pattern question found what stays the same and what changes; this morning the what-changes has a size, and the size is the pattern's most useful fact.",
      "Then Amara flips the page to the cash book, and the stair walks the other way. Ice bags cost 5 coins, and the float starts Sunday at 40: after one bag, 40 − 5 = 35; after two, 35 − 5 = 30; the column runs 40, 35, 30, 25 downhill — a step of −5, honest subtraction wearing a pattern's coat. Dee, loading the day's report on StallLine, looks over and grins: 'Half my dashboards are these two shapes. Something climbs by the same amount, or something drains by the same amount. Name the step, and you can skip to the end.' Rosa's pay column does the climbing for her: 3 coins a stop, so after one stop 3, after two 3 + 3 = 6, after three 6 + 3 = 9.",
      "Ben writes the chapter's first rules-line entry before the shutters open: 'ROLL CRATES — start 24, step +24: one crate 24, five crates 120, ten crates 240 — no recounting.' Two numbers, start and step, and the whole stair stands on them. That is the promise of this chapter: any list that truly climbs by a constant step can be carried in two numbers — and the discipline is the same honesty as ever, because before the two numbers are trusted, the step must be checked between EVERY pair, not just the first one that looked tidy.",
    ],
    transition: "We begin with the three families the stall already owns: the 24s, the 12s and the 6s.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The step families: 24s, 12s and 6s",
      paras: [
        "This lesson walks the three step families the market stocks every week. Same shape, different numbers — and one discipline that never changes: the step is found from the list's own numbers, and it must answer the same at every pair.",
      ],
      concepts: [
        {
          term: "Number pattern — a list with a repeating amount",
          what: "A NUMBER PATTERN is a list of numbers where the same amount repeats under a rule: 24, 48, 72, 96 repeats '+24'; 12, 24, 36 repeats '+12'; 6, 12, 18 repeats '+6'. Chapter 1's definition holds exactly — it repeats, and it repeats under a rule — with the costume named: the structure is a LIST, and the rule is a number. Number patterns are worth their own chapter because a list can be CHECKED with arithmetic, and arithmetic is cheaper than eyes: two subtractions prove a step; two subtractions that disagree disprove a pattern.",
          why: "Because the market runs on lists — ledger columns, stock counts, price runs, hours — and most beginner mistakes are list mistakes: predicting from a list that has no step, or trusting a step that only held once. Naming the number pattern as its own thing, with its own test (every pair, same difference), gives the learner the one habit that makes every later chapter safe: never predict from a list until the step has been checked at every pair you can see.",
          where: "Every ledger column, stock list and price run; every count-up and count-down the market keeps; every table of hours and takings.",
          connects: "Chapter 1's hunt (the same definition, number costume); the step (next concept); Chapter 4 (arithmetic sequences — the step family's formal name).",
          how: "Test the claim '24, 48, 72, 96 is a number pattern': check the step at every pair — 48 − 24 = 24, then 72 − 48 = 24, then 96 − 72 = 24. Three pairs, one answer: the step holds everywhere, the pattern is real, and the next case can be said before looking: 96 + 24 = 120.",
        },
        {
          term: "The step — the pattern's own amount, found by subtraction",
          what: "THE STEP is how much the list changes each time, and the honest way to find it is subtraction between neighbours: 48 − 24 = 24 means the crate stair steps 24; 24 − 12 = 12 means the tray stack steps 12; 18 − 12 = 6 means the pack strip steps 6. The step must answer the SAME at every pair — that is what 'constant step' means, and it is the difference between a pattern and a near-miss: the list 2, 4, 8 has steps of 2 and then 4, which is not a step pattern at all but something else wearing its coat (Chapter 5 names it).",
          why: "Because the step is the pattern's most useful number: it predicts the next case (72 + 24 = 96), rebuilds any earlier case (48 − 24 = 24), and — in Chapter 6 — fills in any case a coffee stain hides. But only a CONSTANT step does any of that, and a step checked at one pair only is a guess. The market's habit, from this lesson on: as many subtractions as there are pairs, all agreeing, before the word 'pattern' is said out loud.",
          where: "Every pattern hunt with numbers in it; the top line of every Card 2; the arithmetic heartbeat of Chapters 4 to 6.",
          connects: "The pattern question's 'what changes' (the step is its number); the honest test (checked at every pair, then the next case); the false step (the near-miss list above).",
          how: "Find the pack strip's step from its own numbers: 12 − 6 = 6, then 18 − 12 = 6 — two pairs, one answer, step +6. Predict before looking: the fourth pack stands at 18 + 6 = 24, and the shelf agrees. That is the whole method in three lines: subtract the neighbours, demand agreement, say the next case.",
        },
        {
          term: "The three families — the 24s, the 12s and the 6s",
          what: "The stall stocks three step families, and the week's work runs through all of them. THE 24s: the roll crates — 24, 48, 72, 96, 120, each crate adding a crate's worth. THE 12s: the bun trays — 12, 24, 36, 48, each tray adding a tray's worth. THE 6s: the juice packs — 6, 12, 18, 24, each pack adding a pack's worth. The families differ by nothing but their step and their start: same shape, same test, same sentence — which is why learning one family teaches all three, and why the market's counting can be carried in three two-number rules: start-and-step, three times over.",
          why: "Because beginners treat every new list as a new problem, and recount from zero each time — the exact habit this module exists to retire. Seeing the three families as ONE shape with three number-sets is the moment counting becomes pattern-reading: the stair of trays answers by the same moves as the stair of crates, and the answer to 'how many rolls in ten crates?' stops being a climb and becomes a sentence — 24 × 10 = 240, said from the rule.",
          where: "Stock counting, restacking, orders at every scale; the ledger's columns; every 'how many in N of them' question the market runs.",
          connects: "The start-and-step notation (Lesson 3 writes it); the times tables (Lesson 2 shows these families ARE tables); Chapter 3 (positions: the crate count becomes a position number).",
          how: "Run all three families' next cases from their rules: crates — 96 + 24 = 120; trays — 36 + 12 = 48; packs — 18 + 6 = 24. Three families, three sentences, one skill — and notice what never happened: nobody counted a single roll, bun or bottle to do it.",
        },
        {
          term: "The constant-step demand — every pair, the same answer",
          what: "THE CONSTANT-STEP DEMAND is the discipline that separates patterns from wishful lists: before any list is trusted, subtract EVERY neighbouring pair, and demand the same answer every time. The stair 24, 48, 72, 96 passes: 24, 24, 24. Rosa's legs — 2.4, 1.8, 3.1 — fail: the changes are 0.6 one way and 0.7 the other, and a step that changes size is not a step. The demand costs one subtraction per pair — seconds — and buys the right to predict, which is everything: only a constant step can be walked forwards into a case nobody has counted yet.",
          why: "Because the near-miss list is the market's most expensive trap: a list like 2, 4, 8 shows a tidy first pair (2 and 4 — 'the step is 2!') and hides a doubling underneath, and a solver who predicts 'the next is 10' has bet the coffee order on a list that never promised anything. Checking every pair is Chapter 1's honest test, sharpened into arithmetic — and it is exactly the check Chapter 4 will formalise as the constant-difference test.",
          where: "Before any prediction from any list; the third field of every Card 2; the first move of every missing-value job in Chapter 6.",
          connects: "The honest test (Chapter 1 — the same law, now with subtraction in its hands); the near-miss lists (this chapter's trap specimens); Chapter 5 (the family where the step is not constant — but the RATIO is).",
          how: "Run the demand on the claimed pattern '2, 4, 8, 16': pairs give 4 − 2 = 2, then 8 − 4 = 4, then 16 − 8 = 8 — the step changes size at every pair, so the constant-step demand FAILS, and the honest verdict is 'not a step pattern — something else, Chapter 5's business.' One demand, three subtractions, no prediction wasted.",
        },
      ],
      figure: {
        file: "ps_m3_ch2_fig1_steps.png",
        caption: "Figure 3.4 — The three step families side by side: the 24s (crates: 24 + 24 = 48, 48 + 24 = 72, 72 + 24 = 96 — start 24, step +24), the 12s (trays: 12 + 12 = 24, 24 + 12 = 36, 36 + 12 = 48 — start 12, step +12), and the 6s (packs: 6 + 6 = 12, 12 + 6 = 18, 18 + 6 = 24 — start 6, step +6); each family drawn as its stair with the step arrow marked between every pair, and the constant-step demand stamped underneath: every pair, the same answer.",
        reading: [
          "Reading the picture: three stairs stand side by side, one per family — crates, trays, packs — each drawn as rising steps with its own step amount printed on every riser, so the eye sees the same shape wearing three numbers.",
          "Read the stamps under each stair: each pair's subtraction is written out (48 − 24 = 24, and so on), all agreeing — the constant-step demand satisfied family by family, which is what makes all three predictions honest.",
          "Use the bottom strip as the comparison: the near-miss list 2, 4, 8 with its changing stamps (2, then 4) crossed out — the trap that looks like the families but fails the demand, waiting for Chapter 5 to name what it truly is.",
        ],
      },
      exercise: {
        title: "Exercise — Three families, one demand",
        task: "Part one: for each family list, find the step by subtraction at EVERY pair, write start and step, and predict the next case: (a) crates 24, 48, 72; (b) trays 12, 24, 36; (c) packs 6, 12, 18; (d) the claimed list 5, 10, 20. Part two: Rosa's pay climbs 3, 6, 9 by stops — what family does it belong to, what is the step, and what does the twelfth stop pay? Part three: write the rules-line entry for the tray stack with start and step, and say what the entry lets you answer without counting.",
        hint: "Part one: subtract each neighbouring pair: (a) 48 − 24 = 24, 72 − 48 = 24 — step +24, next 96; (b) step +12, next 48; (c) step +6, next 24; (d) 10 − 5 = 5 but 20 − 10 = 10 — the step changes: fail the demand. Part two: start 3, step +3; twelve stops pay 3 × 12 = 36. Part three: two numbers carry the whole stair.",
        solution: [
          "The four lists, judged: (a) 24s — steps 24 and 24, one answer: start 24, step +24, next case 72 + 24 = 96. (b) 12s — steps 12 and 12: start 12, step +12, next case 36 + 12 = 48. (c) 6s — steps 6 and 6: start 6, step +6, next case 18 + 6 = 24. (d) the claimed list fails the demand: 10 − 5 = 5 but 20 − 10 = 10 — the step doubled its own size between pairs, so it is not a step pattern; honest verdict, no prediction, Chapter 5 will name the family it belongs to.",
          "Rosa's pay family: start 3, step +3 — the 3s, the market's fourth family, climbing by one stop's pay each stop. The twelfth stop pays 3 × 12 = 36 coins — said from the rule, not from counting twelve rises on fingers. (The full walk: 9 + 3 = 12 at four stops, and the climbing continues — the sentence works at any stop the round asks for.)",
          "The rules-line entry: 'BUN TRAYS — start 12, step +12: four trays 48, ten trays 120 — no recounting.' With it, 'how many buns stand in ten trays?' is answered by the rule — 12 × 10 = 120 — and only a spot-check is owed to the shelf, not a climb.",
        ],
      },
    },
  ],

};
