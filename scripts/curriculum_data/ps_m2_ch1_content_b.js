// Course 5 (ps) — Module 2 Chapter 1 content, part B: Lesson 2
// (the chooser, the trap, two-step questions) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The chooser and the trap: structure, not surface words",
      paras: [
        "The four jobs are known; this lesson makes the choosing a TOOL. The chooser question that decides in ten seconds; the trap that catches word-matchers; and the two-step question, where two jobs arrive wearing one sentence.",
      ],
      concepts: [
        {
          term: "The chooser question — what is the question DOING?",
          what: "THE CHOOSER is one question, run before any arithmetic: 'what is the question DOING to the quantities — joining, removing, repeating, or sharing?' It is asked of the QUESTION, not of the numbers: the numbers tell you what to compute with, only the question tells you what to compute. Tuesday's five questions chose in seconds: day takings — piles into a whole (JOIN, addition); rolls against buns — a gap between two standing piles (REMOVE-comparison, subtraction); change on a note — a pile loses its price (REMOVE-take-away, subtraction); a tray's worth — every item carries the amount (REPEAT, multiplication); crates from rolls — equal groups counted (SHARE-grouping, division). Said out loud, each choosing takes two seconds and costs nothing; skipped, each costs an answer.",
          why: "Because the chooser is the difference between arithmetic that obeys you and arithmetic you guess at. The beginner's method is word-matching — see 'more', reach for plus — and the course's counter is job-matching: read what the question DOES, then let the operation follow. The chooser also front-loads the mistake: an operation chosen in two seconds can be re-chosen in two seconds; an answer computed in two minutes and trusted for two hours cannot.",
          where: "The first two seconds of every numerical question, at the stall, at school, at work; the top of every problem-book page's plan line.",
          connects: "The four jobs (Lesson 1's blades, now on one rack); the trap (next concept: why the chooser cannot be skipped); Module 1's test ('do I know the method?' — the chooser is its arithmetic cousin).",
          how: "Run the chooser on Tuesday's hardest line: 'how many more coins did rolls take than buns?' Say the doing aloud: 'two piles stand whole; the question measures the GAP between them' — remove, comparison costume, subtraction. 96 − 27 = 69 more coins. No number was touched before the job was named.",
        },
        {
          term: "The trap — surface words lie, structure does not",
          what: "THE TRAP is choosing the operation by the WORDS on the surface of a question instead of by the job underneath. 'HOW MANY MORE buns than trays?' contains the word MORE and shouts plus at a word-matcher — but two piles stand whole and a gap is measured: subtraction, 48 − 4 = 44. 'The rolls were SHARED between the two morning shifts' says shared but may only ask how many each shift got if the split is stated — read it. The trap's tell-tale is the word-question mismatch: signal words are CLUES from the question's clothes, structure is the question's body. The chooser reads the body; the trap reads the clothes.",
          why: "Because word-matching feels like reading and is not: it is reflex dressed as understanding, and it fails exactly on the questions that matter, where the words and the job disagree. The market's real questions are written by tired people in a hurry — Amara says 'more' meaning a gap, Rosa says 'each' meaning a group — and the solver who reads jobs survives every sloppy sentence, while the word-matcher falls into whichever trap the sentence happened to contain. Dee's version: 'the words are the customer's; the structure is the question's.'",
          where: "Every word problem ever written; every customer request describing numbers; every exam question that quietly tests reading.",
          connects: "The chooser (the tool the trap defeats); the asking-word discipline from Module 1, Chapter 2 (underline the question first); the unit check (next lesson: the answer's unit exposes a trapped choice).",
          how: "Spring the trap on purpose: 'how many MORE trays would fill the van?' — a word-matcher says subtraction because 'more means minus'? No: read the doing — the van's room must be filled by tray-shaped repeats: REPEAT the tray weight until the room runs out. The words said 'more'; the job was repeat-plus-a-rule. Setting the trap and springing it yourself, once, is worth a page of warnings.",
        },
        {
          term: "The two-step question — two jobs, one sentence",
          what: "THE TWO-STEP QUESTION hides two jobs inside one sentence, and the honest response is to name BOTH before running either. Tuesday's specimen: 'a customer buys three bottles of juice and pays with a 20-coin note — what is the change?' Step one is a REPEAT: every bottle carries 3 coins, so 3 × 3 = 9 coins owed. Step two is a REMOVE: the 20-coin note loses the 9 owed, so 20 − 9 = 11 coins change. Run in the wrong order (remove then repeat) or run once instead of twice (answering 17, the one-bottle change) is the classic two-step fault: the sentence is one, the jobs are two, and the chooser must run twice.",
          why: "Because the working world's questions are almost never one-step: every bill, every discount, every 'and then' smuggles a second job in. The discipline — NAME both jobs before RUNNING either — protects against the half-answer that is worse than a wrong answer, because 17 coins is honest arithmetic for a question that was not asked. Module 1's four troubles named this shape: a two-step question usually hides as an unclear question until it is read as two steps.",
          where: "Every multi-item sale and change question; every 'buy then split'; every price-then-total; Rosa's whole-round time (travel then stops); every invoice.",
          connects: "The operation chain (next concept: steps linked by named outputs); Chapter 2 of this module (step-by-step, where chains grow long and honest); Module 1's plan line (the chain IS the plan, grown up).",
          how: "Name both jobs before touching numbers: 'three bottles, 20-coin note' — step one repeat (3 × 3 = 9 owed), step two remove (20 − 9 = 11 change). Then the check that fits a chain: run it backwards — 11 + 9 = 20, the note; 9 ÷ 3 = 3, the price per bottle. The sentence was one; the chooser ran twice; the chain hangs together.",
        },
        {
          term: "The operation chain and its named outputs",
          what: "THE OPERATION CHAIN writes the chosen jobs as steps linked by NAMED OUTPUTS: not 'add it up' but 'rolls: 96 × 1 → roll coins 96; buns: 27 × 2 → bun coins 54; juice: 36 × 3 → juice coins 108; join: 96 + 54 + 108 → day total 258'. Every arrow is a job; every output is a NAMED THING (roll coins, day total, change) — never a bare number. The naming is the discipline: a chain whose steps say only '96, 54, 108, 258' cannot be checked, because the checker cannot ask 'is 54 the bun coins?' of an unnamed 54. Named outputs turn arithmetic into a story the page can audit.",
          why: "Because chains are how every real computation runs, and unnamed chains are where real errors hide: a colleague can check 'roll coins 96, bun coins 54, juice coins 108 — day total 258' in five seconds, but a column of bare numbers takes minutes and still hides slips. The naming also MAKES the two-step discipline physical: an unnamed step is a step that skipped its chooser, and on the page it shows as a number with no name — visible, fixable, honest.",
          where: "The plan line of every problem-book page from tonight forward; every worked example in this course; the receipt line of every stall sale; every engineer's calculation log.",
          connects: "Module 1's five lines (the chain upgrades the plan line); Chapter 2 (chains grown long: the step-by-step strategy); Module 4 (conditions decide BETWEEN chains); Module 5 (the check discipline, run on named outputs).",
          how: "Write Tuesday's takings as the chain, names first: 'roll coins = 96 × 1 = 96; bun coins = 27 × 2 = 54; juice coins = 36 × 3 = 108; day total = 96 + 54 + 108 = 258'. Read it aloud once: the reading IS the check — every name answers 'what is this number?' and nothing dangles.",
        },
      ],
      figure: {
        file: "ps_m2_ch1_fig2_chooser.png",
        caption: "Figure 2.2 — The chooser at work and the trap disarmed: the chooser question ('what is the question DOING — joining, removing, repeating, sharing?') fed by Tuesday's five questions with their verdicts; the trap panel ('how many MORE buns than trays?' — the word MORE baiting plus, the job measuring a gap: 48 − 4 = 44); and the two-step sale chained with named outputs (bottles owed 3 × 3 = 9 coins → change 20 − 9 = 11 coins), each arrow a job, each output a named thing.",
        reading: [
          "Reading the picture: the left panel is the chooser as a junction — one question in, four job-roads out, Tuesday's five questions stamped with their verdicts at the exits.",
          "Read the centre panel as the trap, sprung: the question printed with its bait word circled in red ('MORE'), the word-matcher's wrong road (plus) crossed out, and the honest road (the gap) drawn — words on the surface, job underneath.",
          "Use the right panel as the chain: the two-step sale as two linked boxes with named outputs between them — owed 9 coins, change 11 coins — and the backwards check drawn underneath as reversed arrows (11 + 9 = 20), the undo partnership that Chapter 3 will promote into a whole strategy.",
        ],
      },
      exercise: {
        title: "Exercise — Chooser, trap, chain",
        task: "Part one: run the chooser on four questions and name the job and operation for each: (a) 'The day's takings were 258 coins and the float was 40 — what did the till hold at close?' (b) 'A crate of rolls is 24 rolls at 1 coin — what is the crate worth?' (c) 'Rosa rode 7.3 kilometres in all — her three legs were 2.4, 1.8 and 3.1' (say what the question is doing, not the answer). (d) 'The 36 bottles are packed 6 to a pack — how many packs?' Part two: write one question where the word 'more' baits plus but the job is subtraction, and one where 'each' hides a repeat. Part three: chain the picnic sale — 'two rolls and one bun, paid with a 20-coin note' — with both jobs named before running.",
        hint: "Part one: (a) two piles into a till — join, 258 + 40 = 298. (b) every roll carries 1 coin — repeat, 24 × 1 = 24. (c) three legs into one round — join (the round total is GIVEN here; the job is still joining, and noticing that is the point). (d) bottles dealt into equal packs — share-grouping, 36 ÷ 6 = 6 packs. Part three: repeat first (the items' total), remove second (the note's change).",
        solution: [
          "The chooser, four times: (a) JOIN — till at close is the two piles together: 258 + 40 = 298 coins. (b) REPEAT — twenty-four items each carrying 1 coin: 24 × 1 = 24 coins per crate. (c) JOIN in the DOING, though the total is already given: the question that made 7.3 was legs joined — and noticing that a given number was once somebody's answer is itself a chooser skill. (d) SHARE, grouping costume — 36 bottles dealt into groups of 6, groups counted: 36 ÷ 6 = 6 packs.",
          "My two trap questions: 'MORE' baiting subtraction — 'how many more crates does the van hold than the storeroom?' (two standing piles, a gap measured: subtraction, whatever 'more' suggests about adding). 'EACH' hiding a repeat — 'the riders each get 3 coins per stop, and Rosa stops twice' (the per is a rate, the each repeats it: 2 × 3 = 6 coins — the words whisper division, the job repeats).",
          "The picnic chain, named: items owed = 2 × 1 + 1 × 2 = 4 coins (repeat twice, then join the two item lines); change = 20 − 4 = 16 coins (remove). Both jobs named before either ran — and the backwards check holds: 16 + 4 = 20, the note. One sentence, four honest steps (repeat, repeat, join, remove), zero bare numbers.",
        ],
      },
    },
  ],

  terminology: [
    ["Join", "The job that puts separate quantities together into one total; its operation is addition."],
    ["Remove", "The job that takes away or measures a gap; its operation is subtraction."],
    ["Take-away", "The remove costume where a pile truly loses an amount: change from a note."],
    ["Comparison", "The remove costume where nothing is lost and the gap between two standing piles is measured."],
    ["Repeat", "The job of adding the same amount many times; its shortcut is multiplication."],
    ["Share", "The job that splits a whole into equal parts or counts equal groups; its operation is division."],
    ["Fair-share", "The share costume that splits a whole evenly: the answer is an amount each."],
    ["Grouping", "The share costume that counts equal groups made from a whole: the answer is a count."],
    ["Rate", "An amount per unit — coins per bun, bottles per pack, kilometres per hour; always carries a hidden repeat."],
    ["Signal words", "Surface clues like in all, left, change, each, per, shared — clues to a job, never the decision itself."],
    ["Operation chooser", "The question run before any arithmetic: 'what is the question DOING to the quantities?'"],
    ["Word-matching", "The trap of choosing an operation by surface words instead of by the question's structure."],
    ["Two-step question", "One sentence hiding two jobs; the discipline is to name both before running either."],
    ["Operation chain", "The chosen jobs written as steps linked by named outputs: roll coins → bun coins → juice coins → day total."],
    ["Named output", "Every chain step's result written as a named thing ('change 11 coins'), never a bare number."],
    ["Unit on the answer", "The unit the answer must carry (coins, crates, minutes) — a trapped operation shows up as a wrong unit."],
    ["Operation line", "The problem-book page's plan line upgraded: the chain, with jobs and named outputs, written before running."],
  ],

};
