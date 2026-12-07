// Course 5 (ps) — Module 1 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the hunt, the unit, the coat — moving from finding to naming to building. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Underline the question sentence and circle the asking word in this note: 'The juice delivery came at eight. Six bottles to a pack, and we ordered six packs. Dee wants to know how many bottles that puts in the cooler.'", hint: "Read once for the story; the question is the last sentence — find its asking word and the unit it drags." },
      { q: "B2. Name the asking word and the unit each answer must wear: (a) 'how much do the buns cost this week?'; (b) 'how many trays of buns is 48 buns?'; (c) 'when does Rosa reach the bakery?'", hint: "(a) money; (b) things; (c) a moment — the asking word announces each." },
      { q: "B3. Retell this question in ten words or fewer: 'The van carries 300 kg at most and we have loaded 240 kg of it — so how many more whole roll crates, at 8 kg each, can we fit?'", hint: "Keep the material (60 kg free), the unit (crates) and the constraint (whole) — drop the rest." },
    ],
    intermediate: [
      { q: "I1. One fact set, three siblings: the stall has 36 juice bottles, sold in packs of 6, at 3 coins a bottle. Write and answer the total, left and each questions — total bottles in packs, bottles left after 18 sell, and bottles each if shared over 4 days evenly.", hint: "36 ÷ 6 for packs; 36 − 18 for left; 36 ÷ 4 for each — and each answer wears its own unit." },
      { q: "I2. A market report says: 'Saturday made 258 coins; Sunday made 190.' Someone asks Ben 'how much more did Saturday make than Sunday?' and Ben starts computing 258 + 190. Name the mistake, the asking word Ben ignored, and the correct answer.", hint: "HOW MUCH MORE is a difference question — the sibling is 'left', not 'total'; 258 − 190." },
      { q: "I3. Open this trench coat into exactly three sharp questions: 'Rosa, sort out the deliveries this week.'", hint: "The coat could hold a how long (the round's time), a when (the van's slot), and a which (which load rides first) — write each with its unit." },
    ],
    challenging: [
      { q: "C1. Amara texts two questions in one message: 'How many crates is 120 rolls? And what do the buns earn us at 2 coins each?' Answer it the craft's way — numbered, in order, each answer wearing its unit — and say what the numbered format protects against.", hint: "120 ÷ 24 for the crates; 48 × 2 for the coins; the format protects against the swap-mistake and the blended soup." },
      { q: "C2. Rosa leaves the depot at 9:05 on her 7.3 km round at 12 km/h. (a) How long does the round take? (b) When does she get back, roughly? (c) Mr. Osei then asks 'how many minutes to the bakery stop alone?' — the bakery leg is 1.8 km after 2.4 km of riding. Answer that variant too, wearing its unit.", hint: "36.5 minutes total from example 2; add it to 9:05; the variant divides THAT leg's distance by the same speed: 1.8 ÷ 12 of an hour in minutes." },
      { q: "C3. Design a three-question message of your own (real or imagined), then answer it the craft's way: numbered, in order, units worn — and run the unit check on each answer. Finish by writing the sharpened asked line for the hardest of your three questions.", hint: "Borrow a shape from the chapter: a how many with a conversion, a how much with money, a when or how long with time." },
    ],
  },

  revision: [
    "The question sentence is usually one sentence and often last — read once for the story, then hunt the ask.",
    "The five asking words sort most questions: how many (things), how much (money or amount), how long (time), which (a choice), when (a moment).",
    "The underline habit precedes all arithmetic: question underlined, asking word circled, unit named — ten seconds.",
    "Every answer wears a unit, and the unit rule is absolute: the right number in the wrong unit is a wrong answer.",
    "Conversions are bridges: rolls to crates divides by the pack size; kilometres to minutes divides by the speed, then multiplies by 60.",
    "Sibling questions share one fact set but want different arithmetic: total (× or +), left (−), each (÷).",
    "The wrong-question trap ships perfect arithmetic to a question nobody asked — the underline and the unit check are its guards.",
    "The retell proves ownership: say the question back in your own words, shorter, keeping its unit and constraint.",
    "Vague requests are trench coats: open them into a numbered list of sharp questions and let the asker choose.",
    "Bundled messages get numbered replies — one answer per question, in order, each wearing its own unit.",
  ],

  engineering: [
    "The underline habit is Dee's first tool on every ticket, and the industry has a name for what happens without it: requirements misunderstanding — the most expensive bug category that is not a bug. A ticket reads 'the export is slow' and the engineer optimises the export file writing, when the reporter meant the download button. One underlined sentence — 'who waits on WHAT, and how slow is slow?' — would have re-aimed the whole day. Engineers who hunt the question before touching code are not slower; they are the ones whose fixes stick, because the fix answered the asker.",
    "Units are engineering's native language and its native graveyard. The most famous software disasters in history include a spacecraft lost to two teams mixing newtons and pounds-force; the lesson never aged. Dee's team writes the unit into every API field, every config value, every alert threshold — 'timeout_ms', not 'timeout' — because a unit printed on the question is a unit check that runs itself. The market's crates-to-rolls bridge is the same discipline at market scale: name the asked unit, build the bridge, check the answer's clothes before shipping.",
    "The sibling questions are the analyst's daily bread. Every dashboard is a sibling family over one fact set: total sales, sales left to target, sales each per store. Engineers build them; FDEs are asked for them; and the craft of knowing WHICH sibling was requested — the difference between 'how much did we spend?' (total) and 'how much budget remains?' (left) — is exactly this chapter's naming habit. The beginner who ships a total where a left was wanted learns quickly that dashboards do not forgive unit-swap either.",
    "The trench coat is product management's whole inbox. 'Make the app faster' arrives weekly; the craft reply is the list — faster at login, search, or checkout? — with one measuring line each, so the reporter can point. Dee's team keeps the list format as a saved reply, because coats arrive so predictably. The numbered reply then becomes the ticket's acceptance criteria: three numbered questions, three numbered answers, each wearing its unit — and review meetings shorten because nobody re-opens the fog.",
    "And the retell is the technical interview's core move, run in both directions. Good interviewers retell: 'so you built caching for the slow endpoint — the endpoint, not the database?' Good candidates retell the question back before coding: 'to confirm — you want the FIRST duplicate, not all of them?' The habit marks the difference between a solver who understands and one who merely starts. The market's version is kinder but identical: Rosa nods, says 'seven point three kilometres, you want minutes', and only then does Ben compute — because a retold question is a shared question, and shared questions get answered right.",
  ],

  answers: [
    { ref: "B1", answer: [
      "The question sentence is the last one: 'Dee wants to know how many bottles that puts in the cooler.' Asking word: HOW MANY. The unit it drags: bottles (things). The first two sentences are setting — the pack size (6) and the order (6 packs) are material for the arithmetic, which the next chapter's methods will run as 6 × 6 = 36 bottles.",
    ] },
    { ref: "B2", answer: [
      "(a) HOW MUCH → coins (money): the week's bun spending. (b) HOW MANY → trays (things): 48 buns ÷ 12 buns a tray = 4 trays, when solved. (c) WHEN → a moment: a clock time, like 9:41. Three questions, three answer-shapes — and every one was predictable from its asking word before any arithmetic.",
    ] },
    { ref: "B3", answer: [
      "A model retell: '60 kg free, 8 kg a crate, whole crates only — wants a count.' Fourteen words, under the limit's spirit; the material (60 kg), the unit (crates) and the constraint (whole) all survive, and everything decorative (the 300, the 240, the roll variety) is dropped. A stranger reading the retell knows exactly what a correct answer looks like: a whole number of crates.",
    ] },
    { ref: "I1", answer: [
      "TOTAL — 'how many packs is 36 bottles?' 36 ÷ 6 = 6 packs. LEFT — 'how many bottles remain after 18 sell?' 36 − 18 = 18 bottles. EACH — 'how many bottles a day if shared evenly over 4 days?' 36 ÷ 4 = 9 bottles a day. Three siblings, three operations (divide, subtract, divide), three units (packs, bottles, bottles-a-day) — one fact set, honestly sliced three ways.",
    ] },
    { ref: "I2", answer: [
      "The mistake: Ben reached for the total sibling (addition) when the asking word said otherwise. The ignored asking word: HOW MUCH MORE — 'more than' announces a DIFFERENCE, the left sibling's territory. The correct answer: 258 − 190 = 68 coins — Saturday made 68 coins more than Sunday. One circled word, and the addition never happens.",
    ] },
    { ref: "I3", answer: [
      "The coat, opened: (1) HOW LONG does the full 7.3 km round take at Rosa's speed? (unit: minutes). (2) WHEN does the depot van's Wednesday slot fall — before or after her round? (unit: a day and time). (3) WHICH load rides first — the juice for the cooler, or the dry stock? (unit: a choice, with a reason). Each question is sharp enough to answer with one thing wearing one unit — which is exactly what the fog was not.",
    ] },
    { ref: "C1", answer: [
      "The craft's reply: '(1) 120 rolls ÷ 24 rolls a crate = 5 crates. (2) 48 buns × 2 coins = 96 coins.' Numbered, in the message's order, each answer wearing its own unit. The format protects against two failures at once: the swap-mistake (answering question 2 in question 1's slot — easy to do when the asker bundles) and the blended soup (one paragraph where crates and coins swim together, forcing the asker to do the sorting). Two lines, checked independently, readable in seconds.",
    ] },
    { ref: "C2", answer: [
      "(a) The round takes 7.3 ÷ 12 ≈ 0.608 h ≈ 36.5 minutes — call it about 37. (b) Leaving at 9:05, Rosa is back at about 9:42 (9:05 + 37 minutes; 'roughly' is honest — the loaded leg may run slower than the empty one). (c) The variant: the bakery leg is 2.4 + 1.8 = 4.2 km in; 4.2 ÷ 12 = 0.35 h = 21 minutes. Unit check on each: minutes ✓, a moment ✓, minutes ✓ — three answers, three units, one fact set.",
    ] },
    { ref: "C3", answer: [
      "A model message and reply (yours will differ, the shape will not): message — 'How many packs is 36 juice bottles? What do 48 buns earn at 2 coins? And when do we run out of juice if we sell 6 bottles a day from Tuesday?' Reply — '(1) 36 ÷ 6 = 6 packs. (2) 48 × 2 = 96 coins. (3) 36 ÷ 6 = 6 days, so sold out by end of Sunday.' Unit checks: packs ✓, coins ✓, a day ✓. The sharpened asked line for the hardest (the when): 'how many days until juice runs out, selling 6 a day from a stock of 36?' — asking word WHEN, unit a day. The whole exchange, guards on, in under two minutes.",
    ] },
  ],

};
