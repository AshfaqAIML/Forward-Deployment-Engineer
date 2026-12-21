// Course 4 (lg) — Module 2 Chapter 3 content, part C: Lesson 3
// (the craft: toggles, flags, honest negatives) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The craft: toggles, flags, and honest negatives",
      paras: [
        "The operation is defined and coated; this lesson makes it yours. The machine's TOGGLES are read (sold_out = NOT in_stock — the referee that forbids contradictions), honest negative conditions are written from prose (the parse, run as routine), and the double-flip economy is spent on real stacks. The chapter closes at the door to XOR — the belt's fourth light, where disagreement itself becomes a join.",
      ],
      concepts: [
        {
          term: "Toggles in the machine — sold_out = NOT in_stock",
          what: "The flip's day job inside every app: the TOGGLE — a second flag COMPUTED as the opposite of a first, so the two can never disagree. sold_out = NOT in_stock: when in_stock is TRUE, sold_out is FALSE; when in_stock flips, sold_out flips with it — automatically, in the same instant, by one line of code. The referee's guarantee: the pair can never read TRUE-TRUE (the impossible 'in stock AND sold out') or FALSE-FALSE ('neither in stock nor sold out') — the two nonsense readings are arithmetically forbidden. Every well-run system is full of such pairs: enabled/disabled, online/offline, open/closed.",
          why: "Because the opposite of a state is a state the business needs DAILY (the shop sign, the website badge, the stock light), and there are only two ways to get it: type it in by hand (and watch it drift into TRUE-TRUE the first busy Saturday) or compute it (and have it correct forever). The toggle is the flip's economic argument in one line: computed opposites cannot contradict their source, and 'cannot' here is arithmetic, not diligence. Module 1's width referee, now running as infrastructure.",
          where: "Every status pair in every system (open/closed, in stock/sold out, enabled/disabled); derived flags in dashboards; the state machine's complementary exits.",
          connects: "Module 1's referee (never both true — now enforced by code); the two-case pair (the toggle's engine); the double flip (the toggle of a toggle: in_stock again).",
          how: "Audit the market's pairs: in_stock TRUE → the sign reads OPEN, the badge reads AVAILABLE (both computed, one source). in_stock flips FALSE → both flip with it, no hands, same instant. Then the forbidden check: could the sign say OPEN while the badge says SOLD OUT? Only if someone typed one of them — the computed pair makes it impossible. One line of code, one permanent guarantee.",
        },
        {
          term: "Writing a negative condition — the clean flip",
          what: "The writing discipline for negatives, Module 1's careful flip applied at the condition level: (1) find the POSITIVE claim being negated (what would be true if the negative were false?); (2) negate THAT, exactly, with the parentheses around what you mean; (3) walk the split cases against the naive alternative reading. Example: the setting 'don't deliver unless the address is confirmed AND the time is agreed'. The positive: address AND time both settled. The honest negative condition for 'hold the delivery': NOT (address AND time) — the coat — true whenever EITHER is missing. The naive mis-parse (NOT address AND NOT time) would hold the delivery only when BOTH are missing, and ship it with an unconfirmed address: the trap, wearing a courier's uniform.",
          why: "Because negative requirements are where prose and algebra fight hardest, and the three-step discipline wins the fight in two minutes: the positive claim names the target, the parentheses name the scope, the walk settles the split. The discipline also trains the deepest habit of specification work: every 'don't' in a requirement is a hidden POSITIVE claim (what must hold instead), and finding it is half of the translation. The FDE's meetings run on this.",
          where: "Every 'don't' and 'unless' in requirements and settings; hold/refund/block conditions; guard-rail prompts ('don't answer unless grounded').",
          connects: "The honest parse (Lesson 2's prose boundary, now a routine); the trap (the naive mis-parse, walked against); Module 4's conditionals ('unless', formalised).",
          how: "Write one negative from your own week with the three steps: 'don't send the report unless the numbers are checked AND the boss is awake' → the positive: numbers AND awake; the hold condition: NOT (checked AND awake) — the coat; the walk at (checked T, awake F): coat TRUE (hold it — correct: the boss is asleep), naive mis-parse (NOT checked AND NOT awake) FALSE (would send it — wrong). Written, parenthesised, walked, safe.",
        },
        {
          term: "Checking a negation — the base first",
          what: "The checking discipline for anything flipped: BASE FIRST. Before valuing ¬p, value p — the un-flipped claim — because the flip carries no information of its own: its output is exactly its input swapped, so every question about a negation is a question about its base. The routine: (1) write the base and value it from the world; (2) apply the flip; (3) sanity-check against speech ('so the buns have NOT sold out — does that match the tray?'). The routine fails loudly when the base is vague — which is the point: a negation of mush is mush wearing a coat, and the base-first check refuses to compute it until the base is a statement.",
          why: "Because beginners try to value ¬p directly from the world ('is the queue not-long?') and wobble: 'not-long' has no doorstep, no counter, no check — only 'long' does, and the flip is then mechanical. Base first turns every negation question into a positive question, which the world can actually answer. The same discipline scales to coats: base first means JOIN first — compute (p AND q), then flip — which is exactly the coat's method, now revealed as one instance of a single rule.",
          where: "Every flipped condition in a review; every 'is it not...?' question in a meeting; the coat method (its general form).",
          connects: "The two-case pair (the flip's mechanicalness, trusted); the coat (the same rule, on joins); the two questions (the base's valuation, asked as always).",
          how: "Check 'the queue is not longer than five' base first: the base — 'the queue is longer than five' — count: six at the barrier → TRUE → the flip → FALSE: the queue is not longer than five is FALSE (six IS longer). Sanity-check against speech: 'not-longer-than-five' at six — no, six is longer: the check agrees. Base, flip, sanity: three beats, no wobble.",
        },
        {
          term: "The bridge to XOR — the flip joins the joins",
          what: "The chapter's door, and a promotion in reverse: NOT, which this chapter promoted INTO expressions, next lends its character to a JOIN. XOR — exclusive OR, the belt's fourth light — is the either-or of the pick-one menus ('tea or coffee', one method only), and its TRUE cases are exactly the DISAGREEMENTS: one input true, one false. The flip's signature (a disagreement between input and output) becomes a join's heartbeat: XOR is true precisely when its two inputs disagree — p XOR q is TRUE at (T,F) and (F,T), FALSE where the inputs agree. The learner heads into Chapter 4 owning the vocabulary already: agree, disagree, exactly-one — and the belt's fourth light is lit by the third.",
          why: "Because XOR's definition (disagreement) is unintuitive when met cold, and obvious when met as the flip's cousin: the learner who spent a chapter watching the flip CREATE disagreements (TRUE in, FALSE out) is one step from the join that DETECTS them. The bridge also completes the belt's family plan: two joins defined by their demands (both, any-one), one operation defined by its swap, and now a join defined by DISAGREEMENT — the operations relate, and the course teaches each through the last.",
          where: "Every pick-one menu and choice rule; every difference detector (what changed?); Chapter 4 (its whole subject); parity checks in the machine's memory.",
          connects: "The two-case pair (disagreement, personified); the pick-one menus (speech's either-or, flagged in Chapter 2); Chapter 4 (XOR — the disagreement join).",
          how: "Set up the bridge with the menu: 'tea or coffee — pick one'. Walk it: tea T, coffee T (both wanted) → the menu's join must REFUSE to allow both — XOR says FALSE (agreement). Tea T, coffee F → TRUE (disagreement — exactly one). The join that computes disagreement is XOR, the fourth light — and the flip's character, promoted into a join. Chapter 4 takes it from here.",
        },
      ],
      figure: {
        file: "lg_m2_ch3_fig3_toggle.png",
        caption: "Figure 2.9 — The craft: the toggle audited (sold_out = NOT in_stock — the referee's guarantee: never TRUE-TRUE, never FALSE-FALSE, one source, two computed faces); writing negatives with the clean flip (find the positive, coat it exactly, walk the split — the courier trap crossed out); checking with base first (value the un-flipped claim, apply the flip, sanity-check in speech); and the bridge to XOR — the join that DETECTS disagreement (true exactly at (T,F) and (F,T)), the flip's character promoted into a join.",
        reading: [
          "Reading the picture: the left panel is the toggle — the inventory screen's two flags wired by one line (sold_out = NOT in_stock), the four possible readings drawn with the two nonsense ones (TRUE-TRUE, FALSE-FALSE) crossed out: arithmetically forbidden, not diligently avoided.",
          "Read the centre panel as the writing and the checking: the three-step clean flip as a card (POSITIVE → COAT → WALK) with the delivery setting beneath it, the naive mis-parse crossed; and the base-first routine printed as three beats (base, flip, sanity) on a queue of six.",
          "Use the right panel as the bridge: the menu ('tea or coffee — pick one') walked at the agreement case (both wanted → refused: the inputs agree, XOR says FALSE) and the disagreement case (one wanted → allowed: TRUE) — the flip's disagreement signature, become a join's heartbeat: the belt's fourth light, lit.",
        ],
      },
      exercise: {
        title: "Exercise — Toggle, negative, base, bridge",
        task: "Part one: audit one toggle pair in your own world (which flag is the source, which is computed, and which two readings are forbidden?). Part two: write one negative condition with the clean flip (positive claim, exact coat, split walk). Part three: check one negation base-first, and set up the XOR bridge on one pick-one rule from your week.",
        hint: "Part one: e.g., wifi on/off and 'offline mode' — offline = NOT online; forbidden: both true (online AND offline) and both false. Part two: e.g., 'don't archive unless reviewed AND approved' → hold = NOT (reviewed AND approved). Part three: base first on 'not empty'; bridge: 'pay by app or by cash — one method' at (T,T) → refused (agreement); (T,F) → allowed.",
        solution: [
          "The toggle (my world): the source flag is online (the wifi state, checked from the router); offline is COMPUTED — offline = NOT online. The forbidden readings: TRUE-TRUE ('online and offline at once' — a contradiction in a box) and FALSE-FALSE ('neither online nor offline' — no state at all). One line of code makes both impossible forever: the referee, running.",
          "The negative, written: 'don't archive unless reviewed AND approved' → (1) the positive claim: reviewed AND approved — the archive's green light. (2) The hold condition, coated exactly: NOT (reviewed AND approved) — true whenever EITHER is missing. (3) The split walk at (reviewed T, approved F): the coat says TRUE — hold it (correct: unapproved); the naive mis-parse (NOT reviewed AND NOT approved) says FALSE — would archive it (wrong). Written, coated, walked, safe.",
          "The base-first check: 'the inbox is not empty' → the base: 'the inbox is empty' — count: twelve unread → FALSE → the flip → TRUE (not empty: correct, twelve are there). Sanity in speech: 'not-empty' with twelve — yes. The bridge: 'pay by app or by cash — one method': both available (T,T) → the menu refuses both-at-once: the inputs agree, XOR FALSE; app only (T,F) → allowed: disagreement, XOR TRUE — the flip's signature, promoted into a join. Chapter 4's door.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The coat, computed: NOT (p AND q)",
      setup: "The opening rule is strict, and Dee writes the shop's not-fully-open state on the whiteboard: NOT (crate AND till). Four mornings are described: Monday 9am (crate in, till open); Monday 7am (no crate, till open); Tuesday 9am (crate in, till shut); Tuesday 7am (no crate, till shut). Compute the coat for each, join first.",
      steps: [
        "Monday 9am: the join first — crate T, till T → (T AND T) = TRUE. The coat flips it: NOT (TRUE) = FALSE — the shop is not in the not-fully-open state: it is fully open. Correct, and computed in the right order.",
        "Monday 7am: the join — (F AND T) = FALSE. The coat: NOT (FALSE) = TRUE — not fully open (the crate is missing). Tuesday 9am: (T AND F) = FALSE → coat TRUE — not fully open (the count is on).",
        "Tuesday 7am: (F AND F) = FALSE → coat TRUE. The full column: F, T, T, T — the coat is true exactly when the shop is NOT fully open, three mornings in four.",
        "The verdict: the coat is the strict join's negative shadow — true wherever AND is false — and the method made it mechanical: JOIN FIRST, FLIP SECOND. One reading order, four right answers, no prose gymnastics.",
      ],
    },
    {
      title: "Worked example 2 — The trap, sprung and escaped by cases",
      setup: "The courier setting: 'hold the delivery unless the address is confirmed AND the time is agreed.' The hold condition is a coat: NOT (address AND time). The new intern writes it as NOT address AND NOT time. Walk both on the four cases and find the morning each version would ship or hold differently.",
      steps: [
        "The coat, walked: (T,T) → join TRUE → hold FALSE (deliver). (T,F) → join FALSE → hold TRUE. (F,T) → hold TRUE. (F,F) → hold TRUE. The coat holds the parcel whenever EITHER part is missing — the setting's intent.",
        "The intern's version, walked: NOT address AND NOT time → (T,T): F AND F = FALSE (deliver). (T,F): F AND T = FALSE (DELIVER — but the time was never agreed!). (F,T): T AND F = FALSE (deliver — with an unconfirmed address!). (F,F): TRUE (hold).",
        "The split: (T,F) and (F,T) — the mornings with one part missing. The coat holds the parcel (correct); the intern's version ships it (wrong — an unagreed time window, an unconfirmed address: real-world failures, both).",
        "The verdict: same three words, two conditions, two different couriers. The escape was the walk: two readings, four cases, the split named in writing. The intern's version is not carelessness — it is the trap, sprung exactly once, in a worked example instead of in production.",
      ],
    },
    {
      title: "Worked example 3 — The toggle, audited through a market day (the chapter's capstone)",
      setup: "The inventory screen: in_stock is typed by the stock-takers; sold_out is computed as NOT in_stock. The day holds four events: opening (rolls in stock), 11am (buns out), 2pm (restock: buns in again), close (all counted, none for sale). Audit the toggle at each event, and name the readings the referee forbids.",
      steps: [
        "Opening: stock-takers set in_stock (rolls) = TRUE → the toggle computes sold_out = NOT TRUE = FALSE. The sign reads AVAILABLE, the badge reads IN STOCK: TRUE, SOLD OUT: FALSE — one source, two faces, agreeing.",
        "11am: the last bun sells — in_stock flips to FALSE → sold_out = NOT FALSE = TRUE, same instant, no hands. The sign flips to SOLD OUT at the exact moment the tray empties: the computed pair cannot lag, because it is not typed.",
        "2pm restock: in_stock back to TRUE → sold_out back to FALSE. Close: counted, and the pair still agrees (whichever way the count set the source, the toggle mirrored it). Four events, zero drift.",
        "The verdict, and the forbidden readings: TRUE-TRUE ('in stock AND sold out' — the sign and the badge contradicting) and FALSE-FALSE ('neither') are arithmetically impossible — the referee's guarantee, bought with one line of code and kept forever. The flip's promotion, audited: an operation of the algebra, running the stall's signage all day.",
      ],
    },
  ],

};
