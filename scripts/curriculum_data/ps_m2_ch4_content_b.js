// Course 5 (ps) — Module 2 Chapter 4 content, part B: Lesson 2
// (the van bar, the stock bar, the comparison bar) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The bar family at work: exact fits, gaps, and measured spaces",
      paras: [
        "The families are chosen; this lesson works the bar family hard. The van's exact fit made visible; the stock bar's unknown part solved by its own gap; and the comparison bar that turns 'how many more' into a space you can see.",
      ],
      concepts: [
        {
          term: "The van bar — an exact fit, drawn",
          what: "THE VAN BAR is Saturday's working drawing: the whole is the 300-kilogram rule, drawn as one long box; the parts are the order's three slices — crates 30 × 8 = 240 kg, trays 12 × 4 = 48 kg, packs 4 × 3 = 12 kg — and the slices end at 240 + 48 + 12 = 300, edge to edge. The drawing performs the join as it is drawn, and the exact fit shows as a fact of GEOMETRY: nothing else fits, and the nothing is visible before it is computed. The bar's second reading, the load plan: 35 crates and 5 packs slices to 280 + 15 = 295, with a drawn strip of room — 5 kilograms, visible — and the visible room is where the next decision lives (one tray of 4 kg fits; one crate of 8 kg does not).",
          why: "Because 'exactly full' and '5 kilograms of room' are sentences that get argued with in words and accepted in drawings. The yard accepted Mr. Osei's refusal in one glance because the zero-room was a shape, not a sum; the same glance priced the 35-and-5 order's spare capacity. This is the bar's real working power: it makes CONSTRAINTS visible (Module 1's Chapter 4 rules) and therefore arguable-with — a full bar refuses, a gapped bar invites, and both verdicts arrive before arithmetic.",
          where: "Every load plan, capacity question and budget ceiling; every 'can we also fit…' ever asked; every quota bar ever drawn.",
          connects: "Module 1's constraints (the rules line, drawn); the bar's audit (the parts re-add — the van's own proof walk); the comparison bar (next: the third member of the family).",
          how: "Draw the van bar twice, once per order: order one — slices 240 + 48 + 12, edge to edge, 300 exact (refusal zone beyond the edge: one more tray pokes out). Order two — slices 280 + 15, visible room 5 kg, and the room's own decision drawn inside it: a 4 kg tray fits; an 8 kg crate does not. Two orders, two verdicts, one shape each.",
        },
        {
          term: "The stock bar — a missing part solved by its own gap",
          what: "THE STOCK BAR is the part-whole bar's most honest working day: the whole is what the day started with (120 rolls), one part is known (96 sold), and the missing part is drawn as a GAP — a slice with no number, sitting beside the sold slice, and the gap's WIDTH is the answer, solved by removal: 120 − 96 = 24 left. The bar's discipline does the choosing: the gap sits IN the slices, so the operation is a removal (the whole minus the known part); if instead the top line were empty and both slices known, the same drawing would choose a join. One family, two operations, and the drawing — not the memory — says which.",
          why: "Because 'what is left?' questions are the market's daily bread and the beginner's daily trap: the words suggest subtraction, and the words are right — but knowing WHY (the unknown is a part, and parts are found by removing the known part from the whole) is what makes the habit transfer to questions whose words do not suggest anything. The bar is the why, drawn: every 'how much is left', 'how much is missing', 'how much did we use' in the working world is a stock bar wearing a different noun.",
          where: "Every stock-take and reconciliation; every budget's remaining-spend; every 'how much did we use?'; every disk, tank and battery gauge ever read.",
          connects: "The operation chooser (the bar chooses it); working backwards (Chapter 3 — the same gap, un-walked from the other end: 24 + 96 = 120 proves the removal); the comparison bar (next: the same two numbers, a different question).",
          how: "Draw Thursday's rolls bar and solve it at the gap: whole 120 rolls, slice 96 sold, gap '?' — the gap is a part, so removal: 120 − 96 = 24 rolls left. Then run the gap's proof both ways: forward, 24 + 96 = 120 (the whole rebuilt); backward, the gap IS what Chapter 3 un-walked when the tally smudged. Same numbers, three chapters, one drawing.",
        },
        {
          term: "The comparison bar — the gap between two piles, drawn",
          what: "THE COMPARISON BAR sets two bars side by side, same units, and draws the DIFFERENCE as a visible space: rolls sold 96 as a long bar, buns sold 27 as a short bar beneath it, and the 69-roll gap drawn as the empty stretch where the long bar continues alone. The drawing does the trap's work: 'how many more rolls than buns?' baits the word-matcher toward plus (Chapter 1's trap), but the comparison bar cannot even be DRAWN as an addition — the two bars sit there, different lengths, and the only honest question the picture asks is 'what is that space?' — 96 − 27 = 69. The comparison bar is the trap's cure, drawn: a gap is a gap is a removal, whatever the words were wearing.",
          why: "Because comparison questions fail in words and resolve in pictures more often than any other kind: the sentence 'how many more X than Y' has been misread into addition since sentences existed, and the side-by-side bar makes the misreading impossible — you cannot look at two bars of different lengths and add them. The comparison bar also prepares the course's future: averages and ratios (Course 2 and Module 6) are comparison questions wearing fancier clothes, and the side-by-side habit keeps their pictures honest long after their words get difficult.",
          where: "Every 'versus' question; every sales-by-item chart; every budget against actual; every leaderboard and league table.",
          connects: "Chapter 1's trap (the comparison costume — the bar is its drawn cure); the stock bar (its sibling: both draw unknowns as spaces); the map (Lesson 3: routes compared as paths, the same trap in kilometres).",
          how: "Draw Tuesday's sales as two bars: rolls 96 (long), buns 27 (short), the gap shaded and labelled '?'. The picture asks 'what is the space?' and answers itself with a removal: 96 − 27 = 69 more rolls. Then draw the van's two orders as comparison bars — 300 against 295 — and read the 5-kilogram difference as a drawn space, not a remembered remainder.",
        },
        {
          term: "The bar's audit — the parts re-add to the whole",
          what: "THE BAR'S AUDIT is every diagram's proof walk: the parts must re-add to the whole, and the re-adding is done ON THE DRAWING — the van's 240 + 48 + 12 rebuilds its own 300; the stock's 24 + 96 rebuilds its own 120; the comparison's 27 + 69 rebuilds the long bar's 96. A bar whose parts do not re-add is not a wrong drawing so much as a LYING one: it shows a whole it does not contain, and the audit catches the lie in one join. The audit is also the drawing's handshake with Chapter 3's proof walk: the bar is drawn first (aiming rule), the arithmetic runs second, and the audit runs last — the same three beats as every other strategy on the shelf: plan, run, prove.",
          why: "Because diagrams are trusted more than prose, and trusted things must be audited MORE, not less: a wrong number in a sentence gets checked; a wrong number in a drawing gets believed, because drawings feel finished. The audit costs one join per bar and returns what every proof returns — the right to say 'proven' — plus a working habit: the market's yard audits every load bar before the van moves, because a bar that does not re-add is a van that does not roll.",
          where: "Every load check and stock-take; every chart with a total; every reconciliation ever run on numbers that were first drawn.",
          connects: "The proof walk (Chapter 3 — the audit is its drawn form); the aiming rule (draw · run · prove — the chapter's three beats); Tool 4 (Lesson 3 — the audit is the tool's last clause).",
          how: "Audit all three of tonight's bars aloud, one join each: van — 240 + 48 + 12 = 300 ✓; stock — 24 + 96 = 120 ✓; comparison — 27 + 69 = 96 ✓. Three joins, three proofs, and every whole on the board now contains exactly what it claims to contain.",
        },
      ],
      figure: {
        file: "ps_m2_ch4_fig2_bars.png",
        caption: "Figure 2.11 — The bar family at work: the van bar (whole 300 kg, slices 240 + 48 + 12 edge to edge — the exact fit visible; and the 35-and-5 order beside it: slices 280 + 15, a drawn strip of 5 kg of room, with the tray-that-fits and the crate-that-does-not drawn inside the strip); the stock bar (whole 120 rolls, slice 96 sold, the unknown left as a GAP — removal: 120 − 96 = 24); the comparison bar (rolls 96 above buns 27, the 69-roll gap drawn as the space where the long bar runs alone); and the audit line beneath all three: 240 + 48 + 12 = 300 · 24 + 96 = 120 · 27 + 69 = 96.",
        reading: [
          "Reading the picture: the left panel is the van bar — two orders drawn, the exact fit and the 5-kilogram room as shapes, the refusal zone (one more tray pokes out) drawn past the 300 line.",
          "Read the centre panel as the gap's two bars: the stock bar with its unnumbered slice (the unknown has a PLACE), and the comparison bar with its shaded space — the same numbers 96 and 27 asking two different questions, gap and space.",
          "Use the bottom strip as the audit: three joins, one per bar, each rebuilding its own whole — the drawing's own proof walk, run on the drawing. If a bar's parts do not re-add, the drawing is lying, and the lying is caught here.",
        ],
      },
      exercise: {
        title: "Exercise — Draw the morning's three bars",
        task: "Part one: draw the van bar for this order — 28 crates, 10 trays, 6 packs — and read the fit off the drawing before summing anything. Part two: draw the stock bar for the buns: start 48, sold 42, and solve the gap; then draw the same numbers as a comparison bar for a different question ('how many more buns than trays-full remain?' — read the tray count honestly first). Part three: audit every bar you drew, one join each, and say which one is closest to its limit and why.",
        hint: "Part one: 28 × 8 = 224, 10 × 4 = 40, 6 × 3 = 18 — draw the slices, then read the edge. Part two: the bun gap is 48 − 42 = 6; for the comparison, count the trays that the remaining buns would fill — 6 buns is HALF a tray of 12, and the honest reading may be 'not even one full tray'. Part three: the audit join rebuilds each whole; the limit-nearest is the van bar with the smallest visible room.",
        solution: [
          "The van bar, drawn: slices 224 + 40 + 18 = 282 kg against the 300 whole — a visible room of 18 kilograms, edge to 300 minus 282. The reading BEFORE summing: three slices that clearly do not reach the far edge — the fit is safe, and the drawing said so before the join confirmed it. Room's own decision: one more tray (4 kg) fits, still 14 left over; one more crate (8 kg) fits too — the room is generous today.",
          "The stock bar: whole 48 buns, slice 42 sold, gap 6 — the gap is a part, removal: 48 − 42 = 6 buns left. The comparison bar, read honestly: 6 buns against a 12-bun tray — 6 is HALF a tray, so the honest answer to 'how many more buns than trays-full remain?' is not a comparison of 6 against some trays, but the finding that the leftovers do not fill even one tray: the comparison question dissolved when the drawing made the unit visible. Sometimes the bar's answer is 'the question was wearing the wrong unit' — a finding, not a failure.",
          "The audit, three joins: 224 + 40 + 18 = 282 ✓ against whole 300 (room 18); 6 + 42 = 48 ✓; 6 + 42 = 48 ✓ (the comparison's parts rebuild the same whole). Closest to its limit: the van bar, with 18 kg of room on 300 — 6% of the whole — while the bun bar is exactly whole (no limit; it is a stock, not a capacity). The audit's last sentence is always a limit sentence: which whole is closest to full, and by how much.",
        ],
      },
    },
  ],

  terminology: [
    ["Part-whole bar", "A whole drawn as a long box with its parts as labelled slices; the chapter's first solving family."],
    ["Whole", "The bar's top line: the total the parts must rebuild — a stock, a load, a budget."],
    ["Slice", "A drawn part of the whole, labelled with its number and unit."],
    ["Gap", "A slice with no number: the unknown part, drawn where the answer will land."],
    ["Gap in the slices", "The bar's verdict of REMOVAL: an unknown part is found by whole minus known parts."],
    ["Empty top line", "The bar's verdict of JOIN: an unknown whole is found by adding the slices."],
    ["Timeline", "The second family: events as marks on a line, times as labels, 'when' questions as distances."],
    ["Map", "The third family: places as boxes, routes as labelled arrows, route questions as arrow chains."],
    ["Aiming rule", "Draw first, arithmetic second — the drawing's shape chooses the operation before it is run."],
    ["Van bar", "A capacity bar: the whole is a limit, the slices a plan, the fit a visible fact."],
    ["Stock bar", "A parts bar with one gap: what remains is drawn and solved as a removal."],
    ["Comparison bar", "Two bars side by side, the difference drawn as a visible space — the 'how many more' trap's drawn cure."],
    ["Visible room", "The drawn strip between a plan's edge and a limit's edge — where the next decision lives."],
    ["Bar's audit", "The parts re-added to the whole, on the drawing: the diagram's own proof walk."],
    ["Diagram chooser", "Which family a question wants: how many → bar; when → timeline; where → map."],
    ["Unpriced path", "The map's unknown: a route drawn but not yet joined — the arrows' sum, waiting."],
    ["Tool 4 — drawing diagrams", "The shelf entry: pick the family, draw the unknown as a gap, stretch or unpriced path, aim before running, audit at the end."],
  ],

};
