// Course 5 (ps) — Module 2 Chapter 6 content, part A: meta, objectives,
// familiar example, Lesson 1 (friendly numbers, estimate-first, the net).
// Arithmetic verified in scripts/ps_m2_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Problem-Solving Strategies",
    chapter: "Using Estimation",
    coverTitle: "Using Estimation",
    coverMeta: [
      "Module 2 — Basic Problem-Solving Strategies · Chapter 6 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: the five tools so far — the net that goes under all of them",
      "Date: 6 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 2, Chapter 6: Using Estimation · FDE Academy",
    intro: {
      para: "Every tool so far aims at the exact answer: the chosen operation, the named output, the totals row that re-adds. This chapter teaches the sixth tool, and it is the opposite move with the same honour: USING ESTIMATION — answering roughly, FIRST, on purpose, and holding the rough answer as a net under the exact one. An estimate is not a failed exact answer; it is a different tool with its own jobs: it catches the missing zero before the column is summed, it sets a target the exact answer must land inside, and it answers the planning questions that never needed the exact at all — 'about 300', 'a bit under 40 crates', 'back around half past ten'.",
      para2: "The stall supplies the evening's two answers. Before Ben touches the columns, Amara asks the planning question: 'Roughly — will Thursday clear 250 coins for the bank?' Ben rounds each line to its friendly number and computes the easy way in his head: rolls 108 is about 110, at 1 coin — 110; buns 42 is about 40, at 2 — 80; juice 36 is about 40, at 3 — 120. 'About 310,' he says, in fifteen seconds, 'so yes, and with room.' Then the exact arithmetic runs — 108 + 84 + 108 = 300 — and the estimate's gap report reads itself out: the rough said 310, the exact says 300, the estimate was 10 high, about 3 in every 100. Two answers, and the SECOND one arrived already caught in a net.",
      para3: "Three lessons carry the chapter. Lesson 1 builds the habit: friendly numbers, the estimate-first rule, the order of magnitude, and the question of when rough is ENOUGH. Lesson 2 works the market's estimates: the van's 'a bit under 40 crates', Rosa's round with its named assumption about speed, and the safe directions of rounding — which way to be wrong, on purpose, when the estimate is all you have. Lesson 3 mounts the net: the estimate as the first strike on every big computation, the two-stage answer ('about 300 — exactly 300'), and Tool 6 on the shelf beside the other five.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The four that carry the chapter are friendly number, estimate-first, the gap, and the net: what you round to, when you round, how far wrong the rounding was, and what the rough answer is FOR.",
    workedIntro: "The worked examples run the two answers: Thursday's takings estimated in fifteen seconds (about 310) and then computed exactly (300), with the gap's honesty report; the van's crate ceiling estimated at 'a bit under 40' before the exact 37 whole crates and its 4-kilogram room; and Rosa's round estimated two ways — 7 kilometres at a named 12 km an hour is about 35 riding minutes, and the same kilometres at a walking 6 km an hour is about 73 — the assumption named as the engine of every estimate. Each example ends with the two-stage answer, the professional pair: about, then exactly.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what estimation is: answering roughly, on purpose, first — a tool, not a failed exact answer.",
    "Round to friendly numbers: to the nearest ten for small counts, to halves and wholes for awkward ones.",
    "Keep the order of magnitude: 'about 300, not about 30 or 3000' — the leading digit is the load-bearing one.",
    "Run the estimate-first rule: rough answer before the exact computation, every time the answer matters.",
    "Read the gap: estimate minus exact, and the gap as a share — '10 in 300 is about 3 in every 100'.",
    "Name every assumption an estimate rides on, starting with rates: 12 km an hour is not 6, and the answer doubles.",
    "Choose the safe direction when the estimate is all you have: over-estimate loads and times, under-estimate money and takings.",
    "Catch the missing zero: 'about 300' catches 'exactly 30' and 'exactly 3000' before anyone ships either.",
    "Say when rough is enough — planning, comparing, sanity-checking — and when exact is owed: money that changes hands, deadlines that are promises.",
    "Give the two-stage answer: 'about 300 — exactly 300', the rough and the exact as one professional pair.",
    "Mount Tool 6 on the strategy shelf: using estimation — the net that goes under all the other tools.",
  ],

  familiar: {
    paras: [
      "Thursday, 18:50, ten minutes before the bank's phone window opens, and Amara asks the question the evening turns on: 'Roughly — will today clear 250 for the deposit? I need to know BEFORE the count.' The tally sheet is on the counter and the exact arithmetic would take five minutes and both of Ben's hands. But the question is not asking for 300; it is asking whether 250 is safely cleared — and questions like that are answered in fifteen seconds by the sixth tool.",
      "Ben does it aloud, which is the whole discipline: rolls sold 108 — 'call it 110' — at 1 coin each, that is 'about 110 coins'. Buns sold 42 — 'call it 40' — at 2 coins, 'about 80'. Juice sold 36 — 'call it 40' — at 3 coins, 'about 120'. And the friendly joins, in his head, in order: '110 and 80 is 190; 190 and 120 is 310. ABOUT 310 — so yes, 250 is cleared, with about 60 to spare.' Fifteen seconds, no paper, and the phone call can be made now instead of after the count. Amara makes it — 'about 310, the exact follows the count' — and the bank takes the rough answer the way banks always do: as a promise with its honesty labelled.",
      "The count runs, the columns land: 108 + 84 + 108 = 300 exactly — and the gap report reads itself out, because the estimate was in place BEFORE the exact existed: the rough said 310, the exact says 300, the estimate stood 10 coins high, which is 10 in 300 — about 3 in every 100, a hair over 3 percent. Nothing was wrong, and something was CAUGHT: had the columns landed on 30 or on 3,000, the net would have held the answer before the pen left the page — that is what the 310 was for, and Amara says it as she files the slip: 'The exact answer got checked by a number that took fifteen seconds.' Dee, packing up at the corner table, adds the chapter's last word: 'Estimation is not arithmetic's poor cousin. It is the safety net — and professionals rig the net BEFORE they walk the wire.'",
    ],
    transition: "We begin with the rounding itself: friendly numbers, the order of magnitude, and the rule that puts the rough answer first.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Friendly numbers, estimate-first, and the net's first job",
      paras: [
        "This lesson builds the habit in three moves. Round to the number the mind can hold; estimate before the exact runs; and read the gap afterwards — the rough answer's honesty, reported in shares.",
      ],
      concepts: [
        {
          term: "Friendly numbers — rounding to what the mind holds",
          what: "A FRIENDLY NUMBER is the number the mind can hold and combine without paper: for small counts, the nearest TEN (108 is about 110, 42 is about 40, 36 is about 40); for awkward halves, the nearest WHOLE or HALF (36.5 minutes is about 35 or 40; 7.3 km is about 7); for big numbers, the leading digit and its zeros (a 306-coin week is about 300). The rounding rule is one sentence — round each number to the nearest friendly step, then compute with the easy versions — and the discipline is to round EACH number, not just the ones in the way: an estimate built from one rounded and one exact number is half a net, and it catches nothing.",
          why: "Because the exact numbers resist combining in the head — that is what exact MEANS — and the friendly ones combine instantly: 110 + 80 is felt, 108 + 84 is fetched. The rounding costs a few units of accuracy (the gap report prices it later) and buys arithmetic that runs at speaking speed, which is what planning conversations run at. And the friendly rounding is honest in a way that 'roughly, somehow' is not: 'about 40' is a claim with a range, and the range is what the gap report audits.",
          where: "Every mental sum ever done; every planning conversation; every shop-floor 'roughly how long?'; the leading digit of every big number ever read aloud.",
          connects: "The gap (rounding's price, reported next-and-after); the order of magnitude (the friendliest number of all); Chapter 1's chooser (even the estimate runs operations — chosen ones, on friendly numbers).",
          how: "Round Thursday's three lines to their friendly numbers and re-run the estimate aloud: rolls 108 → 110; buns 42 → 40; juice 36 → 40. Coins: 110 × 1 = 110; 40 × 2 = 80; 40 × 3 = 120; joined: 110 + 80 + 120 = 310 — the fifteen-second answer, every number friendly, every step speakable.",
        },
        {
          term: "The estimate-first rule — the rough answer comes before the exact",
          what: "ESTIMATE-FIRST is the chapter's one commandment: whenever an exact computation is coming AND the answer matters, the rough answer goes first — fifteen seconds, said aloud, written beside the space where the exact will land. The order is not politeness; it is the net's rigging: an estimate made BEFORE the exact is an independent check, two roads to one answer; an estimate made AFTER is a caption, agreeing with whatever it reads. 'About 310' said first, then 300 computed, is a checked answer; 300 computed, then 'well, about 310-ish, sure' said after, is a number with a compliment attached.",
          why: "Because the estimate's real customer is not the question-asker but the computation itself: the rough answer tells the exact one where to land, and the landing is checked before anything ships. The missing zero — the classic slip, 30 for 300, 3,000 for 300 — survives every column check and dies instantly in a net: 'about 310' catches 'exactly 30' and 'exactly 3,000' in the same half-second. Amara banked on it on Thursday: the phone call went out with the rough number, and the count that followed worked INSIDE a net, not on a wire.",
          where: "Before every computation that will be trusted; before every phone call with a number; before every total that will be submitted; on the wire, before the walk.",
          connects: "Two roads, one number (the table's strongest check — estimation is its cheap cousin, run first); the gap report (the net's audit); Module 5 (checking — the whole subject this habit previews at full size).",
          how: "Run estimate-first on tonight's own computation, whatever it is: say the rough answer aloud BEFORE the first column is drawn — 'about 310' — write it beside the space, then compute. If the exact lands inside the rough's reach (300 inside about-310), say the two-stage answer: 'about 310 — exactly 300.' The pair, said together, is the professional form.",
        },
        {
          term: "The order of magnitude — the load-bearing digit",
          what: "THE ORDER OF MAGNITUDE is the size of a number — which power of ten it lives at — and it is the friendliest and most important estimate of all: 'about 300' means the 300s, not the 30s and not the 3,000s. Most real-world catching is magnitude catching: the till that reads 30 when the day was about 300; the invoice with 3,000 against an expectation of about 300; the schedule that says 30 minutes for a round known to be about 300. The exact digits matter for the money that changes hands; the MAGNITUDE is what catches the catastrophe — and the magnitude is one digit, free, instantly, before any arithmetic at all.",
          why: "Because the errors that hurt are almost never the small ones: a 300 that is really 296 costs four coins; a 300 that is really 3,000 costs the week. Beginners check digits and professionals check magnitudes first, exactly because the magnitude check is free and the digit check is not — and the chapter's habit is to spend the free check first. 'Is the answer's SIZE right?' is the first question of every engineer's review, and this concept is that question, taught before there is a review to run it in.",
          where: "Every till, invoice and budget; every big number in the news; every dashboard headline; the first second of every review of every computation ever.",
          connects: "The friendly number (the magnitude is the friendliest of all: the leading digit and its zeros); the missing zero (the magnitude's classic catch); Chapter 6's net (the order of magnitude IS the net, at its largest mesh).",
          how: "Say Thursday's magnitude aloud, before anything: the day's takings live at about 300 — the hundreds. Then the two classic slips, caught by feel: a till reading of 30 is one magnitude small (the tens); an invoice of 3,000 is one magnitude large (the thousands). One digit checked, two catastrophes caught, zero arithmetic spent.",
        },
        {
          term: "When rough is enough — and when exact is owed",
          what: "ROUGH IS ENOUGH for three jobs, and only three: PLANNING questions ('roughly, will we clear 250?'), COMPARISONS where the gap is wide ('is the bakery route or the cold-store route shorter? — 7.3 against 6.5, call it a kilometre' — wait, that gap was 0.8, narrow: honest reading says exact), and SANITY-CHECKING (the net, always). EXACT IS OWED when the number changes hands (money counted into a bank, orders phoned to a supplier) or rides a promise (a latest departure, a deadline with a customer). The professional answer is usually BOTH, in order: about, then exactly — the estimate answers the planning question now, the exact honours the promise later.",
          why: "Because the two failures cost different things: exact-where-rough-would-do wastes the day's precision on questions that never asked for it (and keeps the phone waiting), while rough-where-exact-is-owed breaks promises and bounces deposits — the bank took 'about 310' as a promise WITH ITS HONESTY LABELLED, and the exact followed the count, and both were right. The judgement is the tool's label clause: estimation is a tool with a scope, like every other tool on the shelf, and the scope is three jobs.",
          where: "Every planning conversation, every comparison with a wide gap, every net under every computation — and their opposites: every bank night, every order, every promise with a time on it.",
          connects: "The two-stage answer (the pair that honours both needs); the safe directions (Lesson 2: when rough is all you have, choose the direction of your wrongness); Tool 6 (the label that carries the scope).",
          how: "Sort three of tonight's questions: 'will Thursday clear 250?' — ROUGH ('about 310, yes') then exact when the count runs. 'What do we phone the supplier?' — EXACT is owed (orders are promises). 'Is the cold-store shortcut worth it?' — the gap was 0.8 km on 7.3, one part in nine: narrow, so the exact was worth its column — and the rough alone would have said 'a bit shorter, call it close', which the morning could not afford. Rough for planning, exact for promises, and the width of the gap decides the middle.",
        },
      ],
      figure: {
        file: "ps_m2_ch6_fig1_friendly.png",
        caption: "Figure 2.16 — The rounding and the rule: friendly numbers (108 → 110 · 42 → 40 · 36 → 40, each rounded to the nearest ten, and the coins computed the easy way: 110 + 80 + 120 = 310); the estimate-first rule (the rough answer said aloud and written BESIDE the space where the exact will land — 310 before 300, the net rigged before the walk); the order of magnitude (about 300, not about 30 or 3,000 — the missing zero caught by the leading digit, one digit, free); and the scope of rough (planning · wide comparisons · the net — and exact owed when money changes hands or promises ride).",
        reading: [
          "Reading the picture: the left panel is the rounding at work — three tally lines pushed to their friendly numbers, the coins computed on the easy versions, the whole estimate fitting in a speech bubble, fifteen seconds.",
          "Read the centre panel as the rule: the page with the estimate written first and the exact arriving beneath — 310 above, 300 below, the net visibly in place before the wire is walked.",
          "Use the right panel as the scope card: three jobs where rough is enough, and the two flags — money changing hands, promises riding times — where exact is owed, with the two-stage answer drawn between them: about, then exactly.",
        ],
      },
      exercise: {
        title: "Exercise — Round it, rig it, scope it",
        task: "Part one: round each to its friendly number and say the estimate aloud: (a) 96 rolls at 1 coin; (b) 27 buns at 2 coins; (c) 36 juices at 3 coins; then the joined estimate of all three. Part two: run estimate-first on one real computation tonight — rough answer said and written before the exact runs — then give the gap: estimate, exact, and the gap as a share ('x in 100'). Part three: sort three questions of your week into rough-enough and exact-owed, and say which flag (money, promises, or wide gaps) decided each.",
        hint: "Part one: 96 → 100 (about 100 coins); 27 → 25 or 30 (about 50-60); 36 → 40 (about 120) — join the friendly versions, not the exact ones. Part two: the gap as a share is the honesty report: a 5-coin gap on 50 is 10 in 100, a 10-coin gap on 300 is about 3 in 100. Part three: the flags are money that changes hands, times that are promises, and comparisons whose gaps are narrow.",
        solution: [
          "The friendly roundings: (a) 96 → 100, at 1 coin — about 100 coins. (b) 27 → 30 (or 25 — both friendly; 30 is the nearest ten... 27 rounds to 30 at tens, though 25 is friendlier for the doubling: honest answer, both), at 2 coins — about 60 (or 50). (c) 36 → 40, at 3 — about 120. Joined: 100 + 60 + 120 = about 280 coins — this rough day (a Tuesday-sized one) lives at about 280, and the exact would land somewhere inside that reach.",
          "My estimate-first, run on my own count: the pocket's coins — estimated 'about 40' before counting (a handful plus a ten); exact count 34. The gap: 6 coins over, and the share is 6 in 34 — about 18 in every 100, an honest-but-loose estimate (my eye under-holds coins). The gap report's gift: I now know MY OWN rounding habit — the personal calibration the net's mesh is made of.",
          "My three sorted: 'Can I cover Friday's 60-coin top-up?' — ROUGH ('the wallet holds about 80 — yes'), because it is planning. 'What do I text as my bus arrival?' — EXACT owed ('19:24'), because a time is a promise. 'Is the 4-coin or the 6-coin bread a better week's buy?' — the gap is 2 in 6, one part in three: NARROW, so the exact decides (and the 4 wins the week). Rough for the plan, exact for the promise, and the narrow gap got its column.",
        ],
      },
    },
  ],

};
