// Course 2 (fm) — Module 1 Chapter 5 content, part C: Lesson 3
// (adding and subtracting fractions; a fraction of a quantity)
// + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — Joining parts: adding, subtracting, and taking a fraction OF",
      paras: [
        "Equivalence is the tool; this lesson spends it. Same-denominator fractions join as counts (2/5 + 1/5 = 3/5 — the pieces already match); different denominators re-cut onto the meeting ground first, then join. And the chapter closes with the question every fraction eventually answers: what is 3/4 OF 20 — a fraction of a quantity, computed as divide-by-the-bottom, multiply-by-the-top.",
      ],
      concepts: [
        {
          term: "Adding same-denominator fractions — counts joining",
          what: "When the pieces already match, addition joins the counts and the piece size stands still: 2/5 + 1/5 = 3/5 (two fifths and one fifth: three fifths — no different from 2 rolls + 1 roll = 3 rolls, with 'fifths' as the unit). The denominator is NOT added — it is the unit, and units do not double when counts join (2 kg + 1 kg = 3 kg, not 3 kg²-something). The tray picture: a tray in fifths, 2 shaded from the morning, 1 more by two o'clock — 3 of the 5 shaded, 3/5 gone, 2/5 left (the live lesson's exact story).",
          why: "Because the beginner's reflex is to add everything in sight (2/5 + 1/5 = 3/10 — tops plus tops, bottoms plus bottoms), and the unit picture explains why only the tops join: the bottom names the PIECE, and joining counts never changes what kind of piece you have. This is the same 'unit discipline' as 3 kg + 2 kg: the number joins, the unit persists — fractions are just numbers with built-in units. The picture also explains when the rule FAILS to apply (different bottoms — next concept): joining 2 fifths with 1 quarter is like adding kilograms to litres; the units must be made to match first.",
          how: "Run the tray story: draw a tray in 5 equal parts; shade 2 (morning sales: 2/5); shade 1 more (by two o'clock: 1/5); read the total: 3/5 sold, 2/5 left. Then three sums, unit-sentence spoken: 1/8 + 4/8 = 5/8 ('eighths join eighths: one plus four, five eighths'); 3/7 + 2/7 = 5/7; 1/4 + 1/4 = 2/4 = 1/2 (simplify after — equivalence pointing downward, from Lesson 2).",
          where: "Sales fractions totalled; recipe parts (1/4 cup + 1/4 cup); any same-unit joins: hours in quarters, pizza in eighths.",
          connects: "The unit discipline is Chapter 2's story-cue craft (like units join); simplifying after adding is Lesson 2's skill; the different-denominator case (next) is where the meeting ground earns its keep.",
        },
        {
          term: "Adding different denominators — re-cut, then join",
          what: "When the pieces differ, re-cut both onto a common denominator, then join the counts: 1/2 + 1/3 — meeting ground 6: 1/2 = 3/6 (×3 both), 1/3 = 2/6 (×2 both); join: 3/6 + 2/6 = 5/6. The three moves, always in order: (1) find the meeting ground (a number both bottoms divide — 6 for 2 and 3; 12 for 3 and 4; 20 for 4 and 5); (2) rename each fraction onto it (multiply-both, Lesson 2); (3) join the counts, simplify if a factor shares. Subtraction runs identically with counts removing: 3/4 − 1/6 — ground 12: 9/12 − 2/12 = 7/12.",
          why: "Because unlike pieces cannot join directly (halves and thirds are different units), and the meeting ground converts both into the same unit so counting can work — the method is unit conversion, the exact craft Chapter 7 generalises for metres and litres. The order of moves matters and is worth saying aloud: re-cut BEFORE joining; the beginner who joins first (1/2 + 1/3 = 2/5, the tops-and-bottoms error) has added kilograms to litres. The method also completes the chapter's arc: Lesson 1 read fractions, Lesson 2 made them comparable, Lesson 3 makes them combinable — reading, comparing, combining, the three skills in order.",
          how: "Work three joins, moves named: 1/2 + 1/3 — ground 6; rename 3/6 and 2/6; join 5/6. 2/3 + 1/4 — ground 12; rename 8/12 and 3/12; join 11/12. 3/4 − 1/6 — ground 12; rename 9/12 and 2/12; remove: 7/12. Each sum drawn once (two strips re-cut, the counts shaded together) — the picture keeps the symbols honest.",
          where: "Recipe totals (1/2 cup + 1/3 cup); time in mixed units (3/4 hour + 1/6 hour); any two fractions meeting in one quantity.",
          connects: "The meeting ground is Lesson 2's tool, spent; the unit-conversion framing is Chapter 7's measurement craft; the answer key of the whole course begins here (fractions join before decimals arrive — Chapter 6 does the same sums in decimal costume).",
        },
        {
          term: "A fraction OF a quantity — divide by the bottom, multiply by the top",
          what: "'3/4 of 20' asks: cut 20 into 4 equal parts (divide by the bottom: 20 ÷ 4 = 5 — each part is 5), then take 3 of them (multiply by the top: 3 × 5 = 15). The OF translates as ×: 3/4 of 20 = 3/4 × 20 = 15, computed by the two-step rule (÷ bottom, × top). The order can swap (× top first, ÷ bottom after: 3 × 20 = 60; 60 ÷ 4 = 15 — same answer, and sometimes friendlier numbers), but the bottom always divides and the top always multiplies. The picture: 20 rolls in 4 rows of 5; three rows taken: 15.",
          why: "Because 'fraction of' is the question the world actually asks fractions: 2/3 of the recipe, 3/4 of the batch, 5/8 of the staff, and (arriving in Chapter 6) 20% of the price — every percentage is a fraction-of in decimal costume. The divide-then-multiply rule also closes the loop with Chapter 2: the bottom is the fair-share division (the denominator's job, Lesson 1), the top is the repeat (the numerator's job) — the fraction's two numbers finally DO their two jobs in one computation. And the remainder story comes home: 87 ÷ 6 = 14 r 3, and 3/6 of a bag is the honest 'half a bag more' — the fraction is what the remainder was trying to say.",
          how: "Compute three of-s, two-step spoken: 3/4 of 20 — 'divide by 4: 5; multiply by 3: 15.' 2/3 of 18 — 'divide by 3: 6; multiply by 2: 12.' 5/8 of 40 — 'divide by 8: 5; multiply by 5: 25.' Then one stall story: the tray of 24 rolls, 2/3 sold by noon — 'divide by 3: 8 per third; two thirds: 16 sold, 8 left' (check: 24 − 16 = 8 ✓).",
          where: "Discounts ('1/3 off' — Chapter 6's percentages are these in decimal form); recipe scaling; sharing 'fair shares' of totals; every 'what fraction of...?' question in data work.",
          connects: "Chapter 2's division and multiplication, assembled; Chapter 6's percentage-of is this rule with denominator 100 (20% of 150 = 150 ÷ 100 × 20); Stage 3's algebra multiplies fractions by quantities symbolically — the same two-step.",
        },
        {
          term: "The fraction chapter's method, whole — draw, re-cut, count",
          what: "The chapter's discipline, compressed: DRAW the fraction (tray or strip — the picture that keeps the symbols honest); RE-CUT when units differ (multiply-both onto the meeting ground); COUNT once the pieces match (join, compare, remove — counting is all fractions ever do after the cuts agree). Three verbs, in order, and every skill of the chapter is one of them: reading (draw), equivalence and comparing (re-cut), addition and fraction-of (count). When a fraction problem stalls, the method card asks: have I drawn it? Have I matched the units? Then — and only then — count.",
          why: "Because fraction panic is usually step-skipping: symbols manipulated with no picture ('3/4 of what?'), or unlike units joined with no re-cut. The three-verb card is a complete diagnostic — it names which step was skipped, which is also which lesson to revisit. And the card generalises beautifully: Chapter 6's decimals are fractions with power-of-ten cuts (drawn as place-value columns, re-cut by shifting the point, counted by column); Chapter 7's unit conversions re-cut quantities, not fractions, with the same discipline. Draw, re-cut, count: the module's arithmetic in three words.",
          how: "Run the card on one problem from each lesson: reading — 'draw 5/8' (a tray of 8, five shaded). Comparing — 're-cut 2/3 and 3/4 onto twelfths' (8/12, 9/12). Joining — 're-cut 1/2 and 1/3 onto sixths, then count: 5/6.' Fraction-of — 'draw 24 rolls in thirds; count two of the thirds: 16.' Four problems, three verbs, no panic — the card held every time.",
          where: "Every fraction problem in this course and out of it; the diagnostic when a fraction answer 'looks wrong.'",
          connects: "The card is the chapter's method card (Figure 5.3); Chapter 6 inherits it for decimals ('align the point, then count columns'); Stage 3's algebra runs the same three verbs on symbolic fractions.",
        },
      ],
      figure: {
        file: "fm_m1_ch5_fig3_addition.png",
        caption: "Figure 5.3 — Joining parts: the same-denominator join 2/5 + 1/5 = 3/5 on the tray (counts joining, the unit standing still); the different-denominator join 1/2 + 1/3 re-cut onto sixths (3/6 + 2/6 = 5/6, both strips shown before and after the re-cut); and the fraction-of computation 3/4 of 20 drawn as 4 rows of 5 with three rows taken.",
        reading: [
          "Reading the picture: the top is the same-unit join — one tray in fifths, 2 shaded then 1 more, the count 3 of 5, the bottom's job 'unit, standing still' labelled. Nothing about the pieces changed; only the count grew — 3/5 sold, 2/5 left.",
          "Read the middle as the re-cut join: halves and thirds cannot add (different units — the 'kg + litres' warning drawn between them); both strips re-cut into sixths (3/6 and 2/6 — the multiply-both arrows labelled ×3 and ×2); the counts join on the matched units: 5/6. Order of moves printed beneath: re-cut, THEN join.",
          "Use the bottom as the fraction-of picture: 20 rolls in 4 rows of 5 (the divide-by-the-bottom cut), three rows taken (the multiply-by-the-top count): 15. The two numbers of 3/4 finally doing their two jobs — the bottom cuts, the top takes.",
        ],
      },
      exercise: {
        title: "Exercise — Join and take-of",
        task: "Part one: the tray story — 2/5 sold by noon, 1/5 more by two o'clock; give the fraction sold and left, then compute the rolls for a 30-roll tray. Part two: re-cut and join — 1/2 + 1/3, then 2/3 + 1/4, showing the renamings. Part three: 3/4 of 20 and 2/3 of 18, two-step spoken for each; end with the remainder sentence: 87 ÷ 6 = 14 r 3, and what fraction of a bag the 3 rolls are.",
        hint: "Tray: 2/5 + 1/5 = 3/5 sold, 2/5 left; of 30 rolls: 30 ÷ 5 = 6 per fifth; 3 × 6 = 18 sold, 12 left. Joins: ground 6 → 3/6 + 2/6 = 5/6; ground 12 → 8/12 + 3/12 = 11/12. Of-s: 20 ÷ 4 = 5, × 3 = 15; 18 ÷ 3 = 6, × 2 = 12. Remainder: 3 of 6 = 3/6 = 1/2 — half a bag more.",
        solution: [
          "The tray: 2/5 + 1/5 = 3/5 sold (counts joined, fifths the standing unit); 1 − 3/5 = 2/5 left (the whole is 5/5; remove the sold 3/5). For 30 rolls: 30 ÷ 5 = 6 rolls per fifth; sold 3 × 6 = 18, left 2 × 6 = 12 (check: 18 + 12 = 30 ✓).",
          "The joins: 1/2 + 1/3 — ground 6: 1/2 = 3/6 (×3 both), 1/3 = 2/6 (×2 both); counts: 3/6 + 2/6 = 5/6. 2/3 + 1/4 — ground 12: 2/3 = 8/12 (×4 both), 1/4 = 3/12 (×3 both); counts: 8/12 + 3/12 = 11/12. Both drawn as strips before and after the re-cut: the units matched first, the counts joined second.",
          "The of-s: 3/4 of 20 — divide by the bottom: 20 ÷ 4 = 5; multiply by the top: 3 × 5 = 15. 2/3 of 18 — 18 ÷ 3 = 6; 2 × 6 = 12. The remainder sentence: 87 ÷ 6 = 14 bags remainder 3, and the 3 rolls are 3/6 of a bag — one HALF a bag more: the fraction is what the remainder was trying to say all along (14 1/2 bags' worth, if half-bags could sell).",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The morning's fractions, totalled",
      setup: "By 10am Amara has sold 1/4 of a tray; by noon another 2/4. What fraction is sold, what is left, and — for a 24-roll tray — how many rolls are left?",
      steps: [
        "Same denominators: the counts join, the unit stands — 1/4 + 2/4 = 3/4 sold.",
        "The remainder: the whole tray is 4/4; 4/4 − 3/4 = 1/4 left (counts removed, same unit).",
        "The rolls: 1/4 OF 24 — divide by the bottom: 24 ÷ 4 = 6; the top is 1: 6 rolls left. (Check by the sold route: 3/4 of 24 = 3 × 6 = 18 sold; 24 − 18 = 6 ✓.)",
        "Say it for the stall: 'three quarters gone, a quarter left — six rolls for the afternoon.' Draw, re-cut (not needed — units matched), count: the method card ran in two verbs.",
      ],
    },
    {
      title: "Worked example 2 — Two close fractions, compared through twelfths",
      setup: "Which is bigger: 2/3 of a tray or 3/4 of a tray? And by how much of a tray?",
      steps: [
        "Find the meeting ground: both 3 and 4 divide 12.",
        "Re-cut both: 2/3 ×4/×4 = 8/12; 3/4 ×3/×3 = 9/12.",
        "Compare the counts: 8 < 9 — three quarters is bigger, by exactly 9/12 − 8/12 = 1/12 of a tray.",
        "Verify on the street: 2/3 and 3/4 are close addresses (both past 1/2, both under 1), and 3/4 sits right of 2/3 — the twelfth margin visible as the gap between houses. Comparison by re-cut, settled by count.",
      ],
    },
    {
      title: "Worked example 3 — The half-tray order, shared",
      setup: "Two customers want to split 3/4 of a tray between them equally. What fraction of the whole tray does each get, and how many rolls is that on a 20-roll tray?",
      steps: [
        "Half of 3/4: splitting a quantity in half is taking 1/2 OF it — divide by the bottom (2): 3/4 ÷ 2, computed as 'half of three quarters': 3/4 × 1/2, or in counts: three quarters split is one and a half quarters = 3/8 of the tray each.",
        "The alternative route, drawn: re-cut 3/4 into eighths (×2 both: 6/8); share the 6 counts: 3/8 each — same answer, the meeting ground doing the sharing.",
        "The rolls: 3/8 of 20 — divide by the bottom: 20 ÷ 8 = 2.5 rolls per eighth... the honest note: eighths of 20 rolls are 2.5 rolls each, so each customer gets 3 × 2.5 = 7.5 rolls — a real answer that says 'cut one roll in half' (fractions of rolls are legitimately fractional).",
        "State it for the stall: 'three eighths of the tray each — seven and a half rolls on a twenty-roll tray; the last roll gets halved.' The fraction of a quantity, meeting a quantity that fights back.",
      ],
    },
  ],

};
