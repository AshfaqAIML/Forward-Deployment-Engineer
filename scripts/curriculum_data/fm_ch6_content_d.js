// Course 2 (fm) — Module 1 Chapter 6 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the ladder, the columns and the rounding. The first is the ten-times ladder extended below one, with the coin strip and the wardrobe switch. The second is computing: the anchored columns, the point-shift ladder, the form-plus-signature product. The third is honest rounding: the 5-up rule below the point, and the floor-and-ceiling of the cover and fair directions.",
    figures: [
      { number: "Figure 6.1", ref: "Lesson 1", note: "The ladder extended: hundreds → ones → POINT → tenths, hundredths, thousandths; 4.307 dissected with every place named; the coin strip (0.75 = 7 dimes + 5 pennies = 3 quarters); the sight pairs 1/2 = 0.5 = 50p, 3/4 = 0.75 = 75p." },
      { number: "Figure 6.2", ref: "Lesson 2", note: "Computing with the point: the float total 4.20 + 12.50 + 31.30 = 48.00 and the change 50.00 − 13.25 = 36.75 in anchored columns; 0.75 riding the ×10 ladder (7.5, 75) and sliding ÷10 (0.075); 0.3 × 0.2 = 0.06 by form and signature." },
      { number: "Figure 6.3", ref: "Lesson 3", note: "Honest rounding: 2.675 → 2.68, 4.26 → 4.30, 13.25 → 13.00 with deciding digits circled; the floor (7.25 bags → buy 8) and the ceiling (40.00 ÷ 3 → 13.33, the penny left in the till); the mid-computation warning: round only at the final line." },
    ],
    tables: [
      "One table supports this chapter: the till ledger in Guided practice (the amounts / the aligned working / the estimate / the rounded sentence) — the chapter's whole discipline on paper, from anchor to rounding receipt.",
    ],
  },

  practical: [
    "One till session by hand this week: three amounts joined in columns (points anchored, trailing zeros written), the change for one note computed and then counted back aloud — the spoken count is the reverse check, performed at the counter.",
    "The wardrobe hunt: find five prices or measurements this week and say each three ways (fraction if it has one, decimal, money): 0.75 / three quarters / seventy-five pence. The sight pairs worn smooth in the wild.",
    "The shift drill on one receipt: take any price and ride the ladder — × 10 (ten of them), ÷ 100 (the price in hundreds) — naming the landing place each time. Unit conversions are coming in Chapter 7; the ladder is already tame.",
    "One cover decision and one fair decision from your own week, each with the rounding sentence spoken: 'buy [next whole] — must cover' / 'pay [rounded down] — the split must not exceed.' Verbs first, digits after.",
    "Audit one bill or receipt for the mid-computation sin: check whether any line was rounded before the total (a tax or service figure rounded early, then multiplied). Find one or pronounce it clean — the audit habit is the lesson.",
  ],

  mistakes: [
    { mistake: "Misaligned columns: 12.5 + 4.20 worked as 1.25 + 4.20 or 12.5 + 42.0.", why: "Without the anchor, the eye pairs digits by left edge instead of by place: the 5 (tenths) lands under the 2 (hundredths) or the 0 (ones) meets the 4 (tens). The digits are all correct; the places are strangers to each other — the decimal era's silent 3,250-slide.", fix: "The anchor rule, mechanically: rewrite every amount with the same decimal places first (12.50), then stack POINT UNDER POINT before any digit is added. The check is visual and instant: a vertical line through the points should pass through every point in the working." },
    { mistake: "The place-count misplacement: 0.3 × 0.2 = 0.6.", why: "The unsigned product (6) is computed correctly, but the point placement is skipped or guessed: one place instead of two. The result (0.6) is ten times the truth — a size error the eye accepts because it 'looks like' the factors.", fix: "Two-part discipline, always: FORM — count the decimal places in BOTH factors (one + one = two), so 6 takes two places: 0.06. SIGNATURE — 'small × small must be smaller than either factor': 0.06 is, 0.6 is not. The signature is the standing guard that never sleeps." },
    { mistake: "The shift overshoot: 0.75 × 100 answered 7.5.", why: "× 100 is treated as one rung (like × 10) instead of two — the shift count is misremembered under speed. Each zero in the multiplier is one rung: 100 has two zeros, two rungs.", fix: "Count the zeros, count the rungs: × 10 (one zero) — one rung; × 100 (two) — two rungs; × 1000 (three) — three. Say the landing place: '0.75 × 100: the 7 leaves tenths, passes ones, lands in TENS — 75.' The landing-place sentence makes the rung count physical." },
    { mistake: "Directionless rounding: '40.00 ÷ 3 = 13.33 each... so 40.00 ÷ 3 = 13.34 for the last one to make it up' — or bags bought at the computed 14.5.", why: "The digit rule (5-up, nearest) is applied where the story demands a DIRECTION: the split that rounds a share UP exceeds the bill (3 × 13.34 = 40.02), and the bag order at the computed decimal leaves rolls unpacked (14.5 bags means 3 rolls homeless). Nearest rounding answers 'how close?'; cover and fair answer 'which way?'", fix: "The verb check BEFORE the rounding: must cover → round UP to the next whole (buy 15); must not exceed / fair → round DOWN (13.33 each, the till absorbs the penny); reporting only → nearest. Say the verb, then round, then state the sentence — direction, figure, reason, one breath." },
    { mistake: "Mid-computation rounding: '2.675 → 2.68 each, × 3 = 8.04.'", why: "Each line is rounded 'to be tidy' before the computation finishes, and the roundings compound: the per-item round (up half a penny) is tripled by the multiplication — 8.04 vs the honest 8.025 → 8.03. The error is small, systematic, and invisible on any single line.", fix: "Carry full precision through every intermediate line; round ONLY the final figure, once, with its direction stated. The worked example's receipt: '3 × 2.675 = 8.025 → 8.03, rounded at the final line only.' Tidy intermediate numbers are a temptation, not a virtue." },
    { mistake: "The costume slip: writing 'seven fifty' as 7.5 (or 'twelve pounds five' as 12.5).", why: "Speech compresses: 'seven fifty' says the pence as one word, and the hand writes one digit — dropping the hundredths place. 7.5 is twelve-and-a-half-style (a measurement costume), not money's two-place costume: the till is out by 45 pence on a 7.50.", fix: "Money takes two places, always: 'seven fifty' → 7.50 (the zero holds the tenths); 'twelve pounds five' → 12.05 (the five PENNIES sit in hundredths; the zero guards the tenths). Count the places as you write: pounds, point, two digits — the rhythm is the rule." },
  ],

  guided: [
    {
      title: "Activity 1 — The wardrobe gallery (10 minutes)",
      text: "Take five amounts from your own week (prices, measurements, a fraction from a recipe) and state each in every costume it owns: fraction (if it has one), decimal, money. Where a switch needs the method (not sight), show the multiply-both move. The activity is done when each amount has been said three ways without a slip.",
      tableNote: "Table 1 — My wardrobe gallery",
      headers: ["The amount (as met)", "As a fraction", "As a decimal", "As money"],
      widths: [30, 22, 22, 26],
      rows: [
        ["(example: a 3/4-cup measure)", "3/4", "0.75", "75p of a pound"],
        ["(my amount 1)", "( )", "( )", "( )"],
        ["(my amount 2)", "( )", "( )", "( )"],
        ["(my amount 3)", "( )", "( )", "( )"],
        ["(my amount 4)", "( )", "( )", "( )"],
        ["(my amount 5)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished gallery as the sight pairs made personal: five amounts, fifteen costumes, one number each. When the percentage module arrives with its 100-costume, it will be exactly this table with a new column.",
    },
    {
      title: "Activity 2 — The anchored till (10 minutes)",
      text: "Work three sums by hand with the anchor discipline: one float total (three amounts), one change (note minus total), one doubling (a price × 2 for two customers). Estimate first, points stacked, trailing zeros written, reverse check after. The vertical point-line check is part of the work: draw it lightly through the stacked points.",
    },
    {
      title: "Activity 3 — The rounding receipts (15 minutes, the chapter's artifact)",
      text: "Collect or invent three rounding moments from your own money life — one nearest (a report or a rough total), one cover (a purchase of whole items), one fair (a split or a payout). Run each in the receipt table: the computed figure, the verb, the direction, the rounded figure, and the full spoken sentence.",
      tableNote: "Table 2 — My rounding receipts",
      headers: ["The moment", "Computed figure", "The verb", "Direction", "The rounding sentence"],
      widths: [24, 18, 16, 14, 28],
      rows: [
        ["(example: bags for 87 rolls)", "87 ÷ 6 = 14.5", "must cover", "UP", "buy 15 — the computed 14.5 is the floor"],
        ["(my nearest)", "( )", "reporting", "nearest", "( )"],
        ["(my cover)", "( )", "must cover", "UP", "( )"],
        ["(my fair)", "( )", "must not exceed", "DOWN", "( )"],
      ],
      tableAfter: "Keep the finished table: it is the chapter's judgement made paper — three verbs, three directions, three receipts. Every invoice, payslip and provision sheet you will ever read is these rows wearing professional formatting.",
    },
  ],

};
