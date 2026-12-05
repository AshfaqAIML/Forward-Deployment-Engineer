// Course 4 (lg) — Module 1 Chapter 2 content, part C: Lesson 3
// (the open sentences: holes and fills) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The open sentences: holes, fills, and the bridge",
      paras: [
        "The discipline is owned; this lesson meets the edge case that becomes the bridge: the OPEN SENTENCE — a statement-shape with a hole ('the crate holds x rolls'). The hole and its fill ('x = 24' closes it into a statement), the open sentence's honest status (neither true nor false YET — and why that is not a wobble), and the bridge to Course 3's letters and Module 2's variables.",
      ],
      concepts: [
        {
          term: "The open sentence — a statement-shape with a hole",
          what: "An OPEN SENTENCE is a sentence that LOOKS like a statement but carries a hole — an unnamed quantity wearing a letter: 'the crate holds x rolls', 'the queue is longer than n', 'x is greater than 3'. Its status, stated honestly: it is NEITHER true nor false — not because it wobbles, but because its claim is INCOMPLETE (which crate? how long?): the hole must be filled before a claim exists. The open sentence's test: the check-test cannot run ('check the crate's rolls' — which value of x?), so the sentence waits — formally, politely, named.",
          why: "Because the open sentence is the honest edge of the definition — and naming it prevents both mis-sorts: calling it a statement (it has no value: 'x > 3' is true for 4 and false for 2 — WHICH?) and calling it a wobble (it is not vague — it is INCOMPLETE: a precise claim waiting for its subject). The named edge case also completes the sorting floor's taxonomy: every sentence is now a statement, an open sentence, or one of the four refused types — nothing left unclassified.",
          where: "Every rule's template ('if the crate holds x rolls...'); every form's blank field; Course 3's expressions (the hole, algebraically).",
          connects: "The statement (the open sentence's destination); the fill (next concept: the closing); Course 3's variables (the hole's ancestry).",
          how: "Meet three open sentences, holes pointed: 'the crate holds x rolls' (x: the roll-count); 'the queue is longer than n' (n: the threshold); 'x is greater than 3' (x: the compared number). Each tested — no value, no claim YET: the wait, named.",
        },
        {
          term: "The fill — closing the hole into a statement",
          what: "A FILL is the value substituted into an open sentence's hole: 'x = 24' turns 'the crate holds x rolls' into 'the crate holds 24 rolls' — a statement now, checkable, one value (TRUE, the crate said). The fill's craft: fill from the WORLD (the counted rolls), name the fill ('x = 24 — counted'), and re-run the check-test on the closed sentence (it passes). The fills' variety: one open sentence, many fills ('x = 24' → TRUE; 'x = 30' → FALSE — different closed statements, different values). The open sentence is therefore a FAMILY of statements — one per fill — and the fill chooses the member.",
          why: "Because the fill is the moment logic and Course 3 shake hands: the hole (x) is the letter's ghost, and closing it is substitution (Chapter 3's craft, wearing truth values). The family-view also previews Module 4's quantifiers precisely: 'for EVERY fill, the sentence is true' (the universal) and 'for SOME fill, it is true' (the existential) — the two ways to close a whole family into one claim. The fill is small; the road it opens runs to the quantifiers.",
          where: "Every form filled in; every rule instantiated ('x = 24' runs the template); Module 4's quantifiers (the family, closed wholesale).",
          connects: "The open sentence (the family); the substitution craft (Course 3, inherited); Module 4's quantifiers (the family, quantified).",
          how: "Fill three holes from the world: x = 24 (counted: 'the crate holds 24 rolls' — TRUE); n = 5 (the stall's threshold: 'the queue is longer than 5' — TRUE, eleven counted); x = 2 ('x is greater than 3' — FALSE). Three closures, three statements, three values — the family, sampled.",
        },
        {
          term: "Not a wobble — why the wait is honest",
          what: "The open sentence's status must be kept distinct from the sorting floor's refusals: it is not an OPINION (no taste involved), not a WOBBLE ('sort of' — no threshold), and not a QUESTION (it claims, once filled). Its honesty: the incompleteness is PRECISE — the hole is exactly one value wide, and the claim's shape is fixed. 'x is greater than 3' does not dither about what it means; it dithers about WHICH NUMBER — and the fill settles that instantly. The wait is structural (the claim needs a subject), not mushy (the claim needs meaning).",
          why: "Because the distinction protects the definition's sharpness: the beginner who lumps open sentences with wobbles ('both aren't true or false') loses the machinery's edge — the open sentence CLOSES (fill it and compute), the wobble never does. The distinction also trains the professional eye: forms, templates and rules-of-thumb are open sentences by design (waiting for data) — their honesty is their utility. The wait is a feature; the mush is a bug.",
          where: "Every template and form (the wait, by design); the data world's null-fields (the hole, waiting); Module 4's quantifiers (the wait, resolved wholesale).",
          connects: "The wobble (the contrast-case); the fill (the wait's end); the working world's templates (the honesty, useful).",
          how: "Contrast three 'not true or false' sentences: 'x is greater than 3' (open: precise hole, closes on fill); 'the queue is sort of long' (wobble: no threshold, never closes); 'how long is the queue?' (question: asks, does not claim). Three non-values, three different reasons — only one of them closes. The taxonomy's sharpness, felt.",
        },
        {
          term: "The bridge — Course 3's letters, truth-dressed",
          what: "The chapter's close: the open sentence is the BRIDGE between the courses. Course 3's variables (c, b, n — the walkers) were holes in EXPRESSIONS (24c — compute when filled); the open sentence's holes are the same letters in CLAIMS ('x is greater than 3' — evaluate when filled). The bridge's two-way traffic: algebra's fills (c = 5) produce claims the logic can check ('the queue passed 5' — TRUE, eleven counted); logic's claims constrain algebra's fills ('x must exceed 3' — Module 4's business). The unified picture: the letters walk through BOTH courses — computing in one, claiming in the other — and the learner now holds both hands of the craft.",
          why: "Because the bridge makes the whole School-A sequence ONE craft rather than subjects: the letter was always the hole — Course 3 computed with fills, Course 4 judges the claims the fills close. The unified picture also prepares the later modules exactly: Module 4's quantifiers quantify the FAMILY (all fills? some fills?); the sets of Module 5 collect the FILLS that make a sentence true (the solution-set, in embryo); the proofs argue about whole families. The learner who sees the bridge sees the curriculum's spine.",
          where: "The two courses' shared letters; every rule-template instantiated; the later modules (the family, quantified and collected).",
          connects: "Course 3's variables (the hole's ancestry); the fill (the closure); Module 4's quantifiers and Module 5's sets (the bridge's destinations).",
          how: "Walk the bridge both ways: algebra → logic ('c = 5, so 24c = 120 — the claim \"120 rolls\" is TRUE, the crate says'); logic → algebra ('the claim \"x > 3\" is TRUE — so the fill came from {4, 5, 6...}': the values that work, collected). One letter, two crafts, one hole: the bridge, crossed.",
        },
      ],
      figure: {
        file: "lg_m1_ch2_fig3_open.png",
        caption: "Figure 1.4 — The open sentences: the hole ('the crate holds x rolls' — a statement-shape waiting); the fill ('x = 24' closes it: a statement now, TRUE by the crate); the family-view (one open sentence, many fills — 'x = 24' TRUE, 'x = 30' FALSE); the not-a-wobble contrast (open closes · wobble never · question asks); and the bridge (Course 3's letters, truth-dressed — algebra fills, logic judges).",
        reading: [
          "Reading the picture: the left panel is the hole — the open sentence drawn with its letter-slot empty ('the crate holds [x] rolls'), the wait named ('neither true nor false — yet: the claim is incomplete, not mushy').",
          "Read the centre panel as the fill: the slot closed ('x = 24 — counted'), the closed sentence checked ('the crate holds 24 rolls' — TRUE ✓), and the family-view beside ('x = 24: TRUE · x = 30: FALSE · x = 2 for \"x > 3\": FALSE — one open sentence, a family of statements').",
          "Use the right panel as the contrast and the bridge: three non-value sentences compared (the open sentence: closes on fill; the wobble: never closes; the question: never claims) and the two-way bridge drawn (Course 3's 'c = 5' computing a claim → logic checks it TRUE; logic's TRUE claim 'x > 3' → algebra collects the working fills).",
        ],
      },
      exercise: {
        title: "Exercise — The holes, the fills, the bridge",
        task: "Part one: meet three open sentences from your world ('my commute is m minutes'; 'the bill is b pounds'; 'x is greater than 5') — point at each hole. Part two: fill each from your records — close, check-test, value. Part three: run the not-a-wobble contrast on your three plus one wobble — which closes, which never? Part four: walk the bridge once, both directions.",
        hint: "Part two: m = 22 (the log: 'my commute is 22 minutes' — TRUE); b = 12.50 (the receipt: TRUE); x = 7 ('x is greater than 5' — TRUE). Part three: all three open sentences close on fills; the wobble ('the bill is sort of steep') never. Part four: algebra → logic ('b = 12.50, so \"the bill is 12.50\" is TRUE — the receipt says'); logic → algebra ('\"x is greater than 5\" is TRUE — so x came from {6, 7, 8...}').",
        solution: [
          "The holes: 'my commute is m minutes' (m: the minute-count); 'the bill is b pounds' (b: the amount); 'x is greater than 5' (x: the compared number) — three statement-shapes, three precise holes, all waiting.",
          "The fills: m = 22 (the commute-log) → 'my commute is 22 minutes' — check-test passes, TRUE. b = 12.50 (the receipt) → 'the bill is 12.50 pounds' — TRUE. x = 7 (my choice, from the working fills) → '7 is greater than 5' — TRUE. Three closures, three statements, three values: the family, sampled.",
          "The contrast: my three open sentences all CLOSE (each hole exactly one value wide; each fill instant). The wobble — 'the bill is sort of steep' — NEVER closes: no threshold, no fill possible; it is mush, not structure. And the question — 'how steep is the bill?' — never claims at all. Three non-values, three reasons, one that closes: the taxonomy's sharpness, felt.",
          "The bridge: algebra → logic — 'b = 12.50' computed the amount, and the claim 'the bill is 12.50' stands TRUE on the receipt: the fill, judged. Logic → algebra — the claim 'x is greater than 5' is TRUE, so the fill was drawn from {6, 7, 8, ...}: the values that WORK, collected (Module 5's solution-sets, in embryo). One letter, two crafts: the bridge, crossed both ways.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The market's week, sorted",
      setup: "The stall's Tuesday: seven sentences (the slip's 'crate arrived 8:14'; Ben's 'how many crates?'; Amara's 'open the till'; the boast 'the buns are the best'; the Tuesday 'what a queue!'; the cushioned 'I think the queue passed five'; the wobble 'the queue is sort of long'). Sort all seven with the check-test.",
      steps: [
        "'Crate arrived 8:14' — check-test YES (the slip): statement, TRUE (the record). 'How many crates?' — NO: asking (it requests the answer the slip holds).",
        "'Open the till' — NO: directing. 'The buns are the best' — NO: taste. 'What a queue!' — NO: feeling. Three dignified refusals.",
        "'I think the queue passed five' — strip the jacket → 'the queue passed five' — checkable (count it): statement, TRUE (eleven at eight). 'The queue is sort of long' — NO: wobble (no threshold, no check, no value).",
        "The verdict: seven sentences — three statements (one cushioned, unmasked), four refusals (asking, directing, taste, feeling) plus the wobble: the floor's full taxonomy, run on one morning.",
      ],
    },
    {
      title: "Worked example 2 — The three-way discipline, tested on the tricky cases",
      setup: "Three tricky sentences: the unknown-but-settled ('the exact number of beans in the jar'), the broken claim ('the till is open AND the till is not open'), the wobble ('the queue is sort of long'). Judge each with the definition.",
      steps: [
        "The unknown-but-settled: 'the exact number of beans' — checkable in principle (count them), settled in fact (the number exists since filling): a STATEMENT, value currently undiscovered. The definition accepts: ignorance is no bar.",
        "The broken claim: 'the till is open AND the till is not open' — it CLAIMS (so it is not an opinion), but the claim contradicts itself: not two values at once — Module 2's conjunction computes it FALSE. The discipline holds: exactly one value — here, FALSE.",
        "The wobble: 'the queue is sort of long' — no threshold ('sort of' = which number?), no check: not a statement, NO value — and crucially not a THIRD value: it is outside, on the sorting floor.",
        "The verdict: the three-way discipline survives all three tests — the healthy, the broken (FALSE), and the refused. Two-valued by design: the design's edges are as sharp as its centre.",
      ],
    },
    {
      title: "Worked example 3 — The app-bug closed (the bridge, crossed)",
      setup: "Dee's draft rule broke on 'if the crate holds x rolls, show x on the card' — 'x is not defined'. Fill the hole properly, close the sentence, run the rule — and state what the bug taught.",
      steps: [
        "The diagnosis: 'the crate holds x rolls' is an OPEN SENTENCE — the hole (x) must be filled before the rule can run: the console was right to refuse.",
        "The fill: x = 24 (the crate counted — 24 rolls). The closed sentence: 'the crate holds 24 rolls' — a statement now: check-test passes, TRUE (the count).",
        "The rule, closed and run: 'if the crate holds 24 rolls, show 24 on the card' — the condition TRUE, the action fires: the card shows 24.",
        "The lesson: the bug taught the bridge — Course 3's letters fill Course 4's claims; a rule with a hole is a template, and templates RUN only when filled. The letter walks through both courses: computing in one, claiming in the other.",
      ],
    },
  ],

};
