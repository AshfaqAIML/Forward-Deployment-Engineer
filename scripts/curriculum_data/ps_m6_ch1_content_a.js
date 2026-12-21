// Course 5 (ps) — Module 6 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (the model: a machine of chosen numbers).
// Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 6,
    module: "Module 6 — Introduction to Mathematical Modelling",
    chapter: "What Is a Mathematical Model?",
    coverTitle: "What Is a Mathematical Model?",
    coverMeta: [
      "Module 6 — Introduction to Mathematical Modelling · Chapter 1 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 5's diploma — the checked answer hands the pen to the model",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 6, Chapter 1: What Is a Mathematical Model? · FDE Academy",
    intro: {
      para: "Module 5 ended at a diploma and a bridge. The check page was complete — verdicts, ledger, trap deck, estimate box, method table, why line — recited in one breath, and the last line of the recital pointed across the bridge: 'and now the numbers are ours to choose.' Module 6 crosses. Every question the market has answered so far came with its numbers GIVEN: the card said 144, the crate rule said 24, the van said 300. This module is about the questions nobody writes a card for — how many rolls for a festival that has not happened yet, how many buns for a corner pitch nobody has worked, whether the takings cover the posters. A MODEL is the machine that answers them: a small set of chosen numbers, tied by named rules, that turns a real question into a number you can defend to a stranger.",
      para2: "The module opens a week after the diploma, on poster evening. The fair's poster goes up in the market window — next festival, three new streets invited — and Amara asks the question this whole module lives inside: 'How many rolls should we bake?' There is no card. There is no stamp. There is last festival's 144 sold by nine o'clock, last spring's poster pull, a van that holds 300 kilograms, and a shelf that hates waste. Ben reaches for the sketch he wrote at the bridge — 'bake about 144 to 170, chosen, fenced' — and Amara smiles: 'You already built one, Ben. That sketch is a MODEL. Now let us learn to build them properly, because a model built by habit is a model that can be checked, improved, and trusted.'",
      para3: "Seven chapters carry the module, and the problem book grows its fourth page — the MODEL PAGE — one element per chapter: the question box and model line (Chapter 1), the input row with sources (Chapter 2), the assumption stamps with expiry dates (Chapter 3), the rule row (Chapter 4), the answer row with its fences (Chapter 5), the sense stamp and verdict (Chapter 6), and the boundary card that says where the model stops (Chapter 7). Chapter 1 defines the machine itself and opens the page.",
    },
    objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the whole module — the model, the model line, and the defensible number — because this module's answers are not found in the world; they are BUILT, named, and defended.",
    workedIntro: "The worked examples build the module's spine honestly: the festival bake question turned into a first model; Rosa's corner-pitch buns translated the same way; and the van-load question — a model whose whole job is to say 'this does not bind' — the specimen that teaches when a model is worth building at all.",
  },

  objectives: [
    "Say what a mathematical model is: a small machine of chosen numbers, tied by named rules, that turns a real-world question into a number you can defend.",
    "Tell a model from a guess: a guess states a number; a model states the number AND the reasons — chosen inputs, named rules, honest fences.",
    "Name the three parts of every model: inputs (numbers with birthplaces), rules (how inputs tie), output (the number that answers the question).",
    "Recognise the unworded question: the world asks 'how many?' without cards or stamps, and the modeller's first job is to write the question down.",
    "Write the model line: the answer, its reasons, and its fences in one sentence — 'bake 168, because last festival sold 144 and the posters add about 24.'",
    "Say why models exist at all: because decisions must be made BEFORE the world reveals its numbers, and a named machine can be checked, improved, and re-run.",
    "Open the model page: the problem book's fourth page, beside the parts page, the flow page, and the check page.",
    "Distinguish answered questions from modelled questions: 'what does the card say?' is answered; 'what will the crowd want?' is modelled.",
    "Test a number for defensibility: does it survive the stranger's 'says who?' — every input named, every rule stated, every fence drawn.",
    "Meet the module's driving question — 'how many rolls for the next festival?' — and hold it open; every chapter of this module sharpens its answer.",
  ],

  familiar: {
    paras: [
      "Poster evening, a week after the diploma. The fair's bright sheet goes up in the market window with a pin and a promise: NEXT FESTIVAL — THREE NEW STREETS INVITED. Ben reads it twice, feels the old Saturday tingle, and then Amara asks the question from behind the counter, quietly, the way she asks the important things: 'So. How many rolls do we bake?' Ben opens his mouth to say 'five crates, the usual' — the exact words that once cost a festival morning — and stops. Because the usual is not the question anymore. The festival is bigger than ordinary. Last time it was bigger than the time before. And the poster just promised three streets that have never come.",
      "He finds the page in the problem book where the bridge left him: the diploma-night sketch, 'bake about 144 to 170, chosen, named, fenced.' Amara reads it over his shoulder and taps the page. 'Do you know what this is, Ben? It is not a guess — a guess is a number with a shrug. It is not an answer — an answer needs a question that someone wrote down with its numbers attached. This is a MODEL: a little machine of chosen numbers — last festival's 144, the posters' pull, the waste wall — arranged so that when you feed it the question, it hands you back a number you can DEFEND. You built it by instinct on diploma night. This module teaches you to build it on purpose.'",
      "Dee, folding napkins in the corner, looks up the way she does when the shop accidentally does engineering. 'You are about to describe my whole job,' she says. 'Every forecast I have ever shipped is this exact thing: a question nobody can answer yet, a handful of chosen numbers with names on them, a rule or two tying them together, and a fence that says how wrong the answer is allowed to be. We call the finished machine a model, we call the writing of it modelling, and we call the day it meets the world — the day the counts come in — the day of reckoning. Same craft, Ben. Yours just smells better.' Tonight the problem book grows its fourth page, and at the top of it, in box drawn thick: HOW MANY ROLLS FOR THE NEXT FESTIVAL?",
    ],
    transition: "We begin where every model begins: with what a model is, and what makes its number different from a guess.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The model: a machine of chosen numbers",
      paras: [
        "This lesson names the module's central object. What a model is, how it differs from a guess and from an answered question, and the one-sentence form — the model line — that every model's answer takes. The festival bake question is the specimen the whole module keeps returning to.",
      ],
      concepts: [
        {
          term: "The model — a machine of chosen numbers",
          what: "A MATHEMATICAL MODEL is a small machine built from chosen numbers and named rules, built to answer a real-world question the world has not answered yet. The machine has three parts: INPUTS — numbers picked from the world and named with their birthplaces (last festival's 144 sold by nine); RULES — the stated ties between them (each invited street adds about 8 rolls); and an OUTPUT — the number that answers the question (bake about 168). Feed the question in, turn the handle by arithmetic, and the machine hands you a number that is nobody's whim, because every piece of it is named.",
          why: "Because the questions that matter most cannot be answered by reading the world — the festival has not happened yet, the corner pitch has never been worked, the flour bill has not arrived. Without a model, such questions get answered by feelings ('five crates, the usual') or by fear ('better too many than sorry'). A model replaces the feeling with a machine whose parts can be argued with ONE PIECE AT A TIME — which is the only way a disagreement about the future can ever be settled honestly.",
          where: "Every forecast you will ever meet: bake counts, staff rotas, budget estimates, delivery times, a phone battery's last hour, a city's water demand next summer.",
          connects: "The model line (this lesson — the model's answer in one sentence); the unworded question (this lesson — what makes modelling necessary); the model page (Lesson 3 — where the machine is written down); the assumption stamps (Chapter 3 — the inputs that are frozen on purpose).",
          how: "See the machine in the diploma sketch: INPUTS — last festival 144 sold by nine (source: the shelf card, dated), poster pull about 8 rolls a street (source: last spring's wave), crates hold 24 (source: Osei's stamp). RULES — expected rolls = 144 + 8 × streets; crates = rolls ÷ 24. OUTPUT — three streets invited means 144 + 24 = 168 expected, so 168 ÷ 24 = 7 crates. That is the whole machine, and this module builds it piece by piece.",
        },
        {
          term: "Guess versus model — reasons are the difference",
          what: "A GUESS is a number with a shrug: 'maybe 6 crates?' It may be inspired, it may even be right, but it carries no reasons, so it cannot be argued with, checked, or improved — only believed or ignored. A MODEL is a number WITH its reasons attached: chosen inputs, named rules, drawn fences. When a model's number turns out wrong, you can find WHICH piece failed and fix that piece. When a guess is wrong, all you can do is guess again.",
          why: "Because the market's memory holds the difference in one morning: 'five crates, the usual' was a guess wearing work clothes — and Module 5's check page caught it only because a card happened to exist. For the festival question there is NO card to catch anything. The guess would stand or fall alone in September. The model stands on a page where every piece of it can be inspected, doubted, and re-dated — which is why engineers build models instead of making noises about the future.",
          where: "Rosa's old order pads (guesses); the model page (models). A mechanic's 'sounds like the pump' (a guess); the diagnostic chart that names the tests (a model of the fault).",
          connects: "The model line (this lesson — the form that carries the reasons); the check page (Module 5 — a model's parts get checked the same way answers do); the trap deck (Module 5 Chapter 3 — the feels-right number is the first named trap, and a guess is a feels-right number aimed at the future).",
          how: "Put both on the counter for the festival question. GUESS: 'I would say about 7 crates.' MODEL: 'About 7 crates — last festival sold 144 by nine, the posters invite 3 streets, last spring's pull was about 8 rolls a street, so 144 + 24 = 168 rolls, and 168 ÷ 24 = 7 crates exactly; and if the streets disappoint we are safe down to 6 crates.' The numbers are the same. The model can be argued with; the guess can only be nodded at.",
        },
        {
          term: "The unworded question — the world asks without cards",
          what: "Every question before this module came WORD: a card stated the stock, a rule stated the crate, a limit stated the van. Those questions are ANSWERED — read the givens, run the arithmetic, check the answer, done. The questions that open this module are UNWORDED: 'how many rolls for the festival?' has no card, no stamp, no given numbers anywhere in the world. Nobody has written the question down with its numbers attached, because the numbers do not exist yet. The modeller's first job is to WRITE the question — in a box, in plain words — because a question that is not written cannot be answered, only worried about.",
          why: "Because unwritten questions breed the two diseases Module 5 diagnosed: the feels-right answer and the fear answer. The moment the question is written in a box — HOW MANY ROLLS, FOR WHICH CROWD, BY WHAT HOUR? — it becomes specific enough to model: the crowd becomes last festival's dated 144, the hour becomes nine o'clock, and the modelling can begin. Writing the question is not paperwork; it is the first act of turning worry into arithmetic.",
          where: "The question box at the top of the model page; every project brief that starts as 'we need to be ready for the season'; every 'how much will this cost?' asked in a meeting before anyone has written down cost of WHAT, by WHEN.",
          connects: "The model page (Lesson 3 — the question box is its first element); the parts page (Module 1 — asked, known, unknown, rules, plan: the modelling question is the parts page aimed at the future); the translation bench (Chapter 2 — unwritten words like 'enough' get turned into numbers there).",
          how: "Write the festival question honestly: 'HOW MANY ROLLS SHOULD WE BAKE FOR THE NEXT FESTIVAL, so that the shelf is covered to nine o'clock without a wall of day-old waste?' One sentence, and it already names the two fences — covered (the floor) and without waste (the wall) — which Chapter 5 will draw properly.",
        },
        {
          term: "The model line — the number with its reason, in one sentence",
          what: "Every model's answer ends as a MODEL LINE: one sentence that carries the number, its strongest reason, and its fence. 'Bake about 168 — last festival sold 144 by nine and the posters add about 24 — not below 144, not above 192.' The model line is to a model what the check line was to an answer in Module 5: the compressed, signed, portable form. Anyone who reads only the model line still holds the essentials; anyone who wants to argue can pull the thread and reach the whole machine.",
          why: "Because a model that only exists as a sprawl of arithmetic never leaves the notebook — it cannot be said aloud at a counter, pinned to a wall, or repeated by Rosa on a morning run. And a model that shrinks to a bare number ('168') loses its reasons and decays into a guess. The model line is the size at which a model TRAVELS: small enough to say, strong enough to defend.",
          where: "The model line lives under the question box on the model page; it is what Amara says to the flour supplier; what Dee writes in the forecast's summary field; what a captain reads from a bridge.",
          connects: "The check line (Module 5 — claim, road, verdict: the model line is its forward-looking sibling: answer, reason, fence); the answer row (Chapter 5 — where the model line's fences are drawn properly); the why line (Module 5 Chapter 6 — the explanation the model line points back to).",
          how: "Build the festival model line piece by piece: THE NUMBER — bake about 168 (that is 7 crates). THE REASON — last festival sold 144 by nine, and the posters invite 3 streets at about 8 rolls a street, so 144 + 24 = 168. THE FENCE — if the streets disappoint, 6 crates still covers last year's 144; if they overflow, 8 crates is the wall before waste. Number, reason, fence — one sentence, defensible at a glance.",
        },
      ],
      figure: {
        file: "ps_m6_ch1_fig1_machine.png",
        caption: "Figure 6.1 — The model as a machine: the festival question drops into the question box on the left; the machine's three parts are drawn inside — INPUTS (last festival 144 sold by nine, dated; poster pull about 8 rolls a street, dated; crates hold 24, stamped), RULES (expected rolls = 144 + 8 × streets; crates = rolls ÷ 24), and OUTPUT (7 crates, about 168 rolls, with its fences). The handle on the side is labelled ARITHMETIC, because that is all the turning the machine ever needs — the choosing happened before the turning. Around the base, the sentence every model must survive: says who, says why, says how wrong.",
        reading: [
          "Reading the picture: the machine is deliberately drawn with its lid open — a model you cannot see inside is a guess wearing a crank, and this module's whole craft is keeping the inside visible.",
          "Follow one input from left to right: the dated 144 enters, meets the street rule, becomes 168, meets the crate rule, becomes 7 — every number in the machine is either CHOSEN (and named) or COMPUTED (and checkable).",
          "Read the base sentence aloud before you trust any machine, in this market or in any software: a model must be able to say who chose its numbers, why its rules hold, and how wrong it is allowed to be.",
        ],
      },
      exercise: {
        title: "Exercise — Model line or guess line?",
        task: "Four answers are given to the question 'how many buns should Rosa bake for the corner pitch at the fair?'. Part one: say for each whether it is a guess or a model line, and name the missing pieces if it is a guess. Part two: for the best one, pull the thread — list its inputs, its rules, and its fence. (Last fair's corner sold 96 buns by noon; trays hold 12; a busier fair is expected.)",
        hint: "Part one: a guess is a number with a shrug; a model line carries a reason and a fence. Part two: the inputs are the dated 96 and the tray rule 12; the rule is trays = buns ÷ 12; the fence is about busier — up from 8 trays, not above about 10.",
        solution: [
          "A GUESS is 'maybe 9 trays' and 'we always do 8' — numbers with a shrug, or with a habit standing where a reason should be. A MODEL LINE is 'bake about 9 trays — the corner sold 96 by noon last fair, that is 96 ÷ 12 = 8 trays, and a busier fair adds about a tray — not above 10, because day-old buns sell at half.' The guesses cannot be argued with, only believed; the model line can be pulled apart and improved.",
          "Pulling the thread of the model line: INPUTS — 96 buns by noon (source: last fair's tally, dated); trays hold 12 (source: the tray rule); 'busier' worth about one tray (source: the fair's own poster, honestly vague). RULES — trays = buns ÷ 12, growth added before dividing. FENCE — the floor is 8 trays (last fair, exactly), the wall is 10 trays (waste at half price), the chosen point 9. Every piece named — that is the machine, open-lidded.",
        ],
      },
    },
  ],

};
