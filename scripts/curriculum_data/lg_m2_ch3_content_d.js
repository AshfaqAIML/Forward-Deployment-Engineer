// Course 4 (lg) — Module 2 Chapter 3 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the swap, the coat, and the craft. The first promotes the flip to an operation, with its two-line table and the double-flip law. The second puts on the coat, springs the trap, and finds the mirror. The third is the craft itself — toggles, clean negatives, base-first checks — and the bridge to XOR.",
    figures: [
      { number: "Figure 2.7", ref: "Lesson 1", note: "The promotion (Module 1's careful flip, handed to the machine); the three costumes (NOT · ¬ · !); the two-case pair (T → F, F → T — the smallest complete computation); the double flip (odd negates, even returns — count the coats, pair them off)." },
      { number: "Figure 2.8", ref: "Lesson 2", note: "The coat (parentheses decide; join first, flip second); the trap sprung (NOT (p AND q) vs NOT p AND NOT q — the split at (T,F) and (F,T)); the mirror found ((NOT p) OR (NOT q) agrees in all four — AND becomes OR; Module 3 names it); the prose boundary ('no card, no sale' — which NOT?)." },
      { number: "Figure 2.9", ref: "Lesson 3", note: "The toggle audited (sold_out = NOT in_stock — TRUE-TRUE and FALSE-FALSE forbidden by arithmetic); the clean flip (positive → coat → walk); base-first checking (base, flip, sanity); the bridge to XOR — the join that detects disagreement, the flip promoted into a join." },
    ],
    tables: [
      "One table supports this chapter: the trap audit in Guided practice (the four cases walked for the coat, the impostor, and the mirror — the three readings side by side, the splits named), the immune response made permanent.",
    ],
  },

  practical: [
    "Find one toggle pair in a system you use (online/offline, enabled/disabled) and say which flag is the source, which is computed, and which two readings are forbidden.",
    "Parse one prose negative from your week ('no X, no Y', 'unless...') with the honest parse: which NOT, on what, in which coat — then walk the split cases.",
    "Run the base-first check on every negation you meet today: value the un-flipped claim, apply the flip, sanity-check in speech.",
    "Count the coats on any stacked negative you find in prose or code (double negatives in reviews, !!flags) and read the survivor by parity.",
    "Set up the XOR bridge on one pick-one rule ('one method only', 'either slot') — mark which cases are agreement (refused) and which are disagreement (allowed).",
  ],

  mistakes: [
    { mistake: "The trap swallowed whole: NOT (p AND q) rewritten as NOT p AND NOT q 'because the NOT distributes'.", why: "Distributing a flip over a join FEELS like algebra (multiplication distributes over addition, so why not?), and the two expressions share all their words — the eye sees the same sentence. But the four-case walk disagrees: they split exactly at (T,F) and (F,T), the one-side-missing mornings, where the coat says TRUE (not fully on) and the impostor says FALSE (claims both missing).", fix: "The immune response, trained once: whenever a negative lands on a compound, WALK BEFORE YOU BELIEVE. Two readings, four cases, the splits named in writing. And the correct partner filed beside it: (NOT p) OR (NOT q) — the mirror, Module 3's law. The flip does not distribute as a copy; it crosses the join: AND becomes OR." },
    { mistake: "The coat's order reversed: flipping the inputs first and joining the flips — computing NOT p AND NOT q while READING it as NOT (p AND q).", why: "Precedence is invisible in prose and sticky in habit: the beginner knows the flip is 'tightest', applies it first everywhere, and then joins — computing the impostor while believing the coat. The reading and the computation point at different sentences, and the walk never happens because the mistake is silent.", fix: "The coat's method, said aloud each time: JOIN FIRST, FLIP SECOND. The parentheses are an order of operations, not decoration: (p AND q) computes as one value, THEN the one flip lands on it. If the flip touches an input before the join, the parentheses have been dropped in the mind — rewrite them on paper first." },
    { mistake: "The vague base: 'the queue is not long' treated as a checkable claim with its own doorstep.", why: "'Not long' has no measurement of its own — the beginner hunts for a not-long threshold, finds none, and either guesses or gives up. The flip carries no information: its output is exactly its input swapped, so a negation of a vague claim is still vague, wearing a coat.", fix: "Base first, always: write the POSITIVE claim ('the queue is longer than five'), value it from the world (count: six — TRUE), then flip (FALSE: the queue IS longer). Every negation question is a positive question in disguise; the disguise is the flip, and the routine removes it in two beats." },
    { mistake: "The typed opposite: sold_out entered by hand beside in_stock 'so we can set them independently'.", why: "Two hands typing two flags WILL disagree on a busy Saturday: the tray empties, in_stock flips, and the SOLD OUT sign is forgotten for an hour — or worse, the impossible TRUE-TRUE appears ('in stock AND sold out') and the site sells buns that are gone. The disagreement is not a staffing failure; it is an architecture failure — opposites were made independent when arithmetic could have wired them.", fix: "Compute the opposite: sold_out = NOT in_stock, one line, forever. The referee's guarantee (never TRUE-TRUE, never FALSE-FALSE) is then arithmetical, not schedulable: no meeting, no checklist, no diligence can break it, because nobody types it. If the business truly needs the flags independent, they are not opposites — name the second flag something honest and stop calling it a toggle." },
    { mistake: "The prose negative shipped unparsed: 'no card, no sale' implemented as the first reading that compiled.", why: "English negatives are genuinely ambiguous — 'no card, no sale' can mean the card is required (card AND the rest) or that a missing card triggers a missing sale (NOT card → NOT sale, Module 4's shape) — and the programmer's first parse usually matches the sentence's rhythm, not the business intent. The mistranslation then hides in the code where prose cannot follow.", fix: "The honest parse, run as routine: ask WHAT is being negated (one statement, a whole join, an implication), write the parentheses to match the answer, and walk the split cases with the customer's example mornings. The two minutes of parsing is the cheapest requirement review in the book — and the mistranslated negative is among the most common bugs in it." },
    { mistake: "The double-negative maze walked one flip at a time: 'it is not untrue that the queue is not short' — and the beginner is lost by 'short'.", why: "Stacked flips defeat sequential reading: three negations deep, the mind holds 'not (not (not ...))' badly, drops one, and lands on the opposite of the answer. Prose loves these constructions; reviews are full of them; and each one walked slowly is a minute lost and a coin-flip taken.", fix: "Parity, at a glance: count the flips (not, untrue, not — three: odd), so the stack negates its base ('the queue is short' — count the queue — FALSE) → the whole stack: TRUE, the queue is not short... carefully now: odd flips negate, so NOT FALSE = TRUE. Count, pair off, read the survivor — the same economy the machine uses on ¬¬¬p, spent on English." },
  ],

  guided: [
    {
      title: "Activity 1 — The trap audit, three readings side by side (10 minutes)",
      text: "Take one compound from your own world (a two-part condition you live by) and write its three negative readings: the coat (NOT (p AND q)), the impostor (NOT p AND NOT q), and the mirror ((NOT p) OR (NOT q)). Walk all four cases for each, then mark: where does the impostor split from the coat, and does the mirror agree throughout?",
      tableNote: "Table 1 — My trap audit",
      headers: ["Case", "The coat: NOT (p AND q)", "The impostor: NOT p AND NOT q", "The mirror: (NOT p) OR (NOT q)"],
      widths: [12, 30, 30, 28],
      rows: [
        ["(T,T)", "(example: F — join T, flipped)", "( )", "(example: F — F OR F)"],
        ["(T,F)", "(example: T)", "( )", "(example: T — F OR T)"],
        ["(F,T)", "( )", "( )", "( )"],
        ["(F,F)", "( )", "( )", "( )"],
        ["splits", "", "splits from the coat at: ___", "agrees everywhere? ___"],
      ],
      tableAfter: "Read the finished table as the immune response, made permanent: the impostor splits at (T,F) and (F,T), the mirror agrees in all four — one walked audit, and the trap can never spring on you in the dark again.",
    },
    {
      title: "Activity 2 — The toggle hunt (10 minutes)",
      text: "Hunt three toggle pairs in your world (status flags, mode switches, read/unread). For each: name the SOURCE flag (who or what sets it), the COMPUTED opposite (if there is one — or note that it is typed by hand, and what could drift), and the two forbidden readings. The activity is done when three pairs have all three parts named, including at least one hand-typed pair with its drift risk named.",
    },
    {
      title: "Activity 3 — The honest negative, written and walked (15 minutes, the chapter's artifact)",
      text: "Choose one negative requirement from your own week ('don't X unless Y and Z') and run the clean-flip discipline end to end: find the positive claim, coat it exactly, write the hold/refuse condition, walk the four cases, and mark the split against the naive mis-parse. Then write the one-line law you now own: the mirror, in your own words. Keep the page — Module 3 will ask for it.",
      tableNote: "Table 2 — My honest negative",
      headers: ["The requirement (prose)", "The positive claim", "The coated condition", "The split case, walked"],
      widths: [30, 24, 24, 22],
      rows: [
        ["(example: don't deliver unless address confirmed AND time agreed)", "address AND time", "hold = NOT (address AND time)", "(T,F): coat holds it — correct; impostor ships it — wrong"],
        ["(my requirement)", "( )", "( )", "( )"],
        ["(my requirement)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep this page: the clean flip is the FDE's daily translation, and the mirror line at the bottom is Module 3's first named law, found by you a module early. The belt's fourth light is next: XOR, the disagreement join.",
    },
  ],

};
