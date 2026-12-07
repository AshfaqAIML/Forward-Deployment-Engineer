// Course 2 (fm) — Module 1 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (the natural numbers; zero arrives; the
// whole numbers complete).
// Arithmetic in scripts/fm_m1_math_check.py (set memberships, counts).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "Natural Numbers and Whole Numbers",
    coverTitle: "Natural Numbers and Whole Numbers",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 2 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's counting numbers — now zero arrives, and the first number system stands complete",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 2: Natural Numbers and Whole Numbers · FDE Academy",
    intro: {
      para: "Chapter 1 built the ladder: 1, 2, 3, ... — the counting numbers, starting at one, running forever. This chapter gives the ladder its foundation stone and its official names. The NATURAL numbers are the counting numbers under their formal title — the numbers of nature and of counting, 1, 2, 3, ... And then the chapter's guest of honour: ZERO — the number that answers 'how many when there are none?' The empty tray is not 'no answer'; it is the answer ZERO, and admitting it beneath the one-rung completes the course's first number system: the WHOLE numbers, 0, 1, 2, 3, ...",
      para2: "The stall supplies every case. The sold-out tray (zero rolls — a count, not a failure); the pre-opening till (zero customers, the day's count honestly begun); the order that arrives empty (zero jars — the stock card's most important entry, because it triggers the reorder); and the 'sold out' sign itself, which is the numeral 0 doing commercial work. The chapter also meets zero's two jobs — as an amount (none) and as a placeholder (the 0 in 407, which holds a position while adding nothing) — and gives them their first careful separation, because Chapter 7's place value will need that clarity.",
      para3: "Three lessons carry the chapter. Lesson 1 names the natural numbers and meets zero as a count — the empty tray's honest answer, with the one-to-one matching that proves it (every roll pairs with... nothing; the count of an empty group is the number after none are left). Lesson 2 completes the whole numbers and maps the two systems' relationship (naturals = whole minus zero; the containment picture), with zero's two jobs separated. Lesson 3 runs the systems at work: the day's counts starting at zero and climbing, the zero-entries that matter in records, and the questions the whole numbers can and cannot answer (what lies below zero? — Chapter 3's cliffhanger).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the first number systems — natural, whole, zero, empty set, placeholder — is the language every later system (integers, fractions, reals) will be defined against and extended from.",
    workedIntro: "The worked examples run the stall's zero-moments: the sold-out tray's honest count; the day's customer record from opening zero to closing total; and the stock card where a zero-entry (not a blank) triggers the reorder — each one the whole numbers at work.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Name the natural numbers: 1, 2, 3, ... — the counting numbers, Chapter 1's ladder, now with their formal title.",
    "Say what zero IS: the answer to 'how many when none?' — the count of the empty tray, a number, not a blank.",
    "Prove zero is a count by matching: the empty group pairs with no words; its count is the word before 'one'.",
    "List the whole numbers: 0, 1, 2, 3, ... — the naturals plus zero, the first complete number system.",
    "State the two systems' relationship exactly: the naturals are the whole numbers without zero; the wholes CONTAIN the naturals.",
    "Separate zero's two jobs: as an AMOUNT (none — the empty tray) and as a PLACEHOLDER (the 0 in 407, holding a position, adding nothing).",
    "Start a count at zero and climb: the day's record from opening (0 customers) to the running total.",
    "Write zero-entries in records honestly: '0' where the count is none — never a blank, never a dash-with-meaning-assigned.",
    "Say why the zero-entry matters commercially: sold-out trays trigger bakes; empty bins trigger orders; the 0 is information.",
    "Recognise the whole numbers' edges: a first member (0), no last member — and the question below zero, left for Chapter 3.",
    "Use the number-line sketch with zero included: the marks from 0, the naturals one step up, the whole numbers from the start.",
  ],

  familiar: {
    paras: [
      "Saturday, 4 p.m., the busiest day's end. A customer points at the last tray: 'Any rolls left?' Amara looks: the tray is empty — not nearly empty, not 'a few crumbs' — EMPTY. And her answer is a number: 'Zero.' The customer nods and orders juice instead; the stock card gets its final entry of the bake — 'tray 4: 0' — and Amara starts the evening's bake plan from that zero. Ben, watching, asks the question this chapter exists to answer: 'Is zero really a number? It's... nothing.' Amara smiles. 'The tray's count is none. How many is none? ZERO. The answer exists, it is exact, and my whole evening is planned on it.'",
      "The proof, shepherd-style, comes at the till. The afternoon's customer tally: every customer who entered got one stroke — and between 3 and 3:30, the card shows a gap in the strokes... no: the card shows a BUNDLE-SPACE with no strokes in it, and Amara's record for that half-hour is not 'blank' (which might mean 'forgot to count') but a deliberate '0' — zero customers, honestly counted. The matching proves it: in that half-hour, no customer paired with any stroke — no words spoken, no touches made — and the count of that empty half-hour is exactly the word before 'one': zero. A blank is an unknown; a zero is a fact.",
      "And the day's ledger closes on the whole numbers' shape. The customer count began at opening: 0 — the honest start, before anyone entered. Then 1 (the first customer), 2, 3, ... up to the closing total. Every count the stall runs lives on 0, 1, 2, 3, ... — the whole numbers — and the chapter names that list completely: the naturals (1, 2, 3, ...: the counting numbers) plus zero (the empty-tray number) equal the wholes. One question hangs at the ledger's edge, and Amara leaves it there deliberately: the till ran 20 short on Tuesday — a count BELOW zero? 'That,' she says, 'is Wednesday's story' — Chapter 3's cliffhanger, planted now, paid later.",
    ],
    transition: "We begin with the ladder from Chapter 1 — now wearing its formal name — and the guest waiting beneath its first rung.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The naturals named, and zero earned",
      paras: [
        "This lesson gives the counting numbers their official title and admits the number beneath them. The NATURAL numbers are 1, 2, 3, ... — Chapter 1's ladder, formal name attached, the numbers every count climbs. And ZERO is earned, not announced: the empty tray's count, proven by the matching test (no things, no words, and the answer is the word before 'one'), taking its place as the smallest whole number — the foundation stone the ladder stands on.",
      ],
      concepts: [
        {
          term: "The natural numbers — the counting ladder, formally named",
          what: "The NATURAL NUMBERS are 1, 2, 3, 4, 5, ... — exactly Chapter 1's counting numbers, now with their formal title: the numbers that answer every 'how many?' of things that ARE there. They begin at 1 (the smallest natural number: one thing), continue by 'plus one' forever (no largest — the endlessness test still holds), and every count from Chapter 1's craft lands on one of them. The name is a convention with a dispute worth one sentence: some books include zero among the naturals, some do not — this course uses the common convention NATURALS = FROM 1, and says so plainly whenever it matters (which is rarely, because the system that matters below 1 has its own name, next concept).",
          why: "Because formal names are how mathematics keeps its systems straight: 'the counting numbers' is the everyday phrase, 'the natural numbers' is the term the later systems (integers, rationals, reals) will be defined against — and the learner who meets the name now, attached to a list they already own, gains the vocabulary without any new learning burden. The convention note (zero in or out) is honesty, not pedantry: the learner who meets 'N includes 0' in another book will not be confused, because this course said the dispute exists and named its own choice.",
          where: "Every count of things present; list positions (1st, 2nd, 3rd); the amounts of the everyday world from one upward.",
          connects: "Chapter 1's ladder, titled; the whole numbers (next concepts) = naturals + zero; Chapter 3's integers = wholes mirrored below zero; every later system extends this one.",
          how: "Say the system three ways, once each: by list ('the naturals: 1, 2, 3, ...'), by test ('every count of a non-empty group lands on a natural number'), by edges ('smallest: 1; largest: none — plus one always beats'). Then the convention sentence, said plainly: 'some books start the naturals at 0; this course starts them at 1 — and the from-zero system has its own name: the whole numbers, next.'",
        },
        {
          term: "Zero — the empty tray's honest answer",
          what: "ZERO is the answer to 'how many when there are none?' — the count of the EMPTY group. The sold-out tray's count is zero; the pre-opening till's customer count is zero; the empty bin's jar count is zero. The matching view earns the number: counting pairs things with number words — and for the empty tray, the pairing is over before it starts: no things, no words, and the count is the word BEFORE 'one': zero, written 0. Zero is a NUMBER (an amount — the amount none), not a blank, not 'nothing written down', not a failure to answer: it is the exact answer to an exactly-asked 'how many?'.",
          why: "Because 'is zero really a number?' is the beginner's most reasonable doubt, and the empty-tray matching settles it: the question 'how many rolls?' has a definite answer even when the tray is empty, and that answer orders, compares and computes like any number (zero is less than one; zero rolls plus three rolls is three rolls — arithmetic previewed, arriving in Module 2). Historically, zero is an INVENTION — cultures counted for millennia without it (Roman numerals have no zero; the symbol 0 and the idea 'none as a number' come from Indian mathematics, through Arabic, to Europe) — and the stall's records show why it was needed: commerce cannot run on blanks.",
          where: "Sold-out stock; empty periods in records; starting counts (the day at zero); the reorder triggers of commerce; the placeholder of Chapter 7.",
          connects: "Chapter 1's 'empty tray' preview, paid off; the whole numbers (next concept); Chapter 7's place value will use zero's SECOND job (placeholder); Module 2's addition meets 'zero the identity'.",
          how: "Run the empty-tray count, formally: the question asked ('how many rolls?'), the matching attempted (no things to touch — the pairing is empty), the answer spoken ('zero') and written (0) on the stock card. Then the record honesty-check: beside it, write a BLANK and a dash — and say why neither will do: 'a blank might mean forgot; a dash might mean not-applicable; 0 MEANS counted, and none.'",
        },
        {
          term: "Zero's two jobs — the amount and the placeholder",
          what: "Zero does two different jobs, and the chapter separates them now, before Chapter 7 needs the clarity. JOB ONE — THE AMOUNT: zero as 'none' — the empty tray, the zero count, the honest record entry ('tray 4: 0'). JOB TWO — THE PLACEHOLDER: zero inside a numeral, holding a position while adding nothing — the 0 in 407 is not 'no hundreds' or 'none'; it holds the tens-column's place so the 4 sits in the hundreds and the 7 in the ones: remove it (47) and the number collapses from four-hundred-seven to forty-seven. Same digit, completely different employment — and every confusion between the two shows up later as a place-value error, which is why the separation happens here.",
          why: "Because the two jobs fail differently when confused: the amount-zero written in a record ('0 customers') states a fact; the placeholder-zero omitted from a numeral ('407 written 47') destroys a value — and the beginner who thinks 'zero means nothing, so it can be dropped' has mixed the jobs. The stall meets both daily: the stock card's 0 (amount) and the price tag's 4.05 (placeholder — remove that 0 and 4.5 is a different price). The separation also pre-loads Chapter 7's whole place-value system, which runs on placeholder-zeros by the dozen, and Module 1's own history note: the amount-zero was invented first (records), the placeholder-zero second (numerals) — two inventions, one symbol.",
          where: "Amount-zero: empty stock, zero counts, starting states, reorder triggers. Placeholder-zero: every numeral with an empty column (407, 4.05, 2,050); Chapter 7's columns.",
          connects: "Chapter 7's place value (the placeholder's full system); Module 2's zero-the-identity (the amount job, met by the operations); the history of the digit (amount first, placeholder later).",
          how: "Sort six zeros into their jobs: 'tray: 0 rolls' (amount); the 0 in 309 (placeholder — hold the tens); 'customers today: 0' (amount); the 0 in 5.08 (placeholder — the hundredths' position); 'batches remaining: 0' (amount — the reorder); the 0 in 2,050 (placeholder). Then the collapse-test on one placeholder: write 407, erase the 0, read the result (47) — 'one digit, four hundred and sixty gone: the placeholder holds VALUE's place.'",
        },
      ],
      figure: {
        file: "fm_m1_ch2_fig1_zero.png",
        caption: "Figure 1.4 — Zero earned and the systems named: the natural numbers as Chapter 1's ladder (1, 2, 3, ... — formal title attached); the empty tray's matching (no things, no words — the answer is the word before 'one': 0); the whole numbers complete (0, 1, 2, 3, ... — the naturals plus their foundation stone); and zero's two jobs — the amount ('tray: 0') against the placeholder (407 → erase the 0 → 47: four hundred and sixty of value held).",
        reading: [
          "Reading the picture: the left panel is the ladder from Chapter 1, now titled NATURAL NUMBERS, with its first rung (1) and its endlessness arrow — and beneath the rung, a new stone being set in place: 0, the foundation the ladder stands on.",
          "Read the centre panel as the earning: the empty tray drawn with the matching attempted — no arrows of touch (nothing to touch), the number-word line starting past it — and the answer arriving as the word before 'one': ZERO, spoken and written on the stock card. The caption: 'a blank is an unknown; a zero is a fact.'",
          "Use the right panel as the two jobs, side by side: the stock card's 'tray 4: 0' (AMOUNT — none, counted) against the numeral 407 with its middle 0 highlighted and a collapse-arrow to 47 (PLACEHOLDER — position held, 460 of value kept). The caption: 'same digit, different employment — the amount states a fact; the placeholder guards a position.'",
        ],
      },
      exercise: {
        title: "Exercise — Names, the earning, the two jobs",
        task: "Part one: state the naturals three ways — by list, by test, by edges — and the convention sentence about zero. Part two: run the empty-tray matching formally for a sold-out shelf: question, matching, answer spoken and written. Part three: sort five zeros into amount or placeholder — 'bins: 0'; the 0 in 506; 'rainfall today: 0 mm'; the 0 in 3.07; 'spare jars: 0' — then collapse-test the 506.",
        hint: "Part one: 1, 2, 3, ...; every non-empty count lands on one; smallest 1, no largest; 'some books include 0 — this course's naturals start at 1, and the from-zero system is the whole numbers.' Part two: 'how many?' — no things to pair — the count is zero, written 0, never a blank. Part three: amounts — bins 0, rainfall 0, spares 0; placeholders — 506's 0, 3.07's 0. Collapse: 506 → 56: four hundred and fifty of value held by that 0.",
        solution: [
          "The naturals, three ways: LIST — 1, 2, 3, 4, 5, ...; TEST — every honest count of a non-empty group finishes on a natural number (the ladder climbed); EDGES — smallest is 1 (one thing is the least you can count), largest is none (plus one beats every candidate). Convention: 'some books count 0 as natural; this course starts the naturals at 1 — and the system that starts at 0 has its own name: the whole numbers.'",
          "The empty-shelf earning: the question — 'how many jars on the shelf?'; the matching — the hand hovers over... nothing: no things to touch, no words to say, the pairing empty; the answer — the word before 'one': ZERO, spoken aloud, written 0 on the stock card. And the record discipline: a blank would mean 'unknown'; the 0 means 'counted, and none' — the exact answer, recorded.",
          "The sorting: AMOUNT — 'bins: 0' (none, counted), 'rainfall today: 0 mm' (none fell — a fact), 'spare jars: 0' (none left — the reorder). PLACEHOLDER — the 0 in 506 (holds the tens-column so 5 sits in hundreds, 6 in ones); the 0 in 3.07 (holds the tenths' position — 3.7 is a different number). The collapse-test: 506 without its 0 is 56 — four hundred and fifty of value, guarded by one digit: the placeholder's job, seen in one erasure.",
        ],
      },
    },
  ],

};
