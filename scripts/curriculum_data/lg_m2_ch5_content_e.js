// Course 4 (lg) — Module 2 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the stack, the brackets, the craft — tested from reading to computing to writing from speech. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. State the belt's precedence in one line, and read 'p AND q OR r' with it.", hint: "NOT tightest, then AND and XOR, then OR loosest. 'p AND q OR r' reads (p AND q) OR r — the AND binds first, the OR tops the line." },
      { q: "B2. What do parentheses do to precedence? Give one unbracketed line and its two bracketed readings.", hint: "They override it: the bracketed expression computes first, always. 'a OR b AND c' → a OR (b AND c) by precedence, or (a OR b) AND c by override — two different rules from the same words." },
      { q: "B3. Compute inward, showing every step: (T AND F) OR (NOT F), on the given inputs.", hint: "Step 1: (T AND F) = FALSE. Step 2: NOT F = TRUE. Step 3: FALSE OR TRUE = TRUE. Innermost first, one operation at a time, one value at the end." },
    ],
    intermediate: [
      { q: "I1. Compute the runner rule — (queue AND awning) OR (Tuesday AND rush) — on: (a) Monday 9am: queue T, awning T, Tuesday F, rush F; (b) a quiet Wednesday: all four F except awning T; (c) Tuesday 11am: queue F, awning F, Tuesday T, rush T. Name the group that fires in each TRUE.", hint: "(a) weather (T AND T) = T → TRUE — the queue and awning did it. (b) weather (F AND T) = F; calendar F → FALSE — no runner. (c) weather F; calendar (T AND T) = T → TRUE — the market-day rush did it." },
      { q: "I2. The flat and the nested, computed: p AND (q OR s) and (p AND q) OR s, at (p F, q F, s T) and at (p T, q F, s F). Which case splits them, and what is the market version of the danger?", hint: "At (F, F, T): nested — F AND (F OR T) = F AND T = FALSE; flat — (F AND F) OR T = F OR T = TRUE: SPLIT. At (T, F, F): nested — T AND (F OR F) = F; flat — (T AND F) OR F = F: agree. The split case is p-false-s-true — the market version: paid F, wallet T: the flat rule ships the unpaid order." },
      { q: "I3. Sweep these three compounds and name each one's character from its top-level operation: (a) paid AND (card OR wallet); (b) (crate AND till) OR (preorder AND paid); (c) NOT (delivered OR returned).", hint: "(a) top: AND — a strict chain: paid, then a method. (b) top: OR — a generous branch: either arm. (c) top: NOT — a refusal over everything: the in-transit state, whole." },
    ],
    challenging: [
      { q: "C1. The scope question: a rule is written 'NOT banned AND (crate AND till) OR preorder AND paid'. By precedence, where does the ban's coat sit — and what does the banned walk-in's order compute at (banned T, crate T, till T, preorder F, paid F)? Then re-bracket so the ban coats the whole rule and compute the same case.", hint: "By precedence: ((NOT banned) AND (crate AND till)) OR (preorder AND paid) — the ban guards the walk-in arm ONLY. The banned walk-in: (F AND (T AND T)) OR (F AND F) = (F AND T) OR F = F OR F = FALSE — refused, by luck of the other arm. But a banned PREORDER at (banned T, preorder T, paid T): the right arm (T AND T) = T → TRUE — ACCEPTED: the bug. Re-bracketed: NOT banned AND ((crate AND till) OR (preorder AND paid)) → F AND anything = FALSE: refused, always." },
      { q: "C2. From speech to ink, full recipe. The customer says: 'we ship same-day if the order is in before noon and it is a weekday — or if it is marked urgent — but never to closed buildings, and obviously never unpaid.' Convert with the recipe (say, split, bracket, compute), settle the two scope questions the sentence hides, and compute the test case: in-before-noon T, weekday T, urgent F, closed F, paid T.", hint: "SPLIT: two and-groups (in-before-noon ∧ weekday; urgent alone), an or-branch, and two coats (never closed; never unpaid) — both said to guard EVERYTHING. BRACKET: paid AND NOT closed AND ((in_before_noon AND weekday) OR urgent). COMPUTE at (T, T, F, F, T): (T AND T) = T; T OR F = T; NOT F = T; T AND T = T; T AND T... follow the tiers: paid T AND NOT-closed T AND branch T = TRUE — ships same-day, as spoken. The two scope questions: does 'never unpaid' coat the whole rule (yes) and does 'never to closed buildings' (yes) — both settled from the speaker's emphasis, both bracketed at the top." },
      { q: "C3. Essay: the machine assembled. Tell the chapter's story — Saturday's rush, Amara's sentence, the whiteboard without brackets — and argue the thesis: that precedence, parentheses and compute inward together turn five separate arithmetics into ONE machine, and that the craft's core is the treaty between speech and ink. Close with the two traces and the bridge: the value that every compound produces, and the chapter that names it.", hint: "The story: mid-rush, Amara speaks a compound; Dee types it; Ben asks how it computed; the unbracketed whiteboard shows precedence alone would give ONE reading — but a moved bracket gives another, and the wrong one ships unpaid orders. The thesis: precedence makes every line unambiguous; parentheses make it say what the SPEAKER meant; compute inward makes it computable by anyone — three rules, one machine, and the machine's soul is the speech-to-ink treaty (say, split, bracket, compute). The two traces are the treaty's notary — verdicts beside intents — and the value both traces end in is TRUE or FALSE: a Boolean, Chapter 6's subject, the module's last light." },
    ],
  },

  revision: [
    "A compound: an expression built from statements and two or more operations — the working world's real conditions.",
    "Precedence: NOT tightest, then AND and XOR, then OR loosest — every unbracketed line has exactly one reading.",
    "Parentheses always win: the bracketed expression computes first, whatever precedence would say.",
    "The writer's law: where the reading matters, the brackets are written — documentation that survives every reader's lapse.",
    "Compute inward: innermost bracket first, one operation at a time, each answer replacing its sub-expression, one value at the end.",
    "A compound is a tree, not a string: groups within groups, each level one operation — read it root-first, not left-to-right.",
    "The flat vs nested pair: (p AND q) OR s against p AND (q OR s) — they split whenever p is false and s is true.",
    "The split case is the bug's address: find it on purpose, name it in writing, and confirm your brackets refuse it.",
    "The compound guard: conditions (a tree) → action — Module 1's frame, grown to real size.",
    "The runner rule: two named groups (weather, calendar) under a top-level OR — strict locally, generous globally.",
    "NAME · FIND · TRACE: name the operations (inventory), find the innermost brackets (depth), trace the computation (bookkeeping).",
    "Writing from speech: say it with pauses (the pauses are the groups), split into phrases, bracket the shape, compute a test case.",
    "The sweep: find the top-level operation first — the compound's character in five seconds (strict chain, generous branch, refusal).",
    "The two traces: a case that must fire, a case that must not — walked inward, verdicts beside intents; the must-not is the attack.",
    "The coat's scope is a bracket question: does the NOT cover one arm or the whole rule? Ask out loud, then bracket the answer.",
    "Exhaustive checking has a scale: two traces at compound size, truth tables (Module 3) when all cases are needed.",
    "Every compound's single output is a BOOLEAN — TRUE or FALSE — the value Chapter 6 finally studies, and the module's last light.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the speech-to-ink recipe IS the discovery meeting — the customer speaks in pauses and emphasis ('if the order is in before noon and it's a weekday — or urgent — but never to closed buildings'), and the FDE's craft is hearing the TREE in the sentence: the and-groups, the or-branches, the coats, and the two scope questions every 'never' hides. Asking 'does this never cover everything or just this path?' in the meeting is the difference between a shipped rule and a shipped bug; computing one test case with the customer before leaving the room is the cheapest acceptance test in the industry. Five chapters of operations were the vocabulary; this chapter is the conversation.",
    "Programming: precedence is the language's grammar and parentheses are its handwriting — and every style guide that says 'parenthesise' is this chapter, in committee form. The flat/nested bug is the classic shipped-on-Friday condition ('paid && card || wallet'), found in code review by exactly the two traces: the healthy order must fire, the unpaid wallet order must not. Compute inward is the debugger's single-step: watch each sub-expression collapse to its value, and the first value that surprises you is the bug's home. And the sweep is the code-reading skill that separates seniors from juniors at a glance: top-level operation first, character known, details second.",
    "Data work: every WHERE clause with mixed AND/OR is a compound, and SQL's precedence (NOT, then AND, then OR — the same tower) makes the unbracketed query exactly as dangerous as the unbracketed payment rule: 'region = UK OR region = FR AND tier = gold' returns all UK rows regardless of tier — the flat bug, in rows instead of orders. The two traces are the analyst's sanity check before the number reaches a stakeholder: the row that must be in the result, and the row that must not. And the thirty-two-case compound nobody will hand-walk is why the query planner exists: the machine computes inward at scale, and the human brackets the shape.",
    "AI: guard-rails, routing rules and feature gates are compounds wearing prompts — 'answer if the context is grounded AND the request is in scope, OR the user is an admin, but never with PII in the output' is one tree, four operations, two scope questions, and the mistranslation of either coat is a compliance incident. The recipe (say, split, bracket, compute) is the prompt-engineer's spec discipline, the sweep is how one reads a colleague's rail at review speed, and the two traces are the eval: the request that must pass, the request that must be refused — walked before the model ever sees them. The compound's output — ALLOW: TRUE — is a Boolean feeding the next gate: Chapter 6's subject, running the whole stack.",
    "Your next step in this module: Chapter 6 — Understanding Boolean Values. The compound's output gets its name and its chapter: TRUE and FALSE as values like numbers — Boole's 1854 gift, Shannon's switches, the flags and states of every machine — and the module's diploma, with the road to Module 3's truth tables.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The precedence, one line: NOT binds tightest, then the joining tier (AND and XOR), then OR loosest — and parentheses override all of it.",
        "'p AND q OR r' reads (p AND q) OR r: the AND binds first, so the OR tops the line — a generous branch whose left arm is strict. One line, one reading, whatever the reader's instinct.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Parentheses override precedence: the bracketed expression computes first, always — whatever the tower would say about the same words.",
        "The line and its two readings: 'a OR b AND c' — by precedence: a OR (b AND c) (the AND binds first); by override: (a OR b) AND c. Two different rules from the same words: at (a T, b F, c F) the first computes TRUE, the second FALSE. The brackets are the shape, and the shape is the meaning.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "Step 1 — the innermost brackets: (T AND F) = FALSE; and (NOT F) = TRUE (the flip is its own innermost computation). The line is now FALSE OR TRUE.",
        "Step 2 — the top: FALSE OR TRUE = TRUE. One operation at a time, each answer replacing its sub-expression: two steps, one value, no guesswork anywhere in it.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "(a) Monday 9am: the weather group — (queue AND awning) = (T AND T) = TRUE; the calendar group — (F AND F) = FALSE; the top — TRUE OR FALSE = TRUE → the runner is called: the queue and the awning did it.",
        "(b) The quiet Wednesday: weather — (F AND T) = FALSE (one false is fatal, inside the group — the awning alone cannot fire it); calendar — FALSE; top — FALSE OR FALSE = FALSE → no runner: correctly quiet.",
        "(c) Tuesday 11am: weather — (F AND F) = FALSE; calendar — (T AND T) = TRUE; top — TRUE → called: the market-day rush did it. Three mornings, three trees walked, and in every TRUE the firing group is named — the trace, not the mood.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "At (p F, q F, s T): NESTED — p AND (q OR s) = F AND (F OR T) = F AND T = FALSE (p's gate is shut: nothing passes without p). FLAT — (p AND q) OR s = (F AND F) OR T = F OR T = TRUE (s's rescue, admitted at the top). SPLIT: same inputs, opposite verdicts.",
        "At (p T, q F, s F): NESTED — T AND (F OR F) = T AND F = FALSE. FLAT — (T AND F) OR F = F OR F = FALSE. AGREE: with s false and p true, both shapes refuse.",
        "The split case is p-false-s-true — 'the gatekeeper absent, the rescue present' — and the market version is the payment gate: paid F, wallet T. The flat rule ships the unpaid order (the classic production bug); the nested rule holds it (paid is the gate, the method is the branch). One pair of brackets, one entire class of lost money.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "(a) paid AND (card OR wallet): the top-level operation is the AND — a strict chain: paid must hold, and then a method. The bracket is a branch INSIDE the strict arm.",
        "(b) (crate AND till) OR (preorder AND paid): the top is the OR — a generous branch: either arm fires. Each arm is internally strict — the runner rule's shape.",
        "(c) NOT (delivered OR returned): the top is the NOT — a refusal over everything: the whole bracketed state is flipped. Read: 'not yet delivered and not yet returned' — the in-transit state, whole. Three sweeps, three characters, five seconds each — and every later detail read as part of a known whole.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "Where the ban's coat sits by precedence: the line computes ((NOT banned) AND (crate AND till)) OR (preorder AND paid) — the ban guards the WALK-IN arm only; the preorder arm stands outside the coat entirely.",
        "The banned walk-in at (banned T, crate T, till T, preorder F, paid F): (F AND (T AND T)) OR (F AND F) = (F AND T) OR F = F OR F = FALSE — refused. Safe... but by the luck of the other arm being empty, not by the rule.",
        "The proof it is luck: a banned PREORDER at (banned T, preorder T, paid T) — the right arm: (T AND T) = TRUE → the top OR: TRUE → ACCEPTED. The ban never touched the preorder path: the banned customer's paid preorder sails through — the bug, and the scope question, unasked.",
        "The re-bracket: NOT banned AND ((crate AND till) OR (preorder AND paid)) — the coat at the top, beside the branch. Now every path passes through the ban: the banned preorder computes F AND (anything) = FALSE — refused, always. Same words, one moved bracket, an entire class of banned-customer bugs deleted: scope is a bracket question, asked out loud and answered in ink.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "SAY and SPLIT: 'we ship same-day if — the order is in before noon and it is a weekday — or if it is marked urgent — but never to closed buildings, and obviously never unpaid.' Two and-groups (in-before-noon ∧ weekday; urgent alone), an or-branch between them, and two coats (never closed; never unpaid).",
        "The two scope questions, asked and settled: does 'never to closed buildings' coat the whole rule or one arm? The speaker's 'but never' (after the branch) says the WHOLE. Does 'never unpaid' coat everything? 'Obviously never' says yes — the WHOLE. Both coats go to the top, beside each other.",
        "BRACKET: paid AND (NOT closed) AND ((in_before_noon AND weekday) OR urgent). COMPUTE the test case (T, T, F, F, T): the branch — (T AND T) OR F = T OR F = TRUE; the coats — NOT F = TRUE, paid T; the top — T AND T AND TRUE = TRUE → ships same-day, exactly as spoken.",
        "The recipe's receipt: the pauses became the groups, the two nevers became top-level coats (asked, both answered 'whole'), and the test case computed with the speaker's own morning matched the speaker's own verdict. Speech to ink to value — the treaty honoured, in four steps and two minutes.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The story: Saturday's rush, and Amara improvises mid-order — 'accept if the crate came and the till is open, or if it's a preorder and it's paid — and obviously not if they're banned.' Dee types as she speaks; the console answers ACCEPT: TRUE; and Ben asks the right question: how did it know what to compute first? The whiteboard shows the answer's fragility: the same words without brackets have exactly one reading by precedence — and a moved pair of brackets gives another reading entirely, one that ships unpaid wallet orders while the real rule holds them. The brackets are not decoration; they are the rule's shape, and shape is meaning.",
        "The thesis, argued: five chapters taught five arithmetics — AND's one permission, OR's three, NOT's swap, XOR's disagreements, and each one alone. This chapter assembles them into ONE machine with three laws: PRECEDENCE makes every line unambiguous (one reading, everywhere, forever); PARENTHESES make it say what the speaker meant (the shape stated on the face, surviving every reader's lapse); COMPUTE INWARD makes it computable by anyone (innermost bracket, one operation, replace, repeat — the processor's own loop, run by hand). And the machine's soul is the treaty between speech and ink: say it with the pauses (the groups), split the phrases, bracket the shape, compute one test case with the speaker — four steps that convert a customer's sentence into a rule that means what they said.",
        "The two traces, and why they close the craft: a compound has too many cases to walk by hand (five statements make thirty-two), so the honest check is chosen, not exhaustive — the case that MUST fire (the rule's reason for existing) and the case that MUST NOT (the attack: the unpaid order, the banned customer, the passage that would cost money). Trace both inward, verdicts beside intents, and the rule is checked in four minutes — or the bug is found at the desk instead of in the refund queue. The two traces are the QA instinct and the security instinct in one habit, and they are the notary of the speech-to-ink treaty.",
        "The bridge, taken: every compound, however tall its tree, reduces to ONE value — TRUE or FALSE — and that value has been circulating since Chapter 1 (dashboards, toggles, guards) without ever getting its study. It is a BOOLEAN: a value like a number, storable in a flag, produced by statements, comparisons and whole compounds alike — Boole's 1854 gift, Shannon's switches, the state of every machine. Chapter 6 names it properly, walks its producers, opens the machine's flags — and hands the module its diploma, with Module 3's truth tables waiting on the road.",
      ],
    },
  ],

};
