// Course 5 (ps) — Module 2 Chapter 2 content, part C: Lesson 3
// (chain breaks, the chain run backwards) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — Chain breaks and the backwards road: where chains die, and what runs them in reverse",
      paras: [
        "A chain is only as honest as its weakest link, and this lesson hunts the two breaks by their symptoms. Then the chain is turned around and run backwards — tonight as a check, and Chapter 3 will promote it to a whole strategy.",
      ],
      concepts: [
        {
          term: "Chain break 1 — the skipped step",
          what: "THE SKIPPED STEP is the first break, and its symptom is unmistakable once named: AN OUTPUT WITH NO LINK THAT PRODUCED IT. The board says 'round 80 minutes' but nowhere does a link produce the number 80; the scoreboard jumps 46 → 80 with nothing between; the total was carried in someone's head and rounded on the way. Rosa's first version of the board had exactly this — 'get there, about 40 minutes' — one fat step hiding a ride, an unload and a queue. The cure is the write-before-run rule plus the scoreboard: a skipped step cannot survive a running total, because the scoreboard demands a number at EVERY link, and a head-number cannot supply one.",
          why: "Because skipped steps are where plans quietly fail: the schedule that says 'travel and setup, 40 minutes' skips the queue, and the queue is fifteen minutes, and the ice van is missed by the exact amount nobody wrote. The break feels innocent — 'I know the round, no need to write the middle' — and the cost is always paid at the deadline, where the missing link would have shown. Chains are cheap to write and expensive to assume; that is the whole economics of the strategy.",
          where: "Every 'and then the rest takes care of itself'; every schedule with a soft middle; every estimate that misses not by arithmetic but by an unwritten step.",
          connects: "The write-before-run rule (the skipped step's cure); the running total (its detector); Module 1's trouble type 3 (too big — the fat step IS a small 'too big').",
          how: "Audit Rosa's first board for skips: 'ride over, about 40' — where is the unload? Where is the bakery queue? The outputs 10 and 20 have no links. Rewrite with links and the honest round is 81.5 minutes, not 40 — and the eight-minute slack is known before the bike moves, not discovered at 10:52.",
        },
        {
          term: "Chain break 2 — the wrong order",
          what: "THE WRONG ORDER is the second break, and its symptom is an output that arrives AFTER it was needed: the van loaded before the list says what to load; the bakery collected before the stall's empties are counted (so the bakery fills numbers the stall never reported); the rate applied before the legs are joined (turning each leg into minutes separately is honest — turning only SOME legs in is not). The arithmetic checks out link by link and the round still fails, because order is not an arithmetic property — it is a feeding property, and feeding is read off the outputs and their consumers, not off the numbers.",
          why: "Because wrong-order failures are the ones that feel like bad luck: every number on the board is right, every step was run carefully, and the delivery still arrives with tomorrow's bread and yesterday's empties. The beginner blames the arithmetic and re-runs the chain — same numbers, same order, same failure. The strategy's answer is the order question, asked BEFORE the chain moves: draw each output, draw its arrow to its consumer, and the order reads itself. Module 1's Chapter 5 drew exactly these arrows inside a split; tonight they schedule a Saturday.",
          where: "Every iced-before-cooled cake; every integration run before its data arrives; every apology sent before the fix; every dependency ignored at full speed.",
          connects: "The order question (Lesson 2); feeding and the world order (the two orders that can go wrong); Chapter 4 (the diagram — feeding drawn is feeding respected).",
          how: "Break Rosa's chain on purpose, once: collect at the bakery BEFORE the stall's empties are counted — the bakery loads 40 buns, the stall only needed 20, and 20 ride home as dead weight (and dead cost: 20 × 2 = 40 coins of unsold bread). The arithmetic never notices; the feeding does. Restore the order — empties counted, THEN bakery filled — and the failure cannot occur.",
        },
        {
          term: "The chain run backwards — tonight a check, tomorrow a strategy",
          what: "THE CHAIN RUN BACKWARDS takes the finished chain and walks it from the last output to the first given, undoing each link with its undo partner — the step check, promoted to the whole chain at once: 81.5 round minutes, undo the last ride (−15.5 → 66), undo the collecting (−20 → 46), undo the bakery ride (−9 → 37), undo the unload (−10 → 27), undo the stall ride (−12 → 15), undo the loading (−15 → 0). Every given number returns at its own link, and the chain is proven end to end in ten seconds. Rosa's board passed it tonight; and the same walk answers a NEW question — 'what is the latest she can leave?' — which is where Chapter 3 takes the idea and gives it a chapter of its own.",
          why: "Because running backwards is the cheapest whole-chain test that exists: no arithmetic redone, no chain rebuilt — the same numbers, walked the other way, and any link that was fat, skipped or wrongly ordered announces itself by failing to rebuild its given. And because the backwards walk is secretly a planning tool: 'latest departure' is a deadline question the chain answers by running in reverse (11:00 minus 81.5 minutes of chain = 9:38), and every real-world schedule conversation is half forward chains and half backwards ones.",
          where: "The ten-second audit of any finished chain; every reconciliation pass; every 'when must we start?' question; Chapter 3's whole subject, waiting in the wings.",
          connects: "Choosing backwards (Chapter 1's per-answer check, now whole-chain); the step check (its own parent idea); Chapter 3 (working backwards — the promoted strategy); Module 5 (checking, where the backwards walk will be law).",
          how: "Walk Rosa's chain backwards once, aloud, watching the givens return: 81.5 − 15.5 = 66; 66 − 20 = 46; 46 − 9 = 37; 37 − 10 = 27; 27 − 12 = 15; 15 − 15 = 0 — the depot, at 9:30, where the chain was born. Every link rebuilt its given; the board is proven; and the 9:38 latest departure sits in the same walk, one page ahead of its own chapter.",
        },
        {
          term: "Tool 2 mounted — the step chain",
          what: "TOOL 2 is THE STEP CHAIN, and tonight it goes on the shelf beside the operation chooser. Its label, written small and honest: 'Cut the problem into one-job steps; write the steps and their output names BEFORE running; keep a running total; check each link before standing on it; set the finished chain against its deadline and read the slack; run the whole chain backwards before trusting it. Use: any problem whose answer needs more than one operation, or any plan with a clock on it. Cost: a board, a pen, and the patience to write before riding.' Six habits in one tool, and every one of them earned by a Saturday that had been ridden by feel for a year.",
          why: "Because a strategy is not a slogan; it is a checklist that survived contact with a real round. The step chain's six clauses each name a failure this chapter watched happen: the fat step (cut into one-job steps), the head-number (write before run), the late-caught mistake (running total), the standing-on-broken-links (step check), the untested promise (slack), and the unproven chain (the backwards walk). Tools on this shelf keep their scars, and that is what makes them tools rather than tips.",
          where: "The shelf's second hook; every Saturday board from now on; every project plan, recipe and route the learner will ever run.",
          connects: "Tool 1 (the chooser — every link runs one); Chapter 3 (working backwards — Tool 2's final check, promoted); the whole remaining module (every later tool is run as a chain of steps).",
          how: "Mount it tonight, in your own book: 'TOOL 2 — THE STEP CHAIN: one job per step · names before numbers · running total · check each link · read the slack · walk it backwards.' Then say the shelf from memory: chooser, chain. Five hooks remain; the workshop is two tools old and already unrecognisable.",
        },
      ],
      figure: {
        file: "ps_m2_ch2_fig3_breaks.png",
        caption: "Figure 2.6 — Where chains die, and the backwards road: the skipped step (a board whose scoreboard jumps 46 → 80 with no link between — the head-number caught by the running total); the wrong order (the bakery collected before the empties are counted: 40 buns loaded where 20 were needed, 40 coins riding home dead weight); the chain walked backwards (81.5 → 66 → 46 → 37 → 27 → 15 → 0, every given rebuilt at its own link); and Tool 2 mounted on the strategy shelf (one job per step · names before numbers · running total · check each link · read the slack · walk it backwards), five hooks waiting.",
        reading: [
          "Reading the picture: the left panel is the skipped step's symptom — the scoreboard drawn with its gap circled, the missing link's outline drawn where the number jumped.",
          "Read the centre panel as the wrong order: the round drawn with the bakery stop placed before the stall's count, the 40-coin dead weight stamped on the arrow that carries it home.",
          "Use the right panel as the two closings: the backwards walk as six un-steps returning to the depot at zero, and Tool 2's shelf label written in full. Chapter 3's road sign — LATEST DEPARTURE 9:38 — stands at the bottom, one page early on purpose.",
        ],
      },
      exercise: {
        title: "Exercise — Break it, then prove it",
        task: "Part one: take your own morning chain from Lesson 2's exercise and audit it for the two breaks — is any step fat? Does any output arrive after it was needed? Fix what you find, honestly. Part two: run the fixed chain backwards, link by link, and show one given number returning. Part three: your chain's deadline is suddenly 10 minutes earlier — run the chain backwards FROM the new deadline to find the new latest start, and say what link you would trim instead.",
        hint: "Part one: fat steps hide inside 'about' — hunt the word. Part two: the backwards walk is six small subtractions on a morning like Rosa's; the given that returns should be your leaving time. Part three: new deadline minus chain length = new latest start — and a trimmed link is a link you can name, not a hope you can feel.",
        solution: [
          "The audit: my 'morning prep, about 25 minutes' was a fat step — split: shower 9 min, dress 4 min, pack 7 minutes (total 20 — five minutes found that 'about' had been eating). No wrong orders found: the bread is still bought on the way out (world order honoured). The fixed chain: wake 7:00 → prep 20 → breakfast 12 → walk-ride 52 — arrive 8:24, slack 6 minutes.",
          "The backwards walk, proving it: arrive 8:24 − 9 (last walk) = 8:15 − 22 (ride) = 7:53 − 4 (wait) = 7:49 − 8 (first walk) = 7:41 − 12 (breakfast) = 7:29 − 20 (prep) = 7:09... and the wake was 7:00 — a NINE-minute mismatch. The backwards walk caught what the forward run hid: the prep split's 20 was itself optimistic (it is 29 in reality). The chain is now rebuilt honestly — and that catch is the exercise's whole point.",
          "The new deadline, run backwards: arrive 8:14 instead of 8:24 → latest wake = 8:14 − 81 = 6:53, or trim a link: breakfast 12 → 7 minutes (eat standing — a named link, a named cost) buys back 5. I choose the trim I can actually do — breakfast 7 minutes, wake 7:04, slack 6 — and the choice is made from named links, which is the difference between planning and wishing.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — Rosa's round, chained and set against the ice van",
      setup: "Rosa leaves the depot at 9:30. The round: load crates 15 minutes; ride depot to stall 2.4 km; unload 10 minutes; ride stall to bakery 1.8 km; collect 20 minutes; ride bakery to depot 3.1 km. She rides at 12 km an hour. The ice van reaches the depot at 11:00. Write the chain with named outputs, run it with a running total, and say whether she makes it — with how many minutes of slack.",
      steps: [
        "Write before run: six steps on the board, six blank output names. The rides need two jobs each? No — one job per link: the legs are JOINED first, then the rate REPEATS once over the whole 7.3 km. Order: legs before rate (feeding — the rate eats the joined legs).",
        "Join the legs: 2.4 + 1.8 + 3.1 = 7.3 km (output: round distance 7.3 km).",
        "Repeat the rate over the whole distance: at 12 km an hour, minutes = 7.3 ÷ 12 × 60 = 36.5 (output: riding minutes 36.5). The half-minute is kept — it is honest, even if it is awkward.",
        "Join the stops: 15 + 10 + 20 = 45 (output: stop minutes 45).",
        "Join the two totals: 36.5 + 45 = 81.5 (output: round minutes 81.5). Running total if chained step by step: 15 · 27 · 37 · 46 · 66 · 81.5 — the same answer, with every link visible as it lands.",
        "The deadline joint: 9:30 out, ice van 11:00 → 90 minutes available. 90 − 81.5 = 8.5 minutes of slack — Rosa makes it, and the slack says which surprises survive her (bakery 8 minutes slow: safe; 10 minutes slow: still safe by a rounding; 20 minutes slow: missed). The chain did not change the round; it changed what the round can promise.",
      ],
    },
    {
      title: "Worked example 2 — The bank-bag chain: full bags and an honest remainder",
      setup: "The day's takings are 258 coins. Bank bags hold 20 coins each. Chain the bagging: how many full bags, how many loose coins, and what must be true before the bags are sealed? Then check the chain backwards.",
      steps: [
        "Write before run: the chain has two links — share the coins into 20-coin groups (grouping costume), then remove the bagged from the total to find the loose. Output names first: full-bag count, bagged coins, loose coins.",
        "Run the share: 258 ÷ 20 = 12.9 — but bags are whole things, so the grouping costume applies its whole-number rule: 12 full bags (a count, not 12.9 of anything).",
        "Run the repeat to name the bagged coins: 12 × 20 = 240 (output: bagged coins 240) — and the share's leftover 12.9 − 12 = 0.9 of a bag is NOT 18 coins until it is computed honestly.",
        "Run the remove for the loose: 258 − 240 = 18 (output: loose coins 18). The costume check: 12 BAGS (a count), 240 COINS (a total), 18 COINS loose (an amount) — three different named things, one chain.",
        "Check backwards: 240 + 18 = 258 — the takings rebuilt from the chain's own outputs; and 240 ÷ 20 = 12 — the bags rebuilt. The given numbers return; the chain is proven; the 18 loose coins ride in the small pouch, written on the slip beside the bags — the same honesty Module 1 put on every known line, now doing a bank run.",
      ],
    },
    {
      title: "Worked example 3 — The latest departure: the chain run backwards from the deadline",
      setup: "The ice van comes at 11:00, no later. Rosa's chain is 81.5 minutes long, link for link. What is the latest minute she can leave the depot and still be back for the ice? Then: Ben proposes leaving at 10:15 instead ('the bakery queue is shorter later'). What does the chain say?",
      steps: [
        "Turn the chain around: instead of 'start plus chain equals arrival', ask 'deadline minus chain equals start' — the same links, walked from the far end. This is the backwards walk, run as a PLAN instead of a check (Chapter 3 arrives here, eight minutes early).",
        "Run it: 11:00 − 81.5 minutes. Take the riding and stops apart if the subtraction is awkward: 11:00 minus 81 minutes is 9:39, minus the half-minute more is 9:38 and a half — round to the safe side (earlier), 9:38. Latest departure: 9:38.",
        "The slack sentence, restated as a promise: leaving at 9:38 uses every minute of the chain with half a minute spare — leaving at Rosa's actual 9:30 buys the 8.5 minutes of slack the board already showed. The two answers are the same chain read from its two ends.",
        "Ben's plan, tested by the same walk: 10:15 + 81.5 minutes = 11:36 and a half — past 11:00 by 36.5 minutes; the ice van is missed by more than half an hour. The queue would have to be 36.5 minutes SHORTER than 20 for Ben to break even — a claim about a link, checkable on a Saturday, not a hope about a morning.",
        "The lesson, named: chains answer questions in both directions. Forward they say 'when will we arrive?'; backwards they say 'when must we start?' — and the working world asks the second question far more often than the first. Chapter 3 gives it the whole chapter it has been earning all evening.",
      ],
    },
  ],

};
