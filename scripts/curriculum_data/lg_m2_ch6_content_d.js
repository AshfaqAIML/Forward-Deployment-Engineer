// Course 4 (lg) — Module 2 Chapter 6 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the value, the value at work, and the diploma. The first defines the Boolean, visits Boole, and shows the comparisons producing truth. The second reads flags, toggles, Shannon's silicon, and the rendered atlas. The third audits the belt of five, stamps the diploma, and opens the bridge to Module 3's tables.",
    figures: [
      { number: "Figure 2.16", ref: "Lesson 1", note: "The Boolean (two members — TRUE and FALSE — stored, copied, compared; TRUE + 1 refused); Boole 1854 visited (the lineage complete: shape, values, body); the comparisons (numbers in, truth out — the bridge from Course 2); the statements promoted to variables (the canon, machine-readable)." },
      { number: "Figure 2.17", ref: "Lesson 2", note: "Flags and state (the Boolean that remembers — one order's story, two rules computed from memory); feature toggles (flag AND conditions, rolled back in seconds); Shannon's switches (series AND, parallel OR, inverted NOT — the belt in copper); the atlas as Booleans (the week rendered, one rule run across it: closed Wednesday, found by computation)." },
      { number: "Figure 2.18", ref: "Lesson 3", note: "The belt of five, audited (demand · fires · width — fifteen answers on one card); the sixth stamp (SORTED · NAMED · VALUED · JOINED · NEGATED · OPERATED — the two-way dictionary certified); the bridge to Module 3 (AND's walk, already a table; every case at once; the mirror named and proven — craft toward proof)." },
    ],
    tables: [
      "One table supports this chapter: the belt audit in Guided practice (the five operations against the three questions — demand, fire-cases, width — the module's whole inventory, self-tested), the diploma's examination paper.",
    ],
  },

  practical: [
    "Hold a Boolean three ways in your own notes: store one fact from today, copy it to a second name, compare the two — and note that no arithmetic lives here.",
    "Produce five Booleans from five comparisons of your morning's numbers (counts, times, thresholds), then run one compound rule on the stored values.",
    "Read one process you are inside of (a parcel, an application, an order) as a flag row, and compute two rules on its state.",
    "Find one feature toggle you use (dark mode, beta, quiet hours) and write its guard as you would guess it — flag, conditions, override arms.",
    "Render one repeating pattern of your week as a Boolean row across five days, run one rule across it, and say the bridge's name: a truth table, previewed.",
  ],

  mistakes: [
    { mistake: "The verdict confusion: TRUE read as 'correct' or 'good' — 'the test returned TRUE, so the payment is fine!'", why: "TRUE is a VALUE, not a judgment: a rule that computes 'fraud_suspected = TRUE' has returned a truth value that is very bad news. The beginner who reads the Boolean as praise or blame attaches the wrong emotions to flags and then mis-reads dashboards ('error_flag: FALSE — no errors' is right; 'error_flag: TRUE — the flag is working!' is the confusion).", fix: "Read the variable's NAME, then the value, as a sentence: 'fraud_suspected is TRUE' — the value describes the world, the name says what aspect. The discipline: never react to TRUE or FALSE alone; react to the named fact. The Boolean is a mirror, and mirrors are not compliments." },
    { mistake: "The kind mixed: 'is_open + 1' — trying arithmetic on Booleans because they sit beside numbers in the code.", why: "Numbers and Booleans are different KINDS, and the beginner's hand reaches for the familiar operators (+, ×) when a flag sits in an expression. The result is a type error at best and a silent bug at worst (some languages coerce: TRUE + TRUE = 2 — a number that means nothing and everything).", fix: "The kind discipline: Booleans join with the belt (AND, OR, NOT, XOR) and compare with == / !=; numbers compare with > < and join with + × in THEIR world; the only bridge between the worlds is the comparison (numbers in, Boolean out). If an expression mixes kinds, it is either a comparison, a bug, or a language quirk to avoid: check which, in that order." },
    { mistake: "The comparison confused with the statement: 'queue > 5' read as a claim being made, rather than as a machine producing a value.", why: "In prose, 'the queue is longer than five' IS a claim (Module 1's statement — true or false of the world). In code, 'queue > 5' is an EXPRESSION — a comparison machine that computes a value from the numbers, whatever they are. The beginner who reads it as a fixed claim is surprised when the same line returns FALSE at noon: the claim did not change its mind; the numbers did.", fix: "Two readings, both honest, in order: the statement reading (what the sentence claims about the world — Module 1's craft) and the expression reading (what the machine computes from the current numbers — this chapter's craft). The variable holds the world's numbers; the comparison produces the value; the flag stores it. Same line, understood at both levels: prose and algebra." },
    { mistake: "The typed opposite returns: the badge maintained by hand beside the computed flag, 'just in case'.", why: "Chapter 3 killed the hand-typed toggle, and it returns here at system scale: a manually-set badge, sign or status field 'for flexibility' beside the computed one — and within one busy week the two disagree (the badge says OPEN, the flag says closed: TRUE-TRUE's public debut). The 'flexibility' is the contradiction, re-imported by hand.", fix: "One source of truth per fact: the flag is computed or typed, never both, and every display reads the same one. If the business truly needs an independent second fact, it gets its own honest name ('manually_closed', a real fact with a real owner) — not the name of a computed opposite. The referee's guarantee, enforced by naming and one line of arithmetic." },
    { mistake: "The toggle treated as configuration, not as a rule: 'flags are just settings' — and their guards never reviewed.", why: "A feature toggle reads like a setting (a row in a config screen) but behaves like a RULE: its guard ('if flag AND conditions') is a compound condition that ships with the product and fires millions of times. Unreviewed guards accumulate: stale flags nobody dares turn off, conditions that contradict each other, a kill switch whose guard itself is buggy. The 'setting' framing hides all of it.", fix: "The belt's disciplines, applied to toggles: the guard is swept (top-level operation named), bracketed (shape on its face), and two-traced (the case that must fire, the case that must not) — and the flag's lifecycle is owned (who may flip it, what it interacts with, when it retires). 'A toggle is a compound condition wearing a settings screen' — treated as such, in reviews and in runbooks." },
    { mistake: "The module closed without the diploma: the five chapters' techniques left as a pile, unaudited.", why: "Without the belt's recitation (demand, fire-cases, width) the operations blur into each other within weeks — the classic post-course decay: AND and OR's middles swap, XOR's edges soften, precedence is half-remembered. The module's real product is not six documents; it is fifteen audited answers and one stamped word, carried into Module 3.", fix: "Close every module the course's way: the belt recited from memory, the diploma's two directions demonstrated (speech to ink, ink to speech), and the bridge named (what the next module adds). Ten minutes of closing recitation saves the whole module from decay — and the audit card in Guided practice is the permanent version: keep it, test yourself monthly, and re-stamp." },
  ],

  guided: [
    {
      title: "Activity 1 — The belt audit, self-tested (10 minutes)",
      text: "Close the book and the notes. Fill the audit card from memory: for each of the five tools (AND, OR, NOT, XOR, COMBINE) the three questions — what does it DEMAND? WHEN does it fire (which cases)? what is its WIDTH (or character)? Then open the chapters and mark. The activity is done when every cell is attempted from memory first.",
      tableNote: "Table 1 — My belt audit",
      headers: ["The tool", "It demands...", "It fires at...", "Width / character"],
      widths: [16, 30, 30, 24],
      rows: [
        ["AND", "(example: BOTH)", "(example: (T,T) alone)", "(example: 1 of 4 — the narrow gate)"],
        ["OR", "( )", "( )", "( )"],
        ["NOT", "( )", "( )", "( )"],
        ["XOR", "( )", "( )", "( )"],
        ["COMBINE", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished card as the module's whole inventory, self-tested: fifteen answers, fifteen witnesses. Keep the card — Module 3 builds its tables directly on these answers, and the monthly re-test keeps the belt from rusting.",
    },
    {
      title: "Activity 2 — The flag hunt (10 minutes)",
      text: "Hunt five flags in one system you use (an app's states, an order's pipeline, your own tools' settings). For each: the fact it remembers, who or what writes it (a check? a computation? a human?), and one rule that reads it. The activity is done when five flags have all three parts named — including at least one computed flag (a toggle) and one typed flag (a fact).",
    },
    {
      title: "Activity 3 — The rendered week (15 minutes, the module's artifact)",
      text: "Render one row of your own week as Booleans: choose two repeating facts (a habit, a condition — checked across five days), store each as a TRUE/FALSE row, then run two rules across the columns: one simple (a single AND or OR) and one compound (a group under a top-level join). State each day's verdict. Keep the page — it is the diploma's exhibit and Module 3's first preview.",
      tableNote: "Table 2 — My rendered week",
      headers: ["", "Mon", "Tue", "Wed", "Thu", "Fri"],
      widths: [30, 14, 14, 14, 14, 14],
      rows: [
        ["(example: gym_done)", "T", "F", "T", "F", "T"],
        ["(example: early_start)", "T", "F", "F", "F", "T"],
        ["rule 1: (my simple rule)", "( )", "( )", "( )", "( )", "( )"],
        ["rule 2: (my compound rule)", "( )", "( )", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished grid and name it honestly: this IS a truth table — facts down the side, cases across the top, every cell computed. Module 3 formalises exactly this shape; you have already built one on your own week. OPERATED — the stamp, earned.",
    },
  ],

};
