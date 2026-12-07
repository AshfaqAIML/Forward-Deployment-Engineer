// Course 2 (fm) — Module 1 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (the mirror below zero; reading signed
// numbers; direction as meaning).
// Arithmetic in scripts/fm_m1_math_check.py (walks, flips, signed sums).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "Integers: Positive and Negative Numbers",
    coverTitle: "Integers: Positive and Negative Numbers",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 3 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 2's ledge — the whole numbers mirrored below zero, the first dashed ring opened",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 3: Integers: positive and negative numbers · FDE Academy",
    intro: {
      para: "Chapter 2 ended on a ledge: the till 20 short, the thermometer at −5, the lift's B1 — the world pointing below none, and the whole numbers politely unable to follow. This chapter builds the road down. The INTEGERS are the whole numbers mirrored beneath zero: ..., −3, −2, −1, 0, 1, 2, 3, ... — a system with no floor and no ceiling, where every number carries a DIRECTION as well as a size. The minus sign stops being an error message and becomes a meaning: below zero, opposite direction, the mirror of a count. The number line grows its left half, and the course's most-used picture is complete from end to end.",
      para2: "The stall's Tuesday-short becomes a number at last: −20, the till's signed balance, recordable, comparable, and (in Module 2) computable. The winter's forecast reads −3° against the summer's +28° — two directions from zero, one line. The lift's panel (B2, B1, G, 1, 2) is an integer ladder in costume; the bank statement's overdraft is a negative in formal dress; the football table's goal difference runs +12 to −15 on the same line. The chapter teaches SIGN as the idea that unifies them all: quantity with direction, the below-none world given numbers at last.",
      para3: "Three lessons carry the chapter. Lesson 1 builds the mirror: the integers defined, the sign read as direction, and the two uses of the minus symbol carefully separated (the sign that belongs to a number vs the operation of subtraction, coming in Module 2). Lesson 2 walks the line: movement as steps (rightward positive, leftward negative), position vs change, and the comparisons signed numbers demand (further right is more — and 'bigger digit' stops meaning 'more'). Lesson 3 runs the walks and flips: journeys that cross zero, direction reversals, the pattern-march and flip-count ways to combine signed steps, and the temperature-and-till stories that make the arithmetic inevitable before Module 2 formalises it.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of direction — integer, positive, negative, sign, opposite, mirror, absolute distance — is the language of thermometers, bank statements, elevators and every signed quantity the working world records.",
    workedIntro: "The worked examples run the stall's signed week: Tuesday's till-short made a number (−20) and read three ways; the delivery van's journey walked on the line (a multi-step trip crossing zero); and the week's signed balances told as a story — each one the integers doing their proper work.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Define the integers: ..., −3, −2, −1, 0, 1, 2, 3, ... — the whole numbers mirrored below zero; no floor, no ceiling.",
    "Read the sign as DIRECTION: + is rightward/above zero, − is leftward/below — quantity with a direction attached.",
    "Place any integer on the line: −7 seven steps LEFT of 0; +5 five steps RIGHT; 0 at the origin.",
    "State the two uses of the minus symbol: the SIGN of a negative number (−7: a number) vs the OPERATION of subtraction (7 − 3: Module 2's verb) — told apart by position.",
    "Find a number's OPPOSITE: the mirror across 0 — the opposite of +7 is −7; of −20 is +20; of 0 is 0.",
    "Compare signed numbers by position, not digits: −3 is GREATER than −7 (rightward); +1 beats every negative; 'bigger digits' stops meaning 'more'.",
    "Order a mixed list: −5 < −2 < 0 < 3 < 8 — smallest leftward, the line deciding.",
    "Walk multi-step journeys on the line: +4 then −9 from 0 lands at −5 — steps rightward, steps leftward, position at the end.",
    "Read position vs change: 'the temperature IS −3' (a position) against 'the temperature FELL 3 degrees' (a change of −3) — two roles for signed numbers.",
    "Combine steps by walking (never by digit-guessing): (+6) with (−10) lands at −4; (−2) with (−3) lands at −5.",
    "Use the real-world signed records honestly: overdrafts, sub-zero temperatures, goal differences, floors B1/B2 — read as the integers they are.",
  ],

  familiar: {
    paras: [
      "Tuesday evening, the close-of-day count. The float was 60; the till holds 40. Amara writes the day's balance on the ledger — not 'short 20', not a worried blank, but a number: −20. 'The balance,' she says, 'is minus twenty. Below zero by twenty. It has a size (twenty) and a direction (below), and now that it's a number, the week's story can hold it: Monday +12, Tuesday −20, Wednesday we climb.' Ben stares at the ledger — the minus sign he has only ever seen as a mistake (a sum gone wrong, a thermometer's odd morning) is sitting in the column like it belongs there. It does. This chapter is about how it belongs.",
      "The mirror makes it visible. Amara draws the number line — zero in the middle now, not at the left edge — and marks +20 to the right, −20 to the left: same distance, opposite directions. 'Tuesday's balance lives there,' she points. 'Monday's (+12) lives there. The week is a walk on this line — some days rightward, some leftward — and the line holds them all without strain.' The whole numbers were the right half of this line, floor at zero; the integers are the whole line, floorless and ceilingless, every above-none quantity matched by its below-none mirror. The thermometer has always known this (−3 last January, +28 last July, one scale, one line); the bank has always known it (the overdraft column); today the ledger joins them.",
      "And the chapter's quiet liberation: 'less than' stops being obvious and becomes positional. Ben says it first, staring at the line: 'So... minus three is MORE than minus seven?' — pointing at −3 sitting right of −7. 'Yes. Rightward is more, always — and among the negatives, the smaller DIGIT is the bigger NUMBER: −3 beats −7 the way a 3-degree frost beats a 7-degree frost (warmer, that is). The digits lost their old meaning down here; the line keeps the only one that matters.' That is the chapter's hardest, most valuable lesson — comparison by position, not by habit — and Ben has met it exactly where the course planned: at the stall, with the ledger open, the week's story needing the left half of the line.",
    ],
    transition: "We begin with the mirror itself: the integers built, the sign read as direction, and the two minus-symbols told apart.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The mirror: integers built, signs read, minuses told apart",
      paras: [
        "This lesson opens the first dashed ring. The integers are built as the whole numbers' mirror — every count matched by its below-zero twin, the system floorless and ceilingless. The SIGN is read as direction (rightward/above vs leftward/below), and the chapter's most careful distinction is made early: the minus of a NUMBER (−7, a sign) against the minus of SUBTRACTION (7 − 3, an operation) — same symbol, two jobs, told apart by position.",
      ],
      concepts: [
        {
          term: "The integers — the whole numbers, mirrored",
          what: "The INTEGERS are the whole numbers together with their mirror images below zero: ..., −3, −2, −1, 0, 1, 2, 3, ... — a doubly endless list: no floor (every negative has a smaller one: minus-one-hundred is beaten by minus-one-hundred-and-one), no ceiling (plus one, forever, as always). Every integer has a SIZE (its distance from zero) and — except 0 itself — a DIRECTION (above zero: positive; below: negative). Zero is its own mirror, neither positive nor negative, the system's centre: the whole numbers were this list's right half plus the centre; the integers are the whole thing.",
          why: "Because Chapter 2's ledge demanded it: the till-short, the sub-zero morning, the floor B1 — real quantities the whole numbers could not name, now named. The mirror-construction also teaches what a number system extension IS: not a new kind of number invented from nothing, but the existing system copied and reflected — every old member kept (0, 1, 2, 3, ... all still there), new members added in perfect correspondence (−1 mirroring 1, −20 mirroring 20). The course's every extension works this way (fractions fill gaps rather than mirror, but the principle holds: keep everything, add what the questions demand), and the integers are the first, cleanest example.",
          where: "Temperatures (above/below zero); bank balances (credit/overdraft); floors (B1 under G); goal differences; elevations (above/below sea level); deltas and changes of every kind.",
          connects: "Chapter 2's ledge, paid off; the number-universe map's first dashed ring, opened (wholes inside integers); Chapter 6's full line (the integers as its skeleton); Module 2's signed arithmetic (the walks, formalised).",
          how: "Build the mirror once, by hand: write the whole numbers in a row (0, 1, 2, 3, ...), then reflect them — beneath each, its mirror (0, −1... the honest layout: extend the row LEFTWARD: ..., −3, −2, −1, 0, 1, 2, 3, ...), matching arrow from each n to its −n. Say the system's edges: 'no floor, no ceiling — the line runs both ways forever.' Then place three real quantities on it: the till-short (−20, left of 0 by 20), the July reading (+28, right by 28), the lift's B1 (−1, one below ground).",
        },
        {
          term: "The sign as direction — above, below, rightward, leftward",
          what: "A signed number is a SIZE with a DIRECTION. +7: size seven, direction above-zero (on the line: rightward). −7: size seven, direction below-zero (leftward). The plus sign is often silent (+7 and 7 mean the same — the positives are the default), but the minus sign always speaks: −7 is a different number from 7, not a mistake in writing one. The direction-reading unifies the costumes: the thermometer's −3° (three below zero), the statement's −20 (twenty below even), the lift's −1 (one below ground) — all 'leftward numbers', all the same mathematical object wearing field uniforms.",
          why: "Because the beginner's deepest signed-number trouble is reading −7 as '7 with a cosmetic mark' (or worse, 'minus 7, i.e., take away 7' — the operation leaking in). The direction-reading makes the sign MEANINGFUL from the start: a negative is not a broken positive, it is a quantity pointing the other way — cold is not 'broken heat', an overdraft is not 'broken savings', B1 is not 'a mistake for floor 1'. The reading also prepares the arithmetic to come: movement rightward and leftward (Lesson 3's walks), where direction does the work digits alone cannot.",
          where: "Every signed quantity met in the wild; the reading of forecasts, statements and panels; the walks of Lesson 3.",
          connects: "The mirror's correspondence (each size, two directions); Lesson 2's line-walks (direction made motion); the two-minus distinction (next concept) — the sign is the direction-mark, distinct from the operation.",
          how: "Read six signed numbers aloud, direction first: −3 ('three, below zero — leftward'), +28 ('twenty-eight, above — rightward'), −20 ('twenty below — the till-short'), +1 ('one above — the smallest positive'), −100 ('a hundred below — a hard winter's night'), +0? — the trick entry: 0 has no direction ('its own mirror — neither above nor below'). Then the costume-sort: thermometer −3°, statement −20.00, lift B1, football −15 — four uniforms, one object: a leftward number.",
        },
        {
          term: "Two minuses, two jobs — the sign vs the operation",
          what: "The minus symbol does two jobs, and the chapter separates them NOW, before Module 2 blends them. JOB ONE — THE SIGN: attached to a number, it says 'this number is negative': −7 is a NUMBER (seven, below zero) — the sign is part of its name, like the direction on an address. JOB TWO — THE OPERATION: between two numbers, it says 'subtract': 7 − 3 is an ACTION awaiting Module 2 (take 3 from 7). The tell-apart test is POSITION: a minus at the FRONT (or in parentheses) is a sign (−7, (−7)); a minus BETWEEN two numbers is the operation (7 − 3). The distinction matters most when they meet: 7 − (−3) is 'seven, subtract negative-three' — the operation acting on a signed number — and Module 2 will show why that CLIMBS (subtracting a below-zero quantity removes a debt: up, to +10).",
          why: "Because the fused reading ('minus always means take away') makes signed arithmetic unintelligible: −7 read as 'take away 7' turns 'the temperature fell to −7' into nonsense, and 7 − (−3) into double-nonsense. The position-test is mechanical and reliable (front = sign, between = operation), and its payoff arrives early: the learner who meets 7 − (−3) in Module 2 already owns the reading ('the operation, acting on a signed number') and needs only the CLIMB's reason (a debt removed is a rise — the ledger's everyday truth). The chapter plants the distinction; Module 2 harvests it.",
          where: "Every negative number ever read; subtraction expressions in every later chapter; the classic 7 − (−3) and (−7) + 3 patterns, prepared.",
          connects: "Module 2 Chapter 2's subtraction (the operation, arriving); the walks of Lesson 3 (signed numbers as steps — where sign and operation cooperate); algebra's −x (a sign on a letter — the same distinction, symbolic).",
          how: "Sort six minuses by position: −7 (front: SIGN — a number); 7 − 3 (between: OPERATION); (−7) + 3 (the sign in brackets, then the operation + between — both jobs in one expression); −(−4) ('the sign on the sign': the opposite of −4 — next concept's preview: +4); 10 − (−2) (operation 10-minus, acting on the signed number −2 — 'removes a two-debt: climbs to 12'); 5 − 2 (operation). Six readings, the position-test spoken each time.",
        },
        {
          term: "Opposites — the mirror pair, and zero's self-reflection",
          what: "Every integer's OPPOSITE is its mirror across zero: the opposite of +7 is −7 (same size, seven; opposite direction), the opposite of −20 is +20, and the opposite of 0 is 0 itself (zero, sitting at the mirror's centre, reflects onto itself — neither positive nor negative, its own opposite). The notation: the opposite of n is −n, READ CAREFULLY — '−n' here means 'the mirror of n', not 'the negative number n' (if n is already negative, −n is positive: the opposite of −5 is −(−5) = +5). Opposites come in pairs equidistant from 0: +7 and −7 are both seven steps from the origin, facing away from each other.",
          why: "Because opposites are the mirror's handles — the operation the integers added to the number system's toolkit (the wholes had 'count up'; the integers add 'flip'): every walk across zero uses them, every debt cancelled uses them (a −20 overdraft met by a +20 payment: opposites landing at 0 — even), and Module 2's signed arithmetic runs on them (subtracting = adding the opposite — the great simplification). The careful notation-reading ('−n is the mirror of n, whatever n is') prevents the classic stumble ('−n must be negative!' — no: when n = −5, −n = +5), and the zero-self-reflection completes the picture honestly.",
          where: "Debt cancellations (opposites summing to zero — Module 2's fact, previewed); direction reversals (the flip, Lesson 3); thermometers (the same fall and rise); the algebra's −x (the opposite of x, whatever x is).",
          connects: "The mirror-construction's correspondence, named; Lesson 3's flips (opposites as motion); Module 2's 'subtract = add the opposite' (the rule that tames signed arithmetic); zero's special status (Chapter 2's origin, now the mirror's centre).",
          how: "Find five opposites, sizes said: the opposite of +7 (−7: size 7, direction flipped); of −20 (+20: the payment that clears the overdraft); of −3 (+3: the three-degree rise); of +100 (−100: the hundred-degree fall); of 0 (0: itself — the mirror's centre). Then the notation drill: if n = +5, −n = −5; if n = −5, −n = +5 ('the minus on n flips n — it does not assert negativity'). Five pairs, one notation, the mirror held by hand.",
        },
      ],
      figure: {
        file: "fm_m1_ch3_fig1_mirror.png",
        caption: "Figure 1.7 — The mirror: the integers as the whole numbers reflected (..., −3, −2, −1, 0, 1, 2, 3, ... — each n matched to its −n, no floor, no ceiling); the sign as direction (+7 rightward/above, −7 leftward/below — size with a direction); the two minuses by position (−7: the sign, a number; 7 − 3: the operation, an action); and the opposites (pairs equidistant from 0 — the opposite of −20 is +20, and 0 its own mirror).",
        reading: [
          "Reading the picture: the top panel is the mirror built — the whole-number row extended leftward, dotted mirror-arrows pairing each n with its −n across the 0, and the edges stated: 'no floor, no ceiling — the line runs both ways forever.'",
          "Read the middle panel as the sign's direction-reading: +7 and −7 drawn as arrows from 0 — same length (size 7), opposite sense — with the costumes sorted beneath (−3°, −20.00, B1: four uniforms, one leftward number). The caption: 'a negative is not a broken positive; it points the other way.'",
          "Use the bottom panels as the two jobs and the pairs: the position-test on four expressions (−7: sign; 7 − 3: operation; (−7) + 3: both; −(−4): the sign on the sign — a flip), and the opposites drawn as mirror-pairs with zero self-reflected — the overdraft (−20) and its clearing payment (+20) landing together at 0.",
        ],
      },
      exercise: {
        title: "Exercise — The system, the sign, the two jobs",
        task: "Part one: build the mirror by hand and state the system's edges, placing −20, +28 and B1 on it. Part two: read six signed numbers direction-first, then sort four costumes (−4°, −12.50, B2, goal difference −15) into their shared object. Part three: sort by position — −9; 9 − 4; (−9) + 4; −(−6); 12 − (−3) — sign, operation, or both.",
        hint: "Part one: ..., −2, −1, 0, 1, 2, ... with pairs arrowed; no floor, no ceiling; −20 left of 0 by 20; +28 right by 28; B1 = −1, one below ground. Part two: each read 'size, direction' (e.g., −4: 'four, below zero — leftward'); all four costumes are leftward numbers — negatives, the same object. Part three: −9 — SIGN (a number); 9 − 4 — OPERATION; (−9) + 4 — both jobs present; −(−6) — the sign on the sign: the opposite of −6 = +6; 12 − (−3) — operation 12-minus acting on the signed −3 ('removes a three-debt: climbs to 15').",
        solution: [
          "The mirror: the row written ..., −3, −2, −1, 0, 1, 2, 3, ..., each positive matched by dotted arrow to its negative across the centre. Edges: 'no floor — every negative has a smaller; no ceiling — plus one, forever.' Placements: −20 sits twenty steps LEFT of 0 (the till-short, at home at last); +28 twenty-eight steps RIGHT (the July reading); B1 is −1 — one step below the ground-floor zero.",
          "The readings: −4 ('four, below zero — leftward'); +2 ('two, above — rightward'); −12 ('twelve below — the overdraft'); +100 ('a hundred above'); −7 ('seven below — a hard frost'); 0 ('no direction — its own mirror'). The costume-sort: −4° (a leftward number in thermometer uniform), −12.50 (in bank uniform), B2 (in lift uniform), goal difference −15 (in league uniform) — four uniforms, one mathematical object: a negative.",
          "The position-sort: −9 — minus at the FRONT: the SIGN (the number negative-nine). 9 − 4 — minus BETWEEN two numbers: the OPERATION (subtract, Module 2's verb). (−9) + 4 — both jobs in one expression (the signed number −9, the operation + between). −(−6) — the sign ON the sign: the opposite of −6, which is +6 (a flip, not a double negative-assertion). 12 − (−3) — the operation 12-minus, acting on the signed number −3: 'removing a three-debt' — the climb to 15 that Module 2 will formalise.",
        ],
      },
    },
  ],

};
