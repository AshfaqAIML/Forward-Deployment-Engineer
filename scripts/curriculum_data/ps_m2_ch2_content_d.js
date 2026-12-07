// Course 5 (ps) — Module 2 Chapter 2 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the anatomy, the road and the breaks. The first draws the chain's own body: one link large (one job, one named output), the joints joining into totals, and the two rules — write before run, check before standing. The second is Rosa's round on a board: the mixed chain as a road, the running total as a scoreboard, the order arrows, and the deadline joint with its slack shaded. The third is the failure wall and the exit: the skipped step's gap, the wrong order's dead weight, the backwards walk returning every given — and Tool 2 mounted on the shelf.",
    figures: [
      { number: "Figure 2.4", ref: "Lesson 1", note: "The chain's anatomy: a step (ride depot to stall: 2.4 km at 12 km/h → 12 minutes of riding); the named outputs as joints (riding minutes 12 + 9 + 15.5 → 36.5; stop minutes 15 + 10 + 20 → 45; round minutes 36.5 + 45 → 81.5); write-before-run; the step check turning 15.5 minutes back into 3.1 km." },
      { number: "Figure 2.5", ref: "Lesson 2", note: "Rosa's round: the mixed chain as a road (legs joined 7.3 km, the rate repeating into 36.5 riding minutes, stops joining into 45, total 81.5); the scoreboard (15 · 27 · 37 · 46 · 66 · 81.5); the feeding arrows and the world order (empties counted before the bakery fills); the deadline joint — 90 available, 81.5 chained, 8.5 slack." },
      { number: "Figure 2.6", ref: "Lesson 3", note: "The chain breaks and the backwards road: the skipped step's scoreboard gap (46 → 80); the wrong order's dead weight (40 buns loaded where 20 were needed — 40 coins riding home); the backwards walk (81.5 → 66 → 46 → 37 → 27 → 15 → 0); and Tool 2 mounted, five hooks waiting." },
    ],
    tables: [
      "A reading order for the pictures: learn Figure 2.4 until you can draw one honest link from memory (job in, named output out); keep Figure 2.5 beside your next plan — the scoreboard and the shaded slack are the two habits the picture wants you to copy; return to Figure 2.6 whenever a finished plan feels wrong and you cannot say why — the two breaks and the backwards walk between them find it.",
      "The three figures also trace the chapter's teaching order — the parts (2.4), the running (2.5), the failures and the proof (2.6) — so a learner revisiting after a gap can rebuild the chapter from the pictures alone: build the links, run the road, then break it on purpose and walk it home backwards.",
    ],
  },

  practical: [
    "Chain one real route tomorrow — to work, to school, to the shop — in honest one-job steps with named outputs, and set it against a real arrival time to find the slack. Write before you ride.",
    "Keep the running total on the chain: a small column of totals-so-far after every link, and at day's end find the one link where your board and your morning disagreed.",
    "Audit one 'about' from your week on purpose: hunt the fat step inside it ('about half an hour' is usually two steps and a queue), split it, and see how many minutes the approximation was hiding.",
    "Run one finished chain backwards tonight — link by link, undoing each job with its partner — and watch one given number return at its own link; keep the walk under a minute.",
    "Mount Tool 2 on the shelf: 'THE STEP CHAIN — one job per step · names before numbers · running total · check each link · read the slack · walk it backwards.' Then say the shelf from memory: chooser, chain. Two tools down, five to go.",
  ],

  mistakes: [
    {
      mistake: "Writing one fat step where two honest steps belong",
      why: "'Travel and unload, about half an hour' feels like one activity because it happens in one place — and half the plan's mistakes hide inside that feeling.",
      fix: "Split any step with 'and' in it, and hunt the word 'about': one job, one named output per link — the split is the honesty.",
    },
    {
      mistake: "Running the arithmetic before writing the chain",
      why: "The numbers call, and the plan becomes a record of whatever order the arithmetic happened to take — momentum dressed as method.",
      fix: "Write-before-run: steps and blank output names first; the arithmetic fills blanks afterwards, into an order that was chosen rather than inherited.",
    },
    {
      mistake: "Totaling only at the end",
      why: "An end-only total is a test taken blind: every mistake hides inside it until the last line, and then the whole chain is suspect.",
      fix: "Keep the running total after every link — the wrong link is the one where the scoreboard stopped making sense, and the fix is one link back.",
    },
    {
      mistake: "Ignoring the order because the arithmetic is right",
      why: "Every number can check out and the round can still arrive with 40 buns where 20 were needed — order is a feeding property, not an arithmetic one.",
      fix: "Ask the order question before the chain moves: draw each output and its consumer; the world's order (the bakery fills counted empties) rides the rules line.",
    },
    {
      mistake: "Calling the chain done without setting it against anything",
      why: "A total that meets no deadline answers no question — and a plan without slack is a promise made by someone who has not read their own chain.",
      fix: "End every chain at its deadline joint: available minus chained equals slack, written under the total — and let the slack decide what fits and what must wait.",
    },
    {
      mistake: "Rounding away the half-minutes",
      why: "36.5 riding minutes rounds to 37 and feels safer — but rounding down rounds the slack UP, and the ice van does not honour optimistic arithmetic.",
      fix: "Keep the awkward halves until the deadline joint, then round to the SAFE side: earlier, not later. Honesty before comfort; comfort, if earned, at the very end.",
    },
  ],

  guided: [
    {
      title: "Guided activity 1 — The fat-step hunt",
      text: "Take one routine you know by feel — your morning, your cooking, your closing-up — and write it as five to eight steps WITHOUT looking at the clock or the route. Then hunt your own board: circle every 'about', every 'and', every step whose output has no unit. Split what you find, estimate the honest links, and compare against the real thing the next time you run it. The difference between your board and your routine is the lesson — and it is usually measured in minutes you had been rounding away for years.",
    },
    {
      title: "Guided activity 2 — The board, built and walked",
      text: "Rebuild Rosa's board from memory on a blank page: the six steps with blank outputs, the two orders, the deadline joint. Then fill it from this chapter's numbers and walk it twice — forwards for the slack, backwards for the proof. When both walks hold, change one number on purpose (make the bakery stop 35 minutes) and re-run both walks: the slack moves, the verdict moves, and the board — not the feeling — does the deciding.",
      tableNote: "A completed board to compare against (adapt the words, keep the shape)",
      headers: ["Step", "Job", "Output", "Running total"],
      rows: [
        ["1 · Load at depot", "— (a wait)", "loading 15 min", "15"],
        ["2 · Ride depot → stall", "rate (repeat)", "12 riding min", "27"],
        ["3 · Unload at stall", "— (a wait)", "10 unload min", "37"],
        ["4 · Ride stall → bakery", "rate (repeat)", "9 riding min", "46"],
        ["5 · Collect at bakery", "— (a wait)", "20 collect min", "66"],
        ["6 · Ride bakery → depot", "rate (repeat)", "15.5 riding min", "81.5"],
        ["Deadline joint", "comparison", "90 available − 81.5 chained", "8.5 slack"],
      ],
      tableAfter: "Check your board against this one link by link — the numbers matter less than the shape: one job per step, an output name on every link, the total after every step, the slack under the total.",
    },
    {
      title: "Guided activity 3 — The two-direction test",
      text: "Take your Lesson 2 morning chain and run the two-direction test on it. Forward: start plus chain equals arrival — say the arrival aloud. Backward: deadline minus chain equals latest start — say the latest start aloud. Both sentences should name the same chain, and any mismatch between your two answers is a link that is fat, skipped, or rounded the wrong way. Fix it until forward and backward agree, then keep the two sentences: they are the same chain worn as a plan and as a promise, and the working world will ask you for both.",
    },
  ],

};
