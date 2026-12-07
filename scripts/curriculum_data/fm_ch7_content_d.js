// Course 2 (fm) — Module 1 Chapter 7 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the tower, the geometry and the discipline. The first is the power notation with its square and cube pictures and the powers-of-ten ladder named. The second is the roots and areas: the sight-roots ladder, the awning's perimeter walked against its area covered. The third is the three beats on a card, the metric ladder in unit costume, and the currency round trip.",
    figures: [
      { number: "Figure 7.1", ref: "Lesson 1", note: "The anatomy of 10³ (base, exponent, value; three copies expanded), the 7 × 7 square (49) and the 2 × 2 × 2 cube (8), and the powers-of-ten ladder 10⁰ = 1 to 10⁶ = 1,000,000 with the exponent counting the zeros and kilo = 10³ waiting." },
      { number: "Figure 7.2", ref: "Lesson 2", note: "The root as the reverse question (√49 = 7 — the side emerging from the area; the sight-roots ladder √1 to √100; √50 marked 'just over 7'); the awning drawn twice — perimeter 9 m walked (plain units) against area 5 m² covered (the metre-squares drawn); the 4 × 4 room's 16 m vs 16 m² coincidence noted." },
      { number: "Figure 7.3", ref: "Lesson 3", note: "The three beats on a card (estimate written ≈ 80; exact 87; 'close — accept'; and the rejection case 870 vs 80: RECOMPUTE); the metric ladder (12,500 g = 12.5 kg three rungs; 2.5 m = 250 cm two rungs; bigger unit, fewer of them); the currency round trip 200 ↔ 234 with the signature sentences." },
    ],
    tables: [
      "One table supports this chapter: the conversion and measurement trace in Guided practice (the question / the tool named / the estimate / the exact answer with its unit) — the module's whole toolkit run on paper, every tool credited to its chapter.",
    ],
  },

  practical: [
    "Measure one room at home: length and width in metres (estimating first), then perimeter (skirting walked) and area (carpet covered) — with the units said aloud at every answer. The walked-or-covered distinction, made physical.",
    "The kitchen conversion run: take one recipe's grams and millilitres, convert each to kilograms and litres (rungs counted, signatures said), then convert back. The ladder, daily-driven.",
    "One currency check from the news or an app: pick a rate, convert 100 both ways, and say both signatures ('weaker, more of them' / 'stronger, fewer'). The round trip must return your 100.",
    "The sight squares and roots, twice this week: recite 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 — then reverse (√16 = 4, √81 = 9...). Five minutes, the estimation engine's fuel.",
    "One three-beats problem per day for a week: any real sum, conversion or measurement — estimate WRITTEN, exact computed, comparison SPOKEN. The module's discipline, installed as reflex before the next module begins.",
  ],

  mistakes: [
    { mistake: "Multiplying the base by the exponent: 2³ = 6.", why: "The exponent is read as 'times the base' (2 × 3) instead of 'copies of the base' (2 × 2 × 2). The value 6 is even plausible-looking — near the true 8 — which makes the error silent.", fix: "Expand before trusting, once, aloud: 2³ = 2 × 2 × 2 = 8 — 'three COPIES of two.' The doubling chain helps (2, 4, 8). After a week of expanding, the sight values (2³ = 8, 2⁴ = 16, 10³ = 1,000) arrive on their own — but the expansion stays the proof." },
    { mistake: "The perimeter-area swap: 'the 4 × 4 room needs 16 m² of skirting.'", why: "The same number (16) appears for both measurements when the room is square, so the two answers blur — and the beginner carries the coincidence to rooms where it fails. Skirting is a border (walked, plain metres); carpet is a cover (tiled, square metres) — different questions, different units, different buys.", fix: "The cue question before any arithmetic: 'walked or covered?' — border, fence, frame, piping → perimeter (2 × (l + w)); floor, fabric, paint, turf → area (l × w). Then the units said aloud with the answer: 16 m of skirting; 16 m² of carpet — the units ARE the distinction." },
    { mistake: "The conversion direction flip: 12,500 g → 12,500 kg.", why: "The digits are copied faithfully and the unit renamed, without asking whether the new unit is bigger or smaller. A kilogram is a THOUSAND grams — renaming 12,500 grams as kilograms claims a thousandfold growth, a truckload where a sack should be.", fix: "The signature sentence BEFORE the arithmetic: 'kilograms are BIGGER, so the number must SHRINK — ÷ 1,000.' Then the point-shift: 12,500 g = 12.5 kg. Every conversion gets the sentence: to bigger units, fewer of them (÷); to smaller, more (×)." },
    { mistake: "Rounding the root roughly and trusting it: '√50 = 7.'", why: "The between-the-squares estimate ('just over 7') collapses into '7' — convenient, and wrong by a whole 1%... which sounds small until it is a fence ordered a metre short. The root's answer must be either exact (a perfect square) or honestly estimated ('about 7.1, just over 7').", fix: "Bracket first, then place: '49 < 50 < 64, so between 7 and 8 — and 50 is one past 49: just over 7 (about 7.1).' The bracket names the neighbours, the position names the fraction of the way. And where precision matters, square the candidate back (7² = 49 — one short; 7.1² = 50.41 — just over: so between 7.0 and 7.1)." },
    { mistake: "Skipping the estimate because 'the calculator is exact.'", why: "The calculator computes exactly what is keyed — including the wrong size (870 for 87, a flipped conversion, a doubled zero). Exactness in the arithmetic is not correctness in the answer; only the estimate catches the SIZE error, and no machine does it for you.", fix: "The three beats, written: estimate (≈ 80, on paper), compute (87), compare ('close — accept'; 'ten times off — RECOMPUTE'). The written estimate is the guard that survives distraction; the spoken comparison is the receipt that the guard did its job." },
    { mistake: "The cover buy at the computed decimal: '12.5 kg needed, so 2.5 sacks — order 2.5.'", why: "The arithmetic is exact (12.5 ÷ 5 = 2.5) and the decimal is treated as orderable — but sacks are whole, and the verb is must cover: 2.5 sacks' worth means 2 sacks ordered is HALF A SACK SHORT (2.5 kg of flour missing for the week's baking).", fix: "The cover direction at the order line: '2.5 sacks computed — sacks are whole, must cover: order 3 (15 kg, 2.5 kg spare).' The computed decimal is the FLOOR (Lesson 3 of Chapter 6, at measurement scale); the order is the next whole above it — sentence stated with the order." },
  ],

  guided: [
    {
      title: "Activity 1 — The sight ladders, both directions (10 minutes)",
      text: "Build the two ladders in writing: the squares 1² to 10² (1, 4, 9, 16, 25, 36, 49, 64, 81, 100) and the powers of ten 10⁰ to 10⁶ (1, 10, 100, 1,000, 10,000, 100,000, 1,000,000) with zeros counted. Then read the squares ladder BACKWARDS as roots (√100 = 10, √81 = 9...). Finish by bracketing two betweeners: √50 and √20, each between named neighbours.",
      tableNote: "Table 1 — My sight ladders",
      headers: ["n", "n²", "√(n²)", "10ⁿ (zeros counted)"],
      widths: [10, 20, 20, 50],
      rows: [
        ["1", "1", "1", "10¹ = 10 (one zero)"],
        ["2", "4", "2", "10² = 100 (two zeros)"],
        ["3", "9", "3", "10³ = 1,000 (three zeros)"],
        ["(4 to 9)", "(filled by me)", "(filled by me)", "(10⁴, 10⁵... filled by me, zeros counted)"],
        ["10", "100", "10", "10⁶ = 1,000,000 (six zeros — a million)"],
      ],
      tableAfter: "Read the finished table as the estimation engine's fuel: squares known at sight make roots instant and estimates instant ('about 50 m²... so a side near 7'). The zeros-counted column makes every big number readable at a glance — the ladder, named and tamed.",
    },
    {
      title: "Activity 2 — Walked or covered, at home (10 minutes)",
      text: "Choose one room or rectangular surface at home. Estimate its length and width by eye (write the estimates), measure, then compute both answers with their units: perimeter (walked) and area (covered). Say the cue question aloud before each computation, and compare each answer against your estimate with the three-beats sentence.",
    },
    {
      title: "Activity 3 — The toolkit trace (15 minutes, the module's closing artifact)",
      text: "Build one small real order or plan of your own (a fabric buy, a recipe scaled, a travel budget with a currency leg) and run it end to end in the trace table: each row one step, the tool named with its chapter, the estimate written, the exact answer with its unit — closing with the rounding sentence (direction stated) on any rounded line.",
      tableNote: "Table 2 — My toolkit trace",
      headers: ["The step", "The tool (chapter)", "The estimate (written)", "The exact answer + unit"],
      widths: [28, 20, 24, 28],
      rows: [
        ["(example: flour 12,500 g → kg)", "the ladder (Ch 1/6/7)", "≈ 12 kg", "12.5 kg"],
        ["(example: sacks of 5 kg, must cover)", "cover rounding (Ch 2/6)", "≈ 3 sacks", "3 sacks (15 kg)"],
        ["(example: price at 2.85/kg)", "decimal × (Ch 6)", "≈ 45", "42.75"],
        ["(my step 1)", "( )", "( )", "( )"],
        ["(my step 2)", "( )", "( )", "( )"],
        ["(my step 3)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished table as the module's diploma: your own problem, run by your own toolkit, every tool credited and every answer receipted. The next module's percentages and ratios are these same tools in new costumes — the trace table is the course's working format from here on.",
    },
  ],

};
