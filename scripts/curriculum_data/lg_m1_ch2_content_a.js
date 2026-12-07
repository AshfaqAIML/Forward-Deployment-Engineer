// Course 4 (lg) — Module 1 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (the sentence-types sorted).
// Logic checks in scripts/lg_m1_math_check.py.

module.exports = {

  meta: {
    course: "Logic, Sets and Proof",
    courseId: "Course 4 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Foundations of Logic",
    chapter: "What Is a Statement?",
    coverTitle: "What Is a Statement?",
    coverMeta: [
      "Module 1 — Foundations of Logic · Chapter 2 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's sorting test — the statement, given its full chapter",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 4 · Logic, Sets and Proof — Module 1, Chapter 2: What is a statement? · FDE Academy",
    intro: {
      para: "Chapter 1 met the statement as the app's food; this chapter gives it its full anatomy. A STATEMENT is a sentence that is definitely TRUE or definitely FALSE — and the market's week supplies every contrast: questions ('how many crates?'), commands ('open the till!'), opinions ('the buns are the best'), exclamations ('what a queue!') — all sentences, none of them logic's material. The chapter sorts them all with the check-test, and then meets the strangest citizen: the OPEN SENTENCE ('the crate holds x rolls') — a statement-shape with a hole, true or false only once the hole is filled.",
      para2: "Dee's StallLine makes the sorting automatic: the app's conditions accept ONLY checkable sentences — a question or an opinion pasted into a rule breaks the build, and Dee's error message teaches the boundary better than any lecture: 'expected a statement, got a question'. Ben collects the market's sentences all week and finds the working world runs on statements — the price cards, the receipts, the counts — while the human warmth (the greetings, the praise) lives happily outside.",
      para3: "Three lessons carry the chapter. Lesson 1 sorts the sentence-types (statements, questions, commands, opinions, exclamations — the check-test deciding each). Lesson 2 defines the statement precisely (true or false, never both, never neither — and why that discipline buys everything). Lesson 3 meets the open sentences (the holes and their fills: 'x > 3' waiting for x) — the bridge to Course 3's letters and Module 2's variables.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the material — statement, open sentence, sentence-types, the check-test — is the sorting-language of the whole course.",
    workedIntro: "The worked examples run the sorting at full depth: the market's week sorted type by type; the three-way discipline (never both, never neither) tested on the tricky cases; and an open sentence given its fill — the hole closed, the value taken.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Define a statement: a sentence definitely TRUE or definitely FALSE — never both, never neither.",
    "Apply the check-test: 'could I, in principle, check this?' — the sorting tool of the whole course.",
    "Sort the five sentence-types: statements, questions, commands, opinions, exclamations.",
    "Explain why questions and commands have no truth value: they ask and direct, they do not claim.",
    "Explain why opinions fail: taste has no doorstep — no check settles 'the buns are the best'.",
    "Spot the disguised statement: 'I think the crate came' is a statement about the crate (the claim is checkable).",
    "Recognise an open sentence: 'the crate holds x rolls' — a hole waiting for a fill.",
    "Close an open sentence: substitute the fill ('x = 24' → 'the crate holds 24 rolls' — a statement now).",
    "State the three-way discipline: every statement takes exactly one value — TRUE or FALSE, never both, never neither.",
    "Collect the working world's statements: the price cards, the receipts, the counts — logic's real diet.",
  ],

  familiar: {
    paras: [
      "The sorting floor, opened. Dee's first build task for Ben is not code — it is SORTING: 'StallLine's rules need statements. So before you write one rule, sort the stall's week.' The pile on the counter: 'how many crates came?' (Ben's question to the driver); 'open the till' (Amara's morning command); 'the crate has arrived' (the delivery slip); 'the buns are the best in the market' (Amara's boast to the queue — twice hourly); 'what a queue!' (the Tuesday exclamation). Five sentences, five types. The check-test does the sorting: could I check it? The slip — yes: statement. The question — it asks, it does not claim. The command — it directs, it does not claim. The boast — no tray can settle taste. The exclamation — feeling, not claim. Four refusals, one pass: the pile shrinks to the app's diet.",
      "The disguised statement ambushes the sorting. Ben brings a tricky one: 'I think the crate came early.' Is that an opinion ('I think' — like 'I like')? Dee reads it twice: 'No — strip the cushion: the CLAIM inside is checkable. Did the crate come early? The doorstep time says. It is a statement wearing a soft jacket.' The contrast follows immediately: 'I like the crate's timing' — no check (taste); 'I think the crate came early' — a check exists (the timestamp). The cushion-words ('I think', 'probably', 'maybe') change the SPEAKER's confidence, not the CLAIM's checkability. The sorting floor grows subtler: statements hide inside soft jackets.",
      "And the strangest citizen arrives by app-bug. Dee's draft rule reads: 'if the crate holds x rolls, show x on the card' — and the error console blinks: 'x is not defined'. Ben stares: 'the crate holds x rolls' — is that true or false? Dee grins: 'Neither — YET. It is an OPEN SENTENCE: a statement-shape with a hole. Fill the hole (x = 24) and it becomes a statement — true or false like any other. The hole is the letter's ghost from Course 3: your c, wearing logic's clothes.' The open sentence is the bridge between the courses: Course 3's variables, now feeding truth values.",
    ],
    transition: "We begin with the sorting: the five sentence-types, and the test that decides each.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The sorting floor: five sentence-types",
      paras: [
        "This lesson sorts the stall's week. The check-test ('could I check it?') decides every sentence's type: statements pass; questions, commands, opinions and exclamations refuse — each for its own reason. The disguised statement (the soft jacket) is unmasked, and the working world's diet is collected.",
      ],
      concepts: [
        {
          term: "The check-test — the sorting tool of the course",
          what: "The CHECK-TEST is the course's first sorting tool, applied to any sentence: 'could I, in principle, check this — find an answer the world holds?' The test's outcomes: YES (a statement — the doorstep, the calendar, the counter can settle it); NO-BECAUSE-ASKING (a question — it requests an answer, it does not claim one); NO-BECAUSE-DIRECTING (a command — it requests action); NO-BECAUSE-TASTE (an opinion — no check settles preference); NO-BECAUSE-FEELING (an exclamation — it vents, it does not claim). One question, five outcomes: the sentence-types fall out of the test.",
          why: "Because the check-test is the boundary between logic and everything else — and it must be INSTINCTIVE before Module 2 builds on it: a join ('AND') of a question and a statement is nonsense ('the crate has arrived AND what time is it?' — the rule cannot even run). The test's five outcomes also give the learner a refusal-vocabulary: not just 'no' but WHY no — which matters when the sorting gets subtle (the soft jackets of the disguised statements).",
          where: "Every conversation's sentences; every rule's conditions; the course's every chapter.",
          connects: "Chapter 1's statement (the test, materialised); the five types (this lesson's residents); the open sentences (Lesson 3: the test's edge case).",
          how: "Run the test on five stall-sentences, outcome named: 'the crate has arrived' (YES — the doorstep: statement); 'how many crates?' (NO — asking); 'open the till' (NO — directing); 'the buns are the best' (NO — taste); 'what a queue!' (NO — feeling). One pass, four refusals: the floor, working.",
        },
        {
          term: "The five types — and why four refuse",
          what: "The sentence-types, each with its refusal-reason: STATEMENTS claim and can be checked ('the crate has arrived' — the slip). QUESTIONS ask ('how many crates?' — they request an answer; until answered they claim nothing). COMMANDS direct ('open the till!' — they request action; the world's state is beside the point). OPINIONS taste ('the buns are the best' — preference has no doorstep). EXCLAMATIONS vent ('what a queue!' — feeling shaped as a sentence). The four refusals share one root: none of them CLAIMS anything checkable — and a truth value can only live on a claim.",
          why: "Because the refusal-reasons prevent the beginner's blanket error ('non-statements are useless'): each type does its own job brilliantly — questions gather material, commands move the world, opinions build community, exclamations carry joy — they are simply not TRUTH-BEARERS. The course does not rank the types; it SELECTS: logic's rules need claims, so claims (statements) enter and the rest stay human. The dignity of the refused is part of the discipline.",
          where: "Every conversation; the market's mixed traffic (the greeting, the order, the boast, the count); the app's input-validation (Dee's error messages).",
          connects: "The check-test (the sorter); the statement (the only claim-bearer); the working world's diet (the collection).",
          how: "Give each refusal its job-description: the question ('how many crates?' — it GATHERS the very fact the statement will claim); the command ('open the till' — it CHANGES the fact the statement reports); the opinion and exclamation — the market's warmth. Four refusals, each dignified: the floor is a sorting, not a ranking.",
        },
        {
          term: "The disguised statement — the soft jacket unmasked",
          what: "Statements hide inside cushion-words: 'I think the crate came early', 'probably the till is open', 'maybe the queue passed five'. The unmasking rule: strip the cushion, test the CLAIM — 'the crate came early' (checkable: the timestamp), 'the till is open' (checkable: the counter), 'the queue passed five' (checkable: count it). The cushion ('I think', 'probably', 'maybe') reports the SPEAKER's confidence — a fact about the speaker, not about the claim — and the claim inside keeps its truth value regardless. The contrast that seals it: 'I like the crate's timing' (taste — no claim inside) vs 'I think the crate came early' (a checkable claim, cushioned).",
          why: "Because the soft jackets are where sorting errors cluster: the beginner sees 'I think' (like 'I like') and refuses a genuine statement — or worse, accepts a cushioned opinion as checkable. The strip-and-test rule makes the sorting robust: the CLAIM's checkability decides, not the speaker's comfort. And the rule matters downstream: Module 4's conditionals and quantifiers arrive heavily cushioned in natural language ('if you think...'), and the learner who can strip cushions reads them clean.",
          where: "Every hedged sentence of the working world ('probably shipped', 'I think it's deployed'); the app's logs (the claim, no cushion); Module 4's natural-language conditionals.",
          connects: "The check-test (the claim, tested); the three beats (Chapter 1: the cushioned premises stripped); Module 4's conditionals (the jackets, thickening).",
          how: "Unmask three jackets: 'I think the crate came early' → strip → 'the crate came early' — statement (the timestamp). 'Probably the till is open' → strip → 'the till is open' — statement (the counter). 'I like the crate's timing' → strip → 'I like...' — taste remains: not a statement. Two passes, one refusal: the jackets, seen through.",
        },
        {
          term: "The working world's diet — where the statements live",
          what: "The collection exercise: where do real statements live? The market's answer: the PAPER (receipts, delivery slips, the calendar — 'the crate arrived 8:14'; 'this card entitles the bearer to one free bun'), the COUNTS (stock tallies, queue counts — 'the queue is eleven'), the APP (StallLine's conditions and statuses — 'orders accepted: TRUE'), and the RECORDS (the ledger, the log). The diet's shape: the working world's TRUTH-BEARING traffic is mostly written and counted — because writing and counting are how the world checks. The human traffic (greetings, praise, banter) is real and warm — and lives entirely outside.",
          why: "Because the diet shows the learner where to hunt for practice material: not in chat, but in paper and counters — and it dignifies the receipts and slates as logic's natural habitat. It also previews the professional habit: the analyst's dashboards, the engineer's logs, the doctor's charts — the working world's statements are RECORDED precisely so they can be checked. The learner who collects from records collects checkable material by default.",
          where: "Every receipt and log-line of the working world; the app's conditions; the course's exercises (the records, mined).",
          connects: "The check-test (the diet's filter); the three beats (the premises, sourced); the notebook (Chapter 1: the collection, personal).",
          how: "Hunt one day's statements in the records: three from the paper ('the crate arrived 8:14' — TRUE, the slip), two from the counts ('the queue is eleven' — TRUE, counted), one from the app ('orders accepted: TRUE'). Six statements, all sourced from records: the diet, collected.",
        },
      ],
      figure: {
        file: "lg_m1_ch2_fig1_sort.png",
        caption: "Figure 1.2 — The sorting floor: the check-test's five outcomes ('the crate has arrived' — YES: statement; 'how many crates?' — asking; 'open the till!' — directing; 'the buns are the best' — taste; 'what a queue!' — feeling); the soft jackets unmasked ('I think the crate came early' → the claim inside: checkable); and the working world's diet (the paper, the counts, the app — where the statements live).",
        reading: [
          "Reading the picture: the left panel is the floor — five market-sentences on counters, the check-test applied to each, four refused with their reasons (asking · directing · taste · feeling) and one passing (the slip in hand).",
          "Read the centre panel as the unmasking: the soft jacket drawn ('I think the crate came early'), the cushion stripped off, and the claim inside tested ('the crate came early' — the timestamp: statement), beside the contrast ('I like the crate's timing' — taste remains: refused).",
          "Use the right panel as the diet: three shelves — THE PAPER (slips, receipts, calendar), THE COUNTS (tallies, queue counts), THE APP (conditions, statuses) — each shelf stocked with statements, and the caption beneath: 'the working world's truth-bearing traffic is written and counted.'",
        ],
      },
      exercise: {
        title: "Exercise — The floor, the jackets, the diet",
        task: "Part one: run the check-test on five sentences from your own morning (one of each type, ideally). Part two: unmask two soft jackets from your week ('I think...', 'probably...') — strip, test the claim, value it. Part three: collect four statements from your records (paper, counts, or app) — sourced, valued, checks noted.",
        hint: "Part one: e.g., 'the kettle is on' (statement); 'is the door locked?' (question); 'water the plant' (command); 'the plant looks great' (opinion); 'what a mess!' (exclamation). Part two: 'I think the parcel came' → 'the parcel came' (statement: the doorstep); 'probably the bus is late' → 'the bus is late' (statement: the timetable). Part three: e.g., the receipt ('paid £3.50'), the calendar ('the 4th'), the app ('SENT: TRUE').",
        solution: [
          "The floor (my morning): 'the kettle is on' — YES: statement (the light); 'is the door locked?' — NO: asking; 'water the plant' — NO: directing; 'the plant looks great' — NO: taste; 'what a mess!' — NO: feeling. One statement, four dignified refusals — the test's five outcomes, all met.",
          "The jackets: 'I think the parcel came' → strip the cushion → 'the parcel came' — checkable (the doorstep): statement, TRUE. 'Probably the bus is late' → strip → 'the bus is late' — checkable (the timetable): statement, TRUE. The cushions reported my confidence; the claims kept their values — the jackets, seen through both times.",
          "The diet (my records): 'paid £3.50' — TRUE (the receipt, in hand); 'today is the 4th' — TRUE (the calendar); 'SENT: TRUE' — TRUE (the app's line); 'the parcel weighed 2 kg' — TRUE (the label). Four statements, all sourced from records — the working world's diet, exactly as Dee promised: written and counted.",
        ],
      },
    },
  ],

};
