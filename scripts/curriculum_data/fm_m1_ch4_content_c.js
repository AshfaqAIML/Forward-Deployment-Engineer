// Course 2 (fm) — Module 1 Chapter 4 content, part C: Lesson 3
// (the irrationals: the diagonal's story; the non-repeating fingerprint;
// the union into the reals) + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The irrationals: the diagonal, the fingerprint, the union",
      paras: [
        "The rationals crowd the line; this lesson meets what they miss. The unit square's diagonal — a length every carpenter has measured, every shelf has carried — refuses every fraction ever written: not approximately, but PROVABLY, and its story (the Pythagoreans' scandal) is mathematics' most famous revelation. The fingerprint of these numbers: the endless NON-repeating decimal — no rhythm, no fraction behind the tail. And the two families' union — rational plus irrational — completes the line's points: the REAL numbers, the system Chapter 5 takes up in full.",
      ],
      concepts: [
        {
          term: "The diagonal's story — √2, the fraction-proof length",
          what: "The unit square: one metre each side. Its diagonal, corner to corner, has a length — call it d. The old theorem (meetable in Module 2 Chapter 3's array world, stated here): the square on the diagonal equals the squares on the two sides added — d² = 1² + 1² = 2, so d = √2, 'the square root of 2' — the number that squares to 2. Measured: about 1.41 m — between 1 and 2, closer to 1.4. And the revelation: NO fraction equals it. Not 14/10 (that squares to 1.96 — close, not 2); not 141/100 (squares to 1.9881); not 1414/1000 (1.999396) — and not any fraction EVER: every fraction squares to something slightly off 2, and the proof (known since ancient Greece) closes the case. √2 is IRRATIONAL: un-fractionable, un-shareable — a number the sharing-world cannot name, sitting on the line between 1.41 and 1.42, real as the shelf.",
          why: "Because this is the course's first PROVED impossibility — not 'we have not found the fraction yet' but 'no fraction exists, and here is why' — and meeting a proved impossibility changes the learner's sense of what mathematics is: a place where the world's deepest facts about numbers can be SETTLED. The story carries history's electricity: the Pythagoreans (whose creed was 'all is number', meaning all is fraction) discovered their own creed's counterexample in the diagonal, and legend says the discoverer's fate was dark — the scandal was real, and the number did not care. The diagonal is also everywhere by nature: every square and every circle drags irrationals behind it (the square's diagonal, the circle's π), so the working world's geometry has always been quietly full of these numbers, approximate-to-any-tolerance but exact-in-no-fraction.",
          where: "Every square's diagonal, every circle's circumference-to-diameter (π); the 1.41-and-a-bit of shelf-measurements; the geometry the built world runs on.",
          connects: "The square root (Module 2 Chapter 7's √ — the operation whose results are often irrational); π (the circle's constant, this chapter's famous sibling); the proof-culture that settles impossibilities (the course's recurring method).",
          how: "Walk the diagonal's approximations, each squared and checked: 1.4 → 1.96 (close, short); 1.41 → 1.9881 (closer); 1.414 → 1.999396 (closer still — the decimals crowding toward 2 without a fraction landing); then the verdict, stated as history states it: '√2 ≈ 1.41421356... — the tail never ends, never repeats, and no fraction equals it: proved. The shelf's diagonal is irrational.'",
        },
        {
          term: "The fingerprint — endless, non-repeating, proof-proof",
          what: "The irrational's diagnostic: a decimal that runs FOREVER with NO REPEAT — no rhythm, no loop, no pattern that a division could be hiding behind. Contrast the rationals' tails: 0.333... (the 3-loop: rational — 1/3 behind it), 0.4545... (the 45-loop: rational — 5/11). The irrational's tail: 1.41421356237309504880... — no loop, ever; the digits pass every statistical test of randomness while being exactly determined (each digit is what it is: the number's own). The two families, side by side on the decimal page: RATIONAL — terminating, or repeating (a fraction behind it, always); IRRATIONAL — endless AND non-repeating (no fraction, provably — the tail is the fingerprint).",
          why: "Because the fingerprint converts an abstract property ('un-fractionable') into a READABLE one ('look at the tail'): the learner who asks 'is this number rational?' learns to ask 'does its decimal tail repeat?' — a question the decimal costume answers at sight (for terminating and repeating) and whose negative is the irrational's mark. The deeper why deserves one sentence: the repeat IS the fraction — a division by n can only leave n possible remainders, so within n steps the remainders must revisit, and the digits loop (that is WHY rationals repeat or end); a number whose digits never loop therefore cannot be any division — no fraction. The fingerprint is not a coincidence; it is the arithmetic of remainders, worn on the tail.",
          where: "Reading any decimal's tail (the diagnostic); √2, π, and the square-root family in the wild; the calculator's screen (which rounds — an irrational shows as a rational approximation, and the learner should know the screen is not the number).",
          connects: "The denominator's honesty (Lesson 1: why rationals repeat — remainders revisited); the famous irrationals by name (this lesson); Chapter 5's reals (the union the fingerprints sort).",
          how: "Read four tails, verdicts spoken: 0.375 (terminates — rational: 3/8); 0.272727... (the 27-loop — rational: 3/11); 1.41421356... (never loops — irrational: √2); 3.14159265... (never loops — irrational: π). Then the fingerprint sentence, with the two irrationals in view: 'a repeat is a fraction hiding; no repeat, no fraction — the endless tail without rhythm is the irrational's signature.'",
        },
        {
          term: "The famous irrationals — √2, π, and the square-root family",
          what: "The irrationals the working world meets by name. √2 = 1.41421356... — the diagonal's number, the first proved irrational (the unit square's corner-to-corner). π = 3.14159265... — the circle's constant (every circle's circumference divided by its diameter: always π, provably irrational) — the most famous number in mathematics. THE SQUARE-ROOT FAMILY: √3 = 1.732..., √5 = 2.236..., √6 = 2.449... — the rule of thumb: the square root of any whole number that is NOT a perfect square is irrational (√4 = 2 exactly — rational! — but √2, √3, √5, √6, √7, √8 all refuse fractions; only the squares — √1 = 1, √4 = 2, √9 = 3, √16 = 4... — come out clean). And the honest small print: irrational RESULTS can come from rational numbers in other costumes (the diagonal's LENGTH is irrational, the square's sides are rational: 1 and 1) — the systems interpenetrate constantly.",
          why: "Because named irrationals give the abstract family its faces: the learner who knows √2 (the shelf's diagonal), π (every circle, from the pan's rim to the wheel) and the square-root rule (most roots refuse) meets the family as CITIZENS of the working world, not as a theorem's exotic by-products. The square-root rule is also immediately practical: estimation and measurement of non-square roots (the 1.41-and-a-bit habit) carries the knowledge that the exact value is irrational — the tape measure's 1.41 is an approximation of a number no fraction reaches, and knowing WHICH numbers those are (non-squares' roots) is a working skill, not a curiosity.",
          where: "Geometry's constants (every circle: π; every square's diagonal: √2-times-the-side); the square roots of daily measurement; the calculator's rounded screens (approximations of irrationals, known as such).",
          connects: "Module 2 Chapter 7's square roots (the operation met properly); the perfect squares' list (the roots that come out clean — the exception family); π's continuing career (circles, arcs, waves — the geometry chapters ahead).",
          how: "Name and place the family: √2 ≈ 1.414 (between 1 and 2 — the diagonal); √3 ≈ 1.732 (between 1 and 2, nearer 2); √5 ≈ 2.236 (between 2 and 3); π ≈ 3.14159 (between 3 and 4 — every circle's ratio). Then the rule-check on six roots: √4 = 2 (rational — the square), √9 = 3 (rational — the square), √16 = 4 (rational), √2, √3, √5 (irrational — the non-squares): 'squares come out clean; non-squares refuse — the family's rule.'",
        },
        {
          term: "The union — rationals + irrationals = the real numbers",
          what: "The chapter's close: the two families together fill the line. The RATIONALS (fraction-writable: terminating or repeating tails) and the IRRATIONALS (fraction-proof: endless non-repeating tails) are disjoint families — a number is one or the other, never both — and their UNION is the REAL NUMBERS: every point on the number line, the complete collection, no point left unowned. The map's newest, largest ring: naturals ⊂ wholes ⊂ integers ⊂ rationals ⊂ REALS, with the irrationals NOT a ring but the reals' other half — the reals' points that the rationals miss (the picture to hold: the rationals are dense but not complete; the irrationals fill what density cannot; together, every point). The course's later chapters (and all of science's computation) run on the reals — the system Chapter 5 completes with the line's full story.",
          why: "Because the union answers the chapter's driving question — 'what fills the line?' — with a structure the learner can hold: two families, one diagnostic (the tail: rhythm or no rhythm), one shared home (the line), one union-name (the reals). The disjointness matters for clarity (a number cannot be both — the tail cannot both repeat and not repeat), and the 'irrationals are not a ring' subtlety is honest: the irrationals are defined BY EXCLUSION (not rational), and the system that contains them and the rationals together is the reals — the largest ring the course needs, and the one every measurement, every coordinate and every model assumes. Chapter 5 takes up the reals in full: the line complete, the comparison craft, and the density made precise.",
          where: "Every point on every number line; all measurement's exact values; the coordinate systems of maps and screens; every chapter of mathematics and science to come.",
          connects: "The map's completed nesting (this chapter's final ring); Chapter 5's real numbers (the full system); every later course chapter (the reals are the working ocean).",
          how: "Sort eight numbers into the two families, then name the union: 0.75 (rational — 3/4); √2 (irrational); 7/3 (rational — repeating tail 2.333...); π (irrational); 0.121212... (rational — the 12-loop: 4/33); √9 = 3 (rational — the square root came out clean); √7 (irrational — the non-square); 1.5 (rational — 3/2). Six rationals, two irrationals — 'and the union of both families, with no overlap and no gap, is the REAL numbers: the line, owned.'",
        },
      ],
      figure: {
        file: "fm_m1_ch4_fig3_diagonal.png",
        caption: "Figure 1.12 — The irrationals: the unit square's diagonal (√2 — the approximations crowding: 1.4² = 1.96, 1.41² = 1.9881, 1.414² = 1.999396 — no fraction landing, provably); the fingerprint side by side (0.333... — the repeat, a fraction behind it; 1.41421356... — no repeat, no fraction); the family (π ≈ 3.14159..., the square-root rule: squares clean, non-squares refuse); and the union — rationals + irrationals = the reals, every point on the line.",
        reading: [
          "Reading the picture: the left panel is the diagonal drawn large — the unit square, its corner-to-corner line labelled d = √2, and beneath it the crowding approximations (1.4, 1.41, 1.414 — each squared, each shown falling short of 2), with the verdict printed: 'no fraction lands it: proved — the first impossibility the course has settled.'",
          "Read the centre panel as the fingerprint: two tails side by side — 0.333333... with its loop highlighted and an arrow to the fraction behind it (1/3), and 1.41421356237... with a magnifier showing no loop anywhere — the caption: 'a repeat is a fraction hiding; the endless, rhythmless tail is the irrational's signature.'",
          "Use the right panel as the family and the union: the named irrationals placed on the line (√2, √3, √5, π between the integers, the square-root rule stated with √4 = 2 circled as the exception), and the map's completed nesting — naturals ⊂ wholes ⊂ integers ⊂ rationals ⊂ REALS — with the irrationals shaded as the reals' other half: 'two families, one line, no point unowned.'",
        ],
      },
      exercise: {
        title: "Exercise — The diagonal, the tails, the union",
        task: "Part one: square the approximations — 1.4, 1.41, 1.414 — and state what each shows, and what no approximation can show. Part two: read four tails with verdicts: 0.6; 0.1666...; 2.71828182... (never repeats); 0.242424... Part three: sort into the families and name the union: 4/5; √5; 0.333...; √16; π; 2.25.",
        hint: "Part one: 1.96, 1.9881, 1.999396 — each closer to 2, none equal; and no fraction EVER squares to 2 (proved) — the approximations crowd, the exact refuses. Part two: 0.6 terminates (rational — 3/5); 0.1666... repeats (rational — 1/6: the 1, then the 6-loop); 2.71828... never repeats (irrational — e, the growth number, famous); 0.2424... repeats (rational — 8/33). Part three: rational — 4/5, 0.333... (1/3), √16 = 4 (clean root), 2.25 (9/4); irrational — √5 (non-square root), π. The union: the real numbers.",
        solution: [
          "The approximations, squared: 1.4² = 1.96 (short of 2 by 0.04); 1.41² = 1.9881 (short by 0.0119); 1.414² = 1.999396 (short by 0.000604) — each step closer, the decimals crowding toward 2. And what no approximation can show: that the crowd never LANDS — no fraction squares to exactly 2, the ancient proof closes the case, and √2's exact value is not any of these, but the endless non-repeating tail itself.",
          "The tails, read: 0.6 — terminates: rational (3/5 — money's family). 0.1666... — a 1, then the 6-loop forever: rational (1/6 — the repeat is the fraction hiding). 2.71828182... — endless, no loop ever: IRRATIONAL (this is e, the growth number — famous sibling of π). 0.2424... — the 24-loop: rational (8/33). The diagnostic held all four: rhythm means fraction; no rhythm means none.",
          "The sort: RATIONAL — 4/5 (itself), 0.333... (the repeat: 1/3), √16 = 4 (the square root came out clean — the exception family), 2.25 (9/4, terminating). IRRATIONAL — √5 (the non-square's root: refuses), π (the circle: refuses). And the union of the two disjoint families — every point on the line, no overlap, no gap — is the REAL NUMBERS: the system Chapter 5 completes.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — Three rolls, two bags: the in-between answer",
      setup: "The lunch-rush share: 3 rolls, 2 bags, equal exact shares. Solve it the whole-number way (with remainder), then the fraction way (the exact answer), place the answer on the line, and read it in both costumes.",
      steps: [
        "The whole-number attempt: one roll per bag, one roll over — the honest remainder (Chapter-craft), but the customer asked for EQUAL EXACT shares, and 'one each, one spare' is not that. The in-between question has no integer answer.",
        "The fraction way: cut the third roll in half — each bag gets 1 + 1/2 = 3/2 rolls. As a division: 3 ÷ 2 = 3/2. As a decimal: 1.5. The exact answer, between 1 and 2, halfway.",
        "On the line: 3/2 sits at the half-mark between 1 and 2 — the subdivision view (the halves cut the stretch; the third mark... the honest placement: 3/2 is the halves' third mark, landing exactly between the integers). Both costumes read aloud: 'three halves' (the share-language) and 'one point five' (the money-language).",
        "The verdict: the in-between question demanded an in-between number, and the fraction supplied it exactly — 3/2 = 1.5, rational (of course: a fraction by construction), the chapter's whole first movement in one lunchtime.",
      ],
    },
    {
      title: "Worked example 2 — The fabric cut: 2.25 metres, placed and fractioned",
      setup: "The awning repair needs 2.25 m of fabric — a measured length, in-between by nature. Place it on the line, write it as a fraction, read its decimal tail, and confirm its family.",
      steps: [
        "The placement: 2.25 sits between 2 and 3 — a quarter of the way from 2 (the 0.25 beyond 2). On the subdivided line: the quarter-marks' ninth landing — 9/4 — same point, finer costume.",
        "The fraction, built: 2 wholes plus a quarter = 2 + 1/4 = 8/4 + 1/4 = 9/4 ('nine quarters'). The costume-change verified by division: 9 ÷ 4 = 2.25, terminating — the tail ends, as it must (the denominator 4: only 2s — money's family).",
        "The tail, read: 2.25000... — terminating (the zeros are cosmetic; the value ended at the hundredths): RATIONAL, the fraction 9/4 behind it, exactly.",
        "The verdict: the measured length is an in-between rational — placed (between 2 and 3), fractioned (9/4), tailed (terminating), family confirmed (rational). The tape measure's world, in one number.",
      ],
    },
    {
      title: "Worked example 3 — The shelf's diagonal: the number the fractions miss (the chapter's capstone)",
      setup: "The square shelf-unit, 1 metre per side. Measure the diagonal, chase it with fractions, meet the proof, and place the discovery in the two-family map.",
      steps: [
        "The measurement: corner to corner, the tape reads about 1.41 m — between 1 and 2, and the shelf's own geometry says more: the square on the diagonal equals the two sides' squares added (1 + 1 = 2), so the diagonal's length is √2 — the number that squares to 2.",
        "The fraction-chase: 14/10 = 1.4 — squares to 1.96: short. 141/100 = 1.41 — squares to 1.9881: short. 1414/1000 — 1.999396: closer, still short. 14142/10000 — 1.99996164: the fractions crowd toward the diagonal and never land — and (the proof, ancient and settled) NO fraction ever lands: every possible fraction squares to something off 2.",
        "The placement: √2 sits on the line between 1.41 and 1.42, its decimal tail 1.41421356... running forever with no repeat — the fingerprint of the fraction-proof. The shelf's exact diagonal is IRRATIONAL: real as the wood, un-writable as a share.",
        "The map: the rationals (dense, everywhere — the fractions crowded) plus the irrationals (√2 among them — the crowd's missing points) equals the REALS — every point on the line, the shelf's diagonal owned at last. The market stall, of all places, has met the infinite: and the carpenter's 1.41 was never an approximation of a fraction — it was a greeting to a number the fractions cannot name.",
      ],
    },
  ],

};
