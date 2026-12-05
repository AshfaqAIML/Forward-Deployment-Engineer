// Course 2 (fm) — Module 1 Chapter 7 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the columns, the point, the greetings — tested from dissecting to rounding with direction to the module's close. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Dissect 7,504 and 3.06, every digit's contribution named (including the held seats).", hint: "7,504 = 7,000 + 500 + 0 + 4 — seven thousands, five hundreds, no tens (seat held), four ones. 3.06 = 3 + 0.0 + 0.06 — three ones, no tenths (seat held!), six hundredths." },
      { q: "B2. Read by periods: 5,300,000; 90,060. Write from words: 'four hundred thousand, seventy'.", hint: "'Five million, three hundred thousand'; 'ninety thousand, sixty' (90 | 060 — the ones-period's own little number). 400,070 (400 | 070: two seats held)." },
      { q: "B3. Round, deciding digit named: 3,482 to the nearest hundred; 3,482 to the nearest thousand; 0.64 to the nearest tenth.", hint: "Hundreds: the tens' 8 says UP → ≈ 3,500. Thousands: the hundreds' 4 says STAY → ≈ 3,000. Tenths: the hundredths' 4 says STAY → ≈ 0.6." },
    ],
    intermediate: [
      { q: "I1. The erase-test on: 607's 0; 50,050's zeros (each singly); 0.04's leading zero; 8.90's final zero.", hint: "607's 0 — load-bearing (67: 540 lost). 50,050: the hundreds' 0 load-bearing (50,050 → 5,050 without it); the final 0 load-bearing (50,05 is illegal — the ones' seat). 0.04's leading 0 — costume... the honest read: the ones-column's 0 is required by the point's placement (0.04 vs .04 — both seen; the 0 clarifies but the value stands): costume. 8.90's final 0 — costume (8.9 unchanged)." },
      { q: "I2. Compare, deciding column named, aligned at the point: 7,707 vs 7,770; 0.8 vs 0.79; 15.3 vs 14.9; 0.045 vs 0.046.", hint: "The tens... the ones decide? — aligned: thousands tie, hundreds tie, TENS: 0 < 7: 7,707 < 7,770. Tenths: 8 > 7: 0.8 > 0.79. Tens: 1 = 1... ones: 5 > 4: 15.3 > 14.9. Thousandths: 5 < 6: 0.045 < 0.046 (tenths tie, hundredths tie, the third place decides)." },
      { q: "I3. Round 12,547 three ways (nearest hundred, thousand, ten-thousand), and 0.055 to the nearest hundredth (the convention case).", hint: "Hundreds: tens' 4 stays → ≈ 12,500. Thousands: hundreds' 5 UP → ≈ 13,000. Ten-thousands: thousands' 2 stays → ≈ 10,000. 0.055: the thousandths' 5 → UP → ≈ 0.06 (the halfway convention, on the decimal side)." },
    ],
    challenging: [
      { q: "C1. The greeting suite: the measurement 6.348 m — invoice (nearest hundredth), order (to cover, nearest tenth), and headline (nearest whole); each with its deciding digit or direction named and its statement attached.", hint: "Invoice: thousandths' 8 UP → ≈ 6.35 m, nearest hundredth. Order: fair would be 6.3 (hundredths' 4 stays) but the job must cover → order 6.4 m, to cover. Headline: tenths' 3 stays → ≈ 6 m, nearest whole. Three greetings, three precisions, two directions — all honest by statement." },
      { q: "C2. The big order: 247,000 jars, to be reported to the market committee (nearest hundred-thousand), provisioned for the stall's month (to cover, nearest ten-thousand), and headlined in the newsletter (nearest thousand — already there?). Then write the committee's other figure: 'one million, two hundred thousand, thirty'.", hint: "Report: ten-thousands' 4 stays → ≈ 200,000, nearest hundred-thousand. Provision: nearest ten-thousand is 250,000 (thousands' 7 UP) — and to cover confirms it: order 250,000. Headline: 247,000 is already a thousand-multiple: ≈ 247,000, nearest thousand (no change needed). Write: 1,200,030 (1 | 200 | 030)." },
      { q: "C3. Essay: the costume system and the honest greeting. Tell how place value's single trick (each place ten times its neighbour, both directions from the point) writes every number compactly; how the placeholder's wall and the periods make the big numbers safe and readable; and how rounding — rule, direction, statement — turns every costume into an honest greeting; close with the module's sentence: 'seven chapters, one number-sense — the numbers owned, dressed and greeted, and the operations waiting to set the columns in motion.'", hint: "The trick: ten symbols, positions carrying value, both directions from the ones (millions left, thousandths right) — every number the world presents, in a few digits. The safety: interior zeros hold seats (the erase-test's wall), periods group the reading, the point aligns the arithmetic. The greetings: the next digit decides, the story chooses the direction (cover or fair), the statement completes the honesty. The sentence: the module's crafts — count, record, walk, place, claim, sort-and-range, dress-and-greet — gathered into the number-sense Module 2 computes with." },
    ],
  },

  revision: [
    "Place value: the position trick — each place is worth ten times its right-hand neighbour (and one-tenth, right of the point).",
    "Ten digits (0-9) write every number: the ladder's endless rungs, all in compact costumes.",
    "The dissection: 4,307 = 4,000 + 300 + 0 + 7 — every digit's contribution named; the rebuild is the check.",
    "The zero-placeholder: interior and point-left zeros hold seats (407 → 47: 360 lost); leading and point-right-trailing wear costume (007 = 7; 8.90 = 8.9).",
    "The erase-test: erase the zero — value changed? Load-bearing. Unchanged? Costume. One second, every zero.",
    "Periods: three-digit groups read as their own little numbers — 2,400,000 = 'two million, four hundred thousand'; 84,020 = 'eighty-four thousand, twenty'.",
    "Words to digits: 'three hundred fifty thousand, two hundred four' → 350,204 — the zeros' seats held by the words' silences.",
    "The decimal point: the ones-column's hinge — leftward by tens, rightward by tenths; 3.25 = 3 + 2/10 + 5/100.",
    "Money's home: the pound in the ones, 10p in the tenths, 1p in the hundredths; two places always — the precision stated in the costume.",
    "Comparing: aligned at the point, first difference decides, leftmost live column first — 'more digits never wins' (0.3 > 0.299).",
    "Rounding's rule: the next digit decides — 5 or more rounds up, 4 or less stays; the line-picture: snapping to the nearer multiple.",
    "The halfway convention: exactly-5 rounds UP (2.25 → 2.3) — a shared tie-breaker, not a nearness fact.",
    "The directions: FAIR (nearest — the report's representative) and COVER (deliberately up — the order that must not fall short); named with every rounding that carries intent.",
    "The precision statement: '≈ 4,300, to the nearest hundred' — no rounded number travels without it; the statement is the honesty.",
    "The module's crafts: count (Ch 1) · record (Ch 2) · walk (Ch 3) · place (Ch 4) · claim (Ch 5) · sort-and-range (Ch 6) · dress-and-greet (Ch 7) — one number-sense.",
    "The road ahead: Module 2's four operations are this chapter's columns set in motion — carries and borrows, the ten-for-one exchanges.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the whole data world runs on this chapter — every column's TYPE is a place-value decision (INTEGER for counts, DECIMAL(10,2) for money: the two-place convention, schema-enforced), the rounding of every report is the greeting craft with its statement ('to 2 dp' — the precision in the column spec), and the cover-vs-fair distinction is the provisioning-vs-reporting discipline (capacity plans rounded up, dashboards rounded nearest — and never the twain confused). The placeholder's wall is the fixed-width field's law (the ID '007' where the leading zeros are convention, the interior zeros value), and the period-craft reads the industry's own scale: the 2.4M-row table, the 350K-user report.",
    "Programming: the machine counts in the same trick, base two — Course 1's binary is this chapter's system with two symbols, and every type (int8, int32, float64) is a column-count with a wall (overflow: the place that runs out of digits). The rounding functions are the greeting craft, compiled — but the machine's default (round-half-to-even, the banker's convention) DIFFERS from the school rule (half-up), and the engineer who rounds money must know which convention the language applies (the discrepancy is pennies by the million). The string-formatting of every number ('%.2f') is the precision-statement, written in code.",
    "Data work: every metric's display precision is a place-value choice (revenue to 2 dp, rates to 4, counts exact), and the rounding of analysis is the honesty clause of reporting — the dashboard that shows 33.3% (repeating, rational) and the one that shows 33.33% are both honest BY STATEMENT, and the bare 33% without its scale is the ambiguity that misleads. The big-number reading (periods) is the K/M abbreviation culture — the analyst's '2.4M sessions' is 2,400,000, period-read and costume-shortened.",
    "AI: the models' parameters are counted in the periods' territory — the 7B model (seven billion: 7,000,000,000, the period-craft at industry scale), the context windows in K and M tokens — and the training logs round every metric (loss to 4 dp, throughput to the nearest whole) with the precision-statements the field reads fluently. The quantisation of model weights (16-bit to 4-bit) is place-value engineering itself: how many columns the costume keeps, and what the rounding between them costs — this chapter's craft, at the frontier.",
    "Your next step in the course: Module 2 — Basic Arithmetic, already built and waiting: the four operations (addition, subtraction, multiplication, division), factors and multiples, primes, order of operations, and estimation — every one of them this chapter's place-value system in motion. The columns you now own are about to start moving.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "7,504 = 7,000 + 500 + 0 + 4 — seven thousands, five hundreds, NO TENS (the seat held by the placeholder), four ones. Rebuilt: the check closes it.",
        "3.06 = 3 + 0.0 + 0.06 — three ones, NO TENTHS (the seat held — without it, 3.6 is a different number), six hundredths. Two anatomies, three held seats between them: the placeholder's work, seen.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "5,300,000 — periods 5 | 300 | 000: 'five million, three hundred thousand.' 90,060 — periods 90 | 060: 'ninety thousand, sixty' (the ones-period read as its own number: 'sixty', the leading 0 silent).",
        "'Four hundred thousand, seventy' — 400 | 070 → 400,070: the zeros' seats held by the words' silences ('seventy' is 0-7-0 in the ones-period, the hundreds' seat held).",
      ],
    },
    {
      ref: "B3",
      answer: [
        "3,482 to the nearest hundred: the deciding digit is the tens' 8 (5 or more): UP → ≈ 3,500.",
        "3,482 to the nearest thousand: the hundreds' 4 (4 or less): STAY → ≈ 3,000. 0.64 to the nearest tenth: the hundredths' 4: STAY → ≈ 0.6. Three roundings, three deciding digits, three greetings — precisions ready to state.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "607's 0 — erased gives 67: the value changes by 540: LOAD-BEARING. 50,050's zeros, each singly: the hundreds' 0 — erased gives 5,050: changes: LOAD-BEARING; the final 0 — erased gives 50,05: an illegal shape (the ones' seat unheld): LOAD-BEARING.",
        "0.04's leading 0 — the value stands at .04 (both notations seen in the wild): COSTUME (clarifying, not load-bearing). 8.90's final 0 — 8.9 unchanged: COSTUME. The tally of the load-bearing: three seats, over five hundred of value held — the wall, audited.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "7,707 vs 7,770 — aligned: thousands tie (7 = 7), hundreds tie (7 = 7), the TENS decide (0 < 7): 7,707 < 7,770.",
        "0.8 vs 0.79 — the TENTHS decide (8 > 7): 0.8 > 0.79 (the 9 hundredths cannot appeal). 15.3 vs 14.9 — the TENS tie (1 = 1), the ONES decide (5 > 4): 15.3 > 14.9. 0.045 vs 0.046 — tenths tie, hundredths tie, the THOUSANDTHS decide (5 < 6): 0.045 < 0.046 — the comparison that falls to the third place, by first-difference rule, not by length.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "12,547: to the nearest hundred — the tens' 4: STAY → ≈ 12,500. To the nearest thousand — the hundreds' 5: UP (the halfway-family case) → ≈ 13,000. To the nearest ten-thousand — the thousands' 2: STAY → ≈ 10,000.",
        "0.055 to the nearest hundredth: the thousandths' 5 — the exactly-halfway case on the decimal side, resolved by the convention: UP → ≈ 0.06. Four roundings, every deciding digit named, the convention stated where it fired.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The invoice: to the nearest hundredth — the thousandths' 8 (5 or more): UP → ≈ 6.35 m, 'to the nearest hundredth' (the two-place standard, the statement attached).",
        "The order: to the nearest tenth, TO COVER — the fair greeting would be 6.3 (the hundredths' 4 says stay), but the job must not fall short: round UP deliberately → ORDER 6.4 m, 'to cover' (ten centimetres of spare against a shortfall's wasted job: the direction, named).",
        "The headline: to the nearest whole — the tenths' 3: STAY → ≈ 6 m, 'about six metres, to the nearest whole' (the story's scale, honestly stated). One value, three greetings, two directions — every one honest by its statement.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The report (fair, nearest hundred-thousand): the ten-thousands' 4 says STAY → ≈ 200,000, 'to the nearest hundred-thousand' — the committee's honest representative (47,000 away, and the statement says so by its scale).",
        "The provision (to cover, nearest ten-thousand): the thousands' 7 says UP → 250,000 — and the cover-direction confirms it: ORDER 250,000 ('to cover': three thousand spare against a month's shortfall).",
        "The headline (nearest thousand): 247,000 is ALREADY a multiple of a thousand — ≈ 247,000, 'nearest thousand' (the greeting that changes nothing, the statement still attached). And the committee's other figure written: 'one million, two hundred thousand, thirty' → 1 | 200 | 030 → 1,200,030.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The single trick: ten symbols, positions carrying value — each place ten times its right-hand neighbour, and (across the point) one-tenth — so the same four digits that write 4,307 write its mirror 0.4307... the honest statement: one system, both directions, from the ones-column's hinge. Every number the world presents — the stall's takings to the city's population to the machine's billion — wears this costume: a few symbols, any value, the ladder's every rung dressed.",
        "The safety and the reading: the placeholder's wall (interior zeros hold seats — the erase-test's one-second audit; a dropped 0 is a tenfold error wearing a number's shape) and the periods' rhythm (three-digit groups, each read as its own little number: the millions readable at a glance, the K/M abbreviations the digital world's shorthand). The point aligns the arithmetic — the same-column discipline that compares and (in Module 2) computes.",
        "The honest greetings: rounding is not sloppiness but declared precision — the next digit decides (5-up the world's tie-breaker), the story chooses the direction (fair for reports, cover for orders: the distinction named, never guessed), and the statement completes the honesty ('≈ 6.35, nearest hundredth': the greeting that tells the reader what it is). An unstated rounding is a small lie that compounds; a stated one is the measurement chain's second half, working.",
        "And the module's sentence, closed: seven chapters, one number-sense — the numbers counted (Ch 1), recorded (Ch 2: zeros as facts), walked (Ch 3: direction), placed (Ch 4: the in-between), claimed (Ch 5: every point), sorted and ranged (Ch 6: the line's language), dressed and greeted (Ch 7: the costumes and the honesty) — and the operations of Module 2 waiting to set the columns in motion. The foundation is complete; the arithmetic begins.",
      ],
    },
  ],

};
