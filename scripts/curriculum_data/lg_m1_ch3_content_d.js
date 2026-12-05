// Course 4 (lg) — Module 1 Chapter 3 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the names, the context and the atlas. The first is the proposition's formal hat — named, paired, read. The second is the context — the walking value fixed, the hidden lean surfaced. The third is the week's table — built, read three ways, handed off.",
    figures: [
      { number: "Figure 1.5", ref: "Lesson 1", note: "The formal hat (statement → proposition: claim, value, check); the letter-names (p, q, r, s, t — whole sentences, margin-noted); the value-pair ('p: T (the slip, 8:14)'); the read-not-decide rule (three temptations refused)." },
      { number: "Figure 1.6", ref: "Lesson 2", note: "The walking value (r across three days — three honest pairs); the context-fixing (which day · which stall · which moment — the stranger-test); the hidden context surfaced ('the crate has arrived' — which crate?); the constancy-sort (constants assumed, walkers re-read)." },
      { number: "Figure 1.7", ref: "Lesson 3", note: "The week's table (5 × 5 — thirty checked cells, r's row T only Tuesday); the three readings (row · column · pattern — s and t agreeing Tue-Fri, Monday splitting them); the hand-off (named, valued, fuelled for Module 2)." },
    ],
    tables: [
      "One table supports this chapter: the value atlas in Guided practice (three propositions × five days, checks in the margin) — your week, formalised.",
    ],
  },

  practical: [
    "Name five propositions from your week (whole sentences, margin-notes) — the letter-alphabet, personal.",
    "Take each one's value today as a pair (name: value — check); catch and correct one hope-written value.",
    "Fix two hidden-context claims (which day? which referent?) — surface the lean, pass the stranger-test.",
    "Sort your propositions into constants and walkers — state what each kind owes.",
    "Build a three-proposition, five-day atlas of your week, and hand it off with the Module 2 preview.",
  ],

  mistakes: [
    { mistake: "The noun named: 'p = crate' used as a proposition.", why: "The letter is bound to a bare noun instead of a whole claim — and every later use inherits the ambiguity ('p AND q': crate AND till — arrived? open? fresh? the computation has nothing to compute on). The whole-sentence rule exists precisely for this.", fix: "The whole-sentence rule: 'p = the crate has arrived' — a claim, checkable, valuable. Test each name: could I write 'p: T' and have it mean one definite thing? If not, the name is a noun — finish the sentence. 'p = crate' becomes 'p = the crate has arrived' (the slip's claim)." },
    { mistake: "The bare value: 'q: T' written with no check and no context.", why: "The value travels alone — no check (which source?), no context (which day?) — so the label is unauditable: challenged, it has nothing to answer with. The reasoning's material becomes un-inspectable, and disputes become endless.", fix: "The pair-discipline, full: 'q: T (the counter, 8:30, Tue 11 Dec)' — name, value, check, context. Test every label: could a stranger re-run the check from what is written? Bare values become pairs — or are erased until they can." },
    { mistake: "The hopeful value: 's: T — it will probably be up.'", why: "The value is decided from convenience or forecast instead of read from the world ('probably' is a forecast, not a fact) — and every downstream computation inherits the invented value while looking official. The dashboard never does this; the learner must not either.", fix: "The read-not-decide rule: the value is what the check FOUND — 's: F (the hooks, empty at six)'. Forecasts belong to predictions (clearly labelled: 's will probably be T tomorrow'), never to truth-values. If the check has not run, the honest cell is blank — not hopeful." },
    { mistake: "The context ignored: 'r: T' argued about with no date fixed.", why: "The walking value is treated as one value — but r = 'it is Tuesday' is T on Tuesday and F on Wednesday, and two people valuing on different days will 'contradict' each other over the same sentence. The dispute is about the context, not the truth.", fix: "The context-fix: 'r (Tue 11 Dec): T (the calendar)' — the date stamped, then valued. On any disagreement about a walking claim, ask FIRST: 'which context were you valuing?' — half the disputes dissolve on contact with the stamp. The stranger-test keeps the stamp honest." },
    { mistake: "The walker assumed constant: 'the awning is up' assumed all season.", why: "A walking proposition is treated as settled after one reading — and the stale-assumption bug follows: the rule 'if s AND q...' fires on a value from last week while the wind has long since taken the awning. Constants may be assumed; walkers owe their re-reading.", fix: "The constancy-sort, then the debt: 'does the truth depend on when?' — yes: a walker, re-read at every use (the sensor's discipline). 'The awning is up' re-read each morning before StallLine trusts it. The bug lives exactly where a walker was assumed — sort, then pay what each kind owes." },
    { mistake: "The over-read pattern: 's and t always agree, so the awning CAUSES the queue.'", why: "A pattern-read (two rows agreeing Tue-Fri) is upgraded to a causal claim — and the Monday split (s: T, t: F) plus the missing alternative (Tuesday may draw the queue itself) never get examined. The atlas shows correlations; it does not certify causes.", fix: "The pattern-read's honest limit: agreeing rows are a HYPOTHESIS ('s and t walk together — why?'), tested by the beats (Chapter 1): the alternatives (Tuesday draws the queue; the awning is up every market day anyway) are alive. The atlas suggests; the beats decide; the proof-modules will settle it — never the pattern alone." },
  ],

  guided: [
    {
      title: "Activity 1 — The naming ceremony (10 minutes)",
      text: "Name five propositions from your week: letter-names, WHOLE sentences, margin-notes. Catch one naming-error deliberately ('q = inbox' — a noun), fix it, and take each proposition's value today as a full pair (name: value — check — context).",
      tableNote: "Table 1 — My named five",
      headers: ["The letter", "The whole sentence", "The value (today)", "The check + context"],
      widths: [10, 36, 14, 40],
      rows: [
        ["(example: p)", "(the parcel came)", "T", "(the doorstep, today)"],
        ["(my q)", "( )", "( )", "( )"],
        ["(my r)", "( )", "( )", "( )"],
        ["(my s)", "( )", "( )", "( )"],
        ["(my t)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished table as the formal layer, personal: five letters holding whole claims, five values world-read, five checks stamped — Module 2's input format, yours.",
    },
    {
      title: "Activity 2 — The context clinic (10 minutes)",
      text: "Take two hidden-context claims from your week ('sales doubled', 'the build is green'-style) — surface the lean, stamp the context, pass the stranger-test. Then walk one of your propositions across three moments (pairs, contexts, checks) and sort your five into constants and walkers.",
    },
    {
      title: "Activity 3 — The atlas and the hand-off (15 minutes, the chapter's artifact)",
      text: "Build a three-proposition, five-day value atlas of your week (checked cells, margin-rail), read it three ways (row, column, pattern — with the pattern's honest limit stated), and hand it off: names copied to the notebook, the Module 2 preview written, the stranger-test run.",
      tableNote: "Table 2 — My value atlas (3 × 5)",
      headers: ["The proposition", "Mon", "Tue", "Wed", "Thu", "Fri", "The checks (margin)"],
      widths: [30, 8, 8, 8, 8, 8, 30],
      rows: [
        ["(my p')", "( )", "( )", "( )", "( )", "( )", "( )"],
        ["(my q')", "( )", "( )", "( )", "( )", "( )", "( )"],
        ["(my r')", "( )", "( )", "( )", "( )", "( )", "( )"],
        ["(the reads)", "", "'row: one proposition's week'", "'column: one day's world'", "", "", "'pattern: hypothesis only'"],
        ["(the hand-off)", "", "", "'M2 computes: p' AND q' ...'", "", "", "'stranger-test: passed?'"],
      ],
      tableAfter: "Keep the atlas: fifteen checked cells, three reads (the pattern honestly limited), one hand-off — the engine fuelled with your own week. Module 2 computes here.",
    },
  ],

};
