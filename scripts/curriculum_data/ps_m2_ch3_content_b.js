// Course 5 (ps) — Module 2 Chapter 3 content, part B: Lesson 2
// (the smudged line, latest departures, Sunday's start) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The till walked home: smudges, deadlines, start times",
      paras: [
        "The road is built; this lesson walks the market's three favourite backwards questions home. The smudged tally line rebuilt from the bank slip; the latest departure carried to its general form; and Sunday's start time recovered from a 12:15 return.",
      ],
      concepts: [
        {
          term: "The smudged line — a middle rebuilt from its neighbours",
          what: "THE SMUDGED LINE is working backwards' home problem, and it comes in one shape every time: a chain's total is known, some links are readable, and ONE link is missing — the un-walk rebuilds it. The till: 298 at close, float 40 (readable), rolls 96 (readable), juice 108 (readable), buns smudged. The un-walk: 298 − 40 = 258 takings; 258 − 96 = 162 without rolls; 162 − 108 = 54 bun coins; 54 ÷ 2 = 27 buns. The smudge is not an obstacle; it is the QUESTION — the one unknown in a chain of knowns, sitting quietly at the chain's end where the un-walk will find it.",
          why: "Because this is the shape of half the working world's real questions: the missing receipt in a month of statements, the unknown item in a delivered order, the one service's cost inside a total bill. The instinct that says 'the total still knows' is the strategy in one sentence — nothing in a chain is ever truly lost while the chain's ends and the other links survive. Amara did not guess the buns; she UN-DID the day until the buns were all that was left standing.",
          where: "Every bank reconciliation; every stock-take gap; every budget line that 'does not add up' — the smudge is where the un-walk starts.",
          connects: "The undo chain (the smudge's road); the reverse-order rule (the float leaves first because it entered last); the proof walk (next concept: the rebuilt buns run forward again).",
          how: "Do the un-walk once more with the worlds named: close 298 → takings 258 (float restored) → without-rolls 162 → bun coins 54 (juice restored) → 27 buns (price restored). Four un-steps, one smudge, and every intermediate is a world the day actually passed through.",
        },
        {
          term: "The proof walk — a backwards answer earns trust forward",
          what: "THE PROOF WALK takes the rebuilt number and runs the chain FORWARD again, end to end: 27 buns × 2 = 54 bun coins; 96 + 54 + 108 = 258 takings; 258 + 40 = 298 at close. If the known end returns, the backwards answer is proven — not checked for consistency but REBUILT from the world's own numbers. The proof walk is not optional politeness; it is the strategy's last link, because backwards answers have a failure mode forward answers do not: if the chain itself is wrong (a mis-remembered float, a mis-read roll line), the un-walk will dutifully produce a smudge-number that is perfectly consistent and completely wrong — and only the forward walk, against numbers the world gave independently, catches it.",
          why: "Because 'consistent' and 'true' are different claims. The un-walk guarantees consistency; the proof walk borrows truth from the givens it rebuilds. Dee's reconciliation rule is the same sentence at industrial scale: every backwards-recovered number is re-run forward before anyone signs — the night the team skipped it, a twice-counted batch reconciled beautifully and paid the bakery twice. The habit costs one minute and buys the right to say 'proven' instead of 'probably'.",
          where: "Every reconciliation and audit close; every restored backup tested after restore; every un-done calculation, anywhere, ever.",
          connects: "Choosing backwards (Chapter 1's check, grown to a full walk); Module 5 (checking — the proof walk is its opening move, arriving early); the smudged line (its proudest customer).",
          how: "Prove the buns forward, aloud: 27 × 2 = 54; 54 + 96 = 150; 150 + 108 = 258; 258 + 40 = 298 — the bank slip's own number, rebuilt. The till closes its own loop; the smudge is a number again; the envelope is sealed with arithmetic inside.",
        },
        {
          term: "The latest departure — deadline minus chain, safe side",
          what: "THE LATEST DEPARTURE is the schedule question the working world asks most, and it is the till question wearing a clock: deadline known, chain length known, start wanted. The general form, met in Chapter 2's worked example and now given its name: latest start = deadline − chain length, rounded to the SAFE side. Rosa's 81.5-minute chain against the 11:00 ice van: 11:00 − 81.5 minutes ≈ 9:38 (the half-minute rounded EARLIER, because a latest start that is rounded late is a promise the chain cannot keep). The bakery-slow version: a 93.5-minute chain gives 11:00 − 93.5 ≈ 9:26 — and the four-minute difference between the two departures is the bakery queue's cost, priced in minutes at the door.",
          why: "Because deadlines are where plans and promises meet, and the safe-side rounding is the honesty that keeps them meeting. Round a latest departure late and every minute of rounding is a minute the chain does not have; round it early and the minutes become slack, which is information, not loss. The calculation is subtraction; the JUDGEMENT is the direction of the rounding — and the judgement is the whole professional difference between 'on time by arithmetic' and 'on time by fact'.",
          where: "Every 'when must we start?' ever asked; every airport backward-planned from boarding time; every deploy window planned from a maintenance slot.",
          connects: "The step chain (the chain whose length is subtracted); the slack (Chapter 2's information, computed here from the other end); the mixed road (Lesson 3: when the chain itself is what must be found).",
          how: "Compute both of Rosa's latest departures, safe side aloud: 81.5-minute chain: 11:00 − 81.5 min = 9:38.5 → latest start 9:38 (a half-minute bought as slack). Bakery-slow 93.5: 11:00 − 93.5 = 9:26.5 → latest start 9:26. Two chains, two doors, and the queue's four minutes standing between them, priced.",
        },
        {
          term: "Sunday's start — a time walked backwards over a chain",
          what: "SUNDAY'S START is the latest departure's gentler cousin: the end is a fact, not a deadline, and the start is simply wanted. Rosa was back at the depot at 12:15 on Sunday; her chain — the same six links, 81.5 minutes — ran therefore from 12:15 − 81.5 minutes ≈ 10:53. Time subtraction is done honestly by un-adding: 81.5 minutes is 1 hour 21 and a half; 12:15 minus 1 hour = 11:15; minus 21 minutes = 10:54; minus the half-minute, safe side = 10:53. The proof walk applies to clocks as to coins: 10:53 + 1 h 21.5 min = 12:14.5, a minute and a half INSIDE the known return — the rounding's slack, visible in time.",
          why: "Because walking times backwards feels harder than walking coins, and only feels so: the un-steps are identical, but the unit is time and time carries its awkward sixties (minutes do not un-subtract in tens the way coins do). Naming the technique — un-add the hours, then the minutes, then the seconds' halves — makes clock-walking as mechanical as till-walking, and the proof walk's half-minute of slack is the visible signature of safe-side rounding, which is why the return is 12:14 and a half, not 12:15 exactly.",
          where: "Every 'when did it start?' — the rain from a wet street, the journey from an arrival, the outage from its first alert.",
          connects: "The latest departure (its deadline version); the step check (time links turned around like any other); Chapter 6 (estimation, where 'about 10:50' is enough and the half-minutes finally rest).",
          how: "Walk Sunday home, aloud: 12:15 return − 1 hour = 11:15; − 21 minutes = 10:54; − 30 seconds, safe side = 10:53. Rosa left by 10:53, and the proof walk agrees: 10:53 + 81.5 minutes = 12:14.5 — back a minute and a half inside the fact. The morning's start, recovered from its end.",
        },
      ],
      figure: {
        file: "ps_m2_ch3_fig2_till.png",
        caption: "Figure 2.8 — The till walked home: the smudged line rebuilt (close 298 → −40 float → takings 258 → −96 rolls → 162 → −108 juice → 54 bun coins → ÷2 price → 27 buns, each un-step restoring a named world); the proof run forward underneath (27 × 2 = 54 · 96 + 54 + 108 = 258 · 258 + 40 = 298, the bank slip rebuilt); the latest departure in both its forms (81.5-minute chain → 9:38 · bakery-slow 93.5 → 9:26, safe side, the queue's four minutes priced); and Sunday's start walked from its return (12:15 − 81.5 min → 10:53, proven by 10:53 + 81.5 = 12:14.5, inside the fact).",
        reading: [
          "Reading the picture: the left panel is the un-walk as a staircase down — four un-steps from 298 to 27, every landing named with the world it restores, the smudged bun line glowing at the bottom of the stairs.",
          "Read the middle panel as the proof: the same numbers run forward as an arrow back up the staircase — 27 buns climbing to 54 coins to 258 takings to the 298 on the slip. The loop closes; the smudge is a number again.",
          "Use the right panel as the two clock walks: the two latest departures side by side (9:38 and 9:26, the four-minute gap labelled 'the bakery queue'), and Sunday's 10:53 start with its proof's half-minute of slack shaded. Every walk begins with the same first step: the direction test at the door.",
        ],
      },
      exercise: {
        title: "Exercise — Walk three homes",
        task: "Part one: the till held 298 at close; the float was 40; rolls took 96 and juice 108; the bun line is smudged — rebuild it and PROVE it forward. Part two: your evening chain is 36 minutes long and the lights-out deadline is 23:00 — what is the latest start, safe side? Part three: a friend arrived at your door at 17:40 after a 25-minute bus ride and an 8-minute walk — when did they leave home, and what half-minute of proof-walk slack does your rounding leave?",
        hint: "Part one: the un-walk from the familiar example — but prove it forward yourself; the proof is the habit, not the example. Part two: 23:00 − 36 minutes; safe side rounds earlier. Part three: un-add the walk, then the ride — and the proof walk runs the friend's journey forward again.",
        solution: [
          "The rebuild: 298 − 40 = 258 takings; 258 − 96 = 162; 162 − 108 = 54 bun coins; 54 ÷ 2 = 27 buns. The proof, forward: 27 × 2 = 54; 96 + 54 + 108 = 258; 258 + 40 = 298 — the slip's number returns, the smudge is a number again. The proof is one minute long and is the difference between 'consistent' and 'true'.",
          "The latest start: 23:00 − 36 minutes = 22:24 exactly (no rounding needed — 36 lands clean); safe side is still 22:24, and the chain run forward proves it: 22:24 + 36 = 23:00, on the stroke. The habit of SAYING 'safe side' survives the nights no rounding is needed, because the nights it is needed never announce themselves.",
          "The friend's departure: 17:40 − 8 minutes walking = 17:32 off the bus; 17:32 − 25 minutes riding = 17:07 left home (17:32 − 25 = 17:07, exact). Proof walk: 17:07 + 25 = 17:32; 17:32 + 8 = 17:40 — exact, zero slack, because the numbers landed clean. The half-minute slack appears only when the chain carries halves (Rosa's 81.5); the proof walk's job is to make the slack VISIBLE either way — 'proven exactly' and 'proven with slack to spare' are both proofs, and both worth saying aloud.",
        ],
      },
    },
  ],

  terminology: [
    ["Working backwards", "Solving by undoing a chain's steps with inverse operations, in reverse order, from a known end to a wanted start."],
    ["Inverse operation", "The operation that undoes another: addition ↔ subtraction; multiplication ↔ division."],
    ["Undo pair", "An operation and its inverse, joined at the hip — the partnership every un-step runs."],
    ["Reverse-order rule", "Working backwards' one law: the last step done is the first step undone."],
    ["World", "The state of things after one step ran — each un-step must restore one, in reverse."],
    ["Direction test", "The question asked before walking: which end is known, and which is wanted? End known → backwards."],
    ["Undo chain", "The operation line written in reverse, each step's operation swapped for its inverse, each output naming a world."],
    ["Smudged line", "A chain's one unknown middle, rebuilt by un-doing the chain until the smudge is all that remains."],
    ["Proof walk", "Running the rebuilt answer forward again — end to end — so the known end returns; the backwards answer's proof."],
    ["Latest departure", "Deadline minus chain length, rounded to the safe side — the latest start that still keeps the promise."],
    ["Safe-side rounding", "Rounding a latest start EARLIER (and a deadline later) so rounding buys slack, never debt."],
    ["Time walk", "Un-adding hours, then minutes, then halves — walking a clock backwards by the same un-steps as coins."],
    ["Meeting point", "Where a forward walk and a backward walk of the same problem arrive together — the mixed road's answer."],
    ["Needed rate", "A remaining amount divided by remaining time — the mixed road's most common question."],
    ["Mixed road", "Both ends known, the middle wanted: solve forward from the start and backward from the end, and meet in between."],
    ["Tool 3 — working backwards", "The shelf entry: undo in reverse order, name every world, prove it forward — for questions that arrive from the far end."],
  ],

};
