// Course 5 (ps) — Module 1 Chapter 4 content, part B: Lesson 2
// (the killed answer, the cheap order, feasibility) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The killed answer: what constraints do, and when to meet them",
      paras: [
        "The definition is in hand; this lesson shows the constraint's work — the answer the arithmetic allows and the world forbids — and teaches the cheap order: rules before arithmetic.",
      ],
      concepts: [
        {
          term: "The killed answer — arithmetic's yes, the world's no",
          what: "A KILLED ANSWER is a result the arithmetic produces and a constraint forbids: 37.5 crates from a friendly division; 5 bags from a generous spend; a 12:15 order from an unwatched app. The kill is not an error message — the arithmetic did nothing wrong; the number is simply not A CANDIDATE, because the answer must come from the shrunken set the constraints left. Thursday's full story: 300 ÷ 8 = 37.5 (arithmetic's yes) → whole crates only (the judge) → 37 crates (the survivor) → 37 × 8 = 296 kg, 4 kg of room (the fact the survivor leaves). The killed answer is written down, not hidden: '37.5 — killed by whole-crate rule; 37 survives.' A page that records its kills is a page that can be audited.",
          why: "Because the killed answer is the beginner's most expensive surprise: discovered at the ramp (Mr. Osei's headshake), at the till (the fifth bag declined), at the app (the order refused) — always after the plan was already riding on it. Found on paper, the kill costs a pencil line; found late, it costs the morning. The discipline also dignifies the arithmetic: 37.5 was TRUE — it said 'you cannot take 38' — and the honest solver keeps both results: the ceiling (no more than 37.5's whole part) and the loadable count (37).",
          where: "Every place arithmetic meets reality: the recipe that wants 2.5 eggs, the lift that says 8 persons, the badge printer that needs whole pages.",
          connects: "The whole rule (the killer on Thursday); the rules line (where the kills get recorded); feasibility (next concept: the answer's passport).",
          how: "Write Thursday's kill line, aloud, exactly: '37.5 crates — arithmetic's yes. Killed by: whole crates only. Survivor: 37 crates = 296 kg. Room left: 4 kg.' Four beats, one pencil line — the kill audited, the survivor loaded.",
        },
        {
          term: "The cheap order — rules before arithmetic",
          what: "THE CHEAP ORDER is the chapter's sequencing rule: hunt the constraints BEFORE computing, because a rule found early re-aims the arithmetic and a rule found late re-does it. Thursday run in the cheap order: the limit words circled first (at most 300; whole crates; the 40-coin float) — THEN 300 ÷ 8, which was never going to end at 37.5 unnoticed. Run in the expensive order: the division sails to 37.5, a plan loads 37.5 worth of confidence, and the ramp teaches the rule. The order's cost is measurable: hunting first costs two minutes of reading; hunting late costs the plan's whole re-run — and sometimes Rosa's afternoon. The cheap order also feeds the list honestly: the rules line is filled while the facts are being hunted, in one pass, not two.",
          why: "Because sequencing is the beginner's invisible skill: the same steps in the wrong order cost twice. The cheap order also changes the ARITHMETIC's shape, not just its timing: knowing 'whole crates' before dividing tells you to think 'how many FIT' (a floor division in the head) rather than 'what is the quotient' — the rule aims the question before the numbers run. Dee's version: 'I read the constraints section of a spec first — before the features. The features tell me what to build; the constraints tell me what I am allowed to build, and the second changes the first.'",
          where: "Every problem's first pass; the spec, the ticket, the recipe, the exam question — read for its fences before its numbers.",
          connects: "The limit words (the hunt's vocabulary); the rules line (the pass's product); the killed answer (the cost of the expensive order, on record).",
          how: "Re-run Rosa's ice question in the cheap order, aloud: constraints first — 'float holds 40 coins' (ceiling); 'bags are 10 coins' (the material, a fact); THEN the arithmetic: 40 ÷ 10 = 4 bags, and the check: 4 ≤ 4 — feasible with nothing left. Two minutes, no re-run, no ramp.",
        },
        {
          term: "Feasible or infeasible — the answer's passport",
          what: "An answer is FEASIBLE when it satisfies every constraint on the page — feasible means 'loadable, affordable, allowed', not merely 'computed'. The check is a passport control, run line by line: the candidate answer walks the rules line and each rule stamps it. Thursday's candidates: 37.5 crates — INFEASIBLE (whole rule refuses); 37 crates — feasible (296 ≤ 300 ✓, whole ✓); 38 crates — infeasible (304 > 300 ✗). The passport run is written, not waved: '38: 38 × 8 = 304 > 300 — refused by the plate. 37: 296 ≤ 300 ✓, whole ✓ — stamped.' An answer without its stamps is a rumour; the stamps are what let Mr. Osei's clipboard sign the morning.",
          why: "Because feasibility is where 'checking' first meets 'solving' — Module 5's discipline, planting its flag early. The passport run also makes multi-constraint thinking safe: the candidate meets rule one and the solver relaxes — the run forces every line to stamp (van ✓... float ✗: caught). And the run's written form builds the audit trail: when a plan is questioned later ('why 37?'), the stamps answer in seconds. The beginner's blank 'it seemed right' becomes the trained solver's '38 was refused by the plate; 37 carries every stamp'.",
          where: "Every answer before shipping: the load before the ramp, the budget before the purchase, the plan before the promise.",
          connects: "The killed answer (the refusal, recorded); the rules line (the checkpoints); Module 5 (the checking craft, whose first stamps are these).",
          how: "Run the passport on the ice purchase, aloud, stamp by stamp: candidate 4 bags = 40 coins. Rule: float 40 coins — 40 ≤ 40 ✓ stamped. Rule: bags come whole (things) — 4 is whole ✓ stamped. Candidate feasible: buy 4 bags. One candidate, two stamps, no surprises at the till.",
        },
        {
          term: "The rules line, filled — line 4 grows up",
          what: "The problem book's line 4 — Chapter 1's one-line 'rules' — becomes a full list with the chapter's tools: each constraint written with its limit word circled, its source named ('the plate'; 'Amara's policy'; 'the things'), and its teeth stated (what dies if broken). The cooler page's rules line, grown: 'float 40 coins (policy — ceiling: bigger buys die) · promise: COLD by 10:00 (brand — floor: warm juice dies) · crates ride whole (things) · orders 8:00 to 12:00 (Dee's design — the band)'. The line's completion also completes the page check's third beat: 'limits, not wishes' is now verifiable — every line has a source and a tooth, no line is a mood. Line 4 filled is the page's hardest fence made visible — and Module 4 will spend whole chapters on pages with SEVERAL such fences at once.",
          why: "Because the rules line is the solving's contract with the world: the plan signs it every time the passport runs, and the world enforces it at the ramp, the till and the app. The written form also survives the morning — next Thursday's loading reads last Thursday's line and skips the ramp-lesson entirely. The grown line 4 is also the course's honest debt to Module 4: 'solving problems with multiple constraints' is this line, with more lines and harder judges — the foundation laid here is exactly what that chapter stands on.",
          where: "The book's every page; the spec's requirements section; the plan's 'must fit' box; the ticket's constraints field.",
          connects: "The constraint definition (the line's items); the sources and limit words (the line's marks); Module 4's multi-constraint chapters (the line's future).",
          how: "Fill one rules line live, aloud, marks and all: 'at most 300 kg (the plate — ceiling: heavier loads die) · whole crates (the things — halves die) · float 40 coins (Amara — ceiling: costlier buys die) · COLD by 10:00 (the promise — floor: warm dies).' Four lines, four sources, four teeth — the page now knows what kills.",
        },
      ],
      figure: {
        file: "ps_m1_ch4_fig2_kill.png",
        caption: "Figure 1.11 — The killed answer and the cheap order: the division's yes (300 ÷ 8 = 37.5) meeting the judge (whole crates only) and dying on paper — with the survivor stamped (37 crates, 296 kg, 4 kg of room); the passport control run on three candidates (38: refused by the plate · 37.5: refused by the whole rule · 37: feasible — stamped); and the two orders compared — the cheap order (rules circled first, two minutes) against the expensive order (arithmetic sails, the ramp teaches) with their costs printed.",
        reading: [
          "Reading the picture: the left panel is the kill in four beats — the quotient, the judge, the survivor, the room left — written as the pencil line the page keeps.",
          "Read the centre panel as the border crossing: three candidate answers at the window, two refused with the refusing rule named, one stamped feasible by both checks.",
          "Use the right panel as the ledger: the cheap order's two minutes beside the expensive order's re-run — the sequencing lesson with its price tags printed.",
        ],
      },
      exercise: {
        title: "Exercise — Kill, order, passport",
        task: "Part one: find and write the killed answer in this plan: 'the tray count is 48 ÷ 12 = 4, and we will order 4.5 trays to be safe' — name the killing constraint. Part two: re-run the flour problem in the cheap order: 'a recipe needs 1.5 kg flour per bake; bags come in 2 kg; we bake at most 3 times.' Part three: run the full passport on '38 crates' against Thursday's rules line, stamps written.",
        hint: "Part one: trays come whole — 4.5 dies; the survivor is 4. Part two: the ceiling is 'at most 3 bakes' and 'bags come in 2 kg' is a things-rule: the buy is whole bags. Part three: 38 × 8 = 304 — one stamp refuses it.",
        solution: [
          "The killed answer: 4.5 trays — arithmetic's yes (48 ÷ 12 = 4 says 4 is EXACT, so 4.5 is not even generous, it is wrong; but suppose the count had been 54: 54 ÷ 12 = 4.5). The killing constraint: trays come in twelves — the THINGS rule; you cannot order half a tray. The survivor: 5 trays (at least 4.5's whole part up) with 6 buns of slack, or 4 trays with a shortfall — and WHICH survivor is right depends on a second constraint: 'every customer served' (a floor: then 5) versus 'no waste' (a ceiling: re-plan). One kill, two survivors, a second rule to consult — the passport teaches humility.",
          "The cheap order, run: constraints first — 'at most 3 bakes' (ceiling: a fourth bake dies); 'bags come in 2 kg' (things: half-bags die); '1.5 kg per bake' (material, a fact). THEN the arithmetic: 3 bakes × 1.5 = 4.5 kg needed; bags: 4.5 ÷ 2 = 2.25 → killed by whole bags → 3 bags = 6 kg bought (2 bags = 4 kg would starve the third bake — the 'at least' hiding in the recipe). The order cost two minutes and the plan fits the world.",
          "The passport, stamps written: candidate — 38 crates. Rule 1: 'at most 300 kg' — 38 × 8 = 304; 304 > 300 — REFUSED by the plate. No further stamps needed: one refusal kills the candidate. Next candidate, 37: 37 × 8 = 296; 296 ≤ 300 ✓ stamped; whole ✓ stamped — feasible. The run is written, auditable, and the ramp already knows its answer.",
        ],
      },
    },
  ],

  terminology: [
    ["Constraint", "Any rule that shrinks the set of acceptable answers — facts with teeth."],
    ["Limit words", "The vocabulary that announces constraints: at most, at least, no more than, exactly, between, whole."],
    ["At most", "A ceiling: answers above it die — 'at most 300 kg'."],
    ["At least", "A floor: answers below it die — 'at least 12 bottles cold'."],
    ["No more than", "The ceiling's softer twin, same teeth — 'no more than 4 bags'."],
    ["Exactly", "The fit: answers off either way die — 'exactly 4 bags'."],
    ["Between", "The band: answers outside the two ends die — 'orders between 8:00 and 12:00'."],
    ["Whole (rule)", "The step: fractions die — crates ride whole, bags come whole, trays come whole."],
    ["Source (of a rule)", "Who or what set it: the world (unarguable), people (negotiable with the person), the things (structural)."],
    ["Fact", "A line that describes the situation — '240 kg on the ramp'."],
    ["Rules line", "The book's line 4, grown: each constraint with its limit word, its source, and its teeth."],
    ["Killed answer", "A result arithmetic allows and a constraint forbids — recorded, not hidden: '37.5 — killed by whole crates'."],
    ["Survivor", "The candidate that carries every stamp — 37 crates where 37.5 died."],
    ["Feasible", "An answer that satisfies every constraint — loadable, affordable, allowed."],
    ["Infeasible", "An answer at least one rule refuses — however correct the arithmetic."],
    ["Passport run", "The written check: the candidate walks the rules line, and every rule stamps or refuses it."],
    ["Cheap order", "Hunt the constraints before computing — a rule found early re-aims the arithmetic; found late, it re-does it."],
    ["Judge", "The constraint's role in the solving: facts are materials, constraints judge the candidates."],
  ],

};
