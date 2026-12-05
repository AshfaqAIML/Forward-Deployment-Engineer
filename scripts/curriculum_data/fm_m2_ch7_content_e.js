// Course 2 (fm) — Module 2 Chapter 7 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the levels, the traps, the translations — tested from scanning to walking to writing your own one-line chains. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Compute 3 + 4 × 2 both ways, and say which the law gives — and the one-sentence reason × outranks +.", hint: "Left to right: (3 + 4) × 2 = 14. The law: 3 + (4 × 2) = 11. Reason: × is BUILT from + (repeated addition) — the built operation binds tighter: 'the binding follows the building.'" },
      { q: "B2. Defuse both partner traps: 20 − 6 + 4 and 12 ÷ 3 × 2 — wrong routes named, right roads shown.", hint: "20 − 6 + 4: wrong '20 − 10 = 10'; right: 14 + 4 = 18 (AS equals, left to right). 12 ÷ 3 × 2: wrong '12 ÷ 6 = 2'; right: 4 × 2 = 8 (DM equals, left to right)." },
      { q: "B3. Bracket the stories: 'add 8 and 4, then times 3'; 'take 6 from 20, then halve'; 'double the sum of 12 and 5, then take 10 off.'", hint: "(8 + 4) × 3 = 36; (20 − 6) ÷ 2 = 7; (12 + 5) × 2 − 10 = 24 (the last 'then' needs no bracket — the AS lane runs last by law)." },
    ],
    intermediate: [
      { q: "I1. Walk the staircase, one lane per line: 30 − (4 + 2 × 3) — the package's own lanes first.", hint: "Inside the package: DM: 2 × 3 = 6; AS: 4 + 6 = 10 → rewrite: 30 − 10 → 20. Two lanes inside, one outside — three complete lines." },
      { q: "I2. Unwrap the nest, layers named: 2 × ((8 − 3) × 4 + 1) — then read the formula back into story steps.", hint: "Inner: 8 − 3 = 5 → 2 × (5 × 4 + 1) → package: 5 × 4 = 20; + 1 = 21 → 2 × 21 = 42. Story: 'the difference of 8 and 3 (5), times 4, plus 1 — all doubled: 42.'" },
      { q: "I3. The bracket-power pair: 3 + 2² × 4 and (3 + 2)² × 4 — staircases for both, and the sentence on what the bracket did.", hint: "3 + 2² × 4: orders: 2² = 4; DM: 4 × 4 = 16; AS: 19. (3 + 2)² × 4: bracket: 5; power: 25; × 4 = 100. The bracket promoted the addition above the power — 81 on the package." },
    ],
    challenging: [
      { q: "C1. Compress the module's chain into one line and evaluate by lanes: '144 rolls at 0.85; costs of 96; what remains?' — then the boundary's one-liner beside it (96 ÷ 0.85, 2 dp).", hint: "144 × 0.85 − 96 = 122.40 − 96 = 26.40 (DM, then AS). Boundary: 96 ÷ 0.85 = 112.94 (2 dp) — the 113th roll the first that pays. The arc's line: asked in Ch 3, computed in Ch 4, compressed here." },
      { q: "C2. The wage-plus-tax card: 6 hours at 12.50, 2 overtime at 18.75, bonus 10.00, then tax of 8% off the day — one nested expression, the staircase innermost out, the read-back in story steps.", hint: "((6 × 12.50) + (2 × 18.75) + 10.00) × (1 − 0.08) → packages: 75.00, 37.50, 10.00 → day: 122.50; keep-factor: 0.92 → 122.50 × 0.92 = 112.70. Read-back: 'the day: 122.50; the keep: 92%; the take-home: 112.70.'" },
      { q: "C3. Essay: the law as the notation system. Connect the building reason (each level built from the one below) to the partner rule (mirrors share levels), the bracket to the story's 'then,' and the machine's precedence to the agreement's universality; end with the chapter's sentence: 'the binding follows the building — and the line means exactly what the lines meant.'", hint: "× is repeated +, so tighter; ÷ is ×'s mirror, so equal to it (the partner rule derived, not memorised); brackets are the writer's override, the 'then' made visible; and every calculator, sheet and compiler runs the same lanes — a formula written anywhere computes everywhere. The sentence: the law's guarantee that compression loses nothing." },
    ],
  },

  revision: [
    "3 + 4 × 2 has two honest readings (14 and 11); the agreement picks 11 — shared notation needs shared rules, like shared roads.",
    "BODMAS: Brackets, Orders, Division and Multiplication, Addition and Subtraction — four levels, each resolved before the next.",
    "The binding follows the building: brackets are the writer's package; orders are repeated ×; × and ÷ are repeated + and its mirror; + and − are the ground. Each level is built from the one below, and binds tighter.",
    "The partner rule: ÷ and × are EQUALS on one lane; + and − on another — each worked LEFT TO RIGHT. 'Equals, not rivals.'",
    "The traps and their truths: 20 − 6 + 4 = 18 (not 10); 12 ÷ 3 × 2 = 8 (not 2); 48 ÷ 6 × 2 = 16; 100 − 20 − 5 = 75.",
    "Brackets override every level: (3 + 4) × 2 = 14 against the law's 11 — the writer's stage directions outrank the system's defaults.",
    "Nested packages open innermost first — the only executable order: 2 × ((8 − 3) × 4 + 1) = 2 × 21 = 42.",
    "The bracket-power pair: 3 + 2² × 4 = 19; (3 + 2)² × 4 = 100 — the bracket promotes the addition above the power, 81 on the package.",
    "The staircase: resolve ONE lane fully, rewrite the whole expression, repeat — every line complete, every error findable in its line.",
    "The lane-scan, spoken before computing: 'brackets? orders? the × ÷ lane? the + − lane?' — two seconds that hold for every expression.",
    "The missing-bracket trap: 3.50 + 2.25 + 1.25 × 6 = 13.25 (the law, honestly) against (sum) × 6 = 42.00 (the story) — 28.75 on the package.",
    "The lane-slip: after a bracket, the lane still reads left to right — 48 ÷ (3 + 3) × 2 = 16, not 4.",
    "The one-line chains: 144 × 0.85 − 96 = 26.40; (3.50 + 2.25 + 1.25) × 6 = 42.00 — the module's named lines, compressed.",
    "Story-to-symbols: every 'then' becomes a bracket; symbols-to-story: every package reads back as a step — the two-way craft.",
    "The machine runs the same lanes: the calculator's 11, the spreadsheet's cell, the compiler's precedence — 'the machine computes lines, not meanings.'",
    "The professional's three habits: bracket at the story level; the machine computes lines, not meanings; the estimate signs every result.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's formulas ARE this chapter at work — every dashboard tile a BODMAS expression, every model's revenue line a bracketed chain, and the classic report bug a missing bracket (the discount applied to one row instead of the section, compounding silently across thousands of rows). The staircase discipline is the code-review discipline (show every transformation), the lane-scan is the formula-review checklist (name the packages before approving the cell), and the estimate is the guard on every computed number that ships. 'The machine computes lines, not meanings' is the FDE's first law of spreadsheets.",
    "Programming: every language's precedence table is this law implemented (Python: the power operator before * and /, before + and −, parentheses overriding), and the compiler is the strictest BODMAS follower alive — it never reads intent. Code reviews routinely ask for 'parentheses for readability' even where the law would manage: the bracket-as-documentation habit, at professional scale. The off-by-precedence bug (a % b * c parsed as a % (b * c)) is the partner trap, compiled — and the fix is the same: name the lane, bracket the meaning.",
    "Data work: every metric is an expression — growth = (this − last) / last × 100, a BODMAS chain where a missing bracket turns the growth rate into nonsense. The analyst's SQL and spreadsheet formulas run these lanes millions of times a day, and the estimate-first habit is the publication gate ('this column should total about 40k; the formula says 400k — a lane has slipped'). The two-way translation is the analyst's daily reading: a stakeholder's story ('last month minus this month, as a share of last') becomes a formula, and the formula is read back before it ships.",
    "AI: the models are built from nested expressions — layers compute weighted sums passed through functions, and the training loss is a BODMAS chain of squares, sums and means (the mean-of-squares bracket matters: mean(x²) ≠ (mean x)², a bracket-power trap at the heart of statistics). The engineer who mis-brackets a loss function trains the wrong thing at full speed; the engineer who estimates first ('the loss should start near 2.0') catches it at step one.",
    "Your next step in this module: Chapter 8 — Estimation and Mental Mathematics, the capstone. Every head-road the module has built (landmarks, compensation, chunking, the doubling chains, the rebuild roads for tables) comes together as a SYSTEM: the estimate-before-compute discipline, the rounding craft, and the mental arithmetic that makes the stall's everyday numbers a glance — the module's craft, at speed.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "Both ways: left to right — (3 + 4) × 2 = 7 × 2 = 14. By the law — 3 + (4 × 2) = 3 + 8 = 11. The law gives 11.",
        "The reason × outranks +: multiplication is BUILT from addition (6 × 24 is six 24s joined — repeated addition), and the built operation binds tighter than its material: 'the binding follows the building.' The rule is structure, not preference — which is why every calculator on earth agrees.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "20 − 6 + 4 — wrong route: 'addition first' (20 − 10 = 10), a level-error: + and − are EQUALS. Right road: the AS lane left to right — 20 − 6 = 14, then 14 + 4 = 18.",
        "12 ÷ 3 × 2 — wrong route: 'multiplication first' (12 ÷ 6 = 2). Right road: the DM lane left to right — 12 ÷ 3 = 4, then 4 × 2 = 8. The sentence on both: 'partners are equals; the reading direction settles ties.'",
      ],
    },
    {
      ref: "B3",
      answer: [
        "'Add 8 and 4, then times 3' → (8 + 4) × 3 = 12 × 3 = 36 — the sum packaged, the repeat outside.",
        "'Take 6 from 20, then halve' → (20 − 6) ÷ 2 = 14 ÷ 2 = 7 — the removal packaged, the share outside.",
        "'Double the sum of 12 and 5, then take 10 off' → (12 + 5) × 2 − 10 = 34 − 10 = 24 — the sum packaged for the doubling; the final 'take off' needs no bracket (the AS lane runs last by law). Three 'then's, three packages, three first-time-right lines.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The staircase, package-first: the package's own lanes — Level DM: 2 × 3 = 6; Level AS: 4 + 6 = 10 → rewrite: 30 − 10.",
        "Level AS (outside): 30 − 10 = 20. Three complete lines (the package's two, the outside's one), each checkable — and the answer: 20.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The unwrapping: innermost package: (8 − 3) = 5 → rewrite: 2 × (5 × 4 + 1). The remaining package's lanes: DM: 5 × 4 = 20; AS: 20 + 1 = 21 → rewrite: 2 × 21. The outside: 42.",
        "The read-back, story steps: 'the difference of 8 and 3 — five; times 4 — twenty; plus 1 — twenty-one; all doubled — forty-two.' Each bracket a step, each step said: the formula translated back into its story, complete.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "3 + 2² × 4: Level O (orders): 2² = 4 → rewrite: 3 + 4 × 4. Level DM: 4 × 4 = 16 → rewrite: 3 + 16. Level AS: 19.",
        "(3 + 2)² × 4: Level B: 3 + 2 = 5 → rewrite: 5² × 4. Level O: 25 → rewrite: 25 × 4. Level DM: 100.",
        "The sentence: the bracket promoted the addition above the power — the same digits, 19 vs 100, with 81 riding entirely on the package's presence. The bracket outranks every level, always.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The compression: '144 at 0.85; costs 96 removed' → 144 × 0.85 − 96. By lanes: DM — 144 × 0.85 = 122.40; AS — 122.40 − 96 = 26.40. One line, the story's two steps, the law holding the order.",
        "The boundary beside it: 96 ÷ 0.85 = 112.94 (to 2 dp) — the break-even count, the 113th roll the first that pays (113 × 0.85 = 96.05 passes; 112 × 0.85 = 95.20 does not).",
        "The arc's line: the break-even was asked in Chapter 3 (the product), computed in Chapter 4 (the share), and compressed here into one expression — 144 × 0.85 − 96 = 26.40, the module's arc in a single line the trainee can write on a price card.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The expression: ((6 × 12.50) + (2 × 18.75) + 10.00) × (1 − 0.08) — the day as the package inside the tax's package.",
        "The staircase, innermost out: the inner packages — 6 × 12.50 = 75.00; 2 × 18.75 = 37.50 → rewrite: (75.00 + 37.50 + 10.00) × (1 − 0.08). The day package: 122.50; the keep-factor package: 0.92 → rewrite: 122.50 × 0.92. The DM lane: 112.70.",
        "The read-back, story steps: 'the day: three packages joined — 122.50' / 'the keep-factor: one whole minus the 8% tax — 0.92' / 'the take-home: 112.70.' (Estimate as guard: 'about 120, less 8%: about 110' — 112.70 lands inside.) The formula, the staircase, the story: the chapter's craft complete on one card.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The building reason: each level is constructed from the one below it — powers are repeated multiplication; multiplication is repeated addition — and the constructed operation binds tighter than its material. The law is not a convention of convenience but a record of the number system's own construction, which is why it needed no legislation to spread: every mathematics on earth grew the same building.",
        "The partner rule, derived: ÷ is ×'s inverse and − is +'s inverse (the module's mirrors — Chapters 2 and 4), and mirrors share the binding of what they mirror. So each inverse joins its original on one level, and the only ordering left within the level is the reading direction. The rule most beginners memorise ('DM, then AS, left to right') is two derivations away from the building — and the learner who can derive it cannot lose it.",
        "The bracket is the writer's one freedom inside the system's order: the story's 'then' made visible — (a + b + c) × n says what no unbracketed line can, and the missing bracket is worth exactly the story's meaning (the clerk's 28.75). And the machine's precedence is the agreement's universality, enforced: the calculator, the spreadsheet and the compiler all run these lanes, identically, because the law followed the building before any of them was built — a formula written anywhere computes everywhere.",
        "The sentence, and the chapter's guarantee: 'the binding follows the building — and the line means exactly what the lines meant.' The named-line chains (external, auditable, step by step) and the one-line expressions (compressed, portable, universal) are two forms of one content, and the law is the proof of their equivalence. The module's operations are now a notation system — and the capstone chapter turns to speed.",
      ],
    },
  ],

};
