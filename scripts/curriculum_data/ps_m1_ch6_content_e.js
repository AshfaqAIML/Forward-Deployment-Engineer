// Course 5 (ps) — Module 1 Chapter 6 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the retell, the grid, the map — closing Module 1 from two sentences to the completed page. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Retell this in exactly two sentences — the ask, then the material: 'Amara's note says the juice delivery came early, six packs, and she wants to know how many bottles that is before StallLine updates the stock count; the packs hold six bottles each.'", hint: "Sentence one: who wants what, in what unit. Sentence two: what the answer eats." },
      { q: "B2. Build a three-row table from these facts, headers with units: rolls — 5 crates, 24 rolls a crate, 120 rolls total; buns — 4 trays, 12 a tray, 48 total; juice — 6 packs, 6 a pack, 36 total. Then run the total column's walk.", hint: "Items in rows; three fact columns; one fact per cell — and the walk multiplies row by row." },
      { q: "B3. Draw this as a diagram in the small grammar: 'the ice goes from the shop to the chest, and the chest cools the bottles that go to the customers.' Boxes, arrows, labels.", hint: "Three boxes, two arrows, labels on the arrows — few, one direction each, every arrow labelled." },
    ],
    intermediate: [
      { q: "I1. Run the chooser, test spoken: (a) 'which of my three suppliers should I use, given price, distance and reliability?'; (b) 'how does a customer's order flow through StallLine, from tap to basket to till?'; (c) 'why does Amara refuse to sell warm juice?'", hint: "(a) many items, many facts — grid; (b) flow and shape — diagram; (c) the ask and the reasons — words." },
      { q: "I2. This table has two faults: a bare header ('weight') and a prose cell ('5 crates at 8 kg each'). Fix both, then say what each fault would have cost at glance speed.", hint: "The header carries the unit once for the column; the cell splits into two cells — and the walk dies on prose." },
      { q: "I3. Build the delivery table from Rosa's three legs (2.4 km, 1.8 km, 3.1 km at 12 km/h) — distance (km) and minutes (min) columns, total row — and say which question the total row answers that the rows alone do not.", hint: "Minutes = distance ÷ 12 × 60. The total row answers the ROUND's question — the loop's whole length and time." },
    ],
    challenging: [
      { q: "C1. One problem, three faces: 'plan Saturday's juice — how many bottles, how heavy, when to chill?' Build the two-sentence retell, the stock-table's juice row extended (bottles, packs, weight all, chill-start time), and the chill diagram (shop → chest → stall front) with labels. Then say which face answers which part.", hint: "36 bottles in 6 packs; 18 kg riding; the chest needs 4 hours to pull the bottles to 8 degrees — the chill diagram carries the deadline, the table the counts." },
      { q: "C2. The misleading table: a colleague's table reads — title 'Weights', columns 'item | weight' with rows 'crate | 8', 'tray | 4', 'pack | 3', and a total row '15'. Find every fault (title, headers, the total's meaning) and rebuild the table honestly.", hint: "8 + 4 + 3 = 15 — but 15 of WHAT? One crate, one tray, one pack? The total row's meaning is the fault's heart; and 'weight' has no unit." },
      { q: "C3. The diploma: build the completed page — five lines, three faces — for one real problem of your own, fifteen minutes, and hand it to someone for the say-back test. Report which face they used first, and which clause they could not say back (if any).", hint: "The say-back test grades the page, not the listener: whatever they cannot say back is the face that did not hold." },
    ],
  },

  revision: [
    "A representation is a face the problem wears — words, table, or diagram — and each face carries the problem differently.",
    "The retell restates the problem in your own words, shorter, keeping the ask, the unit and the rules — or it is not yet understood.",
    "The two-sentence retell: sentence one, the ask alone; sentence two, the material alone — each checkable without the other.",
    "The slide-catcher: the retell clause that stalls names the reading that was skipped — ten seconds, not a morning.",
    "Words carry the ask and the reasoning; they drown in many items, many facts, and shape — their limits are the chooser's first clause.",
    "The table: items in rows, facts in columns with unit-carrying headers, one fact per cell — the many-items face.",
    "The column walk re-runs the computable columns — 5 × 24 = 120, 40 + 16 + 18 = 74 — and the mismatch points at the lying cell.",
    "Tables cannot carry the ask, the shape, or the order — their three handovers complete the chooser's second clause.",
    "The diagram's grammar is small on purpose: few boxes, one direction per arrow, every arrow labelled with its unit.",
    "The map shows what words bury: Rosa's loop — the bakery leg IS the ride home — visible at a glance.",
    "The chooser matches the face to the job: words for ask and reasons, tables for many-items facts, diagrams for flow, place, shape — and one problem may wear several faces at once.",
    "The completed page — five lines and three faces, honest — is Module 1's diploma, and every problem from Module 2 onward gets one.",
  ],

  engineering: [
    "The three faces are the technical document's standard anatomy. Every good design doc Dee has ever reviewed wears them: the summary (the two-sentence retell — 'this change makes checkout idempotent; the material is the retry storm we measured'), the data table (the many-items face — endpoints, limits, latencies), the sequence diagram (the shape face — the request's flow through the services). Docs that skip the retell get skimmed; docs that skip the table get argued over line by line in prose; docs that skip the diagram hide the flow until the incident shows it. The chooser is the doc template's logic, stated.",
    "The column walk is the spreadsheet's self-checking — and the industry's data validation is the same walk, automated. A totals row that refuses to match its parts is the accountant's oldest control; a CI check that re-computes the report's totals is the same control wearing code. The seeded-error exercise (change one cell; watch two columns refuse) is exactly how data teams test their pipelines: plant the slip, verify the catch, trust the walk. A table that cannot catch its own lies is not a table; it is prose in a costume.",
    "The slide-catcher has an engineering costume too: the restatement in code review. Before reviewing a change, strong reviewers retell the change in two sentences ('this moves the session store to Redis; the material is the failover rules and the timeout limits') — and wherever the retell stalls, the reviewer goes back to the diff. The stall is the signal that the change's own description was unclear — and half of all review friction is retells that were never attempted. Ten seconds at the top of the review, like ten seconds at the top of the problem.",
    "The map's insight — shape that words bury — is the architecture diagram's whole reason to exist. The team knew the system's services as a list; the diagram showed the CYCLE (service A calls B calls A — the loop that becomes the deadlock), and the loop was in the list all along, unreadable. Rosa's ride-home and the engineers' deadlock are the same event class: meaning that lived in shape, found only when the shape was drawn. This is why incident reviews start with a whiteboard, not a log dump.",
    "And the completed page is the handover document — the industry's real diploma test. 'Can a colleague run with your page?' is the review question for every plan, design and report: the ask sayable, the material walkable, the shape drawable. Teams that build pages this way hand over in minutes; teams that hand over five pages of prose schedule a meeting to translate. Module 1's diploma is, told honestly, the first professional skill this course teaches — and the exercises that built it are the ones the learner will run, in some form, for the rest of their working life.",
  ],

  answers: [
    { ref: "B1", answer: [
      "The two-sentence retell: 'Amara wants the juice delivery counted — how many bottles, before StallLine's stock count updates.' 'The material: six packs arrived, six bottles to a pack (6 × 6 = 36 bottles).' Sentence one holds the ask alone (who: Amara; what: the bottle count; unit: bottles); sentence two holds the material alone — and the arithmetic sits IN the material where it belongs, not posing as the ask.",
    ] },
    { ref: "B2", answer: [
      "The table, anatomy enforced: rows — rolls, buns, juice; columns — 'packs/containers (count)': 5, 4, 6; 'unit size (per container, by item)': 24 rolls, 12 buns, 6 bottles; 'total (items)': 120, 48, 36. The walk, run: 5 × 24 = 120 ✓; 4 × 12 = 48 ✓; 6 × 6 = 36 ✓ — every total agrees with its parts, and the grid is trusted at glance speed.",
    ] },
    { ref: "B3", answer: [
      "The diagram, grammar enforced: three boxes — SHOP, CHEST, CUSTOMERS (via the stall front); two arrows — shop → chest ('bags of ice / 10 coins'), chest → stall front ('bottles at 8 degrees'); every arrow labelled, one direction each, three boxes — few enough to read in one glance. The chill chain's shape is now the page's: cold flows one way, and the chest is where it is bought.",
    ] },
    { ref: "I1", answer: [
      "(a) Many items (three suppliers) with many facts (price, distance, reliability): TABLE — the grid walks the comparisons and the total column catches any slip. (b) Flow and shape (tap → basket → till): DIAGRAM — boxes and arrows, the order is the meaning. (c) The ask and the reasons (Amara's promise, the brand, the customers' trust): WORDS — no items to grid, no flow to draw; the meaning is reasoning. Three tests spoken, three faces chosen — the chooser, run.",
    ] },
    { ref: "I2", answer: [
      "Fault one, the bare header: 'weight' → 'weight each (kg)' — declared once, protecting the whole column; the cost of the fault: a glance at bare numbers (8, 4, 3 — of what?) mis-scales any van or shelf decision by orders of magnitude. Fault two, the prose cell: '5 crates at 8 kg each' splits into 'packs (count): 5' and 'weight each (kg): 8' — two cells, two facts; the cost: the column walk dies on prose (what would it re-add?), so the grid loses its self-checking and becomes expensive decoration. Both fixes are seconds; both faults were silent glances away from real mornings.",
    ] },
    { ref: "I3", answer: [
      "The table, built: rows — depot→stall, stall→bakery, bakery→depot; columns — 'distance (km)': 2.4, 1.8, 3.1; 'minutes (min)': 12.0, 9.0, 15.5; TOTAL row: 7.3 km, 36.5 minutes. What the total row answers that the rows alone do not: the ROUND's question — Rosa asked 'how long does the whole round take?', and the whole is the loop's length (7.3 km) and time (36.5 min), which no single row carries. The total row is the answer to the ask; the rows are its material.",
    ] },
    { ref: "C1", answer: [
      "The three faces, built: RETELL — 'Saturday's juice must be counted, carried and cold: 36 bottles in 6 packs, 18 kg, chilled to 8 degrees before the ten o'clock crowd.' 'The material: the chest pulls bottles to 8 degrees in about 4 hours; the crowd arrives at 10:00.' TABLE — the juice row extended: bottles 36 · packs 6 · bottles per pack 6 · weight all 18 kg · chill start (a time): 06:00 · ready by 10:00. DIAGRAM — shop → chest ('06:00, 4 hours to 8 degrees') → stall front ('10:00, cold'), arrows labelled. Which face answers which: the table answers 'how many, how heavy'; the diagram answers 'when to chill and when ready' (the deadline lives in the flow); the retell holds the ask so no face has to. One problem, three faces, each doing its own job.",
    ] },
    { ref: "C2", answer: [
      "The faults, found: (1) the title 'Weights' says nothing about what the weights are OF, or in what unit — a grid photocopied into another document becomes a puzzle; (2) the header 'weight' carries no unit (kg? grams? persons?); (3) the total row is the heart-fault: 8 + 4 + 3 = 15 is the weight of ONE crate plus ONE tray plus ONE pack — a number that answers a question nobody asked, wearing the authority of a total. Rebuilt honestly: title 'Unit weights — one crate, one tray, one pack (kg)'; header 'weight each (kg)'; the total row DELETED (or re-labelled 'unit weights summed: 15 kg — one of each'), because a total must answer the page's ask, and this page's ask is per-unit. The lesson inside: a column walk catches wrong NUMBERS; the chooser catches wrong MEANINGS — the title and the total were meaning faults, and no walk would have found them.",
    ] },
    { ref: "C3", answer: [
      "A model report (yours will differ, the shape will not): my problem — 'plan the study week' (from the lesson). The page: RETELL — 'ten study hours must fit around five shifts; the topics feed the timetable.' 'The material: four topics at 2-3 hours each, five shifts totalling 32 working hours, exam on the 14th.' LINES — asked: 'how do I fit 10 hours of study around 5 shifts?' (how; unit: hours); known: shift times (measured from the rota), topics and hours (rule: the syllabus), exam date (measured); unknown: hours per topic (wanted), free evening hours (helper); rules: no study after 22:00 (clock), whole-hour blocks (things), phone off (people); plan: topic hours first (they feed the timetable), then the timetable, then the phone rule placed per block. FACES — table: topics × hours × difficulty; diagram: the week's blocks with arrows for what blocks what. Handed to my partner: they said back the ask first (the retell held), the material second (the table held), and the shape third (the diagram held) — one clause stalled ('what feeds the timetable?') and the page's plan line answered it in place. The diploma, earned: five lines, three faces, one honest page — Module 1 complete.",
    ] },
  ],

};
