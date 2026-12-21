# What Is Logic?

> **Logic, Sets and Proof**
> **Module 1 — Foundations of Logic**
> Module 1 — Foundations of Logic · Chapter 1 of 5
> Learner: absolute beginner — very easy English throughout
> Builds on: Courses 1-3's habits — now the craft of reasoning itself
> Date: 4 December 2026 · Version 1.0 · Content authoring phase

## Learning objectives

By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.

- Say what logic IS: the craft of clear reasoning — statements that are true or false, combined by honest rules.
- Read a dashboard that speaks in TRUE and FALSE (StallLine's OPEN line) and say what it means.
- Explain why the app needs statements: a switch can only sit on two positions.
- Separate statements from opinions ('the buns sold out' vs 'the buns are the best').
- Name the word's history: Aristotle (~350 BCE, the syllogism), Boole (1854, logic becomes algebra), Shannon (1937, logic becomes circuits).
- Identify the rule inside StallLine: IF the crate has arrived AND the till is open, THEN orders are accepted.
- Take apart an argument: its premises and its conclusion.
- Say what VALID means: an argument whose conclusion follows from its premises by honest steps.
- State what logic is NOT: not opinion, not a new arithmetic — the grammar of reasoning.
- Walk the course's road: foundations (here) → operations → truth tables → conditionals and quantifiers → sets → proof.
- Start your logic notebook: three statements from your own day, each labelled true or false.

## Introduction

Course 3 gave the letters; this course gives the REASONING. Logic is the craft of clear thinking — statements that are TRUE or FALSE (never 'sort of'), and the rules for combining them honestly. The chapter opens with the stall going digital: Dee, an FDE engineer, arrives with StallLine — the market's online ordering app — and its dashboard speaks in exactly two words: OPEN: TRUE, OPEN: FALSE. Inside the app sit RULES ('if the crate has arrived AND the till is open, orders are accepted'), and every rule is logic wearing a switch.

## Starting from something familiar

Tuesday morning, and a visitor: Dee, an FDE engineer, laptop under one arm, with the thing Amara commissioned last month — StallLine, the market's online ordering app. The demo is short and strange: the dashboard shows one line — OPEN: TRUE — and beneath it, small grey rules: 'if the morning crate has arrived AND the till is open, orders are accepted'. 'The app does not do opinions,' Dee says. 'It only does statements — sentences that are TRUE or FALSE — and rules that decide from them. Your opening decision, written so a machine can run it.' Ben reads the rule twice and sees his own morning on the screen: crate arrives, till opens, orders flow. The app is the stall's logic, made visible.

The slate makes the second meeting. Amara's old stock argument sits chalked where it has lived for a season: 'The buns sold out by noon on Tuesday. Tuesday draws the market queue. So bake more for Tuesday.' Dee taps it: 'That is an ARGUMENT — statements feeding a conclusion. Premises, then a conclusion. It is a good one — the conclusion follows. The app's rules are arguments too, only faster.' Ben sees it: the market reasons all day (the queue, the stock, the promises on the cards), and nobody ever named the craft. Logic is the name — and like Course 2's columns and Course 3's letters, it can be done CAREFULLY: steps checked, conclusions earned, guesses caught.

And the craft has a history worth the telling. 'Aristotle, about 350 BCE, wrote the first rules of good reasoning — the syllogism: premises, conclusion,' Dee says, drawing a line on the whiteboard. 'In 1854, George Boole turned logic into algebra — true and false became values you can calculate with. And in 1937, Claude Shannon showed that Boole's algebra could run on SWITCHES — and every computer since is that idea, at scale.' The line on the whiteboard ends at StallLine's dashboard: OPEN: TRUE. The app is Aristotle's craft and Boole's algebra, running on Ben's stall. Logic is not new to the market — it is new to the market's NAME.

*We begin where the app begins: with the sentence that must be true or false.*

## Lesson 1 — The app that speaks in true and false

This lesson opens the door. StallLine's dashboard speaks in two words (TRUE, FALSE); the sentences behind it are STATEMENTS; and logic is defined — the craft of clear reasoning, with its history from Aristotle to the circuits inside every machine.

**Terms of this lesson**

**The dashboard — two words, no opinions** — StallLine's dashboard shows one line: OPEN: TRUE (or OPEN: FALSE). Two words, nothing between — no 'maybe', no 'sort of', no 'depends'. The dashboard's discipline is the course's first rule: a machine's world is built from sentences that are definitely TRUE or definitely FALSE, and every rule inside the app runs on those two values. The market's own sentences map onto it cleanly: 'the morning crate has arrived' (true or false — check the doorstep), 'the till is open' (true or false — look at the counter). The dashboard's honesty: it does not decide what is true — it REPORTS what the world made true.

- *Why it matters*: Because the two-word dashboard is logic's whole spirit in one image: reasoning begins by cutting the mush ('it's basically fine') into two clean values (TRUE, FALSE). The beginner's first habit is exactly this cut — take a working sentence and ask 'is it true or false HERE, today, in this market?' — and the app's dashboard makes the habit visible. The values are also the course's first DATA: everything from Module 2 (the connectives) to Module 3 (the truth tables) computes ON true and false, the way Course 3 computed on numbers.
- *Where you meet it*: Every app's status line (open/closed, online/offline, passed/failed); the market's own yes/no facts; the course's every statement.
- *How it works*: Read the dashboard three times, the world consulted each time: Monday — crate arrived, till open → OPEN: TRUE. Tuesday, pre-dawn — no crate yet → OPEN: FALSE. Tuesday, nine o'clock — crate in, till open → OPEN: TRUE. Two words, three mornings: the dashboard reports the world.
- *Connects to*: The statement (next chapter: the sentence, defined); the truth value (Chapter 3: the value, formalised); Module 2's Boolean values (TRUE and FALSE, computed with).

**The statement — a sentence that is true or false** — A STATEMENT is a sentence that is definitely TRUE or definitely FALSE — never both, never neither. 'The morning crate has arrived' is a statement (walk to the door: one answer). 'The buns are the best in the market' is NOT a statement (it is an OPINION — no doorstep check settles it). The test is the course's first sorting-tool: 'could I, in principle, check this?' — a check-able sentence is a statement; a matter of taste is not. Questions ('how many crates?'), commands ('open the till!'), and opinions ('lovely day') all fail the test — they are sentences, but not statements.

- *Why it matters*: Because the statement is logic's unit of material — everything the course builds (arguments, rules, tables, proofs) is built FROM statements, the way Course 3's expressions were built from numbers. The test (check-able or not) also does the beginner's most important separation on day one: opinions feel like statements because both are sentences, and mush creeps into reasoning exactly where an opinion snuck in wearing a statement's clothes. The market's split is clean: 'the buns sold out' (statement — the tray says so) vs 'the buns are the best' (opinion — the tray has no view).
- *Where you meet it*: Every rule and promise of the working world; the app's conditions; the course's every chapter.
- *How it works*: Sort six market-sentences with the test: 'the crate has arrived' (statement — check the door); 'it is Tuesday' (statement — the calendar); 'open the till' (command — no truth value); 'how many crates?' (question); 'the buns are the best' (opinion); 'the queue is longer than five' (statement — count it). Four statements, two not: the sorting-tool, run.
- *Connects to*: The dashboard (the statement, displayed); Chapter 2 (the statement, defined in full); Chapter 3's propositions (the statement with its truth value).

