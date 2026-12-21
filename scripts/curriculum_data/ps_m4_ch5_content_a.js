// Course 5 (ps) — Module 4 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (the walls: a solution must satisfy every one).
// Arithmetic verified in scripts/ps_m4_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Logical and Structured Problem Solving",
    chapter: "Solving Problems with Multiple Constraints",
    coverTitle: "Solving Problems with Multiple Constraints",
    coverMeta: [
      "Module 4 — Logical and Structured Problem Solving · Chapter 5 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 4's gates — the walls, run all at once",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 4, Chapter 5: Solving Problems with Multiple Constraints · FDE Academy",
    intro: {
      para: "One wall is easy: the van reads 300 kilograms, the load reads 296, the gate says ride. Real problems are harder than that, because real problems have MANY walls — the van's weight, the budget's coins, the crates' wholeness, the shelf's rows — and a solution must satisfy EVERY wall AT ONCE. A load that fits the van but breaks the budget is not a clever compromise; it is a solution to the wrong problem. This chapter teaches the discipline of walls: name them all first, test candidates against every wall, and refuse the one-wall fix that breaks another wall on its way out.",
      para2: "The stall meets the discipline on festival week, with an order that must live inside three walls at once. The festival cart carries at most 40 kilograms; the committee's purse holds 200 coins; and the goods come whole — crates of 24 rolls, trays of 12 buns, packs of 6 bottles, never split. The order that survives: 2 crates of rolls, 3 trays of buns, 4 packs of juice — riding at 2 × 8 + 3 × 4 + 4 × 3 = 16 + 12 + 12 = 40 kilograms exactly, priced at 48 × 1 + 36 × 2 + 24 × 3 = 48 + 72 + 72 = 192 coins against the 200-coin purse, with 200 − 192 = 8 coins of change. Weight wall: touched exactly. Money wall: 8 coins under. Wholeness wall: whole. Three walls, one order, all standing.",
      para3: "Three lessons carry the chapter. Lesson 1 names the walls — weight, money, wholeness, layout, time — and the law that a solution satisfies every wall at once. Lesson 2 meets the one-wall trap: the fix that breaks another wall on its way out, and the craft order that prevents it — walls listed first, candidates second, the all-walls check third, always. Lesson 3 adds the flow page's fifth element — the WALL RAIL around the whole page — and runs the festival order through the full discipline: the wall list, the candidate hunts, the all-walls check, and the exact-fit order that stands.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the craft — the wall, the wall list, and the all-walls check — because a solution is only a solution when every wall has said yes, and a solution to most of the walls is a solution to none of them.",
    workedIntro: "The worked examples run the festival week: the three-wall order walked wall by wall to its exact fit; the one-wall trap sprung on purpose — 4 crates that fit the cart but break the purse; and the famous exact-fit van load re-read as a multiple-constraint problem: 33 crates, 6 trays, 4 packs, three walls, one arithmetic, zero to spare.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a constraint is: a wall the solution must live inside — it answers, it never moves.",
    "Name the market's five common walls: weight, money, wholeness, layout, time.",
    "Tell a wall from a tie: a tie moves with its source; a wall refuses — the van wall reads 300 whatever the load reads.",
    "State the law of multiple constraints: a solution satisfies EVERY wall AT ONCE — most walls is no walls.",
    "Build the wall list: every wall named, numbered, with its number and unit, before any candidate is hunted.",
    "Run the all-walls check: every candidate against every wall, in one sitting, every time.",
    "Spot the one-wall trap: the fix that satisfies the loud wall while breaking a quiet one on its way out.",
    "Read the festival order's arithmetic: 2 × 8 + 3 × 4 + 4 × 3 = 40 kilograms; 48 × 1 + 36 × 2 + 24 × 3 = 192 coins against 200.",
    "Say why wholeness is a wall, not a habit: crates, trays and packs do not split, and fractional crates are not bold — they are imaginary.",
    "Hunt fits honestly: exact fits (40 against 40), under-fits with room (192 against 200), and refused over-fits (43 against 40).",
    "Add the flow page's fifth element: the wall rail around the whole page — every wall the morning must live inside, drawn once, checked always.",
  ],

  familiar: {
    paras: [
      "Festival week, Tuesday evening, and the committee's fax is on the table: the stall takes a cart load of at most 40 kilograms, the purse holds 200 coins, and the goods are what they are — crates of 24 rolls at 8 kilograms, trays of 12 buns at 4 kilograms, packs of 6 bottles at 3 kilograms, and nothing splits. Ben, riding the confidence of four chapters, writes his first candidate on the slate: 4 crates, 2 trays, 2 packs — 'the cart can take it!' — and the arithmetic disagrees at once: 4 × 8 + 2 × 4 + 2 × 3 = 32 + 8 + 6 = 46 kilograms, and 46 − 40 = 6 over. Ben rubs it out and tries again: 3 crates, 2 trays, 2 packs read 3 × 8 + 2 × 4 + 2 × 3 = 24 + 8 + 6 = 38 kilograms — under the cart's 40. He reaches for the stamp.",
      "Amara's hand covers the slate. 'How many walls did you read?' she asks. Ben counts. One: the cart. She flips the fax over — the coins column: 200. Ben prices his candidate: 72 rolls at 1 coin, 24 buns at 2, 12 bottles at 3 — 72 × 1 + 24 × 2 + 12 × 3 = 72 + 48 + 36 = 156 coins. Under 200, and Ben relaxes — until Amara asks the third question: 'And the shelf?' The festival stall's table shows goods in ROWS of 4 — buns in rows of 4 trays fit; juice in rows of 4 packs fit; but 3 crates of rolls split a 4-row table with a lonely one. The wholeness-of-layout wall says no. Ben's candidate, legal at two walls, dies at the third — and Amara says the sentence the chapter is built around: 'A solution to most of the walls is a solution to none of them.'",
      "They rebuild the hunt the chapter's way: wall list first, on paper — CART: 40 kilograms; PURSE: 200 coins; WHOLENESS: crates, trays, packs unsplit; LAYOUT: rows of 4; TIME: the van leaves at six. THEN candidates. The order that survives every wall reads: 2 crates of rolls, 3 trays of buns, 4 packs of juice — weight 2 × 8 + 3 × 4 + 4 × 3 = 16 + 12 + 12 = 40 kilograms exactly against the cart's 40; price 48 × 1 + 36 × 2 + 24 × 3 = 48 + 72 + 72 = 192 coins against 200, with 200 − 192 = 8 coins of change for the till; layout: the 2 crates lean on the table's end, and the buns' 3 trays go to the front shelf, where the rows run free of the 4-row table. Dee, arriving for coffee, reads the slate and nods: 'Every serious problem I have ever solved was a wall list. The bugs hide in the walls nobody wrote down.'",
    ],
    transition: "We begin where every multi-wall problem begins: with the walls themselves, named and numbered before any clever idea is allowed to speak.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The walls: name them all before hunting anything",
      paras: [
        "This lesson names the market's walls, tells walls from ties, and states the law that organises the whole chapter: every wall, at once — because a solution to most of the walls is a solution to none of them.",
      ],
      concepts: [
        {
          term: "Constraint — a wall the solution must live inside",
          what: "A CONSTRAINT is a wall: a limit the solution must live inside, stated as a number with a unit — the cart carries AT MOST 40 kilograms; the purse holds AT MOST 200 coins; the van's wall reads 300; the table shows goods in ROWS OF 4. A wall answers; it never moves. Load 304 kilograms against the van and the wall still says 300 — the load is refused, not the wall re-negotiated. That is the deepest difference in the course's map of the world: TIES move (the load moves when the crates move), WALLS refuse (the van's 300 says 300 whatever arrives at it).",
          why: "Because confusing walls with ties is the root of the world's worst plans. A chooser who treats the purse as a tie ('we will find the coins when the orders arrive') has moved a wall in the plan that the morning cannot move in the world — and the festival order that 'finds the coins' is an order that arrives unpaid-for, whatever the slate promised. Naming walls as walls — immovable, numbered, dated — is what makes the wall list the sturdiest page in the problem book.",
          where: "Weight walls, money walls, time walls (the van leaves at six), layout walls (rows of 4), wholeness walls (crates do not split) — every 'at most', 'at least', 'by', and 'only whole' the market has ever printed.",
          connects: "Module 1's rules line (the walls' first home); the gate (Chapter 4 — a wall with a decision machine attached); the tie map (Chapter 2 — the moving world the walls refuse to join).",
          how: "Sort the festival's limits: 'the cart carries at most 40 kilograms' — does the cart move when the load moves? No: WALL. 'the purse holds 200' — moves? No: WALL. 'the goods come in crates of 24' — does the crate count move the roll count? Yes, at 24 per crate: a TIE (priced), with a wholeness WALL behind it (the tie works only in whole crates). Walls refuse, ties move, and the festival's page now tells them apart.",
        },
        {
          term: "The law of multiple constraints — every wall, at once",
          what: "THE LAW: A SOLUTION SATISFIES EVERY WALL AT ONCE. Not most walls; not the loud wall; not the walls that were easy to check — every wall, in one sitting, or the candidate is not a solution. The festival's survivors prove it: 2 crates + 3 trays + 4 packs reads 40 against 40, 192 against 200, whole goods whole, table laid in honest rows — four walls, one candidate, four yeses. And the law's cold side: Ben's first candidate (38 kilograms, 156 coins) died at the layout wall it never read — two yeses and one unread wall is a NO, and the verdict was correct.",
          why: "Because walls do not average. A candidate that is 100 per cent inside the weight wall and 100 per cent outside the money wall is not 50 per cent legal — it is illegal, full stop, the way a bridge that is half-built is not half a bridge. Real problems have many walls precisely BECAUSE the world has many kinds of limit, and the all-or-nothing reading is what makes the wall list a real test rather than a score card.",
          where: "Every ordering decision, every budget, every plan the market runs; every real engineering problem Dee has ever shipped.",
          connects: "The all-walls check (next lesson — the law, run); the one-wall trap (the law's violation, named); the legality gate (Chapter 3 — this law, standing at the route table's door).",
          how: "Run the law on the festival's four walls and the surviving candidate: CART — 40 against 40: yes, exact. PURSE — 192 against 200: yes, with 8 to spare. WHOLENESS — 2 crates, 3 trays, 4 packs, all whole: yes. LAYOUT — the front shelf's rows run free of the 4-row table: yes. Four yeses in one sitting: a solution. The candidate that reads three yeses and one shrug is not nearly a solution — it is a problem, unsolved.",
        },
        {
          term: "The wall list — walls named and numbered before the hunt",
          what: "THE WALL LIST is the page's first move: every wall, written and numbered, each with its number and unit — 1. CART: at most 40 kilograms; 2. PURSE: at most 200 coins; 3. WHOLENESS: goods whole, never split; 4. LAYOUT: the table shows rows of 4; 5. TIME: the van leaves at six — written BEFORE any candidate is hunted, before any clever idea can shape the list. The list is the problem's borders, drawn first, and the hunt that follows is a hunt INSIDE borders the solver chose on purpose — not the borders the first idea happened to fit.",
          why: "Because candidates shape lists if lists come second: a solver who hunts first writes the wall list around whatever they already found — the walls the candidate happens to pass get written down, the walls it breaks get forgotten (Ben's slate never once wrote 'layout' until Amara asked). Writing the list first is the same honesty as choosing measures before reading routes (Chapter 3) and thresholds before mornings (Chapter 4): the test is drawn before the tested thing exists, which is the only order in which a test means anything.",
          where: "The top of every festival order page; the parts page's rules line, grown to full height; every project brief worth its paper.",
          connects: "Module 1's rules line (the wall list is its structured promotion); the all-walls check (the list's engine); Chapter 6 (efficiency: only legal routes compete — the list runs before the step counter).",
          how: "Write the festival's list in order of writing, not of loudness: 1. CART at most 40 kilograms (fax, front). 2. PURSE at most 200 coins (fax, back — read BOTH sides). 3. WHOLENESS: crates, trays, packs only, unsplit (supplier's rule). 4. LAYOUT: table shows rows of 4 (stall diagram). 5. TIME: van leaves at six (Mr. Osei's note). Five walls, five numbers, one page — and NOW the hunt may begin, inside borders it did not draw.",
        },
        {
          term: "Wholeness — the wall behind the ties",
          what: "WHOLENESS is the quietest wall and the one beginners break most: the goods tie to their containers — rolls to crates of 24, buns to trays of 12, bottles to packs of 6 — and the CONTAINERS DO NOT SPLIT. A half-crate is not a bold compromise; it is an imaginary object, and the order that contains one contains nothing the supplier can deliver. The wall reads on the arithmetic too: 90 rolls is 90 ÷ 24 = 3.75 crates, and 3.75 is not a crate count — the honest order reads 4 crates (4 × 24 = 96) with the surplus counted as surplus, or 3 crates (3 × 24 = 72) with the shortfall counted as shortfall — whole numbers only, at every wall.",
          why: "Because the world's goods, hours, people, seats and buses are lumpy, and arithmetic is smooth: the division 90 ÷ 24 = 3.75 is TRUE as arithmetic and IMPOSSIBLE as an order, and the solver who does not hear the difference spends the festival selling 0.75 of a crate that never came. Module 1 said it first — whole things stay whole — and this chapter is where that sentence becomes a wall with a number on it, standing behind every priced tie in the map.",
          where: "Crates, trays, packs; hours (the stall opens at seven, not 6.75); rows; seats; Rosa's stops — a half-stop is not a stop.",
          connects: "Module 1's wholeness rule (the wall's first statement); the tie's price (Chapter 2 — prices run on whole units); the rounding honesty (up with a surplus counted, down with a shortfall counted, never sideways).",
          how: "Test three orders against the wholeness wall: '90 rolls' — 90 ÷ 24 = 3.75 crates: REFUSED, rewritten as 4 crates (96 rolls, 6 surplus) or 3 crates (72 rolls, 18 short). '5 and a half trays' — REFUSED, trays are trays. '2 crates, 3 trays, 4 packs' — every count a whole count: PASSES, and the festival's surviving candidate passes it first, before any other wall is read.",
        },
      ],
      figure: {
        file: "ps_m4_ch5_fig1_walls.png",
        caption: "Figure 4.13 — The walls, named and numbered: the festival's five-wall list drawn as a fence around the order page — 1. CART: at most 40 kilograms; 2. PURSE: at most 200 coins; 3. WHOLENESS: crates of 24, trays of 12, packs of 6, never split; 4. LAYOUT: the table shows rows of 4; 5. TIME: the van leaves at six — with the wall-versus-tie sorter below: the load tied to the crates (moves, priced 8 kilograms per crate) and the cart refusing at 40 (never moves, only answers); and the law stamped across the fence: EVERY WALL, AT ONCE — a solution to most of the walls is a solution to none of them.",
        reading: [
          "Reading the picture: the fence is the chapter's whole idea — the order lives inside five walls at once, and the fence is drawn BEFORE the order exists, which is what makes it a border and not a portrait.",
          "Read the sorter below until the difference is automatic: ties move with their sources (the crate count moves the load), walls refuse to move at all (the cart says 40 whatever the load says) — and every limit in your life is exactly one of the two.",
          "Use the law stamped on the fence as the page's voice: candidates are not graded — they are admitted or refused; three yeses and one shrug is a refusal, and the shrug is where the morning's failure was born.",
        ],
      },
      exercise: {
        title: "Exercise — Build the picnic's wall list",
        task: "The office picnic plan reads: 12 people, 40 coins in the picnic fund, one basket that carries at most 8 kilograms, food that must be bought whole (buns in trays of 12 at 4 kilograms and 2 coins per bun, juice in packs of 6 bottles at 3 kilograms and 3 coins per bottle), and the shop closes at five. Part one: write the wall list, numbered, with numbers and units — before any food is chosen. Part two: name the ties behind the walls (what moves with what, at what price). Part three: candidate A reads '1 tray of buns, 2 packs of juice' — run it against every wall, in order, and give the verdict.",
        hint: "Part one: PEOPLE 12 (a source, not a wall — unless the plan must feed all, then 'at least enough for 12' is a wall); PURSE at most 40 coins; BASKET at most 8 kilograms; WHOLENESS trays and packs unsplit; TIME shop closes at five. Part two: buns tie to trays at 12 per tray and 4 kilograms per tray; bottles tie to packs at 6 per pack and 3 kilograms per pack. Part three: 1 tray + 2 packs reads 4 + 6 = 10 kilograms — check the basket FIRST, and see what one wall already settles.",
        solution: [
          "The wall list, before any food: 1. PURSE: at most 40 coins. 2. BASKET: at most 8 kilograms. 3. WHOLENESS: trays of 12, packs of 6, unsplit. 4. FEED 12: a bun and a bottle each, at least — the people are the purpose, and the plan that misses them misses the point. 5. TIME: the shop closes at five. Five walls, five numbers, one page — and no sandwich named yet.",
          "The ties behind the walls: BUNS hang from TRAYS at 12 per tray (4 kilograms each, priced 12 × 2 = 24 coins per tray); BOTTLES hang from PACKS at 6 per pack (3 kilograms each, priced 6 × 3 = 18 coins per pack) — the ties move, the walls refuse, and the arithmetic lives on the arrows.",
          "Candidate A, all walls, in order: BASKET — 4 + 6 = 10 kilograms against 8: OVER, and the candidate is dead at wall two... or wall one in reading order — and the law says the order of death does not matter, only the fact of it: no arithmetic about coins is even honest for a basket the basket cannot carry. Verdict: REFUSED, by the first wall it met — and the wall list did what wall lists do: it killed the impossible cheaply, before the purse was ever counted.",
        ],
      },
    },
  ],

};
