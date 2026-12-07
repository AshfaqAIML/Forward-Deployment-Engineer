// Course 2 (fm) — Module 1 Chapter 1 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures carry the chapter, and they are the alphabet and the table. The first is the ten digits and the street they live on — the alphabet of amounts, the number line, the odd/even houses. The second is place value itself: 4,307 pinned in the four-column table, the ten-times ladder beside it, and the near-disaster strip below.",
    figures: [
      { number: "Figure 1.1", ref: "Lesson 1", note: "The ten digits (0-9, the zero drawn apart as the placeholder-guard), the number line as the stall's street with odd and even houses alternating, and the last-digit rule that settles odd/even without counting." },
      { number: "Figure 1.2", ref: "Lesson 2", note: "The number 4,307 in the four-column table (thousands/hundreds/tens/ones), each digit's value beneath (4,000 + 300 + 0 + 7), the ten-times ladder (1 → 10 → 100 → 1,000), and the 3,250-read-as-325 slide below — every digit one position short." },
    ],
    tables: [
      "One table supports this chapter: the place-value dissection in Guided practice (the number / its four positions / the pieces' sum) — the dissection habit's receipt, run on the learner's own counts.",
    ],
  },

  practical: [
    "Run Monday's stock count with read-back: every amount written with its separator, dissected once in the margin, and read aloud ('three thousand — two hundred fifty') before it goes on the order. The ear catches the slide the eye forgives.",
    "Dictation drill, five minutes, twice this week: someone reads numbers from a bill or a price list aloud in families; you write them with separators; then swap roles. The stock-sheet skill is dictation both ways.",
    "Take any invoice or receipt from the house and dissect its three largest numbers into positions — say the empty positions aloud. Dissecting strangers' numbers is faster training than dissecting your own.",
    "Round the week's three biggest counts (spend, steps, minutes) to the nearest ten, hundred and thousand respectively, and say the deciding digit and direction each time. Estimation's engine, idling warm.",
    "Place the household's five most-quoted numbers (a rent, a salary, a phone number's first block) on a drawn number line, and note which are neighbours and which live districts apart. The street, made domestic.",
  ],

  mistakes: [
    { mistake: "Reading 3,250 as 'three hundred twenty-five' — the slide.", why: "The eye grabs the digit shapes and skips the positions; the comma (or its absence) goes unread, and every digit silently slides one place left in value. This is the assistant's near-disaster: an order 2,925 cable ties short, caught only by luck or read-back.", fix: "The read-back ritual: every important number is spoken in families before it is sent or believed. 'Three thousand — two hundred fifty' cannot be misheard as 'three hundred twenty-five.' The ear is the check the eye cannot be." },
    { mistake: "Writing the separator from the left — 32,50 for 3,250.", why: "Counting digits from the left means the groups form before you know the number's length, so the first group gets too many or too few digits. 32,50 looks possible to a tired eye and reads as nothing at all.", fix: "Count from the right, always: write the full number, then walk three digits from the ones end and drop the comma: 3250 → 3,250. The right end is anchored (the ones never move); the left end is where you are still counting." },
    { mistake: "Skipping the empty position — dissecting 4,307 as '4 thousands, 3 hundreds, 7 ones.'", why: "The zero looks like nothing, so it is not said; but the dissection with a hole trains the eye to skip gaps, and the next number's gap may hold a real digit. The habit of silence around empties is the slide's accomplice.", fix: "Say every position, empties aloud: 'four thousands, three hundreds, ZERO tens, seven ones.' The spoken zero pins the layout exactly as strongly as a spoken 9 — the position exists whether or not it is busy." },
    { mistake: "Comparing by digit size instead of position — '972 beats 1,001 because 9 is bigger than 1.'", why: "The leftmost digits look like the 'important' ones, so the bigger first digit feels like the bigger number. But the positions are ordered: a digit further left is worth at least ten of any digit to its right, no matter the symbols.", fix: "Digit count first: more positions wins, full stop (1,001 has four, 972 has three — done). Equal counts: scan left to right and let the FIRST disagreement decide. The procedure replaces the feeling, and the procedure cannot be fooled by nines." },
    { mistake: "Rounding by mood — '3,250 to the nearest thousand is 3,500.'", why: "Rounding feels like choosing a nicer number, so the hand drifts toward something that 'looks rounder' rather than nearest. But rounding is a fixed rule with a threshold: the digit one position right of the target decides, 5-up, 4-down.", fix: "Name the target, name the deciding digit, then act: 'nearest thousand — the hundreds digit is 2 — down — 3,000.' Three spoken steps, no taste involved. The borderline case (exactly 5) goes up by agreement, and saying 'by agreement' keeps the rule honest." },
    { mistake: "Treating zero as 'nothing, skip it' — 407 read as 47.", why: "Zero holds no count, so the beginner drops it mentally; but its job is not to count, it is to HOLD PLACE. Drop the placeholder and every digit behind it slides one position — 407's four hundreds collapse to four tens.", fix: "Give the zero its job description: 'the 0 guards the tens position.' Write the pair side by side once (407 vs 47) and name the difference aloud: 'three hundred sixty — the value the zero was guarding.' A guard praised is a guard kept." },
  ],

  guided: [
    {
      title: "Activity 1 — The dissection table, on your own counts (10 minutes)",
      text: "Choose three numbers from your own week — a bank balance, a step count, a price. Run each through the dissection table below: all four positions, empties said aloud, the pieces summed back as a check. The activity is done when all three rows round-trip: the pieces rebuild the number exactly.",
      tableNote: "Table 1 — My dissection table",
      headers: ["The number", "Thousands", "Hundreds", "Tens", "Ones", "The pieces sum back"],
      widths: [18, 14, 14, 12, 12, 30],
      rows: [
        ["(example: 4,307)", "4 (4,000)", "3 (300)", "0", "7", "4,000 + 300 + 0 + 7 = 4,307 ✓"],
        ["(my number 1)", "( )", "( )", "( )", "( )", "(sum and check)"],
        ["(my number 2)", "( )", "( )", "( )", "( )", "(sum and check)"],
        ["(my number 3)", "( )", "( )", "( )", "( )", "(sum and check)"],
      ],
      tableAfter: "Read the finished table as the habit's receipt: every digit pinned to a position by name, every number rebuilt from its pieces. The next chapter's column arithmetic is this table with work attached — the dissection is literally the layout the operations will stand on.",
    },
    {
      title: "Activity 2 — Dictation both ways (10 minutes)",
      text: "With a partner or a phone's voice recorder: read five numbers aloud in families (pause at the comma), then have them read five back for you to write with separators. Check each other's work by dissection — not by 'looks right.' The exercise trains the two directions of every real stock-sheet conversation, and the pause is the product: the pause IS the comma, spoken.",
    },
    {
      title: "Activity 3 — The comparison scan, run on a real discrepancy (15 minutes, the chapter's artifact)",
      text: "Find (or invent honestly) a pair of near-twin numbers from your own paper trail — two recount totals, a quote and an invoice, this month's and last month's meter reading. Run the comparison scan on the pair: digit counts, then left-to-right, then name the deciding position and compute the gap. Finish with the error's home: 'they disagree by [gap], in the [position] position.'",
      tableNote: "Table 2 — My comparison scan",
      headers: ["The pair", "Digit counts", "Deciding position", "The gap", "Plain words"],
      widths: [26, 14, 20, 12, 28],
      rows: [
        ["(4,307 vs 4,370)", "4 = 4", "the tens (0 vs 7)", "63", "4,307 smaller — differ in tens and ones"],
        ["(my pair 1)", "( )", "( )", "( )", "(one sentence)"],
        ["(my pair 2)", "( )", "( )", "( )", "(one sentence)"],
      ],
      tableAfter: "Keep the finished table: the scan it records is the debugging skill of the whole course — not 'the numbers disagree,' but where, and by how much. When Chapter 2's arithmetic produces a wrong total, this same scan finds the column the error lives in.",
    },
  ],

};
