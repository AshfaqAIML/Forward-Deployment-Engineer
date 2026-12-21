// Course 4 (lg) — Module 2 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (the join that accepts).

module.exports = {

  meta: {
    course: "Logic, Sets and Proof",
    courseId: "Course 4 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Logical Operations",
    chapter: "Logical OR (Disjunction)",
    coverTitle: "Logical OR (Disjunction)",
    coverMeta: [
      "Module 2 — Logical Operations · Chapter 2 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's AND — now the join that accepts",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 4 · Logic, Sets and Proof — Module 2, Chapter 2: Logical OR (Disjunction) · FDE Academy",
    intro: {
      para: "Chapter 1 took the strictest tool off the belt; this chapter takes the generous one. OR is the join that ACCEPTS: it is true when AT LEAST ONE of its statements is true — either will do, and both is fine too. The market has been running this promise as long as the strict one ('cash or card', 'weekend or market day', 'call if the queue passes five or the phone rings'), and Dee lights the second icon on the operations console: p OR q, the any-one rule.",
      para2: "The four-case walk, run again by hand, finds OR's character: TRUE in three of the four cases — (T,T), (T,F), (F,T) — and FALSE only at the very bottom, when both inputs fail. That single false line is OR's whole weakness: only both-false defeats it. Everything else passes. Where AND was the narrow gate (one permission in four cases), OR is the wide one (three permissions in four) — the two joins are the market's two moods, strict and generous, and the belt needs both.",
      para3: "Three lessons carry the chapter. Lesson 1 meets the join that accepts: the disjunction defined, its costumes (∨ on paper, || in code), and the four-case walk computed. Lesson 2 takes OR to the stall: the rescue pattern (one true condition saves the rule), the payment gate, the any-one calendar rules — and the both-true case, the question Chapter 1 left standing, settled: BOTH IS ALLOWED. Lesson 3 is the craft: writing an honest any-one, reading it, checking it — and the honest measurement that OR widens, the join Module 5 will meet again as the union of sets.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The chapter's load-bearing words — disjunction, the any-one rule, the rescue pattern, the both-true case, inclusive OR — are the vocabulary of every alternative the course will ever write.",
    workedIntro: "The worked examples run the generous join's arithmetic: the payment gate computed case by case; a calendar rule rescued twice in one week; and OR's width measured against AND's — the two joins compared, the belt half-lit.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a DISJUNCTION is: the join of two statements that is TRUE when at least one is true — p OR q.",
    "Write the join in all three notations: OR in speech, p ∨ q on paper, p || q in code.",
    "Run the FOUR-CASE WALK for OR: T,T → T · T,F → T · F,T → T · F,F → F — by hand, every case.",
    "State OR's single weakness: FALSE only when both inputs are false — only both-false defeats it.",
    "Explain the RESCUE PATTERN: one true condition saves an OR-joined rule, where it killed an AND-joined one.",
    "Trace the payment gate ('cash OR card') through all four cases, including the both-true case.",
    "Settle the standing question: at BOTH-TRUE, inclusive OR says TRUE — both is allowed — and say why that is the logician's default.",
    "Explain why OR WIDENS: a disjunction is easier to satisfy than either of its parts — three permissions in four cases.",
    "Write an OR condition from a spoken alternative without smuggling an AND into it.",
    "Read an any-one rule at speed with the two questions re-aimed: either saves; only both-false fails.",
    "Point at the door to Chapter 3: NOT — the operation that works on ONE statement, the flip that Module 1 first showed and the belt now takes back.",
  ],

  familiar: {
    paras: [
      "Wednesday, and the card machine is down. Ben braces for a morning of refusals — but Amara tapes a card to the till: 'CASH OR CARD — we will take one of them.' Dee, at the counter with the laptop, taps the screen: the second icon on the console lights up. 'That card is an OR,' she says. 'One method working is enough. Both working is also fine. Only neither fails.' Ben reads it twice and sees the shape of Monday's strictness turned inside out: the opening rule refused when one condition failed; the payment card ACCEPTS when one condition holds. Two moods, one market.",
      "The walk that made AND strict now makes OR generous, and Ben runs it on the napkin: cash T, card T → the sale goes (both work — fine, says the card). Cash T, card F → the sale goes (cash saves it). Cash F, card T → the sale goes (the card saves it — Wednesday's exact situation). Cash F, card F → no sale, and that is the only refusal on the whole list. 'Three permissions in four cases,' Dee says. 'AND is a door with two locks; OR is a door with two handles. Same wood, different arithmetic.'",
      "And the generous mood runs the whole market once you look. 'Open weekends or market days' — an any-one calendar. 'Call the runner if the queue passes five or the phone rings' — an any-one alarm. 'Delivery before noon or after three' — an any-one window. Even the app's error page runs on one: 'retry, or contact support' — either path closes the ticket. Module 1 named the statements; Chapter 1 joined them strictly; this chapter joins them generously — and the question left standing at Chapter 1's door (what happens at both-true?) is settled on the till card: both is allowed, the sale still goes.",
    ],
    transition: "We begin where the console's second light begins: with the join that accepts.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The join that accepts: OR, the any-one rule",
      paras: [
        "This lesson takes the second tool off the belt. The DISJUNCTION is defined — the join of two statements that is TRUE when at least one is true — its costumes are introduced (OR in speech, ∨ on paper, || in code), and the four-case walk is run by hand: OR computes, and its answer is generous.",
      ],
      concepts: [
        {
          term: "The disjunction — p OR q, the any-one rule",
          what: "A DISJUNCTION joins two statements with OR and makes a new statement that is TRUE when AT LEAST ONE of them is true. Using the canon: p = 'the queue is longer than five', q = 'the phone is ringing' — so p OR q says 'the queue is long or the phone is ringing', and it is true the moment either happens (and stays true if both do). The join's demand is the loosest on the belt: it does not need both (that was AND) and it does not care which one — any one will do. The only failure is the empty morning: neither the queue nor the phone, both false, and OR says FALSE.",
          why: "Because the alternative promise is half the world's rules: payment methods, opening hours, contact routes, retry paths — every 'either will do' a rule has ever meant. Module 1 collected the statements; Chapter 1 joined them with the both-rule; without the any-one rule the belt could only build doors that get stricter, never doors that get kinder. OR completes the pair, and the pair is the market's two moods: strict when something must hold together, generous when one path is enough.",
          where: "Every rule with alternative routes; every 'X or Y' offer, window and contact; every fallback, retry and error page.",
          connects: "Module 1's propositions (the joined material); the four-case walk (next concept: the join computed); the both-true case (Lesson 2: the standing question settled); XOR (Chapter 4: the either-or that is NOT this).",
          how: "Build the join from the canon and read it as one statement: p OR q = 'the queue is long or the phone is ringing'. Then value it on a described moment: queue passed five (T), phone silent (F) → p OR q is TRUE — the queue carried it. A dead moment: queue short (F), phone silent (F) → FALSE — the only refusal OR knows.",
        },
        {
          term: "The symbols — OR in speech, ∨ on paper, || in code",
          what: "The generous join's three costumes, matching AND's. In SPEECH and running text: OR — 'p OR q'. On PAPER: p ∨ q (a little v-shaped wedge, point down; say 'or') — the mirror of ∧, and the shapes rhyme on purpose: the two joins are the belt's pair. In CODE: p || q (double pipe) in most languages; Python writes the word or. As with ∧, the costume changes nothing underneath: ∨, || and OR all mean at-least-one, all give the same four answers, in every language and every century.",
          why: "Because the learner who met ∧ last chapter meets ∨ as its twin, and the pairing teaches the algebra's shape: operations come in characters (strict, generous), and the symbols are drawn to remind you (∧ narrow and demanding, ∨ open and accepting). Boole's algebra is the reason both symbols exist; the code languages inherited both. Reading all three costumes without hesitating is the module's basic literacy, and by now it is one costume more than last week.",
          where: "Textbooks and papers (∨); every programming language (|| / or); every spoken alternative and written offer (OR).",
          connects: "Chapter 1's ∧ (the strict twin); Boole (the costume-designer); Module 3's tables (where ∨ heads its own column, beside ∧).",
          how: "Write the same join three times and read each aloud: speech — 'cash OR card'; paper — cash ∨ card; code — cash || card. Then the twin test: write p ∧ q and p ∨ q side by side on paper and say the pair's characters aloud — narrow and demanding, open and accepting. Two wedges, two moods.",
        },
        {
          term: "The four-case walk — OR computes (three trues)",
          what: "The module's method, run for the second operation: two statements, four cases, and OR answers in its own fixed voice. (T,T) → TRUE — both hold; certainly at least one does. (T,F) → TRUE — the first carried it. (F,T) → TRUE — the second carried it. (F,F) → FALSE — the empty morning, and OR's only refusal. Three TRUE lines and one FALSE: the exact inverse of AND's one-and-three. Walked by hand, every line written and checked, the walk is complete — there is no fifth case, and nothing about OR is left to mood.",
          why: "Because the walk is where the generous character is EARNED rather than asserted: the beginner who walks the four lines sees that OR's truth is cheap (any one true input buys it) and its falsehood expensive (both must fail). The walk also sets up the belt's arithmetic comparisons: diffed against AND's walk, it shows the two joins AGREEING at the top and the bottom — (T,T): both say TRUE; (F,F): both say FALSE — and DISAGREEING in the middle two, where one holds and one fails. Spotting that pattern, and stating it correctly, is the diff habit — the course's way of learning each new operation against a known one.",
          where: "Every alternative rule the learner will ever check; Module 3's tables (the walk, folded); the diff habit (new operations learned against known ones).",
          connects: "Chapter 1's walk (the grid to diff against); the rescue pattern (next lesson: the middle cases at work); XOR (Chapter 4: the join that breaks the both-true line).",
          how: "Walk OR on the canon, all four lines written: p T, q T → T (both — fine). p T, q F → T (the queue carried it). p F, q T → T (the phone carried it). p F, q F → F (the empty morning). Then diff it aloud against AND's walk: same at the top and the bottom, opposite in the middle two — the two joins are mirror twins.",
        },
        {
          term: "OR's single weakness — only both-false fails",
          what: "Read the walk and OR's rule steps out, the mirror of Chapter 1's: OR is FALSE in exactly one case (both false) and TRUE in the other three. So the generous join fails only when everything fails — the empty morning, the till with no cash and no card, the window with no slot. The rule in one line: ONLY BOTH-FALSE DEFEATS IT. This is OR's character — as fixed as AND's strictness — and it is equally a feature: an any-one promise that failed whenever one path wobbled would be no alternative at all. The weakness to know: OR can never tell you WHICH path carried it, only that one did.",
          why: "Because beginners misjudge the generous join in both directions: they expect it to refuse when one side fails (AND-think carried over) and they trust it to name the path that worked (it cannot — the output is one value, not a route). Naming the single weakness arms the learner for both: the refusal needs both inputs false, and the diagnosis needs more than the join — it needs the two questions, asked separately. Generous is not the same as informative.",
          where: "Every fallback and retry path; every 'either method' gate; the moment after a passed OR when someone asks 'so which one worked?'",
          connects: "The four-case walk (the weakness read off it); the rescue pattern (Lesson 2: the middle cases, working); the two questions (Lesson 3: how to diagnose which path carried).",
          how: "Test the weakness three times on the stall: (1) cash F, card F → no sale — the only refusal. (2) Cash T, card F → sale — and the receipt does not say which input carried it: that question needs the two checks. (3) The window 'before noon or after three' at 2pm — first slot gone (F), second open (T) → TRUE, and the customer is told which slot to take by a separate sentence. The join passes; the diagnosis is extra.",
        },
      ],
      figure: {
        file: "lg_m2_ch2_fig1_anyone.png",
        caption: "Figure 2.4 — The join that accepts: the disjunction defined (p OR q — TRUE when at least one is true), its three costumes (OR in speech · p ∨ q on paper · p || q in code), the four-case walk computed by hand (T,T → T · T,F → T · F,T → T · F,F → F — three permissions, one refusal), and the single weakness read off the walk (only both-false defeats it — and the join never says which path carried).",
        reading: [
          "Reading the picture: the left panel is the definition — the any-one rule stated plainly ('TRUE when at least one is true'), with the canon join beneath it (p the queue, q the phone) and the three costumes printed together (OR · ∨ · ||).",
          "Read the centre panel as the walk: four lines, one per case — T,T → TRUE (both — fine); T,F → TRUE (the queue carried it); F,T → TRUE (the phone carried it); F,F → FALSE (the empty morning) — with the pattern named beneath: three TRUEs, one FALSE, the mirror of AND.",
          "Use the right panel as the weakness: the single false line printed large ('only both-false defeats it'), with the till card beneath it (cash or card — the only refusal is the empty till), and the honest note: the join passes, but never names the path — the two questions do that.",
        ],
      },
      exercise: {
        title: "Exercise — The join, the walk, the weakness",
        task: "Part one: build a disjunction from your own day (two statements, an either-will-do rule) and value it on three described moments. Part two: run the four-case walk for OR by hand, all four lines written, then diff it against AND's walk. Part three: state OR's single weakness and give one case where the join passes but cannot answer the question everyone asks.",
        hint: "Part one: e.g., p = 'the bus is coming', q = 'the walk is possible' — 'I get there if the bus comes or I can walk'. Part two: T,T → T; T,F → T; F,T → T; F,F → F; the diff: same at top and bottom, opposite in the middle. Part three: only both-false fails; e.g., 'contact by email or phone' passes, but which one reached me? — the join does not say.",
        solution: [
          "The join (my day): p = 'the bus is coming' (check the app), q = 'the walk is possible' (check the weather) — 'I get there if the bus comes or I can walk'. Moment one: bus T, walk T → TRUE (both — fine). Moment two: bus T, walk F (rain) → TRUE (the bus carried it). Moment three: bus F (cancelled), walk T → TRUE (the walk carried it). The refusal needs a dead morning: bus F, walk F.",
          "The walk, all four lines: p T, q T → TRUE. p T, q F → TRUE. p F, q T → TRUE. p F, q F → FALSE. The diff against AND's walk: they AGREE at the top (T,T: both true) and at the bottom (F,F: both refuse) and DISAGREE in the middle two — exactly the cases where one holds and one fails. Mirror twins, opposite middles.",
          "The weakness: FALSE only when both inputs are false — the empty morning is OR's only refusal. The case it cannot answer: 'contact us by email or phone' — the message got through (the join is TRUE), but WHICH channel delivered it? The join outputs one value; the route is found by the two questions, asked separately (is email in? is the phone charged?). Generous, but not informative.",
        ],
      },
    },
  ],

};
