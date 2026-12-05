// Course 2 (fm) — Module 1 Chapter 4 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the shares, the tails, the diagonal — tested from writing to reading to proving-shaped reasoning. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Write as fractions, read all three ways (share, division, point): 5 rolls between 2; 1 metre between 8; 11 rolls between 4.", hint: "5/2 = 2.5 ('five halves': the share two-and-a-half, the division 5 ÷ 2, the point between 2 and 3); 1/8 = 0.125 ('an eighth'); 11/4 = 2.75 ('eleven quarters': between 2 and 3)." },
      { q: "B2. Which are rational (fraction written if so): 8; −5; 0.125; 3/7; √2?", hint: "8 = 8/1 ✓; −5 = −5/1 ✓; 0.125 = 125/1000 = 1/8 ✓; 3/7 ✓ (already); √2 ✗ — no fraction lands it: irrational (the chapter's revelation)." },
      { q: "B3. Run the divisions and read the tails: 1 ÷ 8; 3 ÷ 4; 1 ÷ 7; 2 ÷ 9.", hint: "0.125 (terminates); 0.75 (terminates); 0.142857142857... (repeats — the six-digit loop of the sevenths); 0.222... (repeats — the 2-loop)." },
    ],
    intermediate: [
      { q: "I1. Place on the line (subdivision spoken): 2/5; 4/3; 7/4; 11/5.", hint: "2/5 — the fifths' second mark (0.4, between 1/3 and 1/2); 4/3 — the thirds' fourth mark (1 1/3, between 1 and 2); 7/4 — the quarters' seventh (1.75, between 3/2 and 2); 11/5 — the fifths' eleventh (2.2, between 2 and 3)." },
      { q: "I2. The costume drill, both ways: 5/8 → decimal; 0.35 → fraction; 0.2727... → fraction (the shift-trick, walked); 7/20 → decimal.", hint: "5/8 = 0.625; 0.35 = 35/100 = 7/20; x = 0.2727..., 100x = 27.2727..., subtract: 99x = 27, x = 27/99 = 3/11; 7/20 = 0.35 (the two agreeing — the same number, two costumes)." },
      { q: "I3. Compare by the line (roads named): 4/9 vs 5/9; 1/4 vs 1/6; 3/4 vs 4/5 (meet at the twentieths); 0.6 vs 7/11.", hint: "4/9 < 5/9 (same bottom: the fifth mark further right); 1/4 > 1/6 (same top: quarters' pieces bigger — 0.25 vs 0.1666...); 3/4 = 15/20 vs 4/5 = 16/20: 4/5 greater; 0.6 vs 0.6363...: 7/11 greater (decimal costume settles it)." },
    ],
    challenging: [
      { q: "C1. The approximation chase, squared: compute 1.7², 1.73², 1.732² and state what they crowd toward, what no fraction lands, and the number's name and family.", hint: "2.89, 2.9929, 2.999824 — crowding toward 3: these chase √3 (the number that squares to 3), which is irrational (3 is not a perfect square): no fraction lands it, the tail is endless and rhythmless (√3 ≈ 1.7320508...)." },
      { q: "C2. The two-family sort, full diagnostic on eight numbers: 0.375; √25; π; 22/7; 0.8333...; √10; 6.25; 0.101101110... (a tail built never to repeat).", hint: "Rational: 0.375 (= 3/8, terminating); √25 = 5 (the clean root!); 22/7 (a fraction — the famous π-approximation, but rational); 0.8333... (= 5/6, the 3-loop); 6.25 (= 25/4). Irrational: π (no fraction lands); √10 (10 is not a square); 0.101101110... (built rhythmless — no loop ever: no fraction can hide in it)." },
      { q: "C3. Essay: the line that the fractions could not fill. Tell the chapter's two movements — the rationals' conquest (shares, subdivisions, density: the in-between world populated beyond removing) and the diagonal's refusal (the crowding approximations, the ancient proof, the rhythmless tail) — and close with the union: what the real numbers are, why the two families are disjoint, and what the carpenter's tape measure has been doing all along.", hint: "Movement one: every share a fraction, every fraction a point, density — no two rationals touch. Movement two: the unit square's diagonal — 1.4, 1.41, 1.414 square to 1.96, 1.9881, 1.999396 — crowding, never landing, no fraction ever (proved); the fingerprint: endless, non-repeating. The union: rationals + irrationals = the reals — every point on the line, disjoint families (a tail cannot both repeat and not repeat), the system of all measurement. The tape measure: greeting the irrationals with rounded rationals, all along — good enough for the cut, exact never." },
    ],
  },

  revision: [
    "A fraction is a division written as a number: 3/2 — '3 shared between 2'; the bar is a quiet division sign.",
    "Numerator: what's shared (top). Denominator: the number of shares (bottom) — never zero (the refused wall).",
    "The rationals: every fraction-writable number — and every integer is rational (5 = 5/1): the rings nest again.",
    "'Rational' is from RATIO — the shareable numbers. Irrationals are un-shareable, not crazy: a naming accident.",
    "Placing a fraction: subdivide by the bottom, count by the top — 5/3 is the thirds' fifth mark, past 1.",
    "Density: between ANY two rationals, another — and another, forever. No two rationals are neighbours.",
    "The denominator's honesty: only-2s-and-5s bottoms (simplest form) terminate; others repeat — thirds, sixths, sevenths, elevenths.",
    "The repeat is the fraction: 1 ÷ 3 leaves remainder 1 every step (10 ÷ 3 = 3 r 1), so the 3s march by structure.",
    "Shift-trick: x = 0.333...; 10x = 3.333...; 9x = 3; x = 1/3 — the endless decimal captured exactly.",
    "Comparing: same bottom — count the marks (5/7 > 3/7); different bottoms — meet at a common subdivision (2/3 vs 3/4 at twelfths) or read decimal costumes.",
    "The irrational's fingerprint: endless AND non-repeating — no rhythm, no fraction behind the tail, provably.",
    "√2: the unit square's diagonal (d² = 1 + 1 = 2) — 1.4² = 1.96, 1.41² = 1.9881, 1.414² = 1.999396: crowding, never landing; no fraction ever squares to 2.",
    "π ≈ 3.14159...: every circle's circumference-to-diameter — irrational, the most famous number there is.",
    "The square-root rule: non-squares' roots are irrational (√2, √3, √5, √10); perfect squares come out clean (√9 = 3, √16 = 4 — rational).",
    "22/7 is rational — a famous π-approximation, not π itself: the approximation must never wear the number's name.",
    "The union: rationals + irrationals = the REAL numbers — every point on the line, two disjoint families, one complete system (Chapter 5's subject).",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the working world runs on rationals while the geometry underneath runs on both — every price, count and rate is rational (decimal costumes of fractions), while every circle's π, every non-square diagonal and every natural growth curve drags irrationals through the models. The FDE's craft knows which is which: the approximation discipline (≈ vs =) is the difference between a spec that promises exactness and one that states tolerance — and the tolerance language of engineering ('±0.05 mm') is the rational world's honest greeting to the irrational lengths it must cut. The density property is the analyst's reassurance: any precision demanded, a rational supplies — the decimals never run out of room.",
    "Programming: floating-point is the chapter's deepest practical echo — the machine stores decimals in binary, and the binary costumes of simple decimal fractions repeat endlessly (0.1 in binary: a rhythm with no end), so the computer's 0.1 + 0.2 is 0.30000000000000004: the repeat, rounded, compounding. This is why financial code computes in integer pennies (terminating by design) and why equality tests on floats are forbidden ('== 0.3' fails) — the tail you learned to read is the bug you learn to avoid. Irrationals in code are always greetings: the math library's √2 and π are rounded constants, known approximations of numbers no representation lands.",
    "Data work: the dashboard's decimals are rationals by construction (counts divided by counts — averages are fractions in decimal costume), and the rounding discipline of reporting ('two decimal places') is costume-choice, not number-change. The density fact underlies every binning and bucketing decision (any boundary precision you choose, the data falls on one side or the other — no gap escapes), and the tolerance-specs of pipelines ('±1% reconciliation') are the applied face of approximation culture: rational bookkeeping around measurements that are often irrational underneath.",
    "AI: the models live on floating-point — trillions of operations on decimal-costumed numbers, each rounded, the errors managed by the science of numerical stability (the course's tail-reading, at industrial scale: the engineer who knows 0.1 is not exactly representable writes the loss-functions and optimisers that survive it). π and the irrationals run through the field's mathematics (the Gaussian's curves, the rotations of attention heads — trigonometry, π everywhere), always computed, never landed: the models greet the irrationals billions of times a second, in rounded rational costumes, and the work gets done.",
    "Your next step in this module: Chapter 5 — Real Numbers. The union gets its full chapter: the line complete and continuous, every point owned by exactly one real number, the comparison craft finished, and the number universe's map closed for this module — the reals as the ocean every later chapter swims in.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "5 rolls between 2 → 5/2: 'five halves' — the share 2.5 each; the division 5 ÷ 2; the point halfway between 2 and 3.",
        "1 metre between 8 → 1/8: 'an eighth' — the share 0.125; the division 1 ÷ 8; the point between 0.1 and 0.15 on the line, in the first unit's eighth-subdivision.",
        "11 rolls between 4 → 11/4: 'eleven quarters' — the share 2.75; the division 11 ÷ 4; the point three-quarters of the way from 2 to 3. Each fraction one number in three readings.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Rational, with fractions written: 8 — 8/1 (the integer in fraction costume); −5 — −5/1 (the sign rides along, the costume works); 0.125 — 125/1000, simplifying to 1/8 (the decimal unmasked); 3/7 — itself (already the costume).",
        "Not rational: √2 — no fraction lands it (the chapter's revelation: every fraction squares to something off 2 — 1.41² = 1.9881, and so on forever): irrational, the diagonal's number.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "1 ÷ 8 = 0.125 — terminates (the eighth: 2s in the bottom, money's family). 3 ÷ 4 = 0.75 — terminates (the quarter).",
        "1 ÷ 7 = 0.142857142857... — repeats, the famous six-digit loop of the sevenths (142857, then round again). 2 ÷ 9 = 0.222... — repeats, the single-digit 2-loop. All four tails read with the diagnostic: a rhythm means a fraction behind it — rational, every one.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "2/5 — the fifths' second mark: 0.4, between 1/3 (0.333...) and 1/2. 4/3 — the thirds' fourth mark: 1-and-a-third, between 1 and 2 (a third of the way).",
        "7/4 — the quarters' seventh mark: 1.75, between 3/2 (1.5) and 2 — three-quarters of the second unit. 11/5 — the fifths' eleventh mark: 2.2, between 2 and 3, a fifth of the way. Each placement: the denominator's subdivision spoken, the numerator's count walked.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "5/8 → 0.625 (the division: 5 ÷ 8, terminating — the eighth's family). 7/20 → 0.35 (terminating — the twentieth: 2s and 5s).",
        "0.35 → 35/100 = 7/20 (place-reading, simplified — and note the round-trip: 7/20 → 0.35 → 7/20, the costume-change losing nothing).",
        "0.2727... → the shift-trick walked: x = 0.2727...; 100x = 27.2727...; subtract: 99x = 27; x = 27/99 = 3/11 — the two-digit loop captured exactly, algebra's first proof-shape in the course.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "4/9 vs 5/9 — same bottom: the ninth mark's fifth is further right: 5/9 greater. 1/4 vs 1/6 — same top: the quarters' piece is bigger (0.25 vs 0.1666...): 1/4 greater.",
        "3/4 vs 4/5 — meet at the twentieths: 15/20 vs 16/20: 4/5 greater (the sixteenth mark further right). 0.6 vs 7/11 — decimal costume: 0.6 vs 0.6363...: 7/11 greater. Four comparisons, four roads, one rule underneath: further right is more.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The squares: 1.7² = 2.89; 1.73² = 2.9929; 1.732² = 2.999824 — each closer to 3, the decimals crowding: these approximations chase √3, the number that squares to 3.",
        "What no fraction lands: √3 itself — 3 is not a perfect square, so the square-root rule applies: irrational, every fraction squares to something off 3, the proof's family (√2's sibling).",
        "The name and family: √3 ≈ 1.7320508... — endless, non-repeating tail, fraction-proof: IRRATIONAL. The crowding values were rational greetings (1.7, 1.73, 1.732 — each a fraction); the number they greet is not one.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Rational: 0.375 — terminating, = 3/8. √25 — the clean root: = 5, an integer (the perfect-square exception). 22/7 — a fraction by construction (the famous π-approximation: rational, and NOT π — the approximation never wears the number's name). 0.8333... — the 3-loop: = 5/6. 6.25 — terminating: = 25/4.",
        "Irrational: π — no fraction lands it (22/7 is a greeting, not the number). √10 — 10 is not a perfect square: the root refuses every fraction. 0.101101110... — built rhythmless (the gaps of 1s grow: 1, 11, 111 — no loop can ever form): no fraction hides in it; the tail IS the proof of its family.",
        "Five and three: the sort complete, and the union standing behind it — rationals + irrationals = the reals, every number in this list a real number, each owned by exactly one family.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The first movement — the rationals' conquest: the in-between questions ('3 rolls between 2') got their exact answers as fractions, the fractions took their places on the line (subdivide by the bottom, count by the top), and the density discovery showed the conquest's depth: between ANY two rationals, another — 1/2 and 2/3 hold 7/12; 7/12 and 2/3 hold 15/24; the halving never ends. No two rationals are neighbours; the in-between world is populated beyond removing; any precision a measurement demands, a fraction supplies. The rationals seemed, for a shining moment, to be everything.",
        "The second movement — the diagonal's refusal: the unit square's corner-to-corner length, demanded by geometry itself (the square on the diagonal equals the sides' squares: d² = 2), greeted every fraction with a near-miss — 1.4 squares to 1.96, 1.41 to 1.9881, 1.414 to 1.999396 — the crowd closing on 2 without a member landing, and the ancient proof closing the case: NO fraction squares to 2. The fingerprint explains why no fraction could have landed: a division's remainders must revisit (only n possible remainders dividing by n), so every fraction's decimal repeats or ends — and √2's tail does neither. The irrational is not the fraction that got away; it is the number that was never going to be a fraction at all.",
        "The union — and the map's last ring for this module: the rationals and irrationals are DISJOINT families (a tail cannot both repeat and not repeat — the diagnostic sorts every number into exactly one), and together they are the REAL NUMBERS: every point on the line, owned; the dense rationals and the rhythmless irrationals sharing one continuous home. This is the system of all measurement, all coordinates, all models — the ocean every later chapter swims in.",
        "And the carpenter's tape measure, all along: it has been greeting the irrationals with rounded rationals — 1.41 for the diagonal, 3.14 for the circle — good enough for every cut ever made, exact never. That is the approximation's honourable role: the rational world's working greeting to the numbers the fractions cannot name. The chapter's sentence: the rationals crowd the line beyond imagining — and the line still had room; the reals are the crowd and the room, together.",
      ],
    },
  ],

};
