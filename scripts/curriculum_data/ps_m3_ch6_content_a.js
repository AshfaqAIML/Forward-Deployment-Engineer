// Course 5 (ps) — Module 3 Chapter 6 content, part A: meta, objectives,
// familiar example, Lesson 1 (the gap and the neighbour walk).
// Arithmetic verified in scripts/ps_m3_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Patterns and Mathematical Reasoning",
    chapter: "Finding Missing Values",
    coverTitle: "Finding Missing Values",
    coverMeta: [
      "Module 3 — Patterns and Mathematical Reasoning · Chapter 6 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 2-5 — the certified rules walk into the stains",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 3, Chapter 6: Finding Missing Values · FDE Academy",
    intro: {
      para: "The market's pages arrive damaged. Ledgers take coffee; delivery notes tear; tallies smudge where the thumb rested — and the damage always takes a number, never the whole page. This chapter is the module's answer to its oldest recurring problem: a certified rule and a gap. A MISSING VALUE is a seat whose number is hidden, and the whole chapter teaches the two honest moves that fill it: COUNT THE GAPS between the readable numbers, and WALK THE RULE across them — the difference family walks by adding its certified difference into each gap; the ratio family walks by multiplying its certified ratio into each gap. The stain keeps its silence; the certified rule does the talking.",
      para2: "Thursday morning supplies the estate's specimens. Ben's roll ledger takes the coffee: 24, 48, __, 96, 120 — one seat hidden, two readable neighbours on either side, and the difference family's certified +24 walking straight through the stain: 48 + 24 = 72, and the stain hides 72. Rosa's delivery note tears in the middle of the pay strip: 3, 6, __, 12 — three coins a stop, certified, and the walk says 6 + 3 = 9: nine coins banked at stop three. And the followers page arrives with its middle smudged on a geometric strip: 1, 2, __, 8, 16 — ratio 2 certified at the readable pairs — and the multiplying walk says 2 × 2 = 4: the smudge hides 4. Three stains, two families, two verbs, one discipline.",
      para3: "Three lessons carry the chapter. Lesson 1 makes the gap a mathematical object: the missing term, the gap count between readable seats (the most-miscounted number in the market), and the neighbour walk for both families. Lesson 2 walks all three gap positions — the missing middle, the missing start (walked backwards), and the missing end (walked forwards) — plus the average trick, the difference family's shortcut for single middles, and the friendly-ratios hunt for ratio middles. Lesson 3 mounts Card 6 (the neighbour walk: count the gaps, walk the rule, check both ways), meets the market's real smudges — the torn float page, the two-sided check — and stands at the door of Chapter 7, where the rules stop filling gaps and start naming RELATIONSHIPS.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the chapter — missing value, gap count, and the neighbour walk — because a stain is a seat, a seat is reachable, and the walk is the certified rule doing the reaching.",
    workedIntro: "The worked examples run the damaged estate: the coffee-stained roll ledger walked from both sides; the torn pay note walked backwards to its missing start; and the followers page's smudged middle hunted by friendly ratios — plus the two-sided check run on every fill, the habit that makes a filled gap as trustworthy as a counted one.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a missing value is: a seat whose number is hidden by damage — a stain, a tear, a smudge.",
    "Count the gaps between readable seats honestly — the step between seat two and seat four is TWO gaps, not one.",
    "Walk the difference family's rule into a gap: 24, 48, __, 96 hides 72, because 48 + 24 = 72.",
    "Walk the ratio family's rule into a gap: 1, 2, __, 8 hides 4, because 2 × 2 = 4.",
    "Fill a missing middle, a missing start (walked backwards), and a missing end (walked forwards).",
    "Use the average trick for a difference-family single middle: 48 + 96 = 144, and 144 ÷ 2 = 72.",
    "Hunt ratio-family middles by friendly ratios: 3, __, 12 spans two gaps of ×2 (3 × 2 = 6, then 6 × 2 = 12).",
    "Run the two-sided check on every fill: walk the rebuilt strip left-to-right and right-to-left, and demand both walks land on every readable number.",
    "Say which family's verb fills which gap, and why the family chooser runs before any walk.",
    "Say honestly when a gap cannot be filled: two readable numbers with no certified rule between them.",
    "Mount Card 6 — the neighbour walk — and fill one real smudge from your own week with both checks run.",
  ],

  familiar: {
    paras: [
      "Thursday, six in the morning, and the week's paperwork takes its damage. Amara's coffee finds Ben's roll ledger — the week's crate stair 24, 48, 72, 96, 120 with seat three drowned — and the market's Saturday order still needs the whole page honest. An hour ago this was a recount: unstack the crates, count the rolls, rewrite the ledger. Tonight it is a walk: the stair is a difference-family member, certified at every readable pair (96 − 72... the readable pairs say +24 wherever two neighbours survive), and the certified +24 walks straight through the stain — 48 + 24 = 72 — the drowned seat reads 72, the page is whole again, and the coffee is only coffee.",
      "The morning's damage keeps coming, and the walks keep paying. Rosa's pay note tears — 3, 6, __, 12, the third stop's coins gone — and the certified +3 walks it: 6 + 3 = 9, the tear hides nine coins, and the check walks it home again: 9 + 3 = 12, seat four as written. The followers page arrives with its middle smudged — 1, 2, __, 8, 16, a ratio strip certified at every readable pair — and the multiplying walk fills it: 2 × 2 = 4, the smudge hides 4, and the check runs both ways: 4 × 2 = 8 on one side, 2 × 2 = 4 on the other. Dee, reading over the counter with her own stained reports in her bag, says the engineer's version: 'Every dataset I own has a hole in it. The ones that get fixed are the ones where the rule was written down BEFORE the coffee arrived.'",
      "Ben writes the chapter's law into the book's front page before the shutters open, because the morning taught it three times: 'THE GAP COUNT IS THE JOB'S HALF — count the gaps between readable seats, walk the certified rule into each one, and check the fill from both sides.' The law's second half is the chapter's discipline and its oldest trap: the gaps between seat two and seat four number TWO, not one — the stain hides a SEAT, not a step — and the walk that miscounts its gaps fills the stain with a number that fits no family and fails both checks. Count, walk, check: six words, and the market's damaged pages are readable again.",
    ],
    transition: "We begin where every gap begins: with the honest count of what is missing.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The gap, the honest count, and the neighbour walk",
      paras: [
        "This lesson makes the gap a mathematical object. The missing term and its seat, the gap count — the difference family's most-miscounted number — and the neighbour walk, run by both families' verbs: add the certified difference, or multiply the certified ratio.",
      ],
      concepts: [
        {
          term: "Missing value — a seat whose number is hidden",
          what: "A MISSING VALUE is a seat in a sequence whose number is hidden by damage: the coffee-stained ledger's seat three, the torn note's middle entry, the smudged follower count. The seat itself is perfectly intact — positions never stain — and that is the whole opening: the seat keeps its place, the family keeps its rule, and only the NUMBER is missing. In seat-talk: 'the term at position three is unknown' — and every tool the module has built says the next sentence: 'unknown to the page, not to the rule.'",
          why: "Because the market's pages damage by number, and the difference between a recount and a walk is the difference between an afternoon and an answer. A stain on a page with no rule means an unstacked Saturday (recount); the same stain on a certified member means a two-move fill. The missing value is also where the module's whole arc pays off at once: the family chooser (which verb walks), the identity card (the rule that walks), the position table (the seats that keep their places) — every card in the deck earns its keep filling one stain.",
          where: "Every stained, torn, smudged or water-damaged page the market owns; every missing receipt; every unreadable entry in a book that still matters.",
          connects: "Chapter 3's positions (the seats that never stain); the family chooser (which verb walks); Card 6 (the whole discipline carried).",
          how: "Say the stain in seat-talk, honestly: 'the roll ledger: first term 24, difference 24 certified at the readable pairs; the term at position three is unknown.' Every part of that sentence is a tool from the deck — the stain is already half-solved the moment it is said properly.",
        },
        {
          term: "The gap count — the most-miscounted number in the market",
          what: "THE GAP COUNT is the number of missing STEPS between two readable seats, and it is the walk's raw material: seat two to seat four spans TWO gaps (two steps of the rule), seat one to seat five spans FOUR, and the eye that counts SEATS instead of GAPS is the eye that fills stains wrongly. The honest method: the gap count between seat A and seat B is B minus A — 4 − 2 = 2 gaps; 5 − 1 = 4 gaps — because the seats, not the stains, decide the arithmetic, and the seats never stain.",
          why: "Because every wrong fill in the market traces to one of two causes — a walked rule that was never certified, or a miscounted gap — and the second is the honest solver's trap. The classic: 24, 48, __, 96 — the eye says 'one number is missing, so one gap', and fills it with 24 + 48 = 72 by accident of luck... but reads 24 to 96 as ONE gap of 72 and answers 48 + 72 = 120, a number that fits nothing. The truth: seat one to seat four spans 4 − 1 = 3 gaps, the three gaps carry 96 − 24 = 72, and each gap carries 72 ÷ 3 = 24 — the walk is the difference family's two-terms trick, run at gap-scale.",
          where: "The first move of every fill, before any rule walks; the difference family's every fill; the ratio family's every fill (gaps multiply instead of add).",
          connects: "Chapter 4's two-terms trick (the gap-scale version of the same law); the neighbour walk (next concept — the gap count's consumer); the off-by-one (Chapter 4's riser-count, the same trap in a different coat).",
          how: "Count honestly on the coffee ledger: 24, 48, __, 96 — readable seats one, two and four; the hidden seat is three; the gap count from seat two to seat four is 4 − 2 = 2 gaps — and the fill's arithmetic is decided by it: 96 − 48 = 48 across two gaps, 48 ÷ 2 = 24 each, and the fill is 48 + 24 = 72. Two gaps, two +24s, one honest 72.",
        },
        {
          term: "The neighbour walk — the difference family's verb",
          what: "THE NEIGHBOUR WALK, difference family's version: the certified difference walks seat by seat into the gap, one neighbour at a time. The coffee ledger: 24, 48, __, 96, 120 — from the left neighbour, 48 + 24 = 72, and the stain reads 72; from the right, 96 − 24 = 72, the same answer from the other side. The walk is honest exactly because it is small: one rule, one seat at a time, every step the same certified number — and it is the two-terms trick grown down to gap scale: the gaps carry the difference, the neighbours name it, the fill is the walked-into number.",
          why: "Because 'the rule walks' is the honest form of 'I am pretty sure it is 72' — the walk SHOWS its work in certified steps, and the showing is what makes the fill trustworthy enough to order Saturday stock on. The walk also refuses to overshoot: a solver leaping from 48 to 96 with one subtraction (96 − 48 = 48) and calling 48 'the difference' has forgotten the gap count, and the walk's seat-by-seat discipline is the built-in correction — the same off-by-one protection the riser check gives the jump.",
          where: "Every difference-family gap: stained ledgers, torn notes, smudged tallies, any missing seat between readable ones.",
          connects: "The certified difference (the walk's fuel — uncertified rules do not walk); the two-sided check (Lesson 2 — the walk run from both ends); the ratio walk (next concept — the other verb).",
          how: "Walk the coffee ledger from both sides, aloud: from the left — 48 + 24 = 72; from the right — 96 − 24 = 72. Both walks land on the same number at seat three, the fill is certified twice, and the two agreements are exactly what the two-sided check demands of every fill the chapter makes.",
        },
        {
          term: "The ratio walk — the multiplying family's verb",
          what: "THE RATIO WALK is the neighbour walk's multiplying twin: the certified ratio walks seat by seat into the gap, one neighbour at a time. The smudged followers page: 1, 2, __, 8, 16 — ratio 2 certified at every readable pair — and the walk says 2 × 2 = 4, the smudge hides 4; from the other side, 8 ÷ 2 = 4... division is the backwards walk of a multiplying rule, and both directions land on 4. The jug's stained page: 12, __, 3 — ratio one half certified — walks 12 × one half = 6, and the stain hides 6 litres. One family, one verb: the difference family's gaps are ADDITIONAL, the ratio family's gaps are MULTIPLYING, and the chooser decides which verb walks before any walking happens.",
          why: "Because the two verbs fill the same-shaped stains with different-shaped arithmetic, and the mix-up is the chapter's most expensive habit: the stain in a doubling strip filled by adding (2 × 2 = 4 is honest; 2 + 2 = 4 is the same number by two honest wrongs cancelling — a coincidence the next gap will not repeat) is the fill that looks right once and then walks the rest of the strip wrong. The ratio walk also meets the family's own special honesty: the backwards walk divides — 8 ÷ 2 = 4 — and the fill that survives forward-multiplying and backward-dividing is the fill that survives both checks.",
          where: "Every ratio-family gap: smudged follower pages, torn sharing notes, stained halving strips.",
          connects: "The family chooser (which verb walks — the first move, always); the two-sided check (multiply forward, divide backward); Chapter 4's checkpoint (the certification that must precede the walk).",
          how: "Walk the followers smudge both ways: forward — 2 × 2 = 4; backward — 8 ÷ 2 = 4; both walks land on 4, and the smudge is filled. Then the jug's stain: 12, __, 3 — forward: 12 × one half = 6; backward: 3 × 2 = 6 — both land on 6 litres, and the fill is twice-certified, which is the only kind of fill this chapter trusts.",
        },
      ],
      figure: {
        file: "ps_m3_ch6_fig1_gap.png",
        caption: "Figure 3.16 — The gap and the walks: the coffee ledger drawn as a five-seat table with seat three drowned (24, 48, __, 96, 120) — the gap count called out between the readable seats (seat two to seat four: 4 − 2 = 2 gaps, carrying 96 − 48 = 48, each gap 48 ÷ 2 = 24); the difference walk running from the left neighbour (48 + 24 = 72) and from the right (96 − 24 = 72), both landing on the filled 72; and the ratio walk panel — the smudged followers page 1, 2, __, 8, 16 walked forward (2 × 2 = 4) and backward (8 ÷ 2 = 4), both landing on the filled 4 — the two families' verbs written on the two doorposts of the gap.",
        reading: [
          "Reading the picture: the left panel is the stained table itself — the drowned seat drawn as a hole with its position number still standing above it, because positions never stain.",
          "Read the middle panel as the difference walk: two arrows entering the gap from both sides, each carrying its certified +24, meeting at the filled 72 — and the gap count printed between the seats with its subtraction shown (4 − 2 = 2).",
          "Use the right panel as the other verb: the smudged ratio strip with the forward arrow multiplying (2 × 2 = 4) and the backward arrow dividing (8 ÷ 2 = 4), the two walks meeting at the filled 4 — the chapter's two families, one discipline, both landing twice.",
        ],
      },
      exercise: {
        title: "Exercise — Count, walk, fill",
        task: "Part one: count the gaps honestly, then fill by the difference walk: (a) 24, 48, __, 96, 120; (b) 12, __, 36, 48; (c) 5, 10, __, 20. Part two: fill by the ratio walk, both directions: (a) 1, 2, __, 8; (b) 12, __, 3; (c) 3, __, 12, 24. Part three: one stain arrives with no certified rule — 7, __, 31, and nothing else. Say what the honest page does with it.",
        hint: "Part one: gap counts first: (a) seat two to seat four is two gaps; (b) seat one to seat three is two gaps; (c) seat two to seat four is two gaps — then walk the difference from either neighbour. Part two: certify the ratio at the readable pairs first, then multiply forward and divide backward. Part three: two readable numbers with two gaps and no rule — the honest verdict is the oldest one in the book.",
        solution: [
          "The difference walks: (a) 24, 48, __, 96 — gap count 4 − 2 = 2; the fill: 48 + 24 = 72, checked from the right: 96 − 24 = 72 — the stain hides 72. (b) 12, __, 36 — gap count 3 − 1 = 2; the gaps carry 36 − 12 = 24, each 24 ÷ 2 = 12; the fill: 12 + 12 = 24, checked from the right: 36 − 12 = 24 — the stain hides 24. (c) 5, 10, __, 20 — gap count 4 − 2 = 2; the gaps carry 20 − 10 = 10, each 10 ÷ 2 = 5; the fill: 10 + 5 = 15, checked: 20 − 5 = 15 — the stain hides 15.",
          "The ratio walks: (a) 1, 2, __, 8 — ratio 2 certified (2 ÷ 1 = 2, 8 to 4... walk it: forward 2 × 2 = 4, backward 8 ÷ 2 = 4) — the smudge hides 4. (b) 12, __, 3 — ratio one half certified (the readable neighbours agree with the jug's law): forward 12 × one half = 6, backward 3 × 2 = 6 — the stain hides 6 litres. (c) 3, __, 12, 24 — ratio 2 certified at the far pair (24 ÷ 12 = 2) and walked: forward 3 × 2 = 6, then 6 × 2 = 12 ✓; backward 12 ÷ 2 = 6 — the stain hides 6.",
          "The unfillable stain, honestly: 7, __, 31 — two readable numbers, two gaps, and NO certified rule anywhere on the page: no readable pair to certify a difference, none to certify a ratio. The honest verdict is Chapter 1's oldest: 'a table of facts, not a table of rules' — the fill could be anything the gaps allow (the two gaps carry 31 − 7 = 24 in total, but 24 could walk as 24 ÷ 2 = 12 each — 7, 19, 31 — or any other split, and every split is as legal as every other). The honest page writes: 'gap, no certified rule, no honest fill' — and asks the world for one more readable number, which is the market's oldest remedy.",
        ],
      },
    },
  ],

};
