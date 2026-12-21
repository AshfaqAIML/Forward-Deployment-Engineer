// Course 5 (ps) — Module 4 Chapter 1 content, part B: Lesson 2
// (order matters: the chain test and the smallest honest step) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Order matters: the chain test and the smallest honest step",
      paras: [
        "A split is only half the discipline. This lesson teaches the other half: the order of a chain is load-bearing — the reorder test proves it — and every step must be sized honestly: one check per step, never five jobs in one box, never one job in five.",
      ],
      concepts: [
        {
          term: "Dependency order — which step needs which first",
          what: "DEPENDENCY ORDER is the order the hand-offs force. Step B depends on step A when B needs A's answer before it can run honestly: ordering crates depends on counting the shelf, because 'how many crates' is not a question until 'how many rolls' has an answer. A chain's order is not a preference, a habit or a timetable — it is the shape of the dependencies, drawn straight. When people say 'you can't do that until...' they are reading dependency order aloud.",
          why: "Because beginners treat order as decoration — steps get listed in the order they were thought of, or the order that looks tidiest, and the chain breaks in the middle where a step runs with no input. Naming dependencies turns 'what should I do first?' from a guess into a reading: the first step is the one that needs nobody's answer; the last is the one everybody needs.",
          where: "The restock chain; Rosa's route (stops before pay); every recipe (water before rice); every form the market files (count before order, order before invoice).",
          connects: "The chain rule (Lesson 1 — dependencies ARE the arrows); the tie map (Chapter 2 collects every dependency into one drawing); the reorder test (next concept — the proof).",
          how: "Read the restock dependencies: ORDER depends on COUNT (no crate number without a need number); LOAD depends on ORDER (nothing to load until crates are confirmed); SHELVE depends on LOAD (no rolls to shelve until they arrive). Three arrows, one direction, one honest order: count, order, load, shelve.",
        },
        {
          term: "The reorder test — swap two steps and see what breaks",
          what: "THE REORDER TEST asks whether an order is real: swap two steps and ask what breaks. Swap count and order in the restock — order the crates first, then count the shelf — and the order step now runs with no input: 'how many crates, please?' cannot be answered, or gets answered by a guess. Something broke, so the order was load-bearing, and the original order stands proven. If NOTHING breaks — the work runs equally well either way — the two steps never had a dependency, and their order was decoration, free to follow convenience.",
          why: "Because it is the honest test reborn for structure: Module 3 predicted the next case and checked it; the reorder test predicts breakage ('the order step has no input') and checks it by trying the swap in the head. It also sorts real chains from mere lists — a list survives every reorder, which is exactly what makes it a list.",
          where: "Any written plan, before trusting its order; the flow page, before drawing arrows; arguments about 'the right way' to run a morning.",
          connects: "The honest test (Module 3: predict, then check — here predict breakage, then try); the done marker (a swapped-away step leaves the next step starving for input); route branches (Chapter 3: where reorders do NOT break anything, two routes exist).",
          how: "Run it twice: swap COUNT and ORDER — the order step starves (no need number): breaks, order real. Swap COUNT and 'sharpen the pencil' — nothing anywhere starves: the pencil step was free-floating, and its place in any list was always decoration.",
        },
        {
          term: "The smallest honest step — one check per step, not five, not none",
          what: "THE SMALLEST HONEST STEP is the right SIZE for a step: one action, one result, one check — never a box holding five jobs, never a job chopped into five boxes. 'Order the rolls' is one honest step (call Mr. Osei, result: 5 crates confirmed, check: his read-back). 'Order everything' is five jobs in one box — rolls, buns, juice, floats, bags — and its single check ('everything came?') hides five separate failures. But 'pick up the phone' is one job in five boxes — pick up, dial, greet, ask, confirm — and the checks multiply into noise without adding any trust.",
          why: "Because size is where splits go wrong in both directions, and both directions cost: too big, and a failed check cannot say WHICH job failed (the whole box redoes); too small, and the checker drowns in ticks that mean nothing. The beginner's fear-split usually over-chops ('say every tiny move') and the busy expert's laziness usually under-chops ('just do the restock') — the smallest honest step is the discipline between them.",
          where: "Every flow page; recipes (a step is 'fry the onions', not 'make the stew', not 'hold the spoon'); Rosa's stop list (a stop is a stop, not 'drive a bit').",
          connects: "The done marker (one check per box is what makes markers meaningful); Chapter 6 (over-chopped chains fail the step count — efficiency merges them back); the reorder test (mis-sized steps hide dependencies inside their boxes).",
          how: "Size the Saturday work: 'order the rolls' — one action, one result, one check: honest. 'Order the stock' — rolls, buns and juice in one box: too big, split it. 'Ring Mr. Osei's bell' — a fragment of a call that has no check of its own: too small, merge it into the order step.",
        },
        {
          term: "The missing-step hunt — walk the chain, find the gap",
          what: "THE MISSING-STEP HUNT reads a finished chain and hunts the gap before the gap bites: walk box to box and ask, of EVERY arrow, 'what does this step need before it can run — and who hands it over?' When shelving needs labels, and no step makes labels, the hunt has found a missing step — not a mistake in the work, a hole in the PLAN, and plans have holes even when every written step is perfect.",
          why: "Because chains only break at the arrows, and holes live exactly between boxes where nobody looks. The Saturday that fails at half past eight — van loaded, rolls here, no shelf labels — fails on a missing step written nowhere, discoverable only by walking the arrows and asking for inputs. It is the same neighbour-walk honesty as Module 3's missing values: a gap is found by walking from both sides, in this case from each step toward its inputs.",
          where: "Before any big run: festival orders, fair stands, Rosa's double routes; after any failed morning, before blaming the steps that ran.",
          connects: "The chain rule (the walk IS the rule, checked); Chapter 2's tie map (the hunt's findings, drawn); Chapter 5's all-walls check (hunting walls the same way, later).",
          how: "Walk the restock for hidden inputs: SHELVE needs labels — who makes them? Nobody in the chain: a missing step (print labels, after LOAD, before SHELVE) is found and added. COUNT needs the stock card — whose step fetches it? Found: fetch the card, before COUNT. The chain grows honest by one walk.",
        },
      ],
      figure: {
        file: "ps_m4_ch1_fig2_order.png",
        caption: "Figure 4.2 — Order matters, proven both ways: the left panel runs the reorder test — the wrong chain (order first, count later) shows the order step starving with an empty input arrow, marked BREAKS; the right chain (count, order, load) hands 120 rolls into 120 ÷ 24 = 5 crates, marked WORKS. The right panel sizes steps honestly: the too-big box 'order all the stock' split open with five checks tumbling out, the too-small 'ring the bell' fragment, and between them the smallest honest step 'order the rolls — 5 crates confirmed, read-back checked' with its single tick.",
        reading: [
          "Reading the picture: the left panel is the proof that order is load-bearing — follow the empty input arrow into the starving box and read the BREAKS stamp as the reorder test's verdict.",
          "Read the right panel top to bottom as three sizes of the same work: the fat box hiding five jobs under one check, the crumb-sized fragment with its meaningless tick, and between them the honest step holding exactly one action, one result, one check.",
          "Use the whole figure as a checklist when drawing your own chains: run the left test on the order, run the right sizing on every box, and no chain leaves this page unproven.",
        ],
      },
      exercise: {
        title: "Exercise — Test and fix Rosa's pay chain",
        task: "Rosa's Saturday list reads: (1) drive the route, (2) get paid 36 coins, (3) count the stops, (4) check the pay rule — 3 coins per stop. Part one: say which parts of this list are a chain and which are free-floating, using the dependency order. Part two: run the reorder test twice — swap (3) with (1), and swap (3) with (2) — and say what breaks each time, if anything. Part three: resize any wrongly sized step, and hunt one missing step the list needs before it can run.",
        hint: "Part one: the pay chain is count the stops, check the rule (3 × 12 = 36), get paid — driving the route is what PRODUCES the stops, so it feeds the chain's head. Part two: counting stops before driving reads zero. Part three: 'check the pay rule and get paid' may be hiding two checks in one box; the missing step might be recording the stops on the delivery note.",
        solution: [
          "The chain, read honestly: DRIVE THE ROUTE produces the stops; COUNT THE STOPS (12) feeds CHECK THE RULE (3 coins per stop, so 3 × 12 = 36); CHECK hands the expected pay to GET PAID. Driving is a producer at the head; the counting, checking and paying are a chain; nothing here is free-floating.",
          "The reorder test: swap COUNT with DRIVE — the count reads zero, the rule pays 3 × 0 = 0, and Rosa works for nothing: breaks, the order was real. Swap COUNT with CHECK — the check now reads '3 coins per stop, but per how many?' — no input: breaks again. Both swaps starve a step, which is the test's signature.",
          "The resize and the hunt: 'check the pay rule and get paid' carries two checks (rule checked, coins received) in one box — split into CHECK THE RULE and GET PAID, one check each. The missing step: RECORD THE STOPS on the delivery note as they happen — without it, the evening count has no evidence to check against, and the chain's head is a memory. Added before COUNT, the page is honest.",
        ],
      },
    },
  ],

  terminology: [
    ["Step", "One move of work with one visible result and one check that says done — the atom of structured work."],
    ["Step split", "Cutting a big job into a chain of small steps — the work is cut, the problem stays whole."],
    ["Cloud", "A job seen as one big unclear mass — what a step split dissolves; clouds cannot be climbed, only split."],
    ["Chain", "Steps joined by hand-offs, in dependency order — in a chain, order is load-bearing."],
    ["List", "Steps with no hand-offs — order is free, nothing feeds anything, structure is absent."],
    ["Output", "What a step produces and hands over — the next step's input, if the chain is real."],
    ["Input", "What a step needs before it can run honestly — received from the step before it."],
    ["Hand-off", "The passing of an output to the next step's input — the arrow of the chain, and the receipt's subject."],
    ["Chain rule", "One step's output is the next step's input — the test that separates chains from lists."],
    ["Done marker", "The tick, date or squashed box recording that a step's CHECK has run and passed — a receipt, not a feeling."],
    ["Dependency order", "The order the hand-offs force: step B depends on step A when B needs A's answer first."],
    ["Reorder test", "Swap two steps and see what breaks: something starves — the order is real; nothing starves — the order was decoration."],
    ["Load-bearing order", "An order that, when changed, breaks the work — the opposite of free-floating placement."],
    ["Smallest honest step", "A step sized right: one action, one result, one check — never five jobs in one box, never one job in five."],
    ["Missing step", "A step the chain needs but the plan never wrote — found by walking the arrows and asking for inputs."],
    ["Flow page", "The problem book's plan line grown up: boxes for steps, arrows for hand-offs, done markers for checks — Module 4's running artefact, one element per chapter."],
    ["Whole-problem rail", "The line across the top of a flow page carrying the problem, whole and uncut, with its single check at the end."],
  ],

};
