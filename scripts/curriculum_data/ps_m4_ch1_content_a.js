// Course 5 (ps) — Module 4 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (the step split: cut the work, not the problem).
// Arithmetic verified in scripts/ps_m4_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Logical and Structured Problem Solving",
    chapter: "Breaking Problems into Smaller Steps",
    coverTitle: "Breaking Problems into Smaller Steps",
    coverMeta: [
      "Module 4 — Logical and Structured Problem Solving · Chapter 1 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 3's bridge — 'if the pattern holds, then...'",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 4, Chapter 1: Breaking Problems into Smaller Steps · FDE Academy",
    intro: {
      para: "Module 3 ended on a bridge. Chapter 7 read the rules and relationships, mounted the last card, and the final line said it plainly: 'if the pattern holds, then...' — and the sentence stopped there, because the IF and the THEN are the hinge of the next module, and this is it. Module 4 is about logical and structured problem solving: breaking the WORK into ordered steps, naming which piece depends on which, comparing the possible routes, deciding with conditions instead of moods, holding every constraint at once, and choosing the route that costs the least work. The bridge sentence gets finished this module, gate by gate.",
      para2: "The stall opens the module on a Saturday morning that goes wrong the old way. Ben, asked to run the restock alone, stands in front of one big cloudy job — 'restock the rolls' — and stalls, because a cloud cannot be climbed. Amara writes one line on the pad: 'What would you do FIRST?' — and the cloud starts to fall apart into steps: count what the shelf needs, turn the count into crates, load the van, shelve the delivery. Each step's answer feeds the next step's question — 120 rolls needed becomes 120 ÷ 24 = 5 crates, five crates become 5 × 8 = 40 kilograms of van load — and the module's first lesson lands: a big job is a chain of small checkable moves, not a cloud.",
      para3: "Three lessons carry the chapter. Lesson 1 teaches the step split itself: what a step is, why the split works, and the chain rule — one step's output is the next step's input. Lesson 2 teaches the discipline the split demands: order is real (the reorder test proves it), steps must be honest in size (one check each), and gaps must be hunted before they bite. Lesson 3 opens the module's running artefact — the FLOW PAGE — the problem book's plan line grown up into boxes, arrows and checks, one element per chapter, six by the diploma at Chapter 6.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the whole module — step, chain, and the flow page — because structured solving is nothing but small steps, honestly ordered, honestly drawn.",
    workedIntro: "The worked examples run the Saturday restock: the chain walked properly from shelf-count to shelving; Rosa's pay chain read off her route; and Ben's first solo attempt, split badly and caught by the reorder test — the failure that teaches why the order of a chain is not decoration.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a step is: one move you can check — one action, one visible result, one test that says done.",
    "Split a big job into a step chain: cut the work, not the problem — the job stays whole, the moves get small.",
    "Run the chain rule on any split: one step's output is the next step's input, or the chain is a list in disguise.",
    "Test a step for honest size: one check per step — not five jobs in one box, not one job in five boxes.",
    "Say why order is real: run the reorder test — swap two steps, and if the work breaks, the order was load-bearing.",
    "Hunt the missing step: walk the chain link by link and ask what each step needs before it can run.",
    "Tell Module 1's parts from Module 4's steps: parts split the SITUATION into known and unknown; steps split the WORK into moves.",
    "Honour Module 3's bridge: 'if the pattern holds, then the step may use the rule' — 24 × 5 = 120 said, not recounted.",
    "Draw the flow page's first elements: boxes for steps, arrows for feeds, done markers for checks that ran.",
    "Run the restock chain end to end: 120 rolls needed, 120 ÷ 24 = 5 crates, 5 × 8 = 40 kilograms loaded, shelf full by nine.",
    "Say what changes in the problem book tonight: the plan line becomes a flow page, and the flow page is this module's artefact.",
  ],

  familiar: {
    paras: [
      "Saturday, quarter to six, and Amara is at the bank when Mr. Osei's van coughs into the street. 'Your morning,' she says on the phone, and hangs up, and the restock is Ben's alone for the first time. He stands in the loading bay with the pad, and the job in his head is one big cloud: RESTOCK THE ROLLS. The cloud does not fit through any door. He stares at it the way Module 1 taught him not to — no question, no knowns, no unknowns — and for a full minute the cloud wins.",
      "Then he hears Amara's voice from a hundred Module 1 mornings ago: 'What is the question DOING?' — and he asks the work version of it: 'What would I do FIRST?' The cloud cracks. First: count what the shelf needs — the shelf takes 120 rolls on a Saturday. Second: turn the need into crates — crates hold 24, so 120 ÷ 24 = 5 crates. Third: load the van — five crates ride at 5 × 8 = 40 kilograms, far inside the 300-kilogram wall. Fourth: shelve the delivery before the shutters go up. Four moves, each one small enough to check, each one feeding the next — and the cloud is gone because it was never real: it was four honest steps wearing one frightening coat.",
      "Dee, arriving for her Saturday coffee, watches him chalk the four moves on the slate and nods at the arrows between them. 'That is the whole of engineering,' she says. 'Big scary thing, cut into small boring things, in an order where each boring thing hands its answer to the next one. My team draws them in boxes before we touch code — the drawing IS the work; the code is just typing.' Tonight Ben's problem book changes for good: the plan line — Module 2's one-line promise — grows into a FLOW PAGE, and this module fills it, element by element, chapter by chapter.",
    ],
    transition: "We begin where every structured solution begins: with the step, and the split that turns clouds into chains.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The step split: cut the work, not the problem",
      paras: [
        "This lesson names the move that saved the Saturday: the step. What a step is, why small beats big, and the chain rule — one step's output is the next step's input. The restock chain is the specimen the whole module keeps returning to.",
      ],
      concepts: [
        {
          term: "Step — one move you can check",
          what: "A STEP is one move of work with one visible result and one check that says done. 'Count the shelf's roll need' is a step: one action (count), one result (120 rolls), one check (the count matches the shelf's Saturday line on the stock card). 'Restock the rolls' is not a step: it is four steps wearing a cloud. The test is size and checkability together — if you cannot say in one short sentence what the move does, and you cannot say what would prove it done, you have not found the step yet.",
          why: "Because big is where fear lives and small is where work lives. A beginner facing 'restock the rolls' stalls, because no first move can be seen inside a cloud; facing 'count what the shelf needs', the beginner moves at once, because one move with one check can be started, finished and trusted. Module 2's step-by-step strategy climbed by addition; this chapter makes the step itself a named, sized, checkable thing — the atom of structured work.",
          where: "Every job the market runs: restock the rolls, build the day's float, plan Rosa's route, load Mr. Osei's van, price the fair order.",
          connects: "The chain rule (steps feed each other); the done marker (Lesson 2 gives every step its check); Module 2's step-by-step strategy (the ladder this lesson turns into atoms).",
          how: "Test the Saturday moves: 'count the shelf need' — one action, one result, one check: a step. 'Order 5 crates from Mr. Osei' — one action, one result, one check: a step. 'Restock the rolls' — four actions, no single check: a cloud, and clouds get split, never climbed.",
        },
        {
          term: "The step split — cut the work, not the problem",
          what: "THE STEP SPLIT turns one big job into a chain of small steps. The rule of the cut: cut the WORK, never the PROBLEM. The problem stays whole — 'the shelf must hold 120 rolls by nine o'clock' is one problem from start to finish — while the WORK falls into moves: count, order, load, shelve. Module 1 broke the SITUATION into parts (what is asked, what is known, what is unknown); Module 4 breaks the WORK into steps. The situation answers 'what am I facing?'; the step chain answers 'what do I DO, in what order?'",
          why: "Because splitting the wrong thing makes the job worse, not better. A problem cut into pieces stops being one true thing (the shelf needs 120 rolls, full stop); work cut into pieces becomes doable. Beginners often split the problem into 'my half, your half' and lose the single check that says the job is truly done — the shelf is either full or it is not, however the work was shared. Split work, share work — but keep the problem whole and its check single.",
          where: "Any job too big to hold in the head at once: the restock, the festival order, the fair stand build, a school project, a trip plan.",
          connects: "Module 1's part split (the situation's parts: asked, known, unknown); the flow page (Lesson 3 draws the split); Chapter 6 (inefficient splits get merged back).",
          how: "Run the cut on the restock: PROBLEM, whole and uncut — the shelf holds 120 rolls by nine. WORK, cut — count the need, turn need to crates, load the van, shelve the rolls. One problem, four steps, and every step keeps the problem's shape: 120 rolls is what the count must find, what the crates must carry, what the shelf must show.",
        },
        {
          term: "The chain rule — one step's output is the next step's input",
          what: "THE CHAIN RULE reads a split honestly: in a working chain, ONE STEP'S OUTPUT IS THE NEXT STEP'S INPUT. The count's output (120 rolls) is the order step's input; the order's output (5 crates, because 120 ÷ 24 = 5) is the loading step's input; the load's output (40 kilograms, because 5 × 8 = 40) is what the van check reads. When you can walk the chain naming each hand-off, the split is a chain. When the hand-offs cannot be named, the pieces are a LIST of jobs, not a chain of steps — useful maybe, but structureless.",
          why: "Because the hand-off is what makes a split logical rather than clerical. A list of jobs can be done in any order and the result is the same; a chain has an order that the hand-offs create, and that order is where the structure — and the safety — lives. The chain rule is also the first taste of the module's bigger theme: steps depend on steps, and Chapter 2 turns those hand-off arrows into named relationships.",
          where: "The restock chain, Rosa's route-and-pay chain, the festival order chain (order, pay, load, deliver), every recipe ever written.",
          connects: "Dependency order (Lesson 2 names the arrows); the tie map (Chapter 2's whole subject); the route branch (Chapter 3: chains can fork).",
          how: "Walk the restock hand-offs aloud: count hands 120 ROLLS to order; order hands 5 CRATES to load; load hands 40 KILOGRAMS to the van check; delivery hands 120 ROLLS to the shelf. Four named hand-offs — a chain, not a list.",
        },
        {
          term: "The done marker — finished means checked",
          what: "A step is finished only when its CHECK has run, and the check passing is marked with a DONE MARKER — a tick, a date, a squashed box on the flow page. 'Count the shelf' is done when the count is written and the stock card agrees, not when the counting-feeling passes. The marker looks like decoration and is not: a chain whose steps are marked done only by feeling carries one uncounted shelf into five crates of wrong order, because the next step trusts the hand-off, and a marker is the hand-off's receipt.",
          why: "Because chains spread whatever they are given — right or wrong. The honest test of Module 3 tested rules before trusting them; the done marker is the same test for work: no check, no mark; no mark, no hand-off. An unchecked step is not ninety per cent done — it is zero per cent trusted, and Chapter 2's tie map will refuse to build on it.",
          where: "Every step box on the flow page; every line of a recipe ('water boiling — check'); Rosa's delivery notes; Mr. Osei's signed load slips.",
          connects: "The honest test (Module 3's predict-then-check, reborn for work); the all-walls check (Chapter 5 runs checks against every wall at once); Module 5's whole subject (checking answers is its own skill).",
          how: "Mark the restock honestly: count 120 rolls written, stock card says Saturday 120 — tick. Order 5 crates confirmed with Mr. Osei — tick. Load reads 40 kilograms on the slip — tick. Shelf shows 120 by nine — tick, and the chain closes with four receipts, not four feelings.",
        },
      ],
      figure: {
        file: "ps_m4_ch1_fig1_chain.png",
        caption: "Figure 4.1 — The restock chain, the module's first specimen: four step boxes (count the need, turn need to crates, load the van, shelve the rolls) joined by named hand-off arrows — 120 rolls handed to the order step, 120 ÷ 24 = 5 crates handed to the load step, 5 × 8 = 40 kilograms handed to the van check — with done markers under each box and the whole-problem rail (shelf holds 120 by nine) drawn across the top.",
        reading: [
          "Reading the picture: the top rail carries the problem, whole and uncut — the shelf holds 120 rolls by nine — because the problem is never split, only the work is.",
          "Follow the hand-off arrows left to right: each arrow is labelled with what one step gives the next — 120 rolls, then 5 crates, then 40 kilograms, then a full shelf — and each hand-off is the chain rule made visible.",
          "Read the done markers as receipts, not feelings: a step's box stays open until its check has run, and the chain is trusted exactly as far as its marks are honest.",
        ],
      },
      exercise: {
        title: "Exercise — Split the float build",
        task: "Part one: Amara's morning float job reads 'build the day's float from the bank bag' — count the bag's coins, keep 40 for the till, note the rest for the safe, sign the slip. Split it into steps, and name each step's one action, one result, one check. Part two: walk the chain rule — name every hand-off, input to output. Part three: say which of your steps, if marked done without its check, would hurt the NEXT step most — and why.",
        hint: "Part one: four steps hide in that sentence — count, keep, note, sign. Part two: the count's output (the bag's total) is the keep step's input; the keep step's output (40 for the till) is checked against the float rule. Part three: the count — everything downstream trusts its number.",
        solution: [
          "The split: STEP 1 count the bag — action: count, result: the bag's coin total, check: total matches the bank slip. STEP 2 keep the float — action: set aside, result: 40 in the till, check: the till reads 40. STEP 3 note the safe amount — action: subtract and write, result: the safe figure on the slip, check: till 40 plus safe figure equals the bag total. STEP 4 sign — action: sign, result: a signed slip, check: Amara's initials beside the bank's.",
          "The hand-offs: count hands the BAG TOTAL to keep; keep hands TILL READS 40 to note; note hands the SAFE FIGURE to sign. Three named arrows — a chain, because each step cannot run honestly until the one before it has handed something true over.",
          "The hurt falls hardest from the count: the keep step trusts the bag total, the note step trusts the keep, and the signature trusts the note — an uncounted bag poisons every box after it. One unchecked step at the head is the whole chain unchecked; done markers are the chain's immune system.",
        ],
      },
    },
  ],

};
