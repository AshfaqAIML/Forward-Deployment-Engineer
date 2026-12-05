// Course 5 (ps) — Module 1 Chapter 6 content, part B: Lesson 2
// (the table: rows, columns, headers — and the errors a column catches) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The table: many items, many facts, one glance",
      paras: [
        "The second face takes what words drown in: items with facts. Rows, columns, headers with units — and the quiet error-catching a well-built table does without being asked.",
      ],
      concepts: [
        {
          term: "The table's anatomy — items in rows, facts in columns",
          what: "A TABLE holds many-items-many-facts problems the way prose cannot: ITEMS down the rows (rolls, buns, juice), FACTS across the columns (packs, unit size, total, weight, price), one fact per cell, headers WITH UNITS ('weight all (kg)', 'price (coins)'). Saturday's stock table, the module's specimen: rows — rolls, buns, juice; columns — packs (5, 4, 6), unit size (24 rolls, 12 buns, 6 bottles), total (120, 48, 36), weight each (8 kg, 4 kg, 3 kg), weight all (40 kg, 16 kg, 18 kg), price (1, 2, 3 coins). The anatomy's rules are strict and few: one fact per cell (no '5 crates, 8 kg' in one box — that is prose wearing a grid); headers carry units; every row is one item, every column one kind of fact. The table is the known column of Chapter 3, grown rectangular — the list's lines, folded so the eye can walk them.",
          why: "Because the table's power is the GLANCE: 'how heavy is Saturday's juice?' is answered by walking one column (weight all → 18 kg), not by re-reading three sentences — and the walking works because the anatomy forced every fact into a named, unit-carrying cell. The anatomy also pre-builds the arithmetic: total sits beside unit size and packs, so the multiplication's ingredients are visibly neighbours (5 packs × 24 = 120 — the cell's row holds both). Dee's version: 'a spec table is a requirements list that can be READ at review speed; prose requirements get skimmed, table requirements get walked.'",
          where: "Every comparison: the price list, the nutrition panel, the spec's requirements table, the timetable.",
          connects: "The known column (Chapter 3: the table's ancestor); the unit rule (headers, enforced); the error-catching (next concept: what the glance finds).",
          how: "Build Saturday's table aloud, anatomy enforced: three rows named; six columns named with units; one fact per cell — and then the glance: the weight column walked (40 + 16 + 18 — the van question's material, readable without computing).",
        },
        {
          term: "The column that catches — arithmetic the eye runs for free",
          what: "A well-built table does error-catching work without being asked: columns with computable relationships get RUN by the eye. Saturday's table: total = packs × unit size, row by row (5 × 24 = 120 ✓; 4 × 12 = 48 ✓; 6 × 6 = 36 ✓) — and a wrong packs cell SHOWS ITSELF, because the eye re-adds the column and the total refuses to match. The specimen error: Ben's Tuesday draft carried 4 packs of juice instead of 6 — the packs cell was one digit off, and prose never felt it. The table felt it twice: the weight-all column re-added to 68 kg (40 + 16 + 12) against a planned 74, and the takings column re-multiplied to 24 bottles × 3 = 72 coins against a planned 108. Two columns, one lying cell — the mismatch pointed at the juice row before any customer felt the shortage. The catching works in ANY computable column: weights sum against the van's plate; prices multiply against the takings; unit sizes bound the totals. The rule: when a table has a computable column, RUN it — the check is the column walk, and it costs seconds.",
          why: "Because errors in many-facts problems hide in prose (Chapter 3's bare numbers) and HIDE IN TABLES TOO — unless the computable columns run. The table's gift is that its errors are LOCAL: the mismatch points at a row (the juice row), often at a cell — prose errors point at 'somewhere in there'. The walk also builds the checking habit (Module 5's flag, planted): the solver who runs columns by reflex is the solver Module 5 will teach to check everything, already halfway there.",
          where: "Every table with arithmetic inside: the invoice (quantity × price = line total), the timetable (durations sum against the day), the stock sheet (the module's specimen).",
          connects: "The anatomy (what makes columns runnable); Module 5's checking (the walk, grown); the error caught early (the chapter's quiet promise).",
          how: "Run one column walk aloud, and let it catch: re-add Saturday's weight column — 40 + 16 + 18 = 74 kg; the plate question (74 ≤ 300) answers from the walk; then seed the error (say 3 packs of juice: 18 → 9 kg) and watch the takings column refuse (90 ≠ 108): the cell that lies is the row that mismatches.",
        },
        {
          term: "Headers with units — the table's unit rule",
          what: "THE TABLE inherits Chapter 3's unit rule and enforces it in the headers: 'weight all (kg)', not 'weight'; 'price (coins)', not 'price'. The header's unit serves the whole column at once — one declaration instead of twelve — which is why tables are the unit rule's natural home. The rule's second clause is HETEROGENEOUS columns: a 'unit size' column holding '24 rolls', '12 buns', '6 bottles' declares its mixed nature IN the header ('unit size (per pack, by item)') or splits into per-item columns. The failures a missing unit causes are the familiar ones, now at grid scale: a 'weight' column of bare numbers (40, 16, 18 — of what? kilograms? grams?) mis-scales a van decision by a thousand. And the header rule extends to the table's TITLE: 'Saturday's stock (module specimen)' says what the grid holds before the eye enters it.",
          why: "Because the table is read at glance speed — and a glance at a unit-less column is a glance at a rumour. The header-unit also finishes the page check's second beat at table scale: the units beat, declared once per column instead of hunted per line. The title rule is small and earns its keep: tables get photocopied, screenshotted, pasted into other documents — and a headerless grid in a new context is a puzzle, not a table.",
          where: "Every table ever built: the shopping list's price column, the export's column names ('timestamp (UTC)'), the report's table titles.",
          connects: "The unit rule (Chapter 3, at grid scale); the anatomy (headers are its top row); the misleading table (the worked example: what a wrong header costs).",
          how: "Fix one bare table aloud, header by header: 'weight' → 'weight all (kg)'; 'price' → 'price (coins per item)'; 'packs' → 'packs ordered (count)'; and the title added: 'Saturday's stock — the module's specimen'. The grid is the same; the reading is now safe at glance speed.",
        },
        {
          term: "Table-face limits — when the grid hands over",
          what: "The table's jurisdiction is many-items-many-facts, and its edges complete the chooser's second clause: tables do NOT carry the ASK (a grid has no sentence for 'Rosa wants minutes' — the ask stays in the retell above the table), and they do not carry SHAPE (the round's loop — depot to stall to bakery and BACK — is a cycle, and a grid's rows cannot show a cycle; the table would show three legs as three flat rows and the ride-home insight is lost). Tables also flatten ORDER: the van's loading sequence (juice in first, crates after, trays last) is an arrow story, not a grid story. When a problem hits these edges, the table hands over: the ask stays in the words, the shape goes to the diagram — and the table keeps what it owns, the facts. The discipline: one problem may wear TWO faces at once (the retell above the table; the table beside the map), and the chooser is not 'pick one' but 'pick the right one per job'.",
          why: "Because single-tool solvers force every problem through their favourite face: the table-lover flattens the round into three rows and loses the loop; the diagram-lover draws boxes where a price column would answer in a glance. The limits, named, are what make the chooser a REFLEX instead of a debate — and the two-faces-at-once discipline is the working solver's actual posture: Saturday's page holds the retell, the table AND the map, each doing its own job.",
          where: "Every page that needs two faces: the report (summary prose + results table), the plan (the ask + the grid), the delivery note (the ask + the map).",
          connects: "The diagram (the shape face, next lesson); the chooser (the three jurisdictions, decided); the completed page (the faces, combined).",
          how: "Feel one edge deliberately, aloud: try to show the round's loop in Saturday's table format (three rows, three legs) — the cycle is gone; draw it as four boxes with arrows and the loop returns instantly. The handover, felt.",
        },
      ],
      figure: {
        file: "ps_m1_ch6_fig2_table.png",
        caption: "Figure 1.17 — The table-face: Saturday's stock table built (rows: rolls, buns, juice; columns with units: packs, unit size, total, weight each, weight all, price) and the column walk running (5 × 24 = 120 ✓ · 4 × 12 = 48 ✓ · 6 × 6 = 36 ✓); the seeded error caught (3 packs of juice → the takings column refuses: 90 ≠ 108 — the row that mismatches is the cell that lies); and the limits marked (no ask, no shape, no order — the grid's three handovers).",
        reading: [
          "Reading the picture: the left panel is the anatomy — rows, columns, headers with units, one fact per cell, the title on top.",
          "Read the centre panel as the walk: the total column re-added row by row, the weight column summed against the plate — arithmetic the eye runs for free.",
          "Use the right panel as the catch: the seeded 3-packs cell, the takings column refusing (90 against 108), the mismatch pointing at the juice row — the column that catches.",
        ],
      },
      exercise: {
        title: "Exercise — Build, walk, catch",
        task: "Part one: build the delivery table from Rosa's facts — legs in rows (depot→stall, stall→bakery, bakery→depot), facts in columns (distance (km), minutes ridden at 12 km/h) — and run the total row. Part two: seed one error in your own table and run the column walk that catches it. Part three: name what your table cannot show (the ask? the shape? the order?) and say which face takes it.",
        hint: "Part one: minutes = distance ÷ 12 × 60 — 12, 9, 15.5 minutes; the total row runs both columns (7.3 km; about 36.5 minutes). Part three: the loop is a shape — the diagram takes it.",
        solution: [
          "The delivery table, built: rows — depot→stall, stall→bakery, bakery→depot; columns — distance (km): 2.4, 1.8, 3.1; minutes at 12 km/h: 12.0, 9.0, 15.5 (2.4 ÷ 12 × 60 = 12; 1.8 ÷ 12 × 60 = 9; 3.1 ÷ 12 × 60 = 15.5); TOTAL row: 7.3 km, 36.5 minutes. The walk runs both columns — Rosa's two questions (how far? how long?) answered from one grid, the anatomy doing what five sentences could not.",
          "The seeded error and its catch: change the stall→bakery distance to 2.8 (a slip while copying) — the total column refuses (7.3 → 7.3? No: 2.4 + 2.8 + 3.1 = 8.3 ≠ the recorded 7.3), and the minutes column refuses too (2.8 ÷ 12 × 60 = 14, not 9). TWO columns point at one row: the slip is caught at the walk's price — seconds — instead of Rosa's price (a round timed wrong).",
          "The handover, named: my table cannot show the ASK (whose minutes? for what decision?) — the retell keeps that; cannot show the SHAPE (the depot→stall→bakery→depot cycle, the ride-home insight) — the diagram takes it; and cannot show the ORDER (which leg rides first — they ride in sequence) — the arrows take it. The grid keeps the facts; the faces share the problem.",
        ],
      },
    },
  ],

  terminology: [
    ["Representation", "A form a problem is held in: words, table, or diagram — each face carrying the problem differently."],
    ["The retell", "The problem restated in your own words, shorter, keeping the ask, the unit and the rules."],
    ["Two-sentence retell", "Sentence one: the ask. Sentence two: the material — the page's architecture in miniature."],
    ["The ask (sentence one)", "Who wants what, in what unit — alone in its sentence, checkable alone."],
    ["The material (sentence two)", "The facts and rules the answer will eat — alone in its sentence."],
    ["Slide-catcher", "The retell's second job: the clause that will not come names the reading that was skipped."],
    ["Words-face limits", "Where words hand over: many items, many facts per item, and shape — prose drowns in all three."],
    ["Table", "Items down the rows, facts across the columns, one fact per cell — the many-items face."],
    ["Row", "One item of the table — Saturday's rolls, buns, juice."],
    ["Column", "One kind of fact, declared with its unit — 'weight all (kg)'."],
    ["Header", "The column's name and unit, declared once for the whole column."],
    ["One fact per cell", "The anatomy's strictest rule — no prose in the grid."],
    ["Column walk", "The eye running a computable column — totals re-added, weights summed — the glance's free check."],
    ["The column that catches", "The computable column whose mismatch points at the lying cell (90 ≠ 108: the juice row)."],
    ["Table-face limits", "Where the grid hands over: the ask, the shape, the order — no sentence, no cycle, no arrows."],
    ["Diagram", "Boxes for things, arrows for flow or order, labels with units — the shape face."],
    ["The chooser", "The rule that picks the face: words for ask and reasoning, tables for many-items facts, diagrams for flow, place, shape."],
    ["The completed page", "Module 1's diploma: five lines and the faces worn on purpose — one problem, held honestly."],
  ],

};
