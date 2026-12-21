// Course 5 (ps) — Module 5 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (the check: a second road to the same answer).
// Arithmetic verified in scripts/ps_m5_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Checking and Improving Solutions",
    chapter: "Checking Mathematical Answers",
    coverTitle: "Checking Mathematical Answers",
    coverMeta: [
      "Module 5 — Checking and Improving Solutions · Chapter 1 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 4's diploma — the honest inspector waits at the bridge",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 5, Chapter 1: Checking Mathematical Answers · FDE Academy",
    intro: {
      para: "Module 4 ended at a diploma and a bridge. The flow page was complete — boxes, ties, branches, gates, walls, counter — recited in one breath, and the last line pointed across the bridge to a figure waiting on the far side: the honest inspector, asking one question of every page ever drawn: 'who checked, and what would catch it if the page were wrong?' Module 5 answers that question. This module is about checking, correcting, improving: turning an answer into a checked answer, a mistake into a named and fixed mistake, a solution into one you can explain to a stranger. The solver's work made the answer exist; the inspector's work makes it TRUE.",
      para2: "The module opens the morning after the diploma, on the market's first festival Saturday. The stock card has been rewritten for the crowd — 144 rolls where ordinary Saturdays have 120 — and Ben, running warm from six modules of good mornings, orders the crates from memory: 'Saturday is five crates, same as always.' The flow page ticks every box. The van arrives at seven with five crates. And five crates carry 5 × 24 = 120 rolls — twenty-four short of the card's 144. The page did exactly what it promised and still handed the shelf a wrong number, because the page checks the WORK — did each step run? — and nobody checked the NUMBERS inside the work. Amara's end-count catches it at quarter past eight, Mr. Osei's boy runs one extra crate, and the festival opens on time — this once. The question that opens the module is the one the near-miss asks: what would have caught it at six o'clock, before the van was loaded?",
      para3: "Three lessons carry the chapter. Lesson 1 defines checking itself — a second road to the same answer, walked differently, ending in a written verdict — and the independence rule that separates real checks from copies. Lesson 2 builds the four roads back: reverse the operation, take a second method, run the sense check, read the anchor. Lesson 3 opens the module's running artefact — the CHECK PAGE, the problem book's third page, where claims get roads and verdicts, and where the honest inspector lives from now on.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the whole module — the check, the road back, and the check page — because an answer this module can trust is an answer that walked a road it did not build.",
    workedIntro: "The worked examples run the festival morning honestly: the order checked by all four roads; Rosa's change checked on the hop; and the perfect answer to the wrong question — the specimen that shows why choosing the right road matters more than walking one.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a check is: a second road to the same answer, walked differently — and say why a redo is not a check.",
    "Run the independence rule: a check must be able to fail — it must not share the original's moves, numbers or sources.",
    "Give a written verdict: 'passed' or 'failed' with the road's arithmetic beside it — never 'it feels right'.",
    "Walk Road 1, the reverse check: undo the operation and return to the start — 144 ÷ 24 = 6 checked by 6 × 24 = 144.",
    "Walk Road 2, the second method: count up 37 → 40 → 100 for 3 + 60 = 63, and arrive where 100 − 37 = 63 arrived.",
    "Walk Road 3, the sense check: units first (crates are not rolls, kilograms are not coins), then size (120 < 144 fails the fence).",
    "Walk Road 4, the anchor check: read a known true number nearby — festival is bigger than ordinary, so more than 5 crates.",
    "Open the check page: claim, road, verdict — the problem book's third page, beside the parts page and the flow page.",
    "Write the check line under any answer: claim, road and verdict in one line, the habit for ordinary mornings.",
    "Ask the inspector's four questions: is the question right, is the arithmetic right, is the size right, would I sign it?",
    "Choose the road that fits the mistake: the reverse road checks arithmetic; only the anchor road catches the wrong question.",
  ],

  familiar: {
    paras: [
      "Sunday evening, after the festival crowds have gone home happy and unaware, Amara turns Ben's problem book to the flow page and looks at it for a long time. 'Run the morning back for me,' she says. Ben walks it proudly: the rail was drawn, the boxes ticked, the hand-offs named — count the need, order the crates, load the van, shelve the rolls — every box marked done, every marker a receipt. 'Perfect page,' says Amara, 'and twenty-four rolls short.' Because the count box's receipt read the card's 144, but Ben's mouth said 'five crates, the usual' — the page was never wrong; the NUMBER inside his head was. The checks on the page proved the steps RAN. No check anywhere proved the numbers were TRUE.",
      "'So what catches a wrong number?' Ben asks — and that is the question this whole module answers. Amara flips to the facing page and writes the festival card's line at the top: 144 rolls. Under it she writes Ben's order: 5 crates. Then one sentence, the inspector's sentence: 'who checked, and what would catch it if it were wrong?' For 144 rolls at 24 rolls a crate, the crate count is 144 ÷ 24 = 6 — and five is not six. One division, said aloud at six o'clock, would have caught the whole morning: that is a CHECK. Not a feeling of rightness — a second road, walked differently, that arrives at the truth even when the first road was built on memory and comfort.",
      "Dee, in for her Sunday coffee, hears the story and laughs the laugh of someone who has lived it. 'Our whole industry runs on this,' she says. 'We have a name for the moment you wrote — the moment nobody asked what would catch it. We call it finding out in production. The fix is never “be smarter”. Smart people make exactly your mistake, every day, with excellent feelings about it. The fix is a second road that doesn't care how smart you are.' Tonight the problem book grows its third page — the parts page maps, the flow page runs, and the CHECK PAGE watches — and the honest inspector stops being a stranger at the bridge and becomes a hat Ben wears before every number leaves his mouth.",
    ],
    transition: "We begin where every checked answer begins: with what a check is, and the rule that keeps it honest.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — What checking is: the answer is a claim",
      paras: [
        "This lesson names the move that catches wrong numbers before they cost anything: the check. What a check is, why a redo is not a check, and the independence rule that gives checking its power. The festival order is the specimen the whole module keeps returning to.",
      ],
      concepts: [
        {
          term: "The check — a second road to the same answer",
          what: "A CHECK is a second road to the same answer, walked differently from the first. The first road was 144 ÷ 24 = 6, said from the crate rule. A check is 6 × 24 = 144 — walking back to the start by a different operation, or counting the rolls crate by crate to arrive at 144 again, or asking the anchor question 'is festival bigger than ordinary?' The answer itself does not change; what changes is HOW MANY INDEPENDENT ROADS have arrived at it. One road is a CLAIM. Two roads that agree is a CHECKED claim.",
          why: "Because a single road carries every weakness of the person who walked it: the same tired eyes, the same trusted memory, the same misread card. The festival morning failed with a perfect page because it had one road — Ben's — and that road's wrong number flowed into every box unchecked. A second road walked by different moves does not inherit the first road's mistakes; that is the entire value of checking, and it is why Module 4's diploma ended by handing the solver an inspector's hat instead of a crown.",
          where: "Every answer the market produces: crate counts, change, takings, Rosa's pay, load weights, order bills.",
          connects: "The independence rule (this lesson — what makes a second road a real check); the four roads back (Lesson 2 — the standard roads); the check page (Lesson 3 — where verdicts live).",
          how: "Check the festival order: FIRST ROAD — the rule says 144 ÷ 24 = 6 crates. SECOND ROAD — undo it: 6 × 24 = 144, back at the card's number. Both roads arrive at six crates and agree: the claim 'six crates' is now a checked claim, and at six o'clock the wrong mouth-number 'five' never survives contact with it.",
        },
        {
          term: "Redo versus check — the same road twice is not a road back",
          what: "A REDO repeats the original work: same numbers, same order, same moves — the sum re-added as written, the division re-run on the same two numbers. A redo has a use: it catches slips of the hand, where the road was right and the feet stumbled. But a redo cannot catch a wrong INPUT or a wrong METHOD, because it starts from the same place and walks the same way — it inherits every mistake except the careless one. A CHECK starts differently on purpose: different operation, different order, different source, different road.",
          why: "Because most wrong answers are not slips — they are honest walks down wrong roads, and the walker walks them again the same way every time. Ben re-ran 'Saturday is five crates' in his head all morning and it felt righter each time; the redo of a memory strengthens the memory. The market's proverb says it: you cannot proofread your own handwriting with the same tired eyes — you need a different pair, or at least a different direction through the page.",
          where: "Re-adding a sum as written (redo); re-adding it from the bottom up (closer to a check — different order); asking Rosa to read the note aloud while you follow (a real check — different person, different road).",
          connects: "The independence rule (the principle behind this lesson); the copy-check trap (Module 5 Chapter 3's trap deck — 'checked' answers that only repeated themselves); the reverse road (Lesson 2 — the cheapest honest check there is).",
          how: "See the difference on the takings line 63 + 96 + 72: REDO — re-add top to bottom as written, same order: catches only a hand-slip. CHECK — add bottom to top, 72 + 96 + 63, different order: catches order-habit too. STRONGER CHECK — ask what the drawer physically holds, a different SOURCE: the drawer is the world itself, and the world does not inherit your arithmetic.",
        },
        {
          term: "The independence rule — a check must be able to fail",
          what: "THE INDEPENDENCE RULE: a check must be able to FAIL. It must not share the original's sources, its moves, or its maker's assumptions — because whatever it shares, it cannot catch. A check that repeats the same numbers in the same order cannot catch a wrong number; a check that re-reads the same misread card cannot catch the misread; a check by the same tired brain at the same hour cannot catch the tiredness. The strength of a check is exactly the strength of what it does NOT share with the answer it checks.",
          why: "Because this rule is what separates real checking from checking-shaped comfort. The reason 'it feels right' checks nothing is that a feeling shares everything with the answer — same brain, same moment, same wish. The reason 6 × 24 = 144 checks the division is that the multiplication genuinely could have said something else — the road back could have landed on 120 or 168 — and the fact that it lands on the card's 144 is real information, earned, not assumed.",
          where: "Every check ever walked, in mathematics and out of it: Rosa reading the note, the drawer's counted coins, the shelf's end-count, Mr. Osei's read-back, Dee's second engineer.",
          connects: "Stacked checks (Lesson 3 — when two checks share a weakness); the trap deck (Chapter 3 — the feels-right check is the first named trap); the honest test (Module 3 — rules earned trust the same way: by being able to fail).",
          how: "Test the festival roads for independence: the reverse road 6 × 24 = 144 shares the two numbers with the original — strong against slips, blind against a wrong card. The anchor road 'festival needs more than ordinary Saturdays' shares nothing with the division — it catches the wrong card, but says nothing about arithmetic. The two roads TOGETHER cover each other's blind spots, and that pairing is the standard outfit of a well-checked answer.",
        },
        {
          term: "The verdict — checked answers end in a written word",
          what: "Every check ends in a VERDICT: a written 'passed' or 'failed', with the road's arithmetic beside it. '144 ÷ 24 = 6 — passed, undone by 6 × 24 = 144.' The verdict is written, not felt, and it is written even when — especially when — it fails: '5 crates ordered against card 144 — FAILED, 5 × 24 = 120 and 120 < 144.' A failed verdict is not a defeat; it is the check doing its job BEFORE the world did it for you at quarter past eight.",
          why: "Because an unwritten verdict decays into the feels-right check — five minutes later you remember checking, then you remember it passing, and soon the memory of a check replaces the check. Module 4's done markers existed for exactly this reason: a marker says the check RAN. The verdict line is the done marker's inspector-side twin — receipts for the checking itself, kept beside the answers they protect.",
          where: "The check page and its one-line form, the check line; Rosa's delivery notes; the bank slip; every code review that ends in an actual word: approved, or changes requested.",
          connects: "The done marker (Module 4 — the receipt for work; the verdict is the receipt for truth); the signature rule (Lesson 3 — the verdict you would sign); the error ledger (Chapter 2 — where failed verdicts go to be named and fixed).",
          how: "Write the festival verdict honestly: 'CLAIM — 5 crates for festival Saturday. ROAD — card says 144; crates carry 5 × 24 = 120. VERDICT — FAILED: 120 < 144, short by 144 − 120 = 24 rolls. FIX — 6 − 5 = 1 extra crate, ordered before six.' Five lines, written at six o'clock, and the morning never wobbles.",
        },
      ],
      figure: {
        file: "ps_m5_ch1_fig1_fourroads.png",
        caption: "Figure 5.1 — The four roads back: the answer '144 ÷ 24 = 6 crates' sits at the centre as a claim, and four roads lead to it from four directions — the REVERSE road (undo it: 6 × 24 = 144, back at the card's number), the SECOND-METHOD road (break it apart: 6 × 20 = 120 and 6 × 4 = 24, so 120 + 24 = 144), the SENSE road (5 crates carry only 120 and 120 < 144 — too few; 6 sit inside the fence), and the ANCHOR road (ordinary Saturdays need 120 rolls in 5 crates; festival is bigger than ordinary, so more than 5). Around the rim, the inspector's question: a claim one road reaches is a claim; a claim two roads agree on is checked.",
        reading: [
          "Reading the picture: the centre is deliberately drawn as a QUESTION MARK wearing a crown — the answer is a claim until roads reach it, no matter how good it felt on the way out of your mouth.",
          "Follow each road inward and note what it does NOT share with the others: the reverse road shares the numbers but not the moves; the sense and anchor roads share neither — that non-sharing is the independence rule, drawn.",
          "Use the rim sentence as the morning's liturgy: walk at least one road that could fail, write the verdict beside the claim, and only then let the number leave the page and touch the world.",
        ],
      },
      exercise: {
        title: "Exercise — Check the tray order three ways",
        task: "The festival stall must show 96 buns; trays hold 12 buns each. Rosa says the answer is 7 trays. Part one: check her claim on the reverse road. Part two: check it on the sense road, using the fence 'each tray past the need carries 12 buns of spare'. Part three: say which road would catch the mistake 'Rosa read the old fair card, which said 84 buns', and why the other roads would not.",
        hint: "Part one: undo the division — 7 × 12 = 84, and ask whether 84 is the card's number. Part two: 8 trays carry 8 × 12 = 96 exactly; compare 84 with 96. Part three: which road reads the world's numbers, and which roads only repeat the claim's own?",
        solution: [
          "The reverse road: 7 × 12 = 84 — and the festival card says 96, not 84. The road back landed short of the card's number: the claim FAILED, caught in one multiplication. The honest answer is 96 ÷ 12 = 8 trays, which undoes cleanly: 8 × 12 = 96, back at the card.",
          "The sense road: the fence says 96 buns needs at least 96 ÷ 12 trays even if every tray runs full — and 7 trays carry only 84. Any crate or tray count below the need fails the fence before any arithmetic is checked: 84 < 96, too few, refused.",
          "The road that catches the old-card mistake is the ANCHOR road — it asks where the 96 came from and reads the festival card fresh, catching Rosa's stale 84 at the source. The reverse and second-method roads would both pass the wrong claim honestly: 7 × 12 = 84 undoes '84 buns needed' perfectly, which is exactly the point — a wrong question, checked rightly, still returns TRUE. Roads back must run all the way down to the inputs, or they check the arithmetic and bless the mistake.",
        ],
      },
    },
  ],

};
