// Course 2 (fm) — Module 2 Chapter 8 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the discipline, the system and the day. The first is the three beats on a card with one-significant-figure rounding and the honesty sentence. The second is the road-choice signpost with the friendly forms and the special speeds. The third is the module's day: the basket in the head, the thirty-second order's beats on a clock, the sanity glances, and the diploma page.",
    figures: [
      { number: "Figure 2.22", ref: "Lesson 1", note: "The three beats (estimate WRITTEN ≈ 220; compute 216.40; compare 'within half a percent'); one-significant-figure rounding (4,847 → 5,000; 0.048 → 0.05); the honesty sentence's forms; the size signature's readings." },
      { number: "Figure 2.23", ref: "Lesson 2", note: "The road-choice signpost (five shapes, five roads); the friendly forms card (× 5, × 15, × 25, × 9); the special speeds — near-round prices, the 10%-5% taste, halve-and-double." },
      { number: "Figure 2.24", ref: "Lesson 3", note: "The module's day: the basket's three lines by three roads (28.90); the order's beats on a clock (≈ 216 said, 216.40 confirmed); the sanity glances on wild figures; the diploma page with its receipts." },
    ],
    tables: [
      "One table supports this chapter: the estimate record in Guided practice (the computation / the estimate and its direction / the exact / the verdict) — the module's closing artifact, every computation receipted.",
    ],
  },

  practical: [
    "One phone-speed order this week: a real purchase estimated in one-significant figures, direction said, safe-side answer given — then the exact at close, the compare spoken. The three beats, stretched over a day.",
    "Two baskets priced in the head: at a shop or from a recipe, each line by its road, the join by landmarks, the spoken price checked against the till. The queue's craft, trained live.",
    "The sanity glances, five a day for a week: every bill, total and quoted figure gets the one-glance verdict ('right shape' / 'ten times off'). The culture installed by repetition.",
    "The forms at speed: ten friendly-form products a day (× 5, × 15, × 25, × 9 mixed), the form said, the answer one glance — the reflex, drilled.",
    "The diploma page, once: your own week's numbers run start to finish — order, takings, variance, one-liner — each with its receipt, and the closing sentence spoken.",
  ],

  mistakes: [
    { mistake: "The estimate skipped: computing first, then 'about X' afterwards.", why: "The estimate made after the compute is not a guard — it is a description. The size error the beats exist to catch happens IN the compute, and only a frame set BEFORE the work can catch it. 'I knew it was about right' is the sentence of someone who never checked.", fix: "The written estimate, before the work, every time: one significant figure per number, the frame said and held on paper. The page keeps the frame when the head moves on — and the compare beat has something to compare AGAINST. 'The estimate frames; the exact signs.'" },
    { mistake: "The directionless estimate: 'about 216' with no over/under.", why: "An estimate without direction is a guess wearing digits: 216 could mean 210 or 260, and the listener cannot act on the range. The roundings' signs are known as they are made — the information is free, and dropping it wastes the estimate's decision value.", fix: "The honesty sentence, attached always: 'a little over — I rounded both up' / 'the errors cancel' / 'up to 10 off — say 220 to be safe.' One clause, computed from the roundings' signs, turns the guess into a decision-grade number." },
    { mistake: "The over-fine estimate: rounding to the exact penny 'to be safe.'", why: "Fear of error produces false precision: the estimator who rounds 47 to 47.5 'for accuracy' has gained nothing (the price is still rounded) and lost the easy shapes that made the estimate fast. The estimate's value IS its roundness; its honesty handles the roughness.", fix: "The rule of thumb: one significant figure to check, two to price, exact to sign — and never more figures than the moment needs. The estimate is a different craft from the exact answer: friendly shapes, stated direction, decision-grade — not a timid copy of the columns." },
    { mistake: "The road forced: using the columns-in-the-head for everything.", why: "Habit routes every computation through one method — but the shapes differ, and the columns-in-the-head (digit by digit, carries unwritten) is the WORST road for most shapes: slow, error-prone, and exactly where the dropped carries live. The one-method habit is the slowest form of fast.", fix: "The signpost glance, before computing: 'near a ten? compensate. Small factor? double or rebuild. Friendly divisor? split. Round-minus? count up. Many-digit? feed.' The shape names the road — and every road keeps one running number instead of a head-full of columns." },
    { mistake: "Trusting the till's shape: the 615.00 basket accepted and paid.", why: "The unguarded reader absorbs wrong numbers as faithfully as right ones — and the decimal-slip (61.50 → 615.00) is the commonest error in the wild. The signature would catch it in one glance ('three twenties: about 60 — not 600'), but only if the glance happens.", fix: "The culture's rule: no figure enters your decisions unglanced — every bill, total and quote gets the one-second shape test against its story. 'Is this even possible?' is the cheapest question in mathematics and the module's final habit." },
    { mistake: "Estimating the exact moments: the invoice 'about 200.'", why: "The estimate habit over-generalises: the order line, the legal figure, the final price — some moments REQUIRE the exact, and 'about' is a failure there, not a speed. The craft's maturity is knowing which moments are which.", fix: "The exact moments, named: money to the penny (the invoice, the till), the final line (the signed figure), the legal number (the contract). The sentence that holds both: 'the estimate frames; the exact signs' — the frame for speed, the signature for truth, and the judgement to know which moment calls for which." },
  ],

  guided: [
    {
      title: "Activity 1 — The phone-speed order (10 minutes)",
      text: "Take a real purchase list (or invent one honestly) and run the thirty-second order: one-significant-figure per line, the join by landmarks, the direction weighed, the safe-side answer spoken aloud — then the exact, computed after, and the compare. The activity is done when the phone answer and the book answer both exist, with the beats receipted.",
      tableNote: "Table 1 — My phone-speed order",
      headers: ["The line", "One-figure form", "The estimate's part", "The exact's part"],
      widths: [30, 22, 24, 24],
      rows: [
        ["(example: 47 kg at 3.20)", "50 × 3", "150", "150.40"],
        ["(my line 1)", "( )", "( )", "( )"],
        ["(my line 2)", "( )", "( )", "( )"],
        ["(my line 3)", "( )", "( )", "( )"],
        ["(the join and answer)", "( )", "(≈ total, direction said)", "(exact, compare spoken)"],
      ],
      tableAfter: "Read the finished table as the beats at working scale: the frame at phone-speed, the exact at close, the compare receipting both — and the safe-side margin, where the story demanded it, stated and held.",
    },
    {
      title: "Activity 2 — Two baskets, roads named (10 minutes)",
      text: "Price two real baskets (a shopping trip, a recipe's ingredients) entirely in the head: each line by its best road (the road said as it is taken), the lines joined by landmarks, the spoken price — then checked against the till or the calculator. The roads give exact answers for friendly shapes: let them.",
    },
    {
      title: "Activity 3 — The estimate record (15 minutes, the module's closing artifact)",
      text: "Collect five computations from your week — an order, a basket, a bill check, a time estimate, one wild figure sanity-checked — and run each through the full craft: the estimate with its direction, the exact (or the verdict, for the glances), the compare or the shape-judgement. The record closes with the module's sentence, spoken.",
      tableNote: "Table 2 — My estimate record (the module's diploma)",
      headers: ["The computation (context)", "Estimate + direction", "Exact / verdict", "The beat's receipt"],
      widths: [30, 26, 22, 22],
      rows: [
        ["(my order)", "(≈ , a little over)", "( )", "(within %)"],
        ["(my basket)", "(roads named)", "( )", "(matched the till)"],
        ["(my bill check)", "(shape said)", "(right/wrong shape)", "(glance verdict)"],
        ["(my time estimate)", "( )", "( )", "( )"],
        ["(my wild figure)", "(shape said)", "( )", "( )"],
      ],
      tableAfter: "Keep the finished record: it is the module's diploma — five computations, five receipts, every estimate carrying its direction and every figure getting its glance. The closing sentence, spoken: 'the estimate frames; the exact signs; and every figure gets the glance.' The apprenticeship is closed; the craft begins.",
    },
  ],

};
