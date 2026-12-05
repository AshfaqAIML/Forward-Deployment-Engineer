// Course 3 (al) — Module 1 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (the letter that varies).
// Arithmetic in scripts/al_m1_math_check.py (substitution runs).

module.exports = {

  meta: {
    course: "Algebra: From Expressions to Quadratics",
    courseId: "Course 3 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Introduction to Algebra",
    chapter: "Understanding Variables",
    coverTitle: "Understanding Variables",
    coverMeta: [
      "Module 1 — Introduction to Algebra · Chapter 3 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 2's three jobs — the letter's life when the value VARIES",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 3 · Algebra: From Expressions to Quadratics — Module 1, Chapter 3: Understanding variables · FDE Academy",
    intro: {
      para: "The letter is algebra's workhorse, and this chapter gives it its full life. A VARIABLE is a letter standing for a number that VARIES — c is 3 crates on Tuesday, 7 on Saturday, 0 on the closed day: one letter, many values, one rule covering them all. The chapter teaches the variable's two roles (the VARIABLE that varies freely — and the UNKNOWN that is fixed but hidden), the craft of choosing good letters (meaningful initials, the margin-note), and the working skill of SUBSTITUTION — giving the letter its value and running the recipe.",
      para2: "The stall runs the week: the crate-count c walking its values (3, 5, 0, 7, 4), the same card (24c) answering every day, and the margin-note ('c = crates delivered') doing its quiet work. Then the distinction that organises the course: in 24c the letter varies (a variable); in 45 + 3b = 81 the letter is fixed-but-hidden (an unknown — one true value, waiting for Module 3's balance). Same letter, different hats — and knowing which hat is on determines everything about how to treat it.",
      para3: "Three lessons carry the chapter. Lesson 1 lives the variable (the week's walk, the substitution runs). Lesson 2 separates variable from unknown (the two hats, and why the distinction organises expressions versus equations). Lesson 3 works the craft (choosing letters, the conventions, the substitution discipline — including the margin-note as the variable's identity card).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the letter's life — variable, unknown, substitute, value, margin-note — is the working language of every formula, function and model the course and the world will run.",
    workedIntro: "The worked examples run the letter's week: the crate-count's five-day walk (one card, five values); the substitution runs with the three beats (estimate, compute, compare); and the two-hats audit — the stall's expressions sorted into variables and unknowns.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Define a variable: a letter standing for a number that VARIES — one letter, many values, one rule.",
    "Walk a variable through real values: c = 3, 5, 0, 7, 4 across the stall's week — the same card (24c) answering each day.",
    "Substitute correctly: replace the letter with its value and run the recipe (c = 5 → 24 × 5 = 120), with the three beats.",
    "Distinguish the two hats: VARIABLE (varies freely — 24c's c) vs UNKNOWN (fixed but hidden — 45 + 3b = 81's b).",
    "Say why the hats matter: variables live in expressions; unknowns live in equations (Module 3's balance).",
    "Choose good letters: meaningful initials (c crates, b bags), lowercase, margin-noted.",
    "Apply the conventions: 24c (no ×), no digit-letter crowding, one letter one meaning per card.",
    "Keep the margin-note discipline: the letter's identity card, written beside every rule.",
    "Track a variable's plausible range: c is 0 to 12 this season (crates) — the values the letter may take.",
    "Sort the stall's expressions into their hats: 24c (variable), 45 + 3b = 81 (unknown), 12n (variable).",
  ],

  familiar: {
    paras: [
      "The week's walk, on the planner's card. Monday's delivery: 3 crates. Wednesday: 5. Thursday: the road closed — 0. Saturday: 7. Sunday: 4. Five days, five values, ONE card (24c) answering each: 72, 120, 0, 168, 96. Ben runs the substitutions with the three beats (estimate, compute, compare — Course 2's discipline, now on letters) and watches the same written rule serve every day. 'The letter,' Amara says, 'is doing what the box did — but LIVING: it takes a new value every day, and the rule never needs rewriting. That is why we call it a VARIABLE: its whole job is to vary.' The card's margin-note (c = crates delivered) does the quiet work: the letter's identity, fixed while its value walks.",
      "Then the till-card raises the distinction. The held question from Chapter 2 — 45 + 3b = 81 — still sits in the ghost-file, and Ben asks the fair question: 'b is a letter too. Is b a variable?' Amara's answer organises the course: 'No — b is an UNKNOWN. Tuesday's bags were some FIXED number (twelve, as it turned out); the letter hid it while we worked. Your c varies because the DAYS vary; b was hiding because the SLIPS were lost. Same alphabet, different hats.' The two hats: the variable (free to take any day's value — the rule's servant) and the unknown (one true value, hidden — the balance's prisoner, Module 3's release).",
      "And the week's lesson ends with the craft: Ben's new card for the delivery van — LOAD = 12n (n = boxes) — and Amara's inspection: the letter meaningful (n for boxes... the honest note: 'b is taken by bags; choose another initial — n for the van's boxes, and WRITE it'), lowercase, margin-noted, one letter one meaning. 'The variable is only as good as its note,' she says. 'A letter without its margin is a stranger's name on your wall.' The variable, properly kept: chosen, noted, walked, and distinguished from the unknown it sits beside.",
    ],
    transition: "We begin with the variable's life: the letter that takes the week's values, one day at a time.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The letter that varies: one card, many days",
      paras: [
        "This lesson lives the variable. The crate-count walks its week (3, 5, 0, 7, 4) and the same card answers every day; substitution is run with the three beats; and the variable's nature is stated — its whole job is to vary, so the rule never has to.",
      ],
      concepts: [
        {
          term: "The variable defined — the letter whose job is to vary",
          what: "A VARIABLE is a letter standing for a number that VARIES — different values on different occasions, one letter covering them all. The stall's c: 3 crates Monday, 5 Wednesday, 0 Thursday, 7 Saturday, 4 Sunday — the letter walks, the rule (24c) never changes. The definition's two halves: the LETTER (the compact placeholder from Chapter 1) and the VARYING (the values that change with the day). The variable's contrast-class: the fixed numbers (the 24 rolls-per-crate — a constant, next chapter's subject) that never walk. In 24c, the c varies and the 24 stands: the rule's one moving part.",
          why: "Because 'variable' is the letter's true job-title, and naming it converts the mystery ('why a letter?') into the function ('to vary so the rule need not'): the beginner who thought letters were vague ('x could be anything!') learns the precision — the variable takes SPECIFIC values, one at a time, chosen by the day; the rule then computes exactly. The vagueness was never in the letter; it was in the not-yet-chosen value. The walk (Monday 3, Saturday 7) makes the precision visible: same letter, definite value each day.",
          where: "Every rule whose input changes daily (crates, customers, kilometres); the machine's variables (the programmer's named boxes); every model's inputs.",
          connects: "Chapter 1's letter (the placeholder, now living); the constants (next chapter: the 24 that stands); the recipe-read (the variable as the input-slot).",
          how: "Walk one variable, values stated and dated: c = 3 (Monday), 5 (Wednesday), 0 (Thursday), 7 (Saturday), 4 (Sunday) — and the same card's five answers (72, 120, 0, 168, 96). The sentence: 'one letter, five values, one rule — the variable's job is to vary so the rule need not.'",
        },
        {
          term: "Substitution — giving the letter its value, running the recipe",
          what: "SUBSTITUTION is the variable's working skill: replace the letter with its value, run the recipe. c = 5 in 24c: write 24 × 5, compute 120 — Wednesday's rolls. The discipline, in order: STATE the value ('c = 5 — Wednesday'), SUBSTITUTE visibly (24c → 24 × 5 — the letter's clothing changed, the number in its seat), RUN with the three beats (estimate 'about 125', compute 120, compare ✓), and REPORT with the units ('120 rolls'). The bracket-care for later chapters (substituting a NEGATIVE or a sum will need brackets — noted now, used in Module 2).",
          why: "Because substitution is where algebra and arithmetic MEET — the moment the letter becomes a number and Course 2's columns take over — and the visible-substitution discipline (24c → 24 × 5) prevents the classic slips (the dropped multiplier, the silent letter). The three beats run ON the substituted sum keeps the accuracy standard: every recipe-run is an arithmetic exercise with Course 2's full care. The units in the report ('120 rolls') close the loop — the variable's meaning (crates) produces the output's meaning (rolls): the margin-notes' payoff.",
          where: "Every recipe-run in the course; the formula-evaluations of science; the machine's function-calls (the argument supplied).",
          connects: "The recipe-read (the run, materialised); the three beats (Course 2's discipline, on letters); the margin-notes (the units' source).",
          how: "Substitute three times, the discipline full: 'c = 3 (Monday): 24c → 24 × 3 — estimate 75, compute 72, compare ✓ — 72 rolls.' 'c = 7 (Saturday): 24 × 7 — estimate 170, compute 168, compare ✓ — 168 rolls.' 'c = 0 (Thursday): 24 × 0 — 0 rolls: the road closed, the recipe honest.' Three runs, the letter living.",
        },
        {
          term: "The value is chosen by the day — the rule's honesty",
          what: "The variable's value is not OURS to choose: the DAY chooses (the delivery arrives with 5 crates — c is 5, whether the plan liked it or not). The rule's honesty: 24c computes whatever the day brings — including the awkward values (c = 0: the closed road — 0 rolls, honestly; c = 11: the overfull delivery — 264 rolls, honestly). The planner's relationship to the variable: record what the day chose, never fudge the value to flatter the plan (the mis-recorded crate-count poisons every downstream sum — Course 2's ledger-honesty, at the variable's seat).",
          why: "Because the value-honesty is where algebra meets integrity: the letter is a faithful servant ONLY if its value is a faithful record. The beginner's temptation (rounding the crates to a tidier number, adjusting the count to match the forecast) corrupts the rule's every output — and the corruption is invisible downstream (the wrong 24c value looks as official as the right one). The stall's discipline (the count lives on the card) becomes the variable's discipline (the value lives as the day chose it).",
          where: "Every recorded input (counts, readings, times); the data world's raw values (the machine's c); every model's feeding.",
          connects: "Course 2's record-honesty (the blank vs zero, the honest remainder); the recipe-read (the faithful engine); the data course's raw-data discipline (the same honesty, scaled).",
          how: "Honour two awkward days: c = 0 (Thursday, the road closed) — the substitution 24 × 0 = 0, reported without embarrassment ('the honest zero: no crates, no rolls'). c = 11 (the overfull Friday) — 264 rolls, reported without trimming ('the day chose 11; the rule answered 264'). Two awkward values, two honest outputs: the rule's faithfulness, kept.",
        },
        {
          term: "The plausible range — the values the letter may take",
          what: "A variable lives in a RANGE: the values it may plausibly take. The stall's c: 0 to 12 this season (the van's capacity caps it; the closed day floors it at 0). The bun-bags b: 0 to 40 (the till-drawer's coin limit, the queue's size). The range's uses: the SANITY-CHECK (a computed c = 50 is impossible — the range rings the bell: find the error); the ESTIMATE's anchor (the outputs will run 0 to 288 rolls — the day's expectations set); and the MODEL's honesty (the rule 24c is trusted within the range — beyond it, other costs may wake). The range is recorded on the margin-note's second line ('c = crates delivered; this season: 0-12').",
          why: "Because the range is the variable's reality-check: a letter without a range can 'be' anything, and nonsense slips through (c = 50: 1,200 rolls — a count the van cannot deliver, believed because the arithmetic was right). The range makes the sanity-check mechanical (outside the range: investigate) — the data world's outlier-detection in embryo, and the estimate's anchor (knowing the outputs' span sets the expectation before computing). The learner who notes the range inherits Course 2's estimate-first instinct at the variable's level.",
          where: "Every margin-note worth keeping; the data world's outlier checks; every model's honest operating limits.",
          connects: "The margin-note (the range's home); the three beats (the estimate's anchor); the data course's outlier discipline (the range, industrial).",
          how: "Range two variables: 'c = crates delivered; this season 0-12' and 'b = bun-bags sold; 0-40' — then the sanity-catch: a ledger line implying c = 50 (1,200 rolls) — OUTSIDE the range: investigate (the crate-count mis-recorded; find it before the downstream sums trust it). The range, working.",
        },
      ],
      figure: {
        file: "al_m1_ch3_fig1_walk.png",
        caption: "Figure 1.7 — The letter that varies: the week's walk (c = 3, 5, 0, 7, 4 dated along the week — one card 24c answering each: 72, 120, 0, 168, 96); the substitution discipline (state the value, substitute visibly 24c → 24 × 5, run with the three beats, report with units); the awkward days honoured (c = 0: the honest zero); and the plausible range (c: 0-12 this season — the sanity-catch on c = 50).",
        reading: [
          "Reading the picture: the top panel is the walk — the week's five days dated, each with its crate-count (3, 5, 0, 7, 4), and the one card (24c) answering beneath each (72, 120, 0, 168, 96): one letter, five values, one rule — the walk, drawn.",
          "Read the middle panel as the discipline: one substitution expanded step by step — 'c = 5 (Wednesday)' stated, '24c → 24 × 5' substituted visibly, the three beats run (estimate ~125, compute 120, compare ✓), the report with units ('120 rolls').",
          "Use the bottom panel as the range: the margin-note written in full ('c = crates delivered; this season: 0-12'), the sanity-catch flagged (a ledger line implying c = 50 → 1,200 rolls — OUTSIDE: investigate), and the awkward days honoured (c = 0: 'the honest zero — no crates, no rolls'). The variable, kept real.",
        ],
      },
      exercise: {
        title: "Exercise — The walk, the runs, the range",
        task: "Part one: walk one variable of your own through five real or plausible values (a commute's minutes, a week's spend) — one rule answering each. Part two: substitute three times with the full discipline (state, substitute visibly, three beats, report with units). Part three: set your variable's plausible range, and catch one out-of-range value (a sanity-catch).",
        hint: "Part one: e.g., commute m (minutes): 22, 25, 19, 31, 24 — the rule 'cost = 0 (walk) or fare × m'... the honest single-rule version: 'minutes this week: m' — or use fare = 2m-style. Keep one rule, five values. Part two: the discipline's four steps each time. Part three: m ranges 15-35 this month; a logged 52 → OUTSIDE: investigate (the wrong bus? the clock wrong?).",
        solution: [
          "The walk (example — the fare rule fare = 3j, j = journeys): j = 2 (Mon), 4 (Tue), 0 (Wed — worked home), 5 (Thu), 3 (Fri) → fares 6, 12, 0, 15, 9. One letter, five values, one rule — the variable's week, walked.",
          "The runs (one shown full): j = 5 — stated ('j = 5, Thursday'); substituted visibly (3j → 3 × 5); run with the beats (estimate ~15, compute 15, compare ✓); reported with units ('£15, Thursday's fare'). Three runs, the discipline each time — the recipe, run properly.",
          "The range: 'j = journeys per day; this month 0-6' (the timetable's reality). The catch: a card implying j = 10 (£30 a day) — OUTSIDE the range: investigate before trusting (the double-counted trip, found). The range's bell, rung once — the variable kept real.",
        ],
      },
    },
  ],

};
