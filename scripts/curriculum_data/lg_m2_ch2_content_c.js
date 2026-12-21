// Course 4 (lg) — Module 2 Chapter 2 content, part C: Lesson 3
// (the craft: writing, reading, checking OR) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The craft: writing, reading, checking OR conditions",
      paras: [
        "The tool is defined and seen at work; this lesson makes it yours. Writing an OR that means any-one (no smuggled AND), reading one at speed (the two questions, re-aimed), checking one with the both-false test — and the honest measurement that OR WIDENS, the generous join's arithmetic. The chapter closes at the door to NOT, the belt's third tool.",
      ],
      concepts: [
        {
          term: "Writing an OR — the honest any-one",
          what: "The writing discipline, mirrored from Chapter 1: when a promise means AT LEAST ONE, write the OR and let it be generous. The recipe, re-aimed: (1) say the sentence in speech with 'or' where one path is enough; (2) list the conditions as checkable statements; (3) join them with OR; (4) read the draft back and ask the any-one question — 'does one true pass this?' If a single true condition does not pass the rule, an AND has been smuggled into an alternative: the classic bug, caught at the draft-back step for free.",
          why: "Because the smuggled AND is the generous mirror of Chapter 1's smuggled OR, and it fails LOUDLY in production: a till card reading 'cash AND card' (both required) refuses every single-method morning — Wednesday included — and turns a robustness feature into a fragility bug. Writing the join that matches the promise is the whole craft of conditions, and the four-step recipe is the same one minute of diligence, pointed at generosity instead of strictness.",
          where: "Every alternative route written from prose (fallbacks, contact routes, slots); feature flags with exceptions; every 'either' the customer says in a meeting.",
          connects: "Chapter 1's recipe (the same four steps, re-aimed); the rescue pattern (what an honest any-one buys); the both-false test (the checking step, next but one).",
          how: "Convert one spoken promise with the recipe: 'contact us by email or phone' → conditions: email working (check the inbox), phone working (check the charge); join: OR; draft-back: does one true pass it? Email down, phone up → contacted — yes, one true passes: the OR is honest. Wednesday-safe by design.",
        },
        {
          term: "Reading an OR — the two questions, re-aimed",
          what: "The reading discipline for generous guards: the same two questions — is p true? is q true? — but the verdict line changes. For AND it was 'both yes, or no'; for OR it is: EITHER yes → TRUE; only both-no → FALSE. And the reading gains a step AND never had: when an OR passes, the two questions are how you find WHICH path carried it (the join itself never says). Reading an OR is therefore two acts: the verdict (fast, mechanical) and the diagnosis (the two checks, asked separately) — the beginner who only learns the first spends the afternoon wondering why the rule fired.",
          why: "Because generous joins dominate the working world's dashboards (any-one alerts, any-one routes, any-one flags), and a passed OR always begs the follow-up question ('which one?') that the join cannot answer. The two questions, asked separately, are the complete reading: verdict plus diagnosis. This is also the debugging instinct formalised: a passed any-one rule is not the end of the story, it is the beginning of the trace.",
          where: "Every any-one alert and route in every dashboard; code review of OR-chains; the 'which method did they use?' question every report asks.",
          connects: "The single weakness (OR never names the path); the payment gate (the verdict-plus-diagnosis, run on it); Chapter 5 (combining: where the two questions scale to whole compounds).",
          how: "Read 'queue OR phone → call the runner' twice, both acts done: the verdict — queue passed five? T → the rule fires (the second question is not even needed for the verdict). The diagnosis — which carried it? Ask separately: queue T (it was the queue), phone F. Then the mirror read: queue F, phone T → fires (verdict); the phone carried it (diagnosis). Two acts, two seconds.",
        },
        {
          term: "Checking an OR — the both-false test",
          what: "The checking discipline for the learner's own any-one rules: (1) walk the four cases; (2) confirm exactly one FALSE (the both-false bottom line); (3) try to break it — invent the case you WISH refused but does not (both paths true and you wanted exactly one: that wish belongs to XOR, Chapter 4; or one path true that should not count: that wish is a RULE problem, not a join problem); (4) if the rule is wrong, change the rule — never the arithmetic. The honest discovery most beginners make here: their 'either' rule passes too easily, and the fix is more conditions, not a different mood.",
          why: "Because generous rules fail silently where strict rules fail loudly: an over-wide OR lets things through all day and nobody complains until the damage surfaces. The both-false test's step 3 is the cure's engine — the wish-for-refusal is where over-generosity is caught on purpose instead of by accident. And the XOR wish (both true, wanted exactly one) plants Chapter 4's flag honestly: some wishes are not bugs, they are different operations waiting for their chapter.",
          where: "Every any-one rule the learner writes; alert design (over-firing ORs page people all night); Chapter 4 (the either-or wishes, collected); Module 3 (the checks, folded into tables).",
          connects: "The four-case walk (the test's steps); the rescue pattern (the generosity, verified); the door to NOT (next concept: the belt's third light).",
          how: "Check 'retry OR contact support' with the test: walk the four cases (three pass, one fails — the shape is right). The wish-case: both paths available, and I wanted the page to force exactly one — the wish is real, but it is XOR's job (both forbidden), noted for Chapter 4. The rule question: should 'retry' alone really close the ticket? That is the owner's call — the arithmetic answered itself.",
        },
        {
          term: "OR widens — the generous width, and the door to NOT",
          what: "The chapter's measurement, completing Chapter 1's: AND's width was one case; OR's width is THREE — true at (T,T), (T,F), (F,T), false only at the bottom. So adding a condition with OR always WIDENS the rule: 'cash' alone is true 2 of 4; 'cash OR card' is true 3 of 4; add 'OR voucher' and it is true whenever any method works. The generous join's arithmetic is the strict join's mirror: every OR adds a case back. And the belt's third light glows through this measurement: NOT — the operation that works on ONE statement, turning widths inside out (Module 1 called it the flip); Chapter 3 takes it back from the statement level and makes it an operation of the algebra.",
          why: "Because width is the thread that ties the belt together, and the pair is now complete for two-input joins: one narrows, one widens, and every rule ever written spends one or the other. The door to NOT matters for the same reason: widths and verdicts both change when a single input is flipped, and the flip is about to become a first-class operation — the learner heads into Chapter 3 already knowing what NOT does to a statement (Module 1) and ready to compute what it does inside expressions.",
          where: "Every alternative added to a rule (each one widens); alert and filter design; the belt's remaining lights (NOT next, then XOR, then the combine).",
          connects: "Chapter 1's measurement (the mirror: 1 case vs 3); Module 5's union (the widening, on collections); Chapter 3 (NOT — the flip, taken back).",
          how: "Measure three widths on the canon, the mirror of Chapter 1's table: 'cash' alone — 2 of 4. 'cash OR card' — 3 of 4. 'cash OR card OR voucher' — 3 of 4 whenever any works (the third case it catches: (F,T) with card only... plus the voucher's own cases — every added path adds cases back). Then the door: say what NOT did in Module 1 (one input, the swap) and step through it.",
        },
      ],
      figure: {
        file: "lg_m2_ch2_fig3_widens.png",
        caption: "Figure 2.6 — The craft and the measurement: writing an OR with the four-step recipe re-aimed (say it with 'or' · list · join · read back with the any-one question — the smuggled AND crossed out); reading with the two questions in two acts (the verdict, then the diagnosis — which path carried it?); checking with the both-false test (walk the cases; the wish-for-refusal is where over-generosity is caught); and the width measured — OR widens: every added alternative gives a case back (2 of 4 → 3 of 4), against AND's narrowing. The door to NOT stands open at the edge.",
        reading: [
          "Reading the picture: the left panel is the writing — the recipe card re-aimed at generosity, with the till card specimen beneath ('cash OR card' — one true passes) and the smuggled AND ('cash AND card' on a till) crossed out as the classic bug.",
          "Read the centre panel as the two acts: the verdict printed fast (either yes → TRUE; only both-no → FALSE) and the diagnosis beneath it (the two questions asked separately — queue T, phone F → the queue carried it), with the note: the join never says which; the checks do.",
          "Use the right panel as the measurement: the width scale from Chapter 1 extended — 'cash' 2 of 4, 'cash OR card' 3 of 4, and every added path adds a case back — with AND's narrowing printed beside it as the mirror; and at the panel's edge, the belt's third light beginning to glow: NOT.",
        ],
      },
      exercise: {
        title: "Exercise — Write, read, check, measure",
        task: "Part one: write one OR rule from your own world with the recipe, and read the draft back with the any-one question. Part two: read one any-one rule you meet this week in both acts — the verdict, then the diagnosis (which path carried it). Part three: measure a width — take a rule with one condition, add an alternative with OR, and count the true cases before and after. Then name the belt's third tool in one sentence.",
        hint: "Part one: e.g., 'travel by bus or by bike'. Part two: any alert or contact route — verdict first (does it fire?), then the two checks for the diagnosis. Part three: p alone: 2 of 4; p OR q: 3 of 4 — every OR adds a case back. Third tool: NOT — one input, the swap.",
        solution: [
          "The writing (recipe run): SAY — 'travel by bus or by bike'; LIST — bus running (check the app), bike usable (check the tyres); JOIN — bus OR bike; READ BACK — bus cancelled, tyres fine → I still travel: one true passes, so the OR is honest. The morning is Wednesday-proof.",
          "The reading (two acts, this week): the rule 'contact by email or phone' — the verdict: email delivered (T) → contacted, the rule fires. The diagnosis: ask the two checks separately — email T (it was the email), phone never rang (F). The join said TRUE in an instant; the checks said WHICH in the second instant; both acts, two seconds total.",
          "The measurement: with one condition (bus running), the rule is true in 2 of 4 cases. With the alternative (bus OR bike), true in 3 of 4 — the only refusal is the morning with no bus and a flat tyre. Every OR added a case back — the mirror of Chapter 1's every-AND-removes-one. And the belt's third tool: NOT — the operation that takes ONE statement and swaps its value: the flip, promoted.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The payment gate, computed case by case",
      setup: "The till card: 'if cash OR card, the sale goes.' Four mornings are described: Monday (float counted, machine working); Wednesday (machine down, cash ready); Thursday (no float, machine working); Sunday (the empty till, the dead machine). Compute the gate and the verdict for each, and name what the join never says.",
      steps: [
        "Monday: cash TRUE, card TRUE → at least one holds (both do) → the join is TRUE → the sale goes — once. Both is allowed; the customer picks the method.",
        "Wednesday: cash TRUE, card FALSE → one true is decisive → TRUE → the sale goes. Cash rescued the rule from the dead machine — the rescue pattern, working.",
        "Thursday: cash FALSE, card TRUE → TRUE → the sale goes — the mirror rescue. Sunday: cash FALSE, card FALSE → the only failure: no method, no sale. Three permissions, one refusal.",
        "The verdict, and the join's honest silence: the gate never says WHICH method carried it — on Wednesday it was cash, on Thursday the card, and finding that out took the two checks, not the join. Generous, but not informative: the belt's trade, knowingly made.",
      ],
    },
    {
      title: "Worked example 2 — The calendar rule, rescued twice in one week",
      setup: "The sign: 'we open late on weekends OR market days.' The week holds a Tuesday market day, a Saturday that is also a market day, and a plain Wednesday. Value the rule each day; then a neighbour asks why the shop ever closes at all if any day might qualify — answer with the join.",
      steps: [
        "The join stripped: weekend ∨ market-day — an any-one calendar, with width 3 of 4 (only a day that is neither weekend nor market day fails).",
        "Tuesday market day: weekend FALSE, market-day TRUE → one true is decisive → TRUE — the market day rescued the late opening.",
        "Saturday market day: weekend TRUE, market-day TRUE → both-true — and the join still says TRUE: both is allowed. This is the case that settles Chapter 1's standing question: inclusive OR includes the both-true case among its truths — the shop opens late once, however twice-qualified the day is.",
        "Wednesday: weekend FALSE, market-day FALSE → both-false, the only refusal → normal hours. The neighbour's answer: the join is TRUE only when the day is ON THE LIST — 'any day might qualify' confuses generous with bottomless; the both-false bottom line is exactly the discipline. Two rescues and one refusal: the any-one calendar, walked on a real week.",
      ],
    },
    {
      title: "Worked example 3 — OR's width, measured against AND's (the chapter's capstone)",
      setup: "Two guards from the stall, width to be measured on the four-case walk: S = 'crate AND till' (the strict opening rule); G = 'cash OR card' (the generous payment gate). In how many cases is each true? Where do they disagree, and what is the pair worth together?",
      steps: [
        "S (AND): true only at (T,T) — width 1 of 4. G (OR): true at (T,T), (T,F), (F,T) — width 3 of 4. The measurements are mirror numbers: 1 and 3, the belt's two moods priced.",
        "The disagreement: the middle two cases. At (T,F) — one side up, one side down — S refuses and G accepts; at (F,T) the same, mirrored. The agreement: both say TRUE at the top (everything working) and both say FALSE at the bottom (nothing working).",
        "The pair's worth: together they cover every promise a rule can make — joint demands (S: both, or nothing) and alternative paths (G: any one, or nothing). Every guard ever written chooses one of these two widths (or combines them — Chapter 5's subject).",
        "The verdict: the market's two doors — one with two locks, one with two handles — and the learner now holds both keys: write the join that matches the promise, walk the four cases, measure the width. The belt's first pair is complete; the flip is next.",
      ],
    },
  ],

};
