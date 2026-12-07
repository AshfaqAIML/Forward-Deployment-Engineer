// Course 5 (ps) — Module 2 Chapter 7 content, part A: meta, objectives,
// familiar example, Lesson 1 (small cases, the rule, the honest test).
// Arithmetic verified in scripts/ps_m2_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Problem-Solving Strategies",
    chapter: "Trying Simple Cases",
    coverTitle: "Trying Simple Cases",
    coverMeta: [
      "Module 2 — Basic Problem-Solving Strategies · Chapter 7 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: the full shelf of six tools — the seventh, and the module's diploma",
      "Date: 6 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 2, Chapter 7: Trying Simple Cases · FDE Academy",
    intro: {
      para: "Six tools hang on the shelf: the chooser, the chain, the backwards walk, the diagram, the table, the net. This chapter adds the seventh, and it is the one that starts where the others stall: TRYING SIMPLE CASES — shrink the problem until you can WATCH the answer happen, read the rule off the small answers, and let the rule solve the big one. 'How many rows for eighteen packs, four to a row?' puzzles as a sentence and confesses as a ladder: one row holds four, two rows hold eight, three hold twelve — and by the fourth step the rule is visible in the numbers, walking towards eighteen like a staircase you can count. The big problem was never the problem; the size was.",
      para2: "The stall supplies the week's three ladders. The juice shelf holds four packs to a row, and Saturday's order brings eighteen: rows — one holds 4, two hold 8, three hold 12, four hold 16, and the fifth row holds the last 2 — five rows, and the half-row at the end is itself a finding (Constraint Street, again). The morning rush brings thirty customers and two tills, each sale three minutes: pairs of customers take three minutes together, so the ladder runs 2 → 3 minutes, 4 → 6, 6 → 9 — and thirty walks up the staircase to forty-five. And the storeroom has 60 kilograms of room and crates of 8: try five — 40, room left; try seven — 56, room 4; try eight — 64, over: seven crates, and each try halved the unknown.",
      para3: "Three lessons carry the module's last chapter. Lesson 1 builds the ladder itself: the smallest case, the next case, the case table, and the honest test — one more case, to catch the rule that lies. Lesson 2 climbs the week's three ladders and meets the remainder case, where the rule must survive the awkward numbers, not just the friendly ones. Lesson 3 mounts Tool 7, says the whole shelf in one breath — the module's diploma — and walks the bridge the ladder built: the rule seen in small cases is a PATTERN, and Module 3 is standing at the other end of it, holding the name.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The two that carry the chapter are simple case and the rule: a small version of the problem you can watch happen, and the shape its answers trace — and together they are the beginner's oldest secret, now with a shelf label of their own.",
    workedIntro: "The worked examples climb the week's three ladders: the juice shelf — cases 1 to 5 rows holding 4, 8, 12, 16, 18, the rule 4 × rows found in the fourth step and the half-row caught at the top; the morning rush — batches of two customers per three minutes, 2 → 3, 4 → 6, 30 → 45, and the odd test at 31; and the storeroom hunt — 5 → 40, 7 → 56, 8 → 64, each try narrowing the fence until seven crates stand alone. Each example ends with the rule stated in one sentence, the module's whole method in miniature.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a simple case is: a small version of the problem, small enough to WATCH the answer happen.",
    "Build the smallest case first: one pack, one customer, one crate — the rule naked.",
    "Build the next case deliberately: the rule shows in the DIFFERENCE between case one and case two.",
    "Keep a case table: cases down the rows, answers beside them, the rule appearing in the column.",
    "Name the rule in one sentence when the table shows it: 'each row adds four' · 'each pair costs three minutes'.",
    "Apply the rule to the big case, and let the fence (Tool 6) check the answer's size on the way in.",
    "Run the honest test: one more case than the rule needs, to catch the rule that lies.",
    "Meet the remainder case head-on: 18 packs on a 4-row shelf ends in a half-row, and the rule survives by naming it.",
    "Hunt by trying when no rule reaches: 5 → 40, 7 → 56, 8 → 64 — each try narrowing the fence.",
    "Choose between all seven tools with the tool chooser — the question that asks which question you are facing.",
    "Mount Tool 7, say the whole shelf in one breath, and cross the bridge to Module 3: the rule in the small cases IS a pattern.",
  ],

  familiar: {
    paras: [
      "Saturday, 8:05, the delivery van doors open, and the week's puzzle walks in wearing a delivery slip: EIGHTEEN PACKS OF JUICE. The shelf has four packs to a row. Amara reads the slip twice and asks the question that has ended Saturdays badly before: 'How many rows do I clear for it?' — and Ben, shelf-label in hand, does not divide, does not draw, does not chain. He picks up four packs and puts them in a row. 'One row: four.' Another four. 'Two rows: eight.' Another. 'Three: twelve.' Another. 'Four: sixteen.' And two lonely packs at the end of the fifth row: 'Five rows — and the last one is a half.'",
      "Amara starts to say 'you could have just divided' — and stops, because she has watched the whole thing, and it took eleven seconds. 'Eighteen divided by four' is 4.5 rows, a number that does not fit on a shelf; 'one row holds four, two rows hold eight' is a staircase, and the fifth half-row was DISCOVERED, not computed — Ben saw the two lonely packs standing in a row of their own and knew immediately that the shelf needed five rows, not four-and-a-half of anything. The cases were the arithmetic, done in a form the eye can audit.",
      "Then the slip's second line, and the morning's real lesson: the van also brings THIRTY-SIX BOTTLES in packs of six. Amara, riding the method now: 'One pack: six. Two packs: twelve. Three packs: eighteen. So six packs: thirty-six — I do not need to count the packs, the rule already told me.' She has found what this chapter is actually about: the small cases are not a slower way to one answer, they are a fast way to EVERY answer — the rule, once seen, answers 24 packs, 36 packs, 60 packs, standing still. Dee, on her way past with the coffee pot, puts the bridge in her cup's saucer for later: 'What you just watched yourself find is called a pattern. Module 3 will teach you its full name — but you already own its first name: it is the thing in the table.'",
    ],
    transition: "We begin where every ladder begins: on the ground, with the smallest case, watching the first rung appear.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The ladder: smallest case, next case, the rule, the honest test",
      paras: [
        "This lesson builds the ladder and its safety rail. The smallest case, naked; the next case, where the rule first shows; the case table, where the rule becomes visible; and the honest test — one more case than the rule needs, because some rules lie.",
      ],
      concepts: [
        {
          term: "The smallest case — the rule naked",
          what: "THE SMALLEST CASE is the problem shrunk to one of everything: one pack on the shelf, one customer at the till, one crate in the room. Its answers look insultingly simple — one row holds 4 packs; one customer takes 3 minutes; one crate weighs 8 kilograms — and that simplicity is the entire point: in the smallest case, the rule has nothing to hide behind. There is no division to fumble and no big number to fear; there is one pack, one row, and one eye watching what happens. Every big problem's rule is already present, naked, in its smallest case — the ladder's ground floor is where the building stands still long enough to be seen.",
          why: "Because the beginner's freeze happens at the big numbers, never at the small ones: 'eighteen packs, four to a row' freezes, 'four packs in a row' moves. The strategy's oldest insight is that the freezing is about SIZE, not about difficulty — the same rule runs at 1 and at 18, and showing itself at 1 costs nothing. Module 1's splitting taught cutting problems into parts; simple cases is the gentler sibling: not cutting the problem, SHRINKING it, keeping its shape and shrinking its size until the eye can do the maths.",
          where: "Every word problem with big numbers in it; every new system met for the first time; every rule the world claims but has not yet shown you.",
          connects: "The next case (the rule's first movement); the case table (the smallest case's first row); Module 1's splitting (the sibling tool — cut for size, shrink for sight).",
          how: "Build the smallest case of the morning rush, aloud: one customer, one till — the sale takes 3 minutes. Nothing else is true yet: no pairs, no batches, no staircase. One rung, honestly placed, and the whole ladder rests on it.",
        },
        {
          term: "The next case — the rule's first movement",
          what: "THE NEXT CASE is the smallest case plus one of the same step: a second pack on the shelf, a SECOND CUSTOMER — and here the strategy shows its real move, because two customers and two tills is NOT the second case of the rush problem. The honest second case is two customers and ONE till busy... no: the rush's own second case, chosen deliberately: the stall runs TWO tills, so the natural step is the PAIR — two customers, two tills, both served in the same 3 minutes. One row held 4; two rows hold 8 — the DIFFERENCE between case one and case two is the rule's first movement: each row adds 4. Each pair adds 3 minutes. The difference between consecutive cases IS the rule — and picking what 'the next case' means (a row? a pair? a crate?) is the strategy's one real decision.",
          why: "Because the rule never lives in a case alone; it lives BETWEEN cases — in what changed when the case grew. The beginner who builds one small case and stops has an anecdote; the beginner who builds two has a difference, and the difference is the whole ladder's engine. Choosing the step (row, pair, crate) honestly is where the thinking happens: the wrong step builds a ladder to a different question, which is why the step is chosen from the problem's own units — rows because the shelf counts in rows, pairs because the tills count in twos.",
          where: "Every sequence the world runs — prices per unit, minutes per pair, rooms per floor; every 'what happens if we add one more…?' ever asked in a planning meeting.",
          connects: "The case table (the differences, written down); the rule (the difference, named); Module 3 (sequences — the next case, formalised and given its whole module).",
          how: "Build the rush's first two cases and read the difference aloud: case one — 1 customer, 1 till, 3 minutes; case two — 2 customers, 2 tills, 3 minutes (both served together). The difference is 0 extra minutes for the second customer — the first movement of the rule: CUSTOMERS PAIR UP. One more pair: 4 customers, 6 minutes — each PAIR adds 3. The step chosen was the pair, the tills chose it, and the ladder now climbs by twos.",
        },
        {
          term: "The case table — the rule becomes visible",
          what: "THE CASE TABLE is the simple cases written down, one per row, answers beside them: rows 1, 2, 3, 4 beside packs 4, 8, 12, 16; customers 2, 4, 6 beside minutes 3, 6, 9. It is Tool 5 worn for a new job — not many items, but many CASES, which is the many-items law's quiet cousin — and its gift is that the rule stops being a feeling and becomes a COLUMN: the packs go up by 4 each row, the minutes by 3 each pair, and the eye reads regularity faster than any mind derives it. Three or four cases is the honest number: too few and the rule is a guess about two points; too many and the ladder is being used as an abacus, re-earning what the rule already owns.",
          why: "Because 'trying simple cases' without writing them is trying them in the place where numbers blur — the head — and the blur is exactly where rules hide their lies. The case table borrows the table's audit habit, too: each row can be CHECKED by its own small arithmetic (does 3 rows really hold 12? count it — yes), so the rule the eye reads from the column is standing on checked rungs, not remembered ones. And the case table's rows are re-usable: Saturday's pack table already answers 24-packs and 36-packs questions the stall has not asked yet.",
          where: "Every exploration of a new rule; every test run with small inputs first; the standard first move of every working engineer meeting a new system.",
          connects: "Tool 5 (the table, worn for cases); the honest test (the table's insurance policy); the rule (the column, read).",
          how: "Build the shelf's case table with a check on every rung: 1 row — 4 (count them) · 2 rows — 8 (4 more, checked) · 3 rows — 12 (4 more) · 4 rows — 16 (4 more). The rule, read from the column in one sentence: each row adds 4 — so packs = 4 × rows, and the big case now has a staircase instead of a wall.",
        },
        {
          term: "The honest test — one more case, because some rules lie",
          what: "THE HONEST TEST is one more case than the rule needs — built and checked, every time, before the rule is trusted: the shelf rule says 5 rows hold 20, and the fifth row is built and holds... 2, because the packs ran out — the rule held, and the REMAINDER (the honest test's most common catch) showed at the top. But some rules lie, and the lies look exactly like truths until the next case: 'doubling works' found on cases 1, 2, 4, 8 lies at 3; the 'one row of four, so five rows of twenty' rule tells the truth about PACKS but would lie about SHELVES (a shelf only HAS five rows, and a sixth case of 20 packs would break it). The test's discipline is one sentence: never trust a rule built on cases you have not CHECKED — one more case, deliberately built, before the rule is filed.",
          why: "Because the strategy's failure mode is beautiful and dangerous: three cases make a pattern that the eye WANTS to believe, and the wanting is faster than the checking. Working mathematics is full of true rules that lie at the edges — rules that hold until zero, until one, until the number is odd, until the room is exactly full — and Module 3 will formalise why. For now, the honest test is the edge-catcher: the fourth case, the odd case, the empty case, the exactly-full case. One extra rung, climbed before the ladder is trusted.",
          where: "Every rule ever generalised from experience; every 'it worked twice, so it works' that ever became an outage; the fifth case, the odd test, the zero test, the full-room test.",
          connects: "Module 5 (checking — the honest test's full-grown home); the remainder case (Lesson 2 — the test's most frequent catch); the fence (Tool 6 — the test's rough cousin, checking sizes where the test checks shapes).",
          how: "Run the honest test on the shelf rule, aloud: the rule says 5 rows hold 20 — build the fifth row: it holds 2, because only 18 packs came. The rule (packs = 4 × rows) held PERFECTLY; the WORLD ran out of packs — and the test's finding is the remainder: five rows, four full, the fifth half. Rule trusted, world described, and the answer 'five rows' is honest in a way '4.5' could never be.",
        },
      ],
      figure: {
        file: "ps_m2_ch7_fig1_ladder.png",
        caption: "Figure 2.19 — The ladder: the smallest case (one pack, one customer, one crate — the rule naked: a row holds 4 · a sale takes 3 minutes · a crate weighs 8 kg); the next case and the difference (rows 1 → 2: +4 packs · customers 2 → 4: +3 minutes — the rule lives BETWEEN the cases, in what changed); the case table (rows 1-4 beside packs 4, 8, 12, 16 · pairs 2, 4, 6 beside minutes 3, 6, 9 — the rule visible as a column, each rung checked); and the honest test (the fifth row built: it holds 2 — the rule held, the packs ran out, the remainder named at the top of the ladder).",
        reading: [
          "Reading the picture: the left panel is the ground floor — one pack in a row, one customer at a till, one crate in a room, each with its naked fact written beside it, nothing hidden, nothing big.",
          "Read the centre panel as the first movement: two rungs and the difference between them drawn as an arrow — +4 packs per row, +3 minutes per pair — with the step's choice named (the tills count in twos, so the ladder climbs by pairs).",
          "Use the right panel as the table and the test: the case table with its checked rungs, the rule read from the column, and the fifth row built honestly — two lonely packs in it, the remainder standing at the top of the ladder where the big case's answer was found.",
        ],
      },
      exercise: {
        title: "Exercise — Build a ladder of your own",
        task: "Part one: shrink to the smallest case and name its naked fact: 'How many 12-bun trays for 50 buns?' — what does ONE tray hold, and what is the rule's ground floor? Part two: build the case table honestly — cases 1 to 4 — with the difference named: what does each new tray add? Part three: run the honest test on the rule 'trays = buns ÷ 12' at the top of the 50-bun case, and name what the test catches.",
        hint: "Part one: one tray, twelve buns — the rule is naked in it: every tray adds 12. Part two: 12, 24, 36, 48 — the difference is +12 every rung; the rule in one sentence. Part three: 50 ÷ 12 = 4.17 — the fourth tray fills to 48, the 50th... honest counting: 2 buns remain, so the answer is 'five trays carried, four of them full' — the test catches the remainder, exactly as it caught the fifth row.",
        solution: [
          "The smallest case, built: one tray, twelve buns — the naked fact: every tray adds 12 buns. Ground floor placed, no division run, nothing big in sight.",
          "The case table, rung by rung: 1 tray — 12 buns · 2 trays — 24 (+12, checked) · 3 trays — 36 (+12) · 4 trays — 48 (+12). The rule, one sentence: each tray adds 12 — trays = buns ÷ 12 whenever the buns divide cleanly. The column showed it before any division was tried.",
          "The honest test at 50: the rule says 4 trays hold 48 — build the fifth rung: it holds 2 (50 − 48). The rule HELD; the world ran out of buns, and the remainder (2 buns, one-sixth of a tray) is what the test caught. The professional answer, wearing its costume: 'Five trays carried, four full, the fifth holding two — 4.17 trays does not ride in a van.' The honest test, the whole-units rule and the remainder: three habits, one ladder top.",
        ],
      },
    },
  ],

};
