// Course 5 (ps) — Module 3 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (the +k family: common difference, family test).
// Arithmetic verified in scripts/ps_m3_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Patterns and Mathematical Reasoning",
    chapter: "Arithmetic Sequences",
    coverTitle: "Arithmetic Sequences",
    coverMeta: [
      "Module 3 — Patterns and Mathematical Reasoning · Chapter 4 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-3 — the constant-step family gets its formal name and its full jump",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 3, Chapter 4: Arithmetic Sequences · FDE Academy",
    intro: {
      para: "Three chapters have been walking toward one name. The crate stair stepped by 24; the pack strip stepped by 6; Chapter 3 seated the steps at positions and retired the climb for strips that start at one step's worth. Tonight the constant-step family gets its formal name — an ARITHMETIC SEQUENCE is a sequence whose terms differ by the same amount every time — and with the name comes the family's full inheritance: the COMMON DIFFERENCE (the step, formalised), the FAMILY TEST (the demand, made law), the TERM RULE (the jump that serves every start, not only the pure ones), and the boundary discipline that keeps the whole inheritance honest.",
      para2: "The market's week is the family's estate. The juice shelf's rows — 4, 8, 12 bottles, the ladder Module 2 Chapter 7 climbed — are an arithmetic sequence with common difference 4. The van loading by crates — 8, 16, 24 kilograms — an arithmetic sequence with common difference 8. The float draining by ice — 40, 35, 30 coins — an arithmetic sequence with common difference −5, because the family takes downhill members as seriously as uphill ones. And Ben's smudged ledger — a third term of 24 and an eighth term of 84 sitting quietly beside each other — is about to pay a dividend that would have taken a whole walk to collect: two far-apart terms, properly read, name the whole family.",
      para3: "Three lessons carry the chapter. Lesson 1 makes the family official: the definition, the common difference, the family test at every pair, and the start-and-step identity card every member carries. Lesson 2 works the family: the term rule — 'first term, plus one step less than the seat number, times the step' — that jumps to any seat from any start; the downhill members with their negative differences; and the two-terms trick that rebuilds a whole family from two far apart facts. Lesson 3 mounts Card 4 (the constant-step test), walks the family to the van's 300-kilogram wall, meets the list that LIES about its membership — 2, 4, 8 — and stands it at the door of Chapter 5, where the lying list turns out to be the other family's honest member.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them are the family's documents — arithmetic sequence, common difference, and the term rule — because the name collects what the chapters earned, and the rule is what the name pays.",
    workedIntro: "The worked examples run the family's estate: the juice shelf's row ladder jumped to its tenth row and its remainder case; the van loaded to the wall at 8 kilograms a crate; and two far-apart ledger terms — 24 at seat three, 84 at seat eight — made to name their whole family in three moves. Each example ends with the family's own checks: the pair test, and the jump checked by one riser.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what an arithmetic sequence is, in one sentence: a sequence whose terms differ by the same amount every time.",
    "Name the common difference and find it at every pair: 8 − 4 = 4 means the row ladder's common difference is 4.",
    "Run the family test before any membership claim: every neighbouring pair, the same difference — or the list is not family.",
    "Accept downhill members: a common difference of −5 (the float) is as arithmetic as +24 (the crates).",
    "Say the family's identity card from memory: first term, common difference — two numbers that carry any member.",
    "Use the term rule to jump to any seat from any start: the term at seat five of start-30 step-6 is 30 + 4 × 6 = 54.",
    "Check every jump with one riser: jump to seat N, jump to seat N minus one, walk one step — agreement means honest.",
    "Rebuild a whole family from two far-apart terms: 24 at seat three and 84 at seat eight name the difference and the first term.",
    "Read the remainder member honestly: 18 packs on rows of 4 is four full rows and 2 standing over — 4 × 4 = 16, 18 − 16 = 2.",
    "Walk the family to the wall: the van's crate sequence reaches 296 kg at 37 crates, and the 38th is refused — 38 × 8 = 304, which is 4 over.",
    "Tell the family liar from the family member: 2, 4, 8 fails the pair test and belongs to Chapter 5's other family.",
  ],

  familiar: {
    paras: [
      "Tuesday evening, stock-taking. Amara walks the juice shelf with Ben and the ladder is already up: row one holds 4 bottles, row two 8, row three 12 — the row ladder Module 2's last chapter climbed when 18 packs needed seating. 'What is this called, now that we have words?' she asks — and Ben, three chapters deep in patterns, answers with the whole family tree: it repeats (rows), it repeats under a rule (+4 every row), it is seated (row one, row two, row three) — a number pattern, a step rule, a sequence. And tonight it gets the formal name, the one that collects every member of the constant-step family under one roof: an ARITHMETIC SEQUENCE — a sequence whose terms differ by the same amount every time — and this one's common difference is 4.",
      "The market's estate is full of members once the name exists. The van, loading crates: 8 kg, 16 kg, 24 kg — common difference 8. The float, buying ice at 5 a bag: 40, 35, 30 — common difference −5, and the family takes her in without a murmur: the amount is the same each time, direction and all, and 'differ by the same amount' never said 'up'. Mr. Osei's crate stacks by the wall: 24, 48, 72 — the family's oldest member, wearing its work clothes. And Rosa, banking her round: 3, 6, 9 — common difference 3, the family's pocket-sized member. Dee, wrapping the evening's report, says the engineer's version: 'Same family, different uniforms — and the family test is one subtraction per pair, so nobody has to take anyone's word for membership.'",
      "Then Amara hands Ben the week's real problem, and the chapter's promise pays for itself on the spot. The ledger's roll page has exactly two readable terms left — the third row reads 24, the eighth row reads 84 — and the rest is a coffee stain. An hour ago Ben would have called the page dead. Tonight he writes: 'third term 24, eighth term 84 — five steps apart, so the difference over five gaps: 84 − 24 = 60, and 60 ÷ 5 = 12 — common difference 12; first term: 24 − 2 × 12 = 0 — the twelves, and the stain can keep its silence.' Two facts, three moves, and a whole family walked out of a stained page — which is exactly where Chapter 6 is headed, but the family's formal rule-book opens tonight.",
    ],
    transition: "We begin where the family begins: with the name, the difference, and the test that decides who belongs.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The family official: definition, common difference, family test",
      paras: [
        "This lesson makes the constant-step family official. The definition in one sentence, the common difference with its proper name, the family test at every pair — and the identity card every member carries: first term and common difference, two numbers that rebuild the whole member from nothing.",
      ],
      concepts: [
        {
          term: "Arithmetic sequence — the constant-step family, formally named",
          what: "An ARITHMETIC SEQUENCE is a sequence whose terms differ by the same amount every time: 4, 8, 12, 16 (every pair differs by 4); 40, 35, 30, 25 (every pair differs by −5); 24, 48, 72 (every pair differs by 24). The name collects what Chapters 1-3 earned separately — the pattern question found the repeating, the demand found the constant step, the seats named the places — and gives the whole collection one handle, so that one rule, one test and one set of habits can serve every member the market stocks. The word 'arithmetic' is not decoration: it says the family's rule IS arithmetic — add the same amount, seat after seat.",
          why: "Because names are how a course keeps its winnings. Before the name, every strip was its own discovery: the rows were 'the rows', the crates were 'the crates', and each question was re-answered from zero. After the name, membership answers once for all: if the family test passes, everything the family owns applies — the term rule's jump, the two-terms trick, Chapter 6's neighbour walks — and if it fails, the honest page stops lending arithmetic tools to a list that never earned them. Module 2 collected strategies on a shelf; Module 3 collects sequences under family names, and the shelf and the deck are the same economy: name it once, use it forever.",
          where: "Every constant-step list in the market: crate stacks, tray stacks, pack strips, row ladders, floats draining, stock selling, wages by stop.",
          connects: "The common difference (next concept: the amount with its formal name); Chapter 2's step (the same number, wearing its certificate); Chapter 5 (the other family — constant ratio, where this one's test fails).",
          how: "Run the definition on the week's estate, one member at a time: rows — 8 − 4 = 4, 12 − 8 = 4, 16 − 12 = 4: member, difference 4; float — 35 − 40 = −5, 30 − 35 = −5: member, difference −5; crates — 48 − 24 = 24, 72 − 48 = 24: member, difference 24. Three uniforms, one family, and the test was the whole trial.",
        },
        {
          term: "The common difference — the step with its certificate",
          what: "THE COMMON DIFFERENCE is the family's formal word for the step: the amount every neighbouring pair differs by, found by subtraction at every pair and demanded to agree everywhere. The row ladder's common difference is 4; the crate stair's is 24; the float's is −5 — and the minus sign is part of the amount, not a defect in the member: 'differ by the same amount' counts direction, and the float's every pair differs by exactly −5. The certificate that makes a difference 'common' is the family test: as many subtractions as there are pairs, all agreeing — never the first pair's answer borrowed across the rest.",
          why: "Because the certificate is what the family's whole inheritance hangs on. The term rule (Lesson 2) trusts the difference to hold at every seat — a difference verified at one pair is a guess, and a jump built on a guess lands somewhere no riser ever checked. The word 'common' is doing legal work: it means SHARED BY EVERY PAIR, and the sharing is checked, not assumed. Beginners lose whole evenings to lists that passed the first pair and failed the third; the family test is the toll every list pays before it borrows the family's arithmetic.",
          where: "The centre of every family membership trial; the top of every Card 4; the 'd' that Lesson 2's term rule multiplies by.",
          connects: "Chapter 2's constant-step demand (the same law, now the family's front door); the family test (next concept); the two-terms trick (Lesson 2 — where far-apart pairs share the difference across many gaps).",
          how: "Certificate the row ladder honestly: 8 − 4 = 4 (pair one), 12 − 8 = 4 (pair two), 16 − 12 = 4 (pair three), 20 − 16 = 4 (pair four) — four subtractions, one answer, certificate issued: common difference 4. Then run the same trial on 2, 4, 8: 4 − 2 = 2, then 8 − 4 = 4 — the certificate is refused at the second pair, and the honest verdict is 'not this family', which is a finding, not an insult.",
        },
        {
          term: "The family test — every pair, the same difference",
          what: "THE FAMILY TEST is the demand of Chapters 1-2, standing at the family's front door as law: before any list claims the name, subtract EVERY neighbouring pair, and demand the same answer at every one. It is the difference between 'the first pair agrees' and 'the family agrees': the first is a coincidence's home ground, the second is membership. The test costs one subtraction per pair — seconds on a ledger row — and buys the whole inheritance: pass it, and the term rule, the jump checks and Chapter 6's walks are all legal; fail it once, and none of them are, however tidy the list looked on the shelf.",
          why: "Because the lying lists are the market's most expensive trap, and they lie exactly where the eye stops checking. 2, 4, 8, 16 is beautifully tidy — it is doubling, which is a REAL pattern belonging to the OTHER family (Chapter 5) — and a solver who lends it this family's tools answers 'the next term is 10' with total confidence and total wrongness. The family test is the border checkpoint between the two families: arithmetic sequences (same difference) and geometric sequences (same ratio) — and both families are respectable; only the mix-up is expensive.",
          where: "The front door of every membership claim; the third field of every Card 4; the first move of every Chapter 6 missing-value job.",
          connects: "Chapter 1's honest test (the same two moves: predict, check — here, subtract, compare); the lying list 2, 4, 8 (this chapter's trap specimen, next door to its true home); Chapter 5's ratio test (the other family's checkpoint).",
          how: "Run the border checkpoint on two visitors: visitor one, 3, 6, 9, 12 — 6 − 3 = 3, 9 − 6 = 3, 12 − 9 = 3: pass, family member, difference 3. Visitor two, 2, 4, 8 — 4 − 2 = 2, then 8 − 4 = 4: fail at pair two, name refused, tools withheld — and the visitor is politely shown to Chapter 5's door, where a different test waits.",
        },
        {
          term: "The identity card — first term and common difference",
          what: "Every family member carries an IDENTITY CARD with two numbers on it: FIRST TERM and COMMON DIFFERENCE — the crates: 24 and 24; the rows: 4 and 4; the float: 40 and −5; the 30-strip: 30 and 6. The card is the family's whole compression: from those two numbers alone, every seat can be rebuilt — walk from the first term, riser by riser, and the whole member grows back — and every later tool (the term rule's jump, the two-terms trick, the missing-value walks) is written in exactly these two numbers. The card's two fields are also the honest page's two labels: first term (at position one, or labelled 'assumed' if the page begins mid-stair) and common difference (certified by the family test, never borrowed).",
          why: "Because two numbers are cheaper than a list and more honest than a memory. A ledger row of ten terms answers ten questions and needs ten cells; an identity card answers every 'what stands at seat N?' question the family owns and needs two. The card is also the discipline carried to its lightest form: writing the card FORCES the two certifications the family demands — the first term's location and the difference's pair test — and a card with a borrowed start or an unchecked difference is a card that will fail exactly the seat the market asks about.",
          where: "The top line of every family entry on the rules line; the front of Card 4; the header of every arithmetic-sequence page from tonight forward.",
          connects: "Chapter 2's start-and-step (the same two numbers, formally seated); the term rule (next lesson — the card's two numbers are the rule's whole machinery); Chapter 6 (the card is what a stained page must rebuild).",
          how: "Write the week's cards from the estate: ROWS — 4, 4 (first term 4 at seat one; difference 4); FLOAT — 40, −5; 30-STRIP — 30, 6; CRATES — 24, 24. Four members, eight numbers, and any one of them can be regrown from its card by walking: the 30-strip from 30 — 30 + 6 = 36, 36 + 6 = 42, 42 + 6 = 48 — card to member in three risers, which is the card's proof that it carries everything.",
        },
      ],
      figure: {
        file: "ps_m3_ch4_fig1_family.png",
        caption: "Figure 3.10 — The family official: the definition box (an arithmetic sequence is a sequence whose terms differ by the same amount every time) over the estate's four members with their identity cards — ROWS 4, 8, 12, 16 (card: first term 4, difference 4 — tested 8 − 4 = 4, 12 − 8 = 4, 16 − 12 = 4), FLOAT 40, 35, 30, 25 (card: 40, −5), CRATES 24, 48, 72 (card: 24, 24), 30-STRIP 30, 36, 42 (card: 30, 6) — and the border checkpoint at the bottom: the family test refusing the visitor 2, 4, 8 at its second pair (4 − 2 = 2, then 8 − 4 = 4 — no agreement, no membership, Chapter 5's door that way).",
        reading: [
          "Reading the picture: the top box is the definition in one sentence, with 'differ by the same amount' underlined — the word 'same' is the whole family test hiding in the definition.",
          "Read the four member panels as the estate: each member drawn as its stair with its identity card beneath (two numbers, two certificates: the first term's seat, the difference's pair test) — the float's card carrying −5 with its minus sign worn openly, the family's downhill member seated as honourably as the rest.",
          "Use the bottom strip as the checkpoint: the visitor 2, 4, 8 arriving tidily, the two pair-tests printed under it disagreeing, and the arrow pointing it to Chapter 5's door — where the same list will pass a different test honestly, which is the point of the whole strip: not wrong, just not this family.",
        ],
      },
      exercise: {
        title: "Exercise — Name, difference, test, card",
        task: "Part one: run the family test at every pair, and write the identity card for each list: (a) the tray stack 12, 24, 36, 48; (b) Rosa's pay 3, 6, 9, 12; (c) the shelf stock 50, 45, 40, 35; (d) the visitor 10, 20, 40. Part two: say for each member whether it climbs or drains, and what sign the difference carries. Part three: regrow the 30-strip from its card alone — first term 30, difference 6 — four seats, showing every riser.",
        hint: "Part one: subtract every neighbouring pair and demand agreement: (a) 24 − 12 = 12, 36 − 24 = 12, 48 − 36 = 12; (d) 20 − 10 = 10 but 40 − 20 = 20 — refused. Part two: the sign rides with the direction. Part three: from 30, add 6 per riser: 30 + 6 = 36, then keep going.",
        solution: [
          "The four trials: (a) trays — 24 − 12 = 12, 36 − 24 = 12, 48 − 36 = 12: member, card (12, 12). (b) Rosa — 6 − 3 = 3, 9 − 6 = 3, 12 − 9 = 3: member, card (3, 3). (c) shelf stock — 45 − 50 = −5, 40 − 45 = −5, 35 − 40 = −5: member, card (50, −5). (d) the visitor — 20 − 10 = 10 but 40 − 20 = 20: the test fails at the second pair, name refused, tools withheld, Chapter 5's door that way.",
          "Directions and signs: (a) climbs, +12; (b) climbs, +3; (c) drains, −5 — a fully-paid family member with its minus sign on its card, because 'differ by the same amount' counts direction and never once said 'up'; (d) no sign at all until a family claims it — and Chapter 5 will claim it with a ratio of 2, where its every pair multiplies by the same amount instead.",
          "The 30-strip regrown from its card: seat one 30 (the card's first term), then 30 + 6 = 36 (seat two), 36 + 6 = 42 (seat three), 42 + 6 = 48 (seat four), 48 + 6 = 54 (seat five). Four risers, all +6, and the card's two numbers rebuilt the whole member — the compression proof the identity card exists to carry.",
        ],
      },
    },
  ],

};
