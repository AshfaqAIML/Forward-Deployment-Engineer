// Course 2 (fm) — Module 1 Chapter 7 content, part A: meta, objectives,
// familiar example, Lesson 1 (powers as repeated multiplication; the
// indices lane of BIDMAS; powers of ten).
// Arithmetic in scripts/fm_m1_math_check.py (powers, roots, areas, conversions).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "Powers, Roots, Rounding and Units",
    coverTitle: "Powers, Roots, Rounding and Units",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 7 of 7 (the module's capstone)",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-6 — the ladder named, the estimates formalised, the conversions run",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 7: Powers, roots, rounding and units · FDE Academy",
    intro: {
      para: "The module closes with its three finishing tools. POWERS: the indices lane of BIDMAS, finally met — 10³ as 10 × 10 × 10, the shorthand for repeated multiplication that writes a thousand as 10³ and a file's thousand bytes as a thousand, honestly. ROOTS: the reverse — the square root as the side of the square whose area you know, the number that was squared to get here. ROUNDING AND UNITS: the estimate-first discipline formalised into a three-beat method, and the ten-times ladder applied to the metric world — metres, litres, grams, and the currency conversions the stall actually runs.",
      para2: "Amara's stall supplies every number: the awning's square metres (2.5 m × 2 m = 5 square metres of fabric, an area as a product — the square in 'square root' made physical), the delivery run's kilometres, the flour's kilograms against the sack's grams (1,000 g = 1 kg — three rungs of the ladder, Chapter 6's point-shift in a unit's costume), and the market's travellers changing pounds to euros before the border run. Every conversion is the ladder; every estimate is the three beats; every power is a shorthand the world's numbers desperately need.",
      para3: "Three lessons carry the chapter. Lesson 1 meets the powers: the notation, the squares and cubes with their pictures, and the powers of ten as Chapter 1's ladder named at last (10, 100, 1,000 = 10¹, 10², 10³). Lesson 2 meets the roots and the areas: the square root as the reverse question, the side from the area, and the perimeter-and-area pair that measures the stall's world. Lesson 3 formalises the estimate-first discipline and runs the unit conversions — metric prefixes as ladder rungs, currency as conversion by multiply — closing the module with every tool assembled.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of shorthand and measurement — power, exponent, square root, square units, metric prefix, conversion factor — is the language of every file size, floor plan, recipe scale and exchange rate the working world prints.",
    workedIntro: "The worked examples run the stall's geometry and the market's conversions: the awning's fabric (an area, then a cost), the square table whose area is known but whose side is asked (the root), and the flour order converted from grams to kilograms and priced — each estimated first, computed second, verified by a second route.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Read a power aloud: 10³ as 'ten to the power three' — and expand it as repeated multiplication: 10 × 10 × 10 = 1,000.",
    "Compute squares and cubes of small numbers: 7² = 49, 2³ = 8 — and say what the exponent counts (the copies of the base).",
    "Place powers in the BIDMAS order: indices resolve after brackets, before × and ÷.",
    "Name the powers of ten as the ladder: 10¹ = 10, 10² = 100, 10³ = 1,000 — each a rung, each a zero.",
    "Take a square root as the reverse of squaring: √49 = 7 ('the side of the square whose area is 49').",
    "Compute areas of rectangles (length × width) and know square units (m², cm²) — why area units are squared.",
    "Estimate before computing as a formal three-beat method: estimate, compute, compare — with the comparison spoken.",
    "Convert metric units by the ladder: grams ↔ kilograms, metres ↔ centimetres, litres ↔ millilitres — × or ÷ by 1,000, 100, 10.",
    "Convert currencies by multiplication at a rate, and check the direction by the size signature.",
    "Round the answer with its direction stated (cover, fair, nearest) — the module's closing discipline.",
  ],

  familiar: {
    paras: [
      "The stall's awning needs replacing before the winter storms. The frame measures 2.5 metres by 2 metres, and the fabric sells by the square metre. The area is 2.5 × 2 = 5 square metres — five units of 'metre-times-metre,' written m² — and the shop's order form asks for exactly that: 5 m². The little raised 2 is the chapter's first citizen: a SQUARE unit is a length times a length, and the raised 2 says so in shorthand. When the shop says the fabric comes in square pieces of 4 m² each (2 m × 2 m), the side of that square is √4 = 2 — 'the square root of four is two' — and the order needs 5 ÷ 4 = 1.25 squares... but fabric, like bags, is bought whole: 2 squares (must cover), with 3 m² spare.",
      "The flour arrives in sacks labelled 12,500 g, and the recipe book speaks in kilograms. The conversion is the ladder: 1,000 grams make one kilogram, so 12,500 g = 12.5 kg — the digits stand still and the point slides three places (Chapter 6's point-shift, wearing a unit's costume). The market's travellers do the same with money: the rate board says 1.17 euros per pound, and the 200-pound float becomes 200 × 1.17 = 234 euros — a multiplication at a rate, checked by the size signature ('euros are worth a bit less, so there should be a bit MORE of them' ✓).",
      "And the powers of ten close the circle that Chapter 1 opened. The ladder's rungs — 1, 10, 100, 1,000 — have names at last: 10⁰, 10¹, 10², 10³, 'ten to the power zero, one, two, three.' The exponent COUNTS the zeros (10³ has three of them) — and the same shorthand writes the machine's world (Course 1's bytes: a thousand bytes, a thousand thousand), the science world (a metre has 100 centimetres — 10²), and the big numbers the module has been writing all along. The notation is the module's last gift: a way to write the ladder's every rung with two symbols and a small number.",
    ],
    transition: "We begin with the shorthand itself: the tower of a power, and the zeros it counts.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Powers: the shorthand for repeated multiplication",
      paras: [
        "This lesson meets the notation that compresses the ladder. You learn to read and expand powers (10³ = 10 × 10 × 10), compute squares and cubes with their pictures (the square of side 7 and the cube of edge 2), place indices in the BIDMAS lanes (Chapter 3's second level, finally occupied), and name the powers of ten as the ladder's rungs.",
      ],
      concepts: [
        {
          term: "The power notation — base, exponent, value",
          what: "A POWER writes repeated multiplication shortly: 10³ = 10 × 10 × 10 = 1,000. The big number below is the BASE (10 — the thing multiplied); the small raised number is the EXPONENT (3 — the COUNT of copies); the result is the VALUE (1,000). Read 10³ aloud as 'ten to the power three' (or 'ten cubed' when the exponent is 3, 'ten squared' when it is 2). The exponent counts COPIES OF THE BASE, not the multiplications' results: 2³ = 2 × 2 × 2 = 8 (three copies of 2), and 2⁴ = 2 × 2 × 2 × 2 = 16 (four copies). The exponent 1 is plain: 10¹ = 10. The exponent 0 is the quiet convention: 10⁰ = 1 — any base to the power zero is one (the ladder's ground floor: one unit, no rungs climbed).",
          why: "Because repeated multiplication is everywhere the numbers get big or small, and writing it out is hopeless: a file's thousand thousand bytes is 10³ × 10³ = 10⁶, six copies of 10 — but written in full it is a multiplication sentence a line long, and a scientist's 'ten to the twenty-third' would be a line of twenty-three tens. The shorthand is compression, exactly like the digit-position system of Chapter 1 (a symbol that COUNTS copies instead of writing them) — and the exponent-counting rule (2³ is three copies, not 'two times three' = 6!) is the beginner's one trap, dissolved by expanding the power once, out loud, every time it is met.",
          how: "Expand and compute five powers aloud, copies counted: 10³ = 10 × 10 × 10 = 1,000 ('three copies of ten'). 2³ = 2 × 2 × 2 = 8. 2⁴ = 16 (four copies: 2, 4, 8, 16 — the doubling chain). 5² = 25 (two copies: 5 × 5). 10⁰ = 1 (zero copies: the ground floor, one unit). Then reverse: 'a thousand is which power of ten?' — count the zeros: three — 10³.",
          where: "File sizes and memory (Course 1's bytes: 2¹⁰ = 1,024, the kilobyte's famous near-thousand); areas and volumes (m², m³); the metric prefixes (kilo = 10³); scientific notation and every large number in data work.",
          connects: "Chapter 1's ladder, named (each rung a power of ten); Chapter 3's indices lane, now occupied; Chapter 6's point-shifts are × 10¹, 10², 10³ — the exponent counts the rungs travelled; Course 1's binary (2, 4, 8, 16) is the powers of two, the machine's ladder.",
        },
        {
          term: "Squares and cubes — the pictures behind the names",
          what: "The SQUARE of a number is the number times itself: 7² = 7 × 7 = 49 — and the picture is literal: a square of side 7 has area 49 (seven rows of seven unit squares). The CUBE multiplies three copies: 2³ = 2 × 2 × 2 = 8 — a cube of edge 2 holds 8 unit cubes (two layers of two-by-two). The names are geometry: squaring makes square units (m², cm² — length times length), cubing makes cubic units (m³ — length times length times length, the volume box). The small ones to know at sight: 1² = 1, 2² = 4, 3² = 9, 4² = 16, 5² = 25, 6² = 36, 7² = 49, 8² = 64, 9² = 81, 10² = 100 — the squares up to ten, the multiplication table's diagonal.",
          why: "Because area and volume are the every-world's squares and cubes: floor space (a 4 m × 4 m room is 16 m²), fabric by the square metre (the awning chapter's opening), storage volume (a 2 m × 2 m × 2 m chest holds 8 m³), and every paint tin's 'covers 10 m² per litre' claim. Knowing the squares to 10 at sight is the number sense that makes estimation instant ('about 7 m², since 7² = 49 and the room is near fifty') — and the square numbers are also the flip side of the roots (Lesson 2): √49 is easy exactly because 7² = 49 is known at sight. The geometry keeps the names honest: a square unit is not a typo, it is a shape.",
          how: "Build the square picture once: draw a 7 × 7 grid (or a 5 × 5), count the cells by rows — seven rows of seven, 49 — the picture of 7². Then the cube with blocks or a sketch: 2 × 2 × 2 — two layers of four, 8. Then recite the sight squares 1 to 10 (1, 4, 9, 16, 25, 36, 49, 64, 81, 100) twice — and spot-use one: 'the 4 × 4 room is 16 m²' (four rows of four).",
          where: "Floor plans, fabric, paint coverage, tiles (a 30 cm × 30 cm tile is 0.09 m²); box volumes and packaging; the diagonal of the multiplication table.",
          connects: "Lesson 2's roots are these squares reversed; the area computations of this chapter feed the unit costs (cost per m²) of the project module; the powers of two (2, 4, 8, 16, 32...) are the machine's world — Course 1's binary ladder, doubling at every rung.",
        },
        {
          term: "Indices in the lanes — where powers sit in BIDMAS",
          what: "Chapter 3's second level, occupied at last: INDICES resolve after brackets, before × and ÷. So 3 + 2² × 4: the square resolves first — 2² = 4; then the × lane: 4 × 4 = 16; then the +: 3 + 16 = 19. NOT 5² × 4 (adding before squaring — that would need brackets: (3 + 2)² × 4 = 25 × 4 = 100). And the nested case: 2³ × 10² = 8 × 100 = 800 — each power expanded to its value, then the × lane. The rule's sentence: 'expand the powers early; they are ingredients, not operations to schedule.'",
          why: "Because the indices lane was the one BIDMAS level Chapter 3 could only promise ('met fully in Chapter 7') — and now the promise is kept, the law complete: Brackets, Indices, Divide/Multiply, Add/Subtract, every level occupied and exercised. The lane's position (above ×, below brackets) reflects the tightness of binding: a power binds its base TIGHTER than multiplication does (2³ × 4 is (2 × 2 × 2) × 4, not 2 × 2 × (2 × 4)) — the exponent's copies are glued to their base before anything else touches them. The beginner's trap (computing 3 + 2² as 5² = 25) is the lane forgotten; the fix is the expansion habit: powers become values in the first rewrite.",
          how: "Walk three expressions, powers expanded in the first line: 3 + 2² × 4 → 3 + 4 × 4 → 3 + 16 → 19. (3 + 2)² × 4 → 5² × 4 → 25 × 4 → 100 — the bracket changes everything. 2³ × 10² → 8 × 100 → 800. Each staircase's first line is the expansion; the lanes after are Chapter 3's, already owned.",
          where: "Every formula with a power: areas (l × w with squared units), the compound interest shape of the business module, physics' distance formulas, the machine's byte arithmetic (2¹⁰ × 2¹⁰ = 2²⁰ — exponents ADD when powers of the same base multiply, a preview).",
          connects: "Chapter 3's lanes, completed; the exponent-addition preview (10³ × 10² = 10⁵: three zeros plus two zeros) is Stage 3's index laws, glimpsed; every later formula with a squared unit walks these lanes.",
        },
        {
          term: "Powers of ten — the ladder, named",
          what: "The ten-times ladder's rungs get their formal names: 10⁰ = 1, 10¹ = 10, 10² = 100, 10³ = 1,000, 10⁴ = 10,000, 10⁶ = 1,000,000 (a million). The pattern to see at once: the EXPONENT COUNTS THE ZEROS (10³ has three zeros) — and counts the rungs climbed from 1. The metric system's prefixes are these powers wearing names: kilo = 10³ (a kilometre is 10³ metres), centi = 10⁻²'s size family (a hundredth — met as ÷ 100), milli = a thousandth (÷ 10³). And the multiplication of powers of ten adds the exponents: 10² × 10³ = 10⁵ (100 × 1,000 = 100,000 — two zeros plus three zeros, five zeros), the ladder's arithmetic in one line.",
          why: "Because the powers of ten are the number system's own structure, seen from above: every position in Chapter 1's ladder was a power of ten, and now the rungs have names that science, data work and the machine all use ('megabyte' = 10⁶ bytes' worth, roughly; 'kilogram' = 10³ grams). The zero-counting rule makes big numbers instantly readable (10⁶: six zeros — a million) and instantly writable; and the exponent-addition (10² × 10³ = 10⁵) is the first index LAW — a preview of the algebra course, and the reason the machine's byte arithmetic works in tidy powers of two (2¹⁰ × 2¹⁰ = 2²⁰: the same law, base two).",
          how: "Name five rungs aloud, zeros counted: 10¹ = 10 (one zero); 10² = 100 (two); 10³ = 1,000 (three); 10⁴ = 10,000 (four); 10⁶ = 1,000,000 (six — the million). Then run the addition law twice: 10² × 10³ = 10⁵ (check by value: 100 × 1,000 = 100,000 ✓); 10³ × 10³ = 10⁶ (a thousand thousands is a million ✓). Then the metric naming: 'kilo means 10³ — a kilometre is a thousand metres; a kilogram is a thousand grams.'",
          where: "The metric system (kilo-, centi-, milli-); file sizes (kilo-, mega-, giga-); populations and budgets (a city's 10⁶ residents); scientific notation, the working world's big-number costume.",
          connects: "Chapter 1's ladder and Chapter 6's point-shifts, formally named; Lesson 3's metric conversions run on these rungs (kg = 10³ g); Course 1's storage units were the same prefixes in byte costume — the machine and the market share one ladder.",
        },
      ],
      figure: {
        file: "fm_m1_ch7_fig1_powers.png",
        caption: "Figure 7.1 — The power notation: 10³ expanded as 10 × 10 × 10 (base, exponent, value named); the square picture (a 7 × 7 grid, seven rows of seven = 49) and the cube (2 × 2 × 2 = 8, two layers of four); and the powers-of-ten ladder named — 10⁰ = 1 to 10⁶ = 1,000,000, the exponent counting the zeros and the rungs.",
        reading: [
          "Reading the picture: the top panel is the anatomy of a power — 10³ with base, exponent and value labelled, and the expansion written out: three copies of 10, multiplied. The caption beneath: 'the exponent counts the copies' (2³ = 8, not 6).",
          "Read the middle panels as the geometry behind the names: the 7 × 7 grid with its rows counted (seven sevens: 49 — the square of side 7) and the 2 × 2 × 2 cube drawn as two layers of four (8 — the cube of edge 2). Square units are squares; cubic units are boxes; the names are not decorations.",
          "Use the bottom ladder as the module's structure seen from above: 10⁰ to 10⁶ with zeros counted and rungs drawn — the same ladder Chapter 1 climbed position by position, now named rung by rung, with the metric prefixes (kilo = 10³) waiting for Lesson 3.",
        ],
      },
      exercise: {
        title: "Exercise — Expand, square, name",
        task: "Part one: expand and compute — 2³, 2⁴, 5², 10³, 10⁰ — copies counted aloud. Part two: walk the lanes — 3 + 2² × 4, and (3 + 2)² × 4 — showing the first-line expansions. Part three: name the rungs — 10⁴ and 10⁶ with zeros counted, and 10² × 10³ by the addition law, checked by value.",
        hint: "Expansions: 2 × 2 × 2 = 8; 2 × 2 × 2 × 2 = 16; 5 × 5 = 25; 10 × 10 × 10 = 1,000; 10⁰ = 1 (ground floor). Lanes: 3 + 4 × 4 = 19; 25 × 4 = 100. Rungs: 10⁴ = 10,000 (four zeros); 10⁶ = 1,000,000 (six — a million); 10² × 10³ = 10⁵ = 100,000.",
        solution: [
          "The expansions, copies counted: 2³ — three copies of 2: 2 × 2 × 2 = 8. 2⁴ — four copies: 16 (the doubling chain 2, 4, 8, 16). 5² — two copies: 25. 10³ — three copies of 10: 1,000. 10⁰ — zero copies, the ground floor: 1.",
          "The lanes: 3 + 2² × 4 → expand first: 3 + 4 × 4 → the × lane: 3 + 16 → 19. (3 + 2)² × 4 → the bracket first: 5² × 4 → expand: 25 × 4 → 100. The same digits, 19 vs 100 — the bracket promoted the addition above the square, and the lane order did the rest.",
          "The rungs: 10⁴ — four zeros — 10,000 (ten thousand). 10⁶ — six zeros — 1,000,000 (a million). The addition law: 10² × 10³ = 10²⁺³ = 10⁵ = 100,000 — checked by value: 100 × 1,000 = 100,000 ✓. Two zeros plus three zeros, five zeros: the law is the ladder's arithmetic.",
        ],
      },
    },
  ],

};
