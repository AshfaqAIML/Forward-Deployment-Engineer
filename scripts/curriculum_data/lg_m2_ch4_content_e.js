// Course 4 (lg) — Module 2 Chapter 4 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — exactly-one, the duel, the detector — tested from defining to scoring to auditing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Define XOR in one sentence, and say in which two of the four cases it is TRUE.", hint: "The join that is TRUE when exactly one input is true — one is good, both refused, neither refused. TRUE at (T,F) and (F,T): the disagreements." },
      { q: "B2. Write the join 'card XOR cash' in all three costumes, and compute it when both methods are offered.", hint: "Speech: card XOR cash ('one or the other, not both'). Paper: card ⊕ cash. Code: card ^ cash. Both offered (T,T): FALSE — pick one: the both-true case is the refusal." },
      { q: "B3. Run the four-case walk for XOR, all four lines written, then name its TRUE cases in one phrase.", hint: "T,T → F · T,F → T · F,T → T · F,F → F. The TRUE cases: the disagreements — exactly where the inputs differ." },
    ],
    intermediate: [
      { q: "I1. The one-case duel: score OR and XOR on all four cases. Where do they differ, and what single question decides which join a requirement needs?", hint: "They agree at (T,F), (F,T) (both TRUE) and (F,F) (both FALSE); they differ ONLY at (T,T): OR says TRUE, XOR says FALSE. The question: 'should both count?' — yes writes OR, no writes XOR." },
      { q: "I2. The detector: the awning was up at opening (TRUE) and is down now (FALSE); the till was open (TRUE) and is open now (TRUE). What does the detector report for each, and what does it NOT report?", hint: "Awning: then T, now F — differ → TRUE (changed). Till: T vs T — same → FALSE (unchanged). It does NOT report what (came down, not up — the readings say), when (between the readings, at best), or why (outside the join entirely)." },
      { q: "I3. Convert this spoken promise into a written guard: 'one delivery window per order — morning or afternoon, not both'. Then read it back with the exactly-one question, and give the case that must refuse.", hint: "Conditions: morning slot, afternoon slot; join: XOR; prose: 'pick one window'. Read-back: exactly one true passes it — morning only (T,F) → TRUE; both selected (T,T) → FALSE (the refusal that matters: the van cannot double-book); neither (F,F) → FALSE." },
    ],
    challenging: [
      { q: "C1. The parity preview: a stack of XORs is TRUE when an odd number of inputs are true. Verify it on a three-input stack, a ⊕ b ⊕ c, for these inputs: (T,T,T), (T,T,F), (T,F,F), (F,F,F). Then say what the stack computes for the Friday-Saturday audit if run across all five flags (three changed).", hint: "(T,T,T): the first pair agrees (F), then F ⊕ T = T — odd (three trues) → TRUE. (T,T,F): T ⊕ T = F, F ⊕ F = F — even → FALSE. (T,F,F): T ⊕ F = T, T ⊕ F = T — odd → TRUE. (F,F,F): F, F → FALSE. The five-flag audit with three changes: an odd number of TRUEs stacked → TRUE — 'an odd number of things changed', one value for the whole week." },
      { q: "C2. The requirement triage. Three requirements arrive: (a) 'pay by card or wallet — whatever works'; (b) 'choose the red or the blue plan — one only'; (c) 'escalate if the order is late OR the customer calls'. For each: name the both-true case, ask the both-true question, and choose the join. Then explain why (c) is the one beginners most often get wrong.", hint: "(a) both methods working: should the sale pass? YES → OR. (b) both plans chosen: should it pass? NO → XOR ('one only'). (c) late AND calling: should it escalate? YES — one escalation even if both triggers fire → OR. (c) is mis-joined because 'escalate once for one reason' sounds like pick-one (XOR), but the both-true case must NOT be refused — the customer who is late AND angry gets ONE escalation either way: OR's both-true TRUE, deduplicated downstream. The duel's question, not the prose's accent, decides." },
      { q: "C3. Essay: the join that refuses plenty. Tell the chapter's story — the menu, the grey-out, the duel, the detector — and argue the thesis: that XOR completes the two-input family (both, at-least-one, exactly-one) and that its refusal at both-true is the market's only defence against the errors of plenty. Close with the detector's second job and the bridge to the combine.", hint: "The story: the street-food menu greys out at both chosen — 'not a bug: the fourth tool'; the walk finds TRUE at the disagreements; the duel scores OR 3-1 (they differ only at the top); the detector reads the week (awning, queue, buns changed). The thesis: AND refuses scarcity, OR refuses nothing but emptiness, and only XOR refuses ABUNDANCE — the stacked discount, the double-booked van, the split payment: errors kindness cannot catch. The detector: the same disagreement pattern, reading then-vs-now — the join that notices. The bridge: four operations on the belt, and real rules are compounds — Chapter 5 stacks them." },
    ],
  },

  revision: [
    "XOR (exclusive OR): the join of two statements that is TRUE when EXACTLY ONE is true — one is good, both refused, neither refused.",
    "Three costumes: XOR in speech, p ⊕ q on paper, p ^ q in code — and the symbol exists to disambiguate what the word 'or' cannot.",
    "The four-case walk: T,T → F · T,F → T · F,T → T · F,F → F — TRUE at the disagreements, FALSE at the agreements.",
    "The disagreement cases: (T,F) and (F,T) — XOR's two TRUE lines; the join answers 'do they differ?'",
    "The one-case duel: XOR and OR agree in three cases and differ in exactly one — (T,T), the both-true line.",
    "The both-true question: 'should both count — pass or refuse?' One question, the join chosen, the ambiguity gone.",
    "The choice pattern: exactly one by design — one method, one slot, one leader, one discount.",
    "The refusal of plenty: the choice rule's signature — it refuses when TOO MUCH is chosen, the case every other join blesses.",
    "The top-row test: 'what happens if BOTH?' — a first-class review question, beside 'what if neither?'",
    "The one-method trace: refuses both edges (T,T and F,F), passes the two middles — the choice shape, whole.",
    "The difference detector: XOR on then-vs-now — TRUE means 'changed'; one value, no what, no when, no why.",
    "Differ-or-same: the detector's whole output — enough to trigger the alarm, never enough to explain it.",
    "Speech blurs it: the same word 'or' serves the till card (OR) and the menu (XOR); context carries what speech leaves out; ink must.",
    "Reading by the disagreement question: differ or same — menus, detectors, flags, one question each, no prose re-parsed.",
    "Checking with the agreement test: the edges must refuse, the middles pass — and the edge-wishes catch requirement errors.",
    "Parity preview: a stack of XORs is TRUE when an odd number of inputs are true — the even/odd habit, returning on joins.",
    "The belt: AND · OR · NOT · XOR lit · COMBINE next — four tools owned; the craft of stacking them is the last chapter.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the both-true question is the cheapest requirement review in the book — every 'or', 'single', 'one of' and 'no double' in a customer meeting resolves by asking 'should both count?' and writing the answer as a join. The errors of plenty are the errors clients feel most (the stacked discount, the double-booked installer, the twice-billed invoice), and they are invisible to every test that does not walk the top row — so the exactly-one audit joins the discovery checklist, right beside the guard pattern. And when the client says 'pick one, but let them change their pick' — that is a choice rule plus state, and saying so in the meeting is what keeps day-two scope small.",
    "Programming: radio buttons are XOR with a UI; checkboxes are OR. Every single-select field (country, plan, slot) is a choice rule the form engine enforces with grouping — and every 'select all that apply' is the generous join, one component apart. In code, ^ computes the disagreement, and the detector pattern (previous ^ current, or a XOR b for drift) powers diff checks, dirty-state flags ('form changed: initial ^ now') and cache invalidation. The untested top row is where doubles ship: the booking sold twice is always an OR that should have been an XOR, discovered by the only test that mattered — the one nobody wrote.",
    "Data work: change-data-capture is the difference detector at scale — every sync engine compares snapshots and reports differ-or-same per field, and the parity stack (XOR across many fields) answers 'did anything change?' in one value before the expensive per-field diff runs. The both-true question governs merge semantics: 'keep the local OR the remote copy' (either satisfies, duplicates tolerated) versus 'exactly one source of truth per record' (the pick-one discipline that deduplication is). The audit trail's honest labelling rule is the detector's silence, kept: differ-or-same, said plainly; what, when and why from the readings, never from the join.",
    "AI: routing rules are duels in disguise — 'answer from the cache OR the model' is OR (both available: pick one downstream), while 'use the fast model OR the accurate model' can be XOR (one model per request: never both billed). Guard rails that 'escalate if uncertain OR refused' want OR's both-true TRUE (one escalation even when both fire), and writing XOR there by accident drops the hardest cases silently. The drift detector (production inputs ^ training distribution) is the join that notices when the world changes under the model — one value, honestly labelled, and the investigation it triggers is every other tool's job.",
    "Your next step in this module: Chapter 5 — Combining Logical Operations. Precedence, parentheses, compute inward: the four tools you own, stacked into the real conditions of the working world — the belt's last light, and the craft that makes the module a machine.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "XOR is the join of two statements that is TRUE when exactly one of them is true — one is good, both is refused, neither is refused: the pick-one promise, made arithmetic.",
        "It is TRUE in exactly two of the four cases: (T,F) and (F,T) — the disagreements, where one input says true and the other says false. The agreements — both-true and both-false alike — pay nothing.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The three costumes: speech — card XOR cash (or honestly: 'one or the other, not both'); paper — card ⊕ cash; code — card ^ cash.",
        "Computed at both-offered: card T, cash T → the inputs agree (both true) → XOR is FALSE — the sale cannot complete with both: pick one. The both-true case, the one OR blessed and the menu refuses: here it is the refusal, by design.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The walk, all four lines: p T, q T → FALSE (both — refused: ONE means ONE). p T, q F → TRUE (exactly one). p F, q T → TRUE (exactly one). p F, q F → FALSE (neither).",
        "The TRUE cases in one phrase: the DISAGREEMENTS — exactly where the inputs differ. Read as a question, the join asks 'do they differ?' and TRUE is its yes.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The duel, scored: (T,T) — OR says TRUE (both is allowed), XOR says FALSE (pick one): DIFFER. (T,F) — both TRUE: agree. (F,T) — both TRUE: agree. (F,F) — both FALSE: agree. Final score: three agreements, one difference — the both-true line.",
        "The deciding question: 'should both count — pass or refuse?' Asked at design time, on the both-true case, before any join is written: YES writes OR (the till card), NO writes XOR (the menu).",
        "The question's worth: it converts the vocabulary worry ('or means two things') into a one-case engineering decision — find the both-true situation, ask pass-or-refuse, write the join. Ten seconds per 'or', and the entire class of both-true bugs is deleted at the writing desk.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The awning: then TRUE (up at opening), now FALSE (down) → the readings DISAGREE → the detector reports TRUE — changed. The investigation it triggers: check the wind, send the runner.",
        "The till: then TRUE, now TRUE → the readings AGREE → FALSE — unchanged, nothing to report.",
        "What it does not report: WHAT changed (the awning came down rather than was never up — only the reading pair says that), WHEN (between the two readings is the join's entire knowledge of time), and WHY (the wind, the weather, a customer — outside the algebra's jurisdiction). One value, honestly labelled: differ or same — and the follow-ups belong to other tools.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The guard, written: conditions — morning slot (check the order), afternoon slot (check the order); join — XOR; prose beside it — 'pick one window'. As ink: morning ⊕ afternoon (code: morning ^ afternoon).",
        "The read-back, exactly-one question: 'does exactly one true pass this?' Morning only (T,F) → TRUE — the order books the morning. Afternoon only (F,T) → TRUE — the afternoon. Both (T,T) → FALSE — refused. Neither (F,F) → FALSE — no window, no booking. Yes: exactly one passes.",
        "The case that must refuse: both selected — (T,T), the double-booking the rule exists to kill. It is the top row, the case the agreement test makes mandatory: tested first, on purpose, in writing.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The stack, verified: (T,T,T) — a ⊕ b: T and T agree → FALSE; then FALSE ⊕ c (T) → TRUE. Three trues, odd → TRUE. (T,T,F) — a ⊕ b = FALSE; FALSE ⊕ F = FALSE. Two trues, even → FALSE.",
        "(T,F,F) — a ⊕ b = TRUE (differ); TRUE ⊕ F = TRUE. One true, odd → TRUE. (F,F,F) — F ⊕ F = F; F ⊕ F = F. Zero trues, even → FALSE. The parity rule holds on every input tried: odd counts TRUE, even counts FALSE.",
        "The audit, stacked: the five-flag week with three changes (awning, queue, buns) — three TRUE inputs in the stack, an odd number → the whole stack reads TRUE: 'an odd number of things changed'. One value for the whole week — and the parity habit from Chapter 3 (count the coats) returns as a join habit (count the changes): the even/odd read, promoted twice.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "(a) 'Pay by card or wallet — whatever works': the both-true case — both methods available. Should the sale pass? YES (either satisfies; both working is a fine morning) → OR.",
        "(b) 'Choose the red or the blue plan — one only': the both-true case — both plans selected. Should it pass? NO ('one only' is the requirement's own words) → XOR, with 'pick one plan' in the prose.",
        "(c) 'Escalate if the order is late OR the customer calls': the both-true case — late AND calling. Should it escalate? YES — one escalation, not two, and certainly not zero: the angriest customer is the one whose ticket must never silently drop → OR.",
        "Why (c) is the trap: its prose smells like pick-one ('one escalation') and beginners join it XOR — which refuses the both-true case and drops the escalation exactly when BOTH triggers fire: the worst moment to go silent. The deduplication (one escalation, not two) belongs DOWNSTREAM, in the action; the JOIN must pass. The duel's question — not the prose's accent — decides: 'should both count?' means 'should both triggers still escalate?', and the answer is yes.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The story: Friday's street-food menu prints 'Deal: soup OR salad — pick one', and the app's customiser greys out at both chosen. 'That is not a bug,' Dee says: 'that is the fourth tool.' The walk finds XOR's character — TRUE at the disagreements (T,F), (F,T), FALSE at the agreements (T,T), (F,F) — and the diff against OR scores the one-case duel: three agreements, one difference, the both-true line, where OR says TRUE and XOR says FALSE. The choice rules are named at the stall (one method, one window, one leader, one discount), the one-method payment is traced with both edges refused, and the difference detector reads the market week: awning, queue, buns — three honest TRUEs, differ-or-same, nothing more.",
        "The thesis, argued: the two-input family had both (AND — one permission in four cases) and at-least-one (OR — three permissions), and the market's third promise — exactly-one — fits neither: AND refuses the single choice, OR blesses the double. XOR completes the family, and its refusal at both-true is the only refusal in the belt that points UP: at abundance. The errors of plenty — the stacked discount, the double-booked van, the split payment, the seat sold twice — are the errors kindness cannot catch, because every other join treats more-true as better. Only XOR says what the one-method rule means: one, and ONLY one — and the market's honesty about abundance is priced in that single refused case.",
        "The detector's second job: the same disagreement pattern, reading then against now — the join that notices change, the trigger of every alarm, the headline of every diff, silent about what, when and why (those belong to the readings, the timestamps and the investigation). Two jobs, one shape: differ-or-same — and the learner who reads XOR by its question sees both jobs everywhere.",
        "The bridge, taken: four operations now on the belt — both, at-least-one, the swap, exactly-one — and real conditions are compounds of them: 'accept if (crate AND till) OR (preorder AND paid)'. Which join binds first? Where does the flip land? What computes when? — the three questions of Chapter 5, where the tools learn to work in one line, and the module's arithmetic becomes architecture.",
      ],
    },
  ],

};
