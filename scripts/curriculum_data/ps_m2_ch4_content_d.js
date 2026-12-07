// Course 5 (ps) — Module 2 Chapter 4 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the families, the bars and the solving pair. The first draws all three families with the aiming rule stamped on each: the bar with its gap, the timeline with its stretch, the map with its unpriced path. The second is the bar family at full work: the van bar's exact fit and its 5-kilogram room, the stock bar's gap, the comparison bar's space, and the audit line beneath them. The third is the line and map solving: the cooler's clock with its two shaded stretches, Rosa's two loops priced to one scale, the diagram chooser's three verdicts, and Tool 4 mounted beside the first three tools.",
    figures: [
      { number: "Figure 2.10", ref: "Lesson 1", note: "The three solving families: the part-whole bar (300 kg whole, slices 240 + 48 + 12, the gap and the empty top line each naming its own operation); the timeline (the cooler's five marks, 'when' questions as shaded distances); the map (Rosa's loop, arrows labelled in km, the unpriced path); and the aiming rule: draw first, arithmetic second." },
      { number: "Figure 2.11", ref: "Lesson 2", note: "The bar family at work: the van bar twice (exact fit edge to edge · the 35-and-5 order with 5 kg of visible room, the tray-that-fits and the crate-that-does-not drawn inside it); the stock bar's gap (120 = 96 + ?); the comparison bar's space (96 over 27, the 69 shaded); and the audit joins: 240 + 48 + 12 = 300 · 24 + 96 = 120 · 27 + 69 = 96." },
      { number: "Figure 2.12", ref: "Lesson 3", note: "The line and the map solve: the cooler's clock (7:35 · 8:15 · 8:20 · 9:00 · 10:00, the 40- and 105-minute stretches shaded); Rosa's shortcut priced (old loop 7.3 km vs new loop 6.5, 0.8 km and four minutes saved); the diagram chooser's three verdicts (amount → bar · time → timeline · route → map); Tool 4 mounted with its label, three hooks waiting." },
    ],
    tables: [
      "A reading order for the pictures: learn Figure 2.10 until you can name the three families and each family's shape-of-unknown from memory; keep Figure 2.11 beside your next total, budget or load — the gap, the room and the space are the three moves; return to Figure 2.12 whenever a question asks WHEN or WHICH WAY — the shaded stretch and the priced loop are the timeline and map at their working best.",
      "The three figures also trace the chapter's teaching order — the families (2.10), the bars worked (2.11), the line and map solving and the chooser (2.12) — so a learner revisiting after a gap can rebuild the chapter from the pictures alone: pick the family by the unknown's shape, draw the unknown as a gap, stretch or unpriced path, run the arithmetic the drawing points at, and audit at the end.",
    ],
  },

  practical: [
    "Draw one bar tonight for a real whole in your life — a wallet, a week's pages, a data allowance — with one slice known and one drawn as a gap; solve the gap and audit the parts.",
    "Draw a timeline of your morning tomorrow — five marks, honest times — and read two distances off it that the words had been hiding; be ready for at least one surprise.",
    "Price one route argument on a map: two ways to the same place, arrows labelled, comparison drawn, saving given in both kilometres and minutes at your honest speed.",
    "Run the diagram chooser on five questions this week — unknown amount, time, or route — and draw only the three that earn it; notice the two you did not need to draw, and why.",
    "Mount Tool 4 with its full label, then say the shelf from memory, one clause each: chooser — name the job · chain — one job per step · backwards — undo in reverse, prove it forward · diagram — draw the unknown, aim before running.",
  ],

  mistakes: [
    {
      mistake: "Drawing after the arithmetic",
      why: "The answer is known, so the drawing becomes decoration — honest boxes labelling a finished sum, aimed at nothing.",
      fix: "The aiming rule: draw first, arithmetic second. If you cannot point at the unknown on the drawing before computing, redraw until the unknown has a place — the place is the operation.",
    },
    {
      mistake: "Wrong family, perfect grammar",
      why: "Marks drawn for an amount question, slices drawn for a when-question — the boxes are tidy and the picture answers nothing.",
      fix: "Run the diagram chooser at the door: unknown amount → bar; unknown time → timeline; unknown route → map. The unknown's shape names the family before the pencil moves.",
    },
    {
      mistake: "Labels without units",
      why: "'240' sits on a slice and 240 kilograms of crate and 240 coins of takings all look the same in a drawing — the ambiguity bites at the audit.",
      fix: "Module 1's grammar survives the promotion: every box, arrow and slice carries its unit (kg, coins, rolls, minutes), or the drawing does not ship.",
    },
    {
      mistake: "Trusting the drawing without the audit",
      why: "Drawings feel finished, and finished things get believed — a bar whose parts do not re-add lies with perfect geometry.",
      fix: "The bar's audit: the parts must re-add to the whole, one join per bar, run on the drawing — the diagram's own proof walk, every time.",
    },
    {
      mistake: "Reading a comparison as an addition",
      why: "'How many more' still whispers plus, even in a chapter built on the cure.",
      fix: "Draw the two bars side by side: two bars of different lengths cannot be added — the space between their ends IS the question, and the picture asks 'what is that space?' for you.",
    },
    {
      mistake: "Drawing the map without a scale or unit on every arrow",
      why: "Two loops compared at different scales, or one arrow labelled '3ish', and the comparison becomes an opinion.",
      fix: "Same scale, same unit, every arrow labelled — the comparison is geometry only when the drawings share their rules; otherwise it is a sketch defending a hope.",
    },
  ],

  guided: [
    {
      title: "Guided activity 1 — The one-week bar journal",
      text: "Every evening this week, draw one real bar: a whole that matters to you (money, minutes, pages, steps), its known slices, and the gap. Solve the gap, audit the parts, and date the drawing. By Sunday you will have seven honest bars — and the finding that closes the week: which wholes in your life run closest to their limit, visible as the thinnest strip of drawn room. That finding, not the arithmetic, is what the journal is for.",
    },
    {
      title: "Guided activity 2 — The timeline of a real morning",
      text: "Tomorrow morning, note five honest clock times as they happen — no rounding, no 'about'. In the evening, draw the timeline and read three distances: the one you are proudest of, the one you did not know, and the one you had been guessing wrong. Then shade the stretch you would most like to change, and write ONE chain change (from Chapter 2) that would redraw it. The timeline shows the morning; the chain changes it; the drawing holds the promise.",
      tableNote: "A completed timeline journal row (adapt the words, keep the shape)",
      headers: ["Mark", "Clock time", "Distance to the next mark", "The reading"],
      rows: [
        ["Wake", "6:50", "25 minutes to dressed", "Dressing is three times my guess — the finding"],
        ["Dressed", "7:15", "13 minutes to breakfast done", "Honest: breakfast is fast"],
        ["Breakfast done", "7:28", "13 minutes to out the door", "The leaving chain: keys, bag, shoes — 13 minutes"],
        ["Out the door", "7:41", "23 minutes to the market", "The ride, at the honest pace"],
        ["At the market", "8:04", "—", "Total wake-to-market: 74 minutes"],
      ],
      tableAfter: "The last row's total is the timeline's gift: one number the marks built themselves — and the stretch you would most like to change is now a named link with a named cost, ready for a chain change.",
    },
    {
      title: "Guided activity 3 — The two-loop walk",
      text: "Take one real decision that is secretly a route question — two ways to run an errand, two orders for a morning's jobs, two ways home — and settle it on a map: both paths drawn to one scale, every arrow labelled with its honest cost (minutes are allowed as well as kilometres — but ONE currency per arrow), the comparison drawn as geometry, and the winner priced in the morning's other currency. Then run the winner for a week and see whether the drawing's verdict holds. Two loops, one glance, zero arguments — the map's whole promise.",
    },
  ],

};
