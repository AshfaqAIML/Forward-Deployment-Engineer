// Course 5 (ps) — Module 1 Chapter 2 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the find, the unit and the ownership. The first hunts a question out of its paragraph and shelves the five asking words with the answer-shapes they drag. The second feeds one fact set to three siblings and draws the unit bridge and the wrong-question fork. The third makes the question yours — the retell, the variant garden, the coat opened and the numbered reply.",
    figures: [
      { number: "Figure 1.4", ref: "Lesson 1", note: "The hunt: Rosa's note with its setting faded and its question boxed ('how long…?'), the asking word circled, the unit named (minutes); the five asking words on their shelf; and the rule — no arithmetic before the underline." },
      { number: "Figure 1.5", ref: "Lesson 2", note: "The unit and the siblings: one fact set (120 rolls) feeding total (×), left (−) and each (÷); the unit bridge (120 ÷ 24 = 5 crates, with the return lane marked); and the fork where '120 rolls' loses to '5 crates'." },
      { number: "Figure 1.6", ref: "Lesson 3", note: "The ownership: the retell (shorter, or not yet understood); three variants blooming from one fact set (crates · coins · hours); the trench coat opened into a numbered list, and the numbered reply beneath it." },
    ],
    tables: [
      "A reading order for the pictures: Figure 1.4 first, until the hunt is reflexive (question sentence, asking word, unit — in that order); Figure 1.5 when the facts are on the table (which sibling? which bridge?); Figure 1.6 before any reply is written (retell, then variants or the list, then the numbered answer).",
      "The figures also double as a marking guide for the exercises: a correct answer that fails the unit check fails the chapter — and the pictures show exactly which guard was skipped.",
    ],
  },

  practical: [
    "Make the underline physical today: before you answer any request, underline the question sentence (on paper, or retype it into your reply first) and circle the asking word — ten seconds, every time.",
    "Name the unit out loud before solving: 'this answer wears minutes' or 'this answer wears crates' — saying it forces the question to declare itself.",
    "Answer the next bundled message as a numbered list — '(1) … (2) …' — each answer in the question's order, each wearing its own unit.",
    "Open one trench coat this week: take a vague request you received, write the three questions it could mean, and send the list back — the menu costs two minutes and saves mornings.",
    "Run the unit check on everything you send today: does my answer wear the asked unit, and does its size make sense? Five seconds at the send button, and the 120-rolls mornings stop happening.",
  ],

  mistakes: [
    {
      mistake: "Answering the setting instead of the question",
      why: "The paragraph's numbers are loud and near; the question sentence is one quiet line at the end, and the busy mind grabs what it sees first.",
      fix: "Hunt before computing: read once for the story, then find the one sentence that could be answered with a number — and underline it.",
    },
    {
      mistake: "Skipping the underline when the question 'looks easy'",
      why: "Easy questions train the skip: no underline needed when the ask is obvious — until the day the obvious ask was a sibling in disguise.",
      fix: "No arithmetic before the underline, no exceptions — the habit only protects on the days it feels unnecessary.",
    },
    {
      mistake: "Shipping the right number in the wrong unit",
      why: "The number feels finished the moment the arithmetic works; the unit feels like decoration, not part of the answer.",
      fix: "The unit rule is absolute: does my answer wear the asked unit? 120 rolls where crates were asked is a wrong answer, not a nearly-right one.",
    },
    {
      mistake: "Solving the sibling that was not asked",
      why: "Total, left and each share the same facts, so the solver computes whichever sibling the numbers suggest first — usually multiplication.",
      fix: "Name the sibling out loud after the underline: 'this is a LEFT question' — then let the name pick the operation.",
    },
    {
      mistake: "Guessing which question a vague request meant",
      why: "Asking feels like stalling, and guessing feels like initiative — until a morning of work lands on the wrong secret question.",
      fix: "Open the coat: write the three questions it could mean and send the list back; the asker points, and the fog becomes a menu.",
    },
    {
      mistake: "Blending two answers into one paragraph",
      why: "The asker bundled two questions, so the solver bundles two answers — and the crates and the coins swim together into one unreadable soup.",
      fix: "Answer in order, one line per question, numbered, each wearing its unit: '(1) 5 crates · (2) 96 coins.'",
    },
  ],

  guided: [
    {
      title: "Guided activity 1 — The hunt, on real messages",
      text: "Collect three real messages or requests you received this week (blur names if you like). For each: underline the question sentence, circle the asking word, name the unit, and retell in ten words. If a message hides no question at all (a statement in disguise — 'we need more stock'), write the question it implies. Three hunts, ten minutes, and the reflex begins.",
    },
    {
      title: "Guided activity 2 — The sibling table",
      text: "Take one fact set from your own life — a week's shopping list, a phone's battery numbers, a school bag's books — and build the full sibling table: total, left, each. Write each sibling as a real question with its asking word and unit, answer all three, and check each answer wears its unit. The table is the fastest way to feel how one fact set breeds a family of honest questions.",
      tableNote: "A completed sibling table for the stall's rolls (adapt with your own fact set)",
      headers: ["Sibling", "The question (word + unit)", "The arithmetic", "The answer, wearing its unit"],
      rows: [
        ["Total", "HOW MANY rolls do 5 crates hold?", "5 × 24 = 120", "120 rolls"],
        ["Left", "HOW MANY rolls remain after 96 sell?", "120 − 96 = 24", "24 rolls"],
        ["Each", "HOW MANY rolls a day over 5 even days?", "120 ÷ 5 = 24", "24 rolls a day"],
      ],
      tableAfter: "Read the table down its last column: three different answers, one fact set — and the asking word chose each one. That is the chapter's whole lesson in three rows.",
    },
    {
      title: "Guided activity 3 — The coat and the reply",
      text: "Write yourself one trench coat ('sort out my week', 'fix my mornings') and open it into exactly three sharp questions — asking word and unit on each. Then answer all three as a numbered reply. Finally, swap with a partner if you have one, or re-read your own coat a day later: does the list cover what the fog really held? The coat-opening is a skill of politeness as much as mathematics — the menu respects the asker.",
    },
  ],

};
