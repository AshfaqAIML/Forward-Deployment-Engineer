// Course 4 (lg) — Module 2 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (the join that demands both).
// Logic checks in scripts/lg_m2_math_check.py (operations, precedence).

module.exports = {

  meta: {
    course: "Logic, Sets and Proof",
    courseId: "Course 4 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Logical Operations",
    chapter: "Logical AND (Conjunction)",
    coverTitle: "Logical AND (Conjunction)",
    coverMeta: [
      "Module 2 — Logical Operations · Chapter 1 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 1's named, valued statements — the arithmetic begins",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 4 · Logic, Sets and Proof — Module 2, Chapter 1: Logical AND (Conjunction) · FDE Academy",
    intro: {
      para: "Module 1 named the material: statements, truth values, propositions, the week's atlas — the language is complete. This module starts the ARITHMETIC. Dee unlocks the next room of StallLine, the operations console, and it carries five tools on a belt: AND, OR, NOT, XOR, and the combine. Chapter 1 takes the first tool off the belt: AND — the join that demands BOTH. The opening rule Ben has traced since Chapter 1 of the course ('if the morning crate has arrived AND the till is open, orders are accepted') stops being a sentence he reads and becomes a computation he runs.",
      para2: "The method is the module's own, and it starts here: the FOUR-CASE WALK. Two statements make four cases (both true; first true; second true; both false), and each operation answers all four in its own voice. AND is the strictest voice on the belt: it says TRUE in exactly one case — both true — and FALSE in the other three. One false is fatal; no rescue. The walk is done by hand, case by case, the way Course 2 walked columns; Module 3 will fold the same walks into formal truth tables, so every step taken here is a step already paid for there.",
      para3: "Three lessons carry the chapter. Lesson 1 meets the join that demands both: the conjunction defined, its symbols (AND on paper and in speech, ∧ on the whiteboard, && in code), and the four-case walk computed. Lesson 2 takes AND to the stall: the guard pattern, the opening rule, the two-condition promises on the price cards, and the honest width — AND narrows. Lesson 3 is the craft: writing an AND that says what it means, reading one at speed, and checking one with the one-false test — plus the bridge to OR, the join that will accept.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The load-bearing words are small — conjunction, guard, the four-case walk, the one-false rule — and they carry the whole module: every later chapter reuses them for its own operation.",
    workedIntro: "The worked examples run the chapter's arithmetic: the opening rule computed case by case on a real morning; a two-condition promise tested against a queue that wobbles; and AND's width measured against the joins beside it — the chapter's capstone.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a CONJUNCTION is: the join of two statements that is TRUE only when both are true — p AND q.",
    "Write the join in all three notations: AND in speech, p ∧ q on paper, p && q in code.",
    "Run the FOUR-CASE WALK for AND: T,T → T · T,F → F · F,T → F · F,F → F — by hand, every case.",
    "State the ONE-FALSE RULE: one false input is fatal; AND rescues nothing.",
    "Read the GUARD PATTERN in a working rule: the conditions at the gate, the action behind them.",
    "Trace StallLine's opening rule (crate AND till) through all four cases, not just the happy one.",
    "Explain why AND NARROWS: a conjunction is harder to satisfy than either of its parts — the honest width.",
    "Write an AND condition from a spoken promise without smuggling an OR into it.",
    "Read a compound card at the stall ('while stocks last AND open') and say what it demands.",
    "Check an AND condition with the two questions: is p true? is q true? — then the one-false test.",
    "Point at the bridge to Chapter 2: OR, the join that accepts — and say the one case where the two joins disagree.",
  ],

  familiar: {
    paras: [
      "Tuesday morning, and Dee is back at the counter with the laptop open. 'Module 1 gave the app its language,' she says. 'Watch what it does with it.' She taps the screen and a new panel slides up — the operations console — with five greyed-out tools on a belt: AND · OR · NOT · XOR · COMBINE. The first one lights up. 'You have been running this one since the day you opened the stall,' Dee says. 'Every time you refuse to sell because the card machine is down, you are computing an AND.' Ben laughs — he has been doing Boolean algebra over the buns for a season and nobody told him.",
      "The demo is the morning he already knows, computed by a machine. The dashboard shows the two conditions as rows: the morning crate has arrived — TRUE. The till is open — TRUE. Dee presses the button and the console prints the join: crate AND till → TRUE, so orders are accepted. Then she rewinds Monday pre-dawn: crate — FALSE. The console prints: crate AND till → FALSE. Orders refused, whatever the till said. 'The till being open could not save it,' Ben says slowly. 'Right,' says Dee. 'AND is the strictest tool on the belt. One false is fatal — no rescue.' That sentence is the whole chapter, and the rest of it is practice.",
      "And the practice matters, because the market is full of ANDs that never announce themselves. 'While stocks last AND open' is on the price card — a two-condition promise. The delivery window 'between nine AND eleven, if the shop AND the road are open' stacks three ANDs in one breath. Even the queue rule is an AND: 'if the queue is longer than five AND the awning is up, call the runner.' Ben sees it at last: the stall has been computing conjunctions since before the app arrived — Module 1 gave the sentences names; Module 2 teaches the joins between them, and the first join is the strict one.",
    ],
    transition: "We begin where the console begins: with the join that demands both.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The join that demands both: AND, the both-rule",
      paras: [
        "This lesson takes the first tool off the belt. The CONJUNCTION is defined — the join of two statements that is TRUE only when both are true — its symbols are introduced (AND in speech, ∧ on paper, && in code), and the four-case walk is run by hand: AND computes, and its answer is strict.",
      ],
      concepts: [
        {
          term: "The conjunction — p AND q, the both-rule",
          what: "A CONJUNCTION joins two statements with AND and makes a new statement that is TRUE exactly when both joined statements are true. Using Module 1's canon: p = 'the morning crate has arrived', q = 'the till is open' — so p AND q says 'the crate has arrived and the till is open', and it is true only on a morning that has both. The join is honest about its demand: it does not mean 'at least one' (that is OR's job, next chapter) and it does not mean 'sort of both' — there is no sort-of. It means BOTH, and both is checkable: look at the doorstep, look at the counter, two answers, one join.",
          why: "Because the conjunction is the first OPERATION of the course's algebra — the move that takes two truth values and produces a new one by a fixed rule. Module 1 built the material (statements, named p and q, valued TRUE and FALSE); without an operation the material just sits there. AND is where computing begins, and it begins with the demand the market already lives by: every real promise with two parts ('card AND signature', 'shop AND road') is a conjunction wearing work clothes.",
          where: "Every rule with two or more conditions; every form that must pass all its checks; every filter that keeps only what matches everything.",
          connects: "Module 1's propositions (the joined material); the four-case walk (next concept: the join computed); the guard pattern (Lesson 2: AND at work); OR, NOT and XOR (the belt's other tools).",
          how: "Build the join from the canon and read it as one statement: p AND q = 'the crate has arrived and the till is open'. Then value it on a described morning: crate in (T), till open (T) → p AND q is TRUE. Another morning: crate in (T), till shut (F) → p AND q is FALSE — the join is one statement with one truth value, taken from two checks.",
        },
        {
          term: "The symbols — AND in speech, ∧ on paper, && in code",
          what: "One join, three costumes. In SPEECH and in this book's running text: AND — 'p AND q', plain and readable. On PAPER and the whiteboard, the mathematician's symbol: p ∧ q (a little caret, wedge pointing up; say 'and'). In CODE, most languages write the double ampersand: p && q (Python uses the word and). The three costumes say exactly the same thing, and the course reads all three without hesitation — the console uses AND, Dee's whiteboard uses ∧, and the app's source code uses &&. Nothing changes underneath: all three are TRUE only when both inputs are true.",
          why: "Because symbols are the algebra's compression, and the learner meets all three early so no costume ever looks foreign. Boole's algebra (1854) is the reason ∧ exists at all — logic became mathematics, and mathematics writes symbols; Shannon (1937) is the reason && exists — the algebra came down onto switches, and the languages inherited it. The beginner who can translate one sentence across all three costumes owns the idea instead of fearing the ink.",
          where: "Textbooks and papers (∧); every programming language (&& / and); every spoken rule and written card (AND).",
          connects: "Module 1's letter-names (p, q — the symbols' inputs); Boole and Shannon (the two costume-designers); the whole module's tables (Module 3, where ∧ heads the columns).",
          how: "Write the same join three times and read each aloud: speech — 'crate AND till'; paper — p ∧ q; code — crate && till. Then swap costumes mid-sentence without changing the meaning: 'open iff p ∧ q' on the whiteboard is 'open iff crate && till' in the code review. One rule, three inks.",
        },
        {
          term: "The four-case walk — AND computes",
          what: "The module's method, and this chapter's engine: two statements make exactly four cases — (T,T), (T,F), (F,T), (F,F) — and an operation answers all four, in its own fixed voice. For AND the voice is strict: T,T → TRUE; T,F → FALSE; F,T → FALSE; F,F → FALSE. The walk is run by hand, case by case, each line written and checked, exactly the way Course 2 walked columns: no case skipped, no case guessed. The walk IS the computation — Module 3 will fold four walks into one formal truth table, so every line walked here is a line already earned there.",
          why: "Because 'computing' is the promise of the module, and the walk keeps the promise honestly at beginner speed. The four cases are exhaustive — there is no fifth case — so a walked operation is COMPLETE: nothing about AND is left to intuition or mood. The walk also builds the habit Module 3 depends on: when the table arrives, it will look like a folded walk, and the learner who walked the cases by hand will read the table as a summary, not as a stranger.",
          where: "Every operation in this module (each chapter walks its own four cases); Module 3's truth tables (the walks, folded); every code review of a Boolean condition.",
          connects: "Course 2's column walks (the same discipline, new material); the one-false rule (next concept: the walk's reading); Module 3's tables (the walk, folded).",
          how: "Walk AND on the canon, all four lines written: p T, q T → T (the happy morning). p T, q F → F (crate in, till shut). p F, q T → F (no crate; the open till cannot save it). p F, q F → F (pre-dawn). Four lines, one voice, and the pattern named aloud: TRUE exactly once, at the top.",
        },
        {
          term: "The one-false rule — one false is fatal, no rescue",
          what: "Read the walk and the rule steps out: AND is TRUE in exactly one case (both true) and FALSE in the other three. So a single false input kills the join, and nothing else in the join can revive it — the true condition cannot rescue the false one, not on Monday pre-dawn, not ever. The rule in one line: ONE FALSE IS FATAL. This is AND's character — the strictest tool on the belt — and it is a feature, not a flaw: the whole point of a two-condition promise is that failing either condition fails the promise.",
          why: "Because beginners expect joins to negotiate ('but the till IS open, so surely...'), and the refusal to negotiate is the first real lesson of the algebra: an operation computes, it does not weigh. Naming the rule also arms the learner for the working world, where the rule is load-bearing: the payment clears only if the card is valid AND the balance is there; the launch happens only if the build passes AND the sign-off is in. No rescue is what makes the promise worth anything.",
          where: "Every gate with multiple conditions (forms, launches, payments); the opening rule (crate AND till); every 'while X AND Y' promise on a card.",
          connects: "The four-case walk (the rule, read off it); the guard pattern (Lesson 2: the rule at the gate); OR (the join that rescues — the counterpoint, next chapter).",
          how: "Test the rule three times on the stall: (1) crate F, till T → orders refused — the open till rescued nothing. (2) Card down, cash in pocket — 'pay by card AND signature' fails on the card, whatever the signature would have said. (3) The queue passed five (T) but the awning is down (F) → 'queue AND awning' is FALSE — no runner. Three fatal falses, three refusals, one rule.",
        },
      ],
      figure: {
        file: "lg_m2_ch1_fig1_both.png",
        caption: "Figure 2.1 — The join that demands both: the conjunction defined (p AND q — TRUE only when both are true), its three costumes (AND in speech · p ∧ q on paper · p && q in code), the four-case walk computed by hand (T,T → T · T,F → F · F,T → F · F,F → F), and the one-false rule read off the walk (one false is fatal, no rescue — the strictest tool on the belt).",
        reading: [
          "Reading the picture: the left panel is the definition — the both-rule stated plainly ('TRUE exactly when both are true'), with the canon join beneath it (p the crate, q the till) and the three costumes printed together (AND · ∧ · &&).",
          "Read the centre panel as the walk: four lines, one per case, each written and checked — T,T → TRUE at the top; then T,F → FALSE, F,T → FALSE, F,F → FALSE — with the pattern named beneath: TRUE exactly once, at the top.",
          "Use the right panel as the rule: the one-false rule printed large ('one false is fatal — no rescue'), with the three stall cases beneath it (pre-dawn Monday; card down; awning down) and the character named: AND is the strictest tool on the belt.",
        ],
      },
      exercise: {
        title: "Exercise — The join, the walk, the rule",
        task: "Part one: build a conjunction from your own day (two statements you can check), and value it on two described moments. Part two: run the four-case walk for AND by hand, all four lines written. Part three: state the one-false rule, and give one case from your week where a true condition failed to rescue a false one.",
        hint: "Part one: e.g., p = 'the kettle is on', q = 'the mug is clean' — morning one: kettle T, mug T → p AND q TRUE; morning two: kettle T, mug F → FALSE. Part two: T,T → T; T,F → F; F,T → F; F,F → F. Part three: one false is fatal — e.g., 'keys AND phone' before leaving: keys T, phone F → not ready to leave; the keys did not rescue the phone.",
        solution: [
          "The join (my day): p = 'the kettle is on' (check the light), q = 'the mug is clean' (look in it). Moment one: light on, mug washed → p T, q T → p AND q is TRUE — tea may proceed. Moment two: light on, mug dirty → p T, q F → p AND q is FALSE — the boiling kettle rescued nothing; the wash-up is the only fix.",
          "The walk, all four lines: p T, q T → TRUE. p T, q F → FALSE. p F, q T → FALSE. p F, q F → FALSE. TRUE exactly once, at the top — and the four lines are exhaustive: there is no fifth case, nothing left to mood.",
          "The rule: one false is fatal, no rescue. My week's case: leaving the house needs 'keys AND phone' — keys in pocket (T), phone on the table (F) → not ready to leave. The true keys did not rescue the false phone; the only rescue is the world's (go back for the phone), never the join's. Strict, and honest.",
        ],
      },
    },
  ],

};
