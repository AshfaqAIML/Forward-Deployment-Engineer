// Course 2 (fm) — Module 2 Chapter 7 content, part A: meta, objectives,
// familiar example, Lesson 1 (why order matters; the BODMAS levels;
// brackets as stage directions).
// Arithmetic in scripts/fm_m2_math_check.py (expression evaluations).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Arithmetic",
    chapter: "Order of Operations (BODMAS)",
    coverTitle: "Order of Operations (BODMAS)",
    coverMeta: [
      "Module 2 — Basic Arithmetic · Chapter 7 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-6 — all four verbs and the atoms, now under one law",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 2, Chapter 7: Order of operations (BODMAS) · FDE Academy",
    intro: {
      para: "Module 1 Chapter 3 met the traffic law; this module's version EARNS it. The module now owns four verbs, the atoms, and every head-road — and they meet in expressions: 3 + 4 × 2 has two readings, and only the agreed order picks the answer. This chapter runs BODMAS at full strength: the law's levels (Brackets, Orders, Division and Multiplication, Addition and Subtraction), the partner rule that catches even the confident (÷ and × are equals, worked left to right), the brackets as the story's stage directions ('first do this' becomes a package), and the staircase discipline — one lane resolved per line — that keeps multi-step expressions auditable. The module's every chain (the till, the wage, the break-even) compresses into one line here, and the law is what makes the line mean one thing.",
      para2: "Ben's seventh week is the exam of his craft. The expressions are the stall's real formulas: the party bill (3.50 + 2.25 + 1.25) × 6 — the bracketed sum repeated; the wage with overtime (6 × 12.50) + (2 × 18.75); the break-even at last in one line: 144 × 0.85 − 96 = 26.40 (the module's Chapter 3 chain, compressed); and the traps the module set early (20 − 6 + 4; 12 ÷ 3 × 2) returned at full depth. The chapter's discipline: the staircase in writing, the lane-scan in speech, the estimate standing guard — every expression landed, checked, and read back into its story.",
      para3: "Three lessons carry the chapter. Lesson 1 states the law and its reason: why an agreed order must exist, the four levels, and the brackets as the writer's override. Lesson 2 walks the levels with the module's own expressions: the partner rule, the staircase, nested packages, and the order's traps at full strength. Lesson 3 runs the law on the stall's formulas — the one-line chains, the story-to-symbols translation both ways, and the law's place in the machine (every compiler, every spreadsheet, every calculator running the same lanes).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the law — levels, lanes, partners, the staircase, the override — is the language every formula, every program and every spreadsheet cell is written in.",
    workedIntro: "The worked examples run the module's own formulas: the party bill walked two ways (the bracket's power); the break-even in one line (the module's chain, compressed and checked); and the wage-plus-bonus formula read back into its story.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say why an agreed order must exist: 3 + 4 × 2 has two arithmetically correct readings; the agreement picks 14.",
    "Recite BODMAS: Brackets, Orders, Division and Multiplication, Addition and Subtraction — four levels, each resolved before the next.",
    "Apply the partner rule: ÷ and × share a level (left to right); + and − share a level (left to right) — equals, not rivals.",
    "Defuse the classic traps: 20 − 6 + 4 = 18; 12 ÷ 3 × 2 = 8; 48 ÷ 6 × 2 = 16.",
    "Use brackets as the story's stage directions: 'add the prices, then multiply' becomes (a + b + c) × n.",
    "Work any expression as a staircase: one lane resolved per line, the whole expression rewritten each time.",
    "Open nested packages innermost first: 2 × ((8 − 3) × 4 + 1) = 42.",
    "Evaluate expressions with orders (powers): 3 + 2² × 4 = 19; (3 + 2)² × 4 = 100 — the bracket changes everything.",
    "Write the module's chains in one line: the party bill, the wage, the break-even 144 × 0.85 − 96 = 26.40.",
    "Read a formula back into its story: the brackets name the steps; the lanes order them.",
    "Estimate every expression before evaluating, and compare after — the standing guard on every lane-slip.",
  ],

  familiar: {
    paras: [
      "The training table carries one line: 3 + 4 × 2. Amara asks Ben for the answer, and Ben — seven weeks trained now — reads it aloud as he computes: 'three plus four is seven, times two is fourteen.' Amara writes a second line beneath his answer: 3 + (4 × 2) = 3 + 8 = 11. Both of them used flawless arithmetic. Both of them are sure. One line, two honest readings, two different answers — and Ben, staring at the pair, meets the question the chapter exists for: which reading is right, who decided, and why? His week's work is to replace 'because that's the rule' with the reason — and to install the lane-scan habit that would have saved him: say the LEVELS before touching the digits. The collision catches even the trained; the chapter opens by staging it on the module's own student.",
      "Amara's answer, once the collision has landed: the world agreed, centuries ago, that multiplication binds tighter than addition — because multiplication is BUILT from addition (6 × 24 is six 24s joined), and the built operation binds tighter than its material. Powers bind tighter again (2³ is repeated multiplication); brackets bind tightest of all (the writer's explicit package, outranking every default). The agreement is worldwide — every calculator, every spreadsheet, every programming language resolves the lanes in this order — and it is not preference but structure: the law encodes the number system's own construction, which is why a formula written in Lagos computes identically in São Paulo and in silicon.",
      "And the module's chains come home. The break-even that took a chapter to ask and another to compute — 144 rolls at 0.85, costs 96 — is ONE LINE under the law: 144 × 0.85 − 96 = 122.40 − 96 = 26.40. The party bill is one line with a bracket: (3.50 + 2.25 + 1.25) × 6 = 42.00. The wage: (6 × 12.50) + (2 × 18.75) = 112.50. Every chain the module built as named lines compresses here into expressions — and the law is the guarantee that the compression means exactly what the named lines meant. That is the chapter's thesis: the law is not a schoolroom rule but the notation system that lets one line carry a whole story — and Ben, who once feared the columns, ends the week reading formulas aloud.",
    ],
    transition: "We begin with the collision itself: two honest readings, one agreement, and the levels that follow the building.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The law and its reason: levels that follow the building",
      paras: [
        "This lesson states the law and earns it. The collision (two honest readings of one line) is staged on the module's own expressions; the agreement is presented with its STRUCTURAL reason (each operation is built from the one below: powers from multiplication, multiplication from addition); the four levels are named; and the brackets are met as the writer's override — the stage directions that turn any story into symbols.",
      ],
      concepts: [
        {
          term: "The collision — two honest readings, one line",
          what: "3 + 4 × 2 has two readings. Left to right: (3 + 4) × 2 = 7 × 2 = 14. The law: 3 + (4 × 2) = 3 + 8 = 11. Both readings perform flawless arithmetic — the EXPRESSION is ambiguous until an agreement says which operation resolves first. The agreement (worldwide, centuries old): multiplication before addition — so 11 is the answer every calculator gives. The chapter's honest opening: Ben, seven weeks trained, answered 14 — the collision catches even the practiced, and the cure is not more speed but the lane-scan habit (say the levels before touching the digits).",
          why: "Because ambiguity in an expression is not a puzzle but a failure of notation — with money riding on it: the clerk's 13.25-for-42.00 (Module 1's story) was exactly this collision, unbracketed. Seeing that BOTH readings are arithmetically correct dissolves the shame ('I must be stupid') and installs the real lesson: shared notation needs shared rules, exactly as shared roads need traffic laws — and the agreement is what lets a formula written in Lagos compute identically in São Paulo and in silicon. The chapter's whole craft is learning to read the lanes before computing.",
          where: "Every expression with more than one operation — which is every formula the course and the working world write.",
          connects: "Module 1 Chapter 3's collision (6 + 4 × 2 = 14 there — note: Module 1's example read 6 + 4 × 2 with the law: 6 + 8 = 14; the module's new example 3 + 4 × 2 = 11 is the same structure, fresh digits); the module's chains (Chapters 1-4) are the named-line versions the law compresses.",
          how: "Stage the collision on paper: 3 + 4 × 2 — reading A: (3 + 4) × 2 = 14; reading B: 3 + (4 × 2) = 11. Confirm with any calculator: 11. Then the module's own: 20 − 6 + 4 — reading A ('left to right': 14 + 4 = 18); reading B ('− then +'... the trap: 20 − 10 = 10): the partner rule decides (Lesson 2). Say the lesson: 'the agreement is not preference — it follows the building,' next concept.",
        },
        {
          term: "The levels follow the building — the law's reason",
          what: "The four levels of BODMAS, and why they are ordered so. BRACKETS: the writer's explicit package — bind tightest because the writer SAYS so. ORDERS (powers): 10² = 10 × 10 — repeated multiplication, binding tighter than the multiplication it is built from. DIVISION AND MULTIPLICATION: × is repeated addition (6 × 24 = 24 + 24 + ...) — it binds tighter than the addition it is built from; ÷ is ×'s mirror, sharing its level. ADDITION AND SUBTRACTION: the ground level — the join and its remove, partners. The pattern: each level is BUILT FROM the level below it, and binds tighter — the law encodes the number system's own construction.",
          why: "Because the law with its reason is unforgettable and the law without it is a mnemonic to lose: the learner who knows '× is repeated +, so it binds tighter' can RE-DERIVE the order under pressure, and the learner who knows only 'BODMAS' has a word. The building view also explains the partner rule (÷ shares ×'s level because it is ×'s mirror; − shares +'s because it is +'s mirror — mirrors bind alike) and the bracket's supremacy (the writer's override outranks the system's defaults, always). One sentence holds the chapter: 'the binding follows the building.'",
          where: "The reason behind every lane-scan; the algebra course's precedence (the same ancestry, lettered); the machine's expression parsers (the compiler's precedence table IS this chapter, implemented).",
          connects: "Chapter 3's array (× as repeated +) and Chapter 6's exponents (the orders level, now in the law); the partner rule (Lesson 2) as the mirrors' corollary; Module 1 Chapter 7's powers, returning as a level.",
          how: "Say the building, one sentence per level: 'Brackets: the writer's package. Orders: repeated × — tighter than ×. × and ÷: repeated + and its mirror — tighter than +. + and −: the ground, the join and its remove.' Then two derivations: 'why × before +? × is repeated + — the tighter build binds tighter.' 'Why is 2³ above 3 × 2? 2³ is repeated × — one level tighter again.' The law as structure, not memory.",
        },
        {
          term: "Brackets — the writer's stage directions",
          what: "Brackets say 'this is one package; compute it before anything outside touches it.' They override every level: (3 + 4) × 2 forces the addition first (14 against the law's 11 on the unbracketed line); (3.50 + 2.25 + 1.25) × 6 forces the priced sum before the repeat (42.00 — the party bill). Nested packages resolve INNERMOST first: 2 × ((8 − 3) × 4 + 1) — the (8 − 3) opens first (5), then the outer package's lanes (5 × 4 = 20, + 1 = 21), then the outside ×: 42. The bracket's story-reading: every 'then' in a story ('add the prices, THEN multiply') is a bracket in its formula — the stage directions that make one line carry a sequence.",
          why: "Because brackets convert meaning into mathematics — the module's two-step chains (Chapter 2's named lines, Chapter 4's per-unit chains) compress into single expressions exactly when their 'then's become packages. The reverse skill — reading a formula's brackets back into story-steps — is what makes formulas from books, banks and the platform usable rather than decorative. And the bracket discipline pays into the machine: every programming parenthesis, every spreadsheet's nested functions, is this stage-direction craft at scale.",
          where: "Every formula that encodes a sequence; nested functions in spreadsheets and code; the module's chains, compressed.",
          connects: "Chapter 2's named lines (the 'then's made symbols); Module 1 Chapter 3's bracket craft, deepened; the story-to-symbols translation (Lesson 3) as the chapter's capstone habit.",
          how: "Bracket three stories, each 'then' said: 'add the prices, then times six' → (3.50 + 2.25 + 1.25) × 6 = 7.00 × 6 = 42.00. 'What remains, then into bags' → (144 − 57) ÷ 6 = 87 ÷ 6 = 14 r 3 (the module's canon, in symbols). 'Double the difference of 12 and 5' → (12 − 5) × 2 = 14. Then read one back: '(6 × 12.50) + (2 × 18.75)' — 'regular hours' package, 'overtime' package, joined: 75.00 + 37.50 = 112.50.",
        },
      ],
      figure: {
        file: "fm_m2_ch7_fig1_law.png",
        caption: "Figure 2.19 — The law and its reason: the collision 3 + 4 × 2 (two honest readings: 14 left-to-right, 11 by the law — every calculator says 11); the four levels as a building (brackets: the writer's package; orders: repeated ×; × and ÷: repeated + and mirror; + and −: the ground) — each level built from the one below, binding tighter; and the brackets as stage directions ('add the prices, THEN multiply' → (a + b + c) × n).",
        reading: [
          "Reading the picture: the top panel is the collision — the one expression computed both ways, full working shown, the calculator's verdict (11) beneath, and the caption: 'both readings honest; the agreement decides.'",
          "Read the centre panel as the building: four storeys stacked — brackets on top (the writer's override), then orders, then the × ÷ partners, then the + − partners on the ground — with the construction arrows between storeys ('orders are repeated ×; × is repeated +'). The caption: 'the binding follows the building.'",
          "Use the bottom panel as the stage directions: one story ('add, then multiply') with its formula growing beside it — the bracket drawn around the story's first step, the multiplier standing outside — and the reverse: a formula's brackets arrowed back into story-steps. The two-way translation the chapter trains.",
        ],
      },
      exercise: {
        title: "Exercise — The collision, the building, the brackets",
        task: "Part one: compute 3 + 4 × 2 both ways, and say which the law gives and why. Part two: derive two levels from the building ('why × before +? why orders before ×?'). Part three: bracket three stories — 'add 8 and 4, then times 3'; 'take 6 from 20, then halve'; 'double the sum of 12 and 5, then take 10 off.'",
        hint: "Part 1: (3 + 4) × 2 = 14; 3 + (4 × 2) = 11 — the law gives 11: × binds tighter (it is repeated +). Part 2: × is repeated +, so tighter; orders are repeated ×, so tighter again. Part 3: (8 + 4) × 3 = 36; (20 − 6) ÷ 2 = 7; (12 + 5) × 2 − 10 = 24.",
        solution: [
          "The collision: reading A — (3 + 4) × 2 = 7 × 2 = 14 (left to right). Reading B — 3 + (4 × 2) = 3 + 8 = 11 (the law). Both arithmetic honest; the agreement picks B: multiplication binds tighter than addition, because × is BUILT from + (repeated addition) — the tighter build binds tighter. The calculator's 11 is the agreement, in silicon.",
          "The building, derived: 'why × before +?' — × is repeated + (6 × 24 = six 24s joined): the built operation binds tighter than its material. 'Why orders before ×?' — 2³ is repeated × (2 × 2 × 2): built from ×, tighter again. The pattern holds at every storey: each level is constructed from the one below, and the binding follows the building — brackets on top because the writer outranks the system.",
          "The brackets: 'add 8 and 4, then times 3' → (8 + 4) × 3 = 12 × 3 = 36. 'Take 6 from 20, then halve' → (20 − 6) ÷ 2 = 14 ÷ 2 = 7. 'Double the sum of 12 and 5, then take 10 off' → (12 + 5) × 2 − 10 = 34 − 10 = 24 (the bracket around the sum; the 'then take off' needs none — the AS lane runs last by law). Three 'then's, three packages, three first-time-right lines.",
        ],
      },
    },
  ],

};
