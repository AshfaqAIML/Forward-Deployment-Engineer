// Course 5 (ps) — Module 4 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the step, the split, the order, the page — moving from naming to testing to drawing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what a step is, and give the test for honest size — then run both on 'count the shelf's roll need' and on 'restock the rolls'.", hint: "One move, one visible result, one check. Size is honest when the box holds one action and its check can say done — clouds hold four actions and no check." },
      { q: "B2. The chain rule says one step's output is the next step's input. Name the three hand-offs of the restock chain: count → order → load → shelve.", hint: "Walk the arrows: what does count hand order? What does order hand load? What does load hand shelve? Say each with its number attached." },
      { q: "B3. Rosa's chain reads: drive the route, count the stops (12), check the rule (3 coins per stop), get paid. Which step is the producer, and why does the chain's head need it?", hint: "A producer is a step whose output nobody asked for but everybody uses — the route produces the stops, and without them the count reads zero." },
    ],
    intermediate: [
      { q: "I1. Run the reorder test on this chain: count the need, order the crates, load the van, sign the van slip, shelve the rolls. Swap 'sign the slip' with 'shelve the rolls' — does anything starve? Give the verdict: load-bearing or decoration — and say where the slip could honestly live.", hint: "Ask what each step needs: does shelving need the slip? Does the slip need the shelving? A starve in neither direction means the order was habit." },
      { q: "I2. Ben's festival job reads 'the stall must show 96 buns by ten'. The trays hold 12 buns. Write the whole-problem rail, split the work into the smallest honest steps, and walk one hand-off with its number — the trays needed.", hint: "Rail: the problem whole, with the end-check in the sentence. Steps: count the need, turn need to trays, load, display. The trays needed: 96 needs 8 trays, said as 96 ÷ 12 = 8 under the bridge if the tray rule was tested." },
      { q: "I3. A friend's study plan reads: (1) read everything, (2) do the exam, (3) ask what the exam covers. Run the missing-step hunt and the reorder test, and rewrite the plan as an honest chain with named hand-offs.", hint: "Walk the arrows asking for inputs: reading before knowing what to read feeds nothing; the exam cannot come before the preparation it needs. The rewrite starts where the dependencies start." },
    ],
    challenging: [
      { q: "C1. Dee's team draws their build as: plan the steps, write the code, test the code, ship. She swaps 'test the code' with 'ship' for one release and says: 'Nothing starves on paper — everything starves at 3 a.m.' Explain her two sentences using the chain rule and the done marker, and say which of the four boxes is the real head of the chain.", hint: "On paper, shipping does not need the test's output to PERFORM — the marker does the starving: an untested box hands an unmarked hand-off. The real head is the plan, because every later step consumes it.", hint2: "" },
      { q: "C2. The stock card now reads: 120 rolls and 48 buns for Saturday. Crates hold 24 rolls at 8 kilograms; trays hold 12 buns at 4 kilograms. Write the full flow page for BOTH goods on one rail — steps, hand-offs, done markers — and say the one step whose result the van check reads, with its arithmetic.", hint: "One rail can carry two chains: the rolls chain and the buns chain, sharing the load step. Crates: 120 ÷ 24 = 5; trays: 48 ÷ 12 = 4; the load step hands 5 × 8 + 4 × 4 = 40 + 16 = 56 kilograms to the van check — inside the 300-kilogram wall.", hint2: "" },
      { q: "C3. Amara says: 'A plan you cannot test on paper is a hope, and a page you can test is a rehearsal.' Explain both halves using the tools of this chapter, and say which tool turns a page into a rehearsal for the Saturday restock specifically.", hint: "Test on paper: reorder test, resize test, missing-step hunt — all run BEFORE the morning. Rehearsal: walk the arrows aloud with every hand-off named, so the morning copies the page rather than inventing it.", hint2: "" },
    ],
  },

  revision: [
    "A step is one move of work with one visible result and one check that says done — the atom of structured work.",
    "The step split cuts the WORK, never the problem: the problem stays whole on the rail, and only the work falls into boxes.",
    "The chain rule: one step's output is the next step's input — a split you cannot walk by named hand-offs is a list, not a chain.",
    "Dependency order is the order the hand-offs force: the first step needs nobody's answer; the last is the one everybody feeds.",
    "The reorder test proves order real: swap two steps — something starves, the order is load-bearing; nothing starves, it was decoration.",
    "The smallest honest step is one action, one result, one check — never five jobs in one box, never one job in five.",
    "The missing-step hunt walks the arrows asking for inputs: holes live between boxes, and are found before the morning only on paper.",
    "A done marker is a receipt, not a feeling: no check, no tick; and chains spread whatever they are given — right or wrong.",
    "Module 1 cut the situation into parts (asked, known, unknown, rules); Module 4 cuts the work into steps — the map and the road, facing pages.",
    "The bridge, finished: IF the pattern holds, THEN the step may use the rule — speed bought by a test, never by hope; and the flow page — rail, boxes, arrows, markers, bridge line — is Module 4's artefact, grown one element per chapter.",
  ],

  engineering: [
    "Decomposition is the first half of every engineering job, and Dee's team does it before touching keyboards: the build arrives as a cloud ('ship the new checkout'), and the whiteboard turns it into boxes — plan the steps, write the code, test the code, ship — each box sized at one reviewable change with one check. The rule is the chapter's rule almost word for word: cut the work, never the goal, because a goal split across two teams with no single end-check is how half-features ship.",
    "Hand-offs are interfaces. Between two boxes on a whiteboard, an arrow labelled with the exact thing passed — 'user profile object', not 'stuff' — is the same discipline as a function's input and output in code: the chain rule is what an API contract enforces between teams. Dee's strongest code review comment is the chapter's chain rule in engineer's clothes: 'what exactly does this step receive, and from where?' — because an arrow you cannot name is a gap wearing one.",
    "The reorder test is how engineers find real dependencies. Should the migration run before the deploy, or after? Swap them in the head and ask what starves: a deploy that needs the new table cannot run first — starves, order is load-bearing. Dependency order between jobs is what build pipelines compute automatically every day: step B waits for step A exactly when B consumes A's output, and the pipeline is a flow page that enforces its own arrows.",
    "Done markers are the difference between 'works on my machine' and done: Dee's definition of done is a written one — code, review, tests passed, deployed, monitored — and each item is a check that RAN, ticked by the system, not by mood. A chain of done markers is also the audit trail: when something breaks at 3 a.m., the ticks say exactly how far the truth had been verified before the world moved on — which is why no step may hand over without its receipt.",
    "And the bridge is where this course is heading in the open: 'if the pattern holds, then use the rule' is a cache, a memoized answer, a feature flag's guarded path — trust bought by a test, spent on speed. Engineers who recount everything are as broken as engineers who trust untested shortcuts: the craft is knowing exactly which tests stand behind which shortcuts, and that ledger is what the flow page's bridge line is, in miniature.",
  ],

  answers: [
    { ref: "B1", answer: [
      "A step is one move of work with one visible result and one check that says done; honest size is one action, one result, one check per box. 'Count the shelf's roll need' — one action (count), one result (the need, 120 rolls), one check (the stock card agrees): a step, sized honestly. 'Restock the rolls' — four actions inside (count, order, load, shelve), no single check that could mark it done: a cloud, and clouds are split, never climbed.",
    ] },
    { ref: "B2", answer: [
      "The three hand-offs: count hands ORDER the need — 120 rolls; order hands LOAD the confirmed count — 5 crates, said from the tested crate rule as 120 ÷ 24 = 5; load hands SHELVE the delivery itself — 5 crates riding at 5 × 8 = 40 kilograms, arrived and checked against the slip. Three arrows, three names, three numbers — walked, the chain is a chain.",
    ] },
    { ref: "B3", answer: [
      "The producer is DRIVE THE ROUTE: it stands at the head because its output — the twelve stops — is not an answer to any earlier step's question, yet every later step consumes it. The count reads the stops (12), the check applies the pay rule (3 coins per stop, so 3 × 12 = 36 expected), and the payment consumes that expectation. Without the producer, the chain's head starves at zero — which is exactly what the reorder test found when count was swapped ahead of drive.",
    ] },
    { ref: "I1", answer: [
      "The swap, tested: shelving needs the delivery, not the slip — nothing starves; signing needs the load's numbers, not the shelf's — nothing starves there either. Neither direction breaks: the slip's placement was DECORATION — habit wearing order's coat. An honest home for the slip is anywhere after LOAD, because its inputs are the load's numbers (5 crates, 40 kilograms) and nothing after it consumes its output — the flow page pins it to the load box's own check line, where the numbers are fresh.",
    ] },
    { ref: "I2", answer: [
      "The rail: 'THE STALL SHOWS 96 BUNS BY TEN — end-check: the display counts 96.' The steps: COUNT THE NEED (result 96, check the fair card) → TURN NEED TO TRAYS (result 8 trays, said under the bridge from the tested tray rule: 96 ÷ 12 = 8, check Mr. Osei's read-back) → LOAD (8 trays ride at 8 × 4 = 32 kilograms, inside the wall, check the slip) → DISPLAY (96 buns on the stand, check the display count). The hand-off walked with its number: 96 ÷ 12 = 8 trays — the tray rule's permission, tested crate after crate in Module 3's stair.",
    ] },
    { ref: "I3", answer: [
      "The hunt: 'read everything' has no input saying WHAT everything is — the exam's coverage is missing from before the head; 'do the exam' consumes preparation that no step produced; nothing asks the examiner's question. The reorder test: asking what the exam covers AFTER the exam starves everything — the plan's order was exactly backwards at the head. The honest chain: ask what the exam covers → list the topics (the coverage) → study the topics in order → attempt practice questions → sit the exam — each step feeding the next, the coverage handed to the list, the list to the study, the study to the practice. The friend's plan was a list wearing a chain's clothes; the rewrite turns it into a road.",
    ] },
    { ref: "C1", answer: [
      "Her first sentence, by the chain rule: on paper SHIP does not consume TEST's output to run — the deploy executes fine either way, so nothing starves ON PAPER; the dependency between test and ship is not an input dependency but a MARKER dependency. Her second sentence, by the done marker: the test's output is not a thing the next step needs, it is the RECEIPT the next step must demand — an untested box hands an unmarked hand-off, and the chain spreads it: 3 a.m. is where unmarked hand-offs come due. The real head is PLAN THE STEPS: the code consumes the plan, the test consumes the code's promise, and the ship consumes the tick — pull the plan and every arrow downstream starves, which is what a head is.",
    ] },
    { ref: "C2", answer: [
      "The one rail, two chains, shared load: RAIL — 'the shelf holds 120 rolls and 48 buns by nine, checked by the shelf count.' ROLLS: count (120) → crates (120 ÷ 24 = 5) → load. BUNS: count (48) → trays (48 ÷ 12 = 4) → load. SHARED LOAD: 5 crates and 4 trays together weigh 5 × 8 + 4 × 4 = 40 + 16 = 56 kilograms — handed to the van check, far inside the 300-kilogram wall — → shelve both. The step the van check reads is the SHARED LOAD step: its result, 56 kilograms on the slip, is the single number the wall test reads, and both chains' boxes close behind it. Done markers: card count, crate read-back, tray read-back, load slip, shelf count — five receipts, one rail.",
    ] },
    { ref: "C3", answer: [
      "The first half — a plan you cannot test on paper is a hope: an untested plan's order is unproven (no reorder test), its sizes unexamined (no resize test), its holes unvisited (no missing-step hunt) — so the morning runs a first draft, and first drafts fail. The second half — a page you can test is a rehearsal: run the three tests on paper and the plan has already survived its own worst morning; walk the arrows aloud naming every hand-off and the mouth has run the chain before the hands do. The tool that turns the restock page into a rehearsal is the missing-step hunt plus the arrow-walk: hunt the labels and the card, then say aloud — 120 rolls, 5 crates, 40 kilograms, 120 shelved — until the chain says itself. Amara's sentence, earned: hope is a plan untested; rehearsal is a page rehearsed.",
    ] },
  ],

};
