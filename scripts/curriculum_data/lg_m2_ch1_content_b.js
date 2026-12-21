// Course 4 (lg) — Module 2 Chapter 1 content, part B: Lesson 2
// (AND at the stall: guards, gates, honest both) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — AND at the stall: guards, gates, and the honest both",
      paras: [
        "The tool is defined; this lesson takes it to work. The GUARD PATTERN is named (the conditions at the gate, the action behind them), the opening rule is traced through all four cases, the two-condition promises on the cards are read as joins — and AND's width is measured: a conjunction narrows, and the narrowing is the honesty.",
      ],
      concepts: [
        {
          term: "The guard pattern — conditions at the gate",
          what: "A GUARD is the stack of conditions a rule stands in front of: 'if <conditions>, then <action>'. StallLine's opening rule is the home case: guard = 'the crate has arrived AND the till is open', action = 'orders are accepted'. The app's whole grammar is guards: 'if order AND payment, print receipt'; 'if stock AND open, show the card'. Reading a rule as a guard is the working-world skill: find the conditions, find the join, find the action — in that order — and the rule has no remaining mystery. The guard also says where to look when something fails: the guard, not the action, is where rules break.",
          why: "Because guards are how every app, form and procedure on earth writes its rules, and Module 2 is where the learner starts reading them fluently. Naming the pattern separates the three jobs a rule does (test the conditions, join them, fire the action) so each can be checked alone — the debugging habit of the whole profession: a broken rule is a broken guard or a broken action, and the guard breaks far more often.",
          where: "Every if-statement in every program; every form's validation ('name AND email AND consent'); the market's own rules on the cards and the slate.",
          connects: "The conjunction (the guard's join); the opening rule (next concept: the home case traced); the one-false rule (the guard's refusal); Module 4's conditionals (the if...then, formalised).",
          how: "Parse three guards from the stall, parts labelled: 'if crate AND till, accept orders' — conditions: crate, till; join: AND; action: accept. 'if stock AND open, show the card' — conditions: stock, open; action: show. 'if queue AND awning, call the runner' — conditions: queue, awning; action: call. Three guards, three actions, one join.",
        },
        {
          term: "The opening rule — crate AND till, all four cases",
          what: "The chapter's home case, traced completely for once — not just the happy morning. The rule: 'if p AND q, orders are accepted', with p the crate, q the till. Case one (T,T): Monday nine o'clock — join TRUE, orders accepted. Case two (T,F): crate in, till shut — join FALSE, orders refused; the crate's truth bought nothing. Case three (F,T): pre-dawn — join FALSE; the open till (a leftover from yesterday) bought nothing either. Case four (F,F): the dead morning — join FALSE. One TRUE line in four, and the other three are refusals. That is the whole rule, and it fits in one breath because AND only ever has one true line.",
          why: "Because beginners trace only the happy path and meet the other three as surprises in production. Walking all four cases of a real rule, once, in public, is the habit that later saves the learner in code review and in incident review ('we tested it when everything was up; nobody asked what happens when the crate is late'). It also shows the economy of the strict join: four cases, one permission — the rule is a narrow gate by design.",
          where: "Every rule with two conditions; code review ('did we test the false paths?'); every acceptance checklist.",
          connects: "The four-case walk (the rule, run on it); the one-false rule (cases two and three are its proof); the guard pattern (the rule's frame).",
          how: "Trace the rule aloud, all four lines, verdicts included: T,T → accept (Monday 9am). T,F → refuse (crate in, till shut). F,T → refuse (no crate; yesterday's open till fooled nobody). F,F → refuse (pre-dawn). Then the summary sentence: 'one permission in four cases — the gate is narrow by design.'",
        },
        {
          term: "The two-condition promises — cards and windows",
          what: "The market's ANDs that never say the word. The price card: 'while stocks last AND open for business' — a promise whose guard has two conditions, and the card fails if either fails (sold out: the promise ends, however open the shop is; closed: the promise ends, however full the shelf). The delivery window: 'between nine and eleven, if the shop AND the road are open' — three conditions stacked with ANDs (time in window, shop open, road open). Reading such promises is reading conjunctions in work clothes: strip the manners off the sentence and a guard with two or three conditions is left standing.",
          why: "Because the working world writes its rules in polite prose, and the learner's job (the FDE's job, daily) is to convert prose into joins so the rule can be checked, tested and automated. The card also teaches the economics of the strict join: a two-condition promise is worth LESS than each single condition alone (it fails more often) — and that is why sellers write them carefully and buyers read them carefully. The narrowing is not a trick; it is arithmetic.",
          where: "Every warranty, ticket, coupon and window ('valid Saturday AND Sunday'); every delivery and opening promise; every SLA with two clauses.",
          connects: "The guard pattern (the promise's frame); AND narrows (next concept: the width, measured); Module 5's sets (intersection, the same narrowing on collections).",
          how: "Read two promises, guards stripped: 'while stocks last AND open' → guard: stock AND open; action: the offer stands. 'Between nine and eleven, if the shop AND the road are open' → guard: nine-to-eleven AND shop AND road; action: the van goes. Then value each on a bad day: sold out → the card's promise ends; road closed → the window's promise ends, whatever the clock said.",
        },
        {
          term: "AND narrows — the honest width",
          what: "The chapter's measurement. A join has a WIDTH: how many of the four cases it lets through. AND lets through exactly one (T,T) — narrower than either of its inputs alone, each of which is true in two cases. So adding a condition with AND always NARROWS the rule: 'crate' is true two mornings in four; 'crate AND till' is true one morning in four; 'crate AND till AND queue' would be true in at most one. The promise gets harder to satisfy with every condition — that is what adding an AND means, and it is why the strict join is the shape of every gate that means to be hard.",
          why: "Because width is the join's economics, and the learner who measures it stops being surprised by refusals. The measurement also previews the whole belt: OR will be shown to widen (three cases through — next chapter), NOT flips width into its complement (Module 1 called it the referee). And in Module 5 the same idea returns on collections: intersection narrows exactly the way AND narrows. Width is a thread through the course, cut here.",
          where: "Every multi-condition rule (forms, launches, payments); filter design (more ANDs, fewer results); Module 5's intersection (the same narrowing, on sets).",
          connects: "The four-case walk (width read off the walk); OR (the widening counterpoint, next chapter); Module 5's intersection (the narrowing, on collections).",
          how: "Measure three widths on the canon, mornings counted: 'crate' alone — true in 2 of 4 cases. 'crate AND till' — true in 1 of 4. 'crate AND till AND queue-longer-than-five' — at most 1 of 4, and on Tuesday 9am (all three true) exactly 1. The sentence: 'every AND takes a case away; the gate gets narrower; that is the arithmetic of adding a condition.'",
        },
      ],
      figure: {
        file: "lg_m2_ch1_fig2_guards.png",
        caption: "Figure 2.2 — AND at the stall: the guard pattern named (conditions → join → action) on three market rules; the opening rule traced through all four cases (one permission, three refusals); the two-condition promises stripped of manners ('while stocks last AND open' — the card; 'nine AND eleven, shop AND road' — the window); and the width measured — AND narrows: every condition takes a case away.",
        reading: [
          "Reading the picture: the left panel is the guard — the frame drawn once (CONDITIONS → JOIN → ACTION) and three stall rules parsed into it, the opening rule at the top.",
          "Read the centre panel as the trace: the opening rule's four lines written as a column (T,T → accept; T,F, F,T, F,F → refuse), with the summary printed beneath: one permission in four cases — the gate is narrow by design.",
          "Use the right panel as the width: a little scale — 'crate' alone true in 2 of 4; 'crate AND till' true in 1 of 4; 'crate AND till AND queue' at most 1 — and the sentence: every AND takes a case away. The promises (card, window) sit beneath as worked specimens.",
        ],
      },
      exercise: {
        title: "Exercise — Guards, promises, widths",
        task: "Part one: parse one guard from your own world (conditions, join, action — labelled). Part two: strip one polite promise to its guard and value it on a bad day. Part three: measure a width — take a rule with one condition, add a second with AND, and say in how many of the four cases each version is true.",
        hint: "Part one: e.g., 'if the kettle is on AND the mug is clean, tea is possible'. Part two: e.g., a shop's 'open late on Thursdays during term time' → guard: Thursday AND term-time; bad day: a holiday Thursday (term-time false) → closed late, however Thursday it is. Part three: p alone: true in 2 of 4; p AND q: true in 1 of 4 (the narrowing is the answer).",
        solution: [
          "The guard (my world): 'if the kettle is on AND the mug is clean, tea is possible' — conditions: kettle (the light), mug (look in it); join: AND; action: tea may proceed. One frame, three jobs, each checkable alone.",
          "The promise stripped: 'open late on Thursdays during term time' → guard: Thursday AND term-time. The bad day: a holiday Thursday — Thursday TRUE, term-time FALSE → the guard is FALSE, the shop shuts on time; the true Thursday rescued nothing. Polite prose outside, conjunction inside.",
          "The width: with one condition (p), the rule is true in 2 of 4 cases (p T whatever q says). With two (p AND q), true in 1 of 4 — exactly the T,T case. The measurement: adding the AND removed one true case and left the refusals standing. Every condition narrows; that is the arithmetic, and the reason three-condition forms are so hard to pass.",
        ],
      },
    },
  ],

  terminology: [
    ["Conjunction", "The join of two statements that is TRUE only when both are true: p AND q (paper: p ∧ q; code: p && q). The chapter's operation."],
    ["The both-rule", "The conjunction's demand in one line: BOTH must hold — never 'at least one', never 'sort of both'."],
    ["Four-case walk", "The module's method: two statements make four cases — (T,T), (T,F), (F,T), (F,F) — and the operation answers all four, by hand, case by case."],
    ["One-false rule", "AND's character read off the walk: one false input is fatal; the true condition rescues nothing. No negotiation."],
    ["Guard pattern", "A rule's shape: if <conditions joined>, then <action>. The conditions at the gate; the action behind them."],
    ["Guard", "The conditions-stack a rule stands in front of — where rules break when they break."],
    ["The opening rule", "The home case: 'if the crate has arrived AND the till is open, orders are accepted' — StallLine's first rule, traced through all four cases."],
    ["Two-condition promise", "A polite sentence whose guard holds two conditions joined by AND — 'while stocks last AND open'."],
    ["Width (of a join)", "How many of the four cases the join lets through. AND's width is one case: the narrowest on the belt."],
    ["AND narrows", "Adding a condition with AND always removes cases: the rule becomes harder to satisfy, never easier."],
    ["Costume", "One idea in its three inks: AND in speech, ∧ on paper, && in code — same join, different clothes."],
    ["Wedge (∧)", "The mathematician's AND — Boole's algebra made symbol; say 'and'."],
    ["Happy path", "The case everyone tests (everything true); the other three cases are where production surprises live."],
    ["False path", "A case with at least one false input — the refusals. Traced in this chapter as first-class citizens."],
    ["Narrow gate", "The design result of the strict join: one permission in four cases — the shape of every rule that means to be hard."],
    ["The belt", "The operations console's five tools: AND · OR · NOT · XOR · COMBINE — one chapter each, then the diploma."],
  ],

};
