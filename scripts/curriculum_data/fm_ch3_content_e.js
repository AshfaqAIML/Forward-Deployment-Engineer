// Course 2 (fm) — Module 1 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the law, the lanes, the brackets — tested from reciting to working to writing your own. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Recite BIDMAS and say which two pairs are 'partners, left to right.'", hint: "Brackets, Indices, Divide/Multiply, Add/Subtract. The partners: ÷ and × share a level; + and − share a level — equals, worked left to right." },
      { q: "B2. Compute 5 + 3 × 4, and say which lane outranked which.", hint: "The × lane sits above the + lane: 3 × 4 = 12 first, then 5 + 12 = 17 — not 8 × 4 = 32." },
      { q: "B3. Compute (5 + 3) × 4 and say what the bracket did.", hint: "The bracket packages the addition: 5 + 3 = 8 first, then 8 × 4 = 32. Same digits, same operations, one bracket — a different answer." },
    ],
    intermediate: [
      { q: "I1. Compute both traps and explain each wrong route in one sentence: 18 ÷ 3 × 2 and 25 − 10 + 4.", hint: "18 ÷ 3 × 2: left to right — 6 × 2 = 12 (wrong: 18 ÷ 6 = 3). 25 − 10 + 4: left to right — 15 + 4 = 19 (wrong: 25 − 14 = 11)." },
      { q: "I2. Work 2 × ((8 − 3) × 4 + 1) as a staircase, one rewrite per line, deepest package first.", hint: "Inner: 8 − 3 = 5. Rewrite: 2 × (5 × 4 + 1). Package's DM: 20; package's AS: 21. Rewrite: 2 × 21 = 42." },
      { q: "I3. The story: 'take 20 off the price, then double it.' Write the formula for P = 150, compute it, and write the DIFFERENT formula for 'double it, then take 20 off' — with both answers.", hint: "Story 1: (P − 20) × 2 = (150 − 20) × 2 = 130 × 2 = 260. Story 2: 2P − 20 = 300 − 20 = 280. Same words reordered, 20 apart — the bracket places the 'then.'" },
    ],
    challenging: [
      { q: "C1. The party of 9 at 4.20, 2.80 and 1.40 per person, with a 5.00 group discount applied AFTER the multiplication. Write the formula, compute it as a staircase, and estimate first.", hint: "Formula: (4.20 + 2.80 + 1.40) × 9 − 5.00. Package: 8.40. × 9 = 75.60. − 5.00 = 70.60. Estimate: ≈ 8.5 × 9 − 5 ≈ 71." },
      { q: "C2. Build one expression that uses all four lanes (a bracket, a power such as 10², a × or ÷, and a + or −) and compute it as a staircase — then swap TWO lanes' order and show the answer changes.", hint: "Example: (3 + 2) × 10² ÷ 4 − 5. B: 5; I: 100; DM: 5 × 100 = 500, 500 ÷ 4 = 125; AS: 120. Swapped: 3 + 2 × 100 ÷ 4 − 5 = 3 + 50 − 5 = 48 — the bracket's removal changed 120 to 48." },
      { q: "C3. Essay: BIDMAS as a reading convention, not a mathematical truth. Explain why both readings of 6 + 4 × 2 are arithmetically correct, why the world had to agree anyway, where the convention lives (calculators, spreadsheets, code), and end with the chapter's sentence: 'the story tells you the brackets; the law tells you the rest.'", hint: "Both readings compute flawlessly — the EXPRESSION is ambiguous without a rule. The agreement mirrors how × is built from + (tighter binding). The convention lives in every machine that computes. The sentence: stories own the brackets, the law owns the lanes." },
    ],
  },

  revision: [
    "6 + 4 × 2 has two arithmetically correct readings (20 and 14); the agreed order makes 14 the world's answer — ambiguity is resolved by convention, not cleverness.",
    "BIDMAS: Brackets, Indices, Divide/Multiply, Add/Subtract — four levels, each resolved before the next.",
    "Brackets are the writer's packages: whatever is inside computes first, innermost first when nested — and every story 'then' becomes a bracket.",
    "The partner rule: ÷ and × are EQUALS on one lane; + and − are equals on another; each lane is worked LEFT TO RIGHT.",
    "The traps and their answers: 12 ÷ 3 × 2 = 8 (not 2); 20 − 6 + 4 = 18 (not 10); 18 ÷ 3 × 2 = 12 (not 3); 25 − 10 + 4 = 19 (not 11).",
    "Level rewriting (the staircase): resolve one lane completely, rewrite the whole expression, then the next lane — one complete line per row, every error findable in its line.",
    "Nested brackets open innermost first: 2 × ((8 − 3) × 4 + 1) = 2 × (5 × 4 + 1) = 2 × 21 = 42.",
    "The party-bill shape: (a + b + c) × n — the package of prices, repeated; without the bracket the multiplier grabs only the last term (42.00 becomes 13.25).",
    "The wage shape: (hours × rate) + (overtime hours × overtime rate) — packages joined; brackets document the story even when the law would manage without.",
    "The chain shape: share, scale, convert, price — (300 ÷ 4 × 7) ÷ 100 × 0.80 = 4.20 — each step's result feeding the next, the story's order.",
    "Bracket-inserting: two seconds per formula — find the 'then's, package the first step, place the second outside; read the formula back aloud to verify.",
    "Estimate, compute, compare — the three beats guard expressions too: estimate the size, compute the staircase, compare before trusting.",
    "The law lives in every machine: calculators, spreadsheet formulas and programming languages all resolve lanes in this order — writing for them means bracketing like them.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): every spreadsheet formula an FDE writes is a BIDMAS expression — SUM(A1:A9) * (1 + tax) fails or succeeds on its brackets, and the classic FDE bug is exactly the clerk's: the discount applied to one line instead of the section. The professional's habits from this chapter — bracket the story's 'then's, document packages even when the law would manage, estimate before computing — are the difference between a model that agrees with the business and one that is quietly 28.75 wrong per row.",
    "Programming: every language resolves operators by precedence — Python: powers first, then multiply and divide, then add and subtract, with parentheses overriding all (the same ancestry as BIDMAS). The compiler is the strictest BIDMAS follower alive: it does not read minds, only lines. Code reviews routinely flag 'please parenthesise for readability' — the bracket-as-documentation habit, at professional scale.",
    "Data work: the analyst's expressions are the pipeline's logic — growth = (this − last) / last * 100 is a BIDMAS chain where a missing bracket turns a growth rate into nonsense (this − last/last × 100). The staircase discipline is the debugging discipline: reduce one step, observe the intermediate, continue — every data bug hunt is a staircase walked backwards.",
    "AI: the models are built from nested expressions — layers compute weighted sums (a bracket shape) passed through functions (nested brackets), and training adjusts the weights by gradient expressions that are pure BIDMAS chains. When an engineer mis-brackets a loss function, the model learns the wrong thing at full speed — the same one-package mistake, at industrial scale.",
    "Your next step in this course: Chapter 4 extends the number line below zero — negative numbers, the temperatures and debts of the stall's winter — and with them the sign rules that join the lanes (a − (−5) climbs the AS lane by removing a removal). The brackets you learned to place will carry signs next.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "BIDMAS: Brackets — Indices — Divide and Multiply — Add and Subtract. Four levels, highest first: the writer's packages, then powers, then the multiply/divide lane, then the add/subtract lane.",
        "The partners: DIVIDE and MULTIPLY share their level (equals, worked left to right); ADD and SUBTRACT share theirs. Neither partner outranks the other — the reading direction settles ties inside a lane.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "5 + 3 × 4 = 17. The working: the × lane outranks the + lane, so 3 × 4 = 12 resolves first; then 5 + 12 = 17.",
        "The lane that outranked: multiplication sat above addition, so it resolved first — NOT because it stands to the right, but because its lane is higher. The wrong route (left to right: 5 + 3 = 8, 8 × 4 = 32) applies reading direction ACROSS levels, which the law forbids.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "(5 + 3) × 4 = 32. The working: the bracket packages the addition — 5 + 3 = 8 — and the multiplication then applies to the whole package: 8 × 4 = 32.",
        "What the bracket did: it overruled the lanes. Without it, the × would outrank the + (answer 17); with it, the + is promoted above everything outside the package. B2 and B3 use the same digits and operations — one bracket, 17 vs 32: the bracket is the writer's voice, and it is louder than the law.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "18 ÷ 3 × 2 = 12. Right route: partners, left to right — 18 ÷ 3 = 6, then 6 × 2 = 12. Wrong route: 'multiplication first' — 3 × 2 = 6, then 18 ÷ 6 = 3. The sentence: ÷ and × are equals on one lane; ranking them reorders the expression.",
        "25 − 10 + 4 = 19. Right route: partners, left to right — 25 − 10 = 15, then 15 + 4 = 19. Wrong route: 'addition first' — 10 + 4 = 14, then 25 − 14 = 11. The sentence: + and − are equals; the lane travels the reading direction.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The staircase, deepest package first: 2 × ((8 − 3) × 4 + 1) → inner bracket: 8 − 3 = 5 → rewrite: 2 × (5 × 4 + 1).",
        "The remaining package's lanes: DM before AS — 5 × 4 = 20, then 20 + 1 = 21 → rewrite: 2 × 21.",
        "The outer lane: 2 × 21 = 42. Four rewrites, one number standing — and each line is checkable on its own (the inner 5, the 20, the 21, the 42).",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Story 1 — 'take 20 off, then double': the 'then' packages the subtraction: (P − 20) × 2. For P = 150: (150 − 20) × 2 = 130 × 2 = 260.",
        "Story 2 — 'double, then take 20 off': the doubling happens first, so no bracket is needed (the DM lane outranks the AS lane anyway): 2P − 20 = 2 × 150 − 20 = 300 − 20 = 280.",
        "The pair's lesson: the same three words reordered ('off, then double' vs 'double, then off') produce formulas 20 apart (260 vs 280) — the bracket places the 'then', and the story's sequence, not the digits, decides where it goes.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The estimate: package ≈ 4 + 3 + 1.50 = 8.50; × 9 ≈ 76.50; − 5 ≈ 71.50 — the answer must land near 71-72.",
        "The formula: (4.20 + 2.80 + 1.40) × 9 − 5.00 — the prices packaged, the party outside, the discount AFTER the multiplication (the story says 'applied after').",
        "The staircase: Level B — 4.20 + 2.80 + 1.40 = 8.40 → rewrite: 8.40 × 9 − 5.00. Level DM — 8.40 × 9 = 75.60 → rewrite: 75.60 − 5.00. Level AS — 70.60. Compare: estimate ≈ 71.50, answer 70.60 — close, right-sized, accept.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The four-lane expression: (3 + 2) × 10² ÷ 4 − 5. The staircase: Level B — 3 + 2 = 5. Level I — 10² = 100. Level DM, left to right — 5 × 100 = 500; 500 ÷ 4 = 125. Level AS — 125 − 5 = 120.",
        "The swap: remove the bracket (letting the lanes rule) — 3 + 2 × 100 ÷ 4 − 5. The lanes: DM — 2 × 100 = 200; 200 ÷ 4 = 50. AS — 3 + 50 − 5 = 48.",
        "The demonstration: one bracket removed, 120 becomes 48 — a 72 swing from a single package. The law's lanes are fixed; the writer's brackets choose what travels together, and the two together decide every answer.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "Why both readings are correct: each reading performs flawless arithmetic — 6 + 4 = 10 then × 2 = 20, or 4 × 2 = 8 then 6 + 8 = 14. The expression itself underdetermines its answer; nothing in the arithmetic prefers either route. The error is in the WRITING (an ambiguous line), not in either reader.",
        "Why the world agreed anyway: shared notation must compute to one number whoever reads it — a formula in a Lagos ledger, a São Paulo spreadsheet and a Python script must agree. The agreement leans on structure: multiplication is repeated addition (binds tighter), powers are repeated multiplication (tighter still), brackets are the writer's explicit override. BIDMAS is the published convention codifying that tightness.",
        "Where it lives: every calculator resolves 6 + 4 × 2 to 14; every spreadsheet formula and every programming language follows the same precedence ladder (with parentheses as the override). The convention is enforced by machines billions of times a second — which is exactly why bracket-inserting is a professional habit, not a schoolroom nicety.",
        "The sentence: the story tells you the brackets — its 'then's are the packages — and the law tells you the rest, lane by lane, left to right. Story first, law second, one answer everywhere.",
      ],
    },
  ],

};
