// Course 5 (ps) — Module 6 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (the translation bench).
// Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 6,
    module: "Module 6 — Introduction to Mathematical Modelling",
    chapter: "Turning Everyday Problems into Mathematics",
    coverTitle: "Turning Everyday Problems into Mathematics",
    coverMeta: [
      "Module 6 — Introduction to Mathematical Modelling · Chapter 2 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's machine — now the inputs must be earned",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 6, Chapter 2: Turning Everyday Problems into Mathematics · FDE Academy",
    intro: {
      para: "Chapter 1 built the machine: inputs with birthplaces, rules stated as sums, an output that answers the question box. But where do the inputs COME FROM? The world does not hand over numbers — it hands over sentences: 'enough rolls for the crowd', 'a busy corner', 'cover the pay'. Chapter 2 is about TRANSLATION: turning the vague words of a real problem into the sharp numbers a machine can eat, without changing what the problem means. It is the least glamorous part of modelling and the one where most models quietly go wrong — because a machine fed a mistranslated question answers the wrong problem fluently.",
      para2: "The chapter works three benches. Lesson 1 sets up the translation bench itself: the problem's words on the left, the machine's numbers on the right, and the discipline of keeping the meaning across. Lesson 2 chooses the UNIT — the same festival question counts in rolls, in crates, or in coins, and the model must know which unit each questioner needs and how to walk between them. Lesson 3 writes the model page's second element, the INPUT ROW: every chosen number with its birthplace, tested for freshness the Module 5 way.",
      para3: "The driving question stays in its box all chapter: how many rolls for the next festival? By the end, its vague words — 'the crowd', 'enough', 'the posters' pull' — have all become dated numbers on the input row, and the machine is one chapter away from rules that tie them.",
    },
    objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The heart of the set is translation — because a model only ever answers the question it was actually fed, and this chapter is where the feeding is done.",
    workedIntro: "The worked examples run three honest translations: 'enough rolls' becoming a dated number with a fence; the posters' pull becoming 8 rolls a street; and the takings question walked all the way down into coins — the example that shows a translation is finished only when the answer wears the questioner's units.",
  },

  objectives: [
    "Say what translation is: carrying a real problem's meaning across from everyday words into the machine's language — numbers, units and named sources — without changing what is meant.",
    "Catch the vague words that hide numbers — 'enough', 'busy', 'soon', 'a lot' — and force each one to name its hidden quantity and its fence.",
    "Write a question in machine words: what is counted, in what units, by when, for whom — so the machine answers the question that was asked.",
    "Choose the unit honestly: rolls for the shelf, crates for the order, coins for the till — and say which unit each questioner needs.",
    "Walk the unit ladder in both directions: 168 rolls ÷ 24 = 7 crates, and back up 7 × 24 = 168 — never rounding without saying which way and why.",
    "Write the input row: every chosen number with source and date, the model page's second element.",
    "Test every input for freshness the Module 5 way: when was it born, what has changed since, and does the change reach the number.",
    "Dress the festival model's inputs fully: the dated 144, the poster's 3 streets, last spring's 24-over-3 pull, the stamped crate, the van's plate.",
    "Recognise a mistranslation by its signature: a fluent answer to a question nobody asked — and fix the translation, not the arithmetic.",
    "Say why translation is where models go wrong most: the arithmetic is checkable, but nobody downstream can see the words that were fed in.",
  ],

  familiar: {
    paras: [
      "The morning after the page opened, Amara slides the festival question across the counter to Ben with one finger on it: 'Before you build rules, translate. Tell me what this box actually asks — in numbers, not in weather.' Ben reads his own question aloud: 'How many rolls should we bake for the next festival, covered to nine, without a wall of day-old waste?' He reaches for the 144 — and Amara stops him. 'WHOSE crowd? WHICH nine? Enough according to whom? The box is full of words pretending to be numbers, Ben. A machine fed those words will grind anyway — machines always grind — and what comes out will be fluent, confident, and about the wrong thing.'",
      "She takes the chalk and draws two columns on the counter slate. LEFT: 'the crowd'. RIGHT: 'last festival's card — 144 sold by nine, dated'. LEFT: 'enough'. RIGHT: 'the shelf covered to nine o'clock, plus growth, minus waste — a fence, not a number'. LEFT: 'the posters' pull'. RIGHT: 'last spring, 3 streets, 24 extra rolls — 24 ÷ 3 = 8 a street, dated'. 'That slanted line between the columns,' she says, 'is the whole job: carry the MEANING across, and nothing else. Get the left column wrong and no arithmetic on earth saves you — because the machine will answer your wrong version perfectly.'",
      "Dee, watching over her coffee, nods the nod of the once-burned. 'The first forecast I ever shipped said a feature would take three weeks. The model was beautiful — it even had fences. But I had translated “make it nice” as “polish the design”, and the manager meant “make it exist”. Three weeks of perfectly checked arithmetic about the wrong noun. The post-mortem wrote itself: fix the translation, not the sums.' Ben copies the two columns into the problem book under the question box — the input row begins tonight, in chalk and doubt, exactly where a model should begin.",
    ],
    transition: "We start at the bench itself: what translation is, and the discipline that keeps the meaning on the crossing.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The translation bench: words on the left, numbers on the right",
      paras: [
        "This lesson sets up the bench. What translation is and why it is the riskiest step in modelling; how vague words hide numbers; how a question is written in machine words; and the one test that catches a bad translation before it costs anything.",
      ],
      concepts: [
        {
          term: "Translation — the same question in two languages",
          what: "TRANSLATION is carrying a problem's meaning from everyday language into the machine's language: numbers with units, named sources, and stated ties. The bench has two columns — words on the left ('enough rolls for the crowd'), numbers on the right ('last festival's card: 144 sold by nine, dated; growth from the posters, fenced') — and the modeller's job is to carry the MEANING across and nothing else. A translation is good when a stranger reading only the right column would rebuild the same question.",
          why: "Because machines do not eat words, and the world does not speak numbers. Between every real problem and every model stands this crossing, and it is one-way traffic in the wrong direction: a mistranslation flows silently into fluent arithmetic that nobody downstream can see through. The arithmetic gets checked in Chapter 6; the translation can only be checked HERE, at the bench, before the machine is fed.",
          where: "Every model ever built: 'the site feels slow' becomes 'page load over 3 seconds, half the users'; 'staffing for the rush' becomes 'customers per hour at peak, dated from last quarter's counts'.",
          connects: "The input row (Lesson 3 — where the right column lives on the model page); the question box (Chapter 1 — the left column's official home); the sense stamp (Chapter 6 — the last chance to catch what the bench missed).",
          how: "Translate the festival box's biggest word honestly. LEFT: 'the crowd'. RIGHT: 'last festival's buyers — 144 rolls by nine, dated last festival — plus this year's poster reach, 3 streets, fenced'. LEFT: 'covered'. RIGHT: 'shelf not empty before nine — floor at last year's 144'. LEFT: 'without waste'. RIGHT: 'day-old rolls under about a crate's worth — wall near 192'. Three words, three right-column entries, and the meaning crossed intact.",
        },
        {
          term: "Vague words hide numbers — 'enough' is not a number",
          what: "Everyday problems arrive dressed in vague words: enough, busy, soon, a lot, plenty, too much. Each one is a NUMBER IN HIDING, with a fence attached: 'enough' means 'at least X by nine' (a floor); 'without waste' means 'at most about Y of day-olds' (a wall); 'a busy corner' means 'last fair's tally plus growth' (a base and a fence). The bench's discipline is to refuse vague words passage: every word that crosses must arrive on the right as a number, a unit, a source, and a date — or as an honest fence where the number is not yet knowable.",
          why: "Because vague words feel like they have been dealt with the moment they are said — 'enough rolls' nods all round the table — while the model underneath them starves. The festival morning near-miss of Module 5 lived inside one vague phrase: 'Saturday is five crates, the usual', where 'the usual' was a number in hiding that nobody fetched. Forcing hidden numbers into the open is the single highest-value move in modelling.",
          where: "Requirements meetings ('it should be fast'); family plans ('leave early enough'); every shopping list ever written by a hungry person.",
          connects: "The question box (Chapter 1 — fences named inside the question); the fence, floor and wall (Chapter 1's terminology — the honest home for what vagueness knows); the assumption stamps (Chapter 3 — where 'a busy fair' is frozen into 'about one extra tray, expiry: the poster list').",
          how: "Un-hide the bakery's three worst: 'enough for the crowd' → 'at least 144 by nine — the floor, from the dated card'; 'the posters will help' → '3 streets × 8 rolls, dated from last spring — about 24'; 'not too much waste' → 'day-olds under about 24 rolls — the wall, from the day-old price'. Each vague word crossed the bench as a number or a fence — none crossed as itself.",
        },
        {
          term: "The question in machine words",
          what: "Before a question can be modelled it must be REWRITTEN in machine words: what is counted (rolls), in what unit (rolls for the shelf, crates for the order), bounded how (floor 144, wall 192), answered by when (order due Thursday, shelf covered to nine o'clock Saturday), and for whom (Ben orders crates; Amara reads coins). The machine-word version is a paragraph long at most, and it contains no word that a stranger could read two ways — because every two-way word is a fork the model will silently take one way while the questioner meant the other.",
          why: "Because the machine answers the question it was fed, not the question that was meant — and the gap between the two is invisible in the arithmetic and fatal in the world. Dee's three-week forecast was a beautiful machine fed 'make it nice' in place of 'make it exist'; the post-mortem fixed the sentence, not the sums. Writing the machine words is cheap; discovering the fork in September is not.",
          where: "The line under the question box on every model page; the acceptance criteria at the top of every serious work ticket; the 'definition of done' a team agrees to before building.",
          connects: "The unworded question (Chapter 1 — written down but still in human words); the unit ladder (Lesson 2 — the machine words name their units); the output (Chapter 1 — the answer must wear the questioner's units because the machine words promised it would).",
          how: "Rewrite the festival question in machine words: 'Choose the bake, in crates ordered Thursday, so that rolls on the shelf from seven to nine o'clock Saturday cover expected demand — floor: last festival's 144; wall: day-old waste under about 24 rolls — for Ben, who orders crates, and Amara, who reads the till.' One paragraph, zero two-way words, and the machine now knows exactly what it owes.",
        },
        {
          term: "Keeping the meaning — the stranger rebuild test",
          what: "A translation is finished only when it passes the STRANGER REBUILD TEST: hand the right column alone to a stranger — no left column, no context — and ask them to say what the original question was. If the stranger rebuilds 'how many rolls should we bake, covered without waste?' from '144 dated, 3 streets, 8 a street dated, floor 144, wall 192, order in crates by Thursday', the meaning crossed. If the stranger rebuilds a different question — sharper, narrower, or kinder than the real one — the translation changed the problem, and the machine is about to answer the stranger's question instead of the market's.",
          why: "Because translations drift in one direction only: toward what is easy to count. 'Covered to nine' quietly becomes 'average Saturday sales', because averages are easier than nine o'clock; 'without waste' becomes 'under 10 per cent spare', because percentages are easier than day-old rolls. Each drift is small, each is fluent, and the sum of them is a model of a different market. The rebuild test is the cheapest detector there is: it needs one stranger and five minutes, and it catches the fork before the machine is fed.",
          where: "Every design review that replays the requirements from the document alone; every contract read back to the client before signing; every order repeated by the cook before the waiter leaves.",
          connects: "The stranger test (Module 5 Chapter 6 — the explanation a stranger can run on a number it never met; here the stranger rebuilds the QUESTION); the auditor's welcome (Chapter 1 — the page invites exactly this challenge); the sense stamp (Chapter 6 — the world's own rebuild test, run too late to be cheap).",
          how: "Run it on the festival translation: give Rosa the right column only — '144 by nine, dated; 3 streets; 8 a street, dated last spring; crates of 24; floor 144; wall 192; order Thursday in crates.' Rosa rebuilds: 'How much do we bake so the shelf holds to nine without a mountain of day-olds?' — the original box, whole. The meaning crossed; the machine may be fed.",
        },
      ],
      figure: {
        file: "ps_m6_ch2_fig1_bench.png",
        caption: "Figure 6.4 — The translation bench. Two columns on the counter slate: the problem's everyday words on the left, the machine's numbers on the right, and a bold slanted line between them labelled CARRY THE MEANING, NOTHING ELSE. Left column, top to bottom: 'the crowd' · 'enough' · 'the posters will help' · 'not too much waste' · 'for the fair'. Right column: '144 rolls sold by nine — shelf card, dated last festival' · 'floor: shelf covered to nine — at least 144' · '3 streets × 8 rolls a street — poster, pinned; spring wave, dated' · 'wall: day-olds under about 24 rolls — day-old price, priced' · 'order in crates by Thursday — for Ben; the till reads coins — for Amara'. Under the bench, the chapter's warning in small print: the machine grinds whatever it is fed, fluently — the bench is the only place the feeding can be checked.",
        reading: [
          "Reading the picture: nothing crosses the bench as itself — every left-column word arrives on the right as a number, a fence, or a named source, and the vague words ('enough', 'not too much') are exactly the ones that arrive carrying fences instead of pretending to be precise.",
          "Trace 'the posters will help' across: it becomes 3 streets times 8 rolls a street — two separate sources (this week's poster, last spring's dated wave) tied into one right-column entry. Translation is often SOURCING in disguise: the bench is where 'help' is forced to say which streets, from which poster, at what dated pull.",
          "Use the under-bench warning as a habit: before any machine is fed, read the right column to a stranger and ask what question it rebuilds. The bench is the cheapest checkpoint in the whole modelling craft — and the only one the arithmetic can never replace.",
        ],
      },
      exercise: {
        title: "Exercise — Work the bench on the staffing question",
        task: "Amara's next question is unwritten: 'How many hands do we need on the stall for the fair Saturday — the rush is brutal, but wages are real money?' Part one: put the question in the question box, naming the fences inside it. Part two: translate the three vague words — 'hands', 'the rush', 'real money' — across the bench, each as a number with a source and a date, or an honest fence. Part three: run the stranger rebuild test on your right column.",
        hint: "Part one: the fences are inside the question — served without queues forming, and wages inside the day's takings. Part two: 'hands' counts people by hour; 'the rush' has a dated tally somewhere (last fair's by-nine sales run is the honest base); 'real money' is a wage rate times hours, fenced against the takings model. Part three: if your stranger rebuilds 'how many staff, when, at what cost', the meaning crossed.",
        solution: [
          "The box: 'How many people-hours on the stall for fair Saturday — the counter never queues past three deep, and wages stay inside the festival takings?' Both fences are named inside the question, exactly as the bakery's box names covered and waste.",
          "The bench: 'hands' → people-hours for the fair window, say seven to nine (the rush window, from the tally's shape); 'the rush' → last fair's by-nine run: 144 rolls moved in two hours — a dated base, fenced with this year's poster growth exactly like the bake model; 'real money' → wage per hour times hours, with the fence 'total wages under the modelled takings', which Chapter 1's juice model already walks: takings at the stall side, pay as a run of stops.",
          "The rebuild: hand over only the right column — window seven to nine, dated 144-by-two-hours base, poster growth fenced, wage rate times hours under takings — and the stranger asks 'how many staff should work the rush, and can the day pay them?' The question came back whole: the translation may be fed to the machine.",
        ],
      },
    },
  ],

};
