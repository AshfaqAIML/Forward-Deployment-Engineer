// Course 3 (al) — Module 1 Chapter 1 content, part B: Lesson 2
// (patterns made general; expressions as recipes) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Patterns made general: the rule instead of the list",
      paras: [
        "The letter is owned; this lesson makes it EARN its keep. The Tuesday list (24 × 1, 24 × 2, 24 × 3...) collapses into one rule (rolls = 24c); the rule is read as a RECIPE (input crates, output rolls); and the planner's job is defined — not doing more sums, but writing the rules that make the sums unnecessary.",
      ],
      concepts: [
        {
          term: "The pattern-list — and its collapse into one rule",
          what: "The Tuesday list: one crate — 24 rolls; two crates — 48; three crates — 72; four crates — 96. Every line is the SAME multiplication with a different crate-count — the pattern's engine visible ('each line: 24 × the crates'). The collapse: write the engine ONCE, with the changing part wearing a letter — rolls = 24 × crates, written 24c — and the whole list is inside the rule. The list is arithmetic (four sums); the rule is algebra (one expression). The test that the collapse is faithful: run the rule at each list's value — 24c at c = 1, 2, 3, 4 gives 24, 48, 72, 96 — every line returned: nothing lost, everything generalised.",
          why: "Because the collapse is algebra's founding MOVE, seen at its simplest: pattern → engine → rule. The learner who watches a four-line list fold into 24c has seen the chapter's whole thesis demonstrated — the rule is not a new fact, it is the list's ENGINE, extracted and dressed. The faithfulness-check (run the rule at every known value) is also the habit the course will keep forever: a rule is only trusted after it reproduces what was already true. Generalisation is not escape from the particular — it is the particular, held in a lighter container.",
          where: "Every repeating weekly sum (stock, takings, runs); the pattern-tables of Course 1; every list the working world re-computes.",
          connects: "Lesson 1's letter (the rule's material); the recipe-read (next concept); Chapter 6's translation (phrases to rules).",
          how: "Collapse one list live: write four lines (24 × 1 = 24, 24 × 2 = 48, 24 × 3 = 72, 24 × 4 = 96), circle the engine ('24 ×'), draw one arrow from all four to the rule 24c, then run the faithfulness-check (c = 1, 2, 3, 4 — all four values return). The list erased, the rule remaining: the collapse, witnessed.",
        },
        {
          term: "Expressions as recipes — input, engine, output",
          what: "An expression is a RECIPE: give it an input (a value for the letter), it runs its engine, it hands back an output. 24c: input c = 5 → the engine multiplies 24 by 5 → output 120. The three parts, named: the INPUT (the value chosen — today's crates); the ENGINE (the expression's operations — 24 × c); the OUTPUT (the value that comes out — today's rolls). The recipe-read is the working way to hold an expression: '24c is the rolls-recipe — tell me the crates and I will tell you the rolls.' And the recipe's honesty: it does not choose the input (the day chooses); it only transforms faithfully.",
          why: "Because the recipe-view converts expressions from mysterious letter-sums into MACHINES the learner already understands — every recipe they have followed works this way (ingredients in, method runs, dish out). The view also pre-loads the course's later structure: Module 6's functions are exactly these recipes, named and studied (input → rule → output is the function machine's three parts, met here in plain clothes); and the substitution-craft of Chapter 3 (giving the letter its value) is simply RUNNING the recipe. The learner who reads 24c as 'crates in, rolls out' will never fear a letter again.",
          where: "Every rule of the working world (price rules, wage rules, conversion rules); the function machines of Module 6; every formula the sciences run.",
          connects: "The collapsed rule (read as a machine); Chapter 3's substitution (running the recipe); Module 6's functions (the machine, formalised).",
          how: "Run one recipe three times, parts named aloud: 24c — 'input: c = 2 (Tuesday's crates); engine: 24 × 2; output: 48 rolls.' 'Input: c = 5; engine: 24 × 5; output: 120.' 'Input: c = 7; output: 168.' Then the recipe-sentence: 'the expression does not choose the day — it answers it.'",
        },
        {
          term: "The planner's job — fewer sums, forever",
          what: "The chapter's working moral, stated as a job description: the PLANNER does not do more sums — the planner writes the rules that make the sums unnecessary. Ben's promotion embodies it: the Tuesday list (four lines, every week) became one card (24c, pinned to the wall), and next Tuesday needs no sum at all — the rule answers by substitution. The planner's three artifacts: the RULE (the collapsed pattern, written in letters); the CARD (the rule pinned where the work happens); the CHECK (the faithfulness-run at known values — the rule trusted before it is used). The job's scope: every repeated sum in the stall's life is a candidate for a rule — and each rule written is a sum retired.",
          why: "Because the planner's job gives algebra its working PURPOSE before any technique arrives: the learner should want the letter (it retires work), not merely tolerate it. The three artifacts also structure the course's practice: every chapter's expressions can be rules (written), cards (pinned — the margin-notes and guided tables), and checks (evaluated at known values) — the stall's workflow IS the course's workflow. And the moral scales: the FDE's dashboards, the programmer's functions, the analyst's models are all 'fewer sums, forever' — the planner's job, industrial.",
          where: "Every repeated computation in any trade; the dashboards and scripts of the machine world; the planner's slate of this course.",
          connects: "The collapse and the recipe (the job's materials); the check-habit (Course 2's three beats, algebra-fitted); every later chapter (more sums retired).",
          how: "Do the job once, all three artifacts: the RULE (24c, written after the collapse); the CARD (pinned — the rule on a price card with its margin note 'c = crates delivered'); the CHECK (c = 4: 96 rolls — matching the ledger's known Tuesday). Then the job's sentence, said aloud: 'I do not do more sums; I write the rules that end them.'",
        },
        {
          term: "One letter, many questions — the rule's reach",
          what: "A single rule answers many questions the list never could. 24c answers: 'how many rolls in 3 crates?' (72 — substitution forward); 'how many crates for 96 rolls?' (4 — thinking backward, the box's question); 'if Saturday needs 200 rolls, how many crates?' (200 ÷ 24: 8 crates and 8 rolls over — the planner's honest remainder, Course 2's craft returning). The list answered ONE question per line; the rule holds the whole QUESTION-SPACE — and the backward questions are the ones arithmetic's lists could not even ask. The reach is the course's promise: by Module 3, the backward questions will be SOLVED by balance, not just thought backward.",
          why: "Because the reach is what makes the letter worth its strangeness: the beginner tolerates 'c' for the forward sums (which arithmetic did anyway); the learner who sees the SAME rule answer backward and planning questions owns the real purchase — the rule is a two-way tool. The honest-remainder reappearance (8 crates + 8 rolls over) also stitches Course 2 in: the planning question is answered with the stall's oldest discipline (the leftover, named), keeping the course's arithmetic alive inside its algebra.",
          where: "Every planning question of the working world (how many for a target?); the reverse problems of every trade; Module 3's solving (the reach, formalised).",
          connects: "The box-problems (backward questions, met); Chapter 3's substitution (the forward runs); Module 3's equations (the backward questions, solved properly).",
          how: "Ask the rule four questions, answers from one card: 'rolls in 3 crates?' (72 — forward); 'crates for 96 rolls?' (4 — backward); 'crates for 200 rolls?' (8 crates + 8 rolls — the honest remainder, noted on the plan); 'rolls in c − 1 crates?' (24(c − 1) — the rule reaching ahead to Chapter 6's translations). One card, four questions: the reach, felt.",
        },
      ],
      figure: {
        file: "al_m1_ch1_fig2_pattern.png",
        caption: "Figure 1.2 — Patterns made general: the Tuesday list collapsing (four lines folding into one rule: rolls = 24c, the engine circled); the recipe-read (input crates → engine 24 × c → output rolls — the machine drawn); the planner's three artifacts (the rule written, the card pinned with its margin note, the check run at a known value); and the rule's reach (four questions answered from one card — forward, backward, planning, ahead).",
        reading: [
          "Reading the picture: the top panel is the collapse — the four-line Tuesday list on the left, the engine '24 ×' circled in each, arrows folding all four into the single rule 'rolls = 24c' on the right, and the faithfulness-check printed beneath ('c = 1, 2, 3, 4 → 24, 48, 72, 96: every line returns').",
          "Read the middle panel as the machine: the recipe drawn as a hopper — INPUT (today's crates) pouring into the ENGINE box ('24 × c'), the OUTPUT chute delivering (today's rolls) — with one run annotated (c = 5 in, 120 out) and the recipe-sentence beneath: 'the expression does not choose the day; it answers it.'",
          "Use the bottom panel as the planner's wall: the card pinned (24c, margin note 'c = crates delivered'), the check ticked beside it (c = 4 → 96 ✓), and four question-bubbles floating from the card ('3 crates?', '96 rolls?', '200 rolls?', 'c − 1?') — each answered by the one rule. The planner's job, drawn.",
        ],
      },
      exercise: {
        title: "Exercise — Collapse, recipe, reach",
        task: "Part one: collapse a pattern-list of your own (pick a per-unit count from your week: 12 jars per box, 6 buns per bag...) into one rule, and run the faithfulness-check at three values. Part two: read your rule as a recipe — name input, engine, output — and run it twice. Part three: ask your rule one forward, one backward, and one planning question; answer all three.",
        hint: "Part one: e.g., 12n for boxes of jars — check at n = 1, 2, 5: 12, 24, 60 (all matching the known counts). Part two: 'input: boxes; engine: 12 × n; output: jars' — run at n = 3 (36) and n = 8 (96). Part three: forward 'jars in 5 boxes?' (60); backward 'boxes for 96 jars?' (8); planning 'boxes for 100 jars?' (8 boxes + 4 jars over — the honest remainder, noted).",
        solution: [
          "The collapse (example — 12 jars per box): the list (1 box — 12; 2 — 24; 3 — 36; 5 — 60) folds into the rule 12n; the faithfulness-check at n = 1, 2, 5 returns 12, 24, 60 — every known line reproduced: the rule is the list's engine, extracted, and it loses nothing.",
          "The recipe: input — the box-count (n); engine — 12 × n; output — the jar-count. Run at n = 3 (36 jars) and n = 8 (96 jars). The recipe-sentence: 'tell me the boxes and I will tell you the jars — the rule does not choose the day, it answers it.'",
          "The reach: forward — 'jars in 5 boxes?' → 12 × 5 = 60. Backward — 'boxes for 96 jars?' → 96 ÷ 12 = 8 boxes. Planning — 'boxes for 100 jars?' → 100 ÷ 12 = 8 boxes and 4 jars over: the honest remainder, noted on the plan (order 9 boxes, or top up 4 jars loose). One rule, three questions — the list could never have answered the last two.",
        ],
      },
    },
  ],

  terminology: [
    ["Algebra", "Arithmetic where some numbers wear letters — so a rule written once works for any value. The course's whole subject, in one sentence."],
    ["The box (□)", "The unknown made visible inside a sum: '24 × □ = 96' — the question wearing arithmetic's clothing. Solved by thinking backward."],
    ["Thinking backward", "Solving a box-problem by reversing the operation: 'what times 24 lands on 96?' — Course 2's facts, run in reverse."],
    ["Check-forward", "The trust-habit: put the answer IN the box and run the sum — the sides must land level."],
    ["Letter (of algebra)", "The box, compacted: a short symbol standing for a number — chosen with meaning (c crates, b bags) or generic (x)."],
    ["Meaningful initial", "The letter-choice craft: pick the letter that whispers its meaning — c for crates, b for bags — and note it in the margin."],
    ["Dropped × (the convention)", "A number beside a letter means multiply: 24c = 24 × c. The symbol is dropped because it crowds the letter; the × stays for digit × digit."],
    ["al-jabr", "Arabic for 'the restoring, the balancing, the mending' — the word that became ALGEBRA, from ninth-century Baghdad."],
    ["al-Khwarizmi", "The ninth-century Baghdad scholar whose book named the craft — and whose name, Latinised, became ALGORITHM."],
    ["Balance (the image)", "A broken question ('24 × □ = 96') as an unlevel balance; the mend is the number that levels it (4). Module 3's tool, previewed."],
    ["Pattern-list", "A list of the same sum at different values (24 × 1, 24 × 2...) — arithmetic's repetition, awaiting the collapse."],
    ["The collapse", "Algebra's founding move: extract the list's engine, dress the changing part in a letter — one rule instead of a list."],
    ["Faithfulness-check", "The trust-habit for rules: run the rule at every known value — it must reproduce what was already true."],
    ["Expression", "A rule written in letters and numbers (24c; 45 + 3b) — the recipe ready to run."],
    ["Recipe (read)", "The working view of an expression: input (the value) → engine (the operations) → output (the result). 'Crates in, rolls out.'"],
    ["Planner", "The job algebra creates: not doing more sums, but writing the rules that retire them — the rule, the card, the check."],
    ["Honest remainder (in planning)", "The target question's leftover: 200 ÷ 24 = 8 crates and 8 rolls over — order 9, or top up loose. Course 2's discipline, alive in algebra."],
  ],

};
