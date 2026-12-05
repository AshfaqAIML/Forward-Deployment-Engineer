// Course 2 (fm) — Module 1 Chapter 3 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the law, the staircase and the shapes. The first is BIDMAS as lanes with the collision resolved. The second is the level-rewriting staircase with the partner-rule traps defused. The third is the three real formula shapes — the party bill, the wage day, the recipe chain.",
    figures: [
      { number: "Figure 3.1", ref: "Lesson 1", note: "BIDMAS as four lanes (Brackets above Indices above the DM partners above the AS partners, both partner lanes left-to-right); the collision 6 + 4 × 2 resolved (14, not 20); the till line rescued by brackets (42.00 vs 13.25)." },
      { number: "Figure 3.2", ref: "Lesson 2", note: "The staircase: 20 + 3 × (12 − 4) ÷ 2 rewritten level by level (8 → 24 → 12 → 32); the partner traps 12 ÷ 3 × 2 = 8 and 20 − 6 + 4 = 18 with their wrong routes crossed out; the nested package 2 × (5 × 4 + 1) opened innermost." },
      { number: "Figure 3.3", ref: "Lesson 3", note: "The three formula shapes: the party bill (package × party) with its broken twin; the wage day (two packages joined, plus bonus); the recipe chain as a four-step named staircase with the estimate standing guard." },
    ],
    tables: [
      "One table supports this chapter: the staircase trace in Guided practice (the line / the lane resolved / the rewrite) — the level-rewriting discipline on paper, one complete line per row, the ancestor of every formula evaluation the course will ask for.",
    ],
  },

  practical: [
    "Take one real receipt and write its total as a formula: each line as (price × qty), the lines joined by +, any discount and tax as their own packages. Compute it back to the printed total — the receipt is a BIDMAS document that already agrees with you.",
    "The 'then' hunt: listen for 'first... then...' in three real instructions this week (a recipe, a route, a payment plan) and write each as a bracketed formula. Spoken sequences are the raw material of formulas.",
    "The trap drill, five minutes, three times this week: write the four trap pairs (a − b + c; a ÷ b × c; and the same wearing prices) and compute each both ways — wrong route crossed out, partner route bold. The hand learns the difference the eye forgives.",
    "Bracket-insert on one story of your own making (a party bill, a wage day, a scaled recipe), compute it as a staircase, and have someone read your formula back into the story. The round trip — story to symbols to story — is the chapter's whole skill.",
    "Meet one formula from the world (a bank's interest line, a bill's tax line, a recipe's scaling note) and read it aloud as a story, naming its brackets' steps. Formulas you can read stop being decoration.",
  ],

  mistakes: [
    { mistake: "Working strictly left to right regardless of lanes: 6 + 4 × 2 = 20.", why: "Reading direction feels like it should be working direction — and for the partner lanes it IS. But the lanes have priority: the × lane sits above the + lane, so 4 × 2 resolves first. The left-to-right habit, applied to every level, silently rewrites the expression.", fix: "Scan for lanes BEFORE computing: find the brackets (open them), find × and ÷ (resolve them, left to right), THEN read the + and − lane. The reading order applies WITHIN a level, never across levels — say 'lanes first, then reading direction inside a lane.'" },
    { mistake: "'Multiplication before division': 12 ÷ 3 × 2 = 2.", why: "The mnemonic's 'DM' is read as a ranking (D then M) or the habit '× is strongest' overextends — but ÷ and × are EQUAL partners on one lane. Ranking them reorders the lane and changes the answer (2 instead of 8).", fix: "Recite the law's exact wording: 'Divide and Multiply — equal, left to right.' Then compute the lane in reading order: 12 ÷ 3 = 4, 4 × 2 = 8. The same fix covers the addition twin: 'Add and Subtract — equal, left to right' (20 − 6 + 4 = 18, not 10)." },
    { mistake: "Dropping the story's bracket: 'add the three prices, then times six' written as 3.50 + 2.25 + 1.25 × 6.", why: "The story's 'then' lives in the head as a sequence, but the line written without brackets has no memory of it — the law applies the × to the nearest term only (1.25 × 6), and the other prices go unrepeated. The till undercharges by exactly the gap (28.75 on the party of six).", fix: "The bracket-inserting habit: the story's every 'then' becomes a bracket BEFORE any computing — (3.50 + 2.25 + 1.25) × 6. Two seconds of packaging, verified by reading the formula back into the story ('the prices — package — times six')." },
    { mistake: "Resolving a bracket from the outside in: 2 × ((8 − 3) × 4 + 1) computed as (2 × 8 − 3) × 4 + 1.", why: "The outer bracket tempts the eye first (it opens earliest in reading), but the inner package is the one with no brackets inside it — the only package that CAN be computed. Starting outside requires computing an expression that still contains an unresolved bracket — which is exactly what the scrambling mistake quietly pretends to do.", fix: "One rule, spoken: 'deepest package first.' Find the innermost ( ) — compute it completely — rewrite — repeat. The nesting unravels layer by layer, and each rewrite is checkable on its own line." },
    { mistake: "Doing half a level and moving on: 20 + 3 × 8 ÷ 2 computed as 20 + 24 = 44, ÷ 2 = 22.", why: "The DM lane was left half-finished (the × done, the ÷ forgotten), and the + started while the lane was still open. Half-levels are invisible in the head — the paper cannot show what was skipped if nothing was written.", fix: "The staircase discipline: one lane per line, the WHOLE lane, the line fully rewritten. On paper, '20 + 3 × 8 ÷ 2' becomes '20 + 24 ÷ 2' (not '44') — the unfinished ÷ is staring at you, and the next line finishes it: 20 + 12 = 32." },
    { mistake: "Trusting the calculator to fix ambiguity: 'I'll just key it in the order I thought it.'", why: "The calculator follows BIDMAS perfectly — it does not read your mind's 'then'. Keying 3.50 + 2.25 + 1.25 × 6 into it produces 13.25 with total confidence: the machine resolved the ambiguity exactly as the law says, which is not what the story meant. The machine is honest about the LINE, blind to the STORY.", fix: "Bracket at the STORY level, then key: ( 3.50 + 2.25 + 1.25 ) × 6 — most calculators have bracket keys precisely because stories have 'then's. The rule: the bracket decision is made in the story, before any machine is touched — machines compute lines, not meanings." },
  ],

  guided: [
    {
      title: "Activity 1 — The lane scan, spoken (10 minutes)",
      text: "Take five expressions (write them, or take them from this chapter's exercises) and — before computing anything — scan each aloud: name its brackets, name its DM lane, name its AS lane. Then compute each as a staircase. The activity is done when all five staircases show complete lines, one lane per row.",
      tableNote: "Table 1 — My lane scans",
      headers: ["The expression", "Brackets? (open first)", "DM lane (left to right)", "AS lane (left to right)", "The value"],
      widths: [26, 22, 22, 22, 8],
      rows: [
        ["(example: 20 + 3 × (12 − 4) ÷ 2)", "(12 − 4) = 8", "3 × 8 = 24; 24 ÷ 2 = 12", "20 + 12 = 32", "32"],
        ["(my expression 1)", "( )", "( )", "( )", "( )"],
        ["(my expression 2)", "( )", "( )", "( )", "( )"],
        ["(my expression 3)", "( )", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished table as the procedure made visible: every expression walked the same three columns — package, partners, partners — and every value stands on three complete lines. When Chapter 6's formulas arrive wearing decimals, this table is how they will be walked too.",
    },
    {
      title: "Activity 2 — The trap exchange (10 minutes)",
      text: "Write three trap expressions (at least one ÷ × pair and one − + pair), compute each the WRONG way and the RIGHT way, and cross out the wrong route with a sentence naming the broken rule. Trade with a partner: can they spot which route is which? The best traps look innocent and teach the rule twice.",
    },
    {
      title: "Activity 3 — The formula from my own story (15 minutes, the chapter's artifact)",
      text: "Write one real story from your own week with at least two 'then' steps (a bill with sections, a scaled recipe, a plan with a discount). Bracket its 'then's into a formula, compute the formula as a staircase, estimate first, and finish by reading the formula back into the story aloud — the round trip.",
      tableNote: "Table 2 — My story, its formula, its staircase",
      headers: ["The story's step", "The formula's piece", "The staircase line", "The lane"],
      widths: [30, 26, 28, 16],
      rows: [
        ["(example: the party bill)", "(3.50 + 2.25 + 1.25) × 6", "7.00 × 6 = 42.00", "B then DM"],
        ["(my step 1)", "( )", "( )", "( )"],
        ["(my step 2)", "( )", "( )", "( )"],
        ["(my step 3, if any)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished table: it is the chapter's capstone on paper — a story you owned, translated once into symbols, computed once by the law, and read back once into words. Every formula in Chapters 6 and 7 will be built and checked exactly this way.",
    },
  ],

};
