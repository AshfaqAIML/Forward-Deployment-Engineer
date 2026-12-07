// Course 2 (fm) — Module 2 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (the join verb; commutative and associative
// laws; zero the identity).
// Arithmetic in scripts/fm_m2_math_check.py (sums, carries, nines casts).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Arithmetic",
    chapter: "Addition",
    coverTitle: "Addition",
    coverMeta: [
      "Module 2 — Basic Arithmetic · Chapter 1 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 1's place value — now the join verb mastered fully",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 2, Chapter 1: Addition · FDE Academy",
    intro: {
      para: "Module 2 opens with Ben's apprenticeship. Ben is the new assistant whose missing-digit near-disaster (3,250 written as 325) Module 1 caught by luck and a read-back; Amara has now sat him down at the stall's side table and started him at the beginning: the arithmetic itself, one verb at a time, until each is a craft. The first verb is addition — the joining of quantities — and this chapter takes it further than Module 1 needed to: the three laws that make addition free (any order, any grouping, zero changes nothing), the column method carried through cascades of carries, five-row tills that must not drift, and the head-strategies (making tens, compensation, breaking apart) that make a market trader faster than a calculator on every sum under a hundred.",
      para2: "The stakes are the till and the stock sheet. A week of takings is one five-row sum; a stock count is a three-shelf join; an order check is a sum with a reverse-check. Module 1 taught the beginner's column addition; this chapter makes it professional: carries spoken as exchanges, sums estimated before they are computed, answers verified two ways (reverse and the nines cast), and — the quiet goal — Ben's own confidence rebuilt, because the boy who once feared the columns is about to be the one who audits them.",
      para3: "Three lessons carry the chapter. Lesson 1 names the verb and its three laws of freedom. Lesson 2 masters the columns: single carries, carry cascades, many addends, and decimal joins. Lesson 3 builds the head-strategies and the checks: making tens, compensation, breaking by place value, and the nines cast that catches a wrong digit on any page of sums.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of joining — addend, sum, carry, the laws' names — is the language every later operation chapter borrows, because subtraction, multiplication and division are each defined by how they relate to addition.",
    workedIntro: "The worked examples run Ben's first training week: the five-day takings totalled in columns, the three-shelf stock count joined three ways, and the order check on the very cable ties that started his story — now added correctly, estimated first, and verified by reverse and cast.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Name the parts of an addition: the addends, the plus sign, the sum — and read a sum aloud in story words.",
    "State and use the commutative law: order does not change the sum (24 + 18 = 18 + 24 — the tray turned).",
    "State and use the associative law: grouping does not change the sum ((20 + 13) + 7 = 20 + (13 + 7)).",
    "Say what zero is for addition — the identity: adding zero changes nothing, and empty rows are simply skipped.",
    "Add multi-digit numbers in columns: aligned positions, every carry written, the exchange sentence spoken.",
    "Work sums with carry cascades (1,847 + 2,968) where every column overflows into the next.",
    "Total many addends (a five-row till) with a running total, pairing columns to tens where they invite it.",
    "Add decimals with the points anchored, in money costume to the penny.",
    "Use the head-strategies: making tens, compensation (29 + 46 = 30 + 46 − 1), and breaking by place value.",
    "Check every sum three ways: estimate first, reverse by subtraction, and the nines cast for the digits.",
  ],

  familiar: {
    paras: [
      "Ben's first Monday as a trainee. Amara slides the ledger across and points at five numbers — the takings, one row per day: 186.40, 154.75, 198.20, 175.60, 242.85. 'The week's rent is 950,' she says. 'Do we cover it?' Ben's stomach turns the way it turned the day he wrote 3,250 as 325. But Amara is not testing him; she is training him, and the training starts with the verb the whole ledger runs on: join. Five amounts become one amount. That is all addition is — and this chapter makes it a craft he can do standing up, in his head, with the queue three customers deep.",
      "She starts him where Module 1 stood: the columns, points anchored, carries written. Then she goes further, because the market needs more than the schoolroom method. She shows him the freedom laws — that the five rows may be added in ANY order (start with the friendly ones: 175.60 + 154.75, or pair 198.20 with 175.60 to make a near-400), because addition does not care about order or grouping. She shows him the head-tricks: 186.40 is near 190, so call it 190 and remember to take 3.60 back later. And she shows him the cast — the digit-sum check that catches a wrong digit without redoing the sum at all.",
      "By Friday, Ben totals the week in three beats — estimate ('about 960'), columns (957.80), compare ('close — and the rent is covered, with 7.80 to spare') — and Amara writes the week's page herself in one clean line. That is the chapter's picture: not addition as a procedure to survive, but addition as the stall's most-used tool, mastered to the point of being boring — which is exactly what a craft is.",
    ],
    transition: "We begin where every craft begins: naming the tool, and learning the laws that make it free.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The join verb, and its three laws of freedom",
      paras: [
        "This lesson names the verb and grants its freedoms. You meet the parts of a sum (addends, sum), and the three laws that make addition the most forgiving operation in mathematics: the commutative law (any order), the associative law (any grouping), and zero the identity (adding nothing). The laws are not trivia — they are the working trader's licence to count the easy money first.",
      ],
      concepts: [
        {
          term: "The join verb — addends, plus, sum",
          what: "Addition JOINS quantities: 24 + 18 = 42. The numbers being joined are the ADDENDS (24 and 18); the result is the SUM (42); the symbol between them is the plus sign, read aloud as 'and' or 'plus' — the story always says 'brought together': '24 rolls in the morning case and 18 more from the oven: 42 altogether.' The sentence runs left to right but, as the next concept shows, the story has no preferred order — the morning case and the oven could swap places and the tray still holds 42.",
          why: "Because naming the parts (addend, addend, sum) replaces the beginner's vague 'the answer' with a grammar every later chapter uses: subtraction is 'a sum with a missing addend' (Chapter 2); multiplication is 'repeated addends' (Chapter 3); even division leans on the family (Chapter 4). The join verb is the root of the whole arithmetic family tree, and Module 1 met it as one of four verbs — here it gets its full chapter, because a verb you only half-own becomes a verb you fear under pressure.",
          how: "Read five sums aloud in story words, naming the parts each time: 'addends 24 and 18, sum 42 — the morning case and the oven, the full tray.' Then reverse: 'a sum of 42 from addends 24 and 18' — the same fact walked backwards, preparing the subtraction that undoes it. Then find three addends in the stall's day (morning 61, noon 84, late 57) and say the join sentence: '61 and 84 and 57: 202 handled today.'",
          where: "Every total in trade: takings, stock counts, order lines, the ledger's running total.",
          connects: "Module 1 Chapter 2's four verbs — join is now mastered alone; Chapter 2 of this module defines subtraction as the join undone; the three beats (estimate, compute, compare) stand guard on every sum.",
        },
        {
          term: "The commutative law — order does not change the sum",
          what: "24 + 18 = 18 + 24 = 42. The COMMUTATIVE law of addition says the addends may swap places and the sum stands still. The picture is physical: an array of 24 rolls beside an array of 18 is the same tray-full whether you count the 24 group first or the 18 first — turn the tray and the amount does not move. This is addition's first freedom: the counter chooses the order, and the wise counter chooses the FRIENDLY order — 18 + 24 starts the same as 24 + 18, but in the head, 18 + 2 makes twenty, so 18 + 24 = 20 + 22 = 42 by the easy road.",
          why: "Because the freedom is not decoration — it is speed. A five-row till counted in the printed order forces the hand through awkward numbers; counted in a chosen order (pair the rows that nearly make tens and hundreds: 186.40 with 213.60, or 198.20 with 175.60) the same sum runs through easy landmarks. Subtraction does NOT have this freedom (42 − 18 is 24, but 18 − 42 goes below zero — Chapter 2's territory), which makes addition's freedom all the more worth knowing exactly: it is a privilege of the join.",
          how: "Prove the law once with objects: two piles (24 and 18 of anything), counted pile-A-first then pile-B-first — the same total. Then use it: 7 + 59 — swap to 59 + 7 = 66 (the friendly order, because 59 + 1 makes 60); 25 + 98 — swap to 98 + 25 = 123 (98 + 2 makes 100). Say the swap aloud: 'the law lets me start with the bigger, rounder number.'",
          where: "Choosing the easy order in every mental sum; reordering till rows to pair friendly amounts; checking a sum by re-adding in a different order.",
          connects: "Multiplication is also commutative (Chapter 3: 6 × 24 = 24 × 6 — the array turned); subtraction and division are NOT — the law belongs to the two 'joining' operations only.",
        },
        {
          term: "The associative law — grouping does not change the sum",
          what: "(20 + 13) + 7 = 20 + (13 + 7) = 40. The ASSOCIATIVE law says that when three or more addends join, the GROUPING does not matter: add the first two then the third, or the last two then the first — the sum is the same. The picture: three bags of rolls (20, 13, 7) on a table; combine bag one with bag two, or bag two with bag three, or count all three loose — 40 rolls sit on the table regardless. The practical face: with a running total the trader chooses where to start, and the wise choice is the group that makes a landmark: (13 + 7) = 20 first, then + 20 = 40 — the brackets placed by the head, for free.",
          why: "Because real sums are almost always many-addend (a week of takings, an order of five lines, a recipe of six weights), and the associative law is what makes a running total legitimate: the ledger's page-total is the same no matter how the running subtotals were grouped on the way down the page. Combined with the commutative law, it gives the full freedom — ANY order, ANY grouping — which is why an experienced trader glances at a column, spots the pairs that make tens, and joins those first. The laws also explain why addition has no 'working direction' to memorise (unlike subtraction's right-to-left discipline): the join is direction-free.",
          how: "Work 61 + 84 + 57 three ways, one line each: left to right: (61 + 84) + 57 = 145 + 57 = 202. Regrouped: 61 + (84 + 16-from-57...) — cleanly: spot that 84 + 57 = 141... the honest demonstration: (61 + 57) + 84 = 118 + 84 = 202 — the pair 61 + 57 = 118 chosen because both end in odd digits that near-ten; then any other grouping gives 202 as well. Say the law: 'the brackets are mine to place.'",
          where: "Running totals; multi-line orders; any sum of three or more — which is most real sums.",
          connects: "The commutative law (order free) plus this law (grouping free) = the trader's full licence; multiplication shares the associative law too (Chapter 3's partial products rest on it); subtraction again has no such freedom.",
        },
        {
          term: "Zero, the identity — the addend that changes nothing",
          what: "42 + 0 = 42. Zero is addition's IDENTITY: joining nothing leaves the amount exactly as it was. An empty shelf joins the stock count as a row of 0 and the total ignores it; a no-sale day joins the week as 0.00 and the takings stand; a customer who buys nothing adds 0 to the day. The identity's working face: empty rows are SKIPPED, not feared — the ledger that reads 'Tuesday: 0.00' still totals honestly, and the counter who meets a 0 in a column simply moves on.",
          why: "Because the identity completes the freedom picture (any order, any grouping, any number of zeros), and because it quietly teaches a deep fact: not every number needs 'doing something to' — some are just themselves. The identity also anchors the place-value system from below: the 0 in 407 guards a position while adding nothing to the value, and it anchors addition from the side: it is the one addend that never carries, never borrows, never changes a column. Later chapters meet the other operations' identities: multiplying by 1 changes nothing (Chapter 3), and that asymmetry — addition's identity is 0, multiplication's is 1 — is the number system's own structure showing.",
          how: "Run three identity joins aloud: 156 + 0 = 156 ('no sales today'); 0 + 98.40 = 98.40 ('the float before the first customer'); 3,250 + 0 + 47 = 3,297 ('an empty row, skipped'). Then the trap test: what does 0 + 0 make? Zero — nothing joined to nothing is nothing, and the ledger stays empty. The identity never surprises.",
          where: "Empty ledger rows; zero-sales days; placeholder positions (Module 1's 407); the base of every number line.",
          connects: "Module 1 Chapter 1's placeholder zero, now met as a working addend; Chapter 4's division treats zero very differently (division BY zero is forbidden — a law with teeth); multiplication's identity is 1, not 0 (why? joining zero rolls changes nothing; zero GROUPS of anything is still nothing — the two identities say different things).",
        },
      ],
      figure: {
        file: "fm_m2_ch1_fig1_join.png",
        caption: "Figure 2.1 — The join verb and its three freedoms: the parts named (addends 24 and 18, sum 42); the commutative law as the tray turned (24 + 18 = 18 + 24, the same array); the associative law as three bags grouped two ways ((20 + 13) + 7 = 20 + (13 + 7) = 40); and zero the identity (42 + 0 = 42, the empty shelf skipped).",
        reading: [
          "Reading the picture: the top panel names the parts on one sum — 24 + 18 = 42, with addends, plus sign and sum labelled, and the story sentence beneath: 'the morning case and the oven, the full tray.' The grammar every later chapter borrows, drawn once.",
          "Read the middle two panels as the freedoms: the commutative panel shows the tray physically turned — 24 rolls and 18 rolls, counted either direction, 42 both ways (and the friendly order marked: 18 + 2 makes twenty, the head's easy road). The associative panel shows three bags (20, 13, 7) grouped two ways and counted loose — 40 rolls on the table in every arrangement, the brackets marked where the head placed them.",
          "Use the bottom strip as the working licence, said in one line: ANY order (commutative), ANY grouping (associative), zeros skipped (identity) — the trader counts the easy money first, and the sum does not care. Three laws, one freedom, every multi-row till.",
        ],
      },
      exercise: {
        title: "Exercise — The verb named, the freedoms used",
        task: "Part one: name the parts of 347 + 528 = 875, and read it aloud in story words. Part two: use each freedom once — 7 + 59 by the friendly swap; 61 + 84 + 57 regrouped so the last pair joins first; 156 + 0 said in ledger words. Part three: which freedom does subtraction NOT have? Show the counter-example with 42 and 18.",
        hint: "Parts: addends 347 and 528, sum 875 — 'two orders joined, the day's stock.' Swap: 59 + 7 = 66 (59 + 1 makes 60). Regroup: 61 + (84 + 57)... check both groupings give 202. Identity: 'no sales today — the total stands.' Subtraction: 42 − 18 = 24 but 18 − 42 cannot be done in the counting numbers — order matters there.",
        solution: [
          "The parts: addends 347 and 528, plus sign between, sum 875. In story words: 'the morning's 347 and the afternoon's 528, joined: 875 handled today.' The same sentence pattern every join in the course will use.",
          "The freedoms, each used once: commutative — 7 + 59 swaps to 59 + 7 = 66, the friendly order (59 + 1 makes 60, + 6 = 66). Associative — 61 + 84 + 57: group the last pair first: 84 + 57 = 141, then 61 + 141 = 202; the left-to-right grouping (61 + 84) + 57 = 145 + 57 = 202 agrees — the brackets were free. Identity — 156 + 0 = 156: 'a no-sale row, skipped; the total stands.'",
          "The freedom subtraction lacks: the commutative freedom. 42 − 18 = 24, but 18 − 42 cannot be done with counting numbers — the larger must come first (until Chapter 2's debt numbers arrive). Order is a privilege of the join; the remove is directional, which is why its column discipline (right to left, borrowing) has no equivalent freedom.",
        ],
      },
    },
  ],

};
