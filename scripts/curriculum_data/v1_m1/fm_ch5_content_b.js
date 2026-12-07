// Course 2 (fm) — Module 1 Chapter 5 content, part B: Lesson 2
// (equivalent fractions; comparing through common denominators)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Same amount, different cuts: equivalence and comparing",
      paras: [
        "The reading is owned; this lesson makes fractions comparable. You meet equivalence — the same amount in different cuts (1/2 = 2/4 = 6/12, drawn as the same shaded area) — learn the multiply-both rule that generates equivalents, and use the common denominator as the meeting ground where any two fractions are compared, added or subtracted as if they were counts of the same piece.",
      ],
      concepts: [
        {
          term: "Equivalent fractions — the same amount, different cuts",
          what: "EQUIVALENT fractions are different writings of one amount: 1/2, 2/4, 3/6, 6/12 all shade the same half of the same tray — cut differently (2, 4, 6, 12 parts), shaded proportionally (1, 2, 3, 6 parts), the same AREA. The generating rule: multiply (or divide) TOP and BOTTOM by the same number, and the fraction's value does not change — 1/2 × both by 4 → 4/8; 6/12 ÷ both by 3 → 2/4. The rule is the tray re-cut: twice the cuts, twice the shaded count, the same amount — whatever you do to the piece size, you do to the piece count, and the amount stands still.",
          why: "Because equivalence is the fraction system's flexibility — the power to re-cut any fraction into the costume a job needs (a common denominator for comparing; a simplest form for reading). And because the multiply-both rule is the beginner's first ALGEBRAIC fact: an operation applied to both parts of a pair that preserves the value — the ancestor of 'do the same to both sides' (the equation-solving of Stage 3) and of ratio scaling (Chapter 6's percentages: 1/2 = 50/100, the same move). Seeing the rule in a drawing (the re-cut tray) makes it a fact about AREA rather than a licence to scribble.",
          how: "Draw one tray three ways: halves with 1 shaded; quarters with 2 shaded; eighths with 4 shaded — the same shaded half, three costumes (1/2 = 2/4 = 4/8). Then run the rule in symbols on each arrow: '×2 top and bottom' from 1/2 to 2/4; '×2 again' to 4/8; and downward '÷2 both' from 4/8 back to 2/4. Finish by simplifying 6/12 in two steps (÷2 → 3/6; ÷3 → 1/2), each step's re-cut named.",
          where: "Every comparison and every sum of unlike fractions (next concept); recipe scaling (1/2 cup = 4/8 cup on the quarter-cup measure); the percentage bridge of Chapter 6 (1/2 = 50/100).",
          connects: "The multiply-both rule is Chapter 6's percentage conversion and Stage 3's equation move in embryo; simplification (dividing both by a common factor) is Chapter 2's division working on a pair.",
        },
        {
          term: "Comparing — the common-denominator meeting ground",
          what: "To compare fractions whose pieces differ in size, re-cut both onto the SAME piece size (a common denominator), then compare the counts — because once the pieces match, amount IS count. The classic: 2/3 vs 3/4. The meeting ground: twelfths (both 3 and 4 divide 12). Rename: 2/3 = 8/12 (×4 both); 3/4 = 9/12 (×3 both). Compare counts: 8 < 9, so 2/3 < 3/4 — three quarters wins by one twelfth. The shortcut cases: SAME bottom — compare tops (3/7 < 5/7: same piece size, more pieces). SAME top — bigger bottom is SMALLER (2/7 > 2/9: same count, ninths are smaller pieces). The meeting ground handles every other case.",
          why: "Because comparing unlike fractions by eye is the beginner's most confident error ('3/4 beats 2/3 because 3 and 4 are both bigger' — true here, accidentally, and false for 2/3 vs 4/5? no — false for 3/5 vs 2/3, where 2/3 = 10/15 beats 3/5 = 9/15 despite smaller-looking digits). The common denominator replaces eyeballing with counting — the one skill Chapter 1 already owns — and the twelfths meeting is drawn, not remembered: two strips re-cut into twelfths, 8 and 9 of them shaded, the extra twelfth visible as the margin of victory. The method also IS the next lesson's addition method (rename, then add counts), taught once, used twice.",
          how: "Compare 2/3 and 3/4 in four moves, drawn: (1) find the meeting ground — 12 (both bottoms divide it); (2) re-cut both: 2/3 ×4/×4 = 8/12; 3/4 ×3/×3 = 9/12; (3) draw two twelfth-strips, shade 8 and 9; (4) compare counts: 8 < 12-parts < 9 — 2/3 < 3/4. Then the shortcuts: 3/7 vs 5/7 (same bottom: 3 < 5) and 2/7 vs 2/9 (same top: sevenths bigger pieces: 2/7 wins).",
          where: "Which discount is bigger (1/3 off vs 30% — Chapter 6 completes this); which recipe fraction is larger; which pitcher holds more (3/8 vs 2/5 of a litre); every 'which fraction?' quiz question.",
          connects: "The meeting ground is the common denominator of the next lesson's addition; the least common multiple idea (12 for 3 and 4) is formalised in Stage 3's algebra; the same-top rule explains the 1/8-left-of-1/4 street fact of Lesson 1.",
        },
        {
          term: "Simplifying — the fraction's best costume",
          what: "Simplifying (or reducing) a fraction means dividing top and bottom by a shared factor until no whole number above 1 divides both: 6/12 → 3/6 (÷2) → 1/2 (÷3); 8/12 → 2/3 (÷4, the shared 4). A fraction is in SIMPLEST FORM (lowest terms) when top and bottom share no factor but 1 — 3/4 is simplest; 9/12 is not (both share 3: 9/12 = 3/4). The test for 'done': check 2 (both even?), then 3 (digit sums), then 5 (both end in 0/5) — the quick factor checks; if none divides both, the costume is best. Simplifying never changes the value — it is equivalence pointed downward.",
          why: "Because the simplest costume is the one the eye reads ('1/2' at a glance; '12/24' with effort) and the one answers are given in (the platform's grader, the recipe card, the exam mark scheme). But the deeper reason is mathematical hygiene: 8/12 and 2/3 are the same number, and leaving answers unsimplified is like writing 4,307 as 4,307.0.0 — true-ish, untidy, and slower to check. The ÷-both rule also strengthens the muscle the chapter is building: fractions are pairs whose parts may be RESHAPED together, never independently (2/4 → 1/2 legal; 2/4 → 1/4 illegal — the top may not travel alone).",
          how: "Simplify four fractions, factor-checks spoken: 6/12 — both even, ÷2 → 3/6; both divisible by 3, ÷3 → 1/2 (done: nothing above 1 divides 1). 8/12 — both even ÷2 → 4/6; both even ÷2 → 2/3 (done: 2 and 3 share nothing). 10/15 — both divisible by 5 → 2/3. 9/12 — digit sums 9 and 3, both ÷3 → 3/4. Each stop: name the check (2, 3 or 5) that justified the step.",
          where: "Final answers everywhere; probability (Chapter 6+); percentage work (50/100 simplifies to 1/2 — the bridge both ways).",
          connects: "The quick factor checks are Chapter 7's divisibility tests arriving early; the 'parts reshape together' discipline is Stage 3's equation rule (both sides together, never one alone); the common-factor hunt is Chapter 2's division working in pairs.",
        },
      ],
      figure: {
        file: "fm_m1_ch5_fig2_equivalence.png",
        caption: "Figure 5.2 — Equivalence and the meeting ground: one tray cut three ways (halves/quarters/eighths — 1/2 = 2/4 = 4/8, the same shaded area, the multiply-both arrows labelled), and the comparison 2/3 vs 3/4 resolved on twelfths (8/12 against 9/12, the winning twelfth drawn apart).",
        reading: [
          "Reading the picture: the top is the equivalence lesson — three cuttings of one tray, the same half shaded in each, the arrows labelled '×2 top and bottom' and '×2 again.' The area never changes; only the costume does. The downward arrows (÷2 both) show simplification running the same rule in reverse.",
          "Read the bottom as the meeting ground: two strips re-cut into twelfths — 2/3's strip with 8 of 12 shaded, 3/4's with 9 — and the extra twelfth drawn apart as the margin: three quarters wins by exactly one twelfth. Once the pieces match, comparing is counting.",
          "Use the margin note as the method card: (1) find a common denominator; (2) multiply both parts of each fraction to reach it; (3) compare (or add) the counts. The same three moves drive the next lesson's addition — learned once, used twice.",
        ],
      },
      exercise: {
        title: "Exercise — Re-cut, then compare",
        task: "Part one: write the next three equivalents of 1/2 by the multiply-both rule, and draw the tray for one of them. Part two: compare through the meeting ground — 2/3 vs 3/4, then 3/5 vs 2/3 — showing the renamings and the counts. Part three: simplify fully, with the factor check spoken at each step: 6/12, 10/15, 9/12.",
        hint: "Equivalents of 1/2: ×2 → 2/4, ×3 → 3/6, ×4 → 4/8. Comparisons: 2/3 = 8/12 vs 3/4 = 9/12 (2/3 smaller); 3/5 = 9/15 vs 2/3 = 10/15 (3/5 smaller). Simplify: 6/12 → 1/2 (÷2 then ÷3); 10/15 → 2/3 (÷5); 9/12 → 3/4 (÷3).",
        solution: [
          "The equivalents: 1/2 ×2 both → 2/4; ×3 both → 3/6; ×4 both → 4/8 — each drawn is the same half-tray, re-cut. The rule spoken: 'whatever happens to the piece size happens to the piece count; the amount stands still.'",
          "The comparisons: 2/3 vs 3/4 — meeting ground 12: 2/3 = 8/12 (×4 both), 3/4 = 9/12 (×3 both); counts 8 < 9, so 2/3 < 3/4 (by one twelfth). 3/5 vs 2/3 — meeting ground 15: 3/5 = 9/15 (×3 both), 2/3 = 10/15 (×5 both); counts 9 < 10, so 3/5 < 2/3 (by one fifteenth) — despite 2/3's smaller-looking digits, the meeting ground is the only judge.",
          "The simplifications, checks spoken: 6/12 — 'both even: ÷2' → 3/6 — 'both divisible by 3: ÷3' → 1/2 (done). 10/15 — 'both end in 0/5: ÷5' → 2/3 (done). 9/12 — 'digit sums 9 and 3: ÷3' → 3/4 (done). Three costumes, three best forms, values unchanged throughout.",
        ],
      },
    },
  ],

  terminology: [
    ["Fraction", "An amount written as parts of a whole: 3/4 — three of the four equal parts; one number, one value, one address on the street."],
    ["Numerator", "The top number: how many parts are taken (the count)."],
    ["Denominator", "The bottom number: how many equal parts the whole was cut into (the piece size)."],
    ["Fraction bar", "The line between them: it reads 'out of' — and it binds the pair into a single number."],
    ["Equal parts", "The honesty condition: every part the same size, so that counting parts measures amount."],
    ["Proper fraction", "A fraction less than one whole: numerator under denominator (3/4)."],
    ["Improper fraction", "A fraction at or past one whole: numerator at or over denominator (5/4 — five quarters)."],
    ["Mixed number", "The whole-and-parts costume of a fraction past one: 5/4 = 1 1/4 ('one and a quarter')."],
    ["Equivalent fractions", "Different writings of one amount: 1/2 = 2/4 = 6/12 — different cuts, the same shaded area."],
    ["Multiply-both rule", "Multiply (or divide) the top and bottom by the same number, and the fraction's value is unchanged — the re-cut rule."],
    ["Common denominator", "A shared piece size onto which two fractions are re-cut, so they can be compared or joined by counting: 12 for thirds and quarters."],
    ["Meeting ground", "The picture name for the common denominator: the strip where both fractions wear the same cuts and amount becomes count."],
    ["Simplify (reduce)", "Divide top and bottom by a shared factor until they share none above 1: 8/12 → 2/3. The value never changes."],
    ["Simplest form (lowest terms)", "A fraction whose top and bottom share no factor but 1: 3/4 is simplest; 9/12 is not."],
    ["Same-top rule", "Comparing shortcut: equal numerators, different bottoms — the bigger bottom means smaller pieces: 2/7 > 2/9."],
    ["Factor check", "The quick divisibility scan for simplifying: both even (÷2)? digit sums divisible by 3 (÷3)? both end 0/5 (÷5)?"],
  ],

};
