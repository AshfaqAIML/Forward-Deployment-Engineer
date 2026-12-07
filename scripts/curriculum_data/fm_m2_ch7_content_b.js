// Course 2 (fm) — Module 2 Chapter 7 content, part B: Lesson 2
// (the lanes walked: partner rule, staircase, nested packages, traps)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The lanes walked: partners, staircases, and packages",
      paras: [
        "The law is stated with its reason; this lesson walks it. The partner rule (÷ and × as equals, + and − as equals, each lane left to right) defuses the traps that catch even the trained; the STAIRCASE discipline — one lane resolved per line, the whole expression rewritten — keeps every multi-step expression auditable; the nested packages open innermost first; and the law's traps return at the module's full depth, each with its defusing sentence.",
      ],
      concepts: [
        {
          term: "The partner rule — equals, left to right",
          what: "The law's most-skipped line: ÷ and × share one level, worked LEFT TO RIGHT; + and − share another, the same way. The traps and their truths: 20 − 6 + 4 — the AS lane left to right: 14 + 4 = 18 (NOT 20 − 10 = 10: 'addition first' is a level-error). 12 ÷ 3 × 2 — the DM lane left to right: 4 × 2 = 8 (NOT 12 ÷ 6 = 2: 'multiplication first' is the same error). 48 ÷ 6 × 2 = 8 × 2 = 16. The rule's sentence: 'partners are equals; the reading direction settles ties.'",
          why: "Because the partner traps produce the most CONFIDENT wrong answers in arithmetic: each wrong route uses correct operations on a mis-ordered lane, and the result (10, 2) looks like a quotient or a difference should. The rule's reason is the mirrors again: ÷ is ×'s inverse and − is +'s inverse, and mirrors share the binding of what they mirror — so they share the LEVEL, and the only ordering left is the reading direction. Module 1 Chapter 3 met this rule; the module's version earns it with the traps at full depth and the sentence said every time.",
          where: "Every expression where ÷ or − appears before its partner — which is most real expressions; the till's sequences (discount then tax: an AS-lane story); every trap question the assessments ask.",
          connects: "The mirrors (Chapter 2's remove as join's inverse; Chapter 4's share as repeat's inverse); the level structure of Lesson 1; the staircase (next concept) as the working discipline that makes the rule automatic.",
          how: "Defuse the four traps, the sentence said on each: 20 − 6 + 4 = 18 ('AS lane, left to right: fourteen, then eighteen'). 18 ÷ 3 × 2 = 6 × 2 = 12 ('DM lane: six, then twelve'). 100 − 20 − 5 = 80 − 5 = 75 ('AS lane: eighty, then seventy-five' — NOT 100 − 15 = 85). 16 ÷ 4 × 3 = 4 × 3 = 12. Then make one trap of your own and trade it — the best traps teach the rule twice.",
        },
        {
          term: "The staircase — one lane per line, rewritten whole",
          what: "The working discipline for any expression: scan for the highest lane present; resolve ALL of that lane; REWRITE the whole expression; repeat until one number stands. 20 + 3 × (12 − 4) ÷ 2: Level B — (12 − 4) = 8 → rewrite: 20 + 3 × 8 ÷ 2. Level DM (partners, left to right) — 3 × 8 = 24, then 24 ÷ 2 = 12 → rewrite: 20 + 12. Level AS — 32. Three staircases, three complete lines, and every error findable in exactly one line — the audit trail the assessments and the working world both expect.",
          why: "Because the head-held expression is where lanes slip: 'I'll do the bracket, then the times, then...' said silently loses a step exactly when the expression is long. The written staircase externalises the state (the module's discipline from Chapter 1's running totals through Chapter 4's named lines, now at expression scale), and the one-lane-per-line rule means a wrong answer is wrong in one identifiable place. The staircase is also how the machine's debuggers work — reduce one step, observe, continue — and how the algebra course will expect every transformation shown.",
          where: "Every multi-step evaluation in the course and out of it; the working the assessments grade; the debug discipline at expression scale.",
          connects: "Chapter 1's running total and Chapter 4's named lines (externalised state, at expression scale); the lane-scan of Lesson 1 as the staircase's first move (say the levels, then walk them); the algebra's 'show every step' culture, begun here.",
          how: "Walk three staircases, one lane per line: 5 + 2 × 4 − 3 → DM: 5 + 8 − 3 → AS (left to right): 13 − 3 = 10. 30 − (4 + 2 × 3) → inner: 2 × 3 = 6... the clean walk: Level B innermost: the package contains 4 + 2 × 3 — its own lanes first (DM: 6; AS: 10) → rewrite: 30 − 10 → 20. 48 ÷ (3 + 3) × 2 → B: 6 → 48 ÷ 6 × 2 → DM left to right: 8 × 2 = 16. Each line complete, each lane whole.",
        },
        {
          term: "Nested packages — innermost first, layers out",
          what: "When brackets nest, the INNERMOST package opens first — because it is the only one with no unresolved package inside it: 2 × ((8 − 3) × 4 + 1) → inner: (8 − 3) = 5 → 2 × (5 × 4 + 1) → the remaining package's own lanes: DM: 5 × 4 = 20; AS: 20 + 1 = 21 → 2 × 21 → 42. Each rewrite is a complete line (the staircase, applied to the layers), and the working reads as an unwrapping: package within package, innermost out, the lanes resuming inside each layer as it is exposed. Different bracket shapes can mark the layers ([ ] outside ( )) — the book uses round brackets with the nesting plain to see.",
          why: "Because real formulas nest: the wage's overtime sits inside the day's total ((regular) + (overtime × rate)); the discount's percentage sits inside the price's package (P × (1 − d/100) — the course's percentage costume, previewed); and the machine's code nests constantly (a function called on another function's result — Course 1's JavaScript). The innermost-first rule is the only one that can be executed (an outer package with an unresolved inner package is not yet computable), and the unwrapping discipline — one layer per line, the exposed lanes walked at once — keeps three-deep nests calm.",
          where: "Compound money formulas (base + overtime + bonus, each a package); nested spreadsheet functions (SUM of products); every program with nested calls; the percentage formulas ahead.",
          connects: "The staircase (each layer's rewrite is a stair); Course 1's nested calls (the same inside-out rule, in code); the story-to-symbols translation (Lesson 3) — the nests ARE the story's sub-steps.",
          how: "Unwrap two nests, layers named: (a) ((6 + 4) × 2) − 5 → inner: 10 → (10 × 2) − 5 → 20 − 5 → 15. (b) (12 − (3 × 2)) ÷ 3 → inner: (3 × 2) = 6 → (12 − 6) ÷ 3 → 6 ÷ 3 → 2. Say the layer's meaning as it opens: 'the inner package is the overtime; the outer is the day' — the story visible through the symbols.",
        },
        {
          term: "The law's traps, at full depth",
          what: "The chapter's trap collection, module-grade: (1) THE PARTNER TRAP: 20 − 6 + 4 (18, not 10) and 12 ÷ 3 × 2 (8, not 2) — the equals rule, above. (2) THE BRACKET-POWER TRAP: 3 + 2² × 4 = 3 + 4 × 4 = 19, but (3 + 2)² × 4 = 25 × 4 = 100 — the bracket promotes the addition above the power, and 81 rides on the package. (3) THE MISSING-BRACKET TRAP: the clerk's line 3.50 + 2.25 + 1.25 × 6 = 13.25 (the law, honestly applied to an unbracketed story) against the intended (3.50 + 2.25 + 1.25) × 6 = 42.00 — the story's 'then' that never became a package, worth 28.75. (4) THE LANE-SLIP: 48 ÷ (3 + 3) × 2 — bracket first (6), then the DM lane LEFT TO RIGHT (8 × 2 = 16), not 'the × first' (48 ÷ 12 = 4): the bracket resets the lane, and the reading direction still rules it.",
          why: "Because traps are the law's exam questions, and each trap isolates one level of the understanding: the partner trap tests the equals rule; the bracket-power trap tests the override; the missing-bracket trap tests the story-to-symbols translation; the lane-slip tests the post-bracket discipline. The module collects them at full depth — every trap a stall-story, every defusing a sentence — and the learner who can EXPLAIN each trap's wrong route ('which level was misread?') owns the law at the depth the machine's world requires.",
          where: "Every assessment's trick questions; the spreadsheet formula that silently computes the wrong thing; the code review's precedence bug ('add brackets for clarity'); the interview's classic whiteboard traps.",
          connects: "Module 1 Chapter 3's traps, at module depth; the story-to-symbols craft (Lesson 3) as the missing-bracket trap's permanent cure; the machine's precedence bugs — these traps, compiled.",
          how: "Run the trap collection, wrong route named on each: partner — 20 − 6 + 4: wrong 10 ('+ first': a level-error); right 18. Bracket-power — 3 + 2² × 4: right 19 (the order lane before the AS); (3 + 2)² × 4: 100 (the override). Missing bracket — 13.25 vs 42.00: the 28.75 gap is the unbracketed 'then.' Lane-slip — 48 ÷ 6 × 2: 16, not 4. Four traps, four sentences, four levels owned.",
        },
      ],
      figure: {
        file: "fm_m2_ch7_fig2_staircase.png",
        caption: "Figure 2.20 — The lanes walked: the partner traps defused (20 − 6 + 4 = 18, not 10; 12 ÷ 3 × 2 = 8, not 2 — 'equals, left to right'); the staircase 20 + 3 × (12 − 4) ÷ 2 = 32 as three complete lines; the nested package 2 × ((8 − 3) × 4 + 1) = 42 unwrapped innermost first; and the trap collection card (partner, bracket-power, missing-bracket, lane-slip — each with its wrong route named).",
        reading: [
          "Reading the picture: the top-left panel is the partner rule — the two traps side by side, the wrong routes struck through (20 − 10 = 10 crossed; 12 ÷ 6 = 2 crossed), the right roads bold (14 + 4 = 18; 4 × 2 = 8), and the sentence beneath: 'partners are equals; the reading direction settles ties.'",
          "Read the top-right panel as the staircase: three lines, each complete, the resolved lane bolded in each — 20 + 3 × (12 − 4) ÷ 2 → 20 + 3 × 8 ÷ 2 → 20 + 12 → 32 — with the lane's name (B, DM, AS) in the margin of each stair. The caption: 'one lane per line; every error findable in its line.'",
          "Use the bottom two panels as the nest and the card: the unwrapping drawn as a parcel with layers coming off (innermost first, the exposed lanes walked as each layer opens: 5 → 21 → 42), and the trap-collection card with four named traps, their wrong routes named, and their defusing sentences — the law's exam questions, collected for the pocket.",
        ],
      },
      exercise: {
        title: "Exercise — Lanes, stairs, and traps",
        task: "Part one: defuse both partner traps — 20 − 6 + 4 and 12 ÷ 3 × 2 — wrong routes named. Part two: the staircase 48 ÷ (3 + 3) × 2, one lane per line, and the lane-slip's wrong answer named. Part three: unwrap 2 × ((8 − 3) × 4 + 1) innermost first, layers named.",
        hint: "Part 1: 18 (not 10 — the '+ first' level-error); 8 (not 2). Part 2: B: 6 → 48 ÷ 6 × 2 → DM left to right: 8 × 2 = 16 (the slip: 48 ÷ 12 = 4, '× first'). Part 3: inner (8 − 3) = 5; package lanes: 5 × 4 = 20, + 1 = 21; outside: 2 × 21 = 42.",
        solution: [
          "The partner traps: 20 − 6 + 4 — wrong route: 'addition first' (20 − 10 = 10), a level-error: + and − are EQUALS. Right: the AS lane left to right — 14 + 4 = 18. 12 ÷ 3 × 2 — wrong route: 'multiplication first' (12 ÷ 6 = 2). Right: the DM lane left to right — 4 × 2 = 8. Sentence: 'partners are equals; the reading direction settles ties.'",
          "The staircase: 48 ÷ (3 + 3) × 2 → Level B: (3 + 3) = 6 → rewrite: 48 ÷ 6 × 2 → Level DM, left to right: 48 ÷ 6 = 8, then 8 × 2 = 16 → rewrite: 16. Done — one number standing. The lane-slip's wrong answer: 4 ('the × first': 6 × 2 = 12, then 48 ÷ 12 = 4) — the bracket RESET the lane, and the reading direction still rules it: 16.",
          "The unwrapping: 2 × ((8 − 3) × 4 + 1) → innermost package: (8 − 3) = 5 → rewrite: 2 × (5 × 4 + 1) → the package's own lanes: DM: 5 × 4 = 20; AS: 20 + 1 = 21 → rewrite: 2 × 21 → the outside: 42. Three rewrites, three layers, the meaning said as each opened — the nest unwrapped calm.",
        ],
      },
    },
  ],

  terminology: [
    ["Expression", "A chain of numbers and operations whose value the law determines: 3 + 4 × 2 — one line, one value (11), by the agreement."],
    ["BODMAS", "The law: Brackets, Orders, Division and Multiplication, Addition and Subtraction — four levels, each resolved before the next."],
    ["Levels (lanes)", "The law's four storeys: brackets (the override), orders (powers), the × ÷ partners, the + − partners — the binding follows the building."],
    ["Binding tightness", "How strongly an operation gathers its neighbours: × binds tighter than + (it is built from it); powers tighter again; brackets tightest."],
    ["Partner rule", "÷ and × are EQUALS on one lane; + and − on another — worked left to right. 'Equals, not rivals.'"],
    ["Reading direction", "The tie-breaker within a lane: left to right, the way the expression is read."],
    ["Brackets (the override)", "The writer's package: whatever sits inside computes first, outranking every default — (3 + 4) × 2 = 14 against the law's 11."],
    ["Nested packages", "Brackets inside brackets, opened innermost first: 2 × ((8 − 3) × 4 + 1) = 42, one layer per line."],
    ["Staircase", "The working discipline: resolve ONE lane fully, rewrite the whole expression, repeat — every line complete, every error findable."],
    ["Lane-scan", "The reading habit: say the levels present BEFORE computing — 'brackets: one package; DM: a pair; AS: the ground.'"],
    ["Orders (in the law)", "Powers — the second level: 2² resolves before × and ÷, after brackets: 3 + 2² × 4 = 19."],
    ["Bracket-power trap", "The 81-point package: 3 + 2² × 4 = 19, but (3 + 2)² × 4 = 100 — the bracket promotes the addition above the power."],
    ["Missing-bracket trap", "The unbracketed 'then': 3.50 + 2.25 + 1.25 × 6 = 13.25 (the law, honestly) against (sum) × 6 = 42.00 (the story) — 28.75 rides on the package."],
    ["Lane-slip trap", "After a bracket, the lane still reads left to right: 48 ÷ (3 + 3) × 2 = 16, not 4 — the bracket resets the lane, not the direction."],
    ["Story-to-symbols", "The translation: every 'then' in a story becomes a bracket; every package read back as a step — the chapter's two-way craft."],
    ["One-line chain", "The module's named-line chains, compressed: 144 × 0.85 − 96 = 26.40 — the law guarantees the line means what the lines meant."],
  ],

};
