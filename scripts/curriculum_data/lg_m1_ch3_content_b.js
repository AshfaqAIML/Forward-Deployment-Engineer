// Course 4 (lg) — Module 1 Chapter 3 content, part B: Lesson 2
// (the context: walking values, fixed contexts) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The context: values that walk, contexts that fix",
      paras: [
        "The values are taken; this lesson handles their walking. 'It is Tuesday' is T on Tuesday and F on Wednesday — one proposition, walking values — and the craft of CONTEXT-FIXING (which day? which stall? which moment?) makes every value sit still long enough to check.",
      ],
      concepts: [
        {
          term: "The walking value — one proposition, many occasions",
          what: "Some propositions carry context-words ('it is TUESDAY', 'the queue is long NOW', 'the queue is long HERE') whose values walk: r = 'it is Tuesday' is T on Tuesday and F on Wednesday; t = 'the queue is longer than five' is T at eight and F at noon. The walking's anatomy: the SENTENCE is one proposition (the claim never changes: 'today is Tuesday' means the same every day); the VALUE walks because the CONTEXT walks (the day turned). The walking-value's record: the pair grows a context-slot — 'r (Tuesday): T (the calendar)' vs 'r (Wednesday): F (the calendar)' — same r, two occasions, two honest values.",
          why: "Because the walking value is the beginner's first truth-confusion ('r was true Monday and false Wednesday — is logic broken?') and the fix organises everything: the proposition is the sentence; the value is the sentence-AT-A-CONTEXT. The confusion resolved here also explains the app's design: StallLine re-reads its sensors every second (the context re-fetched), and its dashboard's value is always the value-NOW — the walking value, handled by machine discipline.",
          where: "Every time-stamped and place-stamped fact ('open now', 'in stock here'); the market's day-cycle; the course's context-craft.",
          connects: "The value-pair (the context-slot joins it); the context-fixing (next concept); the week's table (Lesson 3: the walking, tabulated).",
          how: "Walk one value across three days: r = 'it is Tuesday' — Monday: F (the calendar); Tuesday: T (the calendar); Wednesday: F (the calendar). Three occasions, one sentence, three honest pairs — the walking, named and recorded.",
        },
        {
          term: "The context-fixing — which day? which stall? which moment?",
          what: "The craft that makes walking values checkable: FIX the context before valuing — the day (Tuesday), the place (this stall), the moment (8:02), and any other index the claim leans on ('the queue' — WHICH queue?). The fixed context turns a walking sentence into a settled one: 'it is Tuesday (11 Dec 2026)' — checkable, one value. The fixing's form: the context-slot in the pair ('r (Tue 11 Dec): T (the calendar)'); the fixing's test: could a stranger re-run my check? (the context named well enough that anyone can). The unfixed value ('r: T' — which Tuesday? which year?) is the audit-hole.",
          why: "Because the context-fixing is what makes values AUDITABLE and arguments REPLAYABLE: 'the queue was long' argued from is unfalsifiable mush until the context is fixed ('the queue at this stall, 8:02, Tue 11 Dec: eleven' — anyone can re-check the count). The working world's stamps (timestamps, locations, versions) are context-fixing at industrial scale, and the beginner's classic dispute ('was the queue long or not?') dissolves the moment both parties fix the context and discover they were valuing different Tuesdays.",
          where: "Every timestamp and version-number of the working world; every log-line; the course's every walking proposition.",
          connects: "The walking value (the fixing's subject); the value-pair (the context-slot); the working world's stamps (the fixing, industrial).",
          how: "Fix three walking claims: 'it is Tuesday' → (Tue 11 Dec 2026 — the calendar); 'the queue is longer than five' → (this stall, 8:02, Tue 11 Dec: eleven — counted); 'the till is open' → (this stall, 8:30, Tue 11 Dec: the counter). Three fixes, three stranger-runnable checks: the audit-holes, closed.",
        },
        {
          term: "The hidden context — the sentence that leans without saying",
          what: "Some propositions lean on context WITHOUT context-words: 'the crate has arrived' leans on WHICH crate and WHICH day (this stall's morning crate, the day in question); 'the buns sold out' leans on WHEN (that Tuesday). The hidden context's catch: the sentence looks complete, but its check depends on an unstated index — and two readers can silently value it differently (Ben means Tuesday's crate: T; Dee means Wednesday's: F). The discipline: hunt the lean ('arrived — when? which crate?'), surface it into the context-slot ('p (morning crate, Tue 11 Dec): T (the slip)'), and only then argue or compute.",
          why: "Because the hidden context is where honest people disagree productively-then-wastefully: both read the same sentence, both run honest checks — on different crates. The surfacing converts the dispute into arithmetic (two different propositions, two values, no conflict) — and it previews Module 4's quantifiers, which exist precisely to manage hidden context wholesale ('EVERY crate this month', 'SOME crate last week': the lean, made explicit by force).",
          where: "Every historical claim ('sales doubled' — compared to when?); every 'the' without its referent; Module 4's quantifiers (the lean, forced explicit).",
          connects: "The context-fixing (the craft, applied to invisible leans); Module 4's quantifiers (the lean, managed); the working world's vague claims.",
          how: "Surface two hidden leans: 'the crate has arrived' → WHICH? (the morning crate, Tue 11 Dec — the slip); 'the buns sold out' → WHEN? (Tue 4 Nov — the ledger). Two leans surfaced, two contexts fixed, two clean pairs: the silent dispute, prevented.",
        },
        {
          term: "The value's constancy — the propositions that do not walk",
          what: "The contrast-craft: some propositions' values NEVER walk — '11 December 2026 is a Tuesday' (the calendar settles it for all time), 'twenty-four rolls make two dozen' (Course 3's arithmetic, settled forever), 'the stall is in the market' (until the stall moves: effectively constant). The constancy's test: does the claim's truth depend on WHEN or WHERE you check? — no: constant; yes: walking. The constant propositions are the course's quiet favourites (their values hold across every table in Module 3), and the walking ones are the dashboard's daily bread.",
          why: "Because the constancy-craft completes the value-discipline: the learner must know which of their propositions hold forever and which need re-reading daily — the constants can be assumed in long arguments (Module 3's laws: p OR NOT p is T for EVERY proposition, always), while the walking ones must be re-fetched with their contexts (the dashboard's discipline). Confusing the two produces the stale-assumption bug: treating 'the awning is up' as constant through a season of wind.",
          where: "Every arithmetic truth (Course 3's, forever); every dated record (fixed for good); every sensor-line (walking, by design).",
          connects: "The walking value (the contrast); Module 3's laws (the constants, assumed); the dashboard (the walking, re-read).",
          how: "Sort five propositions by constancy: '11 Dec 2026 is a Tuesday' (constant — the calendar, forever); '24 = 2 dozen' (constant — arithmetic); 'it is Tuesday' (walking — the day turns); 'the till is open' (walking — the day-cycle); 'the stall sells rolls' (walking-ish — until the menu changes: noted). Two constants, three walkers: the sort, made.",
        },
      ],
      figure: {
        file: "lg_m1_ch3_fig2_context.png",
        caption: "Figure 1.6 — The context: the walking value (r = 'it is Tuesday' — Mon F, Tue T, Wed F: one sentence, three honest pairs); the context-fixing (which day? which stall? which moment? — the stranger-test: could anyone re-run my check?); the hidden context ('the crate has arrived' — WHICH crate, WHICH day? the lean surfaced); and the constancy-sort ('11 Dec 2026 is a Tuesday' — constant forever; 'the till is open' — walking daily).",
        reading: [
          "Reading the picture: the left panel is the walk — r's three pairs on three days (r (Mon): F · r (Tue): T · r (Wed): F — the calendar's check on each) and the anatomy printed ('the sentence is one; the value walks because the context walks').",
          "Read the centre panel as the fixing: the three questions stamped on a claim (WHICH DAY · WHICH STALL · WHICH MOMENT), a claim fully fixed ('the queue at this stall, 8:02, Tue 11 Dec: eleven'), and the stranger-test ticked ('could anyone re-run this check? YES').",
          "Use the right panel as the lean and the sort: the hidden context surfaced ('the crate has arrived' → the morning crate, Tue 11 Dec — the slip) and the constancy-sort (two constants in a fixed frame; three walkers re-reading daily — the dashboard's discipline beside them).",
        ],
      },
      exercise: {
        title: "Exercise — The walk, the fix, the sort",
        task: "Part one: walk one of your propositions across three days or moments (pairs, contexts, checks). Part two: fix two hidden-context claims from your week — surface the lean, stamp the context, pass the stranger-test. Part three: sort five of your propositions into constants and walkers — and state what each kind owes (assumption vs re-reading).",
        hint: "Part one: e.g., q' = 'the inbox holds twelve' — Mon: F (three); Wed: T (twelve); Fri: F (cleared). Part two: e.g., 'sales doubled' → compared to WHICH quarter? (Q3, this year — the report); 'the build is green' → WHICH build? (main, commit 8f3 — the CI). Part three: e.g., '7 is greater than 5' (constant); 'my commute is under 30 minutes' (walking — the traffic).",
        solution: [
          "The walk: q' = 'the inbox holds twelve' — Monday: F (three, counted); Wednesday: T (twelve, counted); Friday: F (cleared, counted). Three pairs, three checks, one sentence — the value walked because the inbox walked; the pairs carry the contexts.",
          "The fixes: 'sales doubled' — the lean (compared to WHEN?) surfaced: compared to Q3, this year, per the report's footnote → 'sales (Q4 vs Q3, this year): T (the report)'. 'The build is green' — WHICH build? surfaced: main branch, commit 8f3, per the CI log → 'build (main, 8f3): T (the CI)'. Both pass the stranger-test: anyone can re-run them.",
          "The sort: constants — '7 is greater than 5' (arithmetic: true forever), '11 December 2026 is a Tuesday' (the calendar: fixed for good) — these may be ASSUMED in long arguments. Walkers — 'my commute is under 30 minutes' (the traffic decides daily), 'the inbox holds twelve' (re-read each morning), 'the window is shut' (the wind votes) — these must be RE-READ with their contexts. The debt each owes, stated: constants owe nothing; walkers owe their re-reading — and the stale-assumption bug lives exactly where a walker was treated as a constant.",
        ],
      },
    },
  ],

  terminology: [
    ["Proposition", "The statement's formal hat: a claim that takes a truth value — the material Modules 2-5 compute on."],
    ["Truth value", "T or F — one per proposition, per occasion, read from the world."],
    ["T / F (notation)", "The two values, written T and F — the dashboard's two words, formalised."],
    ["Letter-name (p, q, r)", "A letter holding a WHOLE proposition: p = 'the crate has arrived' — Module 2's input format."],
    ["Margin-note (the naming)", "'p = the crate has arrived', written beside every use — the naming's record, the audit's handle."],
    ["Whole-sentence rule", "A letter names a whole claim, never a bare noun — 'p = crate' is a naming error (arrived? fresh? counted?)."],
    ["Value-pair", "'p: T (the slip, 8:14)' — name: value: check — every label auditable, every claim inspectable."],
    ["Audit-trail", "The pair's yield: values that can be challenged and re-checked — the course's first audit-trail."],
    ["Read-not-decide", "Values are READ from the world — never decided by convenience, habit or hope."],
    ["The three temptations", "Convenient ('T because we need it') · habitual ('always true') · hopeful ('probably true') — the three poisons, refused."],
    ["Walking value", "One proposition, many occasions: r = 'it is Tuesday' is T on Tuesday, F on Wednesday — the value walks because the context walks."],
    ["Context", "The index a claim leans on: the day, the place, the moment, the referent — fixed before valuing."],
    ["Context-fixing", "Stamping the context onto the pair ('r (Tue 11 Dec): T') — the stranger-test: could anyone re-run my check?"],
    ["Hidden context", "A lean without context-words ('the crate has arrived' — WHICH crate, WHICH day?) — surface it before valuing."],
    ["Stranger-test", "Could a stranger re-run my check from the written context? — the fixing's quality bar."],
    ["Constant proposition", "A value that never walks ('11 Dec 2026 is a Tuesday') — assumed in long arguments, owed nothing."],
    ["Constancy-sort", "Does the truth depend on when or where? — no: constant (assume); yes: walking (re-read)."],
    ["Stale-assumption bug", "A walker treated as a constant ('the awning is up' through a season of wind) — the value-discipline's classic failure."],
  ],

};
