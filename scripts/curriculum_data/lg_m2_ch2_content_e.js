// Course 4 (lg) — Module 2 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the any-one rule, the rescue, the width — tested from defining to tracing to auditing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Define the disjunction in one sentence, and say in which of the four cases it is FALSE.", hint: "The join of two statements, TRUE when at least one is true — it is FALSE only at (F,F), the empty morning: only both-false defeats it." },
      { q: "B2. Write the join 'cash or card' in all three costumes.", hint: "Speech: cash OR card. Paper: cash ∨ card (the open wedge, point down). Code: cash || card. One generous join, three inks." },
      { q: "B3. Run the four-case walk for OR: write all four lines with their answers, then state the one-true rule in your own words.", hint: "T,T → T · T,F → T · F,T → T · F,F → F. The rule: one true input is decisive — either side can rescue the rule." },
    ],
    intermediate: [
      { q: "I1. Wednesday: the card machine is down, the cash float is counted. Compute 'cash OR card' and name the pattern at work. Then compute the same morning under 'cash AND card' and say what the till card would have done.", hint: "Cash T, card F → OR gives TRUE — the sale goes; the pattern is the rescue (one true is decisive). Under AND: FALSE — the till card would have refused a perfectly good cash sale: the smuggled AND, lived." },
      { q: "I2. The sign reads 'open late on weekends OR market days'. Value the rule on: (a) a Tuesday market day; (b) a Saturday that is also a market day; (c) a plain Wednesday. Which case settles Chapter 1's standing question, and how?", hint: "(a) weekend F, market T → TRUE (the market day rescued it). (b) weekend T, market T → TRUE — both is allowed: the standing question settled (inclusive OR says TRUE at both-true). (c) F, F → FALSE — the only refusal." },
      { q: "I3. Convert this spoken promise into a written guard with the recipe: 'get in touch by email or phone'. Read the draft back with the any-one question, and give the case that must pass for the OR to be honest.", hint: "Conditions: email working (check the inbox), phone working (check the charge); join: OR; action: contacted. Draft-back: email down, phone up → contacted — one true passes, so the OR is honest. That Wednesday-case is the test." },
    ],
    challenging: [
      { q: "C1. The width audit, generous side: rule A is 'cash'; rule B is 'cash OR card'; rule C is 'cash OR card OR voucher'. In how many of the four cases is each true? Name the pattern, and give one real rule that is over-wide because of it.", hint: "A: 2 of 4. B: 3 of 4. C: 3 of 4 at minimum — true whenever ANY method works, and the both-false refusal retreats further with every alternative. Every OR adds a case back. Over-wide example: an alert that pages 'if CPU is high OR memory is high OR disk is full OR it is Tuesday' — it pages every Tuesday, forever." },
      { q: "C2. The diagnosis discipline. An any-one rule fires: 'contact by email OR phone — contacted: TRUE'. Explain precisely what the join does and does not tell you, and give the complete two-act reading. Then explain why dashboards built on ORs need both acts designed in, not improvised.", hint: "The join tells you: at least one path worked (one value, TRUE). It does not tell you: which one, or how well, or whether both did. The two acts: verdict (the join's value — instant), then diagnosis (the two checks asked separately). Dashboards need both because every passed OR begs 'which one?' — a panel that cannot answer it sends engineers hunting through logs at 3am; a panel that asks the two questions prints the route." },
      { q: "C3. Essay: the two doors. Tell the chapter's story — the dead machine, the till card, the walk, the calendar — and argue the thesis: that AND and OR are the market's (and the machine's) two moods, and that every rule ever written chooses one of the two widths. Close with the fork: where 'or' in speech parts ways from OR in logic, and what Chapter 4 will do about it.", hint: "The story: Wednesday's machine failure meets the till card 'CASH OR CARD'; the walk finds three permissions and one refusal (the empty till); the rescue pattern saves Wednesday; the calendar settles the both-true case (a Saturday market day — both allowed). The thesis: strictness (width 1) and generosity (width 3) are the only two-input widths on the belt; every guard spends one — locks or handles. The fork: menus say 'pick one' (both forbidden) — XOR, Chapter 4's tool, the belt's fourth light." },
    ],
  },

  revision: [
    "The disjunction: the join of two statements that is TRUE when at least one is true — p OR q.",
    "Three costumes, one join: OR in speech, p ∨ q on paper, p || q in code.",
    "The four-case walk: T,T → T · T,F → T · F,T → T · F,F → F — three permissions, one refusal.",
    "The one-true rule: one true input is decisive — either side rescues the rule. OR's mirror of AND's one-false rule.",
    "The single weakness: FALSE only at both-false (the empty morning) — and the join never names which path carried it.",
    "The rescue pattern: the true side saves the rule from the false side — Wednesday's cash, the market day, the afternoon slot.",
    "The payment gate traced: three permissions in four cases — the door with two handles, against AND's door with two locks.",
    "The any-one calendar: a union of days — any listed day qualifies ('weekends OR market days'); Module 5 will name it the union.",
    "The both-true case, settled: inclusive OR says TRUE — both is allowed; the sale goes once.",
    "Inclusive OR is the logician's (and the machine's) default; the pick-one menu meaning is a different operation — XOR, Chapter 4.",
    "Writing: the recipe re-aimed — say it with 'or', list, join, read back with the any-one question ('does one true pass this?').",
    "The smuggled AND is this chapter's classic bug: an alternative promise written with both-demands refuses every single-path morning.",
    "Reading: two acts — the verdict (either yes → TRUE), then the diagnosis (the two checks, asked separately: which path carried it?).",
    "Checking: the both-false test — walk the cases, then try the wish-for-refusal; over-generosity is caught on purpose.",
    "OR widens: every added alternative adds a case back (2 of 4 → 3 of 4) — the mirror of AND's narrowing.",
    "Mirror twins: AND and OR agree at (T,T) and (F,F) and disagree in the middle two — the diff habit, spoken at every session's end.",
    "The belt: AND · OR done · NOT next (the flip, promoted from Module 1) · XOR · COMBINE.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the customer's 'either' is where OR-logic earns its keep — 'pay by invoice or card', 'sync nightly or on demand', 'deploy to cloud or on-prem'. Converting each to a guard is the discovery-meeting discipline, and the draft-back question ('does one true pass this?') is the follow-up email that confirms the requirement before it becomes a feature. The width audit is the honest warning the client needs: every alternative added to a process gate widens it — 'approve if the manager OR the deputy OR anyone on the leadership list signs' is a gate that almost never refuses, and that is sometimes a finding, not a feature.",
    "Programming: OR-chains guard every path that must not be a single point of failure — fallbacks (primary || secondary), feature exceptions (enabled || override), input validation (email || phone). The two acts are the observability lesson: a boolean 'true' in the logs answers the verdict but never the route, so the senior engineer logs the diagnosis too (which condition fired). And the over-wide OR is the classic on-call horror — an alert that fires 'if traffic spikes OR the weekend OR a deploy' pages all week: widths are spent, not free.",
    "Data work: every 'any of these' filter is a disjunction — 'customers in London OR Manchester OR Leeds', 'status pending OR failed'. The widening is row arithmetic: each OR adds rows back that the previous conditions removed, and the counts move exactly as the width says (2 of 4 → 3 of 4, in cases; 12k rows → 31k rows, in records). When a stakeholder asks why the dashboard numbers 'seem high', the first question is the join: how many ORs, and did each one earn its case back?",
    "AI: fallback chains are disjunctions — 'route to the fast model, or the accurate one if it is available, or the cache if either fails'. The both-true case is the routing decision the OR itself cannot make (both models up: the join says TRUE; the ROUTER still must pick one — a separate rule). And guard-rail refusals are usually ANDs of conditions while permissions are ORs of paths: 'answer if grounded OR cited' is a wide gate that lets some sketchy answers through, and the eval sheet is where that width gets audited — the both-false test, run on a prompt.",
    "Your next step in this module: Chapter 3 — Logical NOT (Negation). The flip promoted: one input, the swap — Module 1's statement-level move becomes an operation of the algebra, with its precedence, its coat, and the trap every beginner meets exactly once.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The disjunction is the join of two statements that is TRUE when at least one is true — p OR q demands ANY ONE, and both is fine.",
        "It is FALSE in exactly one of the four cases: both-false (F,F), the empty morning — only the failure of every path defeats it.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Speech (and running text): 'cash OR card' — the till card's own words. Paper (the whiteboard): cash ∨ card — the open wedge, point down, said 'or'.",
        "Code (most languages): cash || card — the double pipe (Python spells it 'or'). One generous join, three inks: same three permissions, same single refusal, whichever costume it wears.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The walk, all four lines: p T, q T → TRUE (both — fine). p T, q F → TRUE (the first carried it). p F, q T → TRUE (the second carried it). p F, q F → FALSE (the empty morning). Three TRUEs, one FALSE.",
        "The one-true rule, in my words: a single true input settles the matter — either side can carry the whole rule, and the other side's failure costs nothing. The mirror of AND's 'one false is fatal' — here, one true is decisive.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Wednesday computed: cash TRUE (the float is counted), card FALSE (the machine is down) → 'cash OR card' is TRUE → the sale goes. The pattern: the RESCUE — the true side (cash) saved the rule from the false side (the dead machine).",
        "The same morning under 'cash AND card': cash T, card F → one false is fatal → FALSE → the till card would have REFUSED a perfectly good cash sale — the smuggled AND, lived from the customer's side of the counter.",
        "The lesson in the pair: the two joins take the same morning to opposite verdicts, and the rule's MEANING chose the join — a payment gate means alternatives, so it means OR. Writing the join that matches the promise is the whole craft.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "(a) Tuesday market day: weekend FALSE, market-day TRUE → one true is decisive → TRUE — the market day rescued the late opening.",
        "(b) Saturday market day: weekend TRUE, market-day TRUE → BOTH-TRUE — and the join still says TRUE: both is allowed. This is the case that settles Chapter 1's standing question: inclusive OR includes the both-true case among its truths — the shop opens late once, however twice-qualified the day is.",
        "(c) Plain Wednesday: weekend FALSE, market-day FALSE → both-false, the only refusal → normal hours. Two rescues and one refusal: the any-one calendar, walked on a real week.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The recipe, run: (1) SAY it with 'or' — 'get in touch by email or phone'. (2) LIST — email working (check the inbox), phone working (check the charge). (3) JOIN — email OR phone. (4) READ BACK with the any-one question: 'does one true pass this?'",
        "The read-back: email down (F), phone up (T) → contacted? The join computes TRUE → yes, one true passes — the OR is honest, and the promise is Wednesday-proof by design.",
        "The case that must pass: exactly that one — a single working path with the other dead. If the written rule refused it, an AND would have been smuggled into an alternative; the draft-back step catches it before it ships, at the cost of one minute.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The audit: A ('cash' alone) is true at (T,T) and (T,F) — 2 of 4. B ('cash OR card') is true at three cases — 3 of 4: the card's availability added back the (F,T) case. C ('cash OR card OR voucher') is true whenever ANY method works — and with three paths the both-false refusal needs all three to fail at once: the gate retreats further with every alternative.",
        "The pattern: every OR adds a case back — the mirror of Chapter 1's every-AND-removes-one. Generosity is row arithmetic, not a mood: each alternative is a purchase of extra cases, paid for in refusals given up.",
        "The over-wide rule: the alert that pages 'if CPU is high OR memory is high OR disk is full OR it is a deploy day' — the fourth alternative makes it fire every deploy day regardless of the machines' health, and the on-call engineer learns to ignore it (the worst thing an alert can teach). The cure is the both-false test's step 3: invent the case you wish refused, and cut the alternative that breaks it.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "What the join tells you: one value — TRUE — meaning 'at least one path worked'. That is the verdict, and it is instant and complete AS a verdict.",
        "What it does not tell you: WHICH path carried it, whether both did, or how well the working one performed — the join outputs a truth value, not a route report. 'Contacted: TRUE' is silent between email and phone.",
        "The two-act reading: ACT ONE, the verdict — read the join's value (TRUE — contacted). ACT TWO, the diagnosis — ask the two questions separately (is email true? is the phone true?) and the route prints itself (email T, phone F → it was the email). Two acts, two seconds, complete information.",
        "Why dashboards need both designed in: every passed OR on a dashboard is followed, within seconds, by a human asking 'which one?' — and a panel that cannot answer sends the engineer to the logs at 3am. Designing the diagnosis INTO the panel (each condition logged beside the join's value) is the difference between an alert that ends an incident and one that starts a hunt. The join passes; the checks name the path: both acts are the spec.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The story: Wednesday begins with a dead card machine and the expectation of refusals — and the till card answers with the market's other mood: 'CASH OR CARD — we will take one of them.' The four-case walk prices the mood: three permissions in four cases, one refusal (the empty till — no method, no sale). The rescue pattern carries the week: Wednesday's cash, the Tuesday market day, the afternoon slot that saves the delivery. And the Saturday market day settles the question Chapter 1 left standing: both-true is TRUE — both is allowed, and the shop opens late exactly once.",
        "The thesis, argued: AND and OR are the two moods every rule ever written has chosen between — the door with two locks (width 1: everything must hold together) and the door with two handles (width 3: any path is enough). The payment system, the launch checklist, the border, the till: each is a mood, chosen. Strictness buys meaning (a yes from an AND-gate is worth more because it cost more); generosity buys reach (an OR-gate fails only when everything fails). Neither mood is better — each is a purchase, and the craft is matching the purchase to the promise: locks where things must hold together, handles where one path is enough.",
        "The two moods, priced together: they agree at the top (everything works: both say TRUE) and the bottom (nothing works: both say FALSE) — all the drama is the middle two, where one side holds and one fails. That is where rules are written, tested and debugged; the belt's first pair covers exactly those two cases with opposite answers, and every compound the course will ever build (Chapter 5) is these two answers, stacked.",
        "The fork, and the next door: speech's 'or' sometimes means pick-one — 'tea or coffee?' forbids both — and that meaning is NOT the logician's OR. It is a different operation, already flagged on the belt's fourth light: XOR, the either-or that breaks the both-true line. Chapter 4 takes it down and walks its cases; until then, the honest table stands: at both-true, OR says TRUE — both is allowed — and the market's generous door stays open.",
      ],
    },
  ],

};
