// Course 5 (ps) — Module 2 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (three families: bar, timeline, map).
// Arithmetic verified in scripts/ps_m2_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Problem-Solving Strategies",
    chapter: "Drawing Diagrams",
    coverTitle: "Drawing Diagrams",
    coverMeta: [
      "Module 2 — Basic Problem-Solving Strategies · Chapter 4 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 1's three faces — the diagram promoted from display to tool",
      "Date: 6 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 2, Chapter 4: Drawing Diagrams · FDE Academy",
    intro: {
      para: "Module 1 taught the diagram as a FACE — a way to hold a problem so a stranger could read it. This chapter promotes it: DRAWING DIAGRAMS is the fourth strategy, and the difference is verbs. A display says 'here is the situation'; a tool says 'here is the next step'. The right diagram does not decorate the arithmetic — it DECIDES it: the part-whole bar points at the operation before it is chosen, the timeline makes 'when' questions subtract themselves, and the map turns a week of route arguments into one glance. Module 1's grammar returns whole — boxes, arrows, labels with units — because solving diagrams are drawn to the same laws as display diagrams, only aimed.",
      para2: "The stall supplies the morning that needs drawing. Mr. Osei's van runs to the depot with Saturday's order: 30 crates of rolls, 12 trays of buns, 4 packs of juice, against his iron rule of 300 kilograms. The sentence version takes a breath and a column; the BAR version takes one look: a 300-kilogram bar, sliced into three named parts — 240 crates, 48 trays, 12 packs — and the slices fill it exactly, edge to edge, with the zero-room showing as plain as a full shelf. One more tray would poke out of the picture; the picture refuses it before the arithmetic is asked. The bar did not just display the load — it tested it.",
      para3: "Three lessons carry the chapter. Lesson 1 meets the three solving families — the part-whole bar, the timeline, the map — and the rule that aims them: draw first, arithmetic second. Lesson 2 puts the bar family to work: the van's exact fit, the stock bar's unknown-part gap, and the comparison bar that draws the 'how many more' question as a visible space. Lesson 3 sets the timeline and map solving — the cooler morning laid out in time, Rosa's shortcut priced on the map — and mounts Tool 4 beside the chooser, the chain and the backwards walk.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The three family names — part-whole bar, timeline, map — carry the chapter, because every solving diagram in the world is one of the three wearing local clothes.",
    workedIntro: "The worked examples draw the morning: the van's bar, sliced three ways and filled exactly to its 300-kilogram line, with one more tray refused by the picture; the stock and comparison bars that make a missing part and a measured gap into visible spaces; and Rosa's shortcut priced on the map — two routes drawn, 7.3 kilometres against 6.5, and four minutes saved. Each example ends with the diagram's own audit: the parts re-added to the whole.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Name the three solving families: the part-whole bar, the timeline, and the map.",
    "Draw the grammar from Module 1 in every family: boxes, arrows, labels with units.",
    "Use the aiming rule: draw first, arithmetic second — the diagram points at the operation.",
    "Draw a part-whole bar with the whole on top and the parts below, unknown parts shown as gaps.",
    "Read a bar's operation off its shape: a missing part is a removal; a missing whole is a join.",
    "Draw a comparison bar: two bars side by side, the gap drawn as a visible space.",
    "Audit any bar: the parts must re-add to the whole — the diagram's own proof walk.",
    "Lay out a timeline with events in order and times as labels, and read 'when' questions as distances on the line.",
    "Draw a map with places as boxes and kilometres on the arrows, and price two routes by joining their legs.",
    "Choose the family before drawing, with the diagram chooser: how many, when, or where.",
    "Mount Tool 4 on the strategy shelf: drawing diagrams, aimed at the solving, not the showing.",
  ],

  familiar: {
    paras: [
      "Saturday, 7:40, the depot yard. Mr. Osei stands at the van's open back with the order slip: 30 crates of rolls, 12 trays of buns, 4 packs of juice. He reads the rule off the van's door, where it has been painted since the year Ben was born: NOTHING OVER 300 KILOS. In the old weeks this was a column-sum and a held breath; this week Ben has the chalk, and he draws one long bar across the yard's big board: a box, labelled 300 kg, the whole van's rule. Then he slices it: a slice 240 wide for the crates (30 × 8), a slice 48 wide for the trays (12 × 4), a slice 12 wide for the packs (4 × 3).",
      "The yard goes quiet in the way that means everyone is reading. The three slices end EXACTLY at the bar's far edge — 240 + 48 + 12 = 300, edge to edge, not a centimetre over. 'It fits,' says Mr. Osei, 'and it fits the way a full cup fits: nothing else goes in.' He tests it on purpose, the way he tests everything: 'One more tray?' Ben adds four chalk-widths to the tray slice — and the slice pokes past the bar's edge. The picture refuses the tray before any column is summed. Then the real test, from the slip's bottom line: 'What if the order says 35 crates and 5 packs instead?' A new bar, sliced: 280 and 15 — 295, with a visible empty strip of 5 kilograms at the end. 'Fits,' says Mr. Osei, 'with five kilos of room, and I can SEE the five.'",
      "Dee has been watching from the cold-store door with her coffee, and she says the sentence the chapter is built from: 'That bar just did arithmetic without doing arithmetic — it did the JOIN for you and the REFUSAL for you and the ROOM for you, all in one drawing.' Ben looks at the board and sees what she means: the bar did not display his answer; it pointed at it. The slice widths came from three small repeats (30 × 8, 12 × 4, 4 × 3), the fit came from a join the picture performed as it was drawn. Module 1 taught him to hold a problem in a drawing; this morning the drawing pushed back.",
    ],
    transition: "We begin with the three families of solving drawing, one box, one line and one arrow at a time.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Three families: the bar, the timeline, the map",
      paras: [
        "This lesson meets the three families of solving diagram and the rule that aims them. Every drawn answer in the working world is a part-whole bar, a timeline, or a map — wearing local clothes.",
      ],
      concepts: [
        {
          term: "The part-whole bar — parts below, whole above",
          what: "THE PART-WHOLE BAR draws one whole as a long box, labelled with its number and unit, and the parts that make it as slices below or inside: the van's 300 kg bar with slices 240 + 48 + 12; the stock bar with 120 rolls on top and 96 sold + 24 left below; the tray bar with 12 buns as the whole and 2 coins of price repeated twelve times — no, that last one is a rate; bars hold PARTS, and the discipline is learning what counts as a part. The bar's two moves: a MISSING PART is drawn as a gap in the slices (the unknown width) and solved by removal; a MISSING WHOLE is an empty top line and solved by joining the parts. The bar does not do the arithmetic — it tells you WHICH arithmetic, before you choose it.",
          why: "Because the bar turns the most common working question — some parts are known, one is not — into a picture whose shape IS the operation. The beginner who draws before computing has already answered 'is this a join or a remove?' by looking at where the gap sits: gap in the slices → removal; gap on the top line → join. Module 1's Chapter 6 taught the bar as a face; the promotion is that the gap is now the working part: drawn first, measured second, and the operation follows from the DRAWING instead of preceding it.",
          where: "Every stock count, budget and load plan; every 'how much is left'; every whole that is ever audited by its parts.",
          connects: "The operation chooser (Chapter 1 — the bar chooses it for you); the bar's audit (this lesson's closer: parts re-add); the van's bar (Lesson 2's star).",
          how: "Draw Thursday's rolls as a bar, once from each end: from the top — whole 120 rolls, slices 96 sold and a gap; the gap measures 24 (removal: 120 − 96). From the bottom — slices 96 sold and 24 left, top line empty; the top fills to 120 (join: 96 + 24). One bar, two questions, and the gap told you which operation each one wanted.",
        },
        {
          term: "The timeline — when-questions as distances",
          what: "THE TIMELINE draws time as a line: events as marks, in order, each labelled with its clock time and its duration — the cooler morning at a glance: 7:35 promise crossed · 8:15 cooler dies (bottles at 12 degrees) · 8:20 bottles moved to the chest · 9:00 depot van with ice · 10:00 the crowd. A 'when' question on a timeline becomes a DISTANCE on the line, and distances subtract: 'when was the promise crossed?' is the 40-minute space between 7:35 and 8:15 — (12 − 8) × 10 minutes back — drawn as a space, not remembered as a fact. The timeline's gift is that BEFORE and AFTER become LEFT and RIGHT, and every scheduling sentence that confused you as words becomes a picture you can point at.",
          why: "Because time questions are the working world's most common questions and its most commonly fumbled: 'how long between the order and the delivery?', 'if the bake takes 35 and the van leaves at 9:15, when must the bake start?' — sentences that blur as words and resolve as lines. The timeline also catches the over-packing that schedules hide: draw Rosa's six links on a line and the 81.5 minutes becomes VISIBLE length, and the slack at the end becomes a visible empty stretch before 11:00 — the same slack Chapter 2 computed, now drawn where a customer can see it too.",
          where: "Every project plan, morning routine, delivery window and incident timeline; every 'when did it start?' answered since clocks were drawn.",
          connects: "Working backwards (Chapter 3 — latest departures are timeline distances, un-walked); the step chain (Chapter 2 — its links, drawn); the map (the timeline's spatial sibling).",
          how: "Draw the cooler morning once, as a line: 7:35 (crossed) ——— 8:15 (dies, 12°) — 8:20 (moved) — 9:00 (van) — 10:00 (crowd). Then read two questions off the drawing: 'how long from death to crowd?' — the 8:15-to-10:00 distance, 105 minutes; 'how long was the promise already broken when Ben noticed?' — the 7:35-to-8:15 distance, 40 minutes. Both answers were distances before they were subtractions.",
        },
        {
          term: "The map — where-questions as arrows with numbers",
          what: "THE MAP draws places as boxes and routes as arrows, every arrow labelled with its number and unit: Rosa's round at a glance — depot → 2.4 km → stall → 1.8 km → bakery → 3.1 km → depot, a loop of 7.3. A route question on a map becomes a CHAIN of arrows, and the chain is joined on the drawing: 'how far is the whole round?' is three arrows summed; 'which way is shorter?' is two arrow-paths compared. The map's gift is what Module 1's Chapter 6 already caught once — the round is a LOOP, and the bakery leg IS the ride home — and this chapter aims it: new routes can be PRICED before they are ridden, on paper, in kilometres and minutes.",
          why: "Because route questions in words are where arithmetic goes to hide: 'the shortcut behind the cold-store is 1.2 from the stall and 2.9 back to the depot — is it better than going by the bakery?' is three sentences of memory and one glance at a drawing. The map also carries the world order on its arrows (the bakery must be visited after the stall's empties are counted — the arrow can be drawn with its rule). And like the bar, the map chooses operations: whole rounds join; detours compare; per-leg times repeat the rate.",
          where: "Every delivery route, warehouse pick-path, school run and server topology; every 'which way is faster?' ever argued.",
          connects: "The step chain (the map's arrows ARE its links); the chooser (joins for whole rounds, removes for gaps); Rosa's shortcut (Lesson 3 — the map's starring question).",
          how: "Draw Rosa's loop once: three boxes (depot, stall, bakery), three labelled arrows (2.4, 1.8, 3.1), loop total written in the middle: 7.3 km. Then add the cold-store as a fourth box with its two arrows (stall → 1.2 → cold-store → 2.9 → depot) and price the alternative loop at a glance: 2.4 + 1.2 + 2.9 = 6.5 km — shorter, and the map said so before any sentence was built.",
        },
        {
          term: "The aiming rule — draw first, arithmetic second",
          what: "THE AIMING RULE is this chapter's version of a rule the course keeps re-teaching at larger sizes: the diagram is drawn BEFORE the arithmetic runs, and the drawing's shape decides the operation — a gap in the slices is a removal; an empty top line is a join; a distance on the timeline is a subtraction; two arrow-paths are a comparison. Draw first is write-before-run wearing chalk: the plan happens where it can be argued with, and the arithmetic happens after the arguing. The rule's test is simple: if you can point at the unknown on your diagram — the gap, the empty stretch, the unpriced path — before any number is computed, the diagram is aimed; if you cannot, you have drawn a display.",
          why: "Because the difference between a display diagram and a solving diagram is exactly this: displays are drawn AFTER the answer (for showing), solving diagrams are drawn BEFORE it (for finding). Module 1 built the display craft — honest boxes, arrows, units — and its chooser asked which face a problem wanted; the aiming rule is that chooser, aimed at solving. The beginner who draws first chooses operations by LOOKING; the beginner who computes first chooses by remembering; and looking beats remembering exactly as often as drawings beat memory.",
          where: "Every problem page from tonight: the diagram drawn beside the five lines, before the operation line; every whiteboard in every working meeting.",
          connects: "Module 1's chooser of faces (promoted); the operation line (Chapter 1 — now chosen by the drawing); Tool 4 (Lesson 3 — the rule, mounted on the shelf).",
          how: "Aim a drawing at tonight's homework question: draw the bar, line or map FIRST — with the unknown as a gap, a stretch or an unpriced path — and say the operation the drawing points at before running it. If the drawing points nowhere, it is a display; redraw it until the unknown has a place, and the place is the operation.",
        },
      ],
      figure: {
        file: "ps_m2_ch4_fig1_families.png",
        caption: "Figure 2.10 — The three solving families: the part-whole bar (the van's 300 kg whole with slices 240 + 48 + 12 — and the missing part drawn as a GAP, the operation read off the gap: gap in the slices → removal; empty top → join); the timeline (the cooler morning: 7:35 crossed · 8:15 dies · 8:20 moved · 9:00 van · 10:00 crowd — 'when' questions as distances on the line); the map (Rosa's loop: depot → 2.4 → stall → 1.8 → bakery → 3.1 → depot, 7.3 km in the middle, the cold-store alternative drawn beside it at 6.5); and the aiming rule stamped under all three: draw first, arithmetic second.",
        reading: [
          "Reading the picture: the left panel is the bar family — one whole, labelled slices, and the two kinds of missing drawn as shapes: the gap-in-the-slices and the empty-top-line, each with its operation written in the gap itself.",
          "Read the centre panel as the timeline: five events on one line, two question-distances shaded — the 40 minutes the promise was already broken, and the 105 minutes from death to crowd.",
          "Use the right panel as the map: Rosa's loop drawn as boxes and numbered arrows, the cold-store alternative drawn beside it — and the aiming rule under all three panels: if you can point at the unknown before computing, the diagram is aimed.",
        ],
      },
      exercise: {
        title: "Exercise — Pick the family, aim the drawing",
        task: "Part one: choose the family (bar, timeline, or map) for each question, and say what the unknown looks like in that family: (a) 'The stock began at 120 rolls and 96 sold — what is left?' (b) 'The cooler died at 8:15 and the crowd comes at 10:00 — how long has Ben got?' (c) 'The round runs depot → stall → bakery → depot — how far in all?' Part two: draw all three (rough paper, honest labels), with the unknown marked as a gap, a stretch, or an unpriced path. Part three: point at each unknown on your drawings and say the operation the drawing chooses, before any arithmetic runs.",
        hint: "Part one: how-many questions go to the bar; when-questions to the timeline; where-questions to the map. Part two: units on every label — the grammar survives the promotion. Part three: gap → removal; distance → subtraction; unpriced path → join.",
        solution: [
          "The families: (a) BAR — a parts-of-the-stock question; unknown: the gap in the slices (24 rolls). (b) TIMELINE — a when-question; unknown: the distance between 8:15 and 10:00 (105 minutes). (c) MAP — a where-question; unknown: the loop's unpriced path (2.4 + 1.8 + 3.1 = 7.3 km).",
          "The three drawings, described: (a) whole 120 on top, slices 96 sold and a gap labelled '?'; (b) a line with two events and the stretch between them shaded; (c) three boxes, three arrows with kilometres, the loop's total space left empty in the middle. Every label carries its unit; every unknown has a PLACE.",
          "The operations, read off the drawings before computing: (a) the gap in the slices points at removal — 120 − 96 = 24 rolls. (b) the shaded stretch points at subtraction — 10:00 − 8:15 = 105 minutes. (c) the unpriced loop points at a join — 2.4 + 1.8 + 3.1 = 7.3 km. Three families, three unknowns, three operations — chosen by pointing, not by remembering.",
        ],
      },
    },
  ],

};
