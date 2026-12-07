// Course 5 (ps) — Module 2 Chapter 5 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the anatomy, the checks and the answers. The first draws the grid's design: rows and columns named as things and facts, headers written as questions, the many-items law as a counting fork, and the fill discipline with its marked cells. The second is the page checking itself: the row check's column of subtractions, the price check's column of repeats, the totals join, and the day-size row check. The third is the payoff: look-ups and findings read off the finished grid, the two rankings with their named columns, the order form turned forwards under its rule, and Tool 5 mounted beside the first four tools.",
    figures: [
      { number: "Figure 2.13", ref: "Lesson 1", note: "The grid's anatomy: things down, facts across, cells read as sentences ('rolls started 120'); headers as one question each, units in the headers; the many-items law (3+ things × 3+ facts → the table; fewer → bar, timeline, map); and the fill discipline — one cell at a time, from the source, marked cells never guessed." },
      { number: "Figure 2.14", ref: "Lesson 2", note: "The table checks itself: the ROW CHECK (120 − 108 = 12 · 48 − 42 = 6 · 36 − 36 = 0, the juice zero saying 'sold out'); the PRICE CHECK (108 × 1 = 108 · 42 × 2 = 84 · 36 × 3 = 108, tally meeting price board); the TOTALS JOIN (204 · 186 · 18 · 300) with the day-size row check 204 − 186 = 18, and the two roads to one number: column 300, till 300." },
      { number: "Figure 2.15", ref: "Lesson 3", note: "Answers, plans, and the fifth hook: the finished grid as a library (look-ups in ink, findings in orange — the sellout, the 24 coins of leftovers, the exact-300 day); the two rankings with their columns named (by SOLD: 108/42/36 · by COINS: 108/108/84, the top tie); the order form under its rule (62 kg against 300, room drawn); Tool 5 mounted, two hooks waiting." },
    ],
    tables: [
      "A reading order for the pictures: learn Figure 2.13 until you can design a grid from memory (things down, facts across, headers as questions — the design IS the craft); keep Figure 2.14 beside your next filled table and run its three checks in under a minute; return to Figure 2.15 whenever a page is finished and the question is 'what does it say?' — the readings, rankings and the turn to plans are the whole payoff.",
      "The three figures also trace the chapter's teaching order — the design (2.13), the checks (2.14), the answers and the plan (2.15) — so a learner revisiting after a gap can rebuild the chapter from the pictures alone: design the questions, fill with discipline, check the page, then read it for what it knows.",
    ],
  },

  practical: [
    "Build one real table tonight — a bag, a shelf, a week's spending — with headers designed as questions, one cell at a time, and one column computed by design so the rows check themselves.",
    "Audit the table in under a minute with all three checks — rows, prices (or per-row repeats), totals — and only then read a single number off it for use.",
    "Read three findings nobody asked for off a finished page in your life — a sellout, a standing stock, a tie between columns — and write each as one sentence a stranger could act on.",
    "Rank one table twice, naming the column each time, and notice where the two rankings disagree: the disagreement is the decision, priced by both columns.",
    "Mount Tool 5 with its label, then say the shelf from memory, one clause each: chooser — name the job · chain — one job per step · backwards — undo in reverse, prove it forward · diagram — draw the unknown, aim before running · table — many items, one honest page.",
  ],

  mistakes: [
    {
      mistake: "Filling before designing — cells first, headers after",
      why: "The numbers are what feel like work, so the grid gets filled and headed afterwards — and true numbers end up under questions nobody was asking.",
      fix: "Headers first, as one question each, units included: the design decides what the page can say; the fill only says it honestly.",
    },
    {
      mistake: "Guessing the unfillable cell to make the page look finished",
      why: "An empty cell looks like failure and a guess looks like an answer — but they are opposites, and the phone call later proves which was which.",
      fix: "The fill discipline: mark the empty cell with a dash and a note ('not counted'), and let the table's loudest finding be an honest gap — never a guess wearing a number's clothes.",
    },
    {
      mistake: "Counting what should be computed",
      why: "The LEFT column is counted at the shelf, feels independent — and hides the row check that would have caught the 40-30-8 slip.",
      fix: "Compute what can be computed: a computed column carries its own check in every row; a counted cell can die alone (Module 1's smudge, again).",
    },
    {
      mistake: "Totalling a rate column",
      why: "The totals row wants to be complete, so prices get joined — 1 + 2 + 3 = '6 coins of total price' — a total of nothing, wearing a total's hat.",
      fix: "Only total-able columns join: amounts whose rows are parts of one whole. Rates and prices never join — say 'total of what?' before every totals cell.",
    },
    {
      mistake: "Ranking without naming the column",
      why: "'Best seller' sounds like one question, so one ranking gets used — and the units champion gets ordered like a money champion, or the other way round.",
      fix: "Name the column, then say the ranking: by SOLD it is rolls; by COINS it is rolls AND juice, tied — and the two answers disagreeing is the finding.",
    },
    {
      mistake: "Reading a table that has not passed its audit",
      why: "Finished-looking pages get believed, and the findings — sellouts, ties, standings — get ordered from, sight unseen.",
      fix: "The audit is the passport: rows, prices, totals, one minute — and no finding is read, no order is placed, off a page that cannot prove itself first.",
    },
  ],

  guided: [
    {
      title: "Guided activity 1 — The one-week page",
      text: "Choose one recurring many-item situation of yours — meals, spends, screen hours per app — and build ONE table for it tonight: headers as questions, rows as things, one computed column. Each evening this week, fill that day's row from its source and audit in under a minute. On Sunday, rank the page twice with the column named, read three findings nobody asked for, and turn them into one order-form decision for next week. Seven rows, one page, one honest habit — and the week will have been described, checked and decided by a grid.",
    },
    {
      title: "Guided activity 2 — The audit race",
      text: "Take any filled table you own — last month's spend, a game's stats, a shopping list with prices — and race its audit: rows (or per-row repeats of whatever the table computes), prices (or per-cell sources), totals (or the whole's own count). Then plant one wrong cell, hand the page to a friend (or hide it and wait a day), and audit again. The point of the race is not speed for its own sake: it is learning that a minute of checking catches a slip that a month of trusting would have shipped.",
      tableNote: "An audit card to keep beside any table (adapt the words, keep the shape)",
      headers: ["Check", "It asks", "It catches"],
      rows: [
        ["Row check", "Does each row compute? (start − used = left)", "Slipped digits inside a single row — caught locally, at the row that fails"],
        ["Price check", "Does each row's repeat hold? (sold × price = coins)", "Stale prices and misread tallies — the two sources disagreeing, visibly"],
        ["Totals join", "Do the columns re-add? Does the day-size row check hold?", "Whole-page slips and missing rows — the 204 − 186 = 18 of the world"],
      ],
      tableAfter: "Three checks, under a minute, and the page is a witness that needs no other witness — keep the card until the order is habit.",
    },
    {
      title: "Guided activity 3 — Findings into a plan",
      text: "Take yesterday (or any day you can count honestly) and turn it into tomorrow: build the day's table, audit it, read its findings — the sellout, the standing stock, the quiet middle — and write tomorrow's order form with a real rule (a budget in coins, a weight, a time limit). The form's discipline: line totals named, totals row joined, the rule answered with the room or the overage drawn. Then run tomorrow, and let the day grade the plan: what the form promised, what the morning actually wanted, and what next week's form should learn from the gap.",
    },
  ],

};
