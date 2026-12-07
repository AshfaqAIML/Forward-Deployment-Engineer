// Course 5 (ps) — Module 1 Chapter 4 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the vocabulary, the kill and the ally. The first shelves the three sources and draws the six limit words as the fences they cut. The second runs the kill and the passport — the quotient dying on paper, three candidates at the window, and the two orders with their price tags. The third fishes the silent rules with the two tests, then draws the ally: the answer set shrinking fence by fence until one line of arithmetic ends it.",
    figures: [
      { number: "Figure 1.10", ref: "Lesson 1", note: "The vocabulary: three shelves of sources (the world — unarguable; people — negotiable with the person; the things — structural), six limit words as fence shapes (ceiling, floor, band, fit, step), and the sorting question — facts describe, constraints judge." },
      { number: "Figure 1.11", ref: "Lesson 2", note: "The work: 37.5 dying on paper (the four-beat kill line), the passport window refusing 38 and 37.5 and stamping 37, and the cheap order's two minutes priced against the expensive order's re-run." },
      { number: "Figure 1.12", ref: "Lesson 3", note: "The ally: the near-miss (332 kg) refused whole beside the re-plan (295 kg) stamped; the THINGS and CLOCK nets fishing three silent rules onto the line; and the funnel — any number, then 0-37 whole, then 35 — each fence labelled with the rule that cut it." },
    ],
    tables: [
      "A reading order for the pictures: Figure 1.10 while learning the words (hunt limit words in everything you read for a day); Figure 1.11 at the moment of computing (the kill and the stamps, written, every time); Figure 1.12 when a plan has two or more rules, or feels stuck (flush the silents; let the fences narrow).",
      "The funnel in Figure 1.12 is the chapter's whole argument in one shape: every fence the world adds is a cut the solver does not have to make — the constraints are the solving's allies, and the funnel's end is a plan that fits.",
    ],
  },

  practical: [
    "Hunt limit words in the wild today: circle every 'at most', 'at least', 'no more than', 'exactly', 'between' and 'whole' you meet — in signs, policies, specs, messages — until the vocabulary is reflex.",
    "Run one cheap order deliberately: before your next calculation, write the rules line first — limit word, source, teeth — and only then compute; feel the re-run you never needed.",
    "Write the kill line once this week: the arithmetic's yes, the judge that refused it, the survivor, the room left — '37.5 → killed by whole crates → 37 → 4 kg spare' — recorded on the page, not at the ramp.",
    "Flush one silent rule with the two tests: what comes in lumps (things)? what ends (clock)? Add one rule nobody wrote down to a live plan's line.",
    "Make the ally turn once when stuck: ask 'which rule would narrow this?' — find the unlisted constraint, add it, and watch the fog of options become a shortlist.",
  ],

  mistakes: [
    {
      mistake: "Treating the limit words as scenery",
      why: "Rules read like description — 'the van takes at most 300 kg' sits in the sentence like a fact about the van, not a fence around the answer.",
      fix: "Circle them like Chapter 2's asking words: a limit word is the question's other half — the fence the answer must stand inside.",
    },
    {
      mistake: "Computing first, meeting the ramp later",
      why: "Arithmetic is comfortable and familiar; rule-hunting feels like delay — so the division sails, and the world teaches the rule at full price.",
      fix: "The cheap order: rules before arithmetic, every time — a rule found early re-aims the sum; found late, it re-does it.",
    },
    {
      mistake: "Shipping an answer with no stamps",
      why: "The number computed feels finished, and feasibility feels implied — until the ramp, the till or the app refuses it in front of an audience.",
      fix: "The passport run, written: the candidate walks the rules line, every rule stamps or refuses, and the stamps are the shipping licence.",
    },
    {
      mistake: "Relaxing after the first stamp",
      why: "One green check feels like a pass — the van fits, the plan feels safe — and the second judge (the float, the clock) catches the plan later.",
      fix: "No partial passes: the run continues to the LAST line of rules before any candidate is called feasible.",
    },
    {
      mistake: "Arguing with the world's rules",
      why: "Constraints feel like obstacles, and the natural response is negotiation — but the plate is not a policy, and Amara's float is not the plate.",
      fix: "Sort by source: the world's rules are re-planned around, people's rules are negotiated with their owner (by name, with evidence), the things' rules are designed with.",
    },
    {
      mistake: "Editing a stamped plan without re-reading it",
      why: "The re-plan that fixed the plate feels like the plan that passed the plate — and the edit quietly broke the clock or the float nobody re-checked.",
      fix: "The re-read against the written rules line after EVERY edit: fresh eyes, every stamp re-earned, the plan's last door before the world's.",
    },
  ],

  guided: [
    {
      title: "Guided activity 1 — The rule hunt, on your own day",
      text: "Collect five real rules from your week — a sign, a policy, a package, a promise, a closing time. For each: underline its limit word (or note that it was silent), name its source (world, people, things), and state its teeth (what dies if broken). Write them as a rules line, in the chapter's format. Five rules, one page — and you own the vocabulary.",
    },
    {
      title: "Guided activity 2 — The passport, run and written",
      text: "Take a real decision you face (a purchase inside a budget, a plan inside a time limit, a load inside a weight). Write the rules line first. Then run the passport on THREE candidates — one you expect to fail, one borderline, one safe — writing every stamp and refusal. Record the kills and the survivor. The written run is the deliverable: it is the difference between 'I checked' and 'here is the evidence'.",
      tableNote: "A completed passport run for Thursday's loading (adapt with your own candidates)",
      headers: ["Candidate", "Rule 1: plate (≤ 300 kg)", "Rule 2: whole", "Rule 3: packs of 6", "Verdict"],
      rows: [
        ["37 crates + 12 packs = 332 kg", "332 > 300 — REFUSED", "—", "—", "infeasible (died at rule 1)"],
        ["36 crates + 5 packs = 303 kg", "303 > 300 — REFUSED", "—", "—", "infeasible (died at rule 1)"],
        ["35 crates + 5 packs = 295 kg", "295 ≤ 300 ✓", "whole ✓", "sanctioned split ✓", "FEASIBLE — 5 kg room"],
      ],
      tableAfter: "Read the verdict column: two kills written, one survivor stamped — and the room left (5 kg) recorded for the next candidate. The table is the morning's evidence, not its memory.",
    },
    {
      title: "Guided activity 3 — The ally turn, felt",
      text: "Take a choice you are genuinely stuck on (too many options). List the rules that actually apply — budget, time, size, people's policies — and add any silent ones the two tests flush (lumps? ends?). Then redraw your options INSIDE the fences. Count before and after: how many options did the rules kill? The killed ones are the ally's gift — and if the shortlist is still long, hunt the missing rule: one more fence usually ends it.",
    },
  ],

};
