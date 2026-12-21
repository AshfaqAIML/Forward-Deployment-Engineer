// Course 5 (ps) — Module 5 Chapter 6 content, part A: meta, objectives,
// familiar example, Lesson 1 (the because-chain: every step names its rule).
// Arithmetic verified in scripts/ps_m5_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Checking and Improving Solutions",
    chapter: "Explaining Why a Solution Works",
    coverTitle: "Explaining Why a Solution Works",
    coverMeta: [
      "Module 5 — Checking and Improving Solutions · Chapter 6 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Modules 1-5 — the whole book's spine, told as one sentence",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 5, Chapter 6: Explaining Why a Solution Works · FDE Academy",
    intro: {
      para: "Module 5 has taught an answer to be computed, checked, hunted, fenced, named, fenced again, compared and chosen. This last chapter teaches the final condition, the one that separates an answer from a solution: the answer must be EXPLAINABLE — not felt, not even merely verified, but sayable, from rule to reason, in sentences a stranger can walk. A checked answer convinces the checker; an explained answer convinces anyone — and the craft of convincing anyone is the craft this chapter builds.",
      para2: "The stall meets the explanation on the helper's first Saturday. Amara's niece, sixteen, first weekend job, stands at the counter while Amara serves the rush — and between customers, she asks the only question a stranger can ask: 'Why six crates?' Ben opens his mouth to say 'because the card says so' — and stops, because the card is a WHO, not a WHY, and Module 1 is sitting in the front of his mind. He takes the pad. 'Because the shelf needs 144 rolls for a festival Saturday. Because each crate holds 24. So 144 ÷ 24 = 6. Because six crates at 8 kilograms each ride at 6 × 8 = 48, and 48 sits far inside the 300-kilogram wall — so six crates is legal, safe and enough.' The niece looks at the pad, then at the shelf, then back — and says: 'So if the card said 168, it would be seven crates?' Seven. She has never packed a crate in her life, and she just ran the rule forward on a number she invented. That is what an explanation does: it hands the stranger the keys.",
      para3: "Three lessons carry the chapter and the module to its diploma. Lesson 1 builds the because-chain: the explanation as a chain of sentences, each naming the rule it rode, walked down the flow page. Lesson 2 builds the two tests that keep explanations honest: the stranger test (can they run it?) and the counter-example test (does it survive changed numbers?) — with the named assumptions both tests demand. Lesson 3 hangs the WHY LINE on the check page as its sixth and final element, recites the module's diploma, and walks the bridge to Module 6 — where problems stop being worded and start being MODELLED, and the numbers stop being given and start being chosen.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the craft — the because-chain, the stranger test, and the why line — because an answer you cannot explain is an answer you only half own, no matter how many times you have checked it.",
    workedIntro: "The worked examples explain three solutions end to end: the helper's first Saturday — the full because-chain, handed over in one pad; the change at the counter — the smallest explanation in the book, one line long; and the thirty-seven-crate rule — the explanation that survives changed numbers and names its own assumptions, all the way down.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what an explanation is, mathematically: a chain of sentences from the question's givens to the answer, each naming the rule it rode.",
    "Walk a because-chain: every step of a flow page read aloud with its rule named — 'because each crate holds 24, so 144 ÷ 24 = 6'.",
    "Tell a WHY from a WHO: 'the card says so' is authority; 'because 144 rolls at 24 a crate' is an explanation — and the difference matters.",
    "Run the stranger test: hand the explanation to someone who did not build it, and see if they can run it on a NEW number.",
    "Run the counter-example test: attack your own explanation with changed numbers — 'what if a crate held 20 rolls?' — and see what survives.",
    "Name the assumptions: a real explanation says what it takes for granted — crate holds 24, wall at 300 — so the stranger knows exactly what to re-check when the world moves.",
    "Say the difference between a story and a rule: an explanation tied to this morning's numbers is a story; one that survives changed numbers is a rule.",
    "Explain the reverse check as an explanation: 63 + 37 = 100 explains the change 100 − 37 = 63 — one line, both directions.",
    "Write the why line: the check page's sixth element — the because-chain, distilled to the lines a stranger can walk.",
    "Recite the module's diploma: the check page's six elements in one breath, from verdicts to the why line.",
    "Walk the bridge to Module 6: what modelling is, and why only checked-and-explained answers are safe to hand to the real world.",
  ],

  familiar: {
    paras: [
      "The festival Saturday after the rush, and the stall has a guest: Amara's niece, sweet sixteen, first weekend job anywhere, watching the empty crates stack the way only a newcomer watches anything — with the questions the experienced have forgotten how to ask. 'Why six crates?' she asks. Ben, warm from six modules, starts to say 'the card says so' — and hears Module 3 clear its throat. The card is a WHO: authority, trust, a stamp. The question asked for a WHY: a road, walked, in sentences. He has one; he built it at every step all morning; he has just never SAID it end to end. He takes the pad.",
      "'The card says the shelf needs 144 rolls for a festival Saturday — that number is from last year's festival crowd, and Amara re-read it at six. Each crate holds 24 — Mr. Osei's own packing line, counted crate after crate all season. So 144 ÷ 24 = 6 — the division asks: how many twenty-fours make one-forty-four? Six crates at 8 kilograms each ride at 6 × 8 = 48 kilograms, and the wall is 300, so the load is legal with room to spare. And the end-check: the shelf counts 144 by nine, or the morning is not done.' Six sentences, four rules, one number per sentence — and the niece, who has never packed anything, asks the question that grades every explanation in the world: 'So if it were 168 rolls, it would be seven crates? Because 168 ÷ 24 = 7?' Ben writes it: 168 ÷ 24 = 7 — she has the rule, not the answer.",
      "Dee, told the story that evening, calls it by its industry name. 'That is the whole of our craft in one pad,' she says. 'The code is the answer; the test is the check; the design document is the because-chain — and the new engineer who can run the system on a number they invented is the only evidence the document ever worked. We have a name for its absence too: the system nobody can explain is the system nobody dares touch — it runs on fear and retirements.' Tonight the problem book writes its last new page of the module: the WHY LINE — the because-chain, distilled — and the check page closes at six elements, complete, with a diploma.",
    ],
    transition: "We begin where every explanation begins: with the because-chain itself — the answer's whole story, told in rules.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The because-chain: every step names its rule",
      paras: [
        "This lesson builds the explanation itself. The because-chain as a walked version of the flow page, the explanation pattern that shapes it, and the three levels of owning an answer — computed, checked, understood. The helper's first Saturday is the specimen the whole chapter keeps returning to.",
      ],
      concepts: [
        {
          term: "The because-chain — the answer's whole story, in rules",
          what: "A BECAUSE-CHAIN is an explanation walked down the flow page: every step read aloud with the rule it rode named before its number — 'because each crate holds 24, so 144 ÷ 24 = 6 crates; because crates ride at 8 kilograms, so 6 × 8 = 48, and 48 sits inside the 300 wall'. The chain has three links, always: the GIVENS (what the world hands you, fresh), the RULES (the pattern cards the chain rides, each earned by Module 3's honest test), and the ANSWER (the last number, arrived at, named, and end-checked). A because-chain with a link missing is not a short explanation; it is a story with a hole.",
          why: "Because explanations are flow pages, spoken — and the flow page's whole architecture is explanation-shaped already: boxes hold what was done, arrows hold what fed what, and the bridge line has been naming rules since Module 4. The chain simply adds the third column the page never had: WHY each box was allowed to run. A worked chain is thus the most complete object this book builds — a solution that says what it did, what it fed, and why each step was legal, in one walk.",
          where: "Every solution worth handing over: the order, the change, the pay, the load, the wall check — and every design document in Dee's world.",
          connects: "The flow page (Module 4 — the chain's silent version); the bridge line (Module 4 — the because of the shortcut, one line long); the chooser's verdict (Chapter 5 — the because-chain's decision-shaped cousin: reasons, written).",
          how: "Walk the festival order's chain aloud, link by link: GIVEN — 'the card, fresh at six, says 144 rolls'; RULE — 'Mr. Osei's crates hold 24 (counted all season)'; STEP — 'so 144 ÷ 24 = 6 crates'; RULE — 'crates ride at 8 kilograms'; STEP — 'so 6 × 8 = 48 kilograms'; RULE — 'the wall is 300'; CHECK — '48 sits inside it'; END — 'the shelf counts 144 by nine'. Eight spoken lines, three rules named, one answer earned — and the listener now holds the morning's entire logic in the order it ran.",
        },
        {
          term: "Why, not who — authority is not an explanation",
          what: "WHY, NOT WHO is the chain's first discipline: 'the card says so', 'Amara says so', 'we always do it this way' are answers about AUTHORITY, not about REASON — they tell the listener whom to trust, not how the world works. The tell is structural: an authority-answer cannot be run forward on a new number, cannot be counter-exampled, and dies with its authority. 'Why six crates?' — 'because 144 rolls at 24 a crate makes 144 ÷ 24 = 6' runs forever, on every number the world hands it, whoever is standing there.",
          why: "Because the module's whole arc has been moving trust from persons to structures: the pattern deck moved trust from Amara's memory to tested cards; the check page moved it from feelings to verdicts; and the because-chain moves it from the card's stamp to the rule itself, spoken. Authority-answers are not worthless — they are efficient shorthand among people who share the trust — but they do not EXPLAIN, and the market that only has them is one retirement away from a system nobody can run, which is Dee's warning verbatim.",
          where: "Every 'because the card says' at the stall; every 'because the doc says' in a code review; every 'we have always' anywhere.",
          connects: "Module 3's honest test (the stamp earns the trust the chain then spends); the trap deck's paste (the familiar answer is an authority-answer wearing yesterday's coat); Chapter 5's freshness (authority ages — rules and sources both need dates).",
          how: "Convert the stall's three most-used authority-answers into why-answers, on one pad: 'why 40 in the float?' — the authority version is 'the card says 40'; the because version adds the reason the rule exists: 'because mornings break big notes, and the 40 covers about an hour of change before the first bank run — the card records the reason, the till counts it before the shutters rise.' 'Why 3 coins a stop?' — 'because the route's pay card was priced when stops took about ten minutes, and 3 × 12 = 36 for an ordinary Saturday matched the day's honest pay.' Each conversion hands the listener the rule's REASON — which is what lets them re-choose when the reason expires, exactly as Chapter 5 taught.",
        },
        {
          term: "The three levels of owning an answer — computed, checked, understood",
          what: "THE THREE LEVELS of owning an answer: COMPUTED — you got the number (Module 2's world: the operation ran); CHECKED — you verified it (this module's world: roads walked, verdicts written); UNDERSTOOD — you can say WHY it is right, in a chain a stranger can walk, and they can run it forward on numbers you never saw (this chapter's world). Each level includes the ones before it: an understood answer is automatically a checked answer, because the chain's links ARE checks; but the reverse does not hold — a checked answer can hide inside its checker forever.",
          why: "Because the levels have different failure modes, and only the third is portable. A computed answer fails when the arithmetic does; a checked answer fails when the checks are stacked; an understood answer fails only when the world moves — and its named rules say exactly WHICH world-movement breaks it, which makes even its failure informative. That is why Dee's teams promote on the third level: the engineer who can explain the system can also fix it at 3 a.m., extend it on Friday, and hand it over without fear — the three things authority-answers cannot survive.",
          where: "The market's every answer, at whichever level it currently lives; every codebase, at whichever level its docs live.",
          connects: "The book's whole arc (Modules 1-2 computed, 3-4 structured, 5 checked, and this chapter understood); the stranger test (next lesson — the third level's exam); the diploma (Lesson 3 — the check page's six elements are the second level's toolkit; the why line is the bridge to the third).",
          how: "Grade three answers honestly: 'the change is 63' — computed by subtraction, checked by 63 + 37 = 100, UNDERSTOOD when you can say 'because the goods and the change must rebuild the note: 37 + 63 = 100, whatever the goods cost — the change is whatever makes the sentence true'. 'Six crates' — computed, checked four ways in Chapter 1, understood when the niece runs 168 ÷ 24 = 7 on a number from her own head. 'The till floats at 40' — computed by no one, checked every morning, understood only when the reason the rule exists is spoken. Most markets live on level one with a few level-twos; the diploma is level three, held.",
        },
        {
          term: "The recite — the chain said in one breath",
          what: "THE RECITE is the because-chain, compressed to its load-bearing skeleton and said in one breath — the market's memory form of an explanation: '144 on the card, 24 in a crate, six crates; 8 kilograms each, 48 on the load, 300 is the wall — legal; shelf counts 144 by nine.' The full chain is for handing over; the recite is for running the morning — and knowing both is knowing the difference between explaining to a stranger and reminding yourself, which is the difference between teaching and rehearsing.",
          why: "Because every artefact in this book has had a recite (the plan line, the four questions, the diploma lines of Module 4), and the reason is always the same: under pressure, the mouth runs the skeleton, and the skeleton must be short enough to survive a rush. But the recite is honest only if the full chain exists behind it — a skeleton with no body is exactly the authority-answer of the previous concept: 'six crates, always' is a recite whose chain died, and the market that forgets the difference is the market that orders five crates on festival Saturdays.",
          where: "Morning rushes, van bays, pay evenings — every page's spoken form; the fire-drill version of every system in Dee's world.",
          connects: "Module 4's diploma (the flow page's recite — this chapter's diploma is its sibling for the check page); the check line (Chapter 1's recite-length checking); the bridge to modelling (Lesson 3 — Module 6 opens with the recite of the whole book, and the because-chain is its spine).",
          how: "Build the recite from the chain by keeping one number per link and cutting every word that is not load-bearing: CHAIN — eight lines, four rules named; RECITE — '144 on the card, 24 a crate, six crates; eight a kilogram, 48 on the load, wall at 300; shelf counts 144 by nine.' Then test the recite honestly: the niece can run the chain on her own numbers — the recite is only for the one who already owns it, and pretending otherwise is the trap deck's oldest card wearing the newest coat.",
        },
      ],
      figure: {
        file: "ps_m5_ch6_fig1_because.png",
        caption: "Figure 5.16 — The because-chain, walked: the festival order's flow page redrawn as a staircase of spoken sentences, each step holding three things — the GIVEN (144 on the card, fresh at six), the RULE (crates hold 24, counted all season), and the STEP (so 144 ÷ 24 = 6 crates) — the stairs descending through the load rule (crates ride at 8 kilograms, so 6 × 8 = 48, inside the 300 wall) to the end-check (the shelf counts 144 by nine); beside the staircase, the niece's question drawn as the chain's diploma: 'so if it were 168 rolls — 168 ÷ 24 = 7 crates?' — a stranger running the rule on a number from her own head, stamped THAT IS WHAT EXPLAINING IS.",
        reading: [
          "Reading the picture: each stair carries three labels — given, rule, step — and the three labels are the chapter's whole grammar: an explanation is givens, rules and steps, in that order, with nothing left unnamed.",
          "Read the staircase top to bottom and notice it is the flow page rotated into speech: the boxes became sentences, the arrows became 'so's, and the bridge line became the stair's every rule, spoken.",
          "Read the niece's question at the bottom as the only grade an explanation can earn: a stranger, a new number, the rule run forward — 168 ÷ 24 = 7 — and the answer's ownership transferred in one sentence.",
        ],
      },
      exercise: {
        title: "Exercise — Build and hand over the pay chain",
        task: "Rosa's festival pay: 15 stops (per the ticked sheet, today) at 3 coins a stop (per the pay card, tested all season). Part one: build the full because-chain — givens, rules, steps, checks — ending in the envelope's honest number. Part two: compress it to the recite, one breath. Part three: run the stranger test on yourself — write the question a newcomer would ask that grades the handover, and the answer the chain gives them.",
        hint: "Part one: givens — the sheet's 15 ticks, fresh; the card's 3 coins a stop, stamped. Rule — pay is per stop, so 3 × 15 = 45. Check — the envelope counts 45, and the sheet re-reads 15. Part two: one number per link. Part three: the newcomer's question starts 'so if the route had...' and ends with a number they invented.",
        solution: [
          "The chain: GIVEN — 'the ticked sheet reads 15 stops, ticked today, Rosa's own hand'; RULE — 'the pay card says 3 coins a stop, priced when stops took about ten minutes, and it has held all season'; STEP — 'so the pay is 3 × 15 = 45 coins'; CHECK — 'the envelope counts 45, and the sheet re-reads 15 before it is sealed'; END — 'the pay matches the stops as driven, not as planned.' Five sentences, two rules, one earned answer.",
          "The recite: 'fifteen ticks, three a stop, forty-five in the envelope; the sheet rules, the card prices, the pay counts.' One breath, three numbers, no authority anywhere in it.",
          "The stranger's grading question: 'so if the route had run 18 stops, the pay would be 3 × 18 = 54 coins?' — and the chain answers it without the chain's builder present, which is the whole point: the newcomer now holds the pay rule the way the niece holds the crate rule — runnable, forward, on numbers from their own head.",
        ],
      },
    },
  ],

};
