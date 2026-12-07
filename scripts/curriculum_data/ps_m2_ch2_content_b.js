// Course 5 (ps) — Module 2 Chapter 2 content, part B: Lesson 2
// (Rosa's round: the mixed chain, the running total, the order) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Rosa's round: the mixed chain, the running total, the order",
      paras: [
        "The chain is built; this lesson runs it. A mixed chain of rides and stops; a running total that catches mistakes at their own link; and the order question — which step feeds which — asked before the chain moves.",
      ],
      concepts: [
        {
          term: "The mixed chain — different jobs, different links",
          what: "A MIXED CHAIN is a chain whose links run different jobs: Rosa's round joins legs (2.4 + 1.8 + 3.1 = 7.3 km), REPEATS a rate to turn each leg into minutes (at 12 km an hour the body covers 12 km every 60 minutes, so 7.3 km costs 36.5 riding minutes), joins the stops (15 + 10 + 20 = 45 stop minutes), and joins the two totals (36.5 + 45 = 81.5 round minutes). Two jobs — join and repeat — alternating down one road, and the chain's honesty does not care: each link runs ONE job, names its output, hands it on. Mixed chains are the working world's normal shape; pure ones are textbook furniture.",
          why: "Because beginners meet their first mixed chain and freeze — 'which operation is this?' is a question for a step, not for a chain, and the freeze dissolves the moment the problem is cut into links. The three-leg round was never a division question or an addition question; it was a join, then a repeat, then a join — three small honest questions wearing one Saturday's clothes. Chapter 1's chooser, run per link, is the whole cure.",
          where: "Every route with stops; every recipe (weigh, then time, then combine); every invoice (line repeats, then a join, then a tax share); every project week.",
          connects: "Chapter 1's chooser (run once per link); the rate (the repeat hiding inside every leg); the running total (next concept: the chain's live scoreboard).",
          how: "Read Rosa's chain aloud, naming jobs at each link: legs 2.4 + 1.8 + 3.1 → 7.3 km (JOIN); 7.3 km at 12 km/h → 36.5 riding minutes (REPEAT — the rate does 60 minutes per 12 km, seven-point-three times minus the decimal, honestly 7.3 ÷ 12 × 60 = 36.5); stops 15 + 10 + 20 → 45 stop minutes (JOIN); 36.5 + 45 → 81.5 round minutes (JOIN). Four links, two jobs, one road.",
        },
        {
          term: "The running total — the chain's live scoreboard",
          what: "THE RUNNING TOTAL is the chain written with its total-so-far after every step, like a scoreboard: loading 15 (total 15) → ride 12 (total 27) → unload 10 (total 37) → ride 9 (total 46) → collect 20 (total 66) → ride 15.5 (total 81.5). The scoreboard's gift is LOCALITY: when a total looks wrong, the wrong link is the one where the scoreboard's step stopped making sense — and the fix is one link back, not a rebuild. Against a deadline the running total also tells the truth mid-round: after the bakery Rosa knows she has spent 66 minutes and has 15.5 to go — 'back by 10:52, ice is safe' — while the round is still running.",
          why: "Because a chain totalled only at the end is a test taken blind: mistakes hide inside it until the last line, and then the whole chain is suspect. The running total costs one small column and returns two big things — mistakes caught at their link, and mid-round confidence that the deadline is holding. Amara's till runs the same discipline hourly precisely so that a bad hour is caught within the hour; Rosa's board now does the same for minutes.",
          where: "The stall's hourly till count; every bank statement's running balance; the scoreboard of any match; every pipeline's stage-by-stage count.",
          connects: "The step check (the scoreboard makes it visible); the deadline (the total's job is to meet it); Module 3's patterns (a running total IS a sequence — Module 3's word, arriving early).",
          how: "Run Rosa's scoreboard aloud, watching the deadline: after loading — 15 minutes gone; after the stall ride — 27; after unloading — 37; after the bakery ride — 46; after collecting — 66; after the last ride — 81.5. At link 5 the round is eleven minutes from done and the scoreboard already says 'made it' — that mid-round sentence is the habit's whole worth.",
        },
        {
          term: "The order question — which step feeds which",
          what: "THE ORDER QUESTION asks, of a written chain, which steps must come before which — and it is answered by FEEDING, Module 1's Chapter 5 idea, returned: step A feeds step B when B's input is A's output. Rosa's chain feeds in one direction only: the legs must be joined before the rate can turn them into minutes; the stops must be joined before they can meet the riding total. But the round also hides a real order decision: the bakery must be collected AFTER the stall's empties are counted (the bakery fills what the stall reports) — an order the arithmetic cannot see, written on the RULES line. Order lives in two places: the arithmetic's feeding order and the world's working order, and a good chain honours both.",
          why: "Because the working world's worst chains are not wrong in arithmetic but wrong in order: the delivery loaded before it is addressed, the cake iced before it cools, the data cleaned before it is understood. Feeding makes the arithmetic's order visible — write each output, draw the arrow to its consumer, and the order reads itself off the page. The world's order rides the rules line and must be hunted there; Module 1 taught the hunting, and tonight it pays.",
          where: "Every route and recipe; every pipeline (extract before transform, transform before load); every handover; every project plan that has ever failed at a dependency.",
          connects: "Module 1 Chapter 5 (feeding, arrived from splitting); the wrong order (Lesson 3's second chain break); Chapter 4 of this module (diagrams that DRAW the feeding).",
          how: "Answer the order question for Rosa's board: legs before rate (the rate eats the joined legs — feeding); stops before total (the total eats the joined stops — feeding); stall drop before bakery collect (the bakery fills the counted empties — the world's order, from the rules line). Two orders, one board, neither negotiable.",
        },
        {
          term: "The deadline and the slack — the chain's last link",
          what: "THE DEADLINE is the chain's final joint, and it runs a comparison: 81.5 minutes against the 90 minutes between 9:30 and 11:00 — 8.5 minutes of SLACK. Slack is not comfort; slack is INFORMATION: it says which surprises the plan survives (the bakery five minutes slow — safe; ten minutes slow — still safe; twenty minutes slow — the ice is missed by two and a half). A chain without its deadline has no slack, and a plan without slack is a promise made by someone who has not read their own chain. Tonight's board ends with the slack written under the total, the way a good estimate ends with its assumptions.",
          why: "Because chains exist to be set against something, and the slack number is where planning happens. 'Can Rosa also drop the week's receipts at the bank — ten minutes, next door to the depot?' is not a new chain; it is the old chain plus a link, answered by the slack: 8.5 minus 10 is negative — the ice van is missed — unless another link gives the minutes back. Every real schedule conversation is a slack conversation, and beginners who cannot compute slack can only attend those meetings as spectators.",
          where: "Every deadline in the working world; every bus connection; every 'can we also fit in…' ever asked; every production go-live.",
          connects: "The running total (slack is its final reading); the wrong order (Lesson 3: slack lost to bad order, not bad arithmetic); Chapter 6 (estimation — the slack's rough cousin, checked before the chain is run).",
          how: "Set Rosa's chain against the deadline aloud: 9:30 out, 11:00 ice van — 90 minutes available; 81.5 minutes chained; slack = 90 − 81.5 = 8.5 minutes, written under the total. Then the slack question: 'ten minutes at the bank?' — 8.5 − 10 = −1.5: missed. 'The receipts tomorrow instead?' — the chain survives unchanged, and the decision is made by the slack, not the nerves.",
        },
      ],
      figure: {
        file: "ps_m2_ch2_fig2_round.png",
        caption: "Figure 2.5 — Rosa's round, chained: the mixed chain as a road (depot → stall 2.4 km → bakery 1.8 km → depot 3.1 km, legs joined into 7.3 km, the rate turning them into 36.5 riding minutes; stops 15 + 10 + 20 = 45; total 36.5 + 45 = 81.5 round minutes); the running total as a scoreboard after every link (15 · 27 · 37 · 46 · 66 · 81.5); the order arrows (legs feed the rate; empties counted before the bakery fills); and the deadline joint (9:30 out, 11:00 ice van, 90 available, 81.5 chained, 8.5 minutes of slack written under the total).",
        reading: [
          "Reading the picture: the top panel is the road itself — three legs with their kilometres, three stops with their minutes, the join and repeat jobs labelled on the links that run them.",
          "Read the middle panel as the scoreboard: the same six steps with the running total after each — 15, 27, 37, 46, 66, 81.5 — the mistake-catching locality visible as the numbers climb.",
          "Use the bottom panel as the deadline joint: the 90-minute window drawn against the 81.5-minute chain, the 8.5 minutes of slack shaded, and the bank-detour question stamped with its honest verdict (8.5 − 10 = missed). The whole chapter in one picture: chain, scoreboard, order, slack.",
        ],
      },
      exercise: {
        title: "Exercise — Run a chain of your own",
        task: "Part one: chain your own morning route (home to work or school) in honest steps with named outputs — travel links and stops, one job each — and set it against a real arrival time to find the slack. Part two: add one proposed link ('stop for bread on the way') and say from the slack whether it fits. Part three: name one feeding order in your chain and one world order (a step that must precede another for a reason arithmetic cannot see), and say where each lives.",
        hint: "Part one: if any step is 'about half an hour', split it until it is measured. Part two: the slack decides, not the hope — a negative slack is a finding, not a failure. Part three: feeding lives in the outputs (B eats A's output); world order lives in the rules line (the bakery fills counted empties).",
        solution: [
          "My morning chain, chained: walk to the bus 8 min (total 8) → wait 4 min (12) → ride 22 min (34) → walk to the bakery 3 min (37) → buy bread 6 min (43) → walk to work 9 min (52). Against the 8:15 departure-for-9:10 rule: leave 8:15, arrive 9:07 — 3 minutes of slack. Every output named, every link one job, the scoreboard running.",
          "The proposed link — 'also post a letter, 7 minutes': slack says 3 − 7 = −4: the plan misses. The chain offers two honest answers: move the link to lunch (the chain survives) or leave 4 minutes earlier (the slack rebuilds to 3). The decision is arithmetic plus honesty, not hope — which is the strategy's whole sermon.",
          "The orders, named: FEEDING — the wait must follow the walk (the waiting starts when the bus stop is reached — the scoreboard's 12 eats the 8 and the 4); WORLD — the bread is bought on the way OUT (the bakery is passed at link 4, not on the way home) — arithmetic cannot see that; the route's geometry, living on the rules line, can. Two orders, one morning, both written.",
        ],
      },
    },
  ],

  terminology: [
    ["Step", "The chain's smallest honest unit: one job, one named output, one unit."],
    ["Chain", "Steps joined by their named outputs, each output the next step's input."],
    ["Named output", "A step's result written as a named thing with its unit — the chain's joints."],
    ["Write-before-run", "The rule that steps and names go on paper before any arithmetic runs."],
    ["Fat step", "A broken step doing two jobs at once; it cannot be checked, only lived with."],
    ["Mixed chain", "A chain whose links run different jobs — joins, repeats and shares on one road."],
    ["Running total", "The total-so-far written after every step, so mistakes are caught at their own link."],
    ["Step check", "Verifying one link (by turning it around) before the next step stands on it."],
    ["Feeding", "The order the arithmetic imposes: B feeds on A when B's input is A's output."],
    ["World order", "The order the world imposes for non-arithmetic reasons — the bakery fills counted empties."],
    ["Order question", "'Which step feeds which?' — answered from outputs and consumers, or from the rules line."],
    ["Deadline", "The chain's final joint: the chained total set against the time actually available."],
    ["Slack", "Available time minus chained time; the number that says which surprises the plan survives."],
    ["Chain break", "A skipped step or a wrong order — the two ways written chains die."],
    ["Skipped step", "A break whose symptom is an output with no link that produced it."],
    ["Latest departure", "The last moment a chain can start and still meet its deadline — the chain run backwards."],
    ["Tool 2 — the step chain", "The shelf entry: one job, one named output, one link at a time; write before run; check each link."],
  ],

};
