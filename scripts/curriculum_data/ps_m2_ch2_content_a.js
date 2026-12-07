// Course 5 (ps) — Module 2 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (the step chain: links, names, write-before-run).
// Arithmetic verified in scripts/ps_m2_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Problem-Solving Strategies",
    chapter: "Solving Problems Step by Step",
    coverTitle: "Solving Problems Step by Step",
    coverMeta: [
      "Module 2 — Basic Problem-Solving Strategies · Chapter 2 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: the operation chain from Chapter 1 — grown into a whole strategy",
      "Date: 6 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 2, Chapter 2: Solving Problems Step by Step · FDE Academy",
    intro: {
      para: "Chapter 1 chose the job; this chapter builds the road. SOLVING STEP BY STEP is the second strategy on the shelf: the long problems of the working world — deliveries, restocks, invoices, schedules — are not one operation but a CHAIN of them, and the strategy is the chain's discipline: one step, one job, one named output; the chain written before it is run; every link checked before the next one stands on it. Rosa's Saturday restock round is the chapter's spine: three legs to ride, three stops to serve, one deadline — the 11:00 ice delivery — and the only way through is a chain.",
      para2: "The stall supplies the stakes. Rosa leaves the depot at 9:30. Her round: depot to stall 2.4 km, stall to bakery 1.8 km, bakery to depot 3.1 km, riding at 12 km an hour — and the round is only half the chain, because the stops eat time too: fifteen minutes loading at the depot, ten unloading at the stall, twenty collecting at the bakery. 'Will I be back before the ice van at 11:00?' is a question no single operation answers. It takes a chain — legs joined, turned into minutes, stops added, total set against a deadline — and every link of it is Chapter 1's craft, run in order.",
      para3: "Three lessons carry the chapter. Lesson 1 builds the chain itself: steps as links, named outputs as the links' joints, and the write-before-run rule. Lesson 2 runs Rosa's whole round — the mixed chain, where different jobs take different links; the running total, where mistakes are caught at their own link; and the order question, which step feeds which. Lesson 3 hunts the chain breaks — the skipped step, the wrong order — and closes with the chain run backwards, which is Chapter 3's strategy arriving as a check.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The load-bearing pair is step and chain: a step is one job with one named output, and a chain is steps joined by those outputs — everything else in the chapter is either the chain's discipline or its failure modes.",
    workedIntro: "The worked examples run Rosa's Saturday: the whole round chained, timed and set against the 11:00 deadline; the bank-bag chain that splits the day's takings into full bags and a loose remainder; and the latest-departure question, where the chain is run from the deadline backwards and Chapter 3 shows up eight minutes early. Each example ends with its totals checked, the habit the whole course runs on.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a step is: ONE job, with ONE named output — never two jobs wearing one link.",
    "Say what a chain is: steps joined by their named outputs, each output the next step's input.",
    "Write the chain BEFORE running it: jobs and names first, arithmetic second.",
    "Run a mixed chain honestly: joins, repeats and shares taking different links of the same chain.",
    "Keep a running total: write the total after every step, so a mistake is caught at its own link.",
    "Answer the order question: which step feeds which, and what happens when the order is wrong.",
    "Time a chain whose steps are in different units: kilometres per leg, minutes per stop, one deadline.",
    "Set a finished chain against a deadline: total time, spare minutes, and what the slack can hold.",
    "Spot the two chain breaks — the skipped step and the wrong order — from their symptoms alone.",
    "Check a chain backwards: run it from the last output to the first given, undoing each job.",
    "Mount Tool 2 on the strategy shelf: the step chain — one job, one output, one link at a time.",
  ],

  familiar: {
    paras: [
      "Saturday morning, 9:25, and Rosa is checking her bike's basket with one eye on the clock. The depot's ice van comes at 11:00 — 'if your bike is not back in the yard by eleven, you miss the ice, and the stall opens warm on the hottest week of the month' — and her round has never been written down. She rides it by feel: out to the stall, over to the bakery, back to the depot. Today Amara asks the question that changes Rosa's Saturdays: 'You leave at 9:30. Say it in steps, and say the minutes.'",
      "Ben writes the chain on the order board while Rosa talks. Step 1: load the crates at the depot — 15 minutes. Step 2: ride depot to stall, 2.4 km at 12 km an hour — 12 minutes. Step 3: unload at the stall — 10 minutes. Step 4: ride stall to bakery, 1.8 km — 9 minutes. Step 5: collect at the bakery — 20 minutes. Step 6: ride bakery to depot, 3.1 km — 15.5 minutes, and here Rosa laughs: 'Fifteen and a HALF minutes?' 'The chain is honest,' Ben says, 'even when it is awkward.' The riding total sits beside the board: 15 + 12 + 10 + 9 + 20 + 15.5 = 81.5 minutes.",
      "The last step is not a ride: 9:30 plus 81.5 minutes is 10:52 — eight minutes before the ice van. Rosa reads the board twice and says the thing this chapter exists for: 'I have ridden that round for a year by feel, and I never once KNEW it was eight minutes. If the bakery is slow — twenty-five minutes instead of twenty — I still make it. If it is slow by ten MORE minutes, I miss the ice, and now I know THAT too.' The chain did not change the round; it changed what the round can promise. Dee, tuning StallLine at the corner table, does not even look up: 'That sentence is my whole job description.'",
    ],
    transition: "We begin with the chain's own anatomy: the link, the joint, and the rule that writes them before they run.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The step chain: links, joints, write-before-run",
      paras: [
        "This lesson builds the chain from its parts. A step is one job with one named output; the named outputs are the joints; and the chain is written before it is run — because a chain run from the head is a plan, and a chain run from memory is a guess.",
      ],
      concepts: [
        {
          term: "The step — one job, one named output",
          what: "A STEP is the chain's smallest honest unit: ONE job (join, remove, repeat, share — Chapter 1's blades) producing ONE named output with its unit. Rosa's link 2 is a step in the full sense: ride depot to stall — job: turn 2.4 km at 12 km/h into minutes — output: 12 minutes of riding. A step that does two jobs at once ('ride and load, call it 20') is not a big step; it is a broken one, because when its output is wrong, no one can say which half went wrong. One job, one output, one unit — the step's whole discipline.",
          why: "Because steps exist for checking, not for speed. A chain of honest steps can be audited link by link — 'is the stall leg really 1.8 km? is the bakery really 20 minutes?' — and a chain of double-steps cannot. The working world's chains fail at their fat steps: the schedule line that hides two activities, the invoice line that joins two deliveries. The beginner who writes one job per step is slow for a week and unbreakable for a career.",
          where: "Every schedule, recipe, delivery route and set of instructions; every ticket; every assembly line and morning routine.",
          connects: "Chapter 1's jobs (every step runs one); the named output (the step's joint to the next); the write-before-run rule (steps on paper before arithmetic).",
          how: "Split Rosa's fat step on purpose: 'get from depot to stall and drop the boxes, about half an hour' is a broken step — unfold it into ride depot to stall (output: 12 minutes of riding) and unload at the stall (output: 10 minutes of unloading). Two jobs, two steps, two names — and each can now be checked alone.",
        },
        {
          term: "The named outputs — the chain's joints",
          what: "NAMED OUTPUTS are what hold a chain together: each step's result, written as a named thing with its unit, becomes the next step's input. Ride minutes 12, unload minutes 10, total stop minutes 45 — every number in the chain is a THING, and the next step picks it up by name. Rosa's total chain reads as a story of things: loading 15 minutes → riding 36.5 minutes → stops wait, that is the running total's story — the chain's own story is the links: 12 minutes + 9 minutes + 15.5 minutes = 36.5 riding minutes; 15 + 10 + 20 = 45 stop minutes; 36.5 + 45 = 81.5 round minutes. The names are the joints: cut a chain anywhere and the cut lands BETWEEN named things, never inside one.",
          why: "Because unnamed chains cannot be handed over. Amara can read the order board in ten seconds because every number says what it is; a board of bare numbers — 15, 12, 10, 9, 20, 15.5, 81.5 — takes minutes to decode and still hides its slips. Module 1's page discipline and Chapter 1's chain discipline meet here: units on every fact, names on every output — the two habits are one habit, applied at two sizes.",
          where: "The order board at the stall; every receipt and delivery note; every engineer's calculation log and test plan.",
          connects: "Chapter 1's operation chain (tonight it grows long); Module 1's known line (units on facts); the running total (Lesson 2: the names being totalled as the chain runs).",
          how: "Write Rosa's three ride steps and read the joints aloud: depot-stall 12 minutes, stall-bakery 9 minutes, bakery-depot 15.5 minutes — riding total 36.5 minutes (join). Then the stops: loading 15, unloading 10, collecting 20 — stop total 45 minutes (join). Two named totals now exist to be joined: 36.5 + 45 = 81.5 round minutes. Every joint says its name.",
        },
        {
          term: "Write-before-run — the chain is a plan first",
          what: "WRITE-BEFORE-RUN is the chain's first rule: the steps, their jobs and their output names go on paper BEFORE any arithmetic runs. Ben's board held six steps and six blank output names while Rosa talked — the arithmetic filled the blanks afterwards, link by link. The rule exists because the chain's ORDER is a decision, and decisions made after the arithmetic has started are decisions made by momentum. A chain written first can be argued with — 'swap the bakery stop before the stall drop' is a sentence about a written chain — while a chain run from memory can only be lived with, whatever order it happened to take.",
          why: "Because it moves the strategy's real work to where the real work is: the ORDER of the jobs, not the running of them. Rosa's round has six steps and 720 different orders (Module 3 will count exactly how) — most of them legal, a few of them better, one of them the one she rides — and the only way to see an order is to have it written where it can be looked at. It is Module 1's plan line, grown to chapter size: plan the steps, then run them.",
          where: "Every route plan, project plan, study plan and recipe; the runbook before the incident; the sketch before the build.",
          connects: "Module 1's plan line (the chain IS the plan, grown up); the order question (Lesson 2: which written step goes where); Tool 2 (the shelf entry for all of this).",
          how: "Practise the rule on tomorrow's morning: write your first four steps with blank outputs tonight — wake, dress, eat, ride — and fill the minutes tomorrow as they happen. The blanks are the plan; the filled names are the morning; the difference between them, tomorrow night, is the lesson.",
        },
        {
          term: "The step check — verify a link before standing on it",
          what: "THE STEP CHECK is the chain's safety habit: each link's output is verified BEFORE the next step stands on it, because a chain propagates — a wrong link poisons every link downstream. The check is Chapter 1's choosing-backwards, run per step: the stall leg says 9 minutes — turn it around: 1.8 km at 12 km/h means 12 minutes per 2.4 km, so 9 minutes for 1.8 km holds (1.8 ÷ 12 × 60 = 9). Small checks, run often, catch mistakes at birth; one big check, run at the end, catches them only after they have been built on for an hour.",
          why: "Because Rosa's deadline question fails or succeeds on one half-minute: if the bakery-depot leg is checked as 15.5 minutes and it is really 16, the eight-minute spare becomes seven — survivable. But if the STOP times were guessed and the stops really run sixty minutes, the spare becomes negative and the ice van is missed — and a mistake caught at link 5 costs one link, while the same mistake caught at 10:52 costs the ice. Chains make checking cheap: that is a large part of why they exist.",
          where: "Every calculation a professional signs; the pilot's checklist; the recipe tasted at each stage; every commit run before the push.",
          connects: "Choosing backwards (Chapter 1's check, now per-link); the running total (Lesson 2: the checks written as the chain runs); Module 5 (checking, the whole subject grown large).",
          how: "Check Rosa's longest link aloud: bakery to depot, 3.1 km at 12 km/h — 3.1 ÷ 12 × 60 = 15.5 minutes. Turn it around: 15.5 minutes at 12 km/h covers 12 × 15.5 ÷ 60 = 3.1 km. The given number returns; the link holds; the next link may stand on it.",
        },
      ],
      figure: {
        file: "ps_m2_ch2_fig1_chain.png",
        caption: "Figure 2.4 — The chain's anatomy: a step as ONE job with ONE named output (Rosa's link 2: ride depot to stall, 2.4 km at 12 km/h → 12 minutes of riding); the named outputs as the chain's joints (riding minutes 12 + 9 + 15.5 → 36.5 riding minutes; stop minutes 15 + 10 + 20 → 45 stop minutes; round minutes 36.5 + 45 → 81.5); the write-before-run rule (six steps on the board with blank output names before any arithmetic); and the step check (a link verified — 3.1 km turns around to 15.5 minutes and back — before the next link stands on it).",
        reading: [
          "Reading the picture: the left panel is one link, drawn large — job in, named output out, one unit, one arrow — with the broken version beside it (two jobs in one link, crossed out).",
          "Read the centre panel as the joints: Rosa's three ride outputs and three stop outputs joining into two named totals, joining into the round total — every arrow labelled with what the next step picks up.",
          "Use the right panel as the two rules side by side: write-before-run (the board with blank names, arithmetic waiting outside) and the step check (the longest link turned around, 15.5 minutes rebuilding 3.1 km). The rules are the chain's guardrails, and Lesson 2 runs the whole road between them.",
        ],
      },
      exercise: {
        title: "Exercise — Links and joints",
        task: "Part one: split this fat step into honest steps with named outputs: 'Rosa loads the van at the depot and checks the tyres, about twenty minutes in all.' Part two: name the joints in this chain and say which step picks up each: 'bun coins 54 → juice coins 108 → item coins 270 → change 10'. Part three: write tomorrow's first four steps, blank outputs, tonight — then check one link of today, on purpose, by turning it around.",
        hint: "Part one: two jobs — load the crates; check the tyres — two steps, two names, two times (the 'about 20' splits, or the steps admit it was never measured). Part two: 54 and 108 join into 270? No — read it honestly: where did 270 come from, and what did the customer hand over? Part three: blanks ARE the plan.",
        solution: [
          "The fat step, unfolded: step A — load the crates at the depot (output: loading minutes); step B — check the tyres (output: checking minutes). Two jobs, two steps, two names — and the moment they are split, the board can say '15 minutes loading, 5 minutes checking' instead of a 'twenty' that was never true. One job, one output: the step's whole honesty.",
          "The joints, read honestly: bun coins 54 (a repeat's output) and juice coins 108 (another repeat's output) are JOINED with roll coins 96 — wait, read the chain again: 54 + 108 = 162, plus roll coins 96 = 258, not 270. The stated chain hides a broken link or a different morning — and finding that IS the exercise: a named chain can be argued with, which is exactly why chains wear names. The change joint: owed 258 against a note makes no sense until the note is named — the reading caught the chain before the arithmetic did.",
          "Tomorrow's steps, written tonight: wake 7:00 → dress (minutes) → breakfast (minutes) → ride to the market (minutes) — blanks waiting, plan on paper. Today's link, turned around: the ride to the market took 11 minutes at about 12 km/h — turn it around: 12 × 11 ÷ 60 = 2.2 km, and the map agrees. The link holds; tomorrow it can stand on it.",
        ],
      },
    },
  ],

};
