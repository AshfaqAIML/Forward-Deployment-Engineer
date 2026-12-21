// Course 5 (ps) — Module 6 Chapter 2 content, part D: visual, practical,
// mistakes, guided. Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the bench, the ladder, and the row. The first draws translation as a crossing between two columns with the meaning riding across. The second draws units as rungs on a ladder — walked down for each listener, walked up for every check. The third draws the input row as a guarded ledger, where every number must state its birthplace before it may sit down.",
    figures: [
      { number: "Figure 6.4", ref: "Lesson 1", note: "The translation bench: everyday words on the left ('the crowd', 'enough', 'the posters will help'), machine numbers on the right (144 dated, floor 144, 3 streets × 8 dated), and the rule on the crossing line: carry the meaning, nothing else — the machine grinds whatever it is fed, fluently." },
      { number: "Figure 6.5", ref: "Lesson 2", note: "The unit ladder: rolls at the top (168), crates one rung down (168 ÷ 24 = 7), kilograms below (7 × 8 = 56 under the plate's 300), coins on the side ladder (× 1, × 2, × 3) — every rung walked both ways, and the not-clean rung rounded toward the danger, in writing." },
      { number: "Figure 6.6", ref: "Lesson 3", note: "The input row as a guarded ledger: BASE 144 dated, GROWTH 8-a-street spring-born and fenced, STREETS 3 from the poster, CRATE 24 stamped, VAN 300 plated — Mr. Osei at the door with his scale and the banner: no birthplace, no entry." },
    ],
    tables: [
      "A reading order for the pictures: begin at Figure 6.4 and read the left column aloud as the market says it — 'enough for the crowd' — then the right column as the machine eats it, and notice that the vague words crossed as fences, never as themselves. Then climb Figure 6.5 once for each listener — Ben's rung, the van's rung, Amara's rung — and once more going up, because a rung that cannot be walked home is a rung that was never true. Finish at Figure 6.6 and copy the ledger's discipline: every number you will use this week, from a bus fare to a deadline, gets its birthplace written beside it or does not get used.",
    ],
  },

  practical: [
    "Run one full bench this week on a real sentence from your own life — 'enough food for the trip', 'leave in time for the train' — and write both columns. Say the right column aloud to someone and ask what question they think it answers: that is the rebuild test, run live.",
    "Catch three vague words in the wild — from family, work, or a shop — and write each one's hidden number or fence. 'Plenty of time' is a floor or a wall depending on which way the danger runs; decide which.",
    "Walk one unit ladder in your own kitchen or budget: portions to grams, or weeks to months of a subscription. Walk it down for the shopper and up for the check, and write down where the rung was not clean.",
    "Build one input row for a decision you face this month — three to five numbers, each with source and date, ranked with the best witness first. Mark the one you trust least: that is where your model's argument will land, so it deserves the mark in advance.",
    "Run the freshness test on the oldest number you still use regularly — a fare, a duration, a quantity — and write its verdict: holds, aged, or past. Aged numbers are allowed on the row; unexamined ones are not.",
  ],

  mistakes: [
    { mistake: "Feeding the machine vague words", why: "Machines grind whatever they are fed, and vagueness comes out as fluent confidence: 'enough' enters as a comfortable number nobody chose, and the model defends it with arithmetic it never had.", fix: "The bench refuses vague words passage: every crossing word arrives as a number with a source, or as an honest fence. 'Enough' is allowed to cross as 'at least 144 by nine' — never as itself." },
    { mistake: "Translating toward what is easy to count", why: "Under time pressure the right column drifts toward convenient proxies — averages for peaks, percentages for prices, last Saturday for the festival — because they are already in the notebook.", fix: "Finish every translation with the stranger rebuild test: if the right column alone rebuilds a sharper or kinder question than the box, the drift happened — fix the crossing, not the arithmetic." },
    { mistake: "Answering in the wrong unit", why: "The model finishes its arithmetic in its base unit and stops — rolls when Ben needs crates, hours when the manager needs headcount — and the listener rounds it themselves, badly.", fix: "The model's last mile belongs to the listener: walk the answer down the ladder into each questioner's unit, and when two must agree, give both in one line — '7 crates, about 168 rolls.'" },
    { mistake: "Rounding the ladder the comfortable way", why: "An unclean rung (160 rolls over crates of 24) invites a shrug toward the smaller, cheaper order — and the shelf pays for the comfort at the rush.", fix: "Round toward the danger — up against stock-outs, down against waste — and write the rounding on the page: '160 rolls needs 7 crates; the seventh carries 8 rolls of grace.'" },
    { mistake: "Letting an output sneak into the input row", why: "'About 7 crates' feels like knowledge and arrives like an input — but the machine computes crates from rolls; eating the answer first means the model merely repeats what it was fed, with confidence it did not earn.", fix: "The row admits only numbers the world witnessed or stamped; anything the model is supposed to COMPUTE is barred at the door. Outputs live in the answer row, where they belong." },
    { mistake: "Admitting rumours as numbers", why: "'Everyone says the fair doubles the crowd' carries social weight and no birthplace — and a model that eats it quietly doubles its answer while the page looks blameless.", fix: "Rumours cross the bench as fences, if at all: 'growth is inside the corridor, wall 192 — a doubling to about 288 stands outside every dated witness.' The fence records the saying; the arithmetic ignores it." },
  ],

  guided: [
    {
      title: "Guided activity 1 — The two-column evening",
      text: "Take one sentence from your own plans this week — a shopping trip, a study session, a journey — and draw the bench on paper. Left column: the sentence exactly as it was said. Right column: every number the machine would need, dressed with source and date, with fences where numbers are not yet knowable. Then cover the left column and hand the right to someone: ask them what question they think it answers. If they rebuild your sentence, the meaning crossed; if they rebuild something kinder or sharper, find the word that drifted.",
    },
    {
      title: "Guided activity 2 — The ladder of your household",
      text: "Pick a recurring quantity in your home — rice for the week, minutes of data, kilowatt-hours. Draw its unit ladder: the unit you buy in, the unit you use in, the unit you pay in. Walk it down from what a packet holds to what a week eats, and back up from a week's use to packets. Note every unclean rung and which way you rounded, and say why that way was toward the danger. Keep the ladder — Chapter 5 will draw corridors on it.",
    },
    {
      title: "Guided activity 3 — Admit your numbers to the row",
      text: "For the decision you opened a model page on in Chapter 1, write the full input row tonight: every number the machine will eat, dressed in the four parts — number, unit, source, date — ranked with the best witness first, the least-trusted marked in advance. Run the freshness test on each entry and write its verdict beside it: holds, aged, or past.",
      tableNote: "The input row, dressed honestly",
      headers: ["Rank", "Entry (number · unit · source · date)", "Freshness"],
      widths: [10, 62, 28],
      rows: [
        ["1 · BASE", "18 practice hours — last exam's log — dated that exam", "aged: this exam is said to be harder"],
        ["2 · GROWTH", "about 2 hours a day — own pace, last month's log", "holds: no change since"],
        ["3 · WINDOW", "10 days — calendar — dated today", "holds"],
        ["4 · STAMP", "sessions run 45 minutes — fixed slot rule", "holds until the slot changes"],
        ["least trusted", "the 18 — aged, and the growth of difficulty is a rumour so far", "fence: wall rises to 26"],
      ],
      tableAfter: "Read the row aloud as Mr. Osei would: every entry states where it was born, the aged one says so in public, and the rumour is fenced instead of fed. This row is what Chapter 3's stamps grow from — the aged and the fenced are about to be promoted.",
    },
  ],

};
