// Course 2 (fm) — Module 1 Chapter 7 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the powers, the roots, the conversions, the discipline — tested from expanding to estimating to running an order end to end. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Expand and compute, copies counted aloud: 2³, 2⁴, 5², 10³, 10⁰.", hint: "Three copies of 2 = 8; four copies = 16; 5 × 5 = 25; 10 × 10 × 10 = 1,000; zero copies — the ground floor — 1." },
      { q: "B2. The sight roots: √36, √81, √100 — each checked by squaring the answer.", hint: "6 (6² = 36 ✓); 9 (81 ✓); 10 (100 ✓). The squares ladder read backwards." },
      { q: "B3. Name the rungs with zeros counted: 10⁴ and 10⁶ — and give 10² × 10³ by the addition law, checked by value.", hint: "10⁴ = 10,000 (four zeros); 10⁶ = 1,000,000 (six — a million). The law: 10² × 10³ = 10⁵ = 100,000; check: 100 × 1,000 = 100,000 ✓." },
    ],
    intermediate: [
      { q: "I1. Walk the lanes: 3 + 2² × 4, and (3 + 2)² × 4 — first-line expansions shown, and one sentence on why the answers differ.", hint: "3 + 4 × 4 = 19; the bracket: 5² × 4 = 100. The bracket promoted the addition above the square — same digits, different lanes." },
      { q: "I2. The awning: 2.5 m × 2 m — perimeter and area, units said; and the fabric at 9.60 per m² from 4 m² square pieces: how many pieces bought (must cover), and what is paid?", hint: "Perimeter 2 × (2.5 + 2) = 9 m; area 5 m². Pieces: 5 ÷ 4 = 1.25 → buy 2 (8 m², 3 spare). Paid: 8 × 9.60 = 76.80." },
      { q: "I3. Convert with signatures: 12,500 g → kg; 2.5 m → cm; 0.75 l → ml — rungs and directions said.", hint: "Kilograms bigger, number shrinks: ÷ 1,000 → 12.5 kg. Centimetres smaller, number grows: × 100 → 250 cm. Millilitres smaller: × 1,000 → 750 ml." },
    ],
    challenging: [
      { q: "C1. The square table: tops of 1.44 m² — the width by the root (checked by squaring), whether a 1.2 m banner roll fits, and the perimeter of the top.", hint: "√1.44 = 1.2 (1.2² = 1.44 ✓) — the roll fits exactly. Perimeter of a 1.2 m square: 4 × 1.2 = 4.8 m." },
      { q: "C2. The flour order, end to end: 12,500 g for the week; sacks of 5 kg at 2.85 per kg, whole sacks only. Convert (three beats), compute the flour's cost, decide the order (must cover), price the order — and give the rounding sentences.", hint: "12,500 g = 12.5 kg (≈ 12-13 estimated). Flour cost: 12.5 × 2.85 = 35.625 → 35.63 at the final line (rounded up, the penny). Order: 12.5 ÷ 5 = 2.5 sacks → 3 sacks (15 kg, must cover). Paid: 15 × 2.85 = 42.75 (≈ 45 estimated)." },
      { q: "C3. Essay: the module's toolkit, assembled. Name each chapter's tool in one line (places, operations, order, both ways, parts, money costume, shorthand and measurement), then show ONE problem that uses four of them — and end with the module's sentence: 'ten symbols, one rule, every amount — read, computed, estimated, converted, rounded with its direction.'", hint: "Seven chapters, seven tools. A four-tool problem: the flour order (ladder, decimal ×, cover rounding, sentence) or the party bill (brackets, columns, money costume, rounding). The sentence closes the arc Chapter 1 opened." },
    ],
  },

  revision: [
    "A power is repeated multiplication written shortly: 10³ = 10 × 10 × 10 = 1,000 — base, exponent (the copy-count), value.",
    "Squares: 7² = 49 — the geometry is literal (a square of side 7). Cubes: 2³ = 8 (a cube of edge 2). The sight squares 1 to 10: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.",
    "The zero exponent is the ground floor: 10⁰ = 1. The exponent counts the zeros in a power of ten: 10⁶ = 1,000,000 (a million).",
    "Indices sit in BIDMAS's second lane: expand powers in the first rewrite — 3 + 2² × 4 = 19, but (3 + 2)² × 4 = 100.",
    "Powers of ten multiply by adding exponents: 10² × 10³ = 10⁵ — two zeros plus three zeros, five zeros.",
    "The square root is the reverse: √49 = 7, 'the side of the square whose area is 49' — checked by squaring the answer.",
    "Between the perfect squares, bracket then place: √50 is just over 7 (49 < 50 < 64); √20 about 4.5 (16 < 20 < 25).",
    "Area is the surface covered, in SQUARE units: rectangle = length × width — 2.5 × 2 = 5 m², five metre-tiles' worth.",
    "Perimeter is the border walked, in PLAIN units: 2 × (length + width) — the awning's 9 m of piping. The cue question: walked or covered?",
    "The 4 × 4 room's 16 m and 16 m² is coincidence, not identity — trust the units, not the number match.",
    "The three beats, formalised: estimate (WRITTEN: ≈ 80), compute (87), compare (SPOKEN: 'close — accept' / 'ten times off — recompute'). No calculator catches the size error; the beats do.",
    "Metric conversions are the ladder in unit costume: kilo = 10³ (g → kg: ÷ 1,000), centi a hundredth (m → cm: × 100), milli a thousandth (l → ml: × 1,000).",
    "The conversion signature: bigger unit, FEWER of them (12,500 g = 12.5 kg ✓); smaller unit, more. Say it before the arithmetic.",
    "Currency converts by × at a rate: 200 × 1.17 = 234 euros ('weaker currency, more of them'); the reverse trip divides (234 ÷ 1.17 = 200 — the round trip is the check).",
    "The cover buy rounds UP at the order line: 2.5 sacks computed → 3 bought (15 kg, must cover) — the computed decimal is the floor.",
    "The module's toolkit: places (Ch 1), operations (Ch 2), order (Ch 3), both ways (Ch 4), parts (Ch 5), the money costume (Ch 6), shorthand and measurement (Ch 7) — one spine: estimate, compute, compare, direction stated.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's files, budgets and dashboards run on this chapter's four tools daily. Storage is powers of two (a server's 2¹⁰ = 1,024-fold units — Course 1's bytes, this chapter's laws); capacity planning is the cover round (provision for peak, never at the computed decimal); every report figure gets the three beats (estimate, compute, compare) before it ships; and the unit signature is the data-quality guard that catches the 'revenue in pence' column read as pounds — a thousandfold, exactly the 12,500 kg truck.",
    "Programming: the exponent is an operator (a double-star in Python, a caret in some languages), and the index laws are how bit-shifts work (x << 3 multiplies by 2³ — the exponent as a shift count). Squares and roots surface as distances (the graphics and game code of later courses), areas (canvas sizes, buffer lengths), and the complexity counts of the algorithms course (2ⁿ steps — powers describing the cliff).",
    "Data work: the prefixes ARE the dataset's vocabulary — kilobytes to terabytes, milliseconds to hours — and unit consistency is the silent contract of every join and aggregation (seconds joined to milliseconds is the mixed-units bug, a thousandfold). The three beats are the analyst's pre-publication ritual: every total estimated ('about 40k rows'), computed, compared — the sanity check that catches the filter that dropped tenfold.",
    "AI: the field counts in powers — parameters in the billions (10⁹), training steps in the millions, and the famous doubling of compute (2× per era) that makes the exponent the industry's clock. The estimate-first habit is how engineers keep their footing in that growth ('this run should take about 10⁵ steps — if the log says 10⁷, something is wrong'): the three beats, guarding the powers.",
    "The module closes here — and the course continues: the next mathematics module dresses these tools in percentage and ratio costumes (the hundredths of Chapter 6, the rates of the currency board, formalised), and the business module's break-even formulas will run lanes, brackets, honest rounding and the three beats at market scale. Every amount there is one of these seven chapters' amounts, wearing new clothes.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "2³ = 2 × 2 × 2 = 8 (three copies of 2). 2⁴ = 2 × 2 × 2 × 2 = 16 (four copies — the doubling chain 2, 4, 8, 16). 5² = 5 × 5 = 25.",
        "10³ = 10 × 10 × 10 = 1,000 (three copies of 10 — three zeros). 10⁰ = 1 — zero copies, the ladder's ground floor: one unit, no rungs climbed.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "√36 = 6, checked: 6² = 36 ✓. √81 = 9, checked: 9² = 81 ✓. √100 = 10, checked: 10² = 100 ✓.",
        "The roots are the squares ladder read backwards — 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 reversed — and the squaring check is the root's own reverse-check, run every time.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "10⁴ = 10,000 (four zeros — ten thousand). 10⁶ = 1,000,000 (six zeros — a million). The exponent counts the zeros and the rungs climbed from 1.",
        "The addition law: 10² × 10³ = 10²⁺³ = 10⁵ = 100,000 — checked by value: 100 × 1,000 = 100,000 ✓. Two zeros plus three zeros, five zeros: the law is the ladder's arithmetic in one line.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "3 + 2² × 4 — first line expands the power: 3 + 4 × 4; the × lane: 3 + 16; the + lane: 19.",
        "(3 + 2)² × 4 — the bracket first: 5² × 4; expand: 25 × 4 = 100. The sentence on the difference: the bracket promoted the addition (3 + 2 = 5) ABOVE the square — so the same digits square the sum (25) instead of the single 2 (4), and the answers differ by 81. Lanes and brackets, not digits, decide.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The measurements: perimeter — the border walked — 2 × (2.5 + 2) = 9 m (plain units, piping's question). Area — the surface covered — 2.5 × 2 = 5 m² (squared units, fabric's question).",
        "The pieces: 5 m² needed from 4 m² squares — 5 ÷ 4 = 1.25 pieces, and the verb is must cover: buy 2 pieces (8 m², 3 m² spare).",
        "The price: 8 × 9.60 = 76.80 (signature: 'about 8 metres at about 10: about 80' ✓; form: 8 × 96 = 768, two places). The rounding sentence: '76.80 exact — two pieces, must cover.'",
      ],
    },
    {
      ref: "I3",
      answer: [
        "12,500 g → kg: kilograms are bigger, the number shrinks — three rungs up, ÷ 1,000: 12.5 kg ✓ (a sack, not a truck).",
        "2.5 m → cm: centimetres are smaller, the number grows — two rungs down, × 100: 250 cm ✓. 0.75 l → ml: millilitres smaller — three rungs down, × 1,000: 750 ml ✓.",
        "Each conversion: the signature sentence BEFORE the shift, the rung count named with the move, the landing compared. The ladder, driven three times.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The width: √1.44 = 1.2 — the side of the square whose area is 1.44. Checked by squaring: 1.2² = 1.44 ✓ (the reverse-check run on the root).",
        "The banner roll: 1.2 m wide against a 1.2 m table — an exact fit; equal lengths, nothing to round.",
        "The perimeter of the square top: 4 × 1.2 = 4.8 m — the border walked, plain units (and the pair complete: 1.44 m² covered, 4.8 m walked, the two measurements and their two units for one table).",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The conversion, three beats: estimate — 'twelve and a half thousand grams: about twelve or thirteen kilos' (written ≈ 12-13 kg). Compute — ÷ 1,000: 12.5 kg. Compare — 'close; and the signature holds: bigger unit, smaller number' ✓.",
        "The flour's cost: 12.5 × 2.85 — form: 125 × 285 = 35,625, three places: 35.625 → at the final line: 35.63, rounded UP (the penny; the third decimal was a 5 — halfway, by agreement). Sentence: '35.63, rounded up at the final line only.'",
        "The order: 12.5 kg needed from 5 kg sacks — 12.5 ÷ 5 = 2.5 sacks, and sacks are whole, must cover: order 3 (15 kg, 2.5 kg spare). The price: 15 × 2.85 = 42.75 (signature: 'about 15 kilos at about 3: about 45' ✓). The closing sentence: 'order 3 sacks — 15 kg, must cover — 42.75 exact.' Conversion, decimal ×, the cover direction, the rounding receipts: the module's last four tools, one order form.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The toolkit, seven lines: PLACES (Ch 1) — ten digits, position, the ladder. OPERATIONS (Ch 2) — four verbs, columns, honest remainders. ORDER (Ch 3) — the lanes and the brackets, stories to symbols. BOTH WAYS (Ch 4) — the street below zero, walks and flips. PARTS (Ch 5) — fractions: draw, re-cut, count. THE MONEY COSTUME (Ch 6) — the point anchored, honest rounding with directions. SHORTHAND AND MEASUREMENT (Ch 7) — powers, roots, areas, the three beats, the conversions.",
        "One problem, four tools — the flour order: the LADDER converts (12,500 g = 12.5 kg — Ch 1's ladder, Ch 6's shift, Ch 7's rungs); DECIMAL × prices (12.5 × 2.85 = 35.625 — Ch 6's form and signature); the COVER DIRECTION orders (2.5 sacks computed, 3 bought — Ch 2's remainder discipline, Ch 6's floor); the ROUNDING SENTENCE receipts every line ('35.63, up at the final line'; '3 sacks, must cover' — Ch 6's receipts). One order form, four chapters, one rhythm.",
        "The sentence, and the module's arc closed: ten symbols, one rule, every amount — read (families and places), computed (verbs and lanes), estimated (the three beats), converted (the ladder in unit costume), and rounded with its direction (the receipt). Chapter 1 promised ten symbols and one rule; the module delivered every amount the market meets, and the next module's percentages and ratios are these same tools in hundredths-and-comparison costume — the toolkit travels whole.",
      ],
    },
  ],

};
