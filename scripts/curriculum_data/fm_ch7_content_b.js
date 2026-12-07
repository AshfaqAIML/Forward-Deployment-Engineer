// Course 2 (fm) — Module 1 Chapter 7 content, part B: Lesson 2
// (square roots; areas and perimeters; square units)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Roots and areas: the reverse question, and the measurement of flat things",
      paras: [
        "The powers are owned; this lesson reverses them and applies them. The square root asks the reverse question ('the area is 49 — what is the side?'); the rectangle's area (length × width) and perimeter (the walk around) measure the stall's flat world; and the square units (m², cm²) get their honest explanation — why area's units are squared, and what a square metre actually is.",
      ],
      concepts: [
        {
          term: "The square root — the side from the area",
          what: "The SQUARE ROOT of a number is the value that, squared, gives it: √49 = 7, because 7² = 49. The symbol √ is 'the square root of'; the question it asks is geometric — 'the square's AREA is 49; how long is its SIDE?' — and the answer is the root. Roots are squaring's reverse, exactly as division is multiplication's: square a number (7 → 49), and the root takes you back (49 → 7). The sight roots (the squares-to-ten list reversed): √1 = 1, √4 = 2, √9 = 3, √16 = 4, √25 = 5, √36 = 6, √49 = 7, √64 = 8, √81 = 9, √100 = 10. Numbers between the perfect squares have roots between the sight roots: √50 is just over 7 (since 49 < 50 < 64) — estimation's territory, the three beats guarding it.",
          why: "Because the reverse question is the practical one as often as the forward: the fabric piece's area is known (4 m²) and the side is asked (2 m); the rug covers 9 m² and the room's square width is √9 = 3 m; and later mathematics meets roots everywhere (the diagonal of a room, the distance of the graphs course, the 'root-mean-square' of data work). The sight-roots list (the squares reversed) makes the common cases instant, and the between-the-squares estimation (√50 just over 7) extends the tool to every number — the same estimate-compute-compare discipline, now on the reverse operation. And the division-multiplication analogy teaches the check: root the answer back (square it) and the original must return.",
          how: "Read five roots from the sight list: √36 = 6 ('the square of area 36 has side 6 — because 6² = 36'); √81 = 9; √100 = 10. Then estimate two betweeners: √50 — 'between √49 = 7 and √64 = 8, just over 7' (7.07, and the chapter does not need more precision than 'just over 7'); √20 — 'between 4 (√16) and 5 (√25), nearer 4.5' (4.47 — the estimate 'about 4 and a half' is honest work). Check each by squaring the answer.",
          where: "Areas to sides (fabric, rugs, floor tile); the Pythagorean distances of later courses; data work's standard measures; every 'what was squared to get this?' question.",
          connects: "Lesson 1's squares, reversed (the sight list read backwards); the reverse-check habit (Chapter 2) meets its new operation: square the root, and the area returns; the graphs course's distances are roots of sums — the tool generalises.",
        },
        {
          term: "Area of a rectangle — length × width, in square units",
          what: "The AREA of a rectangle is length × width: the awning's 2.5 m × 2 m = 5 m² — five square metres. The picture: cover the surface with metre-squares — two rows of two-and-a-half — the count of unit squares IS the area, and the multiplication is the count's shortcut (2.5 rows... draw it: 2 columns of 2.5, or 2.5 columns of 2 — five unit squares either way, with halves paired). The UNITS are squared because the unit-square is a length-times-length: m² is 'metre times metre,' the square metre — a REAL square, one metre on a side, the area's building block. A square is a rectangle with equal sides: its area is side × side = side² — the square of the side, the notation's geometry again.",
          why: "Because area is the every-world's most-used product: floors, fabric, walls, paint coverage, land — and the square-unit understanding (m² is a thing you can point at — a square tile one metre by one metre) prevents the classic confusions: adding lengths to get area (5 m + 2 m = 7 m is a LENGTH — it cannot be an area), or '5 metres squared' read as 5 × 5 m (twenty-five square metres — a different area than 5 m²!). The unit discipline (areas in squared units, lengths in plain units) is the same unit discipline as Chapter 5's fractions: like units join; lengths join lengths (the perimeter), areas join areas (the tiling) — and never the twain.",
          how: "Compute three areas, units squared and said: the awning — 2.5 × 2 = 5 m² ('five square metres: five metre-tiles' worth'). The 4 × 4 room — 16 m² (four rows of four — and the sight square 4² = 16 agreeing). The counter top — 2 m × 0.5 m = 1 m² (a square metre, long and thin — the shape varies, the unit does not). Then the unit sentence: 'areas are measured in square units — m², cm² — because the unit is a square, and the count of squares is the area.'",
          where: "Floors and fabric; paint and tile coverage (a tin covering 10 m²); land and rent per square metre; screens (the pixel grid — Course 1's resolutions were areas: 1920 × 1080).",
          connects: "Lesson 1's squares, applied (the square room's area IS side²); the perimeter (next concept) is the length family, area the squared family — the unit discipline keeps them apart; the project module's budgets price by the square metre.",
        },
        {
          term: "Perimeter — the walk around, in plain units",
          what: "The PERIMETER is the distance around a shape — the border's length, in PLAIN units (m, cm — no squares). The rectangle's perimeter: walk all four sides — 2 × (length + width): the awning's frame is 2 × (2.5 + 2) = 2 × 4.5 = 9 m of piping. The square's perimeter: four sides — 4 × side (a 2 m square's border is 8 m). The pair's discipline: perimeter joins LENGTHS (the border walked), area counts SQUARES (the surface covered) — the awning needs 9 m of frame-piping (a length) and 5 m² of fabric (an area), and the two numbers answer different questions with different units. A quick sense-check pair: the 4 × 4 room has perimeter 16 m and area 16 m² — the same NUMBER, different units, by coincidence; the 5 × 3 room has perimeter 16 m and area 15 m² — the coincidence gone, the distinction real.",
          why: "Because perimeter-area confusion is the measurement chapter's classic error, and it is a UNIT error: the beginner computes 'the room is 4 + 4 + 4 + 4 = 16' for both questions, or multiplies for the border ('the border is 4 × 4 = 16 m of skirting') — mixing the length family with the squared family. The walk-around picture (perimeter: trace the border, pace by pace) against the tiling picture (area: cover the surface, tile by tile) separates them physically; the units separate them symbolically (m vs m²); and the sentence 'walked or covered?' asks the story which one it wants. Real stakes: the skirting board bought by the metre for an area-computed length is 4× too long; the paint bought by area for a perimeter is hopeless.",
          how: "Compute both measurements for two shapes, units said each time: the awning — perimeter 2 × (2.5 + 2) = 9 m ('nine metres of piping — walked'); area 2.5 × 2 = 5 m² ('five square metres of fabric — covered'). The 5 × 3 room — perimeter 2 × (5 + 3) = 16 m; area 5 × 3 = 15 m². Then the story questions: 'how much skirting?' (perimeter — walked); 'how much carpet?' (area — covered); 'how much fence?' (perimeter); 'how much grass seed?' (area).",
          where: "Fences, frames, skirting, piping, borders (perimeter); floors, fabric, paint, seed, rent (area); maps and plans of every kind.",
          connects: "Chapter 2's operations choosing by story (walked vs covered — the cue-reading of the module, at measurement scale); the unit discipline of Chapters 5-6; the geometry of later courses builds both measures into every shape it meets.",
        },
      ],
      figure: {
        file: "fm_m1_ch7_fig2_roots.png",
        caption: "Figure 7.2 — Roots and areas: the square root as the reverse question (√49 = 7 — the square of area 49 with its side revealed; the sight-roots ladder √1 to √100); the awning drawn twice — perimeter walked (2 × (2.5 + 2) = 9 m of piping, plain units) and area covered (2.5 × 2 = 5 m², the metre-squares drawn, squared units); and the 4 × 4 room's coincidence (16 m vs 16 m²) marked.",
        reading: [
          "Reading the picture: the left panel is the root as geometry — a square of area 49 with the side (7) emerging, and the sight-roots list as a ladder beside it (√1 = 1 up to √100 = 10). The between-the-squares arrow marks √50 'just over 7' — the estimation territory.",
          "Read the right panel as the awning's two questions: the border traced with a walking arrow (perimeter 9 m — plain units, lengths joined) and the surface tiled with metre-squares (area 5 m² — squared units, squares counted). The two pictures, side by side, ARE the distinction: walked or covered.",
          "Use the bottom note as the coincidence that teaches: the 4 × 4 room has perimeter 16 m and area 16 m² — the same number, different units, by accident of the shape; the 5 × 3 room (16 m, 15 m²) shows the distinction the moment the shape changes. Trust the units, not the coincidence.",
        ],
      },
      exercise: {
        title: "Exercise — Reverse and measure",
        task: "Part one: the sight roots — √36, √81, √100 — each checked by squaring; then estimate √50 and √20 between sight roots. Part two: the awning — perimeter and area, units said; then the 5 × 3 room the same way. Part three: the story questions — 'how much fence for a 6 m × 4 m plot?' and 'how much turf for it?' — operation chosen by the walked-or-covered cue.",
        hint: "Roots: 6, 9, 10; √50 just over 7 (between 49 and 64); √20 near 4.5 (between 16 and 25). Awning: 9 m and 5 m². Room: 2 × (5+3) = 16 m; 15 m². Fence: perimeter 2 × (6+4) = 20 m (walked); turf: 6 × 4 = 24 m² (covered).",
        solution: [
          "The roots, checked: √36 = 6 (6² = 36 ✓); √81 = 9 (81 ✓); √100 = 10 (100 ✓). The betweeners: √50 — '49 < 50 < 64, so between 7 and 8, and 50 is one past 49: just over 7' (√50 ≈ 7.07). √20 — '16 < 20 < 25, so between 4 and 5, nearer the middle: about 4.5' (√20 ≈ 4.47 — 'about four and a half' is honest estimation).",
          "The awning: perimeter — 2 × (2.5 + 2) = 2 × 4.5 = 9 m of piping, PLAIN units (the border walked). Area — 2.5 × 2 = 5 m² of fabric, SQUARED units (the surface covered, five metre-tiles' worth). The 5 × 3 room: perimeter 2 × (5 + 3) = 16 m; area 5 × 3 = 15 m² — walked 16, covered 15, the distinction alive.",
          "The story questions: fence — the border walked: perimeter = 2 × (6 + 4) = 2 × 10 = 20 m of fencing. Turf — the surface covered: area = 6 × 4 = 24 m² of turf. The cue words chose the operations before any arithmetic: fence/border → walked → perimeter; turf/cover → covered → area.",
        ],
      },
    },
  ],

  terminology: [
    ["Power", "Repeated multiplication written shortly: 10³ = 10 × 10 × 10. The base (10) is multiplied; the exponent (3) counts the copies."],
    ["Base", "The big number below: the thing being multiplied by itself."],
    ["Exponent (index)", "The small raised number: how many copies of the base are multiplied. 2⁴: four copies of 2 — 16."],
    ["Squared", "To the power 2: 7² = 49 — and the geometry: a square of side 7 has area 49."],
    ["Cubed", "To the power 3: 2³ = 8 — the geometry: a cube of edge 2 holds 8 unit cubes."],
    ["Powers of ten", "The ladder's rungs named: 10⁰ = 1, 10¹ = 10, 10² = 100, 10³ = 1,000 — the exponent counts the zeros."],
    ["Zero exponent", "The convention: any base to the power 0 is 1 (10⁰ = 1) — the ladder's ground floor."],
    ["Exponent addition", "Powers of the same base multiply by adding exponents: 10² × 10³ = 10⁵ (two zeros plus three zeros)."],
    ["Square root", "The reverse of squaring: √49 = 7 — 'the side of the square whose area is 49.' Checked by squaring the answer."],
    ["Perfect square", "A number that is some whole number squared: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 — the sight list."],
    ["Area", "The surface covered, in SQUARE units: rectangle = length × width — 2.5 × 2 = 5 m²."],
    ["Square metre (m²)", "The area's building block: a real square, one metre by one metre — 'metre times metre.'"],
    ["Perimeter", "The border walked, in PLAIN units: rectangle = 2 × (length + width) — the awning's 9 m of piping."],
    ["Walked or covered", "The story cue that chooses the measurement: borders, fences, frames → perimeter (walked); floors, fabric, paint → area (covered)."],
    ["Estimate, compute, compare", "The three-beat method, formalised: round first, compute exactly, compare aloud — 'near 80, exact 87, accept.'"],
    ["Conversion factor", "The multiplier that changes units: 1,000 g per kg; 1.17 euros per pound — the ladder or the rate, applied by × or ÷."],
    ["Metric prefix", "The ladder's names: kilo = 10³ (a thousand), centi = a hundredth, milli = a thousandth."],
    ["Size signature", "The direction check on conversions: bigger units mean fewer of them (12.5 kg, not 12,500 kg); weaker currency means more of it (234 euros, not 171)."],
  ],

};
