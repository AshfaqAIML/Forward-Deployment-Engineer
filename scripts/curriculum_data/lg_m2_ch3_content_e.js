// Course 4 (lg) — Module 2 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the swap, the coat, the trap, the toggle — tested from defining to walking to auditing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Define NOT as an operation, and write its whole table. Why does the table have two lines, not four?", hint: "One input, the swap: TRUE → FALSE, FALSE → TRUE. Two lines because one Boolean input has exactly two possible values — the table is sized by its inputs." },
      { q: "B2. Write the flip of 'the till is open' in all three costumes, and compute it on a morning when the till is open.", hint: "Speech: NOT 'the till is open'. Paper: ¬q. Code: !till. The till IS open (q TRUE), so the flip is FALSE — 'the till is not open' is false this morning." },
      { q: "B3. Count the coats: what do ¬¬r, ¬¬¬r and ¬¬¬¬r each say, at a glance?", hint: "Parity: two flips (even) — r returns ('it is Tuesday'); three (odd) — ¬r ('it is not Tuesday'); four (even) — r again. Count, pair off, read the survivor." },
    ],
    intermediate: [
      { q: "I1. Compute NOT (crate AND till) on the four cases, join first. Then say in one sentence what the coat means on the stall.", hint: "(T,T): join T → coat F; (T,F), (F,T), (F,F): join F → coat T. The coat is the not-fully-open state — true exactly when the opening rule fails." },
      { q: "I2. The trap: an intern rewrites NOT (card AND signature) as NOT card AND NOT signature. Walk both at (card T, signature F) and say what each version does to the sale — and which mornings, if any, the two versions agree on.", hint: "At (T,F): the coat — (T AND F) = F, flipped → T: refuse the sale (correct: no signature). The impostor — (NOT T)=F AND (NOT F)=T → F AND T = F: ALLOW the sale (wrong: unsigned). They agree only at (T,T) (both refuse) and (F,F) (both refuse): the entire middle of the table is the danger zone." },
      { q: "I3. The toggle: a site shows 'available' (typed by the shop) and 'sold out' (typed by a second clerk). Describe the two forbidden readings, and write the one line that makes both impossible forever.", hint: "Forbidden: TRUE-TRUE ('available AND sold out' — contradiction on the page) and FALSE-FALSE ('neither'). The line: sold_out = NOT available — the computed opposite. The referee's guarantee becomes arithmetic, not scheduling." },
    ],
    challenging: [
      { q: "C1. The mirror search: find what (NOT p) AND (NOT q) — the impostor's own expression — is actually the mirror OF. Walk NOT (p OR q) against it on all four cases and state the second mirror law in one line.", hint: "Walk NOT (p OR q): (T,T): join T → F; (T,F): T → F; (F,T): T → F; (F,F): F → T — the column F, F, F, T. The impostor (NOT p AND NOT q) gives the same F, F, F, T. The second law: NOT (p OR q) = (NOT p) AND (NOT q) — the flip crosses the join both ways: OR becomes AND." },
      { q: "C2. The requirement repair. A settings file reads: 'do not sync unless on wifi AND charged AND after midnight'. The engineer implements the no-sync condition as NOT wifi AND NOT charged AND NOT after-midnight. Walk the split case (wifi T, charged T, after-midnight F) under both readings, name the failure, and write the correct condition with the mirror if you can.", hint: "The coat: NOT (wifi AND charged AND after-midnight) — at (T,T,F): the join is F → no-sync T: hold the sync (correct: it is noon). The engineer's version: NOT T AND NOT T AND NOT F = F AND F AND T = F — sync NOW (wrong: on wifi and charged at noon, the setting says wait). The correct condition: NOT (wifi AND charged AND after-midnight); by the three-way mirror (Module 3's general law), equal to (NOT wifi) OR (NOT charged) OR (NOT after-midnight) — no single missing piece is enough to hold it... carefully: the mirror ORs the pieces, so sync proceeds only when the whole coat is false." },
      { q: "C3. Essay: the flip's promotion. Tell the chapter's story — the inventory screen, the coat on the whiteboard, the trap sprung, the mirror found — and argue the thesis: that NOT earns its place on the belt not by flipping sentences but by living inside expressions, and that the trap is the tuition the promotion charges. Close with the toggle audit and the bridge to XOR.", hint: "The story: Module 1's careful flip reappears as an operation (sold_out = NOT in_stock); the coat puts it on compounds; the trap (NOT (p AND q) vs NOT p AND NOT q) splits at the one-side-missing cases; the mirror is found by walk ((NOT p) OR (NOT q)). The thesis: the sentence-level flip was grammar; the operation is arithmetic — and its place inside expressions (precedence, coats, toggles) is where systems actually run negatives. The trap is the tuition: everyone pays it once, and the walk is the receipt. The bridge: XOR detects disagreement — the flip's signature, promoted into a join." },
    ],
  },

  revision: [
    "NOT as an operation: one input, the swap — TRUE → FALSE, FALSE → TRUE. No statements needed; any value, any place in any expression.",
    "Three costumes: NOT p in speech, ¬p on paper, !p in code.",
    "The two-case pair is NOT's whole table: one input, two lines — complete, because two values are all there are.",
    "Precedence on the belt: NOT binds tightest, then AND, then OR; parentheses override everything.",
    "The coat: NOT (p AND q) — the parentheses decide what is flipped. Method: JOIN FIRST, FLIP SECOND.",
    "The trap: NOT (p AND q) is NOT NOT p AND NOT q — they split at (T,F) and (F,T), the one-side-missing cases.",
    "The immune response: whenever a negative lands on a compound, WALK BEFORE YOU BELIEVE — two readings, four cases, splits named.",
    "The mirror: NOT (p AND q) = (NOT p) OR (NOT q) — the flip crosses the join, AND becomes OR. Module 3 names it (De Morgan).",
    "The second mirror (found in the exercises): NOT (p OR q) = (NOT p) AND (NOT q) — the flip crosses back.",
    "The double flip at the operation level: NOT NOT p = p; odd flips negate, even flips return — count the coats, pair them off.",
    "Parity is the one-glance read of stacked negatives, in code and in prose.",
    "The toggle: sold_out = NOT in_stock — a computed opposite; one source, two faces, zero drift.",
    "The referee's guarantee: the pair can never read TRUE-TRUE or FALSE-FALSE — forbidden by arithmetic, not by diligence.",
    "Writing negatives: the clean flip — find the POSITIVE claim, coat it exactly, walk the split against the naive mis-parse.",
    "Checking negations: BASE FIRST — value the un-flipped claim, apply the flip, sanity-check in speech. A negation of mush is mush in a coat.",
    "Prose negatives must be parsed: which NOT, on what, in which coat — 'no card, no sale' is ambiguous until the parentheses land.",
    "The bridge to XOR: the join that DETECTS disagreement — true exactly at (T,F) and (F,T) — the flip's signature, promoted into a join.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the honest parse is the job's daily grammar — every 'don't sync unless...', 'no card, no sale' and 'not for existing customers' in a requirement is a hidden positive claim wearing a negative, and the two-minute parse (positive, coat, walk) is what turns the customer's sentence into a reviewable condition. The trap is the tuition of the promotion: nearly every engineer pays it once, usually in a settings file, and the ones who walked the split cases in a worked example instead of production are the ones whose customers never find out. The mirror, previewed here, becomes the refactoring vocabulary of Module 3: the day a negative compound grows unreadable, the law that flips it inside out is on the belt.",
    "Programming: ! is the language's cheapest operator and its most common silent bug. Precedence (!x && y binds as (!x) && y) is memorised wrong as often as right; the coat (!(x && y)) is the parentheses that save the meaning; and the double flip (!!x) is the idiom that converts truthy values to real booleans — parity, spent on purpose. The toggle is every derived flag in every codebase (isLoading = NOT loaded, isOffline = NOT connected), and the referee's guarantee is why derived flags are typed by nobody: contradictions in state are a class of bug that arithmetic deletes.",
    "Data work: NOT is the WHERE clause's exclusion and the JOIN's anti-pattern — 'status NOT IN (...)' and 'NOT EXISTS (...)' are coats over collections, and the trap appears whenever the exclusion is rewritten 'for performance': NOT (a AND b) becoming NOT a AND NOT b silently changes which rows drop out, exactly at the one-side-missing rows. The walk-before-you-believe habit is the migration checklist: same four cases before and after the rewrite, or the rewrite does not ship. And NULL — the value that is neither TRUE nor FALSE — is the door out of this chapter's two-value world, and the day the learner meets it (in SQL especially), the base-first discipline is what keeps the query honest.",
    "AI: every guard-rail is a coat — 'do not answer unless grounded AND within scope' is NOT (grounded AND in-scope) refusing to fire the answer, and mistranslating it to 'not grounded AND not in scope' lets the system answer the exact cases the rail was built to stop (grounded but out of scope). The toggle pattern runs the product's own states (is_available = NOT sold_out in every booking flow), and the mirror is the prompt-engineer's rewrite: 'refuse unless both conditions hold' and 'refuse if either condition fails' are the same coat and its mirror — say both in the prompt and the model has two chances to read you right.",
    "Your next step in this module: Chapter 4 — Exclusive OR (XOR). The disagreement join: exactly one, both forbidden — the pick-one menus honoured at last, the difference detector introduced, and the belt's fourth light, lit by the flip you just promoted.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "NOT as an operation: a move that takes ONE truth value and produces the other — the swap. In: TRUE, out: FALSE; in: FALSE, out: TRUE.",
        "Its whole table: TRUE → FALSE, and FALSE → TRUE. Two lines, not four, because the table is sized by its inputs: one Boolean input has exactly two possible values, and the pair covers them completely — the course's smallest complete computation.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The three costumes: speech — NOT 'the till is open' ('the till is not open'); paper — ¬q; code — !till.",
        "Computed on an open-till morning: q is TRUE, so the flip is FALSE — 'the till is not open' is FALSE this morning. Base first, flip second: the positive claim valued from the counter, the swap mechanical after it.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "Parity, at a glance: ¬¬r — two flips, EVEN — the stack returns r: 'it is Tuesday' (whatever r says, said plainly).",
        "¬¬¬r — three flips, ODD — the stack leaves ¬r: 'it is not Tuesday'. ¬¬¬¬r — four, EVEN — r again. Count the coats, pair them off, read the survivor: one glance, no sequential walk, no dropped flip.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The coat, join first, all four cases: (T,T) — the join (crate AND till) is TRUE → the coat flips it → FALSE: the shop IS fully open. (T,F) — join FALSE → coat TRUE: not fully open (the count is on).",
        "(F,T) — join FALSE → coat TRUE: not fully open (no crate). (F,F) — join FALSE → coat TRUE: not fully open at all. The full column: F, T, T, T.",
        "In one sentence: the coat is the stall's not-fully-open state — true exactly wherever the opening rule fails, which is the strict join's negative shadow, computed by one method: JOIN FIRST, FLIP SECOND.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "At (card T, signature F): the coat — (T AND F) = FALSE, flipped → TRUE → REFUSE the sale. Correct: the signature is missing, and the rule demands both.",
        "The impostor — NOT card AND NOT signature = (NOT T) AND (NOT F) = FALSE AND TRUE = FALSE → ALLOW the sale. Wrong: an unsigned card payment walks through, which is precisely what the rule existed to stop.",
        "Where they agree: only at the edges. At (T,T): the coat is FALSE (the join held, nothing to refuse) and the impostor is FALSE AND FALSE = FALSE — both say proceed with the sale. At (F,F): the coat is TRUE (refuse — nothing is in order) and the impostor is TRUE AND TRUE = TRUE — both refuse. Agreement at the edges, split through the middle: the danger zone is exactly the one-side-missing mornings, which is to say, most real mornings.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The forbidden readings: TRUE-TRUE — 'available AND sold out' on the same page: the site sells what is gone; and FALSE-FALSE — 'neither available nor sold out': the customer has no information at all. Both appear within one busy hour of two clerks typing independently, because hands are not arithmetic.",
        "The one line: sold_out = NOT available. The opposite is computed from the single source, so the pair mirrors it in the same instant, forever — and TRUE-TRUE and FALSE-FALSE become impossible, not merely unlikely.",
        "The deeper point: the referee's guarantee was bought, not scheduled — one line of code replaced a standing instruction to two clerks ('always update both!'), and the bug class it deletes (contradictory signage) never returns. Computed opposites cannot contradict their source: that is the flip's promotion, working.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The search, walked: NOT (p OR q) computes — (T,T): the OR is T → flip → F. (T,F): OR is T → F. (F,T): OR is T → F. (F,F): OR is F → T. The column: F, F, F, T.",
        "The impostor, walked again: (NOT p) AND (NOT q) computes (T,T): F AND F = F; (T,F): F AND T = F; (F,T): T AND F = F; (F,F): T AND T = T. The column: F, F, F, T — IDENTICAL, case for case.",
        "The finding, stated as law: NOT (p OR q) = (NOT p) AND (NOT q) — the flip crosses the join in both directions: over an AND it becomes an OR of flips; over an OR it becomes an AND of flips. The two laws are the mirror pair (Module 3 names them De Morgan's), and the impostor of this chapter is revealed as not a bug but a misplaced mirror: the right expression, filed against the wrong join.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The split case (wifi T, charged T, after-midnight F), the coat reading: NOT (wifi AND charged AND after-midnight) — the three-way join (T AND T AND F) = FALSE → the coat is TRUE → NO-SYNC: hold it. Correct: the setting says sync only after midnight, and it is noon.",
        "The engineer's reading: NOT wifi AND NOT charged AND NOT after-midnight = F AND F AND T = FALSE → not in the no-sync state → SYNC NOW. The failure: the phone syncs at noon on wifi while charged — exactly the case the setting was written to stop — because the flips landed on the inputs instead of the coat.",
        "The correct condition: no_sync = NOT (wifi AND charged AND after-midnight) — the coat over the three-way join. By the mirror (extended to three inputs, Module 3's general law), it is equal to (NOT wifi) OR (NOT charged) OR (NOT after-midnight): hold the sync if ANY piece is missing — which reads beautifully as a policy ('sync only when wifi, charge, and midnight ALL hold') and computes identically to the coat. The repair's receipt: the four cases walked before and after, the split named in the code review.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The story: Thursday is stock-taking day, and the inventory screen shows Ben a pair of flags that never disagree — IN STOCK and SOLD OUT, one typed, one computed: sold_out = NOT in_stock. Module 1's careful flip has been promoted into the machine, an operation like any other. Dee takes it to the whiteboard and puts on the coat — NOT (p AND q) — and before Ben can get comfortable, springs the trap: NOT (p AND q) beside NOT p AND NOT q, the same three words, split at the one-side-missing cases. The four-case walk judges between them, and the search for the coat's true partner finds the mirror: (NOT p) OR (NOT q), agreeing in all four cases — a law, found by walking.",
        "The thesis, argued: NOT earned its belt-place not by flipping sentences — that was Module 1's grammar, still good — but by living INSIDE expressions: with its precedence (tightest), its coat (parentheses deciding the target), and its toggles (computed opposites with arithmetic guarantees), the flip is what lets the algebra say 'no' at any position in any compound. And the promotion charges tuition: the trap is the tuition, nearly everyone pays it once, and the walk is the receipt — two readings, four cases, the split named in writing. The engineer who pays the tuition in a worked example ships one fewer silent bug than the one who pays it in a settings file at noon.",
        "The toggle audit, closed: four events in a market day (open, sell out, restock, close) and zero drift between the flags, because only one of them is typed — the referee's guarantee, bought with one line. The bridge, taken: the flip's signature is disagreement (TRUE in, FALSE out), and the belt's fourth light is the join that detects exactly that — XOR, true when its inputs disagree, the pick-one menus honoured at last. The flip, promoted into a join: Chapter 4's subject, and the family photo nearly complete.",
      ],
    },
  ],

};
