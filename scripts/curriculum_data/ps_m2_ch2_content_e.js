// Course 5 (ps) — Module 2 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — steps, running totals, orders, slack — moving from building chains to proving them and to running them in both directions. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Split this fat step into honest steps with named outputs: 'Rosa checks her tyres and loads the crates at the depot, about twenty minutes.'", hint: "Two jobs hide inside — a check and a load. Two steps, two names, two times; 'about' is the fat step confessing." },
      { q: "B2. Write the running total after each step of this chain: load 15 → ride 12 → unload 10 → ride 9. What is the total, and after which link did the chain pass 30 minutes?", hint: "The running total is a small column: 15, then 27, then 37, then 46 — and the passing of 30 is a link you can POINT to, not a number you feel." },
      { q: "B3. Rosa's chain runs 81.5 minutes and she leaves at 9:30. Without re-running the chain, say when she is back — and say which link's output you would check first if the real return came at 11:05.", hint: "9:30 + 81.5 minutes lands at 10:52 (rounded to the safe side). A late return means one link overran — and the scoreboard says which one to question." },
    ],
    intermediate: [
      { q: "I1. A new rider takes the round but walks the bike up the depot hill, so the last leg runs at 6 km an hour instead of 12. (a) New time for the 3.1 km leg? (b) New round total? (c) New slack against the 11:00 ice van?", hint: "Halving the speed doubles the minutes: 3.1 km at 6 km/h = 3.1 ÷ 6 × 60 = 31 minutes. Then rebuild the total from the named parts — riding minutes change, stop minutes do not." },
      { q: "I2. The stall's Saturday closing chain: count the till 8 minutes, bag the coins 6 minutes, wipe the counter 7 minutes, bring the shutters down 5 minutes, walk the float to the safe 6 minutes. Amara wants closing done by 20:00. (a) Chain the closing with a running total. (b) When must closing start? (c) The bank run adds 10 minutes — does it fit, and if not, which named link would you trim and why?", hint: "The chain joins five waits: 8 + 6 + 7 + 5 + 6 = 32 minutes. Latest start is the deadline minus the chain — run it backwards. A trim must be a link you can NAME, with its cost named too." },
      { q: "I3. Name the two orders in Rosa's round — the feeding order (which output feeds which step) and the world order (which step must precede which for a reason arithmetic cannot see) — and say for each where it lives on the page.", hint: "Feeding lives in the outputs: the joined legs feed the rate; the joined stops feed the total. World order lives on the rules line: the bakery fills the counted empties, so count first." },
    ],
    challenging: [
      { q: "C1. The bakery reports that on Saturdays the collect stop runs 32 minutes, not 20. (a) Rebuild the round with named outputs. (b) Does 9:30 still work against the 11:00 van? (c) What is the new latest departure? (d) Rosa offers to skip the tyre check (5 minutes, done at the depot before step 1) — is that a fix or a false economy? Say why, in one sentence each.", hint: "Only one link changes: collect 20 → 32. The rest of the chain is reusable — that is what named outputs buy. New total 81.5 + 12 = 93.5; new slack 90 − 93.5 = negative. A skipped safety check is a link REMOVED, not a link sped up — the cost lives somewhere else." },
      { q: "C2. Mr. Osei's van chain: leave depot 7:30, drive 45 minutes, load 30, drive 40, unload 25, drive 55 back. (a) Chain it with a running total. (b) His next booking is at 11:30 — slack? (c) The unload can start only at 9:15 (the yard opens late). Does the chain survive, and which link does the waiting hour sit inside?", hint: "The chain's arithmetic is 45 + 30 + 40 + 25 + 55 = 195 minutes = 3 h 15 m; 7:30 + 3:15 = 10:45. But the WORLD ORDER (the yard opens 9:15) can add waiting time that no arithmetic link contains — check whether the van ARRIVES before the yard opens." },
      { q: "C3. Write your own 'latest departure' question about a routine you know — chain, deadline, slack — solve it both directions (forward for arrival, backward for latest start), and mount the answer where the routine can see it. Then say in two sentences what changed when the routine stopped being ridden by feel.", hint: "Copy Rosa's structure: real steps, real times, one real deadline. The two-direction agreement (forward arrival equals deadline minus slack) is the proof your chain is honest — a mismatch is a finding, not a failure." },
    ],
  },

  revision: [
    "A step is the chain's smallest honest unit: ONE job, ONE named output, one unit — a step with 'and' in it is two steps wearing one link.",
    "A chain is steps joined by their named outputs; each output is a named thing the next step picks up.",
    "Write-before-run: steps and blank output names go on paper before any arithmetic — a chain run from memory is a guess.",
    "A mixed chain runs different jobs on different links — Rosa's round joins legs, repeats a rate, joins stops — and every link still runs one job.",
    "The running total is written after every step, so a mistake is caught at its own link, not at the deadline.",
    "The step check turns one link around before the next step stands on it; the backwards walk turns the whole chain around before anyone trusts it.",
    "The order question has two answers: the feeding order (outputs to consumers) and the world order (the rules line) — both must be honoured.",
    "The deadline joint computes the slack: available minutes minus chained minutes — and slack is information, not comfort.",
    "The two chain breaks are the skipped step (an output with no link that produced it) and the wrong order (an output arriving after it was needed).",
    "Chains answer questions in both directions: forward says 'when do we arrive'; backward says 'when must we start' — the second question is Chapter 3's whole subject.",
  ],

  engineering: [
    "Dee's runbooks are step chains with a service-level agreement. 'Restore the database: snapshot 20 min, verify checksums 15, replay transaction log 30, smoke-test 10' — one job per step, a named output per link, and a running total that tells the on-call engineer at every step whether the recovery window is holding. The chain's slack is the difference between 'we will be back by 4 a.m.' and an outage that becomes a news story; and when a restore fails, the running total points at the exact link to investigate, which is why runbooks are written as chains and never as paragraphs.",
    "Write-before-run is the entire discipline of test plans. The engineer who writes the steps and their expected outputs BEFORE running the migration is planning; the one who runs first and documents afterwards is writing fiction with a timestamp. Dee's team will not review a change without its chain of steps and blank expected outputs — the same rule as Ben's order board, at industrial scale, because the failure it prevents (an undocumented step going wrong at 2 a.m., with nobody knowing what the next step even was) is exactly the fat step's failure wearing a pager.",
    "The wrong order is every integration bug that ever shipped. The service that reads the database before the batch job writes it; the dashboard that aggregates before the late data arrives; the notification sent before the record is committed — arithmetic flawless, order fatal. Dependency management in software is the order question formalised: every output and its consumer, drawn and honoured, the world order (this data must exist before that service starts) living on the equivalent of the rules line. Rosa's bakery filled uncounted empties; production fills uncommitted reads.",
    "Slack is capacity planning with its collar straightened. 'The service handles 2,000 requests per minute and peaks at 1,600' is a chain with slack: 400 of headroom, and the on-call rota knows which surprises survive (a 20% spike: safe; a flash sale doubling traffic: missed, by arithmetic, in advance). Dee's post-incident reviews always ask the slack question — not 'why did it fail?' but 'what did the plan promise, and where was the number that promised it?' — because systems fail at their unchained minutes, the same place Saturday mornings do.",
    "And the backwards walk is reconciliation, nightly, at scale. Financial systems close each day by running the forward chain in reverse: total ledgers minus each batch, ending exactly at zero — any residue is a skipped step announcing itself, the way 240 + 18 = 258 proves the bank bags. The nightly close is Rosa's board walked home to the depot; the leftover 18 coins and the leftover 0.02 in the ledger are the same finding — one honest remainder, caught at its own link, because the chain was written before it was run.",
  ],

  answers: [
    { ref: "B1", answer: [
      "The fat step, split honestly: step A — check the tyres at the depot (output: checking minutes — Rosa's board says 5); step B — load the crates at the depot (output: loading minutes — the board's 15). Two jobs, two steps, two names: the 'about twenty' turns out to be exactly 20 when split, which is the friendly outcome; the habit exists for the Saturdays it is not.",
    ] },
    { ref: "B2", answer: [
      "The running total, column written: load 15 (total 15) → ride 12 (27) → unload 10 (37) → ride 9 (46). The chain passes 30 minutes INSIDE the unload link — the scoreboard reads 27 before it and 37 after it, so the crossing happens while the boxes come off the bike; it can be pointed at, not felt. That pointing is the running total's whole gift: locality. A late morning is questioned at a link, not at a feeling.",
    ] },
    { ref: "B3", answer: [
      "The return: 9:30 + 81.5 minutes = 10:51 and a half, rounded to the safe side = 10:52 — eight minutes before the van. If the real return came at 11:05, thirteen minutes are missing, and the first link to question is the LONGEST named one: the bakery collect (20 minutes) — because a link that runs 50% over is a story (a queue), while a ride is a rate, and rates break slower than queues do. The board does not replace the asking; it tells you whom to ask first.",
    ] },
    { ref: "I1", answer: [
      "(a) The walked leg: 3.1 km at 6 km/h = 3.1 ÷ 6 × 60 = 31 minutes — half the speed, double the minutes (the rate's honest arithmetic). (b) The rebuilt total: riding minutes were 36.5; replace the 15.5 leg with 31 → new riding = 12 + 9 + 31 = 52 minutes; round = 52 + 45 = 97 minutes. (c) Slack: 90 − 97 = −7 — the ice van is MISSED by seven minutes, and the chain said so before the bike moved. The fix is a link decision (leave 8 minutes earlier, or fix the hill) — a named link, not a vague worry.",
    ] },
    { ref: "I2", answer: [
      "(a) The closing chain, running total: count 8 (8) → bag 6 (14) → wipe 7 (21) → shutters 5 (26) → float 6 (32). Closing takes 32 minutes. (b) Latest start: 20:00 − 32 minutes = 19:28 — and to the safe side, 19:25. (c) The bank run adds 10: slack is 0 (20:00 deadline already met exactly by the 32-minute chain started at 19:28 — there IS no slack to spend). A named trim: the wipe (7 minutes) can move to the morning shift with its cost named (the counter waits overnight, wiped at 6:40 instead) — buying back 7 minutes makes the bank run fit with 3 to spare. The trim is chosen by naming, not by wishing.",
    ] },
    { ref: "I3", answer: [
      "The feeding order: the three legs are JOINED into 7.3 km BEFORE the rate repeats over them (the rate eats the joined legs — output to consumer, written on the board); the stops join into 45 stop minutes before the total joins 36.5 + 45 (the total eats both named totals). The world order: the stall's empties must be COUNTED before the bakery collects — the bakery fills counted empties — and that order lives on the RULES line, not in any arithmetic; Module 1's Chapter 4 taught its hunting, tonight it scheduled a Saturday. Two orders, two homes, both honoured before the chain moved.",
    ] },
    { ref: "C1", answer: [
      "(a) The rebuild, one link changed: riding 36.5 and stops 15 + 10 + 32 + 45→57 stop minutes... written honestly: stop minutes = 15 + 10 + 32 = 57; round = 36.5 + 57 = 93.5 minutes. Named outputs make the change local — that is what they buy. (b) 90 − 93.5 = −3.5: the 9:30 start misses the van by three and a half minutes. (c) Latest departure: 11:00 − 93.5 minutes ≈ 9:26 (safe side) — Rosa must leave four minutes earlier. (d) The skipped tyre check is NOT a fix: it removes a safety link (5 minutes) rather than speeding one up — the cost moves to a puncture, which is not 5 minutes but a morning. False economy, named in one sentence: a removed link pays its minutes somewhere else, with interest.",
    ] },
    { ref: "C2", answer: [
      "(a) The chain, running total: drive 45 (45) → load 30 (75) → drive 40 (115) → unload 25 (140) → drive 55 (195). 195 minutes = 3 h 15 m. (b) 7:30 + 3:15 = 10:45; booking 11:30 → slack = 45 minutes. (c) The world order: the van arrives at the unload yard at 7:30 + 45 + 30 + 40 = 9:35 — AFTER the 9:15 opening, so the chain survives with NO added wait: the 9:15 rule costs nothing here. Had the van arrived at 9:05, a 10-minute wait would sit INSIDE the unload link, and the honest board would show unload 10 + wait 10 as two named links. World order checked, slack held, booking safe — by 45 minutes the chain can now promise.",
    ] },
    { ref: "C3", answer: [
      "My routine, chained and mounted: the evening shutdown — tidy desk 6, pack bag 5, plan tomorrow 8, brush and change 12, lights 5 — total 36 minutes; deadline 23:00; latest start 22:20. Forward: 22:20 + 36 = 22:56, four minutes early. Backward: 23:00 − 36 = 22:24, safe side 22:20 — the two directions agree within the rounding, which is the proof the chain is honest. What changed when the routine stopped being ridden by feel: the routine stopped being negotiable at 22:40 ('just ten more minutes of this'), because the board shows the slack is four — and the 'tomorrow plan' link, the one I always meant to keep, is now a NAMED step that gets skipped visibly or kept honestly, never quietly dropped.",
    ] },
  ],

};
