// Course 2 (fm) — Module 1 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the reading, the equivalence, the joins — tested from naming to comparing to running a tray day. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Read 5/8 aloud, count-then-size, name the two numbers' jobs — and draw the strip.", hint: "Five parts, each an eighth: 'five of the eight equal parts.' The denominator (8) counts the cuts; the numerator (5) counts the taken. Draw: strip in 8, shade 5." },
      { q: "B2. Which is bigger, 1/8 or 1/4 — and why, in one sentence with a picture?", hint: "1/4: more cuts means smaller pieces, so one eighth is LESS than one quarter. Same-top rule: bigger bottom, smaller amount. On the street, 1/8 sits left of 1/4." },
      { q: "B3. 2/7 + 3/7 = ? — with the unit sentence spoken, and the result simplified if possible.", hint: "Sevenths join sevenths: 2 + 3 = 5 sevenths → 5/7. Check for shared factors (5 and 7 share none) — already simplest." },
    ],
    intermediate: [
      { q: "I1. Write three equivalents of 2/3 by the multiply-both rule, and simplify 12/18 fully, naming each factor check.", hint: "Equivalents: ×2 → 4/6; ×3 → 6/9; ×5 → 10/15. Simplify 12/18: both even ÷2 → 6/9... careful — or both divisible by 6 → 2/3 directly. Name the check: 'both even' or 'shared 6.'" },
      { q: "I2. Compare through the meeting ground: 3/5 vs 5/8 — show the ground, the renamings, and the margin.", hint: "Ground 40: 3/5 = 24/40 (×8 both); 5/8 = 25/40 (×5 both). Counts 24 < 25: 5/8 is bigger, by 1/40." },
      { q: "I3. The tray of 32: 3/8 sold by noon, another 1/4 by two o'clock. What fraction is sold, what is left, and how many rolls remain?", hint: "Join first: 3/8 + 1/4 = 3/8 + 2/8 = 5/8 sold; left = 8/8 − 5/8 = 3/8. Rolls left: 3/8 of 32 = 32 ÷ 8 × 3 = 12." },
    ],
    challenging: [
      { q: "C1. Half of 3/4 of a tray — computed two ways: by the fraction-of route (1/2 of 3/4) and by the re-cut route (3/4 into eighths, shared). Show both, and state the answer as a fraction of the whole tray.", hint: "Fraction-of: half of three quarters = 3/8. Re-cut: 3/4 = 6/8; half of the 6 counts = 3/8. Both routes: 3/8 of the tray." },
      { q: "C2. The recipe scaling: a bread for 6 uses 3/4 kg of flour. How much for 8 people — as a single fraction in simplest form, and as a mixed number?", hint: "Per person: 3/4 ÷ 6 = 3/24 = 1/8 kg. For 8: 8 × 1/8 = 1 kg. (Alternative: 3/4 × 8/6 = 24/24 = 1.) Answer: exactly 1 kg — simplest form 1/1, mixed 1." },
      { q: "C3. Essay: fractions as the number system's second extension. Name the wall division hit (87 ÷ 6, remainder 3), show how the fraction 3/6 dissolves it, connect to the street gaining houses, and end with the chapter's sentence: 'draw, re-cut, count.'", hint: "The wall: whole-number division runs out — the remainder is an honest but unfinished answer. The fraction names the leftover: 3/6 of a bag = half a bag; 87 ÷ 6 = 14 1/2 exactly. The street densifies: houses between the integers, always another between any two. The sentence is the method card: picture first, units matched second, counting last." },
    ],
  },

  revision: [
    "A fraction is an amount as parts of a whole: 3/4 — three of the four equal parts; one number, one value, one street address.",
    "The denominator (bottom) counts the equal parts the whole was cut into — the piece size; the numerator (top) counts the parts taken.",
    "The bar means 'out of,' and EQUAL parts are the honesty: unfair cuts make the count a lie.",
    "Bigger bottom, smaller pieces: 1/8 is less than 1/4 — more cuts, smaller parts; digit instinct reads fractions upside down.",
    "Fractions live on the street between the integers: 1/4, 1/2, 3/4 between 0 and 1; 7/4 is one lane past 1, the address of 1 3/4.",
    "Proper fractions are under one (3/4); improper reach or pass it (5/4); the mixed costume says the same thing (1 1/4). Four quarters make a whole: 4/4 = 1 — the conversion's engine.",
    "Equivalent fractions are one amount in different cuts: 1/2 = 2/4 = 6/12 — the same shaded area, the same address.",
    "The multiply-both rule: multiply or divide TOP and BOTTOM by the same number, and the value stands still — the parts travel together, never alone.",
    "Simplify by dividing both by a shared factor until none shares above 1: 8/12 → 2/3; quick checks: both even (÷2), digit sums (÷3), both end 0/5 (÷5).",
    "Comparing unlike fractions: re-cut both onto a common denominator (the meeting ground), then compare counts — 2/3 = 8/12 vs 3/4 = 9/12: quarters win by 1/12.",
    "Same-denominator joins: counts join, the unit stands — 2/5 + 1/5 = 3/5; the bottom is never added (units do not double).",
    "Different-denominator joins: re-cut first, then count — 1/2 + 1/3 = 3/6 + 2/6 = 5/6; joining unlike units is kg + litres.",
    "A fraction OF a quantity: divide by the bottom, multiply by the top — 3/4 of 20 = 20 ÷ 4 × 3 = 15; a proper fraction of a number is always less than the number.",
    "The whole in the working costume: the tray is 5/5 — write it to find remainders (5/5 − 3/5 = 2/5 left).",
    "The method card, three verbs: DRAW (the tray or strip), RE-CUT (onto matching units), COUNT (join, compare, remove) — and a stalled problem asks which verb was skipped.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the analyst's time splits, budget shares and sample fractions are this chapter daily — '2/3 of the tickets escalated,' '3/4 of the budget committed by Q2.' The errors that reach reports are the chapter's mistakes at scale: fractions added tops-and-bottoms (the dashboard that claims 2/5 for 1/2 + 1/3), or fractions-of computed backwards (a 130% 'share'). The meeting ground is the analyst's LC M-craft, and the draw-re-cut-count card is a complete fraction-QA checklist for any spreadsheet that shares a total.",
    "Programming: every language computes in floating-point decimals, but the LOGIC of sharing is fractional — '1/3 of the rows' sampled, '1/2 the traffic' to the B bucket. Coders write ratios as pairs (the fraction as two integers) precisely because 0.333... cannot be stored exactly — the fraction is the honest data type, the decimal the approximation. Integer division's remainder (Chapter 2) plus this chapter's fraction is the exact answer the float only estimates.",
    "Data work: pie charts ARE fraction drawings (each slice a numerator over the total-denominator); percentages are fractions with denominator 100 (Chapter 6 builds the bridge); and 'what fraction of users...?' is the question every funnel analysis asks at each stage. The comparison trap (1/8 vs 1/4 mis-ranked by digit instinct) becomes the mis-sorted league table — the meeting ground is the sort key done right.",
    "AI: training data splits are fractions — 70/100 train, 15/100 validation, 15/100 test — and the splits must sum to the whole (70 + 15 + 15 = 100/100): the same-denominator join, guarding against the leak or the gap. Sampling 'every 1/10th example' is fraction-of at dataset scale; and the learning-rate schedules of later work (halve the rate every epoch) are fraction-of chains — each step the chapter's two-step, wearing calculus clothes.",
    "Your next step in this course: Chapter 6 puts the fractions in money costume — decimals, the same equal-parts idea with power-of-ten cuts (tenths, hundredths), the point as the automatic meeting ground, and the honest rounding that change-giving demands. 3/4 of a pound becomes 0.75, and the tray's pictures become place-value columns.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The reading: 'five parts, each an eighth — five of the eight equal parts.' The denominator (8) counts the cuts (the piece size); the numerator (5) counts the parts taken; the bar says 'out of.'",
        "The strip: one whole cut into 8 equal parts, 5 shaded. The shaded area IS the amount — 5/8 is a single number, and the picture is its portrait.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "1/4 is bigger. The sentence: more cuts make smaller pieces, so one eighth (the whole cut eight ways) is less than one quarter (the same whole cut four ways).",
        "The picture: a strip cut in quarters beside a strip cut in eighths — one quarter's shaded part is visibly twice one eighth's. On the street: 1/8 sits left of 1/4. Same-top rule: equal tops, bigger bottom, smaller amount — the fraction's numbers read opposite to digit instinct.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The unit sentence: 'sevenths join sevenths — two plus three, five sevenths.' Answer: 5/7.",
        "The simplification check: 5 and 7 share no factor above 1 (5 is not even, digit sums 5; 7 shares nothing with 5) — 5/7 is already in simplest form. The answer sits between the addends (bigger than 2/7 and 3/7, under one) — right-sized.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The equivalents of 2/3: ×2 both → 4/6; ×3 both → 6/9; ×5 both → 10/15. Each is the same amount re-cut — the same shaded area, drawn as strips if doubted.",
        "Simplifying 12/18: the direct route — both divisible by 6 → 2/3. The check spoken: 'both even (÷2 would give 6/9), and 6 and 9 share 3 (÷3 gives 2/3) — or take the shared 6 in one step.' Either route lands on 2/3, the simplest costume (2 and 3 share nothing above 1).",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The meeting ground: 40 (both 5 and 8 divide it). The renamings: 3/5 ×8/×8 = 24/40; 5/8 ×5/×5 = 25/40.",
        "The comparison: counts 24 < 25 — 5/8 is bigger. The margin: 25/40 − 24/40 = 1/40 — five eighths wins by exactly one fortieth. (The two are close: both just past half — the street shows them as near neighbours, 5/8 right.)",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The join, units matched first: 1/4 = 2/8 (×2 both) — then 3/8 + 2/8 = 5/8 sold. The unit sentence: 'eighths join eighths.'",
        "The remainder: the whole tray is 8/8; 8/8 − 5/8 = 3/8 left.",
        "The rolls: 3/8 of 32 — divide by the bottom: 32 ÷ 8 = 4 (rolls per eighth); multiply by the top: 3 × 4 = 12 rolls remain. Check by the sold route: 5/8 of 32 = 5 × 4 = 20 sold; 32 − 20 = 12 ✓.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "Route one — fraction-of: half of 3/4 is 1/2 OF 3/4: take 3/4 (three quarter-pieces), split them in halves — each quarter makes two eighths, so three quarters make six eighths, and half of that is three eighths: 3/8.",
        "Route two — re-cut: 3/4 = 6/8 (×2 both); share the 6 counts between two: 3/8 each. The strips drawn: six eighth-pieces, three to a side.",
        "Both routes agree: 3/8 of the whole tray each. The equivalence of the routes is no accident — 'half of' and '÷2' are the same move, and the meeting ground makes the sharing visible as counting.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Per person: 3/4 ÷ 6 — the whole 3/4 shared among 6: 3/24 kg each, simplified: both divisible by 3 → 1/8 kg per person.",
        "For 8 people: 8 × 1/8 = 1 kg — exactly one kilogram. As a single fraction: 8/8 = 1/1; as a mixed number: simply 1.",
        "The alternative route (a check): 3/4 × 8/6 = 24/24 = 1 — the scaling factor (8/6, 'for 8 from 6') applied to the original amount. Both routes: the recipe for 8 needs exactly 1 kg — and the estimate agrees (8 is a third more than 6, and a third more than 3/4 kg is 1 kg).",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The wall: whole-number division runs out of whole answers — 87 ÷ 6 = 14 remainder 3, and the remainder is honest but unfinished: '14 bags and... some rolls.' The system cannot name the leftover; it can only report it.",
        "The dissolution: the fraction names what the remainder was carrying — 3 leftover rolls against bags of 6 are 3/6 of a bag, and 3/6 = 1/2: the honest answer is 14 1/2 bags exactly. Division now completes: every division has a nameable answer, whole or fractional, and the number system's second extension (after Chapter 4's negatives freed subtraction) frees division the same way.",
        "The street: the integers gain houses between them — halves between the wholes, quarters between the halves, eighths between the quarters — always another house between any two (the street densifies forever). Fractions are numbers with addresses: 14 1/2 is a place, one house past 14; 3/8 is an address between 1/4 and 1/2; and every comparison, join and share of the chapter was travel between such addresses.",
        "The sentence, and the method: draw, re-cut, count — the picture first (equal parts or nothing), the units matched second (the meeting ground), the counting last (join, compare, remove). Three verbs carried the chapter, and they carry Chapter 6 too: the same equal-parts idea returns in power-of-ten costume, with the decimal point as the meeting ground built in.",
      ],
    },
  ],

};
