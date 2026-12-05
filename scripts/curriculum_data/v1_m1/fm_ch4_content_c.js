// Course 2 (fm) — Module 1 Chapter 4 content, part C: Lesson 3
// (multiplying and dividing with signs; the sign rules; the one system)
// + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — Signs under multiplication and division: the rules and why they are true",
      paras: [
        "The walks are owned; this lesson multiplies. The sign rules for × and ÷ are stated, then PROVED from what the chapter already owns — the pattern walk (3 × (−2) as three left-walks of 2) and the opposite tool (negation as reflection). The lesson closes the module's number story: one system, two directions, every operation at home on both halves of the street.",
      ],
      concepts: [
        {
          term: "Multiplying by a negative — the pattern walk proves the rule",
          what: "3 × (−2) means three walks of −2: start at 0, walk 2 left, walk 2 left, walk 2 left — land at −6. So positive × negative = negative. Now the case that makes the rule famous, (−3) × (−2), proved by PATTERN (the walks shrink as the first factor falls): 3 × (−2) = −6; 2 × (−2) = −4; 1 × (−2) = −2; 0 × (−2) = 0 — each step down in the first factor moves the product 2 RIGHT (−6 → −4 → −2 → 0), so the pattern must continue: (−1) × (−2) = +2; (−2) × (−2) = +4; (−3) × (−2) = +6. Negative × negative = positive — not by decree, but because the pattern walk cannot do otherwise without breaking the staircase it lives on.",
          why: "Because 'two negatives make a positive' learned as a slogan is fragile (it gets misapplied to addition, where −3 + (−2) = −5!); learned as a PATTERN it is unbreakable: the products march right as the first factor falls, and the march is arithmetic you can verify line by line. The pattern proof also shows WHY the rule exists: the number system's structure (each step of the first factor changes the product by the second factor's opposite) forces it. This is the chapter's first taste of mathematics EXPLAINING a rule rather than issuing it — the habit the whole course cultivates.",
          how: "Build the pattern table in writing, two columns, and read the march aloud: 3 × (−2) = −6 / 2 × (−2) = −4 / 1 × (−2) = −2 / 0 × (−2) = 0 / (−1) × (−2) = +2 / (−2) × (−2) = +4 / (−3) × (−2) = +6. Then say the rule from the table, not from memory: 'the product climbs 2 for each step down the first factor — so below zero, the products live above zero.'",
          where: "Every product with a signed factor: average changes ('−3 a day for 2 days' = −6), refunds (3 items at −2.50 = −7.50), velocity × time below zero; the algebra of Stage 3 and every formula that evaluates below zero.",
          connects: "The pattern proof uses the walks of Lesson 2 (each product differs from its neighbour by one walk); the reflection proof (next concept) uses the opposite tool of Lesson 1; the sign rules complete the × and ÷ lanes of Chapter 3 for signed travellers.",
        },
        {
          term: "The reflection proof — negation as a flip",
          what: "The second proof, shorter: −(−3) = 3 taught that a minus costume in front FLIPS the number across zero. So (−3) × 2 = −6 (the flip of 3 × 2), and (−3) × (−2) = +6 (the flip of the flip — −(−6)). One flip changes the sign; two flips restore it. This is the OPPOSITE tool doing multiplication's work, and it generalises instantly to division: (−6) ÷ 2 = −3 (the flip of 6 ÷ 2), and (−6) ÷ (−2) = +3 (the flip of the flip of 6 ÷ 2 — since 6 ÷ 2 = 3). Division inherits the sign rules because it is multiplication's reverse: if a × b = c, then c ÷ b = a, with a, b, c each keeping its sign.",
          why: "Because the reflection proof is the one that transfers: it works on any product, any quotient, any formula — count the flips, and the flips are the negative costumes. It also explains the rule's SHAPE (why signs multiply rather than add): each negative factor contributes exactly one flip, and flips compose — one flip reverses, two restore, three reverse again. The costume count from Lesson 1 returns as the master read: (−a) × (−b) × (−c) has three flips → negative; (−a) × (−b) × c has two → positive. The learner who reads flips never mis-signs a product again.",
          how: "Run the flip read on four products/quotients, counting costumes aloud: (−3) × 2 (one flip of 3 × 2 = 6 → −6); (−3) × (−2) (two flips → +6); (−6) ÷ 2 (one flip of 6 ÷ 2 → −3); (−6) ÷ (−2) (two flips → +3). Then the triple case: (−2) × (−2) × (−2) — three flips of 2 × 2 × 2 = 8 → −8. Say the count, then the sign, then the value.",
          where: "Any product or quotient with signed factors; the sign of a formula's result; cubic volumes below zero in later courses; code that multiplies deltas (temperature changes × time steps).",
          connects: "The opposite tool (Lesson 1) is the engine; the double minus (Lesson 2) is the two-flip case in its simplest costume; Chapter 7's powers with negative bases ((−2)³ = −8; (−2)⁴ = +16) are the flip count made exponential.",
        },
        {
          term: "The sign rules — stated and used",
          what: "The rules, now owned twice over: SAME signs → POSITIVE product (3 × 2 = 6; (−3) × (−2) = +6); DIFFERENT signs → NEGATIVE product (3 × (−2) = −6; (−3) × 2 = −6). Division identical: 6 ÷ 2 = 3; (−6) ÷ (−2) = +3; 6 ÷ (−2) = −3; (−6) ÷ 2 = −3. In use, the discipline is two questions: (1) the SIZE — multiply/divide the absolute values (|−3| × |−2| = 6); (2) the SIGN — count the flips (two → positive). Size first, sign second: the two questions are independent, and separating them prevents the classic muddle of doing both at once and losing track of either.",
          why: "Because in real expressions the signs ride on quantities that also need arithmetic, and 'size first, sign second' keeps each half checkable: the size comes from Chapter 2's honest multiplication (3 × 2 = 6, no signs in sight), the sign from the flip count (two costumes, one breath). The separation also powers the estimate habit for signed work: estimate the size as if unsigned, then place the sign by costumes — '(−40) × (−0.5): size about 20, two flips, so +20' — a five-second sanity check that catches both wrong sizes and wrong signs.",
          how: "Work four signed products by the two questions, saying both: (−3) × 4 — size 12, one flip → −12. (−3) × (−4) — size 12, two flips → +12. (−6) ÷ 2 — size 3, one flip → −3. (−6) ÷ (−2) — size 3, two flips → +3. Then one money case: a −2.50 refund on each of 3 items: 3 × (−2.50) — size 7.50, one flip → −7.50 (the till's adjustment, three debts).",
          where: "Every multiplication and division in the rest of the course that touches a negative; spreadsheet deltas; average rate × signed time; the algebra course's expansion rules (built on exactly these flips).",
          connects: "Chapter 3's DM lane now carries signs by costume count; Chapter 6's percentage changes ('−20% of 150' = −30) are these rules in money costume; the machine's signed multiply is this lesson wired into silicon.",
        },
        {
          term: "One system — the module's number story closes",
          what: "This chapter closed the gap the live lesson fm-1 named silently: the four operations now work on ALL the integers, not just the counting numbers. Subtraction never fails (5 − 8 = −3: once impossible, now a walk); every equation of the form a + x = b has an answer (x = b − a, even when it lands below zero); the ledger's story needs no special cases. The module's arc, seen whole: Chapter 1 named the numbers and their places; Chapter 2 taught the four verbs; Chapter 3 ordered them; Chapter 4 freed them from zero's floor. The street now runs both ways forever, and every operation walks it freely.",
          why: "Because knowing what a number system is FOR (making operations always-work) is the difference between memorising arithmetic and owning mathematics. The integers were not invented for cold mornings — they were invented so subtraction would never fail, and the thermometer merely made them visible. This is the first instance of a pattern the course repeats: extend the numbers (integers → fractions → decimals → irrationals) whenever an operation hits a wall, and each extension comes with its own story, pictures and rules. The learner who has watched one extension happen (this chapter) will recognise every later one.",
          how: "Close the module's number story in three sentences, written: 'Chapter 1: ten digits, positions, the street's upper half. Chapter 2: four verbs for the counting numbers. Chapters 3-4: the verbs ordered, then freed — the street runs both ways, and every operation walks it.' Then one proof-of-freedom sum, mixing everything: −40 + 60 − (−10) × 2 = −40 + 60 − (−20) = −40 + 60 + 20 = 40 — lanes, walks and flips in one expression, landed and checked by estimate (≈ 40).",
          where: "The foundation for Stage 3 (algebra lives on signed lanes); every coordinate system (screens, maps, charts) that puts zero in the middle; the machine's arithmetic, signed by design.",
          connects: "Chapter 5's fractions arrive as the NEXT extension (division's wall: 87 ÷ 6 leaves 3 — the fraction 3/6 is the honest remainder); Chapter 6's decimals extend the ladder below one; the algebra course's number line is this street, unchanged, lettered.",
        },
      ],
      figure: {
        file: "fm_m1_ch4_fig3_signs.png",
        caption: "Figure 4.3 — The sign rules, proved twice: the pattern walk (3 × (−2) = −6 down to (−3) × (−2) = +6, products marching right as the first factor falls) and the flip count (one minus costume reverses, two restore — (−3) × (−2) = flip of flip of 6 = +6); the size-then-sign discipline in the bottom strip.",
        reading: [
          "Reading the picture: the left panel is the pattern proof as a staircase table — first factor falling 3, 2, 1, 0, −1, −2, −3; products −6, −4, −2, 0, +2, +4, +6, each row one step right of the row above. The march crosses zero exactly when the first factor does: the system's symmetry, visible.",
          "Read the right panel as the flip proof: each minus costume drawn as a reflection arrow through zero. One costume: 3 × 2 = 6 flips to −6. Two costumes: flip of flip — home at +6. The costume counter beneath: even → positive, odd → negative, any stack.",
          "Use the bottom strip as the working discipline: SIZE first (|−3| × |−4| = 12 — Chapter 2's honest multiplication), SIGN second (two flips → +). Two questions, two answers, one product: +12. Estimate and check wear the same strip: 'size about 12, two flips, +12.'",
        ],
      },
      exercise: {
        title: "Exercise — The rules, proved and used",
        task: "Part one: build the pattern table for × (−2) from 3 down to −3 and read the march aloud. Part two: run the flip read on (−3) × 4, (−3) × (−4), (−6) ÷ 2, (−6) ÷ (−2) — costume count, sign, value. Part three: compute −40 + 60 − (−10) × 2 by lanes (estimate first), and say in ledger words what the expression means.",
        hint: "Pattern: −6, −4, −2, 0, +2, +4, +6 — each step right. Flips: one → −12; two → +12; one → −3; two → +3. The sum: DM lane first (−10) × 2 = −20; then AS: −40 + 60 − (−20) = −40 + 60 + 20 = 40.",
        solution: [
          "The pattern table: 3 × (−2) = −6; 2 × (−2) = −4; 1 × (−2) = −2; 0 × (−2) = 0; (−1) × (−2) = +2; (−2) × (−2) = +4; (−3) × (−2) = +6. The march, read aloud: every step down the first factor moves the product 2 right — so past zero in the factor, the products live above zero. The rule is the table's shape, not a decree.",
          "The flip reads: (−3) × 4 — one costume: flip of 12 → −12. (−3) × (−4) — two costumes: flip of flip of 12 → +12. (−6) ÷ 2 — one costume: flip of 3 → −3. (−6) ÷ (−2) — two costumes: flip of flip of 3 → +3. Count, sign, value — every case one breath.",
          "The expression by lanes: estimate — '−40 + 60 is about +20, and −(−10) × 2 adds about 20 more: near 40.' DM lane: (−10) × 2 = −20 (size 20, one flip). AS lane: −40 + 60 − (−20) = −40 + 60 + 20 (subtract the negative = add 20) = 40. Ledger words: 'started owing 40, took 60, and a 20 debt was forgiven — forty ahead.' Estimate 40, answer 40: proved.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The morning's climb (−3 + 10)",
      setup: "The thermometer reads −3 at dawn; the forecast says 10 degrees warmer by noon. Where does it land, and how many of those degrees were spent just reaching freezing?",
      steps: [
        "Walk it: start at −3, add +10 — walk 10 RIGHT. The first 3 steps cross zero (−3 → 0); the remaining 7 steps land at +7. Answer: +7 degrees at noon.",
        "The estimate: 'about −3 plus about 10 is about 7' — right-sized; no sign accident (a wrong-route answer of −13 or +4 would sit badly against the walk).",
        "The freeze-crossing question: of the 10 added degrees, 3 were spent reaching zero (the walk from −3 to 0), and the other 7 carried above it. Crossing zero has a cost — the walk's first 3 steps bought only 'even.'",
        "State it for the market: 'three degrees below, ten degrees of sun: seven above by noon — and three of the ten went to the thaw.'",
      ],
    },
    {
      title: "Worked example 2 — The debt day (−40 + 60, then −10 more)",
      setup: "Amara opens Tuesday owing the flour supplier 40 (position −40). The till takes 60 by afternoon; the evening's re-stock costs 30 on credit. Where does the day close, walked line by line?",
      steps: [
        "Estimate: 'owing 40, earning about 60: about 20 ahead; then about 30 down: about 10 behind.' The answer must land near −10.",
        "Line one: −40 + 60 — start at −40, walk 60 right; the first 40 clear the debt (reaching 0), the remaining 20 land at +20. Line two: +20 − 30 — walk 30 left from 20: cross zero after 20, land at −10.",
        "The two-route check: gains 60, losses 40 + 30 = 70; net 60 − 70 = −10. Both routes agree: the day closes owing 10.",
        "Ledger words: 'the morning cleared the forty and ran twenty ahead; the evening's stock pulled it back ten below even — Tuesday closes owing ten.' Every number in the sentence is a street position someone could point to.",
      ],
    },
    {
      title: "Worked example 3 — The refund run (3 × (−2.50), corrected)",
      setup: "Three customers return items at 2.50 each — the till's adjustment is 3 × (−2.50). The supplier then forgives a 5.00 debt from last month (−(−5.00)). Compute the combined adjustment with sizes and signs separated.",
      steps: [
        "The refund product, size first: |3| × |−2.50| = 3 × 2.50 = 7.50. Sign second: one negative costume → one flip → −7.50. The till adjusts down 7.50 (three left-walks of 2.50, chained: −2.50, −5.00, −7.50).",
        "The forgiveness: −(−5.00) — two costumes on the 5.00 → flip of flip → +5.00. Removing a 5.00 debt is a gain of 5.00.",
        "Combined: −7.50 + 5.00 — opposing walks, 7.50 left then 5.00 right: land at −2.50. The day's adjustments net to 2.50 down.",
        "Verify both parts: the refunds by pattern (−2.50, −5.00, −7.50 — the march), the forgiveness by the reflection picture. Sizes 7.50 and 5.00 (Chapter 2's honest multiplication), signs by costume count (one flip; two flips) — each part checkable in its own question.",
      ],
    },
  ],

};
