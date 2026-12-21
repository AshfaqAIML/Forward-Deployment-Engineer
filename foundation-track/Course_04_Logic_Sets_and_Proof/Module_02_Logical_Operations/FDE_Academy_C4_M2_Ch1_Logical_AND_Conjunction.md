# Logical AND (Conjunction)

> **Logic, Sets and Proof**
> **Module 2 — Logical Operations**
> Module 2 — Logical Operations · Chapter 1 of 6
> Learner: absolute beginner — very easy English throughout
> Builds on: Module 1's named, valued statements — the arithmetic begins
> Date: 7 December 2026 · Version 1.0 · Content authoring phase

## Learning objectives

By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.

- Say what a CONJUNCTION is: the join of two statements that is TRUE only when both are true — p AND q.
- Write the join in all three notations: AND in speech, p ∧ q on paper, p && q in code.
- Run the FOUR-CASE WALK for AND: T,T → T · T,F → F · F,T → F · F,F → F — by hand, every case.
- State the ONE-FALSE RULE: one false input is fatal; AND rescues nothing.
- Read the GUARD PATTERN in a working rule: the conditions at the gate, the action behind them.
- Trace StallLine's opening rule (crate AND till) through all four cases, not just the happy one.
- Explain why AND NARROWS: a conjunction is harder to satisfy than either of its parts — the honest width.
- Write an AND condition from a spoken promise without smuggling an OR into it.
- Read a compound card at the stall ('while stocks last AND open') and say what it demands.
- Check an AND condition with the two questions: is p true? is q true? — then the one-false test.
- Point at the bridge to Chapter 2: OR, the join that accepts — and say the one case where the two joins disagree.

## Introduction

Module 1 named the material: statements, truth values, propositions, the week's atlas — the language is complete. This module starts the ARITHMETIC. Dee unlocks the next room of StallLine, the operations console, and it carries five tools on a belt: AND, OR, NOT, XOR, and the combine. Chapter 1 takes the first tool off the belt: AND — the join that demands BOTH. The opening rule Ben has traced since Chapter 1 of the course ('if the morning crate has arrived AND the till is open, orders are accepted') stops being a sentence he reads and becomes a computation he runs.

## Starting from something familiar

Tuesday morning, and Dee is back at the counter with the laptop open. 'Module 1 gave the app its language,' she says. 'Watch what it does with it.' She taps the screen and a new panel slides up — the operations console — with five greyed-out tools on a belt: AND · OR · NOT · XOR · COMBINE. The first one lights up. 'You have been running this one since the day you opened the stall,' Dee says. 'Every time you refuse to sell because the card machine is down, you are computing an AND.' Ben laughs — he has been doing Boolean algebra over the buns for a season and nobody told him.

The demo is the morning he already knows, computed by a machine. The dashboard shows the two conditions as rows: the morning crate has arrived — TRUE. The till is open — TRUE. Dee presses the button and the console prints the join: crate AND till → TRUE, so orders are accepted. Then she rewinds Monday pre-dawn: crate — FALSE. The console prints: crate AND till → FALSE. Orders refused, whatever the till said. 'The till being open could not save it,' Ben says slowly. 'Right,' says Dee. 'AND is the strictest tool on the belt. One false is fatal — no rescue.' That sentence is the whole chapter, and the rest of it is practice.

And the practice matters, because the market is full of ANDs that never announce themselves. 'While stocks last AND open' is on the price card — a two-condition promise. The delivery window 'between nine AND eleven, if the shop AND the road are open' stacks three ANDs in one breath. Even the queue rule is an AND: 'if the queue is longer than five AND the awning is up, call the runner.' Ben sees it at last: the stall has been computing conjunctions since before the app arrived — Module 1 gave the sentences names; Module 2 teaches the joins between them, and the first join is the strict one.

*We begin where the console begins: with the join that demands both.*

## Lesson 1 — The join that demands both: AND, the both-rule

This lesson takes the first tool off the belt. The CONJUNCTION is defined — the join of two statements that is TRUE only when both are true — its symbols are introduced (AND in speech, ∧ on paper, && in code), and the four-case walk is run by hand: AND computes, and its answer is strict.

**Terms of this lesson**

**The conjunction — p AND q, the both-rule** — A CONJUNCTION joins two statements with AND and makes a new statement that is TRUE exactly when both joined statements are true. Using Module 1's canon: p = 'the morning crate has arrived', q = 'the till is open' — so p AND q says 'the crate has arrived and the till is open', and it is true only on a morning that has both. The join is honest about its demand: it does not mean 'at least one' (that is OR's job, next chapter) and it does not mean 'sort of both' — there is no sort-of. It means BOTH, and both is checkable: look at the doorstep, look at the counter, two answers, one join.

- *Why it matters*: Because the conjunction is the first OPERATION of the course's algebra — the move that takes two truth values and produces a new one by a fixed rule. Module 1 built the material (statements, named p and q, valued TRUE and FALSE); without an operation the material just sits there. AND is where computing begins, and it begins with the demand the market already lives by: every real promise with two parts ('card AND signature', 'shop AND road') is a conjunction wearing work clothes.
- *Where you meet it*: Every rule with two or more conditions; every form that must pass all its checks; every filter that keeps only what matches everything.
- *How it works*: Build the join from the canon and read it as one statement: p AND q = 'the crate has arrived and the till is open'. Then value it on a described morning: crate in (T), till open (T) → p AND q is TRUE. Another morning: crate in (T), till shut (F) → p AND q is FALSE — the join is one statement with one truth value, taken from two checks.
- *Connects to*: Module 1's propositions (the joined material); the four-case walk (next concept: the join computed); the guard pattern (Lesson 2: AND at work); OR, NOT and XOR (the belt's other tools).

**The symbols — AND in speech, ∧ on paper, && in code** — One join, three costumes. In SPEECH and in this book's running text: AND — 'p AND q', plain and readable. On PAPER and the whiteboard, the mathematician's symbol: p ∧ q (a little caret, wedge pointing up; say 'and'). In CODE, most languages write the double ampersand: p && q (Python uses the word and). The three costumes say exactly the same thing, and the course reads all three without hesitation — the console uses AND, Dee's whiteboard uses ∧, and the app's source code uses &&. Nothing changes underneath: all three are TRUE only when both inputs are true.

- *Why it matters*: Because symbols are the algebra's compression, and the learner meets all three early so no costume ever looks foreign. Boole's algebra (1854) is the reason ∧ exists at all — logic became mathematics, and mathematics writes symbols; Shannon (1937) is the reason && exists — the algebra came down onto switches, and the languages inherited it. The beginner who can translate one sentence across all three costumes owns the idea instead of fearing the ink.
- *Where you meet it*: Textbooks and papers (∧); every programming language (&& / and); every spoken rule and written card (AND).
- *How it works*: Write the same join three times and read each aloud: speech — 'crate AND till'; paper — p ∧ q; code — crate && till. Then swap costumes mid-sentence without changing the meaning: 'open iff p ∧ q' on the whiteboard is 'open iff crate && till' in the code review. One rule, three inks.
- *Connects to*: Module 1's letter-names (p, q — the symbols' inputs); Boole and Shannon (the two costume-designers); the whole module's tables (Module 3, where ∧ heads the columns).

