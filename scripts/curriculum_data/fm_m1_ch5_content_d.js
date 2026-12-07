// Course 2 (fm) — Module 1 Chapter 5 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the line claimed, the classification craft and the reals at work. The first is the correspondence and the closed map. The second is the family test by costume and the chain reads. The third is the measurement chain, the density-precision partnership, and the road ahead.",
    figures: [
      { number: "Figure 1.13", ref: "Lesson 1", note: "The line claimed (every point a number: 3, −1.5, 0.85, √2, π at their homes); completeness — 'no holes: the line IS the system'; the map closed with four chains read (5: five rings; −3: three; 0.75: two; √2: one)." },
      { number: "Figure 1.14", ref: "Lesson 2", note: "The family test as a flow (costumes to verdicts; the root-check: √25 = 5 clean, √8 refuses); the chain titles (12: five rings; 0: four; −5: three; 2.5: two; √3: one); costume fluency (√4 hiding a full chain; 1.414 the greeting, not √2)." },
      { number: "Figure 1.15", ref: "Lesson 3", note: "The measurement chain (real value — rational greeting — precision gap); the partnership ('the rationals work; the reals are true'); the road ahead — the five-ring map with Chapters 6-7 flagged, the foundation laid." },
    ],
    tables: [
      "One table supports this chapter: the classification record in Guided practice (the number / costume / family / full chain) — the craft run personally on eight numbers from your own world.",
    ],
  },

  practical: [
    "The five-number page, yours: collect five numbers from one day (a count, a price, a temperature, a measurement, a ratio or root if you can find one) and classify each down its chain — then place all five on one drawn line.",
    "The greeting-ladder: measure one real quantity at three precisions (by eye, by rule, by instrument) and state each rung — the greeting, its rationality, its gap — with the real value's role named throughout.",
    "The costume hunt for a day: find three numbers in tricky costumes (a root that lands clean, a repeating decimal, a rounded display of a famous irrational) and translate-then-classify each.",
    "State the partnership on one real spec of your world (a tolerance, a rounding rule, a display's precision): which family meets the spec, which holds the truth.",
    "Draw the five-ring map from memory, tell the module's five-sentence story, and name the two chapters ahead — the foundation, personally narrated.",
  ],

  mistakes: [
    { mistake: "The costume classified: '√16 is irrational — it's a square root.'", why: "The root-costume is read as the verdict: 'root' says 'irrational' to the beginner who learned the rule without its condition. But 16 is a perfect square, and √16 = 4 — an integer, wearing the full chain: real, rational, integer, whole, natural. The costume hid a five-ring number.", fix: "The rule with its condition, and the squares-check FIRST: 'non-squares' roots are irrational; the perfect squares' roots come out clean — so before any verdict, check the number against 1, 4, 9, 16, 25, 36...: a member? The root is an integer. Not a member? The root refuses every fraction.' √16 → 4 (full chain); √8 → refuses (irrational): the costume seen through, every time." },
    { mistake: "The chain skipped: '−3 is a whole number... it's a number, and it's whole-ish?'", why: "The everyday word 'whole' leaks into the mathematical term: 'not a fraction' feels 'whole', and −3 is not a fraction — so the label sticks. But the whole numbers are 0, 1, 2, 3...: none of them is below zero, and −3's chain stops at integer.", fix: "The chain read outside-in, no rings skipped: '−3: real (yes), rational (yes, −3/1), integer (yes), whole (NO — the wholes start at 0 and climb), natural (no).' The everyday 'whole-ish' is retired; the term belongs to the ring, and the ring has a floor." },
    { mistake: "The greeting taken as the number: 'π is 3.14 — the calculator says so.'", why: "The display's costume is read as the number: 3.14 looks complete, ends cleanly, and is labelled with the π-key that produced it. But 3.14 is rational (157/50) and π is provably not — the display showed a greeting, rounded to the instrument's precision, and the greeting got promoted to the guest of honour.", fix: "The screen-discipline, stated: every display is a rational costume, rounded to fit — the number it greets may be rational (0.85: the greeting IS the number) or irrational (π, √2: the greeting approaches, never lands). The two-symbol habit keeps it honest: 'π ≈ 3.14' (the greeting), never 'π = 3.14' — and the tape measure, the screen and the spec-sheet all read as costumes from then on." },
    { mistake: "The both-families blur: '0.333... is irrational — it never ends.'", why: "Endlessness is confused with irrationality: the irrational's tail is endless, so endless tails 'are' irrational — but the repeat matters more than the length. 0.333... ends never and repeats always: the rhythm is the fraction (1/3), and the number is as rational as 2.", fix: "The fingerprint, applied in full: ask not 'does it end?' but 'does it REPEAT?' — 0.333...: the 3-loop, a fraction behind it (rational); 1.41421356...: no loop ever (irrational). Endless is the wrong question; rhythm is the right one — and the shift-trick (x = 0.333...; 9x = 3; x = 1/3) settles any doubt by capture." },
    { mistake: "The map drawn as circles side by side: rationals here, irrationals there, reals over yonder.", why: "The nesting is drawn as a neighbourhood: three separate circles, as if the families were peers. But the irrationals are not a ring beside the rationals — they are the reals' non-rational portion, and the rationals sit INSIDE the reals: five rings nested, one ocean.", fix: "The map drawn as nesting, inside-out: naturals innermost, then wholes around them, integers around those, rationals around those, reals outermost — with the honest footnote: 'the irrationals are the reals' other half, defined by exclusion, not a ring.' The one-way test polices the picture: every natural is a real; not every real is a natural — side-by-side circles cannot say that." },
    { mistake: "'Real' read as 'the actual numbers' (and the others somehow fake).", why: "The name leaks: 'real' sounds like a compliment, and by contrast the naturals or rationals sound like rehearsals. But every system in the map is fully real in the everyday sense — 5 is as actual as π — and 'real number' is a TERM: the name of the complete line-system, nothing more (with its own historical footnote: the imaginary numbers beyond it are named as its mirror-joke, not as fakes).", fix: "The name handled once, carefully: 'real number' = the technical name of the complete system (every point on the line) — the rings inside it are special KINDS of reals, not lesser numbers. And the signpost, honest: there ARE numbers beyond the reals (the imaginary family, √−1's descendants) — a later course's story, named here only so the map's edge is true." },
  ],

  guided: [
    {
      title: "Activity 1 — The five-number page, classified (10 minutes)",
      text: "Collect five numbers from one real page of your life (a receipt, a weather app, a stock sheet): one count, one price, one negative if the page has one, one measurement, one ratio-or-root if findable. Classify each down its chain (outside-in, no rings skipped) and place all five on a single drawn line.",
      tableNote: "Table 1 — My five-number page",
      headers: ["The number (context)", "Costume", "Family", "Full chain"],
      widths: [30, 18, 16, 36],
      rows: [
        ["(example: 12 rolls)", "count", "rational", "real, rational, integer, whole, natural"],
        ["(my number 1)", "( )", "( )", "( )"],
        ["(my number 2)", "( )", "( )", "( )"],
        ["(my number 3)", "( )", "( )", "( )"],
        ["(my number 4)", "( )", "( )", "( )"],
        ["(my number 5)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished page as the module's whole story on one receipt: five costumes, five chains, one system — every number real, every number placed, the map alive in your own paperwork.",
    },
    {
      title: "Activity 2 — The greeting-ladder (10 minutes)",
      text: "Choose one real quantity (a length, a mass, a time) and measure it three ways — coarse, fine, finest available. For each rung, state: the greeting (and its fraction), the precision, the gap. Close with the real value's role, named: what the ladder approaches, and who holds it.",
    },
    {
      title: "Activity 3 — The classification record (15 minutes, the chapter's artifact)",
      text: "Collect eight numbers from your week, deliberately mixed (counts, prices, negatives, fractions, decimals, a root or two, one famous name) and run each through the full craft: costume named, family tested (the procedure's checks in order), full chain read. Close with the map drawn from memory and the five-sentence story.",
      tableNote: "Table 2 — My classification record",
      headers: ["The number", "Costume", "The test used", "Family", "Full chain"],
      widths: [18, 16, 26, 14, 26],
      rows: [
        ["(example: √36)", "root", "squares-check: 36 is 6²", "rational", "real, rational, integer, whole, natural"],
        ["(my number 1)", "( )", "( )", "( )", "( )"],
        ["(my number 2)", "( )", "( )", "( )", "( )"],
        ["(my number 3)", "( )", "( )", "( )", "( )"],
        ["(my number 4)", "( )", "( )", "( )", "( )"],
        ["(my number 5)", "( )", "( )", "( )", "( )"],
        ["(my number 6)", "( )", "( )", "( )", "( )"],
        ["(my number 7)", "( )", "( )", "( )", "( )"],
        ["(my number 8)", "( )", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished record: eight numbers, eight tests, eight chains — the classification craft, owned. The map beside it closes the module's first act: five rings, one line, the foundation — and Chapter 6 next, teaching the line's own language: comparisons, written in symbols.",
    },
  ],

};
