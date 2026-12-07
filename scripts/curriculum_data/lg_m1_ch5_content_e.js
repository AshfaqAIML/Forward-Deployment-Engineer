// Course 4 (lg) — Module 1 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the flip, the craft, the diploma — tested from negating to auditing to closing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Run the flip: p' = 'the kettle is on' (T); q' = 'the bus is late' (F); r' = 'the window is shut' (T) — NOT each, values computed.", hint: "NOT p': F ('the kettle is not on'); NOT q': T ('the bus is not late'); NOT r': F ('the window is not shut'). Three swaps, subjects standing." },
      { q: "B2. Draw NOT's two-row table, and check one row against the world.", hint: "p T → NOT p F · p F → NOT p T. Check: the kettle on (T) → 'not on' computes F ✓ — the table agrees with the light." },
      { q: "B3. Unmask two coats: 'cash only'; 'no entry after hours'.", hint: "'Cash only' = NOT (the card is accepted) — the card-path flipped; cash stands. 'No entry after hours' = NOT (entry allowed) — after-hours only; daytime stands." },
    ],
    intermediate: [
      { q: "I1. The careful flip: negate 'the meeting is at three' — safest form, then smoothed — and cross one drift and one over-flip of your own.", hint: "Safest: 'it is not the case that the meeting is at three'; smoothed: 'the meeting is not at three' (four? cancelled? — the flip covers all). Drift-crossed: 'the meeting moved' (a different claim); over-flip-crossed: 'the meeting is never at three' (the drama)." },
      { q: "I2. The width referee: base 'the inbox holds twelve' — test the candidates 'the inbox is empty' and 'the inbox does not hold twelve'. Which passes, and why?", hint: "'Empty' fails: at eleven, the base is F and the candidate is T — but at zero... the honest check is the coexistence: 'empty' is NARROWER (eleven: base F, empty F — both false: allowed for candidates but the flip must fire whenever the base is F — at eleven the base is F and 'empty' is F: the flip did not fire → width broken). 'Does not hold twelve' passes: F exactly when the base is T, T exactly when the base is F." },
      { q: "I3. The double flip: compute NOT NOT p at p T and p F; then unwind 'the order cannot be shipped without the not-required signature' (count the flips).", hint: "p T → NOT p F → NOT NOT p T ✓; p F → F → F ✓: NOT NOT p = p. The coat: cannot-ship (flip 1) + not-required (flip 2) — even → returns positive: 'the order ships without the signature'." },
    ],
    challenging: [
      { q: "C1. The trap range: negate three quantified claims of your week — 'all my meetings run long'; 'every crate is labelled'; 'all the buns sold out' — each with the overshoot refused (the referee) and the exact flip accepted.", hint: "E.g., 'all my meetings run long' → overshoot 'no meeting runs long' (refused: both F if one stood on time) → flip 'at least one runs long'. 'Every crate is labelled' → 'no crate is labelled' refused → 'at least one is not labelled'. 'All the buns sold out' → 'no buns sold out' refused → 'at least one did not sell out' (the restocked tray)." },
      { q: "C2. The toggle audit: a codebase sets in_stock and sold_out INDEPENDENTLY (two writers). Explain the failure mode, the fix (single definition), and what Chapter 2's broken claim has to do with it.", hint: "The failure: the two writers disagree on a stale morning ('in stock' T from the sensor, 'sold out' T from a manual override) — the impossible state arrives: both T, the dashboard lies in two directions, Chapter 2's broken claim ('in stock AND sold out') industrialised. The fix: sold_out = NOT in_stock — computed once from the base; any second writer routed through the base or deleted. The discipline: the flip is DERIVED, never stored twice." },
      { q: "C3. Essay: the flip and the diploma. Argue the chapter's thesis — that negation is the smallest machine in logic and the most dangerous to do casually — using the toggle, the coats, the width referee and the quantifier trap as evidence. Close with the module's five-part inventory recited and the hand-off: what exactly Module 2 receives, and what it will compute first.", hint: "The machine: one input, one swap, same subject — the two-row table (every case exhausted); the toggle (the flip derived, contradictions structurally impossible). The danger: the misplacements (noun-hit, drift, over-flip), the width breaks (the narrow 'empty', the wide 'chaotic'), the quantifier overshoot ('none' for 'not all' — the refutation that overclaims). The evidence: the coats parsed at exact width ('no card, no sale' — one path; 'closed Mondays' — one day); the referee (never both T; never both F at the same case). The inventory: sorted · named · valued · joined · negated. The hand-off: the named propositions, the atlas, the open contracts — M2 computes the joins first (p AND q's four cells), then OR, NOT, XOR, combined." },
    ],
  },

  revision: [
    "Negation: NOT p — the one-place connective that swaps the truth value: one input, one swap, same subject.",
    "The two-row table: p T → NOT p F · p F → NOT p T — the course's first truth table, every case exhausted.",
    "The careful flip: safest form first ('it is not the case that...'), then smoothed — the claim flips, the subject stands.",
    "The misplacements: the noun-hit (negates a noun), the drift (a different claim), the over-flip (the drama, not the flip) — all refused.",
    "The width rule: NOT p covers everything not-p — no narrower, no wider.",
    "The both-true referee: base T and 'negation' T at one value → the negation failed (width broken).",
    "The both-false referee: base F and candidate F at one value → the candidate is not the negation (the trap's disarmer).",
    "The coats: 'no card, no sale' (one path flipped) · 'closed Mondays' (a scheduled slice) · 'cash only' (the card-path denied) — each with its exact width.",
    "The quantifier trap: the negation of 'all are fresh' is 'at least one is not' — NOT 'none are fresh' (Module 4 formalises).",
    "The toggle: sold_out = NOT in_stock — base named first, flip defined once, both-T impossible by construction.",
    "The single-definition rule: the flip is DERIVED from the base, never independently stored — the contradiction-proof system.",
    "The double negation: NOT NOT p = p — the flip undone; odd flips negate, even flips return.",
    "The first law: NOT NOT p = p holds for EVERY proposition — Module 3's laws begin here.",
    "The negation's audit: what is denied? · how wide is the flip? · what stands un-denied? — the world's denials, read honestly.",
    "The module's inventory: SORTED (the floor) · NAMED (the letters) · VALUED (the atlas) · JOINED (the compounds) · NEGATED (the flips).",
    "The hand-off: the named propositions, the atlas, the open contracts — Module 2 fills the cells (AND, OR, NOT, XOR), computed on your week.",
    "The road: foundations (M1, done) → operations (M2) → truth tables (M3) → conditionals and quantifiers (M4) → sets (M5) → proof (the destination).",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the toggle-discipline is the feature-flag's first law (flags are DERIVED from a base state — never stored twice: the double-flag contradiction is the outage postmortem's classic), the width-referee is the alert-review's test (does the alert fire exactly when the condition fails? — narrow alerts miss incidents, wide alerts cry wolf), and the quantifier trap is the incident-summary's trap ('not all regions affected' ≠ 'no regions affected' — the overshoot that misleads the response). The negation audit is the runbook's reading protocol: what does this denial actually deny, and what still stands?",
    "Programming: the boolean is the toggle (is_sold_out = !is_in_stock — derived, never duplicated), the compiler enforces the single-definition (two writers on one flag: the race the linter hunts), and the double negation is the idioms' trap (!!x in code — 'not not x' returns x's truthiness: the law, running in every codebase). The width-rule is the assertion's contract (assert(!(x > 5)) fails exactly when x > 5 — the flip's width is the assertion's width), and the quantifier trap is the loop-condition's classic (all() vs none() — the negation of all-fail is not none-fail: at least one pass).",
    "Data work: every derived column is a toggle (is_churned = NOT is_active — defined once in the transformation layer), the width-referee is the data-quality test (the flag and its negation never both true — the constraint that catches the double-writer), and the quantifier trap is the cohort-summary's precision ('not all users churned' → 'at least one retained' — never 'none churned' unless proven). The negation audit is the metric-change review: what does the new definition deny, how wide, what still stands?",
    "AI: the classifier's negation is the reject-class (not_spam = NOT spam — derived from the same scores, never guessed), the width-referee is the eval's consistency test (the model cannot judge a case both ways — the contradiction-hunt in the outputs), and the quantifier trap is the benchmark-summary's honesty ('not all responses were correct' → 'at least one was incorrect' — the overshoot inflates the failure). The toggle-discipline is the guardrail-architecture: the safety-flag derived from the base judgement, single-defined, contradiction-proof.",
    "Your next step in this course: Module 2 — Logical Operations. The contracts get their tables: AND (both), OR (either), NOT (the flip, tabulated), XOR (exactly one) — then combined (the brackets made official). Your named propositions and your atlas are the dataset; your blank cells are the agenda. The machine starts.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "NOT p' = F — 'the kettle is not on' (the base was T: the light). NOT q' = T — 'the bus is not late' (the base was F: the timetable held).",
        "NOT r' = F — 'the window is not shut' (the base was T: the latch). Three flips, three subjects standing (the kettle, the bus, the window — none of them changed by the negating): the one-place discipline, run.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The table: p T → NOT p F · p F → NOT p T — two rows, every case exhausted (the two-valued design: there are no others).",
        "The check: 'the kettle is on' (T — the light is green) → 'the kettle is not on' computes F ✓ — the table's row agrees with the world. The first truth table, drawn and verified.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "'Cash only' = NOT (the card is accepted) — the card-path flipped; WIDTH: the payment method only (cash stands: the base's honest remainder).",
        "'No entry after hours' = NOT (entry is allowed) — flipped for after-hours only; WIDTH: the time-slice (daytime entry stands). Two coats, two widths on record — what is denied, what stands: the audit's form, run twice.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Safest form: 'it is not the case that the meeting is at three' — the whole claim denied, nothing added. Smoothed: 'the meeting is not at three' — the flip covers four, cancelled, moved: every non-three.",
        "The drift, crossed: 'the meeting moved' — a DIFFERENT claim (about a change, not the time): the width breaks (the meeting may be unmoved and still not at three). The over-flip, crossed: 'the meeting is never at three' — the drama (a recurring claim the flip never made). One clean flip, two misplacements refused: the craft, worked.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "'The inbox is empty' FAILS: the base is F whenever the count is not twelve — at eleven, the base is F but 'empty' is F too: the flip did NOT fire where the base failed. The width is broken (narrower): eleven escapes the negation, and base-false does not force candidate-true.",
        "'The inbox does not hold twelve' PASSES: T exactly when the count is not twelve (eleven, thirteen, zero — all covered), F exactly when the base is T. The referee's guarantee holds: never both T, and the flip fires at every base-failure. The width, honoured — the negation trusted.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The double flip: p T → NOT p F → NOT NOT p T ✓; p F → NOT p F → NOT NOT p F ✓ — both rows return p: NOT NOT p = p, the course's first law.",
        "The coat: 'cannot be shipped without the not-required signature' — flip count: cannot-ship (1) + not-required (2) — EVEN → the sentence returns positive: 'the order ships without the signature.' The flip-counting craft: odd negates, even returns — the deep coats, unwound by arithmetic.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "'All my meetings run long' — checked: F this week (Thursday stood on time). Overshoot 'no meeting runs long': F too (most ran long) — BOTH FALSE: the referee refuses it. Exact flip: 'at least one meeting runs long' — T: the flip fires exactly once.",
        "'Every crate is labelled' — F (one crate bare). Overshoot 'no crate is labelled': F (the rest are labelled) — refused. Flip: 'at least one crate is not labelled' — T. 'All the buns sold out' — F (the restocked tray). Overshoot 'no buns sold out': F — refused. Flip: 'at least one bun did not sell out' — T.",
        "The pattern, thrice: the overshoot overclaims (tenfold, hundredfold beyond the evidence), and the both-false referee kills it every time — the exact flip ('at least one...') is the honest negation of every 'all'. Module 4 will give the machinery its names (universal, existential); the referee already works.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The failure mode: two independent writers (the sensor writes in_stock; a manual override writes sold_out) drift apart — a stale morning leaves in_stock T ('the tray says stocked') and sold_out T ('the override says gone') simultaneously. The impossible state arrives: the dashboard lies in two directions at once, orders neither flow nor stop cleanly — Chapter 2's broken claim ('in stock AND sold out'), industrialised.",
        "The fix: the single-definition rule — sold_out = NOT in_stock, computed once from the base (derived, never stored); any second writer is routed through the base or deleted. The guarantee is structural: both-T is not merely forbidden, it is INEXPRESSIBLE — one is the other's flip.",
        "The Chapter 2 connection: the broken claim ('the till is open AND the till is not open') was logic's refusal to hold both values; the double-writer bug is the same refusal, built into a system. The toggle-discipline is the fix at both levels: derive the flip, and the contradiction has nowhere to live.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The machine, argued: negation is the smallest machine in logic — one input, one swap, same subject — and the two-row table is its whole contract: every case exhausted, no judgement, no feel. Its industrial form, the toggle, is everywhere: every boolean, every checkbox, every status line is a flip derived from a base — and its discipline (base named first, flip defined once) makes the contradictions structurally impossible: sold_out and in_stock cannot both be T when one is the other's derivation.",
        "The danger, argued: the flip is the most casual tool in the working world — and the casual flip is how denials go wrong. The misplacements (the noun-hit that negates nothing, the drift that denies a different claim, the over-flip that denies more than exists), the width-breaks (the narrow 'empty' that lets eleven escape, the wide 'chaotic' that adds claims), and the quantifier overshoot ('none are fresh' for 'not all are fresh' — the refutation that overclaims tenfold) are all the same accident: the width not honoured. The referees are the discipline: never both T (the width-rule's test), never both F at the same case (the trap's disarmer) — and the audit (what is denied? how wide? what stands?) runs on every coat: 'no card, no sale' denies one payment-path; 'closed Mondays' denies one day; the buns' correction denies one morning's claim. Denials with exact widths are readable; denials without are traps.",
        "The diploma, and the hand-off: Module 1's material stands complete — SORTED (the floor: statements from the four dignified refusals), NAMED (the letters: whole sentences, margin-noted), VALUED (the atlas: pairs, contexts, checks — thirty cells of the stall's week), JOINED (the compounds: the morning call parsed, the guards read, the nests computed inward), NEGATED (the flips: the toggles wired, the coats audited, the trap disarmed). Module 2 receives exactly this: the named propositions (p, q, r, s, t), the valued columns (the atlas), and the open contracts — the blank cells of 'p AND q' (four rows: (T,T), (T,F), (F,T), (F,F)) and their cousins for OR, XOR. It will compute first AND's strict four (both, or nothing), then OR's forgiving four, NOT's two (already known — now tabulated), XOR's limiting four — then combine them (the brackets made official) and run the lot column by column on the atlas. The language is complete; the arithmetic begins; the machine starts.",
      ],
    },
  ],

};