**The four-case walk — AND computes** — The module's method, and this chapter's engine: two statements make exactly four cases — (T,T), (T,F), (F,T), (F,F) — and an operation answers all four, in its own fixed voice. For AND the voice is strict: T,T → TRUE; T,F → FALSE; F,T → FALSE; F,F → FALSE. The walk is run by hand, case by case, each line written and checked, exactly the way Course 2 walked columns: no case skipped, no case guessed. The walk IS the computation — Module 3 will fold four walks into one formal truth table, so every line walked here is a line already earned there.

- *Why it matters*: Because 'computing' is the promise of the module, and the walk keeps the promise honestly at beginner speed. The four cases are exhaustive — there is no fifth case — so a walked operation is COMPLETE: nothing about AND is left to intuition or mood. The walk also builds the habit Module 3 depends on: when the table arrives, it will look like a folded walk, and the learner who walked the cases by hand will read the table as a summary, not as a stranger.
- *Where you meet it*: Every operation in this module (each chapter walks its own four cases); Module 3's truth tables (the walks, folded); every code review of a Boolean condition.
- *How it works*: Walk AND on the canon, all four lines written: p T, q T → T (the happy morning). p T, q F → F (crate in, till shut). p F, q T → F (no crate; the open till cannot save it). p F, q F → F (pre-dawn). Four lines, one voice, and the pattern named aloud: TRUE exactly once, at the top.
- *Connects to*: Course 2's column walks (the same discipline, new material); the one-false rule (next concept: the walk's reading); Module 3's tables (the walk, folded).

**The one-false rule — one false is fatal, no rescue** — Read the walk and the rule steps out: AND is TRUE in exactly one case (both true) and FALSE in the other three. So a single false input kills the join, and nothing else in the join can revive it — the true condition cannot rescue the false one, not on Monday pre-dawn, not ever. The rule in one line: ONE FALSE IS FATAL. This is AND's character — the strictest tool on the belt — and it is a feature, not a flaw: the whole point of a two-condition promise is that failing either condition fails the promise.

- *Why it matters*: Because beginners expect joins to negotiate ('but the till IS open, so surely...'), and the refusal to negotiate is the first real lesson of the algebra: an operation computes, it does not weigh. Naming the rule also arms the learner for the working world, where the rule is load-bearing: the payment clears only if the card is valid AND the balance is there; the launch happens only if the build passes AND the sign-off is in. No rescue is what makes the promise worth anything.
- *Where you meet it*: Every gate with multiple conditions (forms, launches, payments); the opening rule (crate AND till); every 'while X AND Y' promise on a card.
- *How it works*: Test the rule three times on the stall: (1) crate F, till T → orders refused — the open till rescued nothing. (2) Card down, cash in pocket — 'pay by card AND signature' fails on the card, whatever the signature would have said. (3) The queue passed five (T) but the awning is down (F) → 'queue AND awning' is FALSE — no runner. Three fatal falses, three refusals, one rule.
- *Connects to*: The four-case walk (the rule, read off it); the guard pattern (Lesson 2: the rule at the gate); OR (the join that rescues — the counterpoint, next chapter).

![Figure 2.1 — The join that demands both: the conjunction defined (p AND q — TRUE only when both are true), its three costumes (AND in speech · p ∧ q on paper · p && q in code), the four-case walk computed by hand (T,T → T · T,F → F · F,T → F · F,F → F), and the one-false rule read off the walk (one false is fatal, no rescue — the strictest tool on the belt).](../../../scripts/assets/lg_m2_ch1_fig1_both.png)

*Figure 2.1 — The join that demands both: the conjunction defined (p AND q — TRUE only when both are true), its three costumes (AND in speech · p ∧ q on paper · p && q in code), the four-case walk computed by hand (T,T → T · T,F → F · F,T → F · F,F → F), and the one-false rule read off the walk (one false is fatal, no rescue — the strictest tool on the belt).*

> **How to read this figure** — ["Reading the picture: the left panel is the definition — the both-rule stated plainly ('TRUE exactly when both are true'), with the canon join beneath it (p the crate, q the till) and the three costumes printed together (AND · ∧ · &&).", 'Read the centre panel as the walk: four lines, one per case, each written and checked — T,T → TRUE at the top; then T,F → FALSE, F,T → FALSE, F,F → FALSE — with the pattern named beneath: TRUE exactly once, at the top.', "Use the right panel as the rule: the one-false rule printed large ('one false is fatal — no rescue'), with the three stall cases beneath it (pre-dawn Monday; card down; awning down) and the character named: AND is the strictest tool on the belt."]

### Exercise — The join, the walk, the rule

Part one: build a conjunction from your own day (two statements you can check), and value it on two described moments. Part two: run the four-case walk for AND by hand, all four lines written. Part three: state the one-false rule, and give one case from your week where a true condition failed to rescue a false one.

> **Hint** — Part one: e.g., p = 'the kettle is on', q = 'the mug is clean' — morning one: kettle T, mug T → p AND q TRUE; morning two: kettle T, mug F → FALSE. Part two: T,T → T; T,F → F; F,T → F; F,F → F. Part three: one false is fatal — e.g., 'keys AND phone' before leaving: keys T, phone F → not ready to leave; the keys did not rescue the phone.

> **Worked solution** — ["The join (my day): p = 'the kettle is on' (check the light), q = 'the mug is clean' (look in it). Moment one: light on, mug washed → p T, q T → p AND q is TRUE — tea may proceed. Moment two: light on, mug dirty → p T, q F → p AND q is FALSE — the boiling kettle rescued nothing; the wash-up is the only fix.", 'The walk, all four lines: p T, q T → TRUE. p T, q F → FALSE. p F, q T → FALSE. p F, q F → FALSE. TRUE exactly once, at the top — and the four lines are exhaustive: there is no fifth case, nothing left to mood.', "The rule: one false is fatal, no rescue. My week's case: leaving the house needs 'keys AND phone' — keys in pocket (T), phone on the table (F) → not ready to leave. The true keys did not rescue the false phone; the only rescue is the world's (go back for the phone), never the join's. Strict, and honest."]

## Lesson 2 — AND at the stall: guards, gates, and the honest both

The tool is defined; this lesson takes it to work. The GUARD PATTERN is named (the conditions at the gate, the action behind them), the opening rule is traced through all four cases, the two-condition promises on the cards are read as joins — and AND's width is measured: a conjunction narrows, and the narrowing is the honesty.

**Terms of this lesson**

**The guard pattern — conditions at the gate** — A GUARD is the stack of conditions a rule stands in front of: 'if <conditions>, then <action>'. StallLine's opening rule is the home case: guard = 'the crate has arrived AND the till is open', action = 'orders are accepted'. The app's whole grammar is guards: 'if order AND payment, print receipt'; 'if stock AND open, show the card'. Reading a rule as a guard is the working-world skill: find the conditions, find the join, find the action — in that order — and the rule has no remaining mystery. The guard also says where to look when something fails: the guard, not the action, is where rules break.

