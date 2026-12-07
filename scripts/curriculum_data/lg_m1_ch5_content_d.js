// Course 4 (lg) — Module 1 Chapter 5 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they close the module. The first is the flip — NOT's contract, the two-row table, the careful flip, the toggle. The second is the craft — the width rule, the coats parsed, the quantifier trap disarmed. The third is the double flip and the diploma — the law, the audits, the hand-off to Module 2.",
    figures: [
      { number: "Figure 1.11", ref: "Lesson 1", note: "The flip (one input, one swap, same subject); the two-row table (p T → NOT p F · p F → NOT p T — every case exhausted); the careful flip (the clean flip crowned; the noun-hit, the drift, the over-flip crossed); the toggle (sold_out = NOT in_stock — no contradictions possible)." },
      { number: "Figure 1.12", ref: "Lesson 2", note: "The width rule (the flip covers everything not-p; the referee: never both T); the coats parsed ('no card, no sale' · 'closed Mondays' · 'while stocks last' — each with its exact width); the quantifier trap ('all fresh' → 'at least one is not' — 'none' refused by the both-false referee)." },
      { number: "Figure 1.13", ref: "Lesson 3", note: "The double flip (NOT NOT p = p — the course's first law; the deep coat unwound by counting flips); the audit-run (the toggle · the coat · the correction · the trap — three questions each); the diploma (SORTED · NAMED · VALUED · JOINED · NEGATED — handed to Module 2)." },
    ],
    tables: [
      "One table supports this chapter: the audit record in Guided practice (the negation / the base / the width / what stands) — your week's denials, on record.",
    ],
  },

  practical: [
    "Run the flip on three of your propositions today — values world-taken, subjects standing.",
    "Wire one toggle of your own (base named first, flip defined once) — and state why both-T is impossible.",
    "Audit three negation-coats from signs or fine print (the base, the width, what stands) — the three questions each.",
    "Run the quantifier trap on one 'all' claim of your week — the overshoot refused, the exact flip accepted.",
    "Recite the module's five-part inventory with your own examples, and write your hand-off note to Module 2.",
  ],

  mistakes: [
    { mistake: "The noun-hit: 'the not-till is open' offered as a negation.", why: "The 'not' lands on a noun instead of the claim — nothing flips ('the not-till' is not a thing; the sentence negates no proposition), and the value cannot even be taken. The flip must hit the CLAIM.", fix: "The landing-rule: place the 'not' at the claim's verb or wrap the whole claim ('it is not the case that the till is open'). Test: does the sentence's truth value swap when p's does? 'The not-till is open' — no swap possible: refused, re-placed, flipped." },
    { mistake: "The drift: 'the till is shut' offered as the negation of 'the till is open'.", why: "A DIFFERENT claim is mistaken for the flip: 'shut' implies broken-or-locked (narrower than not-open: a till awaiting its morning key is not open but not shut). The width breaks — base and 'negation' can coexist (not open, yet not shut): the referee fires.", fix: "The width-referee, run: base T and candidate T at one value? — 'not open' at the key-waiting morning (base F... honest check) — the safest form first ('it is not the case that the till is open'), then choose the smoothing ('not open', not 'shut'): the width preserved, the drift refused." },
    { mistake: "The over-flip: 'the till is always open' offered as the negation of 'the till is open'.", why: "The EXTREME opposite is confused with the negation: logic's flip is MINIMAL (exactly the claim denied, nothing more), but the drama-flip adds 'always' — a different, stronger claim that can be false while the base is false too (the till sometimes open, sometimes not: both candidates false — the referee fires).", fix: "The minimal-flip rule: negate the claim, not the drama — 'the till is not open (right now)'. The extremes ('always open', 'never open') are a different family of claims, not negations. When the feeling says 'the opposite!', ask: opposite of WHAT width? The flip is exact or it is not a flip." },
    { mistake: "The quantifier overshoot: 'not all are fresh' answered with 'none are fresh'.", why: "The trap bites: the all-claim's negation is taken as the all-claim's extreme opposite — and the refutation claims ten times more than the evidence (one bruised crate proves 'at least one', not 'none'). The both-false referee catches it: base F and 'none' F at the same world.", fix: "The referee-discipline: after any 'all'-negation, test both-false — base F and candidate F at the same case? → overshoot, refused. The exact flip: 'at least one is not' (the one bruised crate carries it). Module 4 formalises the all/none/some machinery; the referee works from today." },
    { mistake: "The double-flag contradiction: in_stock and sold_out both set TRUE by separate code paths.", why: "The toggle-discipline is broken: two independent writers set the base and its flip separately — and the impossible state arrives ('in stock AND sold out', Chapter 2's broken claim, industrialised): the dashboard lies in two directions at once.", fix: "The single-definition rule: the flip is DEFINED once (sold_out = NOT in_stock — computed, never independently set). Any second writer is a bug: route it through the base. The toggle's guarantee (both-T impossible) holds only when the flip is derived, not stored." },
    { mistake: "The diploma skipped: Module 1 closed on the last flip, the inventory never recited.", why: "The module ends mid-craft — the five-part inventory (sorted, named, valued, joined, negated) never recited with the learner's own examples, so Module 2 arrives to a blur instead of a fuelled engine. The continuity is the design; the recitation is its switch.", fix: "The inventory-recitation, spoken with own examples: 'sorted (my floor) · named (my letters) · valued (my atlas) · joined (my compounds) · negated (my flips)' — then the hand-off note written ('M2: fill my blank cells'). The module closes on the road, not on the last exercise." },
  ],

  guided: [
    {
      title: "Activity 1 — The flip workshop (10 minutes)",
      text: "Take four of your propositions and negate each CAREFULLY: safest form first ('it is not the case that...'), then smoothed — and cross your own misplacements (one noun-hit, one drift, one over-flip, deliberately attempted and refused).",
      tableNote: "Table 1 — My flip workshop",
      headers: ["The base (p)", "p's value", "The safest negation", "The smoothed flip"],
      widths: [30, 12, 30, 28],
      rows: [
        ["(example: the kettle is on)", "T", "'it is not the case that the kettle is on'", "'the kettle is not on'"],
        ["(my base 1)", "( )", "( )", "( )"],
        ["(my base 2)", "( )", "( )", "( )"],
        ["(my base 3)", "( )", "( )", "( )"],
        ["(my base 4)", "( )", "( )", "( )"],
        ["(the misplacements)", "", "'noun-hit · drift · over-flip — all refused'", ""],
      ],
      tableAfter: "Read the finished workshop as the flip, mastered: four clean negations, the safest form honoured, the misplacements self-caught — the one-place connective, personal.",
    },
    {
      title: "Activity 2 — The trap range (10 minutes)",
      text: "Run the quantifier trap on three 'all' claims from your world: the base checked, the overshoot ('none...') refused by the both-false referee, the exact flip ('at least one...') accepted — Module 4's machinery, previewed on your own material.",
    },
    {
      title: "Activity 3 — The diploma audit (15 minutes, the module's artifact)",
      text: "Audit four negations from your week (the three questions: what is denied? how wide? what stands?). Then recite the module's five-part inventory with your own examples — and write the hand-off note to Module 2 (the blank cells named).",
      tableNote: "Table 2 — My audit and diploma",
      headers: ["The negation", "What is denied", "The width", "What stands"],
      widths: [26, 26, 22, 26],
      rows: [
        ["(example: closed Mondays)", "Monday's open", "Mondays only", "Tuesday's OPEN: TRUE"],
        ["(my negation 1)", "( )", "( )", "( )"],
        ["(my negation 2)", "( )", "( )", "( )"],
        ["(my negation 3)", "( )", "( )", "( )"],
        ["(my negation 4)", "( )", "( )", "( )"],
        ["(the inventory)", "", "'sorted · named · valued · joined · negated'", "'handed to M2'"],
      ],
      tableAfter: "Keep the record: four denials on file (width exact, remainders stated), the five-part inventory recited, the hand-off written — Module 1's diploma, earned. Module 2 fills the cells.",
    },
  ],

};
