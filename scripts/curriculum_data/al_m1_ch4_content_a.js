// Course 3 (al) — Module 1 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (the fixed and the multiplied; the anatomy).
// Arithmetic in scripts/al_m1_math_check.py (anatomy evaluations).

module.exports = {

  meta: {
    course: "Algebra: From Expressions to Quadratics",
    courseId: "Course 3 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Introduction to Algebra",
    chapter: "Constants and Coefficients",
    coverTitle: "Constants and Coefficients",
    coverMeta: [
      "Module 1 — Introduction to Algebra · Chapter 4 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 3's variables — now the letter's companions: the numbers that stand and the numbers that scale",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 3 · Algebra: From Expressions to Quadratics — Module 1, Chapter 4: Constants and coefficients · FDE Academy",
    intro: {
      para: "Every expression is a small society: the VARIABLE (Chapter 3's letter, free to vary) lives among numbers with two different jobs. The CONSTANTS are the numbers that STAND — fixed by the world (the float £45; the 24 rolls-per-crate): they never walk. The COEFFICIENTS are the numbers that SCALE — multiplied against a variable to say how many of it (the 3 in 3b: three pounds per bag; the 24 in 24c: twenty-four rolls per crate). This chapter names both, dissects the anatomy of a full expression (45 + 3b: a constant, a coefficient, a variable — each in its place), and finds the invisible 1 (b is 1b — every variable carries its hidden coefficient).",
      para2: "The stall's cards supply the anatomy lesson. The till-card (45 + 3b) has one constant (the float), one coefficient (the price), one variable (the bags) — three citizens, three jobs. The crate-card (24c) has one coefficient-with-no-constant (the rolls-per-crate scaling the crates). And the what-if of Chapter 2 (the price rise) is now named properly: the COEFFICIENT changed (3 → 4) while the constant stood (45) — the surgical cut, anatomically explained.",
      para3: "Three lessons carry the chapter. Lesson 1 defines both numbers (constant and coefficient) and dissects the full expression. Lesson 2 finds the disguises (the invisible 1; the plain-number constant; the fraction coefficient ½b). Lesson 3 works the split's power (what-if surgery, the fixed costs, the read-aloud grammar — and the anatomy as the course's diagnostic).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the expression's citizens — constant, coefficient, invisible 1, anatomy — is the working language of every formula's dissection.",
    workedIntro: "The worked examples run the anatomy at full depth: the till-card dissected and read aloud part by part; the price-rise what-if named anatomically (the coefficient's surgery); and the invisible-1 hunt across the stall's cards.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Define a constant: a fixed number in an expression — it never varies (the float 45; the 24 rolls-per-crate).",
    "Define a coefficient: the number multiplied by a variable — it says how many (the 3 in 3b; the 24 in 24c).",
    "Dissect a full expression: 45 + 3b = constant 45 + coefficient 3 × variable b — every citizen named.",
    "Find the invisible 1: b means 1b — every variable carries its hidden coefficient.",
    "Identify the plain-number constant: the 45 with no letter — a term standing alone.",
    "Read a fraction coefficient: b/2 means ½b — the coefficient in disguise.",
    "Run the what-if anatomically: name WHICH part changed (the coefficient 3 → 4) and which stood (the constant 45).",
    "Evaluate 45 + 3b at b = 12 with the full four-step discipline — the anatomy computing.",
    "Distinguish constant-from-coefficient by role: the constant anchors; the coefficient scales.",
    "Read an expression aloud by its citizens: 'the float forty-five, plus three pounds for every bag b'.",
  ],

  familiar: {
    paras: [
      "The anatomy lesson, on the wall. Amara takes the till-card down — 45 + 3b — and dissects it like the Course 2 dissections (4,307 = 4,000 + 300 + 0 + 7), but by CITIZENS now: 'the 45 is a CONSTANT — the float: it never varies, it just stands. The 3 is a COEFFICIENT — it scales the letter: three pounds for EVERY bag. The b is the VARIABLE — Chapter 3's walker. Three citizens, three jobs, one expression.' Ben sees the what-if of Chapter 2 anew: the price-rise changed the COEFFICIENT (3 → 4) and the constant stood untouched (45) — the surgery had a named patient.",
      "The invisible citizen gets its moment. The crate-card — 24c — has no constant: fine. But the delivery-card — n (just n: the van's box-count) — looks bare until Amara writes the truth: n IS 1n. 'Every variable carries an invisible coefficient of one,' she says. 'We drop the 1 because writing it adds nothing — but KNOW it is there: n means one-times-n, and the coefficient-language applies to it same as the rest.' The fraction-coefficient follows: half the jars — b/2 — is ½b: a coefficient in disguise (the division costume). The anatomy is richer than the naked eye sees.",
      "And the read-aloud closes the lesson, the wall's grammar: 45 + 3b is read 'the float forty-five, plus three pounds for every bag b' — every citizen named in its turn. Ben reads the crate-card ('twenty-four rolls for every crate c') and the delivery-card ('the boxes, n — one each'). 'The expression is a sentence,' Amara says, 'and the citizens are its words. Read them in order and the card speaks.' The anatomy lesson, felt: the expression's numbers are not decoration — they are the named parts of a working sentence.",
    ],
    transition: "We begin with the two jobs: the numbers that stand, and the numbers that scale.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The fixed and the multiplied: the expression's citizens",
      paras: [
        "This lesson names the citizens. The CONSTANT is the fixed number — standing, never walking (the float; the rolls-per-crate). The COEFFICIENT is the scaling number — multiplied against the variable, saying how many. Together with the variable they form every expression's anatomy, and the chapter dissects the stall's cards citizen by citizen.",
      ],
      concepts: [
        {
          term: "The constant — the number that stands",
          what: "A CONSTANT is a fixed number in an expression — its value never varies. Two homes, both important: the STANDING constant (a term alone: the float 45 in 45 + 3b — no letter attached, standing by addition) and the FIXING constant (the rate inside a product: the 24 in 24c — multiplied, but fixed: twenty-four rolls per crate is the world's fact, not the day's). The constant's test: 'could this number be different tomorrow without the WORLD changing?' — the float: no (the drawer's reality); the rolls-per-crate: no (the crate's packing): both constants. The contrast-class: the variable (Chapter 3's walker — different tomorrow, by design).",
          why: "Because the constant is the expression's anchor — the part that does not move while the letters walk — and naming it separates the world's fixed facts from the day's variables. The two homes matter: the standing constant (45) adds a fixed amount every day; the fixing constant (24) scales every unit. Confusing them is the beginner's anatomy-error ('the 45 scales the bags!' — it does not: it stands), and the test ('fixed by the world?') settles each number's citizenship in one question.",
          where: "Every expression's fixed facts (floats, rates, base fees); the formula-constants of science (π, the speed of light); the config-values of the machine world.",
          connects: "Chapter 3's variable (the contrast-class); the standing vs fixing distinction (the term-anatomy of Chapter 5); the what-if (the constant's surgery, next lesson).",
          how: "Sort the stall's numbers by the test: 45 (the float — fixed by the drawer: CONSTANT, standing); 24 (rolls per crate — fixed by the packing: CONSTANT, fixing); c (crates — varies by the day: variable); 3 (pounds per bag — fixed by the price-list: CONSTANT, fixing). Four numbers, three constants, one variable: the citizens, sorted.",
        },
        {
          term: "The coefficient — the number that scales",
          what: "A COEFFICIENT is the number MULTIPLIED against a variable — it says how many of the variable's unit each occurrence carries. 3b: the coefficient 3 says 'three pounds per bag' — b bags at three each. 24c: the coefficient 24 says 'twenty-four rolls per crate'. The coefficient's test: 'does this number answer HOW MANY of the letter's unit?' — the 3: yes (how many pounds per bag); the 24: yes (how many rolls per crate). The coefficient is always ATTACHED (multiplied) to its variable — the standing numbers (45) are constants, not coefficients. And the coefficient's life: it is the what-if's natural patient (price changes are coefficient changes — Chapter 2's surgery, named).",
          why: "Because the coefficient is the expression's scaling-craft — the part that carries the RATES (per-bag, per-crate, per-hour) — and naming it gives the rate-language a home: every 'per' in the working world lands as a coefficient. The beginner's need is the attachment-rule (multiplied = coefficient; standing = constant), which sorts the anatomy mechanically — and the what-if's anatomy (the coefficient as the natural patient) retro-explains Chapter 2's surgery: the price changed because prices ARE coefficients.",
          where: "Every rate of the working world (per-unit prices, hourly wages, per-GB costs); the formula-coefficients of science (the m in F = ma); the model's weights (the machine's coefficients, learned).",
          connects: "The variable (the coefficient's partner); the invisible 1 (next lesson: the coefficient's ghost); the what-if (the coefficient's surgery).",
          how: "Name the coefficients on three cards: 24c ('the coefficient 24: rolls per crate'); 3b ('the coefficient 3: pounds per bag'); 12n ('the coefficient 12: jars per box'). Each read with its 'how many': 'twenty-four rolls for EVERY crate; three pounds for EVERY bag; twelve jars for EVERY box.' The rates, housed.",
        },
        {
          term: "The anatomy of 45 + 3b — the full dissection",
          what: "The full expression, dissected citizen by citizen: 45 + 3b = the CONSTANT 45 (the float — standing) + the COEFFICIENT 3 (the price — scaling) × the VARIABLE b (the bags — walking). Three citizens, three jobs, one working sentence: 'the float forty-five, plus three pounds for every bag b.' The dissection's order: find the variable(s) first (b), then their attached coefficients (3), then the standing numbers (45). The anatomy's check: evaluate at a real value and match the ledger (b = 12: 45 + 36 = 81 ✓ — Tuesday's till). The dissection is the course's diagnostic — every future expression gets the same three-citizen read.",
          why: "Because the full dissection converts expressions into READABLE sentences: the beginner sees '45 + 3b' as a blob; the anatomist sees three named citizens doing three named jobs — and can therefore predict its behaviour (the constant stands under any what-if; the coefficient carries the rates; the variable walks). The find-order (variable → coefficient → constant) is the diagnostic's protocol — the eye trained to find the letter first, then ask who is attached and who stands. The evaluation-check keeps the anatomy honest: the citizens' story must compute.",
          where: "Every expression this course meets; the formula-readings of science; the config-readings of the machine world.",
          connects: "The two definitions (the citizens, named); the invisible 1 (next lesson: the hidden citizen); Chapter 5's terms (the citizens' groupings).",
          how: "Dissect 45 + 3b, protocol in order: find the variable (b — the bags); find its attached coefficient (3 — pounds per bag); find the standing number (45 — the float). Then read aloud ('the float forty-five, plus three pounds for every bag b'), then evaluate (b = 12: 45 + 36 = 81 ✓ — Tuesday's till, matched). The anatomy, complete.",
        },
        {
          term: "Reading the grammar — the expression as a sentence",
          what: "The expression, read aloud by its citizens: 24c — 'twenty-four rolls for every crate c'; 45 + 3b — 'the float forty-five, plus three pounds for every bag b'; 12n + 7 — 'twelve jars for every box n, plus the seven loose ones'. The grammar's rules: the coefficient reads as 'how many for every'; the variable reads last in its product; the standing constant reads as itself ('the float forty-five'); the + reads as 'plus'. The read-aloud's test: a stranger hearing the sentence can write the expression back — the grammar is lossless. The grammar's habit: every card this course writes is read aloud once — the sentence checked against the story.",
          why: "Because the read-aloud is the bridge between the stall's language and the symbols: the learner who can SAY 'three pounds for every bag b' owns the expression's meaning, and the learner who can hear that sentence and write 3b owns the translation (Chapter 6's craft, seeded). The lossless test also prevents the silent mis-writings ('b × 3 for 3b' — fine; 'b + 3' for 3b — the grammar catches it: 'three pounds ADDED to b' is a different sentence). The grammar is the anatomy, spoken.",
          where: "Every card, slate and formula-sheet; the working world's rate-sentences; Chapter 6's translations (the grammar's craft).",
          connects: "The citizens (the grammar's words); the lossless test (the check); Chapter 6's translation-craft (the grammar, systematic).",
          how: "Read three cards aloud, then reverse one: 24c ('twenty-four rolls for every crate c'), 45 + 3b ('the float forty-five, plus three pounds for every bag b'), 12n + 7 ('twelve jars for every box n, plus seven loose'). Reverse: hear 'five pounds for every jar j' → write 5j. The grammar, both directions.",
        },
      ],
      figure: {
        file: "al_m1_ch4_fig1_anatomy.png",
        caption: "Figure 1.10 — The expression's citizens: the constant (the float 45 — standing, never walks; the fixing 24 — rolls per crate) against the coefficient (the 3 — pounds per bag, scaling the variable); the full anatomy of 45 + 3b (constant + coefficient × variable, dissected in protocol order: find the variable, its attached number, the standing number); and the read-aloud grammar ('the float forty-five, plus three pounds for every bag b' — lossless, checkable by evaluation).",
        reading: [
          "Reading the picture: the left panel is the two jobs — the CONSTANT drawn standing (the float-card pinned, 'never varies'; the 24 in its crate, 'fixed by the packing') against the COEFFICIENT drawn scaling (the 3 multiplying the b-arrow, 'pounds per bag'), each with its test printed.",
          "Read the centre panel as the dissection: 45 + 3b exploded into its three citizens — the constant 45 (labelled 'standing'), the coefficient 3 (labelled 'scaling'), the variable b (labelled 'walking') — the protocol arrows showing the find-order (variable first → its coefficient → the standing number), and the evaluation-check ticked (b = 12: 45 + 36 = 81 ✓).",
          "Use the right panel as the grammar: the read-aloud written as a sentence beneath the expression ('the float forty-five, plus three pounds for every bag b'), the lossless-test noted ('a stranger hears it and writes 3b back'), and the reverse-arrow shown ('hears: five pounds for every jar j → writes: 5j'). The anatomy, spoken.",
        ],
      },
      exercise: {
        title: "Exercise — The citizens, sorted and dissected",
        task: "Part one: sort the stall's numbers by the citizenship-test (45, 24, c, 3, b, 12) — constant-standing, constant-fixing, or variable. Part two: dissect two expressions in protocol order (45 + 3b; 12n + 7) — citizens named, read aloud, evaluated at a real value. Part three: reverse the grammar — hear three sentences, write the expressions.",
        hint: "Part one: 45 — constant-standing (the float); 24 and 3 and 12 — constants-fixing (the rates); c, b, n — variables (the walkers). Part two: 45 + 3b → variable b, coefficient 3, constant 45 — 'the float forty-five plus three pounds for every bag' — b = 12: 81 ✓. 12n + 7 → variable n, coefficient 12, constant 7 — 'twelve jars for every box plus seven loose' — n = 8: 103 ✓. Part three: 'twenty-four rolls for every crate c' → 24c; 'the float fifty plus four pounds a bag' → 50 + 4b; 'half the jars' → b/2 (the disguise, next lesson).",
        solution: [
          "The sort: 45 — CONSTANT, standing (the float: fixed by the drawer, added day by day). 24, 3, 12 — CONSTANTS, fixing (the rates: fixed by the packing, the price-list, the box-size — each answers 'how many per'). c, b, n — VARIABLES (the walkers: the day chooses). Five constants, three variables: the citizens, sorted.",
          "The dissections: 45 + 3b — find the variable (b: bags); its attached coefficient (3: pounds per bag); the standing constant (45: the float). Read: 'the float forty-five, plus three pounds for every bag b.' Evaluate: b = 12 → 45 + 36 = 81 ✓ (Tuesday's till). 12n + 7 — variable n (boxes); coefficient 12 (jars per box); standing 7 (the loose jars). Read: 'twelve jars for every box n, plus seven loose ones.' Evaluate: n = 8 → 96 + 7 = 103 ✓.",
          "The grammar, reversed: 'twenty-four rolls for every crate c' → 24c (the coefficient heard as the 'for-every'); 'the float fifty plus four pounds a bag' → 50 + 4b (the standing constant heard first, the coefficient attached to b); 'half the jars' → b/2 — heard as a division, written as the fraction-coefficient (the disguise, named next lesson). The grammar, lossless both ways.",
        ],
      },
    },
  ],

};
