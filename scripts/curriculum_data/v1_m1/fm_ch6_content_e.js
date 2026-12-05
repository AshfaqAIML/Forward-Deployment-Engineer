// Course 2 (fm) — Module 1 Chapter 6 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the places, the point, the rounding directions — tested from reading to computing to judging. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Dissect 0.7, 0.25 and 4.307 aloud, position by position (empty places said).", hint: "Seven tenths. Twenty-five hundredths (two tenths, five hundredths). Four ones, three tenths, ZERO hundredths, seven thousandths." },
      { q: "B2. Write from speech, places counted: 'four twenty,' 'seven fifty,' 'twelve pounds five.'", hint: "Money takes two places: 4.20; 7.50; 12.05 — the last is the trap: 'five' is five PENNIES (hundredths), so the zero holds the tenths." },
      { q: "B3. Ride the ladder: 0.75 × 10, then × 100, then ÷ 10 — naming the landing place of the 7 each time.", hint: "× 10: the 7 moves tenths → ones (7.5). × 100 from there: ones → hundreds? No — count rungs: two rungs from 7.5 → 750. ÷ 10: one rung down (75). The 7 lands: tenths, ones, tens." },
    ],
    intermediate: [
      { q: "I1. The float: 4.20 + 12.50 + 31.30 — estimate, columns (points anchored), reverse check.", hint: "Estimate ≈ 48. Columns: hundredths 0; tenths 2+5+3 = 10 (write 0, carry 1); ones 4+2+1+1 = 8; tens 3 → 48.00. Reverse: 48.00 − 31.30 = 16.70 = 4.20 + 12.50." },
      { q: "I2. By form and signature: 0.3 × 0.2, and 0.75 ÷ 0.05 — unsigned work, point placement, size sentence.", hint: "Form: 3 × 2 = 6, one + one = two places → 0.06 ('small × small is smaller'). Division: balance move → 75 ÷ 5 = 15 ('five-pence pieces in 75p: fifteen')." },
      { q: "I3. The wardrobe, both directions: 3/5 as a decimal; 0.35 as a fraction in simplest form; and 0.125 as a fraction.", hint: "3/5 = 6/10 = 0.6. 0.35 = 35/100, ÷5 both → 7/20. 0.125 = 125/1000, ÷125 both → 1/8." },
    ],
    challenging: [
      { q: "C1. The batch and the change: 2.5 kg of flour at 3.20 per kg, paid with a 20.00 note — the cost by form and signature, the change in anchored columns, and the count-back sentence.", hint: "Cost: 25 × 32 = 800, three places → 8.00 (signature: about 8 ✓; second route 6.40 + 1.60). Change: 20.00 − 8.00 = 12.00. Count back: '8 and 2 makes 10, and 10 makes 20.'" },
      { q: "C2. The party of six, taxed and split: (3.50 + 2.25 + 1.25) × 6 = 42.00; add 8% tax and 10% service; split three ways. Round only at final lines, with sentences.", hint: "Tax: 42.00 × 0.08 = 3.36. Service: 42.00 × 0.10 = 4.20. Total: 49.56. Split: 49.56 ÷ 3 = 16.52 exactly (3 × 16.52 = 49.56). Sentences: 'tax 3.36, service 4.20, total 49.56, each 16.52 — no rounding needed.'" },
      { q: "C3. Essay: money as the decimal system's oldest application. Connect the coin places to the ladder (dimes as tenths, pence as hundredths), the point-anchor rule to Chapter 1's columns, and the rounding directions to commerce's two fears (undercharging, overcharging). End with the chapter's sentence: 'the point anchors, the ladder moves, the direction is stated.'", hint: "Coins mint the places; alignment below the point is Chapter 1's alignment continued; cover rounds up (never underprovide), fair rounds down (never overcharge). The sentence: anchor for + and −, shifts for × 10, directions stated with every rounding." },
    ],
  },

  revision: [
    "A decimal is a fraction in power-of-ten costume: 0.7 = 7/10; 0.25 = 25/100; 0.125 = 125/1000.",
    "The places below one: tenths (1/10), hundredths (1/100), thousandths (1/1000) — the ten-times ladder descending right of the point.",
    "The point is the family boundary — wholes left, parts right — and the unbreakable anchor of addition and subtraction: point under point.",
    "Trailing zeros hold places for alignment (12.50); leading zeros guard the point's leftward crossings (0.075); the zero before the point is written always (0.75).",
    "Money is decimal place value minted: the pound is ones, the ten-pence is tenths, the penny is hundredths — and money takes two places: 'seven fifty' is 7.50, 'twelve pounds five' is 12.05.",
    "The wardrobe: one amount, three costumes — 3/4 = 0.75 = 75p — switched at sight (the pairs: 1/2, 1/4, 3/4, 1/5, 1/10, 1/100) or by multiply-both for the rest.",
    "Decimal + and −: points stacked, columns worked exactly as whole numbers — 4.20 + 12.50 + 31.30 = 48.00; 50.00 − 13.25 = 36.75.",
    "× 10, 100, 1000: one rung per zero — digits climb left (0.75 × 100 = 75); ÷ slides them right (75 ÷ 10 = 7.5). The digits never change; the places do the arithmetic.",
    "Decimal ×: unsigned product, then the combined decimal places — 0.3 × 0.2 = 0.06 (one + one = two).",
    "Decimal ÷: the balance move — shift the divisor to a whole, the dividend the same way: 0.75 ÷ 0.05 = 75 ÷ 5 = 15.",
    "The size signature guards every point: small × small is smaller than either; dividing by a number under one enlarges.",
    "Rounding below the point: the 5-up rule, one place right of the target — 2.675 → 2.68 (halfway up, by agreement); 13.25 → 13.00.",
    "The directions money demands: cover rounds UP (7.25 bags' worth → buy 15... the floor); fair rounds DOWN (40.00 ÷ 3 → 13.33 each, the ceiling); reporting rounds nearest.",
    "Round only at the final line: mid-computation rounding compounds (3 × 2.68 = 8.04 vs the honest 8.03) — carry full precision, round once, state the direction.",
    "The rounding sentence is the receipt: figure, direction, reason — '16.52 exact' / 'buy 15: must cover' / '13.33 each: rounded down.'",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's invoices, budgets and reconciliation files are this chapter at professional scale — amounts to two places, aligned, rounded with stated directions at the final lines only. The two classic report bugs are the chapter's mistakes wearing lanyards: the misaligned column (a CSV import that dropped a trailing zero) and the mid-computation rounding (a tax line rounded per-item, then summed — the invoice that overcharges every customer by a penny). The rounding sentence becomes the report's footnote: 'figures rounded to the nearest pound' / 'provision rounded up.'",
    "Programming: floating-point is the machine's decimal system with a movable point — and its famous traps are the point-shift and precision lessons here (0.1 + 0.2 ≠ 0.3 in float, the accumulated penny-errors that make financial code use integer pennies or decimal types instead). The place-count rule is the float's exponent arithmetic; the size signature is the numerical sanity check every scientific computation runs. Coders who own this chapter read float bugs at sight.",
    "Data work: every money column in a dataset is a decimal field with two places, and the analyst's aggregations must respect the anchor (SUM over aligned places) and the rounding discipline (aggregate first, round the final figure — never round the rows then sum). Currency conversions are decimal × with the signature guard ('the converted total must be near the rate times the base'), and the mis-ranked metric is usually a rounding direction applied inconsistently across rows.",
    "AI: model metrics are decimal fields all the way down — accuracy 0.875, loss 0.0421 — and reporting them honestly is the rounding sentence's discipline at its purest: the paper says '0.875 ± 0.003, rounded to three places,' and never '0.88 (we rounded early, twice).' Training logs that round losses per-step before averaging compound the chapter's sin at scale — the curve that looks smoother than the truth.",
    "Your next step in this course: Chapter 7 completes the module — powers and roots (the indices lane of BIDMAS, finally met), estimation as a full discipline (the three beats, formalised), and unit conversions (the ladder applied to metres, litres, grams and currencies). The ten-times ladder you rode this chapter becomes the metric system's whole design.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "0.7 — 'no ones, seven tenths': the first place right of the point, each worth 1/10.",
        "0.25 — 'no ones, two tenths, five hundredths': twenty-five hundredths. 4.307 — 'four ones, three tenths, ZERO hundredths, seven thousandths' — the empty place said aloud, exactly as above one: the zero holds the hundredths so the 3 keeps tenths and the 7 keeps thousandths.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "'Four twenty' → 4.20 (twenty hundredths: the two in tenths, the zero holding hundredths). 'Seven fifty' → 7.50.",
        "'Twelve pounds five' → 12.05 — the trap: 'five' is five PENNIES, and pennies live in hundredths; the zero holds the tenths. Writing 12.5 would be twelve and a half POUNDS — fifty pence, ten times the five. Money takes two places, always: pounds, point, two digits.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "0.75 × 10: one rung up — the 7 leaves tenths and lands in ONES: 7.5 (the 5 follows to tenths).",
        "7.5 × 100: two rungs up — the 7 passes ones and lands in HUNDREDS: 750 (each zero in the multiplier is one rung). Then 750 ÷ 10: one rung down — the 7 returns to TENS: 75.",
        "The 7's journey: tenths → ones → hundreds → tens. Digits unchanged throughout; the places did all the arithmetic — the ladder IS × 10 and ÷ 10.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Estimate: ≈ 4 + 13 + 31 = 48 — the total must land near forty-eight.",
        "Columns, points stacked (trailing zeros written): hundredths 0 + 0 + 0 = 0; tenths 2 + 5 + 3 = 10 — write 0, carry 1; ones 4 + 2 + 1 + 1 = 8; tens 3. Total: 48.00.",
        "Reverse check: 48.00 − 31.30 = 16.70, and 16.70 = 4.20 + 12.50 ✓. The float total is proved: estimate, columns, reverse — three witnesses.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "0.3 × 0.2 — form: unsigned 3 × 2 = 6; places: one + one = two → 0.06. Signature: 'a small part of a small part must be smaller than either factor — 0.06, not 0.6' ✓.",
        "0.75 ÷ 0.05 — form: the balance move (shift both points two places right): 75 ÷ 5 = 15. Signature: 'five-pence pieces in seventy-five pence: fifteen — more coins than pennies, as small denominations always are' ✓. Form computed, signature confirmed, both answers trusted.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "3/5 as a decimal: multiply-both ×2 → 6/10 = 0.6 (the denominator becomes a power of ten — the wardrobe's engine).",
        "0.35 as a fraction: read the hundredths — 35/100; both ÷5 → 7/20 (simplest: 7 and 20 share nothing above 1).",
        "0.125 as a fraction: 125/1000; both ÷125 → 1/8 (the sight pair for the recipe's eighth). Three switches, three moves, one number each time.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The cost: form — unsigned 25 × 32 = 800; places: one + two = three → 8.00. Signature: 'two and a half threes-and-a-bit: about eight' ✓. Second route: 2 × 3.20 = 6.40 and half of 3.20 = 1.60; 6.40 + 1.60 = 8.00 — exact agreement.",
        "The change: 20.00 − 8.00 = 12.00 (columns trivially anchored: hundredths 0 − 0; tenths 0 − 0; ones 0 − 8 borrow: 10 − 8 = 2; tens 1 — 12.00).",
        "The count-back sentence: '8.00, and 2 makes 10, and 10 makes 20 — twelve even.' The spoken count is the reverse check performed at the counter: 8.00 + 12.00 = 20.00 ✓.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The lines, full precision: bill (3.50 + 2.25 + 1.25) × 6 = 7.00 × 6 = 42.00 (the bracketed party shape from Chapter 3). Tax: 42.00 × 0.08 = 3.36 (form: 4200 × 8 = 33600, four places: 3.36). Service: 42.00 × 0.10 = 4.20.",
        "The total, points anchored: 42.00 + 3.36 + 4.20 = 49.56 (hundredths 0 + 6 + 0; tenths 0 + 3 + 2 = 5; ones 2 + 3 + 4 = 9; tens 4).",
        "The split: 49.56 ÷ 3 = 16.52 exactly (check: 3 × 16.52 = 49.56 — the division lands clean, no rounding needed). The sentences: 'tax 3.36, service 4.20, total 49.56, each share 16.52 — exact, rounded nowhere.' Had the split not landed clean, the fair direction: each pays the rounded-DOWN share, the till absorbing the remainder pennies.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The coins mint the places: the ten-pence piece IS a tenth (a pile of ten makes a pound — the ladder's ÷10 relation, minted), the penny IS a hundredth (a hundred make the pound). Money was decimal place value centuries before the point was written: counting coins was reading decimals by hand.",
        "The anchor continues Chapter 1: the columns that aligned ones under ones for 144 + 89 align hundredths under hundredths for 4.20 + 12.50 — the point is a separator exactly like the thousands comma, and 'point under point' is the same discipline as 'ones under ones.' The whole-number skills transfer untouched; the decimal chapter added a border marker, not a new arithmetic.",
        "The rounding directions are commerce's two fears made mathematical: UNDERCHARGING (the split that rounds up exceeds the bill — the shop's loss, the customer's overpay) is prevented by the fair direction, rounding payouts DOWN; UNDERPROVIDING (the bags bought at the computed decimal, the material ordered at 7.25) is prevented by the cover direction, rounding buys UP. Nearest rounding is for reports, where the only stake is tidiness; wherever a stake exists, a direction exists.",
        "The sentence: the point anchors — it never moves through + and −, holding the columns honest; the ladder moves — × 10 and ÷ 10 travel the rungs on purpose, digits unchanged; and the direction is stated — every rounded figure carries its verb's receipt, floor or ceiling or nearest, in the same breath as the number itself.",
      ],
    },
  ],

};
