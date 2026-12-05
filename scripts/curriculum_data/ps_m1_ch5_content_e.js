// Course 5 (ps) — Module 1 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the coat, the arrows, the audit — moving from splitting to ordering to auditing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Open this coat into a parts list (three to five questions, asking words and units): 'get the stall ready for the market day'.", hint: "The knowing-question opens it: what must Ben know before he can act? Stock, van, money, people — the Saturday four, wearing a different coat." },
      { q: "B2. Rewrite these fog parts as question parts: 'sort the van thing'; 'do the money side'; 'fix the staff problem'.", hint: "Each needs its asking word and unit: WHEN (a time), HOW MUCH (coins), WHO (a name)." },
      { q: "B3. Name the size feeling: why does 'sort out Saturday' frighten before the split and feel ordinary after it? One sentence, honest.", hint: "Nothing about Saturday changed between the two feelings — what changed is what the mind is holding." },
    ],
    intermediate: [
      { q: "I1. Draw the feeding on this list: (1) how many chairs must be rented? (2) how much do the chairs cost? (3) when does the hall open for setup? (4) who carries the chairs inside? Test each pair; draw the arrows; mark the free parts.", hint: "The chair count feeds the cost AND the carrying; the hall's time feeds the carrying; nothing eats the cost or the time." },
      { q: "I2. Read the order off your arrows from I1, and write the plan line — feeding named in every clause. Which part runs first, and why exactly that one?", hint: "The part that eats nothing and is eaten by two rows goes first; every clause of the plan line should name what feeds what." },
      { q: "I3. Run the cover-the-whole check on this split of 'organise the stall's birthday sale': (1) HOW MUCH discount per item? (2) WHEN does the sale run? (3) HOW MANY posters? — and say which clause of the coat is uncovered.", hint: "The coat said the sale was for the CUSTOMERS — who tells them? A people-clause hides in 'posters' or behind it." },
    ],
    challenging: [
      { q: "C1. Full treatment: split, order, plan line, and audit for 'prepare the stall for the summer break (two weeks closed, one week reopening)'. Hunt the people-clauses deliberately; fold whatever the first split misses.", hint: "The coat holds at least: what spoils while closed (the CLOCK test), what gets ordered for reopening (the stock part), who covers the reopening week, and WHO AGREES to close at all (the permit-shaped clause)." },
      { q: "C2. The doubling scan: a list holds 'HOW MUCH change money for the morning?' and 'HOW MUCH cash should the float carry?'. Run the doubling test, merge or split honestly, and say what the un-merged list costs by noon.", hint: "If the float IS the change money, one question wears two lines — two answers that disagree at the till." },
      { q: "C3. The stop test, argued: Rosa plans 'write the delivery report' as seven parts — open the file, list the week's legs, total the kilometres, write the summary, check the numbers, print it, hand it in. Restore what was never a part, keep what earns the toolkit, and say which chapter owns what remains (the steps inside the kept part).", hint: "The toolkit trip on 'list the legs and total them' is real (facts, units, an addition — 12 legs to total); 'open the file' and 'print it' are a procedure, not parts." },
    ],
  },

  revision: [
    "A monster problem is several questions wearing one coat — its fog is multiplicity, and the knowing-question opens the coat.",
    "A part is one sub-question with its asking word and its unit — answerable, toolkit-ready, never an imperative.",
    "The parts list is one line per part, questions only, units named — and writing it IS the understanding.",
    "The size feeling is a memory effect: the mind slides holding four interleaved questions; four written rows do not slide.",
    "The feeding is one part's answer appearing in another part's knowns — drawn as arrows, tested pair by pair.",
    "The order is read off the arrows: a part can run when every part it eats is done — never from mood.",
    "Wrong orders cost guesses and re-solves; right orders are the helper chain, one question wide, scaled across the list.",
    "The working discipline: one part at a time, the rest covered, each answer carried back into the knowns.",
    "The cover-the-whole check audits the list against the coat's words: nothing missing, nothing doubled.",
    "People-clauses (who permits, who helps, who knows) hide hardest — hunt them deliberately when auditing.",
    "The stop-splitting rule: a part is done when the toolkit trip would cost more than the doing — over-splitting is a failure mode.",
    "The bridge: Module 1 splits to UNDERSTAND; Module 4's Chapter 21 splits to SOLVE — same tool, different altitude.",
  ],

  engineering: [
    "The parts list is the project plan's first page, and the knowing-question is how real scope is found. 'Sort out the checkout' arrives at Dee's team as a coat; the knowing-question opens it into — what must we know? — the failure rate (a count), the slowest step (a time), the payment provider's limits (rules), who owns the fix (a name). Four rows, no fog, and the plan's first page writes itself. Engineers who skip the split plan in adjectives ('make checkout better'); engineers who split plan in questions their sprint can answer.",
    "The arrows are the dependency graph — the industry's formal name for the feeding, drawn in every serious planning tool. 'Tests must pass before deploy', 'the schema migration feeds the feature', 'the permit feeds everything' — Saturday's three arrows, wearing engineering nouns. The mood-order's cost has an industry name too: blocked work, re-planning, and the re-solve of every task built on guessed inputs. Teams that draw arrows before dating tasks are not slower; they are the teams whose plans survive contact with the week.",
    "The carry rule is the interface contract, in miniature: one part's output is the next part's input, written down and typed. In code reviews, the classic failure is the implicit handoff — 'the tests will obviously pass before the deploy' — never written, quietly false. The discipline of writing each part's answer into the shared list (the ticket's comment, the handover doc's line) is this chapter's carry rule, scaled to a team: the plan is only as good as the written carries between its parts.",
    "The cover-the-whole check is requirements traceability — the auditor's tool and the industry's requirement, run clause by clause: every clause of the brief covered by some part, nothing covered twice. The missing part has an industry name (the un-owned requirement — the permit clause nobody lists until the pitch is booked) and a classic hiding place: people-clauses, ownership clauses, the 'who agrees' that no number-trained eye writes down. The doubling scan is scope creep's mirror: two parts answering one question is two teams building one feature — argued over at the integration, paid for twice.",
    "And the stop rule is the granularity discipline every senior engineer carries: split services, not functions — a ten-line script has no parts, and a parts list on it is process costing more than work. The same rule sets the sprint's task sizes ('a task is done when its test trip fits inside it') and the documentation's depth ('document the decisions, not the keystrokes'). The chapter's bridge note is the career's shape, stated early: juniors learn to split to understand, mid-levels learn to split to execute, seniors learn to know — at a glance — which altitude the room needs.",
  ],

  answers: [
    { ref: "B1", answer: [
      "The coat, opened: (1) HOW MANY crates, trays and packs does market day need? (unit: counts — the stock part). (2) WHEN must the delivery van arrive, given the load? (unit: a time). (3) HOW MUCH change money should the float carry? (unit: coins). (4) WHO covers the stall during the wholesale run? (unit: a name). Four rows, four asking words, four units — the same four questions Saturday always held, now on a page with edges.",
    ] },
    { ref: "B2", answer: [
      "'Sort the van thing' → 'WHEN must the van arrive, and WHAT load will it carry?' (asking words: when/what; units: a time and kilograms). 'Do the money side' → 'HOW MUCH change money should the float carry for the morning's first hour?' (asking word: how much; unit: coins). 'Fix the staff problem' → 'WHO covers the 10:00 to 11:00 handover, and WHO agrees the cover?' (asking word: who; unit: names). Three rewrites, and each now passes the toolkit test — facts to hunt, rules to check, an answer with a unit.",
    ] },
    { ref: "B3", answer: [
      "The fright is a MEMORY effect, not a size effect: held in the head, four interleaved questions slide — bits blur, priorities wobble, nothing settles — and the sliding feels like hugeness. After the split, the same four questions sit as written rows: nothing slides, each row can be faced alone, and each alone is an ordinary Chapters-1-4 problem. Saturday never changed; the working memory's load did — which is why the cure is a page, not courage.",
    ] },
    { ref: "I1", answer: [
      "The feeding, tested pair by pair: chairs → cost — the count (how many chairs) appears in the cost (how much at the per-chair rate): ARROW. chairs → carrying — the count decides who carries and how many trips: ARROW. hall time → carrying — the carrying can only happen when the hall opens: ARROW. cost → nothing; time → nothing beyond carrying (already drawn). Free parts: the cost part (eaten by nothing — delegable to whoever holds the purse) and the time part's answer is eaten only by carrying. Three arrows, two free-ish rows.",
    ] },
    { ref: "I2", answer: [
      "The order, from the arrows: chairs = 1 (eats nothing; eaten by cost and carrying); hall time = 2 (eats nothing; eaten by carrying — runnable in parallel with chairs in principle, but its answer is needed before carrying); carrying = 3 (eats chairs and time); cost = free (runs after chairs, anytime — no one eats it). The plan line, clauses with feedings: 'first the chair count (cost and carrying eat it); then the hall's opening time (carrying eats it); then the carrying plan (from the count and the hour); the cost can be priced any time after the count — free part, delegate it.' First run: part 1, the count — it unlocks two rows.",
    ] },
    { ref: "I3", answer: [
      "The audit, clause by clause: the coat — 'organise the stall's birthday sale' for the CUSTOMERS. Part 1 (discount) ✓ covers 'sale's prices'; part 2 (when) ✓ covers 'runs'; part 3 (posters) touches 'customers' but does not ANSWER the people-clause — WHO tells the customers, and does the app announce it (StallLine's banner)? The uncovered clause, named: 'WHO announces the sale to the customers — posters, the app, or both, and WHO agrees the discount's size with Amara (the permit clause inside part 1)?' Two folds: the announcement part (who; unit: channels and a name) and part 1's hidden permit ('discount approved BY WHOM?' — Amara's signature rides on the pricing). The audit found what the number-eyes skipped, twice.",
    ] },
    { ref: "C1", answer: [
      "The split, ordered, audited: (1) WHO agrees to close for two weeks — the permit-shaped clause, hunted deliberately (Amara signs; the regulars are warned): order 1, feeds all. (2) WHAT spoils while closed? (the CLOCK test: the juice's 3-day shelf, the buns' daily bake — nothing is stocked for the break): order 2. (3) WHEN is the deep clean and the cooler service? (the break is the only window the engineer's Tuesday visit can stretch): order 2, parallel. (4) HOW MUCH stock for reopening week? (the stock part, for the relaunch — sales notes say the first week back runs 20% hot: 6 crates, 5 trays, 7 packs): order 3, eats the permit and the dates. (5) WHO covers the reopening week's handover? (Rosa's cousin; eats nothing): free, delegable. The plan line: 'sign the closure (feeds all); plan the break's service and clean (the window's work); order the relaunch stock (from the hot-week rule); book the cover (free).' The audit against the coat's words: 'closed' ✓ (1, 2), 'reopening' ✓ (4, 5), 'two weeks' ✓ (the service window), 'one week' ✓ (the hot-week order) — every clause covered, no doubling: the float of the break is not the float of the reopening, and the list keeps them apart.",
    ] },
    { ref: "C2", answer: [
      "The doubling test: the float IS the change money — 'how much change for the morning' is the float question's body, not a second question. The merge: one line, 'HOW MUCH cash should the float carry for the morning?' (unit: coins). What the un-merged list costs: two solves — Ben prices the morning at 54 coins of change and the float line at 60; by noon the till holds two answers for one question, the count is argued at the counter (which number was the PLAN?), and the audit trail shows both stamps green — because each line was, separately, reasonable. One question, two lines, two truths, one till: the doubling scan exists for exactly this morning.",
    ] },
    { ref: "C3", answer: [
      "The stop test, part by part: 'open the file' — a keystroke, not a part: restore. 'print it, hand it in' — procedure tail, not parts: restore (one line: 'produce and deliver'). 'check the numbers' — real toolkit work (the totals re-added, the units re-read: 12 legs, 2.4 + 1.8 + ... each with its unit): KEEP. 'list the week's legs and total the kilometres' — the report's actual spine: facts hunted, units worn, an addition run (the week's legs, totalled in one column): KEEP — and it earns the full treatment. 'write the summary' — KEEP, but it eats the totals (arrow: totals → summary), so it is ordered after. The restored plan: 'the report' = one kept part (list + total + check, with its arrows drawn inside) plus one restored line (produce and deliver). What remains of the steps INSIDE the kept part — open, list, total, check — belongs to Module 4's Chapter 21: the execution altitude, where steps are proper citizens. Rosa's seven parts are now two honest lines and one pointer down the road.",
    ] },
  ],

};
