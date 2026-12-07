// Course 5 (ps) — Module 1 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the pull, the aim, the hole — moving from listing to chaining to curing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Pull the facts from this note onto a two-column list, one line each, units worn: 'The milk van comes at 7:30. We bought 12 bottles on Monday at 2 coins each. Mr. Osei says the cold shelf holds about 40 bottles. The van driver sings.'", hint: "Three facts and one mood; the 'about' line needs its estimate mark." },
      { q: "B2. Name the wanted unknown, wearing its unit, for each: (a) 'how many bottles a week do we need at 4 bottles a day?'; (b) 'can the cold shelf hold the week's bottles?'; (c) 'when do we run out of the 12 bottles?'", hint: "(a) a count of bottles; (b) yes or no; (c) a day — three different units, three different wanteds." },
      { q: "B3. These lines arrived bare. Rewrite each so it passes the unit rule: 'van at 240'; 'legs 2.4, 1.8 and 3.1'; 'speed 12'; 'crates 7'.", hint: "Each number is a different kind of thing — kilograms, kilometres, a rate wearing two units, a count." },
    ],
    intermediate: [
      { q: "I1. Hunt this note fully — including the double-barrel and the distractor: 'Left at 9:05 with 14 kg of kit; the stall leg took 2.4 km and 12 minutes of traffic; the bakery leg is 1.8 km; the kit rides home empty at 9 kg.' Which lines serve the question 'how long to the bakery stop?', and which are idle?", hint: "One sentence hides two facts; one fact is true but serves a different question; the wanted eats a total and a speed." },
      { q: "I2. Build the helper chain, in dependency order, for: 'selling 12 buns an hour from 9:00, when do the 48 buns run out?' Name every helper and the wanted.", hint: "Helpers: the hourly rate is given; the stock is given; what helper is left? The wanted wears a time of day." },
      { q: "I3. Dry-run this chain and name the missing fact with its cure (ask or measure): 'what do 5 juice packs weigh, and do they fit beside 6 crates?' — knowns: pack 3 kg, crate 8 kg, van at 240 kg of a 300 kg limit.", hint: "Both weights are computable from the list; the hole is one line up: how many packs? Wait — re-read the question: it says 5. Check every ingredient before declaring a hole." },
    ],
    challenging: [
      { q: "C1. Full treatment, end to end: 'Rosa can carry 20 kg on her back. The juice order is 5 packs at 3 kg each; the buns are 4 trays at 4 kg each; her own bag and kit weigh 6 kg. Can she carry juice and buns together, and if not, which alone?' Produce: the list, the wanted, the helpers in order, the trace's idle lines, and the answer — worn in its unit.", hint: "The wanted is yes-or-no for the pair, and a second, smaller wanted hides inside 'if not' — the multi-question message, wearing a coat." },
      { q: "C2. The estimate that mattered: the cold shelf 'holds about 40 bottles' (unmarked) and Monday's 12 bottles sit on it. The week's need is 28 bottles (4 a day for 7 days). (a) What does the unmarked estimate let a solver assume? (b) The real shelf holds 34. Recompute the week's fit honestly. (c) What would the mark have prevented?", hint: "'About 40' invites assuming the 12 on it still leave room for 28; 12 + 28 = 40 exactly; the real shelf changes the answer." },
      { q: "C3. Design a note in the market's style: it must contain six sentences, one double-barrel, one true distractor, one mood, and exactly one missing fact for the question at the bottom. Then dry-run your own note, name the hole, and write the ask-or-measure sentence that cures it.", hint: "Borrow the shape of Rosa's note; make the question eat a fact that no sentence carries; the cure names the fact in one sentence." },
    ],
  },

  revision: [
    "The fact hunt reads every sentence for cargo — one line per fact, and a double-barrelled sentence earns two lines.",
    "The two-column list is KNOWN on the left, UNKNOWN on the right, one line per item, units on every line.",
    "The unit rule is absolute: a line without its unit is not finished, and a line that cannot name a unit was a mood.",
    "The source test marks every line: measured (someone observed it), rule (the world's plate), or estimate ('about' — to be firmed).",
    "The wanted unknown tops the unknown column — one per page, wearing the answer's unit.",
    "Helper unknowns are the quantities the solving passes through; they are built in dependency order, each when its ingredients exist.",
    "A distractor is a true fact no chain serves: marked, kept, not deleted — its question may come tomorrow.",
    "A missing fact is found by dry-running the chain; its cure is ask (a person knows) or measure (the world holds it) — never guess.",
    "The enough-to-start rule: hunt until one link runs, run it, and let the solving surface the rest.",
    "The re-read tallies which knowns the wanted actually ate — the question's true shape, measured in lines.",
  ],

  engineering: [
    "The two-column list is the bug report, done properly. Dee's team has a standing template — environment (known), expected (known, from the spec), observed (known), the actual ask (wanted) — and it is this chapter's columns with different names. The template's effect is the chapter's effect: reports stop being stories and become aimable pages. Engineers who 'just read the ticket' waste their first hour; engineers who hunt it write three lines that save the hour.",
    "Distractors are the analyst's daily fog. A real dataset has hundreds of true columns; the question eats four. The trace — from the wanted back through the chains — is exactly how a good analyst chooses a chart's axes and a report's tables: not 'what do we have?' but 'what does the question eat?'. The market's 14 kg bag has a hundred dataset cousins, and the mark-and-keep discipline (never delete; mark idle) is the data team's whole versioning habit in miniature.",
    "The missing fact with its two exits is the engineering interview's most-tested instinct. 'The API is slow' — a good candidate immediately dry-runs the chain (network? server? database?) and asks the ONE question the chain stops at ('slow since when?') instead of guessing at fixes. Senior engineers are visibly distinguished by this: their questions are holes in chains, nameable in one sentence. 'I need the version number' unblocks more work than an afternoon of speculation.",
    "Estimates marked 'about' are the config values of real systems — and the source test is the code review that asks 'who says so?' of every number. A capacity written as 40 when the system holds 34 is not a typo; it is an unmarked estimate that grew hard clothes. Production incidents have started from less. Dee's team marks every unmeasured value with a comment — 'estimated, verify' — and the comment is this chapter's estimate mark, wearing a keyboard.",
    "And the re-read is the retro's quiet ancestor. After a fix, the team asks which logged signals the diagnosis actually ate — and which dashboards sat idle for the tenth week running. Idle columns get pruned; eaten ones get alerts. The market's tally (six of eleven lines) is the same discipline at paper scale: a team that knows what its questions truly eat builds leaner systems, because every line it keeps has once been needed by a real chain.",
  ],

  answers: [
    { ref: "B1", answer: [
      "The list: van arrives — 7:30 (a fact, unit: a clock time); Monday's purchase — 12 bottles (count, unit: bottles); price — 2 coins each (a rate: coins per bottle); cold shelf capacity — about 40 bottles (an estimate — marked 'about', from Mr. Osei's eye, to be firmed). The singing driver: a mood, no unit, no line. Four fact lines, one mood — and the estimate mark is the line that earns its measurement appointment.",
    ] },
    { ref: "B2", answer: [
      "(a) Wanted: bottles — a count (the arithmetic will be 4 × 7 = 28 bottles a week, but the wanted line just says 'bottles needed for a week'). (b) Wanted: yes or no — a condition; the helpers (shelf capacity, week's need) will earn it. (c) Wanted: a day — 'when' questions wear moments, not counts (12 bottles ÷ 4 a day = 3 days, so 'Thursday' when solved from a Monday start). Three wanteds, three units — the top line of three different pages.",
    ] },
    { ref: "B3", answer: [
      "'van currently loaded: 240 kg' (kilograms — the subtraction's material); 'legs: depot→stall 2.4 km, stall→bakery 1.8 km, bakery→depot 3.1 km' (kilometres, and the directions matter — distances are not interchangeable); 'riding speed: 12 km/h' (a RATE — two units by design; stripping either breaks Rosa's bridge); 'crates that fit: 7' (a count of crates, whole — the constraint rides in the word 'whole'). Four lines, four kinds of unit, and every one of them now announces its own arithmetic.",
    ] },
    { ref: "I1", answer: [
      "The hunt: departure 9:05 (a fact — unit: clock time); kit weight OUT 14 kg AND kit weight HOME 9 kg (the last sentence hides two facts — a double-barrel of a sneaky kind: same object, two moments); stall leg 2.4 km AND 12 minutes (the classic double-barrel — two lines). Idle for 'how long to the bakery stop?': the kit weights (they serve a weight question, not a time question) and the 9:05 (only needed for 'when', not 'how long'). Eaten: 2.4 km + 1.8 km = 4.2 km to the bakery, and the 12 km/h speed line — wait, the note gives 12 MINUTES for 2.4 km, not the speed. The honest solving rebuilds the rate from the measured leg: 2.4 km in 12 minutes = 0.2 km/min = 12 km/h — the rate was hiding in the double-barrel all along. That is why the second fact mattered.",
    ] },
    { ref: "I2", answer: [
      "The chain: helper 1 — stock: 48 buns (given); helper 2 — the rate: 12 buns an hour (given); helper 3 — the time to sell out: 48 ÷ 12 = 4 hours; the wanted: WHEN do they run out — a time of day: 9:00 + 4 hours = 13:00 (if no break). Three helpers, one wanted — and the chain shows the question was one division wearing a clock.",
    ] },
    { ref: "I3", answer: [
      "The dry-run: juice weight = 5 packs × 3 kg = 15 kg (both ingredients present: the count is IN the question, the weight is on the list); crate load = 6 × 8 = 48 kg; room = 300 − 240 = 60 kg; the test: 48 + 15 = 63 kg of 60 — no, it does not fit. THERE IS NO HOLE: the trap was the phrase 'name the missing fact' — the chapter's own lesson turned back on its reader. The honest answer: dry-runs sometimes prove the chain is complete, and a solver who declares a hole without running the chain manufactures work that asking cannot fix.",
    ] },
    { ref: "C1", answer: [
      "The list: Rosa's back limit — 20 kg (rule: her shoulders); juice — 5 packs × 3 kg (rate and count); buns — 4 trays × 4 kg; bag and kit — 6 kg (measured). Wanted: yes-or-no for the pair — and, hiding in 'if not', a second wanted: which ALONE. Helpers: juice weight = 5 × 3 = 15 kg; bun weight = 4 × 4 = 16 kg; free back = 20 − 6 = 14 kg. The test: 15 + 16 = 31 kg of 14 — NO. Alone: juice 15 of 14 — NO, one kilo over; buns 16 of 14 — NO. The honest answer: she can carry NEITHER alone with the kit — the coat hid a harder truth than the question asked for, and the list earned it: drop the kit from the ride (the 6 kg was for another errand) and the buns ride (16 of 20) while the juice waits for the van. Idle lines: none — this question ate everything, which is why it felt big.",
    ] },
    { ref: "C2", answer: [
      "(a) The unmarked 'about 40' lets a solver treat 40 as fact: 12 bottles on it leave 28 of room — the week's need exactly — and the answer ships as a comfortable yes. (b) The real shelf holds 34: 34 − 12 = 22 bottles of room for a 28-bottle week — NO, six bottles short; the honest plan buys a second shelf slot, or the week's need re-plans (4 a day was a wish; the fit test says the shelf feeds 22). (c) The mark would have prevented the comfortable yes from shipping: 'about' invites a measurement BEFORE the plan rides on it — the difference between a check that costs a count and an incident that costs the week's milk.",
    ] },
    { ref: "C3", answer: [
      "A model note (yours will differ, the ingredients will not): 'The depot van comes Wednesday at 8:00 and Thursday at 10:00. Wednesday's van has 90 kg free and Thursday's has 40 kg. The juice order is 8 packs at 3 kg each, and the buns are 5 trays at 4 kg. Amara wants the juice fresh, so it should ride the day before market day.' The question at the bottom: 'can the juice and buns ride together, and on which van?' — the double-barrel is Wednesday's '8:00 and 90 kg', the mood is Amara's 'wants the juice fresh' (it carries a rule in disguise, so hunt it as a fact-with-a-source), the distractor is Thursday's 10:00 (true, and idle until the WHICH question is answered), and the missing fact is WHICH DAY IS MARKET DAY — no sentence carries it, and both the freshness rule and the van choice eat it. The cure sentence, by the rule (a person knows): 'Amara — which day is market day? I need one line for the van plan.' One hole, named and legally cured: the chapter, run end to end on a note of my own.",
    ] },
  ],

};
