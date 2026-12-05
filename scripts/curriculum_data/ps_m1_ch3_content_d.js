// Course 5 (ps) — Module 1 Chapter 3 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the pull, the sort and the plan. The first empties Rosa's note onto a two-column list — prose to lines, units on all, the radio sentence off the page. The second aims the unknown column — wanted on top, helpers chained, the distractor in its bay, the hole circled with its two legal exits. The third makes the list move: the chain as a ladder, the book's lines 2 and 3 filled, and the re-read's tally.",
    figures: [
      { number: "Figure 1.7", ref: "Lesson 1", note: "The pull: Rosa's note (prose, mood, a double-barrelled sentence) becoming eight known lines with units, the radio sentence crossed out, the wanted unknown opening the right column — and the unit rule printed along the bottom." },
      { number: "Figure 1.8", ref: "Lesson 2", note: "The sort: the wanted unknown aimed (yes-or-no), the helper chain in dependency order (packs × 3 kg → juice weight; 300 − 240 → room), the distractor marked and kept (the 14 kg bag), and the missing fact's hole with ASK or MEASURE printed as the exits." },
      { number: "Figure 1.9", ref: "Lesson 3", note: "The work: the chain read as a plan (ask the pack count first — it is the only runnable link), the book's lines 2 and 3 filled with sources and marks, and the re-read's tally — six lines eaten, five idle." },
    ],
    tables: [
      "A reading order for the pictures: Figure 1.7 until the pull is mechanical (sentence in, line out, unit on); Figure 1.8 when the page is full (aim the column, chain the helpers, trace the distractors); Figure 1.9 before starting (read the first step off the chain) and after (tally the eaten lines).",
      "The three figures mirror the chapter's three lessons — hunt, sort, work — and a learner rebuilding the chapter later should redraw them from memory in that order; the redraw is the understanding test.",
    ],
  },

  practical: [
    "Rule two columns for the next request you receive — KNOWN | UNKNOWN on any scrap of paper — and hunt its facts onto the left side before you answer anything.",
    "Say the unit out loud for every line you write this week: '240 kilograms', '12 minutes', '8 kilograms a crate' — no bare numbers, all week, until it is reflex.",
    "Run one trace today: from your wanted unknown, walk the chains back and mark every fact they skip — the distractors of your own page, caught honestly.",
    "When a chain stops at a hole, use the rule in the room: name the hole in one sentence — 'I need one number: the pack count' — and ask it or measure it the same hour.",
    "Mark every 'about' on your lists as an estimate, and give each one its measurement appointment — the chest's 23 bottles was found by a count that an unmarked 'about 24' would have skipped.",
  ],

  mistakes: [
    {
      mistake: "Reading the note for the story only",
      why: "Prose reads like prose — the eyes follow the narrative and slide over the folded facts, especially the second fact in a double-barrelled sentence.",
      fix: "Two reads: once for the story, once with the hunt — sentence by sentence, 'is there a fact in here?' — one line per fact.",
    },
    {
      mistake: "Bare numbers on the list",
      why: "The number feels complete ('van at 240') and the unit feels like typing — until tomorrow's reader meets a 240 that could be anything.",
      fix: "The unit rule: no line is finished without its unit — '240 kg loaded'. A line that cannot name a unit was a mood, not a fact.",
    },
    {
      mistake: "Putting everything into the known column",
      why: "True facts feel trustworthy, and the hunt feels wasteful to interrupt — so the 14 kg bag and the radio both get lines and the page drowns.",
      fix: "Facts earn lines; moods do not; and true-but-unused facts get marked idle by the trace — the page stays aimed at the wanted.",
    },
    {
      mistake: "Treating the helper as an error or a detour",
      why: "Nobody asked for the 60 kg of room, so the beginner either skips it (and cannot proceed) or apologises for it (and computes it badly).",
      fix: "Helpers are the road: name them on the list, build them in dependency order, and let the wanted eat them at the end.",
    },
    {
      mistake: "Guessing the missing fact to keep moving",
      why: "The ask feels slow, the guess feels fast — and one guessed pack count poisons the juice weight, the fit test and the promise with it.",
      fix: "Two legal exits only: ask the person who knows, or measure the world that holds it — and a guessed 'about' gets marked as an estimate, measured before it matters.",
    },
    {
      mistake: "Waiting for the perfect list",
      why: "The hunt is comfortable and the solving is risky — so the page grows and grows while no link ever runs.",
      fix: "The enough-to-start rule: hunt until one link can run, run it, and let the solving surface the rest — perfect lists are written by finishing.",
    },
  ],

  guided: [
    {
      title: "Guided activity 1 — The pull, on your own post",
      text: "Take a real message you received this week (a delivery note, a ticket, a request). Two reads: story, then hunt. Rule your two columns and pull every fact onto the left, one line per fact, units worn, double-barrels split. Open the right column with the wanted unknown (Chapter 2's underline feeds it). Count at the end: how many sentences, how many facts, how many moods? The ratio is the note's true shape.",
    },
    {
      title: "Guided activity 2 — The aim and the trace",
      text: "Using your own list from activity 1: name the wanted unknown with its unit on top; chain the helpers beneath it in dependency order; then trace from the wanted back through the chains and mark every fact the chains skip. For each skipped fact, ask the honest question — distractor (true, serving another question) or noise (was never a fact)? Write the mark next to the line. The aimed page is the deliverable; the marks are the proof you aimed.",
      tableNote: "A completed aimed page for the van question (adapt with your own list)",
      headers: ["KNOWN (unit, source)", "Eaten by the chain?", "UNKNOWN (in order)"],
      rows: [
        ["van at 240 kg (measured)", "✓ in the subtraction", "MORE CRATES — wanted, unit: crates"],
        ["limit 300 kg (rule: plate)", "✓ in the subtraction", "room remaining — helper 1"],
        ["roll crate 8 kg (rule)", "✓ in the division", "whole-crate rule — helper 2 (a rule, not a number)"],
        ["bun tray 4 kg (rule)", "· idle until the follow-up", "the fit test — the wanted's last helper"],
        ["juice pack 3 kg (rule)", "· idle for this question", ""],
        ["Rosa's distances, 12 min (measured)", "· idle — a different question", ""],
      ],
      tableAfter: "Read the middle column: four ticks, two dots — the question's true shape, measured in lines. The tray line's dot became a tick the moment Mr. Osei asked his follow-up; lists are living pages.",
    },
    {
      title: "Guided activity 3 — The hole and the two exits",
      text: "Find one real missing fact this week — a chain that stops at a line nobody wrote. Do the dry-run on paper so the hole is NAMEABLE ('I need the pack count', not 'something is missing'). Then cure it by the rule: ask the person who knows, or measure the thing that holds it — within the hour, while the chain is still warm. Write the cure's answer onto the list with its unit and source, and watch the chain complete itself. One hole, honestly named and legally cured, is the week's whole lesson.",
    },
  ],

};
