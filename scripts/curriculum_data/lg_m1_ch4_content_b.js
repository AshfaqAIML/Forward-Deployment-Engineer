// Course 4 (lg) — Module 1 Chapter 4 content, part B: Lesson 2
// (reading the market's compounds) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Reading the market: compounds everywhere",
      paras: [
        "The grammar is owned; this lesson reads the market. StallLine's rules (the app's compounds), the price cards' promises (ORs and NOTs in print), and the working world's conditions — all parseable, all built from the stall's simples.",
      ],
      concepts: [
        {
          term: "StallLine's rules — compounds wearing switches",
          what: "The app's grey rules are compounds, formally: 'if the morning crate has arrived AND the till is open, THEN orders are accepted' — the compound p AND q, guarding the action. The guard-pattern: a compound's value gates the action (compound T → action fires; compound F → action waits). StallLine's other rules parse the same: 'if the buns are sold out OR it is past two, show sold out' (b OR t2); 'if NOT connected, queue the order' (NOT c). The app is a compound-processor: conditions in (simples, valued), contracts run, actions out.",
          why: "Because the app makes the abstract concrete: every rule the learner will ever WRITE in software, configure in a dashboard, or negotiate in a contract is a guard — a compound gating an action. Reading StallLine's rules as parsed compounds (components, connective, action) trains the eye for the working world's guards, and the app's disciplines (the parts' values from sensors, the contract run every second) are Module 2's tabulations made mechanical.",
          where: "Every app's guard-clauses; every dashboard's alert rule; the working world's automated decisions.",
          connects: "The compound (the rule's core); the guard-pattern (the compound gating action); Module 4's conditionals (the IF...THEN, formalised).",
          how: "Parse three StallLine rules: 'if p AND q, THEN orders' (components p, q; connective AND; action: orders); 'if b OR t2, THEN show sold out' (components; OR); 'if NOT c, THEN queue the order' (component c; NOT). Three rules, three parsings — the app, transparent.",
        },
        {
          term: "The price cards — ORs and NOTs in print",
          what: "The market's printed promises are compounds too: 'rolls OR buns, while stocks last' (the OR: either satisfies); 'no card, no sale' (NOT p: the card's absence — the flip, in market clothes); 'cash AND card accepted' (an AND of acceptance — both welcome, either usable: the honest note — 'AND accepted' is inclusive, not demanding); 'free bun for every fifth customer' (a compound of counting and condition — Module 4's quantifier, previewed). The cards teach the reading-craft: find the connective beneath the idiom, name the components, state the contract.",
          why: "Because the idioms are where parsing skill is actually earned: 'no card, no sale' does not SAY 'not', but it IS a negation ('if NOT p, THEN no sale' — and its double-negative cousin 'no sale without a card' is the same compound in another coat). The learner who can hear OR beneath 'or', NOT beneath 'no', and AND beneath 'both' reads the working world's conditions fluently — and never signs a contract whose connective they haven't parsed.",
          where: "Every price card and sign; the fine print of every offer; the market's printed promises.",
          connects: "The connective (the verb beneath the idiom); the disguised NOT (Chapter 2's cushion, now a coat); Module 4's conditionals (the guarded promises).",
          how: "Parse three cards: 'rolls OR buns' (OR — either satisfies, the stock clause noted); 'no card, no sale' (NOT p → no sale: the flip); 'cash AND card accepted' (AND of acceptance — both welcome; the honest note: acceptance-AND differs from requirement-AND — the contract depends on the sentence's job).",
        },
        {
          term: "The components' census — counting what a compound leans on",
          what: "The reading-craft's census: before trusting a compound, count its COMPONENTS — 'p AND q AND s' leans on three claims (crate, till, awning), each needing its own check, each able to fail alone. The census's uses: the MAINTENANCE view (three sensors to keep alive), the FAILURE view (three ways to go dark), and the AUDIT view (three checks to run before trusting the compound). The census's rule: a compound is only as healthy as its weakest component — and the more components, the more the compound can fail.",
          why: "Because the census is the professional's first look at any condition: the beginner sees 'the rule works' (it fired today); the census-taker sees 'this rule leans on three sensors, any of which can silently die' — and designs accordingly (which parts are checked? what happens when each fails?). The census also prepares Module 3's insight numerically: more components = more rows in the truth table = more ways to be wrong about the compound. Counting the lean is the first act of respect for a compound.",
          where: "Every guard's dependency list; the working world's health-checks; the data world's upstream counts.",
          connects: "The components (the census's subject); Module 3's tables (the census, tabulated); the working world's dependency-management.",
          how: "Census two compounds: 'p AND q AND s' (three components: slip, counter, hooks — three checks, three failure-modes) and 'b OR t2' (two components: the tray, the clock — two checks, but the OR's contract is forgiving: either true and it fires). Two censuses, two lean-profiles: the counting, learned.",
        },
        {
          term: "The honest read — inclusive OR, exclusive moments",
          what: "The reading-craft's subtlety: OR's two moods. The INCLUSIVE OR ('cash OR card accepted') accepts either or both — the idiom 'and/or' makes it explicit. The EXCLUSIVE mood ('rolls OR buns, one per customer') allows exactly one — XOR's territory (Module 2's arrival). The craft: hear which mood the sentence means ('accepted' invites both: inclusive; 'one per customer' forbids both: exclusive), and state it in the parse. The cost of missing it: the customer with cash AND card, buying two ('but it said OR!'), and the queue's longest argument.",
          why: "Because the two moods are the beginner's first semantics-trap: the word 'or' is the same, the contracts differ — and the compound's value at 'both true' is T for inclusive (either or both) and F for exclusive (exactly one forbids both). Module 2 tabulates both contracts properly (OR's row and XOR's row differ exactly at the both-true case); today the ear is trained: the sentence's JOB (accepting vs limiting) decides the mood.",
          where: "Every offer's fine print; every menu's choice; Module 2's OR and XOR rows (the moods, tabulated).",
          connects: "The connective's contract (the mood's source); Module 2's OR and XOR (the tables, differing at one row); the working world's fine-print disputes.",
          how: "Mood-check three sentences: 'cash OR card accepted' (inclusive — both fine: the AND-of-acceptance felt); 'rolls OR buns, one per customer' (exclusive — exactly one: XOR's coat); 'tea OR coffee, sir?' (exclusive in practice — the polite limit). Three moods heard: the subtlety, owned.",
        },
      ],
      figure: {
        file: "lg_m1_ch4_fig2_market.png",
        caption: "Figure 1.9 — Reading the market: StallLine's rules parsed (if p AND q, THEN orders — the guard-pattern: compound T fires, compound F waits); the price cards' idioms ('no card, no sale' — NOT in coat; 'cash AND card accepted' — the AND of acceptance); the components' census (p AND q AND s leans on three — three checks, three failure-modes); and OR's two moods ('cash OR card' — inclusive; 'rolls OR buns, one per customer' — exclusive).",
        reading: [
          "Reading the picture: the left panel is the app — three StallLine rules parsed (components circled, connective named, action boxed), the guard-pattern printed ('compound T → action fires · compound F → action waits').",
          "Read the centre panel as the cards: three printed promises with their idioms unmasked ('no card, no sale' → NOT p; 'cash AND card accepted' → the acceptance-AND; 'one per customer' → the exclusive limit) — the connective heard beneath each coat.",
          "Use the right panel as the census and the moods: 'p AND q AND s' drawn leaning on three legs (each leg a check, each leg a failure-mode) beside 'b OR t2' on two forgiving legs (OR: either true and it fires); and OR's two moods side by side (inclusive: both fine · exclusive: exactly one — differing at the both-true case).",
        ],
      },
      exercise: {
        title: "Exercise — Rules, cards, censuses",
        task: "Part one: parse three rules from an app or procedure you use (components, connective, action — the guard-pattern). Part two: unmask three printed idioms (one NOT-coat, one AND, one OR) from signs or fine print around you. Part three: run a components' census on one compound you depend on (how many checks? how many failure-modes?). Part four: mood-check two ORs in your world — inclusive or exclusive?",
        hint: "Part one: e.g., the kettle ('if water AND power, heat'); the phone ('if wifi OR data, connected'); the door ('if NOT locked, open'). Part two: e.g., 'no ticket, no entry' (NOT); 'tea AND biscuits served' (both served); 'soup or salad' (the menu's OR). Part three: e.g., 'tea brews' = water AND power AND mug — three checks, three failure-modes. Part four: 'pay by cash or card' (inclusive — both fine); 'one sugar or two?' (exclusive — exactly one).",
        solution: [
          "The rules parsed: 'if water AND power, heat' — components: water, power; connective: AND; action: heat (the guard: compound T fires). 'If wifi OR data, connected' — components: wifi, data; connective: OR (forgiving: either). 'If NOT locked, open' — component: locked; connective: NOT (the flip gates the action). Three guards, three parsings — the app-pattern, everywhere.",
          "The idioms unmasked: 'no ticket, no entry' → NOT (ticket) → no entry: the flip in sign-clothes. 'Tea AND biscuits served' → the AND of serving (both offered; the honest note: offering-AND, not requiring-both). 'Soup or salad' → the menu's OR — and the mood depends on the house: inclusive (both possible for a price) or exclusive (one per set): hear the job.",
          "The census: 'tea brews' leans on THREE components (water — the tap; power — the socket; mug — the shelf): three checks to run, three failure-modes to respect (any one dark, the compound dies). The census's lesson: the compound is only as healthy as its weakest component — and I have three things to keep alive for my morning tea.",
          "The moods: 'pay by cash or card' — inclusive (both accepted; the shop smiles at either-and-both). 'One sugar or two?' — exclusive (exactly one; 'both' is not an answer the waiter will honour). Same word, different contracts — the mood heard from the sentence's job, each time.",
        ],
      },
    },
  ],

  terminology: [
    ["Simple statement", "ONE claim, no join inside: 'the crate has arrived' — the course's atom, with its own independent value."],
    ["Compound statement", "Simples joined by a connective: 'p AND q' — one sentence, a joined claim, a computed value."],
    ["Component", "A simple inside a compound: p and q are 'p AND q''s components — each keeps its own truth value."],
    ["Connective", "The join's verb: AND (both) · OR (at least one) · NOT (the flip) · XOR (exactly one) — the compound's contract."],
    ["Guard-pattern", "A compound gating an action: compound T → action fires · compound F → action waits — every app's if-statement."],
    ["Computed value", "The compound's value is not a new opinion — it is computed from the components' values by the connective's contract."],
    ["Parts' independence", "Each component keeps its own value whatever the compound's fate — a broken join is not a broken world."],
    ["Forced agreement", "Agree on the parts' values and the connective, and the compound's value is not arguable — the computation removes the arguing."],
    ["NOT-coat", "A negation in idiom's clothes: 'no card, no sale' — the flip, heard beneath the proverb."],
    ["Acceptance-AND", "'cash AND card accepted' — the AND of offering (both welcome), not the AND of requiring (both needed): the sentence's job decides."],
    ["Components' census", "Counting a compound's leans: 'p AND q AND s' leans on three — three checks, three failure-modes, three sensors to keep alive."],
    ["Failure-mode", "One way a compound can go dark: each component's death is the compound's risk — the census's second column."],
    ["Inclusive OR", "Either or both satisfies: 'cash OR card accepted' — the both-true case yields T."],
    ["Exclusive OR (mood)", "Exactly one satisfies: 'rolls OR buns, one per customer' — the both-true case yields F: XOR's territory."],
    ["OR's two moods", "Same word, different contracts — the sentence's JOB (accepting vs limiting) decides the mood."],
  ],

};
