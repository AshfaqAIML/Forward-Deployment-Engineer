// Course 3 (al) — Module 1 Chapter 4 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the citizens, the disguises, the surgery — tested from sorting to dissecting to attributing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Define constant and coefficient in one sentence each, with the stall's example of each.", hint: "Constant: a fixed number that never varies (the float 45 — standing; the 24 rolls-per-crate — fixing). Coefficient: the number multiplied against a variable, saying how many (the 3 in 3b — pounds per bag)." },
      { q: "B2. Dissect 12n + 7 in protocol order (variable → coefficient → constant), read the grammar aloud, and evaluate at n = 8.", hint: "Variable: n (boxes); coefficient: 12 (jars per box); constant: 7 (the loose jars). Grammar: 'twelve jars for every box n, plus seven loose ones.' n = 8: 96 + 7 = 103 ✓." },
      { q: "B3. Unmask the invisible 1s: state the coefficients of b in 45 + 3b + 2b and n in 12n + n; show b + b = 2b by the ghost-work.", hint: "The bare b's coefficient is 1 (invisible); the bare n's is 1. Ghost-work: b + b = 1b + 1b = 2b — the invisible ones, counted." },
    ],
    intermediate: [
      { q: "I1. Portrait the floors: evaluate 6 + 3k and 30 + 2c at variable-zero, and name each fixed cost in business terms.", hint: "k = 0 → 6: 'the flag-fall — the fare's floor (the cab called, the metre not run).' c = 0 → 30: 'the set-up — the batch's floor (the kitchen prepped, no crates).' The constants, paid every day, scaling never." },
      { q: "I2. The disguises: rewrite b/2, 'a third of t', and 0.25n as coefficient-form; then evaluate b/2 at b = 12 and 0.25n at n = 8.", hint: "½b; ⅓t; ¼n — three costumes, one citizen (the attached number). b/2 at b = 12: 6 ('half the tray'); 0.25n at n = 8: 2 ('a quarter of the boxes' jars')." },
      { q: "I3. The named surgery: on 45 + 3b, the float rises 45 → 50. Name the patient, the stood citizens, write the new card, re-evaluate b = 12, attribute the difference.", hint: "Patient: the CONSTANT (45 → 50); stood: the coefficient 3, the letter b, the shape. New card: 50 + 3b. b = 12: 50 + 36 = 86 (was 81: +5 — the float's rise, exactly; the bags' contribution unchanged)." },
    ],
    challenging: [
      { q: "C1. The double surgery: price 3 → 4 AND float 45 → 50, both next month. Run each cut separately (two interim cards, two re-evaluations each), then the combined card — and attribute one day's total change to its two citizens.", hint: "Cut one: 45 + 4b (b = 12: 93 — +12, the bags' pound each). Cut two: 50 + 3b (b = 12: 86 — +5, the float). Combined: 50 + 4b (b = 12: 98 — +17 = +12 bags' + +5 float's: each day's rise splits cleanly by citizen)." },
      { q: "C2. The full protocol on a foreign formula: dissect distance = speed × time and price = cost + margin (citizens, grammar aloud, the society's shape) — then evaluate the road-rule at s = 60, t = 2 with the four steps.", hint: "Road-rule: two variables (s, t) multiplied; invisible-1 coefficients; NO standing constant — the simplest society. Grammar: 'the distance is the speed for every hour of time.' Price-rule: two standing constants, no variable — the most fixed society. Evaluation: s = 60, t = 2 → 60 × 2 = 120 km (estimate ~120, compute 120, compare ✓)." },
      { q: "C3. Essay: the expression's citizens. Argue the chapter's thesis — that every expression is a small society (constants standing, coefficients scaling, variables walking) — using the till-card's anatomy, the ghost-hunt (the invisible 1s), and the named surgery as evidence; close with the protocol ('dissect first, compute second') and the lens's reach (science's and business's formulas, the same citizens).", hint: "The society: the constant (the anchor — two homes: standing and fixing), the coefficient (the scaler — the rates' home, the what-if's patient), the variable (the walker). The evidence: 45 + 3b's three citizens (the float, the price, the bags); the invisible 1s (b IS 1b; b + b = 2b); the surgery (the named patient, the stood citizens, the attributable differences). The protocol: dissect first — the misreads die at the grammar. The lens: F = ma, price = cost + margin — the same citizens everywhere." },
    ],
  },

  revision: [
    "The constant: a fixed number that never varies — STANDING (the float 45, alone by addition) or FIXING (the 24 in 24c, the rate inside a product).",
    "The coefficient: the number multiplied against a variable — it says HOW MANY (3b: three pounds per bag; 24c: twenty-four rolls per crate).",
    "The attachment-test: 'is this number multiplied against a letter?' — yes: coefficient; no: constant, standing.",
    "The citizenship-test: 'could this number be different tomorrow without the WORLD changing?' — no: constant.",
    "The anatomy protocol: FIND the variable → NAME its attached coefficient → NAME the standing constant → READ the grammar aloud → THEN compute.",
    "The grammar: '45 + 3b — the float forty-five, plus three pounds for every bag b' — lossless: a stranger writes it back.",
    "The invisible 1: every bare variable carries it — b IS 1b; dropped for brevity, present in the anatomy.",
    "The ghost-work: b + b = 1b + 1b = 2b — the invisible coefficients, counted (Module 2's simplification, tasted).",
    "The plain constant: the expression's FLOOR — the amount present before any variable's work; its portrait: b = 0 → 45 (the till at rest).",
    "The fixed cost: the standing constant's business name — the float, the flag-fall, the set-up: paid every day, scaling never.",
    "The fraction coefficient: b/2 IS ½b — the bar, the words, and the decimal as three costumes of one citizen.",
    "The what-if's patients: the COEFFICIENT (rate changes) · the CONSTANT (base changes) · the variable's meaning (rare) — name the patient, state the stood citizens.",
    "The surgery's attribution: b = 12 after the price-cut: 93 (was 81) — +12, twelve bags a pound each: every difference attributable.",
    "The protocol: DISSECT FIRST, COMPUTE SECOND — thirty seconds of anatomy; the misreads die at the grammar, not in the totals.",
    "The lens: distance = speed × time (two walkers, no floor) · price = cost + margin (all floor, no walkers) — the same citizens, everywhere.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the citizens are the config-file's anatomy — the CONSTANTS are the fixed settings (the region, the API version: 'fixed by the world'), the COEFFICIENTS are the scaling parameters (the replica-count, the batch-size: 'how many per unit'), and the VARIABLES are the runtime inputs (the request-load, the queue-depth). The fixed costs are the infra's floor (the idle bill: the portrait at load-zero — the cluster at rest still costs), and the named-patient surgery is the change-management discipline (one parameter cut; the others named untouched; the diffs attributable). The dissect-first protocol is the code-review's first read: structure before behaviour.",
    "Programming: the expression's citizens are the language's literals and operators — the magic numbers (the constants: named and hoisted — the config's 45), the scaling factors (the coefficients: the multipliers in every transform), and the variables (the walkers). The invisible 1 is the implicit multiplication (n means 1×n in every language), the fixed cost is the base-cost in every pricing function (the floor before the per-unit arithmetic), and the named-patient surgery is the feature-flag discipline (one constant changed, the rest named, the rollback = the drawer's old card).",
    "Data work: every metric definition is an anatomy (the constant baseline, the scaling coefficients, the runtime variables) — and the dissect-first protocol is the metric-review's first read ('find the variable, name the rate, name the floor — then query'). The fixed cost is the platform's baseline spend (the portrait at zero-load), the what-if is the scenario model (the coefficient cut, the others stood), and the ghost-work (b + b = 2b) is the aggregation's daily labour: the invisible ones, summed at scale.",
    "AI: the model's weights ARE coefficients — millions of them, LEARNED rather than given (the anatomy's citizens, trained), and the learning-rate is itself a coefficient on the update. The fixed costs are the inference floor (the model's memory and latency, present before the first token), the variables are the inputs (the prompts, walking), and the dissect-first protocol is the architecture read (find the tensors, name the scalings, name the constants — before running). The what-if is the fine-tune: one layer's coefficients adjusted, the others frozen — the named-patient discipline at industrial scale.",
    "Your next step in this module: Chapter 5 — Terms in Algebra. The citizens get their groupings: the expression's ingredients (the plus-separated chunks), the signs that belong to the terms that follow, the like-and-unlike preview, and the term-counting craft — the anatomy's next layer.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "Constant: a fixed number in an expression — it never varies. The stall's examples: the float 45 (STANDING — alone by addition) and the 24 in 24c (FIXING — the rate: twenty-four rolls per crate, fixed by the packing).",
        "Coefficient: the number multiplied against a variable — it says HOW MANY of the letter's unit. The stall's example: the 3 in 3b — three pounds for every bag. The test that sorts them: multiplied against a letter → coefficient; standing alone → constant.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The protocol: FIND the variable — n (the van's boxes); NAME the coefficient — 12 (jars per box: 'how many for every box? twelve'); NAME the standing constant — 7 (the loose jars: no letter attached).",
        "The grammar aloud: 'twelve jars for every box n, plus seven loose ones' — lossless (a stranger writes 12n + 7 back). The evaluation: n = 8 — STATE ('the van's delivery'), SUBSTITUTE (12 × 8 + 7), RUN (96 + 7 = 103; the beats: estimate ~105, compute 103, compare ✓), REPORT ('103 jars, delivered').",
      ],
    },
    {
      ref: "B3",
      answer: [
        "In 45 + 3b + 2b, the bare b's coefficient is 1 — invisible by convention, present in the anatomy. In 12n + n, the bare n's coefficient is 1 likewise.",
        "The ghost-work: b + b = 1b + 1b = 2b — the invisible ones, summed (the citizenry fully populated: no bare letters, only coefficients — some visible, some not). Module 2's simplification runs on exactly this labour.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "6 + 3k at k = 0 → 6: 'the flag-fall — the fare's FLOOR: the cab called and cancelled, and the flag-fall stands. Paid every day, scaling never.'",
        "30 + 2c at c = 0 → 30: 'the set-up — the batch's floor: the kitchen prepped and cleaned, no crates ordered, and the thirty stands.' The business anatomy's oldest split — fixed against variable costs — met on the stall's own cards.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The rewrites: b/2 = ½b (the division-bar is the coefficient's costume); 'a third of t' = ⅓t (the words are the costume); 0.25n = ¼n (the decimal is the costume) — three disguises, one citizen each: the attached number, scaling.",
        "The evaluations: b/2 at b = 12 → 6 ('half the tray — the fraction-coefficient computing'); 0.25n at n = 8 → 2 ('a quarter of the boxes' jars'). The citizen works in every costume.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The patient: the CONSTANT — 45 → 50 (the float's rise; the base-change surgery). The stood citizens: the coefficient 3 (the price), the variable b (the bags), the shape (+).",
        "The new card: 50 + 3b. The re-evaluation: b = 12 → 50 + 36 = 86 — was 81: the difference is +5, the float's rise EXACTLY (the bags' 36 unchanged: the coefficient stood, and the attribution proves it). The change-control: the old card dated into the drawer — reversible, regime-marked.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "Cut one (the coefficient): 3 → 4 → the card 45 + 4b; b = 12 → 93 (was 81: +12 — twelve bags, a pound each; the float stood). Cut two (the constant): 45 → 50 → the card 50 + 3b; b = 12 → 86 (was 81: +5 — the float's rise; the bags' 36 unchanged).",
        "The combined card: 50 + 4b. The re-evaluation: b = 12 → 50 + 48 = 98 — was 81: the total change +17, ATTRIBUTED cleanly (+12 from the coefficient's cut, +5 from the constant's — the two citizens' contributions separable in every total).",
        "The change-control: two named patients, two attributable differences, one combined card, the old cards dated in the drawer. The anatomy's payoff: changes that can be explained, not just observed.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The road-rule (distance = speed × time): two VARIABLES (s, t) multiplied; the coefficients are invisible-1s; NO standing constant — the simplest society (two walkers, no floor). The grammar: 'the distance is the speed, for every hour of the time.'",
        "The price-rule (price = cost + margin): two STANDING constants (the cost, the margin), no variable — the most fixed society (all floor, no walkers). The grammar: 'the price is the cost, plus the margin.' Two foreign formulas, familiar citizenries: the lens, working beyond the stall.",
        "The evaluation (the road-rule): s = 60, t = 2 — STATE ('s = 60 km/h; t = 2 h'); SUBSTITUTE (60 × 2); RUN (estimate ~120, compute 120, compare ✓); REPORT ('120 km — the journey's distance'). The physicist's card, run with the stall's discipline.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The society, argued: every expression is a small society with three citizen-types. The CONSTANT anchors — standing alone (the float 45: the expression's floor, present even at variable-zero) or fixing inside a product (the 24: rolls per crate, the world's fact). The COEFFICIENT scales — the attached number saying how many (3b: three pounds per bag; every 'per' of the working world lands here). The VARIABLE walks — the day's value, the rule's reason for being. The till-card's anatomy (45 + 3b: float, price, bags) shows the three citizens cohabiting one working sentence.",
        "The evidence: the ghost-hunt found the hidden citizens — every bare variable IS 1b (the invisible coefficient, dropped for brevity but counted: b + b = 1b + 1b = 2b), and the fraction disguise (b/2 IS ½b) showed the citizenry richer than the naked eye sees. The named surgery showed the society's dynamics: the what-if touches ONE citizen (the coefficient 3 → 4) while the others stand (the float; the letter), and every difference is attributable (b = 12: +12 — twelve bags, a pound each). Changes that can be explained: the anatomy's payoff.",
        "The protocol, and the lens: DISSECT FIRST, COMPUTE SECOND — find the variable, name its coefficient, name the standing constant, read the grammar aloud; only then substitute. The misreads die at the grammar ('3b means b + 3' — no: the sentence says 'three pounds for every bag'), not in the totals. And the lens reaches: distance = speed × time (two walkers, invisible-1 coefficients, no floor — the simplest society), price = cost + margin (all floor, no walkers — the most fixed), the machine's millions of learned coefficients (the anatomy, industrial). The citizens are everywhere; the microscope is permanent.",
      ],
    },
  ],

};
