// Course 4 (lg) — Module 2 Chapter 5 content, part B: Lesson 2
// (the nests at the stall: compound rules, parsed and traced) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The nests at the stall: compound rules, parsed and traced",
      paras: [
        "The stack is built; this lesson takes it to work. The RUNNER RULE is parsed and traced end to end (a real compound, on real mornings), StallLine's GUARD PATTERNS are read as one line each (the compound version of Module 1's frame), AMBIGUITY is killed in writing (the brackets that decide, on purpose), and the three-step decomposition — NAME · FIND · TRACE — returns from Module 1 as the compound-reader's whole method.",
      ],
      concepts: [
        {
          term: "The runner rule — (queue AND awning) OR (Tuesday AND rush), parsed",
          what: "The market's real alarm, in full: 'call the runner if (the queue is longer than five AND the awning is up) OR (it is Tuesday AND the market rush is on)'. Parse it with the frame: two GROUPS (the weather group: queue ∧ awning; the calendar group: Tuesday ∧ rush), joined at the top by OR — either group firing pages the runner. Each group is a strict AND inside; the top is a generous OR across — the rule is strict locally, generous globally, and the brackets are what make it so. On the described mornings: Monday (queue T, awning T) → group one TRUE → runner called; Wednesday (queue F, awning F, Tuesday F) → both groups FALSE → no runner.",
          why: "Because the runner rule is the working world's compound in miniature: grouped conditions, mixed joins, one top-level meaning — and parsing it with named groups (weather, calendar) teaches the reading that scales: a compound is a TREE, not a string — groups within groups, each level one operation. The learner who reads 'two ANDs under an OR' owns the shape of half the conditions in production; the runner rule is that shape, wearing a market coat.",
          where: "Every alert rule with grouped triggers; every shipping checklist ('(tests AND review) OR (hotfix AND sign-off)'); every pricing rule with branches.",
          connects: "The guard pattern (next concept: the frame, compounded); compute inward (the tree, computed); the flat-vs-nested pair (the runner rule is nested — and the flat version would page on weather alone).",
          how: "Parse it aloud, groups named: GROUP ONE — queue AND awning (the weather pair). GROUP TWO — Tuesday AND rush (the calendar pair). TOP — either group: OR. Then trace two mornings: Monday 9am — queue T, awning T → group one TRUE → called. Wednesday — queue F, awning F, Tuesday F → both groups FALSE → not called. The tree, read twice.",
        },
        {
          term: "The guard pattern, compound — StallLine read as one line",
          what: "Module 1's guard frame (conditions → join → action), grown to compound size. StallLine's rules are now read as ONE LINE each: the opening rule — (crate AND till) → accept; the preorder rule — (preorder AND paid AND NOT banned) → accept; the runner rule — ((queue AND awning) OR (Tuesday AND rush)) → call. The frame survives the growth: conditions (however grouped, joined, negated), then the action — and the READING of the conditions is Lesson 1's method, applied left to right. The console's dashboard line — ACCEPT: TRUE — is one value; the rule behind it is a tree; the guard is the treaty between them: if the tree computes TRUE, the action fires.",
          why: "Because the compound guard is the FDE's daily reading: every feature flag, every permission rule, every pricing branch arrives as one line with a tree inside, and the learner who (a) finds the top-level operation, (b) names the groups, (c) computes inward, reads it in under a minute — while the learner who reads it as a string rereads it four times and still guesses. The frame also keeps debugging honest: a guard that misfires is a tree that computed wrong — find the group, walk its cases, and the bug is local, not spiritual.",
          where: "Every feature flag and permission rule; every if-statement over three lines long; the console's whole rulebook.",
          connects: "Module 1's guard frame (the same treaty, grown); the sweep (Lesson 3: finding the top-level operation fast); the two traces (Lesson 3: checking the guard, honest).",
          how: "Read three console lines, one line each: 'accept if (crate AND till)' — one group, strict. 'Accept if (preorder AND paid AND NOT banned)' — one group, strict with a coat. 'Call if ((queue AND awning) OR (Tuesday AND rush))' — two groups, generous across. Three rules, three trees, one frame — and each dashboard value is a tree's output, computable by hand.",
        },
        {
          term: "Ambiguity killed — the brackets that decide",
          what: "The compound writer's law: WHERE THE READING MATTERS, THE BRACKETS ARE WRITTEN. The stall's cautionary pair, one more time: 'orders ship if paid AND (card OR wallet)' is NOT 'orders ship if (paid AND card) OR wallet' — the first takes paid orders by either method; the second ships WALLET orders without payment (the s-path through, the flat/nested bug, at a payment gate). Precedence would read the unbracketed line one way (AND first — the second reading!); the requirement meant the other; and the difference is one pair of brackets and one class of lost money. The professional rule: write the brackets wherever a reader could hesitate — and at payments, sign-offs and gates, everywhere, always.",
          why: "Because the unbracketed compound delegates its meaning to the reader's memory of precedence, and readers' memories fail at 3am, in other languages, in other decades. The ambiguity was cheap to kill at the writing desk (one pair of brackets) and expensive to find in production (a refund queue). The chapter's law is the working world's law, and it has a second half worth saying: brackets are free — the console, the compiler and the printer all accept them — so the only cost of the safe habit is one keystroke and the courage to look careful.",
          where: "Payment, sign-off and gate conditions; every compound in a shared codebase; every specification that crosses a border (team, language, decade).",
          connects: "The flat-vs-nested pair (the ambiguity, computed); precedence (the default that is not always the intent); the writing recipe (Lesson 3: brackets as part of writing, not decoration).",
          how: "Kill two ambiguities on purpose: 'ship if paid AND (card OR wallet)' — bracketed the intent: paid first, method second. And the runner rule — 'call if (queue AND awning) OR (Tuesday AND rush)': the groups bracketed, the top-level OR visible without parsing. Both lines read once, by anyone, forever — the brackets did the remembering.",
        },
        {
          term: "NAME · FIND · TRACE — the decomposition, carried",
          what: "Module 1's three-step habit, promoted to compound size: NAME the operations (count the ANDs, the ORs, the flips — 'two ANDs, one OR, one NOT' is the whole inventory); FIND the innermost brackets (the tree's deepest groups — where computation starts); TRACE the computation (inward, one operation at a time, answers replacing expressions, one value at the end). The steps are the same three Module 1 taught on simple compounds; the difference is only that the tree is taller — and the habit's promise scales unchanged: any compound, however frightening, is NAME-able, FIND-able and TRACE-able in minutes.",
          why: "Because compound-anxiety is real (a four-operation condition looks like a wall), and the three steps turn the wall into stairs: naming shrinks the fear to an inventory; finding turns the line into a tree; tracing turns the tree into bookkeeping. The habit is also the interview skill and the code-review skill — the engineer who says 'let me name the operations first' is the one who reads the condition correctly under pressure — and it is the course's own method, taught once in Module 1 and paying rent every chapter since.",
          where: "Every compound read under time pressure; code review; the exam hall; the incident call.",
          connects: "Module 1's decomposition (the habit, carried); compute inward (the TRACE step, formal); the sweep and the two traces (Lesson 3: reading and checking, built on the same three).",
          how: "Run the steps on the preorder rule — preorder AND paid AND NOT banned: NAME — two ANDs, one NOT (three operations, no ORs). FIND — no brackets at all: precedence applies (the coat first, the ANDs left to right). TRACE — NOT banned first; then (preorder AND paid); then that AND the flip's answer: one value. Three steps, one minute, no wall.",
        },
      ],
      figure: {
        file: "lg_m2_ch5_fig2_nest.png",
        caption: "Figure 2.14 — The nests at the stall: the runner rule parsed as a tree (two named groups — the weather pair queue ∧ awning, the calendar pair Tuesday ∧ rush — under a top-level OR: strict locally, generous globally); the guard pattern compound (StallLine's three rules read as one line each, conditions as trees, action as the treaty); ambiguity killed (the cautionary pair — 'paid AND (card OR wallet)' against '(paid AND card) OR wallet': the second ships unpaid wallet orders — brackets written where the reading matters); and NAME · FIND · TRACE (the decomposition carried: inventory, innermost, bookkeeping).",
        reading: [
          "Reading the picture: the left panel is the runner rule drawn as an actual tree — two bracket-groups as branches (WEATHER: queue ∧ awning · CALENDAR: Tuesday ∧ rush), the OR as the trunk, the action (CALL THE RUNNER) as the root — with two mornings traced at the leaves.",
          "Read the centre panel as the guard, compounded: three console lines (the opening rule, the preorder rule, the runner rule), each with its condition-tree sketched small and its action named — one frame, three trees, three dashboard values.",
          "Use the right panel as the kill and the method: the cautionary pair bracketed both ways with the unpaid-wallet path crossed out (ambiguity, dead); and the three steps as a card — NAME the operations · FIND the innermost · TRACE inward — with the preorder rule run beneath in one minute.",
        ],
      },
      exercise: {
        title: "Exercise — Parse, read, kill, decompose",
        task: "Part one: parse the runner rule — (queue AND awning) OR (Tuesday AND rush) — into named groups and a top-level join, then trace it on a described morning. Part two: read two StallLine lines as one line each (top operation found, groups named). Part three: kill one ambiguity — take 'paid AND card OR wallet' and bracket it both ways, then say which reading ships unpaid wallet orders.",
        hint: "Part one: weather group (queue ∧ awning), calendar group (Tuesday ∧ rush), top: OR; Monday (queue T, awning T) → weather TRUE → called. Part two: find the last-computed operation — that is the top. Part three: '(paid AND card) OR wallet' — wallet T alone ships the order unpaid: the flat reading, the bug; 'paid AND (card OR wallet)' is the intent.",
        solution: [
          "The parse (groups named): WEATHER — queue AND awning (the outside pair). CALENDAR — Tuesday AND rush (the market-day pair). TOP — OR: either group fires the call. The trace on Monday 9am: queue T, awning T → weather TRUE → the top OR is TRUE → the runner is called, whatever the calendar said. Wednesday: queue F, awning F, Tuesday F → both groups FALSE → not called.",
          "The two lines, read: 'accept if (preorder AND paid AND NOT banned)' — top: one AND-chain (strict): all three must hold. 'Call if ((queue AND awning) OR (Tuesday AND rush))' — top: OR (generous): either group. Finding the top is the whole trick: it is the LAST operation computed, and it names the rule's character — strict chain or generous branch.",
          "The ambiguity, killed: 'paid AND card OR wallet', unbracketed, reads by precedence as (paid AND card) OR wallet — and at wallet T, paid F, card F it computes (F AND F) OR T = FALSE OR TRUE = TRUE: the order SHIPS unpaid by wallet alone. The intent's bracketing — paid AND (card OR wallet) — computes at the same inputs: F AND (F OR T) = F AND T = FALSE: held, correctly. The flat reading ships unpaid wallet orders; the brackets kill it, one pair, on purpose.",
        ],
      },
    },
  ],

  terminology: [
    ["Compound", "An expression built from statements and two or more operations: (crate AND till) OR (preorder AND paid) — the working world's real conditions."],
    ["Precedence", "The fixed order of operations: NOT tightest, then AND and XOR, then OR loosest. Every unbracketed line has exactly one reading."],
    ["Parentheses (the override)", "Brackets decide: the expression inside computes first, whatever precedence would say. Where the reading matters, the brackets are written."],
    ["Compute inward", "The universal method: innermost bracket first, one operation at a time, each answer replacing its sub-expression, until one value remains."],
    ["The tree", "A compound's true shape: groups within groups, each level one operation — not a string to be read, a tree to be walked."],
    ["Group", "A bracketed sub-expression with its own meaning: the weather group (queue ∧ awning), the calendar group (Tuesday ∧ rush)."],
    ["Flat vs nested", "(p AND q) OR s against p AND (q OR s): same words, different shapes, different answers — one pair of brackets apart."],
    ["Split case", "The inputs where two bracketings disagree — found on purpose, named in writing, the ambiguity's proof."],
    ["Guard pattern, compound", "Module 1's frame, grown: conditions (a tree, however tall) → action. The treaty between a rule's tree and its one dashboard value."],
    ["Ambiguity killed", "The writer's law: brackets where the reading matters — the one-keystroke habit that deletes the flat/nested bug class."],
    ["NAME · FIND · TRACE", "The decomposition, carried: name the operations (inventory), find the innermost brackets (the tree's depth), trace the computation (bookkeeping)."],
    ["The sweep", "The compound reader's first move (Lesson 3): find the top-level operation — the last computed — and the expression's character is found."],
    ["Two traces", "The compound checker's proof (Lesson 3): one case that must fire, one that must not — both walked, both verdicts compared with intent."],
    ["Joining tier", "AND and XOR — the middle storey of the precedence tower, computed after NOT and before OR."],
    ["Documentation that survives", "What brackets are: the shape stated on the line's face, readable by anyone, at any hour, in any decade."],
    ["The belt", "AND · OR · NOT · XOR · COMBINE (this chapter) — five tools, one machine, one method: inward."],
  ],

};
