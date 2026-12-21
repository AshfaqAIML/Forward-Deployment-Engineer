# Exclusive OR (XOR)

> **Logic, Sets and Proof**
> **Module 2 — Logical Operations**
> Module 2 — Logical Operations · Chapter 4 of 6
> Learner: absolute beginner — very easy English throughout
> Builds on: OR's both-true settlement — now the join that refuses both
> Date: 7 December 2026 · Version 1.0 · Content authoring phase

## Learning objectives

By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.

- Say what XOR is: the join of two statements that is TRUE when exactly one is true — one, not both, not neither.
- Write the join in all three notations: XOR in speech, p ⊕ q on paper, p ^ q in code.
- Run the FOUR-CASE WALK for XOR: T,T → F · T,F → T · F,T → T · F,F → F — by hand, every case.
- State XOR's TRUE cases in one phrase: the DISAGREEMENTS — true exactly where the inputs differ.
- Name the ONE-CASE DUEL: XOR differs from OR only at (T,T) — the both-true line OR keeps and XOR refuses.
- Explain why speech blurs it: everyday 'or' is often pick-one (XOR) while logic's default OR includes both.
- Trace a CHOICE RULE ('one method only') through all four cases, both-true refused included.
- Use XOR as a DIFFERENCE DETECTOR: p XOR q answers 'did it change?' — TRUE when the two readings disagree.
- Explain PARITY: a stack of XORs is TRUE when an odd number of inputs are true — the even/odd habit returns.
- Write an honest exactly-one from a pick-one promise, and check it with the agreement test.
- Point at the bridge to Chapter 5: COMBINE — precedence, parentheses, compute inward — all four operations in one expression.

## Introduction

Chapter 2 settled OR's both-true case — both is allowed — and flagged the fork: speech sometimes means 'pick one', both forbidden. This chapter takes down the tool for that meaning: XOR, the EXCLUSIVE OR — the join that is TRUE when EXACTLY ONE of its statements is true. One is good; both is not; neither is not. The tea-and-coffee menu finally gets its honest arithmetic, and the belt's fourth light is lit by the third: XOR is true precisely where its inputs DISAGREE — the flip's signature, promoted into a join.

## Starting from something familiar

Friday, and the market's street-food stall next door prints new menus for the lunch rush. Amara reads one aloud: 'Deal: soup OR salad — pick one.' Ben, menu in hand, tries both on the app's customiser: SOUP: TRUE, SALAD: TRUE — and the order button greys out. 'That is not a bug,' says Dee, looking over his shoulder. 'That is the fourth tool.' On the console, the fourth icon lights up: XOR — the exclusive or. 'Your OR lets both through — three permissions in four cases. This one removes exactly that permission: exactly one, or nothing. The menu means it; now the machine does too.'

The walk on the napkin, fourth of its kind: soup T, salad T → FALSE — both chosen, and the menu said ONE (the order button greys out: correct). Soup T, salad F → TRUE — one choice, the deal applies. Soup F, salad T → TRUE — the mirror. Soup F, salad F → FALSE — nothing chosen, no deal. Two trues, two falses: TRUE at the disagreements, FALSE at the agreements. Ben sees the shape Chapter 3 promised — the flip's signature, promoted: XOR is true precisely where its inputs disagree — and the diff against OR is one case, exactly the both-true line Friday's menu refuses.

And the either-or runs the market deeper than menus. The till takes 'card XOR cash — one payment method per sale' (split payments are this stall's headache, banned on the card). The delivery runs 'morning XOR afternoon — one window, not both' (two windows means the van double-books). Even the roster runs on it: 'one shift-leader per shift — Ben OR Rosa, not both'. Speech has meant exactly-one all along — the pick-one menus, the one-method rules, the single-slot promises — and the machine needed the join that says what speech says. Chapter 2 flagged the fork; this chapter takes it.

*We begin where the console's fourth light begins: with exactly one.*

## Lesson 1 — Exactly one: XOR, the either-or

This lesson takes the fourth tool off the belt. XOR is defined — the join that is TRUE when exactly one input is true — its costumes are introduced (⊕ on paper, ^ in code), the four-case walk is run by hand, and the one-case duel with OR is fought and scored: same join, one case apart.

**Terms of this lesson**

**XOR defined — p XOR q, the exactly-one rule** — EXCLUSIVE OR (XOR) joins two statements and is TRUE when EXACTLY ONE of them is true — one is good, both is refused, neither is refused. With the menu: soup ⊕ salad is true when the customer picked soup alone or salad alone; choosing both is not a bigger order of the deal, it is a refusal of the deal (pick ONE); choosing neither is no deal either. The 'exclusive' in the name is the exclusion: the both-true case, welcomed by OR, is shown the door. One path, and only one — the join that honours the pick-one promise.

- *Why it matters*: Because the either-or is a real and common promise that neither AND nor OR can make: AND demands both (too strict for a choice), OR permits both (too loose for a choice). The market's one-method payments, one-slot bookings and one-per-customer offers all need the middle join — generous enough to accept either side, strict enough to refuse the double. With XOR the belt's two-input family is complete: both (AND), at-least-one (OR), exactly-one (XOR) — the three promises a rule can make about two conditions.
- *Where you meet it*: Every pick-one menu and offer; every one-method payment and one-slot booking; every toggle written as a choice ('card XOR cash').
- *How it works*: Build the join from the menu and read it as one statement: soup XOR salad = 'the deal applies to exactly one choice'. Then value it on four orders: both chosen (T,T) → FALSE (pick ONE — the button greys out); soup only (T,F) → TRUE (the deal); salad only (F,T) → TRUE (the deal); neither (F,F) → FALSE (no deal). Exactly one, or nothing.
- *Connects to*: Chapter 2's fork (the flagged ambiguity, resolved); the four-case walk (next concept: the join computed); the flip (Chapter 3's bridge: disagreement, promoted); the combine (Chapter 5: all four, together).

**The symbols — XOR in speech, ⊕ on paper, ^ in code** — The either-or's three costumes, joining the belt's collection. In SPEECH and running text: XOR — 'p XOR q', or honestly spelled out as the promise it makes ('one or the other, not both'). On PAPER: p ⊕ q (a plus in a circle; say 'x-or'). In CODE: p ^ q (the caret) in most languages — Python spells the word: p ^ q works on Booleans as XOR. The costumes say exactly the same thing: exactly-one, two TRUE lines, two FALSE lines, whichever ink is on the page. A fourth costume deserves a word of caution: everyday 'or' sometimes MEANS XOR (the menu) and sometimes means OR (the till card) — the symbol ⊕ exists so the ambiguity never enters the algebra at all.

- *Why it matters*: Because the pick-one promise is the one meaning speech cannot express unambiguously — the same word 'or' serves both joins — so the written forms carry the precision the spoken word lacks. The learner who writes ⊕ (or ^) has said exactly-one beyond all argument; the learner who writes 'or' in a specification has said a coin-flip. The costume's job is not compression this time: it is DISAMBIGUATION — the one place in the belt where the symbol does work the word cannot.
- *Where you meet it*: Textbooks and circuit diagrams (⊕); every programming language (^); specifications wherever 'or' is ambiguous — write the symbol.
- *How it works*: Write the same choice three times and read each aloud: speech — 'soup XOR salad' (or: 'one or the other, not both'); paper — soup ⊕ salad; code — soup ^ salad. Then the caution, spent: on a till card 'cash or card' means OR (both allowed); on a menu 'soup or salad' means XOR (pick one) — the WORD is ambiguous; the SYMBOL never is.
- *Connects to*: Chapter 2's fork (the ambiguity, answered by ink); the walk (next concept: the costume computed); parity in hardware (the parity bit — ⊕ stacked).

**The four-case walk — XOR computes (the disagreements)** — The module's method, run for the fourth operation: four cases, XOR's own fixed answers. (T,T) → FALSE — both chosen; the menu said ONE, so the agreement is refused. (T,F) → TRUE — one choice: the deal. (F,T) → TRUE — the mirror choice: the deal. (F,F) → FALSE — nothing chosen: no deal. Read as a pattern: TRUE exactly at the DISAGREEMENTS (one true, one false), FALSE exactly at the AGREEMENTS (both true, or both false). The walk is complete — no fifth case — and its pattern-line is the join's character in two words: disagreement pays.

