// Course 4 (lg) — Module 1 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (NOT: the flip).
// Logic checks in scripts/lg_m1_math_check.py.

module.exports = {

  meta: {
    course: "Logic, Sets and Proof",
    courseId: "Course 4 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Foundations of Logic",
    chapter: "Negation: Making a Statement Negative",
    coverTitle: "Negation: Making a Statement Negative",
    coverMeta: [
      "Module 1 — Foundations of Logic · Chapter 5 of 5 (the module's closing chapter)",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: the whole module — the one-place connective, the flip, and the module's diploma",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 4 · Logic, Sets and Proof — Module 1, Chapter 5: Negation · FDE Academy",
    intro: {
      para: "The module closes with its one-place connective. NEGATION is the flip: NOT p takes a proposition and swaps its truth value — p T makes NOT p F; p F makes NOT p T. The chapter teaches the flip's discipline (exactly one value change, nothing else moves), the NEGATION's careful craft (negating a sentence properly — 'not' placed so the claim actually flips; the negation of 'all' is NOT 'none' — the quantifier trap, previewed for Module 4), and the DOUBLE negation (NOT NOT p returns to p — the flip undone).",
      para2: "StallLine supplies the mirror: OPEN: FALSE is literally NOT OPEN — the dashboard's two states are a proposition and its negation, shown on alternating mornings. Dee's toggles ('sold_out', 'card_only', 'quiet_day') are flips made into switches — and the market's idioms ('no card, no sale'; 'closed Mondays') are negations in working clothes, parsed at last.",
      para3: "Three lessons carry the chapter. Lesson 1 defines the flip (NOT's contract: one input, the value swapped — and the truth-table's first appearance, two rows). Lesson 2 works the negating craft (where 'not' goes; what gets negated; the 'not all' trap). Lesson 3 closes the module (the double negation; the negations in the world — the toggles, the coats, the fine print — and Module 1's diploma: the sorted, named, valued, joined, negated material handed to Module 2).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the flip — negation, double negation, the toggle, the quantifier trap — completes the module's working language.",
    workedIntro: "The worked examples run the flip at full depth: the dashboard's toggle (OPEN: FALSE as NOT OPEN); the careful negations of three market claims (one done wrong, caught, redone); and the module's closing audit — the week's material sorted, named, valued, joined and negated, handed to Module 2.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Define negation: NOT p — the one-place connective that swaps the truth value (T → F, F → T).",
    "Read NOT's two-row table: p T → NOT p F; p F → NOT p T — the course's first truth table.",
    "Negate correctly: place the 'not' so the CLAIM flips — 'the till is open' → 'the till is NOT open'.",
    "Avoid the misplacement: 'the not-till is open' negates nothing — the flip lands on the claim, not a noun.",
    "State the double negation: NOT NOT p = p — the flip undone; two swaps return the original value.",
    "Meet the quantifier trap: the negation of 'all crates are fresh' is NOT 'no crates are fresh' — it is 'at least one is not' (Module 4's craft, previewed).",
    "Parse the market's negation-coats: 'no card, no sale'; 'closed Mondays'; 'while stocks last' (a negation's cousin).",
    "Wire a toggle: sold_out = NOT in_stock — the flip, made into a switch.",
    "Evaluate NOT-chains: NOT p at p F → T; NOT NOT p → p — the values traced.",
    "Hand Module 1's material to Module 2: sorted, named, valued, joined, negated — the diploma.",
  ],

  familiar: {
    paras: [
      "The dashboard's other morning. Tuesday, pre-dawn: OPEN: FALSE — and Dee makes the reading formal: 'that line is NOT p. p is \"the till is open\" — TRUE at nine. The dashboard's FALSE is the negation doing its work: one proposition, its value flipped.' Ben watches the dashboard alternate across the week (T, F, T, T, F) and sees the two states as one proposition and its flip — the toggle Dee builds everywhere. 'Every switch in the app,' Dee says, 'is a negation or its absence: sold_out = NOT in_stock. The flip is the smallest machine I own — and the most used.'",
      "The careful craft ambushes Ben once. Amara's sign — 'no crates are bruised' — needs negating for the complaint card. Ben writes 'all crates are bruised' ('not... so all...?'). Dee reads both twice: 'You flipped TOO far. The negation of \"all are fresh\" is \"at least one is not\" — one bruised crate makes the sign false; you do not need them ALL bruised. The trap is ancient, and Module 4 hunts it properly — today, place your \"not\" so exactly one claim flips.' The redone card: 'at least one crate is bruised' — the claim flipped, the amount honest. The negation is not the opposite; it is the MINIMAL flip.",
      "And the module closes on the double. Ben's trick question: 'NOT NOT p — the till is not not open — what is that?' Dee computes: 'Flip it, then flip it back: p. Two negations undo — the value returns.' Amara laughs at the market's version: '\"It's not true that we're closed\" — that's just \"we're open\", said with feeling.' The chapter — and the module — end with the flips counted: one negation changes the world's reading; two return it; and Module 1's material (sorted, named, valued, joined, negated) is handed to Module 2, where the contracts get their tables.",
    ],
    transition: "We begin with the flip: NOT's contract, two rows long.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The flip: NOT's contract",
      paras: [
        "This lesson defines the negation. NOT p takes one proposition and swaps its value — the two-row table (the course's first truth table), the flip's discipline (exactly one value change), and the dashboard's toggle as the flip made mechanical.",
      ],
      concepts: [
        {
          term: "The negation defined — the one-place flip",
          what: "NEGATION is the one-place connective: NOT p takes ONE proposition and swaps its truth value — p T makes NOT p F; p F makes NOT p T. The definition's parts: ONE input (AND and OR are two-place joins; NOT works alone), the SWAP (the only thing the flip does), and the SAME proposition (NOT p is about exactly what p is about — the till, not the till's neighbour). The negation's notation: NOT p (words) or ¬p (the symbol, met and noted). The negation's reading: 'not p' = 'it is not the case that p' — the claim denied, the subject unchanged.",
          why: "Because the negation is the smallest machine in logic — and the most used: every toggle, every 'no', every denial in the working world is NOT at work. The definition's discipline (one input, one swap, same subject) prevents the two classic errors before they form: negating the wrong thing (the subject drifts) and flipping more than the value (the meaning mutates). The two-row table is also the course's first truth table — Module 3's craft, met at its smallest.",
          where: "Every toggle and status line (sold_out = NOT in_stock); every denial in the working world; Module 2's NOT (the contract, tabulated).",
          connects: "Chapter 4's connectives (the family: AND, OR, NOT); the two-row table (Module 3's first table); the double negation (Lesson 3: the flip undone).",
          how: "Run the flip three times: p = 'the till is open' (T) → NOT p = 'the till is not open' (F). q = 'it is Tuesday' (F, Wednesday) → NOT q: T. r = 'the crate has arrived' (T) → NOT r: F. Three flips, one rule: the value swaps, the subject stands.",
        },
        {
          term: "The two-row table — the course's first",
          what: "NOT's whole contract, tabulated: p T → NOT p F; p F → NOT p T. Two rows — the smallest truth table logic has, and the pattern for all of Module 2's bigger ones (AND's four rows, OR's four, XOR's four). The table's reading: the left column is the INPUT (p's value), the right is the OUTPUT (NOT p's value), and the rows exhaust every case (T or F — there are no others: the two-valued discipline from Chapter 2). The table's yield: the flip is now MECHANICAL — no judgement, no feel; look up the row.",
          why: "Because the two-row table is where computing begins: the dashboard's OPEN: FALSE is literally a table-row lookup (p F → NOT p T... the sensor reports the till's state; the toggle stores the flip). The table also teaches the module-to-come: AND's four-row table is this table's big sibling — the same discipline (exhaust the cases, read the output) at more inputs. The learner who owns the two rows owns the shape of everything Module 3 tabulates.",
          where: "Every toggle's logic; Module 2's tables (the shape, grown); Module 3's tabulations (the discipline, formal).",
          connects: "The flip (the table's rule); Chapter 2's two-valued design (the rows' exhaustion); Module 2-3 (the tables, grown).",
          how: "Build the two rows live: p's every case — T: NOT p = F (the till open → it is not the case that it is open); F: NOT p = T (the till closed → it is not the case that it is open — TRUE). Two rows, every case exhausted: the first table, drawn.",
        },
        {
          term: "The careful flip — where the 'not' lands",
          what: "Negating a sentence is a craft, not a stamp: the 'not' must land where the CLAIM flips. 'The till is open' → 'the till is NOT open' (the claim flips cleanly). The misplacements, named: the noun-hit ('the NOT-till is open' — negates a noun: nonsense); the drift ('the till is shut' — a different claim, not a negation: shut may mean broken, not merely not-open); the over-flip ('the till is always open' — the opposite extreme, not the negation). The craft's rule: the negation of p is 'it is not the case that p' — the safest form — then smoothed into natural language WITHOUT changing the claim's width.",
          why: "Because the misplacements are the negation's daily accidents: the drift ('shut' ≠ 'not open' — a broken till is shut but the claim 'not open' covers more cases), and the over-flip ('always open' is p's EXTREME opposite, not its negation — logic's negation is the minimal flip, not the drama). The safest-form habit ('it is not the case that...') gives the learner a place to stand: negate literally first, then smooth — the width preserved, the flip exact.",
          where: "Every denial and correction of the working world; the complaint cards and corrections; Module 4's quantifier-negations (the width-craft, formal).",
          connects: "The flip (the craft's engine); the minimal-flip rule (next lessons); the quantifier trap (Lesson 2: the width, formal).",
          how: "Negate one claim carefully: p = 'the till is open' — safest form: 'it is not the case that the till is open' — smoothed: 'the till is not open'. The misplacements crossed: 'the not-till is open' (noun-hit), 'the till is shut' (drift: broken vs not-open), 'the till is always open' (over-flip). One claim, four drafts, one correct: the craft, worked.",
        },
        {
          term: "The toggle — the flip made mechanical",
          what: "The negation's industrial form: the TOGGLE — a switch whose value is defined as a flip of another: sold_out = NOT in_stock; closed = NOT open; quiet_day = NOT market_day. The toggle's disciplines: the base proposition is named FIRST (in_stock — the sensor reads it), the toggle is defined ONCE (sold_out is always its flip — no independent readings that might disagree), and the pair (base + toggle) is two-valued by design: exactly one of them is T at any moment. The dashboard's OPEN: TRUE/FALSE is a toggle pair in display clothes.",
          why: "Because the toggle is where the flip earns its keep: every app's booleans, every form's checkboxes, every status line is a toggle-pair — and the discipline (base named, flip defined once) is the difference between a clean system and a contradiction-generator (two independent flags that can both read TRUE: 'in stock' AND 'sold out' — the broken claim from Chapter 2, industrialised). The toggle also completes the module's arc: the simples (atoms), the compounds (joins), and now the flips — the app's whole boolean vocabulary.",
          where: "Every boolean and checkbox of the working world; the dashboard's states; Module 2's NOT (the toggle, computed).",
          connects: "The flip (the toggle's engine); Chapter 2's broken claim (the error the discipline prevents); the world's negations (Lesson 2: the coats).",
          how: "Wire two toggles properly: sold_out = NOT in_stock (base: the sensor reads the tray; the toggle defined once) and closed = NOT open (base: the counter; the toggle follows). Then the discipline's test: can in_stock and sold_out both read T? — No: one is the other's flip. Two toggles, zero contradictions: the mechanical flip, owned.",
        },
      ],
      figure: {
        file: "lg_m1_ch5_fig1_flip.png",
        caption: "Figure 1.11 — The flip: NOT p — the one-place connective (one input, the value swapped, the subject unchanged); the two-row table (p T → NOT p F · p F → NOT p T — the course's first truth table, every case exhausted); the careful flip (the claim negated cleanly vs the misplacements: noun-hit, drift, over-flip); and the toggle (sold_out = NOT in_stock — the base named first, the flip defined once, no contradictions possible).",
        reading: [
          "Reading the picture: the left panel is the flip — one proposition entering the NOT-gate, its value swapped on exit (T in → F out · F in → T out), the discipline printed ('one input · one swap · same subject').",
          "Read the centre panel as the table: the two rows drawn (p: T → NOT p: F · p: F → NOT p: T) with every case exhausted (the two-valued banner above), and the careful-flip workshop beside (four drafts of a negation: the clean flip crowned; the noun-hit, the drift, and the over-flip crossed).",
          "Use the right panel as the toggle: the wiring diagram (in_stock — the sensor — feeding NOT → sold_out — the switch), the discipline beneath ('base named first · flip defined once · both T impossible'), and the dashboard beside (OPEN: TRUE/FALSE — the toggle pair, displayed).",
        ],
      },
      exercise: {
        title: "Exercise — The flip, the table, the toggle",
        task: "Part one: run the flip on three of your propositions (values taken from your world). Part two: draw the two-row table from memory and check it against a computed case. Part three: negate one claim carefully — safest form first, then smoothed — and cross your own misplacements. Part four: wire one toggle of your own (base named, flip defined once) and state why both values cannot read T.",
        hint: "Part one: e.g., p' = 'the kettle is on' (T) → NOT p': F ('the kettle is not on'). Part two: T → F; F → T — check: kettle T, not-on F ✓. Part three: 'the inbox holds twelve' → safest: 'it is not the case that the inbox holds twelve' → smoothed: 'the inbox does not hold twelve' (drift-crossed: 'the inbox is empty' — narrower!). Part four: e.g., awake = NOT asleep — the sleep-tracker reads the base; the toggle follows; both T impossible (one is the other's flip).",
        solution: [
          "The flips: p' = 'the kettle is on' (T — the light) → NOT p' = F ('the kettle is not on'). q' = 'the inbox holds twelve' (T — counted) → NOT q': F. r' = 'today is Thursday' (F — the calendar says Friday) → NOT r': T. Three swaps, three subjects standing.",
          "The table: p T → NOT p F · p F → NOT p T — two rows, every case exhausted. The check: kettle T (the light) → 'not on' computes F ✓ — the table agrees with the world: the first truth table, verified.",
          "The careful negation: 'the inbox holds twelve' — safest form: 'it is not the case that the inbox holds twelve'; smoothed: 'the inbox does not hold twelve' (eleven? thirteen? the flip covers all non-twelve). The misplacements crossed: 'the not-inbox holds twelve' (noun-hit), 'the inbox is empty' (drift — narrower than the flip: eleven is not twelve but not empty either), 'the inbox never holds twelve' (over-flip). One claim, one clean flip.",
          "The toggle: awake = NOT asleep — the base (asleep) read by the tracker; the flip defined once; the pair two-valued by design: awake and asleep cannot both read T (one is the other's flip — the broken claim from Chapter 2 is now structurally impossible). The mechanical flip, wired and trusted.",
        ],
      },
    },
  ],

};
