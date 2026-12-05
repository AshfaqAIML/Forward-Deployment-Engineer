// Course 3 (al) — Module 1 Chapter 3 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the walk, the hats and the craft. The first is the variable's week — one card, five values, the awkward days honoured. The second is the two hats — variable against unknown, context deciding. The third is the working craft — good letters, the conventions, the four-step substitution, the two-hats audit.",
    figures: [
      { number: "Figure 1.7", ref: "Lesson 1", note: "The week's walk (c = 3, 5, 0, 7, 4 — one card answering each); the substitution discipline (state → substitute visibly → three beats → report with units); the plausible range (c: 0-12) with the sanity-catch rung." },
      { number: "Figure 1.8", ref: "Lesson 2", note: "The two hats: the VARIABLE (open slot, any day's value — home: expressions) against the UNKNOWN (the lock, one true value — home: equations); the context-flip (45 + 3b pinned vs = 81 filed); the course's shape, hat-coloured." },
      { number: "Figure 1.9", ref: "Lesson 3", note: "The craft: meaningful initials with the collision handled; the four conventions; the four-step substitution receipted; the two-hats audit (the wall runs, the file waits)." },
    ],
    tables: [
      "One table supports this chapter: the identity-cards in Guided practice (the letter / its meaning / its range / its hat / its home) — every letter in your collection, properly kept.",
    ],
  },

  practical: [
    "Walk one variable of your week through five values (dated), one rule answering each — the walk, run personally.",
    "Write identity-cards (meaning, range) for every letter on your wall — the margin-notes brought up to standard.",
    "Run three substitutions with the full four-step discipline this week — receipts shown, units reported.",
    "Sort your rule-collection by hats (wall vs ghost-file) — and say each letter's craft aloud.",
    "Convention-check one card from a colleague or older notes (capitals, uncropped ×, recycled letters) and hand back the clean rewrite.",
  ],

  mistakes: [
    { mistake: "The vague letter: 'c could be anything, so 24c is vague too.'", why: "The variable's generality is misread as vagueness: the letter 'being anything' is confused with the rule 'meaning nothing'. But at any moment the variable holds a SPECIFIC value (c = 5 — Wednesday), and the rule computes exactly; the generality is coverage across days, not fuzziness within one.", fix: "The precision-sentence: 'the variable takes SPECIFIC values, one day at a time — c is 5 today, and 24c is exactly 120 today; across days, the one letter covers them all.' Run the walk (five dated values) whenever the fog returns: the walk is the fog's cure." },
    { mistake: "The hat confused: treating the equation's unknown as free ('b could be anything in 45 + 3b = 81').", why: "The variable-hat is worn on an unknown: the equation's letter is read as flexible, so the solving business feels pointless ('if b could be anything, why find it?'). But the equals-sign locks it: exactly one value makes the statement true.", fix: "The hat-test, run: 'exactly one value makes it true?' — try b = 10 (75: not level), b = 12 (81: LEVEL). One true value: the unknown's hat confirmed; the finding has a point. The sentence: 'the rule's letter is free; the equation's letter is locked — test the hat before treating the letter.'" },
    { mistake: "The recycled letter: b meaning bags on the till-card and boxes on the delivery-card.", why: "The alphabet is treated as unlimited ('I'll reuse b — it's just a letter'), and the wall accumulates two rules whose b's disagree — the reader (and the writer, next week) cannot tell which meaning is live. The quiet catastrophe of notation.", fix: "The one-letter-one-meaning law, enforced at choice-time: scan the existing cards before choosing (b is taken — pick n for the boxes, note it). When the collision is found late: split the cards, rename, re-note. The wall's courtesy: every letter means one thing, everywhere it hangs." },
    { mistake: "The silent substitution: 24c at c = 5 computed mentally as '120ish' — the working skipped.", why: "The four-step discipline feels slow, so the substitution goes mental — and the classic slips (the dropped multiplier, the wrong day's value, the arithmetic slip) land silently. The receipt is skipped precisely when it is most needed.", fix: "The four steps, on paper, always: STATE (c = 5, Wednesday) → SUBSTITUTE VISIBLY (24c → 24 × 5) → RUN the beats → REPORT with units. The visible substitution is the drop-catcher; the receipt is the check-able chain. Ten seconds — the cheapest accuracy the course sells." },
    { mistake: "The range-less note: 'c = crates' — and nothing about the plausible values.", why: "The identity is noted but the reality is not: the range (0-12 this season) is missing, so the sanity-check has no ruler — and c = 50 (1,200 rolls) reads as believable because the arithmetic was right.", fix: "The two-line note: 'c = crates delivered' (identity) and 'this season: 0-12' (range). The range makes the catch mechanical: any implied value outside it rings the bell — investigate before trusting. The variable kept real, by note." },
    { mistake: "The fudged value: the awkward day's count 'tidied' (11 crates recorded as 10 — the rounder number).", why: "The value-honesty breaks under the tidying instinct: the awkward count is rounded to flatter the record, and every downstream sum (24 × 10 = 240 against the true 264) inherits the lie — invisibly, officially. The variable is only as honest as its feeding.", fix: "The honesty-law, absolute: the day chooses the value; the record keeps what the day chose (c = 11, recorded; 264, computed — no trimming). Course 2's ledger-discipline at the variable's seat: the awkward value is the TRUE value, and the rule's faithfulness depends on it." },
  ],

  guided: [
    {
      title: "Activity 1 — The walk, run personally (10 minutes)",
      text: "Choose one variable from your week (a commute's minutes, a daily spend, a tasks-count) and walk it through five dated values — one rule answering each, every substitution receipted with the four steps. Honour one awkward value (a zero, a spike) honestly.",
      tableNote: "Table 1 — My variable's week",
      headers: ["The day", "The value (stated)", "The substitution (visible)", "The report (with units)"],
      widths: [16, 22, 34, 28],
      rows: [
        ["(day 1)", "(e.g., m = 22)", "(e.g., 2m → 2 × 22)", "(e.g., £44, Monday)"],
        ["(day 2)", "( )", "( )", "( )"],
        ["(day 3)", "( ) — include one awkward value", "( )", "( )"],
        ["(day 4)", "( )", "( )", "( )"],
        ["(day 5)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished table as the variable's life, lived: five days, one rule, every run receipted — and the awkward value honoured. The walk is the chapter's first lesson, made personal.",
    },
    {
      title: "Activity 2 — The hat-sort (10 minutes)",
      text: "Write six lettered statements — three rules (no equals-sign) and three held questions (with equals-signs) — and audit each with the hat-test: 'different tomorrow without wrongness?' or 'exactly one value makes it true?' Name each hat, craft, and home.",
    },
    {
      title: "Activity 3 — The identity-cards (15 minutes, the chapter's artifact)",
      text: "Bring every letter in your collection up to standard: an identity-card for each — meaning, plausible range, hat (test applied), home (wall or file), craft assigned. Convention-check the whole collection (capitals, cropped ×, one-letter-one-meaning) and fix what fails.",
      tableNote: "Table 2 — My identity-cards",
      headers: ["The letter", "Meaning", "Plausible range", "Hat (test applied)", "Home + craft"],
      widths: [12, 26, 20, 20, 22],
      rows: [
        ["(example: c)", "crates delivered", "0-12 this season", "variable — deliveries vary", "wall — substitute/walk/range"],
        ["(my letter 1)", "( )", "( )", "( )", "( )"],
        ["(my letter 2)", "( )", "( )", "( )", "( )"],
        ["(my letter 3)", "( )", "( )", "( )", "( )"],
        ["(my letter 4)", "( )", "( )", "( )", "( )"],
        ["(my letter 5)", "( )", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished cards: every letter identified, ranged, hatted and homed — the collection, organised. Chapter 4 names the letter's companions (the constants and coefficients it lives with), and the cards will grow their third lines.",
    },
  ],

};