- *Why it matters*: Because guards are how every app, form and procedure on earth writes its rules, and Module 2 is where the learner starts reading them fluently. Naming the pattern separates the three jobs a rule does (test the conditions, join them, fire the action) so each can be checked alone — the debugging habit of the whole profession: a broken rule is a broken guard or a broken action, and the guard breaks far more often.
- *Where you meet it*: Every if-statement in every program; every form's validation ('name AND email AND consent'); the market's own rules on the cards and the slate.
- *How it works*: Parse three guards from the stall, parts labelled: 'if crate AND till, accept orders' — conditions: crate, till; join: AND; action: accept. 'if stock AND open, show the card' — conditions: stock, open; action: show. 'if queue AND awning, call the runner' — conditions: queue, awning; action: call. Three guards, three actions, one join.
- *Connects to*: The conjunction (the guard's join); the opening rule (next concept: the home case traced); the one-false rule (the guard's refusal); Module 4's conditionals (the if...then, formalised).

**The opening rule — crate AND till, all four cases** — The chapter's home case, traced completely for once — not just the happy morning. The rule: 'if p AND q, orders are accepted', with p the crate, q the till. Case one (T,T): Monday nine o'clock — join TRUE, orders accepted. Case two (T,F): crate in, till shut — join FALSE, orders refused; the crate's truth bought nothing. Case three (F,T): pre-dawn — join FALSE; the open till (a leftover from yesterday) bought nothing either. Case four (F,F): the dead morning — join FALSE. One TRUE line in four, and the other three are refusals. That is the whole rule, and it fits in one breath because AND only ever has one true line.

