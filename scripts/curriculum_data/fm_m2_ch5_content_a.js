// Course 2 (fm) — Module 2 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (factors as array rectangles; factor pairs;
// multiples as the times-tables' rows).
// Arithmetic in scripts/fm_m2_math_check.py (factor lists, multiples, LCM/GCD).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Arithmetic",
    chapter: "Understanding Factors and Multiples",
    coverTitle: "Understanding Factors and Multiples",
    coverMeta: [
      "Module 2 — Basic Arithmetic · Chapter 5 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 3's factors and Chapter 4's clean divisions — now the numbers' own anatomy",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 2, Chapter 5: Understanding factors and multiples · FDE Academy",
    intro: {
      para: "With all four verbs owned, Ben's training turns from doing to SEEING. Why does 87 ÷ 6 leave a remainder but 84 ÷ 6 divide clean? Why do the tins of 12 pack into boxes of 6 perfectly, while tins of 10 never do? The answer is the numbers' own anatomy: FACTORS (the numbers that divide a number cleanly) and MULTIPLES (the numbers it divides cleanly) — the structure that turns half of arithmetic's coincidences into readable facts. This chapter teaches the structure: factors found as array rectangles, factor pairs found in mirrored halves, multiples as the times-tables' rows, and the two working tools — the common multiple (the meeting ground that packs boxes and schedules deliveries) and the common factor (the simplifier that shrinks fractions and splits bills).",
      para2: "The stall supplies every question. The tray of 24 rolls: it arrays as 1 × 24, 2 × 12, 3 × 8, 4 × 6 — every rectangle a factor pair, and the pairs mirroring around the square root (found in pairs, the search stops at the mirror). The festival's helpers paid in 20s need the takings to be a multiple of 20 — 440 works, 438 needs a different plan. The two suppliers — one delivering every 4 days, one every 6 — meet on the day both return: the LEAST common multiple, 12, the scheduling fact the stall's calendar runs on. And the batch of 42 jars splitting into equal boxes: the factor pairs of 42 (1 × 42, 2 × 21, 3 × 14, 6 × 7) are the menu of pack sizes — six boxes of seven, or seven of six, the choice the shelf makes.",
      para3: "Three lessons carry the chapter. Lesson 1 finds the factors (the rectangle hunt, mirrored pairs) and the multiples (the times-table rows, the skip-counting chains). Lesson 2 meets the COMMON ground: common multiples and the LCM (the meeting days, the packing plans), common factors and the GCD (the largest fair split, the fraction-simplifier — previewing Module 1's simplification with its engine exposed). Lesson 3 runs the divisibility tests (the last-digit and digit-sum shortcuts that make factor-hunting fast) and the chapter's chains: packing, scheduling and simplifying, run on factor structure.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the numbers' anatomy — factor, multiple, pair, common, least, greatest — is the language of packing, scheduling, simplifying and every later fraction skill the course runs.",
    workedIntro: "The worked examples run the stall's structure questions: the tray of 24 in every rectangle (the full factor hunt, mirrored); the two suppliers' meeting days (the LCM on the calendar); and the batch of 42 boxed four ways (the factor pairs as a pack menu).",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a factor is (a number that divides another cleanly — no remainder) and find all factors of a number under 100.",
    "Find factors as ARRAY RECTANGLES: 24 as 1 × 24, 2 × 12, 3 × 8, 4 × 6 — every rectangle a pair.",
    "Use the mirror rule: factor pairs mirror around the square root, so the hunt stops there — 24's pairs found by testing 1, 2, 3, 4 (then the mirror completes).",
    "Say what a multiple is (the times-table of a number — 6, 12, 18, 24...) and list the first ten multiples of any number under 12.",
    "Recognise multiples at sight: the 2s (even last digit), the 5s (last digit 0 or 5), the 10s (last digit 0), the 3s (digit sum), the 9s (digit sum).",
    "Find COMMON multiples of two numbers (the shared rows of two tables) and the LEAST common multiple: LCM(4, 6) = 12.",
    "Find COMMON factors of two numbers (the shared divisors) and the GREATEST common factor: GCF(24, 36) = 12.",
    "Use the LCM for scheduling and packing: the two suppliers meeting on day 12; the trays that pack into boxes of 6 and 8.",
    "Use the GCD for fair splits and simplifying: the largest equal shares of 24 and 36; 8/12 simplified by the GCD 4.",
    "Run the divisibility tests for 2, 3, 5, 9 and 10 — and know which numbers have no easy test (7, most famously).",
    "Chain the structure into the stall's questions: pack menus (factor pairs), delivery calendars (LCM), fair splits and simplified fractions (GCD).",
  ],

  familiar: {
    paras: [
      "The tray of 24 comes out of the oven, and Amara asks Ben a new kind of question: not 'how many' but 'in how many WAYS?' — the rolls arranged in rectangles. One row of 24. Two rows of 12. Three of 8. Four of 6. Four rectangles, and the list stops: five rows of 24 would need 25 rolls... 5 does not divide 24 — the rectangle cannot exist. 'Those four shapes,' Amara says, 'are the FACTOR PAIRS of 24 — and the numbers in them are its factors: 1, 2, 3, 4, 6, 8, 12, 24. The tray's anatomy, drawn as rectangles.' Ben sees what the chapter wants him to see: factors are not a list to memorise but a set of shapes to find — and the shapes run out exactly when the divisions stop being clean.",
      "Then the calendar question. The flour supplier delivers every 4 days; the spice supplier every 6. Today both came. 'When do both come again on the same day?' Ben lists: the flour days 4, 8, 12, 16, 20, 24...; the spice days 6, 12, 18, 24... — and the shared days appear: 12, 24, 36 — the COMMON multiples of 4 and 6, and the first of them (12) is the LEAST common multiple: the day both vans return together. 'Every 12 days,' Amara writes on the calendar — one line, two suppliers, a number that neither table owns alone but both belong to. The structure is scheduling.",
      "And the fair-split question closes the opening: 24 rolls and 36 pastries to share equally between the stall's helpers, with nothing left of either and the SAME number of shares for both. The shares must divide 24 AND 36 — the common factors: 1, 2, 3, 4, 6, 12 — and the greatest (12) gives the largest fair split: 12 helpers, 2 rolls and 3 pastries each. The GCD is the largest number of equal shares two totals can both serve — and the same structure, the chapter will show, simplifies fractions (8/12 ÷ both by 4 = 2/3 — the GCD at work inside Module 1's simplification).",
    ],
    transition: "We begin with the anatomy itself: the factors as rectangles, the multiples as tables — and the mirror that halves every factor hunt.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The anatomy: factors as rectangles, multiples as tables",
      paras: [
        "This lesson finds the structure. Factors are found as array rectangles (every clean division a shape, every shape a pair — and the pairs mirror); multiples are the times-tables' rows (the skip-counting chains a number generates). The two ideas are one relationship seen from two sides: 4 is a factor of 24 exactly when 24 is a multiple of 4 — the verb's two directions, made noun.",
      ],
      concepts: [
        {
          term: "Factors — the divisors that divide cleanly",
          what: "A FACTOR of a number divides it cleanly — no remainder: 4 is a factor of 24 because 24 ÷ 4 = 6 exact; 5 is not, because 24 ÷ 5 = 4 r 4. Every number's factors include 1 and itself (1 × 24 is a rectangle — a long thin one), and the full list of 24's factors is 1, 2, 3, 4, 6, 8, 12, 24 — eight factors, four pairs. The test for any candidate is Chapter 4's verb: divide and look at the remainder — zero means the candidate is in the list.",
          why: "Because factor structure is WHY arithmetic's coincidences happen: 84 ÷ 6 is clean because 6 is a factor of 84; the box of 6 packs the tray of 24 because 6 is a factor of 24 (four boxes exactly); the bill of 440 splits into 20s because 20 is a factor of 440 (22 shares). The learner who asks 'does it divide?' — and can ANSWER by structure, not by trial — moves from computing to knowing, and every later chapter leans on the knowing: fractions simplify by common factors, ratios scale by them, and Chapter 6's primes are the factors' atoms.",
          where: "Packing (which box sizes fit the tray); splitting (which share counts work); simplifying fractions (Module 1's engine, exposed); the primes of Chapter 6 (numbers with the fewest factors).",
          connects: "Chapter 4's clean divisions (remainder zero), collected; Chapter 3's arrays (the factors ARE the rectangle shapes); Chapter 6's primes and composites are classified BY their factor counts.",
          how: "Find the factors of 24 by the candidate test, in order: 1 (24 ÷ 1 = 24 ✓), 2 (÷ 2 = 12 ✓), 3 (÷ 3 = 8 ✓), 4 (÷ 4 = 6 ✓), 5 (÷ 5 = 4 r 4 ✗), 6 (÷ 6 = 4 ✓ — already met, as the mirror shows) — and the list is complete: 1, 2, 3, 4, 6, 8, 12, 24. Say the sentence: 'a factor divides cleanly; a non-factor leaves a remainder; the list is the number's anatomy.'",
        },
        {
          term: "Array rectangles and mirrored pairs — the factor hunt",
          what: "Every factor pair IS an array rectangle: 24 = 1 × 24 (one row of twenty-four), 2 × 12, 3 × 8, 4 × 6 — four rectangles, four pairs. And the pairs MIRROR: as the first factor climbs (1, 2, 3, 4...), the second falls (24, 12, 8, 6...), and they meet at the square root (√24 ≈ 4.9 — between 4 and 5, so the hunt stops at 4: every pair beyond the mirror has already been found, as the mirror of an earlier pair). The hunt's rule: test candidates 1, 2, 3, ... up to the square root; each clean division gives BOTH members of a pair; stop when the candidate's square exceeds the number. For 24: test 1 (pair 1 × 24), 2 (2 × 12), 3 (3 × 8), 4 (4 × 6) — then 5 fails and 5² = 25 > 24: the hunt is done, four pairs, eight factors.",
          why: "Because the mirror halves the work: a naive factor hunt of 60 tests every candidate to 60; the mirrored hunt stops at 8 (√60 ≈ 7.7 — test 1, 2, 3, 4, 5, 6; 7 fails; 8² = 64 > 60: done — pairs 1 × 60, 2 × 30, 3 × 20, 4 × 15, 5 × 12, 6 × 10, and the twelve factors are found in six tests instead of fifty-nine). The mirror is also the square root's meaning made practical: factors come in pairs straddling it, and a PERFECT SQUARE has one unpaired factor — the root itself (36 = 6 × 6: the pair meets, and the factor count is ODD — 1, 2, 3, 4, 6, 9, 12, 18, 36 is nine factors). The hunt is the chapter's core craft, and Lesson 3's divisibility tests will make its candidates fast.",
          where: "Factor lists for packing and splitting; the perfect-square test (odd factor count); the foundation for Chapter 6's prime hunt (the same stopping rule, sharpened).",
          connects: "Chapter 3's arrays — the pairs ARE shapes; Module 1 Chapter 7's square roots — the mirror's centre; Chapter 6's primality test is this hunt with the sharpest possible outcome (only one pair).",
          how: "Hunt the factors of 60 by the mirror: test 1 (1 × 60), 2 (2 × 30), 3 (3 × 20), 4 (4 × 15), 5 (5 × 12), 6 (6 × 10) — 7 fails (60 ÷ 7 = 8 r 4), and 8² = 64 > 60: stop. Factors: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60 — twelve factors, six pairs, six tests. Then the square: hunt 36 — pairs 1 × 36, 2 × 18, 3 × 12, 4 × 9, and 6 × 6 (the mirror MEETS): nine factors, an odd count — the perfect square's signature.",
        },
        {
          term: "Multiples — the times-tables' rows",
          what: "A MULTIPLE of a number is that number times any whole number: the multiples of 6 are 6, 12, 18, 24, 30, 36... — the six-times table read as a list, the skip-counting chain (count by sixes). Every number is a multiple of itself and of 1 (6 = 1 × 6 — the table's first entry), and the chain never ends (there is no last multiple — the table's rows go on forever). The relationship with factors is the two-sided coin: 4 is a factor of 24 exactly when 24 is a multiple of 4 — 'divides into' said from each end. The first ten multiples of any small number are the head's skip-counting: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40.",
          why: "Because multiples are the scheduling and packing lists the market runs: the delivery days (multiples of 4), the pack counts (multiples of 6), the takings that split into 20s (multiples of 20). The head-road is skip-counting with landmarks (the 4s pass 20, 40, 60 — the twenties every fifth hop), and the at-sight tests (Lesson 3) make membership instant: is 348 a multiple of 4? The last-two-digits test says yes (48 ÷ 4 clean). The factor-multiple coin also pre-loads the fraction chapter's logic: a common denominator is a common MULTIPLE; simplification divides by a common FACTOR — the two structural tools, met as one relationship.",
          where: "Calendars and schedules (the delivery days); pack and batch counts; the denominators that fractions share (Module 1's meeting grounds — the LCM, next lesson); every 'does it divide?' question read from the other side.",
          connects: "Chapter 3's tables, read as lists; Chapter 4's clean divisions, collected from the dividend's side; the LCM (next lesson) is the first SHARED row of two tables.",
          how: "Skip-count the first ten multiples of 6 (6, 12, 18, 24, 30, 36, 42, 48, 54, 60) and of 4 (4, 8, 12, 16, 20, 24, 28, 32, 36, 40); mark where they first MEET (12 — the LCM, previewed). Then the coin, said both ways: '4 is a factor of 24; 24 is a multiple of 4 — one fact, two readings.' Then the membership tests at sight: is 56 a multiple of 7? (7 × 8 = 56 ✓); is 50 a multiple of 6? (6 × 8 = 48, 6 × 9 = 54 — no).",
        },
        {
          term: "The coin — factor and multiple, one relationship",
          what: "The chapter's unifying picture: 'a factor of' and 'a multiple of' are one relationship read from its two ends — 3 is a factor of 12; 12 is a multiple of 3; both sentences report the SAME fact (3 × 4 = 12). The smaller number is the factor; the larger is the multiple — except that every number is both a factor of itself and a multiple of itself (12 = 1 × 12: 12 is a factor of 12, and a multiple of itself in the table's first row), and 1 is a factor of everything while nothing except 0... the clean statement: 1 is a factor of every number, and every number is a multiple of 1. The coin's discipline in speech: NEVER say '3 is a multiple of 12' or '12 is a factor of 3' — the factor is the smaller side (the divider), the multiple the larger (the divided-into).",
          why: "Because the beginner's most common structural error is the coin flipped: calling 12 a factor of 3 (the big number named as the divider), which scrambles every later use — the fraction that simplifies by 'the factor 12' when 12 divides neither part; the LCM searched among factors instead of multiples. The fix is the size-and-role sentence: 'factors are at most the number; multiples are at least the number' — a factor of 12 cannot exceed 12, a multiple of 3 cannot fall below 3 — and the one fact (3 × 4 = 12) said from both sides until both readings are automatic. The coin also prepares the algebra's 'divides' symbol (3 | 12) and the number theory the machine's world runs on.",
          where: "Every structural statement in the course ahead: common denominators (multiples), simplification (factors), ratios (both); the number theory of Chapter 6 and the machine's divisibility checks.",
          connects: "Chapter 3's factors and Chapter 4's dividends, unified; the vocabulary fix that prevents the flipped coin; Chapter 6's primes are defined by the factor side of the coin (exactly two factors).",
          how: "Say five facts from both sides of the coin: '5 × 6 = 30: 5 is a factor of 30; 30 is a multiple of 5. 6 is a factor of 30; 30 is a multiple of 6.' Then the boundary cases: '12 is a factor of 12 and a multiple of 12 (12 × 1 = 12 × 1).' '1 is a factor of 30; 30 is a multiple of 1.' Then the flip-test, corrected aloud: 'Is 8 a multiple of 64? NO — 64 is a multiple of 8; 8 is a factor of 64 (8 × 8 = 64).' The size-and-role sentence settles every flip.",
        },
      ],
      figure: {
        file: "fm_m2_ch5_fig1_anatomy.png",
        caption: "Figure 2.13 — The anatomy: the tray of 24 as four array rectangles (1 × 24, 2 × 12, 3 × 8, 4 × 6 — every pair a shape); the mirrored pairs drawn as a ladder meeting at the square root (√24 between 4 and 5 — the hunt stops at 4); the multiples of 6 as the table's row (6, 12, 18, 24, 30...); and the coin — '3 is a factor of 12; 12 is a multiple of 3' — one fact, two readings.",
        reading: [
          "Reading the picture: the top panel is the tray of 24 in its four rectangles, each labelled with its pair — the factors are the shapes the number can take, and the caption: 'the list stops where the clean divisions do.'",
          "Read the middle panel as the mirror: the pairs (1, 24), (2, 12), (3, 8), (4, 6) drawn on two ladders converging — the first factors climbing, the second falling — meeting between 4 and 5 (the square root's position marked). The stopping rule printed beneath: 'test to the square root; each clean division gives both members; stop when the square exceeds.'",
          "Use the bottom panels as the multiples and the coin: the skip-counting chain of 6 running right (a row of the times-table, unending), and the coin drawn as ONE fact with two labels — 3 × 4 = 12, the 3-side reading 'factor,' the 12-side reading 'multiple' — with the size-and-role sentence: 'factors at most the number; multiples at least the number.'",
        ],
      },
      exercise: {
        title: "Exercise — Hunts, chains, and the coin",
        task: "Part one: hunt the factors of 60 by the mirror — candidates tested in order, both members of each pair written, the stop said. Part two: skip-count the first ten multiples of 4, and mark the first two shared rows with the multiples of 6. Part three: the coin, both readings of 5 × 8 = 40 and 7 × 9 = 63 — and the flip-test corrected: 'Is 9 a multiple of 63?'",
        hint: "60's pairs: 1 × 60, 2 × 30, 3 × 20, 4 × 15, 5 × 12, 6 × 10 (7 fails; 8² = 64 > 60): twelve factors. Multiples of 4: 4...40; shared with 6: 12, 24. Coin: 5 and 8 are factors of 40; 40 is a multiple of each. 7 and 9 are factors of 63. Flip: NO — 63 is a multiple of 9; 9 is a factor of 63.",
        solution: [
          "The hunt of 60: test 1 (pair 1 × 60), 2 (2 × 30), 3 (3 × 20), 4 (4 × 15), 5 (5 × 12), 6 (6 × 10) — then 7 fails (60 = 7 × 8 + 4) and 8² = 64 > 60: STOP. Factors: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60 — six pairs, twelve factors, found in six tests by the mirror.",
          "The multiples of 4: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40 — and the shared rows with the 6s (6, 12, 18, 24, 30...): 12 first, then 24 — the common multiples, with the least (12) previewed for Lesson 2.",
          "The coin: 5 × 8 = 40 — '5 is a factor of 40, and 40 is a multiple of 5; 8 is a factor of 40, and 40 is a multiple of 8 — one fact, four readings.' 7 × 9 = 63 — both 7 and 9 are factors of 63; 63 is a multiple of each. The flip-test: 'Is 9 a multiple of 63?' NO — the size and roles are reversed: 9 is the FACTOR (the divider); 63 is the MULTIPLE (the divided-into). Factors at most the number; multiples at least the number — the sentence settles every flip.",
        ],
      },
    },
  ],

};
