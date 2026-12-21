// Course 5 (ps) — Module 4 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (two routes to one goal).
// Arithmetic verified in scripts/ps_m4_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Logical and Structured Problem Solving",
    chapter: "Comparing Possible Solutions",
    coverTitle: "Comparing Possible Solutions",
    coverMeta: [
      "Module 4 — Logical and Structured Problem Solving · Chapter 3 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 2's ties — the arrow that forks into two roads",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 4, Chapter 3: Comparing Possible Solutions · FDE Academy",
    intro: {
      para: "A structured problem rarely has ONE solution — it has a FIELD of them: several legal routes to the same goal, each honest, each paid for in a different currency. Route A loads the van heavy with rolls; Route B loads it mixed and exact. The direct road is shorter; the bakery road is longer and brings the buns. Choosing well is not a gift; it is a craft with tools, and the chapter's craft is COMPARISON done honestly: same measures for every route, every cell filled, no hiding — and when routes tie, the tie-break rule says which measure decides.",
      para2: "The stall meets the field on a festival morning. Mr. Osei's van must carry the festival order, and two routes stand: Route A — 37 crates of rolls, riding at 37 × 8 = 296 kilograms, 888 rolls, and 4 kilograms of room left in the van; Route B — the famous exact fit: 33 crates, 6 trays and 4 packs riding at 33 × 8 + 6 × 4 + 4 × 3 = 264 + 24 + 12 = 300 kilograms exactly — 792 rolls, 72 buns, 24 bottles, and not one kilogram to spare. Both legal. Both real. And the morning's question is not 'which is right' but 'which is right FOR THE GOAL' — a different question, with tools.",
      para3: "Three lessons carry the chapter. Lesson 1 meets the solution field: two routes, the ROUTE TABLE, and the honest rule that routes are compared on the SAME measures. Lesson 2 teaches honest filling: every cell, no empty cells, no hiding the costs — and the measures chosen BEFORE looking, so the routes cannot pick their own judges. Lesson 3 adds the flow page's third element — the ROUTE BRANCH, the fork drawn — and the tie-break rule: when measures tie, the ordered checks list decides, and 'it depends' is said properly, as a named goal.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the craft — the route, the route table, and the tie-break rule — because choosing well is comparing honestly, and comparing honestly is a skill with steps.",
    workedIntro: "The worked examples run the festival morning: the two van routes tabled and compared on five measures; Rosa's two roads home — direct or through the bakery — compared honestly, with the goal naming the winner; and the fair's bun restock in two shapes — one trip heavy or two trips light — where the tie-break rule finally earns its keep.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a route is: one complete, legal way from the start to the goal — and what a solution field is: all the routes you have found.",
    "Build a route table: routes as rows, measures as columns, one number per cell, every cell filled.",
    "Choose measures BEFORE looking at the routes — so the routes cannot pick their own judges.",
    "Fill honestly: no empty cells, no rounded-up benefits, no rounded-down costs — the table that hides a cell is selling something.",
    "Compare on the same measures: routes measured in different currencies are not compared, they are juxtaposed.",
    "Name the goal's currency: what the morning actually wants — most rolls, most variety, most room, least trips — said before the comparison.",
    "Run the tie-break rule: when routes tie on the first measure, the second decides — and the order of the measures IS the decision, written beforehand.",
    "Say 'it depends' properly: as a named goal ('most variety wins') rather than a shrug.",
    "Read the two festival routes with their arithmetic: 37 × 8 = 296 kilograms against 33 × 8 + 6 × 4 + 4 × 3 = 300 exactly.",
    "Add the flow page's third element: the route branch — the fork drawn, both roads named, the chosen road stamped.",
    "Say the chapter's law: never choose between routes you have not tabled — and never table a route you have not checked legal.",
  ],

  familiar: {
    paras: [
      "Festival morning, five o'clock, and the fax is pinned to the loading bay wall: the committee wants maximum goods under the van's 300-kilogram wall, and the wall does not move for festivals. Ben, freshly armed with the module's first two chapters, draws the tie map, and the map hands him the solution field like a fisherman's net: Route A — 37 crates of rolls, riding at 37 × 8 = 296 kilograms, 888 rolls to sell at the festival, and 4 kilograms of room riding home empty. Route B — 33 crates, 6 trays, 4 packs: the famous exact fit, 33 × 8 + 6 × 4 + 4 × 3 = 264 + 24 + 12 = 300 kilograms exactly, and a stall that sells 792 rolls, 72 buns and 24 bottles.",
      "'So which is better?' asks Ben. Amara does not answer; she draws a table. 'Better is a word routes use to flatter themselves,' she says. 'Measures is a word we use instead.' The table grows columns — kilograms, rolls, buns, bottles, room left — and the two routes walk in as rows, one number per cell, every cell filled. And only then, with the goal named first — the festival pays the stall that has VARIETY, because a stall that sells only rolls loses the bun crowd — does the morning choose: Route B, not because 300 beats 296, but because 72 buns and 24 bottles beat 96 more rolls and 4 kilograms of empty room.",
      "Rosa, loading her own bag by the door, laughs: 'Mine's a fork too — the direct road home reads 5.5 kilometres, but the bakery road reads 2.4 + 1.8 + 3.1 = 7.3.' Dee looks up from her coffee. 'Which wins?' Rosa shrugs. Amara taps the table: 'Say what the trip is FOR.' — 'Buns,' admits Rosa. Direct-plus-bakeway-round-trip reads 5.5 + 2.0 = 7.5, and the bakery road reads 7.3 — so the bakery road wins the bun trip by 7.5 − 7.3 = 0.2 kilometres, and loses the empty trip by the same mouthful. Same roads, two goals, two winners — and the table said so before the feet did.",
    ],
    transition: "We begin where every honest comparison begins: with the field of routes, and the refusal to choose before the table is drawn.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The solution field and the route table",
      paras: [
        "This lesson meets the field of possible solutions and builds the tool that tames it: the route table — routes as rows, measures as columns, one honest number per cell.",
      ],
      concepts: [
        {
          term: "Route — one complete legal way to the goal",
          what: "A ROUTE is one complete way from the start to the goal: every step named, every number computed, every wall respected. Route A is a route because it is complete (count, order, load, deliver), legal (296 against the 300-kilogram wall), and real (Mr. Osei will drive it). A half-idea is not a route: 'maybe mostly rolls?' has no numbers, no steps, and no wall verdict — it is a wish, and wishes are not compared, they are finished or dropped. The route test: could a stranger run your morning from the page alone, and would every wall they meet say yes?",
          why: "Because comparison quietly compares whatever is put in front of it — a wish beside a route is a race between a cloud and a runner, and the table cannot tell which is which unless the entries are finished first. The beginner's most common comparison failure is not bad choosing; it is comparing a finished route against a fog, and mistaking the fog's flattering blanks for virtues.",
          where: "Van loads, delivery roads, stall layouts, restock plans, study plans — anywhere more than one way exists.",
          connects: "The step chain (a route is a chain that reaches the goal); the walls (legal means every wall said yes — Chapter 5 runs them all); the flow page's route branch (Lesson 3 draws the fork).",
          how: "Finish both festival routes: ROUTE A — steps: order 37 crates, load, deliver; numbers: 37 × 8 = 296 kilograms, 888 rolls, 4 kilograms room; wall: 296 under 300, legal. ROUTE B — steps: order 33 crates + 6 trays + 4 packs, load, deliver; numbers: 33 × 8 + 6 × 4 + 4 × 3 = 300 exactly, 792 rolls, 72 buns, 24 bottles; wall: 300 against 300, legal. Two finished routes, ready to be compared.",
        },
        {
          term: "Solution field — all the routes you have found",
          what: "THE SOLUTION FIELD is the set of all complete routes found — and the honest field is never assumed to have only one entry. Two festival routes are a field; so are Rosa's two roads. The field has a discipline: FIND MORE THAN ONE before comparing (a field of one is a corner, not a field), and ADMIT when the search is over — the field is 'all the routes we found', never 'all the routes there are', unless the walls themselves prove it. The famous proof lives in this module: the van at 300 kilograms exactly — no crate can be added (300 + 8 = 308), no tray (300 + 4 = 304), no pack (300 + 3 = 303) — a field proven complete by the wall itself.",
          why: "Because the first route found is rarely the best route available, and a chooser who never builds the field is not choosing at all — only taking. Module 2's toolbox taught trying different strategies; the route field is that lesson grown structured: strategies become routes when they are finished with numbers, and the morning's freedom is the size of its field.",
          where: "Every 'how should we...' question in the market: load the van, route the deliveries, staff the stall, price the fair.",
          connects: "Module 2's strategies (the raw material of routes); the tie-break rule (Lesson 3 — choosing inside the field); Chapter 6 (efficiency: the field's cheapest route by step count).",
          how: "Grow the festival field honestly: Route A (rolls-heavy, 296 kilograms) and Route B (mixed exact, 300 kilograms) found — is there a Route C? Try trays of buns only: the wall reads 300 ÷ 4 = 75 trays — legal! Route C exists: 75 trays, 900 buns, zero rolls — a real route for a bun-only goal, and the field now has three members and a lesson: fields grow while you look.",
        },
        {
          term: "The route table — routes as rows, measures as columns",
          what: "THE ROUTE TABLE is comparison's instrument: one row per route, one column per measure, one number per cell. The festival table reads: KILOGRAMS — A 296, B 300; ROLLS — A 888, B 792; BUNS — A 0, B 72; BOTTLES — A 0, B 24; ROOM LEFT — A 4 kilograms, B 0. The table's power is its shape: a claim hiding in prose ('Route B is more varied...') must surface as a NUMBER in a cell, and a route flattering itself must face every column, including the ones it would rather skip.",
          why: "Because eyes compare badly and tables compare honestly. 'More variety' is a vibe; '72 buns and 24 bottles against 0 and 0' is a fact — and the beginner who writes vibes into decisions learns, slowly and expensively, that vibes are the routes' lawyers. The table is also the cheapest tool in the course: one drawn square, a few numbers, and the comparison runs itself — which is why Dee's team tables EVERYTHING before deciding, from vendor picks to on-call schedules.",
          where: "The loading bay slate; the stall's week plans; any decision with two finished options and a morning that must choose.",
          connects: "The tie map (the table's numbers hang from its arrows); the measures (next concept — the columns' discipline); the tie-break rule (the table's last law, Lesson 3).",
          how: "Table the festival field: columns — kilograms, rolls, buns, bottles, room left; rows — Route A: 296, 888, 0, 0, 4 kilograms; Route B: 300, 792, 72, 24, 0; Route C: 300, 0, 900, 0, 0. Three rows, five columns, fifteen cells — and the morning's whole dilemma now visible in one square, honest in every direction.",
        },
        {
          term: "Same measures — compared in the same currency",
          what: "Routes must be compared on THE SAME MEASURES, in the same units, in every cell. Route A's weight in kilograms beside Route B's weight in kilograms: comparable. Route A's weight beside Route B's 'feels lighter': not compared, juxtaposed. The discipline has three clauses: same MEASURE (kilograms, not vibes), same UNITS (kilograms, not 'some kilograms, some bags'), and same HONESTY (both cells filled from arithmetic, not from hope). A comparison that breaks any clause is not a comparison — it is a speech.",
          why: "Because routes argue, and arguing routes reach for different currencies: 'mine is lighter! mine is faster! mine is safer!' — each true, each in its own coin. The same-measures rule ends the argument by fixing the coins BEFORE the routes speak: the table's columns are chosen for the goal, and every route answers every column or admits it cannot. Module 1's constraint discipline (same walls for every candidate) returns here at full size: measures are the constraints' questions, and all candidates answer all questions.",
          where: "Every table's header row; vendor quotes; job offers; the fair's pitch fees.",
          connects: "Module 1's constraints (the same walls, every candidate); the honest filling (next lesson — the cells' discipline); the named goal (the measure-chooser, Lesson 3).",
          how: "Test the festival columns for sameness: kilograms — both routes computed as crates × 8 + trays × 4 + packs × 3, same units, same arithmetic: comparable. Rolls — both counted as crate count × 24: comparable. Room left — both computed as 300 − load, same wall, same units: comparable. Five columns, five honest pairs — the table may now be trusted as far as its cells are true.",
        },
      ],
      figure: {
        file: "ps_m4_ch3_fig1_field.png",
        caption: "Figure 4.7 — The solution field and the route table: above, the two (then three) festival routes as finished chains — Route A (37 crates, 37 × 8 = 296 kilograms, 888 rolls, 4 kilograms room), Route B (the exact fit, 33 × 8 + 6 × 4 + 4 × 3 = 264 + 24 + 12 = 300 kilograms, 792 rolls, 72 buns, 24 bottles), Route C (the bun wall, 300 ÷ 4 = 75 trays, 900 buns) — and below, the route table: three rows, five measure columns (kilograms, rolls, buns, bottles, room left), every cell filled, with the same-measures rule stamped across the header.",
        reading: [
          "Reading the picture: the routes above are finished chains — steps, numbers, wall verdicts — because only finished routes may enter the table; the wish ('mostly rolls?') waits outside with a question mark, unhired.",
          "Read the table cell by cell, column by column: each column asks one question in one currency, and every route answers — 0 is an answer, an honest one, and the cells that read 0 are often the ones the goal cares about most.",
          "Use Route C as the field's lesson: the field grew while someone looked — the bun-only wall fit was there all morning, and the chooser who stops at two routes never meets it.",
        ],
      },
      exercise: {
        title: "Exercise — Table the float run",
        task: "The till needs its 40-coin float before seven, and two routes stand: Route A — walk to the bank (2.4 kilometres away), change the coin bag there; Route B — change it at the corner shop next door, but the shop takes a 2-coin fee and only swaps tens, so the float still needs counting and re-counting into 40. Measures: minutes (bank 50, shop 12), fees (bank 0, shop 2 coins), certainty (bank: the float arrives counted and correct; shop: it arrives in tens needing a recount). Part one: build the route table, every cell filled. Part two: name which column the goal 'the till opens on time' reads first. Part three: say which route wins for a NORMAL Tuesday, and which wins on the morning the van arrives early and Ben is alone.",
        hint: "Part one: rows are routes, columns are the three measures — minutes, fees, certainty — and certainty is written as a sentence, the one measure that is allowed words because it names a check ('arrives counted and correct' vs 'arrives in tens, recount needed'). Part two: on-time reads minutes first. Part three: fee routes are cheap until recount time is counted — and a morning alone at seven may not own the recount's minutes.",
        solution: [
          "The table: MINUTES — Route A 50, Route B 12; FEES — Route A 0 coins, Route B 2 coins; CERTAINTY — Route A 'arrives counted, correct, checked against the bank slip', Route B 'arrives in tens, needs a recount before the till may trust it'. Six cells, all filled — and the certainty column carries words because it names a check, not a vibe.",
          "The on-time goal reads MINUTES first: Route B's 12 beats Route A's 50 by 38 minutes — and on a normal Tuesday, with hands to spare for the recount, Route B wins: 12 minutes and a 2-coin fee against 50 minutes, a fee of zero, and a walk that 38 minutes does not shorten.",
          "The early-van morning: the goal quietly changes — the till must open AND the van must be met, and the recount's minutes are no longer spare. Route B's honest cost on that morning is 12 minutes PLUS the recount — and if the recount is rushed, the certainty column's warning is where the till's first mistake will be born. Route A wins the morning where certainty owns the first column — the table said so, once the goal named its measures' order.",
        ],
      },
    },
  ],

};
