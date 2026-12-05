// Course 2 (fm) — Module 1 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (counting as matching; the counting numbers;
// number as idea vs numeral).
// Arithmetic in scripts/fm_m1_math_check.py (matching counts, tallies).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "What Are Numbers?",
    coverTitle: "What Are Numbers?",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 1 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "The course's first chapter: the idea of number, before any operation",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 1: What Are Numbers? · FDE Academy",
    intro: {
      para: "The course begins at the beginning: not with sums, but with the idea underneath all sums. A number is an answer to the question 'how many?' — and this chapter takes that idea apart gently: counting as one-touch-per-thing matching (the shepherd's craft), the counting numbers 1, 2, 3... as the ladder that never ends, the difference between a NUMBER (the idea — 'twelve') and a NUMERAL (the written sign — '12', 'XII', 'twelve' again in words), and the deep trick that makes all of mathematics possible: symbols that stand for amounts, so amounts can be reasoned about without the things themselves in the room. No arithmetic yet — just the concept, seen clearly.",
      para2: "The world of the chapter is Amara's market stall, where the course's whole story lives. Every crate, coin and customer is a chance to ask 'how many?' — and the chapter's craft is making that question precise: the one-to-one touch (each roll counted exactly once), the order that does not matter (counting the tray left-to-right or right-to-left gives the same twelve), and the zero that is coming (Chapter 2's guest, previewed here only as 'the empty tray'). Ben, the new assistant, appears at the end — watching, not yet counting — because his story (Module 2's apprenticeship) starts where this chapter ends: with number owned as an idea.",
      para3: "Three lessons carry the chapter. Lesson 1 meets counting as matching — the touch-craft, the counting numbers, and the last-number-said rule. Lesson 2 separates the idea from the sign: number versus numeral, the many costumes one amount can wear (12, XII, twelve, a dozen), and the tally as the first written record. Lesson 3 builds the symbols' power: a digit standing for an amount, amounts compared without the things present, and the beginning of the number line's story — where Chapter 6 will take it further.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary is deliberately small — counting, number, numeral, tally, match — because this is the course's foundation stone, and every later chapter builds on these exact words used in these exact ways.",
    workedIntro: "The worked examples run the stall's own counts: a tray of rolls counted three ways (order does not matter), a crate estimated and then counted exactly, and the tally card that proves the morning's customers — each one a small, complete story of the chapter's craft.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a number IS: the answer to 'how many?' — an idea, not a written sign.",
    "Count by one-to-one matching: touch each thing once, say one number word per touch.",
    "Use the last-number-said rule: the final word spoken ('...eleven, twelve') IS the count.",
    "Explain why counting order does not matter: left-to-right, right-to-left, by pairs — same twelve.",
    "Distinguish NUMBER (the idea — twelve) from NUMERAL (any sign for it — 12, XII, 'twelve').",
    "Read the same amount in several costumes: 12, XII, twelve, a dozen — one number, many signs.",
    "Use a tally: one stroke per thing, groups of five, the first written record of a count.",
    "Say why symbols have power: they let us reason about amounts without the things in the room.",
    "Compare two counts by matching (which tray has more rolls?) — without any arithmetic.",
    "Recognise 'the empty tray' as the question zero answers — previewed, arriving in Chapter 2.",
    "Trace the counting numbers' ladder: 1, 2, 3, ... — it starts, and never ends.",
  ],

  familiar: {
    paras: [
      "The morning bake, 6 a.m. Amara slides the first tray onto the stall's counter — rolls, fresh, in neat rows — and asks the question that starts the whole course: 'How many?' Her grandmother, she tells Ben later, taught her to count sheep this way, in a village market three generations back: touch each thing exactly once, say one word per touch — one, two, three — and the last word you say is the answer. Twelve rolls. Not 'about twelve', not 'some' — twelve, a definite answer to a definite question, found by a craft so old it has no inventor.",
      "Then she breaks the thing open, the way good teachers do. 'Twelve,' she says, pointing at the tray. 'Is the twelve IN the rolls?' Ben looks. The rolls are flour and crust; the twelve is not an ingredient. Is it in the WORD 'twelve'? Other languages say douze, zwölf, kumi na mbili — the sound is different, the amount is the same. The twelve, Amara says, is an IDEA — the answer to 'how many?' — and the word, the written 12, even the Roman XII are just COSTUMES the idea wears. This is the chapter's key: hold the idea steady (the amount) and the costumes become tools you can choose between, instead of mysteries you must obey.",
      "And the day's small drama: a customer with a coin for every roll — one coin per roll, matched, none left either side. Twelve and twelve, PROVEN equal without any arithmetic at all — just matching, the shepherd's proof, older than the plus sign by some thousands of years. That is where mathematics begins, Amara says: not in symbols, but in the trust that 'how many?' has an answer, that the answer is the same no matter how you count, and that two amounts can be compared touch by touch. The symbols come later — and when they come (Lesson 3), you will see they are not cold marks but a way to carry the rolls, the coins and the whole market stall in your pocket.",
    ],
    transition: "We begin where counting begins: with the touch — one thing, one word, one number.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Counting: the touch, the word, and the ladder",
      paras: [
        "This lesson meets the craft under everything else. Counting is MATCHING: each thing in the group is touched exactly once, and each touch is paired with exactly one number word, spoken in order. From this simple matching flows everything: the last-number-said rule (the final word IS the count), the order-does-not-matter guarantee (any route through the group pairs the same words), and the counting numbers themselves — 1, 2, 3, ... — the ordered ladder of words that starts at one and never ends.",
      ],
      concepts: [
        {
          term: "Counting as matching — one touch, one word",
          what: "To count a group is to MATCH its members against the counting words in order: touch one thing, say 'one'; touch a different thing, say 'two'; continue until every thing has been touched exactly once. The rules of the craft: EACH THING ONCE (a roll touched twice is counted twice — an error; a roll missed is an error), and ONE WORD PER TOUCH (no word without a touch, no touch without a word). A group counted this way is not 'guessed at' — it is measured, as exactly as a tray is weighed, and the measure is the count.",
          why: "Because counting is the foundation the whole course stands on, and the foundation is a CRAFT with rules, not a gift some people are born with. The two classic counting errors — double-touching (the same roll counted 'four, five' as the hand wobbles back) and skipping (a row missed between 'nine' and 'ten') — are not 'bad at maths'; they are craft-slips, and the touch-discipline fixes them mechanically: move in a pattern (rows left to right, top to bottom), and let the hand lead the words, never the reverse. The learner who counts slowly and exactly now is the learner who estimates honestly in Chapter 7.",
          where: "Stock counts, customer counts, till counts; every 'how many?' the working day asks; the base under addition (Module 2 Chapter 1 joins counted groups).",
          connects: "The last-number-said rule (next concept) is this matching's finish line; the number line (Chapter 6) is the ladder made spatial; every operation in the course is a story about counted amounts.",
          how: "Count three real groups with the touch-craft, patterns said aloud: a tray of rolls (rows, left to right — '...ten, eleven, twelve'), a handful of coins (move each counted coin to a second pile — counted and uncounted never mix), the morning's customers on a tally card (one stroke per entry through the door). For each: the pattern named BEFORE counting starts, and the last word said held up as the answer.",
        },
        {
          term: "The last-number-said rule — the count is the finish line",
          what: "When the matching ends, the LAST NUMBER WORD SPOKEN is the count of the group — that is the rule, and it is stranger than it looks. In 'one, two, three, four, five' for a group of five rolls, the word 'five' is doing double duty: it names the fifth position in the ladder AND the size of the whole group. The rule works because the ladder never repeats and never skips: five words spoken means five touches made, means five things matched. Say the rule plainly: the count of a group is the last word you say when you touch each thing once.",
          why: "Because beginners often stop one word early or run one word past the last thing ('...eleven, twelve' with only eleven rolls — the word raced ahead of the hand), and the last-number-said rule names the exact place the answer lives: the finish line, not the middle, not one past the end. The rule also quietly introduces the ordinal-cardinal double life (fifth position vs five in total) that dates, floors and pages run on — the 'page 5' that is the fifth page AND five pages in — and that Chapter 6's number line will make visible.",
          where: "Every count ever taken; page numbers, floors, race positions (the ordinal side); inventory and attendance (the cardinal side).",
          connects: "The touch-craft (previous concept) ends here; the ladder (next) supplies the words the rule finishes with; Chapter 6's number line turns 'last said' into 'farthest point reached'.",
          how: "Run the rule on three counts, deliberately: count six coins — 'one...six' — and say the rule: 'the last word was six: the count is six.' Re-count the same coins in a different order — 'the last word is STILL six: the count did not move.' Then the error-demonstration: count aloud but stop the hand one early — 'I said five, but a coin is untouched: the rule says re-count, not guess.' The finish line, respected.",
        },
        {
          term: "Order does not matter — any route, same count",
          what: "Count a group left-to-right, right-to-left, by rows, by columns, in pairs, in a spiral — the count is the SAME. The guarantee's reason lives in the matching: the counting words do not care which thing each word pairs with, only that each word pairs with exactly one thing. Twelve rolls counted from any direction are still twelve — the amount belongs to the GROUP, not to the route. The one thing that DOES change the count is the group itself: adding a roll (thirteen) or removing one (eleven) changes the answer; re-ordering never does.",
          why: "Because this guarantee is what makes counting TRUSTWORTHY — two people counting the same crate must agree, or counting would be opinion. The beginner who re-counts 'to be sure' and gets a different number has found an error in one of the counts (a skip, a double-touch) — not a different 'version' of the amount. The guarantee also previews a deep theme: some things about numbers depend on arrangement (which roll is where) and some do not (how many rolls there are) — and mathematics is largely the study of what survives rearrangement. The count survives everything.",
          where: "Reconciliation (two counters, one answer — the till check); any recount after a 'that can't be right' moment; the foundation for 'commutative' ideas in Module 2 (5 + 3 = 3 + 5 — the tray turned).",
          connects: "The matching view explains WHY (words pair, not positions); Module 2 Chapter 1's order-freedoms are this guarantee, grown up; Chapter 6's comparisons lean on it (same count, any layout).",
          how: "Prove it once by hand: count a dozen rolls left-to-right (twelve), then right-to-left (twelve), then by taking them off the tray one at a time into a bag (twelve — the group scatters, the count holds). Say the sentence after each: 'the route changed; the group did not; the count did not.' Then break it honestly: count with a roll hidden — 'eleven: the GROUP changed, and the count correctly changed with it.'",
        },
        {
          term: "The counting-number ladder — it starts, and never ends",
          what: "The counting numbers are 1, 2, 3, 4, 5, ... — an ordered list that begins at one and continues forever: after every number comes another (add one more thing, say the next word). There is no last counting number — 'a million and one' beats 'a million', always. The list is a LADDER: each rung is one amount, the rungs are evenly spaced by the rule 'the next', and climbing is exactly what counting does. Early rungs have names every language gives small children (one to ten); the pattern of the names then composes (twenty-one, twenty-two...; a hundred and one...) — the ladder's naming becomes Chapter 7's place value.",
          why: "Because 'never ends' is the first genuinely mathematical idea the course meets: no largest number, no edge to the ladder, no matter how big the market or the world gets. It is also a claim that can be TESTED in thought: name any number — say a trillion — and 'plus one' beats it; so no candidate can be last. The endlessness is what lets numbers describe any amount the future brings (the machine world's billions and the data world's trillions — Course 1's numbers were counting numbers, all of them) and it plants the question Chapter 3 will answer: does the ladder continue DOWNWARD past one? (It does not — but a different ladder, the integers, will.).",
          where: "Every count, every list position, every 'what's the biggest number?' playground question; the amounts the digital world runs on (file sizes, users, stars).",
          connects: "Chapter 2 adds zero and calls the extended list the whole numbers; Chapter 3 mirrors the ladder below zero (the integers); Chapter 6 draws the ladder as a line; Chapter 7 writes big rungs compactly (place value).",
          how: "Walk the ladder three ways: aloud to twenty (the names' pattern heard), then by tens to a hundred (the rhythm of the rungs), then the endlessness-test: 'What is the biggest number? — A trillion! — Plus one. — ...a trillion and one! — Plus one.' Say the conclusion: 'every candidate is beaten; the ladder has no last rung.' Then the honest note: 'one is the FIRST rung — what lies below it is not nothing; it is Chapter 2's story.'",
        },
      ],
      figure: {
        file: "fm_m1_ch1_fig1_touch.png",
        caption: "Figure 1.1 — Counting as matching: the tray of twelve rolls with one-to-one touches (each roll touched once, one word per touch — 'one, two, three...'); the last-number-said rule ('the final word IS the count'); order-does-not-matter (three routes through the same tray, one twelve); and the counting-number ladder 1, 2, 3, ... starting at one and running off the page.",
        reading: [
          "Reading the picture: the top panel is the touch — a tray of rolls, each with a single small arrow of touch, the number words walking across them in order, and the two error-marks drawn faintly and crossed out (a double-touch, a skip) with the caption: 'each thing once; one word per touch.'",
          "Read the middle panel as the finish line and the guarantee: the last word 'twelve' circled and tied by an arrow to the whole tray ('the count is the finish line'), and three different routes drawn through the same rolls — left-to-right, right-to-left, spiral — each ending at the same twelve: 'the route changed; the count did not.'",
          "Use the bottom panel as the ladder: the rungs 1, 2, 3, ... drawn as steps beginning at one, marching right and running off the page edge with a '...' — and beneath it, the endlessness-test in speech bubbles ('A trillion!' 'Plus one.'), with the first rung marked and a small arrow pointing down to 'below one: Chapter 2's story.'",
        ],
      },
      exercise: {
        title: "Exercise — The touch, the finish line, the ladder",
        task: "Part one: count a real group (coins, buttons, apps on a screen) with the touch-craft — the pattern named first, each thing once, the last word held as the answer. Part two: re-count the same group in a different order and say what must happen and why. Part three: the endlessness test with a partner — the biggest number you can name, beaten; and the sentence about the first rung.",
        hint: "Part one: the pattern ('rows, left to right') BEFORE counting; the last word IS the count. Part two: the same count — the words pair with things, not positions; only changing the GROUP changes the count. Part three: any candidate plus one beats it — no last rung; one is the first rung, and below it lies zero's story (Chapter 2).",
        solution: [
          "The touch: pattern named aloud first ('I will count rows, left to right, top to bottom'), then the count — one touch per thing, one word per touch, no doubling back — and the last word spoken is written down as the count. The craft's two errors were excluded by design: the pattern prevented skips, and the moving hand (or moved coins) prevented double-touches.",
          "The re-count: a different route — right to left, or by columns, or moving each counted item to a second pile — and the answer is the SAME. The reason: the counting words pair with THINGS, not with positions, so the pairing exists no matter the order; only adding to or removing from the group changes the count. Two people, one answer: that agreement is what makes counting trustworthy.",
          "The endlessness: 'What is the biggest number?' — any candidate named (a million, a trillion, a googol) is beaten by 'plus one'; so no number is last, and the ladder runs forever. And the first rung is ONE — the smallest counting number; what lies below is not 'nothing', it is the question Chapter 2 answers: zero, the empty tray, and the whole numbers.",
        ],
      },
    },
  ],

};
