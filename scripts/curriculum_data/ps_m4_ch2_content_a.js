// Course 5 (ps) — Module 4 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (the tie: which piece depends on which).
// Arithmetic verified in scripts/ps_m4_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Logical and Structured Problem Solving",
    chapter: "Identifying Relationships",
    coverTitle: "Identifying Relationships",
    coverMeta: [
      "Module 4 — Logical and Structured Problem Solving · Chapter 2 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's chain — the hand-off arrows become named ties",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 4, Chapter 2: Identifying Relationships · FDE Academy",
    intro: {
      para: "Chapter 1 split the work into chains and proved that the arrows are load-bearing. This chapter asks what the arrows ARE. One step's output feeding the next step's input is the smallest kind of relationship — a TIE — and structured solving is largely the craft of seeing ties: which piece of a problem depends on which, what hangs from what, and which piece is holding the whole structure up. A tie is read in one breath: 'A depends on B' — B's answer moves A's answer, and never the other way, until you have checked both directions.",
      para2: "The stall meets the idea at the loading bay. Mr. Osei's van is loaded with crates, trays and packs — 8 kilograms the crate, 4 the tray, 3 the pack — and the LOAD is not three numbers but one number that hangs from three ties: five crates, two trays and two packs ride at 5 × 8 + 2 × 4 + 2 × 3 = 40 + 8 + 6 = 54 kilograms. Move any crate and the load moves; the load depends on the crates. Rosa's pay hangs from her stops — pay = 3 coins per stop, and twelve stops hang 36 coins on the evening. The whole market is a hanging structure, and the chapter teaches the craft of seeing what hangs from what before trusting a single number.",
      para3: "Three lessons carry the chapter. Lesson 1 names the tie and the tie question, and draws the TIE MAP — the chapter's whole tool. Lesson 2 finds the load-bearing piece — the one everything hangs from — and the two-way street, where a seeming tie turns out to be one bigger step in disguise. Lesson 3 adds the flow page's second element — the TIE LINES — and reads the van load map and Rosa's pay map as two specimens, plus the quiet pleasure of a tie read aloud: a rule sentence from Module 3 IS a tie with its clothes on.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the craft — tie, tie map, and the load-bearing piece — because a problem understood is a problem whose hangings have been named.",
    workedIntro: "The worked examples run the loading bay: a mixed load tie map walked crate by crate; Rosa's pay tie read both directions to prove which way it points; and the picnic that failed because one tie — the drinks to the ice box — was never drawn, the chapter's cautionary tale.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a tie is: 'A depends on B' — B's answer moves A's answer.",
    "Ask the tie question of every step on a page: 'which answer does this step need before it can run — and from where?'",
    "Draw a tie map: boxes for pieces, arrows for ties, every arrow pointing from the needed piece to the needing piece.",
    "Read a tie map aloud in dependency sentences: 'the load depends on the crates; the crates depend on the order'.",
    "Find the load-bearing piece: the box the most arrows hang from — and say why hurting it hurts everything.",
    "Run the two-way check on a seeming tie: test both directions, because mutual dependence is one bigger step wearing a tie's coat.",
    "Tell a tie from a neighbour: pieces near each other are not pieces that depend on each other — arrows are earned, not borrowed from layout.",
    "Read the van load map: load = crates, trays, packs — 5 × 8 + 2 × 4 + 2 × 3 = 54 kilograms — and say which tie the 300-kilogram wall reads.",
    "Read Rosa's pay map both ways: pay = 3 × stops (12 stops, 36 coins) — and say why the reverse reading is a different question, not a broken tie.",
    "Add the flow page's second element: tie lines drawn under the step boxes, the hand-off arrows promoted to named ties.",
    "Say the chapter's one-line law: what hangs together must be checked together — no number is honest alone.",
  ],

  familiar: {
    paras: [
      "Tuesday, and the festival order comes in on the fax at the baker's: 2 crates of rolls, 3 trays of buns, 4 packs of juice. Ben copies the goods onto the van plan and then, out of old habit, writes 'LOAD: 2 crates, 3 trays, 4 packs — done?' Amara taps the line. 'Done is a number,' she says. 'What does the number hang from?' Ben stares. 'Well... the crates. And the trays. And the packs.' — 'Then say so,' she says, 'because a load is not three things on a list; it is one thing hanging from three ties.'",
      "They draw it on the slate: three boxes — crates, trays, packs — and three arrows up into one box, LOAD. Under each arrow, the tie's price: a crate rides at 8 kilograms, a tray at 4, a pack at 3. Then the load says itself: 2 × 8 + 3 × 4 + 4 × 3 = 16 + 12 + 12 = 40 kilograms — exactly the cart's wall for the festival run. 'Now one more box,' says Amara, drawing a wall above the load: the van's 300. 'The wall reads the load. The load reads the goods. Nothing on this page is a list any more — it is a hanging structure, and you can now answer any question about it without touching the fax again.'",
      "Rosa, loading her own bag, laughs and holds up her delivery note: 'Mine's a tie too — my pay hangs from my stops, three coins a stop, twelve stops on Saturday.' Dee, arriving with the fair's coffee order, looks at both pages and says the engineer's version: 'Everything I own is one of these slates. The deployment hangs from the tests, the tests hang from the code, the alerts hang from the metrics — and the outage last spring hung from a tie nobody had drawn. The drawing is cheap; the outage was not.' Tonight Ben's flow page grows its second element: the tie lines.",
    ],
    transition: "We begin with the smallest honest tie there is: one piece, one arrow, one sentence.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The tie and the tie question",
      paras: [
        "This lesson names the arrow. What a tie is, how to ask for ties (the tie question), and how to draw them so a page stops being a picture of steps and becomes a picture of structure.",
      ],
      concepts: [
        {
          term: "Tie — A depends on B",
          what: "A TIE is a relationship between two pieces of a problem, read in one sentence: 'A DEPENDS ON B' — meaning B's answer moves A's answer, and A cannot be answered honestly until B is. The load depends on the crates: change the crate count and the load changes. The pay depends on the stops: twelve stops pay 3 × 12 = 36 coins; eight stops pay 3 × 8 = 24 — the pay moved because the stops moved. A tie always has a direction, and the direction is the whole point: saying which piece moves which is the smallest honest act of structured thinking.",
          why: "Because 'it's all connected' is what a beginner says, and it is true and useless. The tie sentence makes connection specific: WHICH piece, WHICH direction, WHAT moves when what moves. Module 1 built the chooser question for questions; the tie sentence is the chooser for structure — and once a tie is named, it can be checked, drawn, guarded and reused, which a fog never can.",
          where: "Everywhere answers feed answers: load from goods, pay from stops, cost from prices and counts, shelf from delivery, profit from takings and costs.",
          connects: "The chain rule (Lesson 1 of Chapter 1 — hand-offs ARE ties between steps); the rule sentence (a tested rule from Module 3 is a tie read aloud); the tie map (next concept — ties, drawn).",
          how: "Read three ties aloud: 'the LOAD depends on the CRATES — 2 crates ride at 2 × 8 = 16 kilograms'; 'the PAY depends on the STOPS — 12 stops pay 3 × 12 = 36 coins'; 'the SHELF depends on the DELIVERY — the shelf reads whatever the van brings.' Three sentences, three arrows, three structures that can now be seen.",
        },
        {
          term: "The tie question — what does this need, and from where?",
          what: "THE TIE QUESTION is asked of every piece on a page: 'WHICH ANSWER DOES THIS PIECE NEED BEFORE IT CAN BE ANSWERED — AND FROM WHERE?' Asked of the load: it needs the crate count, the tray count and the pack count — three answers, three sources. Asked of the pay: the stop count, from the delivery note. Asked of the shelf: the delivery, from the van plan. The question is the missing-step hunt of Chapter 1, turned around: instead of hunting holes in a chain, it hunts the ARROWS themselves — every input every piece needs, whether or not a step currently supplies it.",
          why: "Because ties hide in plain sight. A worker who has loaded the van for years 'just knows' the load hangs from the goods; a beginner copying the plan does not, and writes 'load: done' as a list item. Asking the tie question of every piece, every time, is what turns invisible structure into a drawn, checkable map — and it is how undrawn ties (the picnic's ice box) get found before they fail.",
          where: "At the top of the flow page, before arrows are drawn; whenever a number is written without its sources named; whenever someone says 'done' about a piece that hangs from anything.",
          connects: "The missing-step hunt (the same walk, hunting supplies instead of arrows); the tie map (the question's answers, drawn); the all-walls check (Chapter 5 asks the same question of rules).",
          how: "Run it on the festival load: 'Load — what do you need?' — the crate count (2), the tray count (3), the pack count (4), and the three unit weights (8, 4, 3) from the deck. 'From where?' — the fax, the fax, the fax, and the tested crate/tray/pack rules. The question just found three ties and one rule-bridge before anything was drawn.",
        },
        {
          term: "The tie map — boxes, arrows, prices",
          what: "A TIE MAP draws the answers to the tie question: a box for every piece, an arrow from every needed piece to the needing piece — pointing AT the dependent — and the TIE'S PRICE written on the arrow: what one unit of the source costs the target, in the units that matter. The load map: crates → load, price 8 kilograms per crate; trays → load, price 4; packs → load, price 3. Rosa's pay map: stops → pay, price 3 coins per stop. The map is small, nameable, and checkable — and unlike prose, a map cannot hide a missing arrow without showing the hole.",
          why: "Because the page is where structure becomes visible, and visibility is where errors die. 'Load: 2 crates, 3 trays, 4 packs' as a sentence hides three ties; drawn, the same sentence is three labelled arrows that the eye audits for free. Module 3's figures worked the same magic on lists; the tie map does it for structure — the market's whole morning becomes one honest drawing with the prices on the arrows.",
          where: "The flow page's upper half from tonight; the loading bay slate; any planning talk where more than two pieces interact.",
          connects: "The flow page (the tie lines element lands in Lesson 3); the dependency order of Chapter 1 (a tie map of steps IS the chain, drawn); the rule sentence (a price on an arrow is a rule, wearing its test on its sleeve).",
          how: "Draw the festival map: box CRATES (2), box TRAYS (3), box PACKS (4), box LOAD, arrows up with prices — 8 per crate, 4 per tray, 3 per pack — and the load box reads 2 × 8 + 3 × 4 + 4 × 3 = 16 + 12 + 12 = 40 kilograms. Then draw the wall box above: VAN, price — a wall, not a tie; walls are Chapter 5's element, but the map makes room for it now.",
        },
        {
          term: "Tie versus neighbour — arrows are earned",
          what: "A TIE is earned by movement: B's answer must MOVE A's answer. A NEIGHBOUR is mere nearness: two pieces drawn side by side, or done by the same person, or arriving on the same fax — with no dependency at all. Crates and trays are neighbours on the fax (they travel together); crates and load are tied (the load moves when the crate count moves). The beginner's map fills with neighbour-arrows — lines drawn because boxes LOOK like they belong together — and the test is always the movement test: change one, and if the other does not care, draw nothing.",
          why: "Because false arrows are as expensive as missing ones. A plan that pretends the buns depend on the rolls (they are neighbours!) blocks a morning's work for no reason — the bun trays wait on the roll crates 'because the plan says so'. Structure is exactly what moves what; the movement test is the honest test for structure, the way predict-then-check was for rules.",
          where: "Whenever a map is drawn in a hurry; whenever two boxes are close and the pen is tempted; whenever someone defends an arrow with 'well, they're related' instead of naming the movement.",
          connects: "The honest test (Module 3's predict-then-check, reborn as change-then-watch); the two-way check (next lesson — the deeper test of a tie's direction); the reorder test (Chapter 1's break-then-watch, same family).",
          how: "Test two tempting arrows: change the crate count 2 → 3 and watch the LOAD — it moves, 40 kilograms becomes 48, because 3 × 8 + 3 × 4 + 4 × 3 = 24 + 12 + 12 = 48: the movement earned the arrow. Change the BUN TRAYS and watch the ROLL CRATES — nothing, ever: neighbours, draw nothing.",
        },
      ],
      figure: {
        file: "ps_m4_ch2_fig1_tiemap.png",
        caption: "Figure 4.4 — The tie map of the festival load: three source boxes (crates 2, trays 3, packs 4) with arrows rising into the load box, each arrow carrying its price — 8 kilograms per crate, 4 per tray, 3 per pack — and the load box reading 2 × 8 + 3 × 4 + 4 × 3 = 16 + 12 + 12 = 40 kilograms; beside it, Rosa's pay map: stops 12 → pay, price 3 coins per stop, reading 3 × 12 = 36; below both, the movement test run twice — one arrow earned (crates moved, load moved), one neighbour refused (trays moved, crates did not care — no arrow drawn).",
        reading: [
          "Reading the picture: follow the arrows' DIRECTION — every arrow points at the piece that depends, never at the piece that is depended on; the prices on the arrows are the tie's unit rates, written where they can be audited.",
          "Read the two maps as one lesson in two costumes: goods hanging into a load, stops hanging into a pay — same arrows, same prices, different clothes; a learner who reads one can read any tie map ever drawn.",
          "Use the bottom strip before trusting any arrow you draw: run the movement test — change the source and watch the target; movement earns the arrow, silence refuses it, and nearness never earned anything.",
        ],
      },
      exercise: {
        title: "Exercise — Map the takings",
        task: "Saturday's stall takings come from three goods: rolls sold at 1 coin each, buns at 2 coins, juice at 3 coins. The card reads: 48 rolls, 24 buns, 12 bottles. Part one: ask the tie question of the TAKINGS box, and name every source it needs. Part two: draw the tie map with prices on the arrows, and say the takings from the map. Part three: run the movement test on two tempting arrows — takings from rolls, and buns from rolls — and say which one earns its arrow and which is refused.",
        hint: "Part one: takings need every good's count AND every good's price. Part two: three arrows, prices 1, 2, 3 — the takings box reads 48 × 1 + 24 × 2 + 12 × 3 = 48 + 48 + 36 = 132 coins. Part three: move the roll count and watch takings — earned; move the roll count and watch buns — nothing.",
        solution: [
          "The tie question on takings: 'Which answers do you need before you can be answered, and from where?' — the roll count (48, from the till card), the bun count (24, from the card), the bottle count (12, from the card), and the three prices (1, 2, 3, from the price rules on the deck). Three counted ties and one bridge to the deck.",
          "The map: ROLLS 48 → TAKINGS (price 1 per roll); BUNS 24 → TAKINGS (price 2 per bun); BOTTLES 12 → TAKINGS (price 3 per bottle); and the takings box reads 48 × 1 + 24 × 2 + 12 × 3 = 48 + 48 + 36 = 132 coins. Every number on the page hangs from a drawn arrow — nothing floats.",
          "The movement test: takings-from-rolls — change 48 rolls to 50 and the takings move (132 becomes 134): earned, drawn. Buns-from-rolls — change the roll count and the bun count does not care, ever: refused, no arrow; buns and rolls are neighbours on the card, and neighbours earn nothing.",
        ],
      },
    },
  ],

};
