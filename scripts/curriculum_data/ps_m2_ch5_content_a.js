// Course 5 (ps) — Module 2 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (rows, columns, headers, the many-items law).
// Arithmetic verified in scripts/ps_m2_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Problem-Solving Strategies",
    chapter: "Making Tables",
    coverTitle: "Making Tables",
    coverMeta: [
      "Module 2 — Basic Problem-Solving Strategies · Chapter 5 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 1's table face and Chapter 4's families — the fifth tool",
      "Date: 6 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 2, Chapter 5: Making Tables · FDE Academy",
    intro: {
      para: "A bar holds one whole; a timeline holds one story; a map holds one journey. But the working world's questions arrive in BOXES: Thursday sold three items with four facts each — how many started, how many sold, how many left, what were they worth — and the strategy that answers twelve questions at once is MAKING TABLES. The table is the fifth tool: rows for things, columns for facts, one cell at a time, and then — the table's real gift — answers that exist before anyone asks them. The stall's Thursday takes are 300 coins; the table says so, and also says which item earned them, which sold out, and what the leftovers were worth, all without a new calculation being run.",
      para2: "The stall supplies the evening. Thursday closes and Amara wants tomorrow's order — not from memory, not from receipts read aloud one at a time, but from ONE PAGE that a supplier can be phoned from. Ben rules a grid: items down the side (rolls, buns, juice), facts across the top (started, sold, left, coins). He fills one cell at a time from the tally — rolls 120, 108, 12, 108 coins; buns 48, 42, 6, 84; juice 36, 36, 0, 108 — rules a totals line, and joins down the columns: 204 started, 186 sold, 18 left, 300 coins. The evening's twelve questions are now one page, and the page CHECKS ITSELF: every row subtracts (start − sold = left), every coin cell multiplies (sold × price), and the totals re-add the whole day.",
      para3: "Three lessons carry the chapter. Lesson 1 builds the table's anatomy: rows and columns, headers as questions, the fill discipline, and the many-items law that says when a table — not a bar — is the right tool. Lesson 2 works Thursday's table and its three checks: the row check, the price check, the totals join — the table's own audit, the most self-checking object in the course so far. Lesson 3 reads answers out of the finished table (including answers nobody asked for), turns the table forwards into an order form, and mounts Tool 5 on the shelf beside the other four.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The load-bearing trio is rows, columns and headers: rows hold things, columns hold facts, headers ask the questions — and the whole chapter is the discipline of filling and checking the grid they make.",
    workedIntro: "The worked examples run Thursday's evening: the stock-and-sales table built cell by cell with all three checks; the answers read out of it — best seller by two columns, the sellout found, the leftovers valued at 24 coins; and Mr. Osei's van order written as a table, with the totals row carrying the 300-kilogram rule and the room left over. Each example ends with the table's audit, the page's proof of itself.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a table is: rows for things, columns for facts, one cell holding one fact about one thing.",
    "Design a table's headers as questions: each column one question, asked of every row.",
    "Apply the many-items law: three or more things with three or more facts each is a table's work.",
    "Fill a table with discipline: one cell at a time, units in the headers, no cell left guessing.",
    "Run the row check: each row's start − sold = left, the table's built-in subtraction check.",
    "Run the price check: each row's sold × price = coins, the repeat living in a column.",
    "Run the totals join: add down the columns, and say what a totals row is and is not.",
    "Audit a whole table: rows check, prices check, totals re-add — three checks, one honest page.",
    "Read answers out of a finished table: look-ups, sellouts, leftovers, and best sellers — by any column.",
    "Turn a table forwards into a plan: the order form, where the totals row meets a rule.",
    "Mount Tool 5 on the strategy shelf: making tables — the many-items tool, self-checking by design.",
  ],

  familiar: {
    paras: [
      "Thursday, 19:10, the shutters half down and tomorrow's order due by phone at 19:30. Amara has the tally sheet in one hand and the receiver in the other, and the old way is happening in front of Ben: a question asked, a receipt hunted, a number read out, a repeat for the next item, a correction because the bun line was read as the roll line. 'Wait,' Ben says, and pulls the order pad around. He rules a grid — four columns wide, three rows deep — and writes the headers across the top: STARTED · SOLD · LEFT · COINS. Down the side, the things: ROLLS · BUNS · JUICE. 'Read me the tally once,' he says, 'and I will ask you nothing else.'",
      "The fill takes ninety seconds, one cell at a time: rolls started 120, sold 108; buns started 48, sold 42; juice started 36, sold 36 — and Ben fills LEFT himself, in a column of small subtractions: 120 − 108 = 12, 48 − 42 = 6, 36 − 36 = 0. The COINS column repeats the prices down their rows: 108 rolls at 1 coin is 108, 42 buns at 2 is 84, 36 juices at 3 is 108. Then the totals row, joined down the columns: 204 started, 186 sold, 18 left — and the coins column lands on 300 exactly. Amara reads the page once and says the thing tables exist for: 'The juice sold out. The rolls are the heavyweight. And tomorrow starts at 18 leftovers — none of which I asked you for.'",
      "The phone call takes two minutes. The supplier asks for buns; Amara reads the row: started 48, sold 42, left 6, took 84 coins. The supplier asks what the day took; Amara reads the totals row: 300. The supplier asks what is worth the most on the shelf tonight; Amara reads the leftovers' coins aloud — 12 rolls of 12 coins, 6 buns of 12 coins, no juice — 'twenty-four coins of tomorrow, sitting still.' The evening's twelve numbers answered every question the phone asked, and the page had been finished for twenty minutes before the phone rang. Dee's verdict, from the corner table, into her coffee: 'That is a database. You just built a database with a ruler.'",
    ],
    transition: "We begin with the grid itself: rows, columns, headers — and the law that says when one page beats a dozen sums.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The grid: rows, columns, headers, and the many-items law",
      paras: [
        "This lesson builds the table's anatomy and the law that chooses it. Rows hold things, columns hold facts, headers ask the questions — and the many-items law says when the grid beats the bar.",
      ],
      concepts: [
        {
          term: "Rows and columns — things down, facts across",
          what: "A TABLE is a grid of cells with two rules: ROWS run across and hold THINGS (one row per roll, bun and juice — one row per item being described); COLUMNS run down and hold FACTS (one column per fact — started, sold, left, coins — one question asked of every row). A single cell sits where a thing meets a fact: 'rolls, started' holds 120; 'buns, coins' holds 84. The design decision is the whole craft — things that belong together go down the side, facts that are asked together go across the top — and the grid's honesty is that every thing gets asked every question: no row skips a column, which is exactly what sentences allow and tables refuse.",
          why: "Because the grid enforces completeness: a sentence can describe rolls and forget the juice's leftovers, but a table with a LEFT column holds an empty cell where the juice's answer should be — an empty cell is a QUESTION, visibly and silently asked. The beginner's table problems are almost always design problems: mixed things down the side (crates AND coins — two different grids tangled), or facts split across two columns that are really one (sold-morning and sold-afternoon when the question only ever wants sold-today). Design once, fill forever.",
          where: "Every price list, timetable, scoreboard, menu, spreadsheet and database — the working world's most common object of all.",
          connects: "Module 1's table face (Chapter 6 — the same grid, promoted to solving); Chapter 4's bar (the many-items law divides their work); the fill discipline (the grid's honest habit).",
          how: "Design Thursday's grid from the question 'what does the supplier need?': things down — rolls, buns, juice; facts across — started, sold, left, coins. Then read three cells as sentences to feel the design: 'rolls STARTED 120', 'juice LEFT 0', 'buns COINS 84' — each cell a sentence, the grid a page of them, all grammatical and none forgotten.",
        },
        {
          term: "Headers as questions — each column asks one thing",
          what: "HEADERS are the table's questions, and a good header asks ONE question of every row: STARTED asks 'how many began the day?' — of rolls (120), of buns (48), of juice (36); COINS asks 'what did the sales earn?' — 108, 84, 108. The unit lives IN the header (COINS, not 'value'; STARTED (ROLLS), not 'beginning') so the cells stay clean and the units stay unambiguous. A header that asks two questions at once ('SOLD/LEFT') is two columns wearing one hat, and it will bite — usually at the totals row, where the two questions need two different joins. Writing headers first is write-before-run, at grid size: the questions are designed before the answers are collected.",
          why: "Because headers decide what the table can be asked LATER: the evening's questions all came from headers designed for a supplier call, and a fifth column (WEIGHT, say) would have answered Friday's van question too, had anyone thought to ask it then. The beginner's classic table failure is filling first and heading afterwards — cells full of true numbers under headers that ask the wrong question, a page that looks finished and answers nothing. Headers first, cells second, always.",
          where: "Every survey form, report column and dashboard; every query a database engineer ever writes; the top of every honest spreadsheet.",
          connects: "Write-before-run (the rule, at grid size); the fill discipline (headers set, then cells filled); the totals row (the headers decide which columns CAN be totalled — see Lesson 2).",
          how: "Write Thursday's four headers as questions, aloud: 'how many STARTED (items)?', 'how many SOLD (items)?', 'how many LEFT (items)?', 'what COINS were earned (coins)?' — then check each for the one-question rule and fix the classic fault you find in bad tables: 'sold' does not ask 'at what price' — that is a second question, and it lives in the price line on the wall, not in a column.",
        },
        {
          term: "The many-items law — when the grid beats the bar",
          what: "THE MANY-ITEMS LAW is this chapter's chooser, and it is a counting rule: THREE OR MORE things, EACH with THREE OR MORE facts, is a table's work; fewer than that belongs to the earlier tools. One unknown amount is a BAR (one whole, a gap); one schedule is a TIMELINE; one route is a MAP; but three items with four facts each is twelve numbers wearing twelve sentences, and the grid is the only object that holds them all where they can be checked TOGETHER. The law's other half: a table is never drawn for ONE number — if the question wants a single answer, the grid is ceremony; if it wants the whole shape of a situation, the grid is the tool.",
          why: "Because the working world's questions are overwhelmingly many-item questions — every till's end of day, every order, every comparison of options — and the beginner who reaches for a bar at the fourth item is drawing four bars and re-explaining them with sentences. The law also protects the table's OVERHEAD: grids cost design time (headers, rows, discipline), and a two-by-two situation pays that cost for nothing. Choosing the tool by counting is the whole point of a shelf: five tools, each with its own questions, none used for everything.",
          where: "Every end-of-day summary, price comparison, timetable choice and multi-option decision; every place sentences pile up and blur.",
          connects: "The diagram chooser (Chapter 4 — its sibling, one size up); the shelf (the law is what keeps five tools from becoming one favourite); Tool 5 (the label that carries the law).",
          how: "Run the law on three real questions: 'what is left of the buns?' — one thing, one fact → a bar (or a subtraction, no drawing at all). 'Which way round for the ice?' — one route comparison → a map. 'Tomorrow's order: what sold, what is left, what is it worth, for all three items?' — three things × four facts → the table, and nothing but the table. Counting chose the tool before any content did.",
        },
        {
          term: "The fill discipline — one cell at a time, nothing guessed",
          what: "THE FILL DISCIPLINE is the grid's honest habit: cells are filled ONE AT A TIME, from the source (the tally, the receipt, the count), with the unit in the header so the cell holds only its number — and NO cell is filled from memory while its neighbours are being written, because the table's power is that each cell is a small, checkable, sourced fact. Thursday's fill: rolls row from the tally, then buns row, then juice row — not 'the columns that feel easy first'. An empty cell that cannot be filled is not an embarrassment; it is the table's loudest finding (the tally's missing line, the count nobody took), and it is LEFT EMPTY and marked, never guessed to make the page look finished.",
          why: "Because tables are trusted objects — more trusted than sentences, like all the course's structures — and trusted objects are exactly where guessing hides. The empty marked cell is the discipline's proof: a guessed cell looks identical to a counted one on the finished page, and the difference only appears when someone phones the supplier with a number nobody ever knew. Ben's grid earned the evening's trust one cell at a time, and the trust is what let the supplier take the numbers without re-asking.",
          where: "Every count, every audit trail, every data entry task; every place accuracy matters more than looking complete.",
          connects: "Module 1's known line (sourced facts, units on — the same discipline at cell size); the table audit (Lesson 2: checked cells, not trusted ones); Dee's 'database' (the fill discipline is what databases are made of).",
          how: "Fill one row yourself from a real source tonight — a receipt, a count, a timetable — one cell at a time, and mark any cell you cannot fill with a dash and a note ('not counted'). The dash is the finding; the note is where Chapter 1's fact-hunting (Module 1) would begin tomorrow.",
        },
      ],
      figure: {
        file: "ps_m2_ch5_fig1_grid.png",
        caption: "Figure 2.13 — The grid's anatomy: rows and columns at work (things down — rolls, buns, juice; facts across — STARTED · SOLD · LEFT · COINS; cells named as sentences: 'rolls started 120', 'juice left 0', 'buns coins 84'); headers as questions (each column one question, asked of every row, units in the header); the many-items law as a counting rule (3+ things × 3+ facts → the table; fewer → bar, timeline or map); and the fill discipline (one cell at a time, from the source, empty cells marked — never guessed).",
        reading: [
          "Reading the picture: the left panel is the grid itself, Thursday's table drawn with its axes labelled — things down, facts across — and three cells exploded as sentences so the design reads as grammar.",
          "Read the centre panel as the law: four situations sorted to their tools by counting — one unknown → bar; one schedule → timeline; one route → map; three things × four facts → the table — the chapter's chooser, drawn as a fork.",
          "Use the right panel as the discipline: a row being filled one cell at a time from a source, a dashed empty cell marked 'not counted', and the rule stamped beneath — guessed cells look finished; marked cells stay honest.",
        ],
      },
      exercise: {
        title: "Exercise — Design a grid, count the law",
        task: "Part one: design a table for one real many-item situation of yours (a bag's contents, a week's meals, a budget's lines): write the headers as questions first, then the rows, then fill one row cell by cell. Part two: run the many-items law on three questions and say which tool each wants: (a) 'how much battery is left?' (b) 'which of the three shops has the cheapest three items I need?' (c) 'how long until the bus, if I leave now?' Part three: find one cell you cannot fill honestly — mark it, and say what tomorrow's fact-hunt for it would be.",
        hint: "Part one: headers ask ONE question each, units live in the headers. Part two: (a) one thing, one fact — a bar or even a plain subtraction; (b) three things × three prices — the table; (c) a when-question — the timeline. Part three: the marked cell IS the finding; the hunt is Module 1's fact-hunting, aimed.",
        solution: [
          "My grid, designed: for the bag — headers: WHAT IT IS · HOW MANY · WHERE IT LIVES · WORTH (COINS, USED PRICE); rows: keys, pen, notebook, charger, snack. Filled one row honestly: pen — what: pen; how many: 2; where: front pocket; worth: 3 coins each. The headers asked one question each; the row filled one cell at a time from a look in the bag, not from memory.",
          "The law, run: (a) 'how much battery is left?' — one thing, one fact: a bar at most, and honestly a plain number on a screen. (b) 'which shop is cheapest for three items?' — three things (the items) × three facts (each shop's price): the table, and nothing else, because the comparison needs every price on one page. (c) 'how long until the bus?' — a when-question: the timeline, one stretch. Three questions, three verdicts, counted not felt.",
          "My unfillable cell: the charger's WORTH — 'about 15 coins when new, but used?' — marked with a dash and the note 'price unknown, check the app'. The hunt: tomorrow, two minutes on the app, and the cell fills from a source. Until then the page stays honestly incomplete — which is the fill discipline's whole promise: no number on my table that the bag could not defend.",
        ],
      },
    },
  ],

};
