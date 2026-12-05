// Course 2 (fm) — Module 1 Chapter 4 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the share, the map and the diagonal. The first is the fraction as a share written as a number, the rationals' ring, and the denominator's honesty (terminating against repeating). The second is the rationals' map: subdivision placements, the density ladder, the costume-changes, the comparisons. The third is the revelation: the diagonal's crowding approximations, the non-repeating fingerprint, the famous family, and the union into the reals.",
    figures: [
      { number: "Figure 1.10", ref: "Lesson 1", note: "3 rolls between 2 → 3/2 = 1.5 (numerator, denominator, the quiet division bar); the rationals' ring with the integers inside (5 = 5/1); terminating (1/4 = 0.25) against repeating (1/3 = 0.333...) — 'a rhythm in the tail means a fraction behind it.'" },
      { number: "Figure 1.11", ref: "Lesson 2", note: "Subdivisions placing the fractions (halves, thirds, quarters, tenths; 5/3, 9/4 past the integers); the density ladder (1/2 → 7/12 → 15/24 → 31/48 → 2/3: no two rationals touch); the shift-trick capturing 0.333... exactly (9x = 3, x = 1/3); 2/3 vs 3/4 at the twelfths." },
      { number: "Figure 1.12", ref: "Lesson 3", note: "The unit square's diagonal: 1.4² = 1.96, 1.41² = 1.9881, 1.414² = 1.999396 — no fraction landing (proved); the fingerprint (the repeat vs the rhythmless tail); √2, √3, √5, π placed; the union — rationals + irrationals = the reals." },
    ],
    tables: [
      "One table supports this chapter: the family record in Guided practice (the number / its decimal tail / its verdict / the fraction or the refusal) — the diagnostic run personally, every tail read to its rhythm.",
    ],
  },

  practical: [
    "Find five fractions at work this week (a recipe's half, a price's quarter, a discount's third) and place each on a drawn line — subdivision by the bottom, count by the top.",
    "The costume drill on your own paperwork: three decimals read back as fractions (0.75, a price, a measurement) and two fractions run forward as decimals — each translation spoken with its tail-verdict.",
    "Run one density ladder by hand between two close fractions of your choice — find three between-landings, and state the sentence ('no two rationals touch').",
    "The approximation habit for one famous irrational: estimate √2 and π in three real situations (a diagonal, a circle's rim), always saying 'approximately — the exact value is irrational, no fraction lands it.'",
    "Keep the two-family sort for a day: every number you meet (prices, times, counts, measurements) silently sorted — rational (nearly all) or irrational (the roots and π in the wild) — and notice how the world runs on rationals while the geometry underneath runs on both.",
  ],

  mistakes: [
    { mistake: "The bigger-both-parts error: '3/4 is more than 2/3 because 3 > 2 and 4 > 3.'", why: "Digit-instinct, applied to both parts at once: bigger top AND bigger bottom read as 'bigger fraction'. But the parts pull in opposite directions (bigger top: more shared; bigger bottom: more shares — smaller pieces), and the instinct cannot feel the tug-of-war. Sometimes accidentally right (3/4 vs 2/3), sometimes disastrously wrong (1/3 vs 1/2).", fix: "The marks decide: place both on the line (subdivide by the bottoms, count by the tops) or meet at a common subdivision (2/3 and 3/4 at the twelfths: 8/12 vs 9/12). Location answers what digits muddle — 'further right is more' has never once needed help from the digits." },
    { mistake: "The repeat-as-failure reading: '0.333... never finishes, so 1/3 is not exactly 0.333... — it only approaches it.'", why: "The endless tail looks like a process that has not arrived — so the decimal is treated as an approximation chasing the fraction. But the fraction IS the tail: 1 ÷ 3 must leave remainder 1 at every step (10 ÷ 3 = 3 r 1, forever), so the 3s repeat by structure — the division is not failing to finish; it is describing its own rhythm.", fix: "The shift-trick, seen once: x = 0.333...; 10x = 3.333...; subtract: 9x = 3; x = 1/3 — exactly, provably, the endless decimal captured. Then the sentence: 'the repeat is not the number failing to arrive; it is the number, arriving in rhythm.' Rational, whatever the tail's length." },
    { mistake: "The calculator's screen taken as the number: '√2 IS 1.41421356 — it says so.'", why: "The screen shows a rounded rational approximation (eight or ten digits, then the display stops), and the stopped digits look complete. But √2's tail runs forever without repeating — the screen's value is one of the crowding approximations, not the number: squared it gives 1.99999999..., not 2.", fix: "The screen-discipline: know what the display is — a costume, rounded to fit; the exact irrational lives beyond it, endless and rhythmless. Test it once: square the screen's √2 (1.99999999..., not 2 — the crowd's member, not the target). The habit serves every measurement: tape measures and screens greet the irrationals with approximations, and the knowing worker reads the greeting as such." },
    { mistake: "The root-always-irrational overreach: '√9 is irrational — it's a square root.'", why: "The rule 'square roots are irrational' is learned without its condition: it holds for NON-SQUARE numbers only. The perfect squares' roots come out clean and whole (√9 = 3, √16 = 4 — rational, integers even), and the overreach misclassifies the clean family.", fix: "The rule with its condition, said whole: 'the square root of any whole number that is NOT a perfect square is irrational — the squares' roots come out clean.' Check the number against the squares' list (1, 4, 9, 16, 25, 36...): a member? The root is an integer. Not a member? The root refuses every fraction — the shelf-diagonal's family." },
    { mistake: "The un-captured irrational: writing '√2 ≈ 1.41, so √2 = 1.41' (the approximation promoted to equality).", why: "Practical measurement blurs into mathematical statement: the tape's 1.41 does the carpenter's job, and the '=' slips in. But 1.41 is rational (141/100) and √2 is provably not — the equation joins two different numbers, one from each family, and every later use inherits the confusion.", fix: "The two-symbol discipline: ≈ for approximations ('√2 ≈ 1.41 — the tape's greeting'), = for exact values ('√2 = the number that squares to 2 — the endless tail itself'). The carpenter's 1.41 is right for the cut; the mathematician's ≈ is right for the page; and the learner who keeps the symbols apart keeps the families apart." },
    { mistake: "'Irrational means crazy' (or: 'these numbers are somehow wrong').", why: "The English word leaks: 'irrational' means unreasonable in everyday speech, so the numbers sound defective or pathological — an accident of Latin (ratio = sharing/reckoning: the rationals are the SHAREABLE numbers, the irrationals simply the un-shareable ones, by proof, not by madness).", fix: "The naming-fact, said once and remembered: 'rational is from RATIO — the numbers of exact shares. Irrational numbers are not crazy; they are un-SHAREABLE — no fraction lands them, and the proof is ancient. The diagonal of a square is irrational, and it is the most reasonable length in the building.' The names describe fraction-hood, not sanity." },
  ],

  guided: [
    {
      title: "Activity 1 — Placements and a ladder (10 minutes)",
      text: "Draw one line from 0 to 3 and place five fractions on it (your choice, mixed bottoms), each placement spoken as 'subdivide by the bottom, count by the top'. Then run one density ladder between two of your placements: find three between-landings, and state the density sentence with the ladder in view.",
      tableNote: "Table 1 — My placements and ladder",
      headers: ["The fraction", "The subdivision spoken", "The landing (between?)", "A between-landing"],
      widths: [18, 30, 26, 26],
      rows: [
        ["(my fraction 1)", "(e.g., 'thirds of 0-to-1')", "(e.g., 'between 1/2 and 1')", ""],
        ["(my fraction 2)", "( )", "( )", "(a fraction between 1 and 2)"],
        ["(my fraction 3)", "( )", "( )", ""],
        ["(my fraction 4)", "( )", "( )", "(between two of my fractions)"],
        ["(my fraction 5)", "( )", "( )", ""],
      ],
      tableAfter: "Read the finished table as the rationals' map made personal: five landings placed by subdivision, the in-between proven twice — 'no two rationals touch; between any two, another, forever.' The line is filling; hold the thought that the next activity fills it further still.",
    },
    {
      title: "Activity 2 — The tail-read (10 minutes)",
      text: "Collect six decimals from your world (prices, measurements, a repeating calculation like 1 ÷ 7, and one calculator-root like √3) and read each tail to its rhythm: terminating? repeating? or the calculator's rounded greeting of a rhythmless irrational? Verdicts spoken with the diagnostic sentence.",
    },
    {
      title: "Activity 3 — The family record (15 minutes, the chapter's artifact)",
      text: "Collect eight numbers from your week — a mix you suspect spans both families (prices, counts, a fraction or two, a root, π from any circle) — and run each through the full diagnostic: decimal tail examined, verdict stated, and the fraction written (if rational) or the refusal named (if irrational). Close with the map: the two families drawn as the reals' halves, your eight numbers placed in theirs.",
      tableNote: "Table 2 — My family record",
      headers: ["The number (context)", "Its decimal tail", "The verdict", "The fraction / the refusal"],
      widths: [30, 22, 16, 32],
      rows: [
        ["(example: the pan's rim ratio)", "3.14159... (rounded)", "irrational", "π — no fraction lands it"],
        ["(my number 1)", "( )", "( )", "( )"],
        ["(my number 2)", "( )", "( )", "( )"],
        ["(my number 3)", "( )", "( )", "( )"],
        ["(my number 4)", "( )", "( )", "( )"],
        ["(my number 5)", "( )", "( )", "( )"],
        ["(my number 6)", "( )", "( )", "( )"],
        ["(my number 7)", "( )", "( )", "( )"],
        ["(my number 8)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished record: eight tails read, eight verdicts earned, the two families sorted — and the map's final ring drawn: rationals + irrationals = the REAL numbers. Chapter 5 takes up the reals in full: the line complete, every point owned, the number universe's last ring for this module.",
    },
  ],

};
