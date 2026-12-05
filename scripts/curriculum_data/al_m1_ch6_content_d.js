// Course 3 (al) — Module 1 Chapter 6 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the dictionary, the wall and the road. The first is the four families of the verbs' dictionary — with the backward trap disarmed. The second is the seven-step procedure and the five-card wall. The third is the substitution check catching a wrong draft, the diploma pinned, and the road to Module 2.",
    figures: [
      { number: "Figure 1.16", ref: "Lesson 1", note: "The dictionary's four families: MULTIPLY (per/each/every/of → the coefficients); ADD (plus/more than — the forgiving family); SUBTRACT (the trap: 'five less than m' → m − 5, never 5 − m — the read-back disarming); DIVIDE (half of/shared between → the fraction-coefficients)." },
      { number: "Figure 1.17", ref: "Lesson 2", note: "The seven-step procedure (HEAR → CHOOSE → APPLY → ASSEMBLE → READ BACK → CHECK → PIN) and the five-card wall — pure scaling (24c; 12n; 2q) beside floor-plus-scaling (45 + 3b; 6 + 3k), each margin-noted and check-ticked." },
      { number: "Figure 1.18", ref: "Lesson 3", note: "The substitution check catching the wrong draft (5 − m → −25 against the known 25: caught; m − 5 → 25 ✓); the diploma pinned (the wall signed); the module's arc walked; the road ahead (M2: the columns in motion; M3: the balance)." },
    ],
    tables: [
      "One table supports this chapter: the translation record in Guided practice (the story / the dictionary applied / the expression / the read-back / the check) — five builds, receipted.",
    ],
  },

  practical: [
    "Translate five phrases from your week with the dictionary ('per', 'more than', 'less than', 'half of') — the read-back spoken each time.",
    "Build one expression with the full seven-step procedure — steps counted, checks run, the card pinned.",
    "Catch one wrong draft deliberately: build a 'less than' phrase backward, substitution-check it against a real day, watch it fail, correct.",
    "Complete your wall: five cards minimum, margin-notes two-lined, checks against real days — the diploma, signed.",
    "Walk the module's arc in six phrases and name Module 2's first three crafts — the road, personally narrated.",
  ],

  mistakes: [
    { mistake: "The backward verb run forward: 'five less than the meter m' written as 5 − m.", why: "The dictionary's most famous trap: English says the five first, but the MEANING wants the meter first ('the meter, less five'). The written expression answers a different story — and only the checks catch it.", fix: "The backward-rule and the double-check: 'X less than Y → Y − X' (the named quantity first) — then the two checks run (the read-back: 'the meter, less five' — the story retold; the substitution: m = 30 → 25, level ✓). The trap is dodged by rule and confirmed by check — never by feel." },
    { mistake: "The dictionary misapplied under pressure: 'each' treated as an addition ('each customer buys 2 rolls' → q + 2).", why: "The verb-families blur when the story is rushed: 'each' (multiplying — how many per customer) is read as 'and' (adding — the customers plus two rolls). The draft survives the eye but fails the known-day check (q = 12: 14 against the known 24).", fix: "The verb-family test, per phrase: 'does the phrase say how many PER unit?' — 'each customer buys two' says 2 PER customer: multiply (2q). Then the substitution check confirms (q = 12 → 24 ✓ against the ledger). The dictionary's families are the first read; the checks are the referee." },
    { mistake: "The substitution check skipped: the card pinned on plausibility alone.", why: "The read-back passes ('the story retold') and the check-instinct rests — but the read-back cannot see the wrong COEFFICIENT (the misheard rate: 4b instead of 3b reads back plausibly and computes wrongly). The known-day check is the only referee for the numbers.", fix: "The two-check rule, absolute: the read-back (the story retold) AND the substitution (the known day, exact match) — both before any pin. The read-back checks the STRUCTURE; the substitution checks the NUMBERS. A card with one check is half-checked; the wall's standard is five-for-five." },
    { mistake: "The invented known day: the check run against a made-up value ('let's say q = 10...').", why: "The substitution check is run, but against an INVENTED day (not the ledger's reality) — the check proves only that the expression matches the inventor's arithmetic, which it must (it was just built from it). The check's power is the REAL day: the world's truth, independent of the draft.", fix: "The real-day rule: the check's value comes from the LEDGER (the receipt, the record, the known count) — never from the builder's head. 'q = 12, because Saturday's ledger says 24 rolls' — the world arbitrates the build. An invented check is a mirror; a real check is a referee." },
    { mistake: "The margin-note skipped on the new card: the expression pinned, the letter's meaning unwritten.", why: "The build's flush carries the card to the wall before the note is written — and the letter's identity lives in the builder's head only. Chapter 3's discipline (the identity-card) applies to every card, including the freshly built.", fix: "The note-before-pin step, last in the procedure and never skipped: 'b = bun-bags sold; 0-40' — two lines, written before the pin. The wall's courtesy: every card self-describing. The procedure's step seven is the craft's seal." },
    { mistake: "The arc unwalked: Module 1 closed without the revision-frame.", why: "The chapter's craft is done, and the module ends on the last build — the six-chapter arc (what each chapter gave) never walked, so the learner's revision has no frame and Module 2's arrival feels like a new subject rather than the road's next step.", fix: "The arc-walk, spoken: 'the box became a letter; the letters earned their jobs; the variables walked; the citizens were named; the terms were counted; the wall was written' — six phrases, the module's shape owned. Then the road-named (M2: the columns in motion): the boundary crossed with the map in hand." },
  ],

  guided: [
    {
      title: "Activity 1 — The dictionary run (10 minutes)",
      text: "Translate ten phrases — at least two from each family (multiply, add, subtract, divide) — with the read-back spoken on every subtracting phrase (the trap's territory). The activity is done when all ten are written, read back, and family-labelled.",
      tableNote: "Table 1 — My dictionary run",
      headers: ["The phrase", "The family", "The expression", "The read-back"],
      widths: [30, 14, 20, 36],
      rows: [
        ["(example: five less than the takings t)", "subtract", "t − 5", "'the takings, less five' ✓"],
        ["(my phrase 1 — multiply)", "( )", "( )", "( )"],
        ["(my phrase 2 — multiply)", "( )", "( )", "( )"],
        ["(my phrase 3 — add)", "( )", "( )", "( )"],
        ["(my phrase 4 — subtract)", "( )", "( )", "( )"],
        ["(my phrase 5 — divide)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished table as the dictionary, run: ten phrases, four families, every read-back spoken — the translation's map, personally exercised.",
    },
    {
      title: "Activity 2 — The build, caught and corrected (10 minutes)",
      text: "Build one 'less than' phrase deliberately backward (the wrong draft), substitution-check it against a REAL day (from your records), watch it fail, correct, re-check — and state the two checks' division of labour (the read-back: the structure; the substitution: the numbers).",
    },
    {
      title: "Activity 3 — The wall, completed (15 minutes, the module's diploma)",
      text: "Complete your planner's wall: five cards minimum, each through the seven-step procedure — margin-notes two-lined (identity, range), substitution-checks against real days, the shapes arranged (pure scaling beside floor-plus-scaling). Sign and date the wall. Close with the arc-walk (six phrases) and the road-named (Module 2's first three crafts).",
      tableNote: "Table 2 — My wall (Module 1's diploma)",
      headers: ["The card", "The expression", "The margin-note (two lines)", "The check (real day)"],
      widths: [20, 20, 34, 26],
      rows: [
        ["(pure scaling 1)", "(e.g., 24c)", "(c = crates; 0-12)", "(c = 4 → 96 ✓]"],
        ["(pure scaling 2)", "(e.g., 12n)", "(n = boxes; 0-30)", "(n = 8 → 96 ✓]"],
        ["(pure scaling 3)", "(e.g., 2q)", "(q = the queue; 0-25)", "(q = 12 → 24 ✓]"],
        ["(floor + scaling 1)", "(e.g., 45 + 3b)", "(b = bags; 0-40)", "(b = 12 → 81 ✓]"],
        ["(floor + scaling 2)", "(e.g., 6 + 3k)", "(k = kilometres; 0-30)", "(k = 6 → 24 ✓]"],
        ["(the signature)", "", "", "(dated, owned)"],
      ],
      tableAfter: "Keep the wall: five cards, ten lines of notes, five real-day checks, one signature — Module 1's diploma, pinned. The road: Module 2 sets the columns in motion (the siblings joined; the expressions added; the distributive property), and Module 3 keeps the oldest promise (the balance — the ghosts released).",
    },
  ],

};
