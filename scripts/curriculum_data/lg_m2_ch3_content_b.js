// Course 4 (lg) — Module 2 Chapter 3 content, part B: Lesson 2
// (the coat: NOT on compounds, and the trap) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The coat: NOT on compounds, and the trap",
      paras: [
        "The operation is defined; this lesson puts it in company. The COAT is introduced (NOT on a compound — the parentheses deciding what is flipped), the TRAP is sprung in public (NOT (p AND q) against NOT p AND NOT q — the four-case walk shows them disagreeing), and the MIRROR is found and filed ((NOT p) OR (NOT q) matches the coat case for case — Module 3's named law, previewed).",
      ],
      concepts: [
        {
          term: "The coat — NOT (p AND q): parentheses decide",
          what: "A COAT is the flip applied to a JOIN: NOT (p AND q) — the parentheses wrapping exactly what is being negated. Read it slowly: compute the join first (both true → TRUE, otherwise FALSE), THEN flip the result. So the coat is true exactly when the join is FALSE — at (T,F), (F,T) and (F,F) — and false only at (T,T), where the join was true and the flip turns it. The coat's grammar: the parentheses are not decoration; they move the flip's target from one statement (¬p — a small coat on p alone) to a whole expression (¬(p ∧ q) — a coat on the join).",
          why: "Because real negative conditions are almost always coats on joins, not flips on single statements: 'not (open and serving)' describes the shop's closed-or-paused state; 'not (card AND signature)' is the refusal a payment faces; 'unless the crate came AND the till is open' is a coated opening rule. The learner who reads a coat as a flip-on-one-thing misprices every such condition; the learner who computes the join first, then flips, never does.",
          where: "Every 'not (this and that)' in prose, contracts and code; the refusal conditions of every gate; Module 3's laws (the coat, made exact).",
          connects: "Precedence (the coat overrides it on purpose); the trap (next concept: the impostor that looks like the coat); the mirror (the coat's true partner, two concepts on).",
          how: "Compute the coat on the canon, join first: (crate AND till) at Monday 9am → TRUE → the coat NOT (crate AND till) → FALSE (the shop is not in the not-open-and-not-serving state). At pre-dawn: the join → FALSE → the coat → TRUE. Two mornings, one method: join first, flip second, never in the other order.",
        },
        {
          term: "The trap — NOT (p AND q) vs NOT p AND NOT q",
          what: "The module's most reliable trap, sprung here once so it never springs again in the dark. The two expressions LOOK alike — same three words, different parentheses: NOT (p AND q) is the COAT (flip the join); NOT p AND NOT q is the DOUBLE FLIP-AND-JOIN (flip each, then join the flips). They DISAGREE: walk (T,F) — crate in, till shut. The coat: the join (T,F) is FALSE → flip → TRUE — 'not (open and serving)' holds: the shop is not fully open, true. The double flip: NOT p is F, NOT q is T → F AND T → FALSE — 'crate-not-here AND till-not-open' fails: the crate IS here. Same morning, opposite verdicts: the parentheses did it.",
          why: "Because the trap is not carelessness — it is a genuine ambiguity in prose ('no card, no sale' reads naturally both ways), and the cure is not diligence but a WALK: two candidate readings, four cases each, and the case where they split ((T,F) and (F,T)) named in writing. The learner who has walked the split once owns the immune response: whenever a negative lands on a compound, the hand reaches for the parentheses and the four cases before believing any reading.",
          where: "Every negated compound condition (contracts, settings, code); the double-negative sentences of prose; the interview question it famously still is.",
          connects: "The coat (the correct reading, computed); the four-case walk (the judge); the mirror (the expression that actually matches the coat, next).",
          how: "Spring the trap on purpose, both readings walked at (T,F): the coat — (T AND F) = FALSE, flipped → TRUE. The double flip — (NOT T) = F, (NOT F) = T, joined → F AND T = FALSE. Split confirmed. Then the mirror-check at (F,T) — the same split, mirrored. The trap is sprung, witnessed, and defused in one minute of walking.",
        },
        {
          term: "The mirror — (NOT p) OR (NOT q) matches the coat",
          what: "The expression that DOES match the coat, found by honest search: (NOT p) OR (NOT q) — flip each, then OR the flips. Walk it beside the coat, all four cases: (T,T): coat — join TRUE, flipped FALSE; mirror — F OR F = FALSE. Agree. (T,F): coat — TRUE; mirror — F OR T = TRUE. Agree. (F,T): TRUE; T OR F = TRUE. Agree. (F,F): coat — TRUE; mirror — T OR T = TRUE. Agree. Four agreements: the two expressions are equal in every case — the MIRROR law, previewed here and named (De Morgan's) in Module 3: NOT (p AND q) = (NOT p) OR (NOT q). The flip crosses the join: AND mirrors to OR.",
          why: "Because the mirror is the chapter's reward for escaping the trap honestly: the search for the coat's true partner is exactly how mathematicians find laws (guess, walk, agree), and the learner has just done one. The law also shows the belt's family structure: the operations are not strangers — the flip RELATES the joins, and Module 3 will prove the mirror family formally (AND mirrors to OR through NOT; OR mirrors back). Previewed as a found fact here; named, proven and used there.",
          where: "Every simplification of a negative compound; De Morgan's laws (Module 3, formal); the code refactor that turns ¬(p∧q) into ¬p∨¬q (or back) for readability.",
          connects: "The trap (the impostor it is not); the four-case walk (the method that found it); Module 3's laws (the mirror, named and proven); Chapter 5 (the mirror, used in compounds).",
          how: "File the mirror with the walk that earned it: two columns, four rows — the coat and the mirror agreeing at every case — then the sentence written on the file: 'NOT (p AND q) = (NOT p) OR (NOT q) — the flip crosses the join: AND becomes OR.' Found by walk, stated in one line, proven properly in Module 3.",
        },
        {
          term: "Negating conditions honestly — 'no card, no sale' parsed",
          what: "The craft at the prose boundary: real negative promises are ambiguous in English, and the honest parse names which NOT the sentence means. 'No card, no sale' — read carefully — means the sale needs the card: no card → no sale, i.e., card required: the guard is 'card AND (the rest)', with the 'no...no...' shape a coat in disguise (NOT card → NOT sale). Compare 'not (cash or card) means no sale' — a coat over the generous gate: no method at all → no sale. Each prose negative is parsed by asking: WHAT exactly is being negated — one statement, a whole join, or an implication? — and writing the parentheses to match the answer.",
          why: "Because the FDE's daily work is exactly this boundary: the customer says 'no card, no sale', the feature must ship with ONE unambiguous condition, and the ambiguity is resolved by the parse (ask which reading matches the business intent, walk the cases that split, write the parentheses). Mistranslated negatives are among the most common production bugs AND the most deniable ('that's what the sentence said') — the honest parse makes the translation reviewable, and the review catches it.",
          where: "Every 'no X, no Y' and 'unless' in requirements; contract clauses; setting descriptions ('don't sync unless on wifi AND charged').",
          connects: "The coat and the trap (the parse's tools); the two questions (the intent check); Module 4's conditionals (the no-card-no-sale shape, formalised as an if...then).",
          how: "Parse two prose negatives: 'no card, no sale' → intent: the card is required → guard: card AND everything-else; the 'no...no...' is a coat in disguise (NOT card → NOT sale — Module 4's shape, flagged). 'Not (cash or card) means no sale' → a coat over the OR gate → NOT (cash OR card) → by the mirror (OR version): (NOT cash) AND (NOT card) — no method at all. Two parses, two different NOTs, both honest.",
        },
      ],
      figure: {
        file: "lg_m2_ch3_fig2_coat.png",
        caption: "Figure 2.8 — The coat and the trap: the coat defined (NOT (p AND q) — parentheses decide what is flipped; compute the join first, then flip); the trap sprung (NOT (p AND q) vs NOT p AND NOT q at the split case (T,F): the coat says TRUE, the double flip says FALSE — same words, opposite verdicts); the mirror found ((NOT p) OR (NOT q) agrees with the coat in all four cases — the flip crosses the join, AND becomes OR; Module 3's named law, previewed); and the prose boundary ('no card, no sale' — which NOT does English mean?).",
        reading: [
          "Reading the picture: the left panel is the coat — the parentheses drawn as an actual coat wrapping the join, with the method printed beneath (JOIN FIRST, FLIP SECOND), and the two canon mornings computed (Monday 9am: join T → coat F; pre-dawn: join F → coat T).",
          "Read the centre panel as the trap: two near-identical sentences at (T,F) — the coat's line computing TRUE, the double flip's line computing FALSE — with the split flagged and the immune response printed: 'whenever a negative lands on a compound, walk before you believe.'",
          "Use the right panel as the mirror and the boundary: two columns of four cases agreeing (the coat, the mirror), the one-line law beneath (NOT (p AND q) = (NOT p) OR (NOT q)); and the prose card at the bottom ('no card, no sale') with the parse question: which NOT does English mean?",
        ],
      },
      exercise: {
        title: "Exercise — Coat, trap, mirror",
        task: "Part one: compute NOT (crate AND till) on the four cases, join first. Part two: spring the trap yourself — compute NOT p AND NOT q on the same four cases and mark where the two expressions split. Part three: file the mirror — compute (NOT p) OR (NOT q) and confirm all four agreements with the coat.",
        hint: "Part one: (T,T): join T → coat F; (T,F): join F → coat T; (F,T): T; (F,F): T. Part two: the double flip gives F, F, F, T — splits from the coat at (T,F) and (F,T). Part three: the mirror gives F, T, T, T — all four agree with the coat.",
        solution: [
          "The coat, join first: (T,T) — the join is TRUE, the coat flips it → FALSE. (T,F) — the join FALSE, the coat → TRUE. (F,T) → TRUE. (F,F) → TRUE. The coat is true exactly when the opening is NOT fully on — three cases of not-open, one case of open.",
          "The trap, sprung: NOT p AND NOT q computes (T,T): F AND F = F; (T,F): F AND T = F; (F,T): T AND F = F; (F,F): T AND T = T. The split from the coat: (T,F) and (F,T) — the mornings where ONE side holds. The coat says TRUE (not fully open — correct: the till is shut); the double flip says FALSE (claims both are missing — wrong: the crate is here). The parentheses did it.",
          "The mirror, filed: (NOT p) OR (NOT q) computes (T,T): F OR F = F; (T,F): F OR T = T; (F,T): T OR F = T; (F,F): T OR T = T — F, T, T, T, agreeing with the coat in all four cases. The law, stated: NOT (p AND q) = (NOT p) OR (NOT q) — the flip crosses the join, AND becomes OR. Found by walk; proven properly in Module 3.",
        ],
      },
    },
  ],

  terminology: [
    ["NOT (operation)", "The flip as an operation of the algebra: one input, the swap — TRUE → FALSE, FALSE → TRUE. The chapter's promotion of Module 1's careful flip."],
    ["Two-case pair", "NOT's whole table: T → F and F → T — two lines, because one input has two possible values. The course's smallest complete computation."],
    ["Costume", "The flip's three inks: NOT p in speech, ¬p on paper, !p in code."],
    ["Precedence", "The binding order: NOT tightest, then AND, then OR — parentheses override everything. Decides what an expression means before anyone reads it."],
    ["Coat", "NOT on a compound: ¬(p ∧ q) — the parentheses deciding what is flipped. Method: compute the join first, then flip."],
    ["The trap", "NOT (p AND q) is NOT the same as NOT p AND NOT q — they split at (T,F) and (F,T). Sprung once, here, in public."],
    ["The mirror", "(NOT p) OR (NOT q) agrees with NOT (p AND q) in all four cases — the flip crosses the join, AND becomes OR. Module 3 names it (De Morgan)."],
    ["Double flip", "NOT NOT p = p — odd flips negate, even flips return. Count the coats, pair them off, read the survivor."],
    ["Parity", "Oddness or evenness of a stack of flips — the one-glance read of stacked negatives."],
    ["Toggle", "A computed opposite: sold_out = NOT in_stock — two flags that can never both be true."],
    ["Referee", "The toggle's guarantee: in_stock and sold_out never both TRUE, never both FALSE — one world, one reading."],
    ["Prose negative", "An English negative ('no card, no sale', 'unless') that must be PARSED before it becomes a condition: which NOT, on what, in which coat?"],
    ["Honest parse", "Naming exactly what is negated — one statement, a whole join, or an implication — and writing the parentheses to match."],
    ["Split case", "A case where two candidate readings disagree — the four-case walk's way of finding the ambiguity that matters."],
    ["Simplification (preview)", "An expression equal to a shorter one (¬¬p = p; the mirror) — the art Module 3 formalises as equivalence."],
    ["The belt", "AND · OR done · NOT (this chapter) · XOR next · COMBINE — five tools, three lit, one promoted."],
  ],

};
