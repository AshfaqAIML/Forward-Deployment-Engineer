// Course 2 (fm) — Module 1 Chapter 6 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the line, the symbols, the zones — tested from placing to sorting to instrument-reading. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Draw the completed line (integers to ±5, halves, 1/3, √2, π, arrows) and place: −2.5; 0.9; 7/4.", hint: "−2.5 — halfway between −2 and −3 (two and a half left); 0.9 — between 0.8 and 1, near the unit; 7/4 = 1.75 — between 1.5 and 2, three-quarters of the second unit." },
      { q: "B2. Write in symbols and read aloud: 'minus eight is less than minus three'; 'two-thirds is greater than one-half'; '0.35 equals seven-twentieths'; 'pi is greater than three.'", hint: "−8 < −3; 2/3 > 1/2 (the marks: 4/6 vs 3/6); 0.35 = 7/20; π > 3 (π ≈ 3.14: past three)." },
      { q: "B3. Compare, road named: 5/9 vs 7/9; 1/5 vs 1/8; 3/8 vs 1/2 (benchmark); 0.4 vs 0.35 (ladder).", hint: "7/9 > 5/9 (same bottom: count); 1/5 > 1/8 (same top: fifths' pieces bigger — 0.2 vs 0.125); 3/8 < 1/2 (0.375 vs 0.5: below the half); 0.4 > 0.35 (tenths decide: 4 beats 3)." },
    ],
    intermediate: [
      { q: "I1. Sort with benchmarks and write the chain: 0.7, −1.5, 3/4, −0.4, 1, √2, 0.25.", hint: "Negatives: −1.5 < −0.4; below half: 0.25; half to one: 0.7 (0.70) and 3/4 (0.75); at one: 1; beyond: √2 ≈ 1.41. Chain: −1.5 < −0.4 < 0.25 < 0.7 < 3/4 < 1 < √2." },
      { q: "I2. The ladder, deciding places named: 6.7 vs 6.70; 0.309 vs 0.31; 12.5 vs 12.45; 0.099 vs 0.1.", hint: "Equal (trailing zero); 0.31 > 0.309 (hundredths: 1 beats 0); 12.5 > 12.45 (tenths: 5 beats 4); 0.1 > 0.099 (tenths: 1 beats 0 — the near-miss cannot appeal)." },
      { q: "I3. The ranges: a day's readings −4, 2, 9, 6, −1 (extremes, walked span, range); prices 1.10 to 4.85; a journey's positions −12 km to +8 km.", hint: "Readings: min −4, max 9 — walk: four to the origin, nine beyond: range 13. Prices: 4.85 − 1.10 = 3.75. Journey: twelve back to zero, eight forward: range 20 km." },
    ],
    challenging: [
      { q: "C1. The zone gauntlet: for the zone 2 < n < 5, test 2.5, 5, √2 × 2 (≈ 2.83), 47/9 (≈ 5.22), and −0.5 — both comparisons each, boundary honesty included.", hint: "2.5: 2 < 2.5 ✓, 2.5 < 5 ✓ — IN. 5: the boundary — 5 < 5 fails: OUT (strict). 2.83: in (both hold). 47/9 ≈ 5.22: overshoots (5.22 < 5 fails): OUT. −0.5: undershoots (2 < −0.5 fails): OUT. Two in, three out, every verdict double-checked." },
      { q: "C2. The full description: the week's balances +12, −20, +8, −3, +18 (as Chapter 3's walk). Sort ascending, write the chain, compute the range (walked), identify the biggest single-day swing (the largest gap between consecutive landings), and tell the week's story in two sentences.", hint: "Sorted: −20 < −3 < 8 < 12 < 18. Range: −20 to +18: twenty to the origin, eighteen beyond: 38. The walk's landings: 12, −8, 0, −3, 15 — consecutive gaps: 20 (down), 8 (up), 3 (down), 18 (up): biggest swing Tuesday's 20. Story: 'Tuesday's −20 crash drove the week; the recovery walked +23 across three days to close at +15. Range 38 — a volatile week; Tuesday was both the floor and the biggest single move.'" },
      { q: "C3. Essay: the line as the course's home picture. Tell how the chapter's three lessons — the completed line with its symbols, the comparison roads across every family, and the zones and ranges — turn the module's architecture into a WORKING language; and close with the sentence: 'the line is not a picture of the number system; it is the number system — and reading it fluently is reading mathematics itself.'", hint: "Lesson 1: every system placed, the map's three questions (position, direction, distance), the symbols as shorthand. Lesson 2: the roads (counting, meeting, translating) with the line as spine — and the benchmarks 0, 1/2, 1 as universal anchors. Lesson 3: zones as double comparisons (the working world's specs), ranges as spread-stories, instruments as the line in uniform. The sentence: the picture and the system are one — fluency on the line is fluency in mathematics." },
    ],
  },

  revision: [
    "The completed line: origin 0, integers both ways, rationals crowding, √2 and π flagged, arrows of endlessness — the module in one sketch.",
    "The symbols: < (is less than), > (is greater than), = (equals) — every statement read aloud in full until the symbols speak.",
    "The point faces the smaller number — used once as mnemonic; the full reading is the guard that never retires.",
    "The map's three questions: position (where), direction (which way — rightward is more), distance (how far — always a size).",
    "Below zero, the digits invert: −3 > −7 (the milder frost, the smaller overdraft). The line decides; the digits never do.",
    "Same-bottom fractions: count the marks (5/7 > 3/7). Different bottoms: meet at a common subdivision (2/3 vs 3/4 at twelfths) or translate to decimals.",
    "Same-top fractions: fewer shares, bigger pieces — 1/5 > 1/8 (0.2 vs 0.125).",
    "The decimal ladder: left to right, first difference decides — 2.5 > 2.45 (tenths: 5 beats 4; nothing rightward appeals).",
    "Trailing zeros are costume: 0.7 = 0.70 — more digits never means more number.",
    "The benchmarks: 0, 1/2, 1 — 'negative? below the half? beyond the unit?' sorts most lists before any computation.",
    "A symbol chain is a sorted list made permanent: −2 < −1.5 < 0.6 < 3/4 < 2 < π — every link a verdict.",
    "Between-ness is a double comparison: 1 < n < 2 — a landing zone, an AND of two verdicts.",
    "Strict zones exclude their boundaries: 'between 9 and 1' does not include 1 o'clock (13 < 13 fails).",
    "The range: maximum minus minimum — the spread's size. Walk the span: −2 to 11 is two to the origin, eleven beyond: 13.",
    "The working world's lines: thermometer (vertical), ruler (physical), timeline (scheduled), gauge (needled), dashboard (collected) — same mathematics, different uniforms.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the dashboard IS the number line, industrialised — every gauge a position, every alert-threshold a zone (CPU > 90% is a double-comparison in uniform), every sparkline's min-max a range, and the monitoring culture's 'healthy band' is between-ness running 24/7. The comparison symbols are the query language's bones (WHERE price < 10 AND stock > 0 — chained verdicts), the sort-order of every report is this chapter's craft, and the range is the analyst's first spread-check ('this column runs 0 to 9,000 — the 9,000 is either a real outlier or a bug; either way, look').",
    "Programming: comparisons are the machine's native operations (a < b compiles to one instruction — the line's verdict, in silicon), and the classic bugs are this chapter's mistakes, compiled: the sign-comparison error (sorting negatives digit-wise — the below-zero inversion, deployed), the float-comparison trap (0.1 + 0.2 == 0.3: false, because the costumes were rounded — the trailing-zero honesty, broken by binary), and the boundary condition (loops that run one past the end: the strict zone's edge, forgotten). The range-check (min < value < max) is every input validator ever written.",
    "Data work: every ORDER BY is a symbol chain, every BETWEEN is a zone (SQL's keyword is the double comparison, named), and the MIN/MAX/_RANGE trio is the data-quality first pass — the spread that says 'plausible' or 'investigate'. The benchmark discipline is the analyst's sanity anchors: does this rate sit between 0 and 1 (a proportion's zone)? does this count exceed the population (an impossible zone — find the double-count)? The number line fluency of this chapter is the fluency of every column-profile ever read.",
    "AI: the models' outputs are read against zones daily — the confidence band (0.6 < c < 0.9: act automatically; below: ask a human), the loss-curve's healthy range, the outlier thresholds of anomaly detection — and the range is the training-run's first summary ('the loss ran 2.3 to 0.4: learning happened'). The comparison craft at machine scale is the guard-rail craft: every threshold the engineer sets is a double comparison on the line, tested millions of times a second.",
    "Your next step in this module: Chapter 7 — Place Value and Rounding, the module's closing chapter. The numbers' costumes at scale: the ten-digit system that writes any number compactly (Chapter 1's costumes, systematised), the columns that make the operations possible, the big numbers the digital world runs on (thousands to billions), and the rounding rules that make every greeting honest — the craft Lesson 3's instruments have been using all along.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The line drawn: 0 centred, integers −5 to 5, halves at the midpoints, 1/3 placed between 1/4 and 1/2, √2 flagged near 1.41, π near 3.14, arrows both ways.",
        "The placements: −2.5 — halfway between −2 and −3 (the mirror of 2.5: two and a half left of the origin); 0.9 — between 0.8 and 1, just under the unit; 7/4 = 1.75 — the quarters' seventh mark: between 1.5 and 2, three-quarters through the second unit. Three personal points, three positions spoken.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The symbols, written and read: −8 < −3 ('minus eight is less than minus three — rightward, even down here: the milder frost is minus three').",
        "2/3 > 1/2 ('two-thirds is greater than one-half — the marks: 4/6 vs 3/6, or the line: past the half'). 0.35 = 7/20 ('equals: the decimal and the fraction, one value in two costumes'). π > 3 ('pi is greater than three — it sits just past 3.14, comfortably beyond the unit's three').",
      ],
    },
    {
      ref: "B3",
      answer: [
        "5/9 vs 7/9 — road one (same bottom): the seventh mark is further right: 7/9 > 5/9. 1/5 vs 1/8 — the same-top road: fewer shares of the whole, bigger pieces: 1/5 > 1/8 (0.2 vs 0.125, the costume confirming).",
        "3/8 vs 1/2 — the benchmark: 3/8 = 0.375, below the 0.5 half: 3/8 < 1/2. 0.4 vs 0.35 — the ladder: the tenths decide first (4 beats 3): 0.4 > 0.35, and the hundredths cannot appeal. Four pairs, four roads named.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The sort, benchmark-driven: negatives: −1.5 < −0.4; below the half: 0.25; between half and one: 0.7 (= 0.70) and 3/4 (= 0.75) — 0.7 < 3/4; at the unit: 1; beyond: √2 ≈ 1.41.",
        "The chain: −1.5 < −0.4 < 0.25 < 0.7 < 3/4 < 1 < √2 — read aloud: 'deepest negative, milder negative, a quarter, seven-tenths, three-quarters, the unit, and the diagonal — ascending.'",
      ],
    },
    {
      ref: "I2",
      answer: [
        "6.7 vs 6.70 — EQUAL: the trailing zero is costume (the ladder finds no difference anywhere). 0.309 vs 0.31 — the hundredths decide: 1 beats 0: 0.31 > 0.309.",
        "12.5 vs 12.45 — the tenths: 5 beats 4: 12.5 > 12.45 ('the 5 hundredths cannot catch the tenth's lead'). 0.099 vs 0.1 — the tenths: 1 beats 0: 0.1 > 0.099 ('the near-miss — three digits of 9s — loses to the single clean tenth: first difference rules').",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The readings: min −4 (deepest), max 9 (farthest) — the span walked: four units up to the origin, nine beyond: RANGE 13.",
        "The prices: 4.85 − 1.10 = 3.75 of spread (the pricing range). The journey: −12 to +8 — twelve back to zero, eight forward: RANGE 20 km (the delivery route's full swing). Three spreads, three stories in one number each.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The zone 2 < n < 5, tested: 2.5 — 2 < 2.5 ✓ and 2.5 < 5 ✓: IN (the zone's heart). 5 — the boundary: 5 < 5 is FALSE: OUT (the strict zone excludes its posts).",
        "√2 × 2 ≈ 2.83 — 2 < 2.83 ✓ and 2.83 < 5 ✓: IN (the diagonal's double, landing inside). 47/9 ≈ 5.22 — 2 < 5.22 ✓ but 5.22 < 5 ✗: OUT (overshoots: the chain must BOTH hold). −0.5 — 2 < −0.5 ✗ immediately: OUT (undershoots: the first verdict fails).",
        "The gauntlet's lesson: two in, three out — and every exclusion was a FAILED COMPARISON, not a near-miss: the zone is an AND, its boundaries are strict, and both checks are spoken, every time.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The sort: −20 < −3 < 8 < 12 < 18 — the chain written and read ('twenty below, three below, eight, twelve, eighteen: the week's balances, ascending').",
        "The range: −20 to +18 — twenty up to the origin, eighteen beyond: 38 (a volatile week, one number).",
        "The walk's landings (Chapter 3's chain): 0 →+12→ 12 →−20→ −8 →+8→ 0 →−3→ −3 →+18→ +15. The consecutive gaps: 12→−8 is 20 (down); −8→0 is 8 (up); 0→−3 is 3 (down); −3→+15 is 18 (up). The biggest single-day swing: TUESDAY's 20, downward.",
        "The story, two sentences: 'Tuesday's −20 crash drove the week — the floor, the biggest single move, and the day the range was made. The recovery walked +23 across three days to close at +15: a volatile week (range 38), rescued.'",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The line as home: Lesson 1 completed the picture — every system placed (the naturals' rungs, zero's origin, the integers' mirror, the rationals' crowd, the famous un-markables flagged), the map's three questions installed (position, direction, distance), and the symbols written (<, >, =) with the read-aloud discipline that makes them speak. The module's five rings became one sketch — architecture made visible, and therefore usable.",
        "The roads: Lesson 2 turned the picture into a craft — integers by position (the below-zero inversion, defused), fractions by three roads (counting same-bottoms, meeting at common subdivisions, translating costumes), decimals by the ladder (first difference decides; trailing zeros are costume) — with the benchmarks 0, 1/2 and 1 as universal anchors that sort most lists before any computation. Every road is a way of SEEING the points; the line is the spine of them all.",
        "The zones and spreads: Lesson 3 extended the language to stretches — between-ness as a double comparison (the working world's windows, tolerances and healthy bands: '1 < n < 2' is every spec-sheet's grammar), the range as the spread's one-number story (extremes named, span walked), and the instruments read as lines in uniform (thermometer, ruler, timeline, gauge, dashboard: the same mathematics, everywhere).",
        "And the sentence, earned by the whole: the line is not a picture of the number system; it IS the number system — every comparison a position, every zone a stretch, every spread a distance — and reading it fluently is reading mathematics itself. Chapter 7 closes the module with the costumes at scale: place value, big numbers, and the rounding that greets them honestly.",
      ],
    },
  ],

};
