# Logical OR (Disjunction)

> **Logic, Sets and Proof**
> **Module 2 — Logical Operations**
> Module 2 — Logical Operations · Chapter 2 of 6
> Learner: absolute beginner — very easy English throughout
> Builds on: Chapter 1's AND — now the join that accepts
> Date: 7 December 2026 · Version 1.0 · Content authoring phase

## Learning objectives

By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.

- Say what a DISJUNCTION is: the join of two statements that is TRUE when at least one is true — p OR q.
- Write the join in all three notations: OR in speech, p ∨ q on paper, p || q in code.
- Run the FOUR-CASE WALK for OR: T,T → T · T,F → T · F,T → T · F,F → F — by hand, every case.
- State OR's single weakness: FALSE only when both inputs are false — only both-false defeats it.
- Explain the RESCUE PATTERN: one true condition saves an OR-joined rule, where it killed an AND-joined one.
- Trace the payment gate ('cash OR card') through all four cases, including the both-true case.
- Settle the standing question: at BOTH-TRUE, inclusive OR says TRUE — both is allowed — and say why that is the logician's default.
- Explain why OR WIDENS: a disjunction is easier to satisfy than either of its parts — three permissions in four cases.
- Write an OR condition from a spoken alternative without smuggling an AND into it.
- Read an any-one rule at speed with the two questions re-aimed: either saves; only both-false fails.
- Point at the door to Chapter 3: NOT — the operation that works on ONE statement, the flip that Module 1 first showed and the belt now takes back.

## Introduction

Chapter 1 took the strictest tool off the belt; this chapter takes the generous one. OR is the join that ACCEPTS: it is true when AT LEAST ONE of its statements is true — either will do, and both is fine too. The market has been running this promise as long as the strict one ('cash or card', 'weekend or market day', 'call if the queue passes five or the phone rings'), and Dee lights the second icon on the operations console: p OR q, the any-one rule.

## Starting from something familiar

Wednesday, and the card machine is down. Ben braces for a morning of refusals — but Amara tapes a card to the till: 'CASH OR CARD — we will take one of them.' Dee, at the counter with the laptop, taps the screen: the second icon on the console lights up. 'That card is an OR,' she says. 'One method working is enough. Both working is also fine. Only neither fails.' Ben reads it twice and sees the shape of Monday's strictness turned inside out: the opening rule refused when one condition failed; the payment card ACCEPTS when one condition holds. Two moods, one market.

