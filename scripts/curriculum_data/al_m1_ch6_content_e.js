// Course 3 (al) — Module 1 Chapter 6 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the dictionary, the wall, the road — tested from translating to building to closing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Translate, family named: '£3 per kilometre k'; 'two rolls each customer q'; 'the fee 6 plus the meter m'; 'a third of the time t'.", hint: "3k (multiply — 'per'); 2q (multiply — 'each'); 6 + m (add — 'plus'); t/3 (divide — 'a third of' → the fraction ⅓)." },
      { q: "B2. Dodge the trap: 'seven less than the takings t'; 'four less than the queue q' — read-backs spoken.", hint: "t − 7 (the takings first — 'the takings, less seven' ✓); q − 4 ('the queue, less four' ✓). The named quantity first; the read-back disarms." },
      { q: "B3. Substitution-check a build: the queue-card 2q, at the known day q = 12 (the ledger says 24 rolls).", hint: "STATE q = 12 → SUBSTITUTE 2 × 12 → RUN (24; the beats) → REPORT '24 rolls ✓ — matching the ledger.' The build proven." },
    ],
    intermediate: [
      { q: "I1. Build with the full procedure: 'the delivery van carries twelve jars per box' — all seven steps, the card pinned.", hint: "HEAR the story; CHOOSE n (boxes); APPLY ('per' → 12n); ASSEMBLE (one term); READ BACK ('twelve jars for every box n' ✓); CHECK (n = 8 → 96 ✓); PIN ('n = boxes; 0-30')." },
      { q: "I2. The trap, caught live: build '£5 less than the meter m' as 5 − m, then substitution-check at the known day (m = 30, fare 25). Watch it fail; correct; re-check.", hint: "The draft: 5 − 30 = −25 — against the known 25: CAUGHT. The correction: m − 5 (the meter first — the backward verb); re-check: 30 − 5 = 25 ✓. The two checks' division: the read-back checks the structure; the substitution checks the numbers." },
      { q: "I3. The dictionary's range: translate 'half the jars b'; 'the bill b shared between five'; 'kilometres k per hour h'; 'the price increased by 50' — and evaluate one at a real value.", hint: "b/2 (½b); b/5; k/h; p + 50. Evaluation: b = 12 → b/2 = 6 ('half the tray — the fraction-coefficient computing')." },
    ],
    challenging: [
      { q: "C1. The wall, built and proven: five cards of your own week (at least one pure scaling, one floor-plus-scaling, one backward-verb card) — each through the seven steps, each substitution-checked at a real day, each margin-noted two-lined. Sign the wall.", hint: "E.g., the commute-card fare = 3j (j = journeys; 0-6; j = 5 → 15 ✓ — pure scaling); the phone-card 10 + 0.5m (m = minutes; 0-500; m = 100 → 60 ✓ — floor plus scaling); the savings-card t − 7-style backward ('£7 less than the week's budget b': b − 7 — b = 100 → 93 ✓). Five cards, five proofs, one signature." },
      { q: "C2. The double-check's division of labour: build the till-card 45 + 3b and test TWO wrong drafts — (a) 45 + 4b (the coefficient misheard) and (b) 45 + b (the coefficient dropped) — against the known day (b = 12, till 81). Which check catches each, and why?", hint: "Draft (a): 45 + 48 = 93 ≠ 81 — the SUBSTITUTION catches it (the structure reads back plausibly: 'four pounds per bag' retells a story — just not THE story). Draft (b): 45 + 12 = 57 ≠ 81 — the substitution again (the read-back might catch it: 'the float plus the bags' is close to the story — the ear's limit). The lesson: the read-back checks the STRUCTURE; the substitution checks the NUMBERS — both, always." },
      { q: "C3. Essay: the wall is the diploma. Argue the chapter's thesis — that the writing-craft (the dictionary, the procedure, the checks) completes Module 1 because it ASSEMBLES every earlier craft — and close with the module's arc walked and the road named: what Module 2 does with the wall's cards, and what Module 3 promised.", hint: "The assembly: the procedure's seven steps ARE the module — HEAR (the stories of Ch1-2), CHOOSE (the variables of Ch3), APPLY (the citizens of Ch4: coefficients and constants), ASSEMBLE (the terms of Ch5), READ BACK (the grammar), CHECK (the faithfulness habit), PIN (the record discipline). The evidence: the five cards, each built, each proven. The arc: box → jobs → variables → citizens → terms → writing. The road: M2 works the wall (the siblings joined; the distributive property — the cards combined); M3 keeps the promise (the balance — the ghost-file's release)." },
    ],
  },

  revision: [
    "The dictionary, four families: MULTIPLY (per/each/every/of) · ADD (plus/more than/increased by) · SUBTRACT (less than — BACKWARD; minus — forward) · DIVIDE (half of/shared between).",
    "The multiplying verbs land as coefficients: '£3 per bag' → 3b; 'two rolls each' → 2q; 'a quarter of n' → ¼n.",
    "The adding family is forgiving: addition commutes — '45 plus 3b' and '3b plus 45' are the same expression.",
    "The subtracting trap: 'X less than Y' → Y − X (the named quantity first): 'five less than the meter m' is m − 5, never 5 − m.",
    "The honest 'minus' runs forward: 'the float minus the delivery' → 45 − 12 — said in order, written in order.",
    "The dividing phrases land as fraction-coefficients or quotients: 'half of b' → b/2 (½b); 'shared between five' → b/5.",
    "The seven-step procedure: HEAR · CHOOSE · APPLY · ASSEMBLE · READ BACK · SUBSTITUTE-CHECK · MARGIN-NOTE and PIN.",
    "The read-back check: the built expression retells the story — the lossless disarmer of ordering slips.",
    "The substitution check: the build evaluated at a REAL day (from the ledger), exact match — a wrong draft cannot survive it.",
    "The two checks' division: the read-back checks the STRUCTURE; the substitution checks the NUMBERS — both, always.",
    "The real-day rule: the check's value comes from the ledger — an invented day is a mirror, not a referee.",
    "The wall: five cards — pure scaling (24c; 12n; 2q) beside floor-plus-scaling (45 + 3b; 6 + 3k) — margin-noted two-lined, check-ticked.",
    "The wall is Module 1's diploma: the proof is a working artifact, signed — not a mark.",
    "The module's arc: the box became a letter · the letters earned their jobs · the variables walked · the citizens were named · the terms were counted · the wall was written.",
    "The road ahead: Module 2 makes the language move (the siblings joined — 3b + 2b = 5b; the distributive property — 2(c + 5) = 2c + 10); Module 3 makes it solve (the balance — the ghosts released).",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the dictionary is the requirements-translation's table — every stakeholder phrase ('we charge per gigabyte', 'there's a setup fee', 'the discount is 5 less than the tier price') maps to the model's symbols through exactly this craft, and the backward-verb trap is the requirements-meeting's classic bug (the discount applied backward, found in production). The seven-step procedure is the metric-definition ritual (hear, choose, apply, assemble, read back, check, pin), the substitution check is the acceptance test (the known day from the ledger, exact match), and the wall is the runbook: five cards, signed, the team's brain.",
    "Programming: the expression-builder is the language's compiler-front in miniature — the phrases parsed (the dictionary), the variables named (the symbol-table: the margin-notes), the terms assembled (the AST), the read-back run (the pretty-printer: the code retelling the intent), and the substitution check run as the unit test (the known-case, exact). The backward-verb trap is the off-by-one's cousin (the order semantics lost in translation — caught by the test, not the eye), and the wall is the config-reference: five cards, versioned, signed.",
    "Data work: every metric definition is a translation (the stakeholder's words to the query's symbols) — 'active users' per-day, minus the bots, plus the trial accounts — and the dictionary's families are the SELECT's grammar (the coefficients are the multipliers, the constants the baselines, the subtracting verbs the filters). The substitution check is the backfill-verification (the known month, exact match), and the wall is the metric-catalogue: the definitions, margin-noted, checked, signed.",
    "AI: the prompt-templates are the wall's cards (the variables slot-filled, the ranges stated, the examples checked) — and the translation-craft is the prompt-engineer's dictionary (the intent's phrases to the template's symbols, the order-care throughout). The substitution check is the eval-set (the known cases, exact matches — a wrong draft cannot survive), and the module's arc is the field's onboarding (the letters, the citizens, the terms, the writing — before the training's motion).",
    "Your next step in this course: Module 2 — Working with Expressions. The wall's cards start moving: simplifying (the siblings joined — 3b + 2b = 5b), adding and subtracting expressions (the signed terms, handled), multiplying (the distributive property — 2(c + 5) = 2c + 10), dividing (the simple quotients). The language is written; the arithmetic begins.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "3k — MULTIPLY ('per' → the coefficient 3, attached to k: three pounds for every kilometre).",
        "2q — MULTIPLY ('each' → 2: two rolls for every customer). 6 + m — ADD ('plus': the fee standing, the meter added — the forgiving family). t/3 — DIVIDE ('a third of' → the fraction-coefficient ⅓). The dictionary's families, four for four.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "'Seven less than the takings t' → t − 7 (the NAMED quantity first — the takings are the big one). The read-back: 'the takings, less seven' — the story retold ✓.",
        "'Four less than the queue q' → q − 4 (read back: 'the queue, less four' ✓). The backward verb, dodged by rule and confirmed by read-back — twice.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The check: STATE — 'q = 12, Saturday's known queue'; SUBSTITUTE — '2q → 2 × 12'; RUN — 24 (the beats: estimate ~24, compute 24, compare ✓); REPORT — '24 rolls — matching the ledger.'",
        "The verdict: the build proven — a wrong draft (say, q + 2: 14 against 24) could not have survived. The substitution is the build's referee; the known day is its honesty.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "HEAR — 'the delivery van carries twelve jars per box.' CHOOSE — n (the van's boxes; the wall's collisions dodged). APPLY — 'per' multiplies: 12 × n → 12n (the × dropped). ASSEMBLE — one term (pure scaling).",
        "READ BACK — 'twelve jars for every box n' ✓ (the story retold). SUBSTITUTE-CHECK — n = 8 (the known delivery): 12 × 8 = 96 ✓ (the ledger matched). MARGIN-NOTE and PIN — 'n = the van's boxes; 0-30.' Seven steps, one card — the wall's third, at home.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The wrong draft: 5 − m (the trap bitten: the spoken order written). The known day: m = 30 (the meter read thirty), the fare 25 (the ledger). The check: 5 − 30 = −25 — AGAINST the known 25: NOT level — the draft caught.",
        "The correction: 'five less than the meter' means the meter less five — m − 5 (the named quantity first). Re-check: 30 − 5 = 25 ✓ — level. The lesson: the read-back checks the STRUCTURE ('five minus the meter' is not the story); the substitution checks the NUMBERS (−25 against 25). Both, always.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The translations: b/2 ('half of' → the fraction-coefficient ½b); b/5 ('shared between five' → the quotient); k/h ('per' in its division-mood: the rate as a quotient); p + 50 ('increased by' → the offset added).",
        "The evaluation: b/2 at b = 12 → 12 ÷ 2 = 6 — 'half the tray, the fraction-coefficient computing' (the disguise working: the bar, the words, and the decimal all one citizen). The dictionary's full range, exercised.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The wall (example): the commute-card fare = 3j ('j = journeys; 0-6'; j = 5 → 15 ✓ — pure scaling); the phone-card bill = 10 + 0.5m ('m = minutes; 0-500'; m = 100 → 60 ✓ — floor plus scaling); the budget-card left = b − 7 ('b = the week's budget; the backward verb — £7 less than the budget'; b = 100 → 93 ✓).",
        "Two more cards to five: the cups-card cups = 2d ('d = the office's days; 0-5'; d = 4 → 8 ✓ — pure scaling); the lunch-card cost = 30 + 4c ('c = the coffees; 0-10'; c = 6 → 54 ✓ — floor plus scaling). Five cards, five proofs.",
        "The signature: dated, owned — the wall stands: three pure-scaling cards, two floor-plus-scaling cards, every note two-lined, every check against a real day. The module's diploma, earned.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Draft (a) — the coefficient misheard (45 + 4b): the read-back plausibly retells A story ('the float forty-five, plus four pounds for every bag') — but not THE story (the price was three). The substitution catches it: b = 12 → 93 against the known 81 — NOT level. Caught by the NUMBERS-check.",
        "Draft (b) — the coefficient dropped (45 + b): the read-back half-passes ('the float plus the bags' — close to the story; the ear's limit reached). The substitution catches it: b = 12 → 57 against 81 — NOT level. Caught by the NUMBERS-check again.",
        "The division of labour, stated: the read-back is the STRUCTURE's referee (the ordering slips — the backward verb — die there); the substitution is the NUMBERS' referee (the misheard rates, the dropped coefficients — die there). A wrong draft can survive one check; the wall's standard is both — five cards, ten checks, zero wrong drafts.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The assembly, argued: the seven-step procedure is not a new craft — it is the MODULE, compressed. HEAR runs on Chapter 1-2's stories (the questions arithmetic cannot ask); CHOOSE runs on Chapter 3's variables (the meaningful initials, the collisions dodged); APPLY runs on Chapter 4's citizens (the coefficients attached, the constants standing); ASSEMBLE runs on Chapter 5's terms (the line-items, signed); READ BACK and SUBSTITUTE-CHECK run on the course's whole honesty-discipline (the lossless grammar; the faithfulness habit); PIN runs on the record-craft (Course 2's card, signed). The writing-craft assembles every earlier craft — that is why it closes the module.",
        "The evidence: the five cards, each built through the procedure and proven at a real day — 24c (pure scaling), 45 + 3b (the floor plus the scaling), 12n, 6 + 3k, 2q — the wall's two columns teaching the shapes by juxtaposition, the ticks proving the builds, the backward-verb's tooth-mark worn once on paper (5 − m caught at m = 30) so the wall never wears it.",
        "The arc, walked: 'the box became a letter (Ch 1); the letters earned their jobs (Ch 2 — hold, generalise, ask-backward); the variables walked (Ch 3 — the two hats); the citizens were named (Ch 4 — constant, coefficient, the invisible 1); the terms were counted (Ch 5 — the ledgers, the siblings); the wall was written (Ch 6 — the dictionary, the procedure, the checks).' The language is complete.",
        "And the road, named: Module 2 makes the language MOVE — the siblings joined (3b + 2b = 5b: Chapter 5's preview delivered), the expressions added and subtracted (the signed terms, handled), the distributive property (2(c + 5) = 2c + 10: the wall's cards combined), the simple quotients. Module 3 makes the language SOLVE — the balance (al-jabr, formalised), the ghost-file's held letters released. The wall stands as Module 1's diploma; the columns begin to move.",
      ],
    },
  ],

};
