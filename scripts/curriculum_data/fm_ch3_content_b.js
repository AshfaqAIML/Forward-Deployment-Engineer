// Course 2 (fm) — Module 1 Chapter 3 content, part B: Lesson 2
// (walking the levels; the equal-priority partner rule; nested brackets)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Walking the levels: expressions worked properly",
      paras: [
        "The law is stated; this lesson makes it procedure. The discipline: work ONE level at a time, rewriting the whole expression after each level — so the working reads like a staircase, each line fully resolved to the next level, and any error is findable in the line where it happened. You walk all four levels, drill the partner rule that catches even the confident, and meet nested brackets.",
      ],
      concepts: [
        {
          term: "Level rewriting — one lane at a time",
          what: "The procedure: scan the expression for the highest lane present; resolve ALL of that lane, rewriting the full expression; repeat until one number stands. Example: 20 + 3 × (12 − 4) ÷ 2. Level B: the bracket (12 − 4) = 8 → rewrite: 20 + 3 × 8 ÷ 2. Level DM (partners, left to right): 3 × 8 = 24, then 24 ÷ 2 = 12 → rewrite: 20 + 12. Level AS: 32. Each rewrite is a complete, checkable line — the staircase. The alternative (mentally holding half-done operations) is where the 'clever' errors live: the paper must hold the state, never the head.",
          why: "Because level-rewriting turns the law from a memorised word into an auditable procedure: each line has one lane's work, so a wrong answer is wrong in exactly one line, and the line names the lane that was misapplied. This is the same discipline as Chapter 2's named lines and Chapter 1's dissection — externalised state, one operation per move — now at the level of whole expressions. And it is exactly how spreadsheet formulas and programs are DEBUGGED: reduce one step, observe, continue.",
          how: "Work three staircases in writing, dating the page: (a) 5 + 2 × 4 − 3: level DM (2 × 4 = 8) → 5 + 8 − 3; level AS left to right: 13 − 3 = 10. (b) 30 − (4 + 2 × 3): level B inner: 2 × 3 = 6, then 4 + 6 = 10 → 30 − 10; level AS: 20. (c) 48 ÷ (3 + 3) × 2: level B: 6 → 48 ÷ 6 × 2; level DM left to right: 8 × 2 = 16. One lane per line, every line complete.",
          where: "Every multi-operation expression in the course; every formula evaluation; the working the assessments expect to see.",
          connects: "Chapter 2's named lines are the two-step version of the staircase; Chapter 6's money formulas and Chapter 7's power expressions walk the same lanes with new symbols in them.",
        },
        {
          term: "The partner rule — equal priority, left to right",
          what: "Division and multiplication share a lane: neither outranks the other, and the pair is worked left to right. 12 ÷ 3 × 2: the ÷ comes first in reading order, so 12 ÷ 3 = 4, then 4 × 2 = 8 — NOT 12 ÷ 6 = 2. Addition and subtraction share a lane the same way: 20 − 6 + 4 = 18, not 10. The partner rule exists because the pairs are INVERSES of each other, not rivals: subtracting then adding is different travel along the same lane, and the direction is the reading direction. When a partner is written in its inverse costume — 6 × 4 ÷ 8 — the rule is the same: left to right, 24 ÷ 8 = 3.",
          why: "Because the partner rule is the single most-skipped line in BIDMAS, and it produces the most confident wrong answers in this subject: 'multiplication always first' feels like the law's extension, but it is the law's VIOLATION (× and ÷ are equals). The stall's honest version: 'take the day's 48 rolls, share them among the 3 morning shops, then double the afternoon order' — 48 ÷ 3 × 2 = 32, and doubling FIRST (48 ÷ 6 = 8) would tell three shops to split eight rolls. The rule is not pedantry; it is the difference between 32 and 8.",
          how: "Drill the trap pairs, saying the lane aloud each time: 12 ÷ 3 × 2 ('DM lane, left to right: four, then eight' — 8). 20 − 6 + 4 ('AS lane, left to right: fourteen, then eighteen' — 18). 100 − 20 − 5 ('AS lane: eighty, then seventy-five' — 75; NOT 100 − 15 = 85). Then invent one trap of your own and trade it with a partner — the best traps teach the rule twice.",
          where: "Every expression where ÷ or − appears before its partner; till sequences ('take off the discount, then add the tax' — an AS-lane story); scheduling and stock arithmetic.",
          connects: "Chapter 2's reverse-checks rely on the partner structure (subtraction undoes addition along the same lane); Chapter 6's chained money adjustments (discount then tax) are AS-lane stories wearing decimals.",
        },
        {
          term: "Nested brackets — innermost first",
          what: "When brackets nest inside brackets, the INNERMOST package opens first: 2 × ((8 − 3) × 4 + 1). Inner bracket: 8 − 3 = 5 → 2 × (5 × 4 + 1). Inside the remaining bracket, the lanes resume: DM before AS — 5 × 4 = 20, then 20 + 1 = 21 → 2 × 21. Level DM: 42. The discipline mirrors the single-bracket case: find the deepest package, resolve it completely, rewrite, and only then notice the lanes outside. (Convention: different bracket shapes can mark nesting — [ ] inside ( ) — and this book uses round brackets with nesting plain to see.)",
          why: "Because real formulas nest: a wage is '(hours × rate, then add overtime's (extra hours × extra rate))' — the overtime product sits INSIDE the join. Reading nested brackets is reading structured meaning: the inner bracket modifies first, its result feeds outward, layer by layer — the same inside-out structure as Course 1's folders (a folder inside a folder opens within its parent) and programming's function calls. The beginner who panics at three opening brackets needs only the one rule: deepest first, one package at a time.",
          how: "Work two nestings, packages named aloud: (a) ((6 + 4) × 2) − 5: inner (6 + 4) = 10 → (10 × 2) − 5 → 20 − 5 = 15. (b) (12 − (3 × 2)) ÷ 3: inner (3 × 2) = 6 → (12 − 6) ÷ 3 → 6 ÷ 3 = 2. Say the package's meaning as it opens: 'the inner package is the overtime; the outer is the day's total.'",
          where: "Compound formulas (wage + overtime; price + tax − discount); spreadsheet cells with nested functions; every program that calls a function on another function's result.",
          connects: "Course 1's file paths and function calls nested the same way (inside-out); Chapter 6's tax-then-discount stories nest one money adjustment inside another; the platform's expressions in later chapters nest freely.",
        },
        {
          term: "The expression as a story — reading formulas back",
          what: "The chapter's capstone skill runs both directions. STORY TO SYMBOLS: 'the sum of the three prices, times the customers' → (3.50 + 2.25 + 1.25) × 6. SYMBOLS TO STORY: 6 × (12.50) + 2 × (18.75) reads as 'regular hours at their rate, plus overtime hours at theirs' — the wage day from Chapter 2, now one line. Reading formulas back into stories is how every formula you MEET (in books, banks, and the platform's later courses) becomes yours: the brackets name the steps; the lanes order them; the story is the meaning.",
          why: "Because formulas you cannot read are decorative, and mathematics written as decoration is where the fear lives. The two-directional habit — story to symbols when writing, symbols to story when reading — makes the notation a LANGUAGE (used, not admired), and languages learned in both directions stick. It also front-loads Chapter 6: the percentage formula P × (1 − d/100) will be read exactly this way — 'the price, times the package (one whole, minus the discount fraction)' — and the reading is already fluent before the decimals arrive.",
          how: "Take the chapter's three formulas and read each aloud as a story, pointing at the brackets as you name them: '(3.50 + 2.25 + 1.25) × 6 — the three prices, one package, times the party.' '20 + 3 × 8 ÷ 2 — twenty, plus three eights halved.' '2 × (5 × 4 + 1) — twice the package (four fives, plus one).' Then write one story of your own as a formula and have a partner read it back — the round trip is the proof.",
          where: "Every formula met or written from now on; the platform's formula questions; the payslip, the invoice, the interest line.",
          connects: "This is the course's translation habit (Course 1 translated between text and tables; here between story and expression); Chapter 6's formulas and Chapter 7's unit conversions are the next stories to translate.",
        },
      ],
      figure: {
        file: "fm_m1_ch3_fig2_levels.png",
        caption: "Figure 3.2 — The staircase, drawn: 20 + 3 × (12 − 4) ÷ 2 rewritten level by level (bracket 8; DM lane 24 then 12; AS lane 32), the partner-rule traps beside it (12 ÷ 3 × 2 = 8; 20 − 6 + 4 = 18), and the nested package 2 × (5 × 4 + 1) opened innermost.",
        reading: [
          "Reading the picture: the left panel is the staircase — four complete lines, one lane resolved per line, each line fully rewritten. The bracket line first (12 − 4 = 8), then the DM lane left to right (3 × 8 = 24; 24 ÷ 2 = 12), then the AS lane (20 + 12 = 32). Every line is checkable; an error would live in exactly one.",
          "Read the right panel as the two traps, sprung and defused: 12 ÷ 3 × 2 — the 'multiplication first' route (12 ÷ 6 = 2) is drawn crossed out, the partner route (4 × 2 = 8) bold. 20 − 6 + 4 — the 'addition first' route (10) crossed, the partner route (18) bold. The partners are equals; the direction is the reading direction.",
          "Use the bottom strip as the nesting rule: the deepest package opens first (2 × (5 × 4 + 1): inner DM 20, inner AS 21, outer DM 42) — inside-out, one package at a time, the same way nested folders open within their parents.",
        ],
      },
      exercise: {
        title: "Exercise — Staircases and traps",
        task: "Part one: work 5 + 2 × 4 − 3 as a staircase, one lane per line. Part two: spring both traps — compute 12 ÷ 3 × 2 and 20 − 6 + 4 the wrong way and the right way, naming the rule that separates them. Part three: open the nested package 2 × ((8 − 3) × 4 + 1) innermost first, one rewrite per line.",
        hint: "Staircase: DM lane first (2 × 4 = 8), then AS left to right. Traps: partners share a lane, left to right — 4 × 2 = 8 (not 2); 14 + 4 = 18 (not 10). Nesting: inner (8 − 3) = 5 first, then the outer bracket's lanes (5 × 4 = 20; 20 + 1 = 21), then the outside ×.",
        solution: [
          "The staircase: 5 + 2 × 4 − 3 → DM lane: 2 × 4 = 8 → rewrite: 5 + 8 − 3 → AS lane, left to right: 5 + 8 = 13; 13 − 3 = 10. Two lanes, three lines, every line complete — the answer 10 is auditable in the line where it was earned.",
          "The traps, both ways: 12 ÷ 3 × 2 — wrong: 'multiplication first' → 12 ÷ 6 = 2. Right: partners, left to right → 12 ÷ 3 = 4; 4 × 2 = 8. And 20 − 6 + 4 — wrong: 'addition first' → 20 − 10 = 10. Right: partners, left to right → 20 − 6 = 14; 14 + 4 = 18. The separating rule: D and M are EQUALS; A and S are EQUALS; equal lanes travel the reading direction.",
          "The nesting: 2 × ((8 − 3) × 4 + 1) → deepest package: (8 − 3) = 5 → rewrite: 2 × (5 × 4 + 1) → inside the package, DM lane: 5 × 4 = 20 → rewrite: 2 × (20 + 1) → package's AS lane: 21 → rewrite: 2 × 21 → DM lane: 42. Four rewrites, one number standing: 42.",
        ],
      },
    },
  ],

  terminology: [
    ["Order of operations", "The worldwide agreement on which operation resolves first: Brackets, Indices, Division and Multiplication, Addition and Subtraction (BIDMAS)."],
    ["BIDMAS", "The mnemonic for the order: Brackets, Indices, Divide/Multiply, Add/Subtract — four levels, each resolved before the next."],
    ["Brackets", "Symbols ( ) that package a sub-expression to be computed before anything outside touches it — the writer's stage directions."],
    ["Priority", "An operation's level in the order: brackets have the highest priority, addition and subtraction the lowest."],
    ["Partner rule", "The rule that ÷ and × share one level (and + and − share one), each worked LEFT TO RIGHT — equals, not rivals."],
    ["Left to right", "The working direction within a level — the same direction as reading."],
    ["Nested brackets", "Brackets inside brackets; the innermost package is computed first, layer by layer outward."],
    ["Level rewriting", "The working discipline: resolve one lane completely, rewrite the whole expression, then move to the next lane — a staircase of complete lines."],
    ["Expression", "A chain of numbers and operations whose value is found by the order of operations — 6 + 4 × 2 is an expression; 14 is its value."],
    ["Ambiguous", "Having more than one possible reading. 6 + 4 × 2 without the agreed order would be ambiguous; BIDMAS removes the ambiguity."],
    ["Indices", "Powers — the small raised numbers like the 2 in 10²; BIDMAS's second level, met fully in Chapter 7."],
    ["Story to symbols", "Writing a story's 'first do this' as brackets: 'the prices, then times the customers' becomes (prices) × customers."],
    ["Symbols to story", "Reading a formula back into its story: the brackets name the steps, the lanes order them."],
    ["Staircase", "The visual metaphor for level rewriting: each complete line is a step, and the answer stands at the top."],
  ],

};
