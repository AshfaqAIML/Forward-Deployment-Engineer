// Course 2 (fm) — Module 1 Chapter 1 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the touch, the costume and the matching. The first is counting as one-to-one matching — each thing once, one word per touch, the last word the answer, the ladder running off the page. The second is the idea/sign split — one amount in five costumes, the tally card at work, the sign that travels. The third is comparison without arithmetic — coins onto rolls, leftovers as the difference, the ordered row, and the line's first sketch.",
    figures: [
      { number: "Figure 1.1", ref: "Lesson 1", note: "The touch: the tray of twelve rolls, each touched once, words in order; the last-word rule; three routes, one twelve; the counting ladder 1, 2, 3, ... with its arrow of endlessness." },
      { number: "Figure 1.2", ref: "Lesson 2", note: "The idea and the sign: twelve (the amount) in five costumes (twelve, 12, XII, a dozen, tally); the tally card bundling by fives; the travel-test — the card carrying the amount while the tray is gone." },
      { number: "Figure 1.3", ref: "Lesson 3", note: "Matching comparison: coins onto rolls (equal, proven); the two unmatched rolls as the difference ('more by two, fewer by two'); the ordered row 3, 5, 8, 12; the line's first sketch with the endless arrow." },
    ],
    tables: [
      "One table supports this chapter: the count record in Guided practice (the group / the pattern used / the count / the verify route) — the touch-craft receipted, the order-does-not-matter guarantee tested on every row.",
    ],
  },

  practical: [
    "Count three real groups this week with the touch-craft, pattern named first — a drawer, a shelf, a download list — and write each count on a card in two costumes (word and digits). The card is the record; the head is not the storage.",
    "Keep one tally for a full day — every cup of tea, every customer, every step through a door — strokes in fives, read aloud in bundles at the end, verified once by re-count. The first written mathematics, run live.",
    "Run one matching settlement: two real groups (coins and items, cups and guests) matched thing-to-thing, the verdict spoken with both readings if there is a gap. Comparison without arithmetic — the proof, not the guess.",
    "The travel-test, once for real: record a count, put the things away, and answer the next day from the card alone — then say what the card did. The sign's power, personally met.",
    "Sketch the line by hand: evenly spaced marks from 1, three of your own counts placed on it, one comparison read by position. Keep the sketch — Chapter 6 will finish it, and you will finish it with them.",
  ],

  mistakes: [
    { mistake: "The racing word: counting aloud faster than the hand touches — '...ten, eleven, twelve!' with eleven rolls.", why: "The words and the touches come apart: the mouth runs ahead (or drops behind), and the last word said is no longer attached to a finished matching. The count is off by exactly the drift — often by one, the classic 'off-by-one' that plagues beginners and programmers alike.", fix: "The craft's rule, absolute: THE HAND LEADS, THE WORD FOLLOWS — one touch, then one word, never a word waiting for its touch. If the mouth raced, the count restarts from the beginning (a restart is honest; a patch is not). Slow and exact now is fast and right later." },
    { mistake: "The double-touch: the hand wobbles back to a counted roll — 'four, five' on the same thing.", why: "Without a pattern, the eye loses track of which things are done: the hand drifts back to a familiar spot and the same roll joins the count twice. The total runs high by the number of double-touches — invisible to the counter at the time.", fix: "Two guards, either or both: a PATTERN chosen before counting (rows left to right, top to bottom — the pattern shows what is done), or MOVEMENT (each counted thing pushed aside, slid to a second pile, or crossed off a list — done and not-done never mix). The counted pile and the uncounted pile are the pattern, made physical." },
    { mistake: "Treating the costume as the thing: 'XII is a different number from twelve.'", why: "The sign and the amount are fused in the beginner's mind, so every new costume looks like a new number — and decoding feels like arithmetic instead of translation. The clock's IV, the contract's 'four' and the receipt's 4 become three mysteries instead of one amount in three clothes.", fix: "The sorting test, run on any suspicious sign: translate it — 'XII: ten and two: twelve; the receipt says 12: twelve' — the same amount, two costumes. The NUMBER is what all the costumes mean; the numeral is the clothing. Drill translation both ways until the costume is seen through instantly." },
    { mistake: "The guessed comparison: 'that tray looks bigger, so it has more.'", why: "Size, density and arrangement fool the eye: a crowded tray of ten can look 'more' than a spread-out tray of eight — arrangement masquerading as amount. Comparison by impression is exactly what the matching craft exists to replace.", fix: "Match, don't eyeball: pair thing-to-thing (or count both and compare the counts), and let the finish line speak — equal, more by n, fewer by n. 'Looks bigger' is a hypothesis; the matching is the test. The trader who counts beats the trader who squints." },
    { mistake: "The head-held count: not writing it down — 'I'll remember: twelve.'", why: "The count survives in the head only until the next thought, and the stall's day is many thoughts. The unrecorded count is lost, then re-guessed ('was it twelve? fourteen?') — and the guess wears the costume of certainty.", fix: "The tally or the card, immediately: the count is written the moment it is found — one stroke per thing if the count is live, a numeral if it is a total. 'The count lives on the card, not in a head' is the habit; the shepherd's gate-stone and the stall's stock card are its proof of service." },
    { mistake: "Stopping one rung short of the ladder's nature: 'a million is the biggest number I know.'", why: "The biggest number NAMED feels like the biggest number THERE — the ladder's endlessness is not yet owned. The belief is harmless at the stall and fatal in the machine's world, where counts grow past every named comfort (Course 1's data files outnumber any 'biggest' a learner brings).", fix: "The endlessness test, played once and remembered: any candidate plus one beats it — a trillion and one beats a trillion; a googol and one beats a googol — so no number is last, ever. The ladder starts at one and runs forever; the arrow on every number line from Chapter 6 onward is this fact, drawn." },
  ],

  guided: [
    {
      title: "Activity 1 — Three routes, one answer (10 minutes)",
      text: "Count one real group (a tray, a drawer, a handful) three ways: rows, columns, and removal — the pattern named before each count, the last word held as the answer each time. The activity is done when all three routes agree or the mismatch is found and a re-count settles it.",
      tableNote: "Table 1 — My three-route count",
      headers: ["The route (pattern first)", "The last word said", "Agrees?"],
      widths: [42, 28, 30],
      rows: [
        ["(rows, left to right)", "( )", "( )"],
        ["(columns, top to bottom)", "( )", "( )"],
        ["(removal — each thing moved once)", "( )", "( )"],
        ["(the group, written in 2 costumes)", "(word) · (digits)", ""],
      ],
      tableAfter: "Read the finished table as the guarantee made personal: three different pairings of words and things, one count — the amount belongs to the group. If a route disagreed, the re-count found a skip or a double-touch: the craft, correcting itself exactly as designed.",
    },
    {
      title: "Activity 2 — The tally day (a full day, two minutes at a time)",
      text: "Choose one live count (cups, customers, messages) and tally it all day: one stroke per thing, the fifth stroke crossing each bundle. At day's end: read the card aloud in fives, verify once by re-counting strokes, and record the total in two costumes. The tally is the chapter's discipline in miniature — the record made as the world happens.",
    },
    {
      title: "Activity 3 — The count record (15 minutes, the chapter's artifact)",
      text: "Count five real groups with the full craft — pattern named, touch-discipline, count written, one re-count by a different route as verification — and record each in the table. Close with the matching row: two of your groups matched thing-to-thing, the verdict spoken (equal, or the gap with both readings).",
      tableNote: "Table 2 — My count record",
      headers: ["The group", "The pattern used", "The count (word · digits)", "Verified by"],
      widths: [28, 26, 28, 18],
      rows: [
        ["(example: the tray)", "rows, L→R", "twelve · 12", "removal"],
        ["(my group 1)", "( )", "( )", "( )"],
        ["(my group 2)", "( )", "( )", "( )"],
        ["(my group 3)", "( )", "( )", "( )"],
        ["(my group 4)", "( )", "( )", "( )"],
        ["(my group 5)", "( )", "( )", "( )"],
        ["(matching: group ___ vs ___)", "(verdict: equal / gap of ___, both readings)", "", ""],
      ],
      tableAfter: "Keep the finished record: five counts receipted, one matching settled — the chapter's whole craft on one page. Chapter 2 adds zero and the whole numbers, and your count record becomes the first page of the course's number universe.",
    },
  ],

};
