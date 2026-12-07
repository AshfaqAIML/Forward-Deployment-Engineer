// Course 5 (ps) — Module 1 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (the monster and the parts list).
// Arithmetic verified in scripts/ps_m1_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Problems",
    chapter: "Breaking a Large Problem into Smaller Parts",
    coverTitle: "Breaking a Large Problem into Smaller Parts",
    coverMeta: [
      "Module 1 — Understanding Problems · Chapter 5 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-4's page — now the plan line, earned by splitting",
      "Date: 5 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 1, Chapter 5: Breaking a Large Problem into Smaller Parts · FDE Academy",
    intro: {
      para: "The page has its question, its facts, its unknowns and its rules; this chapter builds the fifth line — the PLAN — and the tool that builds it: the split. Big problems are not harder than small ones; they are MANY small ones wearing one coat — and 'sort out Saturday', the heaviest sentence Mr. Osei ever handed Ben, is really four honest questions stacked together: how much stock for market day? when must the van come? how much change money does the float need? who covers the stall at ten o'clock? Each sub-question is Chapter 1-4 material — underlined, hunted, ruled — and none of them frightens. The coat frightened. The split is how the coat comes off.",
      para2: "The chapter also teaches the split's two disciplines, because splitting has failure modes of its own. Parts must be QUESTIONS (answerable, with units — 'sort the stock' is fog; 'how many crates of rolls for Saturday?' is a part). Parts must be ORDERED (the stock answer feeds the van load and the float, so stock comes first — parts that feed each other are the plan's skeleton). And the finished list gets the cover-the-whole check: nothing missing (the split that forgot staffing sent a stall to market unattended), nothing doubled (the part solved twice wastes the morning), nothing over-split (a two-minute job cut into six parts is the split's own failure, called over-splitting).",
      para3: "Three lessons carry the chapter. Lesson 1 meets the monster and teaches the parts list — sub-questions with asking words and units, replacing the coat. Lesson 2 orders the parts and finds the feeding: which part's answer becomes the next part's known. Lesson 3 runs the cover-the-whole check, names the stop-splitting rule (when NOT to split), and plants the bridge flag: this chapter splits to UNDERSTAND — Module 4's Chapter 21 will split to SOLVE, with ordered steps and an executor; the two skills share the tool and differ in the job.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The list serves one skill — taking a coat-sized problem apart into questions the page can hold — and every term is a tool for that taking-apart.",
    workedIntro: "The worked examples run the monster's dissection: 'sort out Saturday' opened into four sub-questions (each with its asking word and unit); the parts ordered with the feeding made visible (stock feeds van and float); and the broken split caught by the cover-the-whole check — the missing part found, named, and folded in.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Recognize the monster: a problem whose size feeling comes from holding several questions at once.",
    "Say what a PART is: a sub-question — answerable, with its asking word and its unit.",
    "Split a coat-sized request into a parts list of honest sub-questions.",
    "Reject fog parts ('sort the stock') in favour of question parts ('how many crates of rolls?').",
    "Order the parts: which comes first, and why — the feeding made visible.",
    "Trace the feeding: the answer of one part becoming the known of the next (stock → van load → float).",
    "Run the cover-the-whole check: nothing missing, nothing doubled, the whole coat accounted for.",
    "Catch the missing part — the one the first split forgot — and fold it in without starting over.",
    "Apply the stop-splitting rule: a part that needs no further thinking is done — over-splitting is a failure mode.",
    "Write the plan line (line 5) from the ordered parts — the skeleton of the solving.",
    "Mark the bridge: this chapter splits to UNDERSTAND; Module 4's Chapter 21 splits to SOLVE — same tool, different job.",
  ],

  familiar: {
    paras: [
      "It arrives on Tuesday, at the end of a long market note, wearing its coat: 'and Ben — sort out Saturday.' Four words. No question mark. Ben reads it twice and feels exactly what big problems are built to make him feel: the fog. Saturday is the stall's biggest day — stock to order, a van to meet, money to prepare, a handover at ten when Amara goes to the wholesale — and the sentence holds all of it, folded, with no edges to grab. He tries the old reflexes: the facts hunt finds facts but no QUESTION (what is 'sort out Saturday' asking?); the rules hunt finds rules but no aim. The coat will not open because it was never one problem.",
      "Dee, tuning the app, watches him stare and gives the chapter's whole lesson in one move: she takes his page, rules it into four rows, and writes a question on each. HOW MANY crates, trays and packs for Saturday? (the stock part). WHEN must the van arrive? (the timing part). HOW MUCH change money should the float carry? (the money part). WHO covers the stall from 10:00 to 11:00? (the people part). 'There,' she says. 'Saturday did not shrink. It was never one thing — you were holding four questions at once, and four questions is two more than a mind holds cleanly. Write them down and the coat is gone.' Each row is Chapters 1-4 material: an asking word, a unit, facts to hunt, rules to respect — nothing on the page is new; everything on the page is now POSSIBLE.",
      "The ordering comes free, once the parts exist. Ben reads his four rows and sees the feeding: the stock answer (5 crates, 4 trays, 6 packs) decides the van's load; the load decides the van's arrival (7:30, heavy day); the stock answers decide the money part too (the float must carry change for the morning's first hour of sales); the people part feeds nothing and waits for nothing — but it DEPENDS on the timing part (Rosa can only cover 10:00 if the van came at 7:30 and Amara leaves at 10:00). Four rows, three arrows, one skeleton: and for the first time all week, 'sort out Saturday' has a first step — solve the stock part — instead of a fog.",
    ],
    transition: "We begin with the dissection: what a part is, and how the coat comes off without tearing anything.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The monster and the parts list: questions, not fog",
      paras: [
        "This lesson names the monster (several questions in one coat), defines the part (a sub-question with its asking word and unit), and sets the quality bar that separates a parts list from a fog list.",
      ],
      concepts: [
        {
          term: "The monster — several questions wearing one coat",
          what: "A MONSTER PROBLEM is a request whose difficulty is not depth but MULTIPLICITY: 'sort out Saturday', 'fix the stock situation', 'get us ready for the inspection' — each holds several honest questions folded together, and the fold is the fog. The monster's signature: the facts hunt works (there are facts) and the question hunt fails (there is no single question), which is exactly backwards from the problems of Chapters 1-4. The monster's cure is not effort or courage but ARITHMETIC OF A DIFFERENT KIND — counting the questions inside the coat and writing one line per question. Saturday held four; a real 'sort out the shop' can hold nine; the count is always findable, and the finding is mechanical: ask of the monster, 'what would I need to KNOW before I could act?' — each answer is a part.",
          why: "Because the monster is where beginners burn out: they bring single-problem tools (underline the question — there is no question) to a multi-question coat, conclude the problem is impossible, and stall. Naming the multiplicity converts despair into bookkeeping: four questions is a big MORNING, not a big MYSTERY. The monster also explains the 'too big' trouble of Chapter 1 (type 3) at full size — and Chapter 1 promised this chapter as the cure; the promise is kept by a tool, not a pep talk.",
          where: "Every big request: the project brief, the 'sort out your room', the 'get ready for the move', the department's 'improve the numbers'.",
          connects: "The four troubles (the monster is type 3, grown); the parts list (the cure, next concept); the cover-the-whole check (Lesson 3: the dissection audited).",
          how: "Open Saturday's coat with the knowing-question, aloud: 'what must I KNOW to act?' — the stock counts, the van's slot, the float's money, the ten-o'clock cover: four knowings, four parts, one line each. The coat is now four questions on a ruled page.",
        },
        {
          term: "The part — a sub-question with its asking word and unit",
          what: "A PART is one question lifted out of the coat — and the quality bar is Chapter 2's, inherited whole: each part is written as a QUESTION, with its asking word circled and its unit named. 'Sort the stock' is fog (a mood wearing an imperative); 'HOW MANY crates, trays and packs for Saturday?' is a part (asking word: how many; unit: crates, trays, packs). 'Handle the van' is fog; 'WHEN must the van arrive?' is a part. 'Do the money' is fog; 'HOW MUCH change money should the float carry?' is a part. The test for a real part: Chapters 1-4's whole toolkit can be pointed at it — underline (done: it IS a question), hunt facts, list rules, name the wanted. A part that cannot take the toolkit is fog in a part's clothes, and gets rewritten.",
          why: "Because the part's quality decides the plan's quality: a fog part ('sort the stock') hands the solver a small monster instead of a question — the coat cut into smaller coats. The question-form also carries the chapter's respect for the earlier tools: nothing here replaces Chapters 1-4; the parts list is where those tools get FUEL. And the unit matters at the part level exactly as at the answer level: 'how many crates' and 'how many rolls' are different parts with different arithmetic — the coat hides which one it meant.",
          where: "Every project plan's first page; the 'next steps' list that actually works; the exam's long question, part (a), part (b).",
          connects: "The asking words and units (Chapters 2's bar, inherited); the toolkit (Chapters 1-4, the fuel); the parts list (the parts' home, next concept).",
          how: "Rewrite one fog part into a question part, aloud: 'sort the stock' → 'HOW MANY crates of rolls, trays of buns and packs of juice does Saturday need?' — asking word: how many; units: named. The fog had no toolkit; the question has all of it.",
        },
        {
          term: "The parts list — one line per part, the coat's contents",
          what: "THE PARTS LIST is the chapter's artefact: a ruled page, one line per part, each part written as a question with its asking word and unit. Saturday's list, Dee's four rows: (1) HOW MANY crates, trays, packs? (unit: counts); (2) WHEN must the van come? (unit: a time); (3) HOW MUCH float money? (unit: coins); (4) WHO covers 10:00 to 11:00? (unit: a name). The list's rules are short and strict: one line per part; questions, not imperatives; units named; nothing solved yet (solving is for after — the list is the plan's skeleton, not the plan's flesh). The list is also the natural bridge to the feeding (Lesson 2): once the parts exist as lines, the arrows between them can be drawn — and the arrows, not the lines, are the plan.",
          why: "Because the list converts the monster's fog into a page the toolkit can work on, part by part — and because writing the parts IS the understanding: a solver who cannot list the parts does not yet understand the monster, and no amount of staring will substitute. The list also scales the confidence: Chapters 1-4 made single questions manageable; the list says big problems are just MORE of those, lined up — and a lined-up row of manageable questions is exactly what a plan is.",
          where: "The book's plan line (line 5), filled; the project's milestone list; the moving-day page on the fridge.",
          connects: "The part (the list's item); the feeding (the list's arrows, Lesson 2); the cover-the-whole check (the list's audit, Lesson 3).",
          how: "Build one real parts list, aloud, three to five rows, from a coat you actually hold: each row a question with its asking word and unit, no solving, no fog — and feel the page take the weight the mind was carrying.",
        },
        {
          term: "The size feeling — why the coat frightened and the parts do not",
          what: "The monster's fright is a MEMORY effect, not a size effect: the mind holds four questions at once badly — bits slide, priorities blur, nothing settles — and the sliding feels like the problem being huge. The parts list fixes the memory, and the fright goes with it: four written rows do not slide; each row can be looked at ALONE (one question on the page, the others resting); and a solver looking at one part at a time is, by every measure of Chapters 1-4, solving an ordinary problem. The size never changed — Saturday is Saturday — but the WORKING MEMORY's load dropped from four interleaved problems to one visible line. This is also why the list is written and not said: speech slides; paper does not.",
          why: "Because 'it is too big' is the beginner's most honest report of a memory problem, and the honest cure is a page, not a pep talk. The size feeling also explains the monster's cruelty curve: it feels impossible BEFORE the split and ordinary AFTER it, with no work in between — the split itself is the whole change. Dee's version: 'the whiteboard is not for showing the plan; it is for making the plan fit in a head. Four rows and the team stops panicking — same work, no sliding.'",
          where: "Every 'it is too big' feeling — before and after its split; the exam paper that frightens until part (a) is underlined.",
          connects: "The parts list (the memory fix); the one-part-at-a-time rule (Lesson 2's working discipline); the four troubles (type 3's feeling, cured mechanically).",
          how: "Feel the drop once, deliberately: hold Saturday in your head for ten seconds (the slide is real), then read the four rows one at a time with the others covered — same information, no sliding. The page is the memory the fog was pretending to be.",
        },
      ],
      figure: {
        file: "ps_m1_ch5_fig1_coat.png",
        caption: "Figure 1.13 — The monster and the parts list: 'sort out Saturday' drawn as a coat holding four folded questions; the parts list ruled beside it — (1) HOW MANY crates, trays, packs? · (2) WHEN must the van come? · (3) HOW MUCH float money? · (4) WHO covers 10:00 to 11:00? — each with its asking word and unit; the fog parts crossed out ('sort the stock', 'handle the van', 'do the money'); and the test printed: a part is real when Chapters 1-4's toolkit can be pointed at it.",
        reading: [
          "Reading the picture: the left panel is the coat — one heavy sentence, four questions folded inside it, the fold-lines drawn where the questions crease.",
          "Read the centre panel as the dissection: four rows, one question each, asking words circled, units named — the same coat, unfolded, no question lost.",
          "Use the right panel as the quality gate: three fog parts crossed out with their question-parts written beneath, and the toolkit test printed at the gate.",
        ],
      },
      exercise: {
        title: "Exercise — Coat, parts, quality",
        task: "Part one: take a monster from your own week ('sort out my room', 'get ready for the trip', 'fix my mornings') and open it with the knowing-question: what must you KNOW to act? Part two: write the parts list — three to five rows, each a question with its asking word and unit. Part three: rewrite two fog parts into question parts, using the toolkit test to check each.",
        hint: "Part one: the knowing-question finds parts faster than 'what should I do?' — knowledge first, action after. Part three: 'handle the packing' → 'HOW MANY boxes will the books need, at the shelf's count?'; 'sort the money' → 'HOW MUCH cash should ride in the day-bag?'",
        solution: [
          "The monster, opened: 'get ready for the trip' → the knowing-question answers: what must I know? — how many days away (the trip's length), what weather is forecast (the packing's aim), how much spending money the days need, who holds the tickets and keys. Four knowings: the coat held four questions, and now each has a name.",
          "The parts list, rows with their units: (1) HOW MANY days away is the trip? (unit: days — asking word: how many). (2) WHAT clothes does the forecast need? (unit: a list of items — asking word: what). (3) HOW MUCH spending money for the days, at the day-rate? (unit: coins). (4) WHO holds tickets and keys, and WHERE? (unit: names and a place). Four rows, four units, no fog — and no solving yet: the list is the skeleton.",
          "The fog parts, rewritten and tested: 'sort the packing' → 'HOW MANY boxes and bags does the trip need, and WHAT goes in each?' (asking word: how many/what; unit: containers and items — the toolkit points: facts hunt the shelf counts, rules bound the bag weights ✓). 'Do the money' → 'HOW MUCH cash rides in the day-bag, given the day-rate and the days away?' (asking word: how much; unit: coins — facts: the day-rate; rules: the safe-carry limit ✓). Both pass the gate: each is a question the whole toolkit can serve.",
        ],
      },
    },
  ],

};
