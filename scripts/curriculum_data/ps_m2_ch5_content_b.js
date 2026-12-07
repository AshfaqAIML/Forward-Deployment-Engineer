// Course 5 (ps) — Module 2 Chapter 5 content, part B: Lesson 2
// (the row check, the price check, the totals join) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The table checks itself: rows, prices, totals",
      paras: [
        "The grid is designed and filled; this lesson teaches the page to check itself. The row check's column of subtractions; the price check's column of repeats; and the totals join that re-adds the whole day.",
      ],
      concepts: [
        {
          term: "The row check — a column of subtractions",
          what: "THE ROW CHECK is the table's first audit, and it runs as a column: STARTED − SOLD = LEFT, down every row — 120 − 108 = 12 rolls; 48 − 42 = 6 buns; 36 − 36 = 0 juice. The check is built into the grid's DESIGN: LEFT is not counted at the end of the day, it is COMPUTED from the two cells beside it, so every row carries its own proof — the row can be re-checked any evening by re-running one subtraction, and a row that fails (a 40 − 30 = 8 somewhere, once) points at its own error in a single glance. The design lesson generalises: wherever a table's column can be COMPUTED from its neighbours, compute it — computed columns are checked columns.",
          why: "Because Thursday's LEFT column could have been counted (the shelf could be re-counted) and counting is honest — but computing makes the column into three small subtractions whose failures are VISIBLE, and the visible failure is worth more than the independent count. The stall's own history proves it: Module 1's smudged tally was a LEFT that nobody could recompute; the table's LEFT exists precisely so that no future evening can smudge it. A counted cell can die alone; a computed cell dies only if its neighbours die with it.",
          where: "Every stock table, budget's remainder, bank balance and inventory ever run; every computed column in every spreadsheet and database.",
          connects: "The operation chooser (each row check is a removal, chosen by design); the price check (its columnar partner); the smudged line (Chapter 3 — the failure this design prevents).",
          how: "Run Thursday's row check aloud, one row one subtraction: rolls 120 − 108 = 12 ✓; buns 48 − 42 = 6 ✓; juice 36 − 36 = 0 ✓ — and read the finding the check hands over for free: the juice row's zero says 'sold out' without anyone asking.",
        },
        {
          term: "The price check — a column of repeats",
          what: "THE PRICE CHECK is the table's second audit, also a column: SOLD × PRICE = COINS, down every row — 108 rolls at 1 coin = 108; 42 buns at 2 = 84; 36 juices at 3 = 108. The prices themselves live on the wall's price board, and the check's power is that it JOINS two sources: the tally (sold) and the board (price) meet in the coins column, and a mistake in either one shows up as a coins cell that disagrees with its row. The check also carries the evening's one honest subtlety: the coins column's TOTAL can be checked two ways — down the column (108 + 84 + 108 = 300) or across the day (the till's own count) — and two roads to one number is the strongest arithmetic there is.",
          why: "Because prices are the table's most quietly wrong cells: a price changes on the board (juice from 3 to 4 coins, say) and yesterday's habits fill the column from memory at the old price, and the day's total is wrong by exactly the price change times the sold count — invisible in every cell, visible only in the total. The price check makes the join explicit: every coins cell SAYS where its price came from, and the evening the board changes is the evening the check's habit pays a month of its cost.",
          where: "Every invoice, bill, receipt and price list ever totalled; every sales report; every 'the total feels wrong' investigation that ends at a stale price.",
          connects: "The repeat job (Chapter 1 — the price column is repeats, industrialised); the totals join (next: the column the checks feed); Module 1's known line (sources on facts — the price check is sourcing, run as arithmetic).",
          how: "Run Thursday's price check aloud, prices named from the board: rolls 108 × 1 = 108 ✓; buns 42 × 2 = 84 ✓; juice 36 × 3 = 108 ✓. Then run the evening's strongest check: the till counted 300 coins and the column totals 108 + 84 + 108 = 300 — two roads, one number, the day proven twice.",
        },
        {
          term: "The totals join — the row that re-adds the day",
          what: "THE TOTALS JOIN is the totals row, and it joins DOWN each total-able column: started 120 + 48 + 36 = 204; sold 108 + 42 + 36 = 186; left 12 + 6 + 0 = 18; coins 108 + 84 + 108 = 300. Which columns may be totalled is a design question with a real answer: amounts may be totalled when the rows are parts of a whole (the day's started, sold, left, coins — all parts of the day). Which may NOT: rates and prices never join (a 'total price' of 1 + 2 + 3 = 6 coins a 'total' of nothing — the classic beginner's totals fault). The totals row also carries its own check at row level: STARTED's total minus SOLD's total should equal LEFT's total — 204 − 186 = 18 ✓ — the row check, run on the totals row itself: the day as one row, checking like three small ones.",
          why: "Because the totals row is the table's handshake with the working world: suppliers, banks and managers ask for the totals row, and the totals row is where the table's three checks meet — rows checked, prices checked, and now the totals join, with the row check repeated at day size (204 − 186 = 18). The design rule about rates is worth its own sentence of why: totals mean 'parts of a whole', and a rate is not a part of anything — joining rates mixes units the way Module 1's bare numbers did, and the totals row is where that mixing would go unnoticed.",
          where: "Every end-of-day summary, invoice total, and report footer; every dashboard's headline number; every 'what did we do in all?' ever asked.",
          connects: "The join job (totals are joins, column-shaped); the bar's audit (the totals row is the parts-re-add, table-sized); Chapter 3's proof walk (the totals check rebuilds the day from its parts).",
          how: "Run Thursday's totals join aloud, column by column: 120 + 48 + 36 = 204 started; 108 + 42 + 36 = 186 sold; 12 + 6 + 0 = 18 left; 108 + 84 + 108 = 300 coins. Then the day-size row check: 204 − 186 = 18 ✓ — the totals row passes the row check, and the day is one honest number deep.",
        },
        {
          term: "The table audit — three checks, one honest page",
          what: "THE TABLE AUDIT is all three checks run together, and it takes less than a minute: (1) ROW CHECK — each row subtracts: 120 − 108 = 12, 48 − 42 = 6, 36 − 36 = 0; (2) PRICE CHECK — each row's sold × price equals its coins: 108 × 1, 42 × 2, 36 × 3; (3) TOTALS JOIN — each total-able column joins, and the totals row passes the row check itself: 204 − 186 = 18. The audit's verdict is the page's passport: a table that passes can be phoned from, filed, and argued with by number — and a table that fails points at its own failing cell, because every check runs per row or per column, and failures are LOCAL. Dee's rule for the fifth tool is the audit's promise: 'a table that checks itself needs no witness.'",
          why: "Because tables are the most trusted objects in the working world, and trust without checks is just decoration with lines. Thursday's page earned the supplier's two-minute call because every number on it had been checked by the page itself before anyone read it — and the beginner who builds the audit habit at three rows will build it at thirty without noticing the difference. The audit is also the course's whole arc in miniature: rows check (removals), prices check (repeats), totals join (joins) — Chapter 1's three operations, turned into a page that proves itself.",
          where: "Every filing, submission and sign-off; every database import; every spreadsheet that will outlive its author.",
          connects: "All three checks (this lesson's trio, run as one); Chapter 1's chooser (every check is a chosen operation); Module 5 (checking — the table audit is its opening statement, arriving early).",
          how: "Audit Thursday's page aloud, all three checks in under a minute: rows — 12, 6, 0 ✓; prices — 108, 84, 108 ✓; totals — 204, 186, 18, 300, and 204 − 186 = 18 ✓. Four sentences of checking, one honest page, and the phone call is earned — that is the whole strategy, and the fifth tool is half-mounted already.",
        },
      ],
      figure: {
        file: "ps_m2_ch5_fig2_checks.png",
        caption: "Figure 2.14 — The table checks itself: Thursday's grid with its three audits drawn as arrows — the ROW CHECK down the LEFT column (120 − 108 = 12 · 48 − 42 = 6 · 36 − 36 = 0, each row a subtraction, the juice zero saying 'sold out' for free); the PRICE CHECK down the COINS column (108 × 1 = 108 · 42 × 2 = 84 · 36 × 3 = 108, tally meeting price board); and the TOTALS JOIN across the bottom (started 204 · sold 186 · left 18 · coins 300), with the day-size row check drawn as one arrow: 204 − 186 = 18 — and the price column's two roads to one number: the column joins to 300 and the till counts 300.",
        reading: [
          "Reading the picture: the left panel is the LEFT column with its three subtractions drawn as arrows from STARTED to SOLD to LEFT — the row check as a column of small removals, the computed column's design visible.",
          "Read the centre panel as the price check: each coins cell with its price written small beside it (× 1, × 2, × 3) and the two roads to 300 drawn — the column join and the till's own count, meeting at the bottom.",
          "Use the right panel as the totals row, drawn as the day-sized row: 204, 186, 18, 300 — with the day-size row check 204 − 186 = 18 stamped beneath it, and the audit's three verdicts ticked at the top of the panel: rows ✓ prices ✓ totals ✓. A page that checks itself needs no witness.",
        ],
      },
      exercise: {
        title: "Exercise — Build it, then audit it",
        task: "Part one: build your own three-row table from a real source (a bag, a shelf, a week's spending): headers as questions, one cell at a time, with one column designed to be COMPUTED (the row check's column). Part two: audit it with all three checks, aloud. Part three: change one cell on purpose to be wrong (a slipped digit), and audit again — say which check catches it and how fast.",
        hint: "Part one: the computed column is usually 'left' or 'remaining' — designed as started minus used, per row. Part two: rows, prices (or per-row repeats of whatever your table sells), totals — under a minute. Part three: the point of the exercise is LOCALITY — the failed check points at the cell, and no witness is needed.",
        solution: [
          "My table, built: the week's snacks — headers: PACK · STARTED · EATEN · LEFT · COINS; rows: nuts, bars, fruit. Filled from the cupboard: nuts 7, 5; bars 6, 6; fruit 4, 3 — LEFT computed per row: 7 − 5 = 2, 6 − 6 = 0, 4 − 3 = 1. COINS repeated from the shop prices: 5 × 3 = 15 for the nuts (price 3), 6 × 2 = 12 (price 2), 3 × 1 = 3 (price 1). One cell at a time, one computed column by design.",
          "The audit: rows — 7 − 5 = 2 ✓, 6 − 6 = 0 ✓, 4 − 3 = 1 ✓; prices — 5 × 3 = 15 ✓, 6 × 2 = 12 ✓, 3 × 1 = 3 ✓; totals — started 17, eaten 14, left 3 (17 − 14 = 3 ✓), coins 30. Three checks, under a minute, one honest cupboard.",
          "The planted slip: bars EATEN changed 6 → 5. The audit, re-run: the bars row fails first — 6 − 5 = 1, but the LEFT cell says 0 (row check, one glance); and the totals follow — started 17 − eaten 13 = 4, but LEFT totals 3, and 17 − 13 ≠ 3. Caught by the row check in seconds, LOCALISED at the bars row by its own design — the check pointed at the cell before I remembered which one I had planted. That is what 'a table that checks itself needs no witness' is worth.",
        ],
      },
    },
  ],

  terminology: [
    ["Table", "A grid of cells: rows hold things, columns hold facts, one cell per thing-and-fact meeting."],
    ["Row", "A horizontal line of the grid: one THING, described by every column in turn."],
    ["Column", "A vertical line of the grid: one FACT, asked of every row in turn."],
    ["Cell", "Where a row meets a column: one fact, about one thing, from one source."],
    ["Header", "A column's question, written at the top, with the unit in it — designed before filling."],
    ["Many-items law", "The chapter's chooser: three or more things with three or more facts each is a table's work; fewer belongs to bar, timeline or map."],
    ["Fill discipline", "One cell at a time, from the source; unfillable cells are marked, never guessed."],
    ["Marked cell", "An honestly empty cell with a dash and a note — the table's loudest finding."],
    ["Computed column", "A column designed to be calculated from its neighbours (LEFT from STARTED − SOLD), so its rows carry their own checks."],
    ["Row check", "The first audit: each row subtracts — STARTED − SOLD = LEFT, down every row."],
    ["Price check", "The second audit: each row's SOLD × PRICE = COINS — the tally meeting the price board."],
    ["Totals join", "The third audit: total-able columns join down, and the totals row passes the row check itself."],
    ["Total-able", "A column whose rows are parts of one whole — amounts join; rates and prices never do."],
    ["Two roads, one number", "The strongest check: two independent routes to the same total — the column's join and the till's own count."],
    ["Table audit", "All three checks in under a minute — rows, prices, totals — the page's passport."],
    ["Look-up", "Reading one cell's answer by finding its row and its column — a question answered without new arithmetic."],
    ["Ranking", "Sorting a table by one column so the biggest and smallest answer questions nobody computed."],
    ["Order form", "A table turned forwards: a plan with a totals row and a rule — the page that phones the supplier."],
  ],

};
