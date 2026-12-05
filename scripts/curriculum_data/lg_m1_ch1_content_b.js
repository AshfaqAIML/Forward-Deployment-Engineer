// Course 4 (lg) — Module 1 Chapter 1 content, part B: Lesson 2
// (why the stall needs logic: rules, arguments, validity) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Why the stall needs logic: rules, arguments, validity",
      paras: [
        "The door is open; this lesson shows the need. The RULE inside StallLine (if... then...), the ARGUMENT on the slate (premises feeding a conclusion), and the craft's point: VALID reasoning — conclusions that follow, checked step by step — against opinion and guess.",
      ],
      concepts: [
        {
          term: "The rule inside the app — IF this AND that, THEN orders",
          what: "StallLine's grey rule reads: 'if the morning crate has arrived AND the till is open, THEN orders are accepted.' Its anatomy, named: the CONDITIONS (the crate has arrived; the till is open — two statements), the JOIN (AND — both must hold), and the ACTION (orders accepted — what fires when the join is true). The rule is logic in working clothes: conditions made of statements, joined by a connective, deciding an outcome. The market runs on dozens ('if the queue is longer than five AND the awning is up, call the runner'; 'if the buns are sold out, show sold out on the card').",
          why: "Because the rule is the beginner's first bridge from sentences to REASONING: a rule is a promise about what follows from what — and the promise can be checked (feed the conditions, watch the outcome). Every app the learner will ever use is such rules, stacked; every procedure in the working world is such rules, written. And the rule previews the course's spine: Module 2 works the joins (AND, OR, NOT), Module 3 makes them exact (truth tables), Module 4 formalises the IF...THEN (the conditional).",
          where: "Every app's conditions and actions; the market's opening decision and stock rules; every procedure's 'if... then...'.",
          connects: "The statements (the conditions' material); Module 2's AND (the join); Module 4's conditionals (the IF...THEN, formalised).",
          how: "Read StallLine's rule aloud, anatomy named: conditions ('the crate has arrived', 'the till is open'), join (AND — both must hold), action ('orders accepted'). Then trace one morning: crate TRUE, till TRUE → the join TRUE → orders accepted. The rule, run.",
        },
        {
          term: "The argument — premises feeding a conclusion",
          what: "An ARGUMENT is a set of statements (the PREMISES) offered in support of another statement (the CONCLUSION). Amara's slate carries the market's classic: 'The buns sold out by noon on Tuesday. (premise 1) Tuesday draws the market queue. (premise 2) So bake more for Tuesday. (conclusion)'. The argument's shape is the arrow: premises → conclusion. The parts' test: the premises are offered as TRUE (each is a statement — check-able); the conclusion is claimed FROM them (the word 'so' is the argument's hinge). Arguments are everywhere once named: the price-card promise, the stock order, the runner's call.",
          why: "Because naming the argument converts vague 'reasoning' into parts that can be CHECKED: is each premise true? does the conclusion follow? The two questions are the course's whole business (Chapter 2: the premises; Module 4: the following; the proof-modules: the earning). The beginner who can label premises and conclusion has taken the first step from having opinions to MAKING cases — and the stall's slate proves the craft was always there, waiting for its name.",
          where: "Every stock order and price-card promise; the working world's cases and recommendations; every proof (the argument, perfected).",
          connects: "The statements (the premises' material); validity (next concept: the following); the proof-modules (the argument, perfected).",
          how: "Dissect the slate's argument, parts labelled: premise 1 ('sold out by noon Tuesday' — a statement, checkable against the tray), premise 2 ('Tuesday draws the queue' — a statement, checkable against the season's counts), conclusion ('bake more for Tuesday' — claimed FROM them, the 'so' hinging it). The arrow, drawn.",
        },
        {
          term: "Valid and invalid — the conclusion must follow",
          what: "An argument is VALID when the conclusion FOLLOWS from the premises — if the premises are true, the conclusion cannot be false. The slate's argument is valid (sold out + Tuesday draws the queue → bake more: the conclusion is the natural, honest next step). An INVALID argument has a gap: the conclusion does not follow, even if the premises are true. The classic invalid shape: 'The queue came on Tuesday. The awning was up on Tuesday. So the awning BRINGS the queue.' — true premises, a leap between them (the awning may be up every day; Tuesday may bring the queue itself). Validity is about the STEPS, not the beliefs: an invalid argument can contain only true sentences and still be bad reasoning.",
          why: "Because validity is the craft's quality-control — the difference between reasoning and rationalising: the beginner's eye asks 'do I believe the conclusion?' (the wrong question — conclusions can be true for bad reasons); the trained eye asks 'DO the premises make the conclusion unavoidable?' (the right one). The invalid example also teaches the honest catch: true premises + a leap = a guess wearing an argument's clothes — and Course 4 exists so the learner can find every such gap, first on the stall, later in proofs.",
          where: "Every case made at work; every recommendation; the news and advertising the learner reads daily.",
          connects: "The argument (the parts); the course's checking-habit (the steps, run); Module 4's conditionals (the following, formalised); the proof-modules (validity, perfected).",
          how: "Test two arguments, the right question asked: the slate's (premises true, conclusion follows — VALID) and the awning-leap ('awning up' + 'queue came' → 'awning brings queue': premises true, conclusion NOT forced — INVALID: the awning is up daily; Tuesday itself draws the queue). The question said aloud: 'do the premises make it unavoidable?'",
        },
        {
          term: "The checking habit — reasoning run like a column",
          what: "The chapter's working habit, Course 2's discipline carried into reasoning: arguments are CHECKED like sums. The check, in three beats: (1) THE PREMISES — is each one a statement (checkable) and actually true here? (2) THE FOLLOWING — does the conclusion follow, or is there a leap? (3) THE ALTERNATIVES — could the conclusion be false while the premises hold? (the leap-finder). The habit's promise: bad reasoning becomes FINDABLE — the way a wrong carry was findable in Course 2's columns. The market's slate passes the check; the awning-leap fails beat 3 (the alternatives exist) — and finding the failure is the craft working, not failing.",
          why: "Because the checking habit is what makes logic a SKILL rather than a vibe: the learner who runs the three beats on their own reasoning finds their own gaps before the world does — and the habit transfers whole to the proof-modules (where every step is checked, none skipped). The Course 2 echo is deliberate: the learner already knows how to check work honestly (estimate, compute, compare); logic only changes what is checked (the following, not the carrying).",
          where: "Every argument the learner makes or hears; the course's every module; the working world's reviews and sign-offs.",
          connects: "Course 2's three beats (the checking instinct); validity (the checked property); the proof-modules (the habit, formalised).",
          how: "Run the three beats on the awning-leap, failures named: premises — both true ✓; following — the conclusion does not follow from those two alone ✗; alternatives — the awning is up every day, and Tuesday may bring the queue itself ✗. Two beats fail: the argument is invalid, and now it is FINDABLE — the habit, working.",
        },
      ],
      figure: {
        file: "lg_m1_ch1_fig2_rule.png",
        caption: "Figure 1.2 — Why the stall needs logic: StallLine's rule with its anatomy named (conditions: 'the crate has arrived', 'the till is open'; the join: AND; the action: orders accepted); the slate's argument dissected (premises 1-2, conclusion, the 'so' hinge); the valid and the invalid (the awning-leap: true premises, a gap between); and the checking habit's three beats (premises · following · alternatives).",
        reading: [
          "Reading the picture: the left panel is the rule — StallLine's grey rule drawn with its anatomy labelled (CONDITIONS → JOIN → ACTION) and one morning traced (crate TRUE, till TRUE → join TRUE → orders accepted).",
          "Read the centre panel as the slate: Amara's stock argument with its parts labelled (premise 1, premise 2, conclusion — the 'so' circled as the hinge), and the arrow drawn beneath (premises → conclusion).",
          "Use the right panel as the test: the valid argument ticked (the conclusion follows) beside the awning-leap crossed ('the awning BRINGS the queue' — true premises, a leap: the awning is up daily, Tuesday draws the queue itself), and the three beats printed beneath (premises · following · alternatives) with the leap's failures flagged.",
        ],
      },
      exercise: {
        title: "Exercise — Rule, argument, validity",
        task: "Part one: write one rule from your own day in StallLine's shape (conditions, join, action) and trace one case through it. Part two: dissect one argument from your week — premises labelled, conclusion found, the hinge-word circled. Part three: run the three beats on it — and on one deliberately-invalid argument you construct.",
        hint: "Part one: e.g., 'if the kettle is on AND the mug is clean, tea is possible' — kettle TRUE, mug TRUE → tea possible. Part two: e.g., 'the parcel came Tuesday. The neighbour signed. So the neighbour has my parcel.' Part three: the beats on yours; then the invalid one ('the neighbour signed Tuesday. The neighbour likes biscuits. So the neighbour took a biscuit from my parcel' — a leap: signing ≠ opening).",
        solution: [
          "The rule (example): conditions — 'the kettle is on', 'the mug is clean'; join — AND (both must hold); action — 'tea is possible'. Trace: kettle TRUE, mug TRUE → join TRUE → action fires. The app's shape, run on my kitchen.",
          "The argument (example): premise 1 — 'the parcel came Tuesday' (statement: the doorstep says); premise 2 — 'the neighbour signed' (statement: the slip says); conclusion — 'the neighbour has my parcel' (claimed FROM them; 'so' hinges). Both premises are statements; the conclusion follows honestly — a valid little argument.",
          "The beats: on mine — premises true ✓, following ✓ (signed for = has it), alternatives ✗ none that break it: VALID. On the constructed one — premises true ✓ (signed; likes biscuits), following ✗ (signing ≠ opening), alternatives ✓ exist (the neighbour may never have opened it): INVALID — and the failure is findable at beat 3. The habit, working.",
        ],
      },
    },
  ],

  terminology: [
    ["Logic", "The craft of clear reasoning: statements made, joined honestly, conclusions that follow — checkable step by step."],
    ["Statement", "A sentence that is definitely TRUE or definitely FALSE — checkable, never both, never neither. Logic's unit of material."],
    ["Opinion", "A sentence of taste ('the buns are the best') — no check settles it: a sentence, but not a statement."],
    ["Truth value", "The value a statement takes HERE: TRUE or FALSE — decided by the world, reported by the dashboard."],
    ["StallLine", "The market's online ordering app (Dee's build) — its dashboard speaks in TRUE and FALSE; its rules are logic wearing switches."],
    ["Dashboard", "The app's status line: OPEN: TRUE / OPEN: FALSE — two words, no opinions; it reports the world, it does not decide it."],
    ["Rule (if...then)", "A promise about what follows: conditions + join + action — 'if crate AND till, orders accepted'. The app's logic, working clothes."],
    ["Condition", "A statement a rule requires: 'the crate has arrived' — checkable, TRUE or FALSE here."],
    ["Argument", "Statements (premises) offered in support of a conclusion — the arrow: premises → conclusion."],
    ["Premise", "A statement offered as true in support of the conclusion — the argument's input."],
    ["Conclusion", "The statement claimed FROM the premises — the argument's output, hinged by 'so'."],
    ["Valid", "An argument whose conclusion follows: if the premises are true, the conclusion cannot be false. About the STEPS, not the beliefs."],
    ["Invalid (the leap)", "True premises with a gap between them and the conclusion — a guess wearing an argument's clothes."],
    ["Syllogism", "Aristotle's argument-shape: premises feeding a conclusion, checkable — logic's first named form (~350 BCE)."],
    ["Boole (1854)", "George Boole turned logic into algebra — TRUE and FALSE as values you compute with. Logic joins mathematics."],
    ["Shannon (1937)", "Claude Shannon showed Boole's algebra runs on switches — circuits computing TRUE and FALSE: every machine since."],
    ["The three beats (checking)", "Premises (statements? true?) · Following (does it follow?) · Alternatives (could the conclusion fail anyway?) — reasoning run like a column."],
  ],

};
