// Course 5 (ps) — Module 5 Chapter 4 content, part B: Lesson 2
// (easy numbers: rounding, front-end, anchors, the size word) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Easy numbers: rounding, front-end and anchors",
      paras: [
        "A fence is only as good as its posts. This lesson builds the fence's materials: rounding to easy numbers, the front-end road for fast two-sided fences, the anchor side for the cheapest fence of all, and the size word that tells a coin problem from a purse problem before any arithmetic runs at all.",
      ],
      concepts: [
        {
          term: "Easy numbers — round to what your hands can hold",
          what: "EASY NUMBERS are the fence's posts: numbers rounded to values the mind holds without effort — tens, fifties, hundreds; halves like 25 and 75; doubles like 150 and 300. The rounding rule is one sentence: round toward the NEAREST easy number, and say the direction — 144 to about 150 (up a little), 192 to about 190 (down a little), 72 to about 70 (down a little). Easy numbers are chosen for arithmetic that survives distraction: 150 + 190 + 70 is addable while a queue forms.",
          why: "Because the fence's job is catching LARGE errors — dropped digits, swallowed lines, wrong worlds — and large errors do not care whether the fence was built to the nearest ten or the nearest five. Precision spent past 'easy' is precision stolen from the exact line, where it belongs: the estimate that takes thirty seconds to build is a fence nobody builds, and a fence nobody builds catches nothing forever.",
          where: "Every estimate ever built: prices to tens, weights to tens of kilograms, times to quarter-hours, counts to tens.",
          connects: "Module 2's estimation strategy (the ancestor: round, then compute — this chapter keeps the rounding and adds the BEFORE); the anchor side (easy numbers read against known posts); the wish (rounding's counterfeit: direction chosen by appetite instead of distance).",
          how: "Build the festival load's posts: 6 crates at 8 kilograms each, plus 8 trays at 4 kilograms — round nothing yet, the numbers are already easy; the load is fenced at about 'six eights and eight fours — about 48 and about 32, so about 80 kilograms in all', and the exact 48 + 32 = 80 lands on the fence's middle: INSIDE. When the numbers are easy already, the fence is free; the craft is knowing that.",
        },
        {
          term: "The front-end road — the front digits carry the size",
          what: "THE FRONT-END ROAD builds the fastest two-sided fence: take each number's FRONT digits, add them, and treat the rest as width. The takings lines 63 + 96 + 72: front digits 6, 9, 7 — about 60 + 90 + 70 = 220 — and the true 231 sits one line-width past it, inside any honest fence. Front-end says: the total's FIRST DIGIT is settled by the first digits of the parts; only the tail can wobble.",
          why: "Because the front digit is where dropped-digit and wrong-operation errors live: a total of 31 for that sum is not a rounding story, it is a missing digit's story; a total of 2310 is a place-value story — and both land OUTSIDE a front-end fence loudly, in one glance. The front-end road is the sense check made arithmetic: two seconds, no pen, and the size of the answer is settled before the exact work begins.",
          where: "Any list of addends; long bills at ledger night; page totals; any sum where the parts are known before the total is computed.",
          connects: "The sense check (Chapter 1's Road 3 — the squint, given numbers); place value (the front digit is the size digit: a dropped place is a tenfold error); the compare line (front-end fences are loose by design — the width IS the design).",
          how: "Fence the takings before ledger night's pen moves: front digits 6, 9, 7 — so about 220, between about 200 and 240. Then the exact: 63 + 96 + 72 = 231. Compare: INSIDE. Then the trapped version, caught free: a ledger that says 2310 fails the front-end fence by a factor of ten — the width of a front-end fence is tens, never thousands.",
        },
        {
          term: "The anchor side — which side of yesterday",
          what: "THE ANCHOR SIDE is the cheapest fence: no rounding, no arithmetic — one known number nearby and one question: is the answer more or less, and by roughly how much? Festival takings sit ABOVE ordinary Saturdays (a bigger crowd), so a festival total BELOW yesterday's ordinary 231 rings loud before any sum is run. Rosa's festival pay sits ABOVE her ordinary pay; the festival order sits ABOVE the ordinary order. The anchor side costs nothing and fences the world, not just the arithmetic.",
          why: "Because anchors catch the families arithmetic cannot: the wrong question (a total for the wrong day), the stale input (the old card), the missed line (a bill with juice forgotten). Every arithmetic check of the cousin's false 300 would have passed — it was a fine addition of wrong parts; only the anchor side (festival costs MORE than ordinary) had the shape to catch what was missing.",
          where: "Yesterday's takings before tonight's; last month's bill before this month's; the ordinary order before the festival order; last year's crowd before this year's plan.",
          connects: "Chapter 1's anchor road (the same posts, read for checking — here read for fencing); the trap deck's familiar answer (the paste answers BEFORE reading the anchor; the fence reads the anchor BEFORE answering); freshness (Chapter 5 — the anchor must be the right YESTERDAY, not just any yesterday).",
          how: "Stand the posts before bill day: ordinary Saturday takings run about 230; ordinary orders run about 250; Rosa's ordinary pay runs about 36. Festival fence: takings ABOVE about 230, order ABOVE about 250, pay ABOVE about 36 — and all three for the SAME one-word reason: the crowd is bigger. One word, three fences, zero arithmetic — and any exact answer landing below its post is caught before anyone adds a thing.",
        },
        {
          term: "The size word — tens, hundreds, thousands",
          what: "THE SIZE WORD is the fence's coarsest form, spoken before any numbers are touched: is this answer a TENS problem, a HUNDREDS problem, or a THOUSANDS problem? The festival bill is a hundreds problem (three lines, each under 200: the total cannot honestly reach a thousand); Rosa's pay is a tens problem; the year's rent is a thousands problem. Saying the size word aloud settles the answer's first digit before the question is otherwise touched.",
          why: "Because the size word catches the errors no finer fence bothers with: a pay envelope of 480 for a tens problem is a place-value error — ten times too big — and the size word refuses it in one syllable. Engineers say the same word with 'orders of magnitude': a query that should take a second taking a minute is not a slow second, it is a different WORLD — and knowing which world a number belongs to is half of never trusting it in the wrong one.",
          where: "Every answer, before its arithmetic: prices, totals, weights, times, counts — and every dashboard in Dee's world.",
          connects: "Front-end (the size word is the front-end fence, spoken); the wish's antidote (the wish collapses sizes: 'about 300' for a 408 problem is a size-word failure before it is a rounding failure); the purse wall (walls are size words with legal force).",
          how: "Say the words on bill day: the three lines (144, 192, 72) are each under 200, three lines under 200 cannot honestly reach 600 — so this is a HUNDREDS problem, answer between about 300 and about 600, and the fence's word is 'hundreds'. The cousin's 'about 300' sits at the fence's very floor; the true 408 sits mid-fence; a quoted 900 fails the size word entirely — one syllable, caught.",
        },
      ],
      figure: {
        file: "ps_m5_ch4_fig2_fence.png",
        caption: "Figure 5.11 — The fence's materials, drawn as a workshop: the top panel shows EASY NUMBERS as posts being cut — 144 to about 150, 192 to about 190, 72 to about 70, each with its rounding direction said aloud, and the fence built from them: about 400, between about 400 and 420; the middle panel shows THE FRONT-END ROAD — three price tags with only their front digits lit up (6, 9, 7), summed as about 220, with the exact 231 landing one width past the fence's middle, stamped INSIDE, and a ghosted 2310 landing far outside, stamped OUTSIDE BY A FACTOR OF TEN; the bottom panel shows THE ANCHOR SIDE — yesterday's ordinary takings drawn as a post with a flag reading 231, festival takings required to land ABOVE it, and the size word stamped across all three panels: HUNDREDS — three lines under 200 cannot reach 600.",
        reading: [
          "Reading the picture: the three panels are the fence's three grades — easy numbers (a two-sided fence, ten seconds), front-end (a looser fence, two seconds), and the anchor side (a one-sided fence, one second) — and each grade catches the same big families: dropped digits, swallowed lines, wrong worlds.",
          "Read the middle panel's ghosted 2310 carefully: it is the place-value error drawn, and the front-end fence's whole job is to make that number land OUTSIDE, loudly, before anyone spends an afternoon hunting it with arithmetic.",
          "Use the bottom panel's flag as the morning's first ritual: yesterday's number, today's direction — one post, one word, and any exact answer landing below a festival fence is caught before addition was ever needed.",
        ],
      },
      exercise: {
        title: "Exercise — Three grades of fence on one order",
        task: "A supplier's festival quote arrives: 260 coins for rolls, 240 coins for buns, 130 coins for juice — 'call it about 500 for the lot.' Part one: build the easy-numbers fence and say whether about 500 lands inside. Part two: build the front-end fence. Part three: build the anchor-side fence, given the stall's ordinary order runs about 250 coins and the festival crowd is bigger. Part four: run the exact total and write the compare line — then say what the quote's 'about 500' got wrong and which fence caught it first.",
        hint: "Part one: 260 is near 250, 240 is near 250, 130 is near 125 — so about 250 + 250 + 125 = 625, or roughly 600 to 650. Part two: front digits 2, 2, 1 — about 200 + 200 + 100 = 500, but the tail pushes it up: the fence runs to about 600 and up. Part three: festival sits above ordinary — so above about 250, and everything else follows. Part four: 260 + 240 + 130 = 630.",
        solution: [
          "The easy-numbers fence: 260 to about 250, 240 to about 250, 130 to about 125 — 250 + 250 + 125 = 625, so the fence says: near 625, between about 600 and 650. A quote of about 500 lands OUTSIDE, below the floor, before any exact work: caught at the first fence.",
          "The front-end fence: front digits 2, 2, 1 — about 200 + 200 + 100 = 500 as the raw front-end — and the craft is knowing the front-end fence sits LOW when every line rounds down in the front: the tails (60, 40, 30) are the width, and the width here is a hundred and thirty. The front-end sentence: 'at least about 500, and the tails push it toward 650' — the same fence, honestly widened.",
          "The anchor-side fence: the ordinary order runs about 250, festival is bigger — call it more than double the ordinary, since the card itself doubled: so above about 500 at the absolute floor, and honestly nearer two-and-a-half ordinary orders, near 625. The anchor fence agrees with the easy-numbers fence: about 500 is a floor, not a middle.",
          "The exact and the compare: 260 + 240 + 130 = 630 — INSIDE both honest fences, near their middles. What 'about 500' got wrong: not a rounding error but a SWALLOWED LINE — the wish's arithmetic again (a juice line forgotten), 130 coins under the truth. The first fence to catch it was the easy-numbers fence, in ten seconds, before the exact work ran — and the anchor side would have caught it even faster with no numbers at all: 'festival costs more than double ordinary, and 500 is barely double — where is the juice?'",
        ],
      },
    },
  ],

  terminology: [
    ["Estimate", "The rough answer, built from easy numbers BEFORE the exact work — a size, not a smaller version of the answer."],
    ["Fence", "The region an exact answer must land inside: a middle, a width, and a shape — two-sided, or one-sided at a wall or floor."],
    ["Written-before", "The rule that gives the fence its power: the estimate is written before the exact work exists, or it is dragged toward it."],
    ["Three-line move", "Estimate line, exact line, compare line — the ritual that makes every answer self-checking at birth."],
    ["Compare line", "The third line's one sentence: inside the fence (passed) or outside (stop, hunt) — always a word, never a feeling."],
    ["Easy numbers", "Numbers rounded to what the mind holds effortlessly — tens, fifties, hundreds, halves like 25 — the fence's posts."],
    ["Rounding direction", "The word said aloud with every rounding — up a little, down a little — because direction is where honesty lives."],
    ["Front-end", "The fastest two-sided fence: add the front digits as tens (63, 96, 72 fence at about 220) and let the tails be the width."],
    ["Place-value error", "The dropped-or-added digit that moves an answer tenfold — the error front-end fences exist to catch."],
    ["Anchor side", "The cheapest fence: one known number nearby, one question — more or less, and by roughly how much?"],
    ["Size word", "The fence's coarsest grade, spoken first: tens, hundreds or thousands — a pay envelope of 480 for a tens problem is refused in one syllable."],
    ["Order of magnitude", "The engineer's size word: which power of ten a number belongs to — a second and a minute are different worlds, not slow versions of each other."],
    ["Round toward the danger", "The direction discipline: at a wall, round the load up; at a floor, round the need up — the wish rounds the other way."],
    ["Wall fence", "A one-sided fence with legal force: at most 300 — the answer may land anywhere below, and never one unit above."],
    ["Floor fence", "The one-sided fence from below: at least 96 — built from easy numbers rounded down, so the truth cannot honestly sit under it."],
    ["Claim fence", "The fence run on OTHER people's numbers — quotes, prices, promised times — because fences catch claims exactly as they catch answers."],
    ["Estimate box", "The check page's fourth element: the three-line move, given a permanent home above every exact answer in the book."],
  ],

};
