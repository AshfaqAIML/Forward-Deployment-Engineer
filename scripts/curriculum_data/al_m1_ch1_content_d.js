// Course 3 (al) — Module 1 Chapter 1 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the box, the collapse and the road. The first is the unknown made visible and lettered. The second is the pattern-list folding into one rule, the recipe-machine running. The third is the boundary (no new arithmetic), the road to the quadratics, and the first signed card.",
    figures: [
      { number: "Figure 1.1", ref: "Lesson 1", note: "The slate's box ('24 × □ = 96' — backward-thought, checked forward); the letter replacing it (24c — the × dropped by convention); the definition card; the word's story (al-jabr, al-Khwarizmi, algorithm)." },
      { number: "Figure 1.2", ref: "Lesson 2", note: "The Tuesday list folding into 24c (the engine circled, the faithfulness-check run); the recipe-machine (input crates → engine 24 × c → output rolls); the planner's wall (rule pinned, margin-noted, checked); the rule's reach (four questions, one card)." },
      { number: "Figure 1.3", ref: "Lesson 3", note: "The boundary (NOT new arithmetic vs GIVES hold/generalise/ask-backward — with 24c at c = 7 through the three beats); the road's eight milestones (expressions to curves); Ben's first card — written, checked, backward-tested, signed." },
    ],
    tables: [
      "One table supports this chapter: the artifact record in Guided practice (the rule / the margin note / the check value / the backward-test / the signature) — the planner's first card, made properly.",
    ],
  },

  practical: [
    "Find three boxes in your week (a missing figure in a form, an unknown total, a count not yet taken) and write each as a box-problem — then solve by thinking backward and check forward.",
    "Collapse one repeating list of your own into a rule (a weekly total, a per-unit count), margin-note the letter, and run the faithfulness-check at every known value.",
    "Read one rule aloud as a recipe every day this week — 'input... engine... output...' — until the machine-view is automatic.",
    "Ask your rule one backward and one planning question; answer both (with the honest remainder where it appears).",
    "Make your first signed card: one real rule, four cares (write, note, check, backward-test), and the signature — then pin it.",
  ],

  mistakes: [
    { mistake: "The box read as decoration: '24 × □ = 96 — I'll guess 5.'", why: "The box is treated as a blank to fill rather than a question to answer: a guess replaces the backward thought, and the sides never land level. The box's whole point — the question made visible — is missed.", fix: "The backward-discipline: read the box as a question ('what times 24 lands on 96?'), run Course 2's facts in reverse, land on the candidate — then CHECK FORWARD (put it in, run the sum). Guesses are not answers; levels are. '24 × 5 = 120 ≠ 96: not level — think again.' The check-forward is the box's referee." },
    { mistake: "The × kept: writing '24 × c' and reading the × as part of the letter.", why: "The convention is unlearned: the × stays, and the expression grows cluttered ('24 × c + 45' — with the × crowding the letters), or worse, 'x' the letter collides with '×' the symbol and the expression misreads.", fix: "The convention, applied deliberately: a number beside a letter means multiply — write 24c, not 24 × c. The × stays for digit × digit only. Say the rule once ('no symbol between number and letter: multiply') and rewrite one old expression cleanly — the dialect rule, owned by use." },
    { mistake: "The letter feared: 'algebra is a different maths — I can't do this.'", why: "The letters are read as new CONTENT rather than new CLOTHING: the dread freezes the arithmetic that is actually unchanged. The freeze is the beginner's real enemy — not the symbols.", fix: "The boundary-exercise, run whenever the freeze comes: evaluate the lettered rule at a real value and watch the arithmetic become Course 2's ('24c at c = 7: estimate, compute, compare — the column I already own'). The sentence: 'the letters dress numbers; the maths inside is mine already.' The dread dissolves on contact with a computed sum." },
    { mistake: "The rule trusted unfaithfully: 24c used without the check.", why: "The collapse FEELS right ('obviously 24c'), so the faithfulness-check is skipped — and a wrong engine (say, 42c from a misread crate-size) carries every future day's error. The rule's authority is assumed, not earned.", fix: "The check-habit, absolute: run the rule at every KNOWN value before use — 24c at c = 4 must return 96 (the ledger's Tuesday) or the rule is not yet true. 'A rule is trusted after it reproduces what was already true' — the check costs a minute and buys every future day." },
    { mistake: "The margin-note skipped: 'c' on the card, nothing saying what c is.", why: "The letter's meaning lives in the writer's head and nowhere on the card — and next week (or the next reader) meets an unexplained letter. Course 2's record discipline (the count that lives on the card, not in a head) applies to letters too.", fix: "The margin-note, always: 'c = crates delivered', written beside the rule before it is pinned. The stall's sentence applies: 'the card is the memory' — an unnoted letter is a forgotten one. Every rule this course writes carries its note." },
    { mistake: "The recipe misread: '24c means 2 + 4 + c' (or '24 and c added').", why: "The dropped-× convention is misread as no-operation: the digits and letter sit together, so 'juxtaposition' is parsed as addition. The engine runs wrong, silently.", fix: "The convention's full statement, repeated: 'a number BESIDE a letter means MULTIPLY — 24c is 24 × c, twenty-four crates' worth, never 24 plus c.' The recipe-check catches it too: run 24c at c = 3 — 72 (not 27): the machine's output against the day's truth. The recipe is the convention's referee." },
  ],

  guided: [
    {
      title: "Activity 1 — Three boxes, mended (10 minutes)",
      text: "Write three box-problems from your own week (a missing figure, an unknown total, a count not yet taken) and mend each: backward-thought, checked forward, the box's meaning stated. Rewrite each as a letter-problem (meaningful initial, dropped ×).",
      tableNote: "Table 1 — My boxes, mended",
      headers: ["The box-problem", "The backward thought", "The mend", "Checked forward"],
      widths: [26, 28, 16, 30],
      rows: [
        ["(example: 24 × □ = 96)", "'what × 24 lands on 96?'", "4", "24 × 4 = 96 ✓"],
        ["(my box 1)", "( )", "( )", "( )"],
        ["(my box 2)", "( )", "( )", "( )"],
        ["(my box 3)", "( )", "( )", "( )"],
        ["(as letters)", "(c + 7 = 12-style rewrites)", "", ""],
      ],
      tableAfter: "Read the finished table as the mender's first work: three questions held, three mends found, three levels confirmed — and the letters waiting in the last row: the box's compact future.",
    },
    {
      title: "Activity 2 — The collapse, witnessed (10 minutes)",
      text: "Take one repeating list from your week (at least four lines) and collapse it live: the engine circled, the letter chosen and margin-noted, the rule written, the faithfulness-check run at every known line. Then read the rule aloud as a recipe — input, engine, output — twice.",
    },
    {
      title: "Activity 3 — The planner's first card (15 minutes, the chapter's artifact)",
      text: "Make your first signed rule-card, four cares in order: WRITE one real rule from your week; NOTE the letter's meaning in the margin; CHECK the faithfulness at a known value; BACKWARD-TEST one target question; SIGN and pin. Close with the boundary-sentence and the road-walk, spoken.",
      tableNote: "Table 2 — My rule card (the planner's artifact)",
      headers: ["The care", "The working", "The result"],
      widths: [26, 44, 30],
      rows: [
        ["(write)", "(the rule, in letters)", "(e.g., JARS = 12n)"],
        ["(note)", "(the margin: the letter's meaning)", "(e.g., n = boxes delivered)"],
        ["(check)", "(a known value, run)", "(e.g., n = 5 → 60 ✓]"],
        ["(backward-test)", "(one target question)", "(e.g., 60 ÷ 12 = 5 ✓)"],
        ["(sign)", "(the date, the name)", "(pinned: the wall's newest card)"],
      ],
      tableAfter: "Keep the finished card as the chapter's artifact: one real rule, four cares, one signature — the planner's job, begun. The road ahead (M2: the expressions worked; M3: the balance) starts from exactly this card.",
    },
  ],

};
