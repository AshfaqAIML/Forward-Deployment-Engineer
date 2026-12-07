// Course 5 (ps) — Module 2 Chapter 7 content, part B: Lesson 2 (the week's
// three ladders: the remainder case, the odd test, the hunt) + terminology.
// Arithmetic verified in scripts/ps_m2_math_check.py.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Climbing the week's three ladders: the remainder case, the odd test, the hunt",
      paras: [
        "The ladder is built; this lesson climbs it on the week's three real rungs. The juice shelf, where the rule must survive the awkward number at the top; the morning rush, where the leftover customer buys a whole rung; and the storeroom, where no rule reaches at all and the trying itself becomes the method.",
      ],
      concepts: [
        {
          term: "The remainder case — the rule survives the awkward numbers",
          what: "THE REMAINDER CASE is what happens at the top of the ladder, where the world's number refuses to land on a rung: eighteen packs on a shelf that holds four to a row. The ladder climbs honestly — 1 row holds 4, 2 rows hold 8, 3 hold 12, 4 hold 16 — and the rule says 'packs = 4 × rows', so eighteen divided by four is four-and-a-half rows, a number that cannot ride in a van and cannot stand on a shelf. The professional answer is built, not divided: four full rows hold 16, and the last 2 packs stand in a fifth row of their own — 'five rows, four of them full, the fifth holding two.' The rule did not fail; the world simply delivered 18, not 20 — and the remainder (18 − 16 = 2) is the world's last word, written into the answer's costume instead of being rounded away.",
          why: "Because the friendly cases (8 packs, 12, 16 — every number the ladder loves) teach the rule, but the working world pays for the awkward ones. Fifty buns on trays of twelve is 4.17 trays in the calculator and 'five trays carried, four full, the fifth holding two' in the van — and only the second answer keeps the picnic. Module 1 called this Constraint Street: whole things stay whole, and the rules line, not the division, has the last word. The remainder case is that constraint meeting the ladder head-on, and the meeting is where '4.5 rows' goes to die.",
          where: "Every packing, seating, shelving and loading question ever asked; every 'it comes in packs of' conversation; every van loaded on a Friday evening.",
          connects: "Module 1 Chapter 4 (constraints — whole things stay whole); the honest test (Lesson 1's catcher — the remainder is its most frequent catch); the fence (Tool 6 — the size check that flags 'about four-and-a-half' before the exact runs).",
          how: "Climb the shelf ladder aloud with eighteen packs on hand: 1 row — 4; 2 rows — 8; 3 rows — 12; 4 rows — 16. The fifth rung: build it, don't divide it — 18 − 16 = 2 packs, standing in their own row. The answer's costume, worn fully: 'five rows, four full, the fifth holding two' — and the decimal 4.5, thanked politely and sent home.",
        },
        {
          term: "The odd test — the leftover customer buys a whole rung",
          what: "THE ODD TEST is the whole-rung jump, and the morning rush holds its cleanest specimen. The stall runs two tills, each sale takes three minutes, so the honest step is the PAIR: two customers served together in the same three minutes. The ladder runs 2 customers — 3 minutes, 4 — 6, 6 — 9, and thirty customers walk up fifteen pairs of it to forty-five minutes. Now the odd thirty-first: fifteen pairs clear thirty customers at minute forty-five, and the one left over cannot buy half a rung — she takes one till alone for the next three minutes, and the queue clears at forty-eight. The ladder did not slow to 45 + 1.5; it jumped a whole rung, because rungs are what ladders have. Rounds are whole — the leftover customer buys one entire round, and 3 × 16 = 48 is the honest top.",
          why: "Because 'divide and move on' quietly assumes the world divides, and the working world keeps odd numbers on purpose. Thirty-one customers is 15.5 pairs in the calculator — and 15.5 sales cannot happen; sixteen rounds can. The professional habit is the round-UP rule: when a leftover appears, it buys the whole next rung — the same whole-things honesty as the remainder case, standing on the time side of the street. And the odd test is the lying rule's natural habitat: a rule built only on even cases (2, 4, 6, 8 customers) has never met a leftover, and the first one it meets is the first one it fails.",
          where: "Every queue, every batching job, every 'items per page' in a checkout flow; every bus that leaves when the seats fill, with one traveler still standing; every leap year.",
          connects: "The honest test (Lesson 1 — the odd test is its sharpest case); the whole-things rule (the remainder case's twin, wearing a clock); Module 3 (odd and even patterns — the odd numbers get a whole chapter of their own); Module 5 (checking — the round-UP rule becomes a law).",
          how: "Run the odd test aloud on the rush: the ladder's rungs are pairs — 2 → 3 min, 4 → 6, 6 → 9, up to 30 → 45 (15 pairs × 3). Then add the thirty-first customer: 31 = 15 pairs + 1 alone. The alone one cannot clear at minute 46.5; she takes a whole round of her own — 16 rounds × 3 = 48 minutes. Say both costumes out loud: '45 + 1.5' is a calculation; '48 minutes' is an answer.",
        },
        {
          term: "The hunt — trying as narrowing, when no rule reaches",
          what: "THE HUNT is what simple cases become when the question asks for the biggest thing that fits, and no rule reaches the answer cleanly. The storeroom holds sixty kilograms of room; crates weigh eight. Sixty divided by eight is seven-and-a-half crates — the decimal costume again, useless for a plan. So the trying becomes the method, and each try is a fence post: try FIVE crates — 40 kg on the floor, 20 kg of room, fits, low. Try SEVEN — 56 kg, room for 4, fits, tight. Try EIGHT — 64 kg, over by 4, fails. The fence has closed from both sides: 7 fits with 4 kg to spare, 8 cannot enter, and the answer stands alone between the posts — seven crates, the biggest whole number that fits. Each try halved the unknown; the case table, worn for hunting, turned 'somewhere under 60' into a number with a name.",
          why: "Because the working world's ceilings do not announce their biggest-fit answers: budgets, seats, van loads, storerooms, batteries — all of them ask 'how many whole ones fit', and all of them are hunted, not divided. The hunt is honest about what it is: not guessing (a guess is one try, unwritten), but NARROWING — every try recorded, every try shrinking the fence until the answer cannot move. And the hunt is where the module's tools interlock visibly: the case table holds the tries, the fence judges each one, and the honest test tries one MORE crate than the answer, on purpose, to watch it fail — the failure is the proof.",
          where: "Every capacity plan (how many jobs fit in a queue); every budget round (how many hires fit in the quarter); every load test ever run; every 'what is the most we can fit' question in every business.",
          connects: "The fence (Tool 6 — the hunt is the fence built out of tries); the case table (Lesson 1 — worn for a new job); Module 3 Chapter 6 (Finding Missing Values — the hunt once a rule exists to hunt with); Module 6 (modelling — rooms and crates become equations).",
          how: "Run the storeroom hunt on paper, every post written: 5 crates — 40 kg, room 20 (fits, low) · 7 crates — 56 kg, room 4 (fits, tight) · 8 crates — 64 kg, over by 4 (fails). The fence: above 7 nothing fits; below 7 is not the biggest. Seven crates stand alone — 56 kg on the floor, 4 kg of room — and the honest test's extra try (the 8th) failed on purpose, which is how the answer proved itself.",
        },
        {
          term: "The rule, said in one sentence — the ladder's diploma",
          what: "THE RULE, SAID IN ONE SENTENCE is the ladder's whole point, and the sentence is small on purpose: 'each row adds four' · 'every pack holds six bottles' · 'each pair of customers takes three minutes.' The sentence is read off the case table's difference column — the rule is the difference, named — and once said, it becomes portable in a way no single answer is: Amara's six-packs moment. She watched the bottle ladder (1 pack — 6, 2 packs — 12, 3 packs — 18), said the rule — bottles = 6 × packs — and then answered a question she had not built a ladder for: 'six packs: thirty-six. I do not need to count the packs, the rule already told me.' The rule answers 24 packs (144 bottles) and 60 packs (360 bottles) standing still. One minute of ladder-climbing bought every answer the question will ever ask.",
          why: "Because answers expire and rules compound. A single answer (18 packs → five rows) closes one morning; a rule said in one sentence closes the shelf's whole future — and it is the difference between solving problems and collecting them. This is also the honest size of the ladder's promise: the rule is read OFF the small cases, so the small cases must be CHECKED (the honest test), or the portable sentence is a portable error. Dee's saucer line already holds the bridge: the thing in the table — the rule climbing by fours, by sixes, by threes — is what Module 3 will call a PATTERN, and the full name comes later; the ownership starts tonight.",
          where: "Every pricing table, every rate, every conversion (coins per bun, bottles per pack, minutes per pair); every rule of thumb a craftsperson owns; Module 3's whole subject, standing in the doorway.",
          connects: "Module 3 (patterns, sequences — the rule's full name and its own module); Module 4 (Recognizing Rules and Relationships — rules between things); the case table (the rule's birthplace); the honest test (the rule's quality control).",
          how: "Say all three of the week's rules aloud, one sentence each, from memory: 'each row adds four packs' (packs = 4 × rows) · 'every pack holds six bottles' (bottles = 6 × packs) · 'each pair of customers takes three minutes' (minutes = 3 × pairs). Then spend one: how many bottles in 8 packs? 6 × 8 = 48 — answered standing still, no ladder built, the sentence doing the work the climbing paid for.",
        },
      ],
      figure: {
        file: "ps_m2_ch7_fig2_three_ladders.png",
        caption: "Figure 2.20 — The week's three ladders, climbed: the shelf ladder (1 row — 4 packs · 2 — 8 · 3 — 12 · 4 — 16, and the fifth rung BUILT, not divided: 18 − 16 = 2 packs standing in their own row — five rows, four full, the fifth holding two); the rush staircase (pairs: 2 customers — 3 minutes · 4 — 6 · 6 — 9 · 30 — 45, and the thirty-first customer buying a whole rung: 15 pairs + 1 alone = 16 rounds × 3 = 48 minutes, the whole-rung jump drawn); and the storeroom fence (try 5 crates — 40 kg, room 20, fits, low · try 7 — 56 kg, room 4, fits, tight · try 8 — 64 kg, over by 4, fails — seven crates standing alone between the posts).",
        reading: [
          "Reading the picture: the left panel is the shelf ladder with its honest top — four full rungs of four, and the fifth rung drawn holding its lonely two, the decimal 4.5 crossed out at the side, the remainder named where the division would have hidden it.",
          "Read the centre panel as the staircase with the jump: fifteen even rungs of three minutes each, then the odd thirty-first customer standing on a whole rung of her own — 48 minutes marked at the top, the half-rung (45 + 1.5) drawn faint and refused.",
          "Use the right panel as the fence: three tries written as posts — 5 fits low, 7 fits tight, 8 fails — with 7 standing in the closed gap, and the honest test's deliberate failure (the 8th) proving the answer from above.",
        ],
      },
      exercise: {
        title: "Exercise — Climb three ladders of your own",
        task: "Part one: twenty-two packs arrive and the shelf still holds four to a row — build the case table to five rows, build the sixth, and write the professional answer's full costume. Part two: twenty-seven customers, two tills, three minutes a sale — fence first, then the ladder, then the odd test's whole-rung answer. Part three: the storeroom next door holds 52 kilograms of room and the crates still weigh 8 — run the hunt with three written tries and name the biggest whole number that fits.",
        hint: "Part one: five rows hold 20; 22 − 20 = 2 packs left standing — six rows, and say which one is the remainder row. Part two: 27 = 13 pairs + 1 alone, so 14 rounds — the alone one buys a whole rung. Part three: try 6 (48 kg, room 4), try 7 (56 kg, over by 4), try 5 (40 kg, room 12) — the fits-tight one is the answer.",
        solution: [
          "The shelf ladder, climbed: 1 row — 4 packs · 2 — 8 · 3 — 12 · 4 — 16 · 5 — 20 (rule read off the column: each row adds four). Twenty-two packs: 5 rows hold 20, and 22 − 20 = 2 packs remain — so the sixth row is built and holds two. The full costume: 'six rows, five full, the sixth holding two' — and 5.5 rows, the calculator's costume, is refused for the same reason 4.5 was.",
          "The rush, fenced then laddered: the fence says 'about fourteen rounds of three — somewhere near forty-two' (27 is near 28, which is 14 pairs). The ladder: 27 = 13 pairs + 1 alone. Thirteen pairs clear 26 customers in 13 × 3 = 39 minutes; the leftover customer takes a whole round of her own — 14 rounds × 3 = 42 minutes. The fence said about 42; the exact says 42; the whole-rung jump is the finding, and 39 + 1.5 is a calculation, not an answer.",
          "The hunt, tabled: try 5 crates — 40 kg, room 12, fits but low · try 6 — 48 kg, room 4, fits, tight · try 7 — 56 kg, over by 4, fails. The fence closes between 6 and 7: six crates, 48 kg on the floor, 4 kg of room — the biggest whole number that fits. The honest test's extra try (the 7th) failed on purpose, which is exactly what makes 6 an answer instead of a guess.",
        ],
      },
    },
  ],

  terminology: [
    ["Simple case", "A small version of the problem, small enough to watch the answer happen — then read the rule off."],
    ["Smallest case", "The problem shrunk to one of everything: one row, one pair, one crate — the rule naked, with nothing to hide behind."],
    ["Next case", "The smallest case plus one honest step; the rule lives in the DIFFERENCE between the two."],
    ["The step", "What 'one more case' means — a row, a pair, a crate — chosen from the world's own units, not the counting numbers."],
    ["Case table", "The simple cases written down, one per row, answers beside them — the rule becoming a visible column."],
    ["The rule (read off)", "The difference between consecutive cases, named in one sentence: 'each row adds four' · 'each pair takes three minutes'."],
    ["Honest test", "One more case than the rule needs, built and checked before the rule is trusted — because some rules lie."],
    ["Lying rule", "A rule that holds on every case built so far and fails on the next one — caught only by the honest test."],
    ["Remainder case", "The top of the ladder where the world's number misses the rung: 18 packs on 4-rows — four full rows and 2 in a fifth."],
    ["Whole-things rule", "Constraint Street's law, worn by answers: rows, crates, trays and rounds are whole — the remainder is named, never rounded away."],
    ["Odd test", "The leftover's whole-rung jump: 31 customers = 15 pairs + 1 alone = 16 rounds — rounds are whole, so the leftover buys an entire rung."],
    ["Round-up rule", "When a leftover appears in time or rounds, round UP to the whole rung: 15.5 pairs is 16 rounds, and 46.5 minutes is 48."],
    ["The hunt", "Trying as narrowing when no rule reaches: each written try a fence post, the gap closing until the biggest whole number stands alone."],
    ["Fence post", "One recorded try in the hunt — value tried, what it weighed, whether it fit — written or it taught nothing."],
    ["Shrink, don't split", "Simple cases keeps the problem's SHAPE and shrinks its SIZE — Module 1's splitting cut problems into parts; this shrinks them until the eye can audit."],
    ["Tool 7 — Trying Simple Cases", "The ladder: smallest case, next case, case table, honest test — shrink, watch, read the rule, let the rule solve the big one."],
    ["The bridge", "The rule seen in small cases IS a pattern — Module 3 holds the full name; the ownership starts at the top of tonight's ladder."],
  ],

};
