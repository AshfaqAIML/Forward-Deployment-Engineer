// Course 5 (ps) — Module 5 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (find it: the hunt for the first wrong number).
// Arithmetic verified in scripts/ps_m5_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Checking and Improving Solutions",
    chapter: "Finding and Correcting Mistakes",
    coverTitle: "Finding and Correcting Mistakes",
    coverMeta: [
      "Module 5 — Checking and Improving Solutions · Chapter 2 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 5 Chapter 1 — a verdict of FAILED is where this chapter begins",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 5, Chapter 2: Finding and Correcting Mistakes · FDE Academy",
    intro: {
      para: "Chapter 1 taught the check, and every check ends in one of two words: passed, or failed. This chapter is what happens after the word FAILED. A failed check is only an alarm — it says a mistake exists, somewhere, and nothing else. Where does the mistake live? What kind is it? And once found, how is it fixed without leaving three new mistakes behind? Those are three separate skills — finding, naming, and fixing forward — and each gets a lesson of its own, because each is where a different kind of solver gives up.",
      para2: "The stall meets the hunt on ledger night. The festival takings are entered line by line — rolls 63 coins, buns 96 coins, juice 72 coins — and the ledger's total says 247. The drawer, counted twice, holds 231. Both numbers cannot be true: 247 − 231 = 16 coins of difference, and sixteen coins is real money — a full crate-and-a-bit of rolls. The old Ben would have re-added the same three lines with the same tired eyes (Chapter 1's redo, catching nothing), then shrugged and let the till absorb the mystery. The new Ben has Chapter 1's roads and one new idea: a mistake is a THING that lives at a PLACE — between the last right number and the first wrong number — and things that live at places can be hunted, found, and fixed.",
      para3: "Three lessons carry the chapter. Lesson 1 teaches the hunt: the error arrow that locates a mistake between two numbers, the test-the-middle discipline that halves the search, and the fresh-source principle that starts from what the world vouches for. Lesson 2 teaches the naming: the five mistake families — copied wrong, wrong operation, arithmetic slip, skipped step, wrong input — because the family determines the fix. Lesson 3 teaches the correction: fix the source never the tail, walk the fix downstream to everything that consumed the wrong number, and record it all in the error ledger — the check page's second element, and the market's memory.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the craft — the error arrow, the mistake family, and the downstream walk — because finding is hunting, naming is diagnosis, and fixing is a walk, never a patch.",
    workedIntro: "The worked examples run three honest hunts: the ledger night — sixteen coins of difference tracked to a single miswritten number; the short-packed crate — a perfect rule beaten by a changed world; and Rosa's pay note — the cancelled stop that lived nowhere in writing and overpaid her by 3 coins.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a failed check is: an alarm bell, not a verdict on you — it announces a mistake exists, and hunting it is a search problem.",
    "Read the error arrow: the mistake lives between the last right number and the first wrong number — find those two numbers and you have the mistake cornered.",
    "Run the binary hunt: test the middle first, halve the remaining range, and say why halving finds a mistake in a chain of 60 numbers in about 6 tests.",
    "Start from the fresh source: hunt outward from the numbers the world itself vouches for — the drawer, the shelf, the wall, the note.",
    "Name the five mistake families: copied wrong, wrong operation, arithmetic slip, skipped step, wrong input — and match each to its fix.",
    "Diagnose a family from its symptom: a difference of 16 that survives a redo points at a copied number, not at arithmetic.",
    "Say why family naming comes before fixing: the family determines the fix, the prevention, and who needs telling.",
    "Refuse the patch: never correct a total to match a drawer — fix the line that was wrong, at its source, and let the total recompute.",
    "Walk the fix downstream: every number that consumed the wrong number gets recomputed — Monday's order built on 79 must lose its 16 extra rolls.",
    "Keep the error ledger: date, finding, family, fix, prevention — the market's memory, and the check page's second element.",
    "Run a blameless hunt: name the family, never the culprit — systems catch mistakes, blame buries them.",
  ],

  familiar: {
    paras: [
      "Ledger night, festival edition, and the stall's back room is quiet except for the click of the adding machine. Ben enters the three takings lines: rolls 63 coins, buns 96 coins, juice 72 coins. The machine hums out the total: 247. Amara, who has counted the drawer twice because festival drawers are big, lays the counted pile in front of him: 231. The room goes very quiet. Sixteen coins is a crate of rolls and a half; it is also, if nobody can say where it went, the kind of quiet loss that eats a stall from the inside.",
      "The old Ben re-adds the same three lines in the same order, gets 247 again — of course he does; the machine is not tired — and starts to say 'the drawer must be wrong.' The new Ben stops him with Chapter 1's lesson: re-adding as written is a redo, and a redo shares everything with the original, including its mistakes. Instead he does what a hunter does: he tests the MIDDLE line first. Buns: the bun trays that came back hold 48 buns unsold of the 96 stocked, so sold buns are 96 − 48 = 48, and at 2 coins each that is 48 × 2 = 96 coins — the ledger's bun line is right. Then juice: every juice pack went out — 24 bottles at 3 coins each, 24 × 3 = 72 — the juice line is right. So the difference hides in the roll line: the ledger says 79... and the roll shelf's card says 144 stocked, 81 left, so sold rolls are 144 − 81 = 63 — the drawer was right all along, and a 63 that was written as 79 is the whole mystery. Sixteen coins: 79 − 63 = 16, found in three tests, at a place, in a family — a copied number — and fixable at its source.",
      "Dee, hearing the story next morning, nods the nod of a woman who has run this hunt on systems with a thousand lines. 'The hardest part was never the finding,' she says. 'The hardest part is the last step — what you do after you find it. The amateur patches the total. The professional fixes the line, then walks the fix through everything downstream that trusted it — and writes it down, so the same mistake is loud next time instead of quiet.' Tonight Ben starts the error ledger, and the check page gains its second element.",
    ],
    transition: "We begin where every hunt begins: with the fact that a mistake is a thing that lives at a place.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Find it: the hunt for the first wrong number",
      paras: [
        "This lesson teaches the hunt itself. The error arrow that locates a mistake between two numbers, the test-the-middle discipline that halves the search, and the fresh-source principle that tells the hunter where to stand. The ledger night is the specimen the whole chapter keeps returning to.",
      ],
      concepts: [
        {
          term: "The error arrow — the mistake lives between two numbers",
          what: "THE ERROR ARROW is the finding of this lesson: a mistake in a chain of numbers lives at a PLACE — on the arrow between the LAST RIGHT NUMBER and the FIRST WRONG NUMBER. On ledger night, the drawer's 231 is vouched for by the world, so the first wrong number is the total 247, and the last right numbers are wherever the mistake entered — the roll line. The hunt for a mistake is never a hunt through everything; it is a hunt for TWO numbers: the last one still true, the first one already false. Find them, and the mistake is cornered on the arrow between.",
          why: "Because searching 'everywhere' is how mistakes survive busy nights — everywhere is too big, and tired hunters quit. A place is searchable. And the principle scales without limit: on ledger night the chain is three lines long; on Dee's dashboards the chain is thousands of numbers — but a mistake still enters at one place, still inherits everything downstream of that place, and still sits on exactly one arrow. The size of the chain changes the hunt's length, never its shape.",
          where: "The ledger night; any chain: takings lines to total; crates loaded to shelf count; steps in a flow page; Rosa's stops to her pay.",
          connects: "Module 4's flow page (every arrow on it is a possible error arrow — a mistake enters where a hand-off is trusted); Chapter 1's verdicts (FAILED is the alarm that starts the hunt); the missing-step hunt (Module 4 — a hunt for a missing box; this chapter hunts a wrong number, the same walking discipline).",
          how: "Draw ledger night's arrows: the roll line 79, the bun line 96, the juice line 72, the total 247. The drawer's 231 vouches the far end is wrong. Hunt: the world vouches the bun line (48 × 2 = 96, tray-checked) and the juice line (24 × 3 = 72, rack-checked) — so the first wrong number is 79, and the last right number before it is the sold-roll count the world holds: 63. The arrow: from the shelf's card (63) to the ledger's pen (79) — the mistake lives on the transcription, exactly one arrow long.",
        },
        {
          term: "Test the middle — halve the hunt",
          what: "TEST THE MIDDLE is the hunter's discipline: when the mistake is known to live somewhere in a range, do not check the range from the top like a reader — check the MIDDLE first, and let the result cut the range in half. A middle number that is right moves the last-right marker past it: the mistake lives after it. A middle number that is wrong moves the first-wrong marker to it: the mistake lives at or before it. Either way, half the range is eliminated with one test, and the next middle halves what remains.",
          why: "Because checking in order is slow in exactly the way that matters: on a long chain, the mistake's position is random, and order-walking finds it after however many steps its position forces — on a chain of 60 numbers, sixty tests in the worst case. Halving is different: 60 becomes 30 becomes 15 becomes 8 becomes 4 becomes 2 becomes 1 — and 2 × 2 × 2 × 2 × 2 × 2 = 64, so six halvings cover any chain of 60 or fewer: about 6 tests instead of up to 60. The hunt's cost stops growing with the chain's length, which is the whole trick.",
          where: "Ledger nights; any long list where one number is wrong; Dee's production hunts — a failing pipeline of stages; the market's stock-take discrepancies.",
          connects: "Module 2's trying simple cases (the spirit: change the search, not the effort); the fresh-source principle (next concept — the middle test needs numbers the world can vouch for); the honest trade (each halving test costs one check; the test buys half the range — the best trade in hunting).",
          how: "Run the halving on a longer hunt: a 40-line festival ledger with a wrong total. TEST 1: the line 20 steps in — right; the mistake lives in lines 21 to 40. TEST 2: line 30 — right; lines 31 to 40. TEST 3: line 35 — wrong; lines 31 to 35. TEST 4: line 33 — right; lines 34 to 35. TEST 5: line 34 — wrong: the mistake lives at line 34 or the arrow before it. Five tests, forty lines, one cornered mistake — and the last-right and first-wrong markers tell you exactly which arrow to read.",
        },
        {
          term: "The fresh source — hunt outward from what the world vouches for",
          what: "THE FRESH SOURCE PRINCIPLE: a hunt needs numbers that are true by construction — counted by the world, not written by the suspect chain. The drawer's counted 231, the shelf card's 144 and 81, the tray counts, the wall's 300 — these are POSTS, fresh because they were read from the world this evening, independent of the ledger being hunted. Every hunt starts from the posts and walks INWARD toward the suspect chain; a hunt that starts inside the suspect chain and walks outward has no ground to stand on.",
          why: "Because the middle test needs a verdict — right or wrong — and verdicts come from roads back (Chapter 1). The drawer vouches for the total's falsehood from outside; the tray-count vouches for the bun line from outside. Without fresh sources, every 'check' is the ledger grading its own homework — the stacked-check trap at its most comfortable. The hunter's first move is therefore not a test at all: it is collecting the posts — what does the world already know, for free, from outside the chain?",
          where: "Every hunt ever run: drawers, shelf cards, rack counts, van slips, Rosa's ticked route sheet; in engineering, the logs, the metrics, the user's report.",
          connects: "Chapter 1's anchor road (the posts ARE anchors, read before the hunt); the mistake family 'wrong input' (this lesson's posts become Lesson 2's evidence: a post that disagrees with everything upstream names the family); blamelessness (posts judge numbers, not people — which is the next lesson's quiet foundation).",
          how: "Gather the posts on ledger night before touching the ledger: the drawer's 231, counted twice; the roll card's 144 stocked and 81 left; the bun trays' 48 left of 96; the empty juice rack, all 24 gone. Four posts, each vouched by the physical world. Now the ledger is not a mystery but a suspect with witnesses — and the hunt is arithmetic: which post does each line fail?",
        },
        {
          term: "Hunt before blame — mistakes are search problems",
          what: "The hunt's first rule is about the hunter: a mistake is a SEARCH problem, not a character problem. The drawer is short; the total is wrong; the shelf ran dry — none of these statements say anything about anyone's effort, honesty or worth. The hunt asks WHERE and WHAT KIND, never WHO. This is not softness — it is technique: blame narrows the hunter's eyes (you look where you already resented looking), and worse, blame teaches the market's next mistake to hide, because the person who notices it first becomes its owner.",
          why: "Because mistakes are drawn to the light or the dark, depending on what waits there. A stall where the finder of a mistake is thanked hunts its mistakes at six o'clock in pencil; a stall where the finder is blamed hunts them at close of business, or never. Dee's team says it plainly: you get the mistakes you make safe to report — and the market is a system too, running on the same rule as a team of engineers at 3 a.m.",
          where: "Every hunt, every stall, every team: the moment the alarm rings is the moment the culture decides if it gets rung again.",
          connects: "The blameless rule (Lesson 3 — the ledger's record names families, never finders); the error ledger (a written record is blame's natural enemy: dates and families, not names and shame); Dee's postmortems (engineering's version of the same discipline, imported whole).",
          how: "Watch the discipline work on ledger night: Amara's first sentence is 'sixteen coins of difference, and a place it lives' — no 'who did this', because who is not a where. The hunt runs three tests, finds the arrow, names the family (a copied 63 written as 79), and fixes it in two minutes. The finder — Ben — writes the ledger entry himself, and the entry's first line is the finding, not the finder: 'Festival Saturday: roll line 79 where the card says 63 — transcription.' The stall's next mistake, wherever it lives, will walk into the light of its own accord.",
        },
      ],
      figure: {
        file: "ps_m5_ch2_fig1_arrow.png",
        caption: "Figure 5.4 — The error arrow: the ledger chain drawn as boxes — the roll line 79, the bun line 96, the juice line 72, the total 247 — with the drawer's counted 231 standing outside as the world's post, refusing the total; the hunt's verdicts marked beside each line (bun line vouched by trays: RIGHT; juice line vouched by the empty rack: RIGHT; roll line 79 against the card's 63: WRONG); and between the card's true 63 and the ledger's false 79, a single red arrow labelled 'the mistake lives HERE — between the last right number and the first wrong number', with the family stamp beside it: COPIED WRONG.",
        reading: [
          "Reading the picture: the arrow is the whole lesson — a mistake is a thing that lives at a place, and the place is always between the last number the world still vouches for and the first number it no longer does.",
          "Follow the hunt's verdicts in the order they were won: the posts (drawer, trays, rack, card) stand outside the chain and judge it; the middle was tested first, the roll line cornered last.",
          "Use the figure as the map of every future hunt: draw the chain, stand the posts, test the middle, and let the last-right and first-wrong markers walk toward each other until the arrow between them is one step long.",
        ],
      },
      exercise: {
        title: "Exercise — Hunt the van load",
        task: "The festival load: 6 crates at 8 kilograms were said to ride at 48 kilograms, and Mr. Osei's slip says 56 kilograms. The van wall is 300 kilograms. Part one: draw the chain and the posts — what does the world vouch for, outside the chain? Part two: run the middle-test hunt to corner the mistake, naming each test's verdict. Part three: name the arrow the mistake lives on, and say what the two candidate families are before Lesson 2 names them properly.",
        hint: "Part one: the crates themselves can be counted in the van; the slip was written by the loader; the wall is a post but vouches for nothing here. Part two: with one number in the chain, the hunt is about what fed it — the crate count and the crate weight are the chain's links. Part three: 6 × 8 = 48 is true arithmetic, so where can 56 come from? Try 6 × 8 = 48 against 7 × 8 = 56.",
        solution: [
          "The chain and the posts: CHAIN — 6 crates, 8 kilograms each, a multiplied load of 48, a slip reading 56. POSTS — the van itself, countable now: the crates in the van; the standard crate, weighable: 8 kilograms, stamped and stable for a year. The wall (300) vouches for nothing here — no number in the chain depends on it.",
          "The middle-test hunt, run honestly: TEST 1 — count the crates in the van: 7, not 6. The first wrong number is the count; the last right number is the slip's own arithmetic (7 × 8 = 56, exactly what the slip says). TEST 2 — the load itself: 7 crates at 8 kilograms truly ride at 7 × 8 = 56, so the slip's arithmetic is right and the CHAIN's head was wrong.",
          "The arrow and the candidate families: the mistake lives between the order (6 crates, confirmed) and the load (7 crates, counted) — one crate joined the load after the order was drawn. Candidates: a COPIED WRONG (the slip written against the wrong order line), a SKIPPED STEP (the extra crate loaded without its order line ever being updated), or a WRONG INPUT (the order said 6 while the festival needed 7). Which family it truly is depends on a question for Mr. Osei — the next lesson's job — but the hunt is already over: the mistake is one crate old, one arrow long, and cornered between two numbers the world still vouches for.",
        ],
      },
    },
  ],

};
