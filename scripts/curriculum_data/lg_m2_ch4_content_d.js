// Course 4 (lg) — Module 2 Chapter 4 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are exactly-one, the choice rules, and the craft. The first defines XOR and runs its walk, with the one-case duel priced. The second takes the either-or to work: choice patterns, the one-method trace, the difference detector, and speech's blur. The third is the craft — writing, reading, checking — and the bridge to the combine.",
    figures: [
      { number: "Figure 2.10", ref: "Lesson 1", note: "XOR defined (exactly one — one is good, both refused, neither refused); the three costumes (XOR · ⊕ · ^); the four-case walk (T,T → F · T,F → T · F,T → T · F,F → F — TRUE at the disagreements); the flip's signature promoted into a join." },
      { number: "Figure 2.11", ref: "Lesson 2", note: "The choice pattern (exactly one by design — the refusal of plenty); the one-method payment traced (both edges refused, middles passed); the difference detector (differ or same — the awning, the till, the stock); the both-true question ('should both count?') — speech's blur, disambiguated." },
      { number: "Figure 2.12", ref: "Lesson 3", note: "Writing (the recipe: both-true case first, then the symbol, then the read-back); reading (the disagreement question — differ or same); checking (the agreement test — the edges must refuse, the top row mandatory); the bridge to Chapter 5 — four operations, one expression, three questions." },
    ],
    tables: [
      "One table supports this chapter: the duel scorecard in Guided practice (OR against XOR on all four cases, the agreements and the one difference scored), the one-case duel made permanent and quotable.",
    ],
  },

  practical: [
    "Find three pick-one rules in your own week (menus, bookings, single-select fields) and name the both-true behaviour each one needs.",
    "Run the both-true question on every 'or' you meet today: should both count — pass or refuse? Then name the join the answer chooses.",
    "Read every either-or by the disagreement question only: differ or same? No prose re-parsed, one question each.",
    "Run the difference detector on three then-vs-now comparisons from your day (flags, states, readings) and note what the TRUEs do NOT say.",
    "Set up the combine bridge: find one real compound rule and name every operation in it — which join binds first is Chapter 5's first question.",
  ],

  mistakes: [
    { mistake: "The generous overwrite: a pick-one requirement implemented with OR — 'single payment method' shipping as card || cash.", why: "OR is the default join by habit (and the word on the card is 'or'), and the middles all behave identically — every test that tries one method passes. The bug lives only at (T,T), the case no other chapter made suspicious, and it ships: split payments, double discounts, double-booked vans — the errors of plenty.", fix: "The both-true question, asked at writing time: find the both-true situation and ask 'pass or refuse?' The margin says refuse → XOR, and the prose beside it says 'pick one'. Then the agreement test in review: the top row is mandatory — a choice rule that has never been tested at (T,T) is a choice rule that has never been tested." },
    { mistake: "The strict overwrite: a pick-one requirement implemented with AND — 'one dessert' shipping as cake && ice_cream.", why: "AND is the other habit (and 'single' sounds strict), so the rule demands BOTH — and passes only at (T,T), the one case the choice must refuse, while refusing both legitimate single choices. The rule is perfectly inverted: its TRUE case is the menu's refusal and its refusals are the menu's deals.", fix: "The read-back, always: 'does exactly one true pass this?' — under AND the answer is no (only both pass); under OR no (both pass too); under XOR yes. One question, three joins, one survivor. And the prose check: if the requirement says 'one', the join that passes exactly-one is the only candidate — the walk confirms it in one minute." },
    { mistake: "The top row untested: the choice rule QA'd on the happy middles and the empty bottom, never at both.", why: "Every other chapter's testing instinct points down (the false paths, the empty cases) — and XOR is the one join whose dangerous case points UP: too much chosen, which from any other rule's perspective looks like success. The untested top row is where doubles ship: discounts that stack, vans that double-book, seats sold twice.", fix: "The agreement test as the definition of checked: a choice rule is not done until all four cases are walked AND the top row's refusal is confirmed in writing. The edge-wishes beside it: 'wish both could count?' (if yes, the requirement was OR all along — change it consciously) — the check catches not only bugs but requirement errors, which is worth more." },
    { mistake: "The detector over-trusted: XOR says TRUE, and the report reads 'the awning came down at noon'.", why: "The join outputs one value — differ — and the human instantly decorates it with what, when and why, none of which the join carries. The decorated report then drives decisions on evidence that does not exist ('it came down at noon' becomes the incident timeline), and the audit trail inherits fiction.", fix: "Differ-or-same, said plainly, and the follow-ups assigned to the tools that own them: WHAT changed — the reading pair (then TRUE, now FALSE: it came down, not up); WHEN — the timestamps of the readings; WHY — outside the algebra entirely. The detector triggers the investigation; it never IS the investigation. One value, honestly labelled, and the report stays true." },
    { mistake: "The toggle-pair health light misread: in_stock T, sold_out F, XOR TRUE — 'TRUE means something is wrong!'", why: "The disagreement habit (TRUE = alarm) is trained by detectors, and the toggle pair disagrees BY CONSTRUCTION — so its XOR is TRUE on every healthy day, and the beginner reading it as an alarm pages the on-call for a working system. The muddle is reading a WIRED disagreement as a DETECTED one.", fix: "Ask what the disagreement MEANS in this pair: the flags are built as opposites (sold_out = NOT in_stock), so differing is the healthy wiring — TRUE here means 'as designed'; FALSE would mean the wiring broke (both flags typed by hand into agreement: the contradiction state). Detector disagreements are news; wired disagreements are structure. The question is the same — differ or same — and the meaning is read from the wiring, not the value." },
    { mistake: "The duel skipped: 'or is or' — the both-true case never asked, the join picked by habit or by accent.", why: "The word is identical on the till card and the menu, the middles behave the same under both joins, and the one case that differs (T,T) never announces itself — so the unasked question ships a coin-flip that works in every test and fails only in production, exactly where doubles cost money. 'Or is or' is the single most expensive sentence in conditions work.", fix: "The duel, run on every 'or' in every requirement, without exception: score the four cases for OR and for XOR (3 agreements, 1 difference), then ask the difference's question — 'should both count?' The answer writes the join. The habit takes ten seconds per 'or' and deletes the entire class of both-true bugs; it is the chapter's single most portable discipline." },
  ],

  guided: [
    {
      title: "Activity 1 — The duel scorecard, OR against XOR (10 minutes)",
      text: "Take one real 'or' from your own world and score the duel: all four cases, both joins, agreements and the one difference marked. Then ask the difference's question — 'should both count?' — and write the join the answer chooses. The activity is done when the scorecard is full and the join is named.",
      tableNote: "Table 1 — My duel scorecard",
      headers: ["Case", "OR says", "XOR says", "Agree or differ?"],
      widths: [22, 22, 22, 34],
      rows: [
        ["(T,T) — both true", "(example: TRUE)", "(example: FALSE)", "(example: DIFFER — the duel's stake)"],
        ["(T,F) — first only", "( )", "( )", "( )"],
        ["(F,T) — second only", "( )", "( )", "( )"],
        ["(F,F) — neither", "( )", "( )", "( )"],
        ["the both-true question", "", "", "should both count? → the join is: ___"],
      ],
      tableAfter: "Read the finished scorecard as the chapter's whole argument: three agreements, one difference, one question — and every 'or' you ever write is decided by that question, in ten seconds, at the writing desk.",
    },
    {
      title: "Activity 2 — The detector run (10 minutes)",
      text: "Choose three flags or states from your own day (wifi, battery threshold, inbox, any then-vs-now pair) and run the difference detector on each: then-reading, now-reading, differ or same. For each TRUE, write what the join does NOT say (what, when, why) and which tool would find it. The activity is done when three detectors are run and at least one TRUE is honestly labelled with its follow-ups.",
    },
    {
      title: "Activity 3 — The exactly-one audit (15 minutes, the chapter's artifact)",
      text: "Audit one pick-one rule you live by (a booking, a choice, a single-select) end to end: find the both-true case, ask the both-true question, name the join the rule SHOULD be, then check what it actually is (in the form, the app, the prose). If they match, the rule is honest; if not, you have found a both-true bug before production did. Keep the page — Chapter 5 combines everything on the belt, and this audit is the last single-tool artifact.",
      tableNote: "Table 2 — My exactly-one audit",
      headers: ["The pick-one rule", "The both-true case", "Should both count?", "The join it is / should be"],
      widths: [30, 26, 18, 26],
      rows: [
        ["(example: one delivery slot per order)", "both slots selected", "no — one van", "is: XOR (radio buttons) / should be: XOR ✓"],
        ["(my rule)", "( )", "( )", "( )"],
        ["(my rule)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep this page: the audit is the both-true question made permanent — and the bridge beside it: find one compound rule this week and name its operations. Chapter 5 takes the four tools you own and teaches them to work in one line.",
    },
  ],

};
