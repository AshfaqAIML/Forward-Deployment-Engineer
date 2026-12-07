// Course 5 (ps) — Module 1 Chapter 4 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the words, the kill, the judges — moving from hunting to stamping to planning. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Underline the limit words and name each kind: 'The cold shelf keeps between 2 and 6 degrees. Pack at least 12 bottles. The bag holds no more than 8 kg. The order must be a whole number of packs.'", hint: "Four words, four kinds: a band, a floor, a ceiling, a step." },
      { q: "B2. Sort into fact or constraint, and give each constraint its source: 'the van is white'; 'at most 300 kg'; '240 kg on the ramp'; 'crates ride whole'.", hint: "Two describe, two judge — and the judges come from different shelves." },
      { q: "B3. Write the kill line for: 'the buns needed are 50 ÷ 12 = 4.17 trays.' Name the killing constraint and the survivor.", hint: "Trays are lumps — the THINGS rule; the survivor floors or re-plans, and which one depends on a second rule: served-all or no-waste." },
    ],
    intermediate: [
      { q: "I1. Run the written passport on two candidates against Thursday's line (plate ≤ 300 kg; whole crates): '38 crates' and '37 crates'. Every stamp and refusal written.", hint: "38 × 8 = 304; 37 × 8 = 296 — one candidate dies at rule 1, the other collects both stamps." },
      { q: "I2. Flush the silent rules in this plan: 'We will sell the cooler's juice all week — it keeps fine.' Run both tests (THINGS and CLOCK) and write what you add to the rules line.", hint: "The CLOCK test is the killer: juice keeps 3 days cold — 'all week' dies on day four; the THINGS test finds packs of 6." },
      { q: "I3. One plan, two judges: the stall wants 6 crates (8 kg each) AND 10 juice packs (3 kg each) on the van (plate 300 kg), bought within the 40-coin float is NOT this question — but the LOAD question is: run the passport, write the result, and say what dies.", hint: "6 × 8 = 48; 10 × 3 = 30; 48 + 30 = 78 ≤ 300 — check every stamp before you relax." },
    ],
    challenging: [
      { q: "C1. Build the plan, stamps included: load as many crates as possible with 5 packs riding (pack 3 kg, crate 8 kg, plate 300 kg, whole crates; Amara sanctions the 5-pack split). Record the killed variants and the room left.", hint: "(300 − 15) ÷ 8 = 35.625 — the THINGS rule floors it; 36 dies on paper, not on the ramp." },
      { q: "C2. The negotiable rule: the plan needs 5 bags of ice at 10 coins; the float holds 40 (Amara's policy); the plate needs the van by 12:30 (the gates). Which constraint can a conversation move, which cannot, and what does the honest plan do? Write the one-sentence ask that could work.", hint: "Source test: the float is PEOPLE (Amara, negotiable); the gates are the WORLD (unarguable) — the ask targets the float, with evidence." },
      { q: "C3. Design a constrained plan of your own — a trip, a purchase, a study week — with at least four constraints: one from the world, one from people, one from the things, one silent (found by the tests). Write the rules line, run the passport on two candidates, and record the kill and the survivor.", hint: "The world's rule should be physical (a size, a time); the people's rule should have a name attached; the things' rule should be a lump; the silent one should surface from THINGS or CLOCK." },
    ],
  },

  revision: [
    "A constraint is any rule that shrinks the set of acceptable answers — facts with teeth.",
    "Constraints come from three sources: the world (unarguable), people (negotiable with their owner), the things (structural) — the source is the rule's handle.",
    "The six limit words announce most rules: at most, at least, no more than, exactly, between, whole — circle them like asking words.",
    "Facts describe; constraints judge — the list keeps the two families apart because they behave differently in the solving.",
    "The killed answer is arithmetic's yes meeting the world's no — recorded, not hidden: '37.5 → killed by whole crates → 37 → 4 kg spare'.",
    "The cheap order: hunt the constraints before computing — a rule found early re-aims the arithmetic; found late, it re-does it.",
    "Feasibility is a written passport run: the candidate walks the rules line, every rule stamps or refuses, no partial passes.",
    "Two judges at once: real plans meet several rules — one refusal kills the candidate, and the kills are written so re-plans start from evidence.",
    "The two flush tests catch the silent rules: THINGS (what comes in lumps?) and CLOCK (what ends?).",
    "The ally turn: every constraint shrinks the search — stuck solvers hunt the missing rule, because one more fence often ends the fog.",
    "The re-read against the written rules line after every edit: stamps are re-earned, not remembered.",
  ],

  engineering: [
    "Constraints are engineering's native material. Every system Dee has ever built lives inside them: response time at most 200 milliseconds (the product's promise), memory at most 2 gigabytes (the smallest device the customers own), whole-number page counts (the things), data kept no more than 90 days (the regulator). The spec's 'requirements' section IS a rules line — and engineers who read features first and constraints never build things that work in demos and die in production. The cheap order is the industry's lesson, priced in re-writes: read the constraints section first.",
    "The killed answer has an engineering name: the impossible build. The arithmetic says the feature fits the sprint; the constraint ('at most two engineers that week') refuses it — and teams that record the kill (in the planning notes, with the refusing rule named) re-plan from evidence. Teams that hide the kill ship the overcommit and discover it at the ramp — which in software terms is the deadline week. The kill line, written, is the planning doc's most honest paragraph.",
    "The passport run is the code review and the design review, formalised. A design walks the rules line — security: does it leak? performance: does it hold the load? cost: does it fit the budget? legal: does it keep the data? — and one refusal kills the candidate. The discipline's value is the no-partial-passes rule: designs approved on security and quietly failing cost are the industry's quiet budget leaks. Dee's review template is a rules line with columns for stamps — the chapter's table, wearing a keyboard.",
    "The ally turn is the architect's favourite move. Faced with 'the design could be anything', the architect lists the constraints first — scale (at least 10,000 users), budget (at most 2 servers), team (3 engineers), deadline (8 weeks) — and watches the fog of architectures shrink to a shortlist of three. 'Constraints make design possible' is a design-school cliché because it is this chapter's funnel: every fence cut the set, and the last fence nearly ended the search. Stuck architects hunt missing constraints, not missing cleverness.",
    "And the re-read is the change review. Every edit to a shipped design re-walks the rules line — the fix that solved the memory limit quietly broke the latency one, and the stamp that was green in March is not green in April because the plan changed under it. The industry's change-review boards are formal; Dee's team's version is two minutes: re-read the rules line after every merge, re-stamp, and the incident count stays boring. Boring, in production, is the stamped plan's signature.",
  ],

  answers: [
    { ref: "B1", answer: [
      "'Between 2 and 6 degrees' — BETWEEN (the band: colder or warmer than the band dies). 'At least 12 bottles' — AT LEAST (the floor: fewer dies). 'No more than 8 kg' — NO MORE THAN (the ceiling: heavier dies; the twin of at most). 'A whole number of packs' — WHOLE (the step: fractions die). Four circles, four fences — the paragraph's arithmetic, not yet run, already knows the shape of its survivors.",
    ] },
    { ref: "B2", answer: [
      "'The van is white' — FACT (it describes; no teeth). 'At most 300 kg' — CONSTRAINT, source: the WORLD (the plate; unarguable). '240 kg on the ramp' — FACT (a count that is so; material for the subtraction). 'Crates ride whole' — CONSTRAINT, source: the THINGS (structural; no conversation moves it). Two facts, two constraints, two different shelves — and only one of the four could be negotiated over coffee.",
    ] },
    { ref: "B3", answer: [
      "The kill line: '4.17 trays — arithmetic's yes. Killed by: trays come in twelves (the THINGS rule). Survivor: 5 trays (50 ÷ 12 = 4.17 floors to 4 — but 4 trays = 48 buns, two short of 50; the survivor depends on the second rule: 'every customer served' is a floor → 5 trays, 10 buns of slack; 'no waste' is a ceiling → re-plan the bake, not the trays).' The kill line wrote the refusal AND the fork — which is why it is written and not waved.",
    ] },
    { ref: "I1", answer: [
      "Candidate 1 — 38 crates: rule 1, the plate: 38 × 8 = 304; 304 > 300 — REFUSED. Dead at rule 1; no further stamps reached. Candidate 2 — 37 crates: 37 × 8 = 296; 296 ≤ 300 ✓ stamped by the plate; whole ✓ stamped by the THINGS rule. FEASIBLE — 4 kg of room recorded on the page. Two passports, one refusal, one survivor: the ramp already knows, before the ramp.",
    ] },
    { ref: "I2", answer: [
      "The CLOCK test first — what ends? Juice keeps 3 days cold (the chest's shelf life): 'all week' dies on day four — the plan re-writes to 'sell within 3 days, or re-order mid-week', and the rule 'juice sold within 3 days of chilling' goes on the line. The THINGS test — what comes in lumps? Juice rides in packs of 6: re-orders happen in pack multiples, never 'a few bottles'. One more CLOCK catch hiding in the plan: 'the cooler keeps' presumes the cooler RUNS all week — the maintenance day (the engineer's Tuesday visit) is an end that dates the plan. Three silent rules flushed, none announced by a limit word.",
    ] },
    { ref: "I3", answer: [
      "The passport, every stamp written: candidate — 6 crates + 10 packs. Material: 6 × 8 = 48 kg of crates; 10 × 3 = 30 kg of packs; total 48 + 30 = 78 kg. Rule 1, the plate: 78 ≤ 300 ✓ stamped (with 222 kg of room — the van barely notices). Rule 2, whole: 6 ✓ and 10 ✓ — stamped. Rule 3, packs of 6: 10 packs is NOT a multiple of 6 — REFUSED by the THINGS rule. The honest result: the LOAD was never the problem; the ORDER is — and the fix is one line up-stream: order 12 packs (a multiple of 6), or Amara sanctions a split. Nothing dies for weight; the pack rule does the killing — which is why no partial passes: the first stamp felt like safety and was not.",
    ] },
    { ref: "C1", answer: [
      "The plan, built in the cheap order: the juice load first — 5 × 3 = 15 kg; the plate: crates ≤ (300 − 15) ÷ 8 = 285 ÷ 8 = 35.625. The THINGS rule floors it: 35 crates. The stamps: 35 × 8 = 280; 280 + 15 = 295 ≤ 300 ✓; whole ✓; the 5-pack split ✓ (Amara sanctioned it). The killed variants, recorded: '36 crates + 5 packs = 288 + 15 = 303 > 300 — refused by the plate'; '37 crates + 12 packs = 296 + 36 = 332 > 300 — refused by the plate (the morning's first near-miss)'. Room left: 300 − 295 = 5 kg — one bun tray (4 kg) fits with 1 kg spare, and the note goes on the page for the next candidate.",
    ] },
    { ref: "C2", answer: [
      "The sort, by source: the 40-coin float is Amara's POLICY — people's rules are negotiable WITH THEIR OWNER; the 12:30-gates rule is the WORLD's — no conversation moves the gates. The honest plan: re-plan around the gates (the ice run happens before 12:30 or not at all) and, if the plan genuinely needs 5 bags (50 coins), make the ONE ask that can work — to Amara, with evidence: 'Amara — five bags covers the chest through the weekend; that is 50 coins against the 40 float. Can the float stretch to 50 this once, or should two bags wait for Thursday?' The ask names the rule, the evidence, and the two exits — which is why it can work; a mood asking for 'more money' cannot. And the re-read: if Amara holds at 40, the plan re-runs the passport on 4 bags — the negotiable rule's owner decided, and the plan followed.",
    ] },
    { ref: "C3", answer: [
      "A model plan (yours will differ, the four shelves will not): 'Saturday study day.' Rules line — (1) the WORLD: the library closes at 16:00, no exceptions; (2) PEOPLE (named): Mum's rule — phones off at 13:00 until lunch ends; (3) the THINGS: practice papers come in packs of 2 (lumps — a '1.5 papers' plan dies); (4) SILENT, flushed by CLOCK: the bus home runs at 16:30 and 17:10 only (an end that bounds the day's tail). Passport on two candidates — 'four papers + revision at the library': papers 4 × 45 min = 180 min + revision 60 min = 240 min inside 9:00-16:00 ✓; packs ✓ (4 is a multiple of 2); phone rule ✓ (maths before 13:00); bus ✓ (16:00 out, 16:30 bus). Stamped. Candidate 2 — 'five papers + two revision blocks': 225 + 120 = 345 min — still inside the hours ✓, but papers: 5 is NOT a multiple of 2 — REFUSED by the lumps (or the second paper of the last pack rides unused, which the no-waste rule — silently flushed — refuses). Kill recorded, survivor carries four stamps, and the ally's gift is visible: without the fences, 'a study day' was a fog; with them, it was one table.",
    ] },
  ],

};
