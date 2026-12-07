// Course 4 (lg) — Module 1 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (the simple statement; the compound built).
// Logic checks in scripts/lg_m1_math_check.py.

module.exports = {

  meta: {
    course: "Logic, Sets and Proof",
    courseId: "Course 4 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Foundations of Logic",
    chapter: "Simple and Compound Statements",
    coverTitle: "Simple and Compound Statements",
    coverMeta: [
      "Module 1 — Foundations of Logic · Chapter 4 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 3's named propositions — now combined: simples into compounds",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 4 · Logic, Sets and Proof — Module 1, Chapter 4: Simple and compound statements · FDE Academy",
    intro: {
      para: "The named propositions start COMBINING. A SIMPLE statement makes one claim ('the crate has arrived'); a COMPOUND statement joins simples with connectives ('the crate has arrived AND the till is open' — two claims, one sentence). The chapter names the parts (the components and their connectives), reads StallLine's rules as compounds (the app has been writing them all along), and previews the joins Module 2 will compute (AND, OR, NOT — with XOR waiting).",
      para2: "The market supplies the grammar. Amara's morning call — 'crate's in and till's open, so we're taking orders' — is a compound wearing market clothes: p AND q, concluding to an action. The order card's 'rolls or buns, while stocks last' is an OR. The awning's 'no card, no sale' is a NOT-in-disguise. Ben's sorting-floor grows a second axis: not just statement-or-not, but SIMPLE-or-COMPOUND — and the compound's value will be COMPUTED from its parts (Module 2's promise, planted).",
      para3: "Three lessons carry the chapter. Lesson 1 defines the simple and builds the first compounds (the components named; the connective as the join's verb). Lesson 2 reads the market's compounds (StallLine's rules, the price cards, the promises — all compounds, all parseable). Lesson 3 teaches the decomposition craft (compounds taken apart: components, connectives, values — and the parts' independence: each component keeps its own truth value).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the joining — simple, compound, component, connective — is the grammar Module 2 computes with.",
    workedIntro: "The worked examples run the grammar: the market's morning call decomposed; StallLine's rule parsed into components and connective; and the parts' independence tested (one component flips, the compound's fate watched).",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Define a simple statement: ONE claim, no joins inside ('the crate has arrived').",
    "Define a compound statement: simples joined by connectives ('p AND q').",
    "Identify the components: the simples inside a compound (p, q — each with its own truth value).",
    "Identify the connective: the join's verb (AND, OR, NOT — with XOR waiting in Module 2).",
    "Parse StallLine's rule: 'if p AND q THEN orders' — the compound inside the app.",
    "Decompose market compounds: the order card's OR, the awning's NOT-in-disguise.",
    "State the parts' independence: each component keeps its own truth value, whatever the compound's fate.",
    "Preview the computation: a compound's value is COMPUTED from its components' values (Module 2).",
    "Write compounds in notation: 'p AND q', 'NOT p', 'p OR q' — the names doing the joining.",
    "Sort five market sentences into simples and compounds — the grammar's first read.",
  ],

  familiar: {
    paras: [
      "The morning call, parsed. Amara's Tuesday call — 'crate's in and till's open, so we're taking orders!' — gets the Dee treatment on the whiteboard: 'p AND q — so: orders.' Ben sees the sentence split cleanly: two SIMPLE statements (p = the crate has arrived; q = the till is open), one CONNECTIVE (AND — the join's verb), and the conclusion (orders — the action). 'Your market has been speaking compound statements all along,' Dee says. 'StallLine's rules are just these calls, written down.' The whiteboard grows: the order card's 'rolls OR buns, while stocks last'; the awning's 'no card, no sale' (NOT p — a negation in market clothes); the app's big rule (if p AND q, THEN orders).",
      "The compound's secret comes out at the window. Ben asks the sharp question: 'when is \"p AND q\" true?' Dee flips it to the machine: 'the app answers that every second. AND is a JOIN with a strict contract: true only when BOTH components are true. Monday 9am: p T, q T — p AND q is T, orders flow. Tuesday 5am: p F — p AND q is F, orders stop, whatever q says.' The insight lands: the compound's value is not a new opinion — it is COMPUTED from the components' values by the connective's contract. Module 2 will tabulate every contract; today the idea lands: compounds are machines built from parts.",
      "And the parts' independence becomes the week's quiet lesson. Wednesday: the till breaks at noon (q: F) — and Ben watches p stay T (the crate still on the doorstep). 'The compound died,' Amara says, reading OPEN: FALSE, 'but the PARTS did not: the crate does not vanish because the till broke. Each component keeps its own truth value; only the JOIN changes.' The sentence is the lesson: compounds live and die by their parts' values, but the parts are independent citizens — and reasoning that respects the independence (checks each part on its own) never confuses a broken join with a broken world.",
    ],
    transition: "We begin with the simple: the claim that stands alone.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The simple, the compound, and the join",
      paras: [
        "This lesson defines the grammar. The simple statement makes ONE claim; the compound joins simples with a connective; the components keep their own values — and the compound's value is COMPUTED from them (Module 2's contract, planted).",
      ],
      concepts: [
        {
          term: "The simple statement — one claim, standing alone",
          what: "A SIMPLE statement makes exactly ONE claim: 'the crate has arrived' (p); 'the till is open' (q); 'it is Tuesday' (r). The simple's test: no join inside — no AND, OR, NOT stitching it to another claim; the sentence asserts one thing, checkable at one source. The simple's form at the formal layer: it IS a named proposition (Chapter 3's p, q, r) — the simples are the propositions, viewed as BUILDING BLOCKS. The simple's value: its own, read from the world, independent of every other statement's value.",
          why: "Because the simple is the course's atom: compounds, rules, tables and arguments are all BUILT from simples, the way Course 3's expressions were built from numbers — and the atom's independence (each claim checked at its own source) is what makes the building honest. The beginner's job at this layer is deceptively small and deeply important: see the simples clearly, before the joins arrive.",
          where: "Every sensor-line and record-claim of the working world; the app's conditions (each a simple); the course's notation.",
          connects: "Chapter 3's propositions (the simples, named); the compound (next concept: the building); Module 2's operations (the joins' contracts).",
          how: "Pick out three simples from the stall: p = 'the crate has arrived' (one claim — the doorstep); q = 'the till is open' (one claim — the counter); r = 'it is Tuesday' (one claim — the calendar). The test run on each: no join inside — atoms, three.",
        },
        {
          term: "The compound statement — simples joined by a connective",
          what: "A COMPOUND statement joins two or more simples with a CONNECTIVE: 'the crate has arrived AND the till is open' (p AND q); 'rolls OR buns, while stocks last' (an OR); 'no card, no sale' (NOT p, in market clothes). The compound is ONE sentence making a JOINED claim — its truth depends on its parts AND the join's contract. The compound's anatomy, always: the components (the simples inside), the connective (the join's verb), and the computed value (Module 2's work).",
          why: "Because the compound is where logic's power begins: single claims are the market's facts; compounds are the market's RULES ('if p AND q, orders') — the working world's decisions all live in compounds. The anatomy's discipline (components, connective, value) also sets up the whole of Module 2: each connective gets its contract tabulated, and the compound's value becomes arithmetic on TRUE and FALSE. The learner who can PARSE a compound owns the input to all of it.",
          where: "Every rule, promise and condition of the working world; StallLine's grey rules; Module 2's whole business.",
          connects: "The simple (the parts); the connective (next concept: the verb); Module 2's contracts (the value, computed).",
          how: "Build three compounds from the stall's simples: p AND q (the morning call); p OR s ('crate or awning — one of them missing, call me': the OR); NOT r ('it is not Tuesday — the quiet-day discount applies'). Three joins, three compounds: the grammar, working.",
        },
        {
          term: "The connective — the join's verb",
          what: "The CONNECTIVE is the word doing the joining: AND (both must hold), OR (at least one), NOT (the flip — technically a one-place connective, operating on a single simple), and XOR (exactly one — Module 2's arrival). The connective's role: it is the compound's CONTRACT — it says how the components' values combine into the compound's value. The connectives' shapes at the market: AND in the morning call; OR on the order card; NOT in the awning's 'no card, no sale'. The connective is the verb of the join; the components are its subjects.",
          why: "Because the connective is where the logic LIVES: two simples sitting side by side are just two claims; the connective makes them a machine ('p AND q' computes; 'p, q' merely lists). The contracts differ — AND demands both, OR accepts either, NOT flips, XOR wants exactly one — and Module 2's whole job is tabulating those contracts exactly. The learner who hears the connective in a sentence ('and... or... not...') hears the machine engaging.",
          where: "Every rule's join; the working world's fine print ('cash or card', 'no refunds without receipts'); Module 2's tabulations.",
          connects: "The compound (the connective's product); Module 2's contracts (AND, OR, NOT, XOR — each tabulated); the decomposition (the verb, found).",
          how: "Hear the verbs in three market sentences: 'crate's in AND till's open' (AND — both demanded); 'rolls OR buns' (OR — either accepted); 'no card, no sale' (NOT — the flip, disguised). Three sentences, three verbs: the join, audible.",
        },
        {
          term: "The computed value — the compound as a machine",
          what: "The chapter's deep idea: a compound's value is not a NEW opinion — it is COMPUTED from its components' values by the connective's contract. 'p AND q' at p T, q T computes T; at p F (whatever q), it computes F. The machine-view: feed the parts' values, the connective runs, the compound's value falls out. The computed value's consequence: two people who agree on the parts' values and the connective MUST agree on the compound — the computation removes the arguing.",
          why: "Because the computed value is what makes logic ARITHMETIC (Boole's gift, arriving): the market's morning call is not a vibe ('feels open to me') but a computation (p T, q T, AND-contract → T — orders). The consequence — agreement forced by the parts — is the working world's peace-treaty: disputes about compounds dissolve into disputes about parts (checkable) plus contracts (tabulated). Module 2 tabulates; Module 3 formalises; today the idea lands: compounds are machines.",
          where: "Every dashboard's computed status; every rule's firing; Module 2's whole business; Boole's algebra (the idea, historical).",
          connects: "The connective's contract (the machine's rule); Module 2 (the contracts, tabulated); Chapter 1's Boole (the idea's father).",
          how: "Run one machine live: 'p AND q' — Monday (p T, q T): the contract demands both — T, orders flow. Tuesday 5am (p F, q T): the contract fails on one — F, orders stop. Two runs, one contract: the machine, felt — and the arguing gone.",
        },
      ],
      figure: {
        file: "lg_m1_ch4_fig1_grammar.png",
        caption: "Figure 1.8 — The grammar of joining: the simple (p, q, r — one claim each, atoms with independent values); the compound built ('p AND q' — the morning call, parsed); the connective as the join's verb (AND in the call · OR on the order card · NOT in 'no card, no sale'); and the computed value ('p AND q': p T q T → T — orders flow; p F → F, orders stop — the machine, run).",
        reading: [
          "Reading the picture: the left panel is the atom — three simples on their shelves (p, q, r), each with one claim, one source, one independent value — and the test printed ('no join inside').",
          "Read the centre panel as the build: the morning call parsed into its anatomy (components: p, q; connective: AND; the action: orders) — and two more compounds beside ('rolls OR buns' — OR; 'no card, no sale' — NOT disguised).",
          "Use the right panel as the machine: 'p AND q' drawn as a hopper (parts' values in → the AND-contract → the compound's value out), two runs annotated (T,T → T: orders flow · F,T → F: orders stop), and the consequence printed ('agree on the parts and the contract, and the compound is not arguable').",
        ],
      },
      exercise: {
        title: "Exercise — Atoms, compounds, verbs",
        task: "Part one: pick three simple statements from your morning (one claim each, the test run). Part two: build two compounds from them (one AND, one OR) and name each connective. Part three: find one disguised NOT in your world ('no X without Y' or similar) and unmask it. Part four: run one compound-machine twice (two value-sets, two computed outcomes).",
        hint: "Part one: e.g., 'the kettle is on' (p'); 'the mug is clean' (q'); 'the milk is in the fridge' (r'). Part two: p' AND q' ('tea is brewable'); p' OR r' ('a cup is possible'). Part three: e.g., 'no mug, no tea' → NOT q' (the flip, disguised). Part four: p' AND q' — kettle T, mug T → T (tea brews); kettle T, mug F → F (the mug blocks it).",
        solution: [
          "The atoms (my morning): 'the kettle is on' (p' — one claim, the light); 'the mug is clean' (q' — one claim, the shelf); 'the milk is in the fridge' (r' — one claim, the shelf). The test on each: no join inside — three atoms with independent values.",
          "The compounds: 'p' AND q'' — 'the kettle is on AND the mug is clean' (connective: AND — both demanded): tea is brewable. 'p' OR r'' — 'the kettle is on OR the milk is in the fridge' (connective: OR — either suffices for a cup of something). Two joins, two verbs, named.",
          "The disguised NOT: 'no mug, no tea' — unmasked: NOT q' ('the mug is not clean' → no tea). The market's clothes ('no X, no Y') are the flip in idiom — the connective heard beneath the proverb.",
          "The machine, run twice: p' AND q' — kettle T, mug T → the AND-contract holds → T (tea brews). Kettle T, mug F → the contract fails on one part → F (the mug blocks it; the kettle's virtue cannot carry it alone). Two runs, one contract — and no arguing: the parts decide.",
        ],
      },
    },
  ],

};
