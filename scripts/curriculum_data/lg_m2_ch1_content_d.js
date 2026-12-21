// Course 4 (lg) — Module 2 Chapter 1 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the both-rule, the stall's guards, and the craft. The first defines the conjunction and runs the four-case walk. The second takes AND to work: guards parsed, the opening rule traced, promises stripped, width measured. The third is the craft itself — writing, reading, checking — and the bridge to OR.",
    figures: [
      { number: "Figure 2.1", ref: "Lesson 1", note: "The conjunction defined (p AND q — TRUE exactly when both); the three costumes (AND · ∧ · &&); the four-case walk (T,T → T · T,F → F · F,T → F · F,F → F); the one-false rule (one false is fatal — no rescue)." },
      { number: "Figure 2.2", ref: "Lesson 2", note: "The guard pattern (conditions → join → action) on three market rules; the opening rule traced through all four cases (one permission, three refusals); the promises stripped ('while stocks last AND open'; the delivery window); the width measured — AND narrows." },
      { number: "Figure 2.3", ref: "Lesson 3", note: "The craft: writing (the four-step recipe, the smuggled-OR trap crossed); reading (the two questions, ten seconds a guard); checking (the one-false test, the wish-case); the bridge to OR — the two disagreement cases (T,F and F,T), both-true left standing as a question." },
    ],
    tables: [
      "One table supports this chapter: the four-case walk in Guided practice (the two inputs and the join's answer, all four lines by hand) — the computation the whole module stands on.",
    ],
  },

  practical: [
    "Find three two-condition rules in your own week (forms, apps, cards) and parse each into the guard pattern: conditions, join, action.",
    "Run the two questions on every guard you meet today — is p true? is q true? — and name the failed condition wherever you find a refusal.",
    "Take one spoken promise that means BOTH and write it as an AND with the four-step recipe; read the draft back with the one-false question.",
    "Measure one width: take a rule with one condition, add a second with AND, and count the true cases before and after (2 of 4 → 1 of 4).",
    "Set up the bridge: find one rule that should accept alternatives ('or', not 'and'), and mark the two cases where it disagrees with AND.",
  ],

  mistakes: [
    { mistake: "The smuggled OR: a rule that needs BOTH is written with alternatives — 'payment or address confirmed' instead of 'payment AND address'.", why: "The spoken sentence runs the two conditions together and the ear hears one heap ('payment-address-confirmed'); the alternative join then lets orders through with a missing address. AND's whole value is the refusal; an OR in its place quietly deletes the refusals.", fix: "The draft-back step of the recipe: after writing, ask 'does one false fail this?' — payment cleared, address missing should FAIL. If the written rule lets it pass, the wrong join is in the line. Fix the join, not the sentence: both-means-both gets AND, always." },
    { mistake: "The rescue hoped for: 'the till is open, so surely orders can flow' when the crate has not come.", why: "Beginners expect joins to weigh and negotiate — the open till FEELS like most of the rule, so the refusal feels unfair. But AND computes: one false is fatal, and the feeling is not an input. The hope wastes the morning better spent on the failed condition.", fix: "The one-false rule, said aloud, then the lead: which condition failed? The crate. The fix is the world's (order the crate, ring the supplier) — never the join's. 'The value is the world's; the fix is yours' — Module 1's sentence, now run on joins." },
    { mistake: "The happy path only: the rule tested when everything is up, the three false cases never traced.", why: "The happy morning is the easy demo and everyone stops there; the refusals are met for the first time in production, as surprises, with customers standing in them. The four cases take one minute to walk and the habit of walking them is the difference between tested and trusted.", fix: "The one-false test as the definition of 'done': a condition is not checked until all four cases are walked AND the wish-case is tried (the case you wish were true — that is where rule-bugs hide). Write the refusals into the notebook beside the permission." },
    { mistake: "The width ignored: conditions piled on ('crate AND till AND queue AND weather AND staff') and the rule stops ever firing, and nobody knows why.", why: "Every AND removes cases — 2 of 4, then 1, then at most 1 — so a many-condition guard is arithmetically almost always FALSE. The pile-up feels like thoroughness, but it is spending width without counting, and the rule dies of honesty.", fix: "Measure before piling: after each added condition, ask 'in how many cases does this still fire?' If the answer is 'almost never', the rule is over-guarded — drop a condition, or route it to a different rule. The narrowness is a cost, not a virtue." },
    { mistake: "The rule debugged by mood: the join refused, the sentence is reread for a softer meaning ('maybe AND means mostly both here').", why: "The instinct from prose reading — reread until the sentence agrees with you — is exactly wrong in algebra: AND has one meaning, and rereading for another is how bugs become philosophy. The arithmetic answered; only the rule is negotiable.", fix: "Separate the two questions on paper: 'what did the join compute?' (fixed — FALSE, at these inputs) and 'is this the right rule?' (the owner's call). Change the rule if it is wrong; never the meaning of AND. The separation is the whole craft of debugging conditions." },
    { mistake: "The bridge missed: AND treated as the whole story, and 'cash or card' read as a sloppier AND.", why: "The belt has five tools, and the market's rules are written with all of them; a learner who only owns AND will hear 'or' as a mistake and 'correct' generous rules into strict ones — refusing sales that should go through. The chapter ends at the bridge precisely to prevent this.", fix: "End every AND session at the door: find the alternative-rule ('cash or card', 'weekend or market day'), mark the two disagreement cases (T,F and F,T), and say the standing question aloud: 'what does OR do at both-true?' Chapter 2 exists to answer it — and the belt stays lit." },
  ],

  guided: [
    {
      title: "Activity 1 — The four-case walk, by hand (10 minutes)",
      text: "Take two statements from your own day (each checkable) and run AND's four-case walk completely: four lines, both inputs and the answer on each line, written. Then read the pattern aloud — in how many cases is the join true? The activity is done when all four lines are written and the pattern is named.",
      tableNote: "Table 1 — My four-case walk",
      headers: ["Case", "p (my first statement)", "q (my second statement)", "p AND q"],
      widths: [12, 32, 32, 24],
      rows: [
        ["1", "(example: T — the light)", "(example: T — the counter)", "T"],
        ["2", "( )", "( )", "( )"],
        ["3", "( )", "( )", "( )"],
        ["4", "( )", "( )", "( )"],
        ["pattern", "", "", "TRUE in ___ of 4"],
      ],
      tableAfter: "Read the finished walk as the chapter's whole arithmetic: one permission, three refusals, no fifth case. This table is Module 3's truth table, walked by hand a month early — the habit is the head start.",
    },
    {
      title: "Activity 2 — The guard hunt (10 minutes)",
      text: "Hunt three guards in your own world today — forms, apps, tickets, cards — and parse each into the guard pattern: the conditions (listed, each checkable), the join, and the action. Then run the two questions on each guard you meet for the rest of the day, and name the failed condition wherever you find a refusal. The activity is done when three guards are parsed and at least one refusal has a named lead.",
    },
    {
      title: "Activity 3 — The wish-case audit (15 minutes, the chapter's artifact)",
      text: "Choose one AND rule you live by (a form, a checklist, a promise) and run the one-false test on it: walk the four cases, then invent the wish-case — the situation where you wish the rule said yes but one condition is false — and watch it refuse. Then answer the honest question: is the refusal RIGHT (keep the rule) or WRONG (the rule, not the arithmetic, needs changing)? Write the verdict with its reason.",
      tableNote: "Table 2 — My wish-case audit",
      headers: ["The rule (guard)", "The four cases walked", "My wish-case", "Verdict: keep or change?"],
      widths: [30, 26, 24, 20],
      rows: [
        ["(example: send email if draft saved AND attachment in)", "T only at (T,T)", "draft saved, attachment missing", "keep — the attachment matters"],
        ["(my rule)", "( )", "( )", "( )"],
        ["(my rule)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep this page: the audit separates the arithmetic (fixed) from the rule (the designer's call) — the separation the whole profession debugs by. By Chapter 3 the belt has a third tool, and the audit grows with it.",
    },
  ],

};
