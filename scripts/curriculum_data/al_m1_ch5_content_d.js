// Course 3 (al) — Module 1 Chapter 5 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the ledger, the houses and the freedom. The first is the term-count with the sign-belonging brackets. The second is the mini-anatomy with the siblings-shelf. The third is the ledger-evaluation, the build, and the order-freedom — proved and bounded.",
    figures: [
      { number: "Figure 1.13", ref: "Lesson 1", note: "The ledger-read (45 + 3b − 2c: three line-items — the float; plus the bags; minus the paid crates); the brackets ((+45) + (+3b) + (−2c)); the counting (five expressions, counts 1-4); the single-term case (24c — pure scaling, no floor)." },
      { number: "Figure 1.14", ref: "Lesson 2", note: "The mini-anatomy (3b; 45 alone; c = 1c — three houses, three kinds); the siblings-shelf (3b beside 2b — joinable in M2) against the strangers (3b and 45 — never merge); the term-list read (45 + 3b − 2c + 7: four ingredients, heard losslessly)." },
      { number: "Figure 1.15", ref: "Lesson 3", note: "The ledger-evaluation (+45, +36, −12 → 69, two paths agreeing); the build (story → terms → expression → read-back); the order-freedom (45 + 3b = 3b + 45 — proved; the limit: subtraction); the term as the course's currency." },
    ],
    tables: [
      "One table supports this chapter: the term-list record in Guided practice (the expression / the term-count / each term's kind and direction / the siblings) — your collection, read as ledgers.",
    ],
  },

  practical: [
    "Term-count five expressions from your wall and your notes — the first read, every time, rhythms spoken.",
    "Run one ledger-evaluation line by line (a multi-term expression of your own), checked against the whole-expression read.",
    "Build one expression from a three-sentence story of your week — terms from sentences, signs from directions, the read-back check.",
    "Prove the order-freedom at one of your own values, then state the subtraction limit — the freedom, personally bounded.",
    "Form the list-first habit: every new expression this week read as its term-list (count, kinds, directions) before anything else.",
  ],

  mistakes: [
    { mistake: "The sign orphaned: reading 45 + 3b − 2c as '45 and 3b, then subtract 2c later' — the minus floating free.", why: "The sign-belonging rule is unlearned: the minus is treated as an instruction hovering outside the terms, so the 2c travels sign-less — and Module 2's subtraction (flip each signed term) will misfire. The ledger-read also loses the delivery's own direction.", fix: "The bracket-habit: bracket every term with its sign — (+45) + (+3b) + (−2c) — and read the signed list ('forty-five, plus three-b, minus two-c'). The minus belongs to the delivery, forever. The brackets make the belonging visible; the habit makes it automatic." },
    { mistake: "The multiplication mistaken for separation: counting 3b as two terms ('the 3 and the b').", why: "The separators are misidentified: the + and − separate terms, but the × (dropped, inside 3b) GLUES — the coefficient and its variable are one citizen-group, one term. The count runs high, and the structure (one line-item) is missed.", fix: "The separator-rule, stated: 'only + and − separate terms; multiplication glues.' Count again: 3b — one term (the priced bags, glued); 45 + 3b — two. The glue-versus-separator distinction, once seen, never un-seen." },
    { mistake: "The premature join: simplifying 3b + 45 into 48b (the floor merged with the bags).", why: "The like-unlike preview is ignored: the join-instinct fires on ANY two terms. But 3b and 45 are UNLIKE (a letter-term and a constant-term) — they never merge; 3b + 45 stays as it is. The error is the classic, and the preview exists to prevent it.", fix: "The sibling-test before any join: 'same letter-part?' — 3b and 2b: yes (siblings, joinable in M2); 3b and 45: NO (the floor and the bags are strangers — the expression stays 3b + 45). The sentence: 'only siblings join; strangers keep their lines.' The discipline holds until Module 2 teaches the craft." },
    { mistake: "The order-freedom over-extended: reordering 45 − 3b as 3b − 45 'because order does not matter.'", why: "The commutativity of addition is over-generalised to subtraction: the minus's direction is real (45 − 3b is the float minus the bags; 3b − 45 is the bags minus the float — different quantities, different signs). The reordering breaks the story.", fix: "The freedom's boundary, memorised: ADDITION commutes (45 + 3b = 3b + 45 — proved by evaluation); SUBTRACTION does not (45 − 12 = 33; 12 − 45 = −33 — the direction is the meaning). Reorder only the plus-joined terms; treat every minus as travelling with its term, always." },
    { mistake: "The whole-read skipped: the expression evaluated as one blur ('45 plus 3 times 12 minus 12... about 70?') without the lines.", why: "The ledger-read is skipped in the rush to a number: the multi-term expression is computed as one mental blur — and the dropped line (the delivery's minus forgotten) or the sign-slip lands silently. The lines exist to catch exactly this.", fix: "The line-ritual: multi-term expressions are evaluated LINE BY LINE — each term computed (or estimated) separately, signed, then summed: (+45) + (+36) + (−12) → 69. The whole-expression check confirms (69 ✓). The lines cost seconds and catch the blur's slips — the ledger's oldest service." },
    { mistake: "The list-first habit skipped: the new expression worked before its terms were seen.", why: "The chapter's sight (the expression AS its term-list) is skipped under pressure — the eyes jump to the numbers and the structure is never formed. Every later craft (Module 2's simplification above all) assumes the list-first sight; without it, the working is letter-soup arithmetic.", fix: "The habit, enforced on yourself: every new expression gets the LIST-FIRST read — count the terms, dissect each (kind, citizens, direction), sort the siblings, hear the ledger — BEFORE any working. The sight costs half a minute and is the difference between reading algebra and spelling it." },
  ],

  guided: [
    {
      title: "Activity 1 — The term-count drill (10 minutes)",
      text: "Write five expressions (yours and the stall's — at least one single-term, one two-term, one four-term) and run the first read on each: the term-count, the bracketed signed list, the ledger-heard. The activity is done when all five are read structurally, in under a minute each.",
      tableNote: "Table 1 — My first reads",
      headers: ["The expression", "The term-count", "The bracketed list", "The ledger-heard"],
      widths: [22, 14, 30, 34],
      rows: [
        ["(example: 45 + 3b − 2c + 7)", "4", "(+45)+(+3b)+(−2c)+(+7)", "'the float, the bags, the paid crates, the loose'"],
        ["(my expression 1)", "( )", "( )", "( )"],
        ["(my expression 2)", "( )", "( )", "( )"],
        ["(my expression 3)", "( )", "( )", "( )"],
        ["(my expression 4)", "( )", "( )", "( )"],
        ["(my expression 5)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished table as the sight, formed: five expressions, structurally seen — counts, brackets, ledgers. The list-first habit, begun.",
    },
    {
      title: "Activity 2 — The sibling-sort (10 minutes)",
      text: "Take three multi-term expressions and sort their terms: siblings (same letter-part) named, strangers named, the constant-terms (the floors) named — the joining DEFERRED to Module 2, the test applied aloud each time.",
    },
    {
      title: "Activity 3 — The ledger-work (15 minutes, the chapter's artifact)",
      text: "Run the full chapter on one multi-term expression of your own: the ledger-evaluation line by line (checked against the whole-expression read); the build (write a three-sentence story, assemble its terms, read back); the freedom (proved at your value, the subtraction limit stated). Close with the currency-strip spoken: count · dissect · sort · hear · build · reorder.",
      tableNote: "Table 2 — My ledger-work",
      headers: ["The work", "The working", "The result"],
      widths: [26, 44, 30],
      rows: [
        ["(the ledger-evaluation)", "(line by line, signed)", "(e.g., +45, +36, −12 → 69 ✓]"],
        ["(the whole-check)", "(one computation)", "(same value: two paths agree)"],
        ["(the build)", "(story → terms → expression)", "(read-back: the story retold)"],
        ["(the freedom)", "(both orders at your value)", "(proved; the subtraction limit stated)"],
        ["(the currency-strip)", "'count · dissect · sort · hear · build · reorder'", "(the sight, formed)"],
      ],
      tableAfter: "Keep the record: one expression, the whole chapter's work run on it — and the currency-strip beneath, the module's sight in six verbs. Chapter 6 closes Module 1 with the writing craft: words to expressions, systematically.",
    },
  ],

};
