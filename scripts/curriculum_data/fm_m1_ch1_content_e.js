// Course 2 (fm) — Module 1 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the touch, the costumes, the matching — tested from naming to proving to sketching. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the craft's two absolute rules for a correct count, and say where the answer lives when the count ends.", hint: "Each thing ONCE (no double-touch, no skip); one WORD per touch (the hand leads, the word follows). The answer is the LAST WORD SAID — the finish line of the matching." },
      { q: "B2. Sort into number or numeral: 'eight', 8, VIII, the amount of sides on a stop sign, ||||̸ ||||, '8.0'.", hint: "Numerals (signs): 'eight', 8, VIII, ||||̸ |||| (ten), '8.0'. Number (the idea): the amount of sides on a stop sign — eight, whatever costume it wears or none." },
      { q: "B3. Count a real group of 15-25 things twice — two different patterns — and say what must happen, and what it means if it does not.", hint: "The same count both times: the words pair with things, not positions, so any honest route gives the same answer. A disagreement means a skip or double-touch in one route — re-count a third way to arbitrate; do not average, do not guess." },
    ],
    intermediate: [
      { q: "I1. A tally card reads ||||̸ ||||̸ ||||̸ |||| — read it aloud the bundle way, write the total in digits and in words, and say why the bundles beat loose strokes.", hint: "Four bundles and two: 'five, ten, fifteen, twenty — and two: twenty-two.' Total: 22 · twenty-two. Bundles make the count readable at a glance — grouping replaces re-counting, the ancestor of place value." },
      { q: "I2. The stock card says 12; the order card says 18. Match the marks, state the verdict with both readings, and name the decision the gap supports.", hint: "The 12 stock marks exhaust against 18 order marks: six order marks unmatched — order MORE by six, stock FEWER by six; the gap is six. The decision: bake six (close by production) or amend the order down six (close by agreement)." },
      { q: "I3. Order these counts smallest-first and say how the row answers 'which is more?' for any pair: 9, 4, 12, 6. Then sketch the line, place all four, and read the gap from 4 to 12 by the marks between.", hint: "Row: 4, 6, 9, 12 — rightward is more; any pair compares by position. On the line, 12 sits right of 4; the steps are 5, 6, 7, 8, 9, 10, 11 — eight steps from 4 to 12 (the marks between plus one)." },
    ],
    challenging: [
      { q: "C1. The travel-test, full: record a count on a card in two costumes, put the things away, and answer tomorrow — from the card — 'how many?' and 'is that more than the reorder level of 10?' Then explain what the card did that the tray could not.", hint: "The card answers: the count (say, 12) and the comparison (12 is more than 10 — place 12 on a sketch and see it right of 10). What the card did: CARRIED the amount — the sign travels through time and to other minds; the things could not be present, and did not need to be." },
      { q: "C2. The proof by matching: a customer claims the crate has fewer jars than the invoice says. Describe the matching that settles the claim without any arithmetic — and the three possible verdicts it could return.", hint: "Match jars to invoice marks, one to one, each jar once. Verdicts: both exhaust — EQUAL (the invoice is right); jars left over — the crate has MORE by the leftovers; marks left over — the crate has FEWER by the unmatched marks. The verdict is demonstrated, not argued: the pairing is the proof." },
      { q: "C3. Essay: number before numeral. Explain the difference between the amount and its signs, why the difference matters (the translation test; the costume-choice freedom), and how the tally's bundles and the card-that-travels already show the sign's power; end with the chapter's sentence: 'the number is the idea; the numeral is its costume — and the card is the tray.'", hint: "The amount (twelve) exists uncounted and uncountable-in-the-dark; the signs (12, XII, twelve) are chosen clothing — translatable, so never mysterious. The tally groups to make counts readable; the card carries the amount where the things cannot go. The sentence closes: mathematics begins with the idea, and writes it down to travel." },
    ],
  },

  revision: [
    "A number is the answer to 'how many?' — an idea, an amount: the twelve of twelve rolls, costume or no costume.",
    "A numeral is any sign for a number — 12, XII, 'twelve', a tally — the costume the idea wears.",
    "Counting is matching: each thing touched once, one number word per touch — the hand leads, the word follows.",
    "The last-number-said rule: the final word of a complete matching IS the count — the finish line is the answer.",
    "The touch-craft's guards: a pattern chosen first (rows, columns), or movement (counted things pushed aside) — no double-touch, no skip.",
    "Order does not matter: any honest route through the group gives the same count — the words pair with things, not positions.",
    "Only changing the GROUP changes the count — a roll added (thirteen) or removed (eleven); rearrangement never does.",
    "The counting numbers: 1, 2, 3, ... — a ladder starting at one, running forever: every candidate for 'biggest' is beaten by plus one.",
    "The ordinal/cardinal double life: 'the fifth roll' (position) and 'five rolls' (total) — page 5 is the fifth page and five pages in.",
    "One number, many costumes: twelve, 12, XII, a dozen, |||| |||| || — fluency is choosing and translating.",
    "The tally: one stroke per thing, bundled in fives (the fifth crossing) — the record made live; the bundle is place value's ancestor.",
    "The sign's power: a numeral lets the amount travel — recorded, compared, reasoned about — without the things in the room. The card is the tray.",
    "Matching comparison: pair thing-to-thing; the finish gives one of three verdicts — equal, more by n, fewer by n.",
    "The difference is the leftovers: the unmatched things ARE the gap — seen, counted, not computed; 'more by two' and 'fewer by two' are the same gap, read twice.",
    "Ordering: smallest first, position answers comparison — rightward is more; neighbours must each beat the last.",
    "The line's first sketch: counting numbers as evenly spaced marks, 1 at the first, an arrow of endlessness — zero and the left side are Chapter 6's story.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the whole job begins with counting honestly — record counts, event counts, user counts — and the craft's two errors are the industry's two errors: the double-count (a row joined twice inflates the total) and the skip (a filtered row silently vanishes). The reconciliation discipline of the working world ('two counters, one answer') is this chapter's order-does-not-matter guarantee, contractual. And every ID, every tally field, every COUNT(*) in a query is the stock card: the sign that carries the amount while the things (the events, the sessions) are long gone.",
    "Programming: the off-by-one error — the racing word of Lesson 1's mistakes, compiled — is the most famous bug in programming (arrays indexed from 0, loops that stop one early or run one past: the count drifting from the touching). The tally's bundle-of-five is the ancestor of every grouping structure (arrays, pagination, chunked uploads — counts bundled to be readable), and the counter variable is the touch-craft itself: one increment per item, the loop's pattern guarding against skips and double-visits.",
    "Data work: every metric is a count wearing a costume — 'MAU 2.4M' is a tally of users, bundled and dressed — and the analyst's first question of any number is the costume test: what AMOUNT does this sign stand for, counted by what matching? Deduplication is double-touch removal (each thing once, exactly once); the filter that drops rows is a skip; and the ORDER BY of every query is the ordered row of this chapter, run at machine speed.",
    "AI: the models count in billions — parameters, tokens, training steps — and the endlessness of the ladder is the field's working condition (compute grows past every 'biggest' plan). The tokeniser literally counts text into numbers (the amount of tokens — a tally — priced per million), and the data pipelines' shard counts and checksums run the matching discipline: every record once, every record somewhere, the totals reconciled by pairings of counts.",
    "Your next step in this module: Chapter 2 — Natural Numbers and Whole Numbers. Zero arrives (the empty tray, the number that answers 'how many when none?'), the counting numbers gain their smallest member's mirror, and the whole numbers stand complete: 0, 1, 2, 3, ... — the first finished number system, and the base every later system extends.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The two rules: EACH THING ONCE — no roll touched twice (the double-touch), no roll skipped; and ONE WORD PER TOUCH — no word without a thing, no thing without a word, the hand leading and the mouth following.",
        "Where the answer lives: the LAST NUMBER WORD SAID, once every thing has been touched — the finish line of the matching is the count. ('...eleven, twelve' with all twelve rolls touched: the count is twelve.)",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Numerals (signs, all translatable): 'eight' (a word-sign), 8 (a digit-sign), VIII (a Roman sign), ||||̸ |||| (a tally-sign for ten), '8.0' (a decimal-wording sign — eight in decimal costume).",
        "Number (the idea): the amount of sides on a stop sign — eight sides, an amount that is what it is whether anyone writes it, says it or counts it. The test that sorted them: every numeral can be translated into another without changing what is meant; the number is what all of them mean.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "What must happen: the same count both times — the pairing of words and things does not depend on the route, so rows-left-to-right and columns-top-to-bottom (or any two honest patterns) finish on the same last word.",
        "If it does not: one of the routes had a slip — a skip (a thing missed) or a double-touch (a thing counted twice) — and the resolution is a THIRD count by a different pattern, which arbitrates. The two disagreeing counts are never averaged, never guessed between: the craft re-counts, because the count is a fact, not an opinion.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The read-aloud, bundle way: 'five, ten, fifteen, twenty — and two: twenty-two.' The card shows four complete bundles (four crossed groups of five) and two loose strokes.",
        "The total: 22 in digits, twenty-two in words. The bundles beat loose strokes because grouping replaces re-counting: twenty-two loose strokes must be counted one by one, but four bundles-and-two reads at a glance — the same reason ten-bundles will make the digit system (Chapter 7) so powerful. The tally is place value's ancestor.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The matching: twelve stock marks paired one-to-one against the order's eighteen; the stock marks exhaust first; six order marks stand unmatched.",
        "The verdict, both readings: the order is MORE by six; the stock is FEWER by six — the gap is six, and the gap is literally the six unmatched marks on the card. No subtraction was performed; the difference was displayed.",
        "The decision the gap supports: bake six more before the delivery run (close the gap by production) or amend the order to twelve (close it by agreement) — either way, the gap measured is the decision made.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The ordered row: 4, 6, 9, 12 — smallest first, and every rightward neighbour beats the last. The row answers any pairwise question by position: 12 is right of 9, so 12 is more; 4 is left of everything, so 4 is fewest.",
        "The sketch: a line, evenly spaced marks, 4, 6, 9 and 12 circled at their positions, the arrow of endlessness at the right end. The gap from 4 to 12: the stepping stones 5, 6, 7, 8, 9, 10, 11 — seven marks between, EIGHT steps from the 4-mark to the 12-mark (count the moves, not the stones — the steps are the difference).",
      ],
    },
    {
      ref: "C1",
      answer: [
        "Tomorrow, from the card: the count is what was recorded (say, 12) — read in either costume, the amount is the same; and the comparison — 12 against the reorder level of 10 — answers 'yes, more' by position on a sketch (12 right of 10) or by matching (ten of the twelve pair with the level; two left over: more by two).",
        "What the card did: it CARRIED the amount — through time (overnight), past the absence of the things (the tray emptied, the rolls sold), and ready for another mind (anyone who reads the card answers the same). The tray could not do that; the sign can. That carrying is why mathematics writes anything down — the record outlives the moment, and the amount travels without its things.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The matching that settles the claim: line the crate's jars against the invoice's marks, one jar to one mark, each jar touched exactly once (the craft's rules, run between the group and the record). The pairing IS the audit — no sums, no trust required: the finish line demonstrates the relationship.",
        "The three possible verdicts: both sides exhaust together — EQUAL: the invoice's count is exactly right. Jars remain unmatched — the crate holds MORE than the invoice says, by exactly the leftovers. Marks remain unmatched — the crate holds FEWER, by exactly the unmatched marks (the customer's claim, in this case, proven — or not).",
        "The point of the method: the verdict is not argued, it is SHOWN — the pairing is a proof that both parties can watch being made. This is why matching comparison is the ancestor of every reconciliation: two counts, one pairing, a demonstrated finish.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The difference: a NUMBER is the amount itself — the answer to 'how many?', existing whether counted or not (the twelve rolls are twelve in the dark, unsold, unnamed); a NUMERAL is a sign chosen to stand for it — 12, XII, 'twelve', the tally — clothing, not content.",
        "Why the difference matters: the translation test dissolves sign-mysteries (XII is not a new number — decode it: ten and two); the costume-freedom lets the right sign be chosen for the job (digits to compute, words for contracts, tallies for live counting); and a slip in a costume (a mis-written sign) is separable from a gap in the understanding (a mis-held idea) — the first is a spelling matter, the second is the real thing to fix.",
        "The sign's power, already visible: the tally's bundles make counts readable without re-counting (grouping — the ancestor of place value); the stock card carries the amount where the things cannot go (the travel-test: the tray emptied, the count intact, the comparison answerable tomorrow). From these two powers — grouping and travelling — the whole notation system of mathematics grows: digits that group by tens, formulas that travel anywhere.",
        "The sentence, and the chapter closed: the number is the idea; the numeral is its costume — and the card is the tray. Mathematics begins with amounts, and writes them down to travel; every symbol the course will meet is a costume doing one of these two jobs. Chapter 2 gives the first new idea its own number: none — zero, the empty tray, and the whole numbers stand complete.",
      ],
    },
  ],

};
