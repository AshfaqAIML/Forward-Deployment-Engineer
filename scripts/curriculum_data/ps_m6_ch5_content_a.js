// Course 5 (ps) — Module 6 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (the run: feed the machine, walk the rules).
// Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 6,
    module: "Module 6 — Introduction to Mathematical Modelling",
    chapter: "Solving a Model",
    coverTitle: "Solving a Model",
    coverMeta: [
      "Module 6 — Introduction to Mathematical Modelling · Chapter 5 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 4's chain — now the chain gets turned",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 6, Chapter 5: Solving a Model · FDE Academy",
    intro: {
      para: "The machine is built. Question box, input row, stamp row, rule row — four elements, one chain, every part cited. Chapter 5 turns the handle. A RUN is the act of feeding the machine a setting and walking the rules in order until the answer falls out the far end: set the dial to the honest print run, three streets, and the chain MUST answer — growth 24, rolls 168, crates 7, load 56. Solving a model is not finding a number; it is WITNESSING a number being forced by parts you can name.",
      para2: "But the chapter's real subject is what surrounds the run. Lesson 1 runs the machine and its reverse — the run walked backwards, 168 − 144 = 24 and 24 ÷ 8 = 3, Module 5's undo habit aimed at models. Lesson 2 walks the FENCES: the floor 144 (never below last year), the wall 192 (the waste's ceiling), the chosen point 168 between them — and the cost of leaning either way, priced in day-old rolls and empty shelves. Lesson 3 writes the model page's fifth element, the ANSWER ROW: the answer, its corridor, and its signature — because a model's output is not a number; it is a number with a fence and a name under it.",
      para3: "The driving question reaches its answer this chapter. By the end, the page says: BAKE 7 CRATES — ABOUT 168 ROLLS — FLOOR 144, WALL 192 — CHOSEN BECAUSE THE POSTERS NAME THREE STREETS — SIGNED. The remaining chapters check the answer against the world and teach it where it stops being true.",
    },
    objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The heart of the set is the run and the corridor around it — because a model's answer is never a naked number, and the fence walk is where the nakedness gets refused.",
    workedIntro: "The worked examples run the festival machine in full, walk the takings run in the till's own units, and price the waste at the wall — the run that decides whether the eighth crate is hope or hubris.",
  },

  objectives: [
    "Run a model: feed the dial a setting, walk the rules in order, and read the answer off the chain's far end — with every joint named as it turns.",
    "Write a run down as a walk: one line per joint, no skipped steps, so a stranger can replay the machine at the same setting.",
    "Run a model in reverse: 168 − 144 = 24 and 24 ÷ 8 = 3 — the undo that checks the run by walking the chain backwards to the dial.",
    "Run the other cases: s = 0 gives the floor's 144, s = 6 gives the wall's 192 — the corridor's ends computed, not felt.",
    "Walk the fence line: floor, chosen point, wall — and say what each is FOR: the floor prevents the stock-out, the wall prevents the waste pile, the chosen point makes the decision.",
    "Price both sides of the corridor: the cost of baking short (shelves empty at the rush) and the cost of baking long (day-old rolls at half).",
    "Choose the point inside the corridor and say why — 'three streets, because the posters name three streets' — a reason, not a mood.",
    "Resist the one-number ask: when the world wants a single number, give it the number AND its corridor, and refuse to let the fence be forgotten.",
    "Commit and sign: the answer row carries the model's output with the modeller's name under it — Module 5's signature rule, aimed forward.",
    "Dress the answer for action: 7 crates for the order pad, 56 kilograms for the van clip, 168 rolls for the shelf — the answer that can ACT in the world's units.",
  ],

  familiar: {
    paras: [
      "Thursday evening, order night. The flour order is due at eight, the posters are pinned for three streets, and Ms. Ifeoma sits at the counter with her pen, waiting to write one number on one line. Ben puts the model page between them, sets the dial with one finger — s = 3 — and walks the chain aloud, joint by joint, the way you walk a guest through your house: 'Growth: eight a street, three streets — 8 × 3 = 24. Rolls: the base plus the growth — 144 + 24 = 168. Crates: twenty-four to a crate — 168 ÷ 24 = 7, clean. Load: 7 × 8 = 56 against the plate's 300 — slack.' The pen hovers. 'Seven crates,' says Ms. Ifeoma. 'Seven,' says the page.",
      "But Amara, who has watched numbers leave counters for twenty years, puts her hand flat over the pen before it lands. 'One number on one line is how the five-crate morning happened, Ms. Ifeoma. The page's answer is not seven — the page's answer is SEVEN INSIDE A CORRIDOR: bake 168, never below 144, never above 192, three streets chosen because the posters name three streets. If September only remembers the seven, September will blame Ben when the truth lands at 180 or 150; if September remembers the corridor, September will know the page was right about the SHAPE of the day, which is all a model ever promises.' Ms. Ifeoma writes the corridor on the order line — 'BAKE 7 CRATES (page: 168 · floor 144 · wall 192 · three streets)' — and signs her name under Ben's.",
      "Dee, packing the last tray, sums the chapter up from the doorway: 'You just did the three things a run is for. You turned the handle and let the machine force the number — no committee, no mood. You walked it backwards — 168 − 144 = 24, and 24 ÷ 8 = 3, back at the dial — so the run checks itself the Module 5 way. And you shipped the number inside its fence, with names under it. The engineers I work with argue forever about the first thing and forget the other two exist. This market learns faster than my standups.'",
    ],
    transition: "We begin with the handle-turn itself: the run, written so a stranger can replay it.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The run: feed the machine, walk the rules",
      paras: [
        "This lesson turns the handle. What a run is and how it is written; the reverse run that checks it; the other cases that draw the corridor's ends; and the discipline that a run is a WALK, not a leap — every joint named, no step skipped.",
      ],
      concepts: [
        {
          term: "The run — witnessing the number being forced",
          what: "A RUN is the act of solving a model: set the dial, then walk the rule row in order, each rule's output feeding the next, until the answer falls out the far end. The festival run at the honest print run: SET the dial, s = 3. GROWTH = 8 × 3 = 24. ROLLS = 144 + 24 = 168. CRATES = 168 ÷ 24 = 7. LOAD = 7 × 8 = 56, against plate 300 — slack. The run's answer is not Ben's opinion; it is what the cited parts FORCE at that setting — which is why Ms. Ifeoma can sign it.",
          why: "Because the run is where the model pays for itself: every element built across four chapters exists so that this walk takes one breath and cannot be argued with except at its parts. A run that skips joints — 'about 7 crates' — has stopped being a run and become a guess with good posture; the walk's one-line-per-joint form is what keeps the forcing visible.",
          where: "Every spreadsheet recalculation, every estimation replay, every 'run the numbers again with the new forecast' — the run is the model's heartbeat.",
          connects: "The rule row (Chapter 4 — the walk's path); the reverse run (this lesson — the walk backwards); the answer row (Lesson 3 — where the run's output lands, fenced).",
          how: "Write the run as the walk it is, one line per joint: 'SETTING: s = 3 (the posters' print run). GROWTH: 8 × 3 = 24 rolls. ROLLS: 144 + 24 = 168. CRATES: 168 ÷ 24 = 7 — clean. LOAD: 7 × 8 = 56 of 300 — slack.' Five lines, five citations one page up, and the answer was forced — not chosen — at every line.",
        },
        {
          term: "One run, written — the stranger can replay it",
          what: "A run is WRITTEN, in the one-line-per-joint form, so that a stranger holding only the page can replay it: same dial setting, same walk, same answer. The written run is the model page's receipt — it says which setting was fed, which rules turned, and in which order; and it is what the September post-mortem will read back against the counts. An unwritten run evaporates: five minutes later you remember the answer, then you remember it passing, and soon the memory of a run replaces the run — Module 5's unwritten-verdict lesson, wearing a crank.",
          why: "Because two runs of the same model at the same setting that give different answers differ SOMEWHERE — a skipped joint, a stale input, a dial nudged by hope — and only written runs can be compared to find where. The written run also makes the model RE-RUNNABLE on a festival eve: when the forecast turns wet, the page replays the walk at the rain notch in one breath, and the overnight re-run is the same machine with a different setting, not a new argument.",
          where: "The run lines under the answer row; a spreadsheet's formula bar and audit trail; every lab notebook's procedure page — the run is science's 'materials and methods'.",
          connects: "The verdict row (Module 5's receipts — the run is the model's receipt); the day of reckoning (Chapter 7 — the counts are read back AGAINST the written run); the re-run (this lesson — same machine, new setting).",
          how: "Test the replay test on the festival run: hand Rosa the page and the setting — s = 3 — and nothing else. She reads the rule row, walks the joints: 8 × 3 = 24; 144 + 24 = 168; 168 ÷ 24 = 7; 7 × 8 = 56. She arrives where Ben arrived, by the same path, with no help. The run was written properly — and replayable is checkable.",
        },
        {
          term: "The reverse run — walking the chain backwards",
          what: "Every run is checked by walking the chain BACKWARDS: start at the answer and undo each joint until you land at the dial. The festival run's reverse: CRATES 7 × 24 = 168 rolls — back at the rolls. ROLLS 168 − 144 = 24 growth — the growth recovered. GROWTH 24 ÷ 8 = 3 streets — back at the dial. The reverse run is Module 5's reverse road, promoted to a standing habit: a model whose run cannot be walked backwards is a model whose answer was not forced, and the post-mortem will find the kink where the walk and the unwalk disagree.",
          why: "Because runs are long chains and chains slip: a joint skipped, a number mistyped at the third line, a crate count rounded silently — and forward walks HIDE slips (each line looks fine alone), while backward walks CATCH them (a slip makes the reverse land at the wrong dial). The reverse run costs half a breath and verifies the whole machine at once: the answer, the chain, and the setting, all in three undoings.",
          where: "Every till reconciliation (coins back to sales); every stock-take reversed (shelves back to crates); every proof-read of a calculation — the cheapest full-system check ever invented.",
          connects: "The reverse road (Module 5 Chapter 1 — undo the operation, land back at the start); the walked-both-ways ladder (Chapter 2 — the reverse run is the ladder habit, applied to the whole chain); the two roads (Chapter 6 — the rule road and the world road, both aiming at the answer).",
          how: "Walk the festival run backwards in three undoings: 7 crates × 24 = 168 rolls — the crate joint undoes. 168 − 144 = 24 — the base joint undoes, growth recovered. 24 ÷ 8 = 3 — the growth joint undoes, landed at the dial. Three undoings, three clean landings, and the run is verified end to end for the price of three sums.",
        },
        {
          term: "Running the other cases — the corridor's ends computed",
          what: "The honest run is followed by the OTHER CASES: the same machine walked at the dial's extremes. RAIN CASE, s = 0: growth 8 × 0 = 0; rolls 144; crates 144 ÷ 24 = 6; load 6 × 8 = 48. FULL PRINT, s = 6: growth 8 × 6 = 48; rolls 144 + 48 = 192; crates 192 ÷ 24 = 8; load 8 × 8 = 64. The extremes are runs too — same chain, different settings — and together the three runs compute the corridor's ends: 144 and 192, with the chosen 168 standing between them. The corridor from Chapter 1, which began as instinct's fence and became the variable's shadow, is now THREE FORCED ANSWERS on a page.",
          why: "Because a single run answers one future, and the world ships a different one: the run at s = 3 is the promise, but the rain case is Thursday's real risk and the full print is the poster budget's real temptation. Running the extremes turns the fences from feelings into computations — the floor 144 is not 'last year-ish', it is the machine's own answer at zero streets, with its own crate count (6) and its own load (48) already walked.",
          where: "Best case / worst case planning; stress tests; every 'what if' meeting that deserves better than moods — the extremes are runs, and runs are cheap.",
          connects: "The range (Chapter 3 — the extremes were the dial's defended ends); the fence walk (Lesson 2 — the corridor drawn from these runs); the boundary card (Chapter 7 — the extreme runs' neighbourhood is where the model's honesty ends).",
          how: "Walk all three cases in one table, each a full run: s = 0 → 144 rolls, 6 crates, 48 kg. s = 3 → 168 rolls, 7 crates, 56 kg. s = 6 → 192 rolls, 8 crates, 64 kg. Three settings, three forced answers, one corridor — and the page can now argue about SETTINGS, which is what decision-makers actually decide.",
        },
      ],
      figure: {
        file: "ps_m6_ch5_fig1_run.png",
        caption: "Figure 6.13 — The run, drawn as a walk through the machine. The festival chain lies across the page like a corridor of rooms, and the modeller's chalk footsteps run left to right at the s = 3 setting: INTO THE DIAL (a hand sets STREETS = 3, captioned 'the posters' own print run') → THE GROWTH JOINT (chalk: 8 × 3 = 24) → THE BASE JOINT (144 + 24 = 168) → THE CRATE JOINT (168 ÷ 24 = 7 — a small flag reads CLEAN) → THE LOAD JOINT (7 × 8 = 56, beside a scale reading OF 300 — SLACK) → OUT (the answer lands on the answer row: 7 CRATES · ABOUT 168 ROLLS). Below the corridor, the same footsteps walk BACKWARDS in a second colour — 7 × 24 = 168, 168 − 144 = 24, 24 ÷ 8 = 3 — landing back at the dial, captioned THE REVERSE RUN: THE WALK THAT CHECKS THE WALK.",
        reading: [
          "Reading the picture: the footsteps land on every joint — no leaps — and each landing carries its sum in chalk. A run that skips a room is not a run; it is a shortcut wearing one.",
          "Follow the backwards footsteps in the second colour: three undoings, three clean landings, and the walk ends where it began, at the dial. The reverse run is the cheapest full-machine check there is — half a breath, whole verification.",
          "Notice the flag at the crate joint: CLEAN — 168 divides by 24 with nothing left over. The flag is a small luck the page enjoys but never relies on; the middle-notch wrinkle (160 rolls) is one dial-click away, and the rounding rule stands ready there.",
        ],
      },
      exercise: {
        title: "Exercise — Run Rosa's page at both pitches",
        task: "Rosa's corner page holds: BASE TRAYS = 96 ÷ 12; GROWTH = about one tray, fenced; BUNS = TRAYS × 12; and the two pitch settings from Chapter 3 — quiet lane (growth: zero trays, the tally's own setting) and main walk (growth: about one tray, the poster's word). Part one: run the machine at both settings, one line per joint. Part two: reverse-run the busy answer. Part three: Rosa can only order once — which setting does she choose, and what does the corridor look like?",
        hint: "Part one: quiet — base 96 ÷ 12 = 8 trays, growth 0, order 8 trays = 96 buns. Busy — base 8, growth 1, order 9 trays = 108 buns. Part two: 108 ÷ 12 = 9 trays; 9 − 1 = 8 base; 8 × 12 = 96 — back at the tally. Part three: the corridor is 8 to 9 trays — narrow, because the growth evidence is thin; the choice leans toward the busy end (the stock-out is the danger), and the fence says so.",
        solution: [
          "The two runs, joint by joint. QUIET LANE: base 96 ÷ 12 = 8 trays; growth 0 trays (the tally's own setting — witnessed); order 8 trays; shelf 8 × 12 = 96 buns; the reverse: 96 ÷ 12 = 8, growth 8 − 8 = 0, 8 × 12 = 96 — clean. MAIN WALK: base 8 trays; growth 1 tray (fenced — the poster's word); order 9 trays; shelf 9 × 12 = 108 buns; the reverse: 108 ÷ 12 = 9, 9 − 8 = 1, 8 × 12 = 96 — landed at the tally.",
          "The reverse of the busy run, spelled: CRATES-to-BUNS: 108 ÷ 12 = 9 trays. ORDER-to-BASE: 9 − 1 = 8 trays. BASE-to-TALLY: 8 × 12 = 96 buns — the chain walks backwards to its own base input, which is the strongest witness on Rosa's page. The run is verified; the growth's thinness is a fence problem, not an arithmetic problem.",
          "The choice: Rosa orders once, and the corridor is narrow — 8 trays (witnessed) to 9 trays (the poster's promise). The danger on a corner pitch is the stock-out at the rush, and day-old buns sell at half, so the honest lean is UP: order 9 trays, with the corridor written on the order — '9 trays (page: 108 · floor 96 · the poster's one tray)' — and the first Saturday's counts booked to re-cut the growth rule. A narrow corridor, honestly chosen inside, is a decision; a wide corridor with a shrug is a coin flip wearing a page.",
        ],
      },
    },
  ],

};
