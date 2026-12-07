// Course 3 (al) — Module 1 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the terms, the houses, the ledger — tested from counting to building to bounding. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Count the terms: 24c; 45 + 3b; 45 + 3b − 12; 45 + 3b − 2c + 7; 3b + 2b.", hint: "1 (a single line); 2 (the float; the bags); 3 (float; bags; delivery); 4 (float; bags; paid crates; loose); 2 (the siblings)." },
      { q: "B2. Bracket with travelling signs and read as a ledger: 7 − x + 2y; 45 + 3b − 2c.", hint: "(+7) + (−x) + (+2y) — 'seven, minus x, plus two-y'; (+45) + (+3b) + (−2c) — 'the float, plus the bags, minus the paid crates.' The minus travels with its term." },
      { q: "B3. The single-term contrast: evaluate 24c and 45 + 3b at the variable-zero, and state the shape-difference.", hint: "24 × 0 = 0 (pure scaling — no floor: the single term's signature); 45 + 3 × 0 = 45 (the floor — the standing constant's work). One line scales purely; two terms add a base." },
    ],
    intermediate: [
      { q: "I1. The ledger-evaluation: 45 + 3b − 12 at b = 12 — line by line, then the whole-expression check.", hint: "Lines: +45 (the float); +3 × 12 = +36 (the bags); −12 (the delivery). Sum: 69. Whole-read: 45 + 36 − 12 = 69 ✓ — two paths, one balance." },
      { q: "I2. The sibling-sort: 3b + 2b + 45 and 2c + 3b + c — siblings, strangers, floors; the joining deferred.", hint: "3b + 2b: siblings (same b — joinable in M2); 45: unlike (the floor). 2c + c: siblings; 3b: the stranger (different letter). The test: 'same letter-part?'" },
      { q: "I3. Build from the story: 'the week's cost: the rail-pass 30; the coffees at four pounds each; the lunch deal saves 8.' Assemble the expression and read it back.", hint: "Terms: +30; +4c (c: the coffees); −8 (the saving — owed backwards... the honest direction: the saving REDUCES the cost, so −8). Expression: 30 + 4c − 8. Read-back: 'the rail-pass thirty, plus four pounds for every coffee c, minus eight' — the story retold." },
    ],
    challenging: [
      { q: "C1. The full read: 45 + 3b − 2c + 7 — the term-list (count, each term's kind, citizenry, direction), the sort (siblings, floors, strangers), and the ledger-heard — written back from the list as the lossless test.", hint: "Four terms: (+45) constant alone (the floor); (+3b) coefficient 3 × variable b; (−2c) minus, coefficient 2 × variable c; (+7) constant alone (the loose). Sort: no siblings; two floors (45, 7); one paid scaling (−2c). Heard: 'the float, plus the bags, minus the paid crates, plus the loose seven' — written back: 45 + 3b − 2c + 7 ✓." },
      { q: "C2. The freedom, bounded: prove 45 + 3b = 3b + 45 at b = 20 by evaluation; then show the limit with 45 − 3b vs 3b − 45 at b = 20; then state what Module 2's simplification will use the freedom FOR.", hint: "Freedom: 45 + 60 = 105; 60 + 45 = 105 ✓ (both orders, one value). Limit: 45 − 60 = −15; 60 − 45 = +15 — NOT free (the direction is the meaning). M2's use: reorder to bring siblings adjacent (3b + 45 + 2b → 3b + 2b + 45 → 5b + 45) — the reordering runs on plus-joined terms only." },
      { q: "C3. Essay: the expression as a ledger. Argue the chapter's thesis — that every multi-term expression is a tiny account (each term a line-item, each sign a direction) — using the day's net (45 + 3b − 12) as the specimen; connect the term-count, the sign-belonging, the sibling-sort and the order-freedom into one reading protocol; and close with the course's shape: why the term is the unit of thought, and what Module 2 will do with the siblings.", hint: "The ledger: the day's net as three lines (the float +45; the bags +3b; the delivery −12) — signs travelling, lines signed. The protocol: count (the lines), dissect (the citizens in each house), sort (the siblings by letter-part), hear (the ledger), build (the line-items), reorder (the freedom, addition-only). The unit: every later craft is term-shaped — M2 joins the siblings (5b + 45), M3 moves terms across the balance, M7 lists them with powers. The sight: the expression as its ingredients — the course's currency." },
    ],
  },

  revision: [
    "A term: the chunk between the plus and minus signs — the expression's ingredient (45 + 3b: two terms; 24c: one).",
    "The sign-belonging rule: the signs belong to the term that follows — 45 + 3b − 2c is (+45) + (+3b) + (−2c); the minus travels with the 2c.",
    "The term-count is the expression's first read: the complexity-gauge and the read's rhythm.",
    "Only + and − separate terms; multiplication glues — 3b is ONE term (the coefficient and its variable, glued).",
    "The single-term case: 24c — pure scaling, no floor (c = 0 → 0); Module 2's monomial, met as a shape.",
    "The multi-term floor: 45 + 3b at b = 0 → 45 — the standing constant's work; the shape-difference, felt.",
    "The mini-anatomy: each term is coefficient × variable (3b), a constant alone (45), or a bare variable (c = 1c).",
    "Like terms (preview): the siblings — same letter-part (3b, 2b) — joinable in Module 2; named here, the joining deferred.",
    "Unlike terms (preview): the strangers — different letter-parts (3b, 2c) or kinds (3b, 45) — never merged: 3b + 45 stays.",
    "The sibling-test: 'same letter-part?' — the sort's one question.",
    "The constant term: the floor's house — never varies, travels unchanged through Module 2's simplifications.",
    "The ledger-evaluation: line by line, signed, then summed — checked against the whole-expression read (two paths, one balance).",
    "The building-craft: one line-item per story-sentence; the signs from the directions; the read-back check (the story retold).",
    "The order-freedom: addition commutes — 45 + 3b = 3b + 45 (proved by evaluation); subtraction does NOT (45 − 12 ≠ 12 − 45).",
    "The term-list read: count → dissect each → sort the siblings → hear the ledger — lossless (the expression written back).",
    "The term is the course's unit of thought: count · dissect · sort · hear · build · reorder — Module 2's simplification runs on it.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the term is the FDE's line-item — every cost model, capacity plan and billing expression is a term-list (the base fee: a constant term; the per-GB rate: a scaling term; the credits: a minus term), and the ledger-evaluation is the bill's line-by-line check (each term computed, signed, summed — the whole-total agreeing). The sign-belonging rule is the credit's own (a discount travels with its minus — never orphaned), the sibling-sort is the aggregation's grouping (same-dimension terms join; cross-dimension never), and the order-freedom is the query-plan's reordering (plus-joined terms, freely rearranged; the minus-direction sacred).",
    "Programming: the expression's AST (abstract syntax tree) is the term-list, compiled — each term a node, each operator the separator — and the compiler's constant-folding is the sibling-join at build time (2 + 3 folded to 5 before the program runs). The sign-belonging rule is the unary-minus's binding (−x is a term whose sign travels), the order-freedom is the optimiser's commutativity analysis (plus-terms reordered; the minus-direction preserved), and the ledger-evaluation is the interpreter's step-through: line by line, signed, summed.",
    "Data work: every metric formula is a term-list (revenue = base + upsells − refunds: the constant floor, the scaling term, the minus term) — and the analyst's first read is the term-count ('how many ingredients am I aggregating?'). The sibling-sort is the GROUP BY's logic (same-dimension terms summed; cross-dimension kept as separate columns), the ledger-evaluation is the invoice reconciliation (line by line, the totals agreeing), and the order-freedom is the SUM's commutativity (the rows in any order; the minus-rows signed).",
    "AI: the loss-function is a term-list — each term one ingredient of the error (the data-term, the regularisation-term with its minus or plus, the constant floor) — and the training balances the terms' pulls (the siblings summed; the strangers weighted). The sign-belonging is the gradient's direction (each term's contribution signed), the term-count is the architecture's complexity-gauge, and the order-freedom is the summation's parallelism (the terms in any order, the minus-terms signed — the ledger, at planetary scale).",
    "Your next step in this module: Chapter 6 — Writing Simple Algebraic Expressions, the module's closing chapter. The writing-craft systematised: the stall's phrases to symbols (the verbs' dictionary: per, more than, of, half), the order-care ('5 less than c' is c − 5, never 5 − c), the substitution check, and the planner's wall — five expressions, written, checked, pinned.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "24c — ONE term (a single line: the whole expression is one ingredient — the monomial-to-be). 45 + 3b — TWO (the float; the bags). 45 + 3b − 12 — THREE (float; bags; the paid delivery).",
        "45 + 3b − 2c + 7 — FOUR (float; bags; paid crates; loose seven). 3b + 2b — TWO (the siblings: same letter-part — Module 2 will join them). The counts: 1, 2, 3, 4, 2 — the expression's first read, five times.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "7 − x + 2y → (+7) + (−x) + (+2y) — read: 'seven, minus x, plus two-y' (the minus belongs to the x-term; it travels with it always).",
        "45 + 3b − 2c → (+45) + (+3b) + (−2c) — read: 'the float forty-five, plus three-b, minus two-c' (the delivery's minus is the delivery's own). The bracketed view: every term carrying its signed clothing — the structure Module 2's arithmetic runs on.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "24c at c = 0 → 24 × 0 = 0 — PURE SCALING: the single term has no floor, no offset; when the input is zero, the output is zero, always.",
        "45 + 3b at b = 0 → 45 — THE FLOOR: the standing constant's work (the till at rest reads the float). The shape-difference: one term scales purely; two terms add a base — the ledger with and without its fixed line.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The lines: (+45) — the float, standing; (+36) — the bags at b = 12 (3 × 12); (−12) — the paid delivery, its own minus.",
        "The sum: 45 + 36 − 12 = 69 — the day's net, line by line. The whole-expression check: 45 + 3 × 12 − 12 = 69 ✓ — two paths (term-wise and direct), one balance: the ledger-read, verified.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "3b + 2b + 45 — SIBLINGS: 3b and 2b (same letter-part b; joinable in Module 2 — today, named only). UNLIKE: 45 (a constant-term — the floor never merges with the bags).",
        "2c + 3b + c — SIBLINGS: 2c and c (same letter-part c). UNLIKE: 3b (the stranger — a different letter). The sibling-test applied each time ('same letter-part?'), the joining deferred: the eye trained, the craft not yet run.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The sentences as line-items: 'the rail-pass 30' → +30; 'the coffees at four pounds each' → +4c (c: the coffees, margin-noted); 'the lunch deal saves 8' → −8 (the saving reduces the cost: the minus is the deal's own).",
        "The assembly: 30 + 4c − 8 — three terms, three lines, the signs from the story. The read-back: 'the rail-pass thirty, plus four pounds for every coffee c, minus eight' — the story retold: the build is lossless (and Chapter 6's craft, tasted).",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The term-list: FOUR terms — (+45): a constant alone (the floor; never varies); (+3b): coefficient 3 × variable b (the priced bags); (−2c): MINUS with coefficient 2 × variable c (the paid crates — the sign travels); (+7): a constant alone (the loose seven).",
        "The sort: no siblings (no two terms share a letter-part); two floors (45 and 7 — the constant-terms); one paid scaling (−2c). The ledger-heard: 'the float, plus the bags, minus the paid crates, plus the loose seven.'",
        "The lossless test: written back from the list — 45 + 3b − 2c + 7 ✓ — the read reconstructed the expression exactly: the structured sight, complete.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The freedom, proved: at b = 20 — 45 + 3 × 20 = 105 and 3 × 20 + 45 = 105: both orders, one value ✓ (addition's commutativity, term-scaled, verified).",
        "The limit, shown: 45 − 3 × 20 = −15 but 3 × 20 − 45 = +15 — NOT free: subtraction's direction is the meaning (the float minus the bags is a different story from the bags minus the float). The reordering permission belongs to addition only.",
        "Module 2's use: the reordering brings siblings adjacent — 3b + 45 + 2b, reordered (the freedom), becomes 3b + 2b + 45, and the joining (5b + 45) follows. The freedom is the simplification's permission, granted here and exercised there.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The ledger, argued: every multi-term expression is a tiny account. The day's net (45 + 3b − 12) is the specimen: three line-items — the float standing (+45), the bags' takings (+3b), the delivery owed (−12) — each sign travelling with its term (the bracketed view: (+45) + (+3b) + (−2c)), each line computable separately, the total the ledger's balance. Reading an expression IS reading an account: line-items with directions.",
        "The protocol, connected: the reading runs in six verbs — COUNT (the term-list's length: the first read), DISSECT (each term's mini-anatomy: the citizens housed), SORT (the siblings by letter-part; the floors named; the strangers kept apart), HEAR (the ledger's ingredient-list, lossless), BUILD (the line-items assembled from the story, the read-back checking), REORDER (the addition-freedom, proved and bounded — subtraction's direction sacred). One protocol, any expression: the structured sight.",
        "The unit, and the course's shape: the term is the unit of thought because every later craft is term-shaped — Module 2's simplification JOINS the siblings (3b + 2b → 5b, the floors travelling unchanged), Module 3's balance MOVES terms across the equals-sign (the signed terms, flipped), Module 7's polynomials LIST them with powers (the term-counts becoming names: monomial, binomial, trinomial). The learner whose sight is term-shaped reads the whole course as ledger-work — and the siblings' joining, previewed all chapter, is Module 2's first craft. The ingredients are counted; the joining is next.",
      ],
    },
  ],

};
