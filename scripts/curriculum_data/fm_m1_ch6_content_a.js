// Course 2 (fm) — Module 1 Chapter 6 content, part A: meta, objectives,
// familiar example, Lesson 1 (the line completed: all systems placed;
// reading the line; the comparison symbols).
// Arithmetic in scripts/fm_m1_math_check.py (comparisons, orderings).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "Number Lines and Comparing Numbers",
    coverTitle: "Number Lines and Comparing Numbers",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 6 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 5's completed line — now the line's own language: symbols, orderings, intervals",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 6: Number lines and comparing numbers · FDE Academy",
    intro: {
      para: "The line is complete; this chapter teaches its LANGUAGE. The number line — sketched in Chapter 1, grown through every chapter since — gets its full treatment: all five systems placed on it (the naturals' rungs, zero's origin, the integers' mirror, the rationals' crowd, the irrationals among them), the comparison symbols written properly (<, >, = — the shorthand every page of mathematics uses), and the ordering craft mastered across all families (mixed lists sorted; the digit-instinct's traps defused below zero and among fractions). The chapter's quiet thesis: the line is not a picture OF the number system — it IS the number system, and reading it fluently is reading mathematics itself.",
      para2: "The comparison craft runs the full spread. Integers below zero (−3 vs −7: position, not digits — Chapter 3's lesson, systematised). Fractions by the marks (2/3 vs 3/4 at the twelfths — Chapter 4's craft, formalised). Decimals by place (0.85 vs 0.8 — the tenths decide). Mixed lists across families (−2, 3/4, 0.6, −1.5, π, 2 — one line, one ordering). And the symbols: 'less than' written <, 'greater than' written >, the equal's quiet =, with the reading-discipline that makes them unambiguous ('the small point eats the small number' — or the course's preferred form: the statement read aloud in full, every time, until the symbols speak).",
      para3: "Three lessons carry the chapter. Lesson 1 completes the line: all systems placed, the line read as a map (positions, distances, directions), and the comparison symbols met formally. Lesson 2 runs the comparisons across every family — integers, fractions, decimals, mixed — with the roads that never fail (position, common costumes, the benchmark numbers 0 and 1 and 1/2 as anchors). Lesson 3 extends to intervals and ranges: between-ness (which numbers lie between 1 and 2?), the range of a set (max minus min — a spread's size), and the line's working uses — thermometers, rulers, timelines, the dashboards of the working world, all of them number lines in uniform.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of order — less than, greater than, interval, range, ascending, descending, benchmark — is the language every inequality, every sort and every comparison in the course and the working world is written in.",
    workedIntro: "The worked examples run the stall's ordering week: the price list sorted and compared in symbols; the week's temperatures read as a line-story (min, max, range); and the suppliers' delivery windows as intervals — between-ness made commercial.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Draw the complete number line: origin at 0, integers as evenly spaced marks both ways, rationals and irrationals between them, arrows of endlessness both directions.",
    "Place any number on the line to reasonable accuracy: −√2 (about −1.41), 7/3 (about 2.33), 0.85, π (about 3.14).",
    "Read the comparison symbols fluently: < (less than), > (greater than), = (equal) — each statement read aloud in full.",
    "Write comparisons in symbols: −3 < −1; 0.75 = 3/4; π > 3 — the line's verdicts, recorded.",
    "Compare integers by position, never digits: −3 > −7 (rightward is more; the digit-instinct inverts below zero).",
    "Compare fractions by the roads that never fail: same bottom (count marks); common subdivision (meet at shared denominators); decimal costumes; benchmarks (0, 1/2, 1).",
    "Compare decimals place by place: 0.85 > 0.8 (the hundredths break the tie); 2.5 vs 2.45 (the tenths decide first).",
    "Order mixed lists across families: −2, 3/4, 0.6, −1.5, π, 2 → −2 < −1.5 < 0.6 < 3/4 < 2 < π.",
    "State between-ness: which numbers lie between 1 and 2 (7/3? no — 2.33 is past 2... the honest check: 1 < n < 2 read as a double comparison).",
    "Compute a set's RANGE: the maximum minus the minimum — the spread's size (temperatures −2 to 11: range 13).",
    "Read the working world's lines: thermometers, rulers, timelines, gauges and dashboards — number lines in uniform, read fluently.",
  ],

  familiar: {
    paras: [
      "The price-list revision. Amara uncaps the marker and draws a line across the stockroom wall — a real one, two metres long, 0 in the middle, integers marching both ways — and hands Ben the week's price list: 0.85, 2.50, 1.75, 0.60, 3.20, 1.10. 'Place them,' she says. Ben works the line: 0.60 and 0.85 between 0 and 1; 1.10 and 1.75 between 1 and 2; 2.50 between 2 and 3; 3.20 between 3 and 4 — and when they are all up, the list has become a MAP: the cheap end left, the dear end right, the whole week's pricing visible as positions. 'Now read the line,' Amara says, and Ben reads it the way this chapter will teach: '0.60 is less than 0.85; 2.50 is greater than 1.75; 3.20 is the greatest' — the comparisons falling out of the picture like fruit from a shaken tree.",
      "Then the symbols, properly. 'Say it shorter,' Amara challenges — and writes beneath the line's verdicts: 0.60 < 0.85, 2.50 > 1.75, and the full ordering 0.60 < 0.85 < 1.10 < 1.75 < 2.50 < 3.20, each symbol a mouth pointed at the smaller number ('the point eats the little one' — the mnemonic the chapter will use once, then retire in favour of full reading aloud). The symbols are shorthand, and shorthand is what writing is FOR: the stock card that says 'prices ascending' in words becomes a single chain in symbols, checkable at a glance, and every mathematics book the learner will ever open writes its comparisons this way. The chapter's discipline: read every symbol-statement aloud in full, every time, until the symbols speak on their own.",
      "And the line's working week. The thermometer at the stall reads −2 at dawn and 11 by noon — the day's temperatures as a stretch on the line, min at −2, max at 11, the RANGE (the spread's size: 11 − (−2) = 13 degrees — the subtraction previewed honestly, arriving in Module 2) telling the day's story in one number. The delivery window — 'between 8 and 12' — is an interval, the line's between-ness in commercial dress. The measuring tape is a number line; the timeline of the trading day is a number line; the fuel gauge is a number line on its side. The chapter's quiet revelation: the world is full of number lines in uniform, and the reader of lines is the reader of instruments, schedules, gauges and markets.",
    ],
    transition: "We begin with the completed line itself: every system placed, and the line read as the map it is.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The completed line: every system placed, the symbols written",
      paras: [
        "This chapter draws the line complete. Every system of the module takes its place: the naturals' rungs climbing right, zero at the origin, the integers mirrored left, the rationals crowding between every pair of marks, the irrationals among them (√2 near 1.41, π near 3.14 — the famous points flagged). The line is read as a MAP — positions, directions, distances — and the comparison symbols (<, >, =) are met formally: the shorthand of order, read aloud in full until fluent.",
      ],
      concepts: [
        {
          term: "The completed line — all five systems, one picture",
          what: "The number line, drawn complete: a horizontal line; 0 at the origin; the integers as evenly spaced marks, 1, 2, 3... rightward and −1, −2, −3... leftward; arrows at both ends (endlessness both ways — no floor, no ceiling, the reals' completeness behind them). Between the integer marks: the rationals' crowd (halves at midpoints, thirds, quarters, tenths — every subdivision marks its points) and the irrationals among them (√2 flagged near 1.414, π near 3.14159 — famous points, unmarkable by any subdivision, drawn as labelled dots). The line as MAP: every position a number, every number a position; leftward = less, rightward = more; the distance between points = the difference's size.",
          why: "Because this picture is the course's master-diagram — every later chapter draws it, assumes it, or extends it (the operations as motions on it, the algebra's solutions as points on it, the statistics' distributions as crowds on it) — and the learner who can DRAW it complete, all systems placed, owns the whole module in one sketch. The drawing also consolidates what each chapter built: the naturals' ladder (Ch 1), the origin (Ch 2), the mirror (Ch 3), the crowd and the famous un-markables (Ch 4-5) — revision as architecture, the five rings drawn as one line.",
          where: "Every diagram in every later chapter; rulers, thermometers, timelines, gauges (the line in uniform); the mental map for every comparison and every placement.",
          connects: "Chapters 1-5, assembled into one picture; Lesson 2's comparisons (the line decides them); Chapter 7's big numbers (far rightward, in compact costume); the algebra's number-line solutions.",
          how: "Draw the line once, fully: 0 at centre; integers both ways to ±6; halves marked lightly between; 1/3 and 2/3 placed; √2 and π flagged with labels; arrows at both ends. Then read the map aloud in both directions from 3: 'rightward: 4, 5, 6, ... (more, endlessly); leftward: 2, 1, 0, −1, ... (less, endlessly)' — and place three numbers of your own on it, positions spoken.",
        },
        {
          term: "The comparison symbols — <, >, =, read aloud",
          what: "The symbols of order: < means 'is less than' (3 < 5: three is less than five — the OPEN POINT faces the smaller number); > means 'is greater than' (5 > 3); = means 'equals' (the same value, two costumes: 0.75 = 3/4). The reading discipline, this chapter's law: EVERY SYMBOL-STATEMENT READ ALOUD IN FULL — 'minus three is less than minus one' for −3 < −1 — until the symbols speak unaided. The mnemonic, used once: 'the point eats the smaller number' — then retired, because full reading is safer than tricks. The chain-writing: orderings written as symbol-strings, left to right, ascending — 0.60 < 0.85 < 1.10 < 1.75 — each symbol a verdict, the whole string a sorted list.",
          why: "Because the symbols are mathematics' working shorthand — every book, every board, every report writes its comparisons this way, and the learner who hesitates at '<' hesitates at every page that follows. The read-aloud discipline is not babyish; it is the fluency-builder that makes the symbols AUTOMATIC (the way ' sounding-out' retires once reading works), and it prevents the classic symbol-reversal error ('5 < 3' written when '5 > 3' was meant — the mouth pointed the wrong way) by keeping the MEANING attached to the MARK until the attachment is unbreakable.",
          where: "Every comparison ever written; orderings in every report and sort; the inequalities of algebra (the same symbols, wearing letters); the interval notation ahead.",
          connects: "The line's verdicts (rightward = more), now written; Lesson 2's comparison roads (their conclusions recorded in symbols); the algebra's inequalities (this notation, extended).",
          how: "Write six verdicts in symbols, each read aloud: 3 < 5 ('three is less than five'); −3 < −1 ('minus three is less than minus one — rightward'); 0.75 = 3/4 ('equals: two costumes, one value'); π > 3 ('pi is greater than three — just past 3.14... the honest read: π ≈ 3.14, and 3.14 > 3, so π > 3'); 1/2 > 1/3 ('halves beat thirds at the same top: bigger pieces'); −7 < −2 ('deeper is less — the frost rule'). Six marks, six sentences, the symbols speaking.",
        },
        {
          term: "Reading the line as a map — position, direction, distance",
          what: "The line read with a map's three questions. POSITION: where is it? (4 is four right of 0; −2.5 two and a half left; 7/3 just past 2). DIRECTION: which way relative to another? (4 is right of 1: greater; −2 is left of −1: less — the comparison rule in map form). DISTANCE: how far apart? (4 to 7: three units — the gap's size; −2 to 3: five units — the crossing span; the distance is always a size, never negative: distance is 'how far', not 'which way'). The three questions together are the line's GRAMMAR — and every comparison, every interval and every range (Lesson 3) is one of them in work clothes.",
          why: "Because map-reading is the skill that makes the line a TOOL rather than a decoration: position locates, direction compares, distance measures — and every later use of the line is one of the three (the operations: motions with directions and distances; the algebra: positions found; the statistics: spreads measured). The distance-always-positive point matters especially: the gap from −2 to 3 is five (the crossing span: two down to zero, three up), never '−5' — distance is the map's 'how far', and the sign belongs to direction, not to the measuring tape.",
          where: "Every placement and comparison; thermometer and gauge reading (position); direction of change (which way); journey and spread measuring (distance — ranges, spans, gaps).",
          connects: "Chapter 3's walks (direction and distance, formalised); Lesson 2's comparisons (the direction-question, systematised); Lesson 3's ranges (the distance-question, computed).",
          how: "Read three pairs as a map, all three questions each: 2 and 6 (positions: two right, six right; direction: 6 right of 2 — greater; distance: 4 units); −3 and 1 (three left, one right; 1 is right of −3; distance: 4 units — three to the origin, one beyond); −4 and −1.5 (both left; −1.5 is right of −4 — less deep, greater; distance: 2.5 units). Three pairs, nine answers: the grammar working.",
        },
      ],
      figure: {
        file: "fm_m1_ch6_fig1_line.png",
        caption: "Figure 1.16 — The completed line: every system placed (integers both ways from the origin; halves marked; thirds placed; √2 and π flagged among the rationals' crowd; arrows of endlessness); the comparison symbols (<, >, =) written and read ('minus three is less than minus one' — the point faces the smaller); and the line as map — position, direction, distance (the pair −3 and 1: positions, the direction '1 is right of −3', the distance 4 units).",
        reading: [
          "Reading the picture: the top panel is the line complete — a long horizontal, 0 centred, integers to ±6, halves lightly marked, 1/3 and 2/3 placed, √2 and π as flagged labelled dots (the un-markables, drawn), arrows both ends — with the systems named along it (the naturals' rightward rungs; the mirror left; the crowd between).",
          "Read the middle panel as the symbols' card: the three marks large (<, >, =), each with its full reading beneath ('is less than', 'is greater than', 'equals'), the point-eats-the-smaller mnemonic drawn once (mouth open toward 3 in '5 > 3'), and a chain written out: 0.60 < 0.85 < 1.10 < 1.75 — 'each symbol a verdict; the string, a sorted list.'",
          "Use the bottom panel as the map's three questions on one pair (−3 and 1): the positions marked, an arrow showing the direction ('1 is right of −3: greater'), and the distance bracketed ('4 units: three to the origin, one beyond — how far, never which-way'). The grammar, drawn.",
        ],
      },
      exercise: {
        title: "Exercise — The line, the symbols, the map",
        task: "Part one: draw the completed line (integers to ±5, halves, 2/3, √2, π, arrows) and place three of your own numbers on it. Part two: write in symbols, read aloud: 'seven is greater than two'; 'minus five is less than minus one'; 'a half is less than three-quarters'; '0.6 equals three-fifths'. Part three: the map's three questions on the pairs (0, 4) and (−2.5, −0.5).",
        hint: "Part one: the drawing per the panel; your three numbers placed with positions spoken. Part two: 7 > 2; −5 < −1; 1/2 < 3/4; 0.6 = 3/5. Part three: (0, 4) — positions: origin and four right; direction: 4 > 0; distance: 4 units. (−2.5, −0.5) — both left; −0.5 > −2.5 (right of it); distance: 2 units.",
        solution: [
          "The drawing: 0 centred, integers −5 to 5, halves at the midpoints, 2/3 placed between 1/2 and 1, √2 flagged near 1.41, π near 3.14, arrows both ways — and the three personal numbers placed, each position spoken ('2.25: between 2 and 3, at the quarter'). The module's whole architecture, one sketch.",
          "The symbols, read: 7 > 2 ('seven is greater than two'); −5 < −1 ('minus five is less than minus one — rightward, even down here'); 1/2 < 3/4 ('a half is less than three-quarters — the marks decide: 2/4 vs 3/4'); 0.6 = 3/5 ('equals: the decimal and the fraction, one value').",
          "The map on (0, 4): positions — 0 at the origin, 4 four steps right; direction — 4 is right of 0: greater; distance — 4 units. On (−2.5, −0.5): positions — two and a half left, half left; direction — −0.5 is right of −2.5 (nearer the surface): greater; distance — 2 units. Six answers per pair... three per pair: the grammar, complete.",
        ],
      },
    },
  ],

};
