// Course 4 (lg) — Module 2 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the both-rule, the walk, the craft — tested from defining to tracing to auditing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Define the conjunction in one sentence, and say in which of the four cases it is TRUE.", hint: "The join of two statements, TRUE exactly when both are true — so it is true only at (T,T), the both-true case." },
      { q: "B2. Write the join 'the crate has arrived and the till is open' in all three costumes.", hint: "Speech: crate AND till. Paper: p ∧ q (the wedge). Code: crate && till. One join, three inks — same meaning underneath." },
      { q: "B3. Run the four-case walk for AND: write all four lines with their answers, then state the one-false rule in your own words.", hint: "T,T → T · T,F → F · F,T → F · F,F → F. The rule: one false input is fatal — the true condition rescues nothing, ever." },
    ],
    intermediate: [
      { q: "I1. Compute StallLine's opening rule on: (a) crate T, till T; (b) crate T, till F; (c) crate F, till T — and name the lead to follow in each refusal.", hint: "(a) join T → orders accepted. (b) join F → refused; lead: the till. (c) join F → refused; lead: the crate — the open till from yesterday rescued nothing." },
      { q: "I2. The card reads 'while stocks last AND open for business'. At 10:30 the tray is half full and the shop is open; at 11:15 the tray is empty and the shop is open; at 1pm the tray is empty and the shop has shut. Value the card's promise at each time, with the reason.", hint: "10:30: stocks T, open T → promise stands. 11:15: stocks F → promise ended (the open door rescued nothing). 1pm: both F → ended. A two-condition promise fails more often than either condition alone — the narrowing, lived." },
      { q: "I3. Convert this spoken promise into a written guard, using the four-step recipe: 'we send the order if the payment has cleared and the address is confirmed'. Then read the draft back with the one-false question and give one false case that must refuse.", hint: "Conditions: payment cleared (check the ledger), address confirmed (check the email); join: AND; action: send. Draft-back: payment T, address F → must refuse (the cleared payment rescues nothing) — and it does, so the AND is honest." },
    ],
    challenging: [
      { q: "C1. The width audit: rule A is 'crate'; rule B is 'crate AND till'; rule C is 'crate AND till AND queue longer than five'. In how many of the four cases is each true? Explain the pattern and name one real-world rule that is over-guarded by it.", hint: "A: 2 of 4 (true at T,T and T,F). B: 1 of 4 (T,T only). C: at most 1 of 4 — all three must hold. Every AND removes a case; the pattern is 2, 1, 1. Over-guarded example: any form asking for five ANDs that almost nobody can pass — or the runner rule with weather and staff added." },
      { q: "C2. The rule repair. A market rule says 'orders are accepted if the crate has arrived AND the till is open', but on Monday the crate came late and Ben wants to accept pre-orders anyway. Separate the two questions precisely: what does the join compute at (crate F, till T), and what are Ben's honest options? Which one must he NOT choose, and why?", hint: "The join computes FALSE — fixed, not negotiable. Options: (1) keep the rule and refuse (the strict gate, honest); (2) change the RULE — add a separate pre-order rule with its own guard (a design decision, owned and written). The forbidden option: quietly treating the AND as an OR or 'mostly both' — that corrupts the arithmetic every other rule computes with." },
      { q: "C3. Essay: the strictest tool on the belt. Tell the chapter's story — the operations console, the both-rule, the four-case walk, the guards at the stall — and argue the thesis: that AND's refusal to negotiate is a feature the working world is built on. Use three real two-condition gates (payment, launch, travel) and close with the bridge: where OR will disagree, and the question left standing.", hint: "The story: Module 1 named the material; the console lights the first tool; the walk computes AND's four answers (one permission, three refusals); the guards and promises show the strictness at work. The thesis: multi-condition promises are only worth anything because AND refuses to weigh — payments clear, launches go, planes fly on exactly this stubbornness. The bridge: 'cash or card' accepts where AND refuses, at (T,F) and (F,T); both-true is the open question — Chapter 2's door." },
    ],
  },

  revision: [
    "The conjunction: the join of two statements that is TRUE exactly when both are true — p AND q.",
    "Three costumes, one join: AND in speech, p ∧ q on paper, p && q in code.",
    "The four-case walk: T,T → T · T,F → F · F,T → F · F,F → F — run by hand, every case, no fifth case.",
    "The one-false rule: one false input is fatal; the true condition rescues nothing. AND computes; it does not weigh.",
    "The guard pattern: conditions (listed, checkable) → join → action. Where every rule is parsed, and where rules break.",
    "The opening rule traced through all four cases: one permission, three refusals — the gate is narrow by design.",
    "Two-condition promises are conjunctions in work clothes: 'while stocks last AND open' — strip the manners, find the guard.",
    "Width: how many of the four cases a join lets through. AND's width is one case — the narrowest on the belt.",
    "AND narrows: every added condition removes cases (2 of 4 → 1 of 4 → at most 1). The more the guard demands, the less often it says yes.",
    "Writing: the four-step recipe — say it with 'and', list the conditions, join them, read back with the one-false question.",
    "Reading: the two questions — is p true? is q true? — then the value follows mechanically. Ten seconds a guard.",
    "Checking: the one-false test — walk the four cases, then try the wish-case; the arithmetic answers, the rule is the designer's call.",
    "Debugging separates the questions: what did the join compute (fixed) vs is this the right rule (the owner's).",
    "The smuggled OR is the classic writing bug: both-means-both written as alternatives — the draft-back step catches it.",
    "The happy path is not testing: the three false cases are first-class citizens, walked every time.",
    "The bridge to OR: 'cash or card' accepts at (T,F) and (F,T) where AND refuses — and at both-true, the question stands.",
    "The belt: AND · OR · NOT · XOR · COMBINE — one tool down, four to go.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): converting a customer's prose into guards IS the job — 'we ship when quality approves and logistics is ready' becomes ship && quality_ok && logistics_ready, a feature flag the whole team can read and test. The four-step recipe is the discovery-meeting discipline: say it, list it, join it, read it back to the customer — the read-back catches the smuggled OR while it is still cheap. And the width audit is the scope negotiation: every extra AND on the launch checklist is a narrower gate, and the client deserves to see the arithmetic before they pay for it.",
    "Programming: every if-statement with two conditions is this chapter. The language writes && (or 'and'), but the engineer reads a guard: conditions, join, action. The one-false rule is why unit tests matter most on the false paths — the cases nobody demos are the cases production lives in. And the two questions are the debugger's first move on any dead branch: which condition failed? A breakpoint per condition beats an hour of rereading.",
    "Data work: filters are conjunctions with different clothes — 'orders last month AND paid AND not refunded' is three ANDs wearing SQL. Each condition removes rows (the width, measured in records instead of cases), and the narrowing pattern is the same: 2 of 4, then 1 of 4, then almost none. When a query returns suspiciously few rows, the AND-pile is the first suspect — the width audit, run on a WHERE clause.",
    "AI: a guard-rail prompt is a compound of conditions — 'answer only if the document is in context AND the claim is supported' — and the model's compliance is read exactly like a join: both must hold. The one-false rule explains refusal behaviour that surprises beginners (document present, claim unsupported → refuse, politely) and the width explains why adding conditions to a prompt makes refusals more common. The belt's arithmetic is the eval sheet's grammar.",
    "Your next step in this module: Chapter 2 — Logical OR (Disjunction). The join that accepts: at least one, the any-one rule, the rescue pattern — and the both-true case, the question this chapter left standing, settled case by case.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The conjunction is the join of two statements that is TRUE exactly when both are true — p AND q demands BOTH, never 'at least one' and never 'sort of both'.",
        "It is TRUE in exactly one of the four cases: the both-true case (T,T). The other three (T,F, F,T, F,F) are all refusals — one permission, three refusals, no fifth case.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Speech (and this book's running text): 'the crate has arrived AND the till is open' — or short: crate AND till.",
        "Paper (the whiteboard, the textbooks): p ∧ q — the wedge, said 'and'. Code (most languages): crate && till (Python spells it 'and'). One join, three inks: same demand, same four answers, whichever costume it wears.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The walk, all four lines: p T, q T → TRUE. p T, q F → FALSE. p F, q T → FALSE. p F, q F → FALSE. TRUE exactly once, at the top.",
        "The one-false rule, in my words: a single false input kills the join, and no true condition beside it can bring it back — AND does not weigh, it counts: both, or nothing.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "(a) Crate T, till T: both true → the join is TRUE → orders accepted — the happy path, earned by the world supplying both.",
        "(b) Crate T, till F: one false is fatal → the join is FALSE → orders refused; the lead to follow is the TILL (open it — the world's fix, not the join's).",
        "(c) Crate F, till T: the join is FALSE → refused; the lead is the CRATE — and the open till (yesterday's key, still in the lock) rescued nothing. Each refusal names its lead: that is a trace, not a mood.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "10:30 — stocks last? TRUE (the tray is half full). Open? TRUE (the hours say so). Both true → the promise STANDS: the card is honest and the offer lives.",
        "11:15 — stocks last? FALSE (the tray is empty). Open? TRUE. One false is fatal → the promise ENDED at 11, however open the shop remains — the open door rescued nothing; the fix is the world's (bake more), never the join's.",
        "1pm — stocks FALSE, open FALSE → the promise is over twice over. The pattern: a two-condition promise fails more often than either condition alone — the narrowing, lived on a Saturday, priced into the card.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The recipe, run: (1) SAY it with 'and' — 'send the order if the payment has cleared and the address is confirmed'. (2) LIST the conditions — payment cleared (check the ledger), address confirmed (check the email): two statements, each checkable. (3) JOIN — payment AND address. (4) READ BACK with the one-false question — 'does one false fail this?'",
        "The read-back: payment cleared (T), address missing (F) → does the rule refuse? The join computes FALSE → the order is NOT sent — yes, one false fails it, so the AND is honest: the cleared payment rescued nothing, exactly as intended.",
        "The false cases that must refuse: any case with a missing address (however paid) or an uncleared payment (however confirmed). Two conditions, three refusal cases, one permission — the guard is narrow because sending is meant to be hard.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The audit: A ('crate' alone) is true at (T,T) and (T,F) — 2 of 4, because the crate ignores the till entirely. B ('crate AND till') is true only at (T,T) — 1 of 4: adding the till removed the (T,F) case. C (three conditions) is true only at (T,T), and only if the third condition also holds there — at most 1 of 4.",
        "The pattern: every AND removes a case — 2, 1, 1 — and the widths only narrow, never widen. Adding conditions is spending refusals: each one is a case the rule gives up.",
        "Over-guarded example: the runner rule grown to 'queue AND awning AND weather AND staff AND phone' — true in almost no real moment, so the runner is never called and the queue eats itself; or any sign-up form with six required fields that almost nobody completes. The width audit is the cure: count the cases, and cut the conditions the rule cannot afford.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "What the join computes at (crate F, till T): FALSE — fixed, mechanical, not negotiable. The open till is true, the crate is false, one false is fatal: the arithmetic has no 'but it's Monday' clause. This answer is the same in every language, every machine, every century — that is what makes it arithmetic.",
        "Ben's honest options: (1) KEEP the rule and refuse pre-orders until the crate lands — the strict gate stays honest, the morning waits; or (2) CHANGE the rule, in the open, with a design decision: add a separate pre-order guard of its own ('if the order is marked pre AND the customer is informed, queue it for the 11am batch') — a new rule with its own conditions, written, reviewed and owned.",
        "The forbidden option: quietly treating the AND as an OR or 'mostly both' for the morning — a rule that is strict on paper and generous in the hand. That corruption poisons every other rule computed on the same arithmetic: once AND negotiates, no guard on the stall means anything. The discipline in one line: the arithmetic is fixed; the RULE is the designer's; keep the two decisions in separate hands.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The story: Module 1 named the material — statements, truth values, the propositions p and q — and Dee unlocks the operations console with five tools on a belt. The first lights up: AND, the join that demands both. The four-case walk computes its character — T,T → TRUE, and FALSE, FALSE, FALSE — one permission in four cases. The stall supplies the specimens: the opening rule (crate AND till) traced through all four cases; the price card's two-condition promise; the delivery window's stacked ANDs; the guards parsed wherever rules live.",
        "The thesis, argued: AND's refusal to negotiate is a feature, and the working world is built on it. The payment clears only if the card is valid AND the balance is there — one false and the sale refuses, and that stubbornness is the only reason a 'yes' from the payment system means anything. The launch goes only if the build passes AND the sign-off is in. The plane leaves only if the crew AND the weather AND the machine agree. Every multi-condition promise in the economy is only as good as AND's inability to weigh — remove the stubbornness and every gate becomes a mood.",
        "The three gates: payment (card AND balance — the refusal is the whole point of fraud protection), launch (build AND sign-off — the refusal is what makes deployments boring, in the good way), travel (passport AND ticket — the refusal is why the border means anything). Each is the one-false rule, priced.",
        "The bridge, closed: 'cash or card' accepts at (T,F) and (F,T), exactly where AND refuses — the alternative rule, the market's other promise. And at the both-true case (both methods work) the question stands open: does the alternative join say yes or no? That is Chapter 2's whole subject — OR, the generous join — and the belt's second light.",
      ],
    },
  ],

};
