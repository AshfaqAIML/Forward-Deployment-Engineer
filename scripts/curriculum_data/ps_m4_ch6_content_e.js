// Course 5 (ps) — Module 4 Chapter 6 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the counter, the trust, the trade, the diploma — moving from pricing to crowning to reciting. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say the definition of efficiency, both halves, and price the five-crate stock-take both ways: the counting way and the rule way.", hint: "Fewest steps at the SAME trust. Counting: 24 + 24 + 24 + 24 + 24 = 120, five steps, eyes on every roll. Rule: 24 × 5 = 120, one step, stamped card — same answer, same trust, 5 against 1." },
      { q: "B2. Name the counter's three counting rules, and say which one the plan '4 steps' breaks when it forgets the all-walls check.", hint: "Count every move, every check, every recount — the forgotten all-walls check (5 wall-readings) breaks the second rule, and the honest morning reads 9, not 4." },
      { q: "B3. Rosa's long Saturday reads 16 stops at 3 coins a stop. Give both routes' answers and counters, and say what the cross-check costs and buys.", hint: "Rule: 3 × 16 = 48, counter 1. Counting: sixteen threes, counter 16. The cross-check — counting the actual coins — costs 1 step and buys the difference between the rule's answer and the box's answer." },
    ],
    intermediate: [
      { q: "I1. A new supplier's crates measure 26 rolls each, and the old card says 24. Price the stock-take honestly for the new supplier, and say what the trust clause demands before the one-step route is ever legal again.", hint: "The old stamp does not cover the new crates: the honest price is the counting way until the new card is earned — 26 rolls a crate means five crates read 26 × 5 = 130, not 120, and the one-step route is a gamble until its own test runs." },
      { q: "I2. Explain the honest trade with the exact-fit recount: what does the 1 extra step buy, when is it worth its price, and when could a page honestly skip it?", hint: "It buys the difference between 300 exactly and 304 refused — worth its price whenever the morning rides on exact (zero slack). A page could skip it only when the reading is ROOM with margin, and even then, Module 5 will have opinions." },
      { q: "I3. The module's crowning order is: walls, goal, counter. Explain why the counter comes last, using the fastest route to the wrong shelf.", hint: "Illegal is not cheap — it is nonexistent; a route that misses the goal is not fast — it is wrong. The optimized wrong shelf is the fastest way to be wrong at scale: the counter crowns only survivors, because its number only means anything about routes that are legal and desirable." },
    ],
    challenging: [
      { q: "C1. Dee's script processes 1,200 records: the naive way reads 1 step per record (counter 1,200); the batched way reads 40 batches at 30 steps each (counter 1,200)... check the arithmetic, and find what the batching actually saves when each step costs the same.", hint: "Careful with the given numbers: 40 × 30 = 1200 — the batched way's counter reads the SAME. The real saving is not in step COUNT but in step PRICE: a batch step is cheaper than a record step (one database round-trip per batch, not per record). The lesson: counters count steps, and prices price them — and sometimes the efficiency is in the price per step, not the count.", hint2: "" },
      { q: "C2. The stock-take's year-bill: 10 chained additions a week, every week, against the rule way's 1 step once stamped. Give the year's two totals, the difference, and say what the difference is IN, using evenings of stock-take as the unit.", hint: "Hand: 10 × 52 = 520 steps a year. Rule: 52 steps a year. Difference: 520 − 52 = 468 steps — and at about 10 additions to the evening, 468 steps is roughly 47 stock-take evenings a year spent counting what a card already knew.", hint2: "" },
      { q: "C3. Recite the diploma, and then defend it against the charge that it is bureaucracy: 'six elements, a wall rail, a counter — my grandfather ran a stall on a handshake.' Answer with the module's own tools, and say what the handshake actually was.", hint: "The grandfather's handshake was the six elements, unspoken: he knew his walls (the cart's limit), his steps, his regulars' ties, his forked roads, his gate rules and his prices — the page is not bureaucracy; it is the handshake, written down so it survives the handshake's owner. Bureaucracy is elements that buy nothing; the diploma's elements each bought something first.", hint2: "" },
    ],
  },

  revision: [
    "Efficiency is fewest steps at the SAME trust — the same answer, honestly earned, for less work.",
    "The step counter prices work: every move, every check, every recount — uncounted work is invisible until it is late.",
    "The trust clause: every shortcut points at the test that bought it — a step removed by skipping the trust is a gamble, not a saving.",
    "Counting everything: the all-walls check is 5 steps, the recount is a full re-walk — and the honest morning counts them in.",
    "Accuracy before speed: a fast wrong answer is the slowest route of all — 1 step plus everything, forever.",
    "The honest trade: some extra steps are purchases — recounts and checks that buy what the goal needs; price them, keep the ones that pay.",
    "The lazy route is the uncounted route: 'it works' is unfalsifiable until the year-bill shows — 468 steps is not a feeling.",
    "Crowning under ties: walls first, goal second, counter last — the counter is the page's footer, never the morning's gate.",
    "The flow page's six elements, complete: boxes, ties, branches, gates, walls, counter — and the diploma recites them in one breath.",
    "The bridge: the page is written, and Module 5's honest inspector — checking, correcting, improving — is standing at the other end, asking 'who checked, and what would catch it if the page were wrong?'",
  ],

  engineering: [
    "Algorithm choice is this chapter, wholesale. Dee's data pipeline can process records one at a time (counter: one step per record) or in batches (counter: one step per batch) — and the engineering question is never 'which is faster' in the abstract, but 'which is fewer steps at the same trust': does batching change the failure behaviour (a bad record poisoning its whole batch — a wall!), does it complicate the retry path (a purchase), does the trust survive? The counter is the first draft of every performance conversation her team has ever run.",
    "Caching is the trust clause made fast. The one-step answer that skips the database read is legal ONLY because a test stands behind it — the data was validated when written, the invalidation rule runs when it changes, and the cache's stamp is exactly as trustworthy as the test that earned it. 'Probably fine' is not a cache strategy; it is a gamble wearing the word 'efficient', and production finds out at the customer's screen. Every cache hit is a shortcut pointing at the test that bought it — Module 3's whole deck, running at nanosecond scale.",
    "Testing is the purchase review. Dee's team prices its checks honestly in step units: the unit test suite costs 4 minutes per commit and buys the difference between 'the code says it works' and 'the tests say it works'; the manual regression pass costs 2 hours and buys coverage the suite has not earned yet. The review's honest piles — purchases that pay, purchases of faith, missing purchases — are the same piles as the chapter's, and the retire/keep/buy decisions are made in exactly the same ink: what does it buy, and what does the goal need.",
    "And the fast wrong answer is every production incident's opening line. 'We shipped it quickly' reads, after the fact, as 'the counting way was skipped, the card was unstamped, and the morning paid the difference': the wrong number travelled further and faster than a slow mistake could, because nothing downstream was suspicious yet. The counter's honest invoice — 1 step, plus the rollback, plus the fix, plus the trust repair — is the postmortem's first slide, and every term on it is a real morning. Accuracy before speed is not a slogan; it is arithmetic.",
    "The diploma, in Dee's world, is the design document's spine: walls (the requirements and budgets), boxes (the plan), ties (the dependencies), branches (the options considered), gates (the decision rules), counter (the cost estimate) — and the page that carries all six survives its author, which is the point: the handshake ran the stall until the handshake's owner took a holiday, and the page is the handshake, written down. Module 5's inspector is the reviewer who re-tests the stamps — and the course is walking there next, exactly as the bridge says.",
  ],

  answers: [
    { ref: "B1", answer: [
      "Efficiency: FEWEST STEPS, at the SAME TRUST — both halves, always. The stock-take: counting way — 24 + 24 + 24 + 24 + 24 = 120, five additions, five honest eyes on real rolls; rule way — 24 × 5 = 120, one multiplication, legal because the crate card's honest test ran in Module 3 and the stamp stands. Same answer, same trust: the rule way wins 5 to 1, and the page records both counters.",
    ] },
    { ref: "B2", answer: [
      "The three rules: count every MOVE; count every CHECK; count every RECOUNT as steps too. The plan that says '4 steps' (count, order, load, shelve) and forgets the all-walls check breaks the second rule: the check costs 5 wall-readings, and the honest morning reads 1 + 1 + 5 + 1 + 1 = 9 steps — the flattering 4 priced a festival nobody could legally run, and the morning pays the difference in uncounted time.",
    ] },
    { ref: "B3", answer: [
      "Both routes: the rule way — 3 × 16 = 48 coins, counter 1, card-stamped; the counting way — sixteen additions of three, counter 16, and done after the market closes. The cross-check — counting the actual coins into the box — costs 1 step and buys the difference between the rule's answer (what the route SHOULD pay) and the box's answer (what the route actually paid): the two agreeing is the evening's audit closing, and the two disagreeing is a wrong note found where it was born.",
    ] },
    { ref: "I1", answer: [
      "The honest price for the new supplier: the counting way — every crate counted — because the old stamp covers the old supplier's crates and nothing else. The arithmetic that proves the point: five new crates read 26 × 5 = 130 rolls, not the old card's 120 — one step said from the old card would be confidently wrong by 10 rolls, all festival long. The trust clause's demand: a new honest test run — count the new crates until a card is earned (five crates running, say) — and only then may the one-step route run again, stamped with the new number.",
    ] },
    { ref: "I2", answer: [
      "The exact-fit recount buys the difference between 300 exactly (rides, famous, zero slack) and 304 refused (four over, at the depot, in public) — one miscounted tray is the whole difference, and the recount is 1 extra step that catches it where it was born. Worth its price whenever the morning rides on exact — zero slack means every error is a refusal, and refusals at the depot cost more than steps. A page could honestly skip it only when the reading is ROOM with a margin wider than any single miscount could eat — and even then, Module 5's first chapter will note that skipping a cheap check to save its steps is a strange kind of purchase review.",
    ] },
    { ref: "I3", answer: [
      "The counter comes last because its number only means anything about survivors: an illegal route is not cheap — it is nonexistent (the wall refused it, whatever its step count); a route that misses the goal is not fast — it is wrong (the goal's columns refused it). The fastest route to the wrong shelf is the perfect proof: perfectly optimized, perfectly wrong, and the counter crowns it only if asked first — which is why the module's order is walls, then goal, then counter: each question filters the field before the next question is allowed to price what is left.",
    ] },
    { ref: "C1", answer: [
      "The check on the given numbers: 40 × 30 = 1200 — the batched way's counter reads the SAME as the naive way's 1200, and a solver who stops at step COUNT finds no saving at all. The real saving is in the PRICE PER STEP: a batch step moves all 30 records in one database round-trip, where the naive way pays a round-trip per record — same count, a fraction of the cost. The lesson in the counter's own language: the counter counts steps, and prices price them — and a complete efficiency conversation reads both numbers, because a route can win on count and lose on price, or lose on count and win on price, and only the pair tells the truth.",
    ] },
    { ref: "C2", answer: [
      "The year's totals: hand — 10 × 52 = 520 steps; rule — 52 steps (one per week, card-stamped). The difference: 520 − 52 = 468 steps. In evenings: at about 10 chained additions per stock-take evening, 468 steps is roughly 46 full stock-take evenings a year — forty-six evenings of counting what a card already knew, spent one small honest pile at a time, which is exactly how the lazy route collects: not in a disaster, but in evenings.",
    ] },
    { ref: "C3", answer: [
      "The diploma: 'WALLS refuse, boxes happen, ties hang, branches fork, gates decide, the counter prices.' The defence against the bureaucracy charge: the grandfather's stall ran on the six elements too — spoken instead of written. He knew his cart's wall (he loaded it by feel, from a memory of the morning it broke), his steps, his regulars' ties (three generations of them), his forked supplier roads, his gate rules for credit and weather, and his prices — the handshake WAS the six elements, unspoken, and it died with him the day he took a holiday. The page is not bureaucracy replacing the handshake; it is the handshake, written down so it survives its owner. The test for bureaucracy is the same as the test for purchases: an element that buys nothing is bureaucracy; every one of the six bought something first — the walls bought legality, the boxes bought order, the ties bought structure, the branches bought choice, the gates bought calm, and the counter bought the truth about cost — and the module's diploma recites exactly what the stall's grandfather carried in his head, now safe on a page any stranger can run at 3 a.m.",
    ] },
  ],

};
