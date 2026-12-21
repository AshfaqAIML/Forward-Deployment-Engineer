// Course 4 (lg) — Module 2 Chapter 5 content, part C: Lesson 3
// (the craft: compounds that stay honest) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The craft: compounds that stay honest",
      paras: [
        "The stack is built and the stalls are traced; this lesson makes the craft yours. Writing a compound FROM SPEECH (the recipe: say it, split it into phrases, bracket the shape, compute a test case), reading with the SWEEP (find the top-level operation first — the expression's character in one look), checking with the TWO TRACES (a case that must fire, a case that must not) — and the bridge to Chapter 6, where the compound's output becomes a VALUE with a name: the Boolean.",
      ],
      concepts: [
        {
          term: "Writing a compound — from speech to ink",
          what: "The recipe for converting a spoken rule into a compound that says what the speaker meant: (1) SAY IT BACK, slowly, with the pauses marked — the pauses are the groups ('accept the order if — the crate came and the till is open — OR — it is a preorder and it is paid'). (2) SPLIT IT into phrases: each 'and'-phrase is a group candidate, each 'or' a top-level branch, each 'not' a coat. (3) BRACKET THE SHAPE: groups in parentheses, the top operation visible without parsing. (4) COMPUTE A TEST CASE: one real morning, traced inward, verdict compared with what the speaker would say. Four steps, two minutes, and the sentence survives translation.",
          why: "Because the spoken-to-written conversion is where compounds are born broken: the speaker's pauses carry the grouping ('crate and till, or preorder and paid'), and the writer who flattens the pauses into a string writes a different rule than the one that was said. The recipe's step 4 (compute a test case with the speaker's own morning) is the review that catches it — the same craft as Chapter 1's draft-back, grown to compound size, and the FDE's bread: the customer's sentence, the machine's line, one honest treaty between them.",
          where: "Every requirement translated into a feature flag; every policy sentence that must become a rule; every meeting that ends with 'so the condition is...'.",
          connects: "Chapter 1's recipe (the draft-back, grown); the guard pattern (what the recipe writes); the two traces (the test case, made mandatory next-but-one).",
          how: "Convert Amara's Saturday sentence with the recipe: SAY — 'accept if — crate and till — or — preorder and paid — and obviously not banned'. SPLIT — two and-groups, one or-branch, one coat. BRACKET — (crate AND till) OR (preorder AND paid) AND NOT banned... and notice the top question (does the ban coat the whole thing or the preorder arm only?) — asked and answered in speech: 'obviously not if they're banned' means the WHOLE: NOT banned AND ((crate AND till) OR (preorder AND paid)). COMPUTE — Saturday's order (all healthy, not banned) → TRUE: accepted, as spoken.",
        },
        {
          term: "Reading a compound — the sweep",
          what: "The reading discipline for other people's compounds: SWEEP the line once to find the TOP-LEVEL OPERATION — the last one computed, the one outside every bracket — and the expression's character is found before any detail is: a top-level AND is a strict chain (everything must hold); a top-level OR is a generous branch (any arm fires); a top-level NOT is a refusal wearing the whole line (the coat over everything — rare, and always worth noticing). Then read inward: each group's own top operation gives its character, and the tree fills in from the root down. The sweep is not computation — it is the table of contents, read in five seconds.",
          why: "Because the top-level operation is the compound's MEANING at one remove ('this rule is strict/generous/a refusal'), and finding it first changes how every later detail lands: the group characters are read as parts of a known whole instead of a string of equal-looking symbols. The sweep also finds the anomalies early: a top-level NOT over a long line, an OR where the requirement felt strict — the shapes that deserve a second look before any case is computed, and often the shapes where the bug lives.",
          where: "Every compound in review; every inherited codebase's condition lines; the exam paper's first pass.",
          connects: "Precedence (what makes the top well-defined); the tree (the sweep reads it root-first); the two traces (the sweep's findings, verified).",
          how: "Sweep three lines, characters named in five seconds each: '(crate AND till) OR (preorder AND paid)' — top: OR → generous branch: either arm. 'paid AND (card OR wallet)' — top: AND → strict chain: paid, then a method. 'NOT ((crate AND till) OR (preorder AND paid))' — top: NOT → a refusal over everything: the not-acceptable state, whole. Three characters, three readings begun right.",
        },
        {
          term: "Checking a compound — the two traces",
          what: "The checking discipline that replaces 'looks right': pick TWO CASES on purpose — one that MUST fire (the rule's reason for existing: a healthy order) and one that MUST NOT (the rule's reason for guarding: an unpaid order, a banned customer) — and TRACE both, inward, verdicts written beside the intents. The rule is checked only when both verdicts match their intents; anything else is a found bug, at the desk, in minutes. The choice of the must-not case is the craft's heart: it should be the case the rule exists to refuse — the dangerous one, the one whose passage would cost money — because that is the case the flat/nested bug always lets through.",
          why: "Because compounds have too many cases to walk exhaustively (five statements make thirty-two), and the two traces are the cheapest sound check in the book: the must-fire case proves the rule can do its job; the must-not case proves it cannot be fooled; together they exercise the top-level shape, at least one group, and usually the brackets where the bugs live. The habit is the QA instinct in miniature — and the choice of the second case is the security instinct: attack your own rule, once, with the case it must refuse.",
          where: "Every compound the learner writes; code review (ask for the two traces); Module 3's full tables (the exhaustive version, for when it matters).",
          connects: "The wish-cases of Chapters 1-4 (grown into the two-trace method); compute inward (the trace's engine); Module 3's truth tables (the exhaustive check, coming).",
          how: "Check the acceptance rule with two traces: MUST FIRE — a healthy walk-in order (crate T, till T, preorder F, banned F): ((T AND T) OR (F AND ...)) → TRUE AND the top → accepted ✓. MUST NOT — a banned customer's preorder (crate F, till F, preorder T, paid T, banned T): the ban coats everything → NOT T = F → the whole AND → FALSE → refused ✓. Both verdicts matched: the rule is checked, in four minutes, by hand.",
        },
        {
          term: "The bridge to Boolean values — the output gets a name",
          what: "The chapter's door, and the module's last. Every compound, however tall its tree, computes to ONE value — TRUE or FALSE — and Chapter 6 finally names that value properly: a BOOLEAN, a value in its own right, like a number, storable, comparable, passable around a system. The dashboard's ACCEPT: TRUE is a Boolean; the toggle's sold_out is a Boolean; the compound's output is a Boolean that can sit in a variable, drive a flag, or feed the next operation — the algebra's products, circulating. The learner crosses the bridge owning every producer of Booleans (statements, comparisons, whole compounds) and ready to meet the value itself: what it is, where it lives in the machine, and why Boole gave it his name.",
          why: "Because the module has been computing Booleans since Chapter 1 without ever stopping to study THEM — and the study pays: the value's properties (two-ness, storability, the comparisons that produce it, the flags that hold it) are the working world's daily material (feature flags, state machines, query filters) and Module 3's foundation (tables are Boolean computations, laid out completely). The bridge is the course's structure at its cleanest: five chapters of operations, then the value they all produce, then the tables that lay the computations bare.",
          where: "Every compound's output, everywhere; feature flags and state (Chapter 6's subjects); Module 3's truth tables (Boolean computations, complete).",
          connects: "Compute inward (the method that reduces to the value); the guard's treaty (the value drives the action); Chapter 6 (the value, met at last).",
          how: "Set up the bridge on the console: the compound computes → ACCEPT: TRUE — and Dee taps the value: 'What is this THING? It is not a number, not a word — it is a value of its own kind, and it has a name, a history and a whole chapter.' The learner's answer, already half-earned: TRUE — a Boolean. Chapter 6 takes it from here.",
        },
      ],
      figure: {
        file: "lg_m2_ch5_fig3_guard.png",
        caption: "Figure 2.15 — The craft: writing from speech (the recipe — say it with pauses, split into phrases, bracket the shape, compute a test case: Amara's Saturday sentence, converted); reading with the sweep (find the top-level operation: the compound's character in five seconds — strict chain, generous branch, or refusal); checking with the two traces (a case that must fire, a case that must not — walked inward, verdicts beside intents, the must-not chosen as the attack); and the bridge to Chapter 6 — the compound's one output, TRUE or FALSE, about to get its name: the Boolean.",
        reading: [
          "Reading the picture: the left panel is the writing — the recipe as four cards (SAY with pauses marked · SPLIT into phrases · BRACKET the shape · COMPUTE a test case), with the Saturday sentence above and its finished compound below, the pauses visible as brackets.",
          "Read the centre panel as the sweep and the check: three one-line compounds with their top-level operations circled and characters named (generous · strict · refusal); and beneath, the two traces side by side — the healthy order firing TRUE ✓, the banned preorder refusing FALSE ✓ — verdicts beside intents.",
          "Use the right panel as the bridge: the compound reducing, step by step, to a single glowing value — TRUE — with the question beneath: 'what is this thing?' and the answer flagged for Chapter 6: a Boolean, the value with a name, the module's last light.",
        ],
      },
      exercise: {
        title: "Exercise — Write, sweep, check, name",
        task: "Part one: convert one spoken rule from your own world with the recipe (pauses, phrases, brackets, test case). Part two: sweep three compounds you meet this week and name each one's character from its top operation. Part three: check one compound with the two traces — the must-fire case and the must-not case, both traced inward. Then say what the compound's single output is called, and which chapter names it.",
        hint: "Part one: any rule with an 'or' in it — 'travel if the bus runs or (the bike is fixed and it is dry)'. Part two: top operation = character: AND strict, OR generous, NOT a refusal. Part three: choose the must-not case as the attack — the case the rule exists to refuse. The output: TRUE/FALSE — a Boolean, Chapter 6's subject.",
        solution: [
          "The writing (recipe run): SAY — 'travel if — the bus runs — or — the bike is fixed and it is dry'. SPLIT — an or-branch, an and-group inside the second arm. BRACKET — bus OR (bike_fixed AND dry). COMPUTE — the test morning: bus cancelled F, bike fixed T, dry T → F OR (T AND T) = F OR T = TRUE: I travel, as the sentence meant. Four steps, one honest compound.",
          "The sweep (three compounds, characters in five seconds): '(paid AND card) OR wallet' — top: OR → generous (any arm fires — the shape that shipped unpaid orders). 'open AND (card OR cash)' — top: AND → strict (open, then a method). 'NOT (delivered OR returned)' — top: NOT → a refusal over everything (the in-transit state, whole). Three characters, found first, details read as parts of known wholes.",
          "The check (two traces, the rule 'paid AND (card OR wallet) → ship'): MUST FIRE — paid T, card T, wallet F → T AND (T OR F) = T AND T = TRUE: ships ✓. MUST NOT — the attack: paid F, wallet T (the unpaid wallet order) → F AND (F OR T) = F AND T = FALSE: held ✓. Both verdicts matched — the rule is checked, the attack repelled, in four minutes by hand. And the compound's single output is called a BOOLEAN — Chapter 6 names it, and it is the module's last light.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The runner rule, parsed and traced",
      setup: "The rule: 'call the runner if (the queue is longer than five AND the awning is up) OR (it is Tuesday AND the market rush is on).' Three mornings are described: Monday 9am (queue T, awning T, Tuesday F, rush F); Wednesday (queue F, awning T, Tuesday F, rush F); Tuesday 11am (queue F, awning F, Tuesday T, rush T). Parse the rule, then trace each morning inward.",
      steps: [
        "The parse (NAME · FIND · TRACE): NAME — two ANDs, one OR (three operations). FIND — two innermost groups: the weather pair (queue ∧ awning), the calendar pair (Tuesday ∧ rush). TRACE — groups first, then the top OR.",
        "Monday 9am: weather — (T AND T) = TRUE. Calendar — (F AND F) = FALSE. Top — TRUE OR FALSE = TRUE → the runner is called: the queue and the awning did it.",
        "Wednesday: weather — (F AND T) = FALSE (one false is fatal, inside the group). Calendar — FALSE. Top — FALSE OR FALSE = FALSE → no runner: a quiet morning, correctly quiet. Tuesday 11am: weather — FALSE; calendar — (T AND T) = TRUE; top — TRUE → called: the market-day rush did it.",
        "The verdict: three mornings, three trees walked, one rule whose character the parse named at the start — strict locally (each group is an AND), generous globally (the top is an OR). The brackets are the character, and the character is the rule.",
      ],
    },
    {
      title: "Worked example 2 — Flat vs nested, computed both ways",
      setup: "Two brothers of the same three statements: FLAT — (p AND q) OR s. NESTED — p AND (q OR s). Compute both on all four listed cases: (p T, q T, s F), (p F, q T, s T), (p T, q F, s F), (p F, q F, s T). Where do they agree, where do they split, and which case is the market's danger case?",
      steps: [
        "(T, T, F): FLAT — (T AND T) OR F = TRUE OR F = TRUE. NESTED — T AND (T OR F) = T AND T = TRUE. Agree.",
        "(F, T, T): FLAT — (F AND T) OR T = F OR T = TRUE. NESTED — F AND (T OR T) = F AND T = FALSE. SPLIT — the nested rule refuses (p's gate is shut); the flat passes (s's rescue, admitted at the top).",
        "(T, F, F): FLAT — (T AND F) OR F = F OR F = FALSE. NESTED — T AND (F OR F) = T AND F = FALSE. Agree. (F, F, T): FLAT — (F AND F) OR T = TRUE. NESTED — F AND (F OR T) = F AND T = FALSE. SPLIT again — the same shape: without p, the flat rule can still fire on s alone.",
        "The verdict: they agree at two cases and split at two — every split case has p FALSE and s TRUE: the 'p missing, s present' mornings. The market's danger case is exactly one of them: (paid F, method T) — the unpaid order that the flat rule ships. One pair of brackets, two split cases, one entire class of production bugs: Module 1's deferred question, paid in full.",
      ],
    },
    {
      title: "Worked example 3 — From speech to ink to value (the module's capstone)",
      setup: "Amara, mid-rush, speaks the Saturday rule: 'Accept the order if the crate came and the till is open — or if it is a preorder and it is paid — and obviously not if they're banned.' Convert the sentence to a compound with the recipe, settle the one ambiguity it hides, compute Saturday's test order (crate T, till T, preorder F, paid F, banned F), and name the compound's output.",
      steps: [
        "SAY and SPLIT: the pauses give two and-groups (crate ∧ till; preorder ∧ paid), an or-branch between them, and one coat ('not if they're banned').",
        "BRACKET — and settle the hidden ambiguity: does the ban coat the whole rule or only the preorder arm? The speech says 'obviously not if they're banned' — the WHOLE: NOT banned sits at the top, beside the branch: NOT banned AND ((crate AND till) OR (preorder AND paid)). Asked, answered, bracketed.",
        "COMPUTE the test order (T, T, F, F, F), inward: (T AND T) = TRUE; (F AND F) = FALSE; TRUE OR FALSE = TRUE; NOT F = TRUE; TRUE AND TRUE = TRUE — ACCEPTED, as Amara meant.",
        "The verdict, and the name: the sentence became a tree, the tree became a computation, the computation became ONE VALUE — TRUE — and that value has a name the module has been using since Chapter 1 and finally studies next: a BOOLEAN. Speech to ink to value: the whole module in one worked example, and the bridge to Chapter 6 crossed.",
      ],
    },
  ],

};
