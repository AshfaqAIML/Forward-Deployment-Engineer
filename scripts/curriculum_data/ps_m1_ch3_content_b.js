// Course 5 (ps) — Module 1 Chapter 3 content, part B: Lesson 2
// (wanted and helper unknowns, the distractor, the missing fact) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The unknown side: wanted, helper, distractor, missing",
      paras: [
        "The known column is filled; this lesson works the other one. The wanted unknown (what the answer wears), the helpers (what the solving passes through), the distractor (the true fact that earns no line), and the missing fact (what the note should have said and did not).",
      ],
      concepts: [
        {
          term: "The wanted unknown — the answer's own unit",
          what: "THE WANTED UNKNOWN is what the underlined question actually asks for — the answer's unit made into a line: 'crates more' for the van question, 'minutes' for Rosa's round, 'yes or no' for Rosa's scrawl ('can the juice ride?'). It sits at the TOP of the unknown column, and everything else there is subordinate to it. The discipline: only ONE wanted unknown per page — a question with two wanteds is two questions (Chapter 2's multi-question message), and each gets its own line and its own solving. The wanted unknown is also the list's target: when a line in the known column cannot possibly serve the wanted, it is a distractor candidate; when the wanted is clear, 'serving' becomes checkable.",
          why: "Because the wanted unknown is what turns a page of lines into an AIMED page. Chapter 2 caught the wrong-question trap at the question; this concept carries the correction into the list: the solver can now check every fact against a target. The one-wanted rule also prevents the honest beginner's overload — pages that try to answer three things at once answer none. The market's version: Rosa's scrawl wanted yes-or-no; the crates-more question wanted crates; two pages, two wanteds, both clean.",
          where: "The top of every unknown column; the ticket's acceptance criteria; the request that finally says what success looks like.",
          connects: "The underlined question (the wanted's source); the helper unknowns (the column's rest); the distractor (the knowns that fail the target test).",
          how: "Name the wanted for two questions, aloud, unit first: 'how many more crates fit?' — wanted: crates (a count). 'Can the juice ride with the rolls this week?' — wanted: yes or no (a condition). Two wanteds, two pages, each aimed.",
        },
        {
          term: "The helper unknowns — the unknowns that become knowns",
          what: "A HELPER UNKNOWN is a quantity the question never asked for but the solving must pass through: the van question's helpers are the room remaining (300 − 240 = 60 kg) and the juice's weight (3 packs × 3 kg = 9 kg) — nobody asked for either; the crates answer eats both. Helpers form a CHAIN when the problem is longer: the juice weight feeds the room test, which feeds the yes-or-no. The chain's discipline is ORDER: a helper is built only when its ingredients are on the known list (the juice weight waits until '3 packs' arrived from Rosa). The unknown column therefore works top-down for reading (wanted first) and bottom-up for solving (helpers built in dependency order) — and writing the chain in the margin is the plan's first draft.",
          why: "Because helpers are why long problems are long, and named helpers are why they stop feeling long. The beginner sees 'a hard problem'; the trained eye sees 'two helpers and a wanted' — three small answers in a row. The chain also dignifies the middle work: the 60 kg is not a detour, it is the road. Dee's version: 'every multi-step bug fix is a helper chain — reproduce it, find the bad commit, test the fix; the report only wants the last one, but the first two are the road.'",
          where: "Every multi-step problem from here on; the recipe that wants 'total cost' through 'each ingredient's cost'; the module that wants 'deploy ready' through 'tests green'.",
          connects: "The wanted unknown (the chain's head); Chapter 5's parts (the chain, written as sub-questions); Module 2's step-by-step solving (the chain, executed).",
          how: "Write the van chain in the margin, in dependency order: juice weight (needs: packs × pack weight) → room remaining (needs: limit − load) → the fit test (needs: both) → the wanted (crates that still fit beside the juice). Four links, two helpers, one target: the problem's whole road, visible.",
        },
        {
          term: "The distractor — true, printed, and not needed",
          what: "A DISTRACTOR is a fact that is genuinely true, genuinely printed in the note — and genuinely not needed for THIS question. Rosa's 14 kg bag is the type: a real fact, a real line candidate, and a weight that no part of the juice-and-rolls question eats. Distractors are not lies and not noise (the radio sentence was noise); they are true facts pointed at a DIFFERENT question — the 14 kg would matter for 'can Rosa lift the bag?', not for the van's limit. The distractor test: trace from the wanted unknown back — if no chain from wanted to solving passes through the fact, it earns no arithmetic. Note the honesty rule: distractors stay on the LIST, marked or set aside — they are not deleted, because the question may change and a deleted fact is expensive to re-hunt.",
          why: "Because distractors are the working world's most common confusion source: exam problems plant them on purpose; real notes plant them by accident (every note written across several questions mixes its audiences). The beginner who cannot yet trace chains either uses everything (a page of pointless arithmetic) or freezes (too much material). The trace is the middle way: wanted first, chains second, and the facts the chains skip get a quiet mark — not gone, not used.",
          where: "Every exam stem with a decoy number; every note written for three questions at once; every dashboard column nobody's question ever reads.",
          connects: "The wanted unknown (the trace's start); the helper chain (the trace's path); the enough-to-start rule (Lesson 3: what the trace lets you stop carrying).",
          how: "Trace the van question, aloud, fact by fact: 240 kg — on the chain (limit minus load) ✓; 300 kg ✓; 8 kg per crate ✓; 3 kg per pack ✓; 3 packs ✓; the 14 kg bag — no chain passes through it: distractor, marked, kept; the radio — noise, never was a fact. One fact set aside, five on the chain: the page is aimed.",
        },
        {
          term: "The missing fact — ask it, or measure it",
          what: "A MISSING FACT is the material the solving needs and the note never gave: Rosa's scrawl needed the juice pack COUNT, and no sentence carried it. Missing facts are found by dry-running the chain: walk it helper by helper and stop at the first ingredient that is not on the known list — there is the hole. The cure has two arms, and the choice matters: ASK (a person holds the fact — 'how many packs are we sending?') or MEASURE (the world holds the fact — weigh the packs, read the plate, time the leg). Asking is for things people know; measuring is for things the world knows; guessing is for NEITHER. The missing fact is also the honest list's biggest win: it converts a vague worry ('something is missing') into one nameable line ('the pack count') with one nameable cure.",
          why: "Because 'something is missing' is where beginners stall longest — the fog of incompleteness with no handle. The dry-run names the hole exactly, and the ask-or-measure rule gives the hole exactly two exits, neither of which is staring at the page. The rule also builds the working world's most respected habit: the person who says 'I need one number — how many packs?' sounds competent in any room, because the request PROVES the chain was run. Dee's version: 'I never file a ticket that says it does not work; I file the missing line — version number, browser, timestamp — the one sentence that unblocks the chain.'",
          where: "Every note that stopped one sentence short; the recipe missing the oven temperature; the ticket missing the version; the plan missing the deadline.",
          connects: "The helper chain (the dry-run's path); Chapter 1's four troubles (the missing fact is trouble type 1, now with a cure); the enough-to-start rule (the list waits for the hole's cure, or shrinks its question).",
          how: "Dry-run Rosa's chain and hit the hole, aloud: juice weight needs packs × 3 kg — packs? Not on the list. HOLE, named: the pack count. Cure: ASK (Rosa knows) — 'how many packs?' Three packs, the hole closes, the chain completes: 9 kg of juice, 60 kg of room, and an honest no.",
        },
      ],
      figure: {
        file: "ps_m1_ch3_fig2_sort.png",
        caption: "Figure 1.8 — Sorting the unknown side: the wanted unknown on top ('do juice and rolls fit? — yes or no'), the helper chain beneath it in dependency order (packs × 3 kg → juice weight; 300 − 240 → room left; both → the fit test); the distractor marked and kept (the 14 kg bag — a true fact serving a different question); and the missing fact's hole in the chain ('packs? — not on the list') with its two exits printed: ASK (Rosa knows) or MEASURE (weigh them) — never guess.",
        reading: [
          "Reading the picture: the top panel is the unknown column aimed — one wanted, two helpers, arrows showing the order the solving will build them.",
          "Read the side panel as the filter: the distractor in its holding bay — kept, marked, not deleted — with the trace that set it aside drawn faintly (no chain passes through).",
          "Use the bottom panel as the repair: the chain with its hole circled and the two legal exits — ask, measure — and the illegal one crossed out: guessing.",
        ],
      },
      exercise: {
        title: "Exercise — Wanted, helpers, distractor, hole",
        task: "Part one: name the wanted unknown, wearing its unit, for: (a) 'how long is Rosa's round?'; (b) 'can the juice ride this week?'. Part two: write the helper chain for (a), in dependency order, from Rosa's facts (2.4 + 1.8 + 3.1 km legs; 12 km/h riding speed). Part three: dry-run the chain for 'what does one roll crate plus one juice pack weigh?' against the known list — which line is missing, and what is its cure: ask or measure?",
        hint: "Part two: legs first (the total), speed second, minutes last. Part three: the crate and pack weights are on the list — read the question again: WHICH crate, WHICH pack? The hole is smaller than it looks.",
        solution: [
          "(a) Wanted: minutes (or hours — Rosa thinks in minutes; the unit was Chapter 2's, and it heads the unknown column). (b) Wanted: yes or no — a condition, not a count; the solving will EARN the yes-or-no through the helpers, but the top line says what the answer wears.",
          "The chain for (a), in order: (1) total distance — the three legs, one helper: 2.4 + 1.8 + 3.1 = 7.3 km; (2) the speed line — 12 km/h, already known (a rate wearing two units); (3) the time helper — 7.3 ÷ 12 ≈ 0.608 h; (4) the wanted — 0.608 × 60 ≈ 36.5 minutes. Three helpers deep before the wanted: the round's length was never one step, and the chain shows why it never felt like one.",
          "The dry-run and its honest hole: 'one roll crate plus one juice pack' wants crate-weight + pack-weight — 8 kg + 3 kg = 11 kg, both lines ON the list. The trap was the question's wording, not the list: 'which crate, which pack' — all crates weigh alike here, so there is no hole at all. The lesson inside the lesson: dry-run before you declare a missing fact — a misread question manufactures holes that asking cannot fill.",
        ],
      },
    },
  ],

  terminology: [
    ["Fact", "A piece of information with a number and a unit, or a clear state — '2.4 km', not 'a long way'."],
    ["Fact hunt", "Reading a note sentence by sentence to pull every fact out onto the page — one line per fact."],
    ["Double-barrelled sentence", "One sentence hiding two facts ('2.4 km and takes 12 minutes') — it earns two lines."],
    ["Two-column list", "The chapter's artefact: KNOWN on the left, UNKNOWN on the right, one line per item, units on all."],
    ["Known line", "A caught fact, written with its unit and its source: measured, rule, or estimate."],
    ["Unit rule", "No bare numbers on the list — a line without its unit is not finished."],
    ["Source test", "The trust question for every line: who says so, and how do they know?"],
    ["Measured fact", "A fact from someone's direct observation — Rosa's distances, the morning's clock."],
    ["Rule fact", "A fact that is a rule — the van's 300 kg plate, the pack sizes."],
    ["Estimate", "A soft line marked 'about' — treated as a fact at your peril; measure it when it matters."],
    ["Wanted unknown", "What the underlined question asks for — the answer's unit, sitting at the top of the unknown column."],
    ["Helper unknown", "A quantity nobody asked for but the solving passes through — the room remaining, the juice's weight."],
    ["Helper chain", "The helpers in dependency order, each built only when its ingredients are on the list."],
    ["Distractor", "A true, printed fact that no chain serves — marked and kept, not deleted."],
    ["Trace", "Walking back from the wanted unknown through the chains to see which facts are eaten — and which are not."],
    ["Missing fact", "Material the chain needs and the note never gave — found by dry-running the chain."],
    ["Dry-run", "Walking the helper chain on paper, stopping at the first ingredient that is not on the list."],
    ["Ask or measure", "The two legal cures for a missing fact: ask a person who knows, or measure the world — never guess."],
  ],

};
