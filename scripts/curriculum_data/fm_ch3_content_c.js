// Course 2 (fm) — Module 1 Chapter 3 content, part C: Lesson 3
// (real formula shapes: the till, the wage, the recipe — and the
// bracket-inserting habit) + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — Real formulas: the till, the wage, the recipe",
      paras: [
        "The law is a procedure; this lesson makes it a livelihood. Three formula shapes from the stall's real paper — the party bill (a sum packaged, then multiplied), the wage day (two products joined), and the recipe costed (a chain of share, repeat, divide) — are written, read, and computed exactly once. The closing habit: bracket-inserting, the two-second act that encodes every 'then' a story speaks.",
      ],
      concepts: [
        {
          term: "The party bill — a sum packaged, then multiplied",
          what: "The formula shape: (a + b + c) × n — several amounts joined into ONE package, the package then repeated. The stall's party of 6 at 3.50, 2.25 and 1.25 per person: (3.50 + 2.25 + 1.25) × 6 = 7.00 × 6 = 42.00. The shape's signature: the bracket sits AROUND the sum and the multiplier stands OUTSIDE — the multiplication is applied to the whole package. Mistaking the shape (writing a + b + c × n) applies the multiplier to the last item only — 3.50 + 2.25 + (1.25 × 6) = 13.25 — and undercharges by 28.75.",
          why: "Because the per-person-times-party shape is the most common money formula in trade: per-item times quantity (one item), per-person times party (this shape), per-hour times hours (the wage shape next), per-gram times weight. Each is 'a unit amount, packaged, repeated' — and the bracket is what makes the package real. The undercharge story is also the chapter's economics: notation errors are not abstract; they are 28.75 on one bill, and a till that never balances for a week before someone asks why.",
          how: "Write the party bill three ways and compute each: the story ('three prices, then times six'), the correct formula ((3.50 + 2.25 + 1.25) × 6), and the broken formula (3.50 + 2.25 + 1.25 × 6). The two answers (42.00 and 13.25) and their gap (28.75) teach the shape better than any rule read aloud. Then re-price the party for 8 people with one edit: (3.50 + 2.25 + 1.25) × 8 = 7.00 × 8 = 56.00 — the package's power: one bracket, any party.",
          where: "Party bills, per-person pricing, per-hour work, per-unit shipping — every 'per' formula in trade.",
          connects: "The wage shape (next concept) is this shape twice, joined; Chapter 6's percentage formulas package differently (the (1 − d/100) shape) but with the same discipline.",
        },
        {
          term: "The wage day — two products joined",
          what: "The formula shape: (a × b) + (c × d) — two repeated groups, each a package, the packages joined. The stall's long day: 6 regular hours at 12.50, plus 2 overtime hours at 18.75: (6 × 12.50) + (2 × 18.75) = 75.00 + 37.50 = 112.50. Strictly, BIDMAS needs no brackets here (the DM lane outranks the AS lane, so the products resolve first anyway) — but GOOD practice brackets each product anyway: the brackets say what the STORY says ('regular is one line, overtime is another'), and they protect the line from later edits (adding a bonus inside the wrong package, or a tax outside both).",
          why: "Because 'legal but unreadable' is half the notation problem: 6 × 12.50 + 2 × 18.75 computes correctly, but the reader must reconstruct the grouping from the law rather than see it. Brackets-as-documentation is the working world's convention — payslips, invoices and code all bracket for MEANING, not just for correctness. The beginner who brackets deliberately is writing for the next reader (themselves, next week) — the same reason Chapter 2 named its lines.",
          how: "Compute the wage day both ways, watching the law and the documentation agree: unbracketed — DM lane: 6 × 12.50 = 75.00, 2 × 18.75 = 37.50; AS lane: 112.50. Bracketed — (6 × 12.50) + (2 × 18.75) = 75.00 + 37.50 = 112.50. Then edit the story: a 10.00 bonus for the evening rush — (6 × 12.50) + (2 × 18.75) + 10.00 = 122.50, the new line joining the packages cleanly.",
          where: "Payslips (regular + overtime + bonus); invoices (parts + labour + delivery); any bill with sections.",
          connects: "Chapter 2's named-line version of this exact wage; Chapter 6 will add tax as a percentage adjustment — the shape grows, the discipline holds.",
        },
        {
          term: "The recipe costed — a chain of operations",
          what: "The formula shape: a chain, each step feeding the next. The stall's spiced rolls: the recipe for 4 uses 300 g of flour at 0.80 per 100 g, and Amara bakes for 7. The chain: per person (300 ÷ 4 = 75 g), scaled (75 × 7 = 525 g), costed (525 ÷ 100 × 0.80 = 4.20). As one expression: (300 ÷ 4 × 7) ÷ 100 × 0.80 — the DM lane several times, left to right: 75 × 7 = 525; 525 ÷ 100 = 5.25; 5.25 × 0.80 = 4.20. The estimate first: 'per person about 80 g (round 75 up), for 7 about 560 g, at 0.80 per 100 g about 4.50' — close to 4.20, right-sized.",
          why: "Because chains are where the chapter's skills assemble: the story has four 'then's (share, scale, convert, price), each becomes an operation, and the order of the chain IS the story's order — with brackets guarding the first step so the rest reads cleanly. Working the chain as a staircase (one rewrite per line) keeps a five-step story auditable; working it in the head does not. The chain also previews Chapter 7's unit conversions (grams to hundreds-of-grams is one; metres, litres and currencies follow the same chain discipline).",
          how: "Run the recipe chain as a staircase, each line named: 'per person: 300 ÷ 4 = 75' → 'scaled: 75 × 7 = 525' → 'in hundreds of grams: 525 ÷ 100 = 5.25' → 'costed: 5.25 × 0.80 = 4.20.' Then check by structure: 525 g is a bit more than 500 g = 5 × 100 g, so the cost is a bit more than 5 × 0.80 = 4.00 — and 4.20 is exactly that 'a bit more.'",
          where: "Recipes scaled and costed; paint for walls (area × coats ÷ coverage); fuel for trips (distance ÷ efficiency × price).",
          connects: "Chapter 2's two-step traces are two-link chains; Chapter 7 generalises the conversion links (units) and Chapter 6 prices them (decimals, percentages).",
        },
        {
          term: "Bracket-inserting — the habit that encodes 'then'",
          what: "The chapter's closing habit: whenever a story says 'first... then...' — or whenever YOU mean one operation to be applied to a package — the brackets go in FIRST, before any computing. The test is the two-second scan: read the story, find the 'then's, bracket the first step, place the second operation outside. 'Take 20 off, then double': (P − 20) × 2, not P − 20 × 2. 'Add the three, then share between two': (a + b + c) ÷ 2. 'Double, then take 20 off': 2P − 20 — the SAME words, different order, different brackets (or none), different answer. The habit also runs in reverse when READING: a formula's brackets tell you its story's 'then's, before you compute a thing.",
          why: "Because bracket-inserting is the moment writing becomes precise: the story lives in your head as a sequence, and the brackets are the sequence made visible. Every formula error this chapter has shown (the clerk's 13.25-for-42.00; the traps' 2-for-8 and 10-for-18) is a 'then' that never got its package. And the habit costs two seconds per formula — the cheapest insurance in mathematics. The professional's rule: if the meaning depends on the order, the brackets are not optional; and if the meaning does NOT depend on order, brackets that document the story still help.",
          how: "Bracket five spoken stories in two seconds each, computing only after: 'add 8 and 4, then times 3' → (8 + 4) × 3 = 36. 'times 3, then add 8' → 4 × 3 + 8 = 20. 'the sum of 20 and 10, shared between 5' → (20 + 10) ÷ 5 = 6. 'take 6 from 20, then halve' → (20 − 6) ÷ 2 = 7. 'double the difference of 12 and 5' → (12 − 5) × 2 = 14. Five stories, five packages, five first-time-right answers.",
          where: "Every formula written or read, from this course's exercises to a bank's interest line to a program's return statement.",
          connects: "This is Chapter 2's named-line habit compressed into notation; Chapter 6's formulas are read by exactly this scan; and programming's parentheses (Course 1's JavaScript) are the same habit in code.",
        },
      ],
      figure: {
        file: "fm_m1_ch3_fig3_formulas.png",
        caption: "Figure 3.3 — Three formula shapes from the stall: the party bill (3.50 + 2.25 + 1.25) × 6 = 42.00 with its broken twin beside it; the wage day (6 × 12.50) + (2 × 18.75) = 112.50 as two packages joined; the recipe chain (300 ÷ 4 × 7) ÷ 100 × 0.80 = 4.20 walked as a four-step staircase.",
        reading: [
          "Reading the picture: the top panel is the party-bill shape — the package (the three prices, bracketed, 7.00) and the multiplier outside (× 6), with the broken twin underneath (no brackets: the multiplier grabs only 1.25 → 13.25) and the 28.75 gap marked between them. The bracket is the difference between the two tills.",
          "Read the middle panel as the wage shape: two packages (75.00 and 37.50), each a product, joined by the + lane into 112.50. The brackets are documentation here — the law would resolve it correctly without them, but the story's structure ('regular is one line, overtime is another') is visible at a glance because they are there.",
          "Use the bottom panel as the chain: four named steps (share, scale, convert, price), each line's result feeding the next, the estimate (≈ 4.50) standing guard at the right. Three shapes, one law — and the bracket-inserting habit that writes them all.",
        ],
      },
      exercise: {
        title: "Exercise — The three shapes, written and computed",
        task: "Part one: the party of 8 at 4.00, 2.50 and 1.50 — write the formula with the package bracketed and compute it. Part two: a 7-hour day at 11.00 plus 3 overtime hours at 16.50 plus a 15.00 bonus — write it as packages joined and compute. Part three: the recipe for 6 uses 450 g of flour at 0.90 per 100 g, and Amara bakes for 9 — run the chain as a named staircase and estimate first.",
        hint: "Party: (4.00 + 2.50 + 1.50) × 8. Wage: (7 × 11.00) + (3 × 16.50) + 15.00. Recipe: per person 450 ÷ 6 = 75; scaled 75 × 9 = 675; hundreds of grams 6.75; costed 6.75 × 0.90 — estimate: 675 g ≈ 700 g ≈ 7 × 0.90 = 6.30.",
        solution: [
          "The party of 8: (4.00 + 2.50 + 1.50) × 8 = 8.00 × 8 = 64.00. The package first (the per-person price, 8.00), then the repeat. The broken twin (4.00 + 2.50 + 1.50 × 8) would compute 4.00 + 2.50 + 12.00 = 18.50 — a 45.50 undercharge; the bracket is worth more than the arithmetic.",
          "The wage day: (7 × 11.00) + (3 × 16.50) + 15.00 = 77.00 + 49.50 + 15.00 = 141.50. Three packages — regular, overtime, bonus — joined by the AS lane. Estimate first: ≈ 7 × 11 = 77 plus ≈ 3 × 17 = 51 plus 15 ≈ 143 — close (141.50), right-sized.",
          "The recipe chain, named lines: 'per person: 450 ÷ 6 = 75 g' → 'scaled for 9: 75 × 9 = 675 g' → 'in hundreds of grams: 675 ÷ 100 = 6.75' → 'costed: 6.75 × 0.90 = 6.075 → 6.08 to the nearest penny.' The estimate (≈ 6.30) guards the size; the structural check: 675 g is a bit less than 700 g, so the cost is a bit less than 7 × 0.90 = 6.30 — and 6.08 is exactly that. (The rounding to the penny is Chapter 6's rule arriving early, honestly labelled.)",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The till line, rescued and proved",
      setup: "The clerk's line was 3.50 + 2.25 + 1.25 × 6 (computed by the machine as 13.25). The story is 'the three prices, then times the customers (6).' Write the corrected line, compute it as a staircase, and prove the difference.",
      steps: [
        "Insert the package the story speaks: (3.50 + 2.25 + 1.25) × 6 — the bracket around the prices, the multiplier outside.",
        "Staircase, one lane per line: Level B — 3.50 + 2.25 + 1.25 = 7.00, rewrite: 7.00 × 6. Level DM — 42.00.",
        "The proof of the gap: machine's reading 13.25 vs story's reading 42.00 — the difference 42.00 − 13.25 = 28.75. Where the gap lives: the broken line multiplied only the 1.25 (giving 7.50) and left the other two prices unrepeated; the correct line multiplied all three (42.00 = 6 × 7.00). The 28.75 is the price of one missing package, stated plainly as the undercharge.",
        "State it for the ledger: 'one missing bracket undercharged the party by 28.75 — the bracket encodes the story's then, and the till's truth depends on it.'",
      ],
    },
    {
      title: "Worked example 2 — The wage day, level by level",
      setup: "The long day: 6 regular hours at 12.50, 2 overtime hours at 18.75. Write the formula as joined packages, walk the staircase, and estimate first.",
      steps: [
        "Estimate: ≈ 6 × 12 = 72 plus ≈ 2 × 19 = 38 → about 110. The answer must land near 110.",
        "Write the packages: (6 × 12.50) + (2 × 18.75) — the story's two lines, bracketed for the reader.",
        "Staircase: Level B — package one: 75.00; package two: 37.50; rewrite: 75.00 + 37.50. Level AS — 112.50.",
        "Compare and verify: estimate 110, answer 112.50 — close. Reverse-check the join: 112.50 − 37.50 = 75.00 (the regular line rebuilt). The wage: 112.50, proved two ways.",
      ],
    },
    {
      title: "Worked example 3 — The two-route expression, agreeing",
      setup: "Compute 20 + 3 × (12 − 4) ÷ 2 two ways: once as the staircase (level by level), once by computing the bracket last-digit-first in the head — and show both routes land on the same number when the law is honoured.",
      steps: [
        "Route one, the staircase: Level B — 12 − 4 = 8; rewrite: 20 + 3 × 8 ÷ 2. Level DM, left to right — 3 × 8 = 24, then 24 ÷ 2 = 12; rewrite: 20 + 12. Level AS — 32.",
        "Route two, head-first with the law: 'the bracket is 8; three eights are 24; halved is 12; plus twenty is 32.' Same lanes, same direction — 32.",
        "The agreement is the point: the law does not prescribe a SPEED, only an ORDER — any route honouring the lanes lands on one number. A route that disrespects the lanes (adding 20 + 3 first: 23 × 8 ÷ 2 = 92) leaves the law, and the estimate (≈ 32) catches it at the compare.",
        "Close with the estimate: 3 × 8 = 24, halved ≈ 12, plus 20 ≈ 32 — the estimate, the staircase, and the head-route all say 32. Three witnesses, one answer.",
      ],
    },
  ],

};
