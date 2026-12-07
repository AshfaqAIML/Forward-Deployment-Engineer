// Course 2 (fm) — Module 1 Chapter 4 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the street, the walks, the signs — tested from placing to proving to running a ledger. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Place −7, −2, 0, 3, −5, 1 on the street and list them smallest to biggest — then say which rule settled the two negatives' order.", hint: "Smallest to biggest is left to right: −7, −5, −2, 0, 1, 3. The rule: further LEFT is smaller — the deeper debt, the smaller the number, whatever the digits say." },
      { q: "B2. For −9 and for 6: give the absolute value and the opposite, in one line each.", hint: "|−9| = 9 (nine from zero), opposite +9. |6| = 6, opposite −6. Distance is sign-free; the opposite is the mirror twin." },
      { q: "B3. Walk −4 + 9 on a drawn street: where do you start, which direction, how far, and where do you land? How many steps bought only 'even'?", hint: "Start at −4, walk 9 RIGHT. The first 4 steps reach zero; the remaining 5 land at +5. Four steps bought only 'even.'" },
    ],
    intermediate: [
      { q: "I1. Compute by walk, naming each costume: 4 − 9, −4 − 3, and 6 − (−2).", hint: "4 − 9: remove 9 → left 9 from 4 → −5. −4 − 3: the debt grows → left 3 from −4 → −7. 6 − (−2): remove a 2-debt → right 2 → 8. All compress to 'subtract = add the opposite.'" },
      { q: "I2. The morning reads −2; by noon it is +8; by dusk it has fallen 12. Write the day as two signed additions and give the dusk reading.", hint: "(−2) + 10 = +8 (a climb of 10); then 8 + (−12) = −4 (a fall of 12). Dusk reads −4 — four below zero, the fall crossing back through freezing." },
      { q: "I3. By size-then-sign: (−6) × 3, (−6) × (−3), (−12) ÷ 4, (−12) ÷ (−4) — say the size, the flip count, and the answer for each.", hint: "Sizes: 18, 18, 3, 3. Flips: one, two, one, two. Answers: −18, +18, −3, +3." },
    ],
    challenging: [
      { q: "C1. Prove (−3) × (−2) = +6 two ways: the pattern table (from 3 × (−2) down) and the flip read — and say which proof you would teach a friend, and why.", hint: "Pattern: −6, −4, −2, 0, +2, +4, +6 — the march crosses with the factor. Flips: two costumes, flip of flip of 6. Teach the pattern (it shows WHY the system must behave so) or the flips (faster in use) — either defence is honest; say yours." },
      { q: "C2. The signed day, end to end: open at −25 (owing 25); till +85; credit re-stock −50; a 10 debt forgiven; refunds 2 × (−3.50). Run the ledger line by line, estimate first, and close with the two-route check.", hint: "Lines: −25 + 85 = 60; 60 − 50 = 10; 10 − (−10) = 20; 20 + (−7.00) = 13.00. Estimate: ≈ −25 + 85 − 50 + 10 − 7 ≈ 13. Gains 85 + 10 = 95; losses 25 + 50 + 7 = 82; net 13." },
      { q: "C3. Essay: why the integers had to be invented. Name the wall subtraction hits in the whole numbers (5 − 8), show how negatives dissolve it, connect to the ledger and the thermometer, and end with the chapter's sentence: 'the street runs both ways, and every operation walks it.'", hint: "The wall: 5 − 8 has no whole-number answer — subtraction fails. Negatives give every such difference an address (−3). The ledger needs 'owing' as a number; the thermometer needs 'below freezing' as a number. The sentence closes the arc: Chapter 1 drew the upper street, this chapter mirrored it, and the four verbs now walk both halves." },
    ],
  },

  revision: [
    "A negative number is an amount below zero — a debt, a freeze, a withdrawal — written with a minus sign: −3.",
    "The integers are the whole numbers both ways: ..., −2, −1, 0, 1, 2, ... — the smallest family where subtraction never fails.",
    "The number line mirrors around zero: positives walk right, negatives walk left in equal steps; −3 is the twin of +3.",
    "Comparing is position: further left is smaller. −7 < −2 (the deeper debt, the smaller number); every negative is smaller than every positive and than zero.",
    "Absolute value is distance from zero: |−3| = |3| = 3 — the size, sign-free. Opposite is the mirror twin: the opposite of −3 is +3.",
    "The minus sign wears two costumes: an operation between numbers (5 − 3) and the sign of a number (−3). Position tells them apart; the parse precedes the computation.",
    "Adding a positive walks right; adding a negative walks left. Opposing walks subtract distances and take the bigger's direction: −40 + 60 = +20.",
    "Subtracting a number = adding its opposite: 5 − (−3) = 5 + 3 = 8; −3 − 4 = −3 + (−4) = −7.",
    "The double minus is a reversal reversed: −(−5) = +5 — the mirror of the mirror, removing a debt is a gain. Stacked costumes: even count reads positive, odd reads negative.",
    "Subtraction below zero is the overdraft, not a failure: 3 − 5 = −2 — 'had 3, spent 5, two behind.'",
    "Multiplying: same signs → positive; different signs → negative. Proved by the pattern march (3 × (−2) = −6 down to (−3) × (−2) = +6) and by flips (each negative costume is one reflection).",
    "Division inherits the sign rules (it is multiplication's reverse): (−6) ÷ 2 = −3; (−6) ÷ (−2) = +3.",
    "The working discipline for signed products: SIZE first (unsigned multiply), SIGN second (costume count). Two questions, two answers, one product.",
    "A signed ledger runs by walks, each landing the next start; the two-route check (total gains, total losses, combine) proves it — the bank statement's own reconciliation.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's deltas are signed by definition — month-over-month change (this − last, often negative), variance against forecast, cash-flow direction. The engineer who reads '−12% MoM' by digit instinct ('12 is small') misreads the story; the one who reads by street position ('twelve LEFT of even') reads it right. The signed ledger with its two-route check is exactly how reconciliation files are audited: every line walked, both totals agreed, before the report ships.",
    "Programming: every language's integers are signed, and the sign bugs are legendary — the loop that counts down past zero, the index that goes negative, the timestamp difference that flips. The machine stores negatives in two's complement (Course 1 met the idea): a reflection scheme built precisely on this chapter's flip arithmetic. The costume parse (operation vs sign) is also code grammar: x - -y parses as subtracting a negation — the same two costumes, in the compiler's hands.",
    "Data work: differences, deltas and residuals are the analyst's daily bread, and all are signed — the profit line that dips below zero, the churn that turns negative (net growth), the temperature anomaly series (climate work is a number line both ways). Ordering signed values correctly (−7 before −2 on an ascending axis) is the sorting bug that produces upside-down league tables; the street position rule is the fix.",
    "AI: training is a walk on a signed landscape — the loss goes down (negative gradient direction), updates are signed steps, and the whole method is named for it (gradient DESCENT: walking left on the loss street). An engineer who cannot read signed products cannot read a learning rate times a negative gradient — the update rule of every model trained today, one flip-count at a time.",
    "Your next step in this course: Chapter 5 extends the numbers again — fractions, the honest answer when division leaves a remainder (87 ÷ 6 = 14 with 3 over; the fraction 3/6 says the honest 'half a bag more'). The street gains houses between the integers, and the module's number story continues.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The street, placed: −7 far left, then −5, then −2, then 0, then 1, then 3 rightmost. Smallest to biggest (left to right): −7, −5, −2, 0, 1, 3.",
        "The rule that settled the negatives' order: POSITION — further left is smaller. −7 sits further left than −2, so −7 is smaller: the deeper debt, the smaller the number, whatever the digits are doing. (Digit instinct would say 7 > 2 so −7 > −2 — the mirror runs backwards, and the street, not the digits, has the truth.)",
      ],
    },
    {
      ref: "B2",
      answer: [
        "For −9: absolute value |−9| = 9 (nine steps from zero — the debt's size); opposite +9 (the refund that clears it, the mirror across zero).",
        "For 6: absolute value |6| = 6 (six steps from zero); opposite −6 (the withdrawal that empties it). Distance is sign-free — both twins are the same walk's length; the opposite is the walk turned around.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The walk: start at −4 (four left of zero, freezing side); adding +9 walks 9 RIGHT. Trace it: −4 → −3 → −2 → −1 → 0 (four steps spent reaching even) → then five more: 1, 2, 3, 4, 5. Land at +5.",
        "The 'even' question: 4 of the 9 steps bought only zero — the thaw's cost. The remaining 5 steps earned the above-zero landing. Answer: −4 + 9 = +5, with four steps spent reaching even.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "4 − 9 (operation costume): remove 9 — walk 9 LEFT from 4. Cross zero after 4 steps; land at −5. 'Had 4, spent 9: five behind.'",
        "−4 − 3 (operation): the debt grows — walk 3 LEFT from −4: land at −7. Both terms left-walking: same direction, distances add.",
        "6 − (−2) (operation subtracts the SIGN-number −2): remove a 2-debt — walk 2 RIGHT from 6: land at 8. Compression: 6 + 2 = 8. All three cases say 'subtract = add the opposite': 4 + (−9); −4 + (−3); 6 + 2.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The morning-to-noon climb: −2 + 10 = +8 (start two below zero, walk 10 right — 2 to thaw, 8 above). The climb was 10 degrees: 8 − (−2) = 10, or read directly, +8 sits 10 right of −2.",
        "The noon-to-dusk fall: 8 + (−12) = −4 (start 8, walk 12 left — 8 to reach zero, 4 below it).",
        "The day, one line: (−2) + 10 + (−12) = −4. Dusk reads −4: four below zero, the fall crossing back through freezing. Each leg is a walk; the day is the chain.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "(−6) × 3: size 6 × 3 = 18; one flip → −18. (−6) × (−3): size 18; two flips → +18.",
        "(−12) ÷ 4: size 12 ÷ 4 = 3; one flip → −3. (−12) ÷ (−4): size 3; two flips → +3.",
        "The discipline did the work: unsigned arithmetic for the size (Chapter 2's honest multiplication), costume count for the sign (one reverses, two restore). Two questions, four answers, no muddle.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "Proof one — the pattern table: 3 × (−2) = −6; 2 × (−2) = −4; 1 × (−2) = −2; 0 × (−2) = 0; (−1) × (−2) = +2; (−2) × (−2) = +4; (−3) × (−2) = +6. Each step down the first factor moves the product 2 right — the march is forced by the system's own structure, and it carries the products above zero exactly when the factor crosses below.",
        "Proof two — the flip read: (−3) × (−2) is two costumes deep: 3 × 2 = 6, flip once (one negative) → −6, flip again (second negative) → +6. Each minus costume is one reflection; two reflections restore the original.",
        "Which to teach: the pattern shows WHY (the system could not behave otherwise without breaking its staircase — understanding); the flips are faster in use (a one-second read — fluency). Teach the pattern first (the friend sees the rule is earned, not decreed), then hand them the flips as the working tool — understanding, then speed, in that order.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The estimate: ≈ −25 + 85 − 50 + 10 − 7 ≈ 13 — the close must land near 13.",
        "The ledger lines: open −25; till: −25 + 85 = 60 (right 85, crossing zero at 25 steps in); credit re-stock: 60 − 50 = 10; forgiveness: 10 − (−10) = 10 + 10 = 20 (removing a 10-debt); refunds: 20 + (2 × (−3.50)) = 20 + (−7.00) = 13.00. Close: +13.00 — thirteen ahead.",
        "The two-route check: gains 85 + 10 = 95; losses 25 + 50 + 7 = 82; net 95 − 82 = 13. Both routes agree, and the estimate (≈ 13) agrees — the day is proved three ways: walked, totaled, and sized.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The wall: in the whole numbers, subtraction sometimes fails — 5 − 8 has no answer there. The operation that 'removes' cannot remove more than exists; arithmetic hits a dead end and must refuse. A number system where a basic operation can fail forces workarounds (sentences instead of numbers: 'I owe 3'), and workarounds cannot be added, multiplied or walked.",
        "The dissolution: negatives give every difference an address. 5 − 8 = −3 — a position three left of zero, computable by the same walk rule as any subtraction, needing no special case. With the left half of the street built, subtraction never fails again: every a − b lands somewhere, and the somewhere is a number like any other.",
        "The connections: the ledger needs 'owing' as a number (−40 walked to +20 by the morning's takings — one sentence of arithmetic instead of a paragraph of explanation); the thermometer needs 'below freezing' as a number (−3 + 10 = 7 — the thaw, computed); the bank statement, the lift's basement, the timezone west of London — the world was already using the left half of the street; mathematics caught up and gave it symbols.",
        "The sentence: the street runs both ways, and every operation walks it — addition right and left, subtraction as reversed walks, multiplication and division as flips that compose. Chapter 1 drew the upper street; this chapter built the mirror; the four verbs now travel the whole road.",
      ],
    },
  ],

};
