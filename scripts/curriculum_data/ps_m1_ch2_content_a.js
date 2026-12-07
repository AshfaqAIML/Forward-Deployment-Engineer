// Course 5 (ps) — Module 1 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (the question sentence and its asking words).
// Arithmetic verified in scripts/ps_m1_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Problems",
    chapter: "Understanding What a Question Is Asking",
    coverTitle: "Understanding What a Question Is Asking",
    coverMeta: [
      "Module 1 — Understanding Problems · Chapter 2 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's problem book — now the asked line, sharpened",
      "Date: 5 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 1, Chapter 2: Understanding What a Question Is Asking · FDE Academy",
    intro: {
      para: "Chapter 1 opened the problem book; this chapter sharpens its first line. The asked line decides everything — answer the WRONG question and every step after is perfect, pointless work. The chapter opens with the message that fooled a whole morning: Amara texts 'how many crates of rolls for Saturday?' and Ben, already mid-count, answers '120 rolls'. 120 is correct and useless — the question asked CRATES, and 120 rolls is 5 crates wearing the wrong unit. The stall's fix is the course's fix: find the question sentence, underline the asking word, name the unit the answer must wear — BEFORE any arithmetic.",
      para2: "The messages keep coming, as messages do. Mr. Osei asks how many MORE crates fit the van (a 'left-over' question wearing division). Rosa asks how long her round takes (a different asking word, a different unit: minutes, not kilometres). Dee asks for 'the Saturday numbers' — a request so vague it is three questions in a coat. Each message teaches the same lesson from a new side: the question sentence can be found (it is usually one sentence), its asking word announces what KIND of answer is wanted, and the unit is printed on the question for anyone who reads for it.",
      para3: "Three lessons carry the chapter. Lesson 1 finds the question sentence and its asking words — how many, how much, how long, which, when — and makes the underline a habit. Lesson 2 teaches the answer's unit (rolls or crates? coins or bottles?) and the sibling questions (total, left, each) that share facts but change answers. Lesson 3 makes the retell (say the question in your own words) and the variant (same facts, different question) into tools, and sends the asked line back into the problem book, sharper than Chapter 1 left it.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The list centres on one idea — the question carries its own answer's description in its asking word and its unit — and every term here serves the finding of it.",
    workedIntro: "The worked examples run the message-morning: a note with the question buried in it (found, underlined, unit named); three sibling questions sharing one fact set (answered three different ways); and the wrong-question catch itself — 120 rolls proposed where 5 crates were asked, and the unit check that fixes it.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Find the question sentence in a note, message or paragraph — usually one sentence, often at the end.",
    "Name the five asking words this course uses most: how many, how much, how long, which, when.",
    "Underline the asking word before solving — the ten-second habit that prevents the ten-hour mistake.",
    "Say what UNIT the answer must wear: rolls or crates, coins or bottles, minutes or kilometres.",
    "Explain the wrong-question trap: a correct number to the wrong question is still a wrong answer.",
    "Sort sibling questions — total, left, each — that share the same facts but want different arithmetic.",
    "Run the unit check: does my answer wear the unit the question asked for?",
    "Retell a question in your own words, shorter than the original, without losing its point.",
    "Handle the vague request ('the Saturday numbers') by turning it into the list of questions it secretly is.",
    "Write a sharper asked line in the problem book — question, asking word, unit — than Chapter 1's version.",
    "Answer a variant question correctly: same facts as before, different asker, different unit, different answer.",
  ],

  familiar: {
    paras: [
      "Monday, and the phone starts early. Amara, at the wholesale market: 'How many crates of rolls for Saturday?' Ben — stock count already open, five crates of 24 fresh in his head — types the answer with the confidence of a man whose arithmetic is correct: '120 rolls.' Send. He is halfway through the second sip of tea when the reply lands: 'Ha. I asked for CRATES. So — how many?' And there it is, the morning's whole lesson in one text: 120 is a perfect answer to a question nobody asked. The question wanted CRATES. 120 rolls ÷ 24 rolls per crate = 5 crates. The arithmetic was flawless; the reading was not; and only one of the two matters to the person waiting.",
      "Dee, tuning StallLine over coffee, collects a second specimen. Mr. Osei's morning message to Ben: 'Van's at 240 kg now. How many more crates fit before the 300 limit?' Ben nearly answers '60' — the space remaining, in kilograms — and Dee taps the message: 'MORE CRATES is the question. Kilograms is the material. The answer wears crates, so the arithmetic is: 60 kg of space ÷ 8 kg per crate = 7.5, and whole crates only — 7.' Two mistakes lived in one message's shadow: the unit (kg vs crates) and the constraint (whole crates). Both were printed on the question. Neither was read.",
      "And then the vague one, because vague ones always come. Dee's own request to Ben: 'send me the Saturday numbers.' Ben stares at it. WHICH numbers? Rolls, buns, juice — counts, prices, takings? Dee laughs when asked: 'That is the point. Half the questions the world sends you are lists of questions wearing a trench coat. The craft is not to guess which one — it is to write the list and send THAT back: numbers of what, in what unit, by when?' Three messages, one morning, and the chapter's whole argument made in the stall's own language: find the question sentence, underline the asking word, name the unit — before touching arithmetic.",
    ],
    transition: "We begin with the finding: the question sentence is IN the message, and it can be hunted.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Finding the question: the sentence, the word, the underline",
      paras: [
        "This lesson makes the finding into a hunt with rules: the question sentence is usually one sentence and often last; its asking word announces the kind of answer; and the underline habit turns both into ten seconds of work before any arithmetic.",
      ],
      concepts: [
        {
          term: "The question sentence — one sentence, often last",
          what: "Almost every real request hides its QUESTION inside a paragraph of setting: context first, ask second. Rosa's note runs three sentences — 'Depot to stall is 2.4 km, stall to bakery 1.8 km, bakery back to depot 3.1 km. The van is slow this week. So how long does my round take at 12 km/h?' — and the question is the LAST sentence, announced by its asking word and its question mark. The habit: read the whole note once for the story, then hunt the question sentence specifically — the sentence that could be answered with a number, a name or a time. Notes from real people bury it; notes from apps print it; either way, the hunt is the same.",
          why: "Because solvers who do not hunt the question end up answering the SETTING: Rosa's note tempts a solver to total the kilometres (7.3 km — true, and not what she asked), the way Amara's message tempted Ben to answer rolls when crates were asked. The question sentence is where the asker's WANT lives; everything else in the note is material for it. Finding it first is the difference between answering the person and answering the paragraph.",
          where: "Every message, note, ticket and request the working world sends; the exam question's final sentence; the customer's rambling description, with the real ask at the end.",
          connects: "The asking word (next concept: the question's announcement); the underline habit (the finding, made physical); the asked line (the book's first line, fed by the hunt).",
          how: "Hunt Rosa's note aloud: read once for the story (a delivery round, a slow van); hunt second for the ask — the last sentence carries 'how long', so THAT is the question sentence; the three distances are its material, not its answer.",
        },
        {
          term: "The asking words — how many, how much, how long, which, when",
          what: "The ASKING WORD is the question's announcement of what kind of answer it wants. The course's working five: HOW MANY counts things with units (crates, bottles, people); HOW MUCH measures amounts — most often money, sometimes quantity ('how much flour left?'); HOW LONG wants a time (minutes, hours, days); WHICH wants a choice from a list (which round is shorter? which supplier?); WHEN wants a moment (when does the van come? when does stock run out?). Each asking word drags its default unit behind it: how many → things; how much → money or amount; how long → time. The word is printed on the question, free of charge, for anyone who reads before computing.",
          why: "Because the asking word is the cheapest wrong-question insurance ever invented: one underlined word, read before arithmetic, kills the whole family of unit mistakes. Ben's 120-rolls answer dies at the underline — 'how many CRATES' underlined would have forced crates into the answer slot no matter what the count said. And the five words cover most of the working world's asks; a learner who can sort questions by asking word can predict the answer's SHAPE before solving it — rolls look like '120 rolls', times look like '40 minutes'.",
          where: "Every question ever texted, asked or printed; the app's prompts; the form's fields, which are asking words with boxes.",
          connects: "The question sentence (the word's home); the unit of the answer (Lesson 2: what the word drags behind it); the sibling questions (how the word changes between siblings).",
          how: "Sort five stall questions by asking word, aloud: 'how many trays of buns?' (how many → 4 trays); 'how much for the juice?' (how much → 36 bottles × 3 coins = 108 coins); 'how long is Rosa's round?' (how long → minutes); 'which round is shorter?' (which → a choice); 'when does the flour come?' (when → a day). Five words, five answer-shapes, predicted before any arithmetic.",
        },
        {
          term: "The underline habit — ten seconds before arithmetic",
          what: "THE UNDERLINE HABIT: before solving anything, underline the question sentence and circle its asking word — on paper, on screen, in the air with a finger if that is what the moment allows. Ten seconds. The underline does three things at once: it lifts the question out of its paragraph (the setting stops shouting); it forces the unit into view (how many CRATES — the word is now in the hand); and it marks the line that will grade the answer (did the final sentence answer THIS?). The habit's rule is strict: NO ARITHMETIC BEFORE THE UNDERLINE. Ben's 120-rolls morning is the habit's poster child — the arithmetic was ready before the question was.",
          why: "Because the underline converts reading from a feeling into a physical act, and physical acts do not get skipped under pressure. The solver who underlines cannot answer the paragraph by accident — the paragraph is not underlined. The ten seconds also buy the unit: the asking word circled is the unit half-decided, and Lesson 2 finishes the job. Dee's version, from the ticket queue: 'I read the ticket once, underline the actual ask, and half my colleagues' bugs become misread tickets, not bugs.'",
          where: "The start of every question, everywhere, forever; the exam paper; the message thread; the meeting where someone asks for 'the numbers'.",
          connects: "The question sentence (what gets underlined); the asking word (what gets circled); the unit check (Lesson 3: the habit's twin at the answer's end).",
          how: "Run the habit on Amara's message, slowly: underline 'how many crates of rolls for Saturday?' — circle HOW MANY (a count) and CRATES (the unit). The arithmetic that follows is now aimed: 120 rolls ÷ 24 = 5 crates. Same numbers as the 120-rolls morning; a different, correct answer.",
        },
        {
          term: "The asked line, sharpened — question, word, unit",
          what: "Chapter 1's asked line gets its upgrade: the line now carries three parts — the QUESTION in one sentence, its ASKING WORD, and the answer's UNIT. The cooler's page, revised: asked — 'how do we get 24+ bottles cold by 10:00?' (a 'how' question; the unit is bottles-at-8-degrees). Rosa's round, as a line: asked — 'how long does the 7.3 km round take at 12 km/h?' (how long; the unit is minutes). The sharpened line's test: a stranger reading ONLY that line could say what a correct answer must look like — its kind (count, money, time, choice, moment) and its unit. If the line cannot pass that test, it is not sharp yet; sharpen before solving.",
          why: "Because the asked line is the question's permanent record — the thing the answer will be graded against — and a soft line grades softly. The three parts also set up the chapter's end-game: the unit check compares the answer against the line, and the retell (Lesson 3) proves the line was understood, not copied. The book grows with the course: every chapter sharpens one line, and by Module 6 the pages are sharper than most professionals'.",
          where: "The problem book's every page from here on; the ticket's title field; the memo's subject line.",
          connects: "Chapter 1's five lines (the line's home); the unit of the answer (the third part, next lesson); the retell (the line, proven owned).",
          how: "Sharpen one soft line, aloud: 'sort out the van' becomes — asked: 'how many more roll crates fit under the 300 kg limit with 240 kg loaded?' (how many; unit: crates). The soft line could be answered five ways; the sharp line admits exactly one answer — 7, and Lesson 2 will earn it.",
        },
      ],
      figure: {
        file: "ps_m1_ch2_fig1_find.png",
        caption: "Figure 1.4 — Finding the question: Rosa's delivery note with the setting sentences faded and the question sentence boxed ('So how long does my round take at 12 km/h?'), its asking word circled (HOW LONG) and its unit named (minutes); the five asking words with the answer-shapes they drag (how many → things · how much → money/amount · how long → time · which → a choice · when → a moment); and the underline habit's rule printed beneath: no arithmetic before the underline.",
        reading: [
          "Reading the picture: the left panel is the note itself — three sentences of setting fading to grey, the question sentence lifted into a box, and the asking word circled inside it; the answer's unit printed beside the box.",
          "Read the centre panel as the word-shelf: the five asking words, each holding the shape of the answer it wants — the shelf a solver visits before arithmetic, not after.",
          "Use the right panel as the rule: the underline habit in one line — question underlined, word circled, unit named — and beneath it the course's first law of solving: no arithmetic before the underline.",
        ],
      },
      exercise: {
        title: "Exercise — Sentence, word, underline",
        task: "Part one: in Rosa's note above, mark the question sentence and its asking word, then predict the answer's unit before any arithmetic. Part two: sort five questions of your own day by asking word (how many / how much / how long / which / when). Part three: sharpen one soft request you actually received this week into a three-part asked line.",
        hint: "Part one: the question is the last sentence; HOW LONG; the unit is minutes (the km are material — the total is 2.4 + 1.8 + 3.1 = 7.3 km). Part three: the soft line 'sort out the van' becomes a how-many question with crates as its unit.",
        solution: [
          "The hunt: question sentence — 'So how long does my round take at 12 km/h?' (last sentence, question mark, could be answered with a time). Asking word — HOW LONG. Predicted unit — minutes (a time, not a distance). The three distances and the van's speed are the question's MATERIAL; 7.3 km of distance and 12 km/h of speed will become minutes only when the arithmetic is aimed at the right target.",
          "My five, sorted: 'how many eggs are left?' — how many (unit: eggs, a count). 'how much did the week cost?' — how much (unit: coins, money). 'how long does the rice take?' — how long (unit: minutes). 'which bag is lighter?' — which (unit: a choice between bags). 'when does the shop close?' — when (unit: a time of day). Five asks, five shapes — each predicted before any computing.",
          "The sharpened line, from this week's real request: soft — 'sort out the van packing'. Sharpened — asked: 'how many more roll crates (8 kg each) fit in the 300 kg van with 240 kg already loaded?' · asking word: HOW MANY · unit: crates. A stranger reading the sharp line knows a correct answer is a whole number of crates — and nothing else will be accepted.",
        ],
      },
    },
  ],

};
