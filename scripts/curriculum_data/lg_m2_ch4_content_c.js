// Course 4 (lg) — Module 2 Chapter 4 content, part C: Lesson 3
// (the craft: writing, reading, checking either-or) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The craft: writing, reading, checking either-or",
      paras: [
        "The tool is defined and seen at work; this lesson makes it yours. Writing an honest exactly-one (the both-true question, asked and answered in ink), reading a choice rule at speed (the disagreement question), checking it with the agreement test (both edges must refuse) — and the bridge to Chapter 5, where the belt's four operations combine into whole expressions.",
      ],
      concepts: [
        {
          term: "Writing an XOR — the honest exactly-one",
          what: "The writing discipline for pick-one promises: (1) find the both-true situation on purpose (both methods offered, both slots wanted, both discounts stacking); (2) ask the both-true question — 'should this pass or refuse?'; (3) if refuse, write the XOR (or its symbol ⊕ / ^) and say 'pick one' in the prose beside it; (4) read the draft back with the exactly-one question: 'does exactly one true pass this?' — both true must refuse, one true must pass, neither must refuse. The recipe's order matters: the both-true case is found FIRST, because it is the case the word 'or' cannot settle on its own.",
          why: "Because pick-one requirements arrive in prose ('single payment method', 'no double booking', 'either but not both') and leave in one of three inks — OR (wrong: lets doubles through), AND (wrong: refuses everything), XOR (right) — and the only reliable chooser is the both-true question, asked before the join is written. The prose beside the symbol matters too: 'pick one' written next to ⊕ keeps the next reader (and the customer) from re-running the ambiguity a year later.",
          where: "Every single-select requirement; radio-button specs; offer and discount design; anywhere 'no double' is business-critical.",
          connects: "The disambiguator (the recipe's step 2, made routine); the choice pattern (what the honest XOR writes); the agreement test (the checking step, two concepts on).",
          how: "Write one from the stall: 'one discount per basket' → (1) both-true: deal AND loyalty both qualifying — (2) should both stack? The margin says NO: refuse. (3) Write: deal ⊕ loyalty, prose: 'pick one discount'. (4) Read-back: exactly one discount passes (T,F → T), both refuse (T,T → F), neither (F,F → F). Honest exactly-one, written and labelled.",
        },
        {
          term: "Reading an XOR — the disagreement question",
          what: "The reading discipline for either-ors other people wrote: skip the words and ask the DISAGREEMENT QUESTION — 'do the inputs disagree?' If yes (one true, one false) → the join is TRUE. If they agree (both true, or both false) → FALSE. In choice rules the question reads 'is exactly one chosen?'; in detectors it reads 'did it change?'; in toggle pairs it reads 'do the flags differ?' — one question, three costumes, and the answer is always the two-line pattern from Lesson 1. Reading XOR by its words ('one or the other but not both...') is reading prose; reading it by its question is reading algebra.",
          why: "Because XOR's prose descriptions are the belt's most tangled ('exclusive disjunction of the operands is true iff they differ') and its underlying question is the belt's simplest: differ or same? The beginner who converts every XOR to the disagreement question reads them all at speed — menus, diffs, flags — and never has to re-parse the English. The habit also compounds into Chapter 5: inside a compound expression, an XOR sub-expression is read as one question with one answer, and the compound reads faster for it.",
          where: "Every ^ or ⊕ in every codebase; every radio group; every diff and sync flag ever debugged.",
          connects: "The four-case walk (the question's answer key); the difference detector (the question, wearing a job); Chapter 5 (the question, nested inside compounds).",
          how: "Read three either-ors by the question, no words: 'card ^ cash' — card T, cash F: do they disagree? YES → TRUE (the sale runs). The awning detector — then T, now F: disagree? YES → TRUE (changed). The toggle pair's health light — in_stock T, sold_out F: do the flags differ? YES → TRUE: the wiring is healthy (the two flags are BUILT to disagree — a FALSE here would mean someone typed one of them). Three reads, one question each, no prose re-parsed.",
        },
        {
          term: "Checking an XOR — the agreement test",
          what: "The checking discipline for the learner's own either-ors: walk the four cases and confirm the SHAPE — TRUE at exactly the two disagreements, FALSE at both agreements. The test is the reverse of every earlier chapter's: here the edges (T,T and F,F) must REFUSE, and only the middles pass. The wish-case step changes too: the wishes to try are the edge-wishes — 'I wish both could count' (if yes, you wanted OR — change the join, not the arithmetic) and 'I wish neither could still pass' (if yes, re-read the requirement: something beyond a choice is wanted, probably a different guard entirely). The XOR shape is strict in a new direction; the check confirms the strictness points where the business needs it.",
          why: "Because choice rules are checked wrong by habit: testers test the happy middles (one chosen — passes) and the empty bottom (nothing — refuses), and never test the top, precisely because 'both' looks like success from every other chapter's perspective. The agreement test makes the top row mandatory: both-true MUST refuse, or the rule is not a choice. And the edge-wishes catch the requirement errors — many 'XORs' in the wild are ORs whose both-true case nobody ever asked about, and the test is where that surfaces.",
          where: "Every pick-one rule the learner writes or reviews; QA test plans (the top row, mandatory); requirements reviews (the both-true question, asked here if not earlier).",
          connects: "The top-row test (Lesson 2's review question, now the check's core); the both-true question (the wish, formalised); the combine (next concept: the bridge).",
          how: "Check 'one window per order' with the agreement test: walk the four — (T,T): both windows → must REFUSE (the van cannot be in two places): does it? The join says FALSE — yes. (T,F), (F,T): pass. (F,F): refuse. Then the edge-wishes: 'wish both could book?' — no: double-booked vans are the exact bug this rule exists to kill. Shape confirmed, strictness aimed, rule kept.",
        },
        {
          term: "The bridge to combining — four operations, one expression",
          what: "The chapter's door, and the belt's last light. Four operations are now on the belt: AND (both), OR (at least one), NOT (the swap), XOR (exactly one) — and real rules use them TOGETHER: 'if (crate AND till) OR (preorder AND paid), accept the order'; 'if NOT delivered XOR returned, page the driver'. Chapter 5 is the craft of such compounds: PRECEDENCE (NOT tightest, then AND, then OR — XOR sits with AND in most languages), PARENTHESES (the nest that overrides), and COMPUTE INWARD (the method for any compound, any size). The learner crosses the bridge owning every word the compound is built from — the last tool is not a new operation but the art of stacking them.",
          why: "Because five tools taught in isolation produce a learner who can compute any single join and freezes at the first real condition — which is always a compound. The bridge is built the course's way: each chapter's ending question ('what happens when these combine?') becomes the next chapter's subject, and the module's own structure (tools, then the craft) mirrors the FDE's working day (vocabulary, then the requirement). Chapter 5 does not add power; it UNLOCKS what four chapters have already banked.",
          where: "Every real condition in every codebase (they are all compounds); Chapter 5 (its whole subject); the module diploma (Chapter 6, after the combine).",
          connects: "The belt (four lights, one to go); precedence (Chapter 3's order, completed); the four-case walks (the compounds' atoms, all walked already).",
          how: "Set up the bridge on the stall's real rule: 'accept if (crate AND till) OR (preorder AND paid)' — name every piece: two ANDs, one OR, two pairs of parentheses. Say what is missing: which join binds first? where does the flip land? what computes when? — the three questions of precedence, parentheses and inward order. Chapter 5 answers all three, and the module's arithmetic becomes architecture.",
        },
      ],
      figure: {
        file: "lg_m2_ch4_fig3_choice.png",
        caption: "Figure 2.12 — The craft: writing an honest exactly-one (the recipe with the both-true question asked FIRST — found, asked, written, read back); reading by the disagreement question (differ or same — menus, detectors, flags, one question each); checking with the agreement test (the edges must refuse: the top row mandatory beside the bottom); and the bridge to Chapter 5 — the four operations combined ('(crate AND till) OR (preorder AND paid)'), with the three questions that compounds ask: which binds first, where does the flip land, what computes when.",
        reading: [
          "Reading the picture: the left panel is the writing — the recipe as a card (FIND the both-true · ASK pass-or-refuse · WRITE ⊕ · READ BACK exactly-one), with the discount specimen beneath (deal ⊕ loyalty — 'pick one').",
          "Read the centre panel as the reading and checking: the disagreement question printed as a coin (DIFFER → TRUE · SAME → FALSE) with three one-question reads beneath; and the agreement test's walk drawn with the edges crossed (T,T refuse · F,F refuse · middles pass) — the top row, mandatory.",
          "Use the right panel as the bridge: the compound rule written large — (crate AND till) OR (preorder AND paid) — every piece named, and the three questions stacked beneath it: which join binds first? where does the flip land? what computes when? Chapter 5's whole subject, left standing at the door.",
        ],
      },
      exercise: {
        title: "Exercise — Write, read, check, combine",
        task: "Part one: write one exactly-one rule from your own world with the recipe (both-true case found first). Part two: read three either-ors this week by the disagreement question only. Part three: check one choice rule with the agreement test, edges included. Then set up the bridge: find one real compound rule and name its operations.",
        hint: "Part one: e.g., 'one shipping address: home XOR locker'. Part two: menus, toggles, diffs — 'differ or same?', one question each. Part three: both edges must refuse, middles pass. Bridge: e.g., 'if open AND (card OR cash) AND NOT banned' — ANDs, an OR, one flip.",
        solution: [
          "The writing (recipe run): 'one shipping address: home XOR locker' — (1) the both-true case: both addresses entered. (2) The question: should both pass? NO — one parcel, one address. (3) Written: home ⊕ locker, prose 'pick one address'. (4) Read-back: home only → TRUE; both → FALSE (the form waits); neither → FALSE. Honest exactly-one, labelled.",
          "The reading (one question each): the menu 'soup ^ salad' — soup T, salad F: differ? YES → TRUE. The wifi detector — then T, now T: differ? NO → FALSE (unchanged). The flags — enabled T, disabled F: differ? YES → TRUE (healthy wiring, as drawn). Three either-ors, three questions, zero prose re-parsed.",
          "The check (agreement test): 'one window per order' — (T,T) both windows: refuses ✓ (the van cannot double-book). (T,F), (F,T): pass ✓. (F,F): refuses ✓. Edge-wishes asked: 'both could book?' — no (the bug this rule kills); 'neither could pass?' — no (that would be a different guard). Shape confirmed; the top row was tested first, on purpose. The bridge: 'if open AND (card OR cash) AND NOT banned' — two ANDs, one OR, one flip: a compound, Chapter 5's subject.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The choice rule, computed case by case",
      setup: "The till's new rule: 'one payment method per sale — card XOR cash.' Four counters are described: both methods offered; card only; cash only; neither (the empty till and the dead machine). Compute the rule at each, and say what the customer's fix is at the both-true counter.",
      steps: [
        "Both offered: card T, cash T → the inputs AGREE (both true) → XOR is FALSE → the sale cannot complete this way. The fix is a choice: drop one method — the grey-out is the rule working, not the app failing.",
        "Card only: T, F → the inputs DISAGREE → TRUE → the sale runs on the card. Cash only: F, T → TRUE → the sale runs on cash. The two middles pass: either alone is exactly what 'one method' means.",
        "Neither: F, F → agree (both false) → FALSE → no method, no sale — the choice rule refuses the empty counter just as OR did.",
        "The verdict: refuses both edges, passes the two middles — and its signature refusal sits at the TOP, at the too-much case. The four counters, computed: F, T, T, F — the choice shape, whole.",
      ],
    },
    {
      title: "Worked example 2 — The one-case duel: OR vs XOR, fought and scored",
      setup: "Two stall cards, one word: the TILL's 'cash or card' and the MENU's 'soup or salad — pick one'. Fight the duel on the four cases: score each case for OR and for XOR, and state the rule the duel leaves behind.",
      steps: [
        "Round one, (T,T): the till — both working: OR says TRUE (the sale goes — either method, both fine: the generous settlement). The menu — both chosen: XOR says FALSE (pick one: the deal refuses). DIFFERENT — the duel's whole stake in one case.",
        "Round two, (T,F) and (F,T): the till — card down, cash up: both joins say TRUE. The menu — soup only: both joins say TRUE. AGREEMENT: either-side cases pass under both joins — the middles are common ground.",
        "Round three, (F,F): the empty counter, the empty order: both joins say FALSE — the bottom is common ground too. Final score: 3 agreements, 1 difference, and the difference is the both-true line.",
        "The rule the duel leaves: choose the join by the both-true case, in advance, in writing. 'Should both count?' — YES writes OR (the till), NO writes XOR (the menu). One question, asked at design time, and the word 'or' never ambushes a specification again.",
      ],
    },
    {
      title: "Worked example 3 — The difference detector, run on the market week (the chapter's capstone)",
      setup: "The audit compares Friday and Saturday readings for five canon flags: crate (arrived T/F), till (open T/F), awning (up T/F), queue (longer than five T/F), buns (sold out T/F). Friday 9am: T, T, T, T, F. Saturday 9am: T, T, F, F, T. Run the detector flag by flag; then answer the audit's two questions: which flags changed, and what does the detector never say?",
      steps: [
        "Flag by flag, differ-or-same: crate — T vs T: SAME → FALSE (nothing to report). Till — T vs T: SAME → FALSE. Awning — T vs F: DIFFER → TRUE (it came down: check the wind).",
        "Queue — T vs F: DIFFER → TRUE (the queue shrank below five: a slow morning). Buns — F vs T: DIFFER → TRUE (they sold out: flip the toggle, bake more). The week's changes: awning, queue, buns — three flags, three honest TRUEs.",
        "The detector's silence: it never says WHAT changed (the awning came down, not up — the reading pair says that, the join cannot), never WHEN (between the readings is all it knows), never WHY (the wind, the weather, the rush — outside its jurisdiction).",
        "The verdict: three TRUEs, two FALSEs, one value each — differ or same — and the audit's follow-ups are all other tools' jobs: the toggle (NOT) flips the sign, the rule (AND/OR) decides the response, the report (Module 4's conditionals) states the implication. The join that notices; the belt that acts: the family, working together — and Chapter 5 combines them.",
      ],
    },
  ],

};
