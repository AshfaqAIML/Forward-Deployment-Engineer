// Course 4 (lg) — Module 1 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (the app that speaks in true and false).
// Logic checks in scripts/lg_m1_math_check.py (truth values, arguments).

module.exports = {

  meta: {
    course: "Logic, Sets and Proof",
    courseId: "Course 4 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Foundations of Logic",
    chapter: "What Is Logic?",
    coverTitle: "What Is Logic?",
    coverMeta: [
      "Module 1 — Foundations of Logic · Chapter 1 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Courses 1-3's habits — now the craft of reasoning itself",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 4 · Logic, Sets and Proof — Module 1, Chapter 1: What Is Logic? · FDE Academy",
    intro: {
      para: "Course 3 gave the letters; this course gives the REASONING. Logic is the craft of clear thinking — statements that are TRUE or FALSE (never 'sort of'), and the rules for combining them honestly. The chapter opens with the stall going digital: Dee, an FDE engineer, arrives with StallLine — the market's online ordering app — and its dashboard speaks in exactly two words: OPEN: TRUE, OPEN: FALSE. Inside the app sit RULES ('if the crate has arrived AND the till is open, orders are accepted'), and every rule is logic wearing a switch.",
      para2: "The stall supplies the need, as always. Ben — Course 3's planner — meets the app's rules and discovers that the market has been running logic for years without the name: the opening decision (crate AND till), the stock arguments ('the buns sold out on Tuesday; Tuesdays draw the queue; so order more for Tuesday'), the promises on the price cards. Dee's gift is the NAME and the discipline: statements separated from opinions, arguments separated from guesses, and reasoning that can be CHECKED — the same way Course 2's sums were checked.",
      para3: "Three lessons carry the chapter. Lesson 1 meets the app that speaks in true and false: statements, truth values, and the definition — logic is the craft of clear reasoning. Lesson 2 shows why the stall needs it: the rules inside StallLine, the arguments on the slate, and the difference between valid reasoning and mere opinion. Lesson 3 draws the boundaries honestly (logic is not opinion, and not new arithmetic) and walks the course's road — from foundations (here) through operations, truth tables, conditionals and sets, toward PROOF (the course's title, promised).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary is small on purpose — logic, statement, truth value, argument, valid — because these are the load-bearing words of the whole course, used in these exact ways from here to the proofs.",
    workedIntro: "The worked examples run the stall's first logic: the dashboard read (a statement's truth value taken from the world); the stock argument (premises to conclusion, tested); and StallLine's rule read aloud — the logic inside the app, made plain.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what logic IS: the craft of clear reasoning — statements that are true or false, combined by honest rules.",
    "Read a dashboard that speaks in TRUE and FALSE (StallLine's OPEN line) and say what it means.",
    "Explain why the app needs statements: a switch can only sit on two positions.",
    "Separate statements from opinions ('the buns sold out' vs 'the buns are the best').",
    "Name the word's history: Aristotle (~350 BCE, the syllogism), Boole (1854, logic becomes algebra), Shannon (1937, logic becomes circuits).",
    "Identify the rule inside StallLine: IF the crate has arrived AND the till is open, THEN orders are accepted.",
    "Take apart an argument: its premises and its conclusion.",
    "Say what VALID means: an argument whose conclusion follows from its premises by honest steps.",
    "State what logic is NOT: not opinion, not a new arithmetic — the grammar of reasoning.",
    "Walk the course's road: foundations (here) → operations → truth tables → conditionals and quantifiers → sets → proof.",
    "Start your logic notebook: three statements from your own day, each labelled true or false.",
  ],

  familiar: {
    paras: [
      "Tuesday morning, and a visitor: Dee, an FDE engineer, laptop under one arm, with the thing Amara commissioned last month — StallLine, the market's online ordering app. The demo is short and strange: the dashboard shows one line — OPEN: TRUE — and beneath it, small grey rules: 'if the morning crate has arrived AND the till is open, orders are accepted'. 'The app does not do opinions,' Dee says. 'It only does statements — sentences that are TRUE or FALSE — and rules that decide from them. Your opening decision, written so a machine can run it.' Ben reads the rule twice and sees his own morning on the screen: crate arrives, till opens, orders flow. The app is the stall's logic, made visible.",
      "The slate makes the second meeting. Amara's old stock argument sits chalked where it has lived for a season: 'The buns sold out by noon on Tuesday. Tuesday draws the market queue. So bake more for Tuesday.' Dee taps it: 'That is an ARGUMENT — statements feeding a conclusion. Premises, then a conclusion. It is a good one — the conclusion follows. The app's rules are arguments too, only faster.' Ben sees it: the market reasons all day (the queue, the stock, the promises on the cards), and nobody ever named the craft. Logic is the name — and like Course 2's columns and Course 3's letters, it can be done CAREFULLY: steps checked, conclusions earned, guesses caught.",
      "And the craft has a history worth the telling. 'Aristotle, about 350 BCE, wrote the first rules of good reasoning — the syllogism: premises, conclusion,' Dee says, drawing a line on the whiteboard. 'In 1854, George Boole turned logic into algebra — true and false became values you can calculate with. And in 1937, Claude Shannon showed that Boole's algebra could run on SWITCHES — and every computer since is that idea, at scale.' The line on the whiteboard ends at StallLine's dashboard: OPEN: TRUE. The app is Aristotle's craft and Boole's algebra, running on Ben's stall. Logic is not new to the market — it is new to the market's NAME.",
    ],
    transition: "We begin where the app begins: with the sentence that must be true or false.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The app that speaks in true and false",
      paras: [
        "This lesson opens the door. StallLine's dashboard speaks in two words (TRUE, FALSE); the sentences behind it are STATEMENTS; and logic is defined — the craft of clear reasoning, with its history from Aristotle to the circuits inside every machine.",
      ],
      concepts: [
        {
          term: "The dashboard — two words, no opinions",
          what: "StallLine's dashboard shows one line: OPEN: TRUE (or OPEN: FALSE). Two words, nothing between — no 'maybe', no 'sort of', no 'depends'. The dashboard's discipline is the course's first rule: a machine's world is built from sentences that are definitely TRUE or definitely FALSE, and every rule inside the app runs on those two values. The market's own sentences map onto it cleanly: 'the morning crate has arrived' (true or false — check the doorstep), 'the till is open' (true or false — look at the counter). The dashboard's honesty: it does not decide what is true — it REPORTS what the world made true.",
          why: "Because the two-word dashboard is logic's whole spirit in one image: reasoning begins by cutting the mush ('it's basically fine') into two clean values (TRUE, FALSE). The beginner's first habit is exactly this cut — take a working sentence and ask 'is it true or false HERE, today, in this market?' — and the app's dashboard makes the habit visible. The values are also the course's first DATA: everything from Module 2 (the connectives) to Module 3 (the truth tables) computes ON true and false, the way Course 3 computed on numbers.",
          where: "Every app's status line (open/closed, online/offline, passed/failed); the market's own yes/no facts; the course's every statement.",
          connects: "The statement (next chapter: the sentence, defined); the truth value (Chapter 3: the value, formalised); Module 2's Boolean values (TRUE and FALSE, computed with).",
          how: "Read the dashboard three times, the world consulted each time: Monday — crate arrived, till open → OPEN: TRUE. Tuesday, pre-dawn — no crate yet → OPEN: FALSE. Tuesday, nine o'clock — crate in, till open → OPEN: TRUE. Two words, three mornings: the dashboard reports the world.",
        },
        {
          term: "The statement — a sentence that is true or false",
          what: "A STATEMENT is a sentence that is definitely TRUE or definitely FALSE — never both, never neither. 'The morning crate has arrived' is a statement (walk to the door: one answer). 'The buns are the best in the market' is NOT a statement (it is an OPINION — no doorstep check settles it). The test is the course's first sorting-tool: 'could I, in principle, check this?' — a check-able sentence is a statement; a matter of taste is not. Questions ('how many crates?'), commands ('open the till!'), and opinions ('lovely day') all fail the test — they are sentences, but not statements.",
          why: "Because the statement is logic's unit of material — everything the course builds (arguments, rules, tables, proofs) is built FROM statements, the way Course 3's expressions were built from numbers. The test (check-able or not) also does the beginner's most important separation on day one: opinions feel like statements because both are sentences, and mush creeps into reasoning exactly where an opinion snuck in wearing a statement's clothes. The market's split is clean: 'the buns sold out' (statement — the tray says so) vs 'the buns are the best' (opinion — the tray has no view).",
          where: "Every rule and promise of the working world; the app's conditions; the course's every chapter.",
          connects: "The dashboard (the statement, displayed); Chapter 2 (the statement, defined in full); Chapter 3's propositions (the statement with its truth value).",
          how: "Sort six market-sentences with the test: 'the crate has arrived' (statement — check the door); 'it is Tuesday' (statement — the calendar); 'open the till' (command — no truth value); 'how many crates?' (question); 'the buns are the best' (opinion); 'the queue is longer than five' (statement — count it). Four statements, two not: the sorting-tool, run.",
        },
        {
          term: "Logic, defined — the craft of clear reasoning",
          what: "LOGIC, in one sentence: the craft of clear reasoning — of making statements, joining them honestly, and drawing conclusions that follow. The definition's three moves, all needed: MAKE statements (the material — true or false); JOIN them honestly (the connectives — and, or, not, if: Module 2's work); CONCLUDE (the arguments — conclusions that FOLLOW from the premises, not guesses beside them). The craft's promise: reasoning that can be CHECKED — step by step, the way Course 2's columns were checked — so a wrong step is findable and a right one is trustable.",
          why: "Because the definition gives the course its contract: nothing here will be taste ('I feel like the queue will come') — everything will be checkable (the premises are statements; the steps are honest; the conclusion follows). The learner who can SAY the definition owns the door, and every later chapter opens a room: the connectives (the joining), the truth tables (the joining made exact), the conditionals and quantifiers (the 'if' and the 'all'), the sets (the collections the statements are about), the proof (the conclusion earned beyond argument).",
          where: "Every rule, argument, contract and condition of the working world; the app's rules; the course's whole road.",
          connects: "The statement and dashboard (the material); the arguments (Lesson 2: the reasoning); the road (Lesson 3: the definition, developed).",
          how: "Say the definition, then prove it small on the stall: MAKE ('the crate has arrived' — true today); JOIN ('the crate has arrived AND the till is open' — both true, so the join is true); CONCLUDE ('so StallLine accepts orders' — the conclusion follows from the rule). Three moves, one morning: the craft, felt.",
        },
        {
          term: "The word's story — Aristotle, Boole, Shannon",
          what: "The craft's history, in three stops: ARISTOTLE (~350 BCE) wrote the first systematic rules of reasoning — the SYLLOGISM (premises to conclusion: 'all buns in this tray are fresh; this bun is from the tray; so it is fresh') — logic as a discipline is born. GEORGE BOOLE (1854, The Laws of Thought) turned logic into ALGEBRA: true and false became values that can be calculated with (and, or, not becoming operations) — logic joins mathematics. CLAUDE SHANNON (1937) showed Boole's algebra could run on electrical SWITCHES — circuits that compute TRUE and FALSE — and every computer, phone and app since is that idea at scale. The line ends at StallLine's dashboard.",
          why: "Because the history explains why logic sits in a DIGITAL foundations course: the learner's phone is Aristotle's rules, Boole's algebra and Shannon's switches, stacked. The three stops also map the course's shape — Aristotle's arguments (Modules 1 and 4), Boole's algebra (Modules 2 and 3: logic you calculate with), Shannon's machines (the engineering connections throughout) — so the learner sees the syllabus as the history's next steps, not a list of topics. And the market's own dignity is restored: the stall reasoned for years; now it holds the name and the tools.",
          where: "Every app and machine (Shannon's legacy); every mathematics course (Boole's); every honest argument (Aristotle's).",
          connects: "The definition (the craft, named); Module 2-3 (Boole's algebra, worked); the engineering connections (Shannon's machines).",
          how: "Walk the three stops on the whiteboard, each with its gift: Aristotle (the argument's shape: premises → conclusion), Boole (true and false as values: TRUE AND FALSE = FALSE), Shannon (the switch: OPEN: TRUE is a voltage). Then the line's end: StallLine's dashboard — 'the market's new tool is 2,400 years old, and 90 years electric.'",
        },
      ],
      figure: {
        file: "lg_m1_ch1_fig1_dashboard.png",
        caption: "Figure 1.1 — The app that speaks in true and false: StallLine's dashboard (OPEN: TRUE — two words, no opinions); the statement-test sorting the market's sentences ('the crate has arrived' — statement; 'the buns are the best' — opinion); the definition ('logic: the craft of clear reasoning — statements made, joined honestly, conclusions that follow'); and the history's three stops (Aristotle ~350 BCE — the syllogism; Boole 1854 — logic becomes algebra; Shannon 1937 — logic becomes circuits).",
        reading: [
          "Reading the picture: the left panel is the dashboard — StallLine's screen drawn (OPEN: TRUE large), the grey rule beneath ('if crate AND till, orders accepted'), and the two-word discipline printed ('no maybe, no sort-of, no depends').",
          "Read the centre panel as the sort: six market-sentences with the check-test applied — four statements ('the crate has arrived', 'it is Tuesday', 'the till is open', 'the queue is longer than five') and two not ('open the till!' — a command; 'the buns are the best' — an opinion).",
          "Use the right panel as the story: three word-cards on a line — ARISTOTLE (~350 BCE: the syllogism — premises, conclusion), BOOLE (1854: logic becomes algebra — TRUE and FALSE as values), SHANNON (1937: logic becomes circuits — switches) — the line ending at the dashboard, and the definition printed beneath: 'logic: the craft of clear reasoning.'",
        ],
      },
      exercise: {
        title: "Exercise — Dashboard, statements, the story",
        task: "Part one: read StallLine's dashboard on three described mornings and say what the world made true. Part two: sort six sentences from your own day into statements and not-statements (the check-test, applied aloud). Part three: walk the history's three stops, each with its one-line gift.",
        hint: "Part one: Monday (crate + till) → OPEN: TRUE; pre-dawn Tuesday (no crate) → OPEN: FALSE; nine o'clock Tuesday → OPEN: TRUE. Part two: 'my kettle is on' (statement); 'what time is it?' (question); 'close the door' (command); 'the bus is late' (statement); 'this soup is lovely' (opinion); 'the parcel came' (statement). Part three: Aristotle — the argument's shape; Boole — TRUE/FALSE as values; Shannon — switches and circuits.",
        solution: [
          "The dashboard: Monday — the crate arrived and the till is open, so the rule fires: OPEN: TRUE. Pre-dawn Tuesday — no crate, so the rule's first condition fails: OPEN: FALSE. Nine o'clock Tuesday — crate in, till open: OPEN: TRUE. Two words, three mornings — the dashboard reports what the world made true, and the world decides.",
          "The sort (my day): 'my kettle is on' — statement (look at the light); 'what time is it?' — question (no truth value); 'close the door' — command; 'the bus is late' — statement (the timetable says); 'this soup is lovely' — opinion (taste, no check); 'the parcel came' — statement (the doorstep). Three statements, three not — the test run on my own world.",
          "The history: Aristotle (~350 BCE) gave reasoning its SHAPE — premises feeding a conclusion, checkable step by step. Boole (1854) gave it ALGEBRA — TRUE and FALSE as values you compute with, the way Course 3 computed with numbers. Shannon (1937) gave it a BODY — switches that hold TRUE and FALSE, and every machine since. The three stops end at the dashboard: OPEN: TRUE is all three, running on the stall.",
        ],
      },
    },
  ],

};
