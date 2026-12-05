// Course 4 (lg) — Module 1 Chapter 2 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the floor, the definition and the bridge. The first is the sorting floor — five sentence-types and the soft jackets. The second is the definition — the three-way discipline and the value's independence. The third is the open sentence — the hole, the fill, the bridge to Course 3.",
    figures: [
      { number: "Figure 1.2", ref: "Lesson 1", note: "The sorting floor (five market-sentences, the check-test deciding); the soft jackets unmasked ('I think the crate came early' → the claim inside); the working world's diet (the paper, the counts, the app)." },
      { number: "Figure 1.3", ref: "Lesson 2", note: "The definition's three clauses; the discipline tested (the healthy claim, the broken claim — FALSE in M2, the wobble — refused); the value's independence (the crate's 8:14 — four discoverers, one value); the payoff-chain." },
      { number: "Figure 1.4", ref: "Lesson 3", note: "The open sentence (the hole, the wait named); the fill ('x = 24' closes it — TRUE); the family-view (one open sentence, many statements); the not-a-wobble contrast; the bridge (algebra fills, logic judges)." },
    ],
    tables: [
      "One table supports this chapter: the sorting record in Guided practice (the sentence / the check-test / the type / the value if any) — your week, fully sorted.",
    ],
  },

  practical: [
    "Sort ten sentences from your day with the check-test — every value world-checked, every refusal given its reason.",
    "Unmask three soft jackets ('I think', 'probably', 'maybe') — strip, test the claim, take the value.",
    "Collect four statements from your records (paper, counts, app) — sourced, valued, checks noted in the notebook.",
    "Find one open sentence in a form or template you use — point at the hole, fill it from the records, close it.",
    "Test the three-way discipline on one healthy claim, one broken claim, one wobble — the edges, personally honoured.",
  ],

  mistakes: [
    { mistake: "The question mistaken for a claim: 'how many crates came?' sorted as a statement about crates.", why: "The surface topic (crates — checkable stuff) hides the sentence's JOB (asking, not claiming): a question points at a checkable fact but claims nothing, so it has no truth value — and a rule built on it cannot run.", fix: "The job-question at the door: 'does this sentence CLAIM something, or does it ask/direct/vent?' — only claims can be checked. 'How many crates came?' asks (the slip answers); 'the crate came at 8:14' claims (the slip settles). The answer and the claim are different sentences — sort by the claiming." },
    { mistake: "The cushion trusted: 'I think it's deployed' refused as an opinion.", why: "The soft jacket is mistaken for taste ('I think' sounds like 'I like'), so a genuine statement is refused — and the sorting floor loses its best material. The claim inside ('it's deployed') is perfectly checkable: the dashboard says.", fix: "The strip-and-test rule: remove the cushion ('I think', 'probably', 'maybe'), test the claim inside ('it's deployed' — the dashboard: checkable → statement, TRUE). The contrast that seals it: 'I like the deployment' (taste inside — refuse) vs 'I think it deployed' (claim inside — accept). Strip first; sort second." },
    { mistake: "The unknown refused: 'I can't check the bean-count right now — not a statement.'", why: "Ignorance is confused with non-statement-hood: the sentence's value is unknown to ME today, so it is refused. But the definition is about the CLAIM (checkable in principle? settled by the world?) — the jar's bean-count was fixed when it was filled: the sentence is a statement whose value waits for my counting.", fix: "The independence-check: 'does the world hold the answer, even if I have not looked?' — yes: statement (unknown-but-settled — value on discovery). 'I do not know yet' is a fine human state, not a sorting verdict. The jar counts as logic's material the moment it was filled; the check is your next errand, not the sentence's flaw." },
    { mistake: "The wobble tolerated: 'the queue is sort of long' kept as a third kind of truth.", why: "The mush is granted a value ('sort of TRUE') to avoid refusing a sentence — and the two-valued design breaks: Module 2's joins and Module 3's tables have no 'sort of' rows. The wobble is not a third value; it is not a statement at all.", fix: "The threshold-test: 'sort of long' — longer than WHAT? If no number exists, no check exists: refuse it (or rephrase to a statement: 'the queue is longer than five' — checkable). The dashboard's two words are a design choice; the sorting floor is where the design is honoured. No third value, ever." },
    { mistake: "The contradiction accepted as doubly true: 'the till is open AND not open — both facts!'", why: "A broken claim is mistaken for two statements coexisting: but the sentence claims one thing AND its opposite at once — no world makes both true of the same till at the same moment. It is not doubly true; Module 2 computes it FALSE (a conjunction with a negation never holds).", fix: "The same-moment test: 'the till open AND not open — same till, same moment?' — impossible: one value must go. If the sentences are about different times (open at nine, not open at noon), SPLIT them into two statements with two values. If they are the same moment, the claim is broken: FALSE. The discipline survives every edge." },
    { mistake: "The hole unfilled: 'x is greater than 3' argued about as if it had a value.", why: "The open sentence is treated as a statement whose value is mysterious — and debates start ('is it true?') that no check can settle, because the claim is INCOMPLETE: which x? The hole needs a fill before any question of truth arises.", fix: "The fill-first rule: 'x is greater than 3' — fill it (x = 7: TRUE; x = 2: FALSE) or close it wholesale (Module 4: 'for ALL fills...' / 'for SOME fill...'). Until the fill, the honest answer is 'neither — yet': the wait is structural, not mysterious. No debates about unfilled holes." },
  ],

  guided: [
    {
      title: "Activity 1 — The full sort (10 minutes)",
      text: "Collect ten sentences from your week (at least one of each type: statement, question, command, opinion, exclamation — plus one soft jacket and one open sentence if you can find them) and run the full sorting floor: the check-test, the type, the value if any.",
      tableNote: "Table 1 — My sorting record",
      headers: ["The sentence", "The check-test result", "The type", "The value (if any)"],
      widths: [32, 26, 16, 26],
      rows: [
        ["(example: the crate has arrived)", "the doorstep — YES", "statement", "TRUE (the slip)"],
        ["(my sentence 1)", "( )", "( )", "( )"],
        ["(my sentence 2)", "( )", "( )", "( )"],
        ["(my sentence 3)", "( )", "( )", "( )"],
        ["(my sentence 4)", "( )", "( )", "( )"],
        ["(my sentence 5)", "( )", "( )", "( )"],
        ["(my sentence 6)", "( )", "( )", "( )"],
        ["(my sentence 7)", "( )", "( )", "( )"],
        ["(my sentence 8)", "( )", "( )", "( )"],
        ["(my sentence 9)", "( )", "( )", "( )"],
        ["(my sentence 10)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished record as the week, fully sorted: every sentence typed, every value world-checked, every refusal given its reason — the floor's taxonomy, run on your own world.",
    },
    {
      title: "Activity 2 — The discipline, edge-tested (10 minutes)",
      text: "Take three tricky sentences of your own — one unknown-but-settled, one broken claim, one wobble — and judge each with the definition and the three-way discipline. State exactly where each stands: inside (one value), inside (computed FALSE in M2), or outside (no value).",
    },
    {
      title: "Activity 3 — The hole, closed (15 minutes, the chapter's artifact)",
      text: "Find one open sentence in your world (a form's blank, a rule's template, a threshold unstated) and close it properly: the hole named, the fill sourced from your records, the closed sentence check-tested, the value taken. Then walk the bridge: say what Course 3's craft contributed and what Module 4 will do with the family.",
      tableNote: "Table 2 — My open sentence, closed",
      headers: ["The open sentence", "The hole", "The fill (sourced)", "The closed statement + value"],
      widths: [28, 14, 24, 34],
      rows: [
        ["(example: the crate holds x rolls)", "x", "x = 24 (counted)", "'the crate holds 24 rolls' — TRUE ✓"],
        ["(my open sentence)", "( )", "( )", "( )"],
        ["(the bridge, noted)", "", "'Course 3 filled it; logic judged it'", "'M4 closes the whole family'"],
      ],
      tableAfter: "Keep the record: one hole, precisely named; one fill, honestly sourced; one closed statement, valued — and the bridge noted: the letters walk through both courses. Module 4 will close whole families; Module 5 will collect the fills that work.",
    },
  ],

};
