// Course 5 (ps) — Module 4 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the field, the table, the honesty, the crown — moving from naming to building to breaking. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what a route is and what a wish is, and test this claim on the difference: 'we could mostly load rolls and sort of top up?'", hint: "A route is complete (steps, numbers, verdicts) and legal (every wall says yes); a wish has no numbers. 'Sort of top up' has no arithmetic, no wall verdict — a wish, to be finished or dropped." },
      { q: "B2. Build the smallest honest route table: two ways to buy 24 buns — the bakery at 2 coins a bun, the supermarket box of 12 at 20 coins a box. Columns: coins, trips, freshness.", hint: "Bakery: 24 × 2 = 48 coins, one trip, baked that morning. Supermarket: 2 × 20 = 40 coins, one trip, boxed yesterday. Fill all six cells before reading the goal." },
      { q: "B3. Name the chapter's law about illegal routes, and say where the 38-crate load (38 × 8 = 304 kilograms) sits on the page.", hint: "Legal before likable: the wall column reads first of all. The 38-crate road is struck OUTSIDE the branch — drawn with its arithmetic so the gate is visible, never compared." },
    ],
    intermediate: [
      { q: "I1. A vendor's table shows five columns and wins on all five — but the delivery fee is in a footnote and the delivery day is unspoken. Name the two cheats, and say what the honest table adds.", hint: "The footnote cost (fee exiled from the row) and the blank cell (the delivery day's cost, hidden in a skip). The honest table drags both into cells: fee column, day column, every cell filled." },
      { q: "I2. The goal sentence reads: 'the stall sells variety, and no van trip takes two hours.' The table: Route X — variety 2 goods, trip 110 minutes; Route Y — variety 1 good, trip 60 minutes. Read the goal's columns in order and crown the route — then say which clause is doing the crowning.", hint: "The goal's order is the tie-break list: variety reads first, but the second clause is a WALL, not a wish — a 110-minute trip breaks it. Walls strike; wishes do not." },
      { q: "I3. Say 'it depends' properly for the festival loads, naming all three goals and their crowned routes from the table (A 296 kg, 888 rolls; B 300 kg exact, 792 rolls + 72 buns + 24 bottles; C 300 kg, 900 buns).", hint: "The proper form: 'it depends on the goal — for X, route...; for Y, route...; for Z, route...' — every goal named, every crown named, no shrug." },
    ],
    challenging: [
      { q: "C1. Dee's team must choose a deploy day: Thursday (small crowd, 2 incidents on record) or Saturday (big crowd, 9 incidents on record). A teammate tables only two columns — crowd size and incidents — and Saturday loses both. Name what the teammate's table hides, and rebuild it honestly.", hint: "Hidden: the PURPOSE column — deploys WANT a small crowd; incidents on record is a cost of the big-crowd day, but the big crowd is the wrong benefit column for a deploy. Rebuild with columns: blast radius first (Thursday wins), rollback ease, engineer availability — chosen before the routes are read.", hint2: "" },
      { q: "C2. The fair's two bun routes tie on buns at 96: Route X reads 8 trays, 1 trip, 30 stall minutes away; Route Y reads two trips of 4 trays (4 × 12 = 48 twice), 50 stall minutes away. The tie-break list reads: buns, stall minutes, trips. Then the list's author confesses she wrote it AFTER seeing the numbers. Say what the chapter demands, and what changes if the list is rewritten as: buns, trips, stall minutes.", hint: "Measures before menu: a list written after the numbers is rigged whoever won — it must be rewritten blind, dated, and only then read. Both orderings crown X here (X wins stall minutes AND trips), but the second ordering would crown a Y-shaped route whose two trips were quicker than one long absence — the ORDER is a decision, not a detail.", hint2: "" },
      { q: "C3. Ben claims the tie-break rule makes the goal sentence unnecessary: 'the list crowns, so why write the sentence?' Answer him using the ice-cream pitch: the committee's sentence was 'flavours sell, and the till never opens late' — Supplier Y (2 flavours, 50 minutes) against Supplier X (1 flavour, delivered).", hint: "The sentence and the list are the same thing at two sizes: the sentence is the goal WITH its order ('flavours before the clock'), the list is its columns sequenced. Without the sentence, the 50 minutes is a cost with no judge; with it, the list says WHICH clause crowns — and whether 50 minutes is a price or a wall.", hint2: "" },
    ],
  },

  revision: [
    "A route is one complete legal way to the goal — steps, numbers, wall verdicts — and a wish is nothing until finished.",
    "The solution field is every complete route found — grown while you look, and called 'all we found' until the walls prove it complete.",
    "The route table is comparison's instrument: routes as rows, measures as columns, one number per cell.",
    "Same measures, same units, same honesty — or it is juxtaposition, not comparison.",
    "Every cell filled: a blank is a hidden cost wearing a calm face, and a written zero is a fact the goal may need most.",
    "Measures before menu: columns chosen and dated before the routes are read — hindsight's columns are rigged.",
    "Costs are counted in the cells, beside the benefits — fees, trips, re-counts, risks; footnotes are where honesty goes to hide.",
    "The goal names the currency: one sentence, written first, fixing which column reads first.",
    "The tie-break rule settles ties by the ordered list — written before the morning, and the second column crowns where the first stands aside.",
    "Legal before likable: the wall column reads first of all, and the struck road is drawn outside the fork with its arithmetic; the route branch — fork, stamp, goal sentence — is the flow page's third element.",
  ],

  engineering: [
    "Every vendor evaluation Dee runs is the route table, verbatim: routes (vendors) as rows, measures as columns — price, latency, support hours, exit cost — chosen and DATED before the demos are read, because vendors choose their own judges if you let them. The blank-cell law is procurement's oldest wisdom: the quote that skips a column is hiding a cost in that column, and 'we'll figure that part out later' is the blank wearing a suit.",
    "Design documents are forks with stamps. Dee's architecture doc does not present 'the design'; it presents the two or three real options with their numbers, the goal sentence at the top, and the stamped choice with its reasoning — because six months later, when the goal changes, the new engineer re-runs the fork from the page instead of rediscovering it from scratch. A decision without its fork is a decree; the fork is what makes a decision auditable, and auditability is what makes a team's choices survive their choosers.",
    "A/B testing is the route table run on the world: two routes, live traffic split between them, one measure named FIRST — conversion, say — with the tie-break list (page speed, support tickets) agreed before the numbers arrive. The discipline that matters is the chapter's own: measures before menu, or the team will read the results, pick the column their favourite won, and call it science. Dee's team writes the success metrics into the experiment ticket before launch, in those words, and the postmortem reads them in order.",
    "The legality gate is the difference between a trade-off and a violation. A route that breaks a data-protection wall, a budget wall or a security wall is not 'the aggressive option' — it is a non-route, struck before the table, drawn outside the branch with its arithmetic so the gate stays visible. Dee's review checklist has exactly one question that always comes first, in the chapter's order: 'is this option legal?' — and only after every surviving option says yes does the conversation about 'better' even begin.",
    "And 'it depends, said properly' is Dee's most-used engineering sentence: 'it depends on the workload — for read-heavy traffic, cache-first; for write-heavy, direct-to-database; for unknown mix, the measured middle.' The named version carries the field, the goals and the crowns in one line, and it teaches the listener the question to ask the next machine they meet. The shrug version just ends a conversation; the named version starts a hundred better ones — which is, quietly, the entire job description of a forward deployed engineer.",
  ],

  answers: [
    { ref: "B1", answer: [
      "A route is complete — every step named, every number computed, every wall verdict said — and legal. A wish has none of these: no arithmetic, no wall answers, only adjectives. The claim 'mostly load rolls and sort of top up' is a wish: no crate count, no weight, no wall verdict, no delivery steps — to be compared at all, it must be finished into numbers ('37 crates at 296 kilograms, topped with... what exactly?'), and finishing it is the honest response, not comparing it half-alive.",
    ] },
    { ref: "B2", answer: [
      "The table, six cells: COINS — bakery 24 × 2 = 48, supermarket 2 × 20 = 40; TRIPS — bakery 1, supermarket 1; FRESHNESS — bakery 'baked this morning', supermarket 'boxed yesterday'. Both rows legal, every cell filled — and the crown waits for the goal's sentence, because coins alone would crown the supermarket and freshness alone would crown the bakery, and the chooser's job is to have written which reads first.",
    ] },
    { ref: "B3", answer: [
      "The law is LEGAL BEFORE LIKABLE: the wall column reads first of all, and only routes still standing after it are compared. The 38-crate load reads 38 × 8 = 304 kilograms against the 300-kilogram wall — four over — so it is struck: drawn OUTSIDE the branch, with its arithmetic visible, so the gate is seen and the next solver knows the road was weighed, not merely disliked.",
    ] },
    { ref: "I1", answer: [
      "The two cheats: the FOOTNOTE COST — the delivery fee exiled from the row so the price column flatters — and the BLANK CELL — the delivery day unspoken, so the waiting cost hides in a skip. The honest table drags both back inside: a FEE column carrying the fee against every vendor, a DELIVERY DAY column carrying the wait, every cell filled — and the vendor that won five flattered columns re-reads in the honest table, where its crown often moves, which is exactly why the cheats were there.",
    ] },
    { ref: "I2", answer: [
      "Reading the goal's columns in order: first clause — 'the stall sells variety': Route X leads, 2 goods against 1. Second clause — 'no van trip takes two hours': Route X's 110 minutes sits inside the 120-minute wall, so Route X stands. Crowned: Route X, on variety, at the honest price of a longer trip inside the wall. BUT if the clause read 'no trip takes more than ninety minutes', Route X's 110 would strike it — and that difference is the lesson: a wish prices, a wall strikes, and the goal sentence must say which each clause is.",
    ] },
    { ref: "I3", answer: [
      "Said properly: 'It depends on the goal. For the most rolls, Route A — 37 × 8 = 296 kilograms of van carrying 888 rolls. For festival variety — buns AND bottles inside the same wall — Route B, the exact fit: 33 × 8 + 6 × 4 + 4 × 3 = 264 + 24 + 12 = 300 kilograms, 792 rolls, 72 buns, 24 bottles. For a bun-only day, Route C — 300 ÷ 4 = 75 trays, 900 buns.' One sentence, three goals, three crowns — the field, the goal sentence and the table's readings, said aloud in the form every chooser should keep in the mouth.",
    ] },
    { ref: "C1", answer: [
      "The teammate's table hides the PURPOSE column: deploys WANT a small crowd — 'crowd size' as a benefit column is the cherry column planted after the numbers, because Saturday was never trying to win a big-blast-radius contest. And it hides the costs column: rollback ease and engineer availability sit in no cell at all. The honest rebuild, chosen before reading: BLAST RADIUS (Thursday's 2 incidents against Saturday's 9 reads the risk the goal cares about), ROLLBACK EASE, ENGINEER AVAILABILITY — and Thursday wins the columns a deploy is FOR, by the table that asked the deploy's questions instead of the crowd's.",
    ] },
    { ref: "C2", answer: [
      "The confession voids the list: measures before menu is not about who won but about what the list IS — a prediction written before the numbers, or a verdict wearing a prediction's coat. The chapter demands it be rewritten blind, dated, and only then read. Both orderings crown Route X here — it wins stall minutes (30 against 50) AND trips (1 against 2) — so the fix is cheap this once; but the reordered list is a different decision-machine: 'buns, trips, stall minutes' would crown a two-trip route whose trips were quick (say 10 + 10 = 20 minutes) over a one-trip route with a long absence (30) — the ORDER is a decision about which mornings matter, written by whoever owns the goal.",
    ] },
    { ref: "C3", answer: [
      "Ben's claim confuses the tool with its licence: the tie-break list is the goal sentence AS COLUMNS, sequenced — without the sentence, the list is five judges with no case. On the pitch: the sentence's first clause ('flavours sell') makes flavours the first column, and Supplier Y's 2 flavours lead; the second clause ('the till never opens late') makes minutes a column — and its honesty depends on whether it is a wish ('prefer quick') or a wall ('never late means never'): as a wish, Y's 50 minutes is a priced cost that variety outranks; as a wall, 50 minutes on a nine-o'clock opening with a half-eight start breaks it — Y is struck, X is crowned. The sentence crowns by saying which; the list only reads what the sentence fixed. Without the sentence, there is no list — only noise waiting for a loud arguer to name the currency.",
    ] },
  ],

};
