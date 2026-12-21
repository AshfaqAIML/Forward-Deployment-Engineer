// Course 4 (lg) — Module 2 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (the operation that swaps).

module.exports = {

  meta: {
    course: "Logic, Sets and Proof",
    courseId: "Course 4 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Logical Operations",
    chapter: "Logical NOT (Negation)",
    coverTitle: "Logical NOT (Negation)",
    coverMeta: [
      "Module 2 — Logical Operations · Chapter 3 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 1's flip and Chapters 1-2's joins — the flip joins the belt",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 4 · Logic, Sets and Proof — Module 2, Chapter 3: Logical NOT (Negation) · FDE Academy",
    intro: {
      para: "Two joins are on the belt; the third tool is different — it takes ONE input. NOT is the flip: TRUE goes in, FALSE comes out; FALSE goes in, TRUE comes out. Module 1 met it at the statement level (the careful flip, the two-row table, NOT NOT p = p); this chapter PROMOTES it — NOT becomes an operation of the algebra, working inside expressions beside AND and OR, with its own precedence, its own costume (¬p on paper, !p in code), and its own trap.",
      para2: "The promotion changes what NOT can do. As a statement-level move it flipped whole sentences; as an operation it wears the COAT: NOT (p AND q) — the flip applied to a join, the parentheses deciding exactly what is being negated. And the coat is where every beginner meets the trap exactly once: NOT (p AND q) does NOT equal NOT p AND NOT q. The first flips the whole join; the second flips each part and joins the flips — and the four-case walk, run honestly, shows them disagreeing. (The expression that DOES match the coat is found and filed: (NOT p) OR (NOT q) — the mirror law, previewed here, named and proven in Module 3.)",
      para3: "Three lessons carry the chapter. Lesson 1 takes the flip as an operation: the two-case pair (its whole table), its precedence (NOT binds tightest on the belt), and the double flip at the operation level. Lesson 2 puts on the coat: NOT on compounds, the trap sprung and escaped by cases, and the mirror filed for Module 3. Lesson 3 is the craft: toggles in the machine (sold_out = NOT in_stock — the referee), honest negative conditions ('no card, no sale' parsed), and the bridge to XOR — the belt's fourth light, where the flip itself joins a join.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The chapter's load-bearing words — the operation, precedence, the coat, the trap, the mirror, the toggle — are the vocabulary every later compound is built with, and the trap is the one place in the module where being wrong is practically a rite of passage.",
    workedIntro: "The worked examples run the flip's new arithmetic: the coat computed case by case (NOT (p AND q) versus its impostor); the trap sprung, walked, and escaped; and the toggle audited through a market day — the operation working inside the machine, the chapter's capstone.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what NOT is as an OPERATION: one input, the swap — TRUE ↔ FALSE — no statements needed.",
    "Write the flip in all three costumes: NOT p in speech, ¬p on paper, !p in code.",
    "State the two-case pair (T → F, F → T) and say why NOT's whole table is two lines, not four.",
    "State NOT's PRECEDENCE: it binds tightest — ¬p ∧ q is (¬p) ∧ q, never ¬(p ∧ q).",
    "Apply the COAT: NOT on a compound needs parentheses — NOT (p AND q) flips the whole join.",
    "Name and escape the TRAP: NOT (p AND q) is NOT the same as NOT p AND NOT q — and prove it with the four-case walk.",
    "File the MIRROR: (NOT p) OR (NOT q) matches NOT (p AND q) case for case — Module 3's named law, previewed.",
    "Use the DOUBLE FLIP at the operation level: NOT NOT p = p; odd flips negate, even flips return.",
    "Read machine TOGGLES: sold_out = NOT in_stock — two flags that can never both be true (the referee).",
    "Parse an honest negative condition from prose: 'no card, no sale' — which NOT, on what, in which coat.",
    "Point at the bridge to Chapter 4: XOR — the join that uses disagreement, where the flip joins the joins.",
  ],

  familiar: {
    paras: [
      "Thursday, stock-taking day, and Dee shows Ben the inventory screen. Two flags sit side by side on each item: IN STOCK: TRUE / FALSE, and SOLD OUT: TRUE / FALSE. Ben notices something odd: the two flags never agree — the buns read IN STOCK: FALSE, SOLD OUT: TRUE; the rolls read the opposite; nothing ever reads TRUE-TRUE or FALSE-FALSE. 'That second flag is not typed in by anyone,' Dee says. 'It is COMPUTED. sold_out = NOT in_stock — one line of code, and the flip you learned in Module 1 is running inside the machine, an operation like any other.' The third icon on the console lights up — and it is the one Ben already knows, promoted.",
      "But the promotion has teeth, and Dee shows them on the whiteboard before Ben can get comfortable. She writes the price card's fine print — 'no card, no sale' — and starts translating it into the machine's language. 'NOT card AND NOT sale?' she writes, then crosses it out. 'NOT (card AND sale)?' She circles THAT one. 'The coat matters,' she says. 'The first version flips each part and joins the flips; the second flips the whole join. They do not agree — and the market's card, translated wrong, refuses sales it should take and takes sales it should refuse.' Ben walks the four cases on the napkin and watches the two versions split apart at (T,F) and (F,T) — the trap, sprung in front of him before it could spring in production.",
      "And the flip's new company is the chapter's real subject: NOT no longer stands alone at the statement level — it sits INSIDE expressions, beside AND and OR, with its own binding strength (tightest on the belt) and its own laws (the double flip, the mirror). The stall has always run negatives — 'no card, no sale', 'not on Tuesdays', 'while stocks last' is a not-in-disguise — and the machine runs them as computed flags and coated joins. Module 1 taught the careful flip of a sentence; this chapter teaches the flip's arithmetic in the machine's company: precedence, the coat, the trap, the toggle.",
    ],
    transition: "We begin where the promotion begins: with the flip as an operation.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The operation that swaps: NOT, the flip",
      paras: [
        "This lesson takes the third tool off the belt — the one that takes one input. NOT is defined as an operation (the swap: T → F, F → T), its costumes are introduced (¬p on paper, !p in code), its precedence is set (tightest on the belt), and the double flip returns at the operation level: odd flips negate, even flips return.",
      ],
      concepts: [
        {
          term: "NOT as an operation — one input, the swap",
          what: "Promoted from Module 1: NOT is now an OPERATION of the algebra — a move that takes ONE truth value and produces the other. In: TRUE, out: FALSE. In: FALSE, out: TRUE. The swap is total (there is no third value to miss) and immediate (no conditions, no weighing). Module 1's careful flip — negate the claim, not the world; keep the subject — still governs good writing at the sentence level; the operation is what the machine runs when the sentence is already in the algebra: ¬p, !p, NOT p — one input, one output, the simplest move on the belt.",
          why: "Because the belt needs the flip INSIDE expressions: every negative condition ('not on Tuesdays'), every computed opposite (sold_out), every coat (next lesson) is NOT working as an operation beside AND and OR — and an operation that only worked on whole sentences could not sit there. The promotion also keeps the algebra honest: with one-input, two-output moves defined, every expression the course will ever write (Chapter 5's compounds) is computable line by line — the flip completes the toolkit's atoms.",
          where: "Every computed opposite (sold out, offline, disabled); every negative condition in every guard; the coat on any compound.",
          connects: "Module 1's careful flip (the sentence-level craft, still good); the two-case pair (next concept: the operation's whole table); precedence (the flip's binding strength, two concepts on).",
          how: "Run the operation on the canon, inputs first: in_stock TRUE → NOT in_stock FALSE. in_stock FALSE → NOT in_stock TRUE. Then say the promotion's sentence: 'the careful flip was a sentence move; THIS is the machine's move — one value in, the other value out, at any place in any expression.'",
        },
        {
          term: "The two-case pair — NOT's whole table",
          what: "The four-case walk belonged to the two-input joins; NOT takes ONE input, so its walk has exactly TWO lines: TRUE → FALSE, and FALSE → TRUE. That pair is the operation's COMPLETE table — there is no case it misses, because one Boolean input has only two possible values. The pair is worth writing on the whiteboard once and keeping for life: it is the smallest complete computation in the course, and the pattern-check for every later encounter: any claimed NOT, anywhere, must behave exactly this way — total swap, no third answer, no hesitation.",
          why: "Because beginners quietly expect the flip to carry information (NOT TRUE feels like it should mean 'false, but meaningfully') — and the two-line table settles it: the output carries ONLY the swapped value, nothing else. The pair also teaches the module's bookkeeping discipline: tables are sized by inputs (one input, two lines; two inputs, four lines) — Module 3's truth tables will grow by exactly this rule (three inputs, eight lines), so the pattern starts here, at its smallest.",
          where: "Every flip anywhere in the algebra; Module 3's tables (the two-line and four-line patterns, grown); the parity habit (counting flips).",
          connects: "The four-case walks (the two-input tables, for contrast); the double flip (the pair applied twice); Module 3's table-sizing rule (one input, two lines — the seed).",
          how: "Write NOT's whole table as two lines and check it three ways: ¬TRUE = FALSE, ¬FALSE = TRUE (the paper costume); !true === false, !false === true (code); 'the buns sold out' FALSE → 'the buns did not sell out' TRUE (the canon, spoken). Two lines, three costumes, one complete swap.",
        },
        {
          term: "Precedence — NOT binds tightest",
          what: "The belt's binding order, set for the rest of the course: NOT binds TIGHTEST — it grabs the statement beside it before any join gets a look. So ¬p ∧ q means (¬p) ∧ q — flip p, THEN join — and never ¬(p ∧ q) — flip the whole join. In code the same rule: !p && q flips p first. The order across the belt, stated once and used forever: NOT first (tightest), then AND, then OR (loosest) — and parentheses override everything (Chapter 5's full subject). Precedence is not decoration: it decides what the sentence MEANS before anyone reads it.",
          why: "Because without a binding order, every expression with a flip and a join would be ambiguous — two readings, two different tables, and no way to choose. The order is a convention, but a universal one (mathematics and the programming languages agree), and the beginner who learns it once reads every later compound without fear. The tightest-first rule also matches the intuition: the flip is a one-word coat on ONE thing; the joins are two-armed hugs — the coat dresses its neighbour before any hugging starts.",
          where: "Every expression mixing NOT with AND or OR; every code review of a compound condition; Chapter 5's full precedence chapter.",
          connects: "The coat (next lesson: parentheses override precedence on purpose); the trap (Lesson 2: what happens when precedence is misread); Chapter 5 (the whole stack, combined).",
          how: "Read two expressions with the rule, aloud: ¬p ∧ q = 'flip p, then AND with q' — the flip coats p only. ¬p ∨ ¬q = 'flip p, flip q, then OR' — two coats and a join. Then the contrast that matters: write ¬(p ∧ q) with the parentheses and say the difference — the flip now coats the WHOLE join. Same ink, different meaning, decided by binding.",
        },
        {
          term: "The double flip at the operation level — odd and even",
          what: "Module 1's first law, restated where the machine uses it: NOT NOT p = p. Two flips in a row return the input: the first swaps, the second swaps back — TRUE → FALSE → TRUE. The counting rule at the operation level: ODD flips negate (one, three, five...), EVEN flips return (two, four...). So ¬¬¬p = ¬p (three flips: odd — negated), and ¬¬¬¬p = p (four: even — returned). The law is the flip's economy: stacked flips cancel in pairs, and any expression can be pre-counted before it is computed.",
          why: "Because stacked flips appear everywhere in real conditions — double negations in prose ('it is not untrue that the queue is long'), safety checks in code (!(!valid)), cancellation patterns in reports — and counting beats computing: the learner who counts parity reads four stacked flips in one glance, while the untrained eye walks them one at a time and usually loses its place. The law is also the module's first taste of SIMPLIFICATION: an expression equal to a shorter one — the exact art Module 3 formalises as equivalence.",
          where: "Every stacked negative in prose and code; the simplification habit (equal, but shorter); Module 3's equivalence laws (the double flip, first of them).",
          connects: "Module 1's NOT NOT p = p (the law, restated); the pair-counting habit (parity); XOR (Chapter 4: the join built from flips, where parity returns).",
          how: "Count three stacks on the canon: ¬¬q — two flips, even — q returns ('the till is open', twice-negated, still says the till is open). ¬¬¬q — three, odd — ¬q ('the till is not open'). ¬¬¬¬q — four, even — q again. Then the economy sentence: 'count the coats; pair them off; what survives is the meaning.'",
        },
      ],
      figure: {
        file: "lg_m2_ch3_fig1_swap.png",
        caption: "Figure 2.7 — The operation that swaps: NOT promoted (one input, the swap — TRUE → FALSE, FALSE → TRUE), its three costumes (NOT p in speech · ¬p on paper · !p in code), the two-case pair as the operation's whole table (the smallest complete computation in the course), and the double flip at the operation level (odd flips negate, even flips return — NOT NOT p = p, Module 1's first law restated where the machine uses it).",
        reading: [
          "Reading the picture: the left panel is the promotion — Module 1's careful flip (a sentence move, drawn small above) handed down into the machine (one value in, the other out), with the inventory flags beneath (in_stock FALSE → sold_out TRUE — the flip, running).",
          "Read the centre panel as the table: TWO lines only — TRUE → FALSE, FALSE → TRUE — with the note: one input, two lines; two inputs, four lines; the table sizes by its inputs (Module 3's rule, seeded).",
          "Use the right panel as the law: a stack of coats drawn on q — ¬¬q returns q (even), ¬¬¬q leaves ¬q (odd) — with the economy sentence printed beneath: count the coats, pair them off, what survives is the meaning.",
        ],
      },
      exercise: {
        title: "Exercise — The swap, the pair, the stack",
        task: "Part one: run the operation on three inputs from your own day (a true statement, a false statement, and one computed opposite like sold_out). Part two: write NOT's whole table and say why it has two lines, not four. Part three: count three stacks of flips (2, 3 and 4 coats) and give each one's survivor.",
        hint: "Part one: e.g., 'the kettle is on' T → NOT gives F; 'it is Friday' F → NOT gives T; inbox empty F → inbox_not_empty T. Part two: one input has two possible values — two lines, complete. Part three: two coats → returns p; three → leaves ¬p; four → returns p.",
        solution: [
          "The operation (my day): 'the kettle is on' — TRUE → NOT gives FALSE (the kettle is off, as a computed value). 'It is Friday' — FALSE → NOT gives TRUE. The computed opposite: inbox_empty FALSE → inbox_not_empty TRUE — the machine's flag, flipped in place.",
          "The table: TRUE → FALSE; FALSE → TRUE. Two lines, because the operation takes ONE input and one Boolean input has exactly two possible values — the table is complete at two lines, and any claimed NOT that answers any other way is not a NOT.",
          "The stacks: two coats (¬¬p) — even — p survives ('the till is open', twice-flipped, still open). Three coats (¬¬¬p) — odd — ¬p survives ('the till is not open'). Four coats (¬¬¬¬p) — even — p again. Count, pair off, read the survivor: the flip's economy, done in a glance.",
        ],
      },
    },
  ],

};
