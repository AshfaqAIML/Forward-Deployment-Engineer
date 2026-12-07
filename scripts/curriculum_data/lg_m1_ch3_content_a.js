// Course 4 (lg) — Module 1 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (the proposition and its value).
// Logic checks in scripts/lg_m1_math_check.py.

module.exports = {

  meta: {
    course: "Logic, Sets and Proof",
    courseId: "Course 4 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Foundations of Logic",
    chapter: "Propositions and Their Truth Values",
    coverTitle: "Propositions and Their Truth Values",
    coverMeta: [
      "Module 1 — Foundations of Logic · Chapter 3 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 2's statements — now named (p, q) and valued (T/F) formally",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 4 · Logic, Sets and Proof — Module 1, Chapter 3: Propositions and their truth values · FDE Academy",
    intro: {
      para: "The statement gets its formal name: a PROPOSITION — a claim that takes a truth value, written T (true) or F (false). The chapter teaches the naming craft (p = 'the crate has arrived'; q = 'the till is open' — letters that hold WHOLE statements, Course 3's habit carried upward) and the value discipline (the value is read from the world, one per proposition, per occasion). StallLine's dashboard is the chapter's mirror: OPEN: TRUE is a proposition's value, displayed.",
      para2: "The week's twist is context: 'it is Tuesday' is TRUE on Tuesday and FALSE on Wednesday — the sentence is one proposition wearing different values on different DAYS. The chapter fixes the discipline: name the proposition, FIX the context (which day? which stall? which moment?), then read the value. The context-less value is the beginner's classic confusion — and StallLine's sensors never make it, because they read the world at a moment.",
      para3: "Three lessons carry the chapter. Lesson 1 names the proposition and its value (T/F; the letter-names p, q; the value-table of the stall's five). Lesson 2 fixes the context (the walking values: 'today', 'here', 'now' — and the fixing that makes them checkable). Lesson 3 builds the week's value table (five propositions, five days — the matrix the whole course computes on) and hands the named propositions to Module 2.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the formal layer — proposition, truth value, T/F, the letter-names, context — is the notation Module 2 computes with.",
    workedIntro: "The worked examples run the formal layer: the stall's five propositions named and valued; the walking value fixed and read ('it is Tuesday', three days); and the week's value table built — five rows, five days, thirty values checked.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Define a proposition: a statement with its formal hat — a claim that takes a truth value, T or F.",
    "Name propositions with letters: p = 'the crate has arrived', q = 'the till is open' — the margin-note travels.",
    "Take a truth value from the world: T or F, one per proposition, per occasion — never from hope.",
    "Write the value pair: 'p: T (the slip)' — the proposition, its value, its check.",
    "Explain context-dependence: 'it is Tuesday' is T on Tuesday, F on Wednesday — one proposition, walking values.",
    "Fix the context before valuing: which day? which stall? which moment? — then the check-test runs.",
    "Build a value table: five propositions × five days — thirty values, each world-checked.",
    "Match propositions to the app: StallLine's conditions ARE propositions; its dashboard shows their values.",
    "State the hand-off: Module 2 computes ON named propositions (p AND q) — the names are its inputs.",
    "Keep the notation discipline: p and q name WHOLE propositions — never single words.",
  ],

  familiar: {
    paras: [
      "The naming ceremony. Dee's build-log has a habit: conditions are named before they are wired — 'p := crate_arrived', 'q := till_open'. Ben reads it as code-speak until Dee translates: 'p and q are NAMES for your statements — whole sentences, not words. p is \"the crate has arrived\"; q is \"the till is open\". When the rule says p AND q, it means both sentences, valued.' Amara writes the stall's five on the slate — p (the crate), q (the till), r (it is Tuesday), s (the awning is up), t (the queue is longer than five) — each with its margin-note. Course 3's craft returns, one floor up: letters that hold sentences now, not numbers.",
      "The walking value confuses Ben once. Monday's entry: 'r — it is Tuesday: T (the calendar).' Wednesday's entry: 'r — it is Tuesday: F (the calendar).' Same sentence, two values — 'is r broken?' Dee laughs: 'The proposition is the SENTENCE; the value is the SENTENCE-HERE-NOW. Tuesday made it true; Wednesday made it false. The value walks because the CONTEXT walks — fix the context (which day?) and the value sits still.' The discipline follows immediately: never write a bare value; write the pair — the proposition, the context-fixed value, the check.",
      "And the week's table makes the discipline visible. Five propositions, five days, a grid on the planner's wall: p and q mostly T (the deliveries come, the till opens), r T only on Tuesday, s T on market days, t dancing (T Thu-Sat, F Mon-Wed). Thirty values, each world-checked, the grid the stall's truth-atlas. 'Module 2 computes on this grid,' Dee says, tapping it: 'p AND q, p OR q — the joins run on named propositions and their values. Your table is the engine's fuel.' The formal layer, laid: named, valued, context-fixed — and ready to compute.",
    ],
    transition: "We begin with the naming: the proposition and its formal value.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The proposition and its value",
      paras: [
        "This lesson lays the formal layer. The proposition is the statement with its working hat (a claim that takes T or F); the letter-names (p, q, r) hold whole sentences; and the value-pair discipline (proposition: value — check) makes every label honest.",
      ],
      concepts: [
        {
          term: "The proposition — the statement's formal hat",
          what: "A PROPOSITION is Chapter 2's statement wearing its formal hat: a claim that takes a truth value. The chapter uses the words with their shading — STATEMENT for the sorting-floor work (statement vs question vs opinion), PROPOSITION for the valued work (the claim AS INPUT to reasoning and computing). The proposition's anatomy: the claim (a sentence), the value (T or F — one per occasion), the check (what settled it). Every proposition is a statement; the word 'proposition' signals that the value is in play.",
          why: "Because the second name earns its keep at the formal boundary: from here the course COMPUTES on claims (Module 2's joins, Module 3's tables) — and 'proposition' marks the material as valued, named, and ready. The learner who keeps the shading reads the course's register cleanly: Chapter 2 sorted speech (statements); this chapter and onward compute claims (propositions). The same citizen, two hats — like Course 3's variable and unknown.",
          where: "Every app's conditions and statuses; the course's formal layers (M2-M5); the working world's claims-on-record.",
          connects: "Chapter 2's statement (the sorting hat); the letter-names (next concept); Module 2's Boolean values (the proposition, computed with).",
          how: "Hat-check three sentences: 'how many crates?' — a statement-sorting refusal (not a proposition: no claim). 'The crate has arrived' — a statement, and NOW a proposition (claim ✓, value takeable ✓). 'The buns are the best' — refused twice over (no claim, no value). The hats, sorted.",
        },
        {
          term: "The letter-names — p, q, r hold whole sentences",
          what: "The naming craft: propositions get LETTER-NAMES — p = 'the crate has arrived', q = 'the till is open', r = 'it is Tuesday', s = 'the awning is up', t = 'the queue is longer than five'. The discipline: the letter names the WHOLE sentence (never a single word — 'p = crate' is a naming error), and the margin-note travels ('p = the crate has arrived' — written beside every use). The letters are Course 3's habit, one floor up: c held a number; p holds a claim. The names are chosen small (p, q, r — the tradition) or meaningfully (C for crate — allowed, noted).",
          why: "Because the letter-names are Module 2's INPUT FORMAT: the joins are written on names — 'p AND q', 'p OR q', 'NOT p' — and the tables of Module 3 tabulate them. Without the naming, every join would drag its full sentences behind it ('if the crate has arrived AND the till is open' — unwritable at scale); with the naming, reasoning becomes as compact as Course 3's algebra. The whole-sentence rule also prevents the classic corruption ('p = crate' leaves the claim ambiguous: arrived? fresh? counted?).",
          where: "Every logic textbook's p and q; the app's named flags (crate_arrived); Module 2-3's notation throughout.",
          connects: "Course 3's letters (the habit, one floor up); the joins (Module 2: the names, computed with); the margin-note (the naming's record).",
          how: "Name the stall's five, margin-notes travelling: p = 'the crate has arrived'; q = 'the till is open'; r = 'it is Tuesday'; s = 'the awning is up'; t = 'the queue is longer than five'. Then the error caught: 'p = crate' — WHOLE sentences, Dee says; 'p = crate' names a noun, not a claim. Five names, five claims: the alphabet of Module 2.",
        },
        {
          term: "The value-pair — proposition: value (check)",
          what: "The recording discipline: a proposition's value never travels alone — the PAIR is written: 'p: T (the slip)'; 'q: T (the counter)'; 'r: F (the calendar — Wednesday)'. The pair's three parts: the name (which proposition), the value (T or F, from the world), the check (what settled it). The discipline's origin: Chapter 1's notebook rule (no check, no label), formalised. The pair's yield: every label auditable — the value can be challenged ('q was F? the counter said OPEN...') and re-checked; the reasoning's material is inspectable at every step.",
          why: "Because the check-less label is the corruption-vector of all reasoning (hope substituting for the world), and the pair makes the corruption VISIBLE: a bare 'q: T' invites argument; 'q: T (the counter, 8:02)' invites re-reading. The working world runs on pairs — the sensor's timestamp, the receipt's line — because auditable claims are the only claims teams can build on. The pair is the course's first audit-trail.",
          where: "Every log-line and sensor-read (the pair, industrial); the notebook's entries; the course's every valuation.",
          connects: "Chapter 1's notebook (the pair, seeded); the checking habit (the check's slot); Module 3's tables (the values, tabulated).",
          how: "Write three pairs, checks travelling: 'p: T (the slip, 8:14)'; 'q: T (the counter, opened 8:30)'; 't: T (counted eleven, at eight)'. Then audit one: challenge 'q: T' — re-read the counter — the value stands. The pair, earning its audit-trail.",
        },
        {
          term: "The value is read, not decided — the world's authority",
          what: "The value-discipline's heart: T and F are READ from the world (the slip, the counter, the calendar) — never DECIDED by preference, convenience or habit. The reading's protocol: fix the context (which day? which stall? — Lesson 2's craft), run the check-test's check, take the value the world holds. The temptations, named and refused: the convenient value ('q: T because we need the orders'), the habitual value ('r: T — it's always Tuesday somewhere'), the hopeful value ('s: T — it will probably be up'). The dashboard's honesty (it reports the world) is the learner's honesty at the formal layer.",
          why: "Because the read-not-decide rule is where logic's accuracy is WON or LOST: every join, table and argument downstream computes on the values fed in — a decided (not read) value poisons the whole computation while looking official. The three temptations are the working world's three poisons (the convenient flag, the stale assumption, the hopeful guess), and naming them here arms the learner for every later module. The world's authority is not a slogan; it is the input-hygiene of all reasoning.",
          where: "Every valuation in the course; the working world's sensor-discipline (report, do not wish); the three beats' honesty.",
          connects: "Chapter 1's dashboard (the rule, formal); the checking habit (the read); the value-pair (the read, recorded).",
          how: "Refuse three temptations aloud: convenient ('q: T because orders matter' — NO: the counter read it) · habitual ('r: T — always' — NO: the calendar says Wednesday) · hopeful ('s: T — probably' — NO: the awning is DOWN at six). Three refusals, one rule: values are read, not decided.",
        },
      ],
      figure: {
        file: "lg_m1_ch3_fig1_names.png",
        caption: "Figure 1.5 — The proposition and its value: the formal hat (statement → proposition: claim, value, check); the letter-names (p = the crate has arrived · q = the till is open · r = it is Tuesday · s = the awning · t = the queue — whole sentences, margin-noted); the value-pair ('p: T (the slip, 8:14)'); and the reading discipline (values read from the world — the convenient, habitual and hopeful values refused).",
        reading: [
          "Reading the picture: the left panel is the hat — the statement drawn twice (sorting-hat: statement vs question vs opinion; working-hat: proposition with its claim, value and check) and the shading printed ('proposition = the statement, valued and named').",
          "Read the centre panel as the naming: the stall's five propositions with their letter-names and margin-notes (p, q, r, s, t — each holding a WHOLE sentence), and the naming-error crossed ('p = crate' — a noun, not a claim).",
          "Use the right panel as the value: three value-pairs written ('p: T (the slip, 8:14)' · 'q: T (the counter, 8:30)' · 't: T (counted eleven)') and the three temptations refused beneath (convenient · habitual · hopeful — each crossed, the rule printed: 'values are read, not decided').",
        ],
      },
      exercise: {
        title: "Exercise — Names, pairs, the read",
        task: "Part one: name five propositions from your week (letter-names, whole sentences, margin-notes). Part two: take each one's value TODAY with the pair-discipline (name: value — check). Part three: catch yourself once — find a value you WROTE from hope or habit, re-read it from the world, and correct the pair.",
        hint: "Part one: e.g., p = 'the kettle is on'; q = 'the inbox holds twelve'; r = 'today is Friday'; s = 'the window is shut'; t = 'the soup is hot'. Part two: pairs with checks (the light; the count; the calendar...). Part three: e.g., 'r: T (habit — it feels late in the week)' → re-read: the calendar says Thursday — 'r: F (the calendar)'.",
        solution: [
          "The names (my week): p = 'the kettle is on'; q = 'the inbox holds twelve'; r = 'today is Friday'; s = 'the window is shut'; t = 'the soup is hot' — five letters, five WHOLE sentences, every margin-note written. The naming-error avoided: no letter holds a bare noun.",
          "The pairs: 'p: T (the light is green)'; 'q: T (counted, 9:04)'; 'r: F (the calendar — Thursday)'; 's: T (the latch, checked)'; 't: T (the mug, steaming)'. Five pairs, five checks — every value auditable, every claim inspectable.",
          "The catch: my first draft had 'r: T (it feels like Friday)' — hope wearing a label. Re-read from the world: the calendar says THURSDAY. Corrected pair: 'r: F (the calendar)'. The catch is the craft working: the temptation named (hopeful), the world re-consulted, the pair corrected — the read-not-decide rule, earning its keep on me.",
        ],
      },
    },
  ],

};
