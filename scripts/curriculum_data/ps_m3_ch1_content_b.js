// Course 5 (ps) — Module 3 Chapter 1 content, part B: Lesson 2
// (the rule sentence, the honest test, false patterns) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The rule sentence and the honest test: predict, then check",
      paras: [
        "Finding a repeating shape is the easy half; this lesson makes it honest. The rule sentence says what the next case will be before anyone looks, the honest test checks the prediction, and the false pattern catches the greedy eye that calls a coincidence a rule.",
      ],
      concepts: [
        {
          term: "The rule sentence — say the next case before you look",
          what: "THE RULE SENTENCE is a pattern compressed into one line that PREDICTS: 'every crate adds 24 rolls, so five crates hold 120'; 'every row adds 4 bottles, so five rows hold 20'; 'the tiles swap turns, so the seventh tile is dark.' A rule sentence has three working parts: what repeats (the core), what it does each time (the step), and what it says will happen next (the prediction). If the sentence cannot predict, it is not a rule — it is a description, and descriptions do not carry the deck.",
          why: "Because the difference between 'I noticed' and 'I know' is prediction. A description looks backwards — 'the strip went 6, 12, 18' — and costs nothing; a rule looks forwards — 'so the next strip is 24' — and can be WRONG, which is exactly why it is worth having. Module 2's Chapter 7 built this on purpose: try small cases, say the rule, climb one more to check. This lesson keeps the ladder and adds the paperwork: the rule is not a rule until it is a sentence that has survived its test.",
          where: "The centre of every pattern card; the rules line of the problem-book page; any moment a solver says 'so the next one is...' and bets work on it.",
          connects: "The honest test (next concept: the sentence's trial); the three finds (the sentence's raw material); Chapter 7 (relationship rules, the sentence's grown-up form).",
          how: "Compress the crate stair into its sentence: 'the stair holds 24 rolls per crate, and each landing adds one crate — so the fifth crate lands the stair at 120 rolls.' Then say the same sentence about tomorrow BEFORE counting: 'if Saturday stock is the same, five crates again.' The sentence now predicts, and tomorrow is its test.",
        },
        {
          term: "The honest test — predict the next case, then check",
          what: "THE HONEST TEST is the rule sentence's trial, and it is always the same two moves: PREDICT the next case from the rule, then CHECK the prediction against the real thing. The stair said the fourth crate lands at 96 — count it: 72 + 24 = 96, and the pallet agrees. The tiles said the seventh is dark — walk to the door: dark. The strip said the fourth pack stands at 24 — 18 + 6 = 24, and the shelf agrees. One prediction that passes is worth ten confirmations backwards, because backwards looking can only repeat what was already seen; the test reaches where the rule has not been.",
          why: "Because Module 1's discipline applies to rules exactly as it applied to facts and to plans: an unchecked rule is a guess wearing good clothes. And because the test is cheap — one case, one check — while an untested rule is expensive exactly when it matters: the Saturday order built on a rule that died on Thursday. The honest test is also the module's kindest teacher: a rule that fails its test has TAUGHT you where its boundary runs, and a boundary is a find, not a defeat.",
          where: "Every time a rule sentence is written, at the stall or in the book; the third line of every pattern card; the moment before any order, plan or promise is built on a pattern.",
          connects: "Module 2 Chapter 7's honest test (same two moves, now owned as the pattern's law); false patterns (next concept: the ones that fail); the boundary (a failed test often finds one).",
          how: "Run the test on the pack strip's next case: PREDICT from the rule — 'four packs stand at 24 bottles' — then CHECK on the shelf: count the fourth strip's bottles, 18 + 6 = 24. Prediction, check, pass: the rule is now yours. Then run it once where it can fail — the FIFTH row of the juice shelf — and note what the boundary says when the shelf's rail stops the pattern at five.",
        },
        {
          term: "The false pattern — twice is a coincidence, three is a claim",
          what: "THE FALSE PATTERN is a repeating that looks like a rule and is not one: two market stalls both open at seven (a coincidence); the takings go up two Saturdays in a row (a trend, not a law); a list reads 2, 4 and the greedy eye says 'doubling — next is 8!' when the third number turns out to be 6, a +2 stair in a doubling costume. The false pattern's tell: the rule was read from TOO FEW cases. The working rule: TWICE IS A COINCIDENCE, THREE IS A CLAIM — and a claim must still pass the honest test before it earns a card.",
          why: "Because the eye is a pattern-hungry instrument — it finds faces in clouds and rules in noise — and the market supplies enough noise to feed it forever. The beginner who calls every coincidence a pattern stops being believed; the solver who tests every claim before spending it builds the only reputation that matters: their rules hold. Dee's version for dashboards: 'two points draw a line, three points test it, and the alert threshold is where the test ran.'",
          where: "Everywhere enthusiasm meets data: takings, weather, customer counts, 'the machine never fails on Fridays'; the exact habitat of the false pattern is a small sample wearing a confident face.",
          connects: "The honest test (the claim's trial); the boundary (where true patterns end and false ones are exposed); trend versus pattern (next concept: the distinction the takings teach).",
          how: "Catch a false pattern in the act: Tuesday's takings beat Monday's, Wednesday's beat Tuesday's — claim it? 'Takings grow every day' — then run the honest test: PREDICT Thursday beats Wednesday, CHECK the till... Thursday dipped, because Thursday is market-half-day. The claim dies at its first test; two rises were a coincidence wearing a rule's coat; the calendar was the boundary nobody read.",
        },
        {
          term: "Pattern versus trend — the takings lesson",
          what: "A PATTERN carries a rule that must repeat — the fifth crate is 120 rolls, guaranteed by what a crate IS. A TREND is a direction in data without a guarantee — takings climbing three Saturdays running says the market is warming, and says nothing binding about the fourth. The test question: 'COULD the next case break it for a REASON inside the structure?' If the reason lives in the structure (crates hold 24; tiles alternate), it is a pattern; if the reason lives in the world (weather, holidays, mood), it is a trend — useful, watchable, and never load-bearing on its own.",
          why: "Because mixing the two is the most expensive habit in the market. Amara can PROMISE a picnic order 120 rolls from five crates — the crate rule holds by definition. She cannot promise next Saturday's takings beat this Saturday's — the trend has no rule behind it, only history. Module 5 will return to this honesty from the checking side; here the pattern deck simply refuses to carry trends, and every card's rule must name the structural reason it repeats.",
          where: "Every forecast the market runs: stock (pattern-backed), takings (trend-watched), staffing (trend plus calendar). The problem book's rules line carries patterns; the margin notes may carry trends, labelled.",
          connects: "The false pattern (a trend promoted by mistake); Module 5 (checking, where trends meet their audit); Chapter 7 (relationships — patterns between two moving quantities).",
          how: "Sort the week honestly: 'rolls per crate, 24' — PATTERN (the crate is the reason); 'takings up three Saturdays' — TREND (the weather is the reason, and weather signs nothing); 'the shelf rows hold 4' — PATTERN (the rail is the reason). Three lines, sorted in a minute, and the only ones allowed on the rules line are the ones with a structural reason attached.",
        },
      ],
      figure: {
        file: "ps_m3_ch1_fig2_test.png",
        caption: "Figure 3.2 — The honest test and the false pattern: the rule sentence predicting the crate stair's fifth landing (72 + 24 = 96, 96 + 24 = 120) with the prediction box checked against the counted pallet; the false-pattern panel — Tuesday 118, Wednesday 127, claim 'growing daily', the honest test's Thursday 122 failing the claim — twice is a coincidence, three is a claim; and the pattern-versus-trend strip: 'crates hold 24 — pattern' beside 'takings climbed three Saturdays — trend, watch, do not promise'.",
        reading: [
          "Reading the picture: the left panel is the honest test as two arrows — PREDICT drawn forwards from the rule sentence, CHECK drawn down onto the real stair, the two meeting at a green stamp that says PASS.",
          "Read the middle panel as the false pattern's funeral: three day-bars (118, 127, 122), the greedy claim riding the first two, the fourth bar breaking it — with the rule-of-thumb printed underneath: twice is a coincidence, three is a claim, a claim is not a card.",
          "Use the right panel as the sorter: pattern and trend side by side, each with its reason named (crate = reason, weather = no reason), because the structural reason is what the rules line demands before a repeating anything earns its place.",
        ],
      },
      exercise: {
        title: "Exercise — Sentence, test, and the claims that die",
        task: "Part one: write the rule sentence for each, with its prediction: (a) the bun tray stair 12, 24, 36 — what is the fourth tray's total? (b) the juice shelf rows 4, 8, 12 — what does the fifth row hold? (c) the pack strip 6, 12, 18 — where does the fifth pack stand? Part two: run the honest test on this claim: 'the morning rush customers arrive 10, 12, 14 — so tomorrow 16'; what must be checked before the claim earns belief? Part three: sort three findings into pattern or trend, with the reason named: (a) each juice pack holds 6 bottles; (b) takings have risen three Saturdays in a row; (c) the market bell rings at 7 sharp every trading day.",
        hint: "Part one: (a) each tray adds 12 — 36 + 12 = 48; (b) each row adds 4 — 12 + 4 = 16, 16 + 4 = 20 for the fifth; (c) each pack adds 6 — 18 + 6 = 24, 24 + 6 = 30. Part two: how many cases does the claim rest on, and is the step the same between each pair? Part three: ask 'could the next case break it for a reason INSIDE the structure?'",
        solution: [
          "The three sentences, each with its prediction: (a) 'every tray adds 12 buns, so the fourth tray lands the stack at 48 — 36 + 12 = 48.' (b) 'every row adds 4 bottles, so the fifth row holds 20 — 16 + 4 = 20, the same ladder Module 2 climbed.' (c) 'every pack adds 6 bottles, so the fifth pack stands at 30 — 24 + 6 = 30.' Each sentence names the core, the step, and the next case before looking.",
          "The honest test on the rush claim: the claim's own numbers step 10, 12, 14 — +2 each time, which is a start; but three cases is a claim, not a card, and the prediction (16 tomorrow) must be CHECKED against tomorrow's real count before anything is built on it — a rush can break for reasons outside the structure (rain, a school trip, a rival stall). Predict, then check; until the check runs, the sentence stays labelled 'claim'.",
          "Sorted, with reasons: (a) PATTERN — the pack rule repeats by what a pack IS (bottled in sixes; 6 × 5 = 30, every time); (b) TREND — the rise has history, not structure, and weather or holidays can break it without breaking any rule; (c) PATTERN — the bell is a structure the market itself winds: it rings at 7 by design, not by luck. Patterns may be promised; trends may only be watched — the sorter every rules line runs.",
        ],
      },
    },
  ],

  terminology: [
    ["Pattern", "A structure that repeats under a rule — the repetition alone is not enough; the rule is the pattern's second half."],
    ["Rule", "The sentence that says what the pattern's next case will be, said before anyone looks."],
    ["Rule sentence", "The rule written in one line with three parts: what repeats (core), what it does each time (step), and what happens next (prediction)."],
    ["Honest test", "The two-move trial every rule must pass: predict the next case, then check the prediction against the real thing."],
    ["Pattern question", "The hunt's opening question, asked of any structure: what stays the same, and what changes?"],
    ["Core", "The first find: what repeats — the 24-roll crate, the 6-bottle pack, the two tile colours."],
    ["Step", "The second find: how the structure changes each time it repeats — one more crate, +6 bottles, the turn swaps."],
    ["Boundary", "The third find: where the repeating stops — the five-crate pallet, the five-row shelf, the market door."],
    ["Design pattern", "A pattern wearing its picture costume: tiles, bunting, stack shapes — the same repeats under a rule, drawn instead of counted."],
    ["Number pattern", "A pattern wearing its counting costume: 24, 48, 72 — a rule that repeats in amounts, testable with arithmetic."],
    ["False pattern", "A repeating that looks like a rule and is not: read from too few cases, it dies at its first honest test."],
    ["Coincidence", "A repeating with no rule behind it; two matching cases is the coincidence's home ground."],
    ["Trend", "A direction in data without a structural reason — watchable, useful, never load-bearing on its own."],
    ["Prediction", "The part of a rule sentence that reaches where the rule has not been yet — the part that can fail, and so the part worth having."],
    ["Pattern card", "The deck's unit: a pattern's name, small-case picture, rule sentence, honest test, and market use, on one card."],
    ["Pattern deck", "This module's running artefact: seven cards, one per chapter, recited whole at Chapter 7's end."],
    ["Rules line (upgraded)", "The problem-book page's rules line, grown to carry named rules: pattern, three finds, test — beside the old constraints."],
  ],

};
