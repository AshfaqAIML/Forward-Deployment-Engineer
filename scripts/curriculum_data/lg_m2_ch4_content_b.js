// Course 4 (lg) — Module 2 Chapter 4 content, part B: Lesson 2
// (the choice rules and the difference detector) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The choice rules: one method, one route, and the difference detector",
      paras: [
        "The tool is defined; this lesson takes it to work. The CHOICE PATTERN is named (exactly one, by design), the one-method payment and the one-slot window are traced through all four cases, the DIFFERENCE DETECTOR is introduced (XOR answers 'did it change?') — and speech's blur is priced: the one word 'or' that serves two joins, and the habit that keeps them straight.",
      ],
      concepts: [
        {
          term: "The choice pattern — exactly one, by design",
          what: "A CHOICE RULE is a guard that means exactly-one: one method, one route, one slot, one person — and it joins its conditions with XOR. The market runs them everywhere once named: 'one payment method per sale' (card XOR cash — split payments banned); 'one delivery window per order' (morning XOR afternoon — no double-booked vans); 'one shift-leader per shift' (Ben XOR Rosa); 'one discount per basket' (deal XOR loyalty — the till refuses both). The pattern's signature is a REFUSAL at the both-true case: unlike the strict rule (refuses when anything is missing) and the generous rule (refuses when everything is missing), the choice rule refuses when TOO MUCH is chosen — its refusal is an embarrassment of riches.",
          why: "Because choice rules are the ones beginners get wrong by KIND, not by case: the instinct (from Chapters 1-2) is that more true conditions should be better or worse — but the choice rule's enemy is specifically 'both'. Naming the pattern arms the writer: whenever a requirement says 'one of', 'single', 'either... but not both', 'no double', the join is XOR, and the both-true case is the one to test. The refusal-of-both is also good business made arithmetic: the double-booked van and the double-discount are exactly the errors the market cannot afford twice.",
          where: "Payments (one method), bookings (one slot), rosters (one leader), offers (one discount), toggles written as choices.",
          connects: "The exactly-one rule (the pattern's join); the one-case duel (the case that makes it a choice); the difference detector (next concept: the same join, second job).",
          how: "Parse three choice rules, joins named: 'one payment method per sale' → card XOR cash. 'One window per order' → morning XOR afternoon. 'One discount per basket' → deal XOR loyalty. Then trace the both-true case on each: card AND cash both offered → the sale pauses, one must be deselected; both windows → the order form refuses; both discounts → the till applies the better one and says so. Three rules, three refusals of plenty.",
        },
        {
          term: "One method only — the payment traced, both-true refused",
          what: "The chapter's home case, traced like the opening rule and the payment gate before it. The rule: 'one payment method per sale — card XOR cash.' Case one (T,T): both offered — the join is FALSE: the sale cannot complete this way; the customer must drop one. Case two (T,F): card only → TRUE: the sale runs on the card. Case three (F,T): cash only → TRUE: the sale runs on cash. Case four (F,F): neither → FALSE: no method, no sale. The trace's shape: the choice rule refuses BOTH edges — the too-much case at the top and the nothing case at the bottom — and passes only the two one-side cases: the strictest rule about riches and the most generous rule about nothing, in one join.",
          why: "Because the both-true refusal is the case every other join made easy: AND blessed it, OR blessed it louder — and the market's one-method promise is the first rule whose hardest case is SUCCESS at both. Walking it in public teaches the beginner to test the top row on purpose: 'what happens if both?' is now a first-class review question, alongside 'what if neither?'. The trace also shows the join's honesty about the grey-out: the button is not broken, the choice is unmade — and the fix is a choice, not a code change.",
          where: "Every single-select field in every form (one method, one slot, one address); radio buttons (the UI's XOR); the top-row test in code review.",
          connects: "The one-case duel (the top row, fought and decided); the choice pattern (the class this rule belongs to); Chapter 2's payment gate (the OR version — the contrast specimen).",
          how: "Trace the rule aloud, four lines, verdicts included: both (T,T) → FALSE — the sale pauses; pick one (T,F) → TRUE — card sale; the mirror (F,T) → TRUE — cash sale; neither (F,F) → FALSE — no sale. Then the summary: refuses both edges, passes the two middles — and the customer's fix for the top row is a choice, not a complaint.",
        },
        {
          term: "The difference detector — XOR answers 'did it change?'",
          what: "XOR's second job, and its quiet superpower: compare two readings and report whether they DISAGREE. Take one statement at two moments — the awning was up at opening (s1 = TRUE), the awning is up now (s2 = FALSE) — and join them with XOR: TRUE — something changed (the awning came down). The awning still up (s2 = TRUE): s1 XOR s2 = FALSE — no change. The join never says WHAT changed or WHEN: it says only 'differ or same', one value — but that one value is the alarm's whole trigger, the diff's whole headline, the sync engine's whole question. XOR is the join that notices.",
          why: "Because 'what changed?' is the working world's most-asked question (every alert, every diff, every audit, every 'has the order shipped?') and the two-input answer is exactly the disagreement pattern walked in Lesson 1. The beginner who sees XOR as only a menu-join meets it here as the CHANGE detector — the same two TRUE lines, wearing a different job — and the belt's family lesson lands: operations earn multiple jobs, and the jobs are found by reading the pattern, not the name. (The both-true FALSE now reads: 'same then and now — nothing to report'; the both-false FALSE: 'same — still nothing'.)",
          where: "Every alert and diff (then vs now); sync engines (local vs remote); the audit's 'has it changed since the signature?'; toggle-pair comparisons.",
          connects: "The four-case walk (the disagreement lines, reread as change); the flip (disagreement, the family trait); parity (next concept's cousin: XOR stacked across many inputs).",
          how: "Run the detector on a market day: the awning — opening TRUE, noon FALSE → changed: TRUE (send the runner to check the wind). The till — opening TRUE, noon TRUE → unchanged: FALSE. The stock — opening TRUE, noon FALSE → changed: TRUE (sold out — flip the toggle). Three comparisons, three honest answers: differ or same, nothing more — and exactly enough.",
        },
        {
          term: "Speech blurs it — the one word that serves two joins",
          what: "The chapter's honest reckoning with English: the word 'or' is ambiguous, and the market uses both meanings in the same breath. The TILL card ('cash or card') means OR — both working is a fine morning, the sale goes. The MENU ('soup or salad — pick one') means XOR — both chosen is a refusal. The word is identical; the joins are one case apart; and the market's listeners never confuse them, because CONTEXT carries the meaning speech leaves out ('pick one', 'either is fine', 'no double'). The algebra cannot rely on context: ink must carry it — so specifications write the symbol (⊕ or ^), and the both-true question ('should both count?') is the disambiguator.",
          why: "Because the beginner's fear ('I will never know which or they mean') dissolves into a one-question test, and the professional's habit is that test: every 'or' in a requirement is answered by finding the both-true case and asking 'pass or refuse?'. The blur is also a lesson in language vs algebra worth keeping: natural language optimises for speed and leans on context; the algebra optimises for exactness and leans on nothing. The translation between them — the FDE's daily work — is the both-true question, asked until the answer is written down.",
          where: "Every 'or' in every requirement, contract and menu; the both-true question (the disambiguator); specification writing everywhere.",
          connects: "Chapter 2's fork (named there, priced here); the one-case duel (the test, run); the combine (Chapter 5: where the ambiguity would compound, so the symbols must carry it).",
          how: "Run the disambiguator on three real 'or's: 'cash or card' — both true: should the sale pass? YES → OR. 'Soup or salad' — both chosen: pass? NO → XOR. 'Email or phone updates' — both on: pass? Usually YES → OR (both is fine: more updates)... unless the customer said 'one channel only' — then XOR. Three cards, three answers, one question that never fails: WHAT HAPPENS AT BOTH-TRUE?",
        },
      ],
      figure: {
        file: "lg_m2_ch4_fig2_duel.png",
        caption: "Figure 2.11 — The choice rules and the detector: the choice pattern named (exactly one by design — its refusal is an embarrassment of riches: too much chosen); the one-method payment traced through all four cases (both edges refused, the two middles passed — the top row now a first-class test); the difference detector at work (the awning then vs now, the till, the stock — differ or same, one value, exactly enough); and the one word that serves two joins — the both-true question ('should both count?'), the disambiguator that turns speech's 'or' into algebra.",
        reading: [
          "Reading the picture: the left panel is the pattern — the choice rule drawn as a guard with a twist (the refusal points UP: at the too-much case), with the market's four specimens beneath (one method, one window, one leader, one discount).",
          "Read the centre panel as the trace: the one-method payment's four lines — (T,T) → FALSE (pick one: the grey-out is the honesty, not a bug); (T,F) → TRUE; (F,T) → TRUE; (F,F) → FALSE (no method) — refuses both edges, passes the middles.",
          "Use the right panel as the detector and the blur: three comparisons run (awning changed → TRUE; till same → FALSE; stock changed → TRUE); and beneath, the two cards — 'cash or card' (OR: both fine) against 'soup or salad' (XOR: pick one) — with the disambiguator printed: WHAT HAPPENS AT BOTH-TRUE?",
        ],
      },
      exercise: {
        title: "Exercise — Choice, detector, disambiguation",
        task: "Part one: trace one choice rule from your own world through all four cases, both-true refused included. Part two: run the difference detector on three then-vs-now comparisons from your day. Part three: run the disambiguator on three real 'or's — name the both-true behaviour each needs, and the join it chooses.",
        hint: "Part one: e.g., 'one seat booking: window XOR aisle'. Part two: e.g., wifi then/now, battery-threshold then/now, unread-inbox then/now — differ → TRUE. Part three: 'cash or card' (both fine → OR); 'tea or coffee' (pick one → XOR); 'email or post for the bill' (both fine → OR, unless one-channel was demanded).",
        solution: [
          "The choice rule (my world): 'one seat booking: window XOR aisle' — both chosen (T,T) → FALSE: the booking form refuses until one is dropped (too much is the enemy). Window only (T,F) → TRUE: booked. Aisle only (F,T) → TRUE: booked. Neither (F,F) → FALSE: no seat. Refuses both edges, passes the middles — the choice shape, traced.",
          "The detector (my day): wifi — home TRUE, now TRUE → FALSE (same: nothing to report). Battery above 20% — morning TRUE, now FALSE → TRUE (changed: find the charger). Inbox unread — nine then, nine now (unread ≡ TRUE both times) → FALSE (same). Each answer one value — differ or same — and exactly enough to trigger the right alarm.",
          "The disambiguator: 'cash or card' — at both-true (both working) the sale should PASS → OR. 'Tea or coffee' — at both-true (both wanted) the order should REFUSE (pick one) → XOR. 'Email or post for the bill' — at both-true (both channels sent) the promise is... usually fine → OR; but if the customer demanded 'one channel only', both-true should refuse → XOR. Three cards, three answers, one question: what happens at both-true — asked until the ink carries it.",
        ],
      },
    },
  ],

  terminology: [
    ["Exclusive OR (XOR)", "The join of two statements that is TRUE when exactly one is true: p XOR q (paper: p ⊕ q; code: p ^ q). One is good; both is refused; neither is refused."],
    ["The exactly-one rule", "XOR's demand in one line: EXACTLY ONE — the pick-one promise, made arithmetic."],
    ["Disagreement cases", "The (T,F) and (F,T) cases — XOR's two TRUE lines: true precisely where the inputs differ."],
    ["Agreement cases", "The (T,T) and (F,F) cases — XOR's two FALSE lines: both-true and both-false alike mean 'same', and 'same' pays nothing."],
    ["One-case duel", "XOR vs OR: identical in three cases, different in exactly one — (T,T), the both-true line. The whole 'or' vocabulary question, decided by one case."],
    ["Choice rule", "A guard that means exactly-one: one method, one slot, one leader, one discount — joined with XOR; its refusal is an embarrassment of riches."],
    ["Refusal of plenty", "The choice rule's signature: it refuses when TOO MUCH is chosen — the both-true case, the one error kindness cannot catch."],
    ["Top-row test", "The review question the choice rule adds to the belt: 'what happens if BOTH?' — asked on purpose, beside 'what if neither?'."],
    ["Difference detector", "XOR's second job: compare two readings (then vs now) and report whether they disagree — TRUE means 'changed'."],
    ["Differ-or-same", "The detector's whole output: one value, no details — enough to trigger the alarm, never enough to explain it."],
    ["Speech's blur", "Everyday 'or' serves both joins: the till card (OR) and the menu (XOR) say the same word and mean different tables."],
    ["The both-true question", "The disambiguator: 'should both count — pass or refuse?' One question, the join chosen, the ambiguity gone."],
    ["Parity (preview)", "A stack of XORs is TRUE when an ODD number of inputs are true — the even/odd habit from Chapter 3, returning on joins; hardware's parity bit runs on it."],
    ["⊕", "The paper costume: a plus in a circle; say 'x-or'. Exists so the ambiguity never enters the algebra."],
    ["^ (caret)", "The code costume: p ^ q computes XOR on Booleans in most languages."],
    ["The belt", "AND · OR · NOT · XOR (four lit) · COMBINE (next) — the two-input family complete: both, at-least-one, exactly-one."],
  ],

};
