// Course 5 (ps) — Module 3 Chapter 7 content, part A: meta, objectives,
// familiar example, Lesson 1 (the relationship: two lists that move together).
// Arithmetic verified in scripts/ps_m3_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Patterns and Mathematical Reasoning",
    chapter: "Recognizing Rules and Relationships",
    coverTitle: "Recognizing Rules and Relationships",
    coverMeta: [
      "Module 3 — Patterns and Mathematical Reasoning · Chapter 7 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: the whole deck — the module closes with the deck recited and the bridge walked",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 3, Chapter 7: Recognizing Rules and Relationships · FDE Academy",
    intro: {
      para: "Every chapter of this module repaired or read ONE list at a time; this chapter reads what two lists do together. A RELATIONSHIP is a rule that ties two moving quantities: Rosa's stops and her coins move together — 1, 2, 3 stops and 3, 6, 9 coins — and the tie has a name she can say out loud: coins = 3 × stops. The market's crates and rolls: 1, 2, 3 crates and 24, 48, 72 rolls — rolls = 24 × crates. The relationship is the module's fullest card: it is the pattern question asked across two lists, the family chooser run between their steps, and the rules line's final form — a named rule that prices every future pair without a single new strip.",
      para2: "Saturday evening supplies the estate. Amara closes the week's books with Ben: the stops column and the coins column, the crates column and the rolls column, the hours column and the stock column — and the page she keeps has TWO rows where every other page had one, because the week's questions were never about a list: 'what do ten crates hold?', 'what does the fridge need for 54 bottles?', 'how much does a twelve-stop round pay?' — every one of them a question about two lists and the tie between them. Dee, packing up StallLine for the week, says the engineer's version: 'Every table I ship is two lists and a rule. The lists are cheap; the RULE is the product — and this module has been teaching the reading of rules since its first tile.'",
      para3: "Three lessons close the module. Lesson 1 names the relationship: two lists that move together, the relationship table (two rows, one tie), the rule sentence (coins = 3 × stops), and the reading of a rule from a table's own evidence. Lesson 2 chooses between the relationship families — additive ties (add the same amount each step) and multiplicative ties (multiply by the same amount each step) — with the two tests run in the checkpoint's honest order, and meets the relationship's honest boundary: the van's wall, standing between crates and the kilograms they pretend to multiply forever. Lesson 3 mounts the deck's last card (Card 7, the rule reader), recites the whole deck in one breath — the module's diploma — completes the problem book's rules line, and walks the bridge the whole course has been building: the rule said out loud becomes a REASON — 'if the pattern holds, then the tenth row is 40' — and Module 4, Logical and Structured Problem Solving, is standing at the other end, holding the if-then.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the module's close — relationship, rule sentence, and the rule reader — because two lists that move together are the market's most reusable knowledge, and the sentence that names the tie is what the whole deck was built to earn.",
    workedIntro: "The worked examples run the week's closing books: Rosa's pay relationship read from its table, priced at every seat and tested at the edge; the stock order — crates against rolls, with the whole-crate constraint guarding the home road's answer; and the van's kilogram relationship walked to its wall, where the rule that never refuses meets the world that always does — the module's oldest lesson, wearing its final uniform.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a relationship is: a rule that ties two lists that move together — stops and coins, crates and rolls.",
    "Read and write a relationship table: two rows, seats on top... positions in the middle, the two lists' terms above and below.",
    "Say a rule sentence out loud: 'coins = 3 × stops' — the tie named, in one line, with the verb shown.",
    "Read a rule from a table's own evidence: what the second list does each time the first list steps once.",
    "Tell an additive tie from a multiplicative tie, with the checkpoint's two tests run across the two lists.",
    "Price any pair with the rule sentence: ten crates hold 24 × 10 = 240 rolls, said from the rule.",
    "Read the table both ways, out and home: 'nine packs for 54 bottles' (54 ÷ 6 = 9), and back again (6 × 9 = 54).",
    "Name the relationship's boundary: the rule prices every PAIR, and the world's walls — the van's 300 kilograms — price which pairs EXIST.",
    "Say the whole deck in one breath — the module's diploma: question, step finder, position table, constant-step test, ratio test, neighbour walk, rule reader.",
    "Complete the problem book's rules line: constraints, step rules, position rules, and now relationship rules — labelled, tested, load-bearing.",
    "Walk the bridge: 'if the pattern holds, then...' — the rule becoming a reason, and Module 4 holding the if-then at the other end.",
  ],

  familiar: {
    paras: [
      "Saturday evening, shutters half down, and Amara closes the week's books with Ben. The delivery page has two rows where every page this module had one: STOPS: 1, 2, 3, 4, 5 — COINS: 3, 6, 9, 12, 15. Rosa's week, both lists at once. And the questions the page has been asked, all week, were never about either list alone: 'What did stop four bank?' — the coins row, seat four: 12 coins. 'Rosa banked 15 coins — how many stops?' — the stops row, the home road: 15 ÷ 3 = 5. 'What would a twelve-stop week bank?' — neither row: a pair no strip contains, priced by the tie between them: 3 × 12 = 36. The tie is the page's whole value, and tonight the tie gets its name.",
      "The market's pages are all two-row pages, seen honestly. CRATES: 1, 2, 3 — ROLLS: 24, 48, 72: the tie is rolls = 24 × crates, and the order form prices from it all week. HOURS: 1, 2, 3 — STOCK LEFT: 120, 96, 72: the tie is a drain — stock = 120 − 24 × hours... said in market words: 'the stock starts at 120 and loses 24 an hour' — a drain with a start, the week's downhill member wearing a two-row table. And the VAN's page: CRATES: 1, 2, 3 — KILOGRAMS: 8, 16, 24: the tie is kg = 8 × crates, and its honest boundary is the oldest wall in the book — 37 × 8 = 296 rides, 38 × 8 = 304 refuses — the tie prices every pair, and the world prices which pairs exist.",
      "Ben writes the module's last first entry before the shutters close: 'ROSA'S PAY — stops to coins: coins = 3 × stops; tested: 5 stops → 15 (3 × 5 = 15 ✓), 12 stops → 36 (3 × 12 = 36 ✓); the tie is constant at every seat tested.' One sentence, two lists, one verb — and the entry is the module's whole arc in one line: the pattern question found what moves together, the step finder found the tie's size, the position table seated it, the family tests certified it, and the rule reader — tonight's card — says it. Amara reads it over his shoulder and says what the market has been saying all week: 'That line is worth more than the ledger. The ledger says what happened; the rule says what WILL.'",
    ],
    transition: "We begin with the tie itself: two lists that move together, and the table that holds them.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The relationship: two lists that move together",
      paras: [
        "This lesson names the module's last object. The relationship (two moving lists, one tie), the relationship table (two rows, seats in the middle), and the rule sentence that says the tie out loud — read from the table's own evidence, never from its wish.",
      ],
      concepts: [
        {
          term: "Relationship — a rule tying two moving lists",
          what: "A RELATIONSHIP is a rule that ties two quantities that move together: stops and coins (every stop adds 3 coins), crates and rolls (every crate holds 24), hours and stock (every hour drains 24). Two lists, one tie: the lists are the WHAT (the two rows), the tie is the WHY (the rule), and the whole page is worth exactly what the tie is worth — because the lists only record what happened, while the tie prices what WILL. The definition is the pattern question, asked across two rows: what stays the same (the tie, at every seat), and what changes (both lists, moving together)?",
          why: "Because the market's questions are almost never about one list: 'how many crates for 240 rolls?', 'what does the twelfth stop pay?', 'when does the stock run out?' — each is a two-list question, and a solver who owns only strips owns only half of every question. The relationship is also the module's compounding: every card in the deck earns its keep here — the pattern question reads the movement, the step finder sizes the tie, the position table seats both rows, the family tests certify the tie's kind — and the rule reader (Lesson 3) says the result in one sentence the market can spend.",
          where: "Every two-row page the market keeps: stops and coins, crates and rolls, hours and stock, prices and totals, vans and kilograms.",
          connects: "The relationship table (next concept — the two lists' shared home); the rule sentence (the tie, said); Chapter 3's position tables (grown their second row).",
          how: "Read Rosa's tie from its table, in the pattern question's words: STOPS 1, 2, 3, 4, 5; COINS 3, 6, 9, 12, 15 — what stays the same? Every stop banks 3 coins, at every seat. What changes? Both lists, together: stops step 1, coins step 3. The tie: coins = 3 × stops — and every future pair the round can ask is priced by it.",
        },
        {
          term: "The relationship table — two rows, seats in the middle",
          what: "THE RELATIONSHIP TABLE seats both lists at one row of seats: POSITIONS across the top, the first list's terms in a middle row, the second list's terms underneath — STOPS: 1, 2, 3, 4, 5 over COINS: 3, 6, 9, 12, 15, with the seats numbered above both. Its virtue is the side-by-side: at seat four, the stops row reads 4 and the coins row reads 12, and the PAIR (4 stops, 12 coins) is the table's real entry — neither row alone, always the two together. The table is Card 3's position table with its second row earned: positions in the middle now, because both lists answer to the same seats.",
          why: "Because a tie cannot be read from rows kept apart. The stops column on one page and the coins column on another show two lists; the same two columns over one row of seats show a PAIRING — and the pairing is where the rule lives. The table also keeps the module's oldest honesty in its newest home: a pair read at seat four is a fact about seat four, and the tie read from five seats is a claim about every seat — the claim must survive its tests (Lesson 2) before it prices pairs beyond the page, exactly as every rule since the pattern question has had to.",
          where: "Every two-list page worth keeping; the market's ledgers; the front of every Card 7 entry.",
          connects: "Card 3 (the position table, grown its second row); the rule sentence (the table's reading, said); Chapter 2's making-tables strategy (Module 2's tool, arriving exactly where it was always headed).",
          how: "Build Rosa's table honestly, in order: seats 1 to 5 across the top; stops 1, 2, 3, 4, 5 in the middle row (the first list, one stop per seat); coins 3, 6, 9, 12, 15 underneath. Then read three pairs aloud — 'seat four: 4 stops, 12 coins' — and the pairing is the table's whole point: every seat carries TWO numbers and one tie.",
        },
        {
          term: "The rule sentence — the tie, said out loud",
          what: "THE RULE SENTENCE names the tie in one line with its verb shown: 'coins = 3 × stops'; 'rolls = 24 × crates'; 'kg = 8 × crates'; and the drain's two-part form: 'stock = 120 − 24 × hours' — said in market words, 'start at 120, lose 24 an hour'. The sentence has three working parts: the two lists' names (coins, stops), the tie's size (3), and the tie's verb (multiply — or add, or drain). Written once and tested once, the sentence prices every pair either list can ask: 'twelve stops' walks into the sentence and 36 coins walk out — 3 × 12 = 36 — with no strip, no climb, and no new table.",
          why: "Because a tie kept as a table is a tie kept in a drawer: it answers the pairs the table happens to hold, and the market's questions arrive for pairs it does not. The sentence is the tie's travelling form — pocket-sized, sayable, checkable — and it is the module's fullest compression: Chapter 2 carried a list in two numbers; the rule sentence carries TWO lists in one line. The sentence also carries the market's honesty in its smallest possible unit: '= 3 ×' is a claim, the claim was tested at five seats, and the sentence's entry records the tests — 'tested: 5 stops → 15, 12 stops → 36' — because a sentence that cannot show its tests is a wish with an equals sign.",
          where: "The rules line's relationship wing; the front of every Card 7; every order form, price list and forecast the market actually trusts.",
          connects: "Chapter 2's start-and-step (the sentence's ancestor, one list long); the rules line (the sentence's home); the if-then bridge (Lesson 3 — the sentence grown into a reason).",
          how: "Say three of the market's sentences, each with a test: 'coins = 3 × stops — tested: four stops bank 3 × 4 = 12 ✓'. 'rolls = 24 × crates — tested: five crates hold 24 × 5 = 120 ✓'. 'kg = 8 × crates — tested: ten crates read 10 × 8 = 80 kg ✓'. Three sentences, three tests, three futures priced — the market's week answered in advance.",
        },
        {
          term: "Reading the rule from the table — the evidence, never the wish",
          what: "READING A RULE is the discipline of taking the tie from the table's own evidence: run the first list one step (stops 1 → 2) and watch what the second list does (coins 3 → 6: it added 3); step again (stops 2 → 3, coins 6 → 9: added 3 again); and the tie is what the second list DOES per step of the first — coins add 3 per stop, said as 'coins = 3 × stops'. The evidence rule is the module's oldest: the tie must hold at EVERY readable step, and the reading stops where the evidence stops — a table with seats one to five is a tie tested at five seats, and pairs past five are priced by the sentence's promise, honestly labelled 'tested to five'.",
          why: "Because the market's expensive mistakes are wishes wearing rules' clothes: 'the takings rise with the hours' is a wish (the weather and the crowd both hold votes); 'coins = 3 × stops' is a rule (the pay structure is the reason, and the reason is inside the tie). The discipline is Chapter 1's trend-versus-pattern sorter, run on two lists at once: ask for the tie's REASON — is it inside the structure (a price, a pay rate, a packing line) or outside it (weather, mood, luck)? — and the rules line carries only the inside ones, labelled with their tests, forever.",
          where: "Every two-row page the market hands you; every dashboard; every claim of the form 'this rises with that'.",
          connects: "The honest test (Chapter 1 — now run on ties); the trend-versus-pattern sorter (the same law, two-list costume); the relationship chooser (Lesson 2 — the tie's kind, read from evidence).",
          how: "Read the stock page's tie from its evidence, honestly: HOURS 1, 2, 3; STOCK 120, 96, 72 — step the hours (1 → 2) and watch the stock: 120 → 96, a fall of 24; step again (2 → 3): 96 → 72, a fall of 24 again — the tie is 'lose 24 an hour, from a start of 120', and its reason is inside the structure (the stall sells 24 an hour, by its own pricing and its own crowd history). The wish version ('the stock falls because the day is long') never even forms; the evidence did the reading.",
        },
      ],
      figure: {
        file: "ps_m3_ch7_fig1_table.png",
        caption: "Figure 3.19 — The relationship and its table: Rosa's week seated — POSITIONS 1, 2, 3, 4, 5 across the top, STOPS 1, 2, 3, 4, 5 in the middle row, COINS 3, 6, 9, 12, 15 underneath — with the pairing arrows drawn at seat four (4 stops, 12 coins: one seat, two numbers, one tie); the rule sentence panel — coins = 3 × stops, with its tests stamped (5 stops → 3 × 5 = 15 ✓, 12 stops → 3 × 12 = 36 ✓); and the evidence panel — the step-reader at work: stops 1 → 2 with coins 3 → 6, stops 2 → 3 with coins 6 → 9, the tie read as 'coins add 3 per stop', and the reason named inside the structure: the pay rate.",
        reading: [
          "Reading the picture: the left panel is the two-row table with the seat numbers above both rows — every seat carries a PAIR, and the pairing arrows at seat four are drawn where the eye tends to read one row at a time.",
          "Read the middle panel as the sentence: the tie in one line with its verb shown, and its tests stamped beneath — because a sentence that cannot show its tests is a wish with an equals sign.",
          "Use the right panel as the reader: three step-arrows (hour to hour, stop to stop), the second list's move printed under each, and the reason named at the bottom — inside the structure (a pay rate), never outside it (the weather) — which is the trend-vers-pattern sorter, run on two lists, and the module's oldest honesty in its newest home.",
        ],
      },
      exercise: {
        title: "Exercise — Seat, say, read",
        task: "Part one: build the relationship table for the crates page — CRATES 1, 2, 3, 4, 5; ROLLS 24, 48, 72, 96, 120 — and read the pairs at seats two and five aloud. Part two: say the rule sentence with one test, and use it to price the pair the table does not hold: ten crates. Part three: read the tie from this table's evidence, step by step — HOURS 1, 2, 3; STOCK 90, 72, 54 — and say whether its reason can live inside the structure.",
        hint: "Part one: seats across the top, crates in the middle, rolls underneath — and every pair is two numbers. Part two: rolls = 24 × crates; the test holds at any seat you can check; ten crates is 24 × 10 = 240. Part three: step the hours and watch the stock: 90 → 72 is a fall of 18, 72 → 54 is a fall of 18 — the tie is 'lose 18 an hour from a start of 90' — and the reason (a selling rate) can live inside the structure if the rate is the stall's own.",
        solution: [
          "The crates table: POSITIONS 1-5; CRATES 1, 2, 3, 4, 5; ROLLS 24, 48, 72, 96, 120. The pairs read aloud: seat two — 2 crates, 48 rolls; seat five — 5 crates, 120 rolls. Two numbers per seat, one tie per table, and the pairing (not either row) is what the market asks about.",
          "The sentence: 'rolls = 24 × crates — tested: five crates hold 24 × 5 = 120 ✓'. Ten crates, priced by the sentence: 24 × 10 = 240 rolls — no strip, no climb, no new table: the pair walked into the sentence and 240 walked out.",
          "The stock tie, read from evidence: hours 1 → 2 with stock 90 → 72 (a fall of 18); hours 2 → 3 with stock 72 → 54 (a fall of 18) — the tie is 'start at 90, lose 18 an hour', or said as a sentence: 'stock = 90 − 18 × hours'. Its reason CAN live inside the structure — a steady selling rate is the stall's own pricing and its own crowd — so the tie is a rules-line candidate; and the honest boundary rides with it: the tie prices pairs down to zero (90 − 5 × 18 = 0: the fifth hour empties the shelf), and no further, because the world refuses the sixth.",
        ],
      },
    },
  ],

};
