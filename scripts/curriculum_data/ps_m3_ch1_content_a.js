// Course 5 (ps) — Module 3 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (the pattern hunt: what repeats, what changes).
// Arithmetic verified in scripts/ps_m3_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Patterns and Mathematical Reasoning",
    chapter: "What Is a Pattern?",
    coverTitle: "What Is a Pattern?",
    coverMeta: [
      "Module 3 — Patterns and Mathematical Reasoning · Chapter 1 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 2's ladder — the rule found in small cases gets its name",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 3, Chapter 1: What Is a Pattern? · FDE Academy",
    intro: {
      para: "Module 2 ended with a bridge. Chapter 7's ladder found rules by trying small cases — one row of juice packs, two rows, three — and the last page said it plainly: the rule seen in small cases IS a pattern, and Module 3 is standing at the other end of the bridge, holding the name. This chapter is the far end of that bridge. A PATTERN is a structure that repeats under a rule — the market floor's tiles, the crate stacks' steps, the tally sheet's climbing columns — and the whole module teaches the discipline of seeing them, naming them, and reasoning with them instead of counting from zero every time.",
      para2: "The stall opens the hunt on a Saturday morning. The loading bay stacks roll crates in a growing stair — 24 rolls, then 48, then 72 — and the numbers were always climbable the slow way, one addition at a time. But Module 2's ladder taught Ben to try small cases and catch the rule, and tonight the rule gets its proper name, its proper test, and its own card. Amara's market gives the specimens: the pack strip 6, 12, 18 that grows by sixes; the floor tiles that repeat their two-colour dance without end; and Rosa's three legs — 2.4, 1.8, 3.1 kilometres — which look like a pattern's clothes and are not one at all, the module's first honest lesson in telling the difference.",
      para3: "Three lessons carry the chapter. Lesson 1 makes the pattern hunt a skill anyone can run: ask the pattern question — what stays the same, what changes? — and collect the three finds: what repeats, how it changes, where it stops. Lesson 2 takes Module 2's honest test and sharpens it for patterns: a rule must PREDICT, and the prediction must be checked — plus the false pattern, the near-miss that catches the greedy eye. Lesson 3 opens the module's running artefact — the PATTERN DECK, one card per chapter, each carrying a pattern's name, picture, rule, test and use — and upgrades the problem-book page's rules line to carry named rules.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the whole module — pattern, rule, and the honest test — because a pattern is a rule that repeats, and a rule is only yours when it has survived its test.",
    workedIntro: "The worked examples run Saturday morning: the crate stack hunted to its rule and tested; the pack strip given the same hunt with a different step; and Rosa's three legs given the same hunt and refused — the honest verdict that a list without a constant step is a list, not a pattern, and saying so is a finding, not a failure.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a pattern is, in one sentence: a structure that repeats under a rule.",
    "Run the pattern question on any list, row or design: what stays the same, and what changes?",
    "Collect the three finds of a pattern hunt: what repeats (the core), how it changes (the step), and where it stops (the boundary).",
    "Name the difference between the pattern question for pictures (designs, tiles, stacks) and for numbers (lists and columns).",
    "Turn a found pattern into a RULE — one sentence that says what the next case will be before you look.",
    "Run the honest test on a rule: predict the next case, then check the prediction against the real thing.",
    "Tell a true pattern from a false one — the near-miss that repeats twice and dies, the coincidence that looks like a rule.",
    "Say honestly of Rosa's legs (2.4, 1.8, 3.1 km) why they are a list and not a pattern, and why the honest verdict matters.",
    "Tell a pattern from a trend: steady takings growth is a finding about data, not a rule that must hold.",
    "Write a pattern card: name, small-case picture, rule in one sentence, honest test, and the market use.",
    "Mount the first card in the pattern deck, and upgrade the problem-book page's rules line to carry named rules.",
  ],

  familiar: {
    paras: [
      "Saturday, six in the morning, before the shutters go up. Ben walks the loading bay with Amara and the crates come off Mr. Osei's van in a growing stair: one crate of rolls on the pallet, then two, then three — 24 rolls, 48 rolls, 72 rolls — and by the time the fifth crate lands, 120 rolls stand ready, which is exactly the Saturday stock. Module 2 taught Ben to climb that stair the slow way, one addition at a time. But Module 2's last chapter taught him something better: try the small cases, find the RULE. Two crates hold 48; three hold 72; four hold 96 — and every climb adds the same 24. The rule was hiding in the numbers all week, and this morning it has a name: a PATTERN.",
      "The market is full of them once the eye knows how to look. The floor tiles run two colours, dark, light, dark, light, and the pattern never consults anyone about the next tile. The juice packs line the shelf in fours — 4 bottles, 8, 12, 16 — the same row ladder Module 2's Chapter 7 climbed. Rosa's delivery list reads three legs — 2.4 kilometres, then 1.8, then 3.1 — and this one, Ben notices, does NOT repeat a rule: the first jump is 2.4 − 1.8 = 0.6 short of... no, the legs just differ, no constant step anywhere, and that difference is itself worth naming. Dee, arriving with her coffee, looks at the loading bay and says the engineer's version: 'Half my job is seeing the pattern before the machine does — the other half is knowing when it isn't one.'",
      "Ben opens his problem book — the same book, page after page, asked, known, unknown, rules, plan — and tonight the book grows again. Under RULES he has always written the constraints: prices fixed, float returns whole, the van carries 300 kilograms. From tonight the rules line also carries named rules: 'crate stair: 24, 48, 72 — grows by 24 each time, tested.' Module 1 drew the page, Module 2 filled the plan line with tools, and Module 3 teaches the rules line to see structure — because a solver who knows the rule does not count from zero, and a solver who can tell a rule from a coincidence is never surprised by the fifth crate.",
    ],
    transition: "We begin where every pattern hunt begins: with the question that finds the rule.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The pattern hunt: what stays the same, what changes",
      paras: [
        "This lesson makes pattern-spotting a skill with steps, not a talent you are born with. The pattern question, the three finds, and the first market specimens — the crate stair, the pack strip, and the floor's two-colour dance.",
      ],
      concepts: [
        {
          term: "Pattern — a structure that repeats under a rule",
          what: "A PATTERN is any structure that repeats according to a rule: the crate stair (24, 48, 72 rolls — every crate adds 24), the shelf rows (4, 8, 12 bottles — every row adds 4), the floor tiles (dark, light, dark, light — the two colours take turns). The word covers pictures and numbers alike; the definition is the same for both. What makes a pattern a pattern is not that it repeats — random lists repeat all sorts of things by accident — but that a RULE stands behind the repetition, a rule you could say out loud and use to predict the next case before looking.",
          why: "Because naming the thing is the first discipline. A beginner says 'I see a pattern' when they see ANY repetition, and that loose eye catches coincidences as often as rules. The course's definition has two halves — it REPEATS, and it repeats UNDER A RULE — and the second half is what the whole module teaches: finding the rule, testing the rule, and reasoning with it instead of recounting from zero. Module 2's ladder found rules in small cases; Module 3 says the quiet part: the rule found in small cases is a pattern, and patterns are the market's most reusable knowledge.",
          where: "Everywhere the market repeats anything: crate stacks, shelf rows, tally columns, tile floors, opening times, the week's stock order.",
          connects: "The rule sentence (Lesson 2 sharpens it); the honest test (a rule is only yours when it has survived a check); Chapter 2 (number patterns, the family this module spends most time in).",
          how: "Run the definition on the morning's crate stair: does it repeat? Yes — crates keep landing. Under a rule? Yes — every crate adds exactly 24 rolls: 24 + 24 = 48, 48 + 24 = 72, 72 + 24 = 96. Two halves, both holding — a pattern, and the first one the deck will carry.",
        },
        {
          term: "The pattern question — what stays the same, what changes?",
          what: "THE PATTERN QUESTION is one question, asked of any structure you want to read: 'What STAYS THE SAME, and what CHANGES?' The crate stair: what stays the same is the crate — always 24 rolls; what changes is the count — 1 crate, 2, 3, 4. The floor tiles: what stays the same is the two colours; what changes is whose turn it is. The pack strip: the same is the pack — always 6 bottles; the change is how many packs stand on the shelf. The question cuts any structure into its two working parts, and no pattern has ever been found without answering both halves.",
          why: "Because it turns looking into a method. A beginner's eye slides over a repeating structure and says 'neat' — the pattern question forces the two answers that ARE the rule: the part that holds still is what you can TRUST, and the part that moves is what you must TRACK. It is Module 1's chooser question (what is the question DOING?) reborn for structure: instead of asking what a question does to numbers, you ask what a design does to its own pieces.",
          where: "The first two seconds of reading any list, stack, design or table in the market; the top of every pattern card in the deck.",
          connects: "The three finds (next concept: the question's answers, collected); Module 2's chooser question (the same discipline, aimed at structure); the position question of Chapter 3.",
          how: "Run it aloud on the pack strip: '6 bottles, 12 bottles, 18 bottles — what stays the same? Each pack is always 6 bottles. What changes? How many packs stand together: one, two, three.' Two answers, five seconds, and the rule is already half-said: the strip grows by 6 every time — 6 + 6 = 12, 12 + 6 = 18.",
        },
        {
          term: "The three finds — the core, the step, the boundary",
          what: "Every honest pattern hunt collects THREE FINDS. THE CORE is what repeats — the crate of 24, the pack of 6, the two tile colours. THE STEP is how the structure changes each time it repeats — the stair climbs by one crate, the strip grows by 6 bottles, the tiles swap turns. THE BOUNDARY is where the repeating stops — the pallet holds five crates, the shelf holds five rows, the floor ends at the door. A pattern is fully read only when all three are named: core, step, and boundary are the pattern's full address.",
          why: "Because a half-read pattern misleads. Know the core and step but not the boundary, and you predict a sixth crate the van's pallet never held; Module 1's constraint discipline applies to patterns exactly as it applied to shares: the rule works WHERE IT WORKS, and the boundary says where that is. The three finds also feed Chapter 6 directly — a missing value is a find temporarily hidden — and Chapter 7, where the finds become a named relationship.",
          where: "Every pattern card in the deck carries all three finds; every problem-book rules-line entry from tonight names them.",
          connects: "The boundary and Module 1's constraints line (whole things stay whole; limits are rules too); the step (Chapter 2 makes it a number); the core (Chapter 3 calls its count the position).",
          how: "Collect the three finds on the Saturday stair: CORE — the roll crate, 24 rolls every time; STEP — one more crate per stair-riser, +24 rolls; BOUNDARY — the pallet and the stock order both stop it at 5 crates, 120 rolls. The stair is now fully read, and any question about it can be answered without recounting.",
        },
        {
          term: "Patterns in pictures and patterns in numbers",
          what: "The same definition runs on DESIGNS and on LISTS. A design pattern repeats a picture under a rule — the floor's dark, light, dark, light; the crate stack's stair shape; the bunting's over, under, over. A number pattern repeats an amount under a rule — 24, 48, 72; 6, 12, 18; 4, 8, 12. The pattern question works on both: the design's answer is drawn (same shapes, changing turn), the number's answer is counted (same amount, changing count). This module spends most of its time on numbers — because a number pattern can be TESTED with arithmetic — but the hunt itself is one skill with two costumes, like remove's two costumes in Module 2.",
          why: "Because beginners think 'pattern' means wallpaper, and then freeze when the word arrives on a list of numbers. Naming the two costumes — one drawn, one counted — moves the whole skill over: the learner who can see the floor's alternating rule can be walked, in one lesson, to seeing 24, 48, 72 as the same animal: a rule that repeats. The costume naming also protects the later chapters: arithmetic and geometric sequences are number patterns wearing the two simplest rules there are (add the same step, multiply by the same step).",
          where: "Design patterns: the floor, the bunting, the stack shapes, the market's weekly banner layout. Number patterns: every tally column, every stock list, every price line run over a week.",
          connects: "Chapter 2 (number patterns get their whole chapter); the two families of Chapters 4 and 5 (arithmetic and geometric — the two simplest number rules); the relationship tables of Chapter 7.",
          how: "Run both costumes on the same morning: the FLOOR says dark, light, dark — the same two colours, the turn changes; the CRATE STAIR says 24, 48, 72 — the same crate, the count changes. One hunt, two costumes, and the number costume is the one that pays this module's bills.",
        },
      ],
      figure: {
        file: "ps_m3_ch1_fig1_hunt.png",
        caption: "Figure 3.1 — The pattern hunt on the Saturday morning specimens: the crate stair (24 + 24 = 48, 48 + 24 = 72, 72 + 24 = 96 — core: the 24-roll crate; step: one crate, +24; boundary: 5 crates, 120 rolls), the pack strip (6 + 6 = 12, 12 + 6 = 18 — core: the 6-bottle pack; step: one pack, +6), and the floor's two-colour dance (core: dark and light; step: the turn swaps) — each specimen cut into its two pattern-question answers, with the three finds stamped underneath.",
        reading: [
          "Reading the picture: the left panel is the crate stair drawn as stairs — each riser one crate, each tread its running total, the boundary rail at the fifth crate, where the pattern stops.",
          "Read the middle panel as the pack strip: packs standing side by side with the running count above (6, 12, 18), the step arrow marked +6 between every pair, the same three finds listed beside it.",
          "Use the right panel as the costume panel: one hunt, two costumes — the drawn floor beside the counted strip — with the pattern question printed across the top of the whole figure, because it is the question that opens every card in the deck.",
        ],
      },
      exercise: {
        title: "Exercise — Run the hunt on four market sights",
        task: "Part one: for each of four market sights, answer the pattern question — what stays the same, what changes? — and collect the three finds: (a) the bun trays stack: 12 buns, 24, 36; (b) the bunting over the stall: over, under, over, under; (c) the juice shelf rows: 4 bottles, 8, 12; (d) Rosa's three legs: 2.4 km, then 1.8, then 3.1. Part two: say for each of the four whether a rule stands behind the repeating — pattern or not, and why. Part three: write the rules-line entry for the one you would put on a problem-book page tonight.",
        hint: "Parts one and two: (a) the tray repeats, the count climbs by 12 — 12 + 12 = 24, 24 + 12 = 36; a pattern. (b) the two positions repeat, the turn swaps — a design pattern. (c) the row repeats, the count climbs by 4 — 4 + 4 = 8, 8 + 4 = 12; a pattern. (d) the leg does not repeat a rule — the changes differ (3.1 − 2.4 = 0.7; 2.4 − 1.8 = 0.6... careful: read the legs as they come); a list. Part three: name, rule in one sentence, boundary.",
        solution: [
          "The four hunts, answered: (a) CORE the 12-bun tray, STEP one more tray, +12 buns, BOUNDARY the 4-tray stack — a pattern: every step adds the same 12. (b) CORE the two positions (over, under), STEP the turn swaps each flag, BOUNDARY the stall's front edge — a design pattern: the swap rule never misses. (c) CORE the 4-bottle row, STEP one more row, +4 bottles, BOUNDARY the 5-row shelf — a pattern, the same row ladder Module 2 Chapter 7 climbed. (d) CORE nothing repeats — the legs are three different jobs (depot, bakery, market) with three different lengths; the changes between them differ — a LIST, and the honest verdict is the finding.",
          "Pattern or not, said with reasons: (a), (b) and (c) carry rules that repeat — the step never changes its mind; (d) repeats nothing: the first change is one size, the second another, and a rule that changes size between its own steps is not a rule. Rosa's legs stay on the page as data, not as a pattern — and Module 1 taught the same honesty about facts: a thing is what it is, not what would be tidy.",
          "The rules-line entry, written: 'BUN TRAYS — 12, 24, 36: core the tray of 12; step +12 per tray; boundary the 4-tray stack; tested on the third tray. Pattern.' One line, three finds, one test — the shape every card in the deck will copy, starting tonight.",
        ],
      },
    },
  ],

};
