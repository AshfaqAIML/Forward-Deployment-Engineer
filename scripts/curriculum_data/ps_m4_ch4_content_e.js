// Course 5 (ps) — Module 4 Chapter 4 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the claim, the diamond, the chain, the square — moving from naming to building to auditing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what a condition is, and run the checkable test on: (a) 'the till reads under 10 coins'; (b) 'the van is full enough'; (c) 'the delivery note is counted'.", hint: "A condition checks out true or false. For each claim, ask: what makes it true, what makes it false — and are both answers checkable events? (b) has no number and no wall: a vibe." },
      { q: "B2. Write the float gate in the four-line form — condition, then-road, else-road, date — with the till reading 8 and the 20 in the cash box, and say what the till reads after the gate runs.", hint: "IF till under 10, THEN change a 20 — count the change twice; ELSE carry on serving. 8 is under 10: the then-road runs, and the till reads 8 + 20 = 28." },
      { q: "B3. Name both faces of the van's wall gate, and run each on the exact-fit load — 33 crates, 6 trays, 4 packs reading 264 + 24 + 12 = 300 kilograms.", hint: "Refusal gate: over 300? Ride gate: 300 or under? The exact fit reads FALSE at the first and TRUE at the second — both gates agree because both read the same wall." },
    ],
    intermediate: [
      { q: "I1. A gate reads: 'IF the queue is long, THEN call for help.' Diagnose it with the chapter's tools, and rebuild it honestly.", hint: "'Long' has no number and no wall — a vibe in the diamond. Rebuild: number (6), wall (or more), date (chosen on a calm day at the cost flip: customers leave at about 8), and both roads named — including the else-road 'hold and watch'." },
      { q: "I2. The shelf gate reads 'under 40: restock tonight, 4 crates — else sleep'. Tonight's count reads 35, and the shelf takes 120. Run the gate, and say the morning's fetch arithmetic — including what wholeness does to the crate count.", hint: "35 is under 40: then-road. The fetch list: 120 − 35 = 85 rolls, and wholeness rounds up — 85 needs 4 crates (4 × 24 = 96), because 3 crates would bring only 72 and crates do not split." },
      { q: "I3. Explain why the else-road is the half of every gate that nobody writes, and price that missing half on the festival morning: 'IF the load is over 300, THEN rebalance' — with no else-road at all.", hint: "The else-road is the morning the condition reads FALSE — and a gate with no else runs that morning on vibes. The festival: 296 is not over 300 — so the slip gets signed by... whom, by what rule, with what arithmetic?" },
    ],
    challenging: [
      { q: "C1. Dee's alert gate reads: 'IF error rate over 5 per cent for 5 minutes, THEN page the on-call.' A teammate says the threshold is arbitrary. Explain, using the cost flip, what the threshold is FOR, and what evidence would justify moving it to 2 per cent.", hint: "The threshold is not a truth — it is a priced position: paging costs sleep and focus (false alarms), not paging costs an outage's first five minutes. The 5 sits where those costs flipped when it was chosen, dated. Moving to 2 needs the flip re-measured: what did the 5-6 per cent band actually cost in recent incidents versus what the extra pages cost in fatigue.", hint2: "" },
      { q: "C2. The market's Saturday chain runs four gates: forecast, float, wall, shelf. Draw the chain, run it on this Saturday's readings — rain forecast: yes; till: 8; load: 37 crates at 296 kilograms with the 38th on the tail; shelf at closing tonight: unknown until nine — and say which gates run then-roads and which run else-roads, in order.", hint: "Forecast yes — then-road, awning rides; till 8 — then-road, change a 20, till stands at 28; wall: 296 + 8 = 304 over — then-road at the refusal gate, the crate waits; shelf at nine: whatever it reads decides the last gate — the chain's last rung is always tonight's count.", hint2: "" },
      { q: "C3. 'The bridge at full size' — Module 3 wrote IF and THEN; this chapter added ELSE. Explain why the ELSE is the part that keeps the THEN honest, using the new-supplier crates (counted at 26, not 24), and say what Module 5's whole subject is, predicted from this gate.", hint: "Without ELSE, the then-road runs on trust with no plan for betrayal — 'the rule worked so far, so far'. With ELSE, the untested crates fall to the recount, which rebuilds or buries the card. Module 5 is the else-road promoted to its own discipline: checking, correcting, improving.", hint2: "" },
    ],
  },

  revision: [
    "A condition is a claim that checks out true or false — never maybe, never mood.",
    "A gate is a decision built as a machine: IF the condition, THEN the then-road, ELSE the else-road — both roads named in ink.",
    "The checkable test admits conditions: what makes it true, what makes it false — both answers checkable, or it is a vibe.",
    "An honest condition carries a number, a wall and a date: 'under 10 coins', 'over 300 kilograms', written before the morning it governs.",
    "A threshold is chosen at the cost flip, on a calm day — the rush's appetite against the sleeping crate — with the reason attached.",
    "Gates chain: each gate's road is the next gate's world — a morning is a ladder of ifs, every rung decided by a written claim.",
    "One wall wears two faces: the refusal gate and the ride gate — and every load in the world reads TRUE at exactly one of them.",
    "The gate ledger is the market's policy on one page — four lines per gate — readable by a stranger at 3 a.m.; Dee calls it a runbook.",
    "The decision table squares the policy: conditions as rows, roads as columns, contradictions visible at a glance, audits happening without meetings.",
    "The bridge at full size: IF the pattern holds, THEN trust the rule — ELSE recount; the audit trail reads every gate's verdict in one dated line — and Module 5 is the ELSE, promoted to its own module.",
  ],

  engineering: [
    "Every if statement Dee writes is the chapter's gate, one for one: a checkable condition, a then-branch, an else-branch — and the review comment her team leaves most often is this chapter's else-road law: 'what happens when this is false?' Code with no else-branch is a morning that runs on vibes whenever the condition fails, and production is where vibes go to become incidents. The gate's honesty rules — number, wall, date — are code review's oldest checklist: no magic numbers without their reason, no thresholds chosen by whoever was loudest in the meeting.",
    "Feature flags are gate ladders in production clothes. The deploy pipeline is diamonds all the way down — IF tests pass THEN stage, IF staged health holds for 30 minutes THEN promote, ELSE roll back — and the audit trail is the deploy log itself: every promotion and rollback with its condition, its reading, its timestamp. When the committee (or the client) asks at 9 a.m. why the release never shipped, the answer is the market's one line: 'error gate, 07:41: rate read 6.4 per cent, over the 5 per cent wall — rollback ran.' A meeting cancelled, again.",
    "Alert thresholds are cost flips wearing pagers. The 5-per cent-for-5-minutes gate was priced on a calm day: paging costs the on-call's sleep and the team's trust (false alarms teach people to ignore pagers — the queue that leaves because help never comes); not paging costs the outage's first minutes. Dee's team re-benches thresholds quarterly with real incident data, exactly as the chapter benches the shelf's 40 — because a threshold is not a truth; it is a position, priced, dated, and re-priced when the world's costs move.",
    "Policies — the decision tables — are how teams scale past memory. Dee's runbook page for a new client is the market's square, translated: every standing decision as a row, conditions with numbers, both roads, dates and owners. The test of the page is the stranger test: can someone who has never worked the stall run the Saturday from the square alone? If any row fails the stranger test, the row is folklore wearing policy's coat — and folklore is what organizations leak when their keepers take holidays.",
    "And the bridge at full size is the whole of engineering judgment in one line: IF the pattern holds (tests green, monitors flat, history stamped), THEN ship on the fast road — ELSE recount by hand, slowly, before trusting the rule. Speed bought by tests is the entire value of CI/CD; the ELSE is what makes it honest — the rollback, the manual review, the human count that catches what the untested shortcut would have shipped. Module 5's subject, predicted from this gate: checking and improving — the ELSE, promoted to a discipline.",
  ],

  answers: [
    { ref: "B1", answer: [
      "A condition is a claim about the world that checks out TRUE or FALSE — never maybe. The test: (a) 'the till reads under 10 coins' — true if the count reads 9 or fewer, false at 10 or more: checkable, passes. (b) 'the van is full enough' — true if... it feels full? no number, no wall: a vibe, refused at the diamond. (c) 'the delivery note is counted' — true if the note reads a total, false if the columns are empty: checkable, passes. Two conditions earned, one feeling sent home.",
    ] },
    { ref: "B2", answer: [
      "The gate, four lines: CONDITION — 'the till reads under 10 coins' (number 10, wall under, dated 3 March, A.); THEN-ROAD — 'change a 20: open the cash box, count the change twice, load the till'; ELSE-ROAD — 'carry on serving; change the 20 at the first quiet quarter'; DATE — initialled. Run: the till reads 8, under 10: TRUE — the then-road runs, and the till reads 8 + 20 = 28 when the shutters go up.",
    ] },
    { ref: "B3", answer: [
      "The two faces: REFUSAL GATE — 'over 300 kilograms?' — and RIDE GATE — '300 or under?'. On the exact fit, the load reads 33 × 8 + 6 × 4 + 4 × 3 = 264 + 24 + 12 = 300: the refusal gate reads 'over 300?' — 300 is not over 300: FALSE, no refusal; the ride gate reads '300 or under?' — TRUE, it rides. Both gates agree, both roads covered, and the famous morning is famous because both faces of the wall read the same number and told the same story.",
    ] },
    { ref: "I1", answer: [
      "The diagnosis: 'long' fails the checkable test — nothing countable makes it true or false, so the gate runs on whoever feels the queue most. The rebuild, honest: CONDITION — 'the queue reads 6 or more customers' (number 6, wall or-more, dated, with the reason attached: 'customers start leaving at about 8'); THEN-ROAD — 'call for help: the second server to the front, one trip'; ELSE-ROAD — 'hold and watch: recount every five minutes' — and the gate now runs on the queue's length, not the server's temperament.",
    ] },
    { ref: "I2", answer: [
      "The gate runs: 35 reads under 40 — TRUE, the then-road runs: restock tonight. The fetch arithmetic: the shelf takes 120 and holds 35, so the morning wants 120 − 35 = 85 rolls — and wholeness rounds the crates up: 85 needs 4 crates, because 4 × 24 = 96 covers it and 3 × 24 = 72 does not, and crates do not split. The fetch list reads 4 crates, and the shelf's morning arithmetic stands at 35 + 96 = 131, with the overspill of 131 − 120 = 11 as tomorrow's own shelf-gate reading — wholeness's honest surplus, counted on purpose.",
    ] },
    { ref: "I3", answer: [
      "Why nobody writes the else: the then-road is the decision you MEANT, and the else-road is the morning you forgot to plan — so the gate is written whole only by discipline, and half-gates are the default state of the world. The festival price: 'IF over 300, THEN rebalance' with no else means the 296-kilogram morning (not over: FALSE) runs on vibes — the slip gets signed by whoever is standing there, by no rule, with no arithmetic — and the exact-fit day, 300 against 300, is decided by a shrug instead of a plate. The missing else-road is where policy quietly becomes personality.",
    ] },
    { ref: "C1", answer: [
      "The threshold is not a truth — it is a PRICED POSITION: at 5 per cent, the paging costs (sleep, focus, and the trust tax of false alarms — teams that get paged on noise learn to ignore pages, which is the queue-leaving problem) sat below the not-paging costs (the outage's first five minutes) when the gate was written, on a calm day, dated. The teammate's 'arbitrary' confuses unprovable with unpriced. To justify 2 per cent, re-bench the flip with real data: what did the 2-to-5 band actually cost in the last quarter's incidents (lost minutes, lost sales, lost sleep versus false-alarm fatigue)? — and if the band's incidents were real outages, the flip has moved, the threshold follows it, and the gate is re-dated with the measurements attached.",
    ] },
    { ref: "C2", answer: [
      "The chain, run in order: GATE 1 (forecast) — rain forecast: TRUE, then-road — the awning rides. GATE 2 (float) — till reads 8, under 10: TRUE, then-road — change a 20, and the till stands at 8 + 20 = 28 at opening. GATE 3 (wall) — the load reads 37 × 8 = 296, and the 38th crate would read 296 + 8 = 304: over — TRUE at the refusal gate, then-road — the crate waits for Monday, the pallet signs at 296. GATE 4 (shelf) — tonight's count at nine: whatever it reads runs the last gate; say it reads 22 — under 40: TRUE, then-road — 4 crates ordered for the morning. Two gates' roads already run, one refusal already written, and the last rung is tonight's count — the chain's honesty being that no rung reads the world before its turn.",
    ] },
    { ref: "C3", answer: [
      "The ELSE keeps the THEN honest because trust without a plan for betrayal is superstition: 'the rule worked so far, so far, so far' is the then-road with no else — speed spent on untested history. The new supplier: the card says 24 (tested for the old supplier), but the ELSE-road counts the new crates by hand: 26, not 24 — the card's rule does NOT hold here, the recount catches it, and the card is rebuilt or buried honestly. Without the ELSE, the morning would say 120 ÷ 24 = 5 crates from a card that describes another supplier's crates — 10 rolls short of every 5-crate order, all week, undefended. And Module 5, predicted from the gate's shape: the ELSE promoted to its own discipline — checking answers, finding mistakes, correcting them, and improving the gates themselves — the honest inspector the whole course has been walking toward.",
    ] },
  ],

};
