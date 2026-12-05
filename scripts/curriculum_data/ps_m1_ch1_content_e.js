// Course 5 (ps) — Module 1 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the test, the shape, the page — moving from sorting to naming to writing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Sort these three into exercise or problem, running the test aloud each time: (a) counting five crates of rolls at 24 rolls each; (b) the juice cooler has died on the hottest Saturday; (c) making change for a 20-coin note on a 6-coin sale.", hint: "Ask of each: 'do I already know the method?' — (a) multiplication, known; (c) subtraction, known; (b) — what method makes juice cold?" },
      { q: "B2. Name the goal and the obstacle of this problem in two sentences: 'StallLine is down and Saturday orders have stopped.'", hint: "The goal is a state to reach (orders flowing); the obstacle is what blocks it (the app is down — cause unknown)." },
      { q: "B3. Write a five-line problem-book page for a small real trouble of your own — a leaking bottle, a dying phone battery, a wobbly chair. One sentence per line: asked, known, unknown, rules, plan.", hint: "Line 1 must be a question with a number and a time; line 5 must be an action five minutes small." },
    ],
    intermediate: [
      { q: "I1. Diagnose the battery problem — 'my phone is dead by noon every day' — with the four troubles: which of them does it hide, and which does it not? Say one sentence per trouble.", hint: "Missing facts (which app drains?) — probably yes; unclear question (dead by WHEN?) — partly; too big — it is one phone; no method — for your habits, likely yes." },
      { q: "I2. A sale comes to 6 coins and the customer hands over a 20-coin note. (a) Answer it as an exercise: how much change? (b) Then run the test and say why it is an exercise, in one sentence.", hint: "The method is subtraction: 20 − 6 = 14 — and 'known method' is the whole reason it is an exercise." },
      { q: "I3. The cooler's bottles sat at about 12 degrees at 8:15 and warmed about one degree every ten minutes. The promise is 'at most 8 degrees'. (a) Had the promise already been crossed by 8:15? (b) Roughly when was it crossed? (c) What does that reading do to the problem's goal?", hint: "12 degrees is already above 8 — so the crossing happened BEFORE 8:15; work back one degree per ten minutes from 12 to 8 (four degrees = forty minutes)." },
    ],
    challenging: [
      { q: "C1. Mr. Osei's van carries at most 300 kg. A roll crate weighs 8 kg. (a) How many crates would 300 ÷ 8 allow, exactly? (b) Why is the whole-number answer 37, not 37.5, and what kind of rule is that? (c) How many kilograms do 37 crates weigh, and how much room is left?", hint: "300 ÷ 8 = 37.5 — but half a crate cannot be loaded; 'whole crates only' is a constraint. Then 37 × 8 = 296." },
      { q: "C2. Saturday's juice is worth 48 bottles × 3 coins = 144 coins, the float is 40, and ice is 10 coins a bag. (a) How many bags could the float afford at most? (b) The plan bought zero bags — the chest and the van's ice were enough. What does that teach about spending money on problems?", hint: "40 ÷ 10 = 4 bags affordable; the cheapest solving is often the solving that spends time (moving bottles) before it spends money." },
      { q: "C3. Design your own 'stream week': write the three contract clauses in your own words, list five questions you expect to arrive next week, and predict for each whether it will test out as exercise or problem — then say how you will know if your predictions were right.", hint: "The clauses are: test everything; page the problems the day they arrive; Sunday, five minutes. Predictions get checked against the week's actual stamps." },
    ],
  },

  revision: [
    "A problem is a question you must answer when the way to answer it is not already known — a goal with an obstacle between you and it.",
    "An exercise is a question whose method you already know; it wants care, not panic, and it deposits skill into the method bank.",
    "The test sorts every question in ten seconds: 'do I already know the method?' — yes, exercise; no, problem.",
    "Every problem has a shape: START (where things stand, with numbers) → OBSTACLE (the thing in the way, named precisely) → GOAL (the state to reach).",
    "An obstacle named with a number becomes workable: '48 bottles at 12 degrees, rising one degree every ten minutes, promise is 8 degrees' can be attacked.",
    "Problems hide four troubles: missing facts, unclear question, too big, no method — each has its cure-chapter, and real problems hide mixtures.",
    "The problem book holds one page per problem and five lines per page: asked, known, unknown, rules, plan.",
    "Pages are checked with four beats: a question not a worry; units on every fact; limits not wishes; an action five minutes small for a plan.",
    "Problems arrive as an unlabelled stream — the craft is running the test on everything and paging the real ones the day they land.",
    "The course's road has six stops: understanding (here), strategies, patterns, structure, checking, modelling — and the problem book rides it the whole way.",
  ],

  engineering: [
    "Dee's working day is this chapter at scale. A bug report lands: 'users cannot check out.' Nobody hands her a method — that is what makes it a problem, not an exercise. Her first moves are the five lines: the question sharpened ('which users, which browsers, since which deploy?'), the known (the deploy happened Thursday; three reports so far), the unknown (the cause), the rules (no taking the checkout offline on a sale weekend), and the plan (one small probe: reproduce it herself). Engineers are not paid to know answers; they are paid to read problems this well, this fast.",
    "The exercise/problem split is also the engineer's time budget. Most of a service's day is exercises — the disk is 80% full, add a gigabyte; the log shows port 8080, restart the service — care, not invention. The problems are rarer and ruinous when mishandled: the outage with unknown cause, the customer promise that already quietly broke. Teams that cannot tell the two apart either panic over exercises (wasting the day's care) or freeze on problems (hunting a method that is not there). Dee's team runs the test out loud in triage; it takes seconds and sorts the day.",
    "The five-line page has a direct workplace cousin: the ticket. A good ticket's fields ARE the five lines — title and description (asked), environment and logs (known), expected behaviour (unknown/gap), constraints (rules), next step (plan). Engineers who write five-line pages by hand write better tickets automatically, because the habit transfers whole: the page's discipline is the ticket's discipline, at typing speed.",
    "The obstacle-naming habit is debugging's core skill. 'It is broken' cannot be attacked; 'checkout fails for Safari users after the Thursday deploy, taking about 4 seconds to time out' can be — it names who, when, and how big, and each named quantity suggests its own probe. Dee's rule for juniors: 'you are not stuck on the bug; you are stuck on the sentence. Write the obstacle with a number in it, and the next step usually writes itself.'",
    "And the stream discipline is the engineering week itself. Tickets arrive unlabelled all day; the triage habit (test everything, page the real ones, review weekly) is exactly the problem book's contract run on a team. The Sunday review becomes the retrospective; the trouble labels (missing facts, unclear question, too big, no method) become the retro's categories; and the lesson compounds: teams that catch problems small ship calm; teams that wait for problems to introduce themselves ship Fridays in panic.",
  ],

  answers: [
    { ref: "B1", answer: [
      "(a) Exercise — the method is multiplication (5 × 24 = 120 rolls), banked since Course 2; only careful running is left. (b) Problem — the goal (cold juice for Saturday) is clear and no ready method produces coldness; the shelf is empty, so the reading must begin. (c) Exercise — one subtraction (20 − 6 = 14 coins); the method is known, so the work is care, not invention. The test, run three times, sorted all three in seconds.",
    ] },
    { ref: "B2", answer: [
      "Goal: Saturday orders flowing again through StallLine — customers ordering, the stall selling, the app doing its job. Obstacle: the app is down and the cause is unknown (power? network? the app itself?), so nothing on the shelf says which switch to flip. Notice the honest extra: the obstacle here is vaguer than the cooler's was, which is precisely why it feels heavier — and why fact-hunting (Chapter 3) will be its first medicine.",
    ] },
    { ref: "B3", answer: [
      "A model page (yours will differ, the shape will not): ASKED — 'how do I keep the wobbly chair from tipping for the rest of the term, spending under 20 coins?'; KNOWN — one short leg (the front-left), about 1.5 coins short of touching the floor, the floor is wooden; UNKNOWN — the exact shortfall in millimetres, and what filler is available; RULES — under 20 coins, no replacing the chair, the fix must last the term; PLAN — tonight, slide a folded card under the leg and see if the wobble stops. Check: question with a number and a time ✓, units ✓, limits not wishes ✓, plan five minutes small ✓.",
    ] },
    { ref: "I1", answer: [
      "Missing facts: YES — the drain's cause is unknown (which app, which habit, how many screen-hours). Unclear question: PARTLY — 'dead by noon' has a time, but 'dead' is not measured (10%? 1%?); the question firms up once a number is attached. Too big: NO — one phone, one person; the size is honest. No method: YES for most people — no ready recipe turns MY habits into all-day battery, so a strategy will have to be built. Two strong troubles, one partial, one absent: the reading took a minute and told us which chapters to visit.",
    ] },
    { ref: "I2", answer: [
      "(a) 20 − 6 = 14 coins of change. (b) It is an exercise because the method is fully known — subtraction, rehearsed since Course 2 — so the only work is running it without error. The question's difficulty is zero; its danger (a slipped digit) is handled by the check habit, not by invention.",
    ] },
    { ref: "I3", answer: [
      "(a) Yes — the promise was already crossed: 12 degrees is above the promised 8. (b) Working back one degree per ten minutes from 12 to 8 is four degrees = forty minutes, so the bottles crossed 8 degrees at roughly 7:35, before the cooler even died — the death only accelerated a promise that was already in danger. (c) It restates the goal: the problem is not 'keep the juice cold' but 'make it cold again' — from 12 degrees back to at most 8, for at least the 24 bottles that will sell. That is exactly the reading that made the freezer chest the morning's hero.",
    ] },
    { ref: "C1", answer: [
      "(a) 300 ÷ 8 = 37.5 crates — the exact division allows thirty-seven and a half. (b) Because half a crate cannot be loaded, the answer is 37 whole crates; 'whole crates only' is a CONSTRAINT — a rule the world adds on top of the arithmetic (Chapter 4's whole subject). The division alone does not know about crates. (c) 37 × 8 = 296 kg, leaving 300 − 296 = 4 kg of room. The honest extra: the 4 kg is too small for another crate (8 kg) but could hold one bun tray at 4 kg — the constraint list decides, not the wish.",
    ] },
    { ref: "C2", answer: [
      "(a) 40 ÷ 10 = 4 bags at most — and four bags at 0 degrees is a weaker cold than the chest at −12 degrees anyway. (b) The morning's real solution spent minutes, not money: move the bottles (free), use the chest (free), meet the van (free) — and the float stayed whole for when money is the only medicine. The lesson generalises: problems are solved cheapest in the order time-before-money, and the page's rules line is what remembers the budget while the panic wants to spend.",
    ] },
    { ref: "C3", answer: [
      "A model contract, in my words: (1) every question that arrives gets the ten-second test; (2) every real problem gets a five-line page the day it lands, no 'later'; (3) Sunday, five minutes, the week's pages read and labelled by trouble type. Five predicted arrivals: a receipt to total (exercise — addition), a friend's 'which phone should I buy?' (problem — no method for THEIR needs), a recipe's half-and-double scaling (exercise — multiplication), 'my bag strap keeps slipping' (problem — cause unknown), 'how much allowance is left before Friday?' (exercise — subtraction, once the spendings are listed). I will know the predictions were right by stamping each arrival as it comes: five stamps against five predictions, and the Sunday review counts the hits — the first pattern-hunt of the course, run on my own stream.",
    ] },
  ],

};
