// Course 2 (fm) — Module 2 Chapter 7 content, part C: Lesson 3
// (the law on the stall's formulas: one-line chains; story-to-symbols
// both ways; the law in the machine) + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The law at work: one-line chains, two-way translation, the machine's lanes",
      paras: [
        "The lanes are walked; this lesson runs the law on the stall's real formulas. The module's chains compress into single expressions (the break-even, the party bill, the wage-plus-bonus) — and the law guarantees the line means what the named lines meant. The story-to-symbols translation runs BOTH ways (every 'then' bracketed; every bracket read back as a step), and the chapter closes where the law lives its double life: in every calculator, spreadsheet and program — the same lanes, compiled.",
      ],
      concepts: [
        {
          term: "The one-line chains — the module, compressed",
          what: "The module's named-line chains, now single expressions under the law. THE BREAK-EVEN: 'takings: 144 × 0.85 = 122.40; profit: 122.40 − 96 = 26.40' compresses to 144 × 0.85 − 96 — DM lane first (122.40), then AS (26.40): one line, the story's two steps, the law holding the order. THE PARTY BILL: (3.50 + 2.25 + 1.25) × 6 = 7.00 × 6 = 42.00 — the bracket IS the 'add the prices, then.' THE WAGE-PLUS-BONUS: (6 × 12.50) + (2 × 18.75) + 10.00 = 75.00 + 37.50 + 10.00 = 122.50 — three packages (two documented by brackets, the bonus bare), joined by the AS lane. Every chain the module built has its one-line form, and the translation between the forms is exact.",
          why: "Because compression is what notation is FOR: the named lines were the training wheels (external state, one verb per line — the discipline that made the chains auditable), and the expression is the riding (the same audit, in the lanes' own order). The equivalence is the chapter's quiet guarantee — the law was built so that the one-line form computes exactly what the step-by-step form did — and the working world runs on the one-line form: every spreadsheet cell, every formula in a report, every line of pricing code is a named-line chain, compressed. The learner who can translate both ways (expand an expression into steps; compress steps into an expression) owns formula reading and formula writing at once.",
          where: "Every spreadsheet cell; every formula in business and science; the platform's own exercise expressions; the algebra's working, which begins here.",
          connects: "Chapters 2, 3 and 4's chains (the sources being compressed); the story-to-symbols craft (next concept) as the translation's engine; the machine's expressions (final concept) — the compressed forms, compiled.",
          how: "Compress and expand, both ways: expand 144 × 0.85 − 96 into named lines ('takings: 144 × 0.85 = 122.40; profit: − 96 = 26.40'). Compress the recipe chain ('per person: 300 ÷ 4 = 75; scaled: × 7 = 525; costed: × 0.80 ÷ 100... the honest compression: 300 ÷ 4 × 7 × 0.80 ÷ 100 — the DM lane, left to right: 4.20. Check against the named lines: they agree, exactly — the law held the story's order in one line.",
        },
        {
          term: "Story-to-symbols, both ways — the chapter's craft",
          what: "The translation, trained in both directions. STORY TO SYMBOLS: find the 'then's, package the first step, place the second outside — 'take 20 off, then double' → (P − 20) × 2; 'double, then take 20 off' → 2P − 20 — the same words reordered, 40 apart at P = 60, the bracket placing the 'then.' SYMBOLS TO STORY: read the packages as steps — '(6 × 12.50) + (2 × 18.75)': 'the regular package (75.00), the overtime package (37.50), joined' — the bracket's contents named, the lanes ordering the telling. Both directions fluent, every formula met becomes usable and every story worth computing becomes writable.",
          why: "Because formula-blindness is the working world's quiet tax: the payslip's line, the bank's formula, the platform's expressions — all decorative to the reader who cannot translate, all transparent to the reader who can. The two-way craft is also the course's bridge to the algebra: 'solve for x' is symbols-to-story at letter-scale, and 'model the story' is story-to-symbols — the translation IS mathematics' daily work. The chapter trains it on the module's own formulas (the stall's stories, the week's chains) so the fluency arrives attached to meaning.",
          where: "Every formula met (banks, bills, books) and written (models, plans, code); the algebra course's whole method; the platform's formula exercises.",
          connects: "Lesson 1's brackets as stage directions; the one-line chains (previous concept) as the translations' products; Module 1 Chapter 3's two-way habit, at module depth.",
          how: "Translate three each way, spoken: story→symbols — 'the sum of 20 and 10, shared between 5' → (20 + 10) ÷ 5 = 6; 'times 3, then add 8' → 4 × 3 + 8 = 20; 'take 6 from 20, then halve' → (20 − 6) ÷ 2 = 7. symbols→story — '5 × (12 + 3)': 'the package: twelve and three joined (15); five of them (75)'; '(144 − 57) ÷ 6': 'what remains (87), then into bags (14 r 3)' — the module's canon, read back aloud.",
        },
        {
          term: "The law in the machine — calculators, sheets, code",
          what: "The agreement lives in every computing device, identically. THE CALCULATOR: 3 + 4 × 2 keyed as written answers 11 — the machine's lanes are the law's (and its bracket keys exist precisely because stories have 'then's). THE SPREADSHEET: =B2*(1-C2) computes the package (1 − C2) first, then the × — a BODMAS expression in a cell, and the classic sheet-bug is the missing bracket (the discount applied to one row instead of the section — Module 1's clerk, at scale). THE PROGRAM: every language resolves by precedence — powers, then × ÷, then + −, parentheses overriding — and the compiler does not read the writer's intent, only the line. The professional's habits: bracket for MEANING even where the law would manage; estimate before trusting any computed cell.",
          why: "Because the machine's honesty about the LINE and blindness to the STORY is the single most expensive asymmetry in working arithmetic: the calculator computes 3.50 + 2.25 + 1.25 × 6 with total confidence and total wrongness-for-the-story — 13.25, the law, not the meaning. The bracket decision is made in the story, before any machine is touched; the estimate is the standing guard on every machine's output. Course 1 met the machine's expressions; this chapter has now earned them — the lanes the machine runs are the lanes the learner walks.",
          where: "Every calculator keypress; every spreadsheet formula (the working world's most-written BODMAS); every line of code that computes; the FDE's models, dashboards and reconciliation formulas.",
          connects: "Course 1's spreadsheets and code (the law, compiled); the missing-bracket trap's permanent cure (bracket at the story level); Chapter 8's estimation — the guard on every machine result.",
          how: "Run the machine-check, once, hands-on: key 3 + 4 × 2 into any calculator — 11, the law. Key (3 + 4) × 2 — 14, the override. Write a one-cell formula for the party bill — =(3.5+2.25+1.25)*6 — 42.00, the story. Then the professional's rule, said: 'the bracket decision is made in the story; the machine computes lines, not meanings; the estimate signs every result.'",
        },
      ],
      figure: {
        file: "fm_m2_ch7_fig3_formulas.png",
        caption: "Figure 2.21 — The law at work: the module's chains compressed into one-line expressions (144 × 0.85 − 96 = 26.40; the party bill's bracket; the wage's three packages); the two-way translation (story 'then's becoming brackets; brackets read back as steps — 'take 20 off, then double' → (P − 20) × 2 vs 'double, then off' → 2P − 20); and the machine's lanes (the calculator's 11, the spreadsheet's =(sum)×6, the code's precedence — 'the machine computes lines, not meanings').",
        reading: [
          "Reading the picture: the top panel is the compression — the break-even's named lines (left) and its one-line form (right), joined by an equals-sign bridge, with the law's guarantee printed beneath: 'the line means exactly what the lines meant.'",
          "Read the middle panel as the two-way arrows: a story sentence on the left, its formula on the right, the bracket drawn around the story's first step — and the mirrored pair ('off, then double' vs 'double, then off') shown 40 apart at P = 60, the bracket placing the 'then.' The reverse arrows: formulas with their packages arrowed back into story-steps, read aloud.",
          "Use the bottom panel as the machine's card: the calculator's screen (11 — the law), the spreadsheet cell (=...*6 — the story, bracketed), and the code line — three devices, one set of lanes, with the professional's rule printed: 'bracket at the story level; estimate on every result; the machine computes lines, not meanings.'",
        ],
      },
      exercise: {
        title: "Exercise — Compress, translate, and run the machine",
        task: "Part one: compress the two-step story into one line — '144 rolls at 0.85, then costs of 96 removed' — and evaluate by lanes. Part two: translate both ways — 'the sum of 20 and 10, shared between 5'; and read '(12 − (3 × 2)) ÷ 3' back into story steps. Part three: the machine rule — key or write the party bill as one expression, and say the professional's three habits in one line.",
        hint: "Part 1: 144 × 0.85 − 96 = 122.40 − 96 = 26.40 (DM lane, then AS). Part 2: (20 + 10) ÷ 5 = 6; the nest reads: 'three twos (6), taken from twelve (6), shared between three (2).' Part 3: =(3.50+2.25+1.25)*6 = 42.00; the habits: 'bracket at the story level; the machine computes lines, not meanings; the estimate signs every result.'",
        solution: [
          "The compression: the story's steps — 'takings: 144 × 0.85'; 'profit: − 96' — become 144 × 0.85 − 96. By lanes: DM first — 144 × 0.85 = 122.40; then AS — 122.40 − 96 = 26.40. One line, two steps, the law holding the story's order exactly.",
          "The translations: story to symbols — 'the sum of 20 and 10, shared between 5': the sum is the package → (20 + 10) ÷ 5 = 30 ÷ 5 = 6. Symbols to story — '(12 − (3 × 2)) ÷ 3': the innermost package is 'three twos' (3 × 2 = 6); the outer is 'taken from twelve' (12 − 6 = 6); the outside is 'shared between three' (6 ÷ 3 = 2). Each bracket a step, each step said.",
          "The machine: the party bill as one expression — =(3.50+2.25+1.25)*6 — computes 42.00 (the package first, then the repeat: the story). The professional's habits, one line: 'bracket at the story level — the machine computes lines, not meanings — and the estimate signs every result.' The law owned, translated, and run.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The party bill, two ways and a bridge",
      setup: "The party of 6 at 3.50, 2.25 and 1.25 per person, with a 5.00 group discount AFTER the multiplication. Write the one-line expression, evaluate by the staircase, and bridge it back to the named lines.",
      steps: [
        "The story's 'then's: 'add the prices' (package), 'times the party' (outside), 'discount off' (last, joined by the AS lane). The expression: (3.50 + 2.25 + 1.25) × 6 − 5.00.",
        "The staircase: Level B — 3.50 + 2.25 + 1.25 = 7.00 → rewrite: 7.00 × 6 − 5.00. Level DM — 7.00 × 6 = 42.00 → rewrite: 42.00 − 5.00. Level AS — 37.00.",
        "The bridge back, named lines: 'per person: 7.00' / 'the party: × 6 = 42.00' / 'after discount: − 5.00 = 37.00' — three steps, three names, and the expression's three landings match them exactly.",
        "The estimate as guard: 'about 7 × 6 = 42, minus 5: about 37' — the staircase's 37.00 lands inside. The one-line form, the named form, the estimate: three witnesses, one answer — 37.00.",
      ],
    },
    {
      title: "Worked example 2 — The break-even, one line at last (the module's arc, closed)",
      setup: "The question that opened Chapter 4 and priced Chapter 3: 144 rolls at 0.85, costs 96.00. One line, by lanes; then the boundary's one-liner beside it; then the arc's sentence.",
      steps: [
        "The line: 144 × 0.85 − 96.00. By lanes: DM — 144 × 0.85 = 122.40; AS — 122.40 − 96.00 = 26.40. The day's profit, one expression, the law holding the story's two steps.",
        "The estimate: '145 × 0.85 ≈ 123, minus 96: about 27' — 26.40 lands inside. And the boundary beside it: 96 ÷ 0.85 = 112.94 (2 dp), the 113th roll the first that pays — the expression's other half, Chapter 4's craft.",
        "The arc's sentence: the break-even took a chapter to ask (Ch 3: the product), a chapter to compute (Ch 4: the share), and a law to compress (this chapter: one line) — 144 × 0.85 − 96 = 26.40, and the stall's first business question is now a single expression the trainee can write on a price card.",
        "The verdict: '26.40 the day's profit; 112.94 the boundary; 113 the first payable roll — asked, computed, compressed: the module's arc in one line.'",
      ],
    },
    {
      title: "Worked example 3 — The wage-plus-bonus card (the chapter's capstone)",
      setup: "The long day: 6 regular hours at 12.50, 2 overtime at 18.75, a 10.00 evening bonus, and then tax at 8% of the pre-tax total. Write the full one-line expression with the tax package nested, evaluate by the staircase, and read the formula back into its story.",
      steps: [
        "The story's structure: 'the day' = regular + overtime + bonus (three packages joined); 'then tax' = 8% of that day, removed — the day is the package inside the tax's package. The expression: ((6 × 12.50) + (2 × 18.75) + 10.00) × (1 − 0.08).",
        "The staircase, innermost out: the inner packages — 6 × 12.50 = 75.00; 2 × 18.75 = 37.50 → rewrite: (75.00 + 37.50 + 10.00) × (1 − 0.08). The day package — 122.50; the tax package — 0.92 → rewrite: 122.50 × 0.92. The DM lane — 112.70.",
        "The estimate: 'the day about 120, tax about 8% off: about 110' — 112.70 lands inside. (And the honest note: 122.50 × 0.92 is the percentage costume, arriving next module — the chapter meets it as a nested package and lets it work.)",
        "The read-back, story steps: 'the day: 122.50 (three packages joined)' / 'the keep-factor: 0.92 (the tax taken from one whole)' / 'the take-home: 112.70.' Formula to story, story to formula, the staircase between — the chapter's craft, complete on one price card.",
      ],
    },
  ],

};
