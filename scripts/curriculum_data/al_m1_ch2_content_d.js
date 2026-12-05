// Course 3 (al) — Module 1 Chapter 2 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the jobs, the questions and the promise. The first is the three jobs arithmetic cannot do — hold, generalise, ask-backward — on the stall's week. The second is the questions algebra answers — reverse, planning, what-if — and the pinned formula. The third is the unknowns everywhere (business, science, data) and the promise of Module 3.",
    figures: [
      { number: "Figure 1.4", ref: "Lesson 1", note: "The three jobs: HOLD (the wiped slips, the question held — 45 + 3b = 81); GENERALISE (the season's ledger → one card, checked); ASK BACKWARD (the Saturday plan: 24c ≥ 200 — phrased, decided)." },
      { number: "Figure 1.5", ref: "Lesson 2", note: "The reverse problem (till's ghost: strip 36, divide 12, check forward); the planning problem (8 crates + 8 over — order 9, weighed); the what-if (3b → 4b: one digit, the season updates); the pinned formula (the wall's memory)." },
      { number: "Figure 1.6", ref: "Lesson 3", note: "The unknowns everywhere (business's wall, science's road-rule, data's ghosts); the promise — Module 3's balance: 'every held letter comes back solved.'" },
    ],
    tables: [
      "One table supports this chapter: the ghost-file in Guided practice (the held letter / its rule / its knowns / its margin-note) — the chapter's holds, filed for Module 3.",
    ],
  },

  practical: [
    "Hold one real lost-or-unknown figure this week as a lettered rule (margin-noted, knowns listed) — and mend it by backward-thinking if the numbers allow.",
    "Generalise one repeating list (three lines minimum) into a rule-card and faithfulness-check it at every known line.",
    "Phrase and answer one target-question (a budget, a stock level, a savings goal) — with the honest remainder decided on, both options weighed.",
    "Run one what-if on a rule you use (a rate, a price, a minutes-per-task): what changed, what did not, two cases re-evaluated, the old card kept.",
    "Pin one formula with the full ceremony (write, note, check, backward-test) — and start the wall.",
  ],

  mistakes: [
    { mistake: "The blank instead of the hold: the lost count recorded as '—' and abandoned.", why: "Arithmetic's reflex: no number, no record. But the dash buries the question — next week nobody knows what was missing or what the rule was. The hold (45 + 3b = 81) keeps the question ALIVE; the dash kills it.", fix: "The hold-discipline: any missing number gets its lettered rule — margin-noted, knowns listed, dated. The sentence: 'a dash is a death; a letter is a wait.' The hold costs one line and saves the whole question — and Module 3 will release it." },
    { mistake: "The re-derived rule: every what-if re-computed from scratch by hand.", why: "The lettered rule is treated as static text ('I already did 45 + 3b') — so the price-change triggers a manual season-rewrite (81 lines recomputed by hand) instead of one symbol's change and automatic re-evaluation.", fix: "The what-if discipline: the rule is a MACHINE, not a memo — change the coefficient, re-run the substitutions (b = 12: 93; b = 7: 73), done. The season's arithmetic updates itself because it was never hand-written — it was always the rule, evaluated. 'One digit changed; the machine re-ran.' That is the promotion's whole point." },
    { mistake: "The target as a sum: '200 ÷ 24 — that's the answer, 8 crates' (remainder unnoticed).", why: "The planning question is answered with a bare division and the remainder dropped — 8 crates delivered, 8 rolls short, the Saturday queue discovers the shortfall. The honest remainder is Course 2's discipline; the planning context makes ignoring it expensive.", fix: "The remainder-ritual: compute 200 ÷ 24 = 8 remainder 8 — then DECIDE: order 9 (the spare weighed) or top up 8 loose. The planning answer is not '8'; it is '8 + 8 over, so I order 9 because spares are cheap.' The remainder is the decision's raw material — never the discard." },
    { mistake: "The what-if's blast radius missed: the price changed but the old days' records left stale.", why: "The new card is written and the old records are never re-evaluated or marked — the ledger now mixes two price regimes silently (Tuesday's 81 computed at the OLD price beside Wednesday's 73 at the NEW). The what-if's surgery cut one place; the bookkeeping forgot the other.", fix: "The regime-mark: when a coefficient changes, DATE the change on the wall (the new card pinned, the old card dated 'until 1 Jan') and re-evaluate or annotate the affected records. The surgical answer's second half: 'what changed' includes 'from when'. The ledger's honesty is regime-honest." },
    { mistake: "The promise forgotten: the ghost-file never kept, Module 3 arrives to nothing.", why: "The held letters of these chapters are solved-and-discarded (each backward-thought answer erases its question) — so when Module 3's balance arrives, there is nothing personal to release: the method lands on air instead of on the learner's own waiting ghosts.", fix: "The ghost-file, kept honestly: every held letter copied to one dated page (rule, margin-note, knowns) — solved or not — and carried forward. Module 3's balance then OPENS the learner's own locks, one by one: the method lands on their own waiting questions, and the promise is kept personally." },
    { mistake: "The margin-note skipped on the wall-cards: the pinned formula says 45 + 3b, and nothing says what b is.", why: "The card is pinned in the writer's flush of understanding — and three weeks later (or to the next reader) b is a mystery: the wall's memory is memory only for its author. Course 2's record-discipline applies to rules, not just counts.", fix: "The note-before-pin rule: no card reaches the wall without its margin-note ('b = bun-bags sold'), its check-tick, and its date. The stall's sentence, extended: 'the card is the memory — for everyone, including future-you.' An unnoted formula is half a formula." },
  ],

  guided: [
    {
      title: "Activity 1 — The ghost-file, opened (10 minutes)",
      text: "Hold two real lost-or-unknown figures from your week as lettered rules (margin-notes, knowns listed), mend what the numbers allow by backward-thinking, and copy both to your ghost-file (dated) — for Module 3's release.",
      tableNote: "Table 1 — My ghost-file (page 1)",
      headers: ["The held letter", "Its rule (with knowns)", "The margin-note", "Mended? (backward)"],
      widths: [20, 34, 24, 22],
      rows: [
        ["(example: b)", "45 + 3b = 81", "b = bun-bags sold Tue", "yes — 12 ✓"],
        ["(my ghost 1)", "( )", "( )", "( )"],
        ["(my ghost 2)", "( )", "( )", "( )"],
        ["(dated, for M3)", "", "", ""],
      ],
      tableAfter: "Keep the page: two ghosts held, one or two mended, the file dated — Module 3's balance will arrive to a queue of YOUR questions, and the method will open them one by one.",
    },
    {
      title: "Activity 2 — The what-if, surgical (10 minutes)",
      text: "Choose one rule you use (a rate, a price, a minutes-per-task estimate) and run a what-if: change one coefficient or constant; state what changed and what did not; re-evaluate two real cases; decide the old card's fate (drawer, or dated on the wall).",
    },
    {
      title: "Activity 3 — The planner's week (15 minutes, the chapter's artifact)",
      text: "Run all three jobs on one rule of your own: HOLD one unknown with it; GENERALISE one list with it (faithfulness-checked); ASK BACKWARD one target with it (remainder decided on). Then pin the rule with the full ceremony — and file the exercise's ghosts. The three jobs, one card, one wall.",
      tableNote: "Table 2 — My rule, three jobs",
      headers: ["The job", "The working", "The result"],
      widths: [26, 44, 30],
      rows: [
        ["(hold)", "(one unknown, lettered + noted)", "(held / mended)"],
        ["(generalise)", "(the list, collapsed + checked)", "(the card, faithful)"],
        ["(ask-backward)", "(the target, phrased + decided)", "(the plan, remainder honoured)"],
        ["(pin)", "(write · note · check · backward-test)", "(the wall, one card longer)"],
      ],
      tableAfter: "Keep the record: one rule, three jobs, one pinned card — the chapter's whole case, made personal. And the ghost-file beneath it: dated, waiting, for the balance of Module 3.",
    },
  ],

};
