// Course 2 (fm) — Module 1 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (reading a fraction; the tray picture).
// Arithmetic in scripts/fm_m1_math_check.py (equivalents, sums, comparisons).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "Fractions You Can See",
    coverTitle: "Fractions You Can See",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 5 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 4's honest remainders — the leftover rolls become fractions",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 5: Fractions you can see · FDE Academy",
    intro: {
      para: "Division left three rolls on the tray — '14 bags, remainder 3' — and the remainder was honest but unfinished: it is also, truly, HALF a bag. This chapter is the number system's next extension: fractions, the numbers that live between the integers, born exactly where division ran out of whole answers. The live lesson 'Fractions you can see' planted the flag with the tray and the shaded parts; this chapter gives it three full lessons: reading fractions as parts of a whole, comparing them through equivalence, and joining them — the common-denominator craft.",
      para2: "Amara's stall supplies every picture: the tray of rolls cut in equal parts (the denominator counts the cuts, the numerator counts the taken), the morning's sales read as fractions of a tray (2/5 before noon, 1/5 by two o'clock — 3/5 gone, 2/5 left), and the recipe's cups and halves. The chapter's method is the one its title promises: every fraction is DRAWN first — a shaded tray, a marked strip — and the rules are read off the pictures, so that 3/4 is never 'three slash four' but always 'three of the four equal parts, and you can point at them.'",
      para3: "Three lessons carry the chapter. Lesson 1 teaches the reading: numerator and denominator as count-and-size, the fraction bar as 'out of', and the number line gaining houses between the integers. Lesson 2 teaches equivalence and comparing: same amount in different cuts, the multiply-both trick, and the twelfths meeting ground for any two fractions. Lesson 3 teaches addition and subtraction: same denominators add straight; different denominators rename first, then add — with the stall's stories carrying every rule.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of parts — numerator, denominator, equivalent, common denominator — is the language of every recipe, every measurement and every percentage the course later teaches.",
    workedIntro: "The worked examples run the stall's trays: the morning's fractions totalled, the comparison of two close fractions through twelfths, and the half-tray order shared between two customers — each drawn first, computed second, and checked by the picture.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Read a fraction as parts of a whole: the denominator counts the equal parts, the numerator counts the parts taken.",
    "Say what the bar means — 'out of' — and why the parts must be EQUAL for the fraction to be honest.",
    "Draw any fraction as a shaded tray or strip, and read a picture back into a fraction.",
    "Place fractions on the number line between the integers (halves between the whole houses, quarters between the halves).",
    "Find equivalent fractions by multiplying (or dividing) top and bottom by the same number: 1/2 = 2/4 = 6/12.",
    "Compare any two fractions by renaming both onto a common denominator (2/3 vs 3/4 → 8/12 vs 9/12).",
    "Add and subtract fractions with the same denominator (2/5 + 1/5 = 3/5), and with different denominators by renaming first.",
    "Take a fraction of a quantity (3/4 of 20) and connect fractions to the division and remainders of Chapter 2.",
  ],

  familiar: {
    paras: [
      "The tray comes out of the oven at six, and the evening's customers eat it in parts. By seven o'clock, four of the eight rolls are gone. The tray's story so far: cut into 8 equal parts, 4 taken — the fraction 4/8, and everyone at the market reads it at a glance: half the tray. By eight o'clock, two more are gone: 6/8 taken — 'three quarters,' says the assistant, correctly, without any arithmetic at all. The market has read fractions from trays for a lifetime; the chapter's job is to notice you already do, and to give the reading its names and rules.",
      "The names arrive with the picture. The BOTTOM number — the denominator — counts the equal parts the whole was cut into (the tray's 8). The TOP number — the numerator — counts the parts taken (the 6). The bar between them means 'out of': 6/8 is 'six out of the eight equal parts.' And the word EQUAL is the whole honesty of the fraction: if the cuts are unequal (a big piece and seven crumbs), '2 out of 8' describes nothing and the fraction is a lie. Fractions assume fair cuts the way money assumes honest scales.",
      "One more picture before the rules: the number line grows houses between its integers. Between 0 and 1 live the fractions of one whole — 1/4, 1/2, 3/4 marked on the strip like houses on a short lane; between 1 and 2 live the fractions of the second whole (1 1/2, the mixed number, is one house plus half a lane). The street that Chapter 4 freed below zero now gains density — there is always another house between any two houses — and the chapter walks this lane slowly, because 'fractions are numbers with addresses' is the sentence every later fraction skill stands on.",
    ],
    transition: "We begin with the reading itself: the parts, the count, and the pictures that keep them honest.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Reading fractions: the parts, the count, the address",
      paras: [
        "This lesson teaches the reading before any arithmetic. You name the two numbers and their jobs, draw fractions as shaded trays and strips, place them on the number line's new in-between houses, and meet the two forms every fraction wears (proper and mixed) — with every rule read off a picture you could point at.",
      ],
      concepts: [
        {
          term: "Numerator and denominator — the count and the size",
          what: "In 3/4, the DENOMINATOR (bottom, 4) says the whole was cut into 4 equal parts; the NUMERATOR (top, 3) says we take 3 of them. Two different questions, two different numbers: the bottom answers 'how big is each piece?' (a quarter), the top answers 'how many pieces?' (three). Neither number stands alone: 3/4 is neither 'three' nor 'four' — it is a single number, the amount you get by taking three quarter-sized parts, and the bar binds them into one value.",
          why: "Because the beginner's classic error is reading the fraction as two numbers ('three and four') and then guessing what to do with them — add? divide? ignore? The count-and-size naming kills the error at the root: the two numbers have two jobs, and the fraction is their PRODUCT of meaning, not a pair waiting for an operation. The naming also pre-loads the rules: adding same-denominator fractions adds the COUNTS (the sizes already agree); comparing needs the SIZES to agree (common denominator) — the vocabulary is the rules, said early.",
          how: "Read five tray fractions aloud, count-then-size: 4/8 — 'four parts, each an eighth: four of the eight equal rolls.' 6/8 — 'six eighths.' 1/2 — 'one part, each a half.' 3/4 — 'three quarters.' 2/3 — 'two of three equal parts.' Then reverse: someone shades a strip in equal parts and you name the fraction; you shade one and they name it. Reading both directions, five minutes, and the fraction stops being 'a slash' and becomes an amount with a picture.",
          where: "Every recipe (2/3 cup), every sale sign (1/2 price), every measurement (3/4 metre), every scoreboard (7/10).",
          connects: "The denominator is Chapter 1's division in disguise (the fair-share of Lesson 3, Chapter 2); the numerator is the count taken — 3/4 of 20 (Lesson 3) computes as 20 ÷ 4 × 3: divide by the bottom, multiply by the top.",
        },
        {
          term: "The bar means 'out of' — and equal parts are the honesty",
          what: "The fraction bar reads as 'out of': 3/4 is 'three out of four equal parts.' The EQUAL is load-bearing: a fraction describes a whole cut fairly, so that every part is the same size and counting parts measures amount. Cut a tray into one big piece and seven crumbs and '2 out of 8' is meaningless — the count measures pieces, not amount, unless the pieces match. This is also why 4/8 and 1/2 are the SAME number (four eighths shade exactly the tray half of one half): equal parts make amount measurable, and amount is what the fraction names, not the specific cuts.",
          why: "Because the equal-parts condition is the difference between a fraction and a tally: tallies count pieces, fractions measure amount. The beginner who shades 2 of 8 unequal regions and writes 2/8 has written a false sentence — the picture looks fraction-ish and the number is wrong. One careful look at an unfair cut (draw it: one half-moon, seven crumbs) installs the instinct permanently: fair cuts, or no fraction. And the condition pays forward: equivalent fractions (next lesson) are different fair cuts of the SAME amount — the equality of parts is what makes the renaming legal.",
          how: "Draw the unfair tray once (one giant piece, seven crumbs) and try to shade '2 out of 8': notice any two choices give different amounts — the fraction cannot be honest. Then draw the fair tray (8 equal rolls) and shade 2: any two rolls give the same amount. Write the sentence under both drawings: 'equal parts or the count is a lie.' Then read 4/8 shaded and 1/2 shaded on two fair trays: same shaded AREA, different cuts — the same amount, two costumes.",
          where: "Every fraction ever drawn; probability (the fair die's 1/6 — Course 2's later module); percentages (built on fair hundredths, Chapter 6's bridge).",
          connects: "Chapter 2's division makes the fair cut (87 ÷ 6 shares equally — the remainder was the unfairness left over); Chapter 6's decimals are the same equal-parts idea with power-of-ten cuts (tenths, hundredths).",
        },
        {
          term: "Fractions on the number line — the in-between houses",
          what: "The street's integers get houses between them: between 0 and 1, mark the halves (1/2 at the middle), then the quarters (1/4, 2/4 = 1/2, 3/4), then the tenths if you like — every fraction of one whole has an address on that stretch. Between 1 and 2, the same lane repeats one house over (3/2 = 1 1/2 sits midway, the same address as the mixed number 'one and a half'). A fraction PLACED is a fraction sized: 3/4 sits right of 1/2 (bigger), left of 1 (smaller — every proper fraction is), and the street position settles every comparison the way it did for integers.",
          why: "Because 'fractions are numbers' is the sentence every later skill needs, and the street makes it visible: 3/4 is not a pair of digits, it is an ADDRESS, one you can stand at, between 1/2 and 1. The placement also defuses the two classic comparison traps at once: 1/8 vs 1/4 (eighths are SMALLER pieces — 1/8 sits left of 1/4, however 'bigger' the 8 looks), and 3/4 vs 4/5 (nearly neighbours — the street shows 3/4 left of 4/5, settled by the twelfths meeting of Lesson 2). And the mixed-number addresses (1 1/2, 2 3/4) put improper fractions (7/4 = 1 3/4) on the same street — one system, one map.",
          how: "Draw the 0-to-1 lane twice: first mark halves, then quarters on the second copy — notice 2/4 lands exactly on 1/2's mark (equivalence, drawn early). Place 1/8 and 1/4 by cutting eighths on a third copy: 1/8 sits LEFT of 1/4 — smaller pieces, left address. Then place 7/4: one whole lane past 1, plus 3/4 more — the same address as the mixed 1 3/4. Ten minutes of drawing, a lifetime of fractions having addresses.",
          where: "Every measurement between whole numbers (rulers, cups, hours and halves); every coordinate between integers; every chart axis with fractional gridlines.",
          connects: "Chapter 1's street and Chapter 4's mirror, densified; Chapter 6's decimals occupy the same in-between houses with different names (0.5 lives at 1/2's address); the algebra course's x-axis is this street, lettered.",
        },
        {
          term: "Proper, improper, mixed — the two costumes of more than one",
          what: "A PROPER fraction is less than one whole: numerator under denominator (3/4 — three of four parts). An IMPROPER fraction reaches or passes one: numerator at or over the denominator (5/4 — five quarters is one whole plus a quarter). The MIXED number says the same thing in whole-and-parts costume: 5/4 = 1 1/4 ('one and a quarter'). The conversion is the tray: 5/4 is five quarter-rolls; four of them assemble one whole tray (4/4), one is left over (1/4) — one and a quarter. The two costumes are exact equals, and the choice between them is readability: recipes say 1 1/2 cups (mixed), arithmetic often works cleaner in improper (5/4) form.",
          why: "Because 'improper' frightens beginners (the name sounds like a fault), and the tray dissolves the fear: five quarters is not wrong, it is simply one tray and a piece — the fraction is doing its job past one whole. The costume switch is also the first taste of flexible notation: the SAME amount, two writings, chosen for convenience — the habit that later chapters extend (decimals, percentages) and that the algebra course depends on. A learner who can see 5/4 as a picture (one tray, one piece) and as an address (a bit past 1 on the street) owns the idea completely.",
          how: "Convert three each way, tray-drawn: improper to mixed — 7/4: four make one tray, three left: 1 3/4. 10/4: two trays (8), two left: 2 2/4 = 2 1/2 (simplify: 2/4 is 1/2, drawn). Mixed to improper — 1 1/2: the whole is 2/2, plus 1/2: 3/2. 2 3/4: the wholes are 4/4 + 4/4 = 8/4, plus 3/4: 11/4. Say the tray sentence each time; the numbers follow the picture.",
          where: "Recipes (2 1/2 cups), times (1 3/4 hours), heights (5 1/2 feet), and every arithmetic result past one whole.",
          connects: "The 4/4 = 1 identity (a full tray's worth) is the conversion's engine; Chapter 6's decimals wear the same amounts (1.25 = 1 1/4 = 5/4); the multiplication of mixed numbers (later courses) works in improper costume.",
        },
      ],
      figure: {
        file: "fm_m1_ch5_fig1_tray.png",
        caption: "Figure 5.1 — The tray teaches the reading: a whole cut into 4 equal parts with 3 shaded (3/4 — 'three of the four, and you can point at them'), the fair-vs-unfair cut beneath (why equal parts are the honesty), and the 0-to-1 lane with halves, quarters and eighths placed — 2/4 landing exactly on 1/2's mark.",
        reading: [
          "Reading the picture: the top is the chapter's central image — one tray, four equal rolls, three shaded: 3/4. The labels name the jobs: the denominator (4) counts the cuts, the numerator (3) counts the taken, the bar says 'out of.' Point at the fraction's parts: the reading is physical before it is symbolic.",
          "Read the middle strip as the honesty check: the fair tray (8 equal rolls — any 2 shade the same amount: 2/8 is honest) against the unfair one (one giant piece, seven crumbs — '2 out of 8' describes nothing). The sentence beneath: equal parts or the count is a lie.",
          "Use the bottom lane as the address system: between 0 and 1, the halves then quarters then eighths — 2/4 sitting exactly on 1/2 (the same address, different cuts — equivalence, drawn), 1/8 left of 1/4 (smaller pieces live left), 7/4 one lane past 1 (the improper and mixed addresses coincide). Fractions are numbers with houses.",
        ],
      },
      exercise: {
        title: "Exercise — The reading, both directions",
        task: "Part one: read aloud, count-then-size: 4/8, 6/8, 1/2, 3/4, 2/3 — then draw each as a shaded strip. Part two: place 1/8, 1/4, 1/2, 3/4, 7/4 on a 0-to-2 street, and say which of 1/8 and 1/4 sits further left and why. Part three: convert by tray — 7/4 and 10/4 to mixed; 1 1/2 and 2 3/4 to improper — with the tray sentence spoken for each.",
        hint: "Readings: 'four eighths' (four parts, each an eighth), etc. Street: eighths are smaller pieces, so 1/8 sits LEFT of 1/4; 7/4 is one lane past 1 plus 3/4. Trays: 7/4 = one tray (4/4) + 3/4 → 1 3/4; 10/4 = two trays (8/4) + 2/4 → 2 1/2 (2/4 = 1/2). Mixed up: 1 1/2 = 2/2 + 1/2 = 3/2; 2 3/4 = 8/4 + 3/4 = 11/4.",
        solution: [
          "The readings, count then size: 4/8 — 'four parts, each an eighth.' 6/8 — 'six eighths.' 1/2 — 'one half.' 3/4 — 'three quarters.' 2/3 — 'two of three equal parts.' Each drawn: the strip cut into equal parts by the denominator, the numerator shaded — five pictures, one method.",
          "The street: 0 ... 1/8 ... 1/4 ... 1/2 ... 3/4 ... 1 ... 1 3/4 (= 7/4) ... 2. The left-sitting pair: 1/8 sits LEFT of 1/4 — eighths are smaller pieces (the whole was cut more times), so one of them is less amount than one quarter, however 'bigger' the 8 looks. Piece size runs opposite to denominator size.",
          "The conversions, trays spoken: 7/4 — 'four quarters make one tray, three remain: one and three quarters' (1 3/4). 10/4 — 'eight quarters make two trays, two remain: two and two quarters = two and a half' (2 2/4 = 2 1/2). Upward: 1 1/2 — 'the whole is two halves, plus one more: three halves' (3/2). 2 3/4 — 'two wholes are eight quarters, plus three: eleven quarters' (11/4). Picture first, numbers after, every time.",
        ],
      },
    },
  ],

};
