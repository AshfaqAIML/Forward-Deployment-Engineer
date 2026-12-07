// Course 2 (fm) — Module 1 Chapter 6 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the completed line, the comparison roads and the zones. The first is every system placed with the symbols written. The second is the below-zero inversion, the fraction roads, the decimal ladder and the benchmark sort. The third is the landing zones, the walked ranges and the working world's lines in uniform.",
    figures: [
      { number: "Figure 1.16", ref: "Lesson 1", note: "The completed line (integers both ways, halves, thirds, √2 and π flagged, arrows); the symbols <, >, = written and read; the map's three questions on −3 and 1 (position, direction, distance 4)." },
      { number: "Figure 1.17", ref: "Lesson 2", note: "The below-zero inversion (−7 < −3 < −1 < 0 < 1); the fraction roads (counting, twelfths, costumes); the decimal ladder (2.5 vs 2.45 — the tenths decide); the benchmark sort −2 < −1.5 < 0.6 < 3/4 < 2 < π." },
      { number: "Figure 1.18", ref: "Lesson 3", note: "The zone 1 < n < 2 with candidates tested (1.5 in; 7/3 overshoots; 0.95 undershoots); the range walked (−2 to 11: range 13); the world's lines — thermometer, ruler, timeline, gauge." },
    ],
    tables: [
      "One table supports this chapter: the ordering record in Guided practice (the list / the benchmarks used / the chain written / the range) — the chapter's whole craft, run on your own numbers.",
    ],
  },

  practical: [
    "Draw the completed line from memory once this week — all systems, arrows, the famous points — and keep it as the module's revision page.",
    "Sort one real list daily (prices, times, scores): benchmarks first, roads for close calls, the chain written in symbols and read aloud.",
    "The instrument hunt: find four number lines in uniform in one day (thermometer, ruler, gauge, timeline) and read each as position, zone or range.",
    "Compute three real ranges (this week's temperatures, prices, step counts): extremes named, span walked, the spread's story told in one number.",
    "Write two of your world's windows as double comparisons (a delivery time, a budget band) and test the actual events against them — both comparisons, spoken.",
  ],

  mistakes: [
    { mistake: "The symbol reversed: writing 5 < 3 when '5 is greater than 3' was meant.", why: "The mouth's direction is drawn from the writer's side rather than the numbers': the open point faces the wrong number. Under time pressure, the reversal is common and silent — the statement looks like mathematics and says the opposite of the intent.", fix: "The read-aloud discipline, every time: point at the marks and read the whole statement — 'five... is less than... three' — and hear the falsehood (5 is NOT less than 3), then repair ('five is GREATER than three: 5 > 3'). Until the symbols speak, the mouth checks them; after they speak, the reversals stop. The once-only mnemonic ('the point eats the smaller') helps, but the full reading is the guard that never retires." },
    { mistake: "The digit-verdict below zero: '−9 is more than −4 because 9 beats 4.'", why: "Counting instinct, imported below zero where it inverts: bigger digits are smaller numbers on the left half. The verdict is confident, wrong, and everywhere in beginners' work.", fix: "The line, always, for negatives: place both (−9 deeper left, −4 nearer the surface) and read the positions — −4 > −9 ('the milder frost'). Anchors for feel: 'owe 4 or owe 9? 4 below zero or 9 below?' The one rule (rightward is more) never inverts; the digits always do — trust the line." },
    { mistake: "The length-verdict on decimals: '0.125 is more than 0.5 — it's longer.'", why: "More digits reads as more number — the counting instinct applied to costume length. But the places to the RIGHT shrink (a thousandth cannot outvote a tenth), and the longer decimal is the smaller number here: 0.125 < 0.5.", fix: "The ladder, left to right: 0.5 vs 0.125 — the tenths decide first (5 beats 1): 0.5 greater, and nothing rightward appeals. The length-rule ('more digits, more') is retired by the place-rule ('first difference decides') — and Chapter 7's place value will bury it for good." },
    { mistake: "The boundary blur: 'the window is 9-to-1, and 1 o'clock IS in the window.'", why: "The zone's edges are drawn as members: 'between 9 and 1' is read as 'from 9 to 1 inclusive', and the boundary event (the arrival AT 1:00) is accepted. But the strict double comparison (9 < t < 13) excludes the posts: t < 13 fails at t = 13.", fix: "The strict-zone reading, both comparisons on the boundary event: at 1 o'clock (t = 13): 9 < 13 ✓ but 13 < 13 ✗ — NO: the boundary is outside. (When business WANTS the boundary, it says so — '9 to 1 inclusive' — and later notation will mark it; the default 'between' is strict.) The posts are not the pitch." },
    { mistake: "The spread forgotten: 'the week was −2 to 11, so it was 9 degrees apart... 11 minus 2.'", why: "The range computation drops the negative's sign: 11 − 2 = 9 feels right and is wrong — the span from −2 to 11 crosses zero, and the crossing's 2 degrees belong in the spread.", fix: "Walk the span, don't subtract blindly: from −2, two units UP to the origin, then eleven beyond: 13 — the range. The walk keeps the crossing honest (and previews Module 2's sign-discipline: 11 − (−2) = 13, the formula the line already knows). Extremes named, span walked, spread told: 13." },
    { mistake: "The chain broken in the middle: sorting −2, 0.6, 3/4 correctly at the ends but linking '3/4 > 2' in the string.", why: "The sort is done family-by-family (negatives, then fractions, then integers) and the CHAIN is assembled carelessly at the seams: the fraction-group's top is linked to the integer-group's bottom without checking the link itself.", fix: "The chain read aloud, end to end, after writing: '−2 is less than −1.5 is less than 0.6 is less than 3/4 is less than 2...' — every link heard as a sentence, and the false link ('3/4 is less than... 2: true — but 3/4 > 2 would have sounded wrong instantly') caught by the ear. A chain is only as good as its weakest link, and the ear is the link-inspector." },
  ],

  guided: [
    {
      title: "Activity 1 — One list, fully processed (10 minutes)",
      text: "Take one real mixed list (six or seven numbers from your week: prices, times, scores, temperatures). Process it completely: benchmarks placed, close calls settled by roads, the chain written in symbols, the chain read aloud — and the range computed (extremes named, span walked).",
      tableNote: "Table 1 — My list, processed",
      headers: ["The list (raw)", "Benchmarks used", "The chain (written)", "The range"],
      widths: [28, 26, 30, 16],
      rows: [
        ["(my numbers)", "(below 0 / below 1/2 / to 1 / beyond)", "(a < b < c < ...)", "(max − min)"],
        ["", "( )", "( )", "( )"],
        ["", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished row as the chapter's whole craft on your own numbers: placed, sorted, chained, read aloud and spread-measured — the line's language, spoken by you.",
    },
    {
      title: "Activity 2 — The zone tests (10 minutes)",
      text: "Write two of your world's zones as double comparisons (a time window, a budget or measurement band), and test three real or plausible events against each — both comparisons spoken, boundary events included deliberately (does the edge itself land?).",
    },
    {
      title: "Activity 3 — The ordering record (15 minutes, the chapter's artifact)",
      text: "Collect three real lists from your week (one prices-like, one times-like, one temperatures-like) and run each through the full craft: benchmarks, roads, chain, read-aloud, range. Close with the completed line drawn from memory beside the records — the chapter's picture and its craft, together on one page.",
      tableNote: "Table 2 — My ordering record",
      headers: ["The list (context)", "The chain", "The range", "The spread's story (one line)"],
      widths: [26, 30, 14, 30],
      rows: [
        ["(list 1: prices-like)", "( )", "( )", "( )"],
        ["(list 2: times-like)", "( )", "( )", "( )"],
        ["(list 3: temperatures-like)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished record: three lists, three chains, three spreads — the comparison craft, owned. Chapter 7 closes the module with the numbers' costumes at scale: place value, the big numbers' compact dress, and the rounding rules that make every greeting honest.",
    },
  ],

};
