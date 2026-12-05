// Course 2 (fm) — Module 1 Chapter 6 content, part C: Lesson 3
// (rounding money honestly: the 5-up rule; the cover and fairness
// directions) + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — Honest rounding: the rule, and the directions money demands",
      paras: [
        "The computation is owned; this lesson finishes with judgement. The 5-up rounding rule returns below the point (to the nearest penny, the nearest ten pence); then the two directions commerce demands are separated and practised: rounding UP when the price must cover (never undercharge), rounding DOWN when the change or the share must be fair (never shortchange) — and the neutral rule when the story asks only for simplicity.",
      ],
      concepts: [
        {
          term: "The 5-up rule, below the point — rounding to the nearest",
          what: "Chapter 1's rounding rule works unchanged on decimals: to round, look one place RIGHT of the target; 5 or more rounds up, 4 or less rounds down. To the nearest penny (hundredths): 2.675 → the thousandths digit is 5 → 2.68. To the nearest ten pence: 4.26 → the hundredths digit is 6 → 4.30 (the tenths place rises: 4.26 ≈ 4.3). To the nearest pound: 13.25 → the tenths digit is 2 → 13.00. The halfway case (exactly 5) rounds UP by agreement — 2.675 → 2.68, said aloud as 'halfway goes up, by agreement.'",
          why: "Because exact decimals are often MORE places than money can pay (the till has no half-penny coin) or than the moment needs ('about a tenner'): rounding is the bridge between computed truth and payable reality. The rule is the same one Chapter 1 taught above one — one rule, two territories — and its honesty is the same: the direction is read from the DIGIT, not the mood, and the rounding is STATED ('2.68, rounded up, because the third place was a 5'). The chapter adds the discipline of the rounding SENTENCE, because money rounding without a stated direction is where the quiet undercharges hide.",
          how: "Round three amounts at three targets, sentences spoken: 2.675 → nearest penny: thousandths 5 → up → 2.68. 4.26 → nearest ten pence: hundredths 6 → up → 4.30. 13.25 → nearest pound: tenths 2 → down → 13.00. Then the borderline: 0.125 → nearest penny → 0.13 (halfway up, by agreement) — and note it aloud: 'the agreement matters only exactly at halfway; everywhere else the digit decides.'",
          where: "Till totals and tax lines; petrol at 1.649 per litre; every 'about how much?' money question; the estimate beats of every later chapter.",
          connects: "Chapter 1's rounding rule, extended below one; Chapter 7's estimation discipline runs on these roundings; the percentage module's discounts and taxes round at the final line only (never mid-computation — the chapter's closing caution).",
        },
        {
          term: "Rounding UP — the price that must cover",
          what: "When a computed price or quantity must COVER a need, round UP — always, regardless of the digit: material for a job, packaging for goods, budget for a month. The decorator's arithmetic: 3 tins at 14.37 each compute to 43.11, but if the fourth partial tin is needed, the BUY is 4 tins (57.48) — the cover direction. The stall's: bags at 0.05 each for 87 rolls computed at 7.25 bags... bags are wholes: buy 8 (0.40). The rule's sentence: 'the computed number is the floor; the cover buy is the next whole (or the next ten, or the next pack) above it.' Fractions of things that cannot be bought fractional are rounded up by the story's verb.",
          why: "Because underbuying is the failure mode commerce cannot forgive: the job stopped at 95%, the customer unserved, the month's budget short at day 28. The digit rule (5-up) is for NEAREST rounding — neutral, for reporting; the cover rule is DIRECTIONAL, for commitments — and confusing the two is how 'the maths said 7.25 bags' becomes an order of 7 and a Friday without bags. The chapter's earlier remainder lesson (Chapter 2: 'must cover rounds up') returns at decimal precision: same verb, finer numbers, same direction.",
          how: "Run three cover roundings, floors named: 7.25 bags → buy 8 (the floor 7 leaves rolls unpacked). 2.3 hours of a tutor at 15.00 → book 3 (the tutor sells whole hours). 43.11 of tins with a possible partial fourth → 4 tins. Each said as: 'computed [x] — the cover buy is [next whole] — the verb is must cover.'",
          where: "Materials and packaging; staffing and booking; buffer budgets; server capacity (the FDE's world: provision for the peak, round up); any 'enough for' story.",
          connects: "Chapter 2's must-cover remainder rule, at decimal precision; Chapter 7's estimation for provision (plan with rounded-UP margins); the project module's budget sheets round the purchase lines up.",
        },
        {
          term: "Rounding DOWN — the change that must be fair",
          what: "When a payment, share or payout must not EXCEED what is available or promised, round DOWN: change given, dividends split, bonuses prorated. The card split: three friends split a 40.00 bill by card — 13.33 each computes the total to 39.99, and the till takes the 0.01 remainder (the split rounds each share DOWN, never up: 3 × 13.34 = 40.02 exceeds the bill). The wage prorated: 7.5 hours of a 40-hour weekly wage of 460.00 computes to 86.25 exactly — but a 7.55-hour version gives 87.1325, and the payslip rounds to 87.13 (down), never 87.14: the payout may not exceed the computed entitlement. The sentence: 'the computed number is the ceiling; the fair share is at or below it.'",
          why: "Because the two directions are asymmetric in trust: rounding a payout UP takes money from the payer beyond the agreement (the overcharge's quiet cousin); rounding it down costs the receiver a fraction of a penny — the direction every till, payslip and dividend follows as law. The beginner's 'just round it' has no direction, and directionless rounding in money is how disputes start: one side rounded nearest, the other needed fair. The chapter teaches the verb check BEFORE the rounding: cover stories round up, fairness stories round down, reporting stories round nearest — the verb chooses, the digit serves.",
          how: "Run three fair roundings, ceilings named: the bill split — 40.00 ÷ 3 = 13.333... → each pays 13.33 (3 × 13.33 = 39.99; the till absorbs 0.01). The prorated wage — 87.1325 → payslip 87.13 (down, the ceiling honoured). The fuel refund — 14.267 → claim 14.26 (never 14.27: the claim may not exceed the compute). Each said as: 'computed [x] — the fair figure is [rounded down] — the verb is must be fair / must not exceed.'",
          where: "Change and split bills; prorated wages and rents; refunds and claims; any payout that must not exceed its basis.",
          connects: "Chapter 2's 'have' direction (count what exists), at decimal precision; the percentage module's tax lines (the taxman rounds per statute — always one stated direction); Chapter 7's honest-estimate discipline (report the direction with every rounded figure).",
        },
        {
          term: "The rounding sentence — direction stated, always",
          what: "The chapter's closing discipline: every rounded figure is reported with its direction in the same breath — '2.68, rounded up' / '7 bags... no, 8: the cover buy' / '13.33 each, rounded down: the split comes to 39.99.' The sentence has three parts: the figure, the direction, and (when it matters) the reason (the verb: cover, fair, nearest). A rounded number without its direction is a number whose honesty is uncheckable — the reader cannot tell floor from ceiling from nearest, and the trust that money arithmetic runs on quietly leaks.",
          why: "Because rounding is where precision is traded away, and the trade must be receipted: the direction sentence IS the receipt. The professional contexts demand it — the invoice states 'rounded to the nearest penny,' the payslip 'rounded down to the penny,' the provision sheet 'rounded up to the whole unit' — and the FDE's reports inherit the convention: every approximate figure carries its direction, so the reader knows exactly what was traded. The sentence also catches mid-computation rounding (the cardinal sin: round only at the FINAL line — intermediate rounding compounds error silently, as the chapter's last worked example shows).",
          how: "Report three roundings with full sentences: '2.675 → 2.68, rounded up — the third place was a 5, nearest-penny agreement.' '87 ÷ 6 = 14.5 bags' worth → buy 15 bags — rounded UP: must cover the packing.' '40.00 ÷ 3 = 13.333... → 13.33 each, rounded DOWN: the split must not exceed the bill.' Then one anti-example: rounding 2.675 to 2.68 mid-sum, then multiplying by 3 (8.04) vs multiplying first (8.025 → 8.03) — the penny lost to premature rounding, shown once.",
          where: "Every invoice, payslip and claim; every report with an approximate figure; the FDE's dashboards (figures labelled rounded up/down/nearest); the course's answer keys (the direction is part of the answer).",
          connects: "Chapter 1's rounding honesty ('say the direction'), now with money's stakes; Chapter 7's estimation chapter makes the sentence the standing rule for ALL approximations; the business-math module's every tax and discount line.",
        },
      ],
      figure: {
        file: "fm_m1_ch6_fig3_rounding.png",
        caption: "Figure 6.3 — Honest rounding: the 5-up rule below the point (2.675 → 2.68; 4.26 → 4.30; 13.25 → 13.00, each with its deciding digit named); the two directions drawn as floor and ceiling (cover stories round up to the next whole: 7.25 bags → 8; fair stories round down: 40.00 ÷ 3 → 13.33 each); and the mid-computation warning strip.",
        reading: [
          "Reading the picture: the left panel is the neutral rule — three amounts rounded at three targets, each with the deciding digit circled one place right of the target and the direction arrow drawn. The halfway case (2.675's final 5) is marked 'up, by agreement.'",
          "Read the right panel as the two directions with their verbs: the FLOOR (cover) — 7.25 bags with the buy drawn as 8, 'the computed number is the floor'; the CEILING (fair) — 40.00 split three ways, each share 13.33 with the 0.01 remainder left visibly in the till, 'the computed number is the ceiling.' Cover rounds up, fair rounds down, nearest is for reporting.",
          "Use the bottom strip as the sin and its cure: rounding 2.675 to 2.68 BEFORE multiplying by 3 loses a penny (8.04 vs the honest 8.025 → 8.03) — round only at the final line, and state the direction in the same breath. The rounding sentence is the receipt.",
        ],
      },
      exercise: {
        title: "Exercise — Round with a direction",
        task: "Part one: round with sentences — 2.675 to the nearest penny; 4.26 to the nearest ten pence; 13.25 to the nearest pound. Part two: the cover and the fair — 87 rolls at 6 per bag: how many bags to BUY? And 40.00 split three ways: what does each pay? Part three: why is '3 × 2.68 = 8.04' the wrong way to price three items computed at 2.675 each — and what is the honest total?",
        hint: "Nearest: 2.68 (third place 5, up by agreement); 4.30 (hundredths 6, up); 13.00 (tenths 2, down). Cover: 87 ÷ 6 = 14.5 bags' worth → BUY 15. Fair: 13.333... → 13.33 each (39.99 total). The sin: rounding mid-computation (2.68 × 3 = 8.04) inflates the honest 8.025 → 8.03 by a penny — round only at the final line.",
        solution: [
          "The sentences: 2.675 → 2.68, rounded UP — the thousandths digit is 5, and halfway goes up by agreement. 4.26 → 4.30, rounded UP to the nearest ten pence — the hundredths digit is 6. 13.25 → 13.00, rounded DOWN to the nearest pound — the tenths digit is 2. Three figures, three directions read from digits, one rule.",
          "The cover: 87 rolls into bags of 6 — 87 ÷ 6 = 14.5 bags' worth; bags are bought whole and the verb is must cover: BUY 15 (14 leaves three rolls unpacked — the Chapter 2 remainder lesson, at decimal precision). The fair: 40.00 ÷ 3 = 13.333... — the split must not exceed the bill: each pays 13.33, total 39.99, the till absorbs the penny. Floor and ceiling, one each, verbs choosing.",
          "The sin and the cure: rounding 2.675 to 2.68 per item THEN multiplying gives 3 × 2.68 = 8.04 — a penny MORE than the honest compute (3 × 2.675 = 8.025 → 8.03, rounded once, at the end). Mid-computation rounding compounds: each premature round injects error that later steps multiply. The discipline: carry full precision through, round only the FINAL figure — and state the direction.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The change for the fifty",
      setup: "Power fails mid-sale: a 50.00 note against a 13.25 basket paid in cash. Amara computes the change by hand, columns and point anchored, and counts it back to the customer.",
      steps: [
        "Estimate first: about 50 − 13 = 37 — the change must land near thirty-seven.",
        "Columns, points stacked: 50.00 − 13.25. Hundredths: 0 − 5 — borrow one tenth: 10 − 5 = 5. Tenths: the borrowed-from 0 becomes −1: borrow one one, leaving 9 tenths after the earlier borrow... work the chain cleanly: tenths 9 − 2 = 7. Ones: (0 − 1 borrowed) − 3 — borrow one ten: 9 − 3 = 6. Tens: 4 − 1 = 3. Change: 36.75.",
        "Compare the estimate: 37 vs 36.75 — close, right-sized. Reverse-check by addition: 36.75 + 13.25 = 50.00 exactly (hundredths 5 + 5 = 10, carry; tenths 7 + 2 + 1 = 10, carry; ones 6 + 3 + 1 = 10, carry; tens 1 + 3 + 1 = 5) ✓.",
        "Count it back aloud (the market's own verification): '13.25, and 75 makes 14, and 6 makes 20, and 10 makes 30, and 20 makes 50.' The spoken count IS the reverse check, performed at the counter.",
      ],
    },
    {
      title: "Worked example 2 — The batch priced (2.5 kg at 3.20)",
      setup: "The supplier sells flour at 3.20 per kilogram; the stall's batch takes 2.5 kg. Compute the cost by form and signature, and check by a second route.",
      steps: [
        "Estimate: 2.5 kg is between 2 and 3, so the cost is between 6.40 and 9.60 — call it about 8.",
        "Form: unsigned 25 × 32 = 800; decimal places: one (2.5) + two (3.20) = three — so the product takes three places, the point set three digits from the right: 800 → 8.00 (eight hundred hundredths). Say it cleanly: 2.5 × 3.20 = 8.00. The signature guards the placement: the form computes, the estimate confirms.",
        "Signature: 'two and a half threes-and-a-bit: about eight' ✓. Second route: 2 × 3.20 = 6.40 and half of 3.20 = 1.60; 6.40 + 1.60 = 8.00 — the doubling-and-halving check agrees exactly.",
        "The rounding sentence (if paying cash to the penny): 8.00 exactly — no rounding needed; state it: 'eight pounds even, computed and double-checked.'",
      ],
    },
    {
      title: "Worked example 3 — The party bill, taxed and split (the chapter's capstone)",
      setup: "The party of six from Chapter 3: the bracketed bill (3.50 + 2.25 + 1.25) × 6 = 42.00. The tax adds 8% and the service 10% on the pre-tax bill; the group splits the total three ways (two seats per share). Round honestly at the final lines only.",
      steps: [
        "Estimate the shape: 42.00 plus about a fifth (tax + service ≈ 18%) ≈ 49-50; split three ways ≈ 16-17 per share.",
        "The tax line: 42.00 × 0.08 = 3.36 (form: 4200 × 8 = 33600, four places: 3.3600 = 3.36). The service line: 42.00 × 0.10 = 4.20.",
        "The total: 42.00 + 3.36 + 4.20 = 49.56 (columns, points anchored: hundredths 0 + 6 + 0 = 6; tenths 0 + 3 + 2 = 5; ones 2 + 3 + 4 = 9; tens 4).",
        "The split: 49.56 ÷ 3 = 16.52 exactly (3 × 16.52 = 49.56 — clean). If it had not divided cleanly, the fair direction: each pays the rounded-DOWN share. Report with sentences: 'tax 3.36, service 4.20, total 49.56, each share 16.52 exact.' Full precision throughout, one rounding discipline, directions where rounding occurred.",
      ],
    },
  ],

};