- *Why it matters*: Because the disagreement pattern is the join's power and its whole identity: every use of XOR is a use of 'do they differ?'. Walking the cases by hand plants the pattern where intuition will find it later — the learner who has written the four lines once will look at any XOR, in any codebase, and see the question it is really asking. The walk also completes the belt's set of four-column patterns: 1 TRUE (AND), 3 TRUEs (OR), 2 TRUEs at the disagreements (XOR) — three shapes, all four-input cases covered by three promises.
- *Where you meet it*: Every XOR ever read or written; the diff against OR (next concept); Module 3's tables (the fourth column, folded); the belt's family photo (three joins, three shapes).
- *How it works*: Walk XOR on the menu, all four lines written: T,T → F (both — refused: ONE means ONE). T,F → T (soup only — the deal). F,T → T (salad only — the deal). F,F → F (neither — no deal). Then the pattern said aloud: TRUE at the disagreements, FALSE at the agreements — 'do they differ?' is the question this join answers.
- *Connects to*: The walks of Chapters 1-2 (the grid to diff against); the one-case duel (next concept: the diff, priced); the flip (disagreement, personified in Chapter 3).

**The one-case duel — XOR vs OR, exactly one case apart** — The diff, run as promised: XOR and OR give the SAME answer in three of the four cases and differ in EXACTLY ONE — (T,T), the both-true line. OR at (T,T): TRUE (both is allowed — the generous settlement). XOR at (T,T): FALSE (both is refused — the pick-one promise). Everywhere else they agree: one-side-up passes both, both-false fails both. So the entire choice between the market's two 'or's is the choice about ONE case — the morning where both paths hold. If both should count, write OR; if both should refuse, write XOR; and the case that decides it is a case you can name in advance.

- *Why it matters*: Because the duel converts a vague vocabulary worry ('but or can mean two things...') into a precise, one-case engineering decision: find the both-true situation, ask 'should this pass?', and the join is chosen. The duel also teaches the belt's family structure the diff way — every new operation lands on a known one, and XOR lands on OR by exactly one case: the smallest possible difference, the largest possible consequence (every pick-one rule on earth lives inside it).
- *Where you meet it*: Every 'or' in every requirement (the both-true case decides); menu and offer design; Chapter 5's compounds (where the duel's answer rides along inside every ^ and ||).
- *How it works*: Run the duel on the two stall cards: the TILL ('cash or card') — both working (T,T): should the sale pass? YES (either method, both fine) → OR. The MENU ('soup or salad — pick one') — both chosen (T,T): should the deal pass? NO (pick one) → XOR. Same inputs, same case, opposite answers — and the choice was made by asking one question about one case.
- *Connects to*: Chapter 2's both-true settlement (the case OR keeps); the fork (this chapter's answer to it); the combine (Chapter 5 — the duel's stakes, stacked into expressions).

![Figure 2.10 — Exactly one: XOR defined (p XOR q — TRUE when exactly one input is true: one is good, both refused, neither refused), its three costumes (XOR in speech · p ⊕ q on paper · p ^ q in code), the four-case walk computed by hand (T,T → F · T,F → T · F,T → T · F,F → F — TRUE at the disagreements, FALSE at the agreements), and the flip's signature promoted (XOR is true precisely where its inputs disagree — the third chapter's bridge, honoured).](../../../scripts/assets/lg_m2_ch4_fig1_exactly.png)

*Figure 2.10 — Exactly one: XOR defined (p XOR q — TRUE when exactly one input is true: one is good, both refused, neither refused), its three costumes (XOR in speech · p ⊕ q on paper · p ^ q in code), the four-case walk computed by hand (T,T → F · T,F → T · F,T → T · F,F → F — TRUE at the disagreements, FALSE at the agreements), and the flip's signature promoted (XOR is true precisely where its inputs disagree — the third chapter's bridge, honoured).*

> **How to read this figure** — ["Reading the picture: the left panel is the definition — the exactly-one rule stated plainly, with the menu beneath it ('soup OR salad — pick one': the deal, drawn) and the three costumes printed together (XOR · ⊕ · ^).", 'Read the centre panel as the walk: four lines — T,T → FALSE (both chosen: the menu said ONE); T,F → TRUE (soup only: the deal); F,T → TRUE (salad only: the deal); F,F → FALSE (nothing chosen) — with the pattern named: two TRUEs at the disagreements, two FALSEs at the agreements.', "Use the right panel as the promotion: the flip from Chapter 3 (one input, one swap — disagreement personified) drawn small above, and XOR beneath it — the join that DETECTS disagreement between two inputs — with the sentence: the flip's signature, promoted into a join; the belt's fourth light, lit by the third."]

### Exercise — The rule, the walk, the promotion

Part one: build an XOR from your own day (a real pick-one rule) and value it on four described choices. Part two: run the four-case walk for XOR by hand, all four lines, then name its TRUE cases in one phrase. Part three: say what the flip and XOR have in common, in one sentence.

> **Hint** — Part one: e.g., 'one dessert: cake or ice cream' — both (T,T): no single dessert ordered; cake only (T,F): yes; ice cream only (F,T): yes; neither (F,F): no. Part two: T,T → F · T,F → T · F,T → T · F,F → F; the TRUE cases are the disagreements. Part three: both live on disagreement — the flip creates it between input and output; XOR detects it between two inputs.

> **Worked solution** — ["The rule (my day): 'one dessert: cake or ice cream' — a real pick-one. Both chosen (T,T) → XOR FALSE: the waiter brings neither as 'the one dessert' — the choice must be remade. Cake only (T,F) → TRUE: the order stands. Ice cream only (F,T) → TRUE. Neither (F,F) → FALSE: no dessert ordered at all.", 'The walk, all four lines: p T, q T → FALSE. p T, q F → TRUE. p F, q T → TRUE. p F, q F → FALSE. The TRUE cases in one phrase: the DISAGREEMENTS — exactly where one input says true and the other says false.', "The promotion, one sentence: the flip's signature is disagreement (TRUE in, FALSE out — its output disagrees with its input), and XOR is that signature promoted into a join — it answers, of two inputs, the question 'do they disagree?' Chapter 3's bridge, honoured: the fourth light lit by the third."]

## Lesson 2 — The choice rules: one method, one route, and the difference detector

The tool is defined; this lesson takes it to work. The CHOICE PATTERN is named (exactly one, by design), the one-method payment and the one-slot window are traced through all four cases, the DIFFERENCE DETECTOR is introduced (XOR answers 'did it change?') — and speech's blur is priced: the one word 'or' that serves two joins, and the habit that keeps them straight.

**Terms of this lesson**

**The choice pattern — exactly one, by design** — A CHOICE RULE is a guard that means exactly-one: one method, one route, one slot, one person — and it joins its conditions with XOR. The market runs them everywhere once named: 'one payment method per sale' (card XOR cash — split payments banned); 'one delivery window per order' (morning XOR afternoon — no double-booked vans); 'one shift-leader per shift' (Ben XOR Rosa); 'one discount per basket' (deal XOR loyalty — the till refuses both). The pattern's signature is a REFUSAL at the both-true case: unlike the strict rule (refuses when anything is missing) and the generous rule (refuses when everything is missing), the choice rule refuses when TOO MUCH is chosen — its refusal is an embarrassment of riches.

