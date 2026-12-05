// Course 2 (fm) — Module 2 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (the remove verb; the missing addend;
// why subtraction is directional).
// Arithmetic in scripts/fm_m2_math_check.py (differences, borrows, casts).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Arithmetic",
    chapter: "Subtraction",
    coverTitle: "Subtraction",
    coverMeta: [
      "Module 2 — Basic Arithmetic · Chapter 2 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's join — now its mirror, the remove, mastered fully",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 2, Chapter 2: Subtraction · FDE Academy",
    intro: {
      para: "Ben's second training week opens with the mirror. Addition joined; subtraction REMOVES — or, more honestly, it asks the join's question backwards: '42 was made from 18 and what?' Chapter 1 proved that subtraction lacks the commutative freedom (42 − 18 is 24, but 18 − 42 goes below zero), and this chapter owns that directionality as subtraction's nature, not its defect: the remove verb has an order, a discipline, and a set of head-strategies all its own — plus the one thing addition never had to face: the BORROW, the ladder travelled downward, where the chapter's deepest arithmetic lives.",
      para2: "The stall's stakes are the till's public moments: change-giving (50.00 − 13.25 — Module 1's story, now Ben's to run under a queue's eyes), the variance between the week's plan and the week's truth (planned 950 takings, took 861.40: what fell short?), the stock fall between two counts (morning 431 jars, close 286: 145 sold), and the countdown to a deadline (14 days of stock, 3 used daily). Every one is a remove story, and every one is directional — the story says which number leads, and the columns must honour it.",
      para3: "Three lessons carry the chapter. Lesson 1 names the verb's parts and its directionality, and reframes subtraction as the missing addend (the definition that makes the reverse-check a proof). Lesson 2 masters the columns: the borrow as the ladder descended, borrow chains, the zero-borrow (the chapter's famous trap: 300 − 148), and money differences anchored. Lesson 3 builds the head-strategies (counting-up change, compensation down, breaking apart) and closes with the module's first two-step chains — sums and differences working together in the till's real stories.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the remove — minuend, subtrahend, difference, the borrow — is the language of every change-giving, variance and countdown the working world runs.",
    workedIntro: "The worked examples run Ben's public week: the change for the fifty (counting-up, the market's own method), the week's shortfall against plan, and the stock countdown that orders Thursday's reorder — each estimated first, worked in columns, and verified by addition back.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Name the parts of a subtraction: minuend, subtrahend, difference — and read one aloud in story words.",
    "Say why subtraction is directional (order matters; the larger leads) — and what happens below zero when it cannot (the debt, met honestly).",
    "Reframe a subtraction as a missing addend: 42 − 18 asks 'what joins 18 to make 42?'",
    "Work multi-digit subtraction in columns: right to left, every borrow written and spoken as a ladder exchange.",
    "Master the borrow chain: 4,306 − 2,968, where the borrowing travels two columns.",
    "Defuse the zero-borrow trap: 300 − 148, where a zero must borrow from two places left.",
    "Subtract money with the points anchored: 50.00 − 13.25 = 36.75, and the count-back that proves it.",
    "Give change by counting up (the market's method): '13.25, and 75 makes 14, and 6 makes 20, and 30 makes 50.'",
    "Use the head-strategies: compensation down (83 − 29 = 83 − 30 + 1), breaking apart, and counting up.",
    "Check every difference by addition back (difference + subtrahend = minuend) and by the nines cast.",
  ],

  familiar: {
    paras: [
      "Tuesday morning, first customer, and the till's screen is dark — the power cut that Module 1 imagined has become Ben's Tuesday. The basket comes to 13.25; the note offered is 50.00. The change is 50.00 − 13.25, and there are six people in the queue. Amara does not touch the columns. She builds the change upward, coin by coin, speaking as she goes: '13.25... and 75 makes 14... and 6 makes 20... and 30 makes 50 — thirty-six seventy-five.' The customer counts it with her, the queue hears the story, and the drawer opens once. That upward walk is subtraction's friendliest face — counting up — and it is where Ben's training begins.",
      "The same verb runs the ledger's quieter pages. The week's plan said 950 of takings; the week's truth says 861.40 — the shortfall is 950 − 861.40 = 88.60, a difference with a story to tell (two rainy afternoons). The stock sheet: 431 jars on Monday, 286 by close — 145 sold, the week's best line. The countdown: 14 days of flour at 3 days per batch — how many full batches before the reorder? 14 ÷ 3 is Chapter 4's business, but 14 − 3 − 3 − 3 − 3 = 2 is a subtraction chain, and the answer it feeds is '4 batches, 2 days short' — the remove verb, chained.",
      "And the chapter's honest moment: subtraction is the first operation that can FAIL in the counting numbers. 18 − 42 asks 'what joins 42 to make 18?' — no counting number does; the answer lives below zero, in the debt Module 1 Chapter 4 named −24. This chapter does not hide that wall: it teaches the check (does the story allow a debt? the till does not — the ledger might), and it plants the flag that Chapter 3's multiplication will lean on: the remove verb is directional, and its discipline is stricter than the join's for exactly that reason.",
    ],
    transition: "We begin with the verb's grammar: the parts, the order, and the question subtraction is really asking.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The remove verb: parts, order, and the missing addend",
      paras: [
        "This lesson names the mirror. You meet the parts of a subtraction (minuend, subtrahend, difference), the directionality that makes the remove stricter than the join (order matters; the larger leads; the debt below zero, met honestly), and the chapter's master reframe — subtraction as the MISSING ADDEND — which turns every difference into a join-question backwards and makes the reverse-check a proof rather than a habit.",
      ],
      concepts: [
        {
          term: "The remove verb — minuend, subtrahend, difference",
          what: "Subtraction REMOVES or differs: 42 − 18 = 24. The starting number is the MINUEND (42 — what we start with, or the bigger count); the number removed is the SUBTRAHEND (18 — what goes); the result is the DIFFERENCE (24 — what is left, or the gap). The story says either 'removed' ('431 jars, 145 sold, 286 left') or 'differenced' ('the plan said 950, the truth says 861.40 — a gap of 88.60'), and the parts are the same in both costumes: start, change, landing.",
          why: "Because the names carry the direction: the minuend is where you stand, the subtrahend is the walk, the difference is where you land — and unlike addition's addends (which could swap freely), these three roles are NOT interchangeable. The beginner's vague 'take the little one from the big one' becomes a grammar: minuend first, always, and the story names it ('the NOTE is the minuend; the BASKET is the subtrahend'). The vocabulary also feeds the whole module: the difference is the variance of the business world, the countdown's remainder, and — in Chapter 3 — the 'leftover' that division will formalise.",
          how: "Name the parts of five stall subtractions aloud: 50.00 − 13.25 = 36.75 ('minuend the note, subtrahend the basket, difference the change'). 431 − 145 = 286 ('stock minus sold'). 950 − 861.40 = 88.60 ('plan minus truth: the shortfall'). 42 − 18 = 24 ('the drill sum'). 300 − 148 = 152 ('the trap, previewed'). Then reverse the naming: given 24 as a difference with subtrahend 18, name the minuend (42) — the parts run both directions.",
          where: "Change-giving, stock falls, plan-vs-truth variances, countdowns, age gaps, discounts — every 'how much less / how many left / how far to go.'",
          connects: "Chapter 1's join, mirrored; the missing-addend reframe (next concept) makes the reverse-check arithmetic rather than ritual; the directionality explains why the columns run right to left with borrowing, where the join could wander freely.",
        },
        {
          term: "Directionality — order matters, the larger leads",
          what: "Subtraction is NOT commutative: 42 − 18 = 24, but 18 − 42 = −24 (below zero — a debt, not a count). It is also not associative in the careless sense: 50 − 20 − 5 is (50 − 20) − 5 = 25, NOT 50 − (20 − 5) = 35 — a chain of removes works left to right, each landing the next start. The working rules that fall out: the minuend leads (write it on top); a chain of subtrahends subtracts left to right (or, better, JOIN the subtrahends first: 50 − 20 − 5 = 50 − 25 — Chapter 1 helping Chapter 2); and a story that asks 'less minus more' is asking a debt question, which the counting numbers cannot answer (−24 lives on Module 1 Chapter 4's street, and the story must say whether that street is open).",
          why: "Because half of subtraction's real errors are ORDER errors, not digit errors: the beginner who 'takes the small from the big' per column (Module 1 Chapter 2's famous mistake: 144 − 57 worked as 7 − 4 in the ones because 7 is bigger) has applied the join's freedom to the remove, and every borrowed column is silently reversed. Naming directionality once — the minuend leads, every column borrows rather than swaps — inoculates the whole chapter. And the chain rule matters in ledgers: 'the float minus the morning's takings minus the refund' is a left-to-right walk (or a joined remove), never a bracketed surprise.",
          how: "Run the order tests aloud: 42 − 18 = 24 but 18 − 42 = −24 ('the story of the second: owing — the debt street, not the counting numbers'). 50 − 20 − 5: left to right = 25; the join-first road: 20 + 5 = 25, then 50 − 25 = 25 — agreeing; the bracketed road 50 − (20 − 5) = 35 — NOT the same, and the trap named. Then the column discipline stated once: 'the minuend on top; a small-over-big column BORROWS, never swaps.'",
          where: "Every written subtraction; chains in ledgers and budgets; the debt questions that must be recognised before they are answered.",
          connects: "Module 1 Chapter 4's negative numbers are where the forbidden subtractions live; the join-first rule is Chapter 1's associative law turned to work; Chapter 3's multiplication inherits the same left-to-right chain discipline.",
        },
        {
          term: "The missing addend — subtraction's true question",
          what: "Every subtraction is a join-question backwards: 42 − 18 asks 'what ADDEND joins 18 to make 42?' — and the answer, 24, is the missing addend. The reframe is exact, not a metaphor: 18 + 24 = 42 IS the subtraction's proof, which is why the reverse-check (difference + subtrahend = minuend) is not a habit but a logical identity. The reframe also powers the chapter's friendliest method: COUNTING UP from the subtrahend to the minuend ('18... and 2 makes 20... and 20 makes 40... and 2 makes 42: the difference is 2 + 20 + 2 = 24') — the market's change-giving, which is the missing-addend question walked in public.",
          why: "Because the reframe converts subtraction from 'a different operation to memorise' into 'the join, queried backwards' — and every skill of Chapter 1 transfers: the landmarks (18 + 2 makes 20), the compensations, the place-breaking all serve the backwards question. The reframe is also mathematically load-bearing for the module ahead: Chapter 3's division will be 'multiplication's missing factor' in exactly this way, and the algebra course's whole method ('solve for x' — the missing number) is the missing-addend idea wearing letters. The learner who owns 'subtraction asks the join backwards' owns the template for half of mathematics.",
          how: "Ask four subtractions as missing addends, then answer by counting up: 42 − 18 — '18 and what makes 42?' — 18 + 2 = 20, + 20 = 40, + 2 = 42; the pieces 2 + 20 + 2 = 24. 50 − 13.25 — '13.25 and what makes 50?' — + 0.75 = 14.00, + 6 = 20.00, + 30 = 50.00; the pieces 0.75 + 6 + 30 = 36.75 (the change, counted). 950 − 861.40 — '861.40 and what makes 950?' — + 38.60 = 900, + 50 = 950; pieces 38.60 + 50 = 88.60. 300 − 148 — '148 and what makes 300?' — + 2 = 150, + 150 = 300; pieces 152 (the trap, previewed and defused by the upward road).",
          where: "Change-giving; 'how much more do I need?'; 'how far to the target?'; every reconciliation ('the ledger and the drawer differ by what?').",
          connects: "Chapter 1's join, queried backwards — the reverse-check promoted from habit to proof; counting-up is Lesson 3's public method; the algebra course's 'solve for x' is this reframe, lettered.",
        },
      ],
      figure: {
        file: "fm_m2_ch2_fig1_remove.png",
        caption: "Figure 2.4 — The remove verb: the parts named (minuend 42, subtrahend 18, difference 24) on the number-line walk; directionality drawn (42 − 18 walks left to 24; 18 − 42 walks past zero into the debt −24); and the missing-addend reframe (42 − 18 asks '18 and what makes 42?' — counted up in landmarks: 2, 20, 2).",
        reading: [
          "Reading the picture: the top panel names the parts on one walk — start at 42 (the minuend, drawn as a standing figure), walk 18 left (the subtrahend, the arrow), land at 24 (the difference, the flag). The grammar is positional: the parts are not interchangeable, unlike the join's.",
          "Read the middle panel as directionality made physical: the same two arrows tried both ways — 42 − 18 lands safely at 24; 18 − 42 walks left past zero into the shaded debt region and lands at −24 ('the counting numbers end at zero; the debt street continues'). The caption: order is the remove's law, not a preference.",
          "Use the bottom panel as the chapter's master reframe: 42 − 18 redrawn as the join-question backwards — the landmarks 18 + 2 = 20, + 20 = 40, + 2 = 42 drawn as upward steps, the pieces summing to the difference 24. This is the market's change-count made visible, and it is how the whole chapter's head-work will run.",
        ],
      },
      exercise: {
        title: "Exercise — The grammar and the reframe",
        task: "Part one: name the parts of 431 − 145 = 286 in story words, and say which part leads and why. Part two: show both orders of 42 and 18, and say where the forbidden one lands. Part three: reframe 950 − 861.40 as a missing-addend question and answer it by counting up in landmarks.",
        hint: "Parts: minuend 431 (Monday's stock), subtrahend 145 (sold), difference 286 (close) — the minuend leads: it is where you stand. Orders: 42 − 18 = 24; 18 − 42 = −24, past zero on the debt street. Reframe: '861.40 and what makes 950?' — + 38.60 makes 900; + 50 makes 950; difference 88.60.",
        solution: [
          "The parts, in story words: minuend 431 — Monday morning's jar count, where the day stands; subtrahend 145 — the day's sales, the walk; difference 286 — the close, the landing. The minuend leads because subtraction is directional: it is the start, and the story names it (the stock BEFORE the sales — never the reverse).",
          "The two orders: 42 − 18 = 24 (the remove, done in the counting numbers). 18 − 42 = −24 — the walk goes past zero and lands on the debt street: owing 24. The second is not 'wrong'; it is a different question (a debt question), and the story must say whether that street is open before the answer is used.",
          "The reframe, counted up: 950 − 861.40 asks '861.40 and what makes 950?' — 861.40 + 38.60 = 900.00 (the landmark), and 900 + 50 = 950. The pieces: 38.60 + 50 = 88.60 — the shortfall, found by walking forward instead of cutting down, and each landmark step spoken as it was climbed.",
        ],
      },
    },
  ],

};
