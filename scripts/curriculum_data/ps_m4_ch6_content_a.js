// Course 5 (ps) — Module 4 Chapter 6 content, part A: meta, objectives,
// familiar example, Lesson 1 (efficiency: fewest steps at the same trust).
// Arithmetic verified in scripts/ps_m4_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Logical and Structured Problem Solving",
    chapter: "Choosing an Efficient Solution",
    coverTitle: "Choosing an Efficient Solution",
    coverMeta: [
      "Module 4 — Logical and Structured Problem Solving · Chapter 6 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 5's admitted routes — the counter prices them",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 4, Chapter 6: Choosing an Efficient Solution · FDE Academy",
    intro: {
      para: "Chapter 5 admitted the legal candidates through every wall; this chapter crowns one of them, and the crown's currency is WORK. Efficiency is fewest steps at the same trust: the same answer, honestly earned, for less work. Counting rolls one crate at a time works — 24 + 24 + 24 + 24 + 24 = 120, five steps of honest addition — and the tested crate rule works too — 24 × 5 = 120, one step, said from the card. Same answer. Same trust. One fifth of the steps. That difference is the whole chapter, and the tool that sees it is the STEP COUNTER.",
      para2: "The stall meets the counter on stock-take night. Ben counts the festival leftovers crate by crate, roll by roll — 24, then 24 more, then 24 more — and Rosa, waiting with her delivery note, says the sentence this chapter is built around: 'It works, and it is too slow.' Sixteen stops at 3 coins each pays 3 × 16 = 48 coins said in one step; counted stop by stop it is sixteen additions, and the market closes while the counting runs. Mr. Osei's wall check is the same lesson at the biggest wall: 37 crates ride at 37 × 8 = 296 kilograms — one multiplication, said from the tested rule — and the gate reads 296 + 8 = 304, over 300: refused in three steps, while the counting way walks thirty-seven additions and gets there an hour later, after the crate is already on the tail.",
      para3: "Three lessons carry the chapter, and the module rides them to its diploma. Lesson 1 defines efficiency properly — fewest steps at the SAME TRUST, never at less trust — and builds the step counter. Lesson 2 teaches the two disciplines that keep counting honest: accuracy before speed (a fast wrong answer is the slowest route of all), and the honest trade (some extra steps buy safety worth their price). Lesson 3 adds the flow page's sixth and final element — the step counter, the page's footer — recites the DIPLOMA (the whole page in one breath), and walks the bridge to Module 5, where the honest inspector is waiting.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the craft — efficiency, the step counter, and the diploma — because the module's last lesson is that work is a currency, and honest solvers count it.",
    workedIntro: "The worked examples count three famous mornings: the stock-take counted two ways — five additions against one multiplication, same answer, five times the work; Rosa's pay at sixteen stops, said by rule and counted by hand; and the van's wall check priced both ways — three steps by rule, thirty-seven additions by hand, with the refused crate deciding which morning the slow one was.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what efficiency is: fewest steps at the SAME trust — the same answer, honestly earned, for less work.",
    "Count steps honestly: every move, including the checks — a step the counter skips is a cost the morning pays.",
    "Price two routes to one answer: 24 + 24 + 24 + 24 + 24 = 120 in five steps against 24 × 5 = 120 in one.",
    "Say why trust is part of the definition: a shortcut that skips the test is not efficient — it is a gamble wearing the word.",
    "Run the bridge honestly: the rule way is legal only because the honest test ran; untested rules count the recount.",
    "Put accuracy before speed: a fast wrong answer is the slowest route of all, because everything downstream recounts.",
    "Price the trade honestly: some extra steps buy safety — the all-walls check, the exact-fit recount — worth more than their steps.",
    "Count the checks as steps, and still choose them: the efficient route is the FEWEST honest steps, not the fewest steps.",
    "Add the flow page's sixth element: the step counter, the footer that prices every route the page carries.",
    "Recite the diploma: the flow page's six elements in one breath — boxes, ties, branches, gates, walls, counter.",
    "Walk the bridge to Module 5: the page is written; the honest inspector — checking, correcting, improving — is standing at the other end.",
  ],

  familiar: {
    paras: [
      "Stock-take night, after the festival, and Ben is at the shelves with the tally book. Leftovers: five crates of rolls, and Ben counts them the honest old way — 24 rolls in the first crate, then 24 more, then 24 more, then 24 more, then 24 more: 24 + 24 + 24 + 24 + 24 = 120, five additions, all correct, all slow. Rosa, leaning on the counter with her delivery note, watches the fourth crate go by and says it kindly: 'It works, and it is too slow.' Ben looks up. 'It's right, though.' — 'So is mine,' she says, 'and mine is one line: every crate holds 24, tested since Module 3, so five crates hold 24 × 5 = 120. Same answer. One step. Say which one gets the stock-take done before the van leaves.'",
      "She writes her pay on the back of the note: 16 stops tomorrow, 3 coins a stop — '48 coins, said in one line, 3 × 16 = 48; or you can sit here adding three and three and three until the market closes.' And Mr. Osei, passing with his clipboard, adds the module's biggest wall: 'My gate reads three steps, boy — 37 × 8 = 296, then 296 + 8 = 304, then 304 against 300: over, refused, done. The counting way walks 8, 16, 24, 32... thirty-seven additions to learn what the wall said in one multiplication — and the crate is on the tail before the count arrives.'",
      "Amara, locking the till, gives the chapter its warning before its crown: 'Slow and right has a cousin — fast and wrong — and the cousin is worse. The counting way wastes an evening; the untested rule wastes a morning and the trust that paid for it. Efficiency is the fewest HONEST steps: the trust must be already bought, and the counter counts everything, checks included.' Dee, at the door with her coffee, turns the whole chapter into one line: 'Same answer, less work — that is the entire history of engineering, and the step counter is how you prove it.' Tonight the flow page takes its sixth element, the page finds its footer, and the module walks to its diploma.",
    ],
    transition: "We begin with the definition the whole chapter stands on: efficiency without the honesty clause is just speed.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Efficiency: fewest steps at the same trust",
      paras: [
        "This lesson defines efficiency properly — the same answer at the same trust, for the fewest steps — and builds the tool that sees it: the step counter. Along the way it meets the cousin nobody brags about: speed without trust.",
      ],
      concepts: [
        {
          term: "Efficiency — fewest steps at the SAME trust",
          what: "EFFICIENCY has two halves and the second one is the whole discipline: FEWEST STEPS, at the SAME TRUST. The counting way to five crates is 24 + 24 + 24 + 24 + 24 = 120 — five steps, all honest; the rule way is 24 × 5 = 120 — one step, honest BECAUSE the crate rule's test ran in Module 3 and the card is stamped. Same answer, same trust, five steps against one: the rule way is efficient. But the definition's second half is a wall: a step removed by skipping the trust — '24 × 5 = 120, probably' — is not efficiency; it is a gamble wearing the word, and Module 3 built the whole deck precisely so nobody would ever have to say 'probably' about a crate again.",
          why: "Because efficiency without the trust clause collapses into its own parody: the fastest route to any answer is to make it up — zero steps, zero trust, and a wrong number wearing a confident coat. The course has been building the trust half for five chapters (honest tests, done markers, together-checks, all-walls verdicts) precisely so that THIS chapter could crown the cheap routes honestly: every shortcut the market takes from tonight points at a test that already ran, and the step counter counts what the shortcut saved with a straight face.",
          where: "Stock counting, pay counting, wall checks, route picks, study plans — anywhere the same answer has more than one honest road.",
          connects: "The bridge (IF the pattern holds, THEN the rule is legal — efficiency lives inside the THEN; Chapter 4); the step counter (next concept); Chapter 3's route table (the counter is its price column, in steps).",
          how: "Price the stock-take both ways: COUNTING — 24 + 24 + 24 + 24 + 24 = 120: five steps, five additions, trust earned by the eyes. RULE — 24 × 5 = 120: one step, trust inherited from the deck's stamped card. Same answer, same trust: the rule way wins, five to one, and the page records the win with the counter: COUNTING 5, RULE 1.",
        },
        {
          term: "The step counter — work, counted in steps",
          what: "THE STEP COUNTER is the chapter's whole tool, and it is almost embarrassingly small: a number in the corner of the page that counts the moves a route takes — every step, every check, every recount. Rosa's pay by rule: 3 × 16 = 48 — counter reads 1 (one multiplication, on the strength of one stamped card). Rosa's pay by hand: 3 + 3 + 3 + ... sixteen additions — counter reads 16. Same answer, counters 1 and 16, and the fifteen-step gap is the evening Rosa gets back. The counter's rules are three: count every move; count every check; count recounting as steps too — because the morning pays in time whether the page admits it or not.",
          why: "Because work that nobody counts is work nobody can compare — and comparing work is the entire difference between choosing efficiently and choosing by temperament. 'My way is quicker' is a vibe; 'my way is 3 steps against your 37' is a fact, and the fact is checkable, arguable and improvable. The counter also quietly redeems the module's middle chapters: the route table's prices, the gates' checks and the walls' verdicts all show up in the counter's arithmetic, which is how the page learns what its own machinery costs to run.",
          where: "The corner of every route on the flow page; the route table's last column; Dee's estimates before any build.",
          connects: "The route table (Chapter 3 — the counter joins its columns); the flow page's sixth element (Lesson 3 — the counter becomes the footer); Chapter 6 ahead in School A (algebra will turn these counted steps into its own subject).",
          how: "Counter the wall check both ways: RULE — 37 × 8 = 296 (one step), 296 + 8 = 304 (two), 304 against 300: over, refused (three): counter reads 3. COUNTING — 8, 16, 24, 32 and so on to 296 is thirty-seven additions, then the extra crate's eight, then the comparison: counter reads 39. Same verdict, 3 against 39, and the counting way learns the news thirty-six steps after the tailgate already did.",
        },
        {
          term: "Counting everything — the checks are steps too",
          what: "The counter's first rule is the one that keeps it honest: COUNT EVERYTHING — every move, every check, every recount, every walk to the fax and back. The all-walls check costs five wall-readings; the exact-fit recount costs a full re-walk of the arithmetic; the together-check costs a sitting — and the efficient route is not the one that skips them, it is the one that needs the FEWEST of them. A page whose counter skips the checks is an advertisement; the morning will run the checks anyway, uncounted, unpriced and unscheduled — which is how 'quick' plans quietly cost evenings.",
          why: "Because uncounted work is invisible until it is late: the plan that says '4 steps' and quietly assumes the all-walls check, the recount and the till-count free of charge is the plan that runs 4 steps in the book and 11 steps in the world. Counting the checks does something quieter and better too: it turns safety into a PRICED choice — the all-walls check costs 5 steps and buys every wall's yes; the market can now decide whether the safety is worth the steps, honestly, in the same currency as everything else.",
          where: "Every route's corner number; project estimates; Dee's team's sprint planning — where the checks are called testing, and they are always counted.",
          connects: "The all-walls check (Chapter 5 — now priced at 5 steps); the honest trade (Lesson 2 — what the steps buy); the done marker (a check is a step, and the marker is its receipt).",
          how: "Counter the festival page honestly: steps — count need, order goods, all-walls check (5 wall-readings), load cart, shelve: 1 + 1 + 5 + 1 + 1 = 9 steps, checks included. The page that said '4 steps' without the walls was pricing a festival nobody could legally run; the honest 9 is the morning that actually happens, and the honest 9 is the number Chapter 3's table now reads.",
        },
        {
          term: "The trust clause — shortcuts point at their tests",
          what: "Every honest shortcut POINTS AT ITS TEST: the rule way's one step is legal because somewhere behind it stands a stamp — the crate card tested five crates running in Module 3, the pay card tested stop after stop, the wall card tested at every load since. The trust clause is the bridge from Chapter 4, written into the definition: IF the pattern holds (card stamped), THEN the step may skip the counting — ELSE the shortcut is illegal and the recount is the only road. An untested rule offers a step count of 1 and a trust count of 0 — and the counter's honest reading is not '1 step' but '1 step plus a recount', because that is what the morning actually runs.",
          why: "Because the fastest way to be wrong is to be efficiently untested: a new supplier's crates at 26 rolls a crate, divided by a card that says 24, ships five crates of 130 rolls promised as 120 — one step, confidently wrong, and the whole festival finds out at the shelf. Module 3's deck exists to make trust CHEAP to prove: the card IS the receipt, and this chapter exists to spend it — never to print fakes.",
          where: "Every shortcut on every page; the rule way of every counted example; the space between 'tested' and 'we always do it this way'.",
          connects: "The bridge at full size (Chapter 4 — the gate this clause runs through); the pattern deck (Module 3 — where the stamps live); Module 5 ahead (the inspector who re-checks the stamps).",
          how: "Read the clause on the new supplier: IF the crate rule holds — the card is stamped for the OLD supplier, and the new crates are unmeasured: FALSE — ELSE recount: the stock-take counts 26, the card is rebuilt honestly, and the efficient route to the new supplier's stock is five additions, not one multiplication — because the one-step road's toll was a test, and nobody has paid it yet.",
        },
      ],
      figure: {
        file: "ps_m4_ch6_fig1_counter.png",
        caption: "Figure 4.16 — The step counter at work: the stock-take priced both ways — the counting way's five additions climbing 24 + 24 + 24 + 24 + 24 = 120 with the counter reading 5, and the rule way's single line 24 × 5 = 120 with the counter reading 1 and the deck's stamped card standing behind the 1; beside it, Rosa's pay both ways — 3 × 16 = 48 at counter 1 against sixteen threes at counter 16 — and the van's wall check at 37 × 8 = 296, 296 + 8 = 304, 304 against 300: counter 3, refused — against the counting way's thirty-seven additions; and below, the definition stamped: FEWEST STEPS AT THE SAME TRUST, with the trust clause's arrow pointing from every shortcut to the test that bought it.",
        reading: [
          "Reading the picture: the counters in the corners are the whole tool — same answers everywhere, different work everywhere, and the eye learns to see the difference as a number instead of a mood.",
          "Read the stamped-card detail behind the rule way's 1: the shortcut is not naked speed — it is a step pointing at its test, and the deck beside it is where the trust was banked; remove the card and the counter honestly reads 1 plus a recount.",
          "Use the bottom strip as the chapter's definition wall: fewest steps at the SAME trust — cross out 'same trust' and every number on this page becomes a lie with a small step count.",
        ],
      },
      exercise: {
        title: "Exercise — Price the float run both ways",
        task: "The morning float needs 40 coins in tens and fives, and two routes run it (Chapter 3's field): ROUTE A — the bank run, 50 minutes; ROUTE B — the corner shop, 12 minutes, 2-coin fee, tens only, then the coins must be counted and re-counted into 40 at the stall (about 6 minutes with a helper, 12 alone). Part one: count the steps both ways, honestly — every move, every check, including the walks. Part two: say which answer each route trusts, and what test bought each trust. Part three: Ben runs the stall alone on Thursday — re-count, and crown.",
        hint: "Part one: ROUTE A — walk, queue, change the bag, walk, count the till (4 moves + 1 check). ROUTE B — walk, change with a fee, walk, count into 40, re-count the re-count alone (the risk cell was a warning for a reason). Part two: the bank's slip is a printed test; the shop's tens need the stall's own counting as the test. Part three: alone changes one route's step count, not the other's — which one, and why.",
        solution: [
          "The steps, counted honestly: ROUTE A — walk there, queue and change the bag, walk back, count the till against the slip: 4 steps, and the check is INSIDE the count. ROUTE B — walk there, change with the fee, walk back, count the tens into 40, then the alone-morning re-count: 5 steps — and the fee cell rides in the route's price column, not the counter's.",
          "The trust, both routes: ROUTE A's answer trusts the bank slip — a printed test, paid for by the bank every morning it opens. ROUTE B's answer trusts the stall's own counting — the 'test' is the re-count step itself, which is why the step cannot be skipped without dropping the trust to zero; remove the re-count and ROUTE B is 4 steps of tens nobody has checked.",
          "Thursday alone: ROUTE A stays 4 steps (the bank does its checking; Ben walks and signs). ROUTE B grows to 5 steps and the re-count's 12 minutes now sit alone on the morning — the route's honest price rises with the solitude, and the crown moves: ROUTE A, 4 steps at the same trust as ROUTE B's 5 — efficiency is fewest steps at the same trust, and 'same trust' just changed the winner's name.",
        ],
      },
    },
  ],

};