- *Why it matters*: Because choice rules are the ones beginners get wrong by KIND, not by case: the instinct (from Chapters 1-2) is that more true conditions should be better or worse — but the choice rule's enemy is specifically 'both'. Naming the pattern arms the writer: whenever a requirement says 'one of', 'single', 'either... but not both', 'no double', the join is XOR, and the both-true case is the one to test. The refusal-of-both is also good business made arithmetic: the double-booked van and the double-discount are exactly the errors the market cannot afford twice.
- *Where you meet it*: Payments (one method), bookings (one slot), rosters (one leader), offers (one discount), toggles written as choices.
- *How it works*: Parse three choice rules, joins named: 'one payment method per sale' → card XOR cash. 'One window per order' → morning XOR afternoon. 'One discount per basket' → deal XOR loyalty. Then trace the both-true case on each: card AND cash both offered → the sale pauses, one must be deselected; both windows → the order form refuses; both discounts → the till applies the better one and says so. Three rules, three refusals of plenty.
- *Connects to*: The exactly-one rule (the pattern's join); the one-case duel (the case that makes it a choice); the difference detector (next concept: the same join, second job).

**One method only — the payment traced, both-true refused** — The chapter's home case, traced like the opening rule and the payment gate before it. The rule: 'one payment method per sale — card XOR cash.' Case one (T,T): both offered — the join is FALSE: the sale cannot complete this way; the customer must drop one. Case two (T,F): card only → TRUE: the sale runs on the card. Case three (F,T): cash only → TRUE: the sale runs on cash. Case four (F,F): neither → FALSE: no method, no sale. The trace's shape: the choice rule refuses BOTH edges — the too-much case at the top and the nothing case at the bottom — and passes only the two one-side cases: the strictest rule about riches and the most generous rule about nothing, in one join.

- *Why it matters*: Because the both-true refusal is the case every other join made easy: AND blessed it, OR blessed it louder — and the market's one-method promise is the first rule whose hardest case is SUCCESS at both. Walking it in public teaches the beginner to test the top row on purpose: 'what happens if both?' is now a first-class review question, alongside 'what if neither?'. The trace also shows the join's honesty about the grey-out: the button is not broken, the choice is unmade — and the fix is a choice, not a code change.
- *Where you meet it*: Every single-select field in every form (one method, one slot, one address); radio buttons (the UI's XOR); the top-row test in code review.
- *How it works*: Trace the rule aloud, four lines, verdicts included: both (T,T) → FALSE — the sale pauses; pick one (T,F) → TRUE — card sale; the mirror (F,T) → TRUE — cash sale; neither (F,F) → FALSE — no sale. Then the summary: refuses both edges, passes the two middles — and the customer's fix for the top row is a choice, not a complaint.
- *Connects to*: The one-case duel (the top row, fought and decided); the choice pattern (the class this rule belongs to); Chapter 2's payment gate (the OR version — the contrast specimen).

**The difference detector — XOR answers 'did it change?'** — XOR's second job, and its quiet superpower: compare two readings and report whether they DISAGREE. Take one statement at two moments — the awning was up at opening (s1 = TRUE), the awning is up now (s2 = FALSE) — and join them with XOR: TRUE — something changed (the awning came down). The awning still up (s2 = TRUE): s1 XOR s2 = FALSE — no change. The join never says WHAT changed or WHEN: it says only 'differ or same', one value — but that one value is the alarm's whole trigger, the diff's whole headline, the sync engine's whole question. XOR is the join that notices.

- *Why it matters*: Because 'what changed?' is the working world's most-asked question (every alert, every diff, every audit, every 'has the order shipped?') and the two-input answer is exactly the disagreement pattern walked in Lesson 1. The beginner who sees XOR as only a menu-join meets it here as the CHANGE detector — the same two TRUE lines, wearing a different job — and the belt's family lesson lands: operations earn multiple jobs, and the jobs are found by reading the pattern, not the name. (The both-true FALSE now reads: 'same then and now — nothing to report'; the both-false FALSE: 'same — still nothing'.)
- *Where you meet it*: Every alert and diff (then vs now); sync engines (local vs remote); the audit's 'has it changed since the signature?'; toggle-pair comparisons.
- *How it works*: Run the detector on a market day: the awning — opening TRUE, noon FALSE → changed: TRUE (send the runner to check the wind). The till — opening TRUE, noon TRUE → unchanged: FALSE. The stock — opening TRUE, noon FALSE → changed: TRUE (sold out — flip the toggle). Three comparisons, three honest answers: differ or same, nothing more — and exactly enough.
- *Connects to*: The four-case walk (the disagreement lines, reread as change); the flip (disagreement, the family trait); parity (next concept's cousin: XOR stacked across many inputs).

**Speech blurs it — the one word that serves two joins** — The chapter's honest reckoning with English: the word 'or' is ambiguous, and the market uses both meanings in the same breath. The TILL card ('cash or card') means OR — both working is a fine morning, the sale goes. The MENU ('soup or salad — pick one') means XOR — both chosen is a refusal. The word is identical; the joins are one case apart; and the market's listeners never confuse them, because CONTEXT carries the meaning speech leaves out ('pick one', 'either is fine', 'no double'). The algebra cannot rely on context: ink must carry it — so specifications write the symbol (⊕ or ^), and the both-true question ('should both count?') is the disambiguator.

- *Why it matters*: Because the beginner's fear ('I will never know which or they mean') dissolves into a one-question test, and the professional's habit is that test: every 'or' in a requirement is answered by finding the both-true case and asking 'pass or refuse?'. The blur is also a lesson in language vs algebra worth keeping: natural language optimises for speed and leans on context; the algebra optimises for exactness and leans on nothing. The translation between them — the FDE's daily work — is the both-true question, asked until the answer is written down.
- *Where you meet it*: Every 'or' in every requirement, contract and menu; the both-true question (the disambiguator); specification writing everywhere.
- *How it works*: Run the disambiguator on three real 'or's: 'cash or card' — both true: should the sale pass? YES → OR. 'Soup or salad' — both chosen: pass? NO → XOR. 'Email or phone updates' — both on: pass? Usually YES → OR (both is fine: more updates)... unless the customer said 'one channel only' — then XOR. Three cards, three answers, one question that never fails: WHAT HAPPENS AT BOTH-TRUE?
- *Connects to*: Chapter 2's fork (named there, priced here); the one-case duel (the test, run); the combine (Chapter 5: where the ambiguity would compound, so the symbols must carry it).

![Figure 2.11 — The choice rules and the detector: the choice pattern named (exactly one by design — its refusal is an embarrassment of riches: too much chosen); the one-method payment traced through all four cases (both edges refused, the two middles passed — the top row now a first-class test); the difference detector at work (the awning then vs now, the till, the stock — differ or same, one value, exactly enough); and the one word that serves two joins — the both-true question ('should both count?'), the disambiguator that turns speech's 'or' into algebra.](../../../scripts/assets/lg_m2_ch4_fig2_duel.png)

*Figure 2.11 — The choice rules and the detector: the choice pattern named (exactly one by design — its refusal is an embarrassment of riches: too much chosen); the one-method payment traced through all four cases (both edges refused, the two middles passed — the top row now a first-class test); the difference detector at work (the awning then vs now, the till, the stock — differ or same, one value, exactly enough); and the one word that serves two joins — the both-true question ('should both count?'), the disambiguator that turns speech's 'or' into algebra.*

> **How to read this figure** — ["Reading the picture: the left panel is the pattern — the choice rule drawn as a guard with a twist (the refusal points UP: at the too-much case), with the market's four specimens beneath (one method, one window, one leader, one discount).", "Read the centre panel as the trace: the one-method payment's four lines — (T,T) → FALSE (pick one: the grey-out is the honesty, not a bug); (T,F) → TRUE; (F,T) → TRUE; (F,F) → FALSE (no method) — refuses both edges, passes the middles.", "Use the right panel as the detector and the blur: three comparisons run (awning changed → TRUE; till same → FALSE; stock changed → TRUE); and beneath, the two cards — 'cash or card' (OR: both fine) against 'soup or salad' (XOR: pick one) — with the disambiguator printed: WHAT HAPPENS AT BOTH-TRUE?"]

### Exercise — Choice, detector, disambiguation

Part one: trace one choice rule from your own world through all four cases, both-true refused included. Part two: run the difference detector on three then-vs-now comparisons from your day. Part three: run the disambiguator on three real 'or's — name the both-true behaviour each needs, and the join it chooses.

> **Hint** — Part one: e.g., 'one seat booking: window XOR aisle'. Part two: e.g., wifi then/now, battery-threshold then/now, unread-inbox then/now — differ → TRUE. Part three: 'cash or card' (both fine → OR); 'tea or coffee' (pick one → XOR); 'email or post for the bill' (both fine → OR, unless one-channel was demanded).

> **Worked solution** — ["The choice rule (my world): 'one seat booking: window XOR aisle' — both chosen (T,T) → FALSE: the booking form refuses until one is dropped (too much is the enemy). Window only (T,F) → TRUE: booked. Aisle only (F,T) → TRUE: booked. Neither (F,F) → FALSE: no seat. Refuses both edges, passes the middles — the choice shape, traced.", 'The detector (my day): wifi — home TRUE, now TRUE → FALSE (same: nothing to report). Battery above 20% — morning TRUE, now FALSE → TRUE (changed: find the charger). Inbox unread — nine then, nine now (unread ≡ TRUE both times) → FALSE (same). Each answer one value — differ or same — and exactly enough to trigger the right alarm.', "The disambiguator: 'cash or card' — at both-true (both working) the sale should PASS → OR. 'Tea or coffee' — at both-true (both wanted) the order should REFUSE (pick one) → XOR. 'Email or post for the bill' — at both-true (both channels sent) the promise is... usually fine → OR; but if the customer demanded 'one channel only', both-true should refuse → XOR. Three cards, three answers, one question: what happens at both-true — asked until the ink carries it."]

## Lesson 3 — The craft: writing, reading, checking either-or

The tool is defined and seen at work; this lesson makes it yours. Writing an honest exactly-one (the both-true question, asked and answered in ink), reading a choice rule at speed (the disagreement question), checking it with the agreement test (both edges must refuse) — and the bridge to Chapter 5, where the belt's four operations combine into whole expressions.

**Terms of this lesson**

**Writing an XOR — the honest exactly-one** — The writing discipline for pick-one promises: (1) find the both-true situation on purpose (both methods offered, both slots wanted, both discounts stacking); (2) ask the both-true question — 'should this pass or refuse?'; (3) if refuse, write the XOR (or its symbol ⊕ / ^) and say 'pick one' in the prose beside it; (4) read the draft back with the exactly-one question: 'does exactly one true pass this?' — both true must refuse, one true must pass, neither must refuse. The recipe's order matters: the both-true case is found FIRST, because it is the case the word 'or' cannot settle on its own.

- *Why it matters*: Because pick-one requirements arrive in prose ('single payment method', 'no double booking', 'either but not both') and leave in one of three inks — OR (wrong: lets doubles through), AND (wrong: refuses everything), XOR (right) — and the only reliable chooser is the both-true question, asked before the join is written. The prose beside the symbol matters too: 'pick one' written next to ⊕ keeps the next reader (and the customer) from re-running the ambiguity a year later.
- *Where you meet it*: Every single-select requirement; radio-button specs; offer and discount design; anywhere 'no double' is business-critical.
- *How it works*: Write one from the stall: 'one discount per basket' → (1) both-true: deal AND loyalty both qualifying — (2) should both stack? The margin says NO: refuse. (3) Write: deal ⊕ loyalty, prose: 'pick one discount'. (4) Read-back: exactly one discount passes (T,F → T), both refuse (T,T → F), neither (F,F → F). Honest exactly-one, written and labelled.
- *Connects to*: The disambiguator (the recipe's step 2, made routine); the choice pattern (what the honest XOR writes); the agreement test (the checking step, two concepts on).

**Reading an XOR — the disagreement question** — The reading discipline for either-ors other people wrote: skip the words and ask the DISAGREEMENT QUESTION — 'do the inputs disagree?' If yes (one true, one false) → the join is TRUE. If they agree (both true, or both false) → FALSE. In choice rules the question reads 'is exactly one chosen?'; in detectors it reads 'did it change?'; in toggle pairs it reads 'do the flags differ?' — one question, three costumes, and the answer is always the two-line pattern from Lesson 1. Reading XOR by its words ('one or the other but not both...') is reading prose; reading it by its question is reading algebra.

- *Why it matters*: Because XOR's prose descriptions are the belt's most tangled ('exclusive disjunction of the operands is true iff they differ') and its underlying question is the belt's simplest: differ or same? The beginner who converts every XOR to the disagreement question reads them all at speed — menus, diffs, flags — and never has to re-parse the English. The habit also compounds into Chapter 5: inside a compound expression, an XOR sub-expression is read as one question with one answer, and the compound reads faster for it.
- *Where you meet it*: Every ^ or ⊕ in every codebase; every radio group; every diff and sync flag ever debugged.
- *How it works*: Read three either-ors by the question, no words: 'card ^ cash' — card T, cash F: do they disagree? YES → TRUE (the sale runs). The awning detector — then T, now F: disagree? YES → TRUE (changed). The toggle pair's health light — in_stock T, sold_out F: do the flags differ? YES → TRUE: the wiring is healthy (the two flags are BUILT to disagree — a FALSE here would mean someone typed one of them). Three reads, one question each, no prose re-parsed.
- *Connects to*: The four-case walk (the question's answer key); the difference detector (the question, wearing a job); Chapter 5 (the question, nested inside compounds).

**Checking an XOR — the agreement test** — The checking discipline for the learner's own either-ors: walk the four cases and confirm the SHAPE — TRUE at exactly the two disagreements, FALSE at both agreements. The test is the reverse of every earlier chapter's: here the edges (T,T and F,F) must REFUSE, and only the middles pass. The wish-case step changes too: the wishes to try are the edge-wishes — 'I wish both could count' (if yes, you wanted OR — change the join, not the arithmetic) and 'I wish neither could still pass' (if yes, re-read the requirement: something beyond a choice is wanted, probably a different guard entirely). The XOR shape is strict in a new direction; the check confirms the strictness points where the business needs it.

- *Why it matters*: Because choice rules are checked wrong by habit: testers test the happy middles (one chosen — passes) and the empty bottom (nothing — refuses), and never test the top, precisely because 'both' looks like success from every other chapter's perspective. The agreement test makes the top row mandatory: both-true MUST refuse, or the rule is not a choice. And the edge-wishes catch the requirement errors — many 'XORs' in the wild are ORs whose both-true case nobody ever asked about, and the test is where that surfaces.
- *Where you meet it*: Every pick-one rule the learner writes or reviews; QA test plans (the top row, mandatory); requirements reviews (the both-true question, asked here if not earlier).
- *How it works*: Check 'one window per order' with the agreement test: walk the four — (T,T): both windows → must REFUSE (the van cannot be in two places): does it? The join says FALSE — yes. (T,F), (F,T): pass. (F,F): refuse. Then the edge-wishes: 'wish both could book?' — no: double-booked vans are the exact bug this rule exists to kill. Shape confirmed, strictness aimed, rule kept.
- *Connects to*: The top-row test (Lesson 2's review question, now the check's core); the both-true question (the wish, formalised); the combine (next concept: the bridge).

**The bridge to combining — four operations, one expression** — The chapter's door, and the belt's last light. Four operations are now on the belt: AND (both), OR (at least one), NOT (the swap), XOR (exactly one) — and real rules use them TOGETHER: 'if (crate AND till) OR (preorder AND paid), accept the order'; 'if NOT delivered XOR returned, page the driver'. Chapter 5 is the craft of such compounds: PRECEDENCE (NOT tightest, then AND, then OR — XOR sits with AND in most languages), PARENTHESES (the nest that overrides), and COMPUTE INWARD (the method for any compound, any size). The learner crosses the bridge owning every word the compound is built from — the last tool is not a new operation but the art of stacking them.

- *Why it matters*: Because five tools taught in isolation produce a learner who can compute any single join and freezes at the first real condition — which is always a compound. The bridge is built the course's way: each chapter's ending question ('what happens when these combine?') becomes the next chapter's subject, and the module's own structure (tools, then the craft) mirrors the FDE's working day (vocabulary, then the requirement). Chapter 5 does not add power; it UNLOCKS what four chapters have already banked.
- *Where you meet it*: Every real condition in every codebase (they are all compounds); Chapter 5 (its whole subject); the module diploma (Chapter 6, after the combine).
- *How it works*: Set up the bridge on the stall's real rule: 'accept if (crate AND till) OR (preorder AND paid)' — name every piece: two ANDs, one OR, two pairs of parentheses. Say what is missing: which join binds first? where does the flip land? what computes when? — the three questions of precedence, parentheses and inward order. Chapter 5 answers all three, and the module's arithmetic becomes architecture.
- *Connects to*: The belt (four lights, one to go); precedence (Chapter 3's order, completed); the four-case walks (the compounds' atoms, all walked already).

![Figure 2.12 — The craft: writing an honest exactly-one (the recipe with the both-true question asked FIRST — found, asked, written, read back); reading by the disagreement question (differ or same — menus, detectors, flags, one question each); checking with the agreement test (the edges must refuse: the top row mandatory beside the bottom); and the bridge to Chapter 5 — the four operations combined ('(crate AND till) OR (preorder AND paid)'), with the three questions that compounds ask: which binds first, where does the flip land, what computes when.](../../../scripts/assets/lg_m2_ch4_fig3_choice.png)

*Figure 2.12 — The craft: writing an honest exactly-one (the recipe with the both-true question asked FIRST — found, asked, written, read back); reading by the disagreement question (differ or same — menus, detectors, flags, one question each); checking with the agreement test (the edges must refuse: the top row mandatory beside the bottom); and the bridge to Chapter 5 — the four operations combined ('(crate AND till) OR (preorder AND paid)'), with the three questions that compounds ask: which binds first, where does the flip land, what computes when.*

> **How to read this figure** — ["Reading the picture: the left panel is the writing — the recipe as a card (FIND the both-true · ASK pass-or-refuse · WRITE ⊕ · READ BACK exactly-one), with the discount specimen beneath (deal ⊕ loyalty — 'pick one').", "Read the centre panel as the reading and checking: the disagreement question printed as a coin (DIFFER → TRUE · SAME → FALSE) with three one-question reads beneath; and the agreement test's walk drawn with the edges crossed (T,T refuse · F,F refuse · middles pass) — the top row, mandatory.", "Use the right panel as the bridge: the compound rule written large — (crate AND till) OR (preorder AND paid) — every piece named, and the three questions stacked beneath it: which join binds first? where does the flip land? what computes when? Chapter 5's whole subject, left standing at the door."]

### Exercise — Write, read, check, combine

Part one: write one exactly-one rule from your own world with the recipe (both-true case found first). Part two: read three either-ors this week by the disagreement question only. Part three: check one choice rule with the agreement test, edges included. Then set up the bridge: find one real compound rule and name its operations.

> **Hint** — Part one: e.g., 'one shipping address: home XOR locker'. Part two: menus, toggles, diffs — 'differ or same?', one question each. Part three: both edges must refuse, middles pass. Bridge: e.g., 'if open AND (card OR cash) AND NOT banned' — ANDs, an OR, one flip.

> **Worked solution** — ["The writing (recipe run): 'one shipping address: home XOR locker' — (1) the both-true case: both addresses entered. (2) The question: should both pass? NO — one parcel, one address. (3) Written: home ⊕ locker, prose 'pick one address'. (4) Read-back: home only → TRUE; both → FALSE (the form waits); neither → FALSE. Honest exactly-one, labelled.", "The reading (one question each): the menu 'soup ^ salad' — soup T, salad F: differ? YES → TRUE. The wifi detector — then T, now T: differ? NO → FALSE (unchanged). The flags — enabled T, disabled F: differ? YES → TRUE (healthy wiring, as drawn). Three either-ors, three questions, zero prose re-parsed.", "The check (agreement test): 'one window per order' — (T,T) both windows: refuses ✓ (the van cannot double-book). (T,F), (F,T): pass ✓. (F,F): refuses ✓. Edge-wishes asked: 'both could book?' — no (the bug this rule kills); 'neither could pass?' — no (that would be a different guard). Shape confirmed; the top row was tested first, on purpose. The bridge: 'if open AND (card OR cash) AND NOT banned' — two ANDs, one OR, one flip: a compound, Chapter 5's subject."]

## Terminology

Every new word from this chapter, in one place, defined in easy English. The chapter's load-bearing words — exclusive OR, the exactly-one rule, the disagreement cases, the difference detector, parity — are the vocabulary of every choice, every change, and every either-or the machine ever computes.

| Term | Meaning |
| --- | --- |
| Exclusive OR (XOR) | The join of two statements that is TRUE when exactly one is true: p XOR q (paper: p ⊕ q; code: p ^ q). One is good; both is refused; neither is refused. |
| The exactly-one rule | XOR's demand in one line: EXACTLY ONE — the pick-one promise, made arithmetic. |
| Disagreement cases | The (T,F) and (F,T) cases — XOR's two TRUE lines: true precisely where the inputs differ. |
| Agreement cases | The (T,T) and (F,F) cases — XOR's two FALSE lines: both-true and both-false alike mean 'same', and 'same' pays nothing. |
| One-case duel | XOR vs OR: identical in three cases, different in exactly one — (T,T), the both-true line. The whole 'or' vocabulary question, decided by one case. |
| Choice rule | A guard that means exactly-one: one method, one slot, one leader, one discount — joined with XOR; its refusal is an embarrassment of riches. |
| Refusal of plenty | The choice rule's signature: it refuses when TOO MUCH is chosen — the both-true case, the one error kindness cannot catch. |
| Top-row test | The review question the choice rule adds to the belt: 'what happens if BOTH?' — asked on purpose, beside 'what if neither?'. |
| Difference detector | XOR's second job: compare two readings (then vs now) and report whether they disagree — TRUE means 'changed'. |
| Differ-or-same | The detector's whole output: one value, no details — enough to trigger the alarm, never enough to explain it. |
| Speech's blur | Everyday 'or' serves both joins: the till card (OR) and the menu (XOR) say the same word and mean different tables. |
| The both-true question | The disambiguator: 'should both count — pass or refuse?' One question, the join chosen, the ambiguity gone. |
| Parity (preview) | A stack of XORs is TRUE when an ODD number of inputs are true — the even/odd habit from Chapter 3, returning on joins; hardware's parity bit runs on it. |
| ⊕ | The paper costume: a plus in a circle; say 'x-or'. Exists so the ambiguity never enters the algebra. |
| ^ (caret) | The code costume: p ^ q computes XOR on Booleans in most languages. |
| The belt | AND · OR · NOT · XOR (four lit) · COMBINE (next) — the two-input family complete: both, at-least-one, exactly-one. |

## Worked examples

The worked examples run the either-or's arithmetic: the choice rule computed case by case; the one-case duel between OR and XOR, fought and scored on the four cases; and the difference detector run across a market week — what changed, found by the join that notices disagreement.

### Worked example 1 — The choice rule, computed case by case

The till's new rule: 'one payment method per sale — card XOR cash.' Four counters are described: both methods offered; card only; cash only; neither (the empty till and the dead machine). Compute the rule at each, and say what the customer's fix is at the both-true counter.

1. Both offered: card T, cash T → the inputs AGREE (both true) → XOR is FALSE → the sale cannot complete this way. The fix is a choice: drop one method — the grey-out is the rule working, not the app failing.
2. Card only: T, F → the inputs DISAGREE → TRUE → the sale runs on the card. Cash only: F, T → TRUE → the sale runs on cash. The two middles pass: either alone is exactly what 'one method' means.
3. Neither: F, F → agree (both false) → FALSE → no method, no sale — the choice rule refuses the empty counter just as OR did.
4. The verdict: refuses both edges, passes the two middles — and its signature refusal sits at the TOP, at the too-much case. The four counters, computed: F, T, T, F — the choice shape, whole.

### Worked example 2 — The one-case duel: OR vs XOR, fought and scored

Two stall cards, one word: the TILL's 'cash or card' and the MENU's 'soup or salad — pick one'. Fight the duel on the four cases: score each case for OR and for XOR, and state the rule the duel leaves behind.

1. Round one, (T,T): the till — both working: OR says TRUE (the sale goes — either method, both fine: the generous settlement). The menu — both chosen: XOR says FALSE (pick one: the deal refuses). DIFFERENT — the duel's whole stake in one case.
2. Round two, (T,F) and (F,T): the till — card down, cash up: both joins say TRUE. The menu — soup only: both joins say TRUE. AGREEMENT: either-side cases pass under both joins — the middles are common ground.
3. Round three, (F,F): the empty counter, the empty order: both joins say FALSE — the bottom is common ground too. Final score: 3 agreements, 1 difference, and the difference is the both-true line.
4. The rule the duel leaves: choose the join by the both-true case, in advance, in writing. 'Should both count?' — YES writes OR (the till), NO writes XOR (the menu). One question, asked at design time, and the word 'or' never ambushes a specification again.

### Worked example 3 — The difference detector, run on the market week (the chapter's capstone)

The audit compares Friday and Saturday readings for five canon flags: crate (arrived T/F), till (open T/F), awning (up T/F), queue (longer than five T/F), buns (sold out T/F). Friday 9am: T, T, T, T, F. Saturday 9am: T, T, F, F, T. Run the detector flag by flag; then answer the audit's two questions: which flags changed, and what does the detector never say?

1. Flag by flag, differ-or-same: crate — T vs T: SAME → FALSE (nothing to report). Till — T vs T: SAME → FALSE. Awning — T vs F: DIFFER → TRUE (it came down: check the wind).
2. Queue — T vs F: DIFFER → TRUE (the queue shrank below five: a slow morning). Buns — F vs T: DIFFER → TRUE (they sold out: flip the toggle, bake more). The week's changes: awning, queue, buns — three flags, three honest TRUEs.
3. The detector's silence: it never says WHAT changed (the awning came down, not up — the reading pair says that, the join cannot), never WHEN (between the readings is all it knows), never WHY (the wind, the weather, the rush — outside its jurisdiction).
4. The verdict: three TRUEs, two FALSEs, one value each — differ or same — and the audit's follow-ups are all other tools' jobs: the toggle (NOT) flips the sign, the rule (AND/OR) decides the response, the report (Module 4's conditionals) states the implication. The join that notices; the belt that acts: the family, working together — and Chapter 5 combines them.

## Visual learning

Three pictures carry the chapter, and they are exactly-one, the choice rules, and the craft. The first defines XOR and runs its walk, with the one-case duel priced. The second takes the either-or to work: choice patterns, the one-method trace, the difference detector, and speech's blur. The third is the craft — writing, reading, checking — and the bridge to the combine.

- **Figure 2.10** (Lesson 1): XOR defined (exactly one — one is good, both refused, neither refused); the three costumes (XOR · ⊕ · ^); the four-case walk (T,T → F · T,F → T · F,T → T · F,F → F — TRUE at the disagreements); the flip's signature promoted into a join.
- **Figure 2.11** (Lesson 2): The choice pattern (exactly one by design — the refusal of plenty); the one-method payment traced (both edges refused, middles passed); the difference detector (differ or same — the awning, the till, the stock); the both-true question ('should both count?') — speech's blur, disambiguated.
- **Figure 2.12** (Lesson 3): Writing (the recipe: both-true case first, then the symbol, then the read-back); reading (the disagreement question — differ or same); checking (the agreement test — the edges must refuse, the top row mandatory); the bridge to Chapter 5 — four operations, one expression, three questions.

## Practical application

- Find three pick-one rules in your own week (menus, bookings, single-select fields) and name the both-true behaviour each one needs.
- Run the both-true question on every 'or' you meet today: should both count — pass or refuse? Then name the join the answer chooses.
- Read every either-or by the disagreement question only: differ or same? No prose re-parsed, one question each.
- Run the difference detector on three then-vs-now comparisons from your day (flags, states, readings) and note what the TRUEs do NOT say.
- Set up the combine bridge: find one real compound rule and name every operation in it — which join binds first is Chapter 5's first question.

## Common mistakes

| Mistake | Why it happens | The fix |
| --- | --- | --- |
| The generous overwrite: a pick-one requirement implemented with OR — 'single payment method' shipping as card \|\| cash. | OR is the default join by habit (and the word on the card is 'or'), and the middles all behave identically — every test that tries one method passes. The bug lives only at (T,T), the case no other chapter made suspicious, and it ships: split payments, double discounts, double-booked vans — the errors of plenty. | The both-true question, asked at writing time: find the both-true situation and ask 'pass or refuse?' The margin says refuse → XOR, and the prose beside it says 'pick one'. Then the agreement test in review: the top row is mandatory — a choice rule that has never been tested at (T,T) is a choice rule that has never been tested. |
| The strict overwrite: a pick-one requirement implemented with AND — 'one dessert' shipping as cake && ice_cream. | AND is the other habit (and 'single' sounds strict), so the rule demands BOTH — and passes only at (T,T), the one case the choice must refuse, while refusing both legitimate single choices. The rule is perfectly inverted: its TRUE case is the menu's refusal and its refusals are the menu's deals. | The read-back, always: 'does exactly one true pass this?' — under AND the answer is no (only both pass); under OR no (both pass too); under XOR yes. One question, three joins, one survivor. And the prose check: if the requirement says 'one', the join that passes exactly-one is the only candidate — the walk confirms it in one minute. |
| The top row untested: the choice rule QA'd on the happy middles and the empty bottom, never at both. | Every other chapter's testing instinct points down (the false paths, the empty cases) — and XOR is the one join whose dangerous case points UP: too much chosen, which from any other rule's perspective looks like success. The untested top row is where doubles ship: discounts that stack, vans that double-book, seats sold twice. | The agreement test as the definition of checked: a choice rule is not done until all four cases are walked AND the top row's refusal is confirmed in writing. The edge-wishes beside it: 'wish both could count?' (if yes, the requirement was OR all along — change it consciously) — the check catches not only bugs but requirement errors, which is worth more. |
| The detector over-trusted: XOR says TRUE, and the report reads 'the awning came down at noon'. | The join outputs one value — differ — and the human instantly decorates it with what, when and why, none of which the join carries. The decorated report then drives decisions on evidence that does not exist ('it came down at noon' becomes the incident timeline), and the audit trail inherits fiction. | Differ-or-same, said plainly, and the follow-ups assigned to the tools that own them: WHAT changed — the reading pair (then TRUE, now FALSE: it came down, not up); WHEN — the timestamps of the readings; WHY — outside the algebra entirely. The detector triggers the investigation; it never IS the investigation. One value, honestly labelled, and the report stays true. |
| The toggle-pair health light misread: in_stock T, sold_out F, XOR TRUE — 'TRUE means something is wrong!' | The disagreement habit (TRUE = alarm) is trained by detectors, and the toggle pair disagrees BY CONSTRUCTION — so its XOR is TRUE on every healthy day, and the beginner reading it as an alarm pages the on-call for a working system. The muddle is reading a WIRED disagreement as a DETECTED one. | Ask what the disagreement MEANS in this pair: the flags are built as opposites (sold_out = NOT in_stock), so differing is the healthy wiring — TRUE here means 'as designed'; FALSE would mean the wiring broke (both flags typed by hand into agreement: the contradiction state). Detector disagreements are news; wired disagreements are structure. The question is the same — differ or same — and the meaning is read from the wiring, not the value. |
| The duel skipped: 'or is or' — the both-true case never asked, the join picked by habit or by accent. | The word is identical on the till card and the menu, the middles behave the same under both joins, and the one case that differs (T,T) never announces itself — so the unasked question ships a coin-flip that works in every test and fails only in production, exactly where doubles cost money. 'Or is or' is the single most expensive sentence in conditions work. | The duel, run on every 'or' in every requirement, without exception: score the four cases for OR and for XOR (3 agreements, 1 difference), then ask the difference's question — 'should both count?' The answer writes the join. The habit takes ten seconds per 'or' and deletes the entire class of both-true bugs; it is the chapter's single most portable discipline. |

## Guided practice

### Activity 1 — The duel scorecard, OR against XOR (10 minutes)

Take one real 'or' from your own world and score the duel: all four cases, both joins, agreements and the one difference marked. Then ask the difference's question — 'should both count?' — and write the join the answer chooses. The activity is done when the scorecard is full and the join is named.

### Activity 2 — The detector run (10 minutes)

Choose three flags or states from your own day (wifi, battery threshold, inbox, any then-vs-now pair) and run the difference detector on each: then-reading, now-reading, differ or same. For each TRUE, write what the join does NOT say (what, when, why) and which tool would find it. The activity is done when three detectors are run and at least one TRUE is honestly labelled with its follow-ups.

### Activity 3 — The exactly-one audit (15 minutes, the chapter's artifact)

Audit one pick-one rule you live by (a booking, a choice, a single-select) end to end: find the both-true case, ask the both-true question, name the join the rule SHOULD be, then check what it actually is (in the form, the app, the prose). If they match, the rule is honest; if not, you have found a both-true bug before production did. Keep the page — Chapter 5 combines everything on the belt, and this audit is the last single-tool artifact.

## Exercises

Nine questions, easy to hard — exactly-one, the duel, the detector — tested from defining to scoring to auditing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.

**B1.** B1. Define XOR in one sentence, and say in which two of the four cases it is TRUE.

> **Hint** — The join that is TRUE when exactly one input is true — one is good, both refused, neither refused. TRUE at (T,F) and (F,T): the disagreements.

**B2.** B2. Write the join 'card XOR cash' in all three costumes, and compute it when both methods are offered.

> **Hint** — Speech: card XOR cash ('one or the other, not both'). Paper: card ⊕ cash. Code: card ^ cash. Both offered (T,T): FALSE — pick one: the both-true case is the refusal.

**B3.** B3. Run the four-case walk for XOR, all four lines written, then name its TRUE cases in one phrase.

> **Hint** — T,T → F · T,F → T · F,T → T · F,F → F. The TRUE cases: the disagreements — exactly where the inputs differ.

**I1.** I1. The one-case duel: score OR and XOR on all four cases. Where do they differ, and what single question decides which join a requirement needs?

> **Hint** — They agree at (T,F), (F,T) (both TRUE) and (F,F) (both FALSE); they differ ONLY at (T,T): OR says TRUE, XOR says FALSE. The question: 'should both count?' — yes writes OR, no writes XOR.

**I2.** I2. The detector: the awning was up at opening (TRUE) and is down now (FALSE); the till was open (TRUE) and is open now (TRUE). What does the detector report for each, and what does it NOT report?

> **Hint** — Awning: then T, now F — differ → TRUE (changed). Till: T vs T — same → FALSE (unchanged). It does NOT report what (came down, not up — the readings say), when (between the readings, at best), or why (outside the join entirely).

**I3.** I3. Convert this spoken promise into a written guard: 'one delivery window per order — morning or afternoon, not both'. Then read it back with the exactly-one question, and give the case that must refuse.

> **Hint** — Conditions: morning slot, afternoon slot; join: XOR; prose: 'pick one window'. Read-back: exactly one true passes it — morning only (T,F) → TRUE; both selected (T,T) → FALSE (the refusal that matters: the van cannot double-book); neither (F,F) → FALSE.

**C1.** C1. The parity preview: a stack of XORs is TRUE when an odd number of inputs are true. Verify it on a three-input stack, a ⊕ b ⊕ c, for these inputs: (T,T,T), (T,T,F), (T,F,F), (F,F,F). Then say what the stack computes for the Friday-Saturday audit if run across all five flags (three changed).

> **Hint** — (T,T,T): the first pair agrees (F), then F ⊕ T = T — odd (three trues) → TRUE. (T,T,F): T ⊕ T = F, F ⊕ F = F — even → FALSE. (T,F,F): T ⊕ F = T, T ⊕ F = T — odd → TRUE. (F,F,F): F, F → FALSE. The five-flag audit with three changes: an odd number of TRUEs stacked → TRUE — 'an odd number of things changed', one value for the whole week.

**C2.** C2. The requirement triage. Three requirements arrive: (a) 'pay by card or wallet — whatever works'; (b) 'choose the red or the blue plan — one only'; (c) 'escalate if the order is late OR the customer calls'. For each: name the both-true case, ask the both-true question, and choose the join. Then explain why (c) is the one beginners most often get wrong.

> **Hint** — (a) both methods working: should the sale pass? YES → OR. (b) both plans chosen: should it pass? NO → XOR ('one only'). (c) late AND calling: should it escalate? YES — one escalation even if both triggers fire → OR. (c) is mis-joined because 'escalate once for one reason' sounds like pick-one (XOR), but the both-true case must NOT be refused — the customer who is late AND angry gets ONE escalation either way: OR's both-true TRUE, deduplicated downstream. The duel's question, not the prose's accent, decides.

**C3.** C3. Essay: the join that refuses plenty. Tell the chapter's story — the menu, the grey-out, the duel, the detector — and argue the thesis: that XOR completes the two-input family (both, at-least-one, exactly-one) and that its refusal at both-true is the market's only defence against the errors of plenty. Close with the detector's second job and the bridge to the combine.

> **Hint** — The story: the street-food menu greys out at both chosen — 'not a bug: the fourth tool'; the walk finds TRUE at the disagreements; the duel scores OR 3-1 (they differ only at the top); the detector reads the week (awning, queue, buns changed). The thesis: AND refuses scarcity, OR refuses nothing but emptiness, and only XOR refuses ABUNDANCE — the stacked discount, the double-booked van, the split payment: errors kindness cannot catch. The detector: the same disagreement pattern, reading then-vs-now — the join that notices. The bridge: four operations on the belt, and real rules are compounds — Chapter 5 stacks them.

## Revision

- XOR (exclusive OR): the join of two statements that is TRUE when EXACTLY ONE is true — one is good, both refused, neither refused.
- Three costumes: XOR in speech, p ⊕ q on paper, p ^ q in code — and the symbol exists to disambiguate what the word 'or' cannot.
- The four-case walk: T,T → F · T,F → T · F,T → T · F,F → F — TRUE at the disagreements, FALSE at the agreements.
- The disagreement cases: (T,F) and (F,T) — XOR's two TRUE lines; the join answers 'do they differ?'
- The one-case duel: XOR and OR agree in three cases and differ in exactly one — (T,T), the both-true line.
- The both-true question: 'should both count — pass or refuse?' One question, the join chosen, the ambiguity gone.
- The choice pattern: exactly one by design — one method, one slot, one leader, one discount.
- The refusal of plenty: the choice rule's signature — it refuses when TOO MUCH is chosen, the case every other join blesses.
- The top-row test: 'what happens if BOTH?' — a first-class review question, beside 'what if neither?'
- The one-method trace: refuses both edges (T,T and F,F), passes the two middles — the choice shape, whole.
- The difference detector: XOR on then-vs-now — TRUE means 'changed'; one value, no what, no when, no why.
- Differ-or-same: the detector's whole output — enough to trigger the alarm, never enough to explain it.
- Speech blurs it: the same word 'or' serves the till card (OR) and the menu (XOR); context carries what speech leaves out; ink must.
- Reading by the disagreement question: differ or same — menus, detectors, flags, one question each, no prose re-parsed.
- Checking with the agreement test: the edges must refuse, the middles pass — and the edge-wishes catch requirement errors.
- Parity preview: a stack of XORs is TRUE when an odd number of inputs are true — the even/odd habit, returning on joins.
- The belt: AND · OR · NOT · XOR lit · COMBINE next — four tools owned; the craft of stacking them is the last chapter.

## Engineering connection

FDE work (Forward Deployed Engineering): the both-true question is the cheapest requirement review in the book — every 'or', 'single', 'one of' and 'no double' in a customer meeting resolves by asking 'should both count?' and writing the answer as a join. The errors of plenty are the errors clients feel most (the stacked discount, the double-booked installer, the twice-billed invoice), and they are invisible to every test that does not walk the top row — so the exactly-one audit joins the discovery checklist, right beside the guard pattern. And when the client says 'pick one, but let them change their pick' — that is a choice rule plus state, and saying so in the meeting is what keeps day-two scope small.

Programming: radio buttons are XOR with a UI; checkboxes are OR. Every single-select field (country, plan, slot) is a choice rule the form engine enforces with grouping — and every 'select all that apply' is the generous join, one component apart. In code, ^ computes the disagreement, and the detector pattern (previous ^ current, or a XOR b for drift) powers diff checks, dirty-state flags ('form changed: initial ^ now') and cache invalidation. The untested top row is where doubles ship: the booking sold twice is always an OR that should have been an XOR, discovered by the only test that mattered — the one nobody wrote.

Data work: change-data-capture is the difference detector at scale — every sync engine compares snapshots and reports differ-or-same per field, and the parity stack (XOR across many fields) answers 'did anything change?' in one value before the expensive per-field diff runs. The both-true question governs merge semantics: 'keep the local OR the remote copy' (either satisfies, duplicates tolerated) versus 'exactly one source of truth per record' (the pick-one discipline that deduplication is). The audit trail's honest labelling rule is the detector's silence, kept: differ-or-same, said plainly; what, when and why from the readings, never from the join.

AI: routing rules are duels in disguise — 'answer from the cache OR the model' is OR (both available: pick one downstream), while 'use the fast model OR the accurate model' can be XOR (one model per request: never both billed). Guard rails that 'escalate if uncertain OR refused' want OR's both-true TRUE (one escalation even when both fire), and writing XOR there by accident drops the hardest cases silently. The drift detector (production inputs ^ training distribution) is the join that notices when the world changes under the model — one value, honestly labelled, and the investigation it triggers is every other tool's job.

Your next step in this module: Chapter 5 — Combining Logical Operations. Precedence, parentheses, compute inward: the four tools you own, stacked into the real conditions of the working world — the belt's last light, and the craft that makes the module a machine.

## Answer key

*Attempt every exercise before reading the answers — the attempt is the learning.*

**B1.** XOR is the join of two statements that is TRUE when exactly one of them is true — one is good, both is refused, neither is refused: the pick-one promise, made arithmetic. It is TRUE in exactly two of the four cases: (T,F) and (F,T) — the disagreements, where one input says true and the other says false. The agreements — both-true and both-false alike — pay nothing.

**B2.** The three costumes: speech — card XOR cash (or honestly: 'one or the other, not both'); paper — card ⊕ cash; code — card ^ cash. Computed at both-offered: card T, cash T → the inputs agree (both true) → XOR is FALSE — the sale cannot complete with both: pick one. The both-true case, the one OR blessed and the menu refuses: here it is the refusal, by design.

**B3.** The walk, all four lines: p T, q T → FALSE (both — refused: ONE means ONE). p T, q F → TRUE (exactly one). p F, q T → TRUE (exactly one). p F, q F → FALSE (neither). The TRUE cases in one phrase: the DISAGREEMENTS — exactly where the inputs differ. Read as a question, the join asks 'do they differ?' and TRUE is its yes.

**I1.** The duel, scored: (T,T) — OR says TRUE (both is allowed), XOR says FALSE (pick one): DIFFER. (T,F) — both TRUE: agree. (F,T) — both TRUE: agree. (F,F) — both FALSE: agree. Final score: three agreements, one difference — the both-true line. The deciding question: 'should both count — pass or refuse?' Asked at design time, on the both-true case, before any join is written: YES writes OR (the till card), NO writes XOR (the menu). The question's worth: it converts the vocabulary worry ('or means two things') into a one-case engineering decision — find the both-true situation, ask pass-or-refuse, write the join. Ten seconds per 'or', and the entire class of both-true bugs is deleted at the writing desk.

**I2.** The awning: then TRUE (up at opening), now FALSE (down) → the readings DISAGREE → the detector reports TRUE — changed. The investigation it triggers: check the wind, send the runner. The till: then TRUE, now TRUE → the readings AGREE → FALSE — unchanged, nothing to report. What it does not report: WHAT changed (the awning came down rather than was never up — only the reading pair says that), WHEN (between the two readings is the join's entire knowledge of time), and WHY (the wind, the weather, a customer — outside the algebra's jurisdiction). One value, honestly labelled: differ or same — and the follow-ups belong to other tools.

**I3.** The guard, written: conditions — morning slot (check the order), afternoon slot (check the order); join — XOR; prose beside it — 'pick one window'. As ink: morning ⊕ afternoon (code: morning ^ afternoon). The read-back, exactly-one question: 'does exactly one true pass this?' Morning only (T,F) → TRUE — the order books the morning. Afternoon only (F,T) → TRUE — the afternoon. Both (T,T) → FALSE — refused. Neither (F,F) → FALSE — no window, no booking. Yes: exactly one passes. The case that must refuse: both selected — (T,T), the double-booking the rule exists to kill. It is the top row, the case the agreement test makes mandatory: tested first, on purpose, in writing.

**C1.** The stack, verified: (T,T,T) — a ⊕ b: T and T agree → FALSE; then FALSE ⊕ c (T) → TRUE. Three trues, odd → TRUE. (T,T,F) — a ⊕ b = FALSE; FALSE ⊕ F = FALSE. Two trues, even → FALSE. (T,F,F) — a ⊕ b = TRUE (differ); TRUE ⊕ F = TRUE. One true, odd → TRUE. (F,F,F) — F ⊕ F = F; F ⊕ F = F. Zero trues, even → FALSE. The parity rule holds on every input tried: odd counts TRUE, even counts FALSE. The audit, stacked: the five-flag week with three changes (awning, queue, buns) — three TRUE inputs in the stack, an odd number → the whole stack reads TRUE: 'an odd number of things changed'. One value for the whole week — and the parity habit from Chapter 3 (count the coats) returns as a join habit (count the changes): the even/odd read, promoted twice.

**C2.** (a) 'Pay by card or wallet — whatever works': the both-true case — both methods available. Should the sale pass? YES (either satisfies; both working is a fine morning) → OR. (b) 'Choose the red or the blue plan — one only': the both-true case — both plans selected. Should it pass? NO ('one only' is the requirement's own words) → XOR, with 'pick one plan' in the prose. (c) 'Escalate if the order is late OR the customer calls': the both-true case — late AND calling. Should it escalate? YES — one escalation, not two, and certainly not zero: the angriest customer is the one whose ticket must never silently drop → OR. Why (c) is the trap: its prose smells like pick-one ('one escalation') and beginners join it XOR — which refuses the both-true case and drops the escalation exactly when BOTH triggers fire: the worst moment to go silent. The deduplication (one escalation, not two) belongs DOWNSTREAM, in the action; the JOIN must pass. The duel's question — not the prose's accent — decides: 'should both count?' means 'should both triggers still escalate?', and the answer is yes.

**C3.** The story: Friday's street-food menu prints 'Deal: soup OR salad — pick one', and the app's customiser greys out at both chosen. 'That is not a bug,' Dee says: 'that is the fourth tool.' The walk finds XOR's character — TRUE at the disagreements (T,F), (F,T), FALSE at the agreements (T,T), (F,F) — and the diff against OR scores the one-case duel: three agreements, one difference, the both-true line, where OR says TRUE and XOR says FALSE. The choice rules are named at the stall (one method, one window, one leader, one discount), the one-method payment is traced with both edges refused, and the difference detector reads the market week: awning, queue, buns — three honest TRUEs, differ-or-same, nothing more. The thesis, argued: the two-input family had both (AND — one permission in four cases) and at-least-one (OR — three permissions), and the market's third promise — exactly-one — fits neither: AND refuses the single choice, OR blesses the double. XOR completes the family, and its refusal at both-true is the only refusal in the belt that points UP: at abundance. The errors of plenty — the stacked discount, the double-booked van, the split payment, the seat sold twice — are the errors kindness cannot catch, because every other join treats more-true as better. Only XOR says what the one-method rule means: one, and ONLY one — and the market's honesty about abundance is priced in that single refused case. The detector's second job: the same disagreement pattern, reading then against now — the join that notices change, the trigger of every alarm, the headline of every diff, silent about what, when and why (those belong to the readings, the timestamps and the investigation). Two jobs, one shape: differ-or-same — and the learner who reads XOR by its question sees both jobs everywhere. The bridge, taken: four operations now on the belt — both, at-least-one, the swap, exactly-one — and real conditions are compounds of them: 'accept if (crate AND till) OR (preorder AND paid)'. Which join binds first? Where does the flip land? What computes when? — the three questions of Chapter 5, where the tools learn to work in one line, and the module's arithmetic becomes architecture.