- *Why it matters*: Because beginners trace only the happy path and meet the other three as surprises in production. Walking all four cases of a real rule, once, in public, is the habit that later saves the learner in code review and in incident review ('we tested it when everything was up; nobody asked what happens when the crate is late'). It also shows the economy of the strict join: four cases, one permission — the rule is a narrow gate by design.
- *Where you meet it*: Every rule with two conditions; code review ('did we test the false paths?'); every acceptance checklist.
- *How it works*: Trace the rule aloud, all four lines, verdicts included: T,T → accept (Monday 9am). T,F → refuse (crate in, till shut). F,T → refuse (no crate; yesterday's open till fooled nobody). F,F → refuse (pre-dawn). Then the summary sentence: 'one permission in four cases — the gate is narrow by design.'
- *Connects to*: The four-case walk (the rule, run on it); the one-false rule (cases two and three are its proof); the guard pattern (the rule's frame).

**The two-condition promises — cards and windows** — The market's ANDs that never say the word. The price card: 'while stocks last AND open for business' — a promise whose guard has two conditions, and the card fails if either fails (sold out: the promise ends, however open the shop is; closed: the promise ends, however full the shelf). The delivery window: 'between nine and eleven, if the shop AND the road are open' — three conditions stacked with ANDs (time in window, shop open, road open). Reading such promises is reading conjunctions in work clothes: strip the manners off the sentence and a guard with two or three conditions is left standing.

- *Why it matters*: Because the working world writes its rules in polite prose, and the learner's job (the FDE's job, daily) is to convert prose into joins so the rule can be checked, tested and automated. The card also teaches the economics of the strict join: a two-condition promise is worth LESS than each single condition alone (it fails more often) — and that is why sellers write them carefully and buyers read them carefully. The narrowing is not a trick; it is arithmetic.
- *Where you meet it*: Every warranty, ticket, coupon and window ('valid Saturday AND Sunday'); every delivery and opening promise; every SLA with two clauses.
- *How it works*: Read two promises, guards stripped: 'while stocks last AND open' → guard: stock AND open; action: the offer stands. 'Between nine and eleven, if the shop AND the road are open' → guard: nine-to-eleven AND shop AND road; action: the van goes. Then value each on a bad day: sold out → the card's promise ends; road closed → the window's promise ends, whatever the clock said.
- *Connects to*: The guard pattern (the promise's frame); AND narrows (next concept: the width, measured); Module 5's sets (intersection, the same narrowing on collections).

**AND narrows — the honest width** — The chapter's measurement. A join has a WIDTH: how many of the four cases it lets through. AND lets through exactly one (T,T) — narrower than either of its inputs alone, each of which is true in two cases. So adding a condition with AND always NARROWS the rule: 'crate' is true two mornings in four; 'crate AND till' is true one morning in four; 'crate AND till AND queue' would be true in at most one. The promise gets harder to satisfy with every condition — that is what adding an AND means, and it is why the strict join is the shape of every gate that means to be hard.

- *Why it matters*: Because width is the join's economics, and the learner who measures it stops being surprised by refusals. The measurement also previews the whole belt: OR will be shown to widen (three cases through — next chapter), NOT flips width into its complement (Module 1 called it the referee). And in Module 5 the same idea returns on collections: intersection narrows exactly the way AND narrows. Width is a thread through the course, cut here.
- *Where you meet it*: Every multi-condition rule (forms, launches, payments); filter design (more ANDs, fewer results); Module 5's intersection (the same narrowing, on sets).
- *How it works*: Measure three widths on the canon, mornings counted: 'crate' alone — true in 2 of 4 cases. 'crate AND till' — true in 1 of 4. 'crate AND till AND queue-longer-than-five' — at most 1 of 4, and on Tuesday 9am (all three true) exactly 1. The sentence: 'every AND takes a case away; the gate gets narrower; that is the arithmetic of adding a condition.'
- *Connects to*: The four-case walk (width read off the walk); OR (the widening counterpoint, next chapter); Module 5's intersection (the narrowing, on collections).

![Figure 2.2 — AND at the stall: the guard pattern named (conditions → join → action) on three market rules; the opening rule traced through all four cases (one permission, three refusals); the two-condition promises stripped of manners ('while stocks last AND open' — the card; 'nine AND eleven, shop AND road' — the window); and the width measured — AND narrows: every condition takes a case away.](../../../scripts/assets/lg_m2_ch1_fig2_guards.png)

*Figure 2.2 — AND at the stall: the guard pattern named (conditions → join → action) on three market rules; the opening rule traced through all four cases (one permission, three refusals); the two-condition promises stripped of manners ('while stocks last AND open' — the card; 'nine AND eleven, shop AND road' — the window); and the width measured — AND narrows: every condition takes a case away.*

> **How to read this figure** — ['Reading the picture: the left panel is the guard — the frame drawn once (CONDITIONS → JOIN → ACTION) and three stall rules parsed into it, the opening rule at the top.', "Read the centre panel as the trace: the opening rule's four lines written as a column (T,T → accept; T,F, F,T, F,F → refuse), with the summary printed beneath: one permission in four cases — the gate is narrow by design.", "Use the right panel as the width: a little scale — 'crate' alone true in 2 of 4; 'crate AND till' true in 1 of 4; 'crate AND till AND queue' at most 1 — and the sentence: every AND takes a case away. The promises (card, window) sit beneath as worked specimens."]

### Exercise — Guards, promises, widths

Part one: parse one guard from your own world (conditions, join, action — labelled). Part two: strip one polite promise to its guard and value it on a bad day. Part three: measure a width — take a rule with one condition, add a second with AND, and say in how many of the four cases each version is true.

> **Hint** — Part one: e.g., 'if the kettle is on AND the mug is clean, tea is possible'. Part two: e.g., a shop's 'open late on Thursdays during term time' → guard: Thursday AND term-time; bad day: a holiday Thursday (term-time false) → closed late, however Thursday it is. Part three: p alone: true in 2 of 4; p AND q: true in 1 of 4 (the narrowing is the answer).

> **Worked solution** — ["The guard (my world): 'if the kettle is on AND the mug is clean, tea is possible' — conditions: kettle (the light), mug (look in it); join: AND; action: tea may proceed. One frame, three jobs, each checkable alone.", "The promise stripped: 'open late on Thursdays during term time' → guard: Thursday AND term-time. The bad day: a holiday Thursday — Thursday TRUE, term-time FALSE → the guard is FALSE, the shop shuts on time; the true Thursday rescued nothing. Polite prose outside, conjunction inside.", 'The width: with one condition (p), the rule is true in 2 of 4 cases (p T whatever q says). With two (p AND q), true in 1 of 4 — exactly the T,T case. The measurement: adding the AND removed one true case and left the refusals standing. Every condition narrows; that is the arithmetic, and the reason three-condition forms are so hard to pass.']

## Lesson 3 — The craft: writing, reading, checking AND conditions

The tool is defined and seen at work; this lesson makes it yours. Writing an AND that says what it means (no smuggled OR), reading one at speed (the two questions), checking one with the one-false test — and the bridge to Chapter 2, where the join stops demanding and starts accepting.

**Terms of this lesson**

**Writing an AND — the honest both** — The writing discipline: when a promise means BOTH, write the AND and let it be strict. The recipe: (1) say the sentence in speech with 'and' where you mean both; (2) list the conditions as checkable statements; (3) join them with AND; (4) read the draft back and ask 'does one false fail this?' — if yes, the AND is honest. The trap it avoids: smuggling an OR into a both ('cash or card accepted' written where the rule needed 'card AND signature') — the draft-back step catches it, because a smuggled OR fails the one-false question in the wrong direction.

- *Why it matters*: Because writing conditions is where beginners lose the most truth: the spoken sentence sounds right ('take the order if the stock and the till are ready'), the written join comes out wrong, and nobody checks until production refuses someone or lets someone through. The recipe is four steps and under a minute, and it is the same recipe the FDE runs when converting a customer's prose into a feature flag — the job's daily conversion.
- *Where you meet it*: Every rule written from prose (the FDE's bread); feature flags; form validation; the learner's own notebook rules.
- *How it works*: Convert one spoken promise with the recipe: 'send the order if the payment cleared and the address is confirmed' → conditions: payment cleared (check the ledger), address confirmed (check the email); join: AND; draft-back: one false fails it (payment cleared, address missing → do not send). Honest both, written and tested in one minute.
- *Connects to*: The guard pattern (the written form's frame); the one-false rule (the draft-back test); Module 4's conditionals (the written rule, formalised).

**Reading an AND — the two questions** — The reading discipline, for ANDs other people wrote (apps, contracts, cards): ask the TWO QUESTIONS — is p true? is q true? — and the join's value follows without any further thought: both yes → TRUE; anything else → FALSE. No rereading, no weighing, no 'surely': two checks and a rule. The speed matters in the working world, where the learner will read dozens of guards a day; the two questions turn each guard into a ten-second read instead of a paragraph of anxious interpretation.

- *Why it matters*: Because the AND's whole character is that it has no interpretation: once the demand is BOTH, the value is mechanical. The two questions also carry the debugging instinct: when a join is FALSE, one of the two questions answered no — and THAT is the lead to follow (which condition failed?), not the mood of the sentence. Reading by questions is reading like a machine, which is the point of a machine's language.
- *Where you meet it*: Every guard read in code review; every contract clause with two conditions; every dashboard the learner will ever interpret.
- *How it works*: Read three guards with the questions, timed: 'card AND signature' (card valid? T. signature present? F → join FALSE — the lead: the signature). 'queue AND awning' (queue passed five? T. awning up? F → FALSE — the lead: the awning). 'stock AND open' (stock? F → FALSE — first question already failed; the second need not be asked). Three guards, ten seconds each.
- *Connects to*: The one-false rule (the reading's engine); the guard pattern (what the questions are asked OF); checking (next concept: the one-false test, run after the reading).

**Checking an AND — the one-false test** — The checking discipline, for the learner's own conditions: take the join to the four cases on purpose and confirm the refusals are where they should be. The test: (1) walk the four cases; (2) confirm exactly one TRUE (the both-true case); (3) try to break it — invent a case where you WISH it were true (crate late but till open, everything else perfect) and watch the join refuse; (4) if the refusal is wrong, the rule is wrong — change the rule, never the arithmetic. Step 3 is the honest step: the wish is where rule-bugs hide.

- *Why it matters*: Because an unchecked condition is a rumour, and the one-false test is the cheapest complete check in the course: four cases, one minute. The test also trains the separation the profession lives by: the join's arithmetic is fixed (AND refuses) and the RULE is the designer's choice (maybe the crate should not be required) — checking separates the two so the right one gets changed. Debugging is this habit at speed.
- *Where you meet it*: Every rule the learner writes; code review; the incident review ('the guard worked as written — the writing was wrong').
- *How it works*: Check 'queue AND awning → call the runner' with the test: walk the four cases (one TRUE); then the wish-case — queue passed five (T), awning down (F), rain coming: the join refuses, the runner is not called. Is the refusal right? That is a RULE question, taken to Amara — the arithmetic answered itself in one minute.
- *Connects to*: The four-case walk (the test's steps); the two questions (the reading, before the checking); the bridge (next concept: the door to OR).

**The bridge to OR — when one is enough** — The chapter's door, opened at the end as the course always does. AND demands both; the market also runs the other promise: AT LEAST ONE — 'cash or card', 'weekend or market day', 'call if the queue passes five OR the phone rings'. That join is OR, the second tool on the belt, and it differs from AND in exactly two of the four cases: at (T,F) and (F,T) — where AND refuses — OR will accept. And in the fourth case (F,F) both refuse. Only the both-true case stays shared ground for now; Chapter 2 walks all four of OR's cases and finds its own character: the generous join.

- *Why it matters*: Because the course's belt is taught as one family, and each tool is introduced by the one before it: the learner leaves Chapter 1 already knowing where to look (the two cases where the joins disagree) and carrying a question (what does OR do at both-true?). The bridge also models the working habit of comparison: new operations are learned by diffing them against known ones, not from scratch — AND is now the known one.
- *Where you meet it*: Every rule that accepts alternatives; the next chapter (its whole subject); the belt (half unlit, one tool to go before the combine).
- *How it works*: Set up the bridge with one sentence from the stall: 'cash or card' — and ask the two questions: card down (F), cash in pocket (T) → does the sale go? AND says no; the market says yes. The join that says yes is OR — the two cases of disagreement named (T,F and F,T), and the question left standing: what happens at T,T? Chapter 2 answers it.
- *Connects to*: The four-case walk (the comparison's grid); AND's strictness (the character OR will not share); Chapter 2 (the generous join, next door).

![Figure 2.3 — The craft: writing an AND with the four-step recipe (say it with 'and' · list the conditions · join · read back with the one-false question); reading with the two questions (is p true? is q true? — ten seconds a guard); checking with the one-false test (walk the four cases, then try the wish-case — the arithmetic answers, the rule is the designer's); and the bridge to OR — the two cases where the strict join will start accepting (T,F and F,T), with the question left standing: what happens at both-true?](../../../scripts/assets/lg_m2_ch1_fig3_craft.png)

*Figure 2.3 — The craft: writing an AND with the four-step recipe (say it with 'and' · list the conditions · join · read back with the one-false question); reading with the two questions (is p true? is q true? — ten seconds a guard); checking with the one-false test (walk the four cases, then try the wish-case — the arithmetic answers, the rule is the designer's); and the bridge to OR — the two cases where the strict join will start accepting (T,F and F,T), with the question left standing: what happens at both-true?*

> **How to read this figure** — ["Reading the picture: the left panel is the writing — the four-step recipe as a card (SAY · LIST · JOIN · READ BACK), with the conversion specimen beneath ('payment cleared AND address confirmed → send') and the smuggled-OR trap crossed out.", 'Read the centre panel as the reading and checking: the two questions printed as a pair of boxes (p? q?), three guards read in ten seconds each; and beneath, the one-false test with the wish-case flagged (queue T, awning F, rain coming — the join refuses; the RULE question goes to the owner, the arithmetic to nobody).', "Use the right panel as the bridge: the four cases drawn as a strip, AND's answers inked (T, F, F, F), OR's two disagreements highlighted at (T,F) and (F,T), and the both-true case marked with a question mark — Chapter 2's whole subject, left standing at the door."]

### Exercise — Write, read, check, bridge

Part one: write one AND condition from your own world with the four-step recipe, and read the draft back with the one-false question. Part two: read three guards you meet this week with the two questions, and name the failed condition where a join is FALSE. Part three: set up the bridge — find one rule that should accept alternatives, and say in which two cases it disagrees with AND.

> **Hint** — Part one: e.g., 'send the email if the draft is saved AND the attachment is in'. Part two: any form, app or card — e.g., 'card AND signature': the failed condition is whichever question answered no. Part three: e.g., 'cash or card' — disagrees with AND at (T,F) and (F,T); the both-true case is Chapter 2's question.

> **Worked solution** — ["The writing (recipe run): SAY — 'send it if the draft is saved and the attachment is in'; LIST — draft saved (check the folder), attachment in (check the paperclip); JOIN — draft AND attachment; READ BACK — one false fails it (draft saved, attachment missing → do not send; the saved draft rescued nothing). Honest both, one minute.", "The reading (two questions, this week): 'card AND signature' at a shop counter — card valid T, signature F → join FALSE, the lead: the signature. 'name AND email AND consent' on a form — email filled, consent unticked → FALSE, the lead: the consent box. 'stock AND open' on a shop's site — stock T, open F → FALSE, the lead: the hours. Each guard, ten seconds; each FALSE, one named lead.", "The bridge: the rule 'cash or card' (payment) should accept alternatives — at (T,F) (card down, cash ready) AND refuses but the sale should go; at (F,T) the mirror. The two disagreement cases named; and the both-true case (both work) is the question left standing for Chapter 2 — where OR's character is settled, case by case."]

## Terminology

Every new word from this chapter, in one place, defined in easy English. The load-bearing words are small — conjunction, guard, the four-case walk, the one-false rule — and they carry the whole module: every later chapter reuses them for its own operation.

| Term | Meaning |
| --- | --- |
| Conjunction | The join of two statements that is TRUE only when both are true: p AND q (paper: p ∧ q; code: p && q). The chapter's operation. |
| The both-rule | The conjunction's demand in one line: BOTH must hold — never 'at least one', never 'sort of both'. |
| Four-case walk | The module's method: two statements make four cases — (T,T), (T,F), (F,T), (F,F) — and the operation answers all four, by hand, case by case. |
| One-false rule | AND's character read off the walk: one false input is fatal; the true condition rescues nothing. No negotiation. |
| Guard pattern | A rule's shape: if <conditions joined>, then <action>. The conditions at the gate; the action behind them. |
| Guard | The conditions-stack a rule stands in front of — where rules break when they break. |
| The opening rule | The home case: 'if the crate has arrived AND the till is open, orders are accepted' — StallLine's first rule, traced through all four cases. |
| Two-condition promise | A polite sentence whose guard holds two conditions joined by AND — 'while stocks last AND open'. |
| Width (of a join) | How many of the four cases the join lets through. AND's width is one case: the narrowest on the belt. |
| AND narrows | Adding a condition with AND always removes cases: the rule becomes harder to satisfy, never easier. |
| Costume | One idea in its three inks: AND in speech, ∧ on paper, && in code — same join, different clothes. |
| Wedge (∧) | The mathematician's AND — Boole's algebra made symbol; say 'and'. |
| Happy path | The case everyone tests (everything true); the other three cases are where production surprises live. |
| False path | A case with at least one false input — the refusals. Traced in this chapter as first-class citizens. |
| Narrow gate | The design result of the strict join: one permission in four cases — the shape of every rule that means to be hard. |
| The belt | The operations console's five tools: AND · OR · NOT · XOR · COMBINE — one chapter each, then the diploma. |

## Worked examples

The worked examples run the chapter's arithmetic: the opening rule computed case by case on a real morning; a two-condition promise tested against a queue that wobbles; and AND's width measured against the joins beside it — the chapter's capstone.

### Worked example 1 — The opening rule, computed case by case

StallLine's rule: 'if the morning crate has arrived AND the till is open, orders are accepted.' Four described mornings are on the slate: Monday 9am (crate in, till open); Monday 7am (no crate, till open from yesterday); Tuesday 9am (crate in, till shut for the count); Tuesday 7am (no crate, till shut). Compute the join and the verdict for each.

1. Monday 9am: the two questions — crate? TRUE (the doorstep). till? TRUE (the counter). Both true → the join is TRUE → orders accepted. The happy path, earned.
2. Monday 7am: crate? FALSE (doorstep empty). till? TRUE (yesterday's key). One false is fatal → the join is FALSE → orders refused — and the open till rescued nothing: the lead to follow is the crate.
3. Tuesday 9am: crate? TRUE. till? FALSE (the count). Join FALSE → refused; the lead is the till. Tuesday 7am: both FALSE → refused. Two happy cases in the book, two refusals beside them — all four, one rule.
4. The verdict: one permission in four cases. The gate is narrow by design, the arithmetic never weighed, and each refusal came with a named lead (which condition failed) — the trace, not the mood.

### Worked example 2 — The two-condition promise, tested against a wobble

The price card: 'while stocks last AND open for business'. On Saturday the stock wobbles (the tray empties at 11) and the shop stays open till 2. At 10:30, 11:15 and 1pm, what is the card worth, and why?

1. Strip the guard: conditions — stocks last (check the tray), open (check the hours); join: AND; action: the offer stands.
2. 10:30 — stocks TRUE (tray half full), open TRUE → join TRUE → the offer stands, the card is honest.
3. 11:15 — stocks FALSE (the tray is empty), open TRUE → one false is fatal → join FALSE → the card's promise ended at 11, however open the shop remains. 1pm — same: FALSE; the open door rescued nothing.
4. The verdict: a two-condition promise fails more often than either condition alone — the narrowing, lived. The fix for the card is the world's (bake more), never the join's: change the rule if the rule is wrong; never the arithmetic.

### Worked example 3 — AND's width, measured (the chapter's capstone)

Three guards from the stall, widths to be measured on the four-case walk: A = 'crate'; B = 'crate AND till'; C = 'crate AND till AND queue longer than five'. In how many of the four cases is each true? What is the pattern, and what is it worth?

1. A (crate alone): true at (T,T) and (T,F) — 2 of 4. Whatever the till says, the crate needs only itself.
2. B (crate AND till): true only at (T,T) — 1 of 4. Adding the till removed one true case: 2 → 1.
3. C (three conditions): true only at (T,T) — at most 1 of 4, and only if all three hold together; on the described Tuesday 9am (crate T, till T, queue T at eight) exactly 1.
4. The verdict: every AND takes a case away — 2, 1, 1 — and the widths only narrow, never widen. That is the arithmetic of adding a condition: the more the guard demands, the less often it says yes. Sellers, designers and form-writers are all spending this arithmetic every day; the learner now reads it off the walk.

## Visual learning

Three pictures carry the chapter, and they are the both-rule, the stall's guards, and the craft. The first defines the conjunction and runs the four-case walk. The second takes AND to work: guards parsed, the opening rule traced, promises stripped, width measured. The third is the craft itself — writing, reading, checking — and the bridge to OR.

- **Figure 2.1** (Lesson 1): The conjunction defined (p AND q — TRUE exactly when both); the three costumes (AND · ∧ · &&); the four-case walk (T,T → T · T,F → F · F,T → F · F,F → F); the one-false rule (one false is fatal — no rescue).
- **Figure 2.2** (Lesson 2): The guard pattern (conditions → join → action) on three market rules; the opening rule traced through all four cases (one permission, three refusals); the promises stripped ('while stocks last AND open'; the delivery window); the width measured — AND narrows.
- **Figure 2.3** (Lesson 3): The craft: writing (the four-step recipe, the smuggled-OR trap crossed); reading (the two questions, ten seconds a guard); checking (the one-false test, the wish-case); the bridge to OR — the two disagreement cases (T,F and F,T), both-true left standing as a question.

## Practical application

- Find three two-condition rules in your own week (forms, apps, cards) and parse each into the guard pattern: conditions, join, action.
- Run the two questions on every guard you meet today — is p true? is q true? — and name the failed condition wherever you find a refusal.
- Take one spoken promise that means BOTH and write it as an AND with the four-step recipe; read the draft back with the one-false question.
- Measure one width: take a rule with one condition, add a second with AND, and count the true cases before and after (2 of 4 → 1 of 4).
- Set up the bridge: find one rule that should accept alternatives ('or', not 'and'), and mark the two cases where it disagrees with AND.

## Common mistakes

| Mistake | Why it happens | The fix |
| --- | --- | --- |
| The smuggled OR: a rule that needs BOTH is written with alternatives — 'payment or address confirmed' instead of 'payment AND address'. | The spoken sentence runs the two conditions together and the ear hears one heap ('payment-address-confirmed'); the alternative join then lets orders through with a missing address. AND's whole value is the refusal; an OR in its place quietly deletes the refusals. | The draft-back step of the recipe: after writing, ask 'does one false fail this?' — payment cleared, address missing should FAIL. If the written rule lets it pass, the wrong join is in the line. Fix the join, not the sentence: both-means-both gets AND, always. |
| The rescue hoped for: 'the till is open, so surely orders can flow' when the crate has not come. | Beginners expect joins to weigh and negotiate — the open till FEELS like most of the rule, so the refusal feels unfair. But AND computes: one false is fatal, and the feeling is not an input. The hope wastes the morning better spent on the failed condition. | The one-false rule, said aloud, then the lead: which condition failed? The crate. The fix is the world's (order the crate, ring the supplier) — never the join's. 'The value is the world's; the fix is yours' — Module 1's sentence, now run on joins. |
| The happy path only: the rule tested when everything is up, the three false cases never traced. | The happy morning is the easy demo and everyone stops there; the refusals are met for the first time in production, as surprises, with customers standing in them. The four cases take one minute to walk and the habit of walking them is the difference between tested and trusted. | The one-false test as the definition of 'done': a condition is not checked until all four cases are walked AND the wish-case is tried (the case you wish were true — that is where rule-bugs hide). Write the refusals into the notebook beside the permission. |
| The width ignored: conditions piled on ('crate AND till AND queue AND weather AND staff') and the rule stops ever firing, and nobody knows why. | Every AND removes cases — 2 of 4, then 1, then at most 1 — so a many-condition guard is arithmetically almost always FALSE. The pile-up feels like thoroughness, but it is spending width without counting, and the rule dies of honesty. | Measure before piling: after each added condition, ask 'in how many cases does this still fire?' If the answer is 'almost never', the rule is over-guarded — drop a condition, or route it to a different rule. The narrowness is a cost, not a virtue. |
| The rule debugged by mood: the join refused, the sentence is reread for a softer meaning ('maybe AND means mostly both here'). | The instinct from prose reading — reread until the sentence agrees with you — is exactly wrong in algebra: AND has one meaning, and rereading for another is how bugs become philosophy. The arithmetic answered; only the rule is negotiable. | Separate the two questions on paper: 'what did the join compute?' (fixed — FALSE, at these inputs) and 'is this the right rule?' (the owner's call). Change the rule if it is wrong; never the meaning of AND. The separation is the whole craft of debugging conditions. |
| The bridge missed: AND treated as the whole story, and 'cash or card' read as a sloppier AND. | The belt has five tools, and the market's rules are written with all of them; a learner who only owns AND will hear 'or' as a mistake and 'correct' generous rules into strict ones — refusing sales that should go through. The chapter ends at the bridge precisely to prevent this. | End every AND session at the door: find the alternative-rule ('cash or card', 'weekend or market day'), mark the two disagreement cases (T,F and F,T), and say the standing question aloud: 'what does OR do at both-true?' Chapter 2 exists to answer it — and the belt stays lit. |

## Guided practice

### Activity 1 — The four-case walk, by hand (10 minutes)

Take two statements from your own day (each checkable) and run AND's four-case walk completely: four lines, both inputs and the answer on each line, written. Then read the pattern aloud — in how many cases is the join true? The activity is done when all four lines are written and the pattern is named.

### Activity 2 — The guard hunt (10 minutes)

Hunt three guards in your own world today — forms, apps, tickets, cards — and parse each into the guard pattern: the conditions (listed, each checkable), the join, and the action. Then run the two questions on each guard you meet for the rest of the day, and name the failed condition wherever you find a refusal. The activity is done when three guards are parsed and at least one refusal has a named lead.

### Activity 3 — The wish-case audit (15 minutes, the chapter's artifact)

Choose one AND rule you live by (a form, a checklist, a promise) and run the one-false test on it: walk the four cases, then invent the wish-case — the situation where you wish the rule said yes but one condition is false — and watch it refuse. Then answer the honest question: is the refusal RIGHT (keep the rule) or WRONG (the rule, not the arithmetic, needs changing)? Write the verdict with its reason.

## Exercises

Nine questions, easy to hard — the both-rule, the walk, the craft — tested from defining to tracing to auditing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.

**B1.** B1. Define the conjunction in one sentence, and say in which of the four cases it is TRUE.

> **Hint** — The join of two statements, TRUE exactly when both are true — so it is true only at (T,T), the both-true case.

**B2.** B2. Write the join 'the crate has arrived and the till is open' in all three costumes.

> **Hint** — Speech: crate AND till. Paper: p ∧ q (the wedge). Code: crate && till. One join, three inks — same meaning underneath.

**B3.** B3. Run the four-case walk for AND: write all four lines with their answers, then state the one-false rule in your own words.

> **Hint** — T,T → T · T,F → F · F,T → F · F,F → F. The rule: one false input is fatal — the true condition rescues nothing, ever.

**I1.** I1. Compute StallLine's opening rule on: (a) crate T, till T; (b) crate T, till F; (c) crate F, till T — and name the lead to follow in each refusal.

> **Hint** — (a) join T → orders accepted. (b) join F → refused; lead: the till. (c) join F → refused; lead: the crate — the open till from yesterday rescued nothing.

**I2.** I2. The card reads 'while stocks last AND open for business'. At 10:30 the tray is half full and the shop is open; at 11:15 the tray is empty and the shop is open; at 1pm the tray is empty and the shop has shut. Value the card's promise at each time, with the reason.

> **Hint** — 10:30: stocks T, open T → promise stands. 11:15: stocks F → promise ended (the open door rescued nothing). 1pm: both F → ended. A two-condition promise fails more often than either condition alone — the narrowing, lived.

**I3.** I3. Convert this spoken promise into a written guard, using the four-step recipe: 'we send the order if the payment has cleared and the address is confirmed'. Then read the draft back with the one-false question and give one false case that must refuse.

> **Hint** — Conditions: payment cleared (check the ledger), address confirmed (check the email); join: AND; action: send. Draft-back: payment T, address F → must refuse (the cleared payment rescues nothing) — and it does, so the AND is honest.

**C1.** C1. The width audit: rule A is 'crate'; rule B is 'crate AND till'; rule C is 'crate AND till AND queue longer than five'. In how many of the four cases is each true? Explain the pattern and name one real-world rule that is over-guarded by it.

> **Hint** — A: 2 of 4 (true at T,T and T,F). B: 1 of 4 (T,T only). C: at most 1 of 4 — all three must hold. Every AND removes a case; the pattern is 2, 1, 1. Over-guarded example: any form asking for five ANDs that almost nobody can pass — or the runner rule with weather and staff added.

**C2.** C2. The rule repair. A market rule says 'orders are accepted if the crate has arrived AND the till is open', but on Monday the crate came late and Ben wants to accept pre-orders anyway. Separate the two questions precisely: what does the join compute at (crate F, till T), and what are Ben's honest options? Which one must he NOT choose, and why?

> **Hint** — The join computes FALSE — fixed, not negotiable. Options: (1) keep the rule and refuse (the strict gate, honest); (2) change the RULE — add a separate pre-order rule with its own guard (a design decision, owned and written). The forbidden option: quietly treating the AND as an OR or 'mostly both' — that corrupts the arithmetic every other rule computes with.

**C3.** C3. Essay: the strictest tool on the belt. Tell the chapter's story — the operations console, the both-rule, the four-case walk, the guards at the stall — and argue the thesis: that AND's refusal to negotiate is a feature the working world is built on. Use three real two-condition gates (payment, launch, travel) and close with the bridge: where OR will disagree, and the question left standing.

> **Hint** — The story: Module 1 named the material; the console lights the first tool; the walk computes AND's four answers (one permission, three refusals); the guards and promises show the strictness at work. The thesis: multi-condition promises are only worth anything because AND refuses to weigh — payments clear, launches go, planes fly on exactly this stubbornness. The bridge: 'cash or card' accepts where AND refuses, at (T,F) and (F,T); both-true is the open question — Chapter 2's door.

## Revision

- The conjunction: the join of two statements that is TRUE exactly when both are true — p AND q.
- Three costumes, one join: AND in speech, p ∧ q on paper, p && q in code.
- The four-case walk: T,T → T · T,F → F · F,T → F · F,F → F — run by hand, every case, no fifth case.
- The one-false rule: one false input is fatal; the true condition rescues nothing. AND computes; it does not weigh.
- The guard pattern: conditions (listed, checkable) → join → action. Where every rule is parsed, and where rules break.
- The opening rule traced through all four cases: one permission, three refusals — the gate is narrow by design.
- Two-condition promises are conjunctions in work clothes: 'while stocks last AND open' — strip the manners, find the guard.
- Width: how many of the four cases a join lets through. AND's width is one case — the narrowest on the belt.
- AND narrows: every added condition removes cases (2 of 4 → 1 of 4 → at most 1). The more the guard demands, the less often it says yes.
- Writing: the four-step recipe — say it with 'and', list the conditions, join them, read back with the one-false question.
- Reading: the two questions — is p true? is q true? — then the value follows mechanically. Ten seconds a guard.
- Checking: the one-false test — walk the four cases, then try the wish-case; the arithmetic answers, the rule is the designer's call.
- Debugging separates the questions: what did the join compute (fixed) vs is this the right rule (the owner's).
- The smuggled OR is the classic writing bug: both-means-both written as alternatives — the draft-back step catches it.
- The happy path is not testing: the three false cases are first-class citizens, walked every time.
- The bridge to OR: 'cash or card' accepts at (T,F) and (F,T) where AND refuses — and at both-true, the question stands.
- The belt: AND · OR · NOT · XOR · COMBINE — one tool down, four to go.

## Engineering connection

FDE work (Forward Deployed Engineering): converting a customer's prose into guards IS the job — 'we ship when quality approves and logistics is ready' becomes ship && quality_ok && logistics_ready, a feature flag the whole team can read and test. The four-step recipe is the discovery-meeting discipline: say it, list it, join it, read it back to the customer — the read-back catches the smuggled OR while it is still cheap. And the width audit is the scope negotiation: every extra AND on the launch checklist is a narrower gate, and the client deserves to see the arithmetic before they pay for it.

Programming: every if-statement with two conditions is this chapter. The language writes && (or 'and'), but the engineer reads a guard: conditions, join, action. The one-false rule is why unit tests matter most on the false paths — the cases nobody demos are the cases production lives in. And the two questions are the debugger's first move on any dead branch: which condition failed? A breakpoint per condition beats an hour of rereading.

Data work: filters are conjunctions with different clothes — 'orders last month AND paid AND not refunded' is three ANDs wearing SQL. Each condition removes rows (the width, measured in records instead of cases), and the narrowing pattern is the same: 2 of 4, then 1 of 4, then almost none. When a query returns suspiciously few rows, the AND-pile is the first suspect — the width audit, run on a WHERE clause.

AI: a guard-rail prompt is a compound of conditions — 'answer only if the document is in context AND the claim is supported' — and the model's compliance is read exactly like a join: both must hold. The one-false rule explains refusal behaviour that surprises beginners (document present, claim unsupported → refuse, politely) and the width explains why adding conditions to a prompt makes refusals more common. The belt's arithmetic is the eval sheet's grammar.

Your next step in this module: Chapter 2 — Logical OR (Disjunction). The join that accepts: at least one, the any-one rule, the rescue pattern — and the both-true case, the question this chapter left standing, settled case by case.

## Answer key

*Attempt every exercise before reading the answers — the attempt is the learning.*

**B1.** The conjunction is the join of two statements that is TRUE exactly when both are true — p AND q demands BOTH, never 'at least one' and never 'sort of both'. It is TRUE in exactly one of the four cases: the both-true case (T,T). The other three (T,F, F,T, F,F) are all refusals — one permission, three refusals, no fifth case.

**B2.** Speech (and this book's running text): 'the crate has arrived AND the till is open' — or short: crate AND till. Paper (the whiteboard, the textbooks): p ∧ q — the wedge, said 'and'. Code (most languages): crate && till (Python spells it 'and'). One join, three inks: same demand, same four answers, whichever costume it wears.

**B3.** The walk, all four lines: p T, q T → TRUE. p T, q F → FALSE. p F, q T → FALSE. p F, q F → FALSE. TRUE exactly once, at the top. The one-false rule, in my words: a single false input kills the join, and no true condition beside it can bring it back — AND does not weigh, it counts: both, or nothing.

**I1.** (a) Crate T, till T: both true → the join is TRUE → orders accepted — the happy path, earned by the world supplying both. (b) Crate T, till F: one false is fatal → the join is FALSE → orders refused; the lead to follow is the TILL (open it — the world's fix, not the join's). (c) Crate F, till T: the join is FALSE → refused; the lead is the CRATE — and the open till (yesterday's key, still in the lock) rescued nothing. Each refusal names its lead: that is a trace, not a mood.

**I2.** 10:30 — stocks last? TRUE (the tray is half full). Open? TRUE (the hours say so). Both true → the promise STANDS: the card is honest and the offer lives. 11:15 — stocks last? FALSE (the tray is empty). Open? TRUE. One false is fatal → the promise ENDED at 11, however open the shop remains — the open door rescued nothing; the fix is the world's (bake more), never the join's. 1pm — stocks FALSE, open FALSE → the promise is over twice over. The pattern: a two-condition promise fails more often than either condition alone — the narrowing, lived on a Saturday, priced into the card.

**I3.** The recipe, run: (1) SAY it with 'and' — 'send the order if the payment has cleared and the address is confirmed'. (2) LIST the conditions — payment cleared (check the ledger), address confirmed (check the email): two statements, each checkable. (3) JOIN — payment AND address. (4) READ BACK with the one-false question — 'does one false fail this?' The read-back: payment cleared (T), address missing (F) → does the rule refuse? The join computes FALSE → the order is NOT sent — yes, one false fails it, so the AND is honest: the cleared payment rescued nothing, exactly as intended. The false cases that must refuse: any case with a missing address (however paid) or an uncleared payment (however confirmed). Two conditions, three refusal cases, one permission — the guard is narrow because sending is meant to be hard.

**C1.** The audit: A ('crate' alone) is true at (T,T) and (T,F) — 2 of 4, because the crate ignores the till entirely. B ('crate AND till') is true only at (T,T) — 1 of 4: adding the till removed the (T,F) case. C (three conditions) is true only at (T,T), and only if the third condition also holds there — at most 1 of 4. The pattern: every AND removes a case — 2, 1, 1 — and the widths only narrow, never widen. Adding conditions is spending refusals: each one is a case the rule gives up. Over-guarded example: the runner rule grown to 'queue AND awning AND weather AND staff AND phone' — true in almost no real moment, so the runner is never called and the queue eats itself; or any sign-up form with six required fields that almost nobody completes. The width audit is the cure: count the cases, and cut the conditions the rule cannot afford.

**C2.** What the join computes at (crate F, till T): FALSE — fixed, mechanical, not negotiable. The open till is true, the crate is false, one false is fatal: the arithmetic has no 'but it's Monday' clause. This answer is the same in every language, every machine, every century — that is what makes it arithmetic. Ben's honest options: (1) KEEP the rule and refuse pre-orders until the crate lands — the strict gate stays honest, the morning waits; or (2) CHANGE the rule, in the open, with a design decision: add a separate pre-order guard of its own ('if the order is marked pre AND the customer is informed, queue it for the 11am batch') — a new rule with its own conditions, written, reviewed and owned. The forbidden option: quietly treating the AND as an OR or 'mostly both' for the morning — a rule that is strict on paper and generous in the hand. That corruption poisons every other rule computed on the same arithmetic: once AND negotiates, no guard on the stall means anything. The discipline in one line: the arithmetic is fixed; the RULE is the designer's; keep the two decisions in separate hands.

**C3.** The story: Module 1 named the material — statements, truth values, the propositions p and q — and Dee unlocks the operations console with five tools on a belt. The first lights up: AND, the join that demands both. The four-case walk computes its character — T,T → TRUE, and FALSE, FALSE, FALSE — one permission in four cases. The stall supplies the specimens: the opening rule (crate AND till) traced through all four cases; the price card's two-condition promise; the delivery window's stacked ANDs; the guards parsed wherever rules live. The thesis, argued: AND's refusal to negotiate is a feature, and the working world is built on it. The payment clears only if the card is valid AND the balance is there — one false and the sale refuses, and that stubbornness is the only reason a 'yes' from the payment system means anything. The launch goes only if the build passes AND the sign-off is in. The plane leaves only if the crew AND the weather AND the machine agree. Every multi-condition promise in the economy is only as good as AND's inability to weigh — remove the stubbornness and every gate becomes a mood. The three gates: payment (card AND balance — the refusal is the whole point of fraud protection), launch (build AND sign-off — the refusal is what makes deployments boring, in the good way), travel (passport AND ticket — the refusal is why the border means anything). Each is the one-false rule, priced. The bridge, closed: 'cash or card' accepts at (T,F) and (F,T), exactly where AND refuses — the alternative rule, the market's other promise. And at the both-true case (both methods work) the question stands open: does the alternative join say yes or no? That is Chapter 2's whole subject — OR, the generous join — and the belt's second light.
