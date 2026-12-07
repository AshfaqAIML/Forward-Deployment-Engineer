// Course 4 (lg) — Module 1 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the floor, the discipline, the bridge — tested from sorting to edge-testing to closing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Sort five sentences (the check-test, the type, the value if any): 'the parcel weighed 2 kg'; 'is the door locked?'; 'water the plant'; 'the plant looks great'; 'what a mess!'.", hint: "Statement (the label) — TRUE; question; command; opinion; exclamation. One value-taker, four refusals." },
      { q: "B2. Unmask two soft jackets: 'I think the bus is late'; 'probably the parcel came'.", hint: "Strip → 'the bus is late' (the timetable: statement, TRUE); 'the parcel came' (the doorstep: statement, TRUE). The cushions reported confidence; the claims kept their values." },
      { q: "B3. State the three-way discipline, and name what happens to a broken claim ('the kettle is on AND off') and to a wobble ('sort of locked').", hint: "Exactly one value: TRUE or FALSE. The broken claim: not two values — Module 2 computes the conjunction FALSE. The wobble: no check, no value, not a statement — outside." },
    ],
    intermediate: [
      { q: "I1. The unknown-but-settled: argue precisely why 'the exact number of beans in the jar' is a statement even though nobody has counted it yet — and what would make it NOT one.", hint: "Checkable in principle (count them, however long), settled in fact (the number has existed since filling): a statement whose value waits for discovery. What would make it not one: removing the check ('the number of beans that WOULD have been in the jar if the jar had been bigger' — counterfactual, no check) or the taste ('the beans are lovely')." },
      { q: "I2. The edge test: judge three sentences with the definition — 'my commute is m minutes'; 'the commute is sort of long'; 'how long is the commute?' — and say which closes on a fill.", hint: "Open sentence (m: a precise hole — closes on the fill: m = 22, TRUE by the log); wobble (no threshold — never closes); question (claims nothing — never had a value). Only the open sentence closes." },
      { q: "I3. Collect four statements from your own records — at least one from paper, one from a count, one from an app — each valued with its check.", hint: "E.g., the receipt ('paid £3.50' — TRUE, in hand); the calendar ('today is the 4th' — TRUE); the app ('SENT: TRUE'); the count ('the inbox: twelve' — TRUE, counted)." },
    ],
    challenging: [
      { q: "C1. The full floor: take six sentences from your day — one of each type plus one cushioned statement and one wobble — and run the complete sorting: test, type, value, refusal-reason. Which sentences could feed StallLine's rules, and why?", hint: "Only the statements (including the unmasked cushion) can feed rules — rules compute on claims with values. The question, command, opinion, exclamation and wobble each fail for their own reason: no claim, no value, no run." },
      { q: "C2. The same-moment analysis: 'the till is open at nine AND the till is not open at noon' versus 'the till is open AND not open' (no times). Are either of these statements? Take each apart with the same-moment test, and state the fix for each.", hint: "The first: SPLIT into two statements — 'open at nine' (TRUE, the log) and 'not open at noon' (TRUE, the log): both fine, both valued. The second: broken (same till, same implied moment, opposite claims) — Module 2 computes it FALSE. The fix for the second: add the times (which turns it into the first, splittable) or drop one conjunct." },
      { q: "C3. Essay: the material and the bridge. Argue the chapter's thesis — that the statement (strictly defined, two-valued, world-settled) is logic's material, that the sorting floor's refusals are dignified (each type does its own job), and that the open sentence is the honest bridge between Course 3's letters and Course 4's claims. Close with what Module 2 will build on the sorted statements, and what Module 4 will do with the open sentences' families.", hint: "The material: the definition's three clauses (definitely; TRUE-or-FALSE; never both, never neither) — the payoff-chain (strict statements → rules run → dashboards report → arguments check). The refusals: the question gathers, the command moves, the opinion warms, the exclamation joys — none truth-bearing, all human. The bridge: the hole is Course 3's letter; the fill is substitution; the family closes wholesale in Module 4 (all fills? some fills?). M2: the sorted statements joined (AND, OR, NOT, XOR) — the material, in motion." },
    ],
  },

  revision: [
    "A statement: a sentence definitely TRUE or definitely FALSE — never both, never neither.",
    "The check-test: 'could I, in principle, check this?' — YES: statement; the NO-reasons sort the rest.",
    "Questions ask (no value) · commands direct (no value) · opinions taste (no value) · exclamations vent (no value) — sentences all, claims none.",
    "The four refusals are dignified: each type does its own job — logic selects claims, it does not rank speech.",
    "The soft jacket: 'I think' / 'probably' / 'maybe' report the speaker's confidence — strip it and test the claim inside.",
    "The disguised statement: 'I think the crate came early' → 'the crate came early' — checkable: a statement.",
    "The taste-contrast: 'I like the crate's timing' (no claim inside — refuse) vs 'I think the crate came early' (a claim inside — accept).",
    "Unknown-but-settled: the world fixed the value; we have not looked — a statement still (ignorance is no bar).",
    "The value's independence: the world settles it, we discover it — hope is not a check; 'not looked' is not 'no value'.",
    "The three-way discipline: exactly one value — never both (broken claims compute FALSE in M2), never neither (wobbles are outside).",
    "The wobble: 'sort of long' — no threshold, no check, no value: not a third kind of truth; not a statement at all.",
    "The payoff: strict statements → the rule runs → the dashboard reports → the argument checks → one day, the proof proves.",
    "Two-valued by design: the dashboard's two words, Shannon's two states — the course's foundation, chosen.",
    "An open sentence: a statement-shape with a precise hole ('the crate holds x rolls') — neither true nor false YET: the claim is incomplete, not mushy.",
    "The fill: 'x = 24' closes the hole into a statement — fill from the world, name the fill, re-run the test.",
    "The family-view: one open sentence, many fills — a family of statements, one per fill.",
    "Not-a-wobble: the open sentence CLOSES (precise hole); the wobble never does (no threshold); the question never claims.",
    "The bridge: Course 3's letters = Course 4's holes — algebra fills (c = 5 computes), logic judges (the claim TRUE or FALSE).",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the sorting floor is the requirements-analysis's first pass — the stakeholder's week arrives as mixed traffic (the ask, the directive, the preference, the fact) and only the claims become requirements. The soft-jacket rule is the hedging-catch ('probably deployed' → 'deployed? check the pipeline'), the unknown-but-settled is the data-backfill's dignity (the value exists; the log is missing), and the open sentence is the parameterised rule ('if crate_count >= x' — filled from config). The wobble-refusal is the acceptance-criterion's sharpness: 'sort of fast' is not a spec — 'p95 under 200ms' is.",
    "Programming: the type-system IS the sorting floor — the compiler refuses questions and commands where Booleans are expected (Dee's 'x is not defined' console error is a type error, verbatim). The soft jacket is the truthy-falsy trap ('if (userName)' — the cushion 'probably a user' evaluated as a value), the unknown-but-settled is the uninitialised variable (the value exists to be found), and the open sentence is the function's parameter (the hole, filled at call-time). The two-valued design is the bit: TRUE/FALSE, no third state — the wobble would not compile.",
    "Data work: every column has a type, and only Boolean columns feed filters — the sorting floor, industrial. The unknown-but-settled is the NULL (the value exists in the world; the record missed it — backfill, do not invent), the wobble is the unbounded string ('sort of long' in a free-text field: unqueryable), and the open sentence is the parameterised query ('WHERE count > :n' — filled at run-time). The check-test is the data-contract: claims only, sourced only, values from the world only.",
    "AI: the model's outputs are forced through the sorting floor — logits to labels (TRUE/FALSE with a confidence), the cushion-words in prompts stripped before parsing ('I think the answer is...' — the claim inside is what the eval grades), and the open sentence is the template ('the document is {n} pages long' — filled per document). The wobble-refusal is the eval's sharpness ('sort of correct' is not a grade — the rubric states the threshold), and the three-way discipline is the deployment decision: ship or not, two states, no mush.",
    "Your next step in this module: Chapter 3 — Propositions and Their Truth Values. The statement gets its formal name and its value gets its home: propositions, the T/F notation, the context-dependence of truth ('today', 'here' — the values that walk), and the letter-names (p, q) that Module 2 computes with.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "'The parcel weighed 2 kg' — statement (the label checkable), TRUE. 'Is the door locked?' — question: asks, claims nothing — no value.",
        "'Water the plant' — command: directs, does not describe — no value. 'The plant looks great' — opinion: taste, no check — no value. 'What a mess!' — exclamation: feeling — no value. One statement valued, four dignified refusals: the floor, run.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "'I think the bus is late' → strip the cushion → 'the bus is late' — checkable (the timetable): statement, TRUE (the promise missed by seven minutes).",
        "'Probably the parcel came' → strip → 'the parcel came' — checkable (the doorstep): statement, TRUE. The jackets unmasked both times: the cushions said how confident the speaker was; the claims said what the world made true. The claims kept their values regardless of the wrapping.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The discipline: every statement takes EXACTLY ONE value — TRUE or FALSE — never both, never neither.",
        "The broken claim ('the kettle is on AND off'): not two values coexisting — the same kettle, the same implied moment, opposite claims: Module 2's conjunction computes it FALSE. The wobble ('sort of locked'): no threshold, no check, no value — not a statement at all, outside on the sorting floor. Two-valued by design: the design holds at every edge.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The argument: 'the exact number of beans in the jar' is checkable IN PRINCIPLE (count them — however tedious), and the count has been SETTLED since the jar was filled: the world holds one answer. The definition asks about the claim's checkability, not the speaker's knowledge — so the sentence is a statement whose value is unknown-but-settled.",
        "What would make it NOT one: removing the check — a counterfactual with no fact to compare ('the number of beans that WOULD have been in the jar if the jar were bigger': no jar exists to count), or converting to taste ('the beans are lovely': no doorstep for beauty). The edge, stated: checkable-and-settled = in; unreachable-or-taste = out.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "'My commute is m minutes' — open sentence: the hole (m) is precise (one value wide), the claim's shape fixed; neither true nor false YET — it CLOSES on the fill.",
        "'The commute is sort of long' — wobble: no threshold ('sort of' = which number?), no check possible — NEVER closes; not a third value: outside. 'How long is the commute?' — question: it requests the very fact the open sentence will claim — no value, and no claim to close.",
        "The verdict: only the open sentence closes. The fill (m = 22, from the log) turns it into 'my commute is 22 minutes' — check-test passes, TRUE. The other two stay outside for their own honest reasons: the wobble for mush, the question for asking.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "From the paper: 'paid £3.50' — statement, TRUE (the receipt in hand; the claim matches the printed total).",
        "From the calendar: 'today is the 4th' — statement, TRUE (the page says). From the app: 'SENT: TRUE' — statement (the status line; the transfer's record). From the count: 'the inbox holds twelve' — statement, TRUE (counted just now). Four statements, three sources, every value carrying its check — the working world's diet, exactly as promised: written and counted.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The floor (my day): 'the parcel weighed 2 kg' — statement, TRUE (the label); 'is the door locked?' — question (asks; no value); 'water the plant' — command (directs; no value); 'the plant looks great' — opinion (taste; no value); 'what a mess!' — exclamation (feeling; no value).",
        "'I think the door is locked' — cushion stripped → 'the door is locked' — statement, TRUE (the bolt, felt). 'The plant is sort of thirsty' — wobble (no threshold: how dry is thirsty?): no value, refused.",
        "What could feed StallLine's rules: exactly the two statements (plus the unmasked one) — rules compute on claims with values; the question would need answering first (which yields the statement 'the door is locked'), the command would need executing, the opinion and wobble can never run. The diet, confirmed: claims only — everything else stays human.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The first — 'the till is open at nine AND the till is not open at noon': NOT broken. The same-moment test exposes the trick: the two conjuncts are about DIFFERENT moments — so it is really two statements wearing one sentence. Split them: 'the till is open at nine' (TRUE — the log) and 'the till is not open at noon' (TRUE — the log). Both check, both valued: healthy sentences, badly joined into one breath.",
        "The second — 'the till is open AND not open' (no times): the implied moment is the same, the claims are opposites — no world makes both true of one till at one moment. It claims (so it is not an opinion), but it is BROKEN: Module 2's conjunction computes it FALSE (p AND not-p never holds).",
        "The fixes: for the second, add the times — 'open at nine AND not open at noon' — which turns it into the first, splittable into two valued statements; or drop one conjunct and keep one clean claim. The lesson: the same-moment test separates the world's honest changes (a till that opens and closes — two statements, two values) from the language's broken breaths (one sentence claiming both at once — FALSE). Timing is not decoration; it is part of the claim.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The material, argued: the statement is logic's material because its definition BUYS the machinery. The three clauses — definitely (the check settles it), TRUE-or-FALSE (the two values), never-both-never-neither (the discipline) — are not pedantry but the price of computation: StallLine's rule runs because its conditions are two-valued claims; Module 3's tables tabulate because every row is a valued statement; the arguments check because their premises are checkable. Loosen the material ('sort of arrived') and every downstream tool stops: the payoff-chain runs strict-to-strict.",
        "The refusals, dignified: the question gathers the very facts the statements claim ('how many crates?' → the slip's '8:14'); the command moves the world the statements describe ('open the till' — and then a statement reports it); the opinion warms the market and the exclamation carries its joy — none truth-bearing, all human, all necessary. Logic SELECTS claims; it does not rank speech. The sorting floor's discipline is a boundary, not a judgment — and the disguised statement (the soft jacket) shows the boundary's care: 'I think the crate came early' is IN (a claim inside), 'I like the crate's timing' is OUT (taste inside): strip, test the claim, sort.",
        "The bridge, and the road: the open sentence is the honest edge — a statement-shape with a PRECISE hole ('the crate holds x rolls'): neither true nor false yet, because the claim is incomplete, not because it is mush (the wobble's wait is permanent; the open sentence's wait ends at the fill). The hole is Course 3's letter wearing logic's clothes: algebra filled it to compute (c = 5 → 120); logic fills it to judge ('the crate holds 24 rolls' — TRUE). Module 2 will join the sorted statements (AND, OR, NOT, XOR — the material, in motion); Module 4 will close whole families of fills ('for EVERY x...'; 'for SOME x...' — the quantifiers); Module 5 will collect the fills that work (the solution-sets, in embryo). The floor is sorted; the material is ready; the machinery starts next.",
      ],
    },
  ],

};
