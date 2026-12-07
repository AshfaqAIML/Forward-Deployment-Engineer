// Course 4 (lg) — Module 1 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the names, the context, the atlas — tested from naming to fixing to handing off. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Define proposition, and give the stall's example with its value-pair.", hint: "The statement's formal hat: a claim that takes a truth value. Example: p = 'the crate has arrived' — p: T (the slip, 8:14)." },
      { q: "B2. Name four propositions from your week (whole sentences), and take two of their values as pairs.", hint: "E.g., p' = 'the kettle is on'; q' = 'the inbox holds twelve'; r' = 'today is Thursday'; s' = 'the window is shut'. Pairs: p': T (the light); r': T (the calendar)." },
      { q: "B3. Catch the error: 'p = crate, and p is T today.' What is wrong, and what is the fix?", hint: "'p = crate' names a NOUN, not a claim — arrived? fresh? counted? The fix: name the whole sentence — 'p = the crate has arrived' — then 'p: T (the slip)' means one definite thing." },
    ],
    intermediate: [
      { q: "I1. The walking value: r = 'it is Tuesday' — write the three pairs (Mon, Tue, Wed) with checks; then explain why the change is not a contradiction.", hint: "r (Mon): F (the calendar); r (Tue): T (the calendar); r (Wed): F (the calendar). Not a contradiction: the sentence is ONE proposition — the value walks because the CONTEXT walks; the pairs carry the contexts." },
      { q: "I2. Surface the hidden context: 'sales doubled' and 'the build is green' — surface each lean, stamp the context, pass the stranger-test.", hint: "'Sales doubled' — compared to WHEN? → 'sales (Q4 vs Q3, this year): T (the report, p.2)'. 'The build is green' — WHICH build? → 'build (main, commit 8f3): T (the CI, 09:12)'. Each stamped enough that a stranger could re-run the check." },
      { q: "I3. Sort five of your propositions into constants and walkers — and state what each kind owes.", hint: "Constants (e.g., '7 is greater than 5' — arithmetic): assumed, owed nothing. Walkers (e.g., 'my commute is under 30 minutes' — the traffic): re-read with their contexts at every use. The stale-assumption bug is a walker assumed." },
    ],
    challenging: [
      { q: "C1. The atlas: build a four-proposition, three-day value table from your week — checked cells, margin-rail — and read it three ways (one row, one column, one pattern with its honest limit).", hint: "E.g., p' = kettle on; q' = inbox twelve; r' = commute under 30; s' = window shut — Mon-Wed. The row-read (p' steady); the column-read (Monday's four facts); the pattern (q' and r' agree Mon-Wed — a hypothesis: busy days, slow commutes — Monday could split them)." },
      { q: "C2. The temptations, diagnosed: three written values — 'q: T (we need the orders)', 'r: T (it's always Tuesday somewhere)', 's: T (it will probably be up)' — name each temptation, state the correct pair for each (with plausible checks), and say what each poison would have corrupted downstream.", hint: "Convenient (deciding the value to get the outcome) · habitual (assuming the old value) · hopeful (forecasting into the label). Correct pairs: 'q: T (the counter, 8:30)' or 'q: F (the counter)' — whichever the check found; 'r: F (the calendar — Wednesday)'; 's: F (the hooks, empty)' or blank until checked. Downstream: joins, tables, arguments all compute on the poisoned cell — the whole column inherits it." },
      { q: "C3. Essay: the formal layer. Argue the chapter's thesis — that naming (whole-sentence letters), pairing (name: value — check), and context-fixing (the stranger-test) turn the market's sentences into an ENGINE's fuel — using the stall's five propositions and the week's atlas as evidence. Close with the hand-off: what exactly Module 2 receives, and what it will compute.", hint: "The naming: p, q, r, s, t hold whole claims (the noun-error caught) — compact like Course 3's algebra, one floor up. The pairing: every value auditable (the challenge-and-re-read). The context: walkers fixed, leans surfaced, constants assumed. The evidence: thirty checked cells; r's honest walking; s and t agreeing Tue-Fri (a hypothesis, not a cause). The hand-off: named propositions + valued columns → M2 computes the joins column by column (p AND q, p OR q, NOT p, p XOR q) — no new material, new work on the same fuel." },
    ],
  },

  revision: [
    "A proposition: the statement's formal hat — a claim that takes a truth value; 'proposition' signals the value is in play.",
    "The letter-names: p, q, r hold WHOLE sentences — 'p = the crate has arrived' (margin-note travelling).",
    "The whole-sentence rule: a letter names a claim, never a bare noun — 'p = crate' is a naming error.",
    "The value-pair: 'p: T (the slip, 8:14)' — name: value: check — every label auditable.",
    "The audit-trail: challenged values can be re-checked from the written source — reasoning's material, inspectable.",
    "Read-not-decide: values are READ from the world — never decided by convenience, habit or hope.",
    "The three temptations: convenient · habitual · hopeful — the three poisons of valuation, refused.",
    "The walking value: one proposition, many occasions — r = 'it is Tuesday' is T on Tuesday, F on Wednesday: the value walks because the context walks.",
    "The context: the index a claim leans on (day, place, moment, referent) — fixed before valuing.",
    "The context-fixing: 'r (Tue 11 Dec): T (the calendar)' — the stamp that makes the value checkable.",
    "The stranger-test: could anyone re-run my check from what is written? — the fixing's quality bar.",
    "The hidden context: 'the crate has arrived' — WHICH crate, WHICH day? Surface the lean, then value.",
    "Constant propositions: '11 Dec 2026 is a Tuesday' — assumed in long arguments, owed nothing.",
    "Walking propositions: 'the till is open' — re-read at every use; the stale-assumption bug is a walker assumed.",
    "The value atlas: propositions × days, checked cells — the week's truth-atlas, Module 2's fuel.",
    "The three readings: the row (one proposition's week) · the column (one day's world) · the pattern (agreeing rows — a hypothesis, never proven cause).",
    "The hand-off: named, valued, context-fixed — Module 2 computes p AND q, p OR q, NOT p, p XOR q column by column.",
    "The first-half bar: hand your atlas to a stranger — could they reproduce every cell?",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the naming ceremony is the feature-flag register ('p := crate_arrived', whole predicates, margin-noted in the config), the value-pair is the sensor-read with its timestamp ('crate_arrived: true @ 08:14:22'), and the context-fixing is the observability discipline (trace IDs, environment tags — the stranger-test is the debugging bar: could another engineer re-run the check from the log?). The three temptations are the field's data-sins (the convenient flag flipped to force a deploy; the stale cache served as truth; the forecast written as a status), and the walking-value handling IS the freshness model: every value carries its as-of moment.",
    "Programming: the Boolean variable is the named proposition (isOpen, hasStock — the whole-sentence rule is the naming-convention), the value-pair is the logged assignment (isOpen = true; // sensor 8:30), and the context-fixing is the timestamp on every measurement (Date.now() — the walking value, stamped). The constants-versus-walkers sort is the compile-time/runtime divide (2+2==4 assumed; user.isOnline re-fetched), and the three readings of the atlas are the monitoring dashboards (the row: one service's week; the column: one incident's world; the pattern: two metrics correlating — hypothesis, not cause).",
    "Data work: every metric is a named proposition with a timestamped value ('active_users_7d: 1204 @ 2026-12-04T09:00Z'), the margin-rail is the lineage column (source system, refresh time), and the stranger-test is the reproducibility bar (could an analyst re-run the query from the definition?). The three temptations are the dashboard's sins (the convenient override, the stale extract, the forecast plotted as actuals), and the pattern-read's honest limit is the correlation-is-not-causation card every analytics team keeps pinned.",
    "AI: the model's labels are propositions with values ('is_spam: TRUE @ score 0.97'), the naming discipline is the feature registry (whole predicates, margin-noted: 'is_spam = spam_model(email)'), and the context-fixing is the eval-set versioning (which benchmark, which date — the stranger-test for results). The walking value is the drift monitor (the score that walked — re-read, stamped), and the three temptations are the eval sins (the convenient threshold, the stale benchmark, the hopeful demo). The atlas is the experiment tracker: named, valued, reproducible.",
    "Your next step in this module: Chapter 4 — Simple and Compound Statements. The names start COMBINING: 'p AND q' is one compound statement built from two simples — the connectives arrive (and, or, not previewed), the components named, and StallLine's rules revealed as compound statements wearing switches.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "A proposition is the statement's formal hat — a claim that takes a truth value: 'proposition' signals the value is in play (the sorting done, the computing ahead).",
        "The stall's example: p = 'the crate has arrived' — the value-pair 'p: T (the slip, 8:14)': name, value, check — auditable, reproducible, ready for Module 2.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The names (whole sentences): p' = 'the kettle is on'; q' = 'the inbox holds twelve'; r' = 'today is Thursday'; s' = 'the window is shut'.",
        "The pairs: 'p': T (the light is green)'; 'r': T (the calendar — Thursday)'. Every letter holds one whole claim; every value carries its check — the formal layer, personal.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The error: 'p = crate' binds the letter to a bare NOUN — not a claim. 'p is T' then means nothing definite (the crate arrived? is fresh? was counted?): no claim, no value, no computation.",
        "The fix: name the WHOLE sentence — 'p = the crate has arrived' (the slip's claim). Then 'p: T (the slip, 8:14)' means exactly one thing, checkable and auditable. The whole-sentence rule: letters hold claims, never nouns.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The three pairs: 'r (Mon): F (the calendar — Monday)'; 'r (Tue): T (the calendar — Tuesday)'; 'r (Wed): F (the calendar — Wednesday)'.",
        "Why not a contradiction: r is ONE proposition — the sentence 'it is Tuesday' means the same thing every day. The VALUE walks because the CONTEXT walks: Tuesday's world made it true; Wednesday's made it false. The pairs carry their contexts, so each value is honest, and the three together describe one sentence's honest week — not a broken logic.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "'Sales doubled': the hidden lean — compared to WHEN? Surfaced and stamped: 'sales (Q4 vs Q3, this year): T (the report, p.2)'. The stranger-test: any analyst can re-run the report's query — passes.",
        "'The build is green': the hidden lean — WHICH build? Surfaced and stamped: 'build (main branch, commit 8f3): T (the CI log, 09:12)'. The stranger-test: any engineer can re-open the log at 8f3 — passes. Two leans surfaced, two disputes prevented: the context-clinic, working.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Constants: '7 is greater than 5' (arithmetic — true forever); 'the parcel weighed 2 kg' (the label — fixed for good, the parcel shipped). These may be ASSUMED in long arguments — owed nothing.",
        "Walkers: 'my commute is under 30 minutes' (the traffic decides daily); 'the inbox holds twelve' (re-count each morning); 'the window is shut' (the wind votes). These owe their RE-READING — context-stamped at every use. The bug to avoid: treating a walker as a constant ('the awning is up' through a season of wind) — the stale assumption, planted.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The atlas (my week, 4 × 3): p' = 'the kettle is on' — T, T, T (the light, each morning); q' = 'the inbox holds twelve' — F, T, T (counted daily); r' = 'the commute ran under 30 minutes' — T, T, F (the log); s' = 'the window is shut' — T, F, F (the latch, and the wind). Twelve cells, each with its check in the margin-rail.",
        "The reads: the row-read — p' steady all three days (a walker that behaved: the habit holding). The column-read — Wednesday: kettle T, inbox T, commute F, window F (the busy morning: slow traffic, open windows). The pattern-read — q' and r' agree Mon-Wed (busy days and slow commutes travelling together) — with the honest limit stated: three agreeing cells are a HYPOTHESIS; Monday could have split them, and no cause is certified by agreement.",
        "The verdict: an atlas is a week's truth made inspectable — every cell challengeable, every read honest about what it proves. Module 2 will compute on exactly this grid.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Diagnosis one: 'q: T (we need the orders)' — the CONVENIENT temptation: the value decided for its outcome instead of read from its check. The correct pair: 'q: T (the counter, 8:30)' — if that is what the counter shows — or 'q: F' if not; the orders' needs are irrelevant to the till's state.",
        "Diagnosis two: 'r: T (it is always Tuesday somewhere)' — the HABITUAL temptation: an old value (or a clever dodge) standing in for today's check. The correct pair: 'r: F (the calendar — Wednesday)'. Somewhere it may be Tuesday; HERE it is not — the context rules.",
        "Diagnosis three: 's: T (it will probably be up)' — the HOPEFUL temptation: a forecast wearing a label. The correct pair: 's: F (the hooks, empty at six)' — or a blank cell until the check runs; forecasts belong to predictions, clearly labelled, never to truth-values. Downstream corruption: every join, table and argument computing on these cells inherits the invented values while looking official — one poisoned cell poisons its whole column. The read-not-decide rule is the input-hygiene of all reasoning.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The naming, argued: letters holding WHOLE claims (p = 'the crate has arrived', margin-noted) are the compactness-craft of Course 3, one floor up — and the whole-sentence rule is what keeps the compression honest (the noun-error 'p = crate' would leave every join computing on ambiguity). With the names, reasoning becomes writable at scale: 'p AND q' is two characters for a morning's whole decision — the algebra of logic, exactly as Boole promised.",
        "The pairing and the context, argued: the value-pair ('p: T (the slip, 8:14)') makes every label AUDITABLE — challenged values re-read from their written sources, disputes dissolving into re-checks. The context-fixing ('r (Tue 11 Dec): T') makes the walking values honest and the claims REPLAYABLE — the stranger-test is the quality bar: could anyone reproduce every cell? The three temptations (convenient, habitual, hopeful) are the poisons the pairs expose — and the atlas (thirty checked cells) is the discipline's evidence: r's honest walking, s and t agreeing Tue-Fri with Monday splitting them (the pattern-read's limit: a hypothesis, never a cause).",
        "The hand-off, precisely: Module 2 receives the NAMED propositions (p, q, r, s, t — whole sentences), the VALUED columns (the atlas — Monday's p and q, Tuesday's, Wednesday's...), and the CONTEXT stamps that keep every cell honest. It will compute the JOINS on this fuel, column by column: 'p AND q' (does the stall open? both conditions, each day), 'p OR q' (either?), 'NOT p' (the flip), 'p XOR q' (exactly one?). No new material arrives — new WORK on the same fuel: the market's sentences, named and valued, become the engine's input, and the dashboard's two words become computable. The formal layer is laid; the machinery starts.",
      ],
    },
  ],

};
