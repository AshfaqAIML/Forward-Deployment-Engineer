// Course 5 (ps) — Module 5 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (two roads, one answer: the method table).
// Arithmetic verified in scripts/ps_m5_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Checking and Improving Solutions",
    chapter: "Comparing Different Solution Methods",
    coverTitle: "Comparing Different Solution Methods",
    coverMeta: [
      "Module 5 — Checking and Improving Solutions · Chapter 5 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Modules 4-5 so far — the counter, the roads, the fresh source",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 5, Chapter 5: Comparing Different Solution Methods · FDE Academy",
    intro: {
      para: "Chapter 1 walked roads back to answers that existed; Chapter 4 fenced answers before they existed. This chapter stands between the two and asks the question that owns both: WHAT IF THE TWO ROADS DISAGREE? Two methods, honestly run, one question — and where they agree, the answer is twice-earned; where they part, something in the world has a secret. The method table is where roads are compared on purpose, and it is the check page's fifth element.",
      para2: "The festival stock-take supplies the founding specimen. How many rolls did the six crates bring? ROAD ONE, the counting road: crate by crate, 24 + 24 + 24 + 24 + 24 + 24 = 144. ROAD TWO, the rule road: six crates at the tested crate rule, 6 × 24 = 144. ROAD THREE, the break-apart road: six twenties and six fours — 6 × 20 = 120 and 6 × 4 = 24, so 120 + 24 = 144. Three roads of three different shapes — counting, multiplying, breaking apart — arriving at one number from three directions. The festival card says 144 too, but the card did not teach the lesson: the three roads did, because each could have failed alone, and none did.",
      para3: "Three lessons carry the chapter. Lesson 1 builds the method table itself: two or more roads, deliberately different in shape, compared cell by cell — and the discipline of choosing a second road that does not share the first road's weaknesses. Lesson 2 teaches what to do when roads disagree: the hunt on two roads, where they part, and the average trap that must never be set. Lesson 3 teaches choosing between methods on purpose — trust, cost and freshness, the three axes — and hangs the method table on the check page beside its four brothers.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the craft — the method table, the disagreement, and freshness — because comparing roads honestly is the deepest check there is: two witnesses are better than one only if they did not travel together.",
    workedIntro: "The worked examples run three comparisons: the festival count, three roads to one answer, twice-earned; the roads' disagreement — 144 against 140, and the moved world the gap exposed; and the stale note against the fresh sheet, where freshness itself decided the winner.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a method table is: one question, two or more roads, compared cell by cell — the check page's fifth element.",
    "Choose a second road that does not share the first road's shape, source or weakness — witnesses who did not travel together.",
    "Earn an answer twice: two roads agreeing is a check by construction, stronger than any single road's verdict.",
    "Name the road shapes: count it, rule it, break it apart, draw it — and say what each is blind to.",
    "Treat disagreement as information, not embarrassment: two roads parting means one of them knows a secret about the world.",
    "Refuse the average trap: (120 + 144) ÷ 2 = 132 is NEITHER answer — the truth is not a democracy, and wrong numbers do not split the difference.",
    "Run the hunt on two roads: find where they part — at the input, the operation or the world — and Chapter 2's families return.",
    "Weigh methods on the three axes: trust (has the rule earned it), cost (Module 4's step counter), freshness (which source, how old).",
    "Say when the rule beats the count, and when the count beats the rule: tested rule, unchanged world — rule; new rule, moved world — count.",
    "Read freshness as a method's shadow: every road inherits the age of its inputs — the note is yesterday, the sheet is now.",
    "Keep the method table honest: the roads chosen on purpose, the disagreement read aloud, and the winner's reasons written beside the verdict.",
  ],

  familiar: {
    paras: [
      "Stock-take night, after the festival, and the question is simple: how many rolls came in the six crates? Ben starts the count — crate by crate, out loud, the way Module 2 taught him: 24, then 24 more, then 24 more, and Amara, stacking the empties, says without looking up: 'One hundred and forty-four.' Ben finishes the addition, and she is right. She used the rule — six crates at twenty-four, 6 × 24 = 144 — a rule tested over Module 3's long honest summer, and it said the answer before the count was half done. Two roads, one answer, and the shelf is told its stock by two witnesses who arrived independently.",
      "Dee, doing the accounts in the corner with her coffee, looks up with her favourite expression — the one that means a whole industry hides inside a market stall. 'That moment,' she says, 'is the most underrated act in engineering. Two different ways to the same number. We build our whole craft on it: the test computes the answer one way, the implementation computes it another, and when they agree, we ship. When they disagree, we hold — because a disagreement between two honest roads is not a problem, it is a GIFT: one of the roads has found something the other one missed.' Rosa, waiting on her pay, laughs: 'Then your gift and my pay packet have history.' Last festival, her note said sixteen stops — 3 × 16 = 48 coins — and her ticked sheet said fifteen, one cancelled at noon. Two roads, three coins apart, and the answer was not in the middle: the sheet was fresher, and the pay was 3 × 15 = 45.",
      "Tonight the stock-take gets the full treatment, and the problem book gains a page: the METHOD TABLE, drawn as a proper table for the first time — the question at the top, the roads down the side, the answers in the last column, and the comparison sentence at the foot. Count against rule against break-apart: three roads, three shapes, one answer, twice-earned — and next to it, drawn small and remembered, the ghost of Rosa's festival pay: two roads, three coins apart, the freshness question written where the answer's reasons live. The table exists for both kinds of night: the kind where the roads agree, and the kind where one of them knows something.",
    ],
    transition: "We begin where every comparison begins: with the table itself, and the discipline of choosing roads that did not travel together.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Two roads, one answer: the method table",
      paras: [
        "This lesson builds the table. What a method table is, how a second road is chosen honestly — different shape, different source, different weakness — and why agreement between roads is a check by construction, stronger than any verdict a single road can write. The festival count is the specimen the whole chapter keeps returning to.",
      ],
      concepts: [
        {
          term: "The method table — one question, several roads",
          what: "A METHOD TABLE is the check page's fifth element: a small table with the QUESTION at the top, one row per road, and the roads' answers in the last column — compared, at the foot, in one sentence. The stock-take's table: QUESTION — how many rolls came in the six crates? ROAD ONE, count: 24 + 24 + 24 + 24 + 24 + 24 = 144. ROAD TWO, rule: 6 × 24 = 144. ROAD THREE, break-apart: 6 × 20 = 120 and 6 × 4 = 24, so 120 + 24 = 144. COMPARE — three roads, three shapes, one answer: twice-earned (and then some).",
          why: "Because comparison that lives only in the head is a redo waiting to happen: 'I sort of did it another way' is how wishful agreement sounds. The table makes the roads VISIBLE and DIFFERENT — different rows, different arithmetic — and a visible difference cannot quietly become the same road walked twice. What the flow page did for order and the check page did for verdicts, the method table does for witnesses: it puts them in a room where they can be seen to disagree.",
          where: "Stock-takes and counts; pay evenings (rule against sheet); bill days (sums against anchors); any answer important enough to want two witnesses.",
          connects: "Chapter 1's second-method road (the ancestor: one road back, walked differently); the check page's spine (verdicts, ledger, deck, box — and now the table, fifth); Module 2's strategy zoo (the roads themselves: the strategies this book has been building since the beginning).",
          how: "Draw the stock-take's table on the problem book's next spread: QUESTION at the top; three rows — COUNT (add crate by crate), RULE (multiply by the tested card), BREAK-APART (six twenties, six fours); answers in the last column, all three reading 144; and the compare sentence at the foot: 'three shapes, one answer — the count is twice-earned, and the shelf may be told.'",
        },
        {
          term: "Twice-earned — agreement is a check by construction",
          what: "TWICE-EARNED is the method table's first product: when two roads of genuinely different shapes arrive at the same answer, the answer carries two independent witnesses — and its check is built into how it was made, not bolted on afterwards. A single road's answer needs a road back (Chapter 1); a twice-earned answer brought its own. The stock-take's 144 walked in from counting, from the rule and from breaking apart: three arrivals, one number, and no bolted-on checking left to do.",
          why: "Because the strongest check is the one the answer cannot leave home without. The reverse road is strong but voluntary — run it or skip it, the answer ships either way; the second road inside a method table is STRUCTURAL — the answer is not considered finished until the table's rows agree, the way a hand-off is not finished until its marker is written. Engineering's deepest version is exactly this: the test computes the expectation, the code computes the answer, and neither may ship without the other's agreement.",
          where: "Every twice-earned answer: counts, pays, bills, loads — and every test suite in Dee's world.",
          connects: "Chapter 1's independence rule (the witnesses must not have travelled together — next concept); the done marker (Module 4 — receipts, but the twice-earned answer carries its receipt at birth); Chapter 6's because-chain (the explanation is the third and deepest form of owning an answer).",
          how: "Earn the festival buns twice, on purpose: ROAD ONE — count the trays: 12, 24, 36, 48, 60, 72, 84, 96: eight trays said by counting. ROAD TWO — the rule: 96 ÷ 12 = 8 trays. Two shapes, two roads, one answer — the tray count is twice-earned, and the shelf-teller has two witnesses that eight is eight.",
        },
        {
          term: "Choosing the second road — witnesses who did not travel together",
          what: "The table's honesty is in the CHOOSING: the second road must not share the first road's shape, source or weakness. If the first road multiplied by the card's rule, the second road should count the world, or read a different post, or break the numbers apart differently — because two roads that share a source agree by inheritance, not by witness, which is Chapter 1's stacked-check trap wearing a table's coat. A rule-road and a card-road that both read the same stale card will agree perfectly and prove nothing about the world.",
          why: "Because agreement is only worth what the roads' differences did not share. The counting road reads the crates themselves; the rule road reads the pattern deck's stamped card; the break-apart road reads arithmetic alone — three sources, three shapes. When all three say 144, the answer has witnesses from three different worlds, and only a world-wide conspiracy could make all three wrong together — which is what 'twice-earned' honestly means.",
          where: "Every method table's design meeting: which roads, which sources, which shapes — chosen BEFORE the answers are known, so the choosing cannot be steered by a favourite result.",
          connects: "Stacked checks (Chapter 1 — the failure this concept exists to prevent); the disagreement protocol (Lesson 2 — when differently-sourced roads disagree, the disagreement is precisely about the world, which is what makes it information); freshness (Lesson 3 — sources have ages, and ages are differences too).",
          how: "Test a bad second road: the stock-take's rule says 6 × 24 = 144; a 'second road' of 12 × 12 = 144 — is that a witness? It shares the rule's faith in twenty-fours and the deck's testing; it is arithmetic in a different order, not a different witness. The honest second road counts crates — 24, 48, 72, 96, 120, 144 — because the count reads the WORLD, and the world is the only witness the rule cannot bully.",
        },
        {
          term: "The road shapes — count, rule, break-apart, draw",
          what: "The four road SHAPES the book has been building all along: COUNT IT (walk the world one unit at a time — crates, stops, coins: slow, blind to nothing); RULE IT (apply a tested pattern card — fast, blind to a changed world); BREAK IT APART (rebuild the number from easy pieces — 6 × 24 as 120 + 24: quick, blind to inputs, since it shares the question's numbers); DRAW IT (Module 2's diagrams — tables, bars, a sketch of trays on a rack: visual, blind to what the picture leaves out). Each shape catches what the others are blind to — that is the whole architecture of a strong table.",
          why: "Because the shapes' blindnesses are the chapter's real subject: the rule is blind to a moved world (the short-packed crate), the count is blind to nothing but its own tiredness, the break-apart is blind to wrong inputs (it multiplies whatever it is given), and the drawing is blind to whatever the drawer did not think to draw. A table with four shapes has four different blindnesses — and an answer that survives all four has survived every way the chapter knows to be wrong.",
          where: "Every problem the market runs; the strategies of Module 2, now standing in rows instead of scattered across chapters.",
          connects: "Module 2's strategy zoo (the roads' birthplace: step-by-step, working backwards, tables, diagrams, estimation — the shapes this chapter compares); Module 3's pattern deck (the rule roads' licenses); Module 4's step counter (the cost axis that Lesson 3 reads these rows against).",
          how: "Run all four shapes on one question — the festival tray load: 'how much do 8 trays weigh at 4 kilograms each?' COUNT: 4, 8, 12... 28, 30, 32 — eight walks of four: 32 kilograms. RULE: 8 × 4 = 32. BREAK-APART: eight fours split as 16 + 16 = 32 — eight twos and eight twos, easy numbers all the way. DRAW: eight tray-boxes on a sketched rack, four kilograms written in each, the total stacked beside. Four shapes, one answer — and the load leaves with four witnesses and a drawn receipt.",
        },
      ],
      figure: {
        file: "ps_m5_ch5_fig1_table.png",
        caption: "Figure 5.13 — The method table, drawn: the question 'how many rolls came in the six crates?' at the top; three road-rows below — the COUNT road (24 + 24 + 24 + 24 + 24 + 24 = 144, drawn as a hand walking crate to crate), the RULE road (6 × 24 = 144, drawn as a stamped pattern card being applied), and the BREAK-APART road (6 × 20 = 120 and 6 × 4 = 24, so 120 + 24 = 144, drawn as the number split into easy pieces) — the answers column reading 144 three times, and the compare sentence at the foot: THREE SHAPES, ONE ANSWER — TWICE-EARNED; beside the table, drawn small, the ghost of the lesson's other night: Rosa's two roads — 3 × 16 = 48 on the note against 3 × 15 = 45 on the ticked sheet — with the freshness question standing where their verdict will go.",
        reading: [
          "Reading the picture: the three rows are deliberately drawn with three different VISUAL mechanics — walking, stamping, splitting — because the table's honesty is that the roads did not travel together: different shapes, different sources, different blindnesses.",
          "Read the answers column top to bottom and hear what agreement means: three arrivals from three worlds, and only a world-wide conspiracy could make all three wrong together.",
          "Read the small ghost-table on the right as the chapter's other half: the roads that did NOT agree — and notice its compare cell is empty, waiting for Lesson 2, because a disagreement is not yet a verdict: it is a hunt, and the hunt has a method.",
        ],
      },
      exercise: {
        title: "Exercise — Build the pay table honestly",
        task: "Rosa's ordinary Saturday: the route list reads 12 stops, the ticked sheet reads 12 ticks, and the pay rule says 3 coins per stop. Part one: build the method table with three roads of different shapes — the rule road, the counting road (count the coins stop by stop), and the break-apart road. Part two: write the compare sentence. Part three: design a BAD second road for the same question — one that agrees with the rule road by inheritance — and say what the two roads would both miss.",
        hint: "Part one: the rule road reads the card; the counting road reads the sheet and the coins: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36; the break-apart road reads 12 × 3 as 10 × 3 = 30 and 2 × 3 = 6. Part two: three shapes, one answer. Part three: any road that reuses the same list the rule used, in a different arithmetic order.",
        solution: [
          "The table: QUESTION — Rosa's ordinary Saturday pay. ROAD ONE, RULE: the pay card, 12 stops at 3 coins: 3 × 12 = 36. ROAD TWO, COUNT: the ticked sheet read aloud, stop by stop, three coins a tick: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36 — thirty-six said by walking. ROAD THREE, BREAK-APART: twelve threes split into easy pieces: 10 × 3 = 30 and 2 × 3 = 6, so 30 + 6 = 36.",
          "The compare sentence: three shapes — card, sheet, arithmetic — one answer, 36 coins: twice-earned, and the envelope may be sealed. The rule road read the deck, the counting road read the world, the break-apart road read neither: three witnesses from three worlds.",
          "The bad second road: 'the rule road again, but as 3 × 12' and 'a second card, 12 × 3' — both read the same route list and the same pay rule; their agreement is inherited, not witnessed, and both would miss the same thing: a midday cancellation, a stale list, a moved world. The stack's signature: the two roads agree today for the same reason they will both be wrong together tomorrow — the table's honesty is not in the agreement but in the choosing.",
        ],
      },
    },
  ],

};
