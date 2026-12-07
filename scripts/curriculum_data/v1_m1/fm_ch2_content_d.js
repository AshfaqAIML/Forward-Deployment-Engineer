// Course 2 (fm) — Module 1 Chapter 2 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the verbs, the columns and the division. The first is the four verbs with their story cues and the 'each' direction test. The second is the columns at work — 144 − 57 with both borrows as ladder exchanges, and the reverse check rebuilding it. The third is division's two directions with the honest remainder and its two rounding decisions.",
    figures: [
      { number: "Figure 2.1", ref: "Lesson 1", note: "The four verbs (join, remove, repeat, share) with their symbols, cue words and one-line stall examples; the 'each' direction test in the middle (per-item given + total asked → multiply; total given + count asked → divide); estimate-compute-compare beneath." },
      { number: "Figure 2.2", ref: "Lesson 2", note: "144 − 57 in columns with both borrows drawn as ladder exchanges (one hundred → ten tens; one ten → ten ones), and the reverse 87 + 57 = 144 rebuilding the original — the round trip that proves the answer." },
      { number: "Figure 2.3", ref: "Lesson 3", note: "Division's two stories on one number (87 among 6 shops = 14 each, 3 over; 87 into bags of 6 = 14 bags, 3 loose), the reverse check 14 × 6 + 3 = 87, and the two remainder decisions (deliver: down; must cover: up)." },
    ],
    tables: [
      "One table supports this chapter: the two-step trace in Guided practice (the story / the named line / the estimate / the result) — the paper form of chained operations, and the ancestor of Chapter 3's order-of-operations working.",
    ],
  },

  practical: [
    "Run one full till by hand this week: three columns of amounts joined (points aligned, carries in writing), the float subtracted, the take reverse-checked — then compare with the machine's figure. The hand that can do it can also AUDIT the machine.",
    "The cue hunt: take any receipt or invoice and mark each line's operation verb — 'price × qty' (repeat), 'subtotal + tax' (join), 'amount tendered − total' (remove). Real documents are word problems that already happened.",
    "The remainder decision, twice: find one 'have' story (deliver, share out, fit into) and one 'need' story (must cover, buy enough for) in your own week, and state the rounding direction each demands — aloud, with the verb named.",
    "Estimate-compute-compare on three real sums: a shopping basket, a monthly total, a time budget. Five seconds of rounding before each; one sentence of comparison after. The rhythm, installed.",
    "The reverse-check ritual: every subtraction you write this week gets its addition written beside it. One week of discipline and the check starts writing itself in the head.",
  ],

  mistakes: [
    { mistake: "Adding without aligning positions — 4.20 + 12.5 + 31.3 written as 4.2 + 125 + 313.", why: "The digits are copied correctly but the columns drift: the points (or the ones) do not line up, so tenths join ones and the total inflates by a factor of ten somewhere. This is the money version of the 3,250 slide, and it is invisible to the eye that wrote it.", fix: "The layout rule, always: rewrite every amount with the same number of decimal places FIRST (12.50, 31.30), then align the points/ones before any digit is added. The alignment is a separate step, done before the arithmetic — never during." },
    { mistake: "The silent carry — 89 + 55 worked as '9 + 5 = 14, 8 + 5 = 13, so 1413.'", why: "The ones column correctly produced 14, but the carry was held in the head and dropped by the time the tens column was worked. The head is a busy place; unwritten carries do not survive the trip.", fix: "Carries are WRITTEN — the small digit above the next column, before that column is worked. The sentence spoken ('fourteen: one ten up, four stay') makes the carry an event; the writing makes it permanent." },
    { mistake: "Borrowing without the exchange sentence — 144 − 57 worked as '4 − 7 can't, so 7 − 4 = 3.'", why: "The beginner 'fixes' a bottom-heavy column by subtracting upwards — smaller-from-larger regardless of position — because the borrow feels like an illegal move. The answer looks plausible (83) and is silently wrong by 6.", fix: "The exchange sentence, spoken every time: '4 under 7: borrow one ten — fourteen minus seven is seven.' The borrow is legal because the ladder sets the exchange rate (one ten = ten ones). A said-aloud borrow cannot reverse itself." },
    { mistake: "Multiplying without carrying — 6 × 24 worked as '6 × 4 = 24, write 24; 6 × 2 = 12, write 12: 1224.'", why: "Each position's product is computed correctly and then written whole, as if columns could hold two digits. The 24 ones were never exchanged into 2 tens + 4 ones, so the tens column never received its due.", fix: "Same rule as addition, said aloud: '6 × 4 = 24 — four ones stay, two tens carry.' Then the tens column adds the carry before multiplying: '6 × 2 = 12, plus the 2, is 14.' Position arithmetic holds single digits per column; everything else travels." },
    { mistake: "Discarding the remainder — '250 ÷ 8 = 31.25, so 31 bundles... call it done.'", why: "The decimal answer is computed and then rounded to whichever whole feels tidy, without asking the story. 31.25 bundles of flyers is fine (2 flyers stay), but 31.25 PACKS when you must cover 250 bags leaves two customers empty-handed — the 'tidy' round-down was the wrong direction for a 'must cover' verb.", fix: "Name the remainder first (250 = 8 × 31 + 2), then let the story's verb choose: deliver/have → round down (31 bundles, 2 flyers stay); must cover/need → round up (32 packs, 6 spare). The direction is a decision about the world, made after the arithmetic, never inside it." },
    { mistake: "Two-step stories merged into one mental heap — the bags problem 'answered' as 144 ÷ 6.", why: "The subtract-then-divide chain is compressed into a single grab ('144... bags of 6... divide!'), skipping the sold rolls entirely. The intermediate state (87 remaining) lived only in the head, where it was never written and therefore never consulted.", fix: "One step per line, each line NAMED: 'remaining: 144 − 57 = 87' / 'bags: 87 ÷ 6 = 14 r 3.' The named line is the thread's anchor; the second step reads the paper, not the memory. Chapter 3's brackets and order rules are this discipline, formalised." },
  ],

  guided: [
    {
      title: "Activity 1 — The cue table, on your own stories (10 minutes)",
      text: "Write four one-line stories from your own week — one per operation — each containing its cue word, then name the operation for each in the operation-choice table below. The activity is done when all four rows pass the direction test (no 'each' left ambiguous).",
      tableNote: "Table 1 — My operation choices",
      headers: ["My story (one line)", "The cue word", "The verb", "The operation"],
      widths: [42, 18, 18, 22],
      rows: [
        ["(example: tea orders 3 boxes of 100 bags)", "boxes of", "repeat", "multiplication: 3 × 100 = 300"],
        ["(my join story)", "( )", "( )", "( )"],
        ["(my remove story)", "( )", "( )", "( )"],
        ["(my repeat story)", "( )", "( )", "( )"],
        ["(my share story)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished table as the chapter's first skill on paper: the story, the cue, the verb, the operation — four columns that turn reading into a lookup. When Chapter 3's expressions arrive, this table is what you will be parsing.",
    },
    {
      title: "Activity 2 — The columns, worked and proved (10 minutes)",
      text: "Work these three by hand, in columns, carries and borrows written and said: (a) 89 + 55; (b) 144 − 57; (c) 6 × 24. Estimate each first (≈ 150, ≈ 80, ≈ 150), and reverse-check (a) by subtraction and (b) by addition. The proof lines are part of the work — an unchecked answer is a draft.",
    },
    {
      title: "Activity 3 — The two-step trace (15 minutes, the chapter's artifact)",
      text: "Run two chained stories in the trace table, one line per step, every line named and estimated: the stall's afternoon bags (144 baked, 57 sold, bags of 6) and the wage day (6 hours at 12.50, 2 overtime at 18.75). Finish each with the reverse-check and the remainder/direction sentence where one applies.",
      tableNote: "Table 2 — My two-step traces",
      headers: ["The story's step", "The named line", "The estimate", "The result"],
      widths: [30, 30, 18, 22],
      rows: [
        ["(bags: rolls remaining)", "144 − 57 = 87", "≈ 80", "87 rolls"],
        ["(bags: bags for the afternoon)", "87 ÷ 6 = 14 r 3", "≈ 15", "14 bags, 3 loose"],
        ["(wage: regular hours)", "6 × 12.50 = 75.00", "≈ 6 × 12 = 72", "75.00"],
        ["(wage: overtime hours)", "2 × 18.75 = 37.50", "≈ 2 × 19 = 38", "37.50"],
        ["(wage: the day's total)", "75.00 + 37.50 = 112.50", "≈ 110", "112.50"],
      ],
      tableAfter: "Keep the finished table: the named-line trace is how every multi-step problem in this course is laid out — Chapter 3's one-line expressions are these rows compressed, and the brackets are the names made symbols. The paper holds the state; the head holds only the current step.",
    },
  ],

};
