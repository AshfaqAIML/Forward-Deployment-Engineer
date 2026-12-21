// Course 4 (lg) — Module 2 Chapter 5 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the stack, the nests, and the craft. The first builds the order of operations and shows compute inward working. The second takes compounds to the stall: the runner rule as a tree, the guard pattern compounded, ambiguity killed. The third is the craft — writing from speech, sweeping, two-trace checking — and the bridge to the Boolean.",
    figures: [
      { number: "Figure 2.13", ref: "Lesson 1", note: "The precedence tower (NOT tightest · AND/XOR middle · OR loosest); the override (parentheses always win); compute inward (Saturday's rule walked in five shown steps); the flat-vs-nested pair computed at the split case — TRUE against FALSE, one pair of brackets apart." },
      { number: "Figure 2.14", ref: "Lesson 2", note: "The runner rule as a tree (weather group, calendar group, top-level OR); the guard pattern compound (three console lines, three trees); ambiguity killed ('paid AND (card OR wallet)' against the flat reading that ships unpaid orders); NAME · FIND · TRACE, carried." },
      { number: "Figure 2.15", ref: "Lesson 3", note: "Writing from speech (say it with pauses · split · bracket · compute a test case); the sweep (the top-level operation names the character in five seconds); the two traces (must fire, must not — the attack chosen on purpose); the bridge — the one output, about to be named: the Boolean." },
    ],
    tables: [
      "One table supports this chapter: the two-trace record in Guided practice (the rule, the must-fire case walked, the must-not case walked, verdicts beside intents) — the checking method that replaces 'looks right', made permanent.",
    ],
  },

  practical: [
    "Convert one spoken rule from your own week with the recipe: say it with pauses, split into phrases, bracket the shape, compute a test case.",
    "Sweep every compound you meet today: find the top-level operation first, name the character (strict chain, generous branch, refusal), then read inward.",
    "Bracket where it matters: take one unbracketed compound you own and write the parentheses that state its shape on its face — then find the split case against the other reading.",
    "Check one compound with the two traces: the case that must fire, and the attack case that must not — walked inward, verdicts beside intents.",
    "Name the output: every compound you compute this week, say what the single remaining value is called — a Boolean — and point at Chapter 6, where it gets its chapter.",
  ],

  mistakes: [
    { mistake: "The flat read: 'p AND q OR s' read left to right, computing the OR first — and building the wrong rule.", why: "Prose is read left to right, and the beginner carries the habit into algebra: (p AND q) gets computed, then 'OR s' joins it — which happens to be correct by luck sometimes and wrong others, because precedence says AND first and the left-to-right instinct says whatever it meets first. The unbracketed line has ONE reading, and it is the tower's, not the eye's.", fix: "The tower, said aloud before reading any compound: NOT first, AND and XOR next, OR last. Then the sweep: find the top-level operation (for 'p AND q OR s' it is the OR — the line is generous at the top, strict in its left arm). Where the tower's reading is not the intended rule, the brackets are the fix — written, not remembered." },
    { mistake: "The bare compound shipped: '(crate AND till) OR preorder AND paid' written without brackets, precedence trusted to carry the intent.", why: "Precedence gives the line exactly one reading — but is it THE rule? The unbracketed line computes ((crate AND till) OR (preorder AND paid)) — the ANDs bind first, the OR tops — which here happens to match the intent. The trust is misplaced anyway: the next reader (or the same reader, at 3am, or in a language with slightly different rules) re-derives the shape from memory, and memory is not a spec.", fix: "The writer's law: brackets where the reading matters, always. The cost is one keystroke; the benefit is documentation that survives every reader's lapse — and the split-case habit behind it: bracket, then find the case where the other bracketing would differ, and confirm yours is the one that refuses it." },
    { mistake: "The pauses flattened: Amara's spoken groups ('crate and till — OR — preorder and paid') written as a single AND-chain.", why: "Speech carries grouping in its pauses and stress, and the writer who transcribes only the words loses the tree: 'crate AND till OR preorder AND paid' is ambiguous on its face (to a left-to-right reader), and the flattened version ('crate AND till AND preorder AND paid' — all ANDs) is a different rule entirely: the strictest possible, refusing every walk-in order the branch was built to accept.", fix: "The recipe's first two steps, in order: SAY IT BACK with the pauses marked (the pauses are the groups), then SPLIT into and-phrases and or-branches before any operator is written. The test case closes the loop: compute one real morning with the speaker, and a flattened rule fails visibly (the healthy order refuses) — caught at the desk, not in the refund queue." },
    { mistake: "The coat's scope guessed: NOT banned AND (branch) written as the ban inside one arm only — 'the ban coats the preorder path, surely, not the walk-ins...'.", why: "A flip's coat covers exactly what its parentheses (or precedence) give it, and the beginner places the coat by feel — usually on the nearest arm, which reads 'naturally' and guards half the rule. The banned walk-in then walks in: the coat never touched their path. Scope is not a matter of emphasis; it is a matter of brackets.", fix: "Ask the scope question out loud: 'does this NOT cover ONE arm or the WHOLE rule?' — then bracket the answer: the whole rule puts NOT banned at the top, beside the branch: NOT banned AND ((crate AND till) OR (preorder AND paid)). The two-trace check then proves it: the banned walk-in (the must-not case) must refuse — and with the coat at the top, it does, always." },
    { mistake: "The exhaustive walk attempted: all thirty-two cases of a five-statement compound listed by hand, 'to be thorough' — and abandoned (or wrong) by case nine.", why: "Exhaustive checking is the RIGHT instinct at the wrong scale: cases double with every statement (2, 4, 8, 16, 32...), and hand-walking beyond three statements produces fatigue errors faster than it produces certainty. The exhaustive version exists — it is Module 3's truth table, and the machine walks it in microseconds — but the hand-check has a better tool at compound size.", fix: "The two traces at compound size, the table at truth size: pick the must-fire case and the must-not case (the attack), trace both inward, and match verdicts to intents. When the rule is high-stakes enough to need ALL cases, that is the signal to build the truth table (Module 3) — or to write the thirty-two lines as a program, not a pen exercise. Method matches scale: craft, not martyrdom." },
    { mistake: "The output left unnamed: the compound computes TRUE, and the learner moves on without ever saying what the value IS.", why: "The module's operations produce values that are used everywhere (flags, dashboards, conditions) but studied nowhere yet — and the unnamed value stays invisible: 'TRUE' is read as 'yes' rather than as a piece of DATA with its own type, its own producers (statements, comparisons, compounds), and its own storage (variables, flags, state). The blindness surfaces later, when 'is_open: true' in a config file looks like magic rather than like a Boolean, stored.", fix: "Name it, every time: the compound's single remaining value is a BOOLEAN — TRUE or FALSE, a value like a number, storable and passable and comparable. Say it when you compute it, point at where it lands (the dashboard line, the flag, the if-statement), and carry the name into Chapter 6, where the value gets the full chapter it has earned since Chapter 1." },
  ],

  guided: [
    {
      title: "Activity 1 — Compute inward, by hand (10 minutes)",
      text: "Take one compound from your own world (a rule with at least two operations) and compute it completely by hand on two described situations: innermost brackets first, one operation at a time, each answer replacing its sub-expression, until one value remains. Write every step. The activity is done when both computations end in a single value with the steps shown.",
      tableNote: "Table 1 — My computation, inward",
      headers: ["Step", "The shrinking expression", "The operation computed"],
      widths: [12, 52, 36],
      rows: [
        ["1", "(example: (T AND F) OR (T AND T))", "the innermost left group: T AND F = F"],
        ["2", "( )", "( )"],
        ["3", "( )", "( )"],
        ["4", "( )", "( )"],
        ["end", "the one value: ___", ""],
      ],
      tableAfter: "Read the finished column as the method's promise: no compound is bigger than its innermost bracket, and every answer shrinks the line. This table is the processor's own loop, run by hand — the machine, felt.",
    },
    {
      title: "Activity 2 — The sweep, five seconds a line (10 minutes)",
      text: "Collect three compounds from your own world (settings, apps, terms and conditions, code you own) and sweep each: find the top-level operation, name the character (strict chain, generous branch, refusal over all), then read one group inward. The activity is done when three characters are named with their top operations identified.",
    },
    {
      title: "Activity 3 — The two-trace record (15 minutes, the chapter's artifact)",
      text: "Choose one compound rule you live by (or wrote this week) and check it with the two traces: the must-fire case (the rule's reason for existing) and the must-not case (the attack — the dangerous passage the rule exists to refuse). Trace both inward, write the verdicts beside the intents, and say whether the rule is checked. Keep the page — it is the module's last craft artifact before the diploma.",
      tableNote: "Table 2 — My two-trace record",
      headers: ["The rule (compound)", "Must fire: the case, traced", "Must not: the attack, traced", "Verdicts match?"],
      widths: [30, 28, 28, 14],
      rows: [
        ["(example: NOT banned AND ((crate AND till) OR (preorder AND paid)))", "healthy order → TRUE ✓", "banned walk-in → FALSE ✓", "yes"],
        ["(my rule)", "( )", "( )", "( )"],
        ["(my rule)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep this page: the two traces are the compound writer's proof of work — and the value both traces end in is the module's last subject: the Boolean, Chapter 6, where the output finally gets its name.",
    },
  ],

};
