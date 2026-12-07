// Course 4 (lg) — Module 1 Chapter 1 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the dashboard, the rule, and the road. The first is StallLine speaking in two words and the statement-test sorting sentences. The second is the rule's anatomy and the argument dissected. The third is the boundary (no opinions, no new arithmetic), the road to proof, and the notebook opened.",
    figures: [
      { number: "Figure 1.1", ref: "Lesson 1", note: "The dashboard (OPEN: TRUE — two words, no opinions); the statement-test (six market-sentences sorted); the definition ('logic: the craft of clear reasoning'); the history's three stops (Aristotle ~350 BCE · Boole 1854 · Shannon 1937)." },
      { number: "Figure 1.2", ref: "Lesson 2", note: "The rule's anatomy (conditions → join → action, one morning traced); the slate's argument dissected (premises, conclusion, the 'so' hinge); valid vs invalid (the awning-leap); the checking habit's three beats." },
      { number: "Figure 1.3", ref: "Lesson 3", note: "The boundary (NOT opinions, NOT new arithmetic vs GIVES clarity, the app, proof); the course's road (foundations → operations → tables → ifs and alls → sets → proof); the notebook (three statements, world-checked, labelled)." },
    ],
    tables: [
      "One table supports this chapter: the notebook entries in Guided practice (the statement / the test / the value / the check that settled it) — three sentences from your own day, labelled.",
    ],
  },

  practical: [
    "Read three status lines on the machines around you (OPEN: TRUE, ONLINE: FALSE, SENT: TRUE) and say what world-fact each reports.",
    "Sort six sentences from your day into statements and not-statements — the check-test, applied aloud.",
    "Dissect one argument you hear this week (a recommendation, a news claim): premises labelled, conclusion found, the hinge-word circled.",
    "Run the three beats on it — and catch one deliberate leap you construct yourself.",
    "Open your logic notebook: three statements, each with its value and the check that settled it.",
  ],

  mistakes: [
    { mistake: "The opinion smuggled in: 'the buns are the best, so buy them' treated as reasoning.", why: "The opinion wears a statement's clothes (both are sentences), so it slips into arguments unnoticed — and no check can settle it, which makes the whole argument uncheckable. Logic stops at 'not a statement', and the argument has no true foundation to stand on.", fix: "The check-test at the door: every premise must pass ('could I check this?' — the tray, the calendar, the counter). 'The buns are the best' fails (taste) — rephrase to a statement ('the buns sold out by noon') or drop the claim. Opinions are not wrong; they are OUTSIDE — and arguments built on them cannot be checked at all." },
    { mistake: "The dashboard argued with: 'OPEN: FALSE, but we're basically open — let it slide.'", why: "The world's report is treated as negotiable: the dashboard says FALSE, the feeling says 'basically', and the mush wins. But the value came from a check (no crate), and arguing with the check is arguing with the world — the app (and every later truth table) computes on the REPORTED value, not the hoped one.", fix: "The report-then-fix discipline: accept the value the world made (OPEN: FALSE — no crate), then fix the world (order the crate) — never the report. The sentence: 'the value is the world's; the fix is yours.' Fudging the value poisons every rule that reads it." },
    { mistake: "The leap ridden: 'the awning was up and the queue came, so the awning brings the queue.'", why: "True premises are mistaken for a valid argument: the eye checks the sentences (both true!) and skips the FOLLOWING (does the conclusion follow?). The gap between 'both happened' and 'one caused the other' is exactly where bad reasoning lives.", fix: "Beat 3, always: ask 'could the conclusion be false while the premises hold?' — the awning is up every day; Tuesday may bring the queue itself: the alternatives exist, so the leap is found. The three beats (premises · following · alternatives) are the habit; skip none." },
    { mistake: "The conclusion believed because it's pleasant: 'we'll be busy Saturday, so no need to order.'", why: "Belief in the conclusion is mistaken for its proof: the conclusion feels right (a quiet Saturday would be nice), so the argument is never checked. But conclusions can be true for bad reasons and false for good ones — the validity question ('do the premises force it?') is independent of the wish.", fix: "The question-swap: replace 'do I like the conclusion?' with 'do the premises make it unavoidable?' — run the beats even on pleasant conclusions. The craft's promise: pleasant conclusions earn their truth like every other — and unpleasant ones get a fair hearing too." },
    { mistake: "The notebook fed with hopes: 'it is Friday — TRUE (I hope).'", why: "The truth value is taken from wish instead of world: the notebook fills with hoped-for labels, and the later modules (tables, conditionals) compute on values that were never checked — the learner's own material, corrupted at the source.", fix: "The world-check rule: every label carries its check ('FALSE — the calendar says Thursday'). No check, no label: leave the entry blank until the world is consulted. The notebook's honesty is the course's honesty — it starts here." },
    { mistake: "The road forgotten: Module 1 treated as isolated facts ('dashboard, rule, history — done').", why: "The chapter is read as a list of items rather than the road's first mile — so Module 2's connectives arrive feeling like a new subject instead of the joins of the statements already collected. The road-map exists to prevent exactly this fragmentation.", fix: "The road-walk, spoken: 'statements and truth — here; the joins — M2; the tables — M3; the ifs and the alls — M4; the collections — M5; the proofs — the destination.' Then the positioning: 'my notebook's statements are the material M2 will join.' The chapter ends on the road, not on the list." },
  ],

  guided: [
    {
      title: "Activity 1 — The sorting floor (10 minutes)",
      text: "Collect ten sentences from your day (notes, messages, signs, speech) and run the check-test on each: statement or not? Label the statements' values from the world. The activity is done when every sentence is sorted and every value carries its check.",
      tableNote: "Table 1 — My sorting floor",
      headers: ["The sentence", "The check-test", "Statement? ", "Value + the check"],
      widths: [30, 24, 14, 32],
      rows: [
        ["(example: the crate has arrived)", "the doorstep — checkable", "yes", "TRUE (the doorstep)"],
        ["(my sentence 1)", "( )", "( )", "( )"],
        ["(my sentence 2)", "( )", "( )", "( )"],
        ["(my sentence 3)", "( )", "( )", "( )"],
        ["(my sentence 4)", "( )", "( )", "( )"],
        ["(my sentence 5)", "( )", "( )", "( )"],
        ["(my sentence 6)", "( )", "( )", "( )"],
        ["(my sentences 7-10)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished table as the first sorting: mush cut into statements and values, every label carrying its check — the course's material, collected from your own world.",
    },
    {
      title: "Activity 2 — The argument clinic (10 minutes)",
      text: "Take one argument from your week (a recommendation, a plan, a claim) and dissect it: premises labelled, conclusion found, the hinge-word circled. Then run the three beats — premises, following, alternatives — and give a verdict with the reason.",
    },
    {
      title: "Activity 3 — The notebook opened (15 minutes, the chapter's artifact)",
      text: "Open your logic notebook: three statements from your day, each entry with four parts — the sentence, the check-test passed, the value from the world, the check noted. Then walk the course's road aloud and say what Module 2 will do with your three statements.",
      tableNote: "Table 2 — My logic notebook (page 1)",
      headers: ["The statement", "Test passed?", "The value", "The check that settled it"],
      widths: [30, 14, 14, 42],
      rows: [
        ["(my statement 1)", "yes", "( )", "(e.g., TRUE — the doorstep)"],
        ["(my statement 2)", "yes", "( )", "( )"],
        ["(my statement 3)", "yes", "( )", "( )"],
        ["(the road, noted)", "", "", "'M2 joins these — AND, OR, NOT, XOR'"],
      ],
      tableAfter: "Keep the page: three statements, world-checked — Module 2's material, already yours. The road: the joins (M2), the tables (M3), the ifs and the alls (M4), the collections (M5), the proofs (the destination).",
    },
  ],

};
