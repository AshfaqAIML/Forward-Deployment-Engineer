// Course 5 (ps) — Module 3 Chapter 2 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the families, the wild steps, and the written rules. The first draws the three step families as three stairs — the 24s, the 12s and the 6s — with every pair's subtraction printed and agreeing. The second draws the wild cousins: the market street of odd and even stalls, the skip count unmasked as the six-times table, and the float's downhill walk to zero. The third draws the paperwork: the rules line stocked with two-number entries, Card 2 run on a partial ledger, and the door to Chapter 3 standing open with the stair's places waiting for names.",
    figures: [
      { number: "Figure 3.4", ref: "Lesson 1", note: "The three step families: crates 24 + 24 = 48, 48 + 24 = 72, 72 + 24 = 96 (start 24, step +24); trays 12 + 12 = 24, 24 + 12 = 36, 36 + 12 = 48 (start 12, step +12); packs 6 + 6 = 12, 12 + 6 = 18, 18 + 6 = 24 (start 6, step +6) — the constant-step demand stamped under each, and the near-miss 2, 4, 8 crossed out below." },
      { number: "Figure 3.5", ref: "Lesson 2", note: "Steps in the wild: the market street (odd stalls 1, 3, 5, 7, 9 against even stalls 2, 4, 6, 8, 10 — one step, two starts); the skip count 6, 12, 18, 24, 30, 36 unmasked beside its table rows 6 × 1 = 6 through 6 × 6 = 36; and the float walking downhill — 40 − 5 = 35, 35 − 5 = 30, 30 − 5 = 25 — down to 5 − 5 = 0, the zero boundary circled." },
      { number: "Figure 3.6", ref: "Lesson 3", note: "The written rules: the rules line carrying start-and-step entries (roll crates start 24 step +24: five crates 120; bun trays start 12 step +12: four trays 48; juice packs start 6 step +6: six packs 36); Card 2 run on the partial ledger (72 − 48 = 24, 96 − 72 = 24, the fourth row predicted 96 + 24 = 120 and checked); and the door to Chapter 3 — the stair with its places numbered, positions waiting for their names." },
    ],
    tables: [
      "A reading order for the pictures: start with Figure 3.4 until you can say the three families' two numbers each (start, step) with the book closed; keep Figure 3.5 beside you whenever a list arrives from the street — odd or even, table or drain, name the step before trusting it; return to Figure 3.6 when you write your own rules-line entries tonight, and copy its form exactly: kind, two numbers, one verified landing.",
      "The three figures also trace the chapter's teaching order — the families (3.4), the wild steps (3.5), the written rules (3.6) — and the last panel of the last figure is the whole point of the chapter: two numbers and a promise, written on a line, retiring the recount from every question they cover. The numbered places under the stair are next chapter's business, drawn tonight so the door is visibly open.",
    ],
  },

  practical: [
    "Find three step patterns in your own week — stairs, prices, savings, minutes — and run the constant-step demand on each: subtract every neighbouring pair, and only say 'pattern' when every pair agrees.",
    "Write one two-number rule in the market's form for each of your three patterns: kind, start, step, one verified landing — and use one of them to answer a question you would otherwise have counted out.",
    "Catch one skip count in the wild and unmask it: write the list (by 5s, by 10s, by 15s) beside its times-table rows, and answer 'the seventh one' from the table row instead of the climb.",
    "Walk one downhill pattern all the way to its zero boundary — a snack packet, a phone battery, a pocket of coins — and write the honest line: start, step, run-out time.",
    "Mount Card 2 and stock the rules line: the card's five fields filled in order, then two labelled entries on the page, each with its verified landing.",
  ],

  mistakes: [
    {
      mistake: "Trusting a step found at one pair only",
      why: "The first pair always has an answer, so the answer feels like the pattern — but a near-miss like 2, 4, 8 shows a tidy first pair and hides a doubling underneath.",
      fix: "Run the constant-step demand: subtract EVERY neighbouring pair, and say 'pattern' only when all the pairs return the same number.",
    },
    {
      mistake: "Predicting from a list that has no step",
      why: "Lists look alike on the page, so 'the next one is...' slips out anyway — and Rosa's legs happily predict a fourth leg that no rule ever promised.",
      fix: "Before predicting, run the demand; if the pairs disagree, the honest verdict is 'a list, not a pattern', and the page records data, not a rule.",
    },
    {
      mistake: "Writing the rule and forgetting the start",
      why: "The step is the exciting number, so it gets all the ink — but 'step +6' from start 6 and 'step +6' from start 3 are different families that never share a number.",
      fix: "Two numbers, always: start and step. The step says how the family moves; the start says who is in it.",
    },
    {
      mistake: "Reading a downhill list as patternless",
      why: "Climbing stairs taught the eye, so a falling list reads as noise — and the float's steady −5 drain gets recounted bag by bag.",
      fix: "A negative step is still a step: write start and step (start 40, step −5), check the pairs as always, and let the walk answer 'when does it reach zero?'",
    },
    {
      mistake: "Letting the arithmetic walk past zero",
      why: "The step rule works forever on paper, so the sixth hour of selling subtracts 24 rolls that were never there.",
      fix: "Downhill patterns end at zero in the world: the boundary belongs to the shelf, not the rule — the same lesson the van's 300 kilograms always taught.",
    },
    {
      mistake: "Recounting what the rules line already carries",
      why: "The habit of counting from zero is older than the rule, so the ten-tray question gets climbed even though the line says 'start 12, step +12: ten trays 120'.",
      fix: "Answer from the two numbers first, and spot-check one landing only if the stakes demand it — the recount is retired, and that is the point of writing rules down.",
    },
  ],

  guided: [
    {
      title: "Guided activity 1 — The family ledger",
      text: "Take one ledger page (real or invented) with three columns of your own week — savings, minutes, pages, any steady count. For each column: find the step at every pair, write the two-number rule, and predict the next entry before looking. Then answer 'the tenth one' for each column, by climbing with the step from a known landing. Aim for one honest failure: if any column's pairs disagree, write the verdict 'a list, not a pattern' and keep it on the page — the refusal is a finding, and the page is more useful with it on it.",
    },
    {
      title: "Guided activity 2 — The unmasking table",
      text: "Build a two-column unmasking table: left column a skip count from your own week (by 5s, by 10s, by 12s), right column the times-table rows underneath. Fill five rows, then answer three questions from the table rows alone: the third one, the seventh one, the tenth one. Finish with the sentence the table exists to teach: 'the skip count and the times table are the same animal, one in market clothes.'",
      tableNote: "A completed example page (adapt the words, keep the shape)",
      headers: ["Skip count (by 5s)", "The table row", "Said from the row"],
      rows: [
        ["5, then 10", "5 × 1 = 5, 5 × 2 = 10", "the second one is 10"],
        ["10, then 15", "5 × 2 = 10, 5 × 3 = 15", "the third one is 15"],
        ["15, then 20", "5 × 3 = 15, 5 × 4 = 20", "the fourth one is 20"],
        ["... to the tenth", "5 × 10 = 50", "the tenth one is 50, no climb"],
      ],
      tableAfter: "Keep the table going for one other step (7s, 12s, 25s): each new column is a times table meeting its market coat, and 'the Nth one' starts answering by jump, not by climb.",
    },
    {
      title: "Guided activity 3 — The downhill walk to zero",
      text: "Choose one draining thing you can actually watch — a snack packet eaten by a steady handful, a phone battery over the evening, a pocket of coins against small spends. Write the start, find the step by watching two honest falls, then walk the list to zero on paper and note the run-out time. Check the walk against the world when the thing ends. The card you earn is the downhill card: start, step, zero, run-out time — and the boundary lesson it never stops teaching: the arithmetic would keep going; the world has the last word.",
    },
  ],

};
