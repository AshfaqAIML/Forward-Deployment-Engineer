// Course 3 (al) — Module 1 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (the plus-separated chunks; counting terms).
// Arithmetic in scripts/al_m1_math_check.py (term counts, evaluations).

module.exports = {

  meta: {
    course: "Algebra: From Expressions to Quadratics",
    courseId: "Course 3 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Introduction to Algebra",
    chapter: "Terms in Algebra",
    coverTitle: "Terms in Algebra",
    coverMeta: [
      "Module 1 — Introduction to Algebra · Chapter 5 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 4's citizens — now grouped: the expression's ingredients, separated by the signs",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 3 · Algebra: From Expressions to Quadratics — Module 1, Chapter 5: Terms in algebra · FDE Academy",
    intro: {
      para: "The citizens (constant, coefficient, variable) live in GROUPS: a term is the chunk between the plus and minus signs — 45 + 3b has two terms (the standing 45; the scaling 3b); 45 + 3b − 2c has three. The term is the expression's INGREDIENT — the unit the course adds, subtracts and (in Module 2) simplifies by. This chapter teaches the term-counting craft (the signs BELONG to the term that follows: 45 + 3b − 2c is 'forty-five, plus three-b, minus two-c'), the inside-of-a-term view (each term is a mini-anatomy: coefficient, variable, or a constant alone), and the term as the working unit of thought — the ledger's line-items, read and built.",
      para2: "The stall's noon-count is the chapter's specimen: the float (45) plus the bun-takings (3b) minus the til-cheque (2c)... no — the honest specimen: the day's net = 45 + 3b − 12 (the float, plus the bags, minus the paid delivery): three terms, three line-items, the ledger's own shape. The chapter's quiet thesis: expressions are LEDGERS in miniature — each term a line, each sign a direction (plus: gained; minus: owed), and reading an expression is reading a tiny account.",
      para3: "Three lessons carry the chapter. Lesson 1 defines the term and counts them (the sign-belonging rule, the single-term case). Lesson 2 opens the term's inside (the mini-anatomy; the like-and-unlike preview; the constant-term). Lesson 3 works the term (the ledger-read, the building-craft, and the order-freedom — 45 + 3b = 3b + 45, evaluated both ways).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the expression's ingredients — term, line-item, sign-belonging, constant-term, like-terms (previewed) — is the language Module 2's simplification runs on.",
    workedIntro: "The worked examples run the ledger-read at full depth: the day's net counted term by term; the noon-count built from ingredients; and the order-freedom checked by evaluation — both orders, one value.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Define a term: the chunk between the plus and minus signs — the expression's ingredient.",
    "Count the terms: 45 + 3b has 2; 45 + 3b − 2c has 3; 24c has 1.",
    "Apply the sign-belonging rule: the − belongs to the term that follows (−2c is the 'minus two-c' term).",
    "Dissect a term's inside: coefficient × variable (3b), or a constant alone (45), or a bare variable (c = 1c).",
    "Recognise the constant term: the number standing with no letter (45) — the expression's floor.",
    "Preview like and unlike: 3b and 2b are siblings (same letter); 3b and 45 are different kinds (Module 2's craft).",
    "Read an expression as a ledger: each term a line-item, each sign a direction (plus: gained; minus: owed).",
    "Build an expression from terms: the noon-count from its line-items (the float, the bags, the paid delivery).",
    "State the order-freedom: 45 + 3b = 3b + 45 (addition's commutativity, evaluated both ways).",
    "Evaluate 45 + 3b − 12 at b = 12: 69 — the ledger computing.",
  ],

  familiar: {
    paras: [
      "The ledger's miniature, discovered on the wall. Ben copies the day's net onto the slate — 45 + 3b − 12 — and Amara reads it like her ledger: 'the float forty-five (a line-item, standing), PLUS the bags' takings (three pounds a bag), MINUS the paid delivery (twelve). Three TERMS — three line-items, three directions.' Ben sees it: the expression is his ledger in miniature — each term a line, each sign a direction (plus: gained; minus: owed), the whole a tiny account. 'And the signs,' Amara adds, 'belong to the term that FOLLOWS: the minus is the delivery's own — −12 travels with the 12.' The sign-belonging rule, met where it lives.",
      "The counting drill makes the eye quick. 45 + 3b: two terms. 24c: one term (a single ingredient — the whole expression is one line). 45 + 3b − 2c + 7: four terms (the float; the bags; the paid crates — minus; the loose seven — plus). Ben counts them like ledger-lines and Amara checks: 'the plus and minus SIGNS separate the terms — they are the ledger's ruling-lines. Everything between two signs is one ingredient.' The term-count is the expression's first read — before any dissecting or computing, count the lines.",
      "And the order-freedom closes the morning: Ben asks whether the terms' ORDER matters ('the ledger's lines could be in any order...?') — and Amara proves it by evaluation: 45 + 3b at b = 12 is 81; 3b + 45 is 36 + 45 = 81. Same value, two orders. 'Addition does not care which line comes first,' she says, '— Course 2's order-does-not-matter, now for terms. The LEDGER keeps its order for reading; the ARITHMETIC keeps its freedom for computing.' The term, fully met: ingredient, line-item, and a citizen of addition's freedom.",
    ],
    transition: "We begin with the definition: the chunk between the signs, and the counting craft.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The term: the chunk between the signs",
      paras: [
        "This lesson defines the expression's ingredient. The TERM is the chunk between the plus and minus signs; the signs BELONG to the term that follows; the counting is the expression's first read; and the single-term case (24c) is met — the whole expression as one line.",
      ],
      concepts: [
        {
          term: "The term defined — the expression's ingredient",
          what: "A TERM is the chunk between the plus and minus signs — the expression's ingredient, the unit the course adds and subtracts by. 45 + 3b: two terms (45; 3b). 45 + 3b − 2c: three terms. 24c: one term. The term's analogy: the ledger's LINE-ITEM — each term one entry, each sign the entry's direction (plus: gained; minus: owed). The term is also the unit of future work: Module 2's simplification acts on WHOLE terms (3b + 2b = 5b — the terms joined), never on half-terms. The definition's discipline: the term is separated by the SIGNS — not by the multiplication within it (3b is one term: the 3 and b are glued by multiplication; the + and − are the separators).",
          why: "Because the term is the bridge between Chapter 4's citizens and Module 2's operations: the citizens (constant, coefficient, variable) live INSIDE terms, and the operations (adding, simplifying) act BETWEEN terms — the term is the middle unit where reading becomes working. The ledger-analogy also gives the term its meaning: the beginner who sees expressions as ledgers (line-items with directions) reads them naturally — the abstract chunk becomes a familiar entry.",
          where: "Every expression's structure; the ledger-analogy of the working world; Module 2's simplification (the term, the unit).",
          connects: "Chapter 4's citizens (the term's tenants); the sign-belonging rule (next concept); Module 2's simplification (the term, worked).",
          how: "Count and name: 45 + 3b ('two terms: the standing 45; the scaling 3b'), 24c ('one term — the whole expression is one line'), 45 + 3b − 12 ('three terms: the float; the bags; the paid delivery'). The ledger-read said on each: 'line-items with directions.'",
        },
        {
          term: "The sign-belonging rule — the minus travels with its term",
          what: "The signs BELONG to the term that follows: 45 + 3b − 2c is 'forty-five, PLUS three-b, MINUS two-c' — the minus is the 2c's own (the paid crates' direction), not a command hanging in the air. The rule's working form: read the expression as a list of SIGNED terms — (+45), (+3b), (−2c) — each term carrying its direction. The rule's test: bracket each term with its sign — (+45) + (+3b) + (−2c) — and the structure is unambiguous. The rule's importance: it is what makes Module 2's subtraction clean (subtracting an expression = subtracting EACH signed term) and what keeps the ledger-read honest (the delivery's minus belongs to the delivery).",
          why: "Because the sign-belonging rule prevents the classic misread ('− 2c: the minus is an instruction to subtract later' — no: the minus is the TERM'S OWN direction, travelling with it always). The bracketed view ((+45) + (+3b) + (−2c)) makes every expression a sum of signed ingredients — the form Module 2's adding and subtracting run on — and the ledger-read depends on it (the delivery's cost is the delivery's OWN line: minus, forever). The rule is small; its reach is the whole of Module 2.",
          where: "Every multi-term expression; Module 2's expression-arithmetic (the signed terms, added and subtracted); every ledger-read.",
          connects: "The term (the sign's carrier); Module 2's subtraction (the signed terms, flipped); the ledger-read (the directions, kept).",
          how: "Bracket two expressions, signs travelling: 45 + 3b − 2c → (+45) + (+3b) + (−2c) ('forty-five, plus three-b, minus two-c — the delivery's minus belongs to the delivery'). 7 − x + 2y → (+7) + (−x) + (+2y). The rule, made visible by the brackets.",
        },
        {
          term: "Counting terms — the expression's first read",
          what: "The counting craft: the expression's first read is its term-count. 45 + 3b: two. 24c: one. 45 + 3b − 2c + 7: four. The counting's discipline: scan for the SEPARATOR SIGNS (+ and − between chunks — not the multiplication inside), then count the chunks. The count's uses: the complexity-gauge (one-term expressions are Module 2's monomials; four terms are the working ledger's shape); the simplification's scope (Module 2 acts term-pair-wise); and the READ's rhythm (the expression read as its term-list: 'forty-five; plus three-b; minus two-c; plus seven').",
          why: "Because the term-count is the eye-training that precedes all working: the beginner who counts terms first meets the expression as STRUCTURE (lines, not a letter-soup), and every later craft (dissecting, simplifying, evaluating) runs faster on structured sight. The complexity-gauge also sets expectations honestly: one-term expressions (24c) behave differently from four-term ones (45 + 3b − 2c + 7) — and knowing the count is knowing which tools apply. The count is the expression's vital sign.",
          where: "Every expression met; the complexity-gauging of the course; Module 2's monomials-vs-polynomials (the count, formalised).",
          connects: "The term (the counted unit); Module 2 Chapter 2's monomials-binomials-trinomials (the counts, named); the read's rhythm (the term-list).",
          how: "Count five expressions, rhythms spoken: 24c (one: 'a single line'); 45 + 3b (two: 'the float; the bags'); 45 + 3b − 12 (three: 'float; bags; delivery'); 45 + 3b − 2c + 7 (four: 'float; bags; paid crates; loose'); 3b + 2b (two: 'the siblings — Module 2 will join them'). The eye, trained.",
        },
        {
          term: "The single-term case — the whole expression as one line",
          what: "The single-term expression: 24c — the whole expression IS one term (one ingredient, no separators). Its special status: it is the module-monomial (Module 2's name for one-term expressions), the simplest shape algebra writes, and the recipe at its most compact (input crates, output rolls — one line). The single-term's anatomy (Chapter 4's citizens, cohabiting): the coefficient 24 attached to the variable c — no standing constant, no separator. The single-term's behaviour: it varies smoothly with its letter (no floor, no offset — c = 0 gives 0: the pure scaling). The contrast: multi-term expressions have floors and offsets (45 + 3b at b = 0 is 45) — the single term has neither.",
          why: "Because the single-term case is the baseline every multi-term expression is measured against: the beginner meets 24c as 'the whole thing' and 45 + 3b as 'the thing plus a floor' — and the difference (the standing constant's floor) is Chapter 4's citizenship, seen through the term-lens. The monomial-name preview also organises Module 2's classification (one term: monomial; two: binomial; three: trinomial — the counts, becoming names). And the pure-scaling behaviour (no floor) is the single term's signature: 24c at c = 0 is 0, always.",
          where: "Every per-unit rule (24c, 3b, 12n); Module 2's monomials (the name); the pure-scaling models of science and business.",
          connects: "The count (the one-term case); Chapter 4's citizens (cohabiting); Module 2's monomial (the name, arriving).",
          how: "Compare the shapes: 24c at c = 0 → 0 ('pure scaling — no floor: the signature of the single term'); 45 + 3b at b = 0 → 45 ('the floor: the standing constant's work'). One line versus two: the single term's honesty (no base, no offset) and the multi-term's richness (the floor, the offsets) — the shapes, felt.",
        },
      ],
      figure: {
        file: "al_m1_ch5_fig1_terms.png",
        caption: "Figure 1.13 — The term: the expression's ingredient — 45 + 3b − 2c read as the ledger (three line-items: the float; plus the bags; minus the paid crates — the signs belonging to the terms that follow); the bracketed view ((+45) + (+3b) + (−2c)); the counting craft (five expressions, term-counts spoken); and the single-term case (24c — pure scaling, no floor: c = 0 gives 0).",
        reading: [
          "Reading the picture: the left panel is the ledger-read — 45 + 3b − 2c drawn as a three-line ledger (the float: +45; the bags: +3b; the delivery: −2c — each line-item with its direction), and the sign-belonging rule printed ('the minus belongs to the term that follows').",
          "Read the centre panel as the brackets: the same expression bracketed ((+45) + (+3b) + (−2c)) — every term carrying its signed clothing — with the counting beneath (five expressions, their counts: 1, 2, 3, 4, 2 — 'the expression's first read').",
          "Use the right panel as the single-term case: 24c alone on its line ('one term: the monomial-to-be'), its pure-scaling behaviour shown (c = 0 → 0; c = 4 → 96 — no floor, no offset), against 45 + 3b's floor (b = 0 → 45). The shapes, contrasted.",
        ],
      },
      exercise: {
        title: "Exercise — Count, bracket, compare",
        task: "Part one: count the terms in five expressions (24c; 45 + 3b; 45 + 3b − 12; 45 + 3b − 2c + 7; 3b + 2b) — rhythms spoken. Part two: bracket two expressions with travelling signs and read each as a ledger. Part three: the single-term contrast — evaluate 24c and 45 + 3b at the variable-zero, and state the shape-difference.",
        hint: "Part one: 1, 2, 3, 4, 2. Part two: 45 + 3b − 2c → (+45) + (+3b) + (−2c); 7 − x + 2y → (+7) + (−x) + (+2y). Part three: 24 × 0 = 0 (pure scaling — no floor); 45 + 3 × 0 = 45 (the floor — the standing constant). One line versus two: the shapes.",
        solution: [
          "The counts: 24c — ONE (a single line: the monomial-to-be). 45 + 3b — TWO (the float; the bags). 45 + 3b − 12 — THREE (float; bags; the paid delivery). 45 + 3b − 2c + 7 — FOUR (float; bags; paid crates; loose seven). 3b + 2b — TWO (the siblings — same letter: Module 2 will join them). The expression's first read, five times.",
          "The brackets: (+45) + (+3b) + (−2c) — read: 'forty-five, plus three-b, minus two-c' (the delivery's minus belongs to the delivery). (+7) + (−x) + (+2y) — read: 'seven, minus x, plus two-y'. The signed terms, the ledger's lines — the structure unambiguous.",
          "The contrast: 24c at c = 0 → 24 × 0 = 0 — PURE SCALING (no floor: the single term has no base; when the input is zero, the output is zero). 45 + 3b at b = 0 → 45 — THE FLOOR (the standing constant's work: the till at rest reads the float). The shape-difference: one term scales purely; two terms add a floor. The ledger with and without its fixed line.",
        ],
      },
    },
  ],

};
