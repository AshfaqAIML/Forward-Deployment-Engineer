// Course 5 (ps) — Module 3 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (the ×k family: common ratio, ratio test).
// Arithmetic verified in scripts/ps_m3_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Patterns and Mathematical Reasoning",
    chapter: "Geometric Sequences",
    coverTitle: "Geometric Sequences",
    coverMeta: [
      "Module 3 — Patterns and Mathematical Reasoning · Chapter 5 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 4's checkpoint — the list that failed the difference test passes the ratio test",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 3, Chapter 5: Geometric Sequences · FDE Academy",
    intro: {
      para: "Chapter 4's border checkpoint refused a tidy visitor — 2, 4, 8 — and pointed it to this chapter's door. A GEOMETRIC SEQUENCE is a sequence whose terms multiply by the same amount every time: each term is the one before it TIMES a fixed number, the COMMON RATIO — 2, 4, 8, 16 multiplies by 2 at every seat; 1, 3, 9, 27 multiplies by 3; 12, 6, 3 multiplies by one half. The difference family adds; this family multiplies — and that single change of verb changes everything: the family's lists start small, stay small, and then, somewhere past the seats the eye trusts, explode.",
      para2: "The market supplies the family's whole estate. The happy-customer rumour — one customer on Monday tells two friends, they each tell two, and the strip runs 1, 2, 4, 8 — doubles through the week until the stall sells out by Saturday. The napkin at the corner table — folded once: 2 layers, twice: 4, seven times: 128 layers from a single sheet — doubles past what the hand believes. And the lemonade jug running down — 12 litres, 6, 3, 1.5 — halves as lawfully as the rumour doubles, because the common ratio is allowed to be a fraction, and the family takes its downhill members as seriously as it takes its explosions. Dee, who watches both directions for a living, says the engineer's version: 'Everything that spreads, and everything that runs out, is this family — and the tickets are printed by the ratio.'",
      para3: "Three lessons carry the chapter. Lesson 1 makes the family official: the definition, the common ratio, the ratio test at every pair, and the identity card (first term, common ratio) that rebuilds any member. Lesson 2 teaches the family's one dangerous lesson: the power of doubling — small numbers with big endings, the honest wonder of 1 doubling to 1024 in ten seats, and the market's halves walking down to their last 1.5 litres — plus the family chooser, the checkpoint's two questions run in their honest order. Lesson 3 mounts Card 5 (the ratio test), says where doubling hurts and where it helps, and stands at the door of Chapter 6, where both families' rules walk into gaps and find what stains hid.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the chapter — geometric sequence, common ratio, and the ratio test — because this family's law is multiplication's law: the same TIMES at every seat, or the name is refused.",
    workedIntro: "The worked examples run the family's estate: the happy-customer rumour doubled through a whole week and tested at every seat; the napkin folded to its honest seven-fold wonder of 128 layers; and the chooser run on the sneaky strip 3, 6, 12, 24 — a list that looks like it adds by 3 and actually multiplies by 2, the exact trap the checkpoint's order exists to catch.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a geometric sequence is, in one sentence: a sequence whose terms multiply by the same amount every time.",
    "Find the common ratio at every pair: 8 ÷ 4 = 2 means the doubling list's ratio is 2.",
    "Run the ratio test before any membership claim: every neighbouring pair, the same ratio — or the name is refused.",
    "Accept fractional ratios: the jug's 12, 6, 3, 1.5 multiplies by one half — the family's downhill direction.",
    "Say the identity card: first term and common ratio — two numbers that rebuild any member seat by seat.",
    "Walk any member by hand: from 3, ratio 2 — 3 × 2 = 6, 6 × 2 = 12 — and know that walking is the honest way while the family's jump waits in the school years.",
    "Feel the power of doubling with numbers, not adjectives: 1 doubling reaches 128 at seat eight, and 1024 at seat eleven.",
    "Say why doubling hides its ending: early seats look small and steady, and the eye that trusts the first three seats is run over by the fifth.",
    "Run the family chooser in its honest order: subtract every pair first; divide only when subtraction disagrees.",
    "Tell the market's two dangers — the cost that doubles and the stock that does not — and the one hope: the rumour that doubles sales on purpose.",
    "Mount Card 5 — the ratio test — and know that both families are respectable, and only the mix-up is expensive.",
  ],

  familiar: {
    paras: [
      "Wednesday, and the market is buzzing for a reason Ben can count. One delighted customer left on Monday; on Tuesday she told two friends; on Wednesday each of them told two more — and Ben, keeping the stall's new-visitors strip, writes 1, 2, 4 and watches Wednesday's four new faces arrive at the shutters exactly on time. 'It is adding,' says Rosa, counting the jumps: 2 − 1 is one, 4 − 2 is two. 'It is MULTIPLYING,' says Ben, checking the other road: 2 ÷ 1 = 2, and 4 ÷ 2 = 2 — every term exactly two times the one before, and tomorrow's crowd is already decided by it: 4 × 2 = 8. Chapter 4's checkpoint, run on this list, refuses the difference family at the second pair and certifies the multiplying family at both — and the list gets tonight's name: a geometric sequence, common ratio 2.",
      "The corner table supplies the second specimen while Dee eats her lunch. The paper napkin: one layer flat; fold once — 2 layers; fold again — 4; again — 8. 'Seven folds,' says Dee, folding on a dare, and the stack stands at 2, 4, 8, 16, 32, 64, 128 — one hundred and twenty-eight layers of paper from a single sheet, the family's honest wonder in a diner napkin. And behind the counter the family's downhill cousin is pouring: the lemonade jug that started the morning at 12 litres is served by halves as the day drains — 12, 6, 3 — each reading half the one before, 6 ÷ 12 is one half, 3 ÷ 6 is one half — and the last litre and a half gets saved for tomorrow's starter, exactly as the float's last coins once were.",
      "Ben writes the week's newest rules-line entry with the family's own two numbers: 'HAPPY-CUSTOMER RUMOUR — geometric, first term 1, ratio 2: seat four 8, seat five 16 — stock for Saturday or sell out by noon.' Two numbers, one direction, and the entry's honest warning is the chapter's own: the strip that looked like '1, 2, 4 — barely growing' on Monday is the strip that owns Saturday by Friday, and the solver who reads the early seats and relaxes is the solver the family runs over — which is exactly what Lesson 2 exists to prevent.",
    ],
    transition: "We begin where the family begins: with the ratio, and the test that decides who belongs.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The multiplying family: definition, common ratio, ratio test",
      paras: [
        "This lesson makes the multiplying family official. The definition, the common ratio with its proper name, the ratio test at every pair — and the identity card, two numbers that rebuild any member from nothing, exactly as the difference family's card does.",
      ],
      concepts: [
        {
          term: "Geometric sequence — terms that multiply by the same amount every time",
          what: "A GEOMETRIC SEQUENCE is a sequence whose terms MULTIPLY BY THE SAME AMOUNT EVERY TIME: 2, 4, 8, 16 (each term × 2); 1, 3, 9, 27 (each term × 3); 12, 6, 3, 1.5 (each term × one half). The fixed multiplier is the family's whole law, and the family's verb is the chapter's whole difference: the difference family says 'add 24 more'; this family says 'times 2 again'. The definition's test is the definition: multiply each term by the ratio and the next term must appear — 4 × 2 = 8, and seat three of the doubling list is 8, as promised.",
          why: "Because multiplication's patterns are the world's most consequential ones: everything that spreads (rumours, customers, messages) and everything that compounds (costs, interest, doubt) multiplies rather than adds, and a solver who only owns the adding family will plan the arrival of a crowd that doubles. The name also does what Chapter 4's name did: it collects — one rule, one test, one identity card, one set of habits for every multiplying list the market stocks, from the napkin to the rumour to the jug.",
          where: "Everything that spreads or halves: rumours, shares, folds, splits, compounding prices, draining jugs by halves.",
          connects: "The common ratio (next concept — the law's number); Chapter 4's border checkpoint (the two questions that sort the two families); the doubling strip (the family's most famous uniform).",
          how: "Run the definition on the estate's three members: the rumour — 1 × 2 = 2, 2 × 2 = 4, 4 × 2 = 8: ratio 2, member; the napkin — 2 × 2 = 4, 4 × 2 = 8: ratio 2, member; the jug — 12 × one half = 6, 6 × one half = 3: ratio one half, member. Three uniforms, one verb, and the test was the multiplication itself.",
        },
        {
          term: "The common ratio — the family's fixed multiplier",
          what: "THE COMMON RATIO is the fixed number every term is multiplied by to make the next: the doubling list's is 2 (4 ÷ 2 = 2, 8 ÷ 4 = 2); the tripling list's is 3 (9 ÷ 3 = 3); the jug's is one half (6 ÷ 12 is one half, 3 ÷ 6 is one half). It is found by DIVISION at every pair — each term divided by the one before — and it must give the same answer everywhere: that is what 'common' means, and the certificate is issued exactly as the difference family issues its own: as many divisions as there are pairs, all agreeing, before the name is lent. A ratio above 1 climbs; a ratio below 1 (a fraction) drains; and the family takes both directions at full membership.",
          why: "Because the ratio is the family's engine and its danger in one number. The ratio decides the speed of everything: 2 doubles (slow then explosive), 3 triples (explosive earlier), one half drains (fast then slow — the jug's last litres outlast its first). Knowing the ratio is knowing the story's whole shape before it happens — and the ratio found at ONE pair only is a guess wearing a certificate, which is why the test demands every pair, exactly as the difference family's test does.",
          where: "The engine room of every spreading and halving story; the second number on every Card 5 identity card.",
          connects: "The ratio test (next concept — the certificate); Chapter 4's common difference (the twin concept, one family over); the family chooser (Lesson 2 — subtract first, divide second).",
          how: "Certificate the jug honestly: 6 ÷ 12 is one half, 3 ÷ 6 is one half — every readable pair agrees, ratio one half, name lent, tools lent. Then certificate a pretender: 2, 6, 18 — first pair: 6 ÷ 2 = 3; second pair: 18 ÷ 6 = 3 — agreement everywhere: actually a member, ratio 3, and the honest surprise is the lesson: the ratio test is not a formality, it catches real members the eye misjudged.",
        },
        {
          term: "The ratio test — every pair, the same ratio",
          what: "THE RATIO TEST is this family's front door, and it is the checkpoint's second question: DIVIDE EVERY NEIGHBOURING PAIR — each term by the one before — and demand the same answer everywhere. The doubling list: 4 ÷ 2 = 2, 8 ÷ 4 = 2, 16 ÷ 8 = 2 — three divisions, one answer, member. The pretender 2, 4, 8, 20: 4 ÷ 2 = 2, 8 ÷ 4 = 2, then 20 ÷ 8 = 2.5 — the third pair betrays the fourth term, name refused. The test costs one division per pair and buys the family's whole inheritance — and it is never run first: the checkpoint runs SUBTRACT first, and division only inherits the visitors that subtraction refuses.",
          why: "Because the checkpoint's order is the market's economy: most tidy lists are difference-family members (stock, wages, drains by constant amounts), and subtraction is both the cheaper question and the one that catches most visitors at the first pair. Division-first testing would certify the doubling lists correctly but would misfile every honest difference list that happens to have a coincidental first-pair ratio — 3, 6, 9 subtracts cleanly (member, difference family) while its first-pair division (6 ÷ 3 = 2) whispers 'ratio 2' exactly wrong. Subtract first; divide only the refused; and both families keep their honest members.",
          where: "The second desk of Chapter 4's border checkpoint; the front door of every multiplying claim; the third field of every Card 5.",
          connects: "Chapter 4's family test (the checkpoint's first question); the family chooser (Lesson 2's pocket version); Chapter 6 (the test runs before any gap-walking, because the walk needs to know which family's rule is walking).",
          how: "Run the checkpoint on three visitors, in order: 24, 48, 72 — subtract: 48 − 24 = 24, 72 − 48 = 24 — member, difference family, no division needed. Then 3, 6, 12 — subtract: 6 − 3 = 3, then 12 − 6 = 6 — refused; divide: 6 ÷ 3 = 2, 12 ÷ 6 = 2 — member, ratio 2. Then 5, 10, 15 — subtract: 10 − 5 = 5, 15 − 10 = 5 — member, difference family, and the division that never ran is the checkpoint's honest economy: the first question catches what it catches, and the second serves the rest.",
        },
        {
          term: "The identity card — first term and common ratio",
          what: "Every multiplying member carries an IDENTITY CARD with two numbers: FIRST TERM and COMMON RATIO — the rumour: (1, 2); the tripling strip: (2, 3); the jug: (12, one half); the napkin: (2, 2). The card rebuilds the whole member seat by seat — from (1, 2): seat one 1, then 1 × 2 = 2, 2 × 2 = 4, 4 × 2 = 8, 8 × 2 = 16 — and every later tool in the family (the gap-walks of Chapter 6, the chooser habits) is written in exactly these two numbers. The card's honest difference from its difference-family cousin: this family's far seats are usually too big to walk to by hand, and the card says so — the walk is for the near seats, the honest pause is for the far ones, and the family's own jump rule waits in later school years.",
          why: "Because the card is the compression that keeps the family honest. Two numbers carry the whole rumour, the whole fold, the whole jug; and the two certificates — first term seated at position one, ratio certified at every pair — are the family's only entry requirements, checked exactly as strictly as the difference family checks its own. The card also carries this family's special warning on its face: multiplying members grow FAST, and the card's ratio tells you how fast before you trust the strip — a card that says ratio 2 is a card that says 'the ending will surprise the unprepared'.",
          where: "The front of every Card 5 entry; the rules line's multiplying wing; the margin of every spreading story worth predicting.",
          connects: "Chapter 4's identity card (the twin, one family over); the walk (the card's proof, seat by seat); Chapter 6 (the card is what a torn rumour page must rebuild).",
          how: "Card the estate: RUMOUR — (1, 2); NAPKIN — (2, 2); JUG — (12, one half); TRUPLING STRIP — (2, 3). Then regrow the tripling strip from its card, showing every multiplication: 2, then 2 × 3 = 6, 6 × 3 = 18, 18 × 3 = 54 — four seats regrown in three multiplications, and the card's two numbers are all the strip ever was.",
        },
      ],
      figure: {
        file: "ps_m3_ch5_fig1_family.png",
        caption: "Figure 3.13 — The multiplying family official: the definition box (a geometric sequence is a sequence whose terms multiply by the same amount every time) over the estate's members with their identity cards — RUMOUR 1, 2, 4, 8 (card: 1, ratio 2 — tested 2 ÷ 1 = 2, 4 ÷ 2 = 2), NAPKIN 2, 4, 8, 16 (card: 2, ratio 2), JUG 12, 6, 3, 1.5 (card: 12, ratio one half — tested 6 ÷ 12 is one half), TRUPLING 2, 6, 18 (card: 2, ratio 3 — tested 6 ÷ 2 = 3, 18 ÷ 6 = 3) — and the ratio test at the bottom refusing the pretender 2, 4, 8, 20 at its third pair (4 ÷ 2 = 2, 8 ÷ 4 = 2, then 20 ÷ 8 = 2.5 — no agreement, no membership).",
        reading: [
          "Reading the picture: the top box is the definition with the verb underlined — MULTIPLY BY THE SAME AMOUNT — because the verb is the family's whole difference from Chapter 4's.",
          "Read the four member panels as the estate: each member drawn as its growing (or shrinking) stair with its identity card beneath — two numbers per member — and the jug panel drawn draining right-to-left so the eye sees that ratio one half is a direction, not a failure.",
          "Use the bottom strip as the test at work: the pretender's three divisions printed under its pairs, the third disagreeing (2.5 against 2) — one division per pair, no exceptions for tidiness, exactly as the other family's door runs.",
        ],
      },
      exercise: {
        title: "Exercise — Ratio, test, card",
        task: "Part one: find the ratio at every pair and write the identity card: (a) 5, 10, 20, 40; (b) 1, 4, 16; (c) 16, 8, 4, 2; (d) 3, 6, 12, 24. Part two: run the checkpoint in its honest order on: (a) 7, 14, 28; (b) 7, 14, 21. Part three: regrow the doubling member from its card (1, 2) — six seats, showing every multiplication.",
        hint: "Part one: divide each term by the one before: (a) 10 ÷ 5 = 2 — ratio 2; (b) 4 ÷ 1 = 4; (c) 8 ÷ 16 is one half; (d) 6 ÷ 3 = 2. Part two: subtract first — (b) subtracts cleanly, so no division needed; (a) subtracts 7 then 14 — disagreement, so divide. Part three: 1 × 2 = 2, and keep multiplying.",
        solution: [
          "The four cards: (a) 5, 10, 20, 40 — 10 ÷ 5 = 2, 20 ÷ 10 = 2, 40 ÷ 20 = 2: member, card (5, 2). (b) 1, 4, 16 — 4 ÷ 1 = 4, 16 ÷ 4 = 4: member, card (1, 4) — ratio 4, the explosive cousin. (c) 16, 8, 4, 2 — 8 ÷ 16 is one half at every pair: member, card (16, one half) — the draining direction. (d) 3, 6, 12, 24 — 6 ÷ 3 = 2, 12 ÷ 6 = 2, 24 ÷ 12 = 2: member, card (3, 2).",
          "The checkpoint, in order: (a) 7, 14, 28 — subtract: 14 − 7 = 7, then 28 − 14 = 14: disagreement, so divide: 14 ÷ 7 = 2, 28 ÷ 14 = 2 — agreement: geometric, card (7, 2). (b) 7, 14, 21 — subtract: 14 − 7 = 7, 21 − 14 = 7: agreement at every pair: member, difference family, card (7, 7) — and the division never ran, which is the checkpoint's honest economy: the first question catches what it catches, the second serves the rest.",
          "The doubling member, regrown: seat one 1; 1 × 2 = 2 (seat two); 2 × 2 = 4 (seat three); 4 × 2 = 8 (seat four); 8 × 2 = 16 (seat five); 16 × 2 = 32 (seat six). Two numbers regrew six seats in five multiplications, and the honest pause is already visible: seat eleven would need five more, and the family's jump rule waits for later school years — the walk is honest, and near seats are what walks are for.",
        ],
      },
    },
  ],

};
