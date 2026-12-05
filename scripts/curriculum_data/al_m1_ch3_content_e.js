// Course 3 (al) — Module 1 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the walk, the hats, the craft — tested from substituting to auditing to cleaning. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Walk the fare-rule 3j (j = journeys) through five values — j = 2, 4, 0, 5, 3 — one receipted substitution shown in full.", hint: "Fares: 6, 12, 0, 15, 9. Full receipt (one): STATE j = 4 → SUBSTITUTE 3 × 4 → RUN (estimate ~12, compute 12, compare ✓) → REPORT '£12, Tuesday'." },
      { q: "B2. Define variable and unknown in one sentence each, and give the stall's example of each.", hint: "Variable: a letter standing for a number that varies (c in 24c — any day's crates). Unknown: a letter hiding one true value (b in 45 + 3b = 81 — twelve, all along)." },
      { q: "B3. Apply the hat-tests: 'different tomorrow without wrongness?' and 'exactly one value makes it true?' — to c in 24c, b in 45 + 3b = 81, and n in 12n = 96.", hint: "c: variable (deliveries vary by design). b: unknown (one true value — twelve; b = 10 gives 75: not level). n: unknown (one true value — eight)." },
    ],
    intermediate: [
      { q: "I1. The awkward day: c = 0 (Thursday's road closure). Run the full substitution and report — then c = 11 (the overfull Friday) — and state the honesty-law each time.", hint: "24 × 0 = 0: '0 rolls, Thursday — the honest zero; the day chose it, the rule answered it.' 24 × 11 = 264: '264 rolls, Friday — no trimming: the awkward value is the true value.' The law: the day chooses; the record keeps; the rule computes." },
      { q: "I2. The context-flip: write one lettered statement twice — once as a rule (no equals-sign), once as a held question (with it) — and name what changed about the letter's hat and craft.", hint: "E.g., 12n (pinned: variable — any delivery; craft: substitute/walk/range) vs 12n = 96 (filed: unknown — that delivery's one truth; craft: balance, M3). The equals-sign is the door between the hats." },
      { q: "I3. The range and the catch: set plausible ranges for c (crates), b (bun-bags), and j (journeys) at the stall — then catch the nonsense: a ledger line implying j = 25.", hint: "Ranges: c 0-12 (the van's capacity), b 0-40 (the drawer), j 0-6 (the timetable). The catch: j = 25 → fare £75 — outside 0-6: investigate before trusting (double-counted trips, found)." },
    ],
    challenging: [
      { q: "C1. The audit, full: sort the stall's six statements by hats — 24c; 45 + 3b; 12n; 45 + 3b = 81; 12n = 96; 6 + 3k = 24 — stating each hat, test-result, craft, and home.", hint: "Variables (wall): 24c, 45 + 3b, 12n — 'different tomorrow without wrongness? yes' — craft: substitute/walk/range. Unknowns (file): 45 + 3b = 81 (b = 12), 12n = 96 (n = 8), 6 + 3k = 24 (k = 6) — 'exactly one value makes it true' — craft: balance, M3. Six letters, two hats, correctly homed." },
      { q: "C2. The convention-rescue: a new assistant's card reads 'F = 24 × B + 3 × f; B = Boxes, f = bags/boxes'. List every breach, rewrite clean (two cards if needed), and faithfulness-check the rewrite.", hint: "Breaches: capital F; uncropped ×; recycled f (bags AND boxes — one letter, two meanings); no ranges. Rewrite: rolls = 24c ('c = crates; 0-12') and jars = 12n ('n = boxes; 0-30') — lowercase, cropped, split, noted. Checks: c = 4 → 96 ✓; n = 8 → 96 ✓." },
      { q: "C3. Essay: the letter's life. Tell the variable's biography — chosen (meaningful initial), noted (identity and range), walked (the week's values), run (the four-step substitution), hatted (variable against unknown), homed (wall or file) — and close with the course's shape: why the hats' order is the modules' order, and what Module 3 will do to the file.", hint: "The biography: chosen (c for crates — the initial that whispers; collisions avoided); noted (two lines: identity + range — the stranger-test passed); walked (five dated values, one rule — the awkward days honoured); run (STATE → SUBSTITUTE VISIBLY → RUN the beats → REPORT with units); hatted (the two tests: free-to-vary vs one-true-value); homed (the wall runs, the file waits). The shape: M1-M2 run the variables; M3 releases the unknowns by balance — the ghost-file's promised opening." },
    ],
  },

  revision: [
    "A variable: a letter standing for a number that VARIES — one letter, many values, one rule. Its job is to vary so the rule need not.",
    "An unknown: a letter hiding ONE TRUE VALUE (fixed but hidden) — the equation is its lock; the balance, its key.",
    "The variable's hat-test: 'different tomorrow without wrongness?' — yes: variable (the rule's input-slot).",
    "The unknown's hat-test: 'exactly one value makes the statement true?' — yes: unknown (try values; only one levels the sides).",
    "Context decides the hat: 45 + 3b pinned (variable) vs 45 + 3b = 81 filed (unknown) — the equals-sign is the door.",
    "The substitution discipline, four steps: STATE the value · SUBSTITUTE VISIBLY (24c → 24 × 5) · RUN the three beats · REPORT with units.",
    "The value is chosen by the day: the awkward values (c = 0; c = 11) are honoured — no trimming, no tidying.",
    "The plausible range: the values the letter may take (c: 0-12 this season) — the margin-note's second line.",
    "The sanity-catch: an implied value outside the range rings the bell — investigate before the downstream sums trust it.",
    "The margin-note: the letter's identity card — meaning (line one), range (line two); the stranger-test passed.",
    "The letter-choice craft: meaningful initials (c crates, b bags, n boxes), collisions avoided (b taken → n), the generic fallback noted (x).",
    "The conventions: lowercase · the dropped × (24c) · no crowding (24bc is 24 × b × c) · one letter one meaning per card.",
    "The two-hats audit: the wall (pinned variables — run) against the ghost-file (held unknowns — wait) — every letter homed.",
    "The hats' order is the course's order: M1-M2 run the variables · M3 releases the unknowns · M5-M6 draw and formalise · M7-M8 combine.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the variable is the FDE's parameter — the deployment's replica-count, the model's timeout, the pipeline's batch-size: letters with identity-cards (the config file IS the margin-note: name, meaning, plausible range) and sanity-catches (the validator that rings when a value leaves the range). The two hats are the field's own: the CONFIG variables (free to vary per environment) against the INCIDENT unknowns (one true value — the root-cause, hidden, awaiting the debugging-balance). The wall-vs-file is the repo's docs-vs-issues split.",
    "Programming: the variable is the language's core noun — named, typed (the range, compiled), initialised (the value chosen by the runtime's day) — and the naming-craft of this chapter is the codebase's style-guide verbatim (meaningful initials; one name one meaning; the collision-avoidance through scoping). The unknown-hat is the uninitialised or to-be-computed value (the algorithm's working letter), and the substitution discipline is the function-call: arguments supplied visibly, the receipt in the call-stack.",
    "Data work: every column is a variable with an identity-card (the data dictionary: name, meaning, plausible range — the margin-note, industrial) and the sanity-catch is the data-quality check (a value outside the range: investigate before the models trust it). The two hats are the schema's (the metric columns: variables, run daily) against the backfill's unknowns (the historical truth, hidden — held until the source-system balance releases it).",
    "AI: the model's inputs are variables with ranges (the feature's valid span — outside it, the prediction is noise), the hyperparameters are the chosen values (the training run's day), and the weights are the unknowns at industrial scale — millions of held letters, released by training's balance (the gradient step, Module 3's idea at planetary scale). The margin-note discipline is the model-card: every input named, ranged, and its hat declared.",
    "Your next step in this module: Chapter 4 — Constants and Coefficients. The letter's companions get their chapter: the numbers that STAND (constants — the float, the per-crate count) and the numbers that SCALE (coefficients — the 3 in 3b), the anatomy of every term, and the invisible 1.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The walk: j = 2 → 3 × 2 = 6 (£6); j = 4 → 12 (£12); j = 0 → 0 (£0 — the walk-to-work day, honestly); j = 5 → 15 (£15); j = 3 → 9 (£9).",
        "The full receipt (j = 4): STATE — 'j = 4, Tuesday'; SUBSTITUTE — '3j → 3 × 4'; RUN — estimate ~£12, compute 12, compare ✓; REPORT — '£12, Tuesday's fare'. Five days, one rule, every run receipted.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Variable: a letter standing for a number that VARIES — different values on different occasions, one rule covering them all (c in 24c: Monday's 3, Saturday's 7 — any day's crates).",
        "Unknown: a letter hiding ONE TRUE VALUE — fixed but hidden until found (b in 45 + 3b = 81: Tuesday's bags were twelve, all along; the letter held the truth's place while the slips were lost). Same alphabet, two employments: the variable runs; the unknown waits.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "c in 24c — variable-hat test: 'different tomorrow without wrongness?' YES (the deliveries vary by design; every value is legitimate): VARIABLE.",
        "b in 45 + 3b = 81 — unknown-hat test: 'exactly one value makes it true?' YES (b = 10: 75, not level; b = 12: 81, LEVEL — one true value): UNKNOWN. n in 12n = 96 — the same test: YES (n = 8; n = 7 gives 84): UNKNOWN. Two hats, three letters, the tests deciding.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Thursday: STATE c = 0 → SUBSTITUTE 24 × 0 → RUN (estimate 0, compute 0, compare ✓) → REPORT '0 rolls — the honest zero: the road closed, the day chose it, the rule answered it.'",
        "Friday: STATE c = 11 → SUBSTITUTE 24 × 11 → RUN (estimate ~265, compute 264, compare ✓) → REPORT '264 rolls — the overfull Friday, recorded without trimming.' The honesty-law, twice: the day chooses the value; the record keeps what the day chose; the rule computes faithfully — no tidying, ever.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "As a rule (pinned): JARS = 12n — n is a VARIABLE (the van's box-count, any delivery-day's value; the hat-test: 'different tomorrow without wrongness? yes'; the craft: substitute, walk, range-check; the home: the wall).",
        "As a held question (filed): 12n = 96 — n is an UNKNOWN (that delivery's one true value — eight; the hat-test: 'exactly one value makes it true? yes'; the craft: balance — Module 3's release; the home: the ghost-file). What changed: not the letter, not the numbers — the CONTEXT (the equals-sign arrived), and with it the hat, the craft, and the home.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The ranges: c = crates delivered — 0-12 this season (the van's capacity caps it; the closed day floors it). b = bun-bags sold — 0-40 (the till-drawer's coin reality, the queue's size). j = journeys per day — 0-6 (the timetable).",
        "The catch: the ledger line implying j = 25 (fare £75) — OUTSIDE 0-6: the bell rings, and the investigation runs BEFORE any downstream sum trusts it (found: the trips double-counted across the till's two sessions). The range's worth: the nonsense caught at the door, not in the totals.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The audit: 24c — VARIABLE ('different tomorrow without wrongness? yes — deliveries by design'); craft: substitute/walk/range; home: the wall. 45 + 3b — VARIABLE (the bags vary by day); same craft, same home.",
        "12n — VARIABLE (the van's boxes vary); wall. 45 + 3b = 81 — UNKNOWN ('exactly one value: twelve — tested'); craft: balance (M3); home: the ghost-file. 12n = 96 — UNKNOWN (one value: eight); file. 6 + 3k = 24 — UNKNOWN (one value: six kilometres); file.",
        "The audit's sentence: three variables on the wall (running), three unknowns in the file (waiting) — six letters, two hats, every home correct: the stall's alphabet, organised.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The breaches: a CAPITAL F (the lowercase house-rule); uncropped × (24 × B, 12 × f — the × reserved for digit × digit); the RECYCLED f (bags in one term, boxes in another — one letter, two meanings: the collision); no margin-notes (no identities, no ranges).",
        "The rewrite (split — the recycled letter resolved): the crates-card: rolls = 24c, margin 'c = crates delivered; 0-12 this season'; the boxes-card: jars = 12n, margin 'n = the van's boxes; 0-30'. Lowercase, cropped, one letter one meaning, both noted: a stranger reads both cards cold.",
        "The faithfulness-checks: c = 4 → 96 ✓ (the ledger's Tuesday); n = 8 → 96 ✓ (the van's known delivery). The rewrite trusted before hand-back — and the hand-back lesson: the conventions are not pedantry; they are the difference between a card and a puzzle.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The biography, told: the variable is CHOSEN first — a meaningful initial (c for crates, b for bags), collisions avoided by scanning the wall, the generic x only when no initial whispers. It is NOTED second — the identity-card's two lines (meaning and range: 'c = crates delivered; 0-12 this season'), the stranger-test passed. It is WALKED third — five dated values through one rule (3, 5, 0, 7, 4 → 72, 120, 0, 168, 96), the awkward days honoured (the honest zero; the untrimmed eleven).",
        "It is RUN fourth — the four-step substitution (STATE the value and its occasion; SUBSTITUTE VISIBLY, 24c → 24 × 5; RUN the three beats; REPORT with units), the receipt shown, the ten seconds paid. It is HATTED fifth — the two tests applied (free-to-vary: variable; one-true-value: unknown), the context honoured (the equals-sign is the door). And it is HOMED sixth — the wall for the variables (running), the ghost-file for the unknowns (waiting).",
        "The course's shape, on the hats: Modules 1-2 are the variable's chapters (the craft: choose, note, walk, run); Module 3 is the unknown's (the craft: balance — the release); Module 4 compares the unknowns (the inequalities); Modules 5-6 draw and formalise both hats; Modules 7-8 combine the letters (powers, polynomials, quadratics). The hats' order is the modules' order because the crafts' order is: you cannot balance what you have not learned to run.",
        "And Module 3's promise, on the file: the ghost-file's letters — the taxi's k, the till's b, the delivery's n — are the balance's first clients. The improvisation of Chapter 2 (strip, divide — honest, but case-by-case) retires for one official method, and the learner's own held questions open in order. The variable's biography ends where the unknown's begins: at the lock, with the key arriving.",
      ],
    },
  ],

};