**Logic, defined — the craft of clear reasoning** — LOGIC, in one sentence: the craft of clear reasoning — of making statements, joining them honestly, and drawing conclusions that follow. The definition's three moves, all needed: MAKE statements (the material — true or false); JOIN them honestly (the connectives — and, or, not, if: Module 2's work); CONCLUDE (the arguments — conclusions that FOLLOW from the premises, not guesses beside them). The craft's promise: reasoning that can be CHECKED — step by step, the way Course 2's columns were checked — so a wrong step is findable and a right one is trustable.

- *Why it matters*: Because the definition gives the course its contract: nothing here will be taste ('I feel like the queue will come') — everything will be checkable (the premises are statements; the steps are honest; the conclusion follows). The learner who can SAY the definition owns the door, and every later chapter opens a room: the connectives (the joining), the truth tables (the joining made exact), the conditionals and quantifiers (the 'if' and the 'all'), the sets (the collections the statements are about), the proof (the conclusion earned beyond argument).
- *Where you meet it*: Every rule, argument, contract and condition of the working world; the app's rules; the course's whole road.
- *How it works*: Say the definition, then prove it small on the stall: MAKE ('the crate has arrived' — true today); JOIN ('the crate has arrived AND the till is open' — both true, so the join is true); CONCLUDE ('so StallLine accepts orders' — the conclusion follows from the rule). Three moves, one morning: the craft, felt.
- *Connects to*: The statement and dashboard (the material); the arguments (Lesson 2: the reasoning); the road (Lesson 3: the definition, developed).

**The word's story — Aristotle, Boole, Shannon** — The craft's history, in three stops: ARISTOTLE (~350 BCE) wrote the first systematic rules of reasoning — the SYLLOGISM (premises to conclusion: 'all buns in this tray are fresh; this bun is from the tray; so it is fresh') — logic as a discipline is born. GEORGE BOOLE (1854, The Laws of Thought) turned logic into ALGEBRA: true and false became values that can be calculated with (and, or, not becoming operations) — logic joins mathematics. CLAUDE SHANNON (1937) showed Boole's algebra could run on electrical SWITCHES — circuits that compute TRUE and FALSE — and every computer, phone and app since is that idea at scale. The line ends at StallLine's dashboard.

