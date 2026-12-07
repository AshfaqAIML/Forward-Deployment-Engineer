// Course 2 (fm) — Module 1 Chapter 4 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the street, the walks and the signs. The first is the extended number line — the mirror around zero, absolute value and opposite. The second is the walks: additions and subtractions crossing zero, the double minus, the signed week. The third is the sign rules, proved twice — the pattern march and the flip count.",
    figures: [
      { number: "Figure 4.1", ref: "Lesson 1", note: "The street extended: −5 to +5 mirrored around 0, the −3-to-+7 climb drawn, |−3| = |+3| = 3 as distance, the opposite as reflection, and the −40 debt marker far left." },
      { number: "Figure 4.2", ref: "Lesson 2", note: "The walks: −3 + 10 and 5 + (−8) crossing zero; 5 − (−3) = 8 as debt-forgiven-is-gain; the signed week's five chained walks (80, 40, 135, 75, 130) with the two-route check beneath." },
      { number: "Figure 4.3", ref: "Lesson 3", note: "The sign rules proved twice: the pattern table (first factor 3 → −3 against × (−2), products marching −6 → +6 rightward) and the flip arrows (one costume reverses, two restore); size-then-sign in the bottom strip." },
    ],
    tables: [
      "One table supports this chapter: the signed ledger in Guided practice (the event / the walk / the running total) — the chapter's whole method on paper, each line a landing that the next line starts from.",
    ],
  },

  practical: [
    "Read one real thermometer or weather app for a winter week and write each morning's reading as a signed number; order the week coldest-to-warmest by street position, not digit instinct. The mirror becomes a place you have lived.",
    "Take one bank statement (yours, or a sample online) and follow a balance that crosses zero: each line is a walk — name the start, the direction, the distance, the landing. Overdrafts are the street's left half, in the wild.",
    "The forgiveness ledger: write three 'removing a debt' events from any context (a waived fee, a returned favour, a cancelled penalty) as double-minus expressions and compute the position change. Debt-forgiven-is-gain, three times over.",
    "The pattern table on your own factor: build × (−3) from 4 down to −4 in writing, read the march aloud, and say the rule from the table's shape. Seven lines, one proof, the slogan replaced by a staircase.",
    "Estimate-and-sign five products from the week's prices (a refund, a discount, a loss per unit): size first (unsigned), sign second (costume count). The two-question discipline, warm from use.",
  ],

  mistakes: [
    { mistake: "Digit instinct across zero: '−7 is bigger than −2 because 7 beats 2.'", why: "The comparison habit from the positive half ('bigger digits, bigger number') is carried across zero, where the street runs backwards: further LEFT is smaller, and −7 sits further left. The debt framing exposes it instantly — owing 7 is worse than owing 2.", fix: "Compare by POSITION, never by digits: draw or picture the street, place both, read left-to-right. The spoken rule: 'further left, smaller — no matter what the digits are doing.' And the one-liner for the specific trap: 'the deeper the debt, the smaller the balance.'" },
    { mistake: "Adding as if all numbers were positive: −3 + 10 = 13 (or −13).", why: "The walk's DIRECTION is ignored: the beginner adds the distances (3 + 10 = 13) and guesses a sign, or anchors to the minus and answers −13. Both answers forget that +10 is a rightward walk from wherever you stand.", fix: "Say the walk before computing: 'start at −3, walk 10 RIGHT' — the first 3 steps thaw to zero, the remaining 7 land at +7. Opposing walks subtract distances and take the bigger's direction; same-direction walks add. The walk cannot be misremembered because it is a place, not a sentence." },
    { mistake: "The slogan overreach: 'two minuses make a plus' applied to −3 + (−2) = 5.", why: "The slogan is true for MULTIPLICATION (two negative factors, two flips, positive product) and for stacked costumes on ONE number (−(−3) = 3) — but ADDITION of two negatives is two left-walks: −5. The beginner applies a × rule to a + street and lands confidently wrong.", fix: "Ask which operation is wearing the minuses: stacked on one number or multiplying (flip-count territory) → positive; travelling as separate addends (walk territory) → walk them. The grammar question — 'which costume is each minus?' — sorts every case before any slogan is consulted." },
    { mistake: "Subtraction below zero reversed: 3 − 5 answered as 2 ('take the small from the big').", why: "The 'never negative' habit from Chapter 2's whole-number world: subtraction was always possible and always positive, so the hand swaps the order to keep it so. Below zero, swapping changes the answer (3 − 5 = −2, but 5 − 3 = 2): the swap is not a courtesy, it is an error.", fix: "The walk: start at 3, remove 5 — walk 5 left, cross zero after 3, land at −2. And the ledger sentence: 'had 3, spent 5, overdraft 2.' Subtraction that falls below zero is not forbidden; it is the overdraft — the number system's whole point, as this chapter proved." },
    { mistake: "Sign lost in the size: (−3) × (−4) answered −12 (size right, sign wrong).", why: "The two questions were done at once: the multiplication (12) succeeded, and the costume count (two minuses → two flips → positive) was skipped or half-done in the same breath. Doing two jobs simultaneously drops one — usually the sign.", fix: "The two-question discipline, spoken: 'SIZE: 3 × 4 = 12. SIGN: two costumes, two flips, positive. Answer: +12.' Size first, sign second, always in that order — and the estimate habit runs the same strip ('about 12, two flips, so +12')." },
    { mistake: "Losing the running total in a signed ledger: a −40 line entered as 40, the week's close off by 80.", why: "The ledger's lines look like plain amounts (40, 60, 30) and the signs live only in the story ('owed', 'took in', 'on credit'). Copying the number without its costume detaches the walk from its direction — and one dropped sign doubles its error at the finish (the −40 that never happened, plus the +40 that replaced it).", fix: "Write the sign ON every line, even the positive ones (+80, −40, +95): the costume belongs to the number, not to the sentence around it. Then the two-route check at the close (gains total, losses total, combine) catches any single dropped sign — the ledger's own reconciliation, run by hand." },
  ],

  guided: [
    {
      title: "Activity 1 — The costume parse, five lines (10 minutes)",
      text: "Write five expressions wearing mixed minus costumes (take them from this chapter or invent them) and parse each aloud before computing: which minus is an operation, which is a sign, and what the line means in street words. Then compute each by walk or flip, whichever the parse demands.",
      tableNote: "Table 1 — My costume parses",
      headers: ["The line", "Operation minus? (where)", "Sign minus? (where)", "Street meaning", "The value"],
      widths: [22, 18, 18, 30, 12],
      rows: [
        ["(example: 5 − (−3))", "between 5 and bracket", "before the 3", "remove a 3-debt from 5", "8"],
        ["(my line 1)", "( )", "( )", "( )", "( )"],
        ["(my line 2)", "( )", "( )", "( )", "( )"],
        ["(my line 3)", "( )", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished table as grammar made visible: every minus accounted for, every line's meaning spoken before its value computed. The parse is the chapter's spine — the walks and the flips both hang from it.",
    },
    {
      title: "Activity 2 — The pattern table, built and read (10 minutes)",
      text: "Build the × (−3) pattern table from 4 down to −4 (nine rows), in writing, and read the march aloud: each step down the first factor moves the product 3 right. Then say the rule FROM THE TABLE — 'past zero in the factor, the products live above zero' — and mark the row where the march crosses the product zero. The proof is the table's shape; the slogan is its shadow.",
    },
    {
      title: "Activity 3 — My signed week (15 minutes, the chapter's artifact)",
      text: "Run a five-line signed ledger of your own (real or invented honestly): each line an event with its sign written on the number, each landing recorded, the next line starting where the last landed. Close with the two-route check — total the gains, total the losses, combine — and state the final position in ledger words ('ahead by...' / 'owing...').",
      tableNote: "Table 2 — My signed ledger",
      headers: ["The event", "The signed line", "The walk (direction, distance)", "The landing"],
      widths: [30, 22, 28, 20],
      rows: [
        ["(example: flour on credit)", "0 − 40 = −40", "left 40 from 0", "−40 (owing 40)"],
        ["(example: morning till)", "−40 + 60 = +20", "right 60, crossing 0", "+20 (twenty ahead)"],
        ["(my event 1)", "( )", "( )", "( )"],
        ["(my event 2)", "( )", "( )", "( )"],
        ["(my event 3)", "( )", "( )", "( )"],
        ["(my event 4)", "( )", "( )", "( )"],
        ["(my event 5)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished table: it is the chapter's capstone — a ledger walked line by line, checked by a second route, and stated in words a bookkeeper would sign. Every bank statement, expense sheet and burn-rate chart you meet later is this table wearing a suit.",
    },
  ],

};
