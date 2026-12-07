// Course 2 (fm) — Module 1 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (the in-between questions; fractions as
// answers; the rationals defined).
// Arithmetic in scripts/fm_m1_math_check.py (fraction checks).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "Rational and Irrational Numbers",
    coverTitle: "Rational and Irrational Numbers",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 4 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 3's edge survey — the numbers between the marks, the next dashed ring opened",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 4: Rational and irrational numbers · FDE Academy",
    intro: {
      para: "Chapter 3 ended at the skeleton's edges: the integers are the line's marks, and the world's quantities walk between them — half a roll, two and a quarter metres, three rolls shared between two bags. This chapter opens the gap-filling ring in two movements. First the RATIONALS: every number that can be written as a fraction — one whole number over another — which is to say, every division's exact answer, every in-between point a repeated share can reach. The halves and thirds, the quarters of money and the fifths of recipes: all rational, all sitting at points between the integer marks (or on them — every integer is rational too: 5 = 5/1).",
      para2: "Then the chapter's genuine surprise: the IRRATIONALS. Between the rational points — packed as they are — there are other numbers, numbers that cannot be written as any fraction at all. The chapter meets the first and most famous: the diagonal of a unit square, whose length (√2 ≈ 1.4142...) refuses every fraction ever proposed — not because the fractions are too coarse, but because the diagonal's exact length is a different KIND of number: an endless, non-repeating decimal, provably fraction-proof. π, the circle's circumference-to-diameter ratio, is its most famous sibling. The chapter shows the proof's shape simply (no fraction ever lands exactly on the diagonal) and holds the wonder honestly: the number line's points are more various than the fractions alone would suggest.",
      para3: "Three lessons carry the chapter. Lesson 1 defines the rationals (fraction-writable numbers, the in-between answers) and meets the denominator's honesty (some divisions land exactly, some walk forever — the repeating decimals, which are still rational). Lesson 2 runs the rationals' map: fractions on the line, the dense packing (between any two, another — forever), and the decimal costumes (terminating and repeating, both rational). Lesson 3 meets the irrationals: the diagonal's story, the endless non-repeating tail as the fingerprint, the proof's plain-English shape, and the two families' union — the REAL numbers, which Chapter 5 completes.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the in-between world — rational, fraction, numerator, denominator, terminating, repeating, irrational, real — is the language of measurement, money and every exact share the working world computes.",
    workedIntro: "The worked examples run the stall's in-between week: three rolls shared between two bags (the exact 1.5, walked and fractioned); the fabric cut at two and a quarter metres (a rational length, placed on the line between the marks); and the corner-to-corner shelf check — a square shelf's diagonal measured against the fractions, and the discovery that no fraction lands (the irrational, met at the market).",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Define a RATIONAL number: any number writable as a fraction — one whole number over another (with the bottom non-zero).",
    "Say why the in-between questions demanded the extension: 'half a roll', '2.25 m', '3 rolls into 2 bags' — no integer answers.",
    "Write shares as fractions: 3 rolls into 2 bags = 3/2 = 1.5 — the division's exact answer, between 1 and 2.",
    "State that every integer is rational: 5 = 5/1, −3 = −3/1, 0 = 0/5 — the rationals contain all previous systems.",
    "Place a fraction on the line: halves between the marks, quarters at the subdivisions, 5/2 at the point between 2 and 3.",
    "Explain the denominator's honesty: some divisions terminate (3/2 = 1.5); some repeat forever (1/3 = 0.333...) — and repeating STILL means rational.",
    "Read the two decimal costumes of the rationals: terminating (1.5, 0.25) and repeating (0.333..., 0.1666...) — both fraction-writable.",
    "Say what makes a number IRRATIONAL: no fraction, any fraction, ever — the endless NON-REPEATING decimal, the proof-proof number.",
    "Tell the diagonal's story: the unit square's corner-to-corner length √2 ≈ 1.41421356... — between 1 and 2, refusing every fraction, the first famous irrational.",
    "Recognise the famous irrationals by name: √2 (the diagonal), π (the circle), and the rule of thumb — most square roots of non-squares are irrational.",
    "State the union: rationals + irrationals = the REAL numbers — every point on the line, the system Chapter 5 completes.",
  ],

  familiar: {
    paras: [
      "The lunch rush ends, and the sharing question arrives: three rolls left, two customers, and Amara's rule — equal shares, exactly. Ben does the whole-number instinct first: one each, one left over — the honest remainder, Chapter-craft from the counting days. But the customers want EQUAL EXACT shares, and Amara cuts the third roll down the middle: three halves between two people — one and a half each. 'Three shared between two,' she says, writing 3/2 on the card, 'equals one and a half — 1.5. That number — one-point-five — is an in-between number: not 1, not 2, and absolutely a number. Half the world's quantities live between the marks, and today the course moves in.'",
      "The measuring tape agrees. The awning repair needs fabric: two and a quarter metres — 2.25, between 2 and 3, rational as anything (a quarter: one shared between four; 2.25 = 2 + 1/4 = 9/4 — nine quarters). The till agrees: prices at 0.85 (85 hundredths — 85/100) and 4.50 (4 + 1/2). The market has been running on in-between numbers all along — money is decimal-fractions wearing currency uniforms — and the chapter's first movement is simply naming the system that owns them: the RATIONALS, every number writable as one whole number over another. The stall's whole price list is rational; so is every measurement, every share, every average the ledger computes.",
      "And then the shelf corner stops the show. The square shelf-unit: one metre each side, and Ben measures the diagonal — corner to corner — out of curiosity: about 1.41 metres, a bit more. 'One and forty-one hundredths,' he starts — and Amara smiles the chapter's second smile. 'Try to write it EXACTLY as a fraction. A hundredth? Close. A thousandth? Closer. Ten thousandths?' The tape measure cannot land it, and — the chapter's revelation — neither can ANY fraction: the diagonal's exact length is the famous √2, and it is IRRATIONAL: no fraction, any denominator, ever lands exactly. The number line holds points the fractions cannot name — endless, non-repeating, proof-proof — and between the rationals' dense crowd, the irrationals fill gaps the fractions never suspected. The stall, of all places, has met the infinite.",
    ],
    transition: "We begin with the in-between answers: the fractions that share, measure and price the world — and the system that owns them all.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The in-between answers: fractions and the rationals",
      paras: [
        "This lesson moves into the gaps. The in-between questions (halves, shares, measured lengths) get their exact answers as FRACTIONS — one whole number over another — and the system of all such numbers gets its name: the RATIONALS. The denominator's honesty is met early (some divisions terminate, some repeat forever — and both are rational), and the containment picture grows another ring: the integers sit inside the rationals, as everything always sits inside what extends it.",
      ],
      concepts: [
        {
          term: "Fractions — the share written as a number",
          what: "A FRACTION is a division written as a number: one whole number over another — 3/2, 'three halves' — meaning 3 shared between 2. The top is the NUMERATOR (what is being shared: 3 rolls); the bottom is the DENOMINATOR (the number of shares: 2 people); the fraction's value is the share each receives (1.5 rolls — one and a half). Three halves read three ways: as a share ('3 between 2'), as a division (3 ÷ 2), as a point on the line (between 1 and 2, exactly halfway... at 1.5). The bottom rule: the denominator is never zero — sharing between zero is the forbidden wall from Chapter 2's world (there is no share to receive), and the fraction 3/0 is undefined, refused.",
          why: "Because the fraction is the in-between world's FOUNDATION notation: every measured length, every price's decimal, every average and every exact share is a fraction wearing one costume or another, and Module 3's entire craft (equivalent fractions, comparing, the four operations) runs on this two-number structure. Meeting it as 'a division written as a number' (rather than a mysterious stacked pair) installs the right instinct from the start: 3/2 IS the answer to '3 between 2' — the fraction bar is a division sign, quiet in costume but loud in meaning. And the never-zero denominator, met as the share-receiving wall, connects backward (Chapter 2's division by zero, refused) instead of arriving as arbitrary law.",
          where: "Every exact share (recipes, splits, portions); every measurement between the marks; money's decimals (prices are fractions in decimal costume); averages, rates, probabilities — the working world's in-between numbers.",
          connects: "Chapter 3's edge survey (the in-between questions, answered); Module 3's full fraction craft (built on this foundation); Module 4's decimals (the fraction's other costume); the rationals, next concept — the system the fractions populate.",
          how: "Write three shares as fractions, each read the three ways: 3 rolls between 2 → 3/2 ('three halves' — the share 1.5, the division 3 ÷ 2, the point between 1 and 2); 1 metre between 4 → 1/4 ('a quarter' — the share 0.25, the point between 0 and 1); 7 rolls between 3 → 7/3 ('seven thirds' — the share 2-and-a-third, the point between 2 and 3). Say the structure on each: 'numerator: what's shared; denominator: how many shares; the fraction: each share's size.'",
        },
        {
          term: "The rationals — every fraction-writable number",
          what: "A RATIONAL number is any number that can be written as a fraction — one whole number over another (denominator non-zero). 1/2, 3/2, 7/3, −4/5, 85/100, 9/4 — all rational. And the containment runs deeper than it looks: EVERY INTEGER IS RATIONAL (5 = 5/1 — five wholes shared between one: still five; −3 = −3/1; 0 = 0/1), so the rationals contain the integers, which contain the wholes, which contain the naturals — the map's rings nest again. The rationals' population between any two integers is endless: between 1 and 2 sit 3/2, 4/3, 5/4, 11/10, ... — a crowd with no gaps-at-fraction-scale, the in-between world fully populated. The name's meaning: 'rational' is from RATIO (a comparing, a sharing) — the numbers of exact shares, not (a common false friend) the numbers of 'reason'.",
          why: "Because naming the system tells the learner what the fractions collectively ARE — a number system, the latest ring, containing all before it — and that namesmanship pays immediately: the question 'is 4 rational?' answers itself (4 = 4/1: yes, trivially — the integers never left), and the question 'is 0.85 rational?' answers itself too (85/100: a fraction in decimal costume — yes). The false-friend note ('rational' ≠ 'sensible' — it's ratio) prevents the peculiar misreading that irrational numbers are somehow crazy or unreasonable: they are simply UN-SHAREABLE, not insane — a naming accident from Latin ratio, handled once and dismissed.",
          where: "All shares, measures, prices, averages; the integers themselves (in fraction costume); every terminating and repeating decimal (Lesson 2's costume show); the working world's default number system.",
          connects: "The map's rings (naturals ⊂ wholes ⊂ integers ⊂ rationals); Module 4's decimals (the rationals' other costume); the irrationals (Lesson 3: the numbers OUTSIDE this ring — named by contrast).",
          how: "Test eight numbers for rationality, each written as a fraction if rational: 1/2 (yes — itself); 7 (yes — 7/1); −4 (yes — −4/1); 0 (yes — 0/1); 0.75 (yes — 75/100, or simpler 3/4); −2.5 (yes — −25/10, or −5/2); 1,000 (yes — 1,000/1); 'the diagonal's length' (NO — the chapter's coming revelation: no fraction lands it — Lesson 3). Seven yeses by writing, one honest deferral.",
        },
        {
          term: "The denominator's honesty — terminating and repeating",
          what: "Run a fraction as a division, and the decimal answer tells a truth about the denominator. TERMINATING: the division ends — 3/2 = 1.5 (halves end), 1/4 = 0.25 (quarters end), 85/100 = 0.85. REPEATING: the division falls into a loop, forever — 1/3 = 0.333... (the 3s march on), 2/3 = 0.666..., 1/6 = 0.1666... (a 1, then 6s forever), 5/11 = 0.454545... (the 45-loop). The honesty: the denominator's prime factors decide — only-2s-and-5s in the bottom (in simplest form) terminates (halves, quarters, fifths, tenths, twentieths — money's family); anything else repeats (thirds, sixths, sevenths, elevenths). And the chapter's key claim, both ways: TERMINATING and REPEATING decimals are BOTH rational — the repeats are fractions in motion (0.333... IS 1/3, exactly; the endless tail is the division still walking, not the number failing to arrive).",
          why: "Because the beginner's quiet fear — '0.333... never finishes, so it is not a real number' — dissolves when the repeat is seen as the DIVISION's rhythm, not a defect: 1 ÷ 3 must leave 1 over, every time (10 ÷ 3 = 3 r 1, again and again), so the 3s repeat BY STRUCTURE, and the fraction names the whole endless decimal exactly. This is the honesty that prepares Lesson 3's contrast: the rationals' endless tails REPEAT (a rhythm, a fraction behind them); the irrationals' endless tails never repeat (no rhythm, no fraction behind them) — the repeat is the fingerprint of fraction-hood, and reading it is the chapter's diagnostic craft.",
          where: "Money (terminating — the 2s-and-5s family); thirds in recipes and repeating in measurement; every fraction's decimal costume read for its rhythm; the irrational-diagnostic (Lesson 3).",
          connects: "Module 4's decimal craft (the costumes, systematised); the denominator's prime factors (Module 2 Chapter 6's atoms, deciding termination — a preview); the repeating fingerprint vs the non-repeating (the chapter's grand contrast).",
          how: "Run four divisions and read their tails: 3 ÷ 2 = 1.5 (terminates — the half); 1 ÷ 4 = 0.25 (terminates); 1 ÷ 3 = 0.333... (repeats — the third: '10 ÷ 3 is 3 r 1, so it must again, and again'); 5 ÷ 11 = 0.4545... (repeats — the two-digit loop). Then the diagnostic sentence on each: 'a rhythm in the tail means a fraction behind it — rational, whatever the length.'",
        },
      ],
      figure: {
        file: "fm_m1_ch4_fig1_share.png",
        caption: "Figure 1.10 — The in-between answers: the fraction as a share written as a number (3 rolls between 2 → 3/2 = 1.5 — numerator, denominator, and the point between the marks); the rationals' ring (every fraction-writable number, the integers inside: 5 = 5/1; the map nesting again); and the denominator's honesty — terminating (1/4 = 0.25) against repeating (1/3 = 0.333... — 'the rhythm means a fraction behind it').",
        reading: [
          "Reading the picture: the top panel is the share made numerical — three rolls, the third cut in half, two people receiving 1.5 each; the fraction 3/2 written large with its parts labelled (numerator: what's shared; denominator: the shares; the bar: a quiet division sign), and the number line showing 3/2's point sitting exactly halfway... at 1.5, between 1 and 2.",
          "Read the middle panel as the ring: the number-universe map with the rationals opened — integers inside (5 = 5/1 shown as the costume-change), the crowd between 1 and 2 drawn as a dense scatter (3/2, 4/3, 5/4, 11/10 marked) with the caption: 'a populated in-between, no gaps at fraction scale.'",
          "Use the bottom panel as the honesty: two long-divisions run side by side — 1 ÷ 4 ending cleanly at 0.25 (terminating: the 2s-and-5s family) and 1 ÷ 3 looping visibly (10 ÷ 3 = 3 r 1, arrowed back into itself: 0.333... repeating) — with the diagnostic printed: 'a rhythm in the tail means a fraction behind it; both costumes are rational.'",
        ],
      },
      exercise: {
        title: "Exercise — Shares, rings, rhythms",
        task: "Part one: write three shares as fractions, each read all three ways (share, division, point): 5 rolls between 2; 1 metre between 5; 7 rolls between 3. Part two: test for rationality, writing the fraction if yes: 6; −2; 0.5; 3/8; 'the diagonal of a unit square'. Part three: run and read the tails: 1 ÷ 2; 1 ÷ 5; 2 ÷ 3; 1 ÷ 9.",
        hint: "Part one: 5/2 = 2.5 (the point between 2 and 3); 1/5 = 0.2 (between 0 and 1); 7/3 = 2.333... (between 2 and 3). Part two: 6 = 6/1 ✓; −2 = −2/1 ✓; 0.5 = 1/2 ✓; 3/8 ✓ (already a fraction); the diagonal — deferred: no fraction lands it (Lesson 3's revelation). Part three: 0.5 (terminates); 0.2 (terminates); 0.666... (repeats — 2/3); 0.111... (repeats — 1/9).",
        solution: [
          "The shares: 5 between 2 → 5/2 ('five halves': the share 2.5, the division 5 ÷ 2, the point halfway between 2 and 3); 1 between 5 → 1/5 ('a fifth': 0.2, between 0 and 1); 7 between 3 → 7/3 ('seven thirds': 2-and-a-third, the division 7 ÷ 3, the point a third of the way from 2 to 3). Each fraction one number in three costumes.",
          "The rationality tests: 6 — YES, 6/1 (the integer in fraction costume); −2 — YES, −2/1; 0.5 — YES, 5/10 or simpler 1/2 (a decimal unmasked); 3/8 — YES, itself (already the costume). The diagonal — DEFERRED, honestly: the chapter's coming claim is that no fraction lands it exactly; its test is Lesson 3's story.",
          "The tails: 1 ÷ 2 = 0.5 (terminating — the half); 1 ÷ 5 = 0.2 (terminating — the fifth, money's family); 2 ÷ 3 = 0.666... (repeating — 10 ÷ 3 = 3 r 1, so the 6s must march forever: the fraction 2/3 exactly); 1 ÷ 9 = 0.111... (repeating — the ninths' famous single-digit loop). The diagnostic on each: a rhythm in the tail, a fraction behind the number — rational, all four.",
        ],
      },
    },
  ],

};
