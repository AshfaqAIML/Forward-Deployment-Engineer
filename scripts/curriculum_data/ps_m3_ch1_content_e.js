// Course 5 (ps) — Module 3 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the hunt, the sentence, the test, the card — moving from naming to predicting to mounting. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the pattern question, and run it on the tray stair: 12 buns, 24 buns, 36 buns. What stays the same? What changes? Collect the three finds.", hint: "The question has two halves — same, changes. The finds are core (what repeats), step (how it changes each time), boundary (where it stops — here the four-tray stack)." },
      { q: "B2. Write the rule sentence for the pack strip — one pack 6 bottles, two packs 12, three packs 18 — and use it to predict what four packs hold before you count.", hint: "The sentence carries three parts: core, step, prediction. Four packs stand at 18 + 6 = 24, and the shelf agrees when checked." },
      { q: "B3. Say which of these are patterns and which are lists, with a reason each: (a) the week's opening bell, 7 sharp every trading day; (b) Rosa's legs 2.4, 1.8, 3.1 km; (c) the market floor's dark, light, dark, light tiles; (d) Tuesday's takings 118 coins.", hint: "A pattern needs BOTH halves: it repeats, and it repeats under a rule. A single number cannot repeat; three unmatched numbers cannot rule." },
    ],
    intermediate: [
      { q: "I1. The claim reads: 'the morning rush grows every day — 10 customers, then 12, then 14, so tomorrow 16.' Run the honest test: what is predicted, what must be checked, and what would the claim's card need before the market could promise on it?", hint: "Predict tomorrow 16, check the real count — the claim rests on three cases, which is a claim but not a card; the test is the check that makes or breaks it." },
      { q: "I2. Sort these three findings, pattern or trend, and name each reason: (a) every juice pack holds 6 bottles; (b) takings have beaten last week three Saturdays running; (c) the till float returns to 40 coins every morning. Then say which of the three a picnic order could be promised on.", hint: "Ask 'could the next case break it for a reason INSIDE the structure?' — the packing line, the weather, the bank routine: which reasons are structural?" },
      { q: "I3. Write the full pattern card for the roll-crate stair — all five fields — and then run the three ownership habits on it: recite the rule sentence, reuse it to answer 'what do six crates hold, if the pallet grew', and resist it with the boundary that actually stands.", hint: "Five fields: NAME, PICTURE, RULE, TEST, USE. Reuse: 24 × 6 = 144 said from the rule. Resist: the pallet's rail stops at five — the card was tested there, and says nothing about pallets it never saw." },
    ],
    challenging: [
      { q: "C1. The van's crate stacks read 8 kg, 16 kg, 24 kg as crates load. Hunt it: same, changes, finds; write the rule sentence; predict the fifth crate's weight; and say where the pattern's boundary REALLY runs if the van's limit is 300 kg — what does the 37th crate weigh, and what does the 38th do?", hint: "Step +8 each time: 24 + 8 = 32, 32 + 8 = 40 at the fifth. At the 37th: 37 × 8 = 296 — under the limit; the 38th reads 38 × 8 = 304, and 304 − 300 = 4 over: the boundary belongs to the van, not the rule.", hint2: "" },
      { q: "C2. Ben's smudged page shows a stair: 24, __, 72, 96 — a coffee stain hides the second entry. Using only what this chapter teaches (the pattern question and the honest test), say what the stain hides and what check proves it — then name which coming card exists precisely for jobs like this one.", hint: "What stays the same? The +24 step — so between 24 and 72 two steps of 24 fit: 24 + 24 = 48, 48 + 24 = 72. The check: the rebuilt stair walks 24, 48, 72, 96 with every step +24 — and Chapter 6's neighbour walk is the card built for gaps.", hint2: "" },
      { q: "C3. Dee says: 'Two points draw a line, three points test it, and the alert threshold is where the test ran.' Explain her three clauses in market language, using the false pattern and the honest test, and say which clause the picnic promise breaks when it leans on two good Saturdays.", hint: "Clause one: any two cases fit a story. Clause two: the third case is the first one that can refuse — the honest test. Clause three: a rule is trustworthy exactly as far as it was tested — the boundary. Two good Saturdays is the line with no test.", hint2: "" },
    ],
  },

  revision: [
    "A pattern is a structure that repeats UNDER A RULE — repetition alone is the pattern's first half, and the rule is the second.",
    "The pattern question opens every hunt: what stays the same (the trustable part), and what changes (the trackable part)?",
    "The three finds complete every hunt: CORE (what repeats), STEP (how it changes), BOUNDARY (where it stops).",
    "A rule sentence predicts: 'every crate adds 24 rolls, so the fifth lands at 120' — said before looking, or it is only a description.",
    "The honest test is two moves: PREDICT the next case from the rule, then CHECK the prediction against the real thing.",
    "Twice is a coincidence, three is a claim — and a claim is not a card until its test has run.",
    "A false pattern is a rule read from too few cases; it feels free and costs a Saturday order.",
    "A pattern repeats for a reason INSIDE the structure; a trend moves for reasons outside it — patterns may be promised, trends only watched.",
    "The pattern card carries five fields: NAME, PICTURE, RULE, TEST, USE — and no TEST field is ever filled before the test has run.",
    "The pattern deck is this module's artefact: one card per chapter, seven cards, recited whole at the diploma; the rules line now carries named rules beside its constraints.",
  ],

  engineering: [
    "Dee's monitoring screens are pattern hunts with the volume turned up. A metric that climbs 40, 60, 80 requests an hour is a stair with a step of 20, and the rule sentence ('growing by 20 each hour') is the first line of any incident ticket — because the NEXT hour is what the on-call engineer must prepare for, and the prediction is the rule's whole value. The pattern question is also the triage question: what stays the same (the service, the code), what changes (the load, the data, the day)?",
    "The honest test is how production alerts earn their thresholds. Dee never sets an alert from two bad days: 'twice is a coincidence' is written into her team's review checklist in those words. A threshold ships when the prediction has been checked against the next real case — a third spike, a real morning rush — and the team's trust in the pager is exactly the pass rate of the honest tests behind it.",
    "False patterns are the expensive half of analytics. A dashboard shows two weeks of rising signups and someone says 'we grow 10 per cent weekly, forever' — a trend wearing a rule's coat. Dee's rule for reports: patterns (structural reasons) may be promised in the summary; trends (historical reasons) go in the body with their reasons named — the same sorter this chapter mounts on the rules line, and the same reason: the picnic order that leans on weather-shaped history.",
    "Boundaries are capacity planning's whole subject. 'The van holds 37 crates at 8 kg' is a pattern rule (each crate adds 8) meeting a constraint (the 300 kg wall) — and Dee's servers run the same arithmetic every day: the request rate can follow its rule right up to the limit, and the honest plan knows where the rail stops. A card without its boundary field is a capacity plan nobody has tested at the edge.",
    "And the deck is the on-call runbook, in miniature. A runbook entry is a card: name the failure mode, picture the small case, state the rule, record the test that passed, say the use. Engineers who keep their patterns as recitable cards answer at 3 a.m. from the deck, not from a rediscovery — and the 3 a.m. difference between a card and a memory is the difference between a fix and an outage. Recite, reuse, resist the shortcut: it is the same ownership either way.",
  ],

  answers: [
    { ref: "B1", answer: [
      "The pattern question: what stays the same, and what changes? On the tray stair — SAME: the tray, always 12 buns, whatever its place; CHANGES: the count of trays standing, 1, 2, 3, and with it the bun total: 12, 24, 36. The three finds: CORE the 12-bun tray; STEP one more tray per stack level, +12 buns each time (12 + 12 = 24, 24 + 12 = 36); BOUNDARY the four-tray stack — 36 + 12 = 48 at four, and no fifth tray is promised by anything.",
    ] },
    { ref: "B2", answer: [
      "The rule sentence: 'every pack adds 6 bottles, so four packs stand at 24 — 18 + 6 = 24.' Prediction said before counting, then the honest test on the shelf: count the fourth strip — 24 bottles. The sentence has three parts in working order: core (the 6-bottle pack), step (+6 per pack), prediction (24 at four) — and the check is what moved the sentence from a description to a rule.",
    ] },
    { ref: "B3", answer: [
      "(a) PATTERN — the bell repeats with a rule the market itself winds: 7 sharp, every trading day, by structure. (b) LIST — three legs, no constant step (2.4 − 1.8 = 0.6, then 3.1 − 2.4 = 0.7 — the step changes size, so no rule); a list is honest data and not a pattern. (c) PATTERN — the two-colour floor repeats under its swap rule; the seventh tile is dark, said before walking. (d) LIST — a single number cannot even repeat; Tuesday's takings are one fact, the whole of it.",
    ] },
    { ref: "I1", answer: [
      "The honest test on the rush claim: PREDICT — from the claim's own sentence, tomorrow brings 16 customers; CHECK — tomorrow's real count, counted the same way at the same hours. The claim rests on three cases (10, 12, 14), which clears the coincidence bar but not the card bar: before the market could promise on it, the card would need its test PASSED on a day the rule had not already seen — and even then, the use field would carry the honest boundary: rush hours only, weather outside the structure's say-so, promise limited to tested hours.",
    ] },
    { ref: "I2", answer: [
      "Sorted, reasons named: (a) PATTERN — the packing line bottles sixes; the reason is inside the structure (6 bottles per pack, so 6 × 6 = 36 for six packs, every time). (b) TREND — the rise has history only; weather and holidays can break it without breaking any rule. (c) PATTERN — the bank routine is a structure the market itself winds every morning: the float returns to 40 by design. The picnic order may be promised on (a) and (c) — the pack rule and the float rule — and never on (b), however good three Saturdays feel.",
    ] },
    { ref: "I3", answer: [
      "The card: NAME 'crate stair'; PICTURE 24, 48, 72, 96 with +24 marked between every pair; RULE 'every crate adds 24 rolls'; TEST 'predicted 96 at four, counted 96 on the pallet'; USE 'stock counting — five crates = 120 rolls, said, not recounted'. Recite: 'every crate adds 24' — eyes closed, once. Reuse: six crates would stand at 24 × 6 = 144 rolls, said from the rule. Resist: the pallet's rail stops at five — the test ran there, so the sixth crate is a second pallet the card says nothing about. Rule used, boundary respected, nothing guessed.",
    ] },
    { ref: "C1", answer: [
      "The hunt: SAME — the crate, always 8 kg; CHANGES — the crate count 1, 2, 3, and the load 8, 16, 24. Finds: core 8-kg crate; step +8 each time (24 + 8 = 32, 32 + 8 = 40); boundary — the van itself. The sentence: 'every crate adds 8 kg, so the fifth crate rides at 40.' The real boundary: 37 × 8 = 296 kg — under the 300 kg limit with 4 kg of room; the 38th crate reads 38 × 8 = 304, and 304 − 300 = 4 kg over — refused. The pattern rule climbs forever in arithmetic and stops at the van in the world: the boundary belongs to the constraint, which is Module 1's lesson standing guard over Module 3's rule.",
    ] },
    { ref: "C2", answer: [
      "The stain hunt: what stays the same is the +24 step that the readable pairs still show (24 to 72 across two gaps, 72 to 96 across one); two steps of 24 fit the hidden level, so the stain hides 48 — 24 + 24 = 48, and 48 + 24 = 72. The check: the rebuilt stair 24, 48, 72, 96 walks with +24 at every step, and the readable numbers were never disturbed. The card for this job is Chapter 6's neighbour walk — the missing-value card — which exists precisely because pages get coffee on them, and the hunt that survives stains is the one that can walk from either side.",
    ] },
    { ref: "C3", answer: [
      "Dee's three clauses, in market language: 'Two points draw a line' — any two cases will fit some story, the way two good Saturdays fit 'takings always rise'; the fitting costs nothing and proves nothing. 'Three points test it' — the third case is the first one that can REFUSE the story, the way Thursday's dipped till (118, 127, then 122) refuses the growth claim; that refusal is the honest test doing its job. 'The alert threshold is where the test ran' — a rule is trustworthy exactly as far as it was checked, the way the crate card is trusted to five crates and not one crate further. The picnic promise leaning on two good Saturdays breaks the second clause: it drew the line and never ran the test — and the third Saturday is under no obligation to cooperate.",
    ] },
  ],

};
