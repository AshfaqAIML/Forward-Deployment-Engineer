// Course 2 (fm) — Module 1 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (why order matters; BIDMAS introduced).
// Arithmetic in scripts/fm_m1_math_check.py (expression evaluations).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "Order of Operations",
    coverTitle: "Order of Operations",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 3 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 2's four verbs — now several verbs share one line",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 3: Order of operations · FDE Academy",
    intro: {
      para: "What is 6 + 4 × 2? If you work left to right you get 20; if you multiply first you get 14. Both readings use correct arithmetic — so which is right? The answer is a rule, agreed worldwide, called the order of operations: brackets first, then indices, then division and multiplication, then addition and subtraction (BIDMAS). This chapter teaches the rule as a traffic law: it does not make one route 'better', it makes every route give the same destination — so that a formula written in Lagos, coded in Python, and read in São Paulo computes to one number.",
      para2: "The stall supplies the stakes. Amara's till rule 'add the three prices, then multiply by the number of customers' is written 3.50 + 2.25 + 1.25 × 6 by a hurried clerk — and computes as 13.25 instead of the intended 42.00, because the multiplication grabbed the 1.25 before the addition could finish. The fix is brackets: (3.50 + 2.25 + 1.25) × 6 = 42.00. The chapter's discipline: when a story says 'first do this', the brackets ARE the story's stage directions, written in symbols.",
      para3: "Three lessons carry the chapter. Lesson 1 shows why order matters and states the law. Lesson 2 walks the law's levels with worked columns of examples — including the equal-priority left-to-right rule that catches most people. Lesson 3 applies the law to real formula shapes: the till, the wage with overtime, and the recipe scaled and costed — and teaches the bracket-inserting habit that makes any story computable exactly once.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The law's vocabulary — brackets, indices, priority, left-to-right — is the language every formula in the rest of the course (and every spreadsheet and every program) is written in.",
    workedIntro: "The worked examples walk the law until it is reflex: the till line rescued by brackets, the wage day computed level by level, and the two-route expression that must agree.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say why an agreed order is needed: that 6 + 4 × 2 has two readings and only one agreed answer (14).",
    "Recite the order of operations as BIDMAS: Brackets, Indices, Division and Multiplication, Addition and Subtraction.",
    "Work any whole-number expression level by level, rewriting one level at a time.",
    "Apply the equal-priority rule: × and ÷ share a level worked left to right; + and − share a level worked left to right.",
    "Read a story's 'first do this' and write the brackets that encode it.",
    "Evaluate expressions with brackets inside brackets, innermost first.",
    "Estimate an expression's size before evaluating, and use the estimate to catch order mistakes.",
    "Say where the order law lives outside mathematics: in every calculator, spreadsheet formula and programming language.",
  ],

  familiar: {
    paras: [
      "The stall's new clerk is fast and careful — and on Friday the till's ledger shows a day that never happened. The rule was 'add the three prices, then multiply by the customers': three items at 3.50, 2.25 and 1.25 for a party of 6. The clerk wrote 3.50 + 2.25 + 1.25 × 6 and keyed it in. The machine answered 13.25. The clerk, knowing the day's take was bigger, assumed the machine was broken. The machine was fine — it followed the order of operations: it multiplied 1.25 × 6 = 7.50 first, THEN added: 3.50 + 2.25 + 7.50 = 13.25. The point is exactly that: two correct arithmetics, one line, two answers — and only a rule can pick.",
      "The agreed rule is old and worldwide: brackets first, then indices (powers — Chapter 7 meets them properly), then division and multiplication (equal partners, left to right), then addition and subtraction (equal partners, left to right). So 6 + 4 × 2 = 6 + 8 = 14 — the multiplication is done first because it sits on a higher level, not because it stands to the right. And (6 + 4) × 2 = 20 — the brackets overrule everything, because brackets are the writer saying 'this is one package; open it first.'",
      "Here is the gentle part: the law is not a trick to catch you. It is a reading convention, like reading English left to right — arbitrary in origin, universal in use, and load-bearing the moment two people (or a person and a machine) share one formula. The chapter installs it as reflex, so that when Chapter 6 writes a discount as P × (1 − d/100), your eyes group it correctly before your mind even asks.",
    ],
    transition: "We begin with the collision itself: two readings of one line, and why mathematics had to choose.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The collision: two readings, one law",
      paras: [
        "This lesson stages the collision and names the referee. You see the same expression computed two ways with correct arithmetic each time, understand why a convention (not cleverness) must settle it, and meet BIDMAS as the world's agreed answer — a traffic law for expressions.",
      ],
      concepts: [
        {
          term: "The collision — 6 + 4 × 2, both readings correct",
          what: "Take 6 + 4 × 2. Reading A (left to right, addition first): 6 + 4 = 10, then 10 × 2 = 20. Reading B (multiplication first): 4 × 2 = 8, then 6 + 8 = 14. Both readings perform flawless arithmetic — no carrying error, no slip. The expression is simply AMBIGUOUS until a rule says which operation to honour first. The history: mathematicians agreed, centuries ago, that multiplication (as the 'tighter' binding — the repetition of groups) is resolved before addition (the looser joining), so the world's answer is 14. Every calculator, spreadsheet and programming language follows.",
          why: "Because ambiguity in a formula is not a puzzle — it is a failure of writing, with money riding on it (the clerk's 13.25 vs the till's truth). Seeing that BOTH readings are arithmetically correct dissolves the beginner's shame ('I must be stupid') and replaces it with the real lesson: shared notation needs shared rules, exactly as shared roads need shared traffic laws. The order of operations is not mathematical depth; it is mathematical ETIQUETTE — and etiquette, learned once, prevents every collision after.",
          how: "Write 6 + 4 × 2 and compute it both ways, in full columns, checking both arithmetics. Confirm with any calculator: it answers 14. Then write the till line 3.50 + 2.25 + 1.25 × 6 and compute the machine's reading (1.25 × 6 = 7.50; 3.50 + 2.25 + 7.50 = 13.25... no — 3.50 + 2.25 = 5.75; 5.75 + 7.50 = 13.25) and the intended reading. Two answers, one line — the collision, staged on your own paper.",
          where: "Every formula with more than one operation — which is every formula worth writing.",
          connects: "Chapter 2's two-step stories are the collision's resolution by NAMED LINES; this chapter compresses the naming into symbols (brackets); Chapter 6's percentage formulas and Chapter 7's power expressions all live on this law.",
        },
        {
          term: "BIDMAS — the law, level by level",
          what: "The agreed order, memorised as BIDMAS: B — Brackets: whatever is inside them is computed first, innermost first when nested. I — Indices: powers (like 10², met fully in Chapter 7) resolved next. D and M — Division and Multiplication: EQUAL priority, worked left to right. A and S — Addition and Subtraction: equal priority, worked left to right. So 20 − 6 + 4 is 18 (left to right: 14 + 4), not 10 (the 'addition first' trap: 20 − 10). The law has four levels, and within each level the direction is simply left to right — the way you read.",
          why: "Because the mnemonic carries the whole law in six letters, and the two EASY-TO-MISS rules are built into it: division and multiplication are PARTNERS (neither beats the other — 12 ÷ 3 × 2 is 8, not 2), and addition and subtraction are partners too (the 20 − 6 + 4 trap catches even the confident). The levels exist because operations bind with different tightness: brackets are the writer's explicit package, indices are repeated multiplication (tight), multiplication is repeated addition (tighter than addition itself). The law is not arbitrary — it mirrors how the operations are built from each other.",
          how: "Recite BIDMAS and annotate it once: 'Brackets — the writer's package. Indices — powers. Divide/Multiply — partners, left to right. Add/Subtract — partners, left to right.' Then run two expressions level by level, REWRITING after each level: 20 − 6 + 4 → level AS: 14 + 4 → 18. 12 ÷ 3 × 2 → level DM: 4 × 2 → 8. The rewrite-per-level habit keeps the working auditable.",
          where: "Every expression in this course; every calculator keypress; every spreadsheet formula; every line of code that computes.",
          connects: "Chapter 7's indices (10², 2³) slot into the law's second level; Chapter 6's formulas (P × (1 − d/100)) are bracket-first expressions; programming operators follow the same ancestry (Python resolves the power operator first, then multiply and divide, then add and subtract).",
        },
        {
          term: "Brackets — the writer's stage directions",
          what: "Brackets say 'this is one package; compute it before anything outside touches it.' They override every priority: (6 + 4) × 2 forces the addition first (10 × 2 = 20), and (3.50 + 2.25 + 1.25) × 6 forces the sum first (7.00 × 6 = 42.00 — the till's intended reading). Nested brackets resolve INNERMOST first: ((2 + 3) × 4) + 1 = (5 × 4) + 1 = 21. Brackets are also how a story speaks: 'add the prices, THEN multiply by the customers' is written with the prices bracketed — the story's 'then' becomes the bracket's package.",
          why: "Because brackets convert meaning into mathematics. Every two-step story from Chapter 2 ('subtract, then divide' — the afternoon bags) compresses to (144 − 57) ÷ 6, and the bracket is the word 'then'. The beginner who reads stories for their 'then's and writes brackets for them gains a superpower: any chain of operations, however long, written exactly once and computed exactly one way, by anyone, anywhere. And the reverse skill — READING brackets back into stories — is how formulas from books and websites become usable rather than decorative.",
          how: "Write the stall's stories in symbols, one bracket each: 'the three prices, then times the customers': (3.50 + 2.25 + 1.25) × 6 = 7.00 × 6 = 42.00. 'What remains, then into bags': (144 − 57) ÷ 6 = 87 ÷ 6 = 14 remainder 3. Then read each back ALOUD, restoring the story from the symbols: 'the bracket is the first step; the outside is the second.' Symbols to story, story to symbols — both directions, both fluent.",
          where: "Every formula that encodes a sequence; every spreadsheet cell more complex than A1 + A2; the tax line on a payslip; the interest line on a statement.",
          connects: "Chapter 2's named lines are brackets-in-words; Chapter 6's discount and tax formulas are bracket-first shapes; programming's parentheses are the same convention (function calls in Course 1's JavaScript lessons).",
        },
      ],
      figure: {
        file: "fm_m1_ch3_fig1_bidmas.png",
        caption: "Figure 3.1 — BIDMAS as a traffic law: the four levels drawn as lanes (Brackets highest, Indices, then the DM partners and the AS partners, both left-to-right), the collision 6 + 4 × 2 resolved lane by lane, and the till line rescued by brackets: (3.50 + 2.25 + 1.25) × 6 = 42.00.",
        reading: [
          "Reading the picture: the left panel is the law — four lanes, highest first. Brackets (the writer's package) sit above indices (powers), which sit above the division/multiplication partners, which sit above the addition/subtraction partners. The arrows within the bottom two lanes point LEFT TO RIGHT: partners, not rivals.",
          "Read the centre panel as the collision resolved: 6 + 4 × 2 climbs its lanes — the × lane is above the + lane, so 4 × 2 = 8 resolves first, then 6 + 8 = 14. Beside it, the till line's two readings: without brackets, 13.25 (the machine's honest answer to an ambiguous line); with brackets, 42.00 (the story's meaning, encoded).",
          "Use the right panel as the reading habit: every 'then' in a story is a bracket in its formula. 'Add the prices, THEN multiply' — the prices get the package. Say it aloud as you scan any formula: 'the brackets are the stage directions; the lanes tell me the rest.'",
        ],
      },
      exercise: {
        title: "Exercise — The collision, staged and resolved",
        task: "Part one: compute 6 + 4 × 2 both ways, showing full working for each reading, and state which the world agrees on. Part two: the clerk's line 3.50 + 2.25 + 1.25 × 6 — compute the machine's reading (BIDMAS) and the intended reading, and write the corrected line with brackets. Part three: compute 20 − 6 + 4 and 12 ÷ 3 × 2, showing the left-to-right partner rule at work.",
        hint: "Reading A: (6 + 4) × 2 = 20. Reading B (the law): 6 + (4 × 2) = 14. Machine: 1.25 × 6 = 7.50 first; then 3.50 + 2.25 + 7.50. Corrected: (3.50 + 2.25 + 1.25) × 6. Partners: 20 − 6 + 4 is 14 + 4 (not 20 − 10); 12 ÷ 3 × 2 is 4 × 2.",
        solution: [
          "Both readings, full working: A — 6 + 4 = 10; 10 × 2 = 20. B — 4 × 2 = 8; 6 + 8 = 14. Both arithmetics are flawless; the EXPRESSION was ambiguous. The world's agreement (BIDMAS: multiplication before addition) makes B the answer: 14. A calculator confirms — the convention is universal.",
          "The till line: machine's reading (the law) — 1.25 × 6 = 7.50; 3.50 + 2.25 + 7.50 = 13.25. Intended reading (the story) — the three prices first: 3.50 + 2.25 + 1.25 = 7.00; then × 6 = 42.00. The corrected line: (3.50 + 2.25 + 1.25) × 6 = 7.00 × 6 = 42.00. The bracket encodes the 'then' the clerk's line lost — a 28.75 difference (42.00 − 13.25), the price of one missing package.",
          "The partner rule: 20 − 6 + 4 — A and S share a level, LEFT TO RIGHT: 20 − 6 = 14, then 14 + 4 = 18. (The trap: 'addition first' gives 20 − 10 = 10 — wrong.) 12 ÷ 3 × 2 — D and M share a level, left to right: 12 ÷ 3 = 4, then 4 × 2 = 8. (The trap: 'multiplication first' gives 12 ÷ 6 = 2 — wrong.) Partners, not rivals; the direction is the reading direction.",
        ],
      },
    },
  ],

};
