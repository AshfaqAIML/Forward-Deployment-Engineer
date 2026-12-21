// Course 5 (ps) — Module 4 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (the gate: a condition is a checkable claim).
// Arithmetic verified in scripts/ps_m4_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Logical and Structured Problem Solving",
    chapter: "Making Decisions Using Conditions",
    coverTitle: "Making Decisions Using Conditions",
    coverMeta: [
      "Module 4 — Logical and Structured Problem Solving · Chapter 4 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 3's forks — conditions are the gates that close them",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 4, Chapter 4: Making Decisions Using Conditions · FDE Academy",
    intro: {
      para: "Module 3 ended with a bridge, and this chapter is standing on it: IF the pattern holds, THEN use the rule. The IF and the THEN are the two halves of a GATE — the market's oldest machine — and this chapter builds them properly. A CONDITION is a checkable claim: true or false, no maybe, no mood. The van's gate reads 'IF the load is over 300 kilograms, THEN refuse the crate' — and the 38th crate, reading 38 × 8 = 304 kilograms, is refused by arithmetic at the door, not by temper.",
      para2: "The stall meets the gate everywhere once the eye knows it. The float gate: IF the till reads under 10 coins, THEN change a 20 — and a till reading 8 changes a 20 and stands at 28. The weather gate: IF the forecast says rain, THEN the awning rides in the van — decided the night before, while it is cheap. The pay gate: IF the stops are counted, THEN the coins may be paid — the gate Module 3's audit walked through. And the market's whole morning is a chain of gates nobody notices until one sticks: decisions look like moods until they are written as gates, and then they run themselves.",
      para3: "Three lessons carry the chapter. Lesson 1 builds the gate itself: the condition as a checkable claim, the THEN-road and the ELSE-road, and the test that keeps vibes out of gates. Lesson 2 chains the gates — gate after gate, the market's morning as a ladder of ifs — and teaches the honest condition: numbers with a wall, written before the morning, never 'it felt heavy'. Lesson 3 adds the flow page's fourth element — the IF-THEN GATES on the branches — and builds the DECISION TABLE, the gate fan that runs a whole policy at one glance: five conditions, five then-roads, one table, zero moods.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the craft — the condition, the gate, and the decision table — because a decision is only as good as the claim it stands on, and a claim is only as good as its check.",
    workedIntro: "The worked examples run the gates: the van's wall gate refusing the 38th crate with clean arithmetic; the float gate reading a thin till and changing a 20; and the picnic's weather gate — the decision the market keeps getting wrong because the condition was written as a feeling instead of a forecast.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a condition is: a claim that can be checked — true or false, and never 'maybe'.",
    "Build a gate: IF a condition, THEN a road — with both roads named, the else-road included.",
    "Run the checkable test on a claim: what would make it true, what would make it false — and refuse 'it depends' moods at the gate.",
    "Tell a condition from a vibe: 'the till reads under 10 coins' is a condition; 'the till feels thin' is a feeling wearing a gate's coat.",
    "Write honest conditions: numbers with a wall (over 300 kilograms, under 10 coins), decided before the morning.",
    "Chain gates: gate after gate down the branch, each reading what the last one handed on.",
    "Read the market's morning as a ladder of gates: forecast, float, wall, stops, shelf — five gates, five thens.",
    "Read the van gate's arithmetic both ways: 296 + 8 = 304 over the wall — refused; 300 against 300 — the exact fit rides.",
    "Build a decision table: conditions as rows, then-roads and else-roads as columns, a policy at one glance.",
    "Add the flow page's fourth element: the if-then gates drawn on the forks, both roads always named.",
    "Honour the bridge at full size: IF the pattern holds, THEN trust the rule — ELSE recount, from Module 3 to this page.",
  ],

  familiar: {
    paras: [
      "Saturday, half past five, and Mr. Osei's van is at the loading bay with the festival order half on the pallet. The tally reads 37 crates — 296 kilograms — and one more crate sits on the tail. 'Thirty-seven, thirty-eight, what's the difference?' says the new helper. Mr. Osei does not argue; he points at the plate on the door: LOAD LIMIT 300 KILOGRAMS. 'The gate reads the wall,' he says. 'IF the load plus the crate reads over 300, THEN the crate waits for Monday.' The helper shrugs — and Mr. Osei does the arithmetic out loud, the way this course taught him: 296 + 8 = 304, and 304 − 300 = 4 over. The crate rides Monday. Nobody's temper was involved; the gate read the wall, and the wall answered.",
      "Inside, Amara is running the same machine without noticing. The till reads 8 coins, and her hand is already on the cash box: IF the till reads under 10, THEN change a 20 — the gate opened before she thought about it, and the till stands at 8 + 20 = 28 with the change counted twice. On the far bench, Rosa's pay envelope waits behind its own gate: IF the delivery note counts the stops, THEN the coins may leave the box — 12 stops read, 3 × 12 = 36 coins counted, the gate opened by evidence, the envelope sealed by arithmetic. And on the slate by the door, Ben's picnic plan carries the night-before gate: IF the forecast says rain, THEN the awning rides — decided last night at the kitchen table, where deciding is cheap, instead of this morning in the rain, where deciding is soaked.",
      "Dee, collecting her Saturday coffee, watches the whole morning run and names it: 'This is what my team calls policy. The decision is made ONCE, on a calm day, with numbers — over 300, under 10, rain forecast — and after that the gates run themselves. A mood has to be present to work; a gate works while you sleep, which is why every decision you make twice should be made ONCE as a gate.' Tonight Ben's flow page takes its fourth element: the forks from Chapter 3 grow GATES, and the market's whole temperament becomes a ladder of ifs that a stranger could run.",
    ],
    transition: "We begin with the gate's two halves: the claim that can be checked, and the roads the claim chooses between.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The gate: a condition is a checkable claim",
      paras: [
        "This lesson builds the machine the whole chapter runs on: the gate. What a condition is, what makes it honest, and the two roads every gate must name before the morning arrives.",
      ],
      concepts: [
        {
          term: "Condition — a claim that can be checked",
          what: "A CONDITION is a claim about the world that can be checked, and that checks out either TRUE or FALSE — never maybe, never 'it depends', never 'sort of'. 'The till reads under 10 coins' is a condition: open the till, count, the world answers. 'The load plus the crate reads over 300 kilograms' is a condition: 296 + 8 = 304, and 304 is over 300 — true, checked, done. 'It feels heavy' is not a condition: it cannot be checked, because the feeling is the only witness, and feelings are not evidence — they are weather.",
          why: "Because decisions stand on claims, and unchecked claims are standing on air. The market's expensive mornings all share one shape: a decision made on a claim nobody could check, defended by whoever felt it. Writing the condition first forces the claim into checkable form — and the strange, quiet power of checkability is that it settles arguments BEFORE they start: nobody argues with the till count; everybody argues with the till feeling.",
          where: "Every gate the market runs: the wall (over 300), the till (under 10), the forecast (rain by nine), the stops (counted or not), the shelf (full or not).",
          connects: "The honest test (Module 3 — a claim is only yours when its check has run); the gate (next concept — the claim's machine); Module 1's known line (conditions are claims about known facts, or rules stated).",
          how: "Check three claims: 'the till reads under 10' — count the till: 8, so TRUE, and the float gate opens its then-road. 'the load plus the crate reads over 300' — 296 + 8 = 304 over 300: TRUE, and the crate waits for Monday. 'the forecast says rain by nine' — read the forecast: rain at eight: TRUE, and the awning rides. Three claims, three checks, three answers — and zero arguments, because the checks did the answering.",
        },
        {
          term: "The gate — IF a condition, THEN a road, and the else-road named",
          what: "A GATE is a decision built as a machine: IF the condition is true, THEN take the then-road; ELSE take the else-road — and BOTH ROADS ARE NAMED before the morning runs. The float gate: IF the till reads under 10 coins, THEN change a 20 (the till stands at 8 + 20 = 28); ELSE carry on serving (the till stands at 10 or more). The else-road is not decoration: it is the half of the decision the morning will actually need whenever the condition is false, and an unnamed else-road is a decision that only works on its lucky days.",
          why: "Because the two roads are the whole point: a gate is not 'a rule about what to do' but a FORK CLOSED BY A CLAIM — Chapter 3's route branch with its decision automated. Naming both roads before the morning does two things at once: it forces the decision to be complete (what happens either way?), and it removes the chooser's latitude — the 3 a.m. worker does not choose; the gate chooses, and the worker reads. That is the entire engineering value of gates: they move decisions from the moment of pressure to the moment of calm.",
          where: "The van's wall gate, the float gate, the weather gate, the pay gate — and every standing decision the market re-makes daily: restock triggers, price changes, staffing calls.",
          connects: "The route branch (Chapter 3 — the gate is its fork, closed); the bridge (Module 3's if-then, now with an else); Chapter 6 (efficient routes chosen by gate, not mood).",
          how: "Build the float gate whole: IF 'the till reads under 10 coins' THEN 'change a 20: open the cash box, count a 20 out in change, recount the till' — ELSE 'carry on serving' — and write both roads on the page in ink. On Saturday the till read 8: TRUE, then-road, till stands at 28, and the else-road never ran but was READY — which is the only reason the gate is a gate and not a gamble.",
        },
        {
          term: "The checkable test — what makes it true, what makes it false",
          what: "THE CHECKABLE TEST asks two questions of every would-be condition: WHAT WOULD MAKE IT TRUE, and WHAT WOULD MAKE IT FALSE — and both answers must be checkable events, not moods. 'The till reads under 10 coins' — true if the count reads 9 or fewer; false if it reads 10 or more: checkable both ways. 'The van is full enough' — true if... it feels full enough? false if... it does not?: the test fails, and the claim is a vibe. The test is fast, ruthless, and kind: it does not reject feelings as feelings — it just refuses them as CONDITIONS, because conditions are the parts the gate's machine has to stand on.",
          why: "Because a gate with an uncheckable condition is a mood wearing a machine's coat — it LOOKS decided and runs on temper. The market's classic failure: 'IF it seems busy, THEN call for help' — every server is sure it is busy, no server calls, and the queue decides by leaving. The checkable rewrite — 'IF the queue reads 6 or more, THEN call for help' — runs itself, and the queue's length, not the server's temperament, does the calling.",
          where: "Before any gate is trusted; whenever someone defends a decision with 'you know what I mean'; every time a rule feels wise but reads vague.",
          connects: "The honest test (predict-then-check, generalized: specify-then-check); the condition (the claim the test admits); Module 5 (Chapter ahead: checking answers is the whole module — the test is its seed).",
          how: "Run the test on four claims: 'the shelf is full' — true if the count reads 120; false at 119: passes. 'the load is over the wall' — true at 304; false at 300 and under: passes. 'the morning is going well' — true if... the morning agrees? false if it disagrees?: fails, a vibe. 'the stops are counted' — true if the note reads a total; false if the columns are empty: passes. Two vibes caught, two conditions earned.",
        },
        {
          term: "The honest condition — numbers with a wall, written before",
          what: "AN HONEST CONDITION carries numbers and a wall: 'under 10 coins' (wall at 10), 'over 300 kilograms' (wall at 300), 'queue 6 or more' (wall at 6) — and it is WRITTEN BEFORE the morning it governs, on a calm day, with no crate on the tail and no queue at the door. The three marks of honesty: a NUMBER (not 'many'), a WALL (not 'enough'), and a DATE (decided before, not during). 'Too heavy to be safe' has none of the three; 'the load reads over 300 kilograms' has all three — and the difference is that the second one can be run by a stranger at 3 a.m. with no taste, no mood and no memory of how heavy yesterday felt.",
          why: "Because conditions written DURING the morning are written by the pressure: the queue decides the threshold, the temper decides the till, and the wall moves to wherever the crate already is. Deciding before is the only version where the wall's position is chosen by the goal — the van's axles, the bank's rules — instead of by the moment's convenience. That is Dee's policy point: decisions made once, on a calm day, run themselves forever; decisions made daily are not decisions, they are improvisations with a good memory.",
          where: "The gate ledger — the stall's page of written gates, dated; the load limit plate; the bank's float rule; every threshold on every dashboard Dee keeps.",
          connects: "Module 1's rules line (the wall IS a stated rule); the decision table (Lesson 3 — the gates' ledger, tabulated); Chapter 5 (walls as a family: the multiple-constraint chapter runs ALL the walls at once).",
          how: "Audit the float gate for the three marks: number — 10 coins: yes. Wall — under/over, at 10: yes. Date — written in the gate ledger years before this Saturday: yes. Now its dishonest twin: 'change a 20 when the till looks thin' — number: 'thin' is not a number; wall: none; date: decided every morning fresh, by whoever is thin-feeling: three fails, and the gate is closed until the rewrite — 'under 10 coins', dated, initialled.",
        },
      ],
      figure: {
        file: "ps_m4_ch4_fig1_gate.png",
        caption: "Figure 4.10 — The gate, built and tested: the float gate drawn whole — the diamond reading 'till under 10 coins?', the then-road (change a 20: open the box, count, recount — till stands at 8 + 20 = 28) and the else-road (carry on serving), both named in ink; beside it, the van's wall gate doing its arithmetic — 296 + 8 = 304, and 304 − 300 = 4 over: the 38th crate waits for Monday; and below, the checkable test run on four claims — two passing (shelf full: true at 120; load over the wall: true at 304), two failing as vibes ('the morning is going well', 'the van is full enough'), marked REFUSED AT THE GATE.",
        reading: [
          "Reading the picture: the diamond asks, the two roads answer, and BOTH roads are named — a gate with an unnamed else-road is a decision that only works on its lucky days, drawn here with the else-road missing on purpose, marked as the flaw.",
          "Read the van gate's arithmetic as the gate's spine: 296 + 8 = 304 checked against the wall, and 304 − 300 = 4 over — the refusal is arithmetic, not temper, and every reader of the plate reaches the same verdict.",
          "Use the bottom strip as the gate's admission test: before any claim enters a diamond, ask what makes it true and what makes it false — vibes are feelings (real, valid, human) but they are refused at the gate, because gates stand on checks.",
        ],
      },
      exercise: {
        title: "Exercise — Build the restock gate",
        task: "The stall restocks rolls at closing, not at a fixed hour — Amara wants it by rule, not by memory. The shelf takes 120 rolls; the evening shelf count varies. Part one: write the gate with an honest condition — number, wall, date — and name both roads. Part two: run the checkable test on your condition, both directions. Part three: Thursday's count reads 30 rolls left — run your gate, road by road, and say what the evening does; then say what Friday's count of 90 does.",
        hint: "Part one: a natural wall sits where the morning's cost flips — reorder when the shelf is too empty to survive a rush, say under 40. Part two: true at 39 and below; false at 40 and above. Part three: 30 reads under 40 — then-road; 90 reads false — else-road; the arithmetic is one comparison each.",
        solution: [
          "The gate, written honestly: IF 'the evening shelf count reads under 40 rolls' THEN 'restock tonight: 120 − 30 = 90 to fetch, so 4 crates ordered for the morning' — ELSE 'no restock: sleep well'. Number: 40; wall: under; date: written tonight, initialled A., before any count is taken.",
          "The checkable test: TRUE when the count reads 39 or fewer; FALSE when it reads 40 or more — both sides are one count away, one number, no moods admitted. The condition passes, and the gate may stand.",
          "The two evenings: Thursday reads 30 — under 40, TRUE: then-road runs, and the fetch list writes itself — 120 − 30 = 90 rolls, and wholeness rounds it up to 4 crates (4 × 24 = 96), because crates do not split — the then-road's own arithmetic. Friday reads 90 — FALSE at a glance: else-road, no restock, and nobody's evening was argued about, because the gate — number, wall, date — did the deciding before the counting.",
        ],
      },
    },
  ],

};
