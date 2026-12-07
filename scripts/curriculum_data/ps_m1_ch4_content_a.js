// Course 5 (ps) — Module 1 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (what a constraint is; the limit words).
// Arithmetic verified in scripts/ps_m1_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Problems",
    chapter: "Identifying Constraints",
    coverTitle: "Identifying Constraints",
    coverMeta: [
      "Module 1 — Understanding Problems · Chapter 4 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-3's list — now line 4: the rules that bind the solving",
      "Date: 5 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 1, Chapter 4: Identifying Constraints · FDE Academy",
    intro: {
      para: "The list has its facts and its wanteds; this chapter fills the page's fourth line — the RULES. A constraint is any limit that shrinks the set of acceptable answers: the van carries AT MOST 300 kilograms; the float holds 40 coins; StallLine takes orders from 8:00 to 12:00; crates ride WHOLE. Constraints are everywhere once named, and they do the beginner's least expected work: they KILL answers — 37.5 crates is perfect arithmetic and an impossible load — and they are the reason a mathematically correct plan can still break a promise. The chapter opens with Mr. Osei's loading morning, where the arithmetic said yes and the van said no.",
      para2: "The stall supplies the taxonomy, as always. Some constraints come from the WORLD (the van's plate; the chest's shelf; the closing bell). Some come from PEOPLE (the 40-coin float; the cold-juice promise; the market's opening hours). Some come from the THINGS THEMSELVES (crates ride whole; bottles come in packs of 6; the day has 24 hours). The limit words announce most of them — at most, at least, no more than, exactly, between, whole — and the ones without words hide in plain sight until the killed answer finds them. Mr. Osei's morning: 300 ÷ 8 = 37.5 crates allowed by division; 37 loadable by the world; and the half-crate, quietly, never.",
      para3: "Three lessons carry the chapter. Lesson 1 defines the constraint and teaches the limit words — the vocabulary that turns hidden rules into listed lines. Lesson 2 shows the killed answer: how constraints remove answers the arithmetic allows, and why finding the rules line BEFORE solving is the cheap order. Lesson 3 makes the constraint list a working tool — several rules at once, the hidden ones flushed out, and the turn that experienced solvers know: a constraint is not the enemy of solving but its ally, shrinking the search until the plan fits the world it must live in.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The list serves one skill — seeing the rules that bind an answer before trusting it — and every term is a tool for that seeing.",
    workedIntro: "The worked examples run Mr. Osei's morning and the week's rules: a paragraph of limit words found and sorted; the van loading planned inside its 300 kilograms (with the half-crate killed on paper, not on the ramp); and the two-constraint morning — the van AND the float — where the plan that fits one rule and breaks the other gets caught before it costs anything.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a constraint IS: any limit that shrinks the set of acceptable answers.",
    "Name the three sources: the world (the van's plate), people (the float, the promise), the things themselves (whole crates, packs of 6).",
    "Find the limit words: at most, at least, no more than, exactly, between, whole.",
    "Sort a note's sentences into facts (Chapter 3's lines) and constraints (this chapter's rules line).",
    "Explain the killed answer: 37.5 crates allowed by division, 37 loadable by the world.",
    "Test an answer against its constraints: feasible (fits the rules) or infeasible (breaks one).",
    "List constraints BEFORE solving — the cheap order — and catch the hidden ones (whole, shelf life, closing time).",
    "Check a plan against TWO constraints at once (the van AND the float) without letting either slip.",
    "Say what a rule fact is on the list (Chapter 3's source test) and how it becomes a constraint line.",
    "Use constraints as allies: each rule shrinks the search — the plan fits the world because the world wrote the rules.",
    "Fill the problem book's line 4 with honest rules, then re-read the answer against them before shipping.",
  ],

  familiar: {
    paras: [
      "Thursday is loading day, and Mr. Osei stands at the ramp with his clipboard. 'Three hundred kilograms,' he says, tapping the van's plate. 'That is the van, not a suggestion.' Ben has the numbers ready — he has been feeding the two-column list all week — and the arithmetic is friendly: 300 ÷ 8 = 37.5 crates of rolls. 'Thirty-seven and a half,' he begins, and Mr. Osei is already shaking his head: 'Half a crate is two piles of twelve rolls and a broken promise. Whole crates. And the juice?' 'Twelve packs at 3 kg — thirty-six kilograms.' 'Then it is 37 crates, 296 kilograms, and 4 kilograms of your day left over. The van decides. It always decides.'",
      "The morning's second lesson costs less. Rosa, packing the till: 'We need ice for the chest. The bags are 10 coins. How many can we get?' Ben runs it: the float is 40 coins, so 40 ÷ 10 = 4 bags — and here the arithmetic and the rule agree for once: exactly 4, no killed answer, the constraint satisfied with nothing left over. 'Two rules, two mornings,' Dee says, passing with her laptop. 'The van's rule killed your half-crate. The float's rule fit your bags exactly. Same discipline both times: find the rule BEFORE the arithmetic, and the arithmetic answers to it.'",
      "And the third specimen is the quiet one — the rule nobody wrote down. StallLine takes orders 'from 8:00 to 12:00' — Dee built it that way because the stall's lunch handover needs the noon hour free. Friday, a customer tries to order at 12:15 and the app declines; the customer phones, annoyed; Ben almost promises 'next time it will take the order'. Dee stops him: 'That is not a bug — that is a CONSTRAINT. The rule is doing its job. The only failure would be an app that broke its own rule to please one order at 12:15.' Constraints, once named, stop feeling like obstacles and start feeling like the world's shape — and the solver's job is to fit inside the shape, not to argue with it.",
    ],
    transition: "We begin with the definition and its vocabulary: what a constraint is, and the words that announce one.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The rule that binds: what a constraint is, and the words that announce one",
      paras: [
        "This lesson defines the constraint, sorts its three sources, and teaches the limit words — the vocabulary that turns a hidden rule into a listed line.",
      ],
      concepts: [
        {
          term: "The constraint — any limit that shrinks the acceptable answers",
          what: "A CONSTRAINT is any rule that limits which answers are acceptable. The van's 'at most 300 kilograms' makes every load above 300 unacceptable; 'whole crates only' makes 37.5 unacceptable; the float's 40 coins makes a 5-bag purchase unacceptable; 'orders from 8:00 to 12:00' makes the 12:15 order unacceptable. The definition's key word is SHRINKS: without constraints, a question's answer set is huge (any number of crates, any spending, any hour); each constraint cuts the set down — and the solver's honest answer must come from the shrunken set, not the huge one. Constraints are facts with teeth: Chapter 3's list recorded them as 'rule facts' (the source test); this chapter gives them their work.",
          why: "Because the constraint is the difference between arithmetic and solving. Arithmetic asks 'what is the number?'; solving asks 'what is the number THAT FITS THE WORLD?' — and the world speaks in constraints. The beginner who skips this chapter's work ships answers that are numerically perfect and practically impossible: the half-crate, the five-bag float, the 12:15 order. Every one was arithmetic's yes and the world's no — and the world has the ramp, the till and the app.",
          where: "Every limit at work and at home: weight limits, budgets, hours, sizes, promises; every form field's rules; every app's validation message ('quantity must be a whole number').",
          connects: "The rule fact (Chapter 3's source test, promoted to a working line); the limit words (the constraint's announcer, next concept); the killed answer (Lesson 2: what constraints do).",
          how: "Collect Thursday's constraints in one breath, each with its teeth: 300 kg at most (bigger loads die); whole crates (halves die); 40 coins in the float (bigger buys die); orders 8:00 to 12:00 (late orders die). Four rules, four shrunken sets: the world's shape, spoken.",
        },
        {
          term: "The three sources — world, people, things",
          what: "Constraints come from three places, and knowing the source tells you how firm the rule is. FROM THE WORLD: the van's plate (300 kg — physics and engineering wrote it), the chest's shelf (it holds what it holds), the closing bell — firm, unarguable, and safe to build on. FROM PEOPLE: the 40-coin float (Amara's policy), the cold-juice promise (the stall's brand), the opening hours (Dee's design choice) — firm while the people hold them, changeable by the people, so worth re-reading when a plan strains against them (Amara CAN raise the float; nobody can raise the van). FROM THE THINGS THEMSELVES: crates ride whole (they are built whole), juice comes in packs of 6 (you cannot order half a pack), a day has 24 hours — structural, the quietest and most often forgotten. The rule's source is written on its line: '300 kg (the plate)', '40 coins (Amara's policy)'.",
          why: "Because the source tells the solver where flexibility lives. A plan that strains a PEOPLE rule has an honest extra exit — go back to the person ('Amara, can the float stretch to 50 for this week?') — while a plan that strains the WORLD has no such door; the plan must change. The beginner who treats every constraint as unarguable begs Amara to move the van's plate; the one who treats every constraint as negotiable breaks the promise. The source is the constraint's handle: knowing WHO or WHAT set it tells you which conversations can work.",
          where: "Every plan that strains: the budget (policy), the deadline (policy or physics?), the size limit (physics), the promise (brand).",
          connects: "The source test (Chapter 3: who says so?); the rules line (Lesson 2: where sources get written); the ask-or-measure rule (Chapter 3: the person-holding-facts, now the person-holding-rules).",
          how: "Sort Thursday's four by source, aloud, and mark the lines: 300 kg — the WORLD (the plate; no conversation moves it); whole crates — the THINGS (crates are built whole); 40 coins — PEOPLE (Amara's policy — a negotiable line, if the plan earns it); 8:00 to 12:00 — PEOPLE (Dee's design — changeable in code, never on a whim). Three sources, four lines, each with its handle.",
        },
        {
          term: "The limit words — the vocabulary of the rules",
          what: "Most constraints announce themselves in LIMIT WORDS, and this course works with six: AT MOST (300 kg — the ceiling; more dies); AT LEAST (12 bottles cold — the floor; fewer dies); NO MORE THAN (the twin of at most, softer in tone, same teeth); EXACTLY (4 bags — the fit; off-either-way dies); BETWEEN (8:00 and 12:00 — the band; outside dies); WHOLE (crates ride whole — halves die). The words are worth underlining exactly like Chapter 2's asking words: they are the question's OTHER half — the asking word aims the answer, the limit words fence it. A question fully read wears both: 'how many crates (asking word) fit at most 300 kg (limit word)?'",
          why: "Because the limit words are findable — a hunt, like the fact hunt, with its own vocabulary. The beginner reads 'at most 300 kg' as scenery; the trained eye circles it the way Chapter 2 circled HOW MANY. The words also carry their arithmetic hints: at most means the answer must be ≤; at least means ≥; between means a double check. And the words catch the SILENT constraint's cousins: 'no more than 4' and 'at most 4' are the same fence in different coats — recognizing both stops the beginner from hunting one coat only.",
          where: "Every rule ever written: signs ('no more than 8 items'), policies ('at least 2 days' notice'), specs ('between 8:00 and 12:00'), packaging ('serves exactly 4').",
          connects: "The asking words (Chapter 2's hunt — the question's aim); the constraints line (where circled limit words get written); the killed answer (Lesson 2: the words' teeth, felt).",
          how: "Underline Thursday's limit words, one pass, aloud: 'at most 300 kilograms' (ceiling); 'whole crates' (the whole rule); 'exactly 4 bags' (the fit); 'from 8:00 to 12:00' (between). Four circles, four fences — and the arithmetic has not started, which is the point.",
        },
        {
          term: "Fact or constraint? — the list's sorting question",
          what: "The list needs one more sorting question, and it is short: is this line a FACT (something that is so — 2.4 km, 12 minutes, 240 kg loaded) or a CONSTRAINT (something that BINDS — 300 kg limit, whole crates, 40 coins)? The test: facts describe the situation; constraints JUDGE the answers. The same number can wear either coat: '240 kg loaded' is a fact; '300 kg maximum' is a constraint; 'the chest holds about 24 bottles' is a fact about the chest that BECOMES a constraint the moment the question is 'how many bottles can we protect?'. The sort lands on the page as two families: the known column's facts (Chapter 3) and the new rules line's constraints — and the rules line, filled, is the problem book's line 4, upgraded from Chapter 1's one-liner to a full list with sources.",
          why: "Because the two families behave differently in the solving: facts are materials (they get used), constraints are judges (they get satisfied) — and a solver who uses a constraint as material (adding the 300 into a sum) or judges with a fact (declaring 240 kg 'too much' because it is a big number) commits the chapter's two signature errors. The sorting question also finishes Chapter 1's page check: beat three (limits, not wishes) now has a procedure — the rules line, sorted by source, underlined in limit words.",
          where: "The book's every page: line 2 (facts), line 4 (constraints); the spec's two sections ('current state' vs 'requirements'); the recipe's 'you have' vs 'you must'.",
          connects: "The rule fact (Chapter 3's mark, promoted); the rules line (line 4, filled); the killed answer (Lesson 2: the judges at work).",
          how: "Sort Thursday's lines with the test, aloud: '240 kg on the ramp' — fact (it is so); '300 kg limit' — constraint (it judges); '37 crates loaded' — fact (once loaded); 'whole crates only' — constraint. The half-crate: arithmetic's output, the judge's no — Lesson 2.",
        },
      ],
      figure: {
        file: "ps_m1_ch4_fig1_words.png",
        caption: "Figure 1.10 — The constraint and its vocabulary: the three sources drawn as shelves (THE WORLD: the van's plate, the chest's shelf · PEOPLE: the 40-coin float, the promise, the hours · THE THINGS: whole crates, packs of 6); the six limit words with their teeth (at most — ceiling · at least — floor · no more than · exactly — the fit · between — the band · whole — halves die); and the sorting question printed: facts describe, constraints judge.",
        reading: [
          "Reading the picture: the left panel is the shelf — three sources, each holding its rules, each with the handle its source gives (the world: no conversation moves it; people: the negotiable ones; things: the structural ones).",
          "Read the centre panel as the fence: six limit words, each drawn as the shape it cuts — a ceiling, a floor, a band, a single fit, a whole-number step.",
          "Use the right panel as the sort: two columns — 'it is so' (facts) against 'it judges' (constraints) — with Thursday's lines already sorted, and the half-crate standing at the judge's door.",
        ],
      },
      exercise: {
        title: "Exercise — Define, source, underline, sort",
        task: "Part one: say what a constraint is in one sentence, with one example not from the van morning. Part two: underline the limit words in this paragraph and name each one's kind: 'The chest keeps bottles between 2 and 6 degrees. At least 12 bottles must stay cold. The float holds exactly 40 coins. Rolls ride in whole crates.' Part three: sort these into fact or constraint, with source: 'the van is blue'; 'no more than 300 kg'; '12 packs ordered'; 'packs come in sixes'.",
        hint: "Part two: four limit words, four kinds — a band, a floor, a fit, a whole rule. Part three: 'the van is blue' is a fact with no teeth; 'packs come in sixes' is a constraint from the things.",
        solution: [
          "A constraint is any rule that shrinks the set of acceptable answers. A fresh example: 'the school bag must weigh at most 6 kg' — above 6, the answer (what rides) is unacceptable, whatever the arithmetic wanted to carry.",
          "The limit words, underlined and named: 'between 2 and 6 degrees' — BETWEEN (the band: colder or warmer dies); 'at least 12 bottles' — AT LEAST (the floor: fewer dies); 'exactly 40 coins' — EXACTLY (the fit: off either way dies — a hard rule for a float, and worth noticing that 'holds 40' alone would have been a ceiling); 'whole crates' — WHOLE (halves die). Four circles, four fences, before any arithmetic.",
          "The sort, with sources: 'the van is blue' — FACT, no teeth (it describes; nothing it judges); 'no more than 300 kg' — CONSTRAINT from the WORLD (the plate; unarguable); '12 packs ordered' — FACT (a count that is so; it will be material for the arithmetic); 'packs come in sixes' — CONSTRAINT from the THINGS (structural: you cannot order half a pack, which quietly kills any answer demanding 2.5 packs). Two facts, two constraints — and the page is honest about which lines judge.",
        ],
      },
    },
  ],

};
