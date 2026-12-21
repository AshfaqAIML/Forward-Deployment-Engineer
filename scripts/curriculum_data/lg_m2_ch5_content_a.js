// Course 4 (lg) — Module 2 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (the stack: precedence, parentheses).

module.exports = {

  meta: {
    course: "Logic, Sets and Proof",
    courseId: "Course 4 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Logical Operations",
    chapter: "Combining Logical Operations",
    coverTitle: "Combining Logical Operations",
    coverMeta: [
      "Module 2 — Logical Operations · Chapter 5 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: all four operations — now they work in one line",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 4 · Logic, Sets and Proof — Module 2, Chapter 5: Combining Logical Operations · FDE Academy",
    intro: {
      para: "Four tools are on the belt — AND (both), OR (at least one), NOT (the swap), XOR (exactly one) — and this chapter is the craft of using them TOGETHER. Real rules are never one join: 'if (crate AND till) OR (preorder AND paid), accept the order'; 'if NOT delivered AND after four, page the driver'. A compound is a rule built from several operations in one expression — and computing it takes exactly two things: an ORDER (which operation runs first) and a METHOD (compute inward).",
      para2: "The order has a name: PRECEDENCE — NOT binds tightest, then the joining tier (AND and XOR), then OR loosest; and PARENTHESES override everything, always. The method has a name too: COMPUTE INWARD — the innermost brackets first, one operation at a time, each answer replacing its sub-expression until one value remains. Between them, any compound — any size, any mixture — reduces to TRUE or FALSE by pure bookkeeping: no intuition, no rereading, no mood. This is the chapter where the module's four small arithmetics become one machine.",
      para3: "Three lessons carry the chapter. Lesson 1 builds the stack: precedence named and justified, parentheses as the override, compute inward as the universal method, and the flat-vs-nested pair compared (p AND (q OR s) against (p AND q) OR s — Module 1's echo, computed at last). Lesson 2 takes compounds to the stall: the runner rule parsed and traced, StallLine's guard patterns read as one line each, ambiguity killed in writing, and the three-step decomposition (NAME · FIND · TRACE) carried from Module 1 into full compound work. Lesson 3 is the craft: writing compounds from speech, reading them with the sweep, checking them with two traces — and the bridge to Chapter 6, where the join's output becomes a VALUE with a name of its own.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The chapter's load-bearing words — compound, precedence, nest, compute inward, the sweep, the two traces — are the working vocabulary of every condition ever written, and they are the last new words the module asks for.",
    workedIntro: "The worked examples run the machine end to end: the runner rule parsed and computed line by line; the flat and the nested expression computed both ways and compared; and a compound written from Amara's spoken sentence, from speech to ink to value — the capstone the whole module has been walking toward.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a COMPOUND is: an expression built from statements and two or more operations.",
    "State the belt's PRECEDENCE: NOT tightest, then AND and XOR, then OR loosest — parentheses override all.",
    "Compute any compound INWARD: innermost brackets first, one operation at a time, each answer replacing its sub-expression.",
    "Show why parentheses are not decoration: p AND (q OR s) and (p AND q) OR s differ at real cases.",
    "Parse a compound with the three steps: NAME the operations, FIND the innermost brackets, TRACE the computation.",
    "Read a StallLine rule as ONE LINE: the guard pattern, compound — conditions joined, nested, negated, all in one expression.",
    "Kill ambiguity in writing: parenthesise every compound whose reading matters, whatever the precedence allows.",
    "Write a compound FROM SPEECH: the recipe — say it, split it into AND-phrases and OR-phrases, parenthesise, compute.",
    "Read a compound with the SWEEP: outermost operation last — find it, and the expression's top-level meaning is found.",
    "Check a compound with the TWO TRACES: one case that must fire, one case that must not — walked, verdicts compared.",
    "Point at the bridge to Chapter 6: the Boolean — the compound's output, promoted to a VALUE with a name.",
  ],

  familiar: {
    paras: [
      "Saturday, market day, and the rush is real. Amara improvises a rule on the spot, mid-order: 'Accept the order if the crate came and the till is open — OR if it is a preorder and it's paid — and obviously not if they're banned.' Dee types as she speaks, and the operations console shows the finished line: (crate AND till) OR (preorder AND paid) AND NOT banned. Ben looks at it and feels the module arrive: four chapters of single joins, and here they all are in one sentence — two ANDs, an OR, a flip, three pairs of brackets — and the dashboard still answers in one word: ACCEPT: TRUE.",
      "'How did it know what to compute first?' Ben asks — the right question, and the chapter's first subject. Dee writes the same rule WITHOUT brackets on the whiteboard: crate AND till OR preorder AND paid AND NOT banned. 'Same words,' she says. 'Is it the same rule?' The room goes quiet. The answer is precedence: NOT first, ANDs next, OR last — so even the unbracketed line computes in a fixed order, and the console would still say TRUE. 'Then why the brackets?' Ben asks. Dee erases one pair — crate AND (till OR preorder) AND paid AND NOT banned — and computes it on a Tuesday-morning case where the answers differ: same words, same precedence, different rule. The brackets are not decoration; they are the rule's SHAPE, and shape is meaning.",
      "And the method that makes any compound safe is almost boring: COMPUTE INWARD. Innermost brackets first; one operation at a time; each answer replaces its little expression, shrinking the line until one value is left. Ben runs Saturday's order through it on the napkin — banned FALSE, paid TRUE, preorder TRUE, till TRUE, crate TRUE — and five small steps later the whole sentence is TRUE: accepted, with the arithmetic shown. Module 1's decomposition habit (NAME · FIND · TRACE) returns to carry it: name the operations, find the innermost brackets, trace the computation. The four tools, one machine, one method — and the rush never has to wait for intuition.",
    ],
    transition: "We begin where the machine begins: with the order of operations.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The stack: precedence, parentheses, compute inward",
      paras: [
        "This lesson builds the machine's clock. PRECEDENCE is named and justified (NOT tightest, then the joins, then OR loosest), PARENTHESES take their place as the override that always wins, COMPUTE INWARD arrives as the universal method — and the flat and the nested expression are computed side by side, the module's oldest open question, settled.",
      ],
      concepts: [
        {
          term: "Precedence — the order of the belt",
          what: "The belt's fixed order of operations, stated once and honoured by paper, code and console alike: NOT binds TIGHTEST (it coats the statement beside it before any join looks); then the JOINING TIER — AND and XOR, computed left to right among themselves; then OR, LOOSEST, computed last. So crate AND till OR preorder computes as (crate AND till) OR preorder — the AND first, the OR last — and NOT banned AND paid computes as (NOT banned) AND paid: the flip on banned, then the join. Precedence is a convention, but a near-universal one, and it means every unbracketed line still has exactly ONE reading.",
          why: "Because without a fixed order, a compound is a question with several answers: 'crate AND till OR preorder' could be either of two rules, and the machine must pick one. Precedence picks — the same pick everywhere — and the learner who knows the pick reads unbracketed code without fear. The order also has a logic worth seeing: the flip is a one-word coat (dresses its neighbour first); the ANDs are the load-bearing walls (built before the wiring); the OR is the broadest hall (last, connecting the rooms). Tightest-first mirrors how the sentence is BUILT.",
          where: "Every unbracketed compound in every language; the reading of every inherited codebase; the writing of every rule where brackets would be noise.",
          connects: "Chapter 3's NOT-first rule (one tier of the stack, met early); parentheses (next concept: the override); compute inward (the method that uses the stack).",
          how: "Read three unbracketed lines with the stack, aloud: 'crate AND till OR preorder' → (crate AND till) OR preorder — AND first. 'NOT banned AND paid' → (NOT banned) AND paid — the coat first. 'a OR b AND c' → a OR (b AND c) — the AND first, the OR last: the classic surprise, and now a settled one.",
        },
        {
          term: "Parentheses — the override that always wins",
          what: "The rule above every rule: whatever the precedence says, PARENTHESES DECIDE — the expression inside a bracket computes first, whatever it contains, whatever surrounds it. So crate AND (till OR preorder) is NOT the (crate AND till) OR preorder of a moment ago: the bracket promotes the OR to run INSIDE the AND's arm, and the whole rule's shape changes. Precedence is the default reading for lines written without brackets; parentheses are the writer's hand on the shape itself. The professional habit follows: in any expression whose reading MATTERS, write the brackets even where precedence would allow their absence — the brackets are documentation that survives every reader's memory lapse.",
          why: "Because the flat and the nested pair — p AND (q OR s) against (p AND q) OR s — genuinely differ (the next concept computes the difference), and real rules live on exactly that difference. The unbracketed line delegates its shape to the reader's memory of precedence; the bracketed line states its shape on its face. Code review, audits and midnight debugging all read the bracketed line faster — and the convention 'bracket what matters' costs the writer one second and buys the reader the truth.",
          where: "Every compound whose shape matters; every codebase's style guide ('parenthesise, always'); every specification that must survive translation.",
          connects: "Precedence (what the brackets override); the flat-vs-nested pair (next concept: what the override is worth); Chapter 3's coat (brackets inside a flip: NOT (p AND q)).",
          how: "Take the unbracketed 'a OR b AND c' and bracket it both ways: a OR (b AND c) — precedence's own reading, the AND first. (a OR b) AND c — the override: the OR is promoted inside the AND's arm. Then value both at (a F, b T, c F): the first — T OR (T AND F) = T OR F = TRUE; the second — (F OR T) AND F = T AND F = FALSE. Same inputs, different shape, different answer: the brackets did it.",
        },
        {
          term: "Compute inward — the universal method",
          what: "The method that computes ANY compound, any size, any mixture: (1) find the INNERMOST bracket; (2) compute it — one operation, by its own four-case (or two-case) rule; (3) replace the little expression with its answer, shrinking the line; (4) repeat until one value remains. The runner rule on real inputs — (crate AND till) OR (preorder AND paid), with crate T, till T, preorder F, paid T — walks in three steps: (T AND T) = TRUE; (F AND T) = FALSE; TRUE OR FALSE = TRUE. Every step is a single-operation computation the learner has already walked alone; the compound is those small computations, CHAINED.",
          why: "Because the method converts the module's whole toolkit into bookkeeping: no compound is ever bigger than its innermost bracket, and every answer shrinks the problem. The beginner's compound-anxiety (too many operations, where to start) dissolves into a loop a child can run — innermost, compute, replace — and the method scales without change from three operations to thirty. It is also the machine's own method: the processor computes the same way, inward and one operation at a time, so the learner is running, by hand, exactly what the hardware runs at a billion steps a second.",
          where: "Every compound ever computed, by hand or machine; the console's ACCEPT: TRUE, decomposed; every exam question the course will ever set.",
          connects: "The four single-operation walks (the steps the method chains); the three-step decomposition (NAME · FIND · TRACE — Lesson 2's frame for it); Chapter 6 (the method's output: a value).",
          how: "Compute Saturday's full rule on the napkin, method shown: (crate AND till) OR (preorder AND paid) AND NOT banned, inputs T, T, T, T, F. Innermost: (T AND T) = TRUE; (T AND T) = TRUE; NOT F = TRUE. Next tier: TRUE AND TRUE = TRUE. Top: TRUE OR TRUE = TRUE — accepted, five small steps, every one already learned.",
        },
        {
          term: "Flat vs nested — the oldest open question, computed",
          what: "Module 1 met the nest and deferred the arithmetic; this chapter computes it. The pair: FLAT — (p AND q) OR s; NESTED — p AND (q OR s). Same three statements, same two operations, one difference in shape — and the shapes DIFFER: at (p F, q F, s T) the flat gives (F AND F) OR T = TRUE, while the nested gives F AND (F OR T) = F AND T = FALSE. The flat is s's rescue admitted at the top (OR last: s alone can carry the rule); the nested is p's gate kept shut (AND last: without p, nothing passes). Which one a rule means depends on what the rule PROMISES — and the difference is exactly one pair of brackets.",
          why: "Because nearly every compound bug in the working world is a flat/nested swap: the requirement meant p AND (q OR s) ('the manager signs, with either form attached'), the code wrote (p AND q) OR s ('the manager and form A, or... anyone else?') — and the s-path let everything through. Computing the pair once, in public, on the case where they split, plants the immune response for every later encounter: see an AND-OR compound, ask WHERE THE BRACKETS SIT, and check the split case before trusting either reading.",
          where: "Every AND-OR compound ever written (the split case is always one bracket away); requirement translations; Module 3's equivalence laws (the pair's formal study).",
          connects: "Module 1's nest (deferred arithmetic, now delivered); compute inward (the method that showed the split); the guard pattern (Lesson 2: real rules, real brackets).",
          how: "Compute the pair at the split case (p F, q F, s T), both shapes written: FLAT — (F AND F) = FALSE, then FALSE OR T = TRUE. NESTED — (F OR T) = TRUE, then F AND TRUE = FALSE. TRUE against FALSE: the brackets decided. Then say the shapes in speech: flat — 'both of the first two, OR the third alone'; nested — 'the first, AND either of the others'.",
        },
      ],
      figure: {
        file: "lg_m2_ch5_fig1_stack.png",
        caption: "Figure 2.13 — The stack: the belt's precedence drawn as a tower (NOT tightest at the top, the joining tier AND · XOR in the middle, OR loosest at the base — each tier computed before the one beneath it); the override (parentheses always win — the same words bracketed two ways, two different rules, the split case computed); compute inward (the universal method: innermost bracket, one operation, replace, repeat — Saturday's rule walked in five shown steps); and the flat-vs-nested pair computed side by side (p AND (q OR s) against (p AND q) OR s at the split case — TRUE against FALSE, one pair of brackets apart).",
        reading: [
          "Reading the picture: the left panel is the tower — three storeys labelled NOT / AND · XOR / OR, each with its one-line character ('the coat dresses first · the walls build next · the hall connects last'), and the stack's sentence: tightest first, whatever the brackets say otherwise.",
          "Read the centre panel as the method: Saturday's rule written with its five computation steps shown as a shrinking staircase — (T AND T)=TRUE, (T AND T)=TRUE, NOT F=TRUE, TRUE AND TRUE=TRUE, TRUE OR TRUE=TRUE — each step one operation, each answer replacing its little expression, one value at the bottom.",
          "Use the right panel as the pair: the flat and the nested expression written side by side and computed at the split case (p F, q F, s T) — flat TRUE, nested FALSE — with the brackets circled as the entire difference, and Module 1's deferred question marked PAID.",
        ],
      },
      exercise: {
        title: "Exercise — The stack, the brackets, the method",
        task: "Part one: read three unbracketed compounds with the precedence stack (brackets added by you, aloud). Part two: bracket 'a OR b AND c' both ways and compute both at (a F, b T, c F). Part three: compute Saturday's rule — (crate AND till) OR (preorder AND paid) AND NOT banned — inward, on inputs crate T, till F, preorder T, paid T, banned F, showing every step.",
        hint: "Part one: 'p AND q OR r' → (p AND q) OR r; 'NOT p AND q' → (NOT p) AND q; 'a OR b AND c' → a OR (b AND c). Part two: at (F, T, F) both readings give FALSE (F OR F = F; T AND F = F) — the split needs a different case: try (a T, b F, c F), where precedence gives TRUE and the override gives FALSE. Part three: (T AND F)=FALSE; (T AND T)=TRUE; NOT F=TRUE; TRUE AND TRUE=TRUE; FALSE OR TRUE=TRUE — accepted.",
        solution: [
          "The stack, read: 'p AND q OR r' — the AND is tighter: (p AND q) OR r. 'NOT p AND q' — the coat first: (NOT p) AND q. 'a OR b AND c' — the AND tighter than the OR: a OR (b AND c). Three lines, one rule, every unbracketed sentence has exactly one reading.",
          "The brackets, both ways. At (a F, b T, c F): precedence's own reading — a OR (b AND c) = F OR (T AND F) = F OR F = FALSE; the override — (a OR b) AND c = (F OR T) AND F = T AND F = FALSE. Both FALSE at these inputs — the pair needs the right case to split. The split case is (a T, b F, c F): precedence's reading — T OR (F AND F) = T OR F = TRUE (a alone carries the rule); the override — (T OR F) AND F = T AND F = FALSE (c's false is fatal at the top). Same words, same inputs, opposite verdicts: the brackets decided, and the case that proves it is named.",
          "Saturday's rule, computed inward at (T, F, T, T, F): STEP 1 — (crate AND till) = (T AND F) = FALSE. STEP 2 — (preorder AND paid) = (T AND T) = TRUE. STEP 3 — NOT banned = NOT F = TRUE. STEP 4 — the joining tier: TRUE AND TRUE = TRUE. STEP 5 — the top: FALSE OR TRUE = TRUE. ACCEPTED — five steps, each one a walk already learned, the whole sentence one value.",
        ],
      },
    },
  ],

};
