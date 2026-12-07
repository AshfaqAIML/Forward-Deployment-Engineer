// Course 3 (al) — Module 1 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the three jobs, the questions, the promise — tested from holding to planning to promising. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the three jobs arithmetic cannot do, with a one-line example of each.", hint: "HOLD (the lost receipt: 45 + 3b = 81 — the question alive); GENERALISE (one rule for a season of lists); ASK BACKWARD ('crates for 200 rolls?' — phrased with the letter)." },
      { q: "B2. Mend two ghosts by backward-thinking, each checked forward: 45 + 3b = 81 (bags); 12n = 96 (boxes).", hint: "Strip the float (81 − 45 = 36), divide the rate (12 bags); check 45 + 36 = 81 ✓. Divide (96 ÷ 12 = 8 boxes); check 12 × 8 = 96 ✓." },
      { q: "B3. Run the what-if: the bag-price rises 3 → 4. Name what changed, what did not, and re-evaluate b = 12 and b = 7.", hint: "Changed: the coefficient of b (3 → 4). Unchanged: the float 45, the letter b, the rule's shape. New card: 45 + 4b → b = 12: 93 (was 81); b = 7: 73 (was 66)." },
    ],
    intermediate: [
      { q: "I1. Hold, then mend: a taxi fare of 24 with flag-fall 6 and £3 a kilometre — the receipt's distance lost. Phrase, list the knowns, mend, check.", hint: "6 + 3k = 24 (k = kilometres); knowns: 6, 3, 24. Mend: strip (24 − 6 = 18), divide (18 ÷ 3 = 6): six kilometres; check: 6 + 18 = 24 ✓." },
      { q: "I2. Plan: the savings target £500 at £45 a week — phrase the question, compute the honest division, and decide on the remainder.", hint: "45w vs 500; 45 × 11 = 495 (5 short) → 12 weeks to COVER (the covering week named). Decision: 12 weeks (the miss is a broken target; the spare week is slack) — the remainder honoured, not ignored." },
      { q: "I3. Generalise with the check: the delivery lines 12 × 1 = 12, 12 × 2 = 24, 12 × 3 = 36, 12 × 5 = 60 — collapse, faithfulness-check, and ask one backward question.", hint: "The engine '12 ×' circled; the rule JARS = 12n (n = boxes); the check at n = 1, 2, 3, 5 → 12, 24, 36, 60 ✓. Backward: 'boxes for 96 jars?' → 96 ÷ 12 = 8." },
    ],
    challenging: [
      { q: "C1. The three jobs, evidenced on one rule of your own (from your week): hold one unknown, generalise one list, ask backward one target — each with the working shown.", hint: "E.g., JARS = 12n: hold ('the delivery count lost — n held until the driver rings'); generalise (the week's lines collapsed, checked); ask-backward ('boxes for 100 jars?' → 8 + 4 over → order 9). The rule working all three jobs is the chapter's thesis, evidenced." },
      { q: "C2. The what-if, double: on the wall-card 45 + 3b, the price rises to 4 AND the float is raised to 50 next month. Run both changes surgically (what changed, what did not, two days re-evaluated each way), and state the combined card.", hint: "Change one: the coefficient 3 → 4 (45 + 4b; b = 12: 93). Change two: the constant 45 → 50 (50 + 3b; b = 12: 86). Combined: 50 + 4b (b = 12: 98; b = 7: 78). What never changed: the letter b, the shape. Two surgical cuts, one combined card — each change attributable." },
      { q: "C3. Essay: the case for the letter. Argue the chapter's thesis — that arithmetic's three blind spots (hold, generalise, ask-backward) are the working world's three daily needs — using the stall's week (the lost receipt, the Saturday plan, the price rise) as evidence, and close with the promise: what Module 3's balance will do to the ghost-file you have started.", hint: "The blind spots: arithmetic answers-or-blanks (no hold), writes every day separately (no generalise), computes forward only (no ask-backward). The evidence: the wiped slips (the hold saved the day), the ledger-quiet after the collapse (the errors consolidated), the target-question that digits cannot phrase. The promise: the balance — the held letters of the ghost-file, released by official moves; the improvisation (strip, divide) retired for one method." },
    ],
  },

  revision: [
    "The three jobs arithmetic cannot do: HOLD the unknown · GENERALISE the rule · ASK BACKWARD.",
    "A dash is a death; a letter is a wait — the lost count gets its lettered rule (margin-noted, knowns listed).",
    "The hold's anatomy: the rule with one letter (45 + 3b = 81), the knowns listed, the letter margin-noted — exact, waiting.",
    "The generalise-check: the rule must reproduce every known line (faithfulness) — then it covers days not yet lived.",
    "The target-question: 'crates for 200 rolls?' — not a sum, an aim; phrased as the rule vs the target (24c vs 200).",
    "The reverse problem: known output, known rule, one missing input — strip and divide (backward), always checked forward.",
    "The planning problem: target + rule + honest remainder — and the remainder DECIDED on (order 9, or top up).",
    "The what-if: one coefficient (or constant) changes — name what changed and what did not; every day re-evaluates itself.",
    "The surgical answer: the change attributed (the coefficient), the unaffected listed (the float, the letter, the shape).",
    "The swap-back: the old rule-card stays in the drawer — the old days remain computable.",
    "The regime-mark: a changed coefficient dates the change — the ledger's honesty is regime-honest.",
    "The pinned formula: write · margin-note · faithfulness-check · backward-test · pin — the stall's memory, one card at a time.",
    "The formula wall: business's quotes and orders, science's laws, data's metrics — the same cards, everywhere.",
    "The ghost-file: every held letter, dated, kept — Module 3's balance arrives to YOUR questions.",
    "The promise: by Module 3, the held unknowns come back solved — the balance official, the improvisation retired.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the three jobs are the field's three daily verbs — the INCIDENT hold ('the missing field is held as the ghost until the backup lands'), the PIPELINE generalise ('one transformation rule for every day's batch — never hand-recompute'), and the CAPACITY ask-backward ('users needed for the Q3 target?'). The what-if is the scenario model ('the rate doubles — re-run the cost model, one parameter changed'), and the pinned formula is the runbook itself: margin-noted, faithfulness-checked, dated. The ghost-file is the incident queue: every held unknown, dated, awaiting its balance.",
    "Programming: the variable is the hold (the program's letters wait for their values at runtime — millions of ghosts, released in order), the function is the generalise (one rule, every call), and the what-if is the parameter change (one constant edited, the whole system re-evaluates — the config file is the coefficient drawer). The faithfulness-check is the regression test: the rule must reproduce every known case before it ships. And the ghost-file is the backlog: dated, held, awaiting the releases that balance them.",
    "Data work: the missing field is the NULL (the ghost, held), the metric definition is the pinned card (margin-noted: 'sessions = ...'), and the what-if is the scenario column of every model (the coefficient changed, the projections re-run). The faithfulness-check is the reconciliation ('the rule must reproduce last quarter's closed books'), and the regime-mark is the data-versioning discipline (which rows ran under which rule — the ledger's honesty, industrial).",
    "AI: the model's weights are millions of held letters — the ghost-file at planetary scale — and training is the balance, run iteratively (each gradient step releases a little of the hold). The what-if is the inference-time parameter change (temperature, top-p: the coefficients of generation), the pinned formula is the model card (margin-noted, benchmark-checked), and the faithfulness-check is the evaluation suite: the rule must reproduce the knowns before it meets the unknowns.",
    "Your next step in this module: Chapter 3 — Understanding Variables. The letter gets its full chapter: what a variable IS (the letter whose value varies), how it differs from an unknown (the fixed-but-hidden), the choosing of good letters, and the substitution craft — the recipe-run, made official.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "HOLD — the lost receipt: the slips wiped but the question written (45 + 3b = 81) — the count alive as a letter, exact and waiting. Arithmetic's dash would have buried it.",
        "GENERALISE — the season's ledger: every day's near-identical line collapsed into one rule-card (45 + 3b), faithfulness-checked — one card instead of ninety rewrites. ASK BACKWARD — the Saturday plan: 'crates for 200 rolls?' phrased as 24c vs 200 — a target-question digits alone cannot phrase, answered with the honest remainder.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "45 + 3b = 81 (the bags' ghost): strip the float — 81 − 45 = 36; divide the rate — 36 ÷ 3 = 12. Twelve bags; checked forward: 45 + 3 × 12 = 81 ✓.",
        "12n = 96 (the delivery's ghost): divide by the per-box count — 96 ÷ 12 = 8. Eight boxes; checked forward: 12 × 8 = 96 ✓. Two mends, two levels — the ghosts released by backward-thinking (and by Module 3's balance, officially).",
      ],
    },
    {
      ref: "B3",
      answer: [
        "What changed: the coefficient of b — 3 → 4 (the bag-price; the rule's only touched part). What did NOT change: the float (45), the letter (b), the rule's shape (+). The new card: 45 + 4b.",
        "The re-evaluations: b = 12 — 45 + 48 = 93 (was 81: +12, the twelfth bag's extra pound); b = 7 — 45 + 28 = 73 (was 66: +7). Every day updates by substitution — the season's arithmetic followed one digit. The old card: kept in the drawer (a price reversal restores it).",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The phrasing: 6 + 3k = 24, margin-noted 'k = kilometres travelled'; the knowns listed: flag-fall 6, rate 3/km, total 24.",
        "The mend: strip the flag-fall — 24 − 6 = 18 (the distance-money alone); divide the rate — 18 ÷ 3 = 6. Six kilometres; checked forward: 6 + 3 × 6 = 24 ✓. The ghost released — and filed (Module 3 will re-open it by balance).",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The phrasing: 45w vs 500 — 'weeks needed to cover the target' (the cover-word felt: Module 4's ≥, approaching).",
        "The honest division: 45 × 11 = 495 — five short of the target; 45 × 12 = 540 — forty over. The decision: 12 weeks (the covering week: a broken target costs more than a slack week — the remainder honoured, the judgment stated). The plan: '£500 by week 12 — with £40 spare by the twelfth Friday.'",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The collapse: the engine '12 ×' circled in every line; the changing part (the boxes) dressed as n; the rule JARS = 12n, margin-noted 'n = boxes delivered'.",
        "The faithfulness-check: 12n at n = 1, 2, 3, 5 → 12, 24, 36, 60 — every known line reproduced: the rule trusted. The backward question: 'boxes for 96 jars?' → 96 ÷ 12 = 8 boxes (checked: 12 × 8 = 96 ✓). One card, the list retired, the backward-question answered.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The rule (example): JARS = 12n, margin-noted 'n = boxes delivered'.",
        "HOLD: the delivery-count lost — the jars' total known (60) but the boxes forgotten: 12n = 60 held, the ghost waiting (mendable: 60 ÷ 12 = 5).",
        "GENERALISE: the week's delivery lines (12 × 1, 12 × 2, 12 × 5...) collapsed into the card, faithfulness-checked at every known count — one rule for every delivery-day the year brings.",
        "ASK-BACKWARD: the stock target — 'boxes for 100 jars?' → 100 ÷ 12 = 8 boxes and 4 jars over → order 9 (the spare weighed: pence against a stock-out). One rule, three jobs evidenced: the chapter's thesis, personal.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Change one (the coefficient): 3 → 4 — named, cut; the new card 45 + 4b; re-evaluated: b = 12 → 93 (was 81), b = 7 → 73 (was 66). What did not change: the float, the letter, the shape.",
        "Change two (the constant): 45 → 50 — named, cut; the card 50 + 3b; re-evaluated: b = 12 → 86 (was 81), b = 7 → 71 (was 66). What did not change: the price per bag, the letter, the shape.",
        "The combined card: 50 + 4b — both cuts, attributed; re-evaluated: b = 12 → 98, b = 7 → 78 (each day's rise = the float's +5 plus the bags' extra pound each: the two changes separable in every total). What NEVER changed: the letter b, the rule's shape. Two surgical cuts, one honest combined card — the what-if, doubled and disciplined.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The case, argued: arithmetic's magnificence (Course 2's proof) has three blind spots, and the working world runs on all three. It cannot HOLD: a missing number erases the question (the wiped slips would have killed Tuesday's count forever — but 45 + 3b = 81 kept the day alive as a held question, and the letter came back). It cannot GENERALISE: every day's sum is a separate hand-written line — a season of ledger-entries, each a fresh chance for a slip, while the rule-card's arithmetic is written once, checked once, and covers days not yet lived.",
        "It cannot ASK BACKWARD: the working world's most valuable questions are targets ('crates for 200 rolls?' 'weeks to £500?') — aims, not sums — and digits alone cannot phrase them. With the letter, the target meets the rule (24c vs 200), the honest remainder appears (8 crates and 8 over), and the planner DECIDES (order 9: the spare weighed). The stall's week evidenced all three: the lost receipt (hold), the ledger-quiet (generalise), the Saturday plan (ask-backward).",
        "The promise, and the ghost-file: every held letter of this chapter is waiting — and Module 3 ends the waiting. The balance (do the same to both sides) turns this chapter's improvisation (strip here, divide there — honest but case-by-case) into ONE official method that releases every ghost the same way: 45 + 3b = 81 balanced to b = 12 in three moves, no invention required. The ghost-file you have started — the taxi's k, the till's b, the savings' w — is the promise's subject: Module 3 arrives to YOUR questions, and opens them, one by one. Al-jabr's word, kept.",
      ],
    },
  ],

};
