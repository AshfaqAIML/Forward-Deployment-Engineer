// Course 4 (lg) — Module 2 Chapter 2 content, part B: Lesson 2
// (OR at the stall: rescues, calendars, both-true) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — OR at the stall: rescues, calendars, and the both-true case",
      paras: [
        "The tool is defined; this lesson takes it to work. The RESCUE PATTERN is named (one true condition saves the rule — the exact opposite of the one-false rule), the payment gate is traced through all four cases, the any-one calendar rules are read — and the question Chapter 1 left standing is settled: at both-true, inclusive OR says TRUE. Both is allowed.",
      ],
      concepts: [
        {
          term: "The rescue pattern — one true condition saves the rule",
          what: "The RESCUE PATTERN is OR at work in a guard: when the join is OR, any one true condition carries the whole rule — the true side RESCUES the rule from the false side. Wednesday's till: card FALSE (the machine is down), cash TRUE → 'cash OR card' is TRUE → the sale goes. Compare and contrast with Chapter 1: under AND, one false was fatal; under OR, one true is decisive. Same inputs, same four cases, opposite economics — and the market's rules choose the join that matches the promise they mean to make.",
          why: "Because naming the pattern gives the beginner the belt's first real CHOICE: writing a rule is choosing strictness or generosity, and the choice must match the intent. A payment gate that only one method must clear is an OR (alternative paths); a delivery that must clear quality and address is an AND (joint demands). Mis-choosing is the classic production bug — an OR where an AND belonged lets broken things through; an AND where an OR belonged refuses good things all day. The pattern is the decision, made visible.",
          where: "Every alternative path (payment, contact, delivery slots, retry routes); every fallback and failover; every 'either' offer on a card.",
          connects: "The one-false rule (the strict mirror); the payment gate (next concept: the home case); the both-true case (the standing question, settled next); Chapter 4's XOR (the rescue that forbids both).",
          how: "Run the rescue three times at the stall: (1) card down, cash ready → 'cash OR card' TRUE — cash rescued the sale. (2) The runner alarm: queue short (F), phone ringing (T) → 'queue OR phone' TRUE — the phone rescued the call. (3) The window: morning slot gone (F), afternoon open (T) → 'before noon OR after three' TRUE — the afternoon rescued the delivery. Three rescues, three saved rules.",
        },
        {
          term: "The payment gate — cash OR card, all four cases",
          what: "The chapter's home case, traced completely like the opening rule before it. The gate: 'if cash OR card, the sale goes.' Case one (T,T): till cashed up, machine working → TRUE — both is allowed, the sale goes once (the customer picks; the join does not care). Case two (T,F): cash only, machine down → TRUE — Wednesday's exact situation, the rescue. Case three (F,T): no cash float, card only → TRUE — the mirror rescue. Case four (F,F): the empty till, the dead machine → FALSE — the only refusal, and the honest one: no method, no sale. Three permissions, one refusal, every case accounted.",
          why: "Because the payment gate is the any-one rule the whole economy runs on, and walking all four cases in public teaches the two things beginners miss: the both-true case is a PASS (not a special problem — the standing question, settled), and the only failure is total failure (which is exactly what a payment gate should demand — some method or no sale). The trace also shows OR's economy: the generous gate fails less often, sells more, and asks less — each property a cost or a benefit depending on what the rule is FOR.",
          where: "Every payment, login ('email or phone'), delivery and contact gate; every marketplace offer; the app's retry-or-contact page.",
          connects: "The rescue pattern (cases two and three); the both-true case (next concept: case one, read closely); Chapter 1's opening rule (the strict twin, all four cases).",
          how: "Trace the gate aloud, four lines, verdicts included: T,T → sale (both — fine; the customer chooses the method). T,F → sale (cash rescues). F,T → sale (the card rescues — Wednesday). F,F → no sale (the empty till, the only refusal). Then the one-line summary: 'three permissions in four cases — the door with two handles.'",
        },
        {
          term: "The any-one calendar — weekend or market day",
          what: "The calendar rules that run on OR: 'we open late on weekends OR market days' — true whenever the day is either, and both (a Saturday that is also a market day) simply true. The pattern reads the same on every calendar: 'delivery before noon OR after three' (any open slot), 'closed on public holidays OR stock-taking days' (any closing cause), 'the evening stall runs if it is summer OR there is an event' (either reason lights it). Each rule is a list of days or slots with a join through the middle: the strict calendar (AND) would need EVERY listed day to hold at once — a rule that almost never fires, and nobody writes it by accident twice.",
          why: "Because calendars are where the two joins' difference becomes visible to everyone: an OR-calendar marks a UNION of days (every listed day qualifies — Module 5 will name this exactly: the union of sets), while an AND-calendar would mark the intersection (only days that are all things at once — a very short list). The beginner who can read a calendar rule as a join never wonders again why the shop's sign lists days with 'or': the sign is an OR wearing ink.",
          where: "Opening hours, delivery windows, blackout days, seasonal rules; every schedule with more than one trigger.",
          connects: "The rescue pattern (any listed day rescues the rule); Module 5's union (the OR-calendar, formalised); the both-true case (a day that is both — simply true).",
          how: "Read three calendar rules as joins: 'late on weekends OR market days' → weekend ∨ market-day. 'Delivery before noon OR after three' → morning-slot ∨ afternoon-slot. 'Closed on public holidays OR stock-taking' → holiday ∨ stock-taking. Then value each on a specific day: Saturday (market day) → both inputs true → open late — both is allowed, no extra rule needed.",
        },
        {
          term: "The both-true case — both is allowed (inclusive OR)",
          what: "The question Chapter 1 left standing, settled. At (T,T) — both inputs true — OR says TRUE: BOTH IS ALLOWED. This meaning is called the INCLUSIVE OR: it includes the both-true case among its truths. The till card again: cash AND card both working is a perfectly good morning — the sale goes (once, of course; the join says the gate passes, not that the customer pays twice). The logician's OR is inclusive by default, and so is the market's — but SPEECH sometimes means the other thing: 'tea or coffee?' usually means pick ONE, and that either-or meaning (both forbidden) is a DIFFERENT operation — exclusive OR, XOR, Chapter 4's subject. For two chapters, the honest answer to both-true stays: TRUE.",
          why: "Because the both-true case is where beginners' intuition forks, and the fork must be settled explicitly or it poisons every later table: some expect OR to mean 'one or the other but not both' (the menu meaning), and are surprised when (T,T) passes. Naming inclusive as the DEFAULT (with the menu-meaning flagged as a real but different operation) keeps the algebra stable and teaches the deeper lesson: everyday words host several logical meanings, and the course's job is to give each one its own tool — not to let one word do all the jobs badly.",
          where: "Every gate with alternative paths (both working is fine); mathematics' default OR (always inclusive); the fork's other side (XOR — Chapter 4).",
          connects: "Chapter 1's bridge (the standing question, answered); the menu's 'or' (speech's ambiguity, named); XOR (the either-or that forbids both — the belt's fourth tool); Module 3's tables (the settled line, inked).",
          how: "Settle the question on three specimens: the till (cash T, card T → sale goes — both allowed, once). The calendar (Saturday market day: weekend T, market T → open late — both allowed). The contact rule (email delivered, phone answered → contacted — both allowed, no double counting). Then the fork named: 'pick one' menus want the OTHER join — XOR, two chapters ahead.",
        },
      ],
      figure: {
        file: "lg_m2_ch2_fig2_rescue.png",
        caption: "Figure 2.5 — OR at the stall: the rescue pattern named (one true condition saves the rule — the one-false rule's mirror); the payment gate traced through all four cases (T,T → sale · T,F → cash rescues · F,T → the card rescues · F,F → the empty till, the only refusal); the any-one calendar read as a union of days ('weekends OR market days' — any listed day qualifies); and the standing question settled — at both-true, inclusive OR says TRUE: both is allowed.",
        reading: [
          "Reading the picture: the left panel is the rescue — the pattern printed as a mirror pair (AND: one false is fatal · OR: one true is decisive), with Wednesday's till beneath it (machine down, cash ready → the sale goes).",
          "Read the centre panel as the trace: the payment gate's four lines as a column — T,T → sale (both — fine); T,F → sale (cash rescues); F,T → sale (the card rescues); F,F → no sale — with the summary: three permissions in four cases, the door with two handles.",
          "Use the right panel as the settlement: the both-true case printed large ('both is allowed — inclusive OR says TRUE'), the three specimens beneath (till, Saturday market day, contact rule) — and the fork flagged: 'pick one' menus want XOR, Chapter 4's tool, not this one.",
        ],
      },
      exercise: {
        title: "Exercise — Rescues, calendars, settlements",
        task: "Part one: run the rescue pattern on one alternative rule from your own week — name the false side, the true side, and the saved rule. Part two: strip one calendar or window rule to its join and value it on two specific days or times. Part three: settle the standing question in your own words — what does inclusive OR say at both-true, and which everyday phrase wants the other join?",
        hint: "Part one: e.g., 'contact by email or phone' — email down (F), phone working (T) → contacted: the phone rescued the rule. Part two: e.g., 'late on weekends OR market days' — a Tuesday market day: weekend F, market T → TRUE; a plain Wednesday: F, F → FALSE. Part three: TRUE — both is allowed (the sale goes once); 'tea or coffee' wants XOR (pick exactly one).",
        solution: [
          "The rescue (my week): the rule 'contact by email or phone' — Wednesday's situation: email down (F), phone working (T) → the join is TRUE, the message gets through: the phone rescued the rule. Under AND this same morning would have failed (one false fatal); the rule's MEANING (any path will do) chose the generous join — the choice visible in the outcome.",
          "The calendar stripped: 'late on weekends OR market days' → weekend ∨ market-day. Tuesday market day: weekend F, market T → TRUE — the market day rescued the late opening. Plain Wednesday: F, F → FALSE — the only refusal, the empty calendar day. The sign on the door is an OR wearing ink.",
          "The settlement: at both-true, inclusive OR says TRUE — both is allowed. The till with cash AND card both working is a good morning, not a paradox: the gate passes, the sale goes once. The everyday phrase that wants the OTHER join is the pick-one menu — 'tea or coffee?' means exactly one — and that either-or (both forbidden) is XOR, Chapter 4's tool. Two chapters of honest both-true first: TRUE, always TRUE.",
        ],
      },
    },
  ],

  terminology: [
    ["Disjunction", "The join of two statements that is TRUE when at least one is true: p OR q (paper: p ∨ q; code: p || q). The chapter's operation."],
    ["The any-one rule", "The disjunction's demand in one line: AT LEAST ONE — either will do, and both is fine."],
    ["Rescue pattern", "OR at work in a guard: one true condition carries the whole rule — the true side rescues the false side."],
    ["One-true rule", "OR's character read off the walk: one true input is decisive — the mirror of Chapter 1's one-false rule."],
    ["Both-true case", "The (T,T) case — the question Chapter 1 left standing. Inclusive OR answers TRUE: both is allowed."],
    ["Inclusive OR", "The logician's default OR: it includes the both-true case among its truths. Three TRUEs in four cases."],
    ["Exclusive OR (preview)", "The other meaning of everyday 'or': exactly one, both forbidden — XOR, Chapter 4's operation, flagged here so the fork is named."],
    ["The empty morning", "The (F,F) case — both inputs false. OR's only refusal: only both-false defeats it."],
    ["Single weakness", "OR fails only at (F,F) — and it never names which path carried it: generous, but not informative."],
    ["Payment gate", "The home case: 'cash OR card' — the any-one rule the whole economy runs on."],
    ["Any-one calendar", "A schedule rule joined with OR: a union of days — any listed day qualifies ('weekends OR market days')."],
    ["Door with two handles", "OR's picture, against AND's door with two locks: same wood, different arithmetic."],
    ["Mirror twins", "AND and OR: agree at (T,T) and (F,F), disagree in the middle two — the belt's pair of moods."],
    ["Diff habit", "Learning each new operation by diffing its walk against a known one — the course's comparison discipline."],
    ["Smuggled AND", "The writing bug this chapter guards against: an any-one promise written with both-demands — 'cash AND card' on the till card would refuse every single-method morning."],
    ["Union (preview)", "The OR-calendar's collection meaning — every listed day gathered into one rule. Module 5's name for it: the union of sets."],
  ],

};
