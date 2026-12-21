// Course 5 (ps) — Module 6 Chapter 3 content, part B: Lesson 2 + terminology.
// Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The assumption: the number frozen on purpose",
      paras: [
        "This lesson does the freezing. What an assumption is and why no model computes without them; the craft of choosing what to freeze; the stamp that keeps a frozen number honest — name, value, source, expiry; and the inherited stamps every model borrows from its ancestors without noticing.",
      ],
      concepts: [
        {
          term: "The assumption — a number frozen so the model can run",
          what: "An ASSUMPTION is a number the model freezes on purpose: weather holds; prices stay flat; no rival stall takes the fair's crowd; crates stay 24 rolls. Freezing does not mean believing forever — it means HOLDING A NUMBER STILL long enough for the machine to compute, while writing down that the hold is deliberate and dated. The festival model's assumptions freeze the weather (festival Saturday, no rain), the prices (roll 1, bun 2, juice 3 — the card unchanged), the competition (no rival stall), and the crate (Osei's inherited 24).",
          why: "Because a model that freezes nothing dissolves: ask it 'how many rolls?' and it answers 'depends on the weather, the prices, the rivals, the crate line...' — true, useless, and never an answer. Every computation in history has stood on frozen numbers; the crime is not the freezing but the SILENT freezing — assumptions smuggled in without names, discovered only when they break. The stamp makes the freezing loud.",
          where: "Every forecast's small print: 'rates held constant', 'no material changes in regulation', 'headcount as of today' — the small print is where the stamps live.",
          connects: "The stamp (this lesson — the assumption's official form); the expiry (Lesson 3 — what keeps the freeze honest); the trap deck's wish trap (Module 5 Chapter 3 — a frozen number confused with a wish is a trap with better manners).",
          how: "Freeze the festival four, out loud: WEATHER HOLDS — festival Saturday, dry (frozen; expiry: the festival-eve forecast). PRICES FLAT — roll 1, bun 2, juice 3 (frozen; expiry: the flour bill). NO RIVAL STALL — the fair's list shows none (frozen; expiry: the poster list's next printing). CRATES STAY 24 — Osei's stamp (inherited; expiry: the line change). Four freezes, four names, four expiries — and the machine may run.",
        },
        {
          term: "Freezing on purpose — the craft of choosing what holds",
          what: "WHAT to freeze is a craft with two rules. RULE ONE: freeze what the question does not turn on. The bake question turns on the streets, so the STREETS STAY VARIABLE — everything the answer merely leans on is a candidate for freezing: weather, prices, rivals, the crate. RULE TWO: freeze at the number the evidence best supports, not the number you wish for. The weather stamp says 'dry Saturday' because the season's odds say so — not because a wet festival would be inconvenient; the wish is a trap the Module 5 deck already named.",
          why: "Because the two rules are the difference between a model and a mood: freeze the thing the question turns on, and you have answered the question before asking it; freeze at the wished number, and you have built a hope with a crank on it. A model's assumptions are its quiet load-bearing walls — they are chosen, load-checked, and labelled, never wished into place.",
          where: "Every experiment holds variables still to measure one; every budget holds headcount still to price a project; the bakery holds prices still to plan a Saturday.",
          connects: "The variable (Lesson 1 — the thing the question turns on stays free); the wish trap (Module 5 Chapter 3 — round-number wish, the feels-right's forward-looking cousin); the sense stamp (Chapter 6 — where the world grades the freezes).",
          how: "Apply both rules to the festival page: the question turns on streets — streets stay a dial. Weather? The answer leans on it, the question does not turn on it — freeze at 'dry', the season's honest centre, with the forecast as expiry. Prices? Lean, not turn — freeze flat at the card. Rivals? Lean — freeze at 'none shown', expiry the poster list. The crate? Lean — inherit the stamp. One dial turns; four walls hold; the machine runs.",
        },
        {
          term: "The stamp — name, value, source, expiry",
          what: "A frozen number earns its place by becoming a STAMP with four parts: NAME — what is frozen ('weather holds'); VALUE — the frozen setting ('festival Saturday, dry'); SOURCE — who says so ('the season's record: eight of the last ten festival Saturdays were dry, dated'); EXPIRY — when the freeze gets re-checked ('the festival-eve forecast'). Mr. Osei's crate stamp has carried exactly these four parts since Module 2 — 24 ROLLS, the line's own count, re-cut when the line changes — and every stamp on the model page follows the elder's form.",
          why: "Because an unstamped assumption is unfindable: it sits in the arithmetic wearing nothing, and when it breaks, the post-mortem finds a wrong answer with no wrong number anywhere. The stamp makes the freeze SEARCHABLE — the page can be read in September, the broken stamp found by name, the re-freeze dated. Stamps are how a model remembers what it promised the world.",
          where: "The crate stamp and the tray rule (Module 2's stamps, inherited everywhere); rate cards, price lists, specification sheets — the working world runs on stamps.",
          connects: "The expiry (Lesson 3 — the stamp's fourth part and its conscience); the inherited stamp (this lesson — the ancestors' freezes, borrowed with credit); the stamp row (Lesson 3 — the model page's third element).",
          how: "Write the weather stamp in full: NAME — weather holds. VALUE — festival Saturday, dry. SOURCE — the season's record: eight of the last ten festival Saturdays were dry (the fair's own log, dated). EXPIRY — the festival-eve forecast; if rain is called, the stamp dies the night before, and the model re-runs with the streets pulled to their rain notch. Four parts, one stamp, and the weather has stopped being a shrug.",
        },
        {
          term: "Inherited stamps — the assumptions your model borrows",
          what: "Some of a model's stamps are INHERITED: frozen by someone else, borrowed with credit. The festival model inherits Osei's crate stamp (24 rolls, the line's own count, expiry at the line change) and the tray rule (12 buns, the tray line) and the van plate (300 kilograms, the manufacturer's line). The page lists inherited stamps with their ORIGINAL source — 'crate: 24 — Osei's stamp, inherited, holds until the line changes' — because a model is only as honest as its borrowings are visible.",
          why: "Because inherited stamps are where models hide their deepest debts: the crate stamp was cut two modules ago on a line that could change any season, and if it breaks, everything built on it shifts by whole crates at once. Listing the inheritance does not weaken the model — it distributes the trust honestly: Ben trusts Osei's line, Osei trusts the count, and September trusts the page that named the whole chain.",
          where: "Every library a program imports, every rate a spreadsheet references, every price a recipe assumes — inherited stamps all, running on other people's discipline.",
          connects: "The stamp's source part (this lesson — inherited sources are named with their origin); the boundary card (Chapter 7 — inherited stamps appear on it, because the model stops where its stamps do); the auditor's welcome (Chapter 1 — the page invites challenge to borrowings first, because they are the least examined).",
          how: "Audit the festival model's inheritance: CRATE — 24 rolls at 8 kilograms — Osei's stamp, inherited, expiry 'the line change' — if the line moves to 30-roll crates, the whole rule row re-cuts (168 ÷ 30 is not 7 crates; the model's answer changes shape). TRAY — 12 — inherited. VAN — 300 — inherited, expiry 'the van'. Three inheritances, three named sources, and the model knows exactly whose word it is taking.",
        },
      ],
      figure: {
        file: "ps_m6_ch3_fig2_stamp.png",
        caption: "Figure 6.8 — The assumption stamp, drawn as a rubber stamp with four windows. The stamp face reads WEATHER HOLDS, and the four windows hold its parts: NAME — 'weather holds'; VALUE — 'festival Saturday, dry'; SOURCE — 'the season's record: eight of the last ten festival Saturdays were dry — the fair's log, dated'; EXPIRY — 'the festival-eve forecast'. Around the stamp, three more wait in a row for their ink: PRICES FLAT (expiry: the flour bill), NO RIVAL STALL (expiry: the poster list's next printing), CRATES STAY 24 (inherited — Osei's stamp, expiry: the line change). At the bottom, Mr. Osei's rule in chalk: A STAMP WITHOUT AN EXPIRY IS A SOUVENIR.",
        reading: [
          "Reading the picture: the four windows are the whole discipline — a frozen number with a name but no source is a rumour; with a source but no expiry it is a souvenir; only all four together are a stamp.",
          "Compare the inherited crate stamp with the weather stamp: same four windows, different authorship — Osei cut one, the model cut the other, and the page credits both. Inherited stamps run on borrowed discipline, so they get listed with their elders' names.",
          "Read Mr. Osei's chalk line as the chapter's law: the expiry window is what separates a living assumption from a dead one still being used — and Lesson 3 builds the ritual that keeps the difference honest.",
        ],
      },
      exercise: {
        title: "Exercise — Cut four stamps for Rosa's page",
        task: "Rosa's corner-pitch model needs its assumptions stamped. The candidates: the tray rule (12 buns); bun price 2 coins, day-olds 1; 'the fair is busier this year'; 'the shuttle runs all day'. Part one: which of these are already stamps (inherited), and which must be cut fresh? Part two: cut the two fresh ones in full form — name, value, source, expiry. Part three: which candidate should NOT be frozen at all, and why?",
        hint: "Part one: the tray rule and the prices are inherited stamps — the tray line's and the price card's. Part two: the fresh freezes get honest sources: the fair's own poster ('a bigger fair', pinned) and the shuttle company's published timetable. Part three: one of these four is the thing Rosa's question turns on — and rule one says the question's dial never freezes.",
        solution: [
          "Inherited stamps: TRAY — 12 buns — the tray line's stamp, expiry 'the line change'; PRICES — bun 2 coins, day-old 1 — the price card's stamp, expiry 'the card'. Both borrowed with credit, both listed with their elders' names.",
          "The fresh cuts: FAIR IS BIGGER — value: about one tray of growth for the corner — source: the fair's own poster, pinned this week ('a bigger fair'), honestly thin — expiry: the poster list's next printing. SHUTTLE RUNS ALL DAY — value: pass-by traffic holds through the afternoon — source: the shuttle company's published timetable, dated — expiry: the first festival Saturday's counts. Note the second stamp's source is a PROMISE, not a record — the page says so by dating its expiry to the first real counts.",
          "The candidate that must not freeze: 'the fair is busier this year' as a GROWTH NUMBER is Rosa's dial — the pitch-and-shuttle setting from Lesson 1's exercise is what her question turns on. Freezing it would answer the question before asking it. The growth is allowed a fence while evidence is thin, but the dial stays a dial — rule one, written where the argument can find it.",
        ],
      },
    },
  ],

  terminology: [
    ["Variable", "An input the model lets move on purpose, inside a defended range, so it can answer 'what if' — the festival's s, the streets the posters reach."],
    ["Range", "The honest span a variable may move across, both ends defended from evidence — s from 0 (a rain day) to 6 (the print budget's ceiling)."],
    ["Dial", "The picture of a variable: notches of settings, one answer per notch — 0 → 144, 3 → 168, 6 → 192."],
    ["Given", "A number read from the world — the card's 144, the van's 300 — never chosen, always dated."],
    ["Assumption", "A number frozen on purpose so the model can compute at all — weather holds, prices flat, no rival stall, crates stay 24."],
    ["Freezing on purpose", "The craft of holding a number still: freeze what the question leans on, never what it turns on, and freeze at the evidence's number, not the wish's."],
    ["Stamp", "A frozen number's official form, four parts: name, value, source, expiry — the crate stamp's discipline, extended to every assumption."],
    ["Inherited stamp", "A stamp cut by someone else and borrowed with credit — Osei's crate 24, the tray's 12, the van's 300 — listed with its original source."],
    ["Expiry date", "The stamp's fourth part: when the freeze gets re-checked — the weather stamp expires at the festival-eve forecast, the price stamp at the flour bill."],
    ["Re-check ritual", "At each expiry: re-read the source, re-freeze or re-cut the value, write the new date — the ritual that keeps stamps alive."],
    ["Stamp row", "The model page's third element: the assumptions in stamp form, named, sourced, dated, re-checkable."],
    ["Honest freeze", "Freezing at the number the evidence supports, stated as a confession of craft — 'we assume' is the page saying what it chose to hold still, and why."],
    ["Silent extrapolation", "The failure the written range prevents: an unwritten model answers 'what if 10 streets?' fluently, from a notch that does not exist."],
    ["Refusal habit", "A model's right and duty beyond its range: 'beyond me — re-cut the variable with evidence' — written on the page before the question is asked."],
    ["Variable's shadow", "The corridor from Chapter 1, revealed: the floor and wall were never drawn by hand — they are the variable's own ends, in answer's clothing."],
    ["Souvenir", "Mr. Osei's word for a stamp without an expiry: a dead assumption still being used, because nothing on the page says it died."],
    ["Load-bearing assumption", "The quiet walls a model stands on — chosen, load-checked and labelled, never wished into place."],
  ],

};
