// Course 5 (ps) — Module 6 Chapter 4 content, part E: exercises, revision,
// engineering, answers. Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  exercises: {
    intro: "Nine questions, three sizes. Attempt each on paper before reading its hint; the hints point at the anchors, the joints or the trim. The answer key at the end of the chapter carries full worked solutions.",
    beginner: [
      { q: "B1. Say what a relationship is in a model, and write the festival model's street rule as both a sum and a spoken sentence. Then force the answer at s = 1.", hint: "A relationship is a rule tying numbers so turning one must turn another. Sum: ROLLS = 144 + 8 × s. Sentence: 'the expected rolls are last year's base, plus eight for each street the posters reach.' At s = 1: 144 + 8 = 152 — forced." },
      { q: "B2. What is an anchor point? Name the festival rule's two anchors, and say which one is witnessed by the world and which by the spring wave.", hint: "An anchor is a dial setting with a real witness. Anchor 1: s = 0 at 144 — the rain witness, the world itself showed it. Anchor 2: s = 3 at 168 — the spring wave's own setting: its three streets pulled 24 over the base." },
      { q: "B3. Walk the chain at s = 5, naming every joint: growth, rolls, crates, load — and say which zone of the line you just used.", hint: "Growth = 8 × 5 = 40; rolls = 144 + 40 = 184; crates — seven crates carry 168, and 184 − 168 = 16 rolls still need the eighth, so the order is 8 crates, rounded toward the stock-out. Load = 8 × 8 = 64 of 300. s = 5 is past the last anchor — the stretched zone, fence duty only." },
    ],
    intermediate: [
      { q: "I1. Explain the difference between interpolation and extrapolation using the festival dial, and say where the chosen point is allowed to live and why the wall is allowed to live where it does.", hint: "Interpolation answers between the anchors (s = 0 to 3) — home ground, the chosen point 168 lives there. Extrapolation answers past them (s = 4 to 6) — stretched line, used only for fences: the wall 192. The asymmetry exists because being wrong inside the witnesses' span is unlikely, and being wrong at a fence is safe — fences are built to absorb error." },
      { q: "I2. The middle-notch test asks the rule for s = 2. Run it fully — the rule's answer, the neighbour check from both anchors, and the units wrinkle — and say what the test would have caught if the step had been mis-derived as 6.", hint: "The rule answers 144 + 8 × 2 = 160. From the rain anchor: two steps of 8 land at 160; from the print run: one step back — no kink. The wrinkle: 160 does not divide by 24 cleanly — six crates carry 144, 16 rolls need a seventh crate, rounded toward the stock-out. A mis-derived step of 6 would have answered 144 + 12 = 156 at s = 2, which is NOT one step from each anchor — the test catches the kink in one multiplication." },
      { q: "I3. What is a constraint rule, and what three things does the festival's plate rule carry that a bare limit does not? Walk the plate at the wall's 8 crates.", hint: "A constraint rule ties the chain to a world limit. The plate rule carries: its slack (56 of 300 at 7 crates), its wake-up condition (re-read past about 30 crates, since 37 crates weigh 37 × 8 = 296 and the next breaks the plate), and its own citation (the van's number, inherited). At 8 crates: 8 × 8 = 64 of 300 — slack, clearance 300 − 64 = 236." },
    ],
    challenging: [
      { q: "C1. A rule is challenged: 'your step of 8 is a spring number — the fair's streets may pull 6.' Say exactly what changes on the page and what does not, and re-run the chain at the challenged step for the honest print run.", hint: "What changes: the step's citation gains a doubt and a second witness-stamp is booked for September; the stretched zone's numbers all move down; the wall drops (144 + 6 × 6 = 180). What does not: the base, the dial, the crate rule, the plate rule, the page's structure. At s = 3 with a step of 6: growth 6 × 3 = 18; rolls 144 + 18 = 162; crates — six carry 144, 162 − 144 = 18 need a seventh; order 7 crates with 6 rolls of grace; load 56 of 300. The chosen point barely moves — which is itself worth noticing." },
      { q: "C2. Design the trim for the stall's whole festival morning: the boxes that exist are the bake (Ben's), the staffing (Amara's), the corner pitch (Rosa's), the takings (the till's), the shuttle (Rosa's second). A planner wants ONE page that models all five at once. Argue for the five pages with this chapter's words — and then say what the five pages should still share.", hint: "The one-page model breaks three of this chapter's rules: it cannot be argued with in one sitting (too many joints per argument); it cannot be re-run on a festival eve (one broken input re-runs everything, including the four questions it was not about); and its trim fails — five boxes do not fit one machine's gearing. What the pages SHOULD share: the stamps (weather, prices, crate — one cutting, five citations), the dial witnesses (each page's anchors are other pages' givens), and the day of reckoning — one September morning grades all five at once." },
      { q: "C3. The chapter built ROLLS = 144 + 8 × s from two anchors. A rival model proposes ROLLS = 144 × 2 when s is 3 or more — 'festival crowds double.' Test the rival against everything the page holds: anchors, step, zones, and the middle notch. Which witness, if any, does the rival fit?", hint: "The rival at s = 3 answers 288. Against the anchors: the rain anchor fits (any rule starting at 144 fits s = 0), but the spring wave's own witness — three streets pulled 24, not 144 — breaks it outright. Against the step: doubling is a jump, not a step, and jumps need their own witness; the page has none. Against the zones: 288 sits far past the wall, in the refused neighbourhood. Against the middle notch: the rival has no middle — it is a cliff. The rival fits zero witnesses; it is a wish wearing gearing, and the page refuses it the way it refuses s = 7." },
    ],
  },

  revision: [
    "A relationship is a rule that ties the model's numbers so that turning one must turn another — written as a sum, spoken as a sentence, never felt.",
    "The constant step is the simplest tie: each street adds the same 8 rolls — 144, 152, 160, 168 — Module 3's arithmetic sequence, returning with a poster budget.",
    "Anchor points are the settings the world witnessed: s = 0 at 144 (the rain witness) and s = 3 at 168 (the spring wave's setting) — two anchors draw a line and nothing more.",
    "Rise over run builds the step: 168 − 144 = 24 over 3 streets, so 24 ÷ 3 = 8 — the same step the spring tally witnessed, arrived at twice.",
    "Interpolation answers between the anchors — the chosen point lives there. Extrapolation answers past them — fences only, never promises.",
    "The middle-notch test runs the rule on a setting it never met: s = 2 must answer 160, one clean step from each anchor — the rule's coherence certificate.",
    "Rules bend where they stretch: far streets may pull less than near ones, and the doubt is written under the rule — the wall is a fence, never a promise.",
    "The chain joins the rules end to end: streets → rolls → crates → kilograms, one gear's output the next gear's input — consistency by construction, local repair by design.",
    "The constraint rule seats the world's limits inside the machine: LOAD = CRATES × 8 against PLATE 300 — slack 244 today, awake past 30 crates.",
    "The trim keeps the simplest model that answers: no rule the question does not need, every cut labelled with the page it belongs to.",
  ],

  engineering: [
    "Pipelines ARE chains: leads to visits to revenue, requests to CPU to latency — each stage a cited rule, and the whole thing only debuggable because one joint's output is the next joint's input.",
    "Extrapolation is the root cause of a thousand production incidents: the model calibrated on normal traffic, asked about the launch day. The dashed-line discipline — stretched zones are fences, never promises — is capacity planning's oldest law.",
    "Unit tests are middle-notch tests: run the formula on a value it was not derived from, and the mis-derived step, the drifted base and the hidden cliff all fall out in one multiplication.",
    "Rate limits and quotas are constraint rules: slack today, wake-up condition tagged, citation the provider's own number — and the systems that survive launches are the ones that seated the limit early rather than discovering it late.",
    "Scope creep is the failure of the trim: the feature that models five boxes at once cannot be argued with in one sitting, re-run in one evening, or repaired in one place — five small pages beat one grand machine, and the shared stamps keep them honest.",
  ],

  answers: [
    { ref: "B1", answer: [
      "A relationship is a rule that ties numbers so that turning one must turn another — the model's gearing. Sum: ROLLS = 144 + 8 × s. Sentence: 'the expected rolls are last year's base, plus eight rolls for each street the posters reach.'",
      "Forced at s = 1: 8 × 1 = 8, and 144 + 8 = 152 — forced, not chosen: no amount of confidence or committee can make the page answer anything else at that notch, which is exactly what makes the answer arguable.",
    ] },
    { ref: "B2", answer: [
      "An anchor point is a setting of the variable where the page holds a real witness — a setting the world has actually shown.",
      "Anchor 1: s = 0 at 144 — the RAIN WITNESS: the world itself turned the dial to zero (the rained-off spring day) and the shelf answered 144. Anchor 2: s = 3 at 168 — the SPRING WAVE's setting: its own three streets pulled 24 over the base, dated. Between them, rise 24 over run 3: the step of 8, witnessed twice.",
    ] },
    { ref: "B3", answer: [
      "The walk at s = 5: GROWTH = 8 × 5 = 40. ROLLS = 144 + 40 = 184. CRATES: seven crates carry 168, and 184 − 168 = 16 rolls still need a home — so the order is 8 crates, rounded toward the stock-out, with 24 − 16 = 8 rolls of grace. LOAD = 8 × 8 = 64 of 300 — slack.",
      "The zone: s = 5 is past the last anchor (s = 3) — the STRETCHED zone, where the line runs on witnesses it never had. The walk is valid arithmetic, but the page uses such notches for fences and what-ifs, never for the chosen point.",
    ] },
    { ref: "I1", answer: [
      "Interpolation answers BETWEEN the anchors — s = 1, 2, 3 — where the line runs on home ground between two witnesses; the chosen point (168, at the print run) is allowed to live there because both of its neighbours are witnessed.",
      "Extrapolation answers PAST the last anchor — s = 4, 5, 6 — where the line is stretched; the wall (192) is allowed to live there because a wall's JOB is to be wrong safely: it exists to absorb error, not to make promises. The page's asymmetry — chosen points interpolate, fences extrapolate — is the discipline that keeps stretching honest.",
    ] },
    { ref: "I2", answer: [
      "The test: the rule was built from s = 0 and s = 3, and the test asks s = 2 — a number the rule never met. The rule answers 144 + 8 × 2 = 160. Neighbour check: from the rain anchor, two steps of 8 land exactly on 160; from the print run, one step back lands on the same number — no kink, the line is coherent in the middle.",
      "The units wrinkle: 160 rolls does not divide cleanly by 24 — six crates carry 144, and 160 − 144 = 16 rolls still need a seventh crate — so the order rounds toward the stock-out to 7 crates, 8 rolls of grace, written down. If the step had been mis-derived as 6, s = 2 would answer 144 + 12 = 156 — one step from neither anchor — and the test would have caught the kink in a single multiplication, before any manager signed anything.",
    ] },
    { ref: "I3", answer: [
      "A constraint rule ties the chain to a limit the world imposes — the plate has a vote inside the machine, not a panic outside it. Three things the plate rule carries beyond a bare limit: its SLACK (56 of 300 at 7 crates — the clearance, stated), its WAKE-UP CONDITION (re-read past about 30 crates, because 37 crates weigh 37 × 8 = 296 and the thirty-eighth breaks the plate), and its CITATION (the van's own number, inherited — the rule says whose word it takes).",
      "At the wall's 8 crates: LOAD = 8 × 8 = 64 of 300 — slack, clearance 300 − 64 = 236. Even the festival's most hopeful notch leaves the plate cool; the constraint records that fact once, with its wake-up tag, and the market stops weighing crates until a page input moves.",
    ] },
    { ref: "C1", answer: [
      "What changes: the step's citation gains its doubt in writing ('spring-born, challenged: 6 for fair streets'), a second witness is booked for September's counts, the stretched zone's numbers all step down, and the wall drops from 192 to 144 + 6 × 6 = 180 — a lower fence, honestly drawn. What does not change: the base, the dial and its range, the crate rule, the plate rule, and the page's whole structure — the challenge lands on ONE joint, and the chain absorbs it locally.",
      "The re-run at s = 3 with the challenged step: growth 6 × 3 = 18; rolls 144 + 18 = 162; crates — six carry 144, and 162 − 144 = 18 rolls need a seventh; order 7 crates with 24 − 18 = 6 rolls of grace; load 7 × 8 = 56 of 300. The chosen point barely moves (168 → 162, same crate count) — which is itself worth noticing: the model's answer was never the step's; it was the corridor's, and corridors are what survive challenges.",
    ] },
    { ref: "C2", answer: [
      "The five-page argument: a model is argued with in one sitting — five boxes of joints cannot fit one argument, so challenges would land on the whole machine instead of one joint; a model is re-run on a festival eve — one broken input (the forecast, say) would re-run all five questions, including the four it was not about; and the trim fails at birth — five boxes do not share one gearing, and the page would carry rules each question does not need. One page per box, one argument per page.",
      "What the pages share: the STAMPS — weather, prices, crate — cut once, cited five times, so the re-check ritual runs once and all five pages wake together; the WITNESSES — each page's anchors are other pages' givens (Rosa's tally feeds the staffing page's anchor); and the DAY OF RECKONING — one September morning grades all five pages at once, and the post-mortem reads them side by side. Five machines, one discipline: that is how a market models a morning.",
    ] },
    { ref: "C3", answer: [
      "The rival at s = 3 answers 288 — the doubling wish. Against the ANCHORS: any rule fits the rain anchor (both start at 144), but the spring wave's own witness breaks the rival outright — three streets pulled 24 rolls over the base, a witnessed step, not a witnessed doubling. The rival's cliff at s = 3 contradicts the only anchor that sits ON it.",
      "Against the STEP and ZONES: doubling is a jump, and jumps need their own witness — the page holds none; and 288 sits far past the wall 192, deep in the refused neighbourhood where not even fences may live. Against the MIDDLE NOTCH: the rival has no middle — between 144 and 288 there is no test case at all, because a cliff has no slope to check. The rival fits zero witnesses: it is a wish wearing gearing, and the page refuses it exactly as it refuses s = 7 — beyond evidence, beyond the range, beyond argument.",
    ] },
  ],

};
