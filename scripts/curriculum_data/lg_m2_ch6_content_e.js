// Course 4 (lg) — Module 2 Chapter 6 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the value, the producers, the flags, the diploma — tested from defining to tracing to rendering. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Define a Boolean in one sentence, and list its two members.", hint: "A value of its own kind, like a number but with exactly two members: TRUE and FALSE — storable, copyable, comparable, passable." },
      { q: "B2. Compute the comparisons: 7 > 5; 3 == 4; 12 >= 12; 'cat' != 'dog'; 0 < 1. Which are the numbers' gift to logic?", hint: "TRUE; FALSE; TRUE; TRUE; TRUE. All five are comparisons — Boolean producers: numbers (or strings) in, truth out. The bridge from Course 2's arithmetic into Course 4's logic." },
      { q: "B3. Name the lineage's three names with their years and one gift each — and say which one this chapter finally visited in full.", hint: "Aristotle (~350 BCE): reasoning's shape. Boole (1854): reasoning's values — true and false as quantities. Shannon (1937): reasoning's body — the switches. This chapter visits Boole in full (the value named) and Shannon in full (the silicon) — the lineage complete." },
    ],
    intermediate: [
      { q: "I1. Transcribe into the machine's shorthand and compute: 'the stall is trading if the crate has arrived and the till is open, and it is not a holiday' — on a normal Tuesday (crate T, till T, holiday F).", hint: "trading = crate AND till AND (NOT holiday) → T AND T AND (NOT F) → T AND T AND T = TRUE: trading, on pure variables — the sentence was the seed, the variable is the crop." },
      { q: "I2. The flag row of a parcel: ordered T, dispatched T, delivered F, signed F. Compute 'on its way' = dispatched OR delivered, and 'complete' = delivered AND signed. Then say which flag a courier's scan writes, and which the doorstep writes.", hint: "On its way: T OR F = TRUE. Complete: F AND F = FALSE. The courier's scan writes 'delivered'; the doorstep (the signature) writes 'signed' — each fact has its writer, and the rules read the memory." },
      { q: "I3. Render and run: your gym habit across five days is [T, F, T, F, T]; early starts are [T, F, F, F, T]. Run 'strong day' = gym AND early across the week, and state the count.", hint: "Column by column: (T,T)=T · (F,F)=F · (T,F)=F · (F,F)=F · (T,T)=T → [T, F, F, F, T]: two strong days — a truth table, run on your own week." },
    ],
    challenging: [
      { q: "C1. The toggle design. The team wants: 'the new checkout for everyone EXCEPT legacy browsers, and always for admins so they can see what is breaking.' Write the guard, name every part (flag, coat, override arm), and compute it for: (a) a modern-browser regular user with the flag ON; (b) a legacy-browser regular user with the flag ON; (c) a legacy-browser admin with the flag OFF.", hint: "Guard: (new_checkout AND NOT legacy_browser) OR is_admin. (a) (T AND NOT F) OR F = (T AND T) OR F = TRUE — new checkout. (b) (T AND NOT T) OR F = (T AND F) OR F = FALSE — old checkout: the coat protected them. (c) (F AND F) OR T = F OR T = TRUE — admin sees it even with the flag off: the override arm, doing its job." },
      { q: "C2. The full pipeline. The slate holds: queue seven, threshold five, buns baked twelve, buns sold eleven, hour nine (before noon). Build the pipeline end to end: the comparisons that produce the flags, the flags stored, the compound that decides 'call the runner' (queue long AND before noon, OR the buns nearly gone — fewer than two left), and the verdict. Name each stage's craft by its module.", hint: "Comparisons: queue_long = 7 > 5 → T; morning = 9 < 12 → T; buns_low = (12 - 11) < 2 → 1 < 2 → T. Flags stored: three Booleans. Compound: (queue_long AND morning) OR buns_low → (T AND T) OR T = T. Verdict: call the runner. Stages: comparisons (Course 2 → Course 4's bridge), flags (this chapter), compound (Chapters 1-5's belt) — arithmetic to behaviour, the whole module in one pipeline." },
      { q: "C3. Essay: the value and the machine. Tell the module's closing story — the looking glass, the flags, Shannon's copper, the rendered atlas — and argue the thesis: that naming the Boolean completes the module's transformation from craft to system: statements became values, values became memory, memory became behaviour, and behaviour became operable business. Close with the diploma (OPERATED) and the bridge: what Module 3's tables add that one-case-at-a-time never could.", hint: "The story: the console's last room shows Ben the value itself — TRUE, stored, copied, compared; the flags remember, the toggles operate, Shannon's switches carry it in silicon; the atlas renders the course's first artifact machine-readable, and one rule runs a whole week. The thesis: Module 1 gave the statements; this module gave their arithmetic and THEN their data-hood — the Boolean is where logic stops being a calculator and becomes a system: state (flags), behaviour (guards), operations (toggles), and business (rollbacks, rollouts). The diploma: SORTED, NAMED, VALUED, JOINED, NEGATED, OPERATED — six stamps, one two-way dictionary. The bridge: the tables compute every case at once, prove the laws (the mirror, named), and open the road from craft toward proof." },
    ],
  },

  revision: [
    "A Boolean: a value of its own kind with exactly two members — TRUE and FALSE. Not a number, not a word: the third kind of thing.",
    "The value's verbs: store, copy, compare, pass — and the kind discipline (TRUE + 1 is a type error; the worlds bridge only through comparisons).",
    "Boole (1854, The Laws of Thought): true and false as quantities you compute with — logic becomes algebra, ninety years before a machine could run it.",
    "Shannon (1937): the algebra on switches — TRUE a voltage, FALSE none; series computes AND, parallel computes OR, inverted wiring computes NOT.",
    "The lineage, complete: Aristotle's shape (~350 BCE), Boole's values, Shannon's body — the craft, the arithmetic, the machine.",
    "Comparisons are Boolean producers: numbers in, truth out (7 > 5 → TRUE) — the bridge from Course 2's arithmetic into logic.",
    "The comparison operators: > < == != >= <= — six little machines, the busiest bridge in every system.",
    "Statements became values: Module 1's p is a variable now — the sentence was the seed, the variable is the crop.",
    "A flag is a Boolean that remembers one fact for the system; the flags together are the system's state.",
    "Each fact has its writer (a check, a computation, a human) and its readers (the guards) — the value's economy.",
    "A feature toggle is a flag that turns behaviour on or off without a re-release: the guard that ships with the product.",
    "The kill switch is the toggle's emergency use: one flag, one setting, seconds — the Boolean running the release.",
    "The toggle is a compound condition wearing a settings screen: sweep it, bracket it, two-trace it like any other guard.",
    "Read a flag as a named fact, never a verdict: 'fraud_suspected is TRUE' — the value describes; the name says what.",
    "Module 1's atlas renders as Boolean rows — machine-readable — and one rule runs across a whole week: a truth table, previewed.",
    "The belt of five, audited: AND (both, one case, width 1) · OR (any one, three cases, width 3) · NOT (the swap, inverts, referee) · XOR (exactly one, disagreements, width 2) · COMBINE (stack, brackets, inward).",
    "The diploma: SORTED · NAMED · VALUED · JOINED · NEGATED · OPERATED — the two-way dictionary (speech to ink, ink to speech), certified.",
    "The bridge to Module 3: the truth tables — every case at once, equivalence proven (the mirror, named De Morgan), simplification safe — craft becoming exact, and exact becoming the road to proof.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the Boolean is the unit of deployment truth. Every feature conversation ends in flags — 'on for whom, under what conditions, rolled back how fast' — and the FDE who can read a toggle list as a belt of compounds (this flag, that coat, an override arm) runs the rollout: gradual (TRUE for 5% of users), reversible (one setting, seconds), and auditable (the guard, swept and two-traced, pasted in the runbook). The two-way dictionary is the customer-facing half: their sentences become the flags' names, and the flags' verdicts become sentences they can act on — the treaty of Chapter 5, operating at business speed.",
    "Programming: the Boolean type (bool, boolean, Boolean) and its operators are the language's native tongue, and the comparisons are its busier half: every loop condition (i < n), every filter (item.active), every guard (user && user.isAdmin) is a pipeline of producers and belt operations. The type error is the compiler teaching the kind discipline, and the coercion quirks (truthy/falsy) are the reason senior teams write === and refuse clever tricks: the value's two members are exact, and the code that respects them reads forever. Feature flags ship as configuration parsed into Booleans at startup — the settings screen is Chapter 6, running in every build.",
    "Data work: every query's WHERE is a Boolean factory — comparisons produce truth per row, AND/OR join the conditions, and the index is the database's way of pre-computing some of the flags. Columns of type boolean are the stored facts (is_active, is_deleted, has_consent), and the derived columns are the computed flags (sold_out as a view over stock — the toggle, in the schema). The rendered atlas is the analytics pattern: facts as 0/1 columns over time, rules run across the matrix — every retention grid and cohort table is Module 1's atlas, rendered, at scale.",
    "AI: the model's guard-rails are Boolean pipelines — the classifier emits IS_SPAM: TRUE, the policy checks (PII AND NOT whitelisted) route the message, and the feature gates decide which model answers (fast OR accurate, under cost conditions). The Boolean's honesty matters most here: a probability becomes a decision at one threshold (score > 0.7 — a comparison, the busiest bridge), and the threshold IS a business rule wearing a number. The eval harness is the two traces at scale: the case that must pass, the case that must not — and the dashboard's 'PASS: TRUE' is this chapter's value, certifying the module's every page.",
    "Your next step in this course: Module 3 — Truth Tables and Logical Equivalence, beginning with 'What Is a Truth Table?'. Every case at once: the walks you did by hand, laid out completely; the laws — the mirror from Chapter 3, named De Morgan and proven; and the equivalence that makes simplification safe. The belt stays lit; the tables begin.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "A Boolean is a value of its own kind — like a number, but with exactly two members — that can be stored in a variable, copied, compared, passed around a system, and computed on by the belt's operations.",
        "Its two members: TRUE and FALSE. Not 'yes, roughly' and 'probably not' — two exact values, the only two nouns in the algebra's universe, named for George Boole.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Computed: 7 > 5 → TRUE. 3 == 4 → FALSE. 12 >= 12 → TRUE. 'cat' != 'dog' → TRUE. 0 < 1 → TRUE. Four TRUEs and one FALSE, each a value in its own right.",
        "All five are comparisons — the numbers' (and strings') gift to logic: values in, truth out. They are the bridge from Course 2's arithmetic into Course 4's algebra, and almost every Boolean in the wild was born on it.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The lineage: ARISTOTLE (~350 BCE) — reasoning's SHAPE: the syllogism, premises feeding a conclusion, checkable. BOOLE (1854) — reasoning's VALUES: true and false as quantities you compute with; The Laws of Thought; logic becomes algebra.",
        "SHANNON (1937) — reasoning's BODY: Boole's algebra on electrical switches; TRUE a voltage, FALSE none; every processor since. This chapter visits Boole in full (the value, named and held) and Shannon in full (the silicon) — the lineage's three gifts, complete.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The transcription: trading = crate AND till AND (NOT holiday) — three variables, two ANDs, one coat; the spoken 'and it is not a holiday' becomes the flip at the end of the chain.",
        "Computed on the normal Tuesday (T, T, F): NOT F = TRUE → T AND T AND T = TRUE — the stall is trading, computed on pure variables with no English anywhere in the line.",
        "The promotion, named: Module 1's statement ('the stall is trading if...') was the seed; the variables are the crop — and any future morning recomputes the same line from the new values without re-asking the sentence.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "'On its way' = dispatched OR delivered = T OR F = TRUE — the parcel is moving; the tracker's TRUE carried the rule (one true is decisive).",
        "'Complete' = delivered AND signed = F AND F = FALSE — both legs outstanding; the doorstep has not yet been reached (one false is fatal, twice over).",
        "The writers: the courier's scan writes 'delivered' (their system's fact); the doorstep writes 'signed' (the recipient's fact). Each flag has exactly one writer and several readers — the value's economy, and the reason the parcel's story can be computed from memory instead of re-checked from the world.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Rendered: gym = [T, F, T, F, T], early = [T, F, F, F, T] — two facts, five days, ten Booleans: the week, machine-readable.",
        "'Strong day' = gym AND early, column by column: Mon (T AND T) = T · Tue (F AND F) = F · Wed (T AND F) = F · Thu (F AND F) = F · Fri (T AND T) = T.",
        "The count: two strong days — Monday and Friday — found by running one rule across a week of stored values, with the world consulted once per cell and never again. The grid IS a truth table (facts down, cases across), and building one on your own week is Module 3's whole method, previewed personally.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The guard, written: (new_checkout AND NOT legacy_browser) OR is_admin — the flag (new_checkout: the business switch), the coat (NOT legacy_browser: the technical safety), the override arm (is_admin: the team always sees it).",
        "(a) The modern-browser regular user, flag ON: (T AND NOT F) OR F = (T AND T) OR F = TRUE OR F = TRUE — the new checkout: the flag did it.",
        "(b) The legacy-browser regular user, flag ON: (T AND NOT T) OR F = (T AND F) OR F = F OR F = FALSE — the old checkout: the coat protected them from a design their browser cannot render. The flag being ON was not enough — the coat was load-bearing.",
        "(c) The legacy-browser admin, flag OFF: (F AND F) OR T = F OR T = TRUE — the new checkout anyway: the override arm did its job, and the admin sees what is breaking even with the feature dark. Three users, three verdicts, one compound — the toggle, designed and computed.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Stage one — the comparisons (Course 2's numbers into Course 4's truth): queue_long = (7 > 5) → TRUE. morning = (9 < 12) → TRUE. buns_low = ((12 - 11) < 2) → (1 < 2) → TRUE.",
        "Stage two — the flags stored (this chapter): queue_long, morning, buns_low — three Booleans, the morning's remembered facts, each born from a comparison of the slate's numbers.",
        "Stage three — the compound (the belt): 'call the runner' = (queue_long AND morning) OR buns_low = (T AND T) OR T = T OR T = TRUE.",
        "The verdict, and the module map: call the runner. The pipeline ran arithmetic (the counts), comparisons (the bridge), flags (the memory), and the belt (the compound) — arithmetic to behaviour in one worked example, with every stage's craft named by its module: Course 2, this chapter, Chapters 1-5. The whole course so far, on one slate.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The story: the console's last room is a looking glass, not a tool. Dee shows Ben the value itself: is_open = (crate AND till) — and what sits in the variable is TRUE, a thing that can be stored, copied, compared, and refused an arithmetic it does not belong to (TRUE + 1: a type error, the machine's own kind discipline). Boole's idea, 172 years old, is now Ben's variable. The flags remember (in_stock, banned, paid — each fact with its one writer and its guard-readers); the toggles operate (checkout_v2, the new design — rolled out by a flag, rolled back by a setting, the Boolean running the release); Shannon's copper carries it all (series AND, parallel OR, inverted NOT — the belt in silicon, a billion switches deep); and the atlas renders — Module 1's five-by-five week becomes rows of TRUE and FALSE, and one rule runs the whole week: closed Wednesday, found by computation, the world consulted once per cell and never again.",
        "The thesis, argued: naming the Boolean completes the module's transformation from craft to system. Module 1 made the statements checkable (SORTED, NAMED, VALUED); this module gave their arithmetic (the belt: JOINED, NEGATED, OPERATED) and then — the closing move — gave the arithmetic's products a life of their own: statements became VALUES (variables), values became MEMORY (flags), memory became BEHAVIOUR (guards reading state), and behaviour became OPERABLE BUSINESS (toggles, rollbacks, rollouts — the flag flipping a market). Without the value, the module is a calculator: same inputs, same answer, no memory, no operation. With it, the course's logic enters the world's systems and runs them — which is what a digital foundations course was for.",
        "The diploma, taken: six stamps — SORTED · NAMED · VALUED · JOINED · NEGATED · OPERATED — and the certification behind the stamp is the two-way dictionary, demonstrated both directions on the stall's own rules: Amara's spoken sentence to a computed compound (speech to ink), and the console's guard to a plain-English promise (ink to speech). The FDE's core literacy, earned module by module and testable on demand.",
        "The bridge, crossed: one-case-at-a-time is honest but partial — the module traced chosen mornings, and Module 3 will show every morning at once. The truth table is the belt's walks, laid out completely (every operation, every compound, every case in one grid); equivalence becomes provable (two expressions, two columns, row-by-row — the mirror from Chapter 3, named De Morgan and PROVEN); simplification becomes safe (a shorter expression with the same table); and design becomes verifiable (a rule's whole behaviour visible before it ships). Craft becomes exact; exact becomes the road to proof — the course title's promise, one room away. OPERATED; onwards.",
      ],
    },
  ],

};