- *Why it matters*: Because the history explains why logic sits in a DIGITAL foundations course: the learner's phone is Aristotle's rules, Boole's algebra and Shannon's switches, stacked. The three stops also map the course's shape — Aristotle's arguments (Modules 1 and 4), Boole's algebra (Modules 2 and 3: logic you calculate with), Shannon's machines (the engineering connections throughout) — so the learner sees the syllabus as the history's next steps, not a list of topics. And the market's own dignity is restored: the stall reasoned for years; now it holds the name and the tools.
- *Where you meet it*: Every app and machine (Shannon's legacy); every mathematics course (Boole's); every honest argument (Aristotle's).
- *How it works*: Walk the three stops on the whiteboard, each with its gift: Aristotle (the argument's shape: premises → conclusion), Boole (true and false as values: TRUE AND FALSE = FALSE), Shannon (the switch: OPEN: TRUE is a voltage). Then the line's end: StallLine's dashboard — 'the market's new tool is 2,400 years old, and 90 years electric.'
- *Connects to*: The definition (the craft, named); Module 2-3 (Boole's algebra, worked); the engineering connections (Shannon's machines).

![Figure 1.1 — The app that speaks in true and false: StallLine's dashboard (OPEN: TRUE — two words, no opinions); the statement-test sorting the market's sentences ('the crate has arrived' — statement; 'the buns are the best' — opinion); the definition ('logic: the craft of clear reasoning — statements made, joined honestly, conclusions that follow'); and the history's three stops (Aristotle ~350 BCE — the syllogism; Boole 1854 — logic becomes algebra; Shannon 1937 — logic becomes circuits).](../../../scripts/assets/lg_m1_ch1_fig1_dashboard.png)

*Figure 1.1 — The app that speaks in true and false: StallLine's dashboard (OPEN: TRUE — two words, no opinions); the statement-test sorting the market's sentences ('the crate has arrived' — statement; 'the buns are the best' — opinion); the definition ('logic: the craft of clear reasoning — statements made, joined honestly, conclusions that follow'); and the history's three stops (Aristotle ~350 BCE — the syllogism; Boole 1854 — logic becomes algebra; Shannon 1937 — logic becomes circuits).*

> **How to read this figure** — ["Reading the picture: the left panel is the dashboard — StallLine's screen drawn (OPEN: TRUE large), the grey rule beneath ('if crate AND till, orders accepted'), and the two-word discipline printed ('no maybe, no sort-of, no depends').", "Read the centre panel as the sort: six market-sentences with the check-test applied — four statements ('the crate has arrived', 'it is Tuesday', 'the till is open', 'the queue is longer than five') and two not ('open the till!' — a command; 'the buns are the best' — an opinion).", "Use the right panel as the story: three word-cards on a line — ARISTOTLE (~350 BCE: the syllogism — premises, conclusion), BOOLE (1854: logic becomes algebra — TRUE and FALSE as values), SHANNON (1937: logic becomes circuits — switches) — the line ending at the dashboard, and the definition printed beneath: 'logic: the craft of clear reasoning.'"]

### Exercise — Dashboard, statements, the story

Part one: read StallLine's dashboard on three described mornings and say what the world made true. Part two: sort six sentences from your own day into statements and not-statements (the check-test, applied aloud). Part three: walk the history's three stops, each with its one-line gift.

> **Hint** — Part one: Monday (crate + till) → OPEN: TRUE; pre-dawn Tuesday (no crate) → OPEN: FALSE; nine o'clock Tuesday → OPEN: TRUE. Part two: 'my kettle is on' (statement); 'what time is it?' (question); 'close the door' (command); 'the bus is late' (statement); 'this soup is lovely' (opinion); 'the parcel came' (statement). Part three: Aristotle — the argument's shape; Boole — TRUE/FALSE as values; Shannon — switches and circuits.

> **Worked solution** — ["The dashboard: Monday — the crate arrived and the till is open, so the rule fires: OPEN: TRUE. Pre-dawn Tuesday — no crate, so the rule's first condition fails: OPEN: FALSE. Nine o'clock Tuesday — crate in, till open: OPEN: TRUE. Two words, three mornings — the dashboard reports what the world made true, and the world decides.", "The sort (my day): 'my kettle is on' — statement (look at the light); 'what time is it?' — question (no truth value); 'close the door' — command; 'the bus is late' — statement (the timetable says); 'this soup is lovely' — opinion (taste, no check); 'the parcel came' — statement (the doorstep). Three statements, three not — the test run on my own world.", 'The history: Aristotle (~350 BCE) gave reasoning its SHAPE — premises feeding a conclusion, checkable step by step. Boole (1854) gave it ALGEBRA — TRUE and FALSE as values you compute with, the way Course 3 computed with numbers. Shannon (1937) gave it a BODY — switches that hold TRUE and FALSE, and every machine since. The three stops end at the dashboard: OPEN: TRUE is all three, running on the stall.']

## Lesson 2 — Why the stall needs logic: rules, arguments, validity

The door is open; this lesson shows the need. The RULE inside StallLine (if... then...), the ARGUMENT on the slate (premises feeding a conclusion), and the craft's point: VALID reasoning — conclusions that follow, checked step by step — against opinion and guess.

**Terms of this lesson**

**The rule inside the app — IF this AND that, THEN orders** — StallLine's grey rule reads: 'if the morning crate has arrived AND the till is open, THEN orders are accepted.' Its anatomy, named: the CONDITIONS (the crate has arrived; the till is open — two statements), the JOIN (AND — both must hold), and the ACTION (orders accepted — what fires when the join is true). The rule is logic in working clothes: conditions made of statements, joined by a connective, deciding an outcome. The market runs on dozens ('if the queue is longer than five AND the awning is up, call the runner'; 'if the buns are sold out, show sold out on the card').

- *Why it matters*: Because the rule is the beginner's first bridge from sentences to REASONING: a rule is a promise about what follows from what — and the promise can be checked (feed the conditions, watch the outcome). Every app the learner will ever use is such rules, stacked; every procedure in the working world is such rules, written. And the rule previews the course's spine: Module 2 works the joins (AND, OR, NOT), Module 3 makes them exact (truth tables), Module 4 formalises the IF...THEN (the conditional).
- *Where you meet it*: Every app's conditions and actions; the market's opening decision and stock rules; every procedure's 'if... then...'.
- *How it works*: Read StallLine's rule aloud, anatomy named: conditions ('the crate has arrived', 'the till is open'), join (AND — both must hold), action ('orders accepted'). Then trace one morning: crate TRUE, till TRUE → the join TRUE → orders accepted. The rule, run.
- *Connects to*: The statements (the conditions' material); Module 2's AND (the join); Module 4's conditionals (the IF...THEN, formalised).

**The argument — premises feeding a conclusion** — An ARGUMENT is a set of statements (the PREMISES) offered in support of another statement (the CONCLUSION). Amara's slate carries the market's classic: 'The buns sold out by noon on Tuesday. (premise 1) Tuesday draws the market queue. (premise 2) So bake more for Tuesday. (conclusion)'. The argument's shape is the arrow: premises → conclusion. The parts' test: the premises are offered as TRUE (each is a statement — check-able); the conclusion is claimed FROM them (the word 'so' is the argument's hinge). Arguments are everywhere once named: the price-card promise, the stock order, the runner's call.

- *Why it matters*: Because naming the argument converts vague 'reasoning' into parts that can be CHECKED: is each premise true? does the conclusion follow? The two questions are the course's whole business (Chapter 2: the premises; Module 4: the following; the proof-modules: the earning). The beginner who can label premises and conclusion has taken the first step from having opinions to MAKING cases — and the stall's slate proves the craft was always there, waiting for its name.
- *Where you meet it*: Every stock order and price-card promise; the working world's cases and recommendations; every proof (the argument, perfected).
- *How it works*: Dissect the slate's argument, parts labelled: premise 1 ('sold out by noon Tuesday' — a statement, checkable against the tray), premise 2 ('Tuesday draws the queue' — a statement, checkable against the season's counts), conclusion ('bake more for Tuesday' — claimed FROM them, the 'so' hinging it). The arrow, drawn.
- *Connects to*: The statements (the premises' material); validity (next concept: the following); the proof-modules (the argument, perfected).

**Valid and invalid — the conclusion must follow** — An argument is VALID when the conclusion FOLLOWS from the premises — if the premises are true, the conclusion cannot be false. The slate's argument is valid (sold out + Tuesday draws the queue → bake more: the conclusion is the natural, honest next step). An INVALID argument has a gap: the conclusion does not follow, even if the premises are true. The classic invalid shape: 'The queue came on Tuesday. The awning was up on Tuesday. So the awning BRINGS the queue.' — true premises, a leap between them (the awning may be up every day; Tuesday may bring the queue itself). Validity is about the STEPS, not the beliefs: an invalid argument can contain only true sentences and still be bad reasoning.

- *Why it matters*: Because validity is the craft's quality-control — the difference between reasoning and rationalising: the beginner's eye asks 'do I believe the conclusion?' (the wrong question — conclusions can be true for bad reasons); the trained eye asks 'DO the premises make the conclusion unavoidable?' (the right one). The invalid example also teaches the honest catch: true premises + a leap = a guess wearing an argument's clothes — and Course 4 exists so the learner can find every such gap, first on the stall, later in proofs.
- *Where you meet it*: Every case made at work; every recommendation; the news and advertising the learner reads daily.
- *How it works*: Test two arguments, the right question asked: the slate's (premises true, conclusion follows — VALID) and the awning-leap ('awning up' + 'queue came' → 'awning brings queue': premises true, conclusion NOT forced — INVALID: the awning is up daily; Tuesday itself draws the queue). The question said aloud: 'do the premises make it unavoidable?'
- *Connects to*: The argument (the parts); the course's checking-habit (the steps, run); Module 4's conditionals (the following, formalised); the proof-modules (validity, perfected).

**The checking habit — reasoning run like a column** — The chapter's working habit, Course 2's discipline carried into reasoning: arguments are CHECKED like sums. The check, in three beats: (1) THE PREMISES — is each one a statement (checkable) and actually true here? (2) THE FOLLOWING — does the conclusion follow, or is there a leap? (3) THE ALTERNATIVES — could the conclusion be false while the premises hold? (the leap-finder). The habit's promise: bad reasoning becomes FINDABLE — the way a wrong carry was findable in Course 2's columns. The market's slate passes the check; the awning-leap fails beat 3 (the alternatives exist) — and finding the failure is the craft working, not failing.

- *Why it matters*: Because the checking habit is what makes logic a SKILL rather than a vibe: the learner who runs the three beats on their own reasoning finds their own gaps before the world does — and the habit transfers whole to the proof-modules (where every step is checked, none skipped). The Course 2 echo is deliberate: the learner already knows how to check work honestly (estimate, compute, compare); logic only changes what is checked (the following, not the carrying).
- *Where you meet it*: Every argument the learner makes or hears; the course's every module; the working world's reviews and sign-offs.
- *How it works*: Run the three beats on the awning-leap, failures named: premises — both true ✓; following — the conclusion does not follow from those two alone ✗; alternatives — the awning is up every day, and Tuesday may bring the queue itself ✗. Two beats fail: the argument is invalid, and now it is FINDABLE — the habit, working.
- *Connects to*: Course 2's three beats (the checking instinct); validity (the checked property); the proof-modules (the habit, formalised).

![Figure 1.2 — Why the stall needs logic: StallLine's rule with its anatomy named (conditions: 'the crate has arrived', 'the till is open'; the join: AND; the action: orders accepted); the slate's argument dissected (premises 1-2, conclusion, the 'so' hinge); the valid and the invalid (the awning-leap: true premises, a gap between); and the checking habit's three beats (premises · following · alternatives).](../../../scripts/assets/lg_m1_ch1_fig2_rule.png)

*Figure 1.2 — Why the stall needs logic: StallLine's rule with its anatomy named (conditions: 'the crate has arrived', 'the till is open'; the join: AND; the action: orders accepted); the slate's argument dissected (premises 1-2, conclusion, the 'so' hinge); the valid and the invalid (the awning-leap: true premises, a gap between); and the checking habit's three beats (premises · following · alternatives).*

> **How to read this figure** — ["Reading the picture: the left panel is the rule — StallLine's grey rule drawn with its anatomy labelled (CONDITIONS → JOIN → ACTION) and one morning traced (crate TRUE, till TRUE → join TRUE → orders accepted).", "Read the centre panel as the slate: Amara's stock argument with its parts labelled (premise 1, premise 2, conclusion — the 'so' circled as the hinge), and the arrow drawn beneath (premises → conclusion).", "Use the right panel as the test: the valid argument ticked (the conclusion follows) beside the awning-leap crossed ('the awning BRINGS the queue' — true premises, a leap: the awning is up daily, Tuesday draws the queue itself), and the three beats printed beneath (premises · following · alternatives) with the leap's failures flagged."]

### Exercise — Rule, argument, validity

Part one: write one rule from your own day in StallLine's shape (conditions, join, action) and trace one case through it. Part two: dissect one argument from your week — premises labelled, conclusion found, the hinge-word circled. Part three: run the three beats on it — and on one deliberately-invalid argument you construct.

> **Hint** — Part one: e.g., 'if the kettle is on AND the mug is clean, tea is possible' — kettle TRUE, mug TRUE → tea possible. Part two: e.g., 'the parcel came Tuesday. The neighbour signed. So the neighbour has my parcel.' Part three: the beats on yours; then the invalid one ('the neighbour signed Tuesday. The neighbour likes biscuits. So the neighbour took a biscuit from my parcel' — a leap: signing ≠ opening).

> **Worked solution** — ["The rule (example): conditions — 'the kettle is on', 'the mug is clean'; join — AND (both must hold); action — 'tea is possible'. Trace: kettle TRUE, mug TRUE → join TRUE → action fires. The app's shape, run on my kitchen.", "The argument (example): premise 1 — 'the parcel came Tuesday' (statement: the doorstep says); premise 2 — 'the neighbour signed' (statement: the slip says); conclusion — 'the neighbour has my parcel' (claimed FROM them; 'so' hinges). Both premises are statements; the conclusion follows honestly — a valid little argument.", 'The beats: on mine — premises true ✓, following ✓ (signed for = has it), alternatives ✗ none that break it: VALID. On the constructed one — premises true ✓ (signed; likes biscuits), following ✗ (signing ≠ opening), alternatives ✓ exist (the neighbour may never have opened it): INVALID — and the failure is findable at beat 3. The habit, working.']

## Lesson 3 — The boundaries and the road: what logic is not, and the notebook

The need is shown; this lesson draws the boundaries. Logic is NOT opinion and NOT a new arithmetic — it is the grammar of reasoning, running on checkable sentences. What it GIVES: clarity, the app's rules, and one day PROOF. The chapter closes with the course's road walked and Ben's first logic notebook opened — three statements, labelled.

**Terms of this lesson**

**What logic is NOT — no opinions, no new arithmetic** — The boundary, drawn plainly: logic does not deal in OPINIONS ('the buns are the best' is outside its jurisdiction — no check settles taste), and it introduces NO new arithmetic — TRUE and FALSE are values, but the course's computing with them (Module 2) is its own small algebra, not Course 2's columns returning. Logic is the GRAMMAR of reasoning: it does not supply the facts (the market does that — the counts, the tray, the doorstep) and it does not replace judgment (Amara still decides what to bake); it supplies the SHAPE — statements, joins, and following — so whatever facts and judgment supply can be combined without a gap.

- *Why it matters*: Because the boundary prevents the two beginner-dreads: 'logic will judge my tastes' (it will not — opinions are outside) and 'logic is a scary new maths' (it is the same checking-habit, wearing a new subject). The boundary also sets the division of labour honestly: the market supplies TRUE sentences and goals; logic ensures the road between them has no holes. The learner who owns this never fears the subject — and never feeds it an opinion by mistake.
- *Where you meet it*: The learner's confidence; the working world's division (facts + judgment + shape); the course's every module.
- *How it works*: Test the boundary twice: an opinion fed to logic ('the buns are the best') — the test returns NOT A STATEMENT: outside, politely. A rule run with true statements ('crate AND till → orders') — logic's job, done. The sentence: 'logic supplies the shape; the market supplies the facts.'
- *Connects to*: The statement-test (the boundary's tool); the checking habit (the shape); the definition (the grammar, named).

**What logic gives — clarity, the app, and one day proof** — The gifts, named: CLARITY (sentences sorted — statements from opinions; arguments from guesses; the mush cut into TRUE/FALSE); THE APP (StallLine's rules ARE logic — the learner now reads every machine's conditions and knows what they promise); and PROOF (the course's title promises it: by the later modules, conclusions will be EARNED — every step checked, no gaps, the argument's arrow made iron). The gifts' shape: clarity is daily, the app is already here, proof is the destination — three gifts, one road.

- *Why it matters*: Because the gifts answer the learner's fair question ('why learn this?') in the learner's own world: clarity is needed every market day (the slate, the cards, the calls); the app is on the counter (its rules readable at last); and proof is the standard the later courses and the working world demand (the analyst's claim, the engineer's fix, the scientist's result — all earned, not asserted). The learner who names the three gifts owns the motivation for every technique to come.
- *Where you meet it*: Every working day (clarity); every app (the rules); the course's destination (proof).
- *How it works*: Name the gifts on the stall: clarity — the slate's argument, now labelled and checkable; the app — StallLine's rule, readable and traceable; proof — the destination flagged on the road-walk. Three gifts, pointed at three places.
- *Connects to*: The checking habit (clarity's tool); StallLine (the app's rules); the course's title (proof, promised).

**The course's road — from foundations to proof** — The road ahead, drawn: Module 1 (this one) — the foundations (statements, truth values, negation: WHAT the material is); Module 2 — the operations (AND, OR, NOT, XOR: the joins); Module 3 — the truth tables (the joins made exact: every case computed) and the equivalence laws; Module 4 — the conditionals and quantifiers (IF...THEN, all and some); Module 5 — the sets (the collections the statements are about); and then the PROOF modules (the title's promise: conclusions earned). Each module opens a room in the definition's house — and this chapter built the doorway.

- *Why it matters*: Because the road-map converts a course into a journey: the learner leaving Chapter 1 knows not just what logic is but where it goes — and each module's arrival will feel like the road's next step. The map also orders the effort honestly: the foundations and operations are the walking legs; the tables and conditionals are the running; the sets and proofs are the craft. The learner who can SAY the road ('statements, joins, tables, ifs, collections, proofs') owns the course's shape.
- *Where you meet it*: The course's structure; the learner's expectations; every module's opening (the road, retold).
- *How it works*: Walk the road aloud, one phrase per module: 'statements and truth — here; the joins — M2; the tables — M3; the ifs and the alls — M4; the collections — M5; the proofs — the destination.' Then place today's dashboard on the road: 'OPEN: TRUE is Module 1's artifact — by M3 it computes; by the end, it proves.'
- *Connects to*: This chapter (the doorway); every module ahead (the rooms); Courses 1-3 (the ground the road stands on).

**The logic notebook — three statements, labelled** — The chapter's close: Ben's first logic notebook — a page with three statements from his own day, each labelled TRUE or FALSE with the check that settled it: 'the crate arrived (TRUE — the doorstep)'; 'it is Tuesday' (FALSE — the calendar, Wednesday); 'the queue passed five (TRUE — counted at eight)'. The notebook's disciplines: statements only (the test run on each), values from the WORLD (not from hope), and the check noted beside each (what settled it). The notebook's life: it grows all course — joins in Module 2, tables in Module 3, ifs in Module 4 — the learner's own material, carried forward.

- *Why it matters*: Because the notebook makes the craft PERSONAL from day one: the learner who labels their own sentences (not the textbook's) owns the material, and the noted checks build the habit (the value comes from the world). The notebook also solves the later modules' teaching problem: truth tables and conditionals land on sentences the learner already holds true or false — their own examples — so every new technique arrives on familiar ground. The notebook is the course's second artifact-habit (after Course 3's wall): the page that grows.
- *Where you meet it*: The learner's notebook; every later module (the material reused); the working world's lab-notebook (the same discipline).
- *How it works*: Open the notebook, three entries made properly: the sentence (statement-tested), the value (world-checked), the check noted ('TRUE — the doorstep'). Then the notebook-sentence: 'three statements today; by Module 3, a truth table of my own; by the proofs, an argument of my own — earned.'
- *Connects to*: The statement-test (the notebook's entry rule); the truth values (the labels); every later module (the notebook, growing).

![Figure 1.3 — The boundaries and the road: what logic is NOT (opinions — outside; no new arithmetic — the same checking habit, new subject) against what it GIVES (clarity · the app's rules · proof); the course's road (M1 foundations → M2 operations → M3 truth tables → M4 conditionals and quantifiers → M5 sets → proof); and Ben's first notebook — three statements, each labelled with the world's check ('the crate arrived — TRUE: the doorstep').](../../../scripts/assets/lg_m1_ch1_fig3_road.png)

*Figure 1.3 — The boundaries and the road: what logic is NOT (opinions — outside; no new arithmetic — the same checking habit, new subject) against what it GIVES (clarity · the app's rules · proof); the course's road (M1 foundations → M2 operations → M3 truth tables → M4 conditionals and quantifiers → M5 sets → proof); and Ben's first notebook — three statements, each labelled with the world's check ('the crate arrived — TRUE: the doorstep').*

> **How to read this figure** — ["Reading the picture: the left panel is the boundary — a two-column card: NOT ('opinions: no check settles them — outside; no new arithmetic: the checking habit, new subject') against GIVES ('clarity · the app's rules · proof — the title's promise'), with one test run ('the buns are the best' — NOT A STATEMENT: politely outside).", "Read the centre panel as the road: six milestone-stones — FOUNDATIONS (M1, 'you are here'), OPERATIONS (M2), TRUTH TABLES (M3), IFS AND ALLS (M4), SETS (M5), PROOF (the destination, flagged) — the road-walk beneath ('statements, joins, tables, ifs, collections, proofs').", "Use the right panel as the notebook: three entries drawn — 'the crate arrived — TRUE (the doorstep)', 'it is Tuesday — FALSE (the calendar: Wednesday)', 'the queue passed five — TRUE (counted at eight)' — and the growth-arrow beneath ('by M3: a truth table of my own; by the proofs: an argument earned')."]

### Exercise — Boundary, gifts, notebook

Part one: test the boundary — feed logic one opinion and one statement, and say exactly what happens to each. Part two: name the three gifts on cases from your own week. Part three: open your logic notebook — three statements from your day, each with its value and the check that settled it.

> **Hint** — Part one: the opinion ('this app is nice') — NOT A STATEMENT: outside; the statement ('my parcel arrived') — checkable: inside, labelled. Part two: clarity (a meeting sentence sorted); the app (any status line read); proof (a claim you'd want EARNED). Part three: e.g., 'my kettle is on — TRUE (the light)'; 'it is Friday — FALSE (Thursday)'; 'the inbox is empty — FALSE (twelve unread)'.

> **Worked solution** — ["The boundary, tested: the opinion — 'this app is nice' fails the check-test (no doorstep, no calendar: taste), so logic returns NOT A STATEMENT and stops: outside, politely, no judgment made. The statement — 'my parcel arrived' passes (checkable), takes its value from the world (TRUE — the doorstep), and logic works with it freely. The division of labour, felt.", "The gifts (my week): clarity — the meeting's 'basically fine' cut into statements ('the build passed' TRUE; 'the client signed' FALSE — two facts where one mush was); the app — the banking app's 'PAYMENT SENT: TRUE' now readable as a rule's outcome; proof — the sprint-report's 'the bug is fixed' is exactly the kind of claim I want EARNED, step by step. Three gifts, three real places.", "The notebook: 'my kettle is on — TRUE (the light is green)'; 'it is Friday — FALSE (the calendar: Thursday)'; 'the inbox is empty — FALSE (twelve unread — counted)'. Three statements, three world-checked values, three noted checks — the page opened, the habit begun: by Module 3, a truth table of my own; by the proofs, an argument earned."]

## Terminology

Every new word from this chapter, in one place, defined in easy English. The vocabulary is small on purpose — logic, statement, truth value, argument, valid — because these are the load-bearing words of the whole course, used in these exact ways from here to the proofs.

| Term | Meaning |
| --- | --- |
| Logic | The craft of clear reasoning: statements made, joined honestly, conclusions that follow — checkable step by step. |
| Statement | A sentence that is definitely TRUE or definitely FALSE — checkable, never both, never neither. Logic's unit of material. |
| Opinion | A sentence of taste ('the buns are the best') — no check settles it: a sentence, but not a statement. |
| Truth value | The value a statement takes HERE: TRUE or FALSE — decided by the world, reported by the dashboard. |
| StallLine | The market's online ordering app (Dee's build) — its dashboard speaks in TRUE and FALSE; its rules are logic wearing switches. |
| Dashboard | The app's status line: OPEN: TRUE / OPEN: FALSE — two words, no opinions; it reports the world, it does not decide it. |
| Rule (if...then) | A promise about what follows: conditions + join + action — 'if crate AND till, orders accepted'. The app's logic, working clothes. |
| Condition | A statement a rule requires: 'the crate has arrived' — checkable, TRUE or FALSE here. |
| Argument | Statements (premises) offered in support of a conclusion — the arrow: premises → conclusion. |
| Premise | A statement offered as true in support of the conclusion — the argument's input. |
| Conclusion | The statement claimed FROM the premises — the argument's output, hinged by 'so'. |
| Valid | An argument whose conclusion follows: if the premises are true, the conclusion cannot be false. About the STEPS, not the beliefs. |
| Invalid (the leap) | True premises with a gap between them and the conclusion — a guess wearing an argument's clothes. |
| Syllogism | Aristotle's argument-shape: premises feeding a conclusion, checkable — logic's first named form (~350 BCE). |
| Boole (1854) | George Boole turned logic into algebra — TRUE and FALSE as values you compute with. Logic joins mathematics. |
| Shannon (1937) | Claude Shannon showed Boole's algebra runs on switches — circuits computing TRUE and FALSE: every machine since. |
| The three beats (checking) | Premises (statements? true?) · Following (does it follow?) · Alternatives (could the conclusion fail anyway?) — reasoning run like a column. |

## Worked examples

The worked examples run the stall's first logic: the dashboard read (a statement's truth value taken from the world); the stock argument (premises to conclusion, tested); and StallLine's rule read aloud — the logic inside the app, made plain.

### Worked example 1 — The dashboard read

Three mornings, three dashboard lines: Monday 9am (crate arrived, till open); Tuesday 5am (no crate); Tuesday 9am (crate arrived, till open). Take each truth value from the world and say what the dashboard shows.

1. Monday 9am: check the world — the crate is on the doorstep (TRUE), the till is open (TRUE). The rule's join holds: OPEN: TRUE.
2. Tuesday 5am: the crate has not come (FALSE) — the join fails on its first condition, whatever the till says: OPEN: FALSE.
3. Tuesday 9am: the crate arrived overnight (TRUE), the till opened (TRUE): OPEN: TRUE.
4. The verdict: three reads, one discipline — the dashboard never guesses; it reports what the world made true. The truth value comes FROM the check, never from hope.

### Worked example 2 — The stock argument, dissected and tested

Amara's slate: 'The buns sold out by noon on Tuesday. Tuesday draws the market queue. So bake more for Tuesday.' Dissect the argument, then run the three beats.

1. The dissection: premise 1 — 'the buns sold out by noon on Tuesday' (a statement: the tray says); premise 2 — 'Tuesday draws the market queue' (a statement: the season's counts); conclusion — 'bake more for Tuesday' (claimed FROM them; 'so' hinges).
2. Beat 1 (the premises): both are statements — checkable, and true on the record ✓.
3. Beat 2 (the following): the conclusion follows — sold out + the queue's cause = bake more; no gap between premises and conclusion ✓.
4. Beat 3 (the alternatives): could 'bake more' fail while the premises hold? No honest alternative breaks it ✓. VERDICT: VALID — the slate's reasoning, now certified.

### Worked example 3 — StallLine's rule, read aloud (the chapter's capstone)

The app's grey rule: 'if the morning crate has arrived AND the till is open, THEN orders are accepted.' Read it with its anatomy, trace two mornings through it, and state what kind of thing the rule is.

1. The anatomy: conditions — 'the morning crate has arrived', 'the till is open' (two statements, each checkable); the join — AND (both must hold); the action — 'orders are accepted' (what fires when the join is true).
2. The traces: Monday 9am — crate TRUE, till TRUE → join TRUE → orders accepted. Tuesday 5am — crate FALSE → join FALSE → orders NOT accepted (the till's TRUE cannot save it: AND demands both).
3. The kind of thing it is: an argument-shaped promise — 'if the conditions, then the action' — logic in working clothes, running on a switch. Aristotle's shape, Boole's values, Shannon's switches: the market's new tool, 2,400 years old and 90 years electric.
4. The verdict: the rule is readable, traceable, and checkable — the app's logic is the learner's logic now. The road's next step (Module 2) works the joins: AND, OR, NOT, XOR.

## Visual learning

Three pictures carry the chapter, and they are the dashboard, the rule, and the road. The first is StallLine speaking in two words and the statement-test sorting sentences. The second is the rule's anatomy and the argument dissected. The third is the boundary (no opinions, no new arithmetic), the road to proof, and the notebook opened.

- **Figure 1.1** (Lesson 1): The dashboard (OPEN: TRUE — two words, no opinions); the statement-test (six market-sentences sorted); the definition ('logic: the craft of clear reasoning'); the history's three stops (Aristotle ~350 BCE · Boole 1854 · Shannon 1937).
- **Figure 1.2** (Lesson 2): The rule's anatomy (conditions → join → action, one morning traced); the slate's argument dissected (premises, conclusion, the 'so' hinge); valid vs invalid (the awning-leap); the checking habit's three beats.
- **Figure 1.3** (Lesson 3): The boundary (NOT opinions, NOT new arithmetic vs GIVES clarity, the app, proof); the course's road (foundations → operations → tables → ifs and alls → sets → proof); the notebook (three statements, world-checked, labelled).

## Practical application

- Read three status lines on the machines around you (OPEN: TRUE, ONLINE: FALSE, SENT: TRUE) and say what world-fact each reports.
- Sort six sentences from your day into statements and not-statements — the check-test, applied aloud.
- Dissect one argument you hear this week (a recommendation, a news claim): premises labelled, conclusion found, the hinge-word circled.
- Run the three beats on it — and catch one deliberate leap you construct yourself.
- Open your logic notebook: three statements, each with its value and the check that settled it.

## Common mistakes

| Mistake | Why it happens | The fix |
| --- | --- | --- |
| The opinion smuggled in: 'the buns are the best, so buy them' treated as reasoning. | The opinion wears a statement's clothes (both are sentences), so it slips into arguments unnoticed — and no check can settle it, which makes the whole argument uncheckable. Logic stops at 'not a statement', and the argument has no true foundation to stand on. | The check-test at the door: every premise must pass ('could I check this?' — the tray, the calendar, the counter). 'The buns are the best' fails (taste) — rephrase to a statement ('the buns sold out by noon') or drop the claim. Opinions are not wrong; they are OUTSIDE — and arguments built on them cannot be checked at all. |
| The dashboard argued with: 'OPEN: FALSE, but we're basically open — let it slide.' | The world's report is treated as negotiable: the dashboard says FALSE, the feeling says 'basically', and the mush wins. But the value came from a check (no crate), and arguing with the check is arguing with the world — the app (and every later truth table) computes on the REPORTED value, not the hoped one. | The report-then-fix discipline: accept the value the world made (OPEN: FALSE — no crate), then fix the world (order the crate) — never the report. The sentence: 'the value is the world's; the fix is yours.' Fudging the value poisons every rule that reads it. |
| The leap ridden: 'the awning was up and the queue came, so the awning brings the queue.' | True premises are mistaken for a valid argument: the eye checks the sentences (both true!) and skips the FOLLOWING (does the conclusion follow?). The gap between 'both happened' and 'one caused the other' is exactly where bad reasoning lives. | Beat 3, always: ask 'could the conclusion be false while the premises hold?' — the awning is up every day; Tuesday may bring the queue itself: the alternatives exist, so the leap is found. The three beats (premises · following · alternatives) are the habit; skip none. |
| The conclusion believed because it's pleasant: 'we'll be busy Saturday, so no need to order.' | Belief in the conclusion is mistaken for its proof: the conclusion feels right (a quiet Saturday would be nice), so the argument is never checked. But conclusions can be true for bad reasons and false for good ones — the validity question ('do the premises force it?') is independent of the wish. | The question-swap: replace 'do I like the conclusion?' with 'do the premises make it unavoidable?' — run the beats even on pleasant conclusions. The craft's promise: pleasant conclusions earn their truth like every other — and unpleasant ones get a fair hearing too. |
| The notebook fed with hopes: 'it is Friday — TRUE (I hope).' | The truth value is taken from wish instead of world: the notebook fills with hoped-for labels, and the later modules (tables, conditionals) compute on values that were never checked — the learner's own material, corrupted at the source. | The world-check rule: every label carries its check ('FALSE — the calendar says Thursday'). No check, no label: leave the entry blank until the world is consulted. The notebook's honesty is the course's honesty — it starts here. |
| The road forgotten: Module 1 treated as isolated facts ('dashboard, rule, history — done'). | The chapter is read as a list of items rather than the road's first mile — so Module 2's connectives arrive feeling like a new subject instead of the joins of the statements already collected. The road-map exists to prevent exactly this fragmentation. | The road-walk, spoken: 'statements and truth — here; the joins — M2; the tables — M3; the ifs and the alls — M4; the collections — M5; the proofs — the destination.' Then the positioning: 'my notebook's statements are the material M2 will join.' The chapter ends on the road, not on the list. |

## Guided practice

### Activity 1 — The sorting floor (10 minutes)

Collect ten sentences from your day (notes, messages, signs, speech) and run the check-test on each: statement or not? Label the statements' values from the world. The activity is done when every sentence is sorted and every value carries its check.

### Activity 2 — The argument clinic (10 minutes)

Take one argument from your week (a recommendation, a plan, a claim) and dissect it: premises labelled, conclusion found, the hinge-word circled. Then run the three beats — premises, following, alternatives — and give a verdict with the reason.

### Activity 3 — The notebook opened (15 minutes, the chapter's artifact)

Open your logic notebook: three statements from your day, each entry with four parts — the sentence, the check-test passed, the value from the world, the check noted. Then walk the course's road aloud and say what Module 2 will do with your three statements.

## Exercises

Nine questions, easy to hard — the dashboard, the argument, the road — tested from sorting to dissecting to notebook-keeping. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.

**B1.** B1. Sort six sentences (statement or not, the test applied): 'the kettle is on'; 'what time is it?'; 'close the door'; 'the bus is late'; 'this soup is lovely'; 'the parcel came'.

> **Hint** — Statement (the light), question, command, statement (the timetable), opinion (taste), statement (the doorstep).

**B2.** B2. Read the dashboard: crate TRUE, till TRUE — what does StallLine show? Crate FALSE, till TRUE — what, and why?

> **Hint** — Both TRUE → the join holds → OPEN: TRUE. Crate FALSE → the join fails on its first condition → OPEN: FALSE (the till's TRUE cannot save it: AND demands both).

**B3.** B3. Name the history's three stops with one gift each.

> **Hint** — Aristotle (~350 BCE): the argument's shape — premises → conclusion, checkable. Boole (1854): TRUE and FALSE as values you compute with. Shannon (1937): switches — logic becomes circuits, and every machine since.

**I1.** I1. Write one rule from your day in StallLine's shape (conditions, join, action) and trace one TRUE case and one FALSE case through it.

> **Hint** — E.g., 'if the kettle is on AND the mug is clean, tea is possible': kettle TRUE + mug TRUE → tea possible; kettle TRUE + mug FALSE → join fails → no tea (AND demands both).

**I2.** I2. Dissect the market argument: 'The queue passed five at eight. The queue passed five every day this week. So tomorrow it will pass five.' — premises, conclusion, hinge; then the three beats.

> **Hint** — Premise 1: passed five at eight (statement). Premise 2: passed five all week (statement). Conclusion: tomorrow too (hinge: 'so'). Beats: premises true ✓; following — strong (five days running) but not FORCED (tomorrow is not this week) — the honest note: probable, not certain; alternatives — a holiday could empty the street ✓. The verdict: a good bet, not a proof — and knowing the difference is the craft.

**I3.** I3. Construct one invalid argument from true premises (a leap like the awning's), then run the three beats to catch it.

> **Hint** — E.g., 'the neighbour signed for my parcel. The neighbour likes biscuits. So the neighbour took a biscuit from my parcel.' Beats: premises true ✓; following ✗ (signing ≠ opening); alternatives ✓ (the parcel may be unopened): INVALID — found at beats 2-3.

**C1.** C1. The full sort and read: take six sentences from your own day — at least one statement, one question, one command, one opinion — and for each: the check-test result, and (for statements) the value with its check.

> **Hint** — E.g., 'the kettle is on' — statement, TRUE (the light); 'what time is it?' — question: no truth value; 'close the door' — command: none; 'this soup is lovely' — opinion: outside; 'the inbox is empty' — statement, FALSE (twelve unread); 'the bus is late' — statement, TRUE (the timetable).

**C2.** C2. The validity discussion: explain precisely why 'true premises' and 'valid argument' are different achievements — using the awning-leap (true premises, invalid) and one invented case of FALSE premises with a VALID shape ('if the moon is made of cheese, then the moon is edible; the moon is made of cheese; so the moon is edible'). What does each mistake get wrong?

> **Hint** — The awning-leap: the sentences are true but the following has a gap (alternatives exist) — a truth-error in the STEPS. The cheese argument: the steps are honest (if P then Q; P; so Q — the shape is valid), but premise 1 is false — a truth-error in the MATERIAL. The lesson: validity is about the shape of the following; truth is about the world — arguments need both, and each can fail alone.

**C3.** C3. Essay: the app and the craft. Tell the chapter's story — StallLine's arrival, the dashboard's two words, the slate's argument, the history's three stops — and argue the chapter's thesis: that logic is the grammar of reasoning (not opinion, not new arithmetic), that the market has always used it unnamed, and that naming it makes reasoning CHECKABLE. Close with the road (foundations → operations → tables → ifs → sets → proof) and what the notebook's three statements will become.

> **Hint** — The story: the dashboard's two-word discipline (statements, values from the world); the statement-test's sorting (mush cut clean); the argument's anatomy (premises, conclusion, the hinge) and the three beats (validity findable); the history (Aristotle's shape, Boole's algebra, Shannon's switches — the app as the craft at scale). The thesis: opinions are outside; the shape is checkable; naming converts 'I think' into 'here is why — check it'. The road: the notebook's statements become M2's joined material, M3's table rows, M4's conditioned promises, and one day, the premises of a proof.

## Revision

- Logic: the craft of clear reasoning — statements made, joined honestly, conclusions that follow, checkable step by step.
- A statement: a sentence definitely TRUE or definitely FALSE — checkable, never both, never neither.
- The check-test: 'could I, in principle, check this?' — yes: statement; no (taste): opinion, outside.
- Not statements: questions (no value), commands (no value), opinions (no check) — sentences, but not logic's material.
- The truth value comes FROM the world: the doorstep, the calendar, the counter — never from hope.
- The dashboard: OPEN: TRUE / OPEN: FALSE — two words, no opinions; it reports the world, it does not decide it.
- The rule's anatomy: conditions (statements) + join (AND...) + action (what fires) — 'if crate AND till, orders accepted'.
- An argument: premises feeding a conclusion — the arrow, hinged by 'so'.
- Valid: the conclusion FOLLOWS — if the premises are true, the conclusion cannot be false. About the steps, not the beliefs.
- Invalid (the leap): true premises, a gap between them and the conclusion — found at beat 3 (the alternatives).
- The three beats: premises (statements? true?) · following (does it follow?) · alternatives (could the conclusion fail anyway?).
- True premises ≠ valid argument: the awning-leap has true sentences and a gap; the cheese argument has an honest shape and a false premise. Both achievements are separate.
- The boundary: no opinions (outside, politely); no new arithmetic (the same checking habit, new subject) — logic is the grammar of reasoning.
- The gifts: clarity (mush cut clean) · the app (rules readable) · proof (the title's promise, the destination).
- The road: foundations (M1) → operations (M2) → truth tables (M3) → conditionals and quantifiers (M4) → sets (M5) → proof (the destination).
- The notebook: three statements, each with its value and the check that settled it — the course's material, collected from your own world.

## Engineering connection

FDE work (Forward Deployed Engineering): StallLine IS the FDE's job in miniature — the customer's mush ('we're basically open') is cut into deployable statements ('crate received' TRUE/FALSE), the rules are the feature flags ('if crate AND till, accept orders'), and the three beats are the code-review (are the conditions real? does the action follow? what else could explain it?). The validity-versus-truth distinction is the field's daily bread: a correct implementation of the wrong rule (valid shape, false premise) ships broken features with passing tests.

Programming: every if-statement is StallLine's rule — conditions (Boolean expressions), the join (&&, ||, !), the action (the branch). The dashboard is the program's state (isOpen: true), the statement-test is the type-check (only Booleans allowed in conditions), and the three beats are the debugging ritual (are the inputs right? does the logic follow? what other path could produce this?). Boole's algebra is the language's native tongue; Shannon's switches are the CPU's.

Data work: every dashboard metric is a statement with a truth value (SLA_MET: TRUE), every alert rule is StallLine's shape ('if error_rate > 1% AND traffic > threshold, page on-call'), and the three beats are the incident review (was the alert true? did it follow? what else could have fired it?). The statement-test is the data-contract's first line: only checkable fields enter the pipeline — opinions are not queryable.

AI: the classifier's output IS a truth value (IS_SPAM: TRUE — with a confidence, but deployed as a decision), the prompt's conditions are StallLine's rules ('if the document is long AND the request is vague, ask for clarification'), and the three beats are the eval review (was the label right? did the answer follow from the context? what else could explain the score?). The statement-test is the field's honesty-line: models answer statements; they do not have opinions — and pretending otherwise is how mush enters the machine.

Your next step in this module: Chapter 2 — What Is a Statement? The chapter's own unit, given its full chapter: the sentence-types sorted (statements, questions, commands, opinions), the open sentences ('x is greater than 3' — waiting for a value), and the statements of the working world — the material the whole course computes on.

## Answer key

*Attempt every exercise before reading the answers — the attempt is the learning.*

**B1.** 'The kettle is on' — statement (checkable: the light). 'What time is it?' — question: no truth value, not a statement. 'Close the door' — command: no value. 'The bus is late' — statement (the timetable says). 'This soup is lovely' — opinion: no check settles taste — outside. 'The parcel came' — statement (the doorstep). Four statements, two not — the test, run on six.

**B2.** Crate TRUE, till TRUE: the rule's join (AND) holds — both conditions true — so StallLine shows OPEN: TRUE and orders flow. Crate FALSE, till TRUE: the join fails on its first condition — AND demands BOTH, so one true cannot save it — OPEN: FALSE, orders not accepted. The dashboard reports what the world made true; the fix is to order the crate, never to fudge the value.

**B3.** Aristotle (~350 BCE) gave reasoning its SHAPE: the syllogism — premises feeding a conclusion, checkable step by step. Logic becomes a discipline. Boole (1854) gave it ALGEBRA: TRUE and FALSE as values you compute with (and, or, not as operations) — logic joins mathematics. Shannon (1937) gave it a BODY: Boole's algebra running on switches — circuits that hold TRUE and FALSE — and every computer, phone and app since. The three stops end at StallLine's dashboard: OPEN: TRUE is Aristotle's shape, Boole's values, Shannon's switches — running on the stall.

**I1.** The rule (my kitchen): conditions — 'the kettle is on', 'the mug is clean'; join — AND; action — 'tea is possible'. The TRUE case: kettle TRUE, mug TRUE → the join holds → tea is possible ✓. The FALSE case: kettle TRUE, mug FALSE → the join fails (AND demands both) → no tea — one true condition cannot carry the rule. The rule's shape, traced both ways: the app's logic, mine now.

**I2.** The dissection: premise 1 — 'the queue passed five at eight' (statement: counted); premise 2 — 'the queue passed five every day this week' (statement: the week's counts); conclusion — 'tomorrow it will pass five' (hinged by 'so'). The beats: premises — both statements, true on the record ✓. Following — strong: five days running makes tomorrow likely — but not FORCED: the conclusion reaches beyond the premises' week, and tomorrow is not this week — honest note: a strong bet, not a certainty. Alternatives — a holiday, weather, a road closure could empty the street ✓ exist. The verdict: probable, not proven — the argument is a good BET, not a PROOF, and knowing the difference is the craft's first fruit. (The proof-modules will show exactly what more an 'earned' conclusion takes.)

**I3.** The constructed leap: 'The neighbour signed for my parcel. The neighbour likes biscuits. So the neighbour took a biscuit from my parcel.' — both premises true (the slip; the reputation), the conclusion riding between them. The beats: premises — both statements, true ✓. Following — NO: signing-for says the parcel changed hands, nothing about its contents or opening ✗. Alternatives — YES: the parcel may sit unopened; the biscuits may not even be in it ✓. VERDICT: INVALID — the leap found at beats 2-3, exactly where the awning-leap failed. Constructed and caught: the checking habit works on my own reasoning too.

**C1.** The sort (my day): 'the kettle is on' — statement, TRUE (the light is green). 'What time is it?' — question: no truth value; the check-test fails (nothing to settle). 'Close the door' — command: no value; it asks for action, not truth. 'This soup is lovely' — opinion: taste, no check — outside, politely. 'The inbox is empty' — statement, FALSE (twelve unread — counted). 'The bus is late' — statement, TRUE (the timetable's promise missed). The read: three statements with world-checked values, three not-statements each refused at its own door (no value to take) — the check-test sorting my day the way it sorted the market's. The material, collected.

**C2.** The awning-leap: premises true ('the awning was up', 'the queue came'), yet the argument is INVALID — the conclusion does not follow: the awning is up every day, and Tuesday itself may draw the queue. The failure is in the STEPS: a gap between premises and conclusion (alternatives exist at beat 3). True material, dishonest shape. The cheese argument: 'if the moon is made of cheese, then the moon is edible; the moon is made of cheese; so the moon is edible.' The SHAPE is honest — if P then Q; P; so Q is the classic valid form: the conclusion follows from the premises without a gap. But premise 1 is FALSE (the moon is rock). The failure is in the MATERIAL: false premises. Honest shape, false material. The lesson, stated precisely: 'true premises' is an achievement about the WORLD (are the sentences actually true?); 'valid argument' is an achievement about the SHAPE (does the conclusion follow?). Each can fail alone — true sentences with a gap (the leap), or a perfect shape on false ground (the cheese). An argument worth trusting needs BOTH: true premises AND a valid following. The three beats check material (beat 1) and shape (beats 2-3) separately — which is why they catch both mistakes.

**C3.** The story: StallLine arrived with Dee and spoke in two words — OPEN: TRUE, OPEN: FALSE — the mush of 'basically open' cut into checkable values. The statement-test sorted the market's sentences: 'the crate has arrived' (checkable — in), 'the buns are the best' (taste — out). The slate's argument wore its anatomy: premises feeding a conclusion, hinged by 'so' — and the three beats made validity FINDABLE (the awning-leap caught at beat 3). The history gave the lineage: Aristotle's shape (~350 BCE), Boole's algebra (1854), Shannon's switches (1937) — the app as the craft at scale, running on the stall. The thesis, argued: logic is the grammar of reasoning — it supplies the SHAPE (statements, joins, following) while the market supplies the facts (counts, trays, doorsteps) and Amara supplies the judgment (what to bake). It is not opinion (opinions are outside, politely — no check settles them) and not new arithmetic (it is Course 2's checking-habit wearing a new subject). The market always reasoned — the slate proves it — but the reasoning was unchecked; naming the craft makes every step CHECKABLE: 'I think' becomes 'here is why — check me', which is the difference between having views and making cases. The road, and the notebook's future: foundations (M1 — statements, truth values, negation: this chapter and its siblings) → operations (M2: AND, OR, NOT, XOR — the joins) → truth tables (M3: every case computed; equivalence) → conditionals and quantifiers (M4: the ifs, the alls, the somes) → sets (M5: the collections) → proof (the destination: conclusions EARNED, no gaps). The notebook's three statements — world-checked, labelled — are the road's first cargo: M2 will join them, M3 will tabulate them, M4 will condition and quantify them, and one day they will stand as the premises of an argument that is not just valid but PROVEN. The app was the invitation; the craft is the road.
