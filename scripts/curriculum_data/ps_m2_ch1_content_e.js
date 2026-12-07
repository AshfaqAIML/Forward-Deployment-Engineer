// Course 5 (ps) — Module 2 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the four jobs, the chooser, the chain — moving from naming to choosing to checking. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the job and the operation for each: (a) 'What is a crate of rolls worth, at 1 coin a roll?' (b) 'The till held 298 coins and the float was 40 — what did the day take?' (c) 'The van's morning load was 240 kg, and the afternoon load is 60 kg heavier — how heavy is the afternoon load?'", hint: "(a) every roll carries 1 coin, twenty-four of them. (b) the till at close is takings JOINED with float — undo a join to find one part. (c) 'heavier' measures, it does not remove — but the QUESTION here builds the afternoon load up." },
      { q: "B2. Run the chooser aloud on this question and beware the bait: 'Rosa sold 48 buns and 4 trays were full at the end — how many more buns than trays?' Name the job, the costume, the operation, and run it.", hint: "Two piles stand whole — buns sold, trays full — and the question measures the gap between them. The word 'more' is the bait; the doing is the truth." },
      { q: "B3. Write the operation chain, with named outputs, for the morning's start: 'The stall opened with 5 crates of rolls at 24 rolls a crate, and 4 trays of buns at 12 buns a tray. How many items opened the day?'", hint: "Two repeats first (crates, trays), then a join. Name every output — roll count, bun count, item count — and put a unit on each." },
    ],
    intermediate: [
      { q: "I1. A customer buys two rolls and three buns and pays with a 20-coin note. Name BOTH jobs before running either, then chain them with named outputs and give the change. Prices: rolls 1 coin, buns 2 coins.", hint: "Step one is repeats and a join (the owed total); step two is the remove (the note against the owed). The half-answer trap is answering only the first step." },
      { q: "I2. The three sellers split a 54-coin bonus evenly. (a) Which share costume is this, and what does each seller get? (b) Turn the answer backwards: rebuild the bonus from the share using the undo partner. (c) A 50-coin bonus would give 50 ÷ 3 = 16.67 — say in one sentence why that answer needs a costume check.", hint: "(a) one whole, three even parts — fair-share. (b) 18 × 3 rebuilds 54. (c) coins can be split in principle, but ask what the RULES line says about rounding — 16 coins each with 2 left over is one honest costume." },
      { q: "I3. 'The day took 258 coins. Juice alone took 108. What did rolls and buns take TOGETHER?' Run the chooser, run the operation, and then run the unit check on the answer.", hint: "A part is removed from a whole to leave the other parts; then say the answer's costume honestly — coins, and WHICH coins." },
    ],
    challenging: [
      { q: "C1. Mr. Osei's van holds 300 kg. A crate of rolls weighs 8 kg, a bun tray 4 kg, a juice pack 3 kg. He plans 30 crates, 12 trays and 4 packs. (a) Name the jobs and chain the load, with named outputs. (b) Does the plan fit 300 kg exactly? (c) Turn the total backwards, undoing one step, to prove it.", hint: "Three repeats (30 × 8, 12 × 4, 4 × 3), then a join. Then check: 240 + 48 + 12 — and the undo is subtracting one part back out." },
      { q: "C2. Amara's till at close held 298 coins. The float was 40. Rolls took 96 coins and juice took 108. The bun line is smudged. (a) Chain backwards to the day's takings, then to the bun coins. (b) The buns are 2 coins each — how many buns were sold? (c) Which three jobs ran, and in what order?", hint: "Remove (takings from till), remove (rolls and juice from takings), share (coins into 2-coin buns). The undo partnership does the walking — Chapter 3 will make this a whole strategy." },
      { q: "C3. Write TWO questions about Rosa's round (legs 2.4, 1.8 and 3.1 km) — one whose honest job is a JOIN, and one whose bait word disagrees with its honest job — and solve both with named outputs. Then say which of the two a word-matcher would get wrong, and how the chooser saves them.", hint: "The join is easy ('how far in all'). For the trap, try 'how many MORE kilometres is the bakery leg (3.1) than the depot leg (2.4)?' — 'more' baiting plus, the job measuring a gap." },
    ],
  },

  revision: [
    "Every numerical question does one of four jobs to its quantities: join, remove, repeat, or share.",
    "Join puts piles together into a whole: addition. Remove takes away or measures a gap: subtraction — take-away loses, comparison only measures.",
    "Repeat adds the same amount many times: multiplication. Every rate (coins per bun, bottles per pack) hides a repeat.",
    "Share splits a whole evenly (fair-share) or counts equal groups (grouping): division — the answer's costume decides what it MEANS.",
    "The chooser question runs before any arithmetic: 'what is the question DOING — joining, removing, repeating, sharing?'",
    "Signal words (in all, left, change, each, per, shared) are clues, never decisions: the trap is choosing by surface words instead of structure.",
    "Two-step questions hide two jobs in one sentence; name BOTH before running either — the half-answer is worse than the wrong answer.",
    "The operation chain writes the jobs as steps with NAMED OUTPUTS — roll coins, bun coins, day total — and a chain without names cannot be checked.",
    "The unit check is the answer's second half: '12 WHAT?' — a trapped operation shows up first as a wrong costume (buns per tray is a rate; trays is a count).",
    "Choosing backwards checks any answer in ten seconds: undo each step with its partner (add by subtract, multiply by divide) and watch the given numbers return.",
  ],

  engineering: [
    "Dee's working day is four jobs wearing overalls. An incident ticket says 'the service handled 4,800 requests on Monday and 6,200 on Tuesday' — a join, if the question is the two-day total (11,000); a comparison, if the question is the growth (1,400 more); and a rate question, if it asks for requests per hour. Same numbers, three different jobs, and the report's next paragraph depends on which one was actually asked. Engineers who name the job before computing write reports that survive reading; the others produce numbers that are correct and useless.",
    "Unit checks are production incidents prevented young. Dee once found a dashboard reporting 'memory usage 12' — twelve WHAT? — because a join of two counters with different units (megabytes and gigabytes) had been run without a costume check. The arithmetic was flawless; the unit was a lie; the alert that fired on it paged the wrong team. Her rule since: 'every number on a dashboard carries its unit, or it does not ship' — the same rule this chapter mounts on the page.",
    "Two-step questions are the bread of backend work. 'The queue holds 90 jobs, the worker drains 30 per minute, and each page serves 12 items' — rate math is repeats and shares stacked three deep, and the junior who answers only the first step ships a latency estimate that is off by a factor of twelve. Dee's code review question is this chapter's chooser, verbatim: 'what is this calculation DOING?' If the answer names the jobs, the code usually follows.",
    "The undo partnership is how engineers audit anything. Every financial pipeline Dee has written ends with a reverse pass: the batch total is recomputed by subtracting each item back out, the way 298 − 40 = 258 and 258 − 96 − 108 = 54 rebuild the stall's evening. The reverse pass catches the classic silent bug — an item counted twice — because doubling survives forward arithmetic and dies under the undo. Choosing backwards is not a study trick; it is the shape of every reconciliation job that pays an engineer's salary.",
    "And the operation chooser is the interview itself. 'How would you estimate the cost of this feature?' is a rates-and-repeats question; 'what is the failure rate difference between the two deployments?' is a comparison; 'what is the total storage for the year?' is a join of twelve repeats. Interviewers ask them because the words never announce the job, and the candidate who names the doing before touching the numbers is demonstrating, live, the difference between an engineer and a calculator with credentials.",
  ],

  answers: [
    { ref: "B1", answer: [
      "(a) REPEAT — every roll carries 1 coin, twenty-four of them: 24 × 1 = 24 coins per crate. (b) JOIN undone — the till at close is takings joined with float, so takings = 298 − 40 = 258 coins (a remove that undoes a join; Chapter 3's whole idea, met early). (c) JOIN — the afternoon load is BUILT UP from the morning's, heavier by a measured gap: 240 + 60 = 300 kg. Three questions, three jobs, one bait word ('heavier') read honestly as building, not removing.",
    ] },
    { ref: "B2", answer: [
      "The chooser, aloud: two piles stand whole — 48 buns and 4 trays — and the question measures the GAP between them. Job: REMOVE, comparison costume; operation: subtraction. 48 − 4 = 44 more buns than trays. The bait: 'more' pulls toward plus (48 + 4 = 52, a number that answers nothing asked). The unit check closes it: 44 MORE BUNS THAN TRAYS — a gap between two named piles, nothing removed, nothing joined.",
    ] },
    { ref: "B3", answer: [
      "The chain, named: roll count = 5 × 24 = 120 rolls (repeat — every crate carries 24); bun count = 4 × 12 = 48 buns (repeat — every tray carries 12); item count = 120 + 48 = 168 items (join — two piles into one opening count). Every output carries its unit (rolls, buns, items), and the backwards check rebuilds a given: 168 − 48 = 120 rolls, the crate count's own number. The morning opened at 168 items, and the page can prove it.",
    ] },
    { ref: "I1", answer: [
      "Both jobs, named first: 'two rolls and three buns' is two repeats joined (the owed total); 'pays with a 20-coin note' is a remove against it. The chain: roll coins = 2 × 1 = 2 coins; bun coins = 3 × 2 = 6 coins; owed = 2 + 6 = 8 coins; change = 20 − 8 = 12 coins. The half-answer trap would have answered 'owed 8 coins' and stopped — honest arithmetic for a question that was not asked. Backwards check: 12 + 8 = 20, the note; 8 − 6 = 2, the rolls. The chain hangs together.",
    ] },
    { ref: "I2", answer: [
      "(a) FAIR-SHARE — one whole (54 coins) split evenly between three sellers: 54 ÷ 3 = 18 coins each. (b) The undo partner of share is repeat: 18 × 3 = 54 coins — the bonus rebuilt from the share, the answer proving itself. (c) A costume check: 16.67 coins each is honest division but a dishonest costume if coins do not split — the RULES line decides the honest form (16 each with 2 left over, or one agreed rounding rule). The division computes; the constraint names the answer — Module 1's lesson, standing guard over Module 2's tool.",
    ] },
    { ref: "I3", answer: [
      "The chooser: the day's takings (258 coins) lose their juice part (108) and the rolls-and-buns part is what REMAINS — a remove (take-away). 258 − 108 = 150 coins. The unit check, honestly worded: 150 coins — rolls and buns TOGETHER (a named part-total, not yet split). If the next question is 'how much more did rolls take than buns?', that is a fresh chooser run: 96 − 54 = 42 coins — the same 150 split apart into its standing piles.",
    ] },
    { ref: "C1", answer: [
      "(a) Three repeats and a join: crate weight = 30 × 8 = 240 kg; tray weight = 12 × 4 = 48 kg; pack weight = 4 × 3 = 12 kg; total load = 240 + 48 + 12 = 300 kg. (b) The plan fits EXACTLY — 300 kg against a 300 kg limit, zero room, and that is itself a finding: the plan has no slack, and one extra tray (4 kg) would break the rule. (c) Backwards: 300 − 12 = 288 kg = 36 × 8 — the crate weight rebuilt; the undo partnership proves the join. Chapter 4 will draw this exact van as a bar, and the picture will make the zero-room visible at a glance.",
    ] },
    { ref: "C2", answer: [
      "(a) The chain, backwards: takings = 298 − 40 = 258 coins (remove the float); bun coins = 258 − 96 − 108 = 54 coins (remove the readable lines). (b) Buns sold = 54 ÷ 2 = 27 buns (share — coins dealt into 2-coin buns). (c) Jobs, in order: remove (float), remove (rolls), remove (juice), share (buns) — three removes walking the same road, backwards, ending in a share. The smudged line rebuilt exactly: 27 buns, and the undo partnership that did it is the whole subject of Chapter 3.",
    ] },
    { ref: "C3", answer: [
      "Question one, the honest join: 'Rosa's round has three legs — 2.4, 1.8 and 3.1 kilometres. How far does the whole round run?' The doing: three legs into one whole — JOIN. round = 2.4 + 1.8 + 3.1 = 7.3 km, named output 'round 7.3 km'. Question two, the trap: 'The bakery leg is 3.1 km. How many MORE kilometres is it than the 2.4 km depot leg?' The bait: 'more' pulls plus (3.1 + 2.4 = 5.5 km — a number that answers nothing asked). The honest job: a GAP between two standing legs — 3.1 − 2.4 = 0.7 km more. A word-matcher gets question two wrong every time; the chooser reads the doing — two piles standing, a gap measured — and saves them in two seconds.",
    ] },
  ],

};
