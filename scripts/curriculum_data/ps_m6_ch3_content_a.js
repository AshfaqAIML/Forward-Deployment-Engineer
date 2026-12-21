// Course 5 (ps) — Module 6 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (the variable: the number allowed to change).
// Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 6,
    module: "Module 6 — Introduction to Mathematical Modelling",
    chapter: "Choosing Variables and Assumptions",
    coverTitle: "Choosing Variables and Assumptions",
    coverMeta: [
      "Module 6 — Introduction to Mathematical Modelling · Chapter 3 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 2's input row — now the row learns to move and to freeze",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 6, Chapter 3: Choosing Variables and Assumptions · FDE Academy",
    intro: {
      para: "The input row from Chapter 2 is dressed and dated — but it is drawn as a still life, every number sitting still. The real world is not still: the posters may reach three streets or six or none, the weather may hold or break, prices may stay flat or climb with the flour bill. Chapter 3 is about the two moves a model makes on moving ground: it lets some numbers MOVE on purpose — the VARIABLES — and it freezes other numbers on purpose — the ASSUMPTIONS. Everything else in modelling stands on these two choices, because a model with no variables cannot answer 'what if', and a model with no frozen numbers cannot answer anything at all.",
      para2: "Lesson 1 sets the festival model's variable: the number of streets the posters reach, s — free to move between 0 and 6, with the honest range written down and defended. Lesson 2 freezes the model's assumptions: weather holds, prices stay flat, no rival stall, crates stay 24 — each one frozen on purpose, because a model that freezes nothing computes nothing. Lesson 3 gives every frozen number an EXPIRY DATE and writes the model page's third element, the STAMP ROW: the assumptions in stamp form, named, sourced, dated and re-checkable, exactly the way Mr. Osei's crate rule has carried its stamp since Module 2.",
      para3: "The driving question sharpens again: with the street variable set honestly, the model stops saying 'about 168' and starts saying '168 at three streets, 144 at none, 192 at six — the corridor is drawn by the variable's own range.' The corridor you met as fences in Chapter 1 turns out to be something better: the shadow of an honest variable.",
    },
    objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The heart of the set is the pair the whole chapter stands on — the variable that moves on purpose, and the assumption that is frozen on purpose — plus the stamp and the expiry, which keep the freezing honest.",
    workedIntro: "The worked examples set the festival model's variable honestly, write the weather stamp in full, and follow the price stamp to the flour bill — the example that shows what an expiry date is for: it is the difference between a model that breaks silently and a model that wakes up on time.",
  },

  objectives: [
    "Say what a variable is in a model: a number the model lets move on purpose, so it can answer 'what if' — and name the festival model's variable, s, the streets the posters reach.",
    "Set a variable's range honestly: s from 0 to 6, with the range defended from evidence, not from mood.",
    "Distinguish a variable from a given: givens are read from the world, variables are set by the modeller — and both are written on the page with their birthplaces.",
    "Say what an assumption is: a number frozen on purpose so the model can compute at all — weather holds, prices flat, no rival stall, crates stay 24.",
    "Explain why models must freeze: without frozen numbers every run dissolves into 'it depends', and nothing is ever answerable.",
    "Write a full assumption stamp: name, value, source, expiry — the four parts every frozen number carries from now on.",
    "Carry inherited stamps honestly: Osei's crate rule is an assumption the model inherited, and the page says so with its original source.",
    "Give every stamp its expiry date: the weather stamp expires on the festival-eve forecast; the price stamp expires at the flour bill.",
    "Run the re-check ritual: at each expiry, re-read the source, re-freeze or re-cut the number, and write the new date.",
    "Write the model page's third element, the stamp row — and say why 'we assume' is a confession of craft, not a weakness.",
  ],

  familiar: {
    paras: [
      "The fair's organiser, Ms. Ifeoma, stops by the counter with the poster under her arm and a question for the page: 'Your model says about 168. I am printing the posters tonight — for how many streets?' Ben looks at the input row: STREETS — 3 — the fair's poster, pinned this week. But Ms. Ifeoma is holding the number in her hand like a dial: 'We could print for 3 streets. We could afford 6. If the rain comes, nobody walks from anywhere, and the streets might as well be 0.' The row's still-life number turns out to be the one thing on the page that MOVES.",
      "Amara turns Ben's chalk sideways and draws a dial on the slate: STREETS, with notches from 0 to 6. 'This is your model's VARIABLE, Ben — the number you let move on purpose, so the page can answer Ms. Ifeoma's “what if” instead of just nodding once. At 0 streets the model says 144 — last year, held. At 3 it says 168 — the honest promise. At 6 it says 192 — the full print run. The corridor we drew as fences in Chapter 1? It was never a wall drawn by hand — it is the variable's own shadow.' And beside the dial she writes the other half of the chapter: 'And while the streets move, the weather must HOLD, the prices must FREEZE, the crates must STAY 24 — because a model that lets everything move answers nothing. The trick is choosing what moves and what freezes — on purpose, in writing.'",
      "Mr. Osei leans in, reads the slate, and does the Osei thing: he takes out his stamp — the one that says 24 ROLLS on the crate line, the stamp Ben's models have been leaning on since Module 2. 'You have been borrowing my stamp for two modules, young planner,' he says. 'Tonight you learn what it costs. A stamp is a promise: I checked the line, the line holds, and when the line changes, the stamp dies and a new one is cut. Your weather, your prices, your no-rival — those need stamps too. And every stamp needs a date when it gets re-checked — an expiry — or it is not a stamp, it is a souvenir.' The stamp row begins tonight, in chalk and borrowed discipline.",
    ],
    transition: "We begin with the move: the number a model lets travel, on purpose, inside a range it can defend.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The variable: the number allowed to change",
      paras: [
        "This lesson sets the model's dial. What a variable is and why models need one; how a range is chosen from evidence; how a variable differs from a given; and the discipline of writing the range on the page so every 'what if' has somewhere to land.",
      ],
      concepts: [
        {
          term: "The variable — the number the model lets move",
          what: "A VARIABLE is an input the model deliberately lets move, so it can answer questions that begin 'what if'. The festival model has one: s, the number of streets the posters reach. Written as a dial with notches — s = 0: rain day, nobody walks, the model says 144; s = 3: the honest print run, 144 + 8 × 3 = 168; s = 6: the full poster budget, 144 + 8 × 6 = 192. The model's answer is no longer a number; it is a MACHINE THAT RETURNS A NUMBER FOR EACH SETTING OF THE DIAL — which is what 'model' has meant all along.",
          why: "Because the questions that reach a model are rarely 'how much?' alone — they arrive as 'how much if the posters reach further? what if it rains? what if we print for six streets?' A model with no variables is a photograph: it answers exactly one question, once. A model with a variable is a lever: Ms. Ifeoma can ask the page what each print run would mean, in rolls, before she spends a coin on ink.",
          where: "Every planning conversation: 'what if we hire one more? what if the campaign doubles? what if the train is late?' — each 'what if' is a hand reaching for a dial.",
          connects: "The range (this lesson — where the dial stops); the corridor (Chapter 1's fences — the variable's shadow, revealed); the rule row (Chapter 4 — the variable is the rule row's moving part).",
          how: "Turn the festival dial: at s = 0, expected rolls = 144 + 8 × 0 = 144; at s = 1, 144 + 8 = 152; at s = 3, 144 + 24 = 168; at s = 6, 144 + 48 = 192. Each notch is one multiplication and one addition — and the whole ladder of answers is the model line's 'about 168' with its family tree attached.",
        },
        {
          term: "The range — where the dial stops, defended",
          what: "A variable's RANGE is the honest span it may move across: the festival's s runs 0 to 6. Zero is real — a rain day reaches no streets at all. Six is real — the poster budget covers six streets' printing, and Ms. Ifeoma says so in writing. The range is not a guess and not a wish: BOTH ENDS ARE DEFENDED — the low end by a dated possibility (last spring's rained-off wave reached, in effect, no one), the high end by a budget line (the print run's actual cost ceiling). A variable with an undefended end is a dial with a missing notch: it will be turned there anyway, and the model will answer as if it knew.",
          why: "Because every 'what if' question lands somewhere on the dial, and the model's honesty at the ends is where trust is won or lost: say '7 streets' to the festival model and it will happily compute 144 + 56 = 200 — fluent, confident, and built on a notch that does not exist. The range is the page's way of saying where the model KNOWS and where it merely extrapolates.",
          where: "Budgets (0 to ceiling), staffing (no one to full roster), timelines (best case to worst case) — every serious plan names its ends.",
          connects: "The corridor (Chapter 1 — floor and wall are the range's ends, expressed in the answer's unit); round toward the danger (Module 5 Chapter 4 — the ends are where danger rounds); the boundary card (Chapter 7 — where the range ends, the model's responsibility ends).",
          how: "Defend the festival's ends in writing: LOW END, s = 0 — 'a rain day reaches no streets; last spring's rained-off wave witnessed it' — dated. HIGH END, s = 6 — 'the print budget covers six streets; Ms. Ifeoma's sheet, dated this week.' Both ends named, both sources on the row, and the dial has no ghost notches to answer from.",
        },
        {
          term: "Variable versus given — set, not read",
          what: "Every number on the model page is one of three kinds: a GIVEN, read from the world (the card's 144, the van's 300); a VARIABLE, set by the modeller inside a defended range (the streets, 0 to 6); or an ASSUMPTION, frozen by the modeller and stamped (weather holds, prices flat). The confusion to avoid is dressing a variable as a given: 'the posters reach 3 streets' sounds read-from-the-world — the poster exists — but 3 is a CHOICE, Ms. Ifeoma's print run, and choices get ranges and reasons, not birthdates pretending to be facts.",
          why: "Because when a choice wears a fact's clothes, the model inherits a false confidence: nobody challenges a fact, but choices are exactly what the page exists to argue about. The September post-mortem will ask 'why did we say 168?' and the honest answer is 'because the print run chose 3 streets, inside a range of 0 to 6' — a sentence that names an accountable choice, not a weather report.",
          where: "Every forecast's inputs: last quarter's sales (given); next quarter's ad spend (variable, chosen inside a budget range); the conversion rate held flat (assumption, stamped).",
          connects: "The input row (Chapter 2 — the row's ranking now gains a fourth column: kind); the stamp row (Lesson 3 — assumptions get their own element); the rule row (Chapter 4 — rules tie givens, variables and stamps together).",
          how: "Re-label the festival row honestly: 144 rolls — GIVEN (card, dated); s = 0 to 6 — VARIABLE (chosen by the print run, range defended); 8 rolls a street — GIVEN-with-doubt (spring wave, dated, fenced); crate 24 — ASSUMPTION (Osei's stamp, inherited); weather holds — ASSUMPTION (to be stamped, this chapter). Five numbers, three kinds, and the page finally says which of its numbers the world wrote and which the market chose.",
        },
        {
          term: "The range written down — every 'what if' lands somewhere",
          what: "The variable and its range are WRITTEN on the model page, beside the question box: 's = streets the posters reach, 0 to 6'. Written, because the range is a public promise about what the model will answer: any 'what if' inside 0 to 6 gets a number the page stands behind; any 'what if' outside it gets a refusal — 'beyond my range; re-cut me with new evidence' — which is the most honest sentence a model can say. An unwritten range answers everything fluently, including the questions it has no right to.",
          why: "Because the failure mode of models is not wrong arithmetic but silent extrapolation: ask an unwritten model about 10 streets and it computes 144 + 80 = 224 with a straight face — no notch, no witness, no defence. The written range is the boundary between the model's knowledge and its mere machinery, drawn by the modeller before anyone asks.",
          where: "The dial line beside the question box; the valid range in every instrument's specification — a thermometer outside its range does not read low, it reads nonsense.",
          connects: "The boundary card (Chapter 7 — the range's elder sibling, grown into a whole element); the refusal habit (this lesson — 'beyond my range' is a model's right and duty); the corridor (Chapter 5 — the answer row drawn from the range's ends).",
          how: "Write it and use it: 's: 0 to 6, set by the print run.' Asked 'what if 10 streets?', the page answers: 'Beyond my range — 10 streets is outside the print budget; re-cut the variable with Ms. Ifeoma's next sheet, and until then 192 stands as the full answer.' The refusal is written on the page in advance, so the model never has to improvise its honesty.",
        },
      ],
      figure: {
        file: "ps_m6_ch3_fig1_dial.png",
        caption: "Figure 6.7 — The variable dial. A large chalk dial on the counter slate: STREETS, notched from 0 to 6, with the model's answer written beside each notch — 0 → 144 (rain day, last year held), 1 → 152, 2 → 160, 3 → 168 (the honest print run), 4 → 176, 5 → 184, 6 → 192 (the full budget). Beyond the 6 notch the slate is deliberately blank, and a small sign reads: BEYOND THE RANGE, THE MODEL REFUSES — RE-CUT WITH EVIDENCE. Under the dial, the two ends defended in writing: LOW — 'a rain day reaches no streets — spring's rained-off wave, dated'; HIGH — 'the print budget covers six streets — Ms. Ifeoma's sheet, dated this week.' And beside the dial, half-drawn, the corridor from Chapter 1 appears as the dial's own shadow: floor 144, wall 192.",
        reading: [
          "Reading the picture: the answers march up the dial in steps of 8 — 144, 152, 160, 168 — which is Module 3's arithmetic sequence wearing a poster budget; each notch is one street's pull, added to the same dated base.",
          "Notice the blank beyond 6: it is the most important mark on the slate. A model's honesty is not in the numbers it gives but in the questions it refuses — and the refusal is written before the question is asked.",
          "See the corridor reappear: the floor and wall you met as fences in Chapter 1 are drawn here as nothing but the dial's ends in answer's clothing — 0 streets gives the floor, 6 streets gives the wall, and the variable was the fence-maker all along.",
        ],
      },
      exercise: {
        title: "Exercise — Set Rosa's variable honestly",
        task: "Rosa's corner-pitch model from Chapter 2 said 'a busier fair' and froze it into 'about one extra tray'. Ms. Ifeoma offers Rosa a choice too: the corner pitch can face the main walk (busy) or the side lane (quiet), and the fair may run a shuttle from the bus station that adds pass-by traffic. Part one: name Rosa's variable and set its range, defending both ends. Part two: what did Chapter 2's 'about one tray' actually do to this variable? Part three: a friend says 'just use the average of busy and quiet.' Refuse, with reasons.",
        hint: "Part one: the natural variable is the pitch-and-shuttle setting — say p, from quiet-no-shuttle (the low end: last fair's own 96 witnessed) to busy-with-shuttle (the high end: defended by what evidence exists, honestly thin). Part two: it FROZE the variable at 'about one tray' without saying so — a choice wearing a fence. Part three: the average of two settings is a setting that exists on no fair day — the dial has notches, not blends.",
        solution: [
          "The variable: p, the pitch-and-shuttle setting. Range defended: LOW — quiet lane, no shuttle: the corner's own dated 96 by noon (last fair was exactly this setting — a direct witness). HIGH — main walk with the shuttle: the evidence is thin, and honesty says so — the wall is 'the tallies we have, plus the shuttle's promise, fenced wide': about 120 buns, marked 'thin witness, expiry: the shuttle's first Saturday counts.' The range is 96 to about 120, with the thin end flagged, not hidden.",
          "Chapter 2's 'about one tray' froze p at 'busy-ish, one tray of growth' without naming the choice: it was a variable wearing a fence's clothes — a reasonable first cut, but invisible as a decision, so nobody could argue with the setting, only with the arithmetic around it.",
          "The refusal: the average of busy and quiet is a pitch that exists on no fair day — 'just use the average' answers a question nobody asked, with a number no notch produces. The dial has settings; the model returns an answer PER SETTING; the page's job is to let the choice of setting be argued about in the open — which is exactly what Chapter 2's quiet freeze prevented.",
        ],
      },
    },
  ],

};
