// Course 5 (ps) — Module 4 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the tie, the bearing, the merge, the together-check — moving from naming to testing to guarding. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what a tie is, in one sentence, and read three ties aloud from the market: the load's, the pay's, and the takings'.", hint: "'A depends on B' — B's answer moves A's answer. The load depends on the crates; the pay depends on the stops; the takings depend on the goods sold and their prices." },
      { q: "B2. Name the tie question, and run it on the SHELF box of the restock page: which answers does the shelf need before it can be checked full?", hint: "The shelf needs the delivery count — from the van plan — and the need number — from the stock card — before 'the shelf is full' can be checked." },
      { q: "B3. Draw Rosa's pay map with its price on the arrow, and read it for a 16-stop Saturday: what hangs on the evening?", hint: "Stops → pay, price 3 coins per stop; sixteen stops hang 3 × 16 = 48 coins on the evening." },
    ],
    intermediate: [
      { q: "I1. The movement test and the two-way check — say what each is, and give one arrow each test refuses.", hint: "Movement test: change the source, watch the target — a neighbour-arrow is refused by silence. Two-way check: test both directions — a two-way street is refused by the double-yes and merged into one step." },
      { q: "I2. Ben says: 'The van's 300-kilogram wall depends on the load — when the load rises, the wall rises too.' Test his tie with the two-way check, and say what the wall really is if it is not a tie.", hint: "Move the load 40 → 304: does the wall move to 304? The wall reads 300 while the verdict changes — the load does not move the wall, the wall answers the load. What answers but never moves is a constraint, and Chapter 5 gives them their own element." },
      { q: "I3. The stall's morning card reads: float 40 coins, rolls 48, buns 24, bottles 12, prices 1, 2, 3. Draw the takings map with prices, say the takings, and run the together-check on it.", hint: "Three arrows into the takings box at prices 1, 2, 3: the takings read 48 × 1 + 24 × 2 + 12 × 3 = 48 + 48 + 36 = 132 coins. Together-check: sources (the card), prices (the deck), arithmetic (recomputed beside the till), in one sitting." },
    ],
    challenging: [
      { q: "C1. Dee's deployment map: the tests hang from the code, the deploy hangs from the tests, the alerts hang from the deploy, and the pager hangs from the alerts. Draw it, find the load-bearing piece, and say — in one sentence each — what a wrong answer in the CODE and in the ALERTS each travels through.", hint: "The code is the trunk: a wrong answer there travels tests, deploy, alerts and pager — four boxes. A wrong alert threshold travels only the pager — one box. Load-bearing: the code; count the arrow-piles, not the loudness.", hint2: "" },
      { q: "C2. The exact-fit load reads 33 crates, 6 trays, 4 packs at 264 + 24 + 12 = 300 kilograms against the 300-kilogram wall. Mr. Osei adds one tray: give the new load, the verdict, and the number of boxes on the map that fell — then say what the map did for the morning that a list would not have.", hint: "One more tray: the trays read 6 + 1 = 7, the load reads 33 × 8 + 7 × 4 + 4 × 3 = 264 + 28 + 12 = 304, and 304 − 300 = 4 over: refused. The boxes that fall: the tray count, the load, the wall verdict — and the van plan downstream. The map shows which boxes fell; a list just says 'no'.", hint2: "" },
      { q: "C3. Amara says: 'Reverse questions walk the arrow backwards; two-way streets point it both ways. Confuse them and you merge honest ties into mush.' Explain the difference using Rosa's pay map and the crate-stacking circle, and say which one the audit uses and which one the deadlock uses.", hint: "Rosa: pay = 3 × stops forward, stops = 36 ÷ 3 backward — one arrow, two walks, direction never changes. Stacking: count depends on stack AND stack depends on count — two arrows, zero walks, direction broken both ways. The audit walks an arrow; the deadlock draws a circle — walking is healthy, circling is a merge order.", hint2: "" },
    ],
  },

  revision: [
    "A tie is read in one sentence: 'A depends on B' — B's answer moves A's answer, and the direction is the whole point.",
    "The tie question asks every piece: 'which answer do you need before you can be answered — and from where?'",
    "A tie map draws it: boxes for pieces, arrows for ties, prices on the arrows — what hangs from what, visible and auditable.",
    "The movement test earns arrows: change the source, watch the target — movement earns, silence refuses, nearness never counts.",
    "The two-way check tests direction: one yes — an honest one-way arrow; two yeses — a two-way street, merged into one bigger step.",
    "The load-bearing piece is the tallest arrow-pile: its wrong answer travels farthest, so its check comes first — care is a budget.",
    "A neighbour is not a tie: pieces that travel together earn nothing — the page's layout is not the world's structure.",
    "What hangs together must be checked together: sources, prices, arithmetic, in one sitting — never a downstream number alone.",
    "A rule sentence is a tie read aloud: the deck holds the tested prices, the map draws what they price — the two books read as one.",
    "The reverse question walks the arrow backwards without changing its direction: pay = 3 × stops forward; stops = 36 ÷ 3 home — and the flow page's second element, the tie lines, is drawn.",
  ],

  engineering: [
    "Dee's whiteboard IS the tie map, and her team's first document on any project is exactly this chapter's drawing: boxes for services, arrows for dependencies, and a price on every arrow — not kilograms but latency, cost, or failure impact. 'What breaks when this breaks?' is the movement test run on a whiteboard, and the diagram with the tallest arrow-pile circled red is the load-bearing piece found honestly — the service that gets the on-call rotation, the redundancy and the extra review, because care is a budget in engineering too.",
    "Dependency direction is the whole discipline of build systems. Dee's pipeline refuses to run step B before step A when B consumes A's output — the reorder test, automated and enforced every hour: swap the steps in the config and the pipeline starves a box visibly, on purpose, in a dry run. The two-way check has its own build-system name — the dependency cycle — and the merge order is the same: a cycle of build steps is one task wearing two steps' coats, and the build tool demands it be merged or refuses to schedule it at all.",
    "The together-check is what code review actually is. A pull request that changes the crate weight from 8 to 9 kilograms is a changed price on an arrow, and the reviewer's job is the map's job: find every box downstream — the load, the wall verdict, the van plan — and check them together, in one sitting, because a downstream number checked alone ('the slip still says 40') is a receipt for a claim about nothing. 'What else depends on this?' is the tie question asked in engineer's clothes, and no changed price ships without its fallen boxes listed.",
    "Reverse questions are database queries. Rosa's evening audit — 36 coins in the box, so 36 ÷ 3 = 12 stops — is Dee's SELECT in market clothes: the data was written forward (stops recorded), and the query walks the arrow backwards whenever the business asks 'given the y, what was the x?' Every report Dee's team ships is a walked-backwards arrow, and the ones that cannot be walked (unpriced arrows, untested rules) are the reports that cannot exist — the data model only answers what the structure lets it.",
    "And the picnic's ice is every production incident Dee has ever been paged for: the failure was almost never in a box — it was in an undrawn arrow, a dependency that mattered and that no map carried. Her team's post-incident ritual is this chapter's missing-tie hunt, word for word: walk every box and ask 'what do you need before you can run — and from where?' — and the fix that ships is rarely code; it is the arrow added to the runbook, so the next on-call engineer inherits the drawing the morning never had.",
  ],

  answers: [
    { ref: "B1", answer: [
      "A tie: 'A depends on B — B's answer moves A's answer.' The load depends on the goods: five crates move the load by 5 × 8 = 40 kilograms. The pay depends on the stops: twelve stops move the pay to 3 × 12 = 36 coins. The takings depend on the goods sold and their prices: rolls sold at 1, buns at 2, juice at 3 — every sale moves the takings, and every arrow points one way.",
    ] },
    { ref: "B2", answer: [
      "The tie question: 'which answer does this piece need before it can be answered — and from where?' The SHELF needs the NEED number (120 rolls, from the stock card) and the DELIVERY (from the van plan — what actually arrived): 'the shelf is full' is a check that compares two sources, which is why the shelf box has two arrows in — and why a full delivery with a wrong need number still fails the check honestly.",
    ] },
    { ref: "B3", answer: [
      "The map: one source box (STOPS) with an arrow into the PAY box, and on the arrow the price — 3 coins per stop, carried on the deck as a tested rule. A 16-stop Saturday hangs 3 × 16 = 48 coins on the evening; the audit's reverse walk reads 48 ÷ 3 = 16 stops, and the delivery note had better read sixteen — one arrow, two walks, and the direction never changed either way.",
    ] },
    { ref: "I1", answer: [
      "The movement test changes one thing and watches another: 'trays → crates' is refused when moving the tray count leaves the crate count unmoved — silence refuses the arrow, because neighbours earn nothing. The two-way check tests both directions of a DRAWN arrow: 'count depends on stack' and 'stack depends on count' both hold — the double-yes refuses the tie as drawn, because a two-way street is one bigger step wearing a tie's coat, and the merge order is given: STACK THE CRATES, one action, one result, one check.",
    ] },
    { ref: "I2", answer: [
      "The two-way check on Ben's claim: move the load — say 40 → 304 kilograms — and ask whether the wall moves. The wall reads 300 while the load changed: the wall does NOT depend on the load. Move the wall (a bigger van) and the load does not care either: nothing moves — no tie at all. What the wall really is: a CONSTRAINT — it answers the load (legal, refused, exact) but never moves with it; Chapter 5 gives constraints their own page element, the wall rail, and the difference between an arrow and a wall is the difference between this chapter and that one.",
    ] },
    { ref: "I3", answer: [
      "The map: three source boxes — rolls 48, buns 24, bottles 12 — with arrows into the TAKINGS box at prices 1, 2, 3 from the deck; the takings read 48 × 1 + 24 × 2 + 12 × 3 = 48 + 48 + 36 = 132 coins. The together-check, in one sitting: SOURCES — the card's counts, read against the till roll; PRICES — the deck's tested rules, read against the price board; ARITHMETIC — 132 recomputed beside the till's own 132; all three agree, and the takings may be marked done — a number with witnesses.",
    ] },
    { ref: "C1", answer: [
      "The map, top to trunk: CODE → TESTS → DEPLOY → ALERTS → PAGER, each arrow pointing down the chain. The load-bearing piece is the CODE: count the arrow-piles — everything downstream hangs from it, and its pile is the tallest. A wrong answer in the CODE travels through tests (false confidence), deploy (ships the wrong thing), alerts (thresholds watching a lying service) and the pager (a human woken by an honest monitor watching a dishonest system) — four boxes, one birthplace. A wrong answer in the ALERTS — a threshold set wrong — travels only the PAGER: one box, and the mistake is found at 3 a.m. exactly once. The guard order falls out of the drawing: code review before deploy automation, and deploy automation before alert tuning — the tallest pile is guarded first, and the drawing says which pile is tallest.",
    ] },
    { ref: "C2", answer: [
      "The added tray: the trays read 6 + 1 = 7, and the load reads 33 × 8 + 7 × 4 + 4 × 3 = 264 + 28 + 12 = 304 kilograms — against the 300-kilogram wall, 304 − 300 = 4 over: REFUSED, on paper, before a single tray is lifted. The boxes that fell: the tray count (its source changed), the load (recomputed whole, 304 where 300 stood), the wall verdict (exact → over), and the van plan downstream (a new fit must be hunted). What the map did that a list would not: a list says 'no — over the limit'; the map says exactly WHICH boxes fell and WHERE the re-plan starts — the tray count — so the morning re-runs from the birthplace of the change, not from the corpse of the verdict.",
    ] },
    { ref: "C3", answer: [
      "The difference, in one sentence each: a reverse question walks ONE arrow backwards without changing its direction — Rosa's pay hangs from her stops, 3 × 12 = 36 forward, 36 ÷ 3 = 12 home, and both walks respect the same arrow. A two-way street is not a walk but a broken direction: stacking and counting each claim the other as source — two arrows, a circle, a page that cannot run. The audit uses the reverse walk: it trusts the arrow and asks the data backwards — honest and closing. The deadlock uses the circle: it waits for an answer from a box that is waiting for its own — frozen until the merge order turns the street into one honest step. Confusing the two makes mush: merging Rosa's arrow would delete the pay rule's audit; circling the stack would delete the morning.",
    ] },
  ],

};
