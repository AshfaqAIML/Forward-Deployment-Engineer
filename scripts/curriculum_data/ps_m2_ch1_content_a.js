// Course 5 (ps) — Module 2 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (the four jobs: join, remove, repeat, share).
// Arithmetic verified in scripts/ps_m2_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Problem-Solving Strategies",
    chapter: "Choosing the Correct Mathematical Operation",
    coverTitle: "Choosing the Correct Mathematical Operation",
    coverMeta: [
      "Module 2 — Basic Problem-Solving Strategies · Chapter 1 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 1's completed page — the strategy shelf opens",
      "Date: 6 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 2, Chapter 1: Choosing the Correct Mathematical Operation · FDE Academy",
    intro: {
      para: "Module 1 built the page — asked, known, unknown, rules, plan — and the module's diploma promised that Modules 2-6 would fill the plan line with STRATEGIES. This module is the toolbox, and it opens with the first and most-used tool of all: choosing the correct mathematical operation. Every solved problem in the market, from Tuesday's takings to Mr. Osei's van loads, ends in arithmetic — and the first decision of that arithmetic is not WHICH NUMBERS, but WHICH JOB: joining, removing, repeating, or sharing. Choose the job wrong and the numbers obey you perfectly into the wrong answer.",
      para2: "The stall supplies the evening. Tuesday closes and Amara asks five questions before the shutters come down: what did the day take (join); how much more did rolls take than buns (compare-remove); what is the change on a 20-coin note for one juice (remove after repeat); how many crates held the 120 rolls that started the day (share); what is a tray of buns worth (repeat). Ben reaches for the four operations the way a cook reaches for four knives — each cut has its blade — and the chapter teaches the chooser question that decides: what is the QUESTION doing to the quantities?",
      para3: "Three lessons carry the chapter. Lesson 1 meets the four jobs one at a time, each with its signal words and its Tuesday specimen. Lesson 2 teaches the chooser against the trap — surface words lie, structure does not — and meets the two-step question, where two jobs arrive in one sentence. Lesson 3 upgrades the page's plan line into the OPERATION LINE: the chosen operations written as a chain with named outputs, the shelf receives its first tool, and Module 1's promise starts being paid.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Four of them carry the whole chapter — join, remove, repeat, share — because they are the four jobs every question does to its numbers, and every later strategy spends at least one of them.",
    workedIntro: "The worked examples run Tuesday evening: the five questions sorted to their operations with reasons; the day's takings computed from the three item lines; and one two-step sale — a 20-coin note against three juice bottles — chained repeat-then-remove. Each example ends with its answer checked against the chooser, the habit the whole course runs on.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Name the four jobs a question can do to its quantities: join, remove, repeat, share.",
    "Match each job to its operation: join to addition, remove to subtraction, repeat to multiplication, share to division.",
    "Read the signal words honestly — in all, together, left, change, each, per, shared — as CLUES, never as the decision.",
    "Run the chooser question before any arithmetic: what is the question DOING — joining, removing, repeating, or sharing?",
    "Tell a take-away question from a comparison question: both subtract, but one removes and one measures a gap.",
    "Tell a fair-share question from a grouping question: both divide, but one splits a pile and one counts groups.",
    "Spot a rate — coins per bottle, kilometres per hour, bottles per pack — and know it repeats.",
    "Solve two-step questions by naming BOTH jobs before running either: the juice sale is repeat, then remove.",
    "Write the operation line on a problem-book page: the operations as a chain, each with a named output.",
    "Check an operation choice backwards: take the answer and ask whether it answers the ASKED line.",
    "Mount the first tool on the strategy shelf: the operation chooser, chosen in ten seconds, out loud.",
  ],

  familiar: {
    paras: [
      "Tuesday, six in the evening, shutters half down. Amara counts the till with Ben and asks the first question of the new module: 'What did the day take?' The tally sheet says it in three lines — 96 rolls sold at 1 coin, 27 buns at 2 coins, 36 bottles of juice at 3 — and the question is doing one thing to those lines: JOINING them into one total. Ben writes 96 + 54 + 108, adds the columns, and says '258 coins' — but the interesting moment came BEFORE the adding, in the two seconds where he chose plus. Nobody told him plus. The question told him plus, once he read what it was doing.",
      "The evening keeps supplying. Rosa asks for her change check: a customer bought one juice and paid with a 20-coin note — 20 − 3 = 17, remove the price from the note. Mr. Osei phones about the morning's start: 120 rolls came in crates of 24 — 120 ÷ 24 = 5 crates, count the groups. And Amara, pricing a whole tray for a picnic order: 12 buns at 2 coins — 12 × 2 = 24, repeat the price twelve times. Four questions in ten minutes, four different jobs, and the four operations standing ready like four knives on a rack. Dee, tuning StallLine at the corner table, looks up: 'Choose the blade wrong and the cut is wrong forever, no matter how sharp the numbers are.'",
      "Ben adds the evening's last line to his problem book — the book Module 1 built, page after page — but the page has grown a new line tonight. Under PLAN he writes not 'add it up' but the chain itself: 'rolls 96 × 1 → buns 27 × 2 → juice 36 × 3 → join the three → 258'. Each arrow a job, each output a named thing: roll coins, bun coins, juice coins, day total. Module 1 drew the page; Module 2 starts filling the plan line with tools, and the first tool is this: before the arithmetic, the operation.",
    ],
    transition: "We begin where Ben began: with the four jobs themselves, one blade at a time.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The four jobs: join, remove, repeat, share",
      paras: [
        "This lesson meets the four jobs a question can do to its quantities — join, remove, repeat, share — each with its operation, its signal words, and its Tuesday specimen. The words are easy; the discipline is choosing by JOB, not by luck.",
      ],
      concepts: [
        {
          term: "Join — the addition job",
          what: "JOIN is the job that puts quantities together into one total. The question's mark: separate piles exist and the answer is the whole — 'what did the day take?' joins roll coins, bun coins and juice coins into day coins; 'how far is the whole round?' joins the three legs 2.4 + 1.8 + 3.1 into 7.3 kilometres. The operation is addition, and the signal words are IN ALL, TOGETHER, TOTAL, SUM, COMBINED. The join's tell-tale: nothing is lost and nothing repeats — the piles sit side by side and the answer is simply the whole of them.",
          why: "Because join is the most common job in the working world — every till, every invoice, every 'grand total' is a join — and because it is the job beginners reach for when they have no idea what else to do. Naming join as ONE job among four, with its own specimens, stops the reflex of adding everything in sight. The chooser question ('what is the question DOING?') makes the difference visible in seconds.",
          where: "Every till total, invoice, stock count and monthly summary; the stall's daily takings; Rosa's whole round.",
          connects: "The remove job (its partner: join and remove undo each other); the two-step question (chains often join at the end); Course 2's column addition (the running skill this job spends).",
          how: "Run Tuesday's first question: 'what did the day take?' — the three item lines are separate piles, the question wants the whole: JOIN. 96 + 54 + 108 = 258 coins, columns carried carefully, checked by adding the parts again in a different order (54 + 108 + 96 = 258).",
        },
        {
          term: "Remove — the subtraction job, in its two costumes",
          what: "REMOVE is the job that takes one quantity away from a larger one — and it wears TWO costumes that must be told apart. The TAKE-AWAY costume: the change question — a customer pays 20 coins for a 6-coin sale, and 20 − 6 = 14 coins leave the till as change. The COMPARISON costume: 'how many more rolls than buns were sold?' — 96 − 27 = 69 — nothing is taken from anyone; a GAP is measured. Same operation, different job: take-away loses the amount removed; comparison loses nothing and only reports the distance between two piles.",
          why: "Because the two costumes answer different questions and beginners blur them: they expect a take-away when the question only measures a gap, or hunt for a 'missing pile' in a comparison question that never existed. Naming the costume also protects the CHECK: a take-away is checked by adding back (14 + 6 = 20), a comparison by counting up (27 to 96 is 69). The signal words — LEFT, CHANGE, REMAINING, HOW MANY MORE, DIFFERENCE — announce the family, and reading decides the member.",
          where: "Every change-making, every 'how much is left', every 'sales minus costs' and every versus-question the market runs; stock after a sale; float after a purchase.",
          connects: "The join job (undo partners); the fair-share job (what remains is often then shared); Chapter 3 of this module (working backwards is remove turned around).",
          how: "Run both costumes aloud: 'change for the 20-coin note on one juice' — the note loses its price: TAKE-AWAY, 20 − 3 = 17 coins. 'Rolls sold against buns sold' — two piles stand whole, the question wants the gap: COMPARISON, 96 − 27 = 69 more rolls. Two subtraction answers, two different jobs done honestly.",
        },
        {
          term: "Repeat — the multiplication job",
          what: "REPEAT is the job that adds the SAME quantity many times, and its shortcut is multiplication. 'What is a tray of buns worth?' repeats the 2-coin price 12 times: 12 × 2 = 24 coins — which is why the tally line for buns reads 27 × 2 = 54. The question's mark: EACH thing carries the same amount, and the answer carries the total for ALL of them. Repeat also hides inside RATES — coins per bun, bottles per pack, kilometres per hour, buns per tray — because a rate is an 'each' wearing a different word. Signal words: EACH, PER, EVERY, GROUPS OF, A PIECE.",
          why: "Because repeat is where the market's money actually lives: every price × quantity, every pack × bottles, every hour × wage is a repeat, and Course 2 built the column skill this job spends. The beginner's classic fault is adding the rate once instead of repeating it (charging 2 coins for a whole tray because 'the price is 2'). Naming repeat as a JOB — with the 'each' test: does every item carry this amount? — makes the shortcut visible and safe.",
          where: "Every price line on every tally; crates, trays and packs (24 rolls per crate, 12 buns per tray, 6 bottles per pack); every rate question Rosa's round asks.",
          connects: "The share job (undo partners: 12 × 2 = 24 and 24 ÷ 2 = 12); the rate (the concept under it); Module 3's patterns (repeated structure IS a pattern).",
          how: "Run the picnic order: 'a whole tray of buns, how much?' — every bun carries 2 coins, twelve of them: REPEAT. 12 × 2 = 24 coins. Then the rate version: 'buns per tray' is 12, so 4 trays carry 4 × 12 = 48 buns — the same job, seen from the counting side.",
        },
        {
          term: "Share — the division job, in its two costumes",
          what: "SHARE is the job that splits or groups a quantity, and like remove it wears TWO costumes. The FAIR-SHARE costume: a whole is split into equal parts — 'the three sellers split the day's 54-coin bonus evenly' is 54 ÷ 3 = 18 coins each. The GROUPING costume: the whole is dealt into equal groups and the answer counts the groups — '120 rolls came in crates of 24, how many crates?' is 120 ÷ 24 = 5 crates, nothing was split, crates were COUNTED. Signal words: SHARED, EVENLY, SPLIT, PER, HOW MANY GROUPS, HOW MANY EACH. The tell-tale: division always hides an 'each' somewhere — either it makes the 'each', or it uses one.",
          why: "Because the two costumes decide what the answer MEANS: '18 coins each' is an amount, '5 crates' is a count — and confusing them produces answers that pass the arithmetic and fail the question. The grouping costume also carries the whole-number rule from Module 1: 300 ÷ 8 = 37.5 crates is honest arithmetic, but half a crate cannot be loaded, so the answer is 37 whole crates — the constraint, not the division, has the last word.",
          where: "Every 'how many packs' and 'how many crates' question; splitting bills, bonuses and hours; the van's whole-crate rule; Rosa's bottles-per-pack checks.",
          connects: "The repeat job (undo partners); the constraint line on the page (whole things stay whole); Chapter 6 of this module (estimation catches impossible shares like 50 ÷ 12 = 4.17 trays).",
          how: "Run both costumes aloud: 'three sellers, 54 coins, split evenly' — one whole, three equal parts: FAIR-SHARE, 54 ÷ 3 = 18 coins each. '120 rolls in crates of 24' — the rolls are dealt into equal groups of 24 and the groups are counted: GROUPING, 120 ÷ 24 = 5 crates. Same operation, two honest meanings.",
        },
      ],
      figure: {
        file: "ps_m2_ch1_fig1_jobs.png",
        caption: "Figure 2.1 — The four jobs and their four blades: JOIN (addition — piles side by side, the answer is the whole: 96 + 54 + 108 = 258 day coins), REMOVE (subtraction — take-away: change 20 − 6 = 14; comparison: the gap 96 − 27 = 69 more rolls), REPEAT (multiplication — each item carries the amount: tray 12 × 2 = 24 coins), SHARE (division — fair-share: 54 ÷ 3 = 18 each; grouping: 120 ÷ 24 = 5 crates); each panel with its operation, its signal words and its Tuesday specimen.",
        reading: [
          "Reading the picture: the top row holds the four blades as four panels — join, remove, repeat, share — each with its operation sign, its signal words underneath, and its Tuesday specimen worked in the box.",
          "Read the remove and share panels twice: each is drawn with TWO costumes — take-away against comparison, fair-share against grouping — because the operation is one and the job is two, and the costume decides what the answer means.",
          "Use the bottom strip as the rack: four knives, four cuts, one chooser question over them all — 'what is the question DOING to the quantities?' — which Lesson 2 sharpens into the chapter's main tool.",
        ],
      },
      exercise: {
        title: "Exercise — Name the job, run the blade",
        task: "Part one: for each of four stall questions, name the job (join, remove-take-away, remove-comparison, repeat, share-fair, share-grouping) and say the operation in one sentence: (a) 'How much is a crate of rolls worth?' (b) 'The float started at 40 and 10 coins went to ice — what is left?' (c) 'The day took 258 coins — what did rolls and juice take TOGETHER?' (d) 'Six juice packs hold 36 bottles — how many bottles per pack?' Part two: write your own one-line question for each of the four jobs, about your own kitchen or bag. Part three: check one of your questions backwards — take your answer and ask whether it answers the question.",
        hint: "Part one: (a) every roll carries 1 coin, twenty-four of them — repeat, 24 × 1 = 24 coins. (b) a pile loses a pile — take-away, 40 − 10 = 30. (c) two piles into one — join, 96 + 108 = 204. (d) one whole dealt into equal groups — share, 36 ÷ 6 = 6 bottles per pack. Part three: the check turns the sentence around — '24 coins IS a crate's worth because 24 rolls each at 1 coin'.",
        solution: [
          "The four jobs, named: (a) REPEAT — the question asks what twenty-four 1-coin items are worth together: 24 × 1 = 24 coins per crate. (b) REMOVE, take-away costume — the float loses the ice money: 40 − 10 = 30 coins left. (c) JOIN — two totals become one: rolls 96 plus juice 108 = 204 coins together. (d) SHARE, fair-share costume — 36 bottles dealt evenly into 6 packs: 36 ÷ 6 = 6 bottles per pack. Four questions, four blades, zero arithmetic done by luck.",
          "My four questions, one per job: JOIN — 'the two deliveries brought 5 crates and 4 trays; how many items came in?' (5 + 4 = 9 items). REMOVE, comparison — 'the receipt said 26 coins, I paid 30; what was the overpay?' (30 − 26 = 4 coins). REPEAT — 'my bus ride costs 3 coins and I ride five days; what is the week?' (5 × 3 = 15 coins). SHARE, grouping — 'a carton holds 6 bottles and I have 18; how many cartons?' (18 ÷ 6 = 3).",
          "The backwards check on my share question: the answer '3 cartons' must answer 'how many cartons hold 18 bottles' — turn it around: 3 cartons × 6 bottles = 18 bottles. It does. The check is the job run in reverse (share undone by repeat), and it works because the two jobs are undo partners — which is exactly where Chapter 3 will take the whole idea.",
        ],
      },
    },
  ],

};
