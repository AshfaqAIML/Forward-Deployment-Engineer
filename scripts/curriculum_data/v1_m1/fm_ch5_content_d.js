// Course 2 (fm) — Module 1 Chapter 5 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the tray, the meeting ground and the joins. The first is the reading itself — a fraction drawn as shaded parts, with the fair-cut honesty beneath. The second is equivalence: one amount, three cuts, the multiply-both arrows. The third is addition: same-unit joins on the tray, different-unit joins re-cut onto the meeting ground, and the fraction-of computation drawn as rows.",
    figures: [
      { number: "Figure 5.1", ref: "Lesson 1", note: "The tray reading: 3/4 as three of four equal shaded parts (denominator counts the cuts, numerator the taken); the fair-vs-unfair cut; the 0-to-1 lane with halves, quarters, eighths placed — 2/4 on 1/2's mark, 7/4 one lane past 1." },
      { number: "Figure 5.2", ref: "Lesson 2", note: "Equivalence: one tray cut three ways (1/2 = 2/4 = 4/8 — the same shaded area, multiply-both arrows labelled ×2, ×2 and the ÷2 simplification arrows back); the comparison 2/3 vs 3/4 resolved on twelfths (8/12 vs 9/12, the winning twelfth drawn apart)." },
      { number: "Figure 5.3", ref: "Lesson 3", note: "Joining: 2/5 + 1/5 = 3/5 on the tray (counts join, unit stands); 1/2 + 1/3 re-cut onto sixths (the 'kg + litres' warning between unlike units, then 3/6 + 2/6 = 5/6); 3/4 of 20 as 4 rows of 5 with three rows taken = 15." },
    ],
    tables: [
      "One table supports this chapter: the re-cut trace in Guided practice (the pair / the meeting ground / the renamings / the joined counts) — the three-move method on paper, one row per fraction join, the ancestor of Chapter 6's decimal alignment discipline.",
    ],
  },

  practical: [
    "Cook one recipe this week with fraction cups (or watch one being cooked): name each measurement's reading aloud ('two thirds of a cup — the cup cut in three, two taken'), and total the two same-denominator amounts you meet (1/4 + 1/4 of a cup of this and that).",
    "The market test: find three 'fraction off' signs (1/2 price, 1/3 off, 2/3 extra free) and rank them by size through the meeting ground — the comparison skill, spending real money's worth.",
    "Simplify every fraction you write for a week (notes, recipes, splits): 4/8 becomes 1/2, 6/12 becomes 1/2, 10/15 becomes 2/3 — the best-costume habit, installed by repetition.",
    "Fraction-of three real totals: 3/4 of the week's budget, 2/3 of a journey, 1/5 of the month's minutes — two-step spoken each time (divide by the bottom, multiply by the top).",
    "Draw one street with quarters between 0 and 1, and place this week's fraction sightings on it (the discount, the recipe part, the battery level 3/4). Fractions with addresses, met in the wild.",
  ],

  mistakes: [
    { mistake: "Adding tops and bottoms: 1/2 + 1/3 = 2/5.", why: "The two numbers are treated as two separate counts to merge — tops with tops, bottoms with bottoms — as if the fraction were a pair rather than one number. But 2/5 is SMALLER than 1/2 (less than one of the addends!), the arithmetic's own reductio: joining two positive amounts cannot shrink the total.", fix: "The unit test, spoken: 'halves and thirds are different units — like kg and litres. Re-cut first.' Then the three moves: ground 6, rename 3/6 and 2/6, join counts 5/6. The sanity check: the answer must sit between the addends (bigger than 1/2, smaller than 1) — 5/6 does; 2/5 fails instantly." },
    { mistake: "Adding the denominators of like fractions: 2/5 + 1/5 = 3/10.", why: "The bottom is treated as a number to combine rather than the unit that stands still. The picture shows the error: two fifths shaded plus one fifth more fills three of the five parts — 3/5 of the tray — and nothing about the tray grew to ten parts.", fix: "Say the unit sentence before adding: 'fifths join fifths — like rolls join rolls: two plus one, three FIFTHS.' The denominator is the unit; units join counts, never each other. (2 kg + 1 kg = 3 kg — the 2+1=3 with the unit standing.)" },
    { mistake: "Bigger bottom means bigger fraction: '1/8 beats 1/4 because 8 beats 4.'", why: "Digit instinct again, and the fraction's numbers read upside down: the denominator counts CUTS, and more cuts means SMALLER pieces — one eighth is a smaller amount than one quarter, however large the 8 looks.", fix: "Point at the street: 1/8 sits left of 1/4 (smaller pieces live left) — or cut a roll: 8 pieces are smaller than 4 pieces of the same roll. The same-top rule: equal tops, bigger bottom, smaller amount. Say it with the picture; the picture never digit-instincts." },
    { mistake: "Simplifying only the top or only the bottom: 2/4 → 1/4.", why: "The multiply-both (or divide-both) rule is applied to one part alone — the top halves, the bottom stays — which changes the fraction's value entirely (1/4 is half of 2/4's amount). The parts of a fraction travel together or not at all.", fix: "The re-cut picture: dividing the bottom by 2 doubles the piece size, so the count must halve to shade the same area — both move, always. Say '÷2 BOTH' with the arrow through the bar: 2/4 → 1/2, the same shaded half. The bar is a bond, not a separator." },
    { mistake: "Fraction-of computed backwards: 3/4 of 20 as '20 × 4 ÷ 3' (or 20 × 3 ÷ 4 in the wrong order with wrong result).", why: "The two jobs (divide by the bottom, multiply by the top) are remembered as 'do something with 3 and 4' and the order is guessed. The backwards version gives 26.67 — MORE than the whole, for a fraction under one, which the estimate would catch at once.", fix: "The two-step, spoken: 'divide by the BOTTOM: 20 ÷ 4 = 5 (the piece size); multiply by the TOP: 3 × 5 = 15 (the pieces taken).' And the size check: a proper fraction of a quantity is LESS than the quantity (3/4 of 20 must sit under 20) — 15 does; 26.67 cannot." },
    { mistake: "Forgetting the whole when finding the remainder: '3/5 sold, so 5/5 left.'", why: "The whole's costume (5/5) is never written, so the subtraction has nothing to start from — and the beginner, hunting a bottom, writes the sold denominator with a fresh top. The whole is a fraction too (4/4 of a tray, 1 = 5/5), and it must be written to be used.", fix: "Write the whole first, in the sold fraction's own costume: 'the tray is 5/5; sold 3/5; left 5/5 − 3/5 = 2/5.' The whole re-cut into the working denominator is the subtraction's left side, every time — draw the tray and the remaining parts are visibly 2 of the 5." },
  ],

  guided: [
    {
      title: "Activity 1 — The reading gallery (10 minutes)",
      text: "Draw five fractions as shaded strips (your choice: 3/4, 2/3, 5/8, 1/2, 7/4 — the last one past one whole), then have a partner read each back from the picture alone. Swap: they shade, you read. The activity is done when five pictures have been read both directions without a slip.",
      tableNote: "Table 1 — My reading gallery",
      headers: ["The fraction", "The drawing (described)", "Read back as", "Proper / improper / mixed?"],
      widths: [16, 34, 30, 20],
      rows: [
        ["(example: 3/4)", "tray in 4, three shaded", "'three of four equal parts'", "proper"],
        ["(my 1)", "( )", "( )", "( )"],
        ["(my 2)", "( )", "( )", "( )"],
        ["(my 3)", "( )", "( )", "( )"],
        ["(my 4)", "( )", "( )", "( )"],
        ["(my 5)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished gallery as the chapter's foundation made physical: five amounts, five pictures, five readings — and the proper/improper column quietly placing each on the street's map. Every later skill is this reading, plus moves.",
    },
    {
      title: "Activity 2 — The meeting ground, three pairs (10 minutes)",
      text: "Compare three fraction pairs through the meeting ground, showing all moves: the ground chosen, the renamings (multiply-both), the counts compared, and the margin (the difference as a fraction). Pairs: 2/3 vs 3/4; 3/5 vs 2/3; 1/2 vs 5/8. Draw the re-cut strips for at least one pair.",
    },
    {
      title: "Activity 3 — The re-cut trace (15 minutes, the chapter's artifact)",
      text: "Run three fraction joins (one same-denominator, two different: e.g. 1/4 + 2/4; 1/2 + 1/3; 2/3 + 1/4) in the trace table — every move named, every renaming shown, the joined counts simplified where a factor shares. Finish each row with the picture check: does the answer sit between the addends?",
      tableNote: "Table 2 — My re-cut traces",
      headers: ["The join", "Same units?", "The meeting ground", "The renamings", "The joined answer"],
      widths: [18, 14, 16, 30, 22],
      rows: [
        ["(example: 1/2 + 1/3)", "no", "6", "1/2 = 3/6; 1/3 = 2/6", "3/6 + 2/6 = 5/6"],
        ["(my join 1)", "( )", "( )", "( )", "( )"],
        ["(my join 2)", "( )", "( )", "( )", "( )"],
        ["(my join 3)", "( )", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished table: the three-move method (match units, rename, count) on paper, one row per join. Chapter 6's decimal addition is this table with the point as the automatic meeting ground — the discipline transfers whole.",
    },
  ],

};
