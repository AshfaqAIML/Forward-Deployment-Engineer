// Course 2 (fm) — Module 1 Chapter 7 content, part A: meta, objectives,
// familiar example, Lesson 1 (the ten-digit system; the columns; reading
// and writing any number).
// Arithmetic in scripts/fm_m1_math_check.py (dissections, roundings).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "Place Value and Rounding",
    coverTitle: "Place Value and Rounding",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 7 of 7 (the module's closing chapter)",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: the whole module — the ten-digit costume system, and the rounding that greets honestly",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 7: Place value and rounding · FDE Academy",
    intro: {
      para: "The module closes with the numbers' COSTUMES at scale. Place value is the ten-digit system's genius: with only ten symbols (0-9) and the POSITION trick, every number ever needed can be written — the counting-number ladder's endless rungs, all dressed in compact, computable, readable costumes. This chapter opens the system: the columns (ones, tens, hundreds... and the decimal point's mirror: tenths, hundredths...), the dissection (4,307 = 4,000 + 300 + 0 + 7 — every digit's contribution named), the zero-placeholder's return (Chapter 2's lesson, now the system's load-bearing wall), and the reading and writing of numbers from the small to the millions the digital world runs on.",
      para2: "Then rounding: the greeting-craft's rules. To the nearest ten, hundred, thousand — and to the nearest whole, tenth, hundredth on the decimal side: the rule (look at the next digit; 5 or more rounds up, 4 or less stays), the honest directions (round-for-safety vs round-for-fairness — the cover verb and the fair verb, Module 2's early preview), and the discipline of stating the precision ('2.24 m, to the nearest centimetre'). Rounding is not sloppiness: it is the honest declaration of a costume's precision — the measurement chain's second half, formalised.",
      para3: "Three lessons carry the chapter. Lesson 1 opens the system: the ten digits, the columns, the dissection, and the reading/writing craft — including the big numbers (thousands to millions) the working world reports daily. Lesson 2 crosses the point: decimal place value (tenths, hundredths, thousandths — money's home territory), the point's placement, and the comparing-by-place craft from Chapter 6, deepened. Lesson 3 rounds: the rule, the directions, the precision-statements, and the module's close — every chapter's craft gathered into the working number-sense the course builds on.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the costume system — digit, place, column, period, dissection, decimal point, rounding — is the language of every number ever written, read, computed or reported.",
    workedIntro: "The worked examples run the stall's numbers at scale: a day's takings written, dissected and read (4,307's anatomy); the stock ledger's big count (a quarter-million jar-week, in periods); and the rounding of a measured order (2.2435 m greeted at three precisions) — the module's crafts, closed.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say why ten digits suffice: the POSITION trick — each place is worth ten times its right-hand neighbour.",
    "Name the columns: ones, tens, hundreds, thousands, ten-thousands, hundred-thousands, millions — and the point's mirror: tenths, hundredths, thousandths.",
    "Dissect any number: 4,307 = 4,000 + 300 + 0 + 7 — every digit's contribution named.",
    "Say the zero's job inside a numeral: 407's 0 holds the tens-column (erase it: 47 — 360 of value lost).",
    "Read numbers aloud by periods: 2,400,000 — 'two million, four hundred thousand' (the 3-digit groupings).",
    "Write numbers from words: 'three hundred fifty thousand, two hundred four' → 350,204.",
    "Place the decimal point: 3.25 = 3 + 2/10 + 5/100 — the columns continuing rightward, smaller by tens.",
    "Compare by place (the ladder): 4,307 vs 4,388 — the tens decide (0 vs 8).",
    "Round to the nearest ten, hundred, thousand: 4,307 → 4,310 / 4,300 / 4,000 — the rule stated each time.",
    "Round decimals to the nearest whole, tenth, hundredth: 2.2435 → 2 / 2.2 / 2.24.",
    "State the precision with every rounding ('≈ 2.24, to the nearest hundredth') and choose the direction by the story (cover vs fair).",
  ],

  familiar: {
    paras: [
      "The Saturday count, written large. The stall's busiest day ever, and the takings come to four thousand three hundred and seven — 4,307 written on the ledger's line. Amara asks Ben the module's closing question: 'You have ten symbols — 0 through 9. There are numbers past a million. How does the costume system do it?' Ben looks at 4,307 and, for the first time, SEES it: the 4 is not a four — it is four THOUSANDS (its place says so); the 3 is three HUNDREDS; the 0 is nothing... no — the 0 HOLDS the tens-column (erase it: 437, and three thousand eight hundred and seventy vanishes with one digit); the 7 is seven ones. 'Ten digits, endless numbers,' Amara says, 'because PLACE carries value: each column is ten times its neighbour. That is the whole trick — and it is the most successful idea in the history of writing.'",
      "The dissection makes it physical. Amara writes 4,307 = 4,000 + 300 + 0 + 7 and deals the digits out like cards: the thousands-card (4,000 — 'four of the thousand-columns'), the hundreds-card (300), the tens-card (0 — 'the placeholder holds the seat'), the ones-card (7). Then she rebuilds: the cards stacked, one number again. And the periods for the big ledger-numbers: the jar supplier's week — 247,000 jars — read by its 3-digit groups: 'two hundred forty-seven thousand.' The stock-market page's numbers, the city's population, the download counts of Course 1's world: all read by the same period-craft, millions and all.",
      "And the module's last craft: the honest greeting. The fabric order measures 2.2435 m — and the invoice wants it 'to the nearest centimetre'. Ben rounds: the next digit (the hundredths' 4) says stay: 2.24. For the order that MUST cover, he rounds up deliberately: 2.25 — 'the cover direction: better too much fabric than too little.' The rule, the direction, the stated precision: '≈ 2.24 m, to the nearest hundredth' — a greeting that declares its own honesty. Six chapters built the numbers; this one dresses them compactly and greets them honestly — the module complete.",
    ],
    transition: "We begin with the trick itself: ten symbols, endless numbers, and the place that carries the value.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The ten-digit system: places, columns, and the big numbers",
      paras: [
        "This chapter opens mathematics' most successful invention. The ten digits (0-9) plus the POSITION trick write every number: each place worth ten times its right-hand neighbour. The columns are named and owned (ones through millions), every number is dissected into its digits' contributions, the zero-placeholder's load-bearing role is honoured, and the big numbers are read by periods — the working world's thousands-to-millions, fluent.",
      ],
      concepts: [
        {
          term: "The position trick — each place, ten times its neighbour",
          what: "Ten symbols — 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 — write EVERY number, because a digit's VALUE depends on its PLACE: in 4,307, the 4 means four thousands (4 × 1,000), the 3 means three hundreds, the 7 means seven ones. The rule that powers it: EACH PLACE IS WORTH TEN TIMES THE PLACE TO ITS RIGHT — ones × 10 = tens; tens × 10 = hundreds; and so on, rightward forever (and leftward: the point's mirror, Lesson 2). The alternative systems, for contrast: Roman numerals (a new letter per size: I, V, X, L, C, D, M — clumsy past a million) and the tally (one stroke per thing — 4,307 strokes!). The ten-digit system's compactness: ANY number, however large, in a few symbols — the ladder's every rung, dressed.",
          why: "Because place value is the infrastructure EVERYTHING computational stands on: the four operations' column methods (Module 2) are the place-trick in motion (carries and borrows are ten-for-one exchanges BETWEEN columns); the decimal system (Lesson 2) is the trick extended rightward past the point; and the machine's binary (Course 1) is the same trick with two symbols — the idea transfers, the base changes. Meeting the trick as a TRICK (a brilliant invention, not a fact of nature — other bases exist, history tried others) gives the learner the inventor's view: this was designed, it can be understood, and understanding it is owning the whole computational world's foundation.",
          where: "Every number ever written in the modern world; the column arithmetic of Module 2; money, measurement and the machine's own binary cousin.",
          connects: "Chapter 1's costumes (the digit-system, explained); Chapter 2's placeholder-zero (the trick's load-bearing wall); Module 2's carries and borrows (the ten-for-one exchanges); Course 1's binary (the same trick, base two).",
          how: "Watch the trick work on one number: 4,307 — the 4 sits in the thousands-column: 4 × 1,000; the 3 in the hundreds: 3 × 100; the 0 in the tens: 0 × 10 (holding the seat); the 7 in the ones: 7 × 1. Then the same digit, different places: 5 in 500 vs 50 vs 5 (five hundreds, five tens, five ones — the digit constant, the place supplying the value). Then the contrast-tally: 4,307 in strokes would run off the page — the costume system's compactness, felt.",
        },
        {
          term: "The columns and the dissection — every digit's contribution",
          what: "The columns, named: ONES, TENS, HUNDREDS (the first period); THOUSANDS, TEN-THOUSANDS, HUNDRED-THOUSANDS (the second); MILLIONS... (the third) — each period a family of three, each column ten times its right-hand neighbour. The DISSECTION: any number taken apart, digit by digit — 4,307 = 4,000 + 300 + 0 + 7; 350,204 = 300,000 + 50,000 + 0 + 0 + 200 + 0 + 4; 96 = 90 + 6. The rebuild is the check: the contributions stacked re-make the number exactly. The dissection's reading: 'four thousands, three hundreds, no tens, seven ones' — the number's anatomy, spoken.",
          why: "Because the dissection is the diagnostic tool for everything place-value: a mis-read number (43 read as 4,307's little brother, or 4,307 as 'four-three-oh-seven' without meaning) is a dissection never performed; and the column arithmetic of Module 2 runs ON dissections (the carry is a contribution moving columns; the borrow is a contribution borrowed from the next). The dissection also makes the zero-placeholder's work visible: 350,204's zeros contribute 0 + 0 + 0 to the value — but hold three seats, and the number's shape depends on them (erase them: 35,24 — not even a legal number-shape).",
          where: "Reading and writing numbers with understanding; the diagnostic for place-value errors; Module 2's column methods (run on dissections); the writing of cheques and contracts (words-and-digits double-checks).",
          connects: "The position trick, operated; the zero-placeholder (next concept); Module 2's carry/borrow (dissections in motion); the expanded-notation of later algebra.",
          how: "Dissect three numbers aloud, contributions stacked: 4,307 = 4,000 + 300 + 0 + 7 ('four thousands, three hundreds, no tens, seven ones'); 96 = 90 + 6; 2,050 = 2,000 + 0 + 50 + 0 ('the zeros hold the hundreds' and the ones' seats'). Then rebuild one: 4,000 + 300 + 0 + 7 stacked in columns — 4,307 again: the anatomy and the number, two views, one value.",
        },
        {
          term: "The zero-placeholder — the system's load-bearing wall",
          what: "Inside a numeral, zero does its CHAPTER 2 JOB: holding a column's seat while contributing nothing. 407: the 0 holds the tens-column — without it, 47 is a different number by 360. 2,050: two zeros, two seats held (the hundreds and the ones) — erase both and 2,050 collapses to 25, a hundredfold error. 3.05 (Lesson 2's preview): the 0 holds the tenths' seat. The placeholder's discipline: NEVER drop an interior zero, never 'tidy' one away — the digit contributes nothing to the VALUE but everything to the SHAPE, and the shape is the value's address. (The contrast, for clarity: LEADING zeros are costume-only (007 is 7 — no seats held left of the first live digit); TRAILING zeros after a decimal point likewise (2.50 = 2.5) — but INTERIOR zeros and trailing zeros LEFT of the point (250 vs 25) are load-bearing.)",
          why: "Because the dropped placeholder is the most common silent error in written arithmetic — the cheque's 2,050 paid as 205 (tenfold, by one vanishing 0), the part-number mis-keyed, the data-field truncated — and the error is invisible to the writer (the number still LOOKS like a number). The chapter's rule makes the wall explicit: interior zeros are STRUCTURE, not decoration; leading zeros are decoration; and the test for any zero ('does erasing it change the value?') sorts them mechanically. This is Chapter 2's placeholder-zero, now the fully-loaded member of the system it made possible.",
          where: "Every written number with an empty column; cheques, part-numbers, data fields; the machine's fixed-width fields (007 as an ID — leading zeros kept by convention, not value).",
          connects: "Chapter 2's two jobs of zero (the placeholder, load-bearing); the dissection (the zeros' contributions: 0, seats: n); Module 2's zero-traps (300 − 148, where the placeholder meets the borrow).",
          how: "Test five zeros by the erase-rule: 407's 0 (erased: 47 — VALUE CHANGES: load-bearing); 2,050's zeros (erased: 25 — changes: load-bearing, both); 007's zeros (erased: 7 — no change: costume); 2.50's trailing 0 (2.5 — no change: costume); 250's 0 (25 — changes: load-bearing). Then the sentence: 'interior and point-left-trailing zeros hold seats; leading and point-right-trailing zeros wear costume — the erase-test tells them apart in one second.'",
        },
        {
          term: "Reading by periods — thousands to millions",
          what: "The big numbers, read fluently: group by PERIODS from the right (three digits per group, marked by commas or spaces): 2,400,000 — the millions-period (2), the thousands-period (400), the ones-period (000) — read 'two million, four hundred thousand.' 247,000 — 'two hundred forty-seven thousand.' 350,204 — 'three hundred fifty thousand, two hundred four' (each period read as its own little number, the period's name appended). The writing, from words: 'sixty-three thousand, five hundred eight' → 63,508 (six-three in the thousands, five-oh-eight in the ones: 63|508). The working world's scale: a viral video's 2.4 million views; the city's 380,000 people; Course 1's megabytes (a 2,400,000-byte file — the same number, machine-dressed).",
          why: "Because the period-craft is the bridge from school-number to world-number: the stall meets the supplier's 247,000-jar week, the report meets millions, and the learner who reads by periods handles them all — fluently, without counting digits on fingers (the 3-digit grouping IS the reading's rhythm: each group a word-chunk, the commas the breaths). The craft also polishes the writing direction (words-to-digits — the cheque's protection: 'three hundred fifty thousand, two hundred four' must land as 350,204, zeros and all), and it previews the number-sense of the digital world (K = thousand, M = million — the period-names, abbreviated).",
          where: "Populations, view-counts, sales reports; money at scale; the digital world's K and M; every big number read or written.",
          connects: "The dissection (each period dissected as its own hundreds-tens-ones); Chapter 5's reals at world-scale; the estimation craft (Module 2 Chapter 8: big numbers rounded by their leading periods).",
          how: "Read three big numbers by periods, then write two from words: 2,400,000 — 'two million, four hundred thousand'; 247,000 — 'two hundred forty-seven thousand'; 63,508 — 'sixty-three thousand, five hundred eight.' From words: 'three hundred fifty thousand, two hundred four' → 350|204 → 350,204; 'one million, sixty thousand, nine' → 1|060|009 → 1,060,009 ('the zeros hold the empty periods' seats'). Five big numbers, handled both directions.",
        },
      ],
      figure: {
        file: "fm_m1_ch7_fig1_places.png",
        caption: "Figure 1.19 — The ten-digit system: the position trick (each place ten times its right-hand neighbour — 4,307 with each digit's value named); the dissection (4,307 = 4,000 + 300 + 0 + 7 — the anatomy, stacked and rebuilt); the zero-placeholder's wall (407 → erase the 0 → 47: 360 lost; leading zeros 007 = costume); and the periods — 2,400,000 read as 'two million, four hundred thousand', the 3-digit rhythm of the big numbers.",
        reading: [
          "Reading the picture: the top panel is the trick — 4,307 written large with each digit boxed in its column (thousands | hundreds | tens | ones), the values named beneath (4 × 1,000, 3 × 100, 0 × 10, 7 × 1), and the ten-times arrows between the columns ('each place, ten times its neighbour').",
          "Read the middle panel as the anatomy: the dissection dealt like cards — 4,000 + 300 + 0 + 7 — stacked in columns and rebuilt to 4,307; beside it, the placeholder's wall: 407 with its 0 highlighted, an erase-arrow to 47, and the caption '360 of value held by one digit that contributes none.'",
          "Use the bottom panel as the periods: 2,400,000 grouped by commas (2 | 400 | 000), each group's read written beneath ('two million... four hundred thousand... and none'), the leading-zeros footnote (007 = 7: costume), and the K/M note ('the digital world abbreviates the periods: 2.4M').",
        ],
      },
      exercise: {
        title: "Exercise — The trick, the anatomy, the periods",
        task: "Part one: name each digit's value in 5,206 — then dissect it. Part two: the erase-test on: 308's 0; 4,050's zeros; 045's 0; 7.60's 0. Part three: read 3,500,000 and 84,020 by periods; write 'two hundred six thousand, five' and 'one million, two hundred thousand, thirty' in digits.",
        hint: "Part one: 5,000 + 200 + 0 + 6 — five thousands, two hundreds, no tens, six ones. Part two: 308's 0 — load-bearing (38 without it); 4,050's zeros — the hundreds' seat load-bearing, the ones'... the honest test: 4,050 → 45? both matter (405 and 4,050→405 loses the tens... erase-test each zero singly: hundreds' 0 load-bearing; ones' 0 load-bearing (4,050 vs 4,05 is a shape error — the trailing left-of-point 0 holds the ones' seat: 4,05 is illegal); 045's 0 — leading: costume; 7.60's 0 — trailing right of point: costume. Part three: 'three million, five hundred thousand'; 'eighty-four thousand, twenty'; 206,005; 1,200,030.",
        solution: [
          "The anatomy of 5,206: the 5 — five thousands (5,000); the 2 — two hundreds (200); the 0 — no tens, the seat held; the 6 — six ones. Dissected: 5,000 + 200 + 0 + 6 — stacked and rebuilt: 5,206, the check closing it.",
          "The erase-tests: 308's 0 — erased gives 38: the value changes: LOAD-BEARING (270 of worth held). 4,050's zeros — each erased singly changes the number's shape or value: both LOAD-BEARING (the interior 0 holds hundreds; the final 0 holds the ones' seat: 4,05 is not a legal shape). 045's 0 — leading: 45 unchanged: COSTUME. 7.60's final 0 — trailing right of the point: 7.6 unchanged: COSTUME. The sorting sentence: interior and point-left zeros hold seats; leading and point-right-trailing wear costume.",
          "The periods: 3,500,000 — 'three million, five hundred thousand' (3 | 500 | 000); 84,020 — 'eighty-four thousand, twenty' (84 | 020 — the ones-period read as its own little number: 'twenty'). Written from words: 'two hundred six thousand, five' → 206 | 005 → 206,005 (two zeros holding the hundreds' and tens' seats); 'one million, two hundred thousand, thirty' → 1 | 200 | 030 → 1,200,030.",
        ],
      },
    },
  ],

};
