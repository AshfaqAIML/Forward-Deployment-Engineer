// Course 3 (al) — Module 1 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the box, the rule, the road — tested from mending to collapsing to signing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Mend three boxes, each checked forward: '8 + □ = 15'; '6 × □ = 42'; '□ ÷ 4 = 9'.", hint: "7 (eight joined to seven lands on fifteen); 7 (six sevens); 36 (thirty-six shared four ways is nine) — each checked forward: 8+7=15 ✓, 6×7=42 ✓, 36÷4=9 ✓." },
      { q: "B2. Rewrite with the conventions (meaningful initial, dropped ×): '12 × □ = 60' (boxes); '□ + 9 = 20'; '□ × 5 = 45'.", hint: "12b = 60 (b = boxes); c + 9 = 20 (c = the count — chosen and noted); 5c = 45." },
      { q: "B3. State the definition of algebra, and run 12b at b = 3, 6, 8 to show 'one rule, any value'.", hint: "'Arithmetic where some numbers wear letters, so one rule works for any value.' Runs: 36, 72, 96 — three days, one rule." },
    ],
    intermediate: [
      { q: "I1. Collapse the list (with the faithfulness-check): 6 buns per bag — one bag 6, two bags 12, three bags 18, five bags 30.", hint: "The engine '6 ×' circled in every line; the rule 6b (b = bags); the check at b = 1, 2, 3, 5 → 6, 12, 18, 30: every line returns." },
      { q: "I2. The recipe, named and run: read 6b as input–engine–output; run it at b = 4 and b = 9, with the three beats on each.", hint: "Input: the bag-count; engine: 6 × b; output: the bun-count. Runs: 24 (estimate ~24, compute 24, compare ✓); 54 (estimate ~55, compute 54, compare ✓)." },
      { q: "I3. The reach: from 6b answer — 'buns in 4 bags?' (forward); 'bags for 42 buns?' (backward); 'bags for 50 buns?' (planning — the honest remainder).", hint: "Forward: 24. Backward: 42 ÷ 6 = 7 bags. Planning: 50 ÷ 6 = 8 bags and 2 buns over — bake 8 bags, top up 2 loose (or 9 bags with 4 spare): the honest remainder, noted." },
    ],
    challenging: [
      { q: "C1. The boundary, proven and worded: evaluate 12b at b = 7 with the full three beats, then state precisely what was and was not new about the exercise.", hint: "Estimate ('about 85'), compute (12 × 7 = 84, the C2 column), compare (✓). New: nothing in the arithmetic — the writing only (the rule stood ready before the 7 arrived); the boundary sentence: 'the letters dress the numbers; the maths inside is Course 2's, entire.'" },
      { q: "C2. The three gifts, evidenced: from the stall's rule 45 + 3b (the noon till: the float plus three pounds per bun-bag), show HOLD (what the expression keeps visible), GENERALISE (what it covers), ASK-BACKWARD (one target question it enables).", hint: "Hold: the day's bag-count stays a letter until the slips are counted — the question survives untallied days. Generalise: one card for every trading day (b = 0 Mondays through b = 40 Saturdays). Ask-backward: 'the till reads 81 — how many bags were sold?' (45 + 3b = 81 → 3b = 36 → b = 12: thought backward today, solved by balance in M3)." },
      { q: "C3. Essay: the box, the letter, and the mender's word. Tell the chapter's arc — the unknown made visible, the letter's compaction, the collapse of the pattern-list, the recipe-read — and close with the word's story: why 'al-jabr, the balancing' is the right name for the craft the course is beginning, and what Module 3 will formalise.", hint: "The arc: the box as the question's seat (backward-thought, checked forward); the letter as the box compacted (meaningful initials, the dropped ×); the collapse (the list's engine extracted, faithfulness-checked); the recipe (input–engine–output; 'crates in, rolls out'). The word: al-jabr — the balancing/mending; the broken question as an unlevel balance; al-Khwarizmi's Baghdad book; the name's second child (algorithm). M3: the balancing moves, official — the held unknowns returned." },
    ],
  },

  revision: [
    "Algebra: arithmetic where some numbers wear letters — so a rule written once works for any value.",
    "The box (□): the unknown made visible inside a sum — the question wearing arithmetic's clothing.",
    "Thinking backward: solving the box by reversing the operation ('what × 24 lands on 96?'); always checked forward.",
    "The letter: the box compacted — shorter, chainable, meaning-carrying (c crates, b bags, n boxes).",
    "The dropped ×: a number beside a letter means multiply — 24c = 24 × c; the × stays for digit × digit.",
    "al-jabr: 'the balancing, the mending' — the word that became algebra; al-Khwarizmi's Baghdad book gave it.",
    "al-Khwarizmi → algorithm: the same scholar's name names the mending craft and the machine's recipes.",
    "The collapse: extract the pattern-list's engine, dress the changing part in a letter — one rule instead of a list.",
    "The faithfulness-check: run the rule at every known value — it must reproduce what was already true.",
    "The recipe-read: input (the value) → engine (the operations) → output (the result) — 'crates in, rolls out'.",
    "The planner's job: not more sums, but rules that retire sums — the rule, the card, the check.",
    "The rule's reach: forward (substitute), backward (reverse), planning (target + honest remainder) — one card, many questions.",
    "The boundary: no new arithmetic — the letters dress numbers; every evaluation is Course 2's column, entire.",
    "The three gifts: HOLD the unknown · GENERALISE the day · ASK BACKWARD (the questions arithmetic cannot phrase).",
    "The road: expressions (M1) → worked (M2) → balance (M3) → comparisons (M4) → picture (M5) → machine (M6) → powers (M7) → curves (M8).",
    "The four cares of a rule-card: write · margin-note · faithfulness-check · backward-test — then sign.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the planner's job IS the FDE's job — every dashboard metric is a collapsed list ('runs = 24c' is 'MAU = active sessions per day'), every formula in the runbook is a signed rule-card (margin notes: the variable definitions), and the faithfulness-check is the reconciliation discipline ('the rule must reproduce last week's knowns before it forecasts this week's'). The boundary-sentence is the field's onboarding truth: algebra is not a new arithmetic — the engineers who know this read any formula as dressed arithmetic and never freeze.",
    "Programming: the variable is the letter, industrialised — 'crates' becomes a named variable with a type, the margin-note becomes the comment ('c = crates delivered'), and the dropped-× convention becomes the language's own (total = 24 * crates in code; multiplication implied by adjacency in maths). The recipe-read is the function's contract (input → transform → output), and the faithfulness-check is the unit test: the rule must reproduce the known cases before it is trusted with the unknown ones.",
    "Data work: every metric definition is a rule-card (margin-noted: 'c = daily sessions'), and the collapse is the aggregation's founding move — four daily sums folding into one rate-rule. The backward-questions are the analyst's daily bread ('sessions needed for the 96-signup target?') and the honest remainder is the forecast's uncertainty, stated rather than hidden. The three gifts map one-to-one: hold (the model's unknowns), generalise (the rate rules), ask-backward (the simulations).",
    "AI: the models are recipes at industrial scale — input (features) → engine (weights × features) → output (prediction) — and the training is the faithfulness-check at planetary scale (the rule must reproduce every known example). The margin-note discipline becomes the feature documentation ('x = tokens per query'), and the boundary-sentence is the field's secret: under every tensor and gradient, the arithmetic is Course 2's columns, running billions of times — the letters just dress the numbers.",
    "Your next step in this module: Chapter 2 — Why Do We Need Algebra? The three jobs (hold, generalise, ask-backward) get a full chapter: the lost receipt, the Saturday plan, the pinned formula — the questions arithmetic cannot even ask, made vivid, and the road to Module 3's solving opened.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "8 + □ = 15 → the box holds 7 (eight joined to seven lands on fifteen); checked: 8 + 7 = 15 ✓.",
        "6 × □ = 42 → the box holds 7 (six sevens); checked: 6 × 7 = 42 ✓. □ ÷ 4 = 9 → the box holds 36 (thirty-six shared four ways); checked: 36 ÷ 4 = 9 ✓. Three mends, three levels — the box's discipline, run.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "12 × □ = 60 → 12b = 60 (b = boxes — the meaningful initial, noted; the × dropped: a number beside a letter means multiply).",
        "□ + 9 = 20 → c + 9 = 20 (c = the hidden count, noted). □ × 5 = 45 → 5c = 45 (the × dropped; c noted). Same questions, lighter clothing — the backward-thinking untouched.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The definition: 'algebra is arithmetic where some numbers wear letters, so a rule written once works for any value.'",
        "The proof by use: 12b at b = 3 → 36; b = 6 → 72; b = 8 → 96 — one written rule, three different days' sums, any value the week brings. The multiplying inside each run is Course 2's column exactly: the boundary holds, the generality works.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The collapse: the list's engine — '6 ×' — appears in every line (6 × 1, 6 × 2, 6 × 3, 6 × 5); the changing part (the bags) is dressed as b; the rule: BUNS = 6b, margin-noted 'b = bags'.",
        "The faithfulness-check: 6b at b = 1, 2, 3, 5 → 6, 12, 18, 30 — every known line reproduced. The rule is the list's engine, extracted without loss: the collapse, witnessed.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The recipe: input — the bag-count (b); engine — 6 × b; output — the bun-count. The sentence: 'tell me the bags and I will tell you the buns.'",
        "The runs: b = 4 — estimate ('about 24'), compute (6 × 4 = 24), compare (✓): 24 buns. b = 9 — estimate ('about 55'), compute (54), compare (✓): 54 buns. The three beats run on the recipe's output each time — Course 2's discipline, alive in algebra.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Forward: 'buns in 4 bags?' — 6 × 4 = 24 (substitution: the recipe run).",
        "Backward: 'bags for 42 buns?' — 42 ÷ 6 = 7 bags (the box's question, answered from the rule). Planning: 'bags for 50 buns?' — 50 ÷ 6 = 8 bags and 2 buns over: the honest remainder, stated (bake 8 bags and 2 loose, or 9 bags with 4 spare). One rule, three questions — the list could never have asked the last two.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The three beats: estimate — '12 × 7: between 80 and 90, about 85'; compute — 12 × 7 = 84 (the Course 2 column, the carry and all); compare — close to the estimate: accepted.",
        "What was NOT new: the arithmetic — the column, the carry, the beats are Course 2's, entire. What WAS new: the container — the rule 12b stood ready for any b before the 7 arrived, so the same written line served b = 7, b = 3, and every bag-count to come. The precise sentence: 'the exercise was Course 2's arithmetic in Course 3's clothing — the letters dress the numbers; the maths inside is mine already.'",
      ],
    },
    {
      ref: "C2",
      answer: [
        "HOLD: the expression 45 + 3b keeps the day's bag-count visible as a letter until the slips are counted — an untallied day is no longer a blank in the records; it is a question, held. The till's count is writable before the counting is done.",
        "GENERALISE: one card covers every trading day — b = 0 on a closed Monday (45: the float alone), b = 12 on a slow Tuesday (81), b = 40 on a Saturday (165). The list would need a line per day forever; the rule needs one line, once.",
        "ASK-BACKWARD: 'the till reads 81 — how many bags were sold?' becomes 45 + 3b = 81 → 3b = 36 → b = 12 (thought backward today; in Module 3 the balancing moves make it official — al-jabr's promise). The three gifts, evidenced on one rule: the planner's toolkit, complete.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The arc: the chapter began with the unknown made visible — a BOX inside a sum ('24 × □ = 96'), a question wearing arithmetic's clothing, mended by thinking backward and confirmed by checking forward. The box then compacted into a LETTER — c for crates, the meaningful initial, the dropped × — the same placeholder in lighter clothes, chainable and meaningful.",
        "The collapse followed: a four-line pattern-list, its engine ('24 ×') circled, folded into one rule — 24c — and the rule was trusted only after the faithfulness-check reproduced every known line. The recipe-read then made the rule a machine: input (crates) → engine (24 × c) → output (rolls) — 'the expression does not choose the day; it answers it.' And the rule's reach answered forward, backward and planning questions from one card — with Course 2's honest remainder alive in the planning answers.",
        "The boundaries and the word: algebra is NOT new arithmetic — the evaluation 24c at c = 7 ran Course 2's column exactly; the letters dress numbers, and the maths inside is entire. What algebra GIVES: hold, generalise, ask-backward — the questions arithmetic cannot phrase. And the word itself carries the craft's soul: al-jabr, 'the balancing, the mending' — a broken question as an unlevel balance, mended by the number that levels it; named in ninth-century Baghdad by al-Khwarizmi, whose name also gave us ALGORITHM — the mending craft and the machine's recipes, one scholar's legacy.",
        "The close, and the road: this chapter built the doorway — the letter as the number-yet-unknown, the rule as the retired sum, the card as the signed artifact. Module 2 works the expressions (the arithmetic inside letters, made fluent); Module 3 formalises the mending (the balance, official): the held unknowns returned by moves that keep the sides level. 'Al-jabr' — the word promised it nine centuries ago; the course will keep it.",
      ],
    },
  ],

};
