// Course 5 (ps) — Module 1 Chapter 4 content, part C: Lesson 3
// (two judges at once, the hidden rules, the ally turn) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — Two judges, the hidden rules, and the ally turn",
      paras: [
        "One rule is a fence; this lesson handles the fences together. Plans checked against TWO constraints at once, the hidden rules flushed out of their silence, and the experienced solver's turn: the constraint as an ally that shrinks the search.",
      ],
      concepts: [
        {
          term: "Two judges at once — the plan meets every line",
          what: "Real plans meet SEVERAL constraints at once, and the passport run is the discipline that keeps every judge honest: the candidate walks the FULL rules line — no partial passes. Thursday's near-miss is the specimen: Ben's first plan was '37 crates AND all 12 juice packs ride together' — 37 × 8 = 296 kg of crates, plus 12 × 3 = 36 kg of juice, 332 kg in total. The plate refuses: 332 > 300 — the plan dies whole, not in part. The re-plan: 35 crates (280 kg) + 5 packs (15 kg) = 295 kg — the plate stamps it, the whole rule stamps it (all counts whole), and the remainder rides Thursday: honest, written, feasible. The discipline's rule: one refusal kills the candidate — but the run continues on the NEXT candidate, and the kills are written so the re-plan starts from evidence, not from mood.",
          why: "Because partial passes are the beginner's classic failure: the plan fits the van and forgets the float; fits the float and forgets the whole rule; the solver relaxes after the first stamp and the second judge catches the plan at the ramp. The written passport makes relaxation impossible — every line stamps or refuses, every time. And the re-plan discipline turns kills into progress: '332 refused by the plate' immediately suggests the levers (fewer crates? fewer packs? two trips?) — the evidence re-plans, the mood would only re-try.",
          where: "Every plan with a budget AND a deadline, a size AND a weight, a policy AND a promise; every app feature built inside performance limits and legal ones.",
          connects: "The passport run (the discipline, now multi-line); the killed answer (the candidate's death, recorded); Module 4's multi-constraint chapters (this concept, at scale).",
          how: "Run Thursday's two candidates aloud, stamps written: '37 crates + 12 packs: 296 + 36 = 332 kg — refused by the plate (332 > 300).' Next: '35 crates + 5 packs: 280 + 15 = 295 ≤ 300 ✓; whole ✓ — feasible; 7 packs deferred to Thursday.' Two passports, one kill, one survivor: the morning's evidence.",
        },
        {
          term: "The hidden constraints — flushing the silent rules",
          what: "The dangerous constraints are the ones that never used a limit word: the crate built whole (no sentence said 'whole'); the chest's shelf life (juice keeps 3 days cold — Friday's stock dies Monday); the closing bell (the market gates lock at 14:00); the day's 24 hours. They hide because they look like the world's furniture, not like rules — and they surface exactly where the killed answers die: the half-crate at the ramp, the Monday-smelling juice at the stall, the van locked in the yard. The flush has two tools: the THINGS test (what comes in lumps? crates, packs, trays, eggs, pages, people — any lump kills fractions) and the CLOCK test (what ends? shelf life, opening hours, closing bells, the day — any end kills late answers). Two tests, run on every plan, flush most of the silent rules onto the line.",
          why: "Because silent rules kill plans that read beautifully: every limit word circled, every stamp green — and the ramp still refuses the half-crate. The beginner believes 'I read everything'; the trained solver knows reading catches the ANNOUNCED rules and the tests catch the SILENT ones. The tests are cheap — two questions, thirty seconds — and they catch the exact rules that real mornings enforce without notice. Dee's version: 'the spec said nothing about leap years; the calendar test (what ends? what repeats?) flushed it before the demo did.'",
          where: "Every plan that ships: the lumps (pack sizes, seat counts, dose pills, page quotas) and the ends (shelf life, hours, seasons, batteries).",
          connects: "The limit words (what the tests complement — announced vs silent); the killed answer (where silent rules reveal themselves, too late); the rules line (where flushed rules go).",
          how: "Flush Thursday's silents, aloud, tests run: THINGS — crates, packs, trays, bags: all lumps; the whole rule goes on the line though no word announced it. CLOCK — market gates lock 14:00 (an end: the loading must finish before); juice keeps 3 days (an end: Friday's stock dates the week's plan). Two tests, three silent rules flushed: the line grows teeth the words never showed.",
        },
        {
          term: "The ally turn — constraints shrink the search",
          what: "The chapter's turn, and the experienced solver's quiet advantage: the constraint is not the solving's enemy but its ALLY — every rule shrinks the answer set, and a shrunken set is easier to search. Without rules, 'what load should we take?' has thousands of answers; with the plate, the whole rule and the packs, Thursday's answer space is tiny — a handful of crate counts between 0 and 37 — and the plan falls out in minutes. The ally turn reframes the feeling: beginners meet a constraint and sigh ('another limit'); trained solvers meet one and relax ('the world just did part of my work'). The rule of thumb: STUCK solvers should look for rules they have not yet listed — the missing constraint is often the missing narrowing, and naming it turns a fog of options into a shortlist.",
          why: "Because the search is where solving time goes, and narrowing is where time is saved. The ally turn also explains why constraint-heavy problems FEEL hard but solve fast: the fences look oppressive and do the work. It gives the stuck beginner a positive move: instead of 'I cannot find the answer', run 'which rule would narrow this?' — the question that turns constraints from walls into tools. Module 4's 'multiple constraints' chapters are this turn, industrialised: problems with four fences that solve in three lines because each fence cut the set.",
          where: "Every search: the menu (vegetarian? under 10 coins? — three filters to a shortlist), the wardrobe (black? fits today? — two rules to one choice), the van (the plate, the whole rule, the ramp closes 14:00).",
          connects: "The definition (shrink — the word that made the ally legal); Module 4 (the turn, industrialised); the stuck protocol (the missing rule as the un-sticking lever).",
          how: "Feel the ally, aloud, both sides: without rules — 'how many crates? any number' (a fog); with the plate and the whole rule — 'between 0 and 37, whole' (a shortlist); with the juice riding (5 packs, 15 kg) — 'crates ≤ (300 − 15) ÷ 8 = 35.6 → 35' (one line). Each rule shrank the set; the last rule nearly ended it: the constraint did the solving's narrowing, and Ben signed the plan.",
        },
        {
          term: "The re-read against rules — the answer's last door",
          what: "The list's closing ritual, constraint edition: before the plan ships, re-read it against the RULES LINE — not against memory, against the written line — and confirm every stamp is still green after the re-plan's edits. Thursday's final plan (35 crates + 5 packs, 7 packs deferred) gets the re-read: plate — 295 ≤ 300 ✓ (still, after the edits); whole — every count whole ✓; the silent clock — loading done by 12:30, gates 14:00 ✓; the promise — Friday's juice stock protected by the Thursday remainder ✓. The re-read exists because plans are EDITED, and edits break stamps: the second draft fixed the plate and nobody re-checked the clock. Written line, fresh eyes, every stamp — the plan's last door before the world's.",
          why: "Because edits are where stamped plans quietly rot: the re-plan that solved the plate can break the clock, and the solver who stamped the FIRST draft trusts the SECOND on memory. The re-read is Module 5's checking habit in its most natural home — after a change — and it costs one read of one line. The habit also feeds the audit trail: a plan whose stamps were re-read after every edit is a plan a colleague can take over at noon without a briefing.",
          where: "Every re-planned morning; every edited spec (the change log's best friend); the second draft of anything.",
          connects: "The passport run (the re-read re-runs it); Module 5 (the checking craft); the Sunday review (the week's re-reads, collected).",
          how: "Re-read Thursday's final plan, aloud, after its edits: plate ✓ (295 of 300), whole ✓, clock ✓ (done 12:30, gates 14:00), promise ✓ (7 packs ride Thursday, before Friday). Four stamps, re-earned after the edits — and only then does the clipboard sign.",
        },
      ],
      figure: {
        file: "ps_m1_ch4_fig3_ally.png",
        caption: "Figure 1.12 — Two judges, the hidden rules, the ally: the near-miss plan dying whole (37 crates + 12 packs = 332 kg — refused by the plate) and the re-plan stamped (35 + 5 = 295 kg, 7 packs deferred); the two flush tests drawn (THINGS: what comes in lumps? · CLOCK: what ends? — three silent rules fished onto the line); and the ally turn — the answer set shrinking at each rule (any number → 0-37 whole → 35) until one line of arithmetic ends it.",
        reading: [
          "Reading the picture: the left panel is the near-miss — the first plan at the plate's window, refused whole, the refusal written — beside the re-plan collecting its stamps.",
          "Read the centre panel as the fishing trip: two nets (THINGS and CLOCK) pulled through Thursday's morning, three silent rules lifted onto the rules line where they can stamp.",
          "Use the right panel as the funnel: the answer set drawn shrinking — a wide fog, a fenced band, a single feasible line — each fence labelled with the rule that cut it: the ally at work.",
        ],
      },
      exercise: {
        title: "Exercise — Judges, flush, ally, re-read",
        task: "Part one: a plan says '42 crates and 4 juice packs'. Run the full passport against Thursday's line (plate 300; whole; packs of 6) and write the result. Part two: flush the silent rules in this plan: 'we bake 3 trays of buns Friday evening for Saturday, and sell them cold.' Part three: use the ally turn on 'how much money can we spend on ice without breaking anything?' — list the rules that narrow it, then answer.",
        hint: "Part one: 42 × 8 = 336 — the plate refuses before the packs even stamp. Part two: two tests — THINGS (trays, lumps) and CLOCK (buns' freshness — Friday evening to Saturday is fine, to Monday is not; the market gates). Part three: the float (40), the bags' price (10) and the whole-bags rule narrow it to one answer.",
        solution: [
          "The passport, written: candidate — 42 crates + 4 packs. Rule 1, the plate: 42 × 8 = 336 kg; 4 packs add 12 kg; 348 > 300 — REFUSED. The plan dies at the first judge; the packs are never reached (no partial passes). The re-plan levers, from the evidence: crates ≤ (300 − 12) ÷ 8 = 36 → 36 crates + 4 packs = 300 kg exactly — feasible IF 'at most' allows exactly 300 (it does: the plate says at most). Stamps: plate ✓ (at the ceiling), whole ✓, packs of 6 ✓. The candidate that replaces the dead one carries every stamp — with zero margin, worth a note on the page.",
          "The flush, both tests: THINGS — trays are lumps (3 is whole ✓, but the rule belongs on the line); buns are lumps per tray (12). CLOCK — freshness: buns baked Friday evening for Saturday morning ride the shelf's short day; the rule 'buns sold the day they are baked' (the stall's standard) goes on the line and forbids the lazy variant ('bake Thursday for the weekend'); the market gates lock at 14:00 — an end that bounds the baking schedule. Three silent rules flushed, none of them ever written with a limit word.",
          "The ally turn, run: the question narrows rule by rule — the float (Amara's policy): spending ≤ 40 coins; the bags' price (the shop): 10 coins a bag; the whole-bags rule (the things): whole bags only; the chest's need (the plan): at least 1 bag useful. The set: {1, 2, 3, 4} bags — four candidates, each 10 coins. The ally has done the searching: the answer is 'up to 4 bags, 40 coins, and the plan chooses how many the chest can take' — a fog of spending became a shortlist of four, and every fence was written on the line before the arithmetic began.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — Mr. Osei's day, hunted for rules",
      setup: "Mr. Osei's Thursday brief, verbatim: 'The van takes at most 300 kilograms — that is the plate, not my mood. Crates ride whole; I will not reshuffle rolls on a ramp. Juice comes in packs of six, so order accordingly. The gates lock at two, so we are done by half twelve. And the float stays at forty coins until Amara says otherwise.' Find every constraint: underline the limit words, name the source, state the teeth — including the ones wearing no limit word.",
      steps: [
        "'At most 300 kilograms — the plate': limit word AT MOST; source, the WORLD (the van's plate); teeth — heavier loads die. The mood-remark is Mr. Osei pre-answering the negotiation.",
        "'Crates ride whole': the limit word is silent (no 'whole' printed? — it IS the word, but as furniture); source, the THINGS; teeth — fractional crates die. The reshuffle remark is the rule's reason, not its limit.",
        "'Juice comes in packs of six': source, the THINGS; teeth — answers demanding non-multiples of 6 die (the pack rule kills 2.5 packs before anyone orders them).",
        "'Done by half twelve' with 'the gates lock at two': source, the WORLD (the gates); teeth — plans finishing after 12:30 die (the half-twelve is the plan's own buffer, itself a small rule).",
        "'The float stays at forty coins until Amara says otherwise': limit word implied (at most 40); source, PEOPLE (Amara's policy — the negotiable line, with its negotiator named); teeth — costlier buys die. Five constraints hunted, sources marked, teeth stated: the brief's rules line, filled in one pass — the cheap order, run on prose.",
      ],
    },
    {
      title: "Worked example 2 — Loading inside the plate, plan built and stamped",
      setup: "Build Thursday's load: the stall wants as many roll crates as possible, plus 5 juice packs riding along. Rules: the plate (at most 300 kg); whole crates; packs of 6 (so 5 packs means an order adjustment — Amara agrees 5 packs from the split case). Crate 8 kg; pack 3 kg. Produce the plan, the killed variants, and the stamps.",
      steps: [
        "The material: crates at 8 kg each; the juice load at 5 × 3 = 15 kg. The plate: crates + juice ≤ 300 → crates ≤ (300 − 15) ÷ 8 = 285 ÷ 8 = 35.625.",
        "The kill, on paper: 35.625 crates — arithmetic's yes. The THINGS rule: crates ride whole → the fraction dies. The survivor: 35 crates (35.625 floors to 35 — taking 36 would need 288 + 15 = 303 > 300).",
        "The stamps, written: 35 × 8 = 280; 280 + 15 = 295 ≤ 300 ✓ (the plate); whole ✓ (35, and 5 packs is Amara's agreed split); packs rule ✓ (the split is sanctioned). Feasible — the plan signs the line.",
        "The kills recorded: '36 crates + 5 packs = 303 kg — refused by the plate'; '37 crates + 12 packs = 332 kg — refused by the plate (the morning's first near-miss)'. Room left: 300 − 295 = 5 kg — enough for one bun tray short by 1 kg, and worth a line: '4 kg tray fits; the plate's last 5 kg takes a tray with 1 kg spare.'",
      ],
    },
    {
      title: "Worked example 3 — The two-judge morning: van AND float",
      setup: "Thursday afternoon brings the second plan: ice for the chest. The shop across the lane sells bags at 10 coins; the float holds 40 coins (Amara's policy); bags are lumps; and the chest's need is 'at least 1 bag, ideally 2'. Run the FULL passport on '5 bags' and on '4 bags', then write the plan that carries every stamp — including the re-read after Amara's lunchtime edit ('take 3, save the rest of the float').",
      steps: [
        "Candidate 1 — 5 bags: 5 × 10 = 50 coins. The float: 50 > 40 — REFUSED (Amara's ceiling). One stamp, one death; the passport does not reach the chest-need judge.",
        "Candidate 2 — 4 bags: 4 × 10 = 40 ≤ 40 ✓ (the float, at its ceiling); whole ✓ (bags are lumps); chest-need: 4 ≥ 1 ✓ — feasible. Stamps green; the plan signs: 4 bags, 40 coins, the float exactly emptied.",
        "The re-read, after the edit: Amara at lunch — 'take 3, keep float for the till float-top-up.' New candidate — 3 bags: 30 ≤ 40 ✓; whole ✓; chest-need: 3 ≥ 1 ✓ — feasible again, and the re-read catches what the edit silently changed: the float line's tooth now guards 10 coins for the till (a NEW rule, from PEOPLE, born at lunch). Written on the line: 'float keeps 10 coins for top-up (Amara, 12:40)'. Four stamps on the old plan do not survive edits un-checked — the re-read is why the till did not go short at 15:00.",
      ],
    },
  ],

};
