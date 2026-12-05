// Course 5 (ps) — Module 1 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (the cooler that died: exercise vs problem).
// Arithmetic verified in scripts/ps_m1_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Problems",
    chapter: "What Is a Problem?",
    coverTitle: "What Is a Problem?",
    coverMeta: [
      "Module 1 — Understanding Problems · Chapter 1 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Courses 1-4's habits — now the craft of solving the unfamiliar",
      "Date: 5 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 1, Chapter 1: What Is a Problem? · FDE Academy",
    intro: {
      para: "Course 4 gave the reasoning; this course gives the SOLVING. A problem, in this course's exact sense, is a question you must answer when the way to answer it is NOT already known — a goal, with an obstacle between you and it. The chapter opens with the hottest Saturday of the season: Amara's juice cooler dies at 8:15 in the morning, forty-eight bottles warming, customers two hours away, and no ready-made method anywhere. Ben reaches for a column-sum and finds it will not help. What he does instead is the whole course in one morning: he writes the question, lists what is known, names what is wanted, and plans a first step. Dee names it later: 'an FDE's day is problems nobody wrote a method for.'",
      para2: "The stall supplies the difference, as always. Counting Saturday's stock — five crates of rolls at 24 rolls each, 120 rolls — is an EXERCISE: the method is known (multiply), only the running is left. The dead cooler is a PROBLEM: the goal is clear (cold juice before the customers), the path is not. Exercises keep a skill warm; problems GROW a skill — and the working world pays for the second, not the first. Ben's notebook gains its first proper page, the PROBLEM BOOK's five lines: what is asked, what is known, what is unknown, what rules bind it, what the first step will be.",
      para3: "Three lessons carry the chapter. Lesson 1 meets the cooler: the morning, the obstacle, the first page of the book. Lesson 2 draws the exercise/problem line with a test anyone can run, and sorts the stall's morning troubles into the two boxes. Lesson 3 clears the ground honestly (a problem is not a trick, and not a puzzle for show), walks the course's road — understanding (here), strategies, patterns, structure, checking, modelling — and writes the week's first entry. The problem book will fill, chapter by chapter, until the method inside it is the learner's own.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The list is short on purpose — problem, exercise, obstacle, goal, method — because these five carry the whole course, and every later chapter uses them in exactly these senses.",
    workedIntro: "The worked examples run the cooler morning: a sorting of the stall's troubles into exercises and problems; the cooler's shape written out (start, obstacle, goal); and the problem book's first page, completed line by line. Each example ends with its answer checked — the habit the whole course runs on.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a problem IS: a question you must answer when the way to answer it is not already known.",
    "Name the two parts every problem has: a goal (where you want to be) and an obstacle (what stands in the way).",
    "Run the exercise/problem test: 'do I already know the method?' — yes, exercise; no, problem.",
    "Sort the stall's troubles: counting 120 rolls is an exercise; the dead cooler is a problem.",
    "Explain why exercises still matter: they keep skills warm so problems have skills to grow from.",
    "Draw a problem's shape: start → obstacle → goal, with the obstacle named in one sentence.",
    "Open a problem book: five lines — asked, known, unknown, rules, first step.",
    "Say what a problem is NOT: not a trick, not a puzzle for show — real questions with real costs.",
    "List the four kinds of trouble a problem can hide: missing facts, unclear question, too big, no method.",
    "Walk the course's road: understanding (here) → strategies → patterns → structure → checking → modelling.",
    "Write your own first page: one real problem from your week, five lines, honest ones.",
  ],

  familiar: {
    paras: [
      "Saturday, 8:15 in the morning, and the hottest day of the season so far. Amara's juice cooler — the glass-fronted box that holds forty-eight bottles at four degrees — clicks once, sighs, and goes quiet. Ben checks the plug: fine. The switch: dead. Forty-eight bottles of juice warming toward the customers, and the customers arrive around ten. 'We have always sold the juice cold,' Amara says, not panicking, not smiling either. 'Cold juice is the Saturday promise.' Ben stands in the middle of the stall feeling exactly what this course is about: he knows HOW to count stock, HOW to price it, HOW to write an order — and none of those methods, run honestly, will make the juice cold. There is no ready method. There is only a goal and an obstacle.",
      "He tries the reflexes first, because everyone does. Count something: five crates of rolls, one hundred and twenty rolls, correct, useless. Sum something: forty-eight bottles at three coins is one hundred and forty-four coins of juice warming — true, and still the bottles are warm. Dee arrives mid-morning to tune StallLine and finds Ben staring at the cooler. She listens for one minute and says the sentence this course exists for: 'You are looking for a METHOD to reuse. This one has none — it is a real problem. So stop searching your shelf and start READING the problem.' And she shows him what reading means: not staring, but writing — the question in one line, the facts in another, the rules (customers at ten; cold juice is the promise; the stall has 40 coins in the float) beside them.",
      "By 8:40 the notebook has its first page, and the page has a plan on it. The question: how do we keep forty-eight bottles cold until ten o'clock? The facts: 24 bottles in the cooler's cold half, 24 on the shelf side; the freezer chest next door is working; the depot van comes at 9:00; ice costs 10 coins a bag at the shop across the lane. The rules: the float is 40 coins, so no buying 5 bags; the promise is COLD, so room-temperature is failure. The first step: move every bottle to the freezer chest NOW, then decide about ice. 'That,' Dee says, 'is a problem read honestly. The solving is almost boring after that.' The bottles go cold; the ten o'clock crowd buys cold juice; the page stays in the notebook as proof.",
    ],
    transition: "We begin by drawing the line the cooler morning drew: what counts as a problem, and what is only an exercise wearing its clothes.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The cooler that died: a goal, an obstacle, no method",
      paras: [
        "This lesson opens the course the cooler opened the stall: with a definition. A problem is a question with a goal and an obstacle and no ready method — and the definition is tested against everything the stall does on a Saturday morning.",
      ],
      concepts: [
        {
          term: "The exercise — a question whose method you already know",
          what: "An EXERCISE is a question you can answer because a method is already in your hands: you have seen its kind before, you know the steps, only the running is left. Ben's Saturday count is the clean case — five crates of rolls at 24 rolls a crate is the multiplication 5 × 24 = 120, known since Course 2, needing nothing but care. Exercises are the working world's bread: counting tills, totting invoices, checking a delivery against its list. They are honest work, they keep skills warm, and answering them feels like walking a corridor you have walked a hundred times.",
          why: "Because the beginner must learn the difference by meeting the EASY box first: an exercise asks 'did you learn the method?' and the answer is yes. Most of school mathematics is exercises — and that is fine, because every exercise run carefully banks one more rehearsed skill, and rehearsed skills are exactly what problems spend. The learner who can SAY 'this is an exercise, the method is multiplication' has already done the first honest act of problem solving: naming what kind of question they face instead of guessing.",
          where: "Every count, sum and check the working world runs daily; the stall's stock counts and till totals; Course 2's columns and Course 3's simplifications, revisited.",
          connects: "The method bank (Course 2-4's skills, kept warm); the problem (next concept: the other box); Module 2 (the strategies problems spend).",
          how: "Run the stall's Saturday count as the clean example: five crates, 24 each — the method is multiplication, so this is an exercise; 5 × 24 = 120 rolls, checked by counting one crate and trusting the pattern. Then the test is said aloud: 'did I already know how? Yes. Exercise.'",
        },
        {
          term: "The problem — a goal with an obstacle and no ready method",
          what: "A PROBLEM is a question you must answer when the way to answer it is NOT already known. Its two parts: a GOAL (a state you want — cold juice before ten o'clock) and an OBSTACLE (what stands between — a dead cooler, an hour of warming, no spare coins for five bags of ice). The third part is the honest one: no ready method — nothing on your shelf, run as-is, gets you there. Notice the cooler problem's goal is not 'answer 120' — it is 'reach a state'. Problems ask for STATES more often than they ask for numbers, and the number, when it comes, serves the state.",
          why: "Because the definition is the course's sorting-tool: everything this course teaches hangs on knowing which box you are in. The beginner who mistakes a problem for an exercise keeps reaching for a method that does not exist and freezes; the one who mistakes an exercise for a problem panics where care was enough. The cooler morning also shows the definition's kindness: once Ben STOPS hunting for a reusable method and starts reading the problem, the obstacle becomes small — a freezer chest next door, a 9:00 van, a shop across the lane. Named obstacles shrink; unnamed ones grow.",
          where: "Every day of real work: the broken machine, the angry customer, the deadline with the missing part; every bug report Dee has ever opened.",
          connects: "The goal and obstacle (the problem's two parts); the method bank (what problems spend); the problem book (Lesson 2: where problems are written down).",
          how: "Write the cooler's shape in three words: GOAL — cold juice before ten; OBSTACLE — cooler dead at 8:15, bottles warming; METHOD — none ready. Then the shift: 'no method ready' means the work moves from the shelf (recall) to the page (reading). The page, next.",
        },
        {
          term: "The obstacle — the thing between you and the goal",
          what: "The OBSTACLE is the specific thing that stands between the solver and the goal, and naming it precisely is half the work. 'The cooler is dead' is a start; 'the cooler is dead, 48 bottles are at 12 degrees and rising about one degree every ten minutes, and cold means at most 8 degrees' is an obstacle you can WORK with — it says how big the gap is and how fast it grows. An obstacle well named becomes a list of demands: buy time (the freezer chest), buy cold (ice, 10 coins a bag), or buy less (sell warm at a discount and lose the promise). Vague obstacles ('everything is wrong') are where problems stay stuck.",
          why: "Because 'obstacle' converts a feeling (trouble!) into an object (this thing, this size). The beginner's freeze almost always happens at the vague obstacle: 'the stall is a mess' cannot be attacked, but '48 bottles, rising 1 degree per 10 minutes, promise is 8 degrees' can be — it even carries arithmetic (48 bottles at one degree per ten minutes will cross 8 degrees by about 8:35, so there is time, but not much). Naming the obstacle with a number in it is the market's quiet superpower.",
          where: "Every blocked morning: the van that will not start, the till that will not balance, the code that will not run; every ticket in Dee's queue.",
          connects: "The goal (the other half of the shape); the facts and constraints (Chapters 3-4: what the obstacle costs and what rules bind the fight); the first step (Lesson 3's plan).",
          how: "Name the cooler obstacle twice, vague then precise, and feel the difference: 'the cooler is dead' (nothing to hold) versus '48 bottles warming about 1 degree every 10 minutes, promise is cold by 10:00' (a size, a speed, a deadline — something to work with). The precise version even suggests its own arithmetic.",
        },
        {
          term: "The method bank — what problems spend",
          what: "The METHOD BANK is the learner's stock of rehearsed skills: the multiplication from Course 2, the letters from Course 3, the true-and-false from Course 4, the tables and check habits throughout. Exercises DEPOSIT into the bank; problems WITHDRAW from it — but a problem's withdrawal is rarely one clean method. The cooler spent three small deposits at once: multiplication (how much juice value is warming — 48 × 3 = 144 coins), comparison (which is colder, the chest at -12 or the ice at 0), and a Course 4 condition (IF the van comes at 9:00 with ice delivery AND the chest holds all 48, THEN no purchase needed). Problems spend the bank in MIXTURES — that is why the bank must be full.",
          why: "Because it explains the course's architecture honestly: this is not a course against exercises. The learner needs deposits (Courses 1-4 did that) before withdrawals mean anything — and Module 1's job is the third skill, the one no deposit teaches: reading the problem well enough to know WHICH deposits to spend. The market proves it: the cooler answer used old skills end to end; the NEW skill was the reading.",
          where: "Every course before this one (the deposits); every problem this course will pose (the withdrawals); every working day (the mixture).",
          connects: "The exercise (the deposit); the problem (the withdrawal); Module 2's strategies (the organised ways of spending); the road (Lesson 3: the course's shape).",
          how: "List what the cooler spent, named: multiplication (48 × 3 = 144 coins at risk), the Course 4 condition (IF van AND chest, THEN no purchase), and the cold-comparison (chest −12 beats ice 0). Three old deposits, one new reading — the bank in action.",
        },
      ],
      figure: {
        file: "ps_m1_ch1_fig1_shape.png",
        caption: "Figure 1.1 — The cooler morning, drawn: the exercise box (5 crates × 24 = 120 rolls — method known, only running left) against the problem box (goal: cold juice by 10:00; obstacle: cooler dead at 8:15, bottles warming; method: none ready); the problem's shape as a road (START: 48 bottles at 12 degrees → OBSTACLE: the dead cooler → GOAL: cold juice, promise kept); and the test that sorts them ('do I already know the method? — yes: exercise · no: problem').",
        reading: [
          "Reading the picture: the left panel holds the two boxes — the exercise (a known corridor: multiply and done, 120 rolls) and the problem (the dead cooler, drawn as a blocked road with the goal shining beyond it).",
          "Read the centre panel as the shape: START (48 bottles, 12 degrees, 8:15) → OBSTACLE (cooler dead — named in one sentence) → GOAL (cold juice when the ten o'clock crowd arrives). The obstacle is a door, not a wall: doors have handles.",
          "Use the right panel as the test: one question — 'do I already know the method?' — with the two exits labelled; every Saturday trouble can be dropped through it, and Chapter 2 will drop a whole morning through it.",
        ],
      },
      exercise: {
        title: "Exercise — Name the box, name the parts",
        task: "Part one: sort four stall situations into exercise or problem, the test run aloud. Part two: take one situation you called a problem and write its shape — goal, obstacle, method-ready-or-not — in three lines. Part three: name one deposit in YOUR method bank and one moment this week it could serve a withdrawal.",
        hint: "Part one: counting 120 rolls — exercise (multiplication, known). The cooler dies — problem (no ready method). Making change for a 20-coin note on a 6-coin sale — exercise (subtraction: 20 − 6 = 14). StallLine goes down and Saturday orders stop — problem. Part two: the StallLine shape — goal: orders flowing again; obstacle: the app is down, cause unknown; method: none ready. Part three: any honest deposit — e.g. column subtraction — and a real withdrawal that could need it.",
        solution: [
          "The sort: counting five crates at 24 is an exercise — the method (5 × 24 = 120) was banked in Course 2, and only the running is left. The dead cooler is a problem — the goal (cold juice) is clear and no shelf method reaches it. Making change is an exercise — one subtraction, 20 − 6 = 14 coins. The app going down is a problem — cause unknown, so no known method applies; that is why it frightens.",
          "The StallLine shape, three lines: GOAL — orders flowing again before the Saturday crowd. OBSTACLE — the app is down and the cause is unknown (wifi? power? the app itself?). METHOD — none ready; the reading must come first. Notice the obstacle here is vaguer than the cooler's — which is exactly why it feels worse; Chapter 3's fact-hunting will give it handles.",
          "A deposit and its withdrawal, in my own week: my bank holds column subtraction (Course 2, rehearsed many times). A withdrawal that could spend it: a week's spendings against a weekly budget — subtract each in turn to see what remains. The deposit stays warm; the problem spends it when it must, mixed with other deposits.",
        ],
      },
    },
  ],

};
