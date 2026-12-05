// Course 2 (fm) — Module 1 Chapter 7 content, part C: Lesson 3
// (rounding: the rule, the directions, the precision statements;
// the module's close) + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — Rounding: the honest greeting, and the module's close",
      paras: [
        "The costume system is owned; this lesson teaches the greetings. ROUNDING is the craft of stating a number at a chosen precision, honestly: the rule (the next digit decides — 5 and up rounds up, 4 and less stays), the directions chosen by the story (cover vs fair), the precision declared with every rounded value ('≈ 4,300, to the nearest hundred'). The lesson closes the module: seven chapters of number-understanding gathered into working number-sense — and the course's next module (Basic Arithmetic) introduced as the natural continuation, its operations already half-met along the way.",
      ],
      concepts: [
        {
          term: "The rounding rule — the next digit decides",
          what: "To round a number to a chosen place: look ONE place to the right of the target — if that digit is 5 or more, round UP (the target digit increases by one); if 4 or less, STAY (the target digit unchanged). Then all places right of the target become zeros (or drop away, past the decimal point). 4,307 to the nearest hundred: the tens-digit is 0 (4 or less): STAY: 4,300. To the nearest ten: the ones-digit is 7 (5 or more): UP: 4,310. To the nearest thousand: the hundreds is 3: STAY: 4,000. The decimals, same rule: 2.2435 to the nearest tenth (the hundredths is 4: stay): 2.2; to the nearest hundredth (the thousandths is 3: stay): 2.24; to the nearest whole (the tenths is 2: stay): 2. And the up-case: 2.25 to the nearest tenth (the hundredths is 5: UP): 2.3 — the '5 rounds up' convention, stated plainly.",
          why: "Because rounding is the measurement chain's second half — the instrument greets the real value by rounding to its precision, and every report, receipt and headline rounds — and the rule must be mechanical (one digit consulted, one decision) or precision-statements become guesswork. The '5 rounds up' is a convention (the exactly-halfway case could go either way; the world agreed: up), and saying so plainly prevents the learner's 'but WHY up?' from becoming a stuck point. The rule's home on the number line: rounding to the nearest place is SNAPPING TO THE NEARER MULTIPLE — 4,307 snaps to 4,300 because 4,300 is nearer than 4,400 (43 away vs 93) — the line-picture behind the digit-rule.",
          where: "Every instrument's display; headlines and reports ('about 4,300'); estimates and order-of-magnitude checks; the tolerance zones of Chapter 6 (a rounding plus a ± statement).",
          connects: "Chapter 5's measurement chain (the greeting, formalised); Chapter 6's zones (rounded value + tolerance = the zone statement); Module 2 Chapter 8's estimation (rounding at speed, the first beat).",
          how: "Round 4,307 three ways, the deciding digit named: to the nearest hundred — the tens is 0: STAY: ≈ 4,300; to the nearest ten — the ones is 7: UP: ≈ 4,310; to the nearest thousand — the hundreds is 3: STAY: ≈ 4,000. Then 2.25 to the nearest tenth — the hundredths is 5: UP: ≈ 2.3 (the convention, said plainly). Four roundings, four digits consulted, four honest greetings.",
        },
        {
          term: "The directions — cover and fair",
          what: "Rounding has two DIRECTIONS, chosen by the story, not by the rule. FAIR rounding (the default): round to the NEARER value — the report's 'about 4,300', the receipt's honest total: the greeting that best represents. COVER rounding (the deliberate up): round so the result is ENOUGH — the order that must not fall short: 'I need 2.25 m to the nearest... order 2.3, because 2.2 does not cover.' The cover-cases: fabric ordered up (a shortfall wastes the job); time estimated up (better early than late); stock rounded up (the sold-out tray costs more than the spare roll). The fair-cases: reports, headlines, comparisons — where the nearest is the honest representative. The chapter's discipline: NAME THE DIRECTION with the rounding ('≈ 2.2, nearest' vs 'ordered 2.3, to cover') — the unnamed direction is the ambiguity that costs money.",
          why: "Because the two directions serve different masters, and confusing them is the working world's expensive habit: the order rounded FAIR (2.2) that leaves the job 5 cm short; the report rounded COVER ('about 100%') that flatters. The stall knows both: Amara rounds the fabric order UP (the awning must fit) and the day's report to the NEARER ('about 60 customers' — the honest greeting). The direction-naming ('to cover', 'to the nearest') is the precision-statement's second half — the greeting declares not just its precision but its intent — and Module 2's estimation chapter (the cover-instinct at speed) builds directly on this distinction.",
          where: "Orders and provisioning (cover); reports and headlines (fair); time estimates (usually cover); comparisons and analysis (fair, always).",
          connects: "Module 2 Chapter 8's estimation directions (cover vs fair, at speed); Chapter 6's tolerance zones (cover-rounding + tolerance = the safe order); the business module's margin thinking (rounding with intent).",
          how: "Choose and state the direction on four roundings: the fabric need 2.24 m for a job that must fit — 'order to COVER: 2.3 m' (the up-direction, named); the day's customers 63 for the report — 'nearest: about 60' (fair); the delivery time 47 minutes quoted to a customer — 'quote to COVER: about 50 minutes' (better early); the month's sales 12,480 for the comparison — 'nearest: about 12,500' (fair, the analysis's representative).",
        },
        {
          term: "The precision statement — the greeting's honesty clause",
          what: "Every rounded value carries its PRECISION, stated: '≈ 4,300, to the nearest hundred' — the statement that makes the greeting honest (the reader knows what was done). The statement's parts: the approximation mark (≈, never =, for a rounded value — Chapter 4's discipline, recalled), the precision ('to the nearest hundred/tenth/whole'), and where it matters, the direction ('to cover'). The un-stated rounding is the small lie that compounds: the report's bare '4,300' read as exact; the quote's bare '50 minutes' read as a promise. The working world's forms: 'to the nearest penny' (money's floor), 'to 2 decimal places' (the standard report precision), 'to the nearest thousand' (the headline's scale), '± 0.05' (the tolerance form — Chapter 6's zone, stated as a greeting's bound).",
          why: "Because precision-statement is the difference between honest and misleading numbers at the same value: '4,300' and '≈ 4,300, nearest hundred' are the same digits and opposite honesty. The statement also completes the measurement chain for the reader: value (real) → greeting (rounded) → precision (declared) — nothing hidden, nothing pretended. And the discipline scales into the course's future: every answer in Module 2's estimation chapter, every measurement in Module 8, every statistic in the data course carries its precision or apologises — the habit formed here, on the stall's own numbers.",
          where: "Reports, quotes, invoices and headlines; every instrument's reading; the tolerance-forms of engineering; the course's every estimated answer from Module 2 onward.",
          connects: "Chapter 4's ≈ vs = discipline, extended; Chapter 6's tolerance zones (the precision, zone-stated); Module 2 Chapter 8 (the statement attached to every estimate); the data world's significant figures (the same honesty, statistical).",
          how: "Attach full statements to four greetings: '≈ 4,300, to the nearest hundred' (the takings, reported); '≈ 2.24 m, to the nearest hundredth' (the measurement, its instrument's floor); 'ordered 2.3 m, to cover' (the direction, stated); '≈ 60 customers, to the nearest ten' (the day, headlined). Four greetings, four honesty clauses — and the contrast drawn once: the bare '4,300' beside them, the same digits wearing no clause, and the caption: 'the statement is the honesty.'",
        },
        {
          term: "The module's close — seven chapters, one number-sense",
          what: "The chapter and the module close together, the crafts gathered: the counting craft (Ch 1 — the touch, the tally, the last word); zero and the systems (Ch 2 — the blank distinguished from the fact); the integers (Ch 3 — direction, the walks); the in-between families (Ch 4 — the rationals' shares, the irrationals' refusals); the reals (Ch 5 — every point claimed); the line's language (Ch 6 — symbols, chains, zones, ranges); and the costumes (Ch 7 — place value's columns, the point's mirror, the honest greetings). Together: NUMBER-SENSE — the working ability to read, place, compare, dress and greet any number the world presents. And the course's next module arrives as the natural continuation: BASIC ARITHMETIC — the four operations, whose column methods are this chapter's place-value system IN MOTION (carries and borrows: the ten-for-one exchanges between the columns).",
          why: "Because a module that ends by gathering its crafts makes them permanent — the learner leaving this module should be able to DO the seven chapters' work in one working day (count the stock, record the zeros, walk the balances, place the fractions, claim every measurement, sort and range the readings, and greet every number at its honest precision) — and that doing IS the number-sense the rest of the course builds on. The forward-pointer to Module 2 is not decoration: the operations have been half-met all along (the matching of Ch 1, the walks of Ch 3, the spans of Ch 6 — all arithmetic in embryo), and Module 2 names them, columns them, and makes them fast.",
          where: "Every number the working life presents; the whole of Module 2 (built on these foundations); the course's every later chapter.",
          connects: "All six previous chapters, gathered; Module 2 (the operations — the place-value system, in motion); the course's architecture, one module complete.",
          how: "Close the module, personally: one page, seven lines — one craft per chapter, each named with the working verb it owns ('count... record... walk... place... claim... sort and range... dress and greet') and one real number from your week worked by each. Then the forward sentence, spoken: 'the operations come next — and they are the columns of this chapter, set in motion.'",
        },
      ],
      figure: {
        file: "fm_m1_ch7_fig3_round.png",
        caption: "Figure 1.21 — Rounding and the close: the rule (the next digit decides — 4,307 to the nearest hundred/ten/thousand, each deciding digit named; the line-picture: snapping to the nearer multiple); the directions (cover vs fair — the fabric ordered up at 2.3 'to cover'; the report's 'about 60, nearest'); the precision statements (≈ 4,300, to the nearest hundred — 'the statement is the honesty'); and the module's seven crafts gathered into one number-sense.",
        reading: [
          "Reading the picture: the left panel is the rule — 4,307 with the target places and deciding digits marked (hundred ← tens' 0: stay; ten ← ones' 7: up; thousand ← hundreds' 3: stay), and beneath, the line-picture: 4,300 and 4,400 with 4,307 snapped to the nearer (43 away vs 93).",
          "Read the middle panel as the directions: the fabric-order case drawn twice — the fair greeting (≈ 2.2, 'nearest') struck through as NOT ENOUGH for the job, the cover greeting (2.3, 'to cover') accepted — with the report's '≈ 60, nearest' as the fair-case's honest representative. The caption: 'the direction is chosen by the story and named with the number.'",
          "Use the right panel as the close: seven small icons in a column (the tally, the zero-entry, the signed walk, the fraction-points, the claimed line, the sorted chain, the costumed number), each labelled with its chapter and working verb — and beneath, the module's sentence: 'seven chapters, one number-sense — and the operations are the columns, set in motion.'",
        ],
      },
      exercise: {
        title: "Exercise — The rule, the directions, the close",
        task: "Part one: round 4,307 to the nearest hundred, ten and thousand — deciding digits named. Part two: round 2.25 to the nearest tenth (the convention case); and 0.85 to the nearest tenth and whole. Part three: choose and state directions — the stock count 127 for a reorder that must cover; the month's sales 12,480 for a report; the quote 'about 30 minutes' for a delivery promise. Part four (the close): the seven working verbs, one line each.",
        hint: "Part one: 4,300 (tens' 0: stay); 4,310 (ones' 7: up); 4,000 (hundreds' 3: stay). Part two: 2.3 (hundredths' 5: up — the convention); 0.9 (hundredths' 5: up); 1 (tenths' 8: up). Part three: order to cover: 130; report nearest: ≈ 12,500; quote to cover: 'about 30... the honest cover: 35' — the delivery promise rounded UP to the safe side. Part four: count; record; walk; place; claim; sort and range; dress and greet.",
        solution: [
          "The rule, run: 4,307 to the nearest HUNDRED — the tens-digit is 0 (4 or less): STAY: ≈ 4,300. To the nearest TEN — the ones-digit is 7 (5 or more): UP: ≈ 4,310. To the nearest THOUSAND — the hundreds-digit is 3: STAY: ≈ 4,000. Three greetings, three deciding digits, three honest precisions.",
          "The decimals: 2.25 to the nearest tenth — the hundredths is 5: UP: ≈ 2.3 (the exactly-halfway case, resolved by the world's convention: up, stated plainly). 0.85 to the nearest tenth — the hundredths is 5: UP: ≈ 0.9; to the nearest whole — the tenths is 8: UP: ≈ 1 (just past the half, snapped to the unit).",
          "The directions: the stock 127 for a reorder that MUST COVER — round UP: order 130 ('to cover': a shortfall stops the stall; spares do not). The sales 12,480 for the report — FAIR: ≈ 12,500, 'to the nearest thousand... the honest read: nearest five hundred gives 12,500; nearest thousand gives 12,000 — the report's scale decides, and the precision is stated either way.' The delivery promise — COVER: quote 'about 35 minutes' (the 30-minute fair-greeting rounded up to the safe side: better early than late).",
          "The close, seven verbs: COUNT (the touch, the tally, the last word); RECORD (the zeros as facts, the blanks distinguished); WALK (the signed line — steps, positions, crossings); PLACE (the fractions' marks, the in-between owned); CLAIM (the reals — every point, the complete line); SORT AND RANGE (the chains, the zones, the spreads); DRESS AND GREET (the columns' costumes, the honest roundings). Seven crafts, one number-sense — and the operations next: the columns, set in motion.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The takings, dissected and greeted",
      setup: "The record Saturday: takings of 4,307 (the day's total, counted to the pound). Dissect the number, read it aloud, and greet it at three precisions — with the report's precision-statement on each.",
      steps: [
        "The dissection: 4,307 = 4,000 + 300 + 0 + 7 — four thousands, three hundreds, no tens (the seat held), seven ones. Read aloud: 'four thousand, three hundred and seven.'",
        "The greetings, rule-run: to the nearest hundred — the tens' 0 says STAY: ≈ 4,300. To the nearest thousand — the hundreds' 3 says STAY: ≈ 4,000. To the nearest ten — the ones' 7 says UP: ≈ 4,310 (the odd one out: the up-case, named).",
        "The statements attached: '≈ 4,300, to the nearest hundred' (the stall-holder's summary); '≈ 4,000, to the nearest thousand' (the headline version); '≈ 4,310, to the nearest ten' (the precise-till version, rarely needed — and knowing WHEN each precision serves is the craft).",
        "The verdict: one value, three greetings, each honest by its statement — and the report that says 'about 4,300' and the ledger that says 4,307 are BOTH true, at their stated precisions. The costume system and the greeting craft, working together on the stall's best day.",
      ],
    },
    {
      title: "Worked example 2 — The big ledger number, read by periods",
      setup: "The jar supplier's weekly figure: 247,000 jars delivered to the market's collective. Read it by periods, dissect its leading digits, greet it at two scales — and write the neighbour figure 'one million, two hundred thousand, thirty' in digits.",
      steps: [
        "The reading by periods: 247 | 000 — 'two hundred forty-seven thousand' (the thousands-period read as its own number, the ones-period's zeros spoken as the silent finish).",
        "The dissection of the live digits: 2 hundred-thousands (200,000) + 4 ten-thousands (40,000) + 7 thousands (7,000) + 0 + 0 + 0 — the anatomy, with the three zeros' seats held.",
        "The greetings: to the nearest thousand — ≈ 247,000 (already there: the number IS a thousand's multiple); to the nearest hundred-thousand — the ten-thousands' 4 says STAY: ≈ 200,000 ('a fifth of a million, to the nearest hundred-thousand').",
        "The neighbour, written: 'one million, two hundred thousand, thirty' — the periods stacked: 1 | 200 | 030 → 1,200,030 (the ones-period's 030 holding two seats; the zero-work visible again at scale). The big numbers, read, dissected, greeted and written — the period-craft, fluent.",
      ],
    },
    {
      title: "Worked example 3 — The measured order, three greetings (the module's capstone)",
      setup: "The fabric for the awning: measured 2.2435 m. Greet it three ways — the invoice's hundredth, the order's cover-tenth, and the headline's whole — each with its precision-statement; then close the module on the stall's own numbers.",
      steps: [
        "The invoice's greeting: to the nearest hundredth — the thousandths' 3 says STAY: ≈ 2.24 m ('to the nearest hundredth' — the invoice's standard precision, the two-place convention).",
        "The order's greeting: to the nearest tenth, TO COVER — the hundredths' 4 would say stay (2.2), but the job must not fall short: round UP deliberately: order 2.3 m ('to cover': the five centimetres of spare cost pence; the shortfall would cost the job). The fair and cover greetings, side by side, the direction named on each.",
        "The headline's greeting: to the nearest whole — the tenths' 2 says STAY: ≈ 2 m ('about two metres, to the nearest whole' — the story's version, honest at its scale).",
        "The module's close, on this one number: 2.2435 — a REAL value (Ch 5: claimed by the line), measured (Ch 6: a position between marks), greeted at three precisions (Ch 7: the honest roundings, directions named) — and behind it the whole module: the counting that filled the ledger, the zeros that held the seats, the walks that signed the days, the fractions that priced the shares. Seven chapters, one number-sense — and the operations of Module 2 waiting to set the columns in motion. The stall's fabric, cut: the module, complete.",
      ],
    },
  ],

};
