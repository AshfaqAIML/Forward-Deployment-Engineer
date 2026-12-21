// Course 5 (ps) — Module 6 Chapter 4 content, part B: Lesson 2 + terminology.
// Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Two anchors draw a line: building rules from witnesses",
      paras: [
        "This lesson builds rules the honest way. Where the step comes from when you have two witnessed settings and no spring tally; how the line between the anchors extends to the range's ends; why a rule must be tested on a case it never met; and where rules bend — the doubt that belongs on the page, not inside the answer.",
      ],
      concepts: [
        {
          term: "The anchor points — the settings the world witnessed",
          what: "An ANCHOR POINT is a setting of the variable where the page holds a real witness: for the festival model, s = 0 (the rained-off spring day — the world showed what zero streets sells: last year's base, 144) and s = 3 (the honest print run — expected, not yet witnessed, but anchored by the spring wave's own three streets). When a model must build a rule and has no per-unit tally, it builds from anchors: plot the two witnessed settings, and the simplest honest tie between them is the straight line — the constant step.",
          why: "Because most models start exactly this poor: not every input arrives as a neat '8 a street' — often all the world gives is two points ('at zero effort we sold 144; at last spring's three streets we sold 168'). The craft is knowing what those two points can honestly build: A LINE, with its rise and step — 168 − 144 = 24 over 3 streets, so 24 ÷ 3 = 8 — and nothing more. Two anchors draw a line; they do not draw a curve, and claiming more shape than the witnesses saw is the first crime of modelling.",
          where: "Every early model: two quarters of data, two pilot cities, two beta users — the world's evidence arrives in pairs long before it arrives in tables.",
          connects: "The constant step (Lesson 1 — what the line between anchors IS); the two-anchor rule (this lesson — rise over run, said in easy words); the honest range (Chapter 3 — the anchors must sit inside it).",
          how: "Build the street rule from anchors alone, no spring tally: ANCHOR 1 — s = 0, rolls = 144 (the rain witness). ANCHOR 2 — s = 3, rolls = 168 (the spring wave's own setting). The rise is 24 over 3 streets; the step is 8 a street; the rule is ROLLS = 144 + 8 × s. The spring tally and the anchors have now built the same rule by two roads — Module 5's independence habit, worn forward again.",
        },
        {
          term: "The line through them — extending to the range's ends",
          what: "Two anchors draw a line, and the line EXTENDS — carefully — to the range's ends: s = 6, beyond both anchors, answers 144 + 8 × 6 = 192 by the rule's own force. But the page knows the difference between INTERPOLATION (answering BETWEEN the anchors — s = 1, 2 — where the line is on home ground) and EXTRAPOLATION (answering BEYOND them — s = 4, 5, 6 — where the line is stretched past its witnesses). The festival page uses the far notches for its WALL, not for its promises: the honest answer lives between the anchors; the extrapolated notches draw fences.",
          why: "Because extrapolation is where fluent nonsense comes from: a line stretched far enough past its anchors will answer anything — 20 streets, 200 streets — with the same straight face it had at three. The page's discipline is to use extrapolated notches only where being wrong is SAFE: walls, floors, what-ifs at the budget's edge — never as the chosen point, and never beyond the range's defended ends.",
          where: "Every forecast's outer years; every dose-response curve pushed past its trial; every trend line dragged to the edge of the chart — the world's most confident answers live at the ends, where the witnesses do not.",
          connects: "The range (Chapter 3 — the ends are defended, and the wall is one of them); round toward the danger (Module 5 Chapter 4 — extrapolated fences round toward the danger, chosen points do not extrapolate); the boundary card (Chapter 7 — the extrapolation zone gets named there).",
          how: "Mark the page's honest zones: BETWEEN ANCHORS (s = 0 to 3): the chosen point may live here — 168. STRETCHED (s = 4 to 6): fences only — 176, 184, 192, the wall's neighbourhood. BEYOND THE RANGE (s = 7 or more): refusal. The rule answers all seven notches with the same arithmetic, but the page TRUSTS them differently — and says so in writing.",
        },
        {
          term: "Testing on a case it never met — the middle-notch test",
          what: "A rule built from anchors must be tested on a setting it was NOT built from — the MIDDLE-NOTCH TEST: the festival rule was built from s = 0 and s = 3, so s = 2 is the honest test case — the rule says 144 + 8 × 2 = 160, and 160 is a claim about a world the page has not witnessed. The test is not run against the world (September will do that); it is run against the RULE'S OWN coherence: 160 sits exactly between the anchors' 144 and 168 — the step holds in the middle, the line has no kink, and the page can say so before anyone asks.",
          why: "Because rules earn trust the way explanations did in Module 5: by running on numbers they never met. A rule that only 'works' at its anchors is not a rule — it is a connection of two dots pretending to be a machine. The middle-notch test costs one multiplication and catches the classic authoring slip: the step that was mis-derived, the base that drifted, the kink where a different rule quietly took over. It is Module 5's maintenance-schedule question, asked of the rule itself: stranger, run me at 2.",
          where: "Every interpolation check; every unit test that runs the formula on a third value; every spot-count that verifies a pattern mid-sequence — Module 3's neighbour walk, promoted to policy.",
          connects: "The stranger test (Module 5 Chapter 6 — the rule run on a number it never met); the neighbour walk (Module 3 — pattern tested at its middle); the two roads (Chapter 6 — the rule road and the world road, both aiming at the same notch).",
          how: "Run the test properly: s = 2 → GROWTH = 8 × 2 = 16 → ROLLS = 144 + 16 = 160. Check the neighbours: from 144, two steps of 8 land at 160; from 168, one step back lands at 160 — the notch is reachable from both anchors by the same step. THEN the honest units walk: 160 rolls does not divide cleanly by 24 — six crates carry 144, and 160 − 144 = 16 rolls still need a home — so the order rounds toward the stock-out, to 7 crates, with 8 rolls of grace. The rule is coherent AND the ladder's wrinkle is written down in the same breath.",
        },
        {
          term: "When rules bend — the doubt that belongs on the page",
          what: "The straight rule claims each street adds the same 8, forever across the range. The claim is honest where it was witnessed — the spring wave's three streets — and increasingly doubtful as it stretches: the SIXTH street is further from the market than the first, its walkers may buy less, and posters fade with distance. A rule that MIGHT bend carries its doubt ON THE PAGE: 'the step holds 8 on the witnessed streets; the far notches (4 to 6) may bend low — the wall at 192 is a stretched line's answer, used as a fence, not as a promise.' The doubt is not hidden inside the answer; it is written under the rule, where September can find it.",
          why: "Because the alternative — hiding the doubt — produces a model that answers 192 with the same voice it answers 168, and the reader cannot tell witness from stretch. Doubt on the page is a FENCE-MAKER: it pushes the wall's trustworthiness down, it argues against choosing the far notches, and it becomes Chapter 6's sense-stamp question ('did the far streets really pull 8 each?'). Doubt inside the answer is just a wrong number waiting to happen politely.",
          where: "Every linear model of a curving world: response rates that saturate, distances that fatigue, growth that flattens — the honest page marks the stretch zones of them all.",
          connects: "The extrapolation zones (this lesson — where bending begins); the wall (Chapter 1 and Chapter 5 — the bent zone's fence); the boundary card (Chapter 7 — 'the step holds on witnessed streets' is one of its lines).",
          how: "Write the doubt honestly under the street rule: 'STEP = 8 — witnessed on the spring wave's three streets, dated. BENDING: the far notches (4 to 6) stretch past the witnesses; if the pull fades with distance, the true answers there sit below the line — so the wall at 192 is used as a fence and is never chosen.' Three lines of doubt, and the model's voice has registers again: witnessed, stretched, refused.",
        },
      ],
      figure: {
        file: "ps_m6_ch4_fig2_anchors.png",
        caption: "Figure 6.11 — Two anchors draw a line. A wide chart: the horizontal axis is the streets dial (0 to 7, with 7 greyed out beyond the range); the vertical axis is expected rolls (140 to 200). Two fat anchor points are plotted and circled: s = 0 at 144 (labelled RAIN WITNESS) and s = 3 at 168 (labelled THE HONEST PRINT RUN). A straight line runs through them and marches on to s = 6 at 192 — but the stretch beyond s = 3 is drawn as a DASHED line, labelled STRETCHED PAST THE WITNESSES — FENCES ONLY. The middle notch s = 2 at 160 is marked with a small target, labelled THE TEST IT NEVER MET. Beyond s = 6 the chart is grey, labelled REFUSED. Under the axes, the rule in one line: ROLLS = 144 + 8 × s — rise 24 over 3 streets, step 8 — and under that, the doubt in smaller print: the far notches may bend low; the wall is a fence, never a promise.",
        reading: [
          "Reading the picture: the solid line runs only where the witnesses stand — anchor to anchor — and everything past them is dashed on purpose. The dashes are the page's honesty made visible: same arithmetic, lower trust.",
          "Find the target at s = 2: the rule was built from 0 and 3, so 2 is the case it never met — and the target sitting exactly on the line, one step from each anchor, is the rule's coherence certificate.",
          "Read the grey beyond 6 with the doubt-note beneath it: the page refuses past its range even while its line, left alone, would happily march on — the refusal and the dash are the two halves of the same discipline, one for beyond-the-range, one for beyond-the-witnesses.",
        ],
      },
      exercise: {
        title: "Exercise — Build the staffing rule from two anchors",
        task: "The stall's staffing question from Chapter 2 has two witnessed settings only: last festival, two staff served the by-nine rush with short queues; the ordinary Saturday, two staff serve the ordinary morning comfortably. A helper says 'then staffing never changes: always two.' Part one: what is missing before a rule can be built — name the dial and the anchors the page would need. Part two: suppose a third witness existed: last spring's mini-fair, three staff, bigger crowd, no queues. Build the honest rule-shape from these anchors, in words. Part three: which notch is the middle-notch test, and which zone is stretched?",
        hint: "Part one: the dial is the crowd's size (or the sales rate), not staffing itself — staffing is the ANSWER's unit; the anchors must be witnessed CROWD-to-STAFF pairs. Part two: with anchors at (ordinary crowd, 2 staff), (festival crowd, 2 staff), (mini-fair crowd, 3 staff), the honest shape is a step or threshold — staff 2 below festival size, 3 at and above it — because two anchors share one output. Part three: with so few anchors, every untested setting is stretched; the test case is any setting between two witnessed ones, and the page must say the rule is coarse.",
        solution: [
          "What is missing: the dial. 'Always two' treats the answer's unit as the variable — but staffing is what the question RETURNS; the dial is what it turns ON: the crowd's size, in the by-nine sales run (144 rolls at festival, the ordinary Saturday's smaller count). The anchors the page needs are witnessed PAIRS: crowd-size with staff-count and queue verdict — and the helper's two settings are both 'two staff' at two different crowds, which is a start, not a rule.",
          "With the third witness added — mini-fair: bigger-than-ordinary crowd, three staff, no queues — the honest shape is a THRESHOLD, not a line: 'two staff serve crowds up to ordinary-plus; festival-size crowds need three.' Two of the anchors share an output, so the constant-step line does not fit the witnesses — and a rule that contradicts its own anchors is not a rule. The threshold says less than a line would, and that is exactly why it is the honest build.",
          "The middle-notch test for a threshold: any crowd between ordinary and mini-fair size — the rule says 'two, probably' — and the honest page marks the whole zone stretched: with three anchors and a threshold, the in-between settings are guesses wearing a rule's clothes. The page says so, fences its staffing answer (two below the threshold, three at and above), and dates the doubt for September to resolve.",
        ],
      },
    },
  ],

  terminology: [
    ["Relationship", "A rule that ties the model's numbers so that turning one must turn another — written as a sentence or a sum, never as a feeling."],
    ["Rule", "The relationship's one-line form: ROLLS = 144 + 8 × s — checkable by anyone who can run the sum."],
    ["Constant step", "The simplest tie: each turn of the dial adds the same amount — 8 rolls a street — Module 3's arithmetic sequence, returning."],
    ["Anchor point", "A setting of the variable where the page holds a real witness — s = 0 at 144 (the rain witness), s = 3 at 168 (the honest print run)."],
    ["Rise over run", "How two anchors build a step: the rise 168 − 144 = 24, over the run of 3 streets, gives the step 24 ÷ 3 = 8."],
    ["Interpolation", "Answering BETWEEN the anchors — s = 1, 2 — where the line is on home ground and the chosen point may live."],
    ["Extrapolation", "Answering BEYOND the anchors — s = 4 to 6 — where the line is stretched past its witnesses: fences only, never promises."],
    ["Middle-notch test", "Testing a rule on a setting it was not built from — s = 2 must answer 160 — the rule run on a number it never met."],
    ["Bending", "Where a straight rule may stop being straight — the far streets may pull less than the near ones — the doubt written on the page, not hidden in the answer."],
    ["Stretched zone", "The notches past the last anchor, drawn dashed in trust: same arithmetic, lower confidence, fence duty only."],
    ["Rule row", "The model page's fourth element: the ties, one line each, in running order from dial to answer, every rule citing its source."],
    ["Citation", "The source engraved on every rule — the step's spring wave, the crate's stamp, the plate's line — where the arguing happens."],
    ["Chain", "Rules joined end to end: streets to rolls, rolls to crates, crates to kilograms — one gear's output the next gear's input."],
    ["Constraint rule", "The tie between the chain and the world's limits: LOAD = CRATES × 8, AGAINST PLATE 300 — the van has a vote."],
    ["Simplest model that answers", "The build discipline: no rule the question does not need, no number the rules do not use — trim until it runs, then stop."],
    ["Gearing", "The picture of the rule row: once the gears mesh, turning the dial must turn the answer, every time, the same way."],
    ["Notebook-rule", "A rule about the notebook rather than the world — spotted because it cannot be read aloud as a sentence anyone would say at a counter."],
  ],

};
