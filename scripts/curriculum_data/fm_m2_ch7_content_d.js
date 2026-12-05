// Course 2 (fm) — Module 2 Chapter 7 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the law's reason, the walked lanes and the working formulas. The first is the collision and the building of levels, with the brackets as stage directions. The second is the partner traps defused, the staircase, the nested package unwrapped, and the trap collection card. The third is the module's chains compressed into one-line expressions, the two-way translation, and the machine's lanes.",
    figures: [
      { number: "Figure 2.19", ref: "Lesson 1", note: "The collision 3 + 4 × 2 (14 left-to-right, 11 by the law — every calculator says 11); the four levels as a building (each built from the one below, binding tighter — 'the binding follows the building'); brackets as stage directions." },
      { number: "Figure 2.20", ref: "Lesson 2", note: "The partner traps defused (20 − 6 + 4 = 18; 12 ÷ 3 × 2 = 8); the staircase 20 + 3 × (12 − 4) ÷ 2 = 32 as complete lines; the nested 2 × ((8 − 3) × 4 + 1) = 42 unwrapped; the four-trap collection card." },
      { number: "Figure 2.21", ref: "Lesson 3", note: "The chains compressed (144 × 0.85 − 96 = 26.40); the two-way translation ('off, then double' → (P − 20) × 2 vs 'double, then off' → 2P − 20); the machine's card — the calculator's 11, the sheet's bracketed story, 'the machine computes lines, not meanings.'" },
    ],
    tables: [
      "One table supports this chapter: the expression record in Guided practice (the story / the expression / the staircase's landings / the estimate) — every expression walked, guarded and translated, the chapter's whole craft on one page.",
    ],
  },

  practical: [
    "One receipt as an expression: write a real bill's total as one BODMAS line (lines as packages, joined or taxed) and compute it against the printed total. The one-line form of a page you trust.",
    "The trap exchange, weekly: write two traps (a partner pair and a missing-bracket story), compute each the wrong way and the right way, and trade with a colleague or friend. The traps you can BUILD are the traps you can spot.",
    "The two-way drill on one payslip or bill: find its formula (symbols), read it back into story steps (aloud), then re-write the story as your own expression — and check both forms agree. Translation trained on the world's own paperwork.",
    "The machine check, once for real: key 3 + 4 × 2 and (3 + 4) × 2 into any calculator; write one spreadsheet cell for a real total. Three devices, one set of lanes — and the professional's habits said as you go.",
    "Estimate every expression before you evaluate it, for one full week — the written estimate, the staircase, the spoken compare. The three beats, running at expression scale.",
  ],

  mistakes: [
    { mistake: "Reading left to right across levels: 3 + 4 × 2 answered 14.", why: "Reading direction is the working rule WITHIN a lane, and the beginner promotes it to the whole expression — computing (3 + 4) × 2 and landing 14 with honest arithmetic. The levels exist precisely to overrule the reading direction: × binds tighter than +, whatever the order on the page.", fix: "The lane-scan before any digit: 'brackets? orders? the × ÷ lane? the + − lane?' — then compute in LANE order, reading direction only within a lane. One glance, said aloud, and the 11 arrives; the habit costs two seconds and holds for every expression ever met." },
    { mistake: "'Multiplication before division': 12 ÷ 3 × 2 answered 2.", why: "The mnemonic's 'DM' is read as a ranking (D then M), or '× is strongest' overextends from the true rule — but ÷ and × are EQUALS on one lane, and ranking them reorders the expression. The wrong answer (2) is confident and plausible-looking.", fix: "The exact wording, recited: 'DIVIDE and MULTIPLY — equal, left to right.' Then: 12 ÷ 3 = 4, 4 × 2 = 8. The same fix covers the addition twin ('ADD and SUBTRACT — equal, left to right': 20 − 6 + 4 = 18, not 10). The mnemonic's letters are partners, not a queue." },
    { mistake: "The bracket-power swap: (3 + 2)² × 4 answered 19 (or 3 + 2² × 4 answered 100).", why: "The two expressions are read as one another — the bracket's presence or absence skipped in the scan, so the power either overreaches (squaring the 2 only, per the law) or underreaches (squaring the sum, per the bracket). 81 rides on the package's presence.", fix: "The scan names the bracket FIRST — 'is there a package?' — before the orders lane: (3 + 2)² × 4: bracket: 5; power: 25; × 4 = 100. Without: 3 + 2² × 4: power: 4; × lane: 16; + 3 = 19. The bracket outranks the power, always — and the scan sees it first, always." },
    { mistake: "The unbracketed 'then': the story's sequence written without its package — 3.50 + 2.25 + 1.25 × 6 for 'sum, then times.'", why: "The story's 'then' lives in the writer's head as an order, but the line without brackets has no memory of it: the law applies the × to the nearest term only, and the sum is never made. Module 1's clerk lost 28.75 to exactly this; every spreadsheet's silent wrongness-for-the-story is the same slip at scale.", fix: "Bracket at the STORY level, before any computing: every 'then' becomes a package — (3.50 + 2.25 + 1.25) × 6. Then read the formula back aloud ('the prices — package — times six') as the receipt. The two-second habit that makes the line mean the story." },
    { mistake: "The half-lane: 20 + 3 × 8 ÷ 2 worked as '20 + 24 = 44, ÷ 2 = 22.'", why: "The DM lane was left half-finished (the × done, the ÷ forgotten) and the AS lane started early — the levels interleaved instead of completed. Half-lanes are invisible in the head; only the page can show what was skipped.", fix: "The staircase, one lane per line: 20 + 3 × 8 ÷ 2 → the DM lane WHOLE: 3 × 8 = 24 and 24 ÷ 2 = 12 → rewrite: 20 + 12 → the AS lane: 32. On paper, the unfinished ÷ stares out of the line; in the head, it vanishes. Expressions of more than one lane are page-work." },
    { mistake: "Trusting the machine's meaning: 'the calculator said 13.25, so that's the bill.'", why: "The machine resolves the LINE by the law with total confidence and zero access to the story — 3.50 + 2.25 + 1.25 × 6 IS 13.25, correctly, for the line as keyed. The error was made before the keypad: the story's 'then' never became a bracket, and no machine can notice that.", fix: "The professional's three habits, run as one: bracket at the story level (the decision is made before any device); key or write the line as bracketed; estimate the answer first ('about 42') and compare — the machine computes lines, not meanings, and the estimate is the guard that catches the gap between them." },
  ],

  guided: [
    {
      title: "Activity 1 — The lane-scan, spoken on five lines (10 minutes)",
      text: "Take five expressions (from this chapter's exercises or your own making) and scan each aloud BEFORE computing: name the brackets, the orders, the DM lane, the AS lane — then walk the staircase, one lane per line. The activity is done when all five staircases show complete lines and the scan was spoken on every one.",
      tableNote: "Table 1 — My lane-scans and staircases",
      headers: ["The expression", "The scan (spoken)", "The staircase's landings", "The value"],
      widths: [26, 28, 30, 16],
      rows: [
        ["(example: 20 + 3 × (12 − 4) ÷ 2)", "B: one package; DM: × and ÷; AS: +", "8 → 24 → 12 → 32", "32"],
        ["(my expression 1)", "( )", "( )", "( )"],
        ["(my expression 2)", "( )", "( )", "( )"],
        ["(my expression 3)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished table as the chapter's discipline in rows: the scan naming the lanes, the staircase walking them, the value standing at the end. When a landing disagrees with the estimate, the table says which line to re-walk.",
    },
    {
      title: "Activity 2 — The trap exchange (10 minutes)",
      text: "Build two traps: one partner trap (an AS or DM lane where the wrong route tempts) and one missing-bracket trap (a two-step story with its 'then' unbracketed). For each, write the wrong route, the right road, and the defusing sentence. Trade with a partner: can they spot which is which? The traps you can build are the traps you can spot.",
    },
    {
      title: "Activity 3 — The expression record (15 minutes, the chapter's artifact)",
      text: "Take three real computations from your week (a bill, a budget line, a plan) and run each through the full craft: the story stated, the 'then's bracketed into an expression, the staircase walked (one lane per line), the estimate written and compared, and the formula read back into story steps. The record closes with the expression whose one-line form most changed how you saw the computation.",
      tableNote: "Table 2 — My expression record",
      headers: ["The story (one line)", "The expression", "The estimate", "The value (by staircase)"],
      widths: [34, 26, 16, 24],
      rows: [
        ["(example: 144 at 0.85, less costs 96)", "144 × 0.85 − 96", "≈ 27", "26.40"],
        ["(my story 1)", "( )", "( )", "( )"],
        ["(my story 2)", "( )", "( )", "( )"],
        ["(my story 3)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished record: three stories, three expressions, three staircases — the module's chains in their final form, and the notation habit the next module's percentages and ratios will assume. Chapter 8 closes the module with the craft's speed: estimation and the mental arithmetic that makes every one of these lines a glance.",
    },
  ],

};