The walk that made AND strict now makes OR generous, and Ben runs it on the napkin: cash T, card T → the sale goes (both work — fine, says the card). Cash T, card F → the sale goes (cash saves it). Cash F, card T → the sale goes (the card saves it — Wednesday's exact situation). Cash F, card F → no sale, and that is the only refusal on the whole list. 'Three permissions in four cases,' Dee says. 'AND is a door with two locks; OR is a door with two handles. Same wood, different arithmetic.'

And the generous mood runs the whole market once you look. 'Open weekends or market days' — an any-one calendar. 'Call the runner if the queue passes five or the phone rings' — an any-one alarm. 'Delivery before noon or after three' — an any-one window. Even the app's error page runs on one: 'retry, or contact support' — either path closes the ticket. Module 1 named the statements; Chapter 1 joined them strictly; this chapter joins them generously — and the question left standing at Chapter 1's door (what happens at both-true?) is settled on the till card: both is allowed, the sale still goes.

*We begin where the console's second light begins: with the join that accepts.*

## Lesson 1 — The join that accepts: OR, the any-one rule

This lesson takes the second tool off the belt. The DISJUNCTION is defined — the join of two statements that is TRUE when at least one is true — its costumes are introduced (OR in speech, ∨ on paper, || in code), and the four-case walk is run by hand: OR computes, and its answer is generous.

**Terms of this lesson**

**The disjunction — p OR q, the any-one rule** — A DISJUNCTION joins two statements with OR and makes a new statement that is TRUE when AT LEAST ONE of them is true. Using the canon: p = 'the queue is longer than five', q = 'the phone is ringing' — so p OR q says 'the queue is long or the phone is ringing', and it is true the moment either happens (and stays true if both do). The join's demand is the loosest on the belt: it does not need both (that was AND) and it does not care which one — any one will do. The only failure is the empty morning: neither the queue nor the phone, both false, and OR says FALSE.

- *Why it matters*: Because the alternative promise is half the world's rules: payment methods, opening hours, contact routes, retry paths — every 'either will do' a rule has ever meant. Module 1 collected the statements; Chapter 1 joined them with the both-rule; without the any-one rule the belt could only build doors that get stricter, never doors that get kinder. OR completes the pair, and the pair is the market's two moods: strict when something must hold together, generous when one path is enough.
- *Where you meet it*: Every rule with alternative routes; every 'X or Y' offer, window and contact; every fallback, retry and error page.
- *How it works*: Build the join from the canon and read it as one statement: p OR q = 'the queue is long or the phone is ringing'. Then value it on a described moment: queue passed five (T), phone silent (F) → p OR q is TRUE — the queue carried it. A dead moment: queue short (F), phone silent (F) → FALSE — the only refusal OR knows.
- *Connects to*: Module 1's propositions (the joined material); the four-case walk (next concept: the join computed); the both-true case (Lesson 2: the standing question settled); XOR (Chapter 4: the either-or that is NOT this).

**The symbols — OR in speech, ∨ on paper, || in code** — The generous join's three costumes, matching AND's. In SPEECH and running text: OR — 'p OR q'. On PAPER: p ∨ q (a little v-shaped wedge, point down; say 'or') — the mirror of ∧, and the shapes rhyme on purpose: the two joins are the belt's pair. In CODE: p || q (double pipe) in most languages; Python writes the word or. As with ∧, the costume changes nothing underneath: ∨, || and OR all mean at-least-one, all give the same four answers, in every language and every century.

- *Why it matters*: Because the learner who met ∧ last chapter meets ∨ as its twin, and the pairing teaches the algebra's shape: operations come in characters (strict, generous), and the symbols are drawn to remind you (∧ narrow and demanding, ∨ open and accepting). Boole's algebra is the reason both symbols exist; the code languages inherited both. Reading all three costumes without hesitating is the module's basic literacy, and by now it is one costume more than last week.
- *Where you meet it*: Textbooks and papers (∨); every programming language (|| / or); every spoken alternative and written offer (OR).
- *How it works*: Write the same join three times and read each aloud: speech — 'cash OR card'; paper — cash ∨ card; code — cash || card. Then the twin test: write p ∧ q and p ∨ q side by side on paper and say the pair's characters aloud — narrow and demanding, open and accepting. Two wedges, two moods.
- *Connects to*: Chapter 1's ∧ (the strict twin); Boole (the costume-designer); Module 3's tables (where ∨ heads its own column, beside ∧).

**The four-case walk — OR computes (three trues)** — The module's method, run for the second operation: two statements, four cases, and OR answers in its own fixed voice. (T,T) → TRUE — both hold; certainly at least one does. (T,F) → TRUE — the first carried it. (F,T) → TRUE — the second carried it. (F,F) → FALSE — the empty morning, and OR's only refusal. Three TRUE lines and one FALSE: the exact inverse of AND's one-and-three. Walked by hand, every line written and checked, the walk is complete — there is no fifth case, and nothing about OR is left to mood.

- *Why it matters*: Because the walk is where the generous character is EARNED rather than asserted: the beginner who walks the four lines sees that OR's truth is cheap (any one true input buys it) and its falsehood expensive (both must fail). The walk also sets up the belt's arithmetic comparisons: diffed against AND's walk, it shows the two joins AGREEING at the top and the bottom — (T,T): both say TRUE; (F,F): both say FALSE — and DISAGREEING in the middle two, where one holds and one fails. Spotting that pattern, and stating it correctly, is the diff habit — the course's way of learning each new operation against a known one.
- *Where you meet it*: Every alternative rule the learner will ever check; Module 3's tables (the walk, folded); the diff habit (new operations learned against known ones).
- *How it works*: Walk OR on the canon, all four lines written: p T, q T → T (both — fine). p T, q F → T (the queue carried it). p F, q T → T (the phone carried it). p F, q F → F (the empty morning). Then diff it aloud against AND's walk: same at the top and the bottom, opposite in the middle two — the two joins are mirror twins.
- *Connects to*: Chapter 1's walk (the grid to diff against); the rescue pattern (next lesson: the middle cases at work); XOR (Chapter 4: the join that breaks the both-true line).

**OR's single weakness — only both-false fails** — Read the walk and OR's rule steps out, the mirror of Chapter 1's: OR is FALSE in exactly one case (both false) and TRUE in the other three. So the generous join fails only when everything fails — the empty morning, the till with no cash and no card, the window with no slot. The rule in one line: ONLY BOTH-FALSE DEFEATS IT. This is OR's character — as fixed as AND's strictness — and it is equally a feature: an any-one promise that failed whenever one path wobbled would be no alternative at all. The weakness to know: OR can never tell you WHICH path carried it, only that one did.

- *Why it matters*: Because beginners misjudge the generous join in both directions: they expect it to refuse when one side fails (AND-think carried over) and they trust it to name the path that worked (it cannot — the output is one value, not a route). Naming the single weakness arms the learner for both: the refusal needs both inputs false, and the diagnosis needs more than the join — it needs the two questions, asked separately. Generous is not the same as informative.
- *Where you meet it*: Every fallback and retry path; every 'either method' gate; the moment after a passed OR when someone asks 'so which one worked?'
- *How it works*: Test the weakness three times on the stall: (1) cash F, card F → no sale — the only refusal. (2) Cash T, card F → sale — and the receipt does not say which input carried it: that question needs the two checks. (3) The window 'before noon or after three' at 2pm — first slot gone (F), second open (T) → TRUE, and the customer is told which slot to take by a separate sentence. The join passes; the diagnosis is extra.
- *Connects to*: The four-case walk (the weakness read off it); the rescue pattern (Lesson 2: the middle cases, working); the two questions (Lesson 3: how to diagnose which path carried).

![Figure 2.4 — The join that accepts: the disjunction defined (p OR q — TRUE when at least one is true), its three costumes (OR in speech · p ∨ q on paper · p || q in code), the four-case walk computed by hand (T,T → T · T,F → T · F,T → T · F,F → F — three permissions, one refusal), and the single weakness read off the walk (only both-false defeats it — and the join never says which path carried).](../../../scripts/assets/lg_m2_ch2_fig1_anyone.png)

*Figure 2.4 — The join that accepts: the disjunction defined (p OR q — TRUE when at least one is true), its three costumes (OR in speech · p ∨ q on paper · p || q in code), the four-case walk computed by hand (T,T → T · T,F → T · F,T → T · F,F → F — three permissions, one refusal), and the single weakness read off the walk (only both-false defeats it — and the join never says which path carried).*

> **How to read this figure** — ["Reading the picture: the left panel is the definition — the any-one rule stated plainly ('TRUE when at least one is true'), with the canon join beneath it (p the queue, q the phone) and the three costumes printed together (OR · ∨ · ||).", 'Read the centre panel as the walk: four lines, one per case — T,T → TRUE (both — fine); T,F → TRUE (the queue carried it); F,T → TRUE (the phone carried it); F,F → FALSE (the empty morning) — with the pattern named beneath: three TRUEs, one FALSE, the mirror of AND.', "Use the right panel as the weakness: the single false line printed large ('only both-false defeats it'), with the till card beneath it (cash or card — the only refusal is the empty till), and the honest note: the join passes, but never names the path — the two questions do that."]

### Exercise — The join, the walk, the weakness

Part one: build a disjunction from your own day (two statements, an either-will-do rule) and value it on three described moments. Part two: run the four-case walk for OR by hand, all four lines written, then diff it against AND's walk. Part three: state OR's single weakness and give one case where the join passes but cannot answer the question everyone asks.

> **Hint** — Part one: e.g., p = 'the bus is coming', q = 'the walk is possible' — 'I get there if the bus comes or I can walk'. Part two: T,T → T; T,F → T; F,T → T; F,F → F; the diff: same at top and bottom, opposite in the middle. Part three: only both-false fails; e.g., 'contact by email or phone' passes, but which one reached me? — the join does not say.

> **Worked solution** — ["The join (my day): p = 'the bus is coming' (check the app), q = 'the walk is possible' (check the weather) — 'I get there if the bus comes or I can walk'. Moment one: bus T, walk T → TRUE (both — fine). Moment two: bus T, walk F (rain) → TRUE (the bus carried it). Moment three: bus F (cancelled), walk T → TRUE (the walk carried it). The refusal needs a dead morning: bus F, walk F.", "The walk, all four lines: p T, q T → TRUE. p T, q F → TRUE. p F, q T → TRUE. p F, q F → FALSE. The diff against AND's walk: they AGREE at the top (T,T: both true) and at the bottom (F,F: both refuse) and DISAGREE in the middle two — exactly the cases where one holds and one fails. Mirror twins, opposite middles.", "The weakness: FALSE only when both inputs are false — the empty morning is OR's only refusal. The case it cannot answer: 'contact us by email or phone' — the message got through (the join is TRUE), but WHICH channel delivered it? The join outputs one value; the route is found by the two questions, asked separately (is email in? is the phone charged?). Generous, but not informative."]

## Lesson 2 — OR at the stall: rescues, calendars, and the both-true case

The tool is defined; this lesson takes it to work. The RESCUE PATTERN is named (one true condition saves the rule — the exact opposite of the one-false rule), the payment gate is traced through all four cases, the any-one calendar rules are read — and the question Chapter 1 left standing is settled: at both-true, inclusive OR says TRUE. Both is allowed.

**Terms of this lesson**

**The rescue pattern — one true condition saves the rule** — The RESCUE PATTERN is OR at work in a guard: when the join is OR, any one true condition carries the whole rule — the true side RESCUES the rule from the false side. Wednesday's till: card FALSE (the machine is down), cash TRUE → 'cash OR card' is TRUE → the sale goes. Compare and contrast with Chapter 1: under AND, one false was fatal; under OR, one true is decisive. Same inputs, same four cases, opposite economics — and the market's rules choose the join that matches the promise they mean to make.

- *Why it matters*: Because naming the pattern gives the beginner the belt's first real CHOICE: writing a rule is choosing strictness or generosity, and the choice must match the intent. A payment gate that only one method must clear is an OR (alternative paths); a delivery that must clear quality and address is an AND (joint demands). Mis-choosing is the classic production bug — an OR where an AND belonged lets broken things through; an AND where an OR belonged refuses good things all day. The pattern is the decision, made visible.
- *Where you meet it*: Every alternative path (payment, contact, delivery slots, retry routes); every fallback and failover; every 'either' offer on a card.
- *How it works*: Run the rescue three times at the stall: (1) card down, cash ready → 'cash OR card' TRUE — cash rescued the sale. (2) The runner alarm: queue short (F), phone ringing (T) → 'queue OR phone' TRUE — the phone rescued the call. (3) The window: morning slot gone (F), afternoon open (T) → 'before noon OR after three' TRUE — the afternoon rescued the delivery. Three rescues, three saved rules.
- *Connects to*: The one-false rule (the strict mirror); the payment gate (next concept: the home case); the both-true case (the standing question, settled next); Chapter 4's XOR (the rescue that forbids both).

**The payment gate — cash OR card, all four cases** — The chapter's home case, traced completely like the opening rule before it. The gate: 'if cash OR card, the sale goes.' Case one (T,T): till cashed up, machine working → TRUE — both is allowed, the sale goes once (the customer picks; the join does not care). Case two (T,F): cash only, machine down → TRUE — Wednesday's exact situation, the rescue. Case three (F,T): no cash float, card only → TRUE — the mirror rescue. Case four (F,F): the empty till, the dead machine → FALSE — the only refusal, and the honest one: no method, no sale. Three permissions, one refusal, every case accounted.

- *Why it matters*: Because the payment gate is the any-one rule the whole economy runs on, and walking all four cases in public teaches the two things beginners miss: the both-true case is a PASS (not a special problem — the standing question, settled), and the only failure is total failure (which is exactly what a payment gate should demand — some method or no sale). The trace also shows OR's economy: the generous gate fails less often, sells more, and asks less — each property a cost or a benefit depending on what the rule is FOR.
- *Where you meet it*: Every payment, login ('email or phone'), delivery and contact gate; every marketplace offer; the app's retry-or-contact page.
- *How it works*: Trace the gate aloud, four lines, verdicts included: T,T → sale (both — fine; the customer chooses the method). T,F → sale (cash rescues). F,T → sale (the card rescues — Wednesday). F,F → no sale (the empty till, the only refusal). Then the one-line summary: 'three permissions in four cases — the door with two handles.'
- *Connects to*: The rescue pattern (cases two and three); the both-true case (next concept: case one, read closely); Chapter 1's opening rule (the strict twin, all four cases).

**The any-one calendar — weekend or market day** — The calendar rules that run on OR: 'we open late on weekends OR market days' — true whenever the day is either, and both (a Saturday that is also a market day) simply true. The pattern reads the same on every calendar: 'delivery before noon OR after three' (any open slot), 'closed on public holidays OR stock-taking days' (any closing cause), 'the evening stall runs if it is summer OR there is an event' (either reason lights it). Each rule is a list of days or slots with a join through the middle: the strict calendar (AND) would need EVERY listed day to hold at once — a rule that almost never fires, and nobody writes it by accident twice.

- *Why it matters*: Because calendars are where the two joins' difference becomes visible to everyone: an OR-calendar marks a UNION of days (every listed day qualifies — Module 5 will name this exactly: the union of sets), while an AND-calendar would mark the intersection (only days that are all things at once — a very short list). The beginner who can read a calendar rule as a join never wonders again why the shop's sign lists days with 'or': the sign is an OR wearing ink.
- *Where you meet it*: Opening hours, delivery windows, blackout days, seasonal rules; every schedule with more than one trigger.
- *How it works*: Read three calendar rules as joins: 'late on weekends OR market days' → weekend ∨ market-day. 'Delivery before noon OR after three' → morning-slot ∨ afternoon-slot. 'Closed on public holidays OR stock-taking' → holiday ∨ stock-taking. Then value each on a specific day: Saturday (market day) → both inputs true → open late — both is allowed, no extra rule needed.
- *Connects to*: The rescue pattern (any listed day rescues the rule); Module 5's union (the OR-calendar, formalised); the both-true case (a day that is both — simply true).

**The both-true case — both is allowed (inclusive OR)** — The question Chapter 1 left standing, settled. At (T,T) — both inputs true — OR says TRUE: BOTH IS ALLOWED. This meaning is called the INCLUSIVE OR: it includes the both-true case among its truths. The till card again: cash AND card both working is a perfectly good morning — the sale goes (once, of course; the join says the gate passes, not that the customer pays twice). The logician's OR is inclusive by default, and so is the market's — but SPEECH sometimes means the other thing: 'tea or coffee?' usually means pick ONE, and that either-or meaning (both forbidden) is a DIFFERENT operation — exclusive OR, XOR, Chapter 4's subject. For two chapters, the honest answer to both-true stays: TRUE.

- *Why it matters*: Because the both-true case is where beginners' intuition forks, and the fork must be settled explicitly or it poisons every later table: some expect OR to mean 'one or the other but not both' (the menu meaning), and are surprised when (T,T) passes. Naming inclusive as the DEFAULT (with the menu-meaning flagged as a real but different operation) keeps the algebra stable and teaches the deeper lesson: everyday words host several logical meanings, and the course's job is to give each one its own tool — not to let one word do all the jobs badly.
- *Where you meet it*: Every gate with alternative paths (both working is fine); mathematics' default OR (always inclusive); the fork's other side (XOR — Chapter 4).
- *How it works*: Settle the question on three specimens: the till (cash T, card T → sale goes — both allowed, once). The calendar (Saturday market day: weekend T, market T → open late — both allowed). The contact rule (email delivered, phone answered → contacted — both allowed, no double counting). Then the fork named: 'pick one' menus want the OTHER join — XOR, two chapters ahead.
- *Connects to*: Chapter 1's bridge (the standing question, answered); the menu's 'or' (speech's ambiguity, named); XOR (the either-or that forbids both — the belt's fourth tool); Module 3's tables (the settled line, inked).

![Figure 2.5 — OR at the stall: the rescue pattern named (one true condition saves the rule — the one-false rule's mirror); the payment gate traced through all four cases (T,T → sale · T,F → cash rescues · F,T → the card rescues · F,F → the empty till, the only refusal); the any-one calendar read as a union of days ('weekends OR market days' — any listed day qualifies); and the standing question settled — at both-true, inclusive OR says TRUE: both is allowed.](../../../scripts/assets/lg_m2_ch2_fig2_rescue.png)

*Figure 2.5 — OR at the stall: the rescue pattern named (one true condition saves the rule — the one-false rule's mirror); the payment gate traced through all four cases (T,T → sale · T,F → cash rescues · F,T → the card rescues · F,F → the empty till, the only refusal); the any-one calendar read as a union of days ('weekends OR market days' — any listed day qualifies); and the standing question settled — at both-true, inclusive OR says TRUE: both is allowed.*

> **How to read this figure** — ["Reading the picture: the left panel is the rescue — the pattern printed as a mirror pair (AND: one false is fatal · OR: one true is decisive), with Wednesday's till beneath it (machine down, cash ready → the sale goes).", "Read the centre panel as the trace: the payment gate's four lines as a column — T,T → sale (both — fine); T,F → sale (cash rescues); F,T → sale (the card rescues); F,F → no sale — with the summary: three permissions in four cases, the door with two handles.", "Use the right panel as the settlement: the both-true case printed large ('both is allowed — inclusive OR says TRUE'), the three specimens beneath (till, Saturday market day, contact rule) — and the fork flagged: 'pick one' menus want XOR, Chapter 4's tool, not this one."]

### Exercise — Rescues, calendars, settlements

Part one: run the rescue pattern on one alternative rule from your own week — name the false side, the true side, and the saved rule. Part two: strip one calendar or window rule to its join and value it on two specific days or times. Part three: settle the standing question in your own words — what does inclusive OR say at both-true, and which everyday phrase wants the other join?

> **Hint** — Part one: e.g., 'contact by email or phone' — email down (F), phone working (T) → contacted: the phone rescued the rule. Part two: e.g., 'late on weekends OR market days' — a Tuesday market day: weekend F, market T → TRUE; a plain Wednesday: F, F → FALSE. Part three: TRUE — both is allowed (the sale goes once); 'tea or coffee' wants XOR (pick exactly one).

> **Worked solution** — ["The rescue (my week): the rule 'contact by email or phone' — Wednesday's situation: email down (F), phone working (T) → the join is TRUE, the message gets through: the phone rescued the rule. Under AND this same morning would have failed (one false fatal); the rule's MEANING (any path will do) chose the generous join — the choice visible in the outcome.", "The calendar stripped: 'late on weekends OR market days' → weekend ∨ market-day. Tuesday market day: weekend F, market T → TRUE — the market day rescued the late opening. Plain Wednesday: F, F → FALSE — the only refusal, the empty calendar day. The sign on the door is an OR wearing ink.", "The settlement: at both-true, inclusive OR says TRUE — both is allowed. The till with cash AND card both working is a good morning, not a paradox: the gate passes, the sale goes once. The everyday phrase that wants the OTHER join is the pick-one menu — 'tea or coffee?' means exactly one — and that either-or (both forbidden) is XOR, Chapter 4's tool. Two chapters of honest both-true first: TRUE, always TRUE."]

## Lesson 3 — The craft: writing, reading, checking OR conditions

The tool is defined and seen at work; this lesson makes it yours. Writing an OR that means any-one (no smuggled AND), reading one at speed (the two questions, re-aimed), checking one with the both-false test — and the honest measurement that OR WIDENS, the generous join's arithmetic. The chapter closes at the door to NOT, the belt's third tool.

**Terms of this lesson**

**Writing an OR — the honest any-one** — The writing discipline, mirrored from Chapter 1: when a promise means AT LEAST ONE, write the OR and let it be generous. The recipe, re-aimed: (1) say the sentence in speech with 'or' where one path is enough; (2) list the conditions as checkable statements; (3) join them with OR; (4) read the draft back and ask the any-one question — 'does one true pass this?' If a single true condition does not pass the rule, an AND has been smuggled into an alternative: the classic bug, caught at the draft-back step for free.

- *Why it matters*: Because the smuggled AND is the generous mirror of Chapter 1's smuggled OR, and it fails LOUDLY in production: a till card reading 'cash AND card' (both required) refuses every single-method morning — Wednesday included — and turns a robustness feature into a fragility bug. Writing the join that matches the promise is the whole craft of conditions, and the four-step recipe is the same one minute of diligence, pointed at generosity instead of strictness.
- *Where you meet it*: Every alternative route written from prose (fallbacks, contact routes, slots); feature flags with exceptions; every 'either' the customer says in a meeting.
- *How it works*: Convert one spoken promise with the recipe: 'contact us by email or phone' → conditions: email working (check the inbox), phone working (check the charge); join: OR; draft-back: does one true pass it? Email down, phone up → contacted — yes, one true passes: the OR is honest. Wednesday-safe by design.
- *Connects to*: Chapter 1's recipe (the same four steps, re-aimed); the rescue pattern (what an honest any-one buys); the both-false test (the checking step, next but one).

**Reading an OR — the two questions, re-aimed** — The reading discipline for generous guards: the same two questions — is p true? is q true? — but the verdict line changes. For AND it was 'both yes, or no'; for OR it is: EITHER yes → TRUE; only both-no → FALSE. And the reading gains a step AND never had: when an OR passes, the two questions are how you find WHICH path carried it (the join itself never says). Reading an OR is therefore two acts: the verdict (fast, mechanical) and the diagnosis (the two checks, asked separately) — the beginner who only learns the first spends the afternoon wondering why the rule fired.

- *Why it matters*: Because generous joins dominate the working world's dashboards (any-one alerts, any-one routes, any-one flags), and a passed OR always begs the follow-up question ('which one?') that the join cannot answer. The two questions, asked separately, are the complete reading: verdict plus diagnosis. This is also the debugging instinct formalised: a passed any-one rule is not the end of the story, it is the beginning of the trace.
- *Where you meet it*: Every any-one alert and route in every dashboard; code review of OR-chains; the 'which method did they use?' question every report asks.
- *How it works*: Read 'queue OR phone → call the runner' twice, both acts done: the verdict — queue passed five? T → the rule fires (the second question is not even needed for the verdict). The diagnosis — which carried it? Ask separately: queue T (it was the queue), phone F. Then the mirror read: queue F, phone T → fires (verdict); the phone carried it (diagnosis). Two acts, two seconds.
- *Connects to*: The single weakness (OR never names the path); the payment gate (the verdict-plus-diagnosis, run on it); Chapter 5 (combining: where the two questions scale to whole compounds).

**Checking an OR — the both-false test** — The checking discipline for the learner's own any-one rules: (1) walk the four cases; (2) confirm exactly one FALSE (the both-false bottom line); (3) try to break it — invent the case you WISH refused but does not (both paths true and you wanted exactly one: that wish belongs to XOR, Chapter 4; or one path true that should not count: that wish is a RULE problem, not a join problem); (4) if the rule is wrong, change the rule — never the arithmetic. The honest discovery most beginners make here: their 'either' rule passes too easily, and the fix is more conditions, not a different mood.

- *Why it matters*: Because generous rules fail silently where strict rules fail loudly: an over-wide OR lets things through all day and nobody complains until the damage surfaces. The both-false test's step 3 is the cure's engine — the wish-for-refusal is where over-generosity is caught on purpose instead of by accident. And the XOR wish (both true, wanted exactly one) plants Chapter 4's flag honestly: some wishes are not bugs, they are different operations waiting for their chapter.
- *Where you meet it*: Every any-one rule the learner writes; alert design (over-firing ORs page people all night); Chapter 4 (the either-or wishes, collected); Module 3 (the checks, folded into tables).
- *How it works*: Check 'retry OR contact support' with the test: walk the four cases (three pass, one fails — the shape is right). The wish-case: both paths available, and I wanted the page to force exactly one — the wish is real, but it is XOR's job (both forbidden), noted for Chapter 4. The rule question: should 'retry' alone really close the ticket? That is the owner's call — the arithmetic answered itself.
- *Connects to*: The four-case walk (the test's steps); the rescue pattern (the generosity, verified); the door to NOT (next concept: the belt's third light).

**OR widens — the generous width, and the door to NOT** — The chapter's measurement, completing Chapter 1's: AND's width was one case; OR's width is THREE — true at (T,T), (T,F), (F,T), false only at the bottom. So adding a condition with OR always WIDENS the rule: 'cash' alone is true 2 of 4; 'cash OR card' is true 3 of 4; add 'OR voucher' and it is true whenever any method works. The generous join's arithmetic is the strict join's mirror: every OR adds a case back. And the belt's third light glows through this measurement: NOT — the operation that works on ONE statement, turning widths inside out (Module 1 called it the flip); Chapter 3 takes it back from the statement level and makes it an operation of the algebra.

- *Why it matters*: Because width is the thread that ties the belt together, and the pair is now complete for two-input joins: one narrows, one widens, and every rule ever written spends one or the other. The door to NOT matters for the same reason: widths and verdicts both change when a single input is flipped, and the flip is about to become a first-class operation — the learner heads into Chapter 3 already knowing what NOT does to a statement (Module 1) and ready to compute what it does inside expressions.
- *Where you meet it*: Every alternative added to a rule (each one widens); alert and filter design; the belt's remaining lights (NOT next, then XOR, then the combine).
- *How it works*: Measure three widths on the canon, the mirror of Chapter 1's table: 'cash' alone — 2 of 4. 'cash OR card' — 3 of 4. 'cash OR card OR voucher' — 3 of 4 whenever any works (the third case it catches: (F,T) with card only... plus the voucher's own cases — every added path adds cases back). Then the door: say what NOT did in Module 1 (one input, the swap) and step through it.
- *Connects to*: Chapter 1's measurement (the mirror: 1 case vs 3); Module 5's union (the widening, on collections); Chapter 3 (NOT — the flip, taken back).

![Figure 2.6 — The craft and the measurement: writing an OR with the four-step recipe re-aimed (say it with 'or' · list · join · read back with the any-one question — the smuggled AND crossed out); reading with the two questions in two acts (the verdict, then the diagnosis — which path carried it?); checking with the both-false test (walk the cases; the wish-for-refusal is where over-generosity is caught); and the width measured — OR widens: every added alternative gives a case back (2 of 4 → 3 of 4), against AND's narrowing. The door to NOT stands open at the edge.](../../../scripts/assets/lg_m2_ch2_fig3_widens.png)

*Figure 2.6 — The craft and the measurement: writing an OR with the four-step recipe re-aimed (say it with 'or' · list · join · read back with the any-one question — the smuggled AND crossed out); reading with the two questions in two acts (the verdict, then the diagnosis — which path carried it?); checking with the both-false test (walk the cases; the wish-for-refusal is where over-generosity is caught); and the width measured — OR widens: every added alternative gives a case back (2 of 4 → 3 of 4), against AND's narrowing. The door to NOT stands open at the edge.*

> **How to read this figure** — ["Reading the picture: the left panel is the writing — the recipe card re-aimed at generosity, with the till card specimen beneath ('cash OR card' — one true passes) and the smuggled AND ('cash AND card' on a till) crossed out as the classic bug.", 'Read the centre panel as the two acts: the verdict printed fast (either yes → TRUE; only both-no → FALSE) and the diagnosis beneath it (the two questions asked separately — queue T, phone F → the queue carried it), with the note: the join never says which; the checks do.', "Use the right panel as the measurement: the width scale from Chapter 1 extended — 'cash' 2 of 4, 'cash OR card' 3 of 4, and every added path adds a case back — with AND's narrowing printed beside it as the mirror; and at the panel's edge, the belt's third light beginning to glow: NOT."]

### Exercise — Write, read, check, measure

Part one: write one OR rule from your own world with the recipe, and read the draft back with the any-one question. Part two: read one any-one rule you meet this week in both acts — the verdict, then the diagnosis (which path carried it). Part three: measure a width — take a rule with one condition, add an alternative with OR, and count the true cases before and after. Then name the belt's third tool in one sentence.

> **Hint** — Part one: e.g., 'travel by bus or by bike'. Part two: any alert or contact route — verdict first (does it fire?), then the two checks for the diagnosis. Part three: p alone: 2 of 4; p OR q: 3 of 4 — every OR adds a case back. Third tool: NOT — one input, the swap.

> **Worked solution** — ["The writing (recipe run): SAY — 'travel by bus or by bike'; LIST — bus running (check the app), bike usable (check the tyres); JOIN — bus OR bike; READ BACK — bus cancelled, tyres fine → I still travel: one true passes, so the OR is honest. The morning is Wednesday-proof.", "The reading (two acts, this week): the rule 'contact by email or phone' — the verdict: email delivered (T) → contacted, the rule fires. The diagnosis: ask the two checks separately — email T (it was the email), phone never rang (F). The join said TRUE in an instant; the checks said WHICH in the second instant; both acts, two seconds total.", "The measurement: with one condition (bus running), the rule is true in 2 of 4 cases. With the alternative (bus OR bike), true in 3 of 4 — the only refusal is the morning with no bus and a flat tyre. Every OR added a case back — the mirror of Chapter 1's every-AND-removes-one. And the belt's third tool: NOT — the operation that takes ONE statement and swaps its value: the flip, promoted."]

## Terminology

Every new word from this chapter, in one place, defined in easy English. The chapter's load-bearing words — disjunction, the any-one rule, the rescue pattern, the both-true case, inclusive OR — are the vocabulary of every alternative the course will ever write.

| Term | Meaning |
| --- | --- |
| Disjunction | The join of two statements that is TRUE when at least one is true: p OR q (paper: p ∨ q; code: p \|\| q). The chapter's operation. |
| The any-one rule | The disjunction's demand in one line: AT LEAST ONE — either will do, and both is fine. |
| Rescue pattern | OR at work in a guard: one true condition carries the whole rule — the true side rescues the false side. |
| One-true rule | OR's character read off the walk: one true input is decisive — the mirror of Chapter 1's one-false rule. |
| Both-true case | The (T,T) case — the question Chapter 1 left standing. Inclusive OR answers TRUE: both is allowed. |
| Inclusive OR | The logician's default OR: it includes the both-true case among its truths. Three TRUEs in four cases. |
| Exclusive OR (preview) | The other meaning of everyday 'or': exactly one, both forbidden — XOR, Chapter 4's operation, flagged here so the fork is named. |
| The empty morning | The (F,F) case — both inputs false. OR's only refusal: only both-false defeats it. |
| Single weakness | OR fails only at (F,F) — and it never names which path carried it: generous, but not informative. |
| Payment gate | The home case: 'cash OR card' — the any-one rule the whole economy runs on. |
| Any-one calendar | A schedule rule joined with OR: a union of days — any listed day qualifies ('weekends OR market days'). |
| Door with two handles | OR's picture, against AND's door with two locks: same wood, different arithmetic. |
| Mirror twins | AND and OR: agree at (T,T) and (F,F), disagree in the middle two — the belt's pair of moods. |
| Diff habit | Learning each new operation by diffing its walk against a known one — the course's comparison discipline. |
| Smuggled AND | The writing bug this chapter guards against: an any-one promise written with both-demands — 'cash AND card' on the till card would refuse every single-method morning. |
| Union (preview) | The OR-calendar's collection meaning — every listed day gathered into one rule. Module 5's name for it: the union of sets. |

## Worked examples

The worked examples run the generous join's arithmetic: the payment gate computed case by case; a calendar rule rescued twice in one week; and OR's width measured against AND's — the two joins compared, the belt half-lit.

### Worked example 1 — The payment gate, computed case by case

The till card: 'if cash OR card, the sale goes.' Four mornings are described: Monday (float counted, machine working); Wednesday (machine down, cash ready); Thursday (no float, machine working); Sunday (the empty till, the dead machine). Compute the gate and the verdict for each, and name what the join never says.

1. Monday: cash TRUE, card TRUE → at least one holds (both do) → the join is TRUE → the sale goes — once. Both is allowed; the customer picks the method.
2. Wednesday: cash TRUE, card FALSE → one true is decisive → TRUE → the sale goes. Cash rescued the rule from the dead machine — the rescue pattern, working.
3. Thursday: cash FALSE, card TRUE → TRUE → the sale goes — the mirror rescue. Sunday: cash FALSE, card FALSE → the only failure: no method, no sale. Three permissions, one refusal.
4. The verdict, and the join's honest silence: the gate never says WHICH method carried it — on Wednesday it was cash, on Thursday the card, and finding that out took the two checks, not the join. Generous, but not informative: the belt's trade, knowingly made.

### Worked example 2 — The calendar rule, rescued twice in one week

The sign: 'we open late on weekends OR market days.' The week holds a Tuesday market day, a Saturday that is also a market day, and a plain Wednesday. Value the rule each day; then a neighbour asks why the shop ever closes at all if any day might qualify — answer with the join.

1. The join stripped: weekend ∨ market-day — an any-one calendar, with width 3 of 4 (only a day that is neither weekend nor market day fails).
2. Tuesday market day: weekend FALSE, market-day TRUE → one true is decisive → TRUE — the market day rescued the late opening.
3. Saturday market day: weekend TRUE, market-day TRUE → both-true — and the join still says TRUE: both is allowed. This is the case that settles Chapter 1's standing question: inclusive OR includes the both-true case among its truths — the shop opens late once, however twice-qualified the day is.
4. Wednesday: weekend FALSE, market-day FALSE → both-false, the only refusal → normal hours. The neighbour's answer: the join is TRUE only when the day is ON THE LIST — 'any day might qualify' confuses generous with bottomless; the both-false bottom line is exactly the discipline. Two rescues and one refusal: the any-one calendar, walked on a real week.

### Worked example 3 — OR's width, measured against AND's (the chapter's capstone)

Two guards from the stall, width to be measured on the four-case walk: S = 'crate AND till' (the strict opening rule); G = 'cash OR card' (the generous payment gate). In how many cases is each true? Where do they disagree, and what is the pair worth together?

1. S (AND): true only at (T,T) — width 1 of 4. G (OR): true at (T,T), (T,F), (F,T) — width 3 of 4. The measurements are mirror numbers: 1 and 3, the belt's two moods priced.
2. The disagreement: the middle two cases. At (T,F) — one side up, one side down — S refuses and G accepts; at (F,T) the same, mirrored. The agreement: both say TRUE at the top (everything working) and both say FALSE at the bottom (nothing working).
3. The pair's worth: together they cover every promise a rule can make — joint demands (S: both, or nothing) and alternative paths (G: any one, or nothing). Every guard ever written chooses one of these two widths (or combines them — Chapter 5's subject).
4. The verdict: the market's two doors — one with two locks, one with two handles — and the learner now holds both keys: write the join that matches the promise, walk the four cases, measure the width. The belt's first pair is complete; the flip is next.

## Visual learning

Three pictures carry the chapter, and they are the any-one rule, the stall's rescues, and the craft. The first defines the disjunction and runs its four-case walk. The second takes OR to work: the rescue pattern, the payment gate traced, the calendar settled at both-true. The third is the craft — writing, reading, checking — and the measurement: OR widens.

- **Figure 2.4** (Lesson 1): The disjunction defined (p OR q — TRUE when at least one is true); the three costumes (OR · ∨ · ||); the four-case walk (T,T → T · T,F → T · F,T → T · F,F → F — three permissions, one refusal); the single weakness (only both-false defeats it; the join never names the path).
- **Figure 2.5** (Lesson 2): The rescue pattern (one true is decisive — the one-false rule's mirror); the payment gate traced (Wednesday's rescue; the empty till as the only refusal); the any-one calendar (a union of days); the both-true case settled — inclusive OR says TRUE: both is allowed.
- **Figure 2.6** (Lesson 3): The craft: writing (the recipe re-aimed; the smuggled AND crossed); reading (two acts — verdict, then diagnosis); checking (the both-false test; the wish-for-refusal); the width measured — OR widens (2 of 4 → 3 of 4), AND's mirror — and the door to NOT open at the edge.

## Practical application

- Find three any-one rules in your own week (payment, contact, delivery, retry) and parse each into the guard pattern with the OR named.
- Run the two acts on every generous guard you meet today: the verdict first, then the diagnosis — which path carried it?
- Take one spoken promise that means AT LEAST ONE and write it as an OR with the recipe; read the draft back with the any-one question.
- Measure one width: take a rule with one condition, add an alternative with OR, and count the true cases before and after (2 of 4 → 3 of 4).
- Settle the fork wherever you meet it: is this 'or' inclusive (both allowed) or a pick-one menu (XOR, Chapter 4)? Name it aloud each time.

## Common mistakes

| Mistake | Why it happens | The fix |
| --- | --- | --- |
| The smuggled AND: an alternative promise written with both-demands — 'cash AND card' taped to the till. | The ear hears the two methods as one heap and the hand writes AND by habit from Chapter 1; the result refuses every single-method morning — Wednesday included — and the robustness feature becomes a fragility bug. Generosity is not sloppiness; it is a different arithmetic. | The draft-back step, re-aimed: after writing, ask 'does ONE true pass this?' — machine down, cash ready must PASS. If the written rule refuses it, the wrong join is in the line. Any-one-meaning gets OR, always — the recipe's one minute, spent at the writing desk instead of at the incident. |
| The both-true surprise: 'cash AND card both working — so what does the gate do now?' asked as a crisis. | Everyday 'or' sometimes means pick-one (menus), so the beginner half-expects both-true to break or short-circuit the rule. The unsettlement then spreads: every (T,T) case gets re-litigated instead of computed. The standing question was real — and Chapter 1's bridge planted it precisely so this chapter could settle it in public. | The settled sentence, said aloud: inclusive OR says TRUE at both-true — both is allowed, the sale goes once. Then the fork named for the future: 'pick exactly one' is a different operation (XOR, Chapter 4) — and until that chapter, both-true is TRUE, without drama. The table's most-contested line, settled once. |
| The unnamed path: the OR fired, and the whole afternoon is spent wondering which input carried it. | The join outputs one value — TRUE — and contains no route information; beginners treat the pass as the whole answer and then chase the ghost of 'which one' through the logs. The two questions were designed for exactly this and were skipped. | The two acts, always: verdict (the join's value — instant), then diagnosis (the two checks, asked separately: is p true? is q true?). The diagnosis is one breakpoint per input, not an investigation. 'The join passes; the checks name the path' — the reading, complete. |
| The bottomless OR: alternatives piled on ('cash or card or voucher or IOU or a smile') until the rule never refuses anything. | Every added OR widens — 2 of 4, 3 of 4, more — and the both-false refusal that anchors the rule quietly disappears: some morning, SOMETHING is always true. Over-generous rules fail silently (things pass that should not), which is worse than strict rules failing loudly. | The both-false test's step 3, run on purpose: invent the case you wish refused (a smile as payment) and watch the rule pass it. That wish is the finding — either cut the alternative (a rule decision) or accept it knowingly. Widths are spent, not free: count them before piling them. |
| The mood mistaken for the meaning: 'or feels more casual, and is more casual, right?' | Prose tone (and sounds firm, or sounds loose) gets read as logical strength, and the beginner picks joins by vibe. But the joins are exact: AND means both, OR means at-least-one, whatever the sentence's accent. Picking by mood ships the wrong gate every time. | Choose the join from the PROMISE, not the tone: ask 'if one side fails, should the rule fail?' — yes means AND; no (one side is enough) means OR. The two-question test is tone-deaf on purpose, and that deafness is the precision. The market's two doors, chosen by what they promise, never by how they sound. |
| The mirror missed: OR learned from scratch, as a brand-new stranger. | The diff habit exists because new operations are cheap when learned against known ones: OR agrees with AND at the top and bottom and differs only in the middle two. Learned from scratch, OR is four arbitrary answers to memorise; learned as a mirror, it is one difference to understand. | End every OR session with the diff, spoken: 'agree at (T,T) and (F,F); disagree at (T,F) and (F,T).' Then the standing pattern of the belt: every new tool lands on a known one — XOR will diff against OR (one case different), NOT will invert widths. The course's comparisons are the curriculum. |

## Guided practice

### Activity 1 — The four-case walk for OR, by hand (10 minutes)

Take two statements from your own day that form an any-one rule ('either will do') and run OR's four-case walk completely: four lines, both inputs and the answer on each line, written. Then diff it against Chapter 1's AND walk: where do the two joins agree, and where do they disagree?

### Activity 2 — The rescue hunt (10 minutes)

Hunt three rescues in your own week: rules that should have failed one side but were saved by the other — a fallback that caught a failure, a contact route that reached you when another was down, a slot that opened when the first closed. For each, name the false side, the true side, and the saved rule. The activity is done when three rescues have all three parts named.

### Activity 3 — The any-one audit (15 minutes, the chapter's artifact)

Choose one any-one rule you live by (a contact route, a travel plan, a payment habit) and audit it with the both-false test: walk the four cases, then invent the case you WISH refused (the over-generosity check) and the case you wish passed (the under-generosity check). Then write the verdict: is the rule's width right, or does an alternative need adding or cutting? Keep the page — the audit returns every chapter.

## Exercises

Nine questions, easy to hard — the any-one rule, the rescue, the width — tested from defining to tracing to auditing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.

**B1.** B1. Define the disjunction in one sentence, and say in which of the four cases it is FALSE.

> **Hint** — The join of two statements, TRUE when at least one is true — it is FALSE only at (F,F), the empty morning: only both-false defeats it.

**B2.** B2. Write the join 'cash or card' in all three costumes.

> **Hint** — Speech: cash OR card. Paper: cash ∨ card (the open wedge, point down). Code: cash || card. One generous join, three inks.

**B3.** B3. Run the four-case walk for OR: write all four lines with their answers, then state the one-true rule in your own words.

> **Hint** — T,T → T · T,F → T · F,T → T · F,F → F. The rule: one true input is decisive — either side can rescue the rule.

**I1.** I1. Wednesday: the card machine is down, the cash float is counted. Compute 'cash OR card' and name the pattern at work. Then compute the same morning under 'cash AND card' and say what the till card would have done.

> **Hint** — Cash T, card F → OR gives TRUE — the sale goes; the pattern is the rescue (one true is decisive). Under AND: FALSE — the till card would have refused a perfectly good cash sale: the smuggled AND, lived.

**I2.** I2. The sign reads 'open late on weekends OR market days'. Value the rule on: (a) a Tuesday market day; (b) a Saturday that is also a market day; (c) a plain Wednesday. Which case settles Chapter 1's standing question, and how?

> **Hint** — (a) weekend F, market T → TRUE (the market day rescued it). (b) weekend T, market T → TRUE — both is allowed: the standing question settled (inclusive OR says TRUE at both-true). (c) F, F → FALSE — the only refusal.

**I3.** I3. Convert this spoken promise into a written guard with the recipe: 'get in touch by email or phone'. Read the draft back with the any-one question, and give the case that must pass for the OR to be honest.

> **Hint** — Conditions: email working (check the inbox), phone working (check the charge); join: OR; action: contacted. Draft-back: email down, phone up → contacted — one true passes, so the OR is honest. That Wednesday-case is the test.

**C1.** C1. The width audit, generous side: rule A is 'cash'; rule B is 'cash OR card'; rule C is 'cash OR card OR voucher'. In how many of the four cases is each true? Name the pattern, and give one real rule that is over-wide because of it.

> **Hint** — A: 2 of 4. B: 3 of 4. C: 3 of 4 at minimum — true whenever ANY method works, and the both-false refusal retreats further with every alternative. Every OR adds a case back. Over-wide example: an alert that pages 'if CPU is high OR memory is high OR disk is full OR it is Tuesday' — it pages every Tuesday, forever.

**C2.** C2. The diagnosis discipline. An any-one rule fires: 'contact by email OR phone — contacted: TRUE'. Explain precisely what the join does and does not tell you, and give the complete two-act reading. Then explain why dashboards built on ORs need both acts designed in, not improvised.

> **Hint** — The join tells you: at least one path worked (one value, TRUE). It does not tell you: which one, or how well, or whether both did. The two acts: verdict (the join's value — instant), then diagnosis (the two checks asked separately). Dashboards need both because every passed OR begs 'which one?' — a panel that cannot answer it sends engineers hunting through logs at 3am; a panel that asks the two questions prints the route.

**C3.** C3. Essay: the two doors. Tell the chapter's story — the dead machine, the till card, the walk, the calendar — and argue the thesis: that AND and OR are the market's (and the machine's) two moods, and that every rule ever written chooses one of the two widths. Close with the fork: where 'or' in speech parts ways from OR in logic, and what Chapter 4 will do about it.

> **Hint** — The story: Wednesday's machine failure meets the till card 'CASH OR CARD'; the walk finds three permissions and one refusal (the empty till); the rescue pattern saves Wednesday; the calendar settles the both-true case (a Saturday market day — both allowed). The thesis: strictness (width 1) and generosity (width 3) are the only two-input widths on the belt; every guard spends one — locks or handles. The fork: menus say 'pick one' (both forbidden) — XOR, Chapter 4's tool, the belt's fourth light.

## Revision

- The disjunction: the join of two statements that is TRUE when at least one is true — p OR q.
- Three costumes, one join: OR in speech, p ∨ q on paper, p || q in code.
- The four-case walk: T,T → T · T,F → T · F,T → T · F,F → F — three permissions, one refusal.
- The one-true rule: one true input is decisive — either side rescues the rule. OR's mirror of AND's one-false rule.
- The single weakness: FALSE only at both-false (the empty morning) — and the join never names which path carried it.
- The rescue pattern: the true side saves the rule from the false side — Wednesday's cash, the market day, the afternoon slot.
- The payment gate traced: three permissions in four cases — the door with two handles, against AND's door with two locks.
- The any-one calendar: a union of days — any listed day qualifies ('weekends OR market days'); Module 5 will name it the union.
- The both-true case, settled: inclusive OR says TRUE — both is allowed; the sale goes once.
- Inclusive OR is the logician's (and the machine's) default; the pick-one menu meaning is a different operation — XOR, Chapter 4.
- Writing: the recipe re-aimed — say it with 'or', list, join, read back with the any-one question ('does one true pass this?').
- The smuggled AND is this chapter's classic bug: an alternative promise written with both-demands refuses every single-path morning.
- Reading: two acts — the verdict (either yes → TRUE), then the diagnosis (the two checks, asked separately: which path carried it?).
- Checking: the both-false test — walk the cases, then try the wish-for-refusal; over-generosity is caught on purpose.
- OR widens: every added alternative adds a case back (2 of 4 → 3 of 4) — the mirror of AND's narrowing.
- Mirror twins: AND and OR agree at (T,T) and (F,F) and disagree in the middle two — the diff habit, spoken at every session's end.
- The belt: AND · OR done · NOT next (the flip, promoted from Module 1) · XOR · COMBINE.

## Engineering connection

FDE work (Forward Deployed Engineering): the customer's 'either' is where OR-logic earns its keep — 'pay by invoice or card', 'sync nightly or on demand', 'deploy to cloud or on-prem'. Converting each to a guard is the discovery-meeting discipline, and the draft-back question ('does one true pass this?') is the follow-up email that confirms the requirement before it becomes a feature. The width audit is the honest warning the client needs: every alternative added to a process gate widens it — 'approve if the manager OR the deputy OR anyone on the leadership list signs' is a gate that almost never refuses, and that is sometimes a finding, not a feature.

Programming: OR-chains guard every path that must not be a single point of failure — fallbacks (primary || secondary), feature exceptions (enabled || override), input validation (email || phone). The two acts are the observability lesson: a boolean 'true' in the logs answers the verdict but never the route, so the senior engineer logs the diagnosis too (which condition fired). And the over-wide OR is the classic on-call horror — an alert that fires 'if traffic spikes OR the weekend OR a deploy' pages all week: widths are spent, not free.

Data work: every 'any of these' filter is a disjunction — 'customers in London OR Manchester OR Leeds', 'status pending OR failed'. The widening is row arithmetic: each OR adds rows back that the previous conditions removed, and the counts move exactly as the width says (2 of 4 → 3 of 4, in cases; 12k rows → 31k rows, in records). When a stakeholder asks why the dashboard numbers 'seem high', the first question is the join: how many ORs, and did each one earn its case back?

AI: fallback chains are disjunctions — 'route to the fast model, or the accurate one if it is available, or the cache if either fails'. The both-true case is the routing decision the OR itself cannot make (both models up: the join says TRUE; the ROUTER still must pick one — a separate rule). And guard-rail refusals are usually ANDs of conditions while permissions are ORs of paths: 'answer if grounded OR cited' is a wide gate that lets some sketchy answers through, and the eval sheet is where that width gets audited — the both-false test, run on a prompt.

Your next step in this module: Chapter 3 — Logical NOT (Negation). The flip promoted: one input, the swap — Module 1's statement-level move becomes an operation of the algebra, with its precedence, its coat, and the trap every beginner meets exactly once.

## Answer key

*Attempt every exercise before reading the answers — the attempt is the learning.*

**B1.** The disjunction is the join of two statements that is TRUE when at least one is true — p OR q demands ANY ONE, and both is fine. It is FALSE in exactly one of the four cases: both-false (F,F), the empty morning — only the failure of every path defeats it.

**B2.** Speech (and running text): 'cash OR card' — the till card's own words. Paper (the whiteboard): cash ∨ card — the open wedge, point down, said 'or'. Code (most languages): cash || card — the double pipe (Python spells it 'or'). One generous join, three inks: same three permissions, same single refusal, whichever costume it wears.

**B3.** The walk, all four lines: p T, q T → TRUE (both — fine). p T, q F → TRUE (the first carried it). p F, q T → TRUE (the second carried it). p F, q F → FALSE (the empty morning). Three TRUEs, one FALSE. The one-true rule, in my words: a single true input settles the matter — either side can carry the whole rule, and the other side's failure costs nothing. The mirror of AND's 'one false is fatal' — here, one true is decisive.

**I1.** Wednesday computed: cash TRUE (the float is counted), card FALSE (the machine is down) → 'cash OR card' is TRUE → the sale goes. The pattern: the RESCUE — the true side (cash) saved the rule from the false side (the dead machine). The same morning under 'cash AND card': cash T, card F → one false is fatal → FALSE → the till card would have REFUSED a perfectly good cash sale — the smuggled AND, lived from the customer's side of the counter. The lesson in the pair: the two joins take the same morning to opposite verdicts, and the rule's MEANING chose the join — a payment gate means alternatives, so it means OR. Writing the join that matches the promise is the whole craft.

**I2.** (a) Tuesday market day: weekend FALSE, market-day TRUE → one true is decisive → TRUE — the market day rescued the late opening. (b) Saturday market day: weekend TRUE, market-day TRUE → BOTH-TRUE — and the join still says TRUE: both is allowed. This is the case that settles Chapter 1's standing question: inclusive OR includes the both-true case among its truths — the shop opens late once, however twice-qualified the day is. (c) Plain Wednesday: weekend FALSE, market-day FALSE → both-false, the only refusal → normal hours. Two rescues and one refusal: the any-one calendar, walked on a real week.

**I3.** The recipe, run: (1) SAY it with 'or' — 'get in touch by email or phone'. (2) LIST — email working (check the inbox), phone working (check the charge). (3) JOIN — email OR phone. (4) READ BACK with the any-one question: 'does one true pass this?' The read-back: email down (F), phone up (T) → contacted? The join computes TRUE → yes, one true passes — the OR is honest, and the promise is Wednesday-proof by design. The case that must pass: exactly that one — a single working path with the other dead. If the written rule refused it, an AND would have been smuggled into an alternative; the draft-back step catches it before it ships, at the cost of one minute.

**C1.** The audit: A ('cash' alone) is true at (T,T) and (T,F) — 2 of 4. B ('cash OR card') is true at three cases — 3 of 4: the card's availability added back the (F,T) case. C ('cash OR card OR voucher') is true whenever ANY method works — and with three paths the both-false refusal needs all three to fail at once: the gate retreats further with every alternative. The pattern: every OR adds a case back — the mirror of Chapter 1's every-AND-removes-one. Generosity is row arithmetic, not a mood: each alternative is a purchase of extra cases, paid for in refusals given up. The over-wide rule: the alert that pages 'if CPU is high OR memory is high OR disk is full OR it is a deploy day' — the fourth alternative makes it fire every deploy day regardless of the machines' health, and the on-call engineer learns to ignore it (the worst thing an alert can teach). The cure is the both-false test's step 3: invent the case you wish refused, and cut the alternative that breaks it.

**C2.** What the join tells you: one value — TRUE — meaning 'at least one path worked'. That is the verdict, and it is instant and complete AS a verdict. What it does not tell you: WHICH path carried it, whether both did, or how well the working one performed — the join outputs a truth value, not a route report. 'Contacted: TRUE' is silent between email and phone. The two-act reading: ACT ONE, the verdict — read the join's value (TRUE — contacted). ACT TWO, the diagnosis — ask the two questions separately (is email true? is the phone true?) and the route prints itself (email T, phone F → it was the email). Two acts, two seconds, complete information. Why dashboards need both designed in: every passed OR on a dashboard is followed, within seconds, by a human asking 'which one?' — and a panel that cannot answer sends the engineer to the logs at 3am. Designing the diagnosis INTO the panel (each condition logged beside the join's value) is the difference between an alert that ends an incident and one that starts a hunt. The join passes; the checks name the path: both acts are the spec.

**C3.** The story: Wednesday begins with a dead card machine and the expectation of refusals — and the till card answers with the market's other mood: 'CASH OR CARD — we will take one of them.' The four-case walk prices the mood: three permissions in four cases, one refusal (the empty till — no method, no sale). The rescue pattern carries the week: Wednesday's cash, the Tuesday market day, the afternoon slot that saves the delivery. And the Saturday market day settles the question Chapter 1 left standing: both-true is TRUE — both is allowed, and the shop opens late exactly once. The thesis, argued: AND and OR are the two moods every rule ever written has chosen between — the door with two locks (width 1: everything must hold together) and the door with two handles (width 3: any path is enough). The payment system, the launch checklist, the border, the till: each is a mood, chosen. Strictness buys meaning (a yes from an AND-gate is worth more because it cost more); generosity buys reach (an OR-gate fails only when everything fails). Neither mood is better — each is a purchase, and the craft is matching the purchase to the promise: locks where things must hold together, handles where one path is enough. The two moods, priced together: they agree at the top (everything works: both say TRUE) and the bottom (nothing works: both say FALSE) — all the drama is the middle two, where one side holds and one fails. That is where rules are written, tested and debugged; the belt's first pair covers exactly those two cases with opposite answers, and every compound the course will ever build (Chapter 5) is these two answers, stacked. The fork, and the next door: speech's 'or' sometimes means pick-one — 'tea or coffee?' forbids both — and that meaning is NOT the logician's OR. It is a different operation, already flagged on the belt's fourth light: XOR, the either-or that breaks the both-true line. Chapter 4 takes it down and walks its cases; until then, the honest table stands: at both-true, OR says TRUE — both is allowed — and the market's generous door stays open.
