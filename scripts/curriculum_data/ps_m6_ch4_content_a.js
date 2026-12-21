// Course 5 (ps) — Module 6 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (the relationship: two numbers tied by a rule).
// Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 6,
    module: "Module 6 — Introduction to Mathematical Modelling",
    chapter: "Building Simple Mathematical Relationships",
    coverTitle: "Building Simple Mathematical Relationships",
    coverMeta: [
      "Module 6 — Introduction to Mathematical Modelling · Chapter 4 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 3's dial and stamps — now the parts get tied together",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 6, Chapter 4: Building Simple Mathematical Relationships · FDE Academy",
    intro: {
      para: "The model page has its question box, its input row, its stamp row, and a dial with seven notches — but the parts are still strangers to each other. The 144 sits in its row, the streets sit on their dial, the crate stamp sits in the elders' ink, and nothing TIES them. Chapter 4 ties them. A RELATIONSHIP is a rule that binds two or more of the model's numbers: expected rolls = 144 + 8 × streets; crates = rolls ÷ 24; load = crates × 8. The rules are short — one line each — but they are the model's GEARING: once they are written, turning the dial MUST turn the answer, every time, the same way.",
      para2: "Lesson 1 builds relationships from what the page already knows: the constant step of Module 3 returns as the street rule (each street adds the same 8), and the rules are read aloud until they sound like sentences rather than sums. Lesson 2 teaches the craft of building a rule from TWO ANCHOR POINTS — the two settings the page has real witnesses for — and drawing the line between them out to the range's ends, with an honest eye on where the line might bend. Lesson 3 joins the rules into a CHAIN: streets to rolls, rolls to crates, crates to kilograms — a pipe the question can flow through — and adds the constraint rule, the van's limit, which ties the whole chain to the world's plate.",
      para3: "By the chapter's end, the model page grows its fourth element — the RULE ROW — and the machine is one chapter from running. The festival question, turned by hand through the rules at the honest print run of three streets, will answer 168 rolls, 7 crates, 56 kilograms — not because someone said so, but because the rules say so, and the rules are on the page.",
    },
    objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The heart of the set is the relationship itself — the rule that ties the model's numbers — with the anchors that build it, the chain that joins it, and the constraint that bounds it.",
    workedIntro: "The worked examples build the festival model's rules from their two anchors, walk the crate rule to the van's plate, and follow Rosa's tray rule from tally to order — three builds, one craft: tie what the page knows, name the tie, and let the dial turn the answer.",
  },

  objectives: [
    "Say what a relationship is in a model: a rule that ties numbers together so that turning one must turn another — written as a sentence or a sum, never as a feeling.",
    "Build a rule from two anchor points: the two settings the page has real witnesses for — s = 0 gives 144, s = 3 gives 168 — and the line drawn between them.",
    "Recognise the constant step when it returns: each street adds the same 8 rolls — Module 3's arithmetic sequence, wearing a poster budget.",
    "Read a rule aloud until it is a sentence: 'the expected rolls are last year's base, plus eight for each street the posters reach.'",
    "Test a rule on a case it never met: s = 2 must answer 160 — and the test is honest only because the rule was built without it.",
    "Say where a rule might bend: the pull per street may shrink as streets grow further out — and put the doubt on the page instead of inside the answer.",
    "Join rules into a chain: streets to rolls (144 + 8 × s), rolls to crates (÷ 24), crates to kilograms (× 8) — a pipe the question flows through.",
    "Write the constraint rule: load = crates × 8, and the van's plate 300 — the tie between the chain and the world's limits.",
    "Build the simplest model that answers: no rule the question does not need, no number the rules do not use.",
    "Write the model page's fourth element, the rule row — and say why a rule on the page beats a rule in the head, every time.",
  ],

  familiar: {
    paras: [
      "Ms. Ifeoma comes back from the printer with good news and a question. Good news: the posters are printed for three streets. A question: 'Your page says 168 at three streets. Show me WHERE the page says it — I am signing the flour order on that number, and I want to see the sentence that makes it.' Ben points at the dial — 3 → 168 — and Ms. Ifeoma shakes her head slowly, the head-shake of a woman who has signed things before. 'A dial is a list of answers. I asked for the MACHINE. What ties the streets to the rolls? Say it to me in one breath.'",
      "Ben breathes, and says it: 'Expected rolls equals last year's base, 144, plus eight rolls for each street the posters reach — so at three streets, 144 + 8 × 3 = 168.' Ms. Ifeoma nods once. 'THAT is a sentence I can argue with. If your eight is wrong, I can fight the eight. If your base is stale, I can fight the base. The 168 alone gave me nothing to fight.' Amara, wiping the counter, adds the chapter's whole point in one line: 'A model's answer persuades no one, Ben. A model's RULES are where the persuading happens — because rules are where the arguing happens.'",
      "That evening Ben writes the ties down properly, each on its own line: GROWTH = 8 × STREETS. ROLLS = 144 + GROWTH. CRATES = ROLLS ÷ 24. LOAD = CRATES × 8. Four lines, and the dial is no longer a list — it is a LEVER: turn the streets, and the rolls must follow, and the crates after them, and the load after that, all the way to the van's plate. Dee, reading over his shoulder, taps the fourth line. 'Congratulations,' she says. 'You just wrote a pipeline. Streets in, kilograms out — and when the September counts disagree, the argument will land on one of these four lines, in daylight, where it can be fixed.'",
    ],
    transition: "We begin with the tie itself: what a relationship is, and how the page's numbers earn one.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The relationship: two numbers tied by a rule",
      paras: [
        "This lesson writes the ties. What a relationship is and why models are made of them; how the constant step from Module 3 becomes the street rule; how rules are read aloud until they are sentences; and the rule row, the model page's fourth element, where every tie is public.",
      ],
      concepts: [
        {
          term: "The relationship — a tie that must hold",
          what: "A RELATIONSHIP is a rule that ties the model's numbers so that turning one MUST turn another. 'Expected rolls = 144 + 8 × streets' ties the base, the pull and the dial: set the streets to 3 and the rolls are 168 — not because Ben feels it, but because the tie holds. 'Crates = rolls ÷ 24' ties the shelf to the order pad. 'Load = crates × 8' ties the order to the van plate. Each rule is one line, checkable by anyone who can run one sum — and TOGETHER they are the model's gearing: turn the dial, and the answer must move.",
          why: "Because a model without rules is a page of numbers that merely SIT together — 144, 3 streets, 24, 300 — and every run of it is a fresh act of improvisation. Rules convert the sitting numbers into a machine: once written, the model's answer is FORCED by its inputs, which is exactly what makes the answer arguable — you cannot challenge a feeling, but you can challenge a tie, one line at a time, and the page survives the challenge or gets fixed by it.",
          where: "Every pricing table ('cost = units × price'), every recipe ('flour = loaves × 500 grams'), every route plan ('minutes = kilometres ÷ speed') — the working world is stitched with stated ties.",
          connects: "The rule row (this lesson — where the ties live); the anchor points (Lesson 2 — how ties are built from witnesses); the chain (Lesson 3 — ties joined end to end).",
          how: "Write the festival's first tie and feel its force: ROLLS = 144 + 8 × s. Set s = 3: 8 × 3 = 24, and 144 + 24 = 168 — forced. Set s = 6: 144 + 48 = 192 — forced. Set s = 0: 144 + 0 = 144 — forced, even the rain end. One line, three notches, and nobody — not Ben, not Amara, not September — can make the page answer anything else at those settings.",
        },
        {
          term: "The constant step — Module 3 returns, wearing a poster budget",
          what: "The street rule's shape is a CONSTANT STEP: each street adds the same 8 rolls, so the notch answers march — 144, 152, 160, 168, 176, 184, 192 — an arithmetic sequence, exactly the pattern creature Module 3 taught you to name and test. The step's constancy is a CLAIM, and the page says so: the step was earned from one wave (24 extra over 3 streets, 24 ÷ 3 = 8), and it is honest only as far as the streets it was earned on. The claim is checked the Module 3 way, too: test the middle, test the ends, and in Chapter 6, test it against the world.",
          why: "Because 'each street adds the same' is the simplest tie two numbers can wear, and simple ties are what make models run by arithmetic instead of by committee. But the step's simplicity is also its vulnerability: further streets may pull less than nearer ones — the poster's pull may fade with distance — and a model that knows where its step came from also knows where the step might bend (Lesson 2 says exactly where).",
          where: "Every per-unit rule in the market: a coin a roll, three coins a stop, 8 rolls a street — constant steps all, each earned from a witness and each with a range where it holds.",
          connects: "The arithmetic sequence (Module 3 Chapter 4 — the step creature, returning); the anchor points (Lesson 2 — two witnessed settings, one step between them); the sense stamp (Chapter 6 — where September grades the step).",
          how: "Read the step off the anchors: at s = 0 the page says 144 (the card's own witness); at s = 3 it says 168 (the honest print run). The rise is 168 − 144 = 24 over 3 streets, so the step is 24 ÷ 3 = 8 a street — the same 8 the spring wave witnessed, now arrived at twice: once from the tally, once from the anchors. Two roads to one step is Module 5's habit, worn forward.",
        },
        {
          term: "Reading the rule aloud — sentences before sums",
          what: "Every rule is written as a SUM but SPOKEN as a sentence, and the speaking is not decoration: 'the expected rolls are last year's base, plus eight rolls for each street the posters reach' is the rule in the form a challenger can argue with. Ms. Ifeoma's test — say it in one breath — is the model page's test too: a rule that cannot be read aloud as a sentence about the world is usually a rule about the notebook instead, and notebook-rules break in the world. Read every rule aloud before it earns its line on the page.",
          why: "Because the arithmetic form (144 + 8 × s) carries the tie's force, but the sentence form carries the tie's MEANING — what the numbers ARE, in the world. When September's counts disagree with the page, the post-mortem will be run in sentences: 'the streets pulled less than the spring wave promised' is a finding; 'the 8 was too big' is a typo. Models that live in sentences can be repaired by argument; models that live only in sums can only be re-computed.",
          where: "The counter, where every model line must survive being said aloud; every project post-mortem, which is a page read back in sentences.",
          connects: "The model line (Chapter 1 — number, reason, fence: the rule is the reason's machinery); the because-chain (Module 5 Chapter 6 — a rule is a because, said as a sum); the stranger test (Module 5 — a rule read aloud must survive a stranger's ear).",
          how: "Read the festival's four rules as the sentences they are: 'GROWTH is eight rolls for each street reached.' 'THE ROLLS are last year's base plus the growth.' 'THE CRATES are the rolls, twenty-four to a crate.' 'THE LOAD is the crates, eight kilograms each, against the plate's three hundred.' Four sentences, one breath each, and the machine has a voice a manager can sign.",
        },
        {
          term: "The rule row — the model page's fourth element",
          what: "The RULE ROW is the model page's fourth element, under the question box, input row and stamp row: the ties, written one line each, in running order from dial to answer. The festival's row: GROWTH = 8 × s · ROLLS = 144 + GROWTH · CRATES = ROLLS ÷ 24 · LOAD = CRATES × 8, AGAINST PLATE 300. Every rule cites where it came from (the step's spring wave, the crate's stamp, the plate's line), and the row is the page's gearbox: from here on, the model's runs are WALKS down this row, and every walk is the same walk.",
          why: "Because rules kept in the head are the festival morning waiting to happen: the head re-derives its ties differently under pressure, and nobody downstream can tell which derivation ran. The row makes the gearing PUBLIC — Dee can convert it to a spreadsheet, Osei can challenge the crate line's citation, Ms. Ifeoma can sign the flour order against a page whose machinery she has read. A model's rules on a page are the difference between a machine and a mood.",
          where: "Fourth element of every model page; the formula bar of every serious spreadsheet; the calculation section of every engineering design doc.",
          connects: "The chain (Lesson 3 — the row, joined end to end into a pipe); the run (Chapter 5 — walking the row is the run); the two roads (Chapter 6 — the rule road is one of them).",
          how: "Write tonight's row with citations: 'GROWTH = 8 × s — the step: spring wave, 24 over 3, dated. ROLLS = 144 + GROWTH — the base: the card, dated. CRATES = ROLLS ÷ 24 — the crate: Osei's stamp, inherited. LOAD = CRATES × 8 — the crate's weight: Osei's line — AGAINST PLATE 300, the van's own number.' Four lines, four citations, and the page's gearing is public property.",
        },
      ],
      figure: {
        file: "ps_m6_ch4_fig1_rules.png",
        caption: "Figure 6.10 — The rule row as the model's gearing. Four gears in a row, each engraved with its rule and its citation: GEAR 1 — 'GROWTH = 8 × s' (the step from the spring wave, 24 over 3, dated); GEAR 2 — 'ROLLS = 144 + GROWTH' (the base from the card, dated); GEAR 3 — 'CRATES = ROLLS ÷ 24' (Osei's stamp, inherited); GEAR 4 — 'LOAD = CRATES × 8' (the crate's weight, against the plate's 300). The streets dial feeds the first gear; the last gear's output lands on a scale marked in kilograms. Between gears, the teeth mesh visibly — one gear's output is the next gear's input — and under the row a caption in Ms. Ifeoma's hand: A DIAL IS A LIST OF ANSWERS; THIS IS THE MACHINE.",
        reading: [
          "Reading the picture: the gears are drawn meshing on purpose — the row is not four separate sums but one transmission, and the dial cannot turn gear 1 without turning gear 4. That forcing is what Chapter 5 will call a run.",
          "Note the citation engraved on every gear: each rule carries where it came from, because a challenged rule must answer with its source, not its arithmetic — the arguing happens at the citations.",
          "Keep Ms. Ifeoma's caption as the chapter's test for any model you meet: if the page shows you answers but no gearing — no rules you can read and challenge — you are looking at a list, and lists cannot be argued with, only believed.",
        ],
      },
      exercise: {
        title: "Exercise — Tie Rosa's numbers into rules",
        task: "Rosa's page holds: the corner tally 96 by noon (dated); trays of 12 (inherited); the shuttle promise (pass-by through the afternoon); bun price 2 coins, day-old 1. Part one: write her rule row — one line per tie, each with its citation. Part two: read each rule aloud as a sentence. Part three: Ms. Ifeoma asks 'why 9 trays?' — answer her from the rules, not from the number.",
        hint: "Part one: BASE TRAYS = 96 ÷ 12 (the tally's own division); GROWTH = one tray, fenced (the poster, thin); TRAYS = BASE + GROWTH; BUNS = TRAYS × 12 (the orderable unit); DAY-OLD LOSS = leftover buns × 1 (the waste price). Part three: walk her down the row: the tally divides to 8 trays, the fenced growth adds one, the tray rule converts back to buns for the shelf.",
        solution: [
          "The rule row: BASE TRAYS = 96 ÷ 12 — the corner tally, dated. GROWTH = about one tray, FENCED — the poster's 'bigger fair', thin witness. TRAYS = BASE + GROWTH. BUNS = TRAYS × 12 — the tray line's stamp. WASTE COST = day-old buns × 1 — the card's half-price rule. Five lines, five citations, and Rosa's page has gearing.",
          "Read aloud: 'The base trays are last fair's tally, twelve buns to a tray. The growth is about one tray for a bigger fair — fenced, the evidence is thin. The order is base plus growth. The shelf counts buns, twelve to a tray. And the waste, if any, prices at one coin a bun.'",
          "To Ms. Ifeoma, from the rules: 'The tally says 96 by noon; the tray rule divides it to 8; the fenced growth adds about one for the bigger fair; the order is 9 trays — 108 buns — and the tray rule converts it back to the shelf's count.' Not one number defended by itself — every number arrived at by a cited tie, which is why she can argue with any line without breaking the others.",
        ],
      },
    },
  ],

};
