// Course 4 (lg) — Module 2 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (exactly one).

module.exports = {

  meta: {
    course: "Logic, Sets and Proof",
    courseId: "Course 4 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Logical Operations",
    chapter: "Exclusive OR (XOR)",
    coverTitle: "Exclusive OR (XOR)",
    coverMeta: [
      "Module 2 — Logical Operations · Chapter 4 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: OR's both-true settlement — now the join that refuses both",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 4 · Logic, Sets and Proof — Module 2, Chapter 4: Exclusive OR (XOR) · FDE Academy",
    intro: {
      para: "Chapter 2 settled OR's both-true case — both is allowed — and flagged the fork: speech sometimes means 'pick one', both forbidden. This chapter takes down the tool for that meaning: XOR, the EXCLUSIVE OR — the join that is TRUE when EXACTLY ONE of its statements is true. One is good; both is not; neither is not. The tea-and-coffee menu finally gets its honest arithmetic, and the belt's fourth light is lit by the third: XOR is true precisely where its inputs DISAGREE — the flip's signature, promoted into a join.",
      para2: "The four-case walk, run a fourth time, finds XOR's character: TRUE at (T,F) and (F,T) — the disagreements — and FALSE at (T,T) and (F,F) — the agreements. Three trues became two; the both-true line, OR's most generous moment, is the line XOR removes. Diffed against OR, XOR differs in EXACTLY ONE case — and that one-line diff is the whole chapter: every either-or menu, every one-method payment, every 'one or the other, not both' in the working world is that single case, priced.",
      para3: "Three lessons carry the chapter. Lesson 1 meets exactly-one: XOR defined, its costumes (⊕ on paper, ^ in code), the four-case walk, and the diff against OR — the one-case duel. Lesson 2 takes XOR to the stall: the choice rules (one method, one route, one slot), the difference detector (XOR finds what changed), and speech's blur (the menu's 'or' vs logic's default). Lesson 3 is the craft: writing an honest exactly-one, reading it (the disagreement question), checking it — and the bridge to Chapter 5, where all four operations combine.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The chapter's load-bearing words — exclusive OR, the exactly-one rule, the disagreement cases, the difference detector, parity — are the vocabulary of every choice, every change, and every either-or the machine ever computes.",
    workedIntro: "The worked examples run the either-or's arithmetic: the choice rule computed case by case; the one-case duel between OR and XOR, fought and scored on the four cases; and the difference detector run across a market week — what changed, found by the join that notices disagreement.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what XOR is: the join of two statements that is TRUE when exactly one is true — one, not both, not neither.",
    "Write the join in all three notations: XOR in speech, p ⊕ q on paper, p ^ q in code.",
    "Run the FOUR-CASE WALK for XOR: T,T → F · T,F → T · F,T → T · F,F → F — by hand, every case.",
    "State XOR's TRUE cases in one phrase: the DISAGREEMENTS — true exactly where the inputs differ.",
    "Name the ONE-CASE DUEL: XOR differs from OR only at (T,T) — the both-true line OR keeps and XOR refuses.",
    "Explain why speech blurs it: everyday 'or' is often pick-one (XOR) while logic's default OR includes both.",
    "Trace a CHOICE RULE ('one method only') through all four cases, both-true refused included.",
    "Use XOR as a DIFFERENCE DETECTOR: p XOR q answers 'did it change?' — TRUE when the two readings disagree.",
    "Explain PARITY: a stack of XORs is TRUE when an odd number of inputs are true — the even/odd habit returns.",
    "Write an honest exactly-one from a pick-one promise, and check it with the agreement test.",
    "Point at the bridge to Chapter 5: COMBINE — precedence, parentheses, compute inward — all four operations in one expression.",
  ],

  familiar: {
    paras: [
      "Friday, and the market's street-food stall next door prints new menus for the lunch rush. Amara reads one aloud: 'Deal: soup OR salad — pick one.' Ben, menu in hand, tries both on the app's customiser: SOUP: TRUE, SALAD: TRUE — and the order button greys out. 'That is not a bug,' says Dee, looking over his shoulder. 'That is the fourth tool.' On the console, the fourth icon lights up: XOR — the exclusive or. 'Your OR lets both through — three permissions in four cases. This one removes exactly that permission: exactly one, or nothing. The menu means it; now the machine does too.'",
      "The walk on the napkin, fourth of its kind: soup T, salad T → FALSE — both chosen, and the menu said ONE (the order button greys out: correct). Soup T, salad F → TRUE — one choice, the deal applies. Soup F, salad T → TRUE — the mirror. Soup F, salad F → FALSE — nothing chosen, no deal. Two trues, two falses: TRUE at the disagreements, FALSE at the agreements. Ben sees the shape Chapter 3 promised — the flip's signature, promoted: XOR is true precisely where its inputs disagree — and the diff against OR is one case, exactly the both-true line Friday's menu refuses.",
      "And the either-or runs the market deeper than menus. The till takes 'card XOR cash — one payment method per sale' (split payments are this stall's headache, banned on the card). The delivery runs 'morning XOR afternoon — one window, not both' (two windows means the van double-books). Even the roster runs on it: 'one shift-leader per shift — Ben OR Rosa, not both'. Speech has meant exactly-one all along — the pick-one menus, the one-method rules, the single-slot promises — and the machine needed the join that says what speech says. Chapter 2 flagged the fork; this chapter takes it.",
    ],
    transition: "We begin where the console's fourth light begins: with exactly one.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Exactly one: XOR, the either-or",
      paras: [
        "This lesson takes the fourth tool off the belt. XOR is defined — the join that is TRUE when exactly one input is true — its costumes are introduced (⊕ on paper, ^ in code), the four-case walk is run by hand, and the one-case duel with OR is fought and scored: same join, one case apart.",
      ],
      concepts: [
        {
          term: "XOR defined — p XOR q, the exactly-one rule",
          what: "EXCLUSIVE OR (XOR) joins two statements and is TRUE when EXACTLY ONE of them is true — one is good, both is refused, neither is refused. With the menu: soup ⊕ salad is true when the customer picked soup alone or salad alone; choosing both is not a bigger order of the deal, it is a refusal of the deal (pick ONE); choosing neither is no deal either. The 'exclusive' in the name is the exclusion: the both-true case, welcomed by OR, is shown the door. One path, and only one — the join that honours the pick-one promise.",
          why: "Because the either-or is a real and common promise that neither AND nor OR can make: AND demands both (too strict for a choice), OR permits both (too loose for a choice). The market's one-method payments, one-slot bookings and one-per-customer offers all need the middle join — generous enough to accept either side, strict enough to refuse the double. With XOR the belt's two-input family is complete: both (AND), at-least-one (OR), exactly-one (XOR) — the three promises a rule can make about two conditions.",
          where: "Every pick-one menu and offer; every one-method payment and one-slot booking; every toggle written as a choice ('card XOR cash').",
          connects: "Chapter 2's fork (the flagged ambiguity, resolved); the four-case walk (next concept: the join computed); the flip (Chapter 3's bridge: disagreement, promoted); the combine (Chapter 5: all four, together).",
          how: "Build the join from the menu and read it as one statement: soup XOR salad = 'the deal applies to exactly one choice'. Then value it on four orders: both chosen (T,T) → FALSE (pick ONE — the button greys out); soup only (T,F) → TRUE (the deal); salad only (F,T) → TRUE (the deal); neither (F,F) → FALSE (no deal). Exactly one, or nothing.",
        },
        {
          term: "The symbols — XOR in speech, ⊕ on paper, ^ in code",
          what: "The either-or's three costumes, joining the belt's collection. In SPEECH and running text: XOR — 'p XOR q', or honestly spelled out as the promise it makes ('one or the other, not both'). On PAPER: p ⊕ q (a plus in a circle; say 'x-or'). In CODE: p ^ q (the caret) in most languages — Python spells the word: p ^ q works on Booleans as XOR. The costumes say exactly the same thing: exactly-one, two TRUE lines, two FALSE lines, whichever ink is on the page. A fourth costume deserves a word of caution: everyday 'or' sometimes MEANS XOR (the menu) and sometimes means OR (the till card) — the symbol ⊕ exists so the ambiguity never enters the algebra at all.",
          why: "Because the pick-one promise is the one meaning speech cannot express unambiguously — the same word 'or' serves both joins — so the written forms carry the precision the spoken word lacks. The learner who writes ⊕ (or ^) has said exactly-one beyond all argument; the learner who writes 'or' in a specification has said a coin-flip. The costume's job is not compression this time: it is DISAMBIGUATION — the one place in the belt where the symbol does work the word cannot.",
          where: "Textbooks and circuit diagrams (⊕); every programming language (^); specifications wherever 'or' is ambiguous — write the symbol.",
          connects: "Chapter 2's fork (the ambiguity, answered by ink); the walk (next concept: the costume computed); parity in hardware (the parity bit — ⊕ stacked).",
          how: "Write the same choice three times and read each aloud: speech — 'soup XOR salad' (or: 'one or the other, not both'); paper — soup ⊕ salad; code — soup ^ salad. Then the caution, spent: on a till card 'cash or card' means OR (both allowed); on a menu 'soup or salad' means XOR (pick one) — the WORD is ambiguous; the SYMBOL never is.",
        },
        {
          term: "The four-case walk — XOR computes (the disagreements)",
          what: "The module's method, run for the fourth operation: four cases, XOR's own fixed answers. (T,T) → FALSE — both chosen; the menu said ONE, so the agreement is refused. (T,F) → TRUE — one choice: the deal. (F,T) → TRUE — the mirror choice: the deal. (F,F) → FALSE — nothing chosen: no deal. Read as a pattern: TRUE exactly at the DISAGREEMENTS (one true, one false), FALSE exactly at the AGREEMENTS (both true, or both false). The walk is complete — no fifth case — and its pattern-line is the join's character in two words: disagreement pays.",
          why: "Because the disagreement pattern is the join's power and its whole identity: every use of XOR is a use of 'do they differ?'. Walking the cases by hand plants the pattern where intuition will find it later — the learner who has written the four lines once will look at any XOR, in any codebase, and see the question it is really asking. The walk also completes the belt's set of four-column patterns: 1 TRUE (AND), 3 TRUEs (OR), 2 TRUEs at the disagreements (XOR) — three shapes, all four-input cases covered by three promises.",
          where: "Every XOR ever read or written; the diff against OR (next concept); Module 3's tables (the fourth column, folded); the belt's family photo (three joins, three shapes).",
          connects: "The walks of Chapters 1-2 (the grid to diff against); the one-case duel (next concept: the diff, priced); the flip (disagreement, personified in Chapter 3).",
          how: "Walk XOR on the menu, all four lines written: T,T → F (both — refused: ONE means ONE). T,F → T (soup only — the deal). F,T → T (salad only — the deal). F,F → F (neither — no deal). Then the pattern said aloud: TRUE at the disagreements, FALSE at the agreements — 'do they differ?' is the question this join answers.",
        },
        {
          term: "The one-case duel — XOR vs OR, exactly one case apart",
          what: "The diff, run as promised: XOR and OR give the SAME answer in three of the four cases and differ in EXACTLY ONE — (T,T), the both-true line. OR at (T,T): TRUE (both is allowed — the generous settlement). XOR at (T,T): FALSE (both is refused — the pick-one promise). Everywhere else they agree: one-side-up passes both, both-false fails both. So the entire choice between the market's two 'or's is the choice about ONE case — the morning where both paths hold. If both should count, write OR; if both should refuse, write XOR; and the case that decides it is a case you can name in advance.",
          why: "Because the duel converts a vague vocabulary worry ('but or can mean two things...') into a precise, one-case engineering decision: find the both-true situation, ask 'should this pass?', and the join is chosen. The duel also teaches the belt's family structure the diff way — every new operation lands on a known one, and XOR lands on OR by exactly one case: the smallest possible difference, the largest possible consequence (every pick-one rule on earth lives inside it).",
          where: "Every 'or' in every requirement (the both-true case decides); menu and offer design; Chapter 5's compounds (where the duel's answer rides along inside every ^ and ||).",
          connects: "Chapter 2's both-true settlement (the case OR keeps); the fork (this chapter's answer to it); the combine (Chapter 5 — the duel's stakes, stacked into expressions).",
          how: "Run the duel on the two stall cards: the TILL ('cash or card') — both working (T,T): should the sale pass? YES (either method, both fine) → OR. The MENU ('soup or salad — pick one') — both chosen (T,T): should the deal pass? NO (pick one) → XOR. Same inputs, same case, opposite answers — and the choice was made by asking one question about one case.",
        },
      ],
      figure: {
        file: "lg_m2_ch4_fig1_exactly.png",
        caption: "Figure 2.10 — Exactly one: XOR defined (p XOR q — TRUE when exactly one input is true: one is good, both refused, neither refused), its three costumes (XOR in speech · p ⊕ q on paper · p ^ q in code), the four-case walk computed by hand (T,T → F · T,F → T · F,T → T · F,F → F — TRUE at the disagreements, FALSE at the agreements), and the flip's signature promoted (XOR is true precisely where its inputs disagree — the third chapter's bridge, honoured).",
        reading: [
          "Reading the picture: the left panel is the definition — the exactly-one rule stated plainly, with the menu beneath it ('soup OR salad — pick one': the deal, drawn) and the three costumes printed together (XOR · ⊕ · ^).",
          "Read the centre panel as the walk: four lines — T,T → FALSE (both chosen: the menu said ONE); T,F → TRUE (soup only: the deal); F,T → TRUE (salad only: the deal); F,F → FALSE (nothing chosen) — with the pattern named: two TRUEs at the disagreements, two FALSEs at the agreements.",
          "Use the right panel as the promotion: the flip from Chapter 3 (one input, one swap — disagreement personified) drawn small above, and XOR beneath it — the join that DETECTS disagreement between two inputs — with the sentence: the flip's signature, promoted into a join; the belt's fourth light, lit by the third.",
        ],
      },
      exercise: {
        title: "Exercise — The rule, the walk, the promotion",
        task: "Part one: build an XOR from your own day (a real pick-one rule) and value it on four described choices. Part two: run the four-case walk for XOR by hand, all four lines, then name its TRUE cases in one phrase. Part three: say what the flip and XOR have in common, in one sentence.",
        hint: "Part one: e.g., 'one dessert: cake or ice cream' — both (T,T): no single dessert ordered; cake only (T,F): yes; ice cream only (F,T): yes; neither (F,F): no. Part two: T,T → F · T,F → T · F,T → T · F,F → F; the TRUE cases are the disagreements. Part three: both live on disagreement — the flip creates it between input and output; XOR detects it between two inputs.",
        solution: [
          "The rule (my day): 'one dessert: cake or ice cream' — a real pick-one. Both chosen (T,T) → XOR FALSE: the waiter brings neither as 'the one dessert' — the choice must be remade. Cake only (T,F) → TRUE: the order stands. Ice cream only (F,T) → TRUE. Neither (F,F) → FALSE: no dessert ordered at all.",
          "The walk, all four lines: p T, q T → FALSE. p T, q F → TRUE. p F, q T → TRUE. p F, q F → FALSE. The TRUE cases in one phrase: the DISAGREEMENTS — exactly where one input says true and the other says false.",
          "The promotion, one sentence: the flip's signature is disagreement (TRUE in, FALSE out — its output disagrees with its input), and XOR is that signature promoted into a join — it answers, of two inputs, the question 'do they disagree?' Chapter 3's bridge, honoured: the fourth light lit by the third.",
        ],
      },
    },
  ],

};
