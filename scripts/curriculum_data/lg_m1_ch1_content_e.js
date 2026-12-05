// Course 4 (lg) — Module 1 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the dashboard, the argument, the road — tested from sorting to dissecting to notebook-keeping. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Sort six sentences (statement or not, the test applied): 'the kettle is on'; 'what time is it?'; 'close the door'; 'the bus is late'; 'this soup is lovely'; 'the parcel came'.", hint: "Statement (the light), question, command, statement (the timetable), opinion (taste), statement (the doorstep)." },
      { q: "B2. Read the dashboard: crate TRUE, till TRUE — what does StallLine show? Crate FALSE, till TRUE — what, and why?", hint: "Both TRUE → the join holds → OPEN: TRUE. Crate FALSE → the join fails on its first condition → OPEN: FALSE (the till's TRUE cannot save it: AND demands both)." },
      { q: "B3. Name the history's three stops with one gift each.", hint: "Aristotle (~350 BCE): the argument's shape — premises → conclusion, checkable. Boole (1854): TRUE and FALSE as values you compute with. Shannon (1937): switches — logic becomes circuits, and every machine since." },
    ],
    intermediate: [
      { q: "I1. Write one rule from your day in StallLine's shape (conditions, join, action) and trace one TRUE case and one FALSE case through it.", hint: "E.g., 'if the kettle is on AND the mug is clean, tea is possible': kettle TRUE + mug TRUE → tea possible; kettle TRUE + mug FALSE → join fails → no tea (AND demands both)." },
      { q: "I2. Dissect the market argument: 'The queue passed five at eight. The queue passed five every day this week. So tomorrow it will pass five.' — premises, conclusion, hinge; then the three beats.", hint: "Premise 1: passed five at eight (statement). Premise 2: passed five all week (statement). Conclusion: tomorrow too (hinge: 'so'). Beats: premises true ✓; following — strong (five days running) but not FORCED (tomorrow is not this week) — the honest note: probable, not certain; alternatives — a holiday could empty the street ✓. The verdict: a good bet, not a proof — and knowing the difference is the craft." },
      { q: "I3. Construct one invalid argument from true premises (a leap like the awning's), then run the three beats to catch it.", hint: "E.g., 'the neighbour signed for my parcel. The neighbour likes biscuits. So the neighbour took a biscuit from my parcel.' Beats: premises true ✓; following ✗ (signing ≠ opening); alternatives ✓ (the parcel may be unopened): INVALID — found at beats 2-3." },
    ],
    challenging: [
      { q: "C1. The full sort and read: take six sentences from your own day — at least one statement, one question, one command, one opinion — and for each: the check-test result, and (for statements) the value with its check.", hint: "E.g., 'the kettle is on' — statement, TRUE (the light); 'what time is it?' — question: no truth value; 'close the door' — command: none; 'this soup is lovely' — opinion: outside; 'the inbox is empty' — statement, FALSE (twelve unread); 'the bus is late' — statement, TRUE (the timetable)." },
      { q: "C2. The validity discussion: explain precisely why 'true premises' and 'valid argument' are different achievements — using the awning-leap (true premises, invalid) and one invented case of FALSE premises with a VALID shape ('if the moon is made of cheese, then the moon is edible; the moon is made of cheese; so the moon is edible'). What does each mistake get wrong?", hint: "The awning-leap: the sentences are true but the following has a gap (alternatives exist) — a truth-error in the STEPS. The cheese argument: the steps are honest (if P then Q; P; so Q — the shape is valid), but premise 1 is false — a truth-error in the MATERIAL. The lesson: validity is about the shape of the following; truth is about the world — arguments need both, and each can fail alone." },
      { q: "C3. Essay: the app and the craft. Tell the chapter's story — StallLine's arrival, the dashboard's two words, the slate's argument, the history's three stops — and argue the chapter's thesis: that logic is the grammar of reasoning (not opinion, not new arithmetic), that the market has always used it unnamed, and that naming it makes reasoning CHECKABLE. Close with the road (foundations → operations → tables → ifs → sets → proof) and what the notebook's three statements will become.", hint: "The story: the dashboard's two-word discipline (statements, values from the world); the statement-test's sorting (mush cut clean); the argument's anatomy (premises, conclusion, the hinge) and the three beats (validity findable); the history (Aristotle's shape, Boole's algebra, Shannon's switches — the app as the craft at scale). The thesis: opinions are outside; the shape is checkable; naming converts 'I think' into 'here is why — check it'. The road: the notebook's statements become M2's joined material, M3's table rows, M4's conditioned promises, and one day, the premises of a proof." },
    ],
  },

  revision: [
    "Logic: the craft of clear reasoning — statements made, joined honestly, conclusions that follow, checkable step by step.",
    "A statement: a sentence definitely TRUE or definitely FALSE — checkable, never both, never neither.",
    "The check-test: 'could I, in principle, check this?' — yes: statement; no (taste): opinion, outside.",
    "Not statements: questions (no value), commands (no value), opinions (no check) — sentences, but not logic's material.",
    "The truth value comes FROM the world: the doorstep, the calendar, the counter — never from hope.",
    "The dashboard: OPEN: TRUE / OPEN: FALSE — two words, no opinions; it reports the world, it does not decide it.",
    "The rule's anatomy: conditions (statements) + join (AND...) + action (what fires) — 'if crate AND till, orders accepted'.",
    "An argument: premises feeding a conclusion — the arrow, hinged by 'so'.",
    "Valid: the conclusion FOLLOWS — if the premises are true, the conclusion cannot be false. About the steps, not the beliefs.",
    "Invalid (the leap): true premises, a gap between them and the conclusion — found at beat 3 (the alternatives).",
    "The three beats: premises (statements? true?) · following (does it follow?) · alternatives (could the conclusion fail anyway?).",
    "True premises ≠ valid argument: the awning-leap has true sentences and a gap; the cheese argument has an honest shape and a false premise. Both achievements are separate.",
    "The boundary: no opinions (outside, politely); no new arithmetic (the same checking habit, new subject) — logic is the grammar of reasoning.",
    "The gifts: clarity (mush cut clean) · the app (rules readable) · proof (the title's promise, the destination).",
    "The road: foundations (M1) → operations (M2) → truth tables (M3) → conditionals and quantifiers (M4) → sets (M5) → proof (the destination).",
    "The notebook: three statements, each with its value and the check that settled it — the course's material, collected from your own world.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): StallLine IS the FDE's job in miniature — the customer's mush ('we're basically open') is cut into deployable statements ('crate received' TRUE/FALSE), the rules are the feature flags ('if crate AND till, accept orders'), and the three beats are the code-review (are the conditions real? does the action follow? what else could explain it?). The validity-versus-truth distinction is the field's daily bread: a correct implementation of the wrong rule (valid shape, false premise) ships broken features with passing tests.",
    "Programming: every if-statement is StallLine's rule — conditions (Boolean expressions), the join (&&, ||, !), the action (the branch). The dashboard is the program's state (isOpen: true), the statement-test is the type-check (only Booleans allowed in conditions), and the three beats are the debugging ritual (are the inputs right? does the logic follow? what other path could produce this?). Boole's algebra is the language's native tongue; Shannon's switches are the CPU's.",
    "Data work: every dashboard metric is a statement with a truth value (SLA_MET: TRUE), every alert rule is StallLine's shape ('if error_rate > 1% AND traffic > threshold, page on-call'), and the three beats are the incident review (was the alert true? did it follow? what else could have fired it?). The statement-test is the data-contract's first line: only checkable fields enter the pipeline — opinions are not queryable.",
    "AI: the classifier's output IS a truth value (IS_SPAM: TRUE — with a confidence, but deployed as a decision), the prompt's conditions are StallLine's rules ('if the document is long AND the request is vague, ask for clarification'), and the three beats are the eval review (was the label right? did the answer follow from the context? what else could explain the score?). The statement-test is the field's honesty-line: models answer statements; they do not have opinions — and pretending otherwise is how mush enters the machine.",
    "Your next step in this module: Chapter 2 — What Is a Statement? The chapter's own unit, given its full chapter: the sentence-types sorted (statements, questions, commands, opinions), the open sentences ('x is greater than 3' — waiting for a value), and the statements of the working world — the material the whole course computes on.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "'The kettle is on' — statement (checkable: the light). 'What time is it?' — question: no truth value, not a statement.",
        "'Close the door' — command: no value. 'The bus is late' — statement (the timetable says). 'This soup is lovely' — opinion: no check settles taste — outside. 'The parcel came' — statement (the doorstep). Four statements, two not — the test, run on six.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Crate TRUE, till TRUE: the rule's join (AND) holds — both conditions true — so StallLine shows OPEN: TRUE and orders flow.",
        "Crate FALSE, till TRUE: the join fails on its first condition — AND demands BOTH, so one true cannot save it — OPEN: FALSE, orders not accepted. The dashboard reports what the world made true; the fix is to order the crate, never to fudge the value.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "Aristotle (~350 BCE) gave reasoning its SHAPE: the syllogism — premises feeding a conclusion, checkable step by step. Logic becomes a discipline.",
        "Boole (1854) gave it ALGEBRA: TRUE and FALSE as values you compute with (and, or, not as operations) — logic joins mathematics. Shannon (1937) gave it a BODY: Boole's algebra running on switches — circuits that hold TRUE and FALSE — and every computer, phone and app since. The three stops end at StallLine's dashboard: OPEN: TRUE is Aristotle's shape, Boole's values, Shannon's switches — running on the stall.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The rule (my kitchen): conditions — 'the kettle is on', 'the mug is clean'; join — AND; action — 'tea is possible'.",
        "The TRUE case: kettle TRUE, mug TRUE → the join holds → tea is possible ✓. The FALSE case: kettle TRUE, mug FALSE → the join fails (AND demands both) → no tea — one true condition cannot carry the rule. The rule's shape, traced both ways: the app's logic, mine now.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The dissection: premise 1 — 'the queue passed five at eight' (statement: counted); premise 2 — 'the queue passed five every day this week' (statement: the week's counts); conclusion — 'tomorrow it will pass five' (hinged by 'so').",
        "The beats: premises — both statements, true on the record ✓. Following — strong: five days running makes tomorrow likely — but not FORCED: the conclusion reaches beyond the premises' week, and tomorrow is not this week — honest note: a strong bet, not a certainty. Alternatives — a holiday, weather, a road closure could empty the street ✓ exist.",
        "The verdict: probable, not proven — the argument is a good BET, not a PROOF, and knowing the difference is the craft's first fruit. (The proof-modules will show exactly what more an 'earned' conclusion takes.)",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The constructed leap: 'The neighbour signed for my parcel. The neighbour likes biscuits. So the neighbour took a biscuit from my parcel.' — both premises true (the slip; the reputation), the conclusion riding between them.",
        "The beats: premises — both statements, true ✓. Following — NO: signing-for says the parcel changed hands, nothing about its contents or opening ✗. Alternatives — YES: the parcel may sit unopened; the biscuits may not even be in it ✓. VERDICT: INVALID — the leap found at beats 2-3, exactly where the awning-leap failed. Constructed and caught: the checking habit works on my own reasoning too.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The sort (my day): 'the kettle is on' — statement, TRUE (the light is green). 'What time is it?' — question: no truth value; the check-test fails (nothing to settle).",
        "'Close the door' — command: no value; it asks for action, not truth. 'This soup is lovely' — opinion: taste, no check — outside, politely. 'The inbox is empty' — statement, FALSE (twelve unread — counted). 'The bus is late' — statement, TRUE (the timetable's promise missed).",
        "The read: three statements with world-checked values, three not-statements each refused at its own door (no value to take) — the check-test sorting my day the way it sorted the market's. The material, collected.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The awning-leap: premises true ('the awning was up', 'the queue came'), yet the argument is INVALID — the conclusion does not follow: the awning is up every day, and Tuesday itself may draw the queue. The failure is in the STEPS: a gap between premises and conclusion (alternatives exist at beat 3). True material, dishonest shape.",
        "The cheese argument: 'if the moon is made of cheese, then the moon is edible; the moon is made of cheese; so the moon is edible.' The SHAPE is honest — if P then Q; P; so Q is the classic valid form: the conclusion follows from the premises without a gap. But premise 1 is FALSE (the moon is rock). The failure is in the MATERIAL: false premises. Honest shape, false material.",
        "The lesson, stated precisely: 'true premises' is an achievement about the WORLD (are the sentences actually true?); 'valid argument' is an achievement about the SHAPE (does the conclusion follow?). Each can fail alone — true sentences with a gap (the leap), or a perfect shape on false ground (the cheese). An argument worth trusting needs BOTH: true premises AND a valid following. The three beats check material (beat 1) and shape (beats 2-3) separately — which is why they catch both mistakes.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The story: StallLine arrived with Dee and spoke in two words — OPEN: TRUE, OPEN: FALSE — the mush of 'basically open' cut into checkable values. The statement-test sorted the market's sentences: 'the crate has arrived' (checkable — in), 'the buns are the best' (taste — out). The slate's argument wore its anatomy: premises feeding a conclusion, hinged by 'so' — and the three beats made validity FINDABLE (the awning-leap caught at beat 3). The history gave the lineage: Aristotle's shape (~350 BCE), Boole's algebra (1854), Shannon's switches (1937) — the app as the craft at scale, running on the stall.",
        "The thesis, argued: logic is the grammar of reasoning — it supplies the SHAPE (statements, joins, following) while the market supplies the facts (counts, trays, doorsteps) and Amara supplies the judgment (what to bake). It is not opinion (opinions are outside, politely — no check settles them) and not new arithmetic (it is Course 2's checking-habit wearing a new subject). The market always reasoned — the slate proves it — but the reasoning was unchecked; naming the craft makes every step CHECKABLE: 'I think' becomes 'here is why — check me', which is the difference between having views and making cases.",
        "The road, and the notebook's future: foundations (M1 — statements, truth values, negation: this chapter and its siblings) → operations (M2: AND, OR, NOT, XOR — the joins) → truth tables (M3: every case computed; equivalence) → conditionals and quantifiers (M4: the ifs, the alls, the somes) → sets (M5: the collections) → proof (the destination: conclusions EARNED, no gaps). The notebook's three statements — world-checked, labelled — are the road's first cargo: M2 will join them, M3 will tabulate them, M4 will condition and quantify them, and one day they will stand as the premises of an argument that is not just valid but PROVEN. The app was the invitation; the craft is the road.",
      ],
    },
  ],

};
