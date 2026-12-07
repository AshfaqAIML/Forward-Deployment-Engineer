// Course 5 (ps) — Module 1 Chapter 6 content, part A: meta, objectives,
// familiar example, Lesson 1 (the retell: words that prove understanding).
// Arithmetic verified in scripts/ps_m1_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Problems",
    chapter: "Representing Problems with Words, Tables and Diagrams",
    coverTitle: "Representing Problems with Words, Tables and Diagrams",
    coverMeta: [
      "Module 1 — Understanding Problems · Chapter 6 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: the whole module — now the page's three faces, and the diploma",
      "Date: 5 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 1, Chapter 6: Representing Problems with Words, Tables and Diagrams · FDE Academy",
    intro: {
      para: "Module 1's last chapter gives the problem page its three faces — WORDS, TABLES and DIAGRAMS — and teaches the chooser: which face a problem wants, and why. The same Saturday problem can be held three ways: retold in two sentences ('Amara needs Saturday's stock counted, the van timed, the float funded, the handover covered — and the counts feed everything'); laid into a table (items down the rows — rolls, buns, juice; facts across the columns — packs, unit sizes, totals, weights, prices); or drawn as a map (depot → stall → bakery → depot, 2.4 + 1.8 + 3.1 kilometres labelled on the arrows). None of the three replaces the others; each carries the problem differently, and the solver who owns all three can pick up any problem with the right hand.",
      para2: "The stall supplies the tests. Rosa's note, retold in two sentences, PROVES it was understood — the shortening cannot be faked ('total 7.3 kilometres; she wants minutes'). The stock table catches what prose hides: Ben's 4 where a 5 belonged is visible in a column the moment the totals re-add (120 rolls, not 108 — the wrong crate count shows itself). And the delivery diagram reveals what words bury: the round is a LOOP — the bakery leg IS the ride home — which a sentence list never made obvious, and which changes how Rosa thinks about her day. Representing is not decorating; it is re-seeing.",
      para3: "Three lessons close the module. Lesson 1 teaches the retell — words, shorter, proving ownership — and its two-sentence discipline. Lesson 2 teaches the table: rows, columns, headers, and the quiet error-catching a good table does. Lesson 3 teaches the diagram — boxes, arrows, the labelled map — and the chooser: which representation fits which problem, and the completed page that ends Module 1 with the learner's diploma: one problem, three faces, all honest.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The list serves one skill — holding one problem in three honest forms — and ends the module's glossary with the words the whole course reuses from here.",
    workedIntro: "The worked examples run the three faces end to end: Mr. Osei's brief retold in two sentences that prove ownership; Saturday's stock laid into the module's table (and the error a column catches); and Rosa's round drawn as the loop it is — with the chooser applied to all three, and the completed page shown.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Retell a problem in your own words, shorter than the original, without losing its point or unit.",
    "Produce the two-sentence retell: the problem's ask in one sentence, its material in the other.",
    "Use the retell as the understanding test: if it will not shorten, it is not yet understood.",
    "Build a table: items down the rows, facts across the columns, headers with units, one fact per cell.",
    "Say what a table catches that prose hides: the wrong count visible in a re-added column.",
    "Draw a diagram: boxes for things, arrows for flow or order, labels with units on every arrow.",
    "Read a diagram's reveals: the shape a map shows (the round is a loop) that a sentence list buries.",
    "Run the chooser: words for the ask and the reasoning, tables for many items with facts, diagrams for flow, place and shape.",
    "Hold one problem in all three faces and notice what each face adds.",
    "Complete the problem book's page with all its lines and a representation chosen on purpose.",
    "Collect Module 1's diploma: five lines, three faces, one habit — the reading craft, owned.",
  ],

  familiar: {
    paras: [
      "Friday afternoon, and the module's last specimen walks in wearing all three coats at once. Mr. Osei's brief — the Thursday loading rules, Rosa's round, Saturday's stock — sits in Ben's notebook as five pages of prose, and prose is exactly the trouble: the rules are IN there, the round is IN there, and finding anything means reading everything. Dee, ending her week, asks the closing question: 'Ben — can you show me Saturday in ONE glance?' Not tell — SHOW. The notebook opens to a fresh page, and the chapter's three faces take turns.",
      "Words first, but earned words: the two-sentence retell. 'Amara needs Saturday held: stock counted, van timed, float funded, handover covered.' 'The counts feed everything — the van's load and the float both eat them.' Two sentences, and Mr. Osei — who wrote four pages — nods: that is his week, held. Then the table: five minutes of ruling, items down the rows (rolls, buns, juice), facts across (packs, unit size, total, weight each, weight all, price), and the page that was prose becomes a grid you can READ — Ben's eye walks the weight column and the van question answers itself before anyone computes twice. Then the diagram: four boxes on a page, depot and stall and bakery, arrows with kilometres written on them — and Rosa, looking over Ben's shoulder, stops: 'It is a LOOP. The bakery leg is my ride home. I never saw that in the words.'",
      "Three faces, one problem, three different GIFTS: the retell proved the understanding; the table organised the many-items-ness; the diagram showed the shape. And the chooser's rule, written under all three: words for the ask and the reasoning — tables when many items carry many facts — diagrams when flow, place or shape carries the meaning. The module ends where it began, with the problem book: one page, five lines, and now three faces to wear. The diploma is the habit.",
    ],
    transition: "We begin with words done right: the retell, and the two-sentence discipline.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The retell: words that prove ownership",
      paras: [
        "This chapter's first face is words — not the problem's words, YOUR words. The retell that shortens, the two-sentence discipline, and the retell's second job: catching the details the first read slid past.",
      ],
      concepts: [
        {
          term: "The retell, formalised — shorter, or not yet understood",
          what: "THE RETELL was Chapter 2's ten-second test; this lesson makes it the problem's first REPRESENTATION — the words-face of the page, done deliberately. The discipline: restate the problem in your own words, SHORTER than the original, keeping three things exactly — the ask (what is wanted), the unit (what the answer wears), the binding rules (what constrains it). Rosa's note (five sentences) retells as: 'the round totals 7.3 kilometres; she wants the minutes at 12 km/h.' Mr. Osei's brief (five pages) retells as: 'load at most 300 kg, whole crates, packs of six, done by half twelve, float at forty — and the plate is not a mood.' Length is the honesty meter: a retell as long as the original is a copy with synonyms; a retell that LOST the unit or a rule is a wrong retell, worse than no retell.",
          why: "Because the retell is the cheapest understanding proof ever devised — and this chapter promotes it from test to representation because its product is real work: the two-sentence retell becomes the problem's SUMMARY for everyone else (the note at the top of the page, the first line of the ticket, the first thing said in the meeting). The shortening discipline also does the understanding WORK: you cannot compress what you have not structured, and the attempt itself shows the solver which parts of the problem they cannot yet hold — the retell's failures are a map of the reading still to do.",
          where: "The top of every problem page; the ticket's first line; the meeting's first sentence; the note passed to a colleague.",
          connects: "Chapter 2's retell test (the seed, grown); the two-sentence discipline (next concept); the chooser (the words-face's place among three).",
          how: "Retell one real note twice, aloud, meter running: first attempt — probably three sentences (find what would not compress); second attempt — two (the compression found the structure). The gap between attempts is the understanding gained.",
        },
        {
          term: "The two-sentence discipline — the ask, then the material",
          what: "THE TWO-SENTENCE RETELL has a fixed shape: sentence one, THE ASK — who wants what, in what unit ('Rosa wants the round's minutes'). Sentence two, THE MATERIAL — the facts and rules the answer will eat ('7.3 kilometres of legs at 12 km/h, and the legs are depot-stall, stall-bakery, bakery-depot'). The shape is a discipline because it forces the two things apart: beginners blend the ask into the material ('she wants the minutes of 7.3 kilometres at 12 km/h because the van...') and the blend hides which part is the TARGET. Two sentences, each with its job, and the reader can CHECK them separately: is the ask right (crates, not rolls)? is the material complete (all three legs; the speed)? The discipline also scales up and down: the Saturday monster retells in its two sentences (the ask: 'Amara needs Saturday held — stock, van, float, handover'; the material: 'the counts feed everything'), and the two-line note retells in the same shape, smaller.",
          why: "Because the ask/material split is the page's whole architecture in miniature — the wanted unknown and the knowns, wearing sentences. The discipline also gives the retell a failure mode you can HEAR: a retell with no clear first sentence is a blended fog, and the fix is mechanical (what does the asker WANT? say that alone; then what does the answering eat?). And the discipline's product travels: the first sentence IS the sharpened asked line of Chapter 2, verbatim — the representations are one system wearing different faces.",
          where: "Every summary: the reply's first line, the report's opening, the colleague's 'so the ask is...'.",
          connects: "The sharpened asked line (Chapter 2: sentence one, formalised); the known column (Chapter 3: sentence two's content); the retell as test (this face's honesty meter).",
          how: "Build one two-sentence retell from scratch, aloud, shape enforced: sentence one — the ask alone ('Mr. Osei wants the van's remaining crates'); sentence two — the material alone ('240 kg aboard of a 300 kg plate; crates at 8 kg; whole only'). Two sentences, two jobs, and the reader could check either without the other.",
        },
        {
          term: "The retell's second job — the slide-catcher",
          what: "The retell does its proving work BEFORE the solving, and it does a second job DURING it: the slide-catcher. Attempting the retell forces the solver to name every load-bearing detail — and the details that will not come are the ones the first read slid past. Rosa's first retell attempt: 'the round is 7.3 kilometres and she wants minutes' — stops, honest: which minutes? The ride out, the stops, the whole loop? The slide is caught (the note said the ROUND — the loop — and the stops were never in it). The second attempt names the loop explicitly, and the solving inherits the correction. The rule: attempt the retell BEFORE the hunt; whatever will not come names the next reading task. The retell is thus both proof and probe — the only representation whose failure is useful.",
          why: "Because silent misreads are the beginner's costliest failures (Chapter 2's whole lesson), and the retell makes them LOUD: you cannot smoothly produce words for a detail you never registered. The probe is also cheap — one spoken attempt, ten seconds — and it targets precisely: the stuck clause names the stuck reading, not vaguely 'the problem is hard'. Dee's version: 'I retell the ticket to the rubber duck before reading the code; wherever the sentence stalls is where the ticket is lying to me.'",
          where: "The minute before every hunt; the stalled sentence in every retell; the misread caught at ten seconds' price instead of a morning's.",
          connects: "Chapter 2's guards (the retell runs beside the underline); the fact hunt (the probe's findings feed it); the two-sentence discipline (the form the probe re-fills).",
          how: "Catch one slide deliberately, aloud: attempt the retell of a real note at speed; stop at the stall ('how long... from WHERE exactly?'); go back to the note for exactly that detail; re-attempt. The stall cost ten seconds; the misread it caught would have cost a solving.",
        },
        {
          term: "Words-face limits — when words are the wrong face",
          what: "The words-face has a jurisdiction, and its edges teach the chooser's first clause: words carry the ASK and the REASONING best — and they carry many-items-many-facts BADLY. Ben's five prose pages are the specimen: the rules were in there, and finding 'the whole crates rule' meant reading everything, because prose buries facts inside sentences (Chapter 3's hunt existed precisely to dig them out). The limits are three: many items (five stock lines in a paragraph read like a list you must hold in your head); many facts per item (each item's count, weight and price scatter across three sentences); and shape (the round's loop was IN the words and no reader saw it). When a problem hits any of the three, the words-face hands over: the table takes the many-items, the diagram takes the shape — and the retell stays anyway, as the page's first two sentences, because every representation wants an ask.",
          why: "Because knowing a tool's LIMITS is what makes the chooser possible: the beginner who loves the retell tries to hold Saturday's whole stock in two sentences and drowns; the one who knows words' jurisdiction hands the items to the table and keeps the ask in the words. The limits also explain the module's arc: Chapter 3's hunt was the bridge FROM prose (facts buried) TO lines — and the table is the lines' grown form.",
          where: "Every five-page brief; every paragraph of stock counts; every route described in sentences that wanted a map.",
          connects: "The table (the many-items face, next lesson); the diagram (the shape face, Lesson 3); the chooser (the three jurisdictions, decided).",
          how: "Feel one edge deliberately, aloud: read Saturday's stock as prose ('five crates of rolls at 24 rolls and 8 kg each, four trays of buns at 12 and 4 kg...') and try to answer 'how heavy is the juice?' from memory — then hand the same facts to the table's weight column and answer by looking. The jurisdiction, felt.",
        },
      ],
      figure: {
        file: "ps_m1_ch6_fig1_retell.png",
        caption: "Figure 1.16 — The words-face: the retell as the page's first two sentences (sentence one, the ask: 'Rosa wants the round's minutes'; sentence two, the material: '7.3 km of legs at 12 km/h — depot-stall, stall-bakery, bakery-depot'); the honesty meter printed (shorter, keeping ask, unit, rules — or not yet understood); the slide-catcher at work (the stalled clause: 'which minutes? — the ROUND'); and the limits marked (many items, many facts, shape — the three places words hand over).",
        reading: [
          "Reading the picture: the left panel is the two-sentence shape — the ask boxed above the material, each with its job, the reader's two separate checks drawn.",
          "Read the centre panel as the meter: the note shrinking — five sentences, three, two — with the rule printed beneath (the ask, the unit, the rules stay; everything else may go).",
          "Use the right panel as the probe: the retell attempted at speed, one clause stalling, the slide named ('which minutes?'), the note re-read for exactly that — the ten-second catch.",
        ],
      },
      exercise: {
        title: "Exercise — Retell, two sentences, slide",
        task: "Part one: retell Mr. Osei's Thursday brief in exactly two sentences — the ask, then the material — keeping every rule. Part two: attempt a fast retell of a real note from your week and catch one slide: the clause that stalls, and what the re-read found. Part three: name one problem of yours that words carry WELL, and one that words carry badly — say which face each should hand to.",
        hint: "Part one: the ask is one clause ('load the van inside its rules'); the material is every rule and fact the answer eats. Part three: words carry asks and reasons; they drown in stock lists and never show a loop.",
        solution: [
          "The two-sentence retell: 'Mr. Osei wants the van loaded with as many whole roll crates as its rules allow, plus the juice packs riding.' 'The material: at most 300 kg on the plate (240 aboard already), crates at 8 kg whole, packs of 6 at 3 kg, done by half twelve — and the float's 40 coins untouched.' Every rule survives; the ask stands alone in sentence one; the meter reads honest.",
          "The slide, caught live: the fast retell of a school note — 'the trip needs a permission slip by Friday' — stalls on 'by Friday': START of day? End? The re-read finds 'by Friday 9:00, to the form room, NOT the office'. Three details the first read slid past, caught at the cost of one stalled clause — and the solving now delivers a slip to the right room at the right hour instead of a slip to the office on Friday afternoon.",
          "The two jurisdictions: words carry WELL — the ask and the reasoning of my week's real choice ('which of two shifts to take': the ask, the trade-offs, the reasons — pure words territory). Words carry BADLY — my week's shopping list problem (eight items, three facts each: 24 facts in prose — the table's jurisdiction), and my bus connection question (two routes, one interchange: the SHAPE wanted a diagram). The chooser's first two clauses, met in my own week.",
        ],
      },
    },
  ],

};
