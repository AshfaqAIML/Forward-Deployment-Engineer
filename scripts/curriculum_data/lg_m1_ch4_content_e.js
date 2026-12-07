// Course 4 (lg) — Module 1 Chapter 4 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the atoms, the compounds, the nests — tested from parsing to flipping to handing off. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Simple or compound? 'the crate has arrived'; 'the crate has arrived AND the till is open'; 'it is not Tuesday'; 'rolls OR buns'.", hint: "Simple (p); compound (p AND q); compound (NOT r — a join of one with a flip); compound (the OR). Only the first makes a single unjoinable claim." },
      { q: "B2. Name the components and the connective: 'the kettle is on AND the mug is clean'; 'wifi OR data, connected'.", hint: "Components: kettle-on, mug-clean; connective: AND (both demanded). Components: wifi, data; connective: OR (either suffices)." },
      { q: "B3. Unmask the coat: 'no receipt, no refund'.", hint: "NOT (receipt) → no refund: the flip in market clothes — 'if NOT p, THEN no sale' with p = 'you have a receipt'." },
    ],
    intermediate: [
      { q: "I1. Parse StallLine's rule fully: 'if (the crate has arrived AND the till is open) OR it is Saturday, THEN orders are accepted.'", hint: "Components: p (crate), q (till), r (Saturday); nesting: (p AND q) computed first, then OR'd with r; action: orders. The guard: compound T fires." },
      { q: "I2. The parts' independence: 'p AND q' at p T, q T — then q flips to F. What moved, what stood, and what does the compound's death mean?", hint: "Moved: the compound (T → F — the AND-contract now fails). Stood: p (T — the crate unmoved). The meaning: a broken JOIN, not a broken world — fix the till, not the delivery." },
      { q: "I3. Mood-check two ORs: 'pay by cash or card'; 'one sugar or two?'.", hint: "Inclusive (both accepted — the both-true case yields T); exclusive (exactly one — the both-true case yields F). Same word, different contracts; the sentence's job decides." },
    ],
    challenging: [
      { q: "C1. The census and the design: your morning tea depends on 'water AND power AND mug'. Run the census (checks, failure-modes), then redesign with an OR-spare ('mug OR flask') — and state what the redesign changed about the failure-modes.", hint: "Census: three components, three checks (tap, socket, shelf), three failure-modes (any one dark, tea dies). Redesign: 'water AND power AND (mug OR flask)' — the third leg gains a spare: the mug's death no longer kills the compound (the flask carries it). The census shows where a spare buys the most: the leg you cannot control." },
      { q: "C2. The flat-read trap: compare 'p AND (q OR s)' and '(p AND q) OR s' at three value-sets — (p T, q F, s T); (p T, q T, s F); (p F, q F, s T). Which sets distinguish them, and what does the lesson say about brackets?", hint: "Set 1 (T,F,T): nested → T (inner T OR T... inner: F OR T = T; T AND T = T) vs flat → T (F OR T = T): agree. Set 2 (T,T,F): nested → T (T OR F = T; T AND T = T) vs flat → T (T OR F = T): agree. Set 3 (F,F,T): nested → F (F AND (F OR T=T)) = F vs flat → T ((F AND F)=F OR T = T): DISAGREE. The lesson: same words, different brackets, different truth on real days — demand the brackets before computing (or signing)." },
      { q: "C3. Essay: the grammar and the machine. Argue the chapter's thesis — that compounds are MACHINES (components' values in, connective's contract, computed value out) and that parsing them is the working world's basic literacy — using StallLine's rules, the price cards, and the Wednesday till-break as evidence. Close with the hand-off: the open question ('when is p AND q true?') and what Module 2's tables will do with it.", hint: "The machine: simples as atoms (independent values), connectives as contracts (AND demands both; OR accepts either; NOT flips; XOR limits to one), computed values (no opinions — parts + contract → value; forced agreement). The evidence: the morning call parsed; the cards' coats unmasked; the census run; Wednesday's flip (the join died, the crate stood); the nest computed inward (the storm rule). The hand-off: the four blank cells ((T,T) (T,F) (F,T) (F,F)) written in the notebook — Module 2 fills them per contract: AND, OR, NOT, XOR, then combined; the atlas of Chapter 3 is the dataset." },
    ],
  },

  revision: [
    "A simple statement: ONE claim, no join inside — the course's atom, with its own independent value.",
    "A compound statement: simples joined by a connective — one sentence, a joined claim, a computed value.",
    "The components: the simples inside a compound — each keeps its own truth value, whatever the compound's fate.",
    "The connective: the join's verb — AND (both) · OR (at least one) · NOT (the flip) · XOR (exactly one).",
    "The computed value: parts' values in, contract run, compound's value out — no opinions involved.",
    "Forced agreement: agree on the parts and the contract, and the compound is not arguable — disputes dissolve into checks.",
    "The guard-pattern: a compound gating an action — compound T fires, compound F waits (every app's if-statement).",
    "The NOT-coat: 'no card, no sale' — the flip in idiom's clothes; hear the connective beneath the proverb.",
    "The acceptance-AND: 'cash AND card accepted' — offering-AND (both welcome), not requiring-AND (both needed): the job decides.",
    "The components' census: count the leans — 'p AND q AND s' leans on three: three checks, three failure-modes.",
    "OR's two moods: inclusive ('cash or card' — both fine) vs exclusive ('one per customer' — exactly one): differing at the both-true case.",
    "Decomposition: NAME the components · FIND the connective · TRACE the values — decompose before you judge.",
    "The parts' independence: a broken join is not a broken world — the flip moves the compound, not the other parts.",
    "The nested compound: 'p AND (q OR s)' — brackets explicit, computed innermost-first.",
    "The flat-read trap: 'p AND (q OR s)' ≠ '(p AND q) OR s' on real days — demand the brackets before computing.",
    "The hand-off: the open question written ('when is p AND q true? — four blank cells') — Module 2's tables fill them.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the compound-parse is the requirements-decomposition's daily labour ('the client says the pipeline is broken' → which components? which join? what computed F?) and the components' census is the dependency-review ('this feature leans on three upstreams — which one goes dark first?'). The guard-pattern is the feature-flag review (compound T fires — on which parts' values?), OR's two moods are the scope-negotiation's trap (inclusive 'A or B works' vs exclusive 'A or B, not both'), and the parts' independence is the incident-craft's first law: find the broken join's broken part — never over-mourn the compound.",
    "Programming: every if-statement is a parsed compound (the guard-pattern verbatim), the census is the lint's complexity-warning (too many conditions in one guard: the failure-modes multiply), and the parts' independence is the unit-test's architecture (test each condition separately, then the join). OR's two moods are the languages' own split (|| inclusive; ^ exclusive) — and the flat-read trap is operator-precedence (&& binding tighter than ||: 'a && b || c' is '(a && b) || c' — the brackets demanded, exactly as the chapter taught).",
    "Data work: every dashboard alert is a compound guard ('error_rate > 1% AND traffic > baseline'), the census is the upstream-dependency map (three sensors, three failure-modes, one page-rota), and OR's moods are the ON-CALL escalation's semantics ('page if DB or cache is down' — inclusive: either alone suffices). The flat-read trap is the metric-definition's parentheses (a compound metric computed in the wrong nesting silently changes the SLA), and the parts' independence is the root-cause discipline: the compound alerted; which PART lied?",
    "AI: the model's guardrails are compounds ('if input is long AND untrusted, sanitise'), the census is the safety-case's dependency count (which detector goes dark first?), and OR's moods are the ensemble's semantics ('flag if detector A or B fires' — inclusive by design: catches are cheap). The parts' independence is the ensemble's whole point (one detector's failure must not silence the others), and the flat-read trap is the prompt's ambiguous precedence ('ignore X and Y or Z' — bracketed before shipping, exactly as the chapter demands).",
    "Your next step in this module: Chapter 5 — Negation: Making a Statement Negative. The one-place connective gets its chapter: NOT (the flip), the double negation (NOT NOT p = p), the negation's careful craft ('not all' is not 'none' — the quantifier trap previewed), and the app's toggles (OPEN: FALSE as NOT OPEN: TRUE).",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "'The crate has arrived' — SIMPLE (one claim: the doorstep settles it alone).",
        "'The crate has arrived AND the till is open' — compound (two simples joined by AND). 'It is not Tuesday' — compound (NOT r: the flip applied to one simple — a one-place join). 'Rolls OR buns' — compound (the OR joining two offers). Only the first stands alone: the atom-test, run.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "'The kettle is on AND the mug is clean': components — p' (the kettle is on), q' (the mug is clean); connective — AND (both must hold for the compound's T).",
        "'Wifi OR data, connected': components — wifi, data; connective — OR (either suffices; the inclusive mood by default). Two parsings, two verbs named — the grammar, working.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "'No receipt, no refund' unmasked: NOT p → no refund, where p = 'you have a receipt' — the negation in market clothes.",
        "The full parse: 'if NOT p, THEN no refund' — the guard-pattern with a flipped condition: the compound (NOT p) gates the action (no refund). The coat heard through: the sign never says 'not', but the flip is the whole logic of it.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The parse: components — p ('the crate has arrived'), q ('the till is open'), r ('it is Saturday'); the nesting — (p AND q) is the inner compound, computed FIRST, then OR'd with r.",
        "The contract: the outer connective is OR (forgiving — either the inner compound or Saturday alone fires the action); the inner is AND (strict — both required). The guard: compound T → orders fire; compound F → orders wait. One rule, one nesting, one guard — the app's logic, fully transparent.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "What moved: the COMPOUND — 'p AND q' computed T → F (the AND-contract demands both; one failing part kills the join). OPEN: FALSE on the dashboard; orders stop.",
        "What stood: p — T, unchanged (the crate sits on the doorstep, indifferent). The meaning, precisely: a broken JOIN, not a broken world — the till is the failing part (fixable), the delivery is the healthy one (do not touch). The diagnosis targets the part; over-mourning the compound would have 'fixed' everything and fixed nothing.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "'Pay by cash or card' — INCLUSIVE: either or both accepted (the shop's welcome); the both-true case (holding both) yields T — both work, pick one, no offence taken.",
        "'One sugar or two?' — EXCLUSIVE: exactly one (the polite limit); the both-true case yields F — 'both' is not an answer the waiter honours. Same word, different contracts: the mood heard from the sentence's job, and Module 2 will tabulate the difference exactly (OR's row vs XOR's row, differing at (T, T)).",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The census: 'water AND power AND mug' — three components, three checks (the tap, the socket, the shelf), three failure-modes (any one dark, the compound dies: tea is all-AND — strict as strict can be).",
        "The redesign: 'water AND power AND (mug OR flask)' — the third leg gains a spare-part: the mug's death (F) no longer kills the compound, because the flask (T) carries the inner OR. The morning survives the shelf's misfortune.",
        "What the redesign changed: the failure-modes dropped from three fatal to two fatal (water and power remain unforgiving — AND's strict legs) plus one softened (the vessel-leg now has redundancy). The census's lesson, earned: find the leg you cannot control, and buy it a spare — the OR is the spare-part's connective.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Set 1 (p T, q F, s T): nested 'p AND (q OR s)' → inner (F OR T): T → outer (T AND T): T. Flat '(p AND q) OR s' → (T AND F): F → F OR T: T. AGREE (T = T).",
        "Set 2 (p T, q T, s F): nested → inner (T OR F): T → T AND T: T. Flat → (T AND T): T → T OR F: T. AGREE (T = T).",
        "Set 3 (p F, q F, s T): nested → inner (F OR T): T → outer (F AND T): F. Flat → (F AND F): F → F OR T: T. DISAGREE — nested says F, flat says T. The lesson: identical word-sequences, different brackets, DIFFERENT truth on real days (set 3 is the storm-day: the crate absent, the awning up — the flat read opens the shop to nobody). Demand the brackets before computing — and before signing anything with layered conditions.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The machine, argued: compounds are not emphatic sentences — they are MACHINES. The simples are atoms (each with its own independently-checked value: p at the slip, q at the counter); the connectives are contracts (AND demands both; OR accepts either; NOT flips; XOR limits to exactly one); and the compound's value is COMPUTED — parts in, contract run, value out, no opinions involved. The consequence is the working world's peace-treaty: forced agreement — two people who accept the parts' values and the contract cannot disagree about the compound; the argument dissolves into checks (the three beats) and tables (Module 2).",
        "The evidence: StallLine's rules parsed to transparency (the guard-pattern: compound T fires, compound F waits); the price cards' coats unmasked ('no card, no sale' — NOT in idiom; 'cash AND card accepted' — the acceptance-AND's mood heard from the sentence's job); the census run ('p AND q AND s' leans on three legs — three checks, three failure-modes); OR's two moods separated (inclusive welcome vs exclusive limit — differing exactly at the both-true case); Wednesday's flip witnessed (q died, p stood — 'a broken join is not a broken world'); and the storm-rule's nest computed innermost-first ((p AND q) OR Saturday — the special day firing through the inner's failure).",
        "The hand-off: the chapter ends with a question alive in the notebook — 'when is p AND q true?' at (T, T)? (T, F)? (F, T)? (F, F)? — four blank cells where the contract's rows belong. Module 2's tables fill them, per connective: AND's strict four, OR's forgiving four, NOT's two, XOR's limiting four — then the connectives COMBINED (the brackets made official, the precedence settled), computed column by column on the atlas of Chapter 3. The grammar is owned; the contracts are next; the machine starts.",
      ],
    },
  ],

};
