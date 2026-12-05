// Course 3 (al) — Module 1 Chapter 4 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the citizens, the disguises and the power. The first is the two jobs — the constant standing, the coefficient scaling — with the full anatomy dissected. The second is the hidden citizens — the invisible 1, the plain constant, the fraction in disguise. The third is the split's power — the named-patient surgery, the fixed-cost floors, the dissect-first protocol.",
    figures: [
      { number: "Figure 1.10", ref: "Lesson 1", note: "The two jobs (constant standing/fixing; coefficient scaling — with their tests); the anatomy of 45 + 3b in protocol order (variable → coefficient → constant); the read-aloud grammar ('the float forty-five, plus three pounds for every bag b' — lossless)." },
      { number: "Figure 1.11", ref: "Lesson 2", note: "The invisible 1 (b IS 1b — the ghost counted: b + b = 2b); the plain constant (the 45 standing alone — its portrait: b = 0 → 45, the floor); the fraction coefficient (b/2 IS ½b — three costumes, one citizen)." },
      { number: "Figure 1.12", ref: "Lesson 3", note: "The surgery (named patients: the coefficient cut, the constant raised, both — each attributable); the fixed-cost floors (the float, the flag-fall, the set-up — present at variable-zero); the protocol (DISSECT FIRST, COMPUTE SECOND — aimed at science's and business's formulas)." },
    ],
    tables: [
      "One table supports this chapter: the anatomy record in Guided practice (the expression / its variable / its coefficient / its constant / the grammar read aloud) — every card in your collection, dissected.",
    ],
  },

  practical: [
    "Dissect three expressions from your wall with the full protocol (variable → coefficient → constant → grammar aloud) — the microscope, run on your own cards.",
    "Portrait one fixed cost (evaluate at variable-zero) and name it in business terms (the float, the flag-fall, the set-up).",
    "Hunt the invisible 1s across your collection — every bare variable unmasked, one ghost-work sum shown (b + b = 2b).",
    "Run one what-if as named surgery: the patient, the stood citizens, two re-evaluations, the change-control spoken.",
    "Aim the lens at one foreign formula (a science rule, a business rule) and dissect its citizens — the microscope, working beyond the stall.",
  ],

  mistakes: [
    { mistake: "The scaled constant: reading 45 + 3b as '45 bags at 3 each, plus b' — the citizens swapped.", why: "The attachment-rule is missed: the coefficient is the number MULTIPLIED against the letter (3 on b), and the standing number is the one alone (45). The swap makes the anatomy nonsense — '45 bags' — and the evaluation confirms the nonsense (b = 12: '45 × 12 + 12'? — not the till's 81).", fix: "The attachment-test, per number: 'is this number touching a letter by multiplication?' — the 3: yes (coefficient); the 45: no (constant, standing). Then the grammar-read confirms ('the float forty-five, plus three pounds for every bag b') — the sentence and the anatomy agree, and the swap dies." },
    { mistake: "The bare variable read as coefficient-less: 'n has no coefficient — it's just n.'", why: "The invisible 1 is invisible: the bare variable looks coefficient-free, so the coefficient-language ('what is the coefficient of n?') gets answered 'none'. But n IS 1n — the coefficient exists, dropped by convention.", fix: "The ghost-unmask: every bare variable is written once with its 1 (n → 1n) and the sentence said ('dropped for brevity, not absent'). Then the ghost-work: b + b = 1b + 1b = 2b — the invisible ones, counted. The anatomy's rule: no bare citizens; only coefficients, some invisible." },
    { mistake: "The fraction lost: b/2 read as 'b and 2' (or the 2 called the coefficient).", why: "The division-bar disguise hides the coefficient: b/2 is read as an operation between two numbers-ish things, and the 2 is misfiled as a coefficient ('the 2 scales b...'). But b/2 IS ½b — the coefficient is one-HALF, and the 2 is the fraction's denominator.", fix: "The disguise-rewrite: write b/2 as ½b (the bar unmasked) and read it ('one-half of b — the coefficient is one-half'). The test: 'what number MULTIPLIES b?' — one-half. The 2 in b/2 does not multiply; it divides — the coefficient is ½, and the anatomy is restored." },
    { mistake: "The floor forgotten: 'at b = 0 the till reads nothing' — the constant's portrait missed.", why: "The variable's drama dominates, and the standing constant's contribution at variable-zero is overlooked: the till at rest still reads 45 (the float) — the expression's floor. The floor is the business's fixed cost, and missing it misreads every break-even question to come.", fix: "The portrait-habit: evaluate every expression at variable-zero once (45 + 3b at b = 0 → 45: 'the float alone — the floor'), and name the fixed cost in business terms. The floor's law: the constant is paid EVERY day, scaling never — the break-even questions will lean on exactly this." },
    { mistake: "The surgery without a named patient: 'the price rose, so I redid the whole card.'", why: "The what-if is run as a re-derivation (the whole expression recomputed from scratch) instead of surgery (one citizen cut, the others named untouched) — the change's footprint is unknown, and a second change cannot be attributed.", fix: "The named-patient discipline: before touching the card, name the citizen (the coefficient 3 → 4), write the new card (45 + 4b), state the stood citizens (the float, the letter, the shape), re-evaluate two cases, attribute the differences (b = 12: +12 — twelve bags, a pound each). The anatomy makes every change attributable — that is the surgery's point." },
    { mistake: "The compute-first relapse: the new expression evaluated before it was dissected.", why: "The arithmetic reflex (see numbers, compute) outruns the anatomist's protocol (see citizens, name them) — and the misreads land in the computation silently ('3b' read as b + 3, computed, reported). The compute-first habit is the course's most expensive relapse.", fix: "The protocol, as law: DISSECT FIRST (variable → coefficient → constant → grammar aloud) — COMPUTE SECOND. Thirty seconds of anatomy before any substitution; the misreads die at the grammar, not in the totals. The sentence: 'understand the machine, then run it — never the reverse.'" },
  ],

  guided: [
    {
      title: "Activity 1 — The anatomy record (10 minutes)",
      text: "Dissect three expressions from your collection with the full protocol — variable, coefficient, constant, grammar read aloud — and evaluate one at a real value with the four steps.",
      tableNote: "Table 1 — My anatomy record",
      headers: ["The expression", "The variable", "The coefficient(s)", "The constant(s)", "The grammar, aloud"],
      widths: [18, 14, 18, 16, 34],
      rows: [
        ["(example: 45 + 3b)", "b", "3", "45 (the float)", "'the float forty-five, plus three pounds for every bag b'"],
        ["(my expression 1)", "( )", "( )", "( )", "( )"],
        ["(my expression 2)", "( )", "( )", "( )", "( )"],
        ["(my expression 3)", "( )", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished record as the microscope's work: three expressions, every citizen named, every grammar spoken — the cards, fully readable.",
    },
    {
      title: "Activity 2 — The ghost-hunt (10 minutes)",
      text: "Audit one messy expression (yours or a colleague's) for hidden citizens: unmask every invisible 1, unmask any fraction disguise (b/2 → ½b), portrait the constants (variable-zero) — and state what the audit found that the naked eye missed.",
    },
    {
      title: "Activity 3 — The named surgery (15 minutes, the chapter's artifact)",
      text: "Run one full what-if as named surgery on a card of your own: the patient named (coefficient or constant), the stood citizens stated, the new card written, two cases re-evaluated, the differences attributed, the old card dated into the drawer. Close with the protocol-sentence and one foreign-formula dissection.",
      tableNote: "Table 2 — My named surgery",
      headers: ["The step", "The working", "The result"],
      widths: [26, 44, 30],
      rows: [
        ["(the patient)", "(which citizen: coefficient or constant)", "(e.g., the coefficient 3 → 4)"],
        ["(the stood citizens)", "(named, untouched)", "(e.g., the float 45; the letter b; the shape +)"],
        ["(the new card)", "(written beneath the old)", "(e.g., 45 + 4b)"],
        ["(two re-evaluations)", "(b = 12; b = 7)", "(e.g., 93 (was 81); 73 (was 66) — attributable)"],
        ["(the change-control)", "(the old card dated into the drawer)", "(reversible: the regime marked)"],
      ],
      tableAfter: "Keep the record: one surgery, every step named — and the protocol-sentence beneath: 'dissect first, compute second.' Chapter 5 groups the citizens into TERMS — the expression's ingredients, counted and read.",
    },
  ],

};
