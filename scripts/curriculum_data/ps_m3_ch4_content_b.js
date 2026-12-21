// Course 5 (ps) — Module 3 Chapter 4 content, part B: Lesson 2
// (the term rule, downhill members, the two-terms trick) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The term rule, the downhill members, and the two-terms trick",
      paras: [
        "The family is official; this lesson pays its bills. The term rule that jumps to any seat from any start, the downhill members whose negative differences carry them to zero, and the two-terms trick that rebuilds a whole family from two far-apart facts.",
      ],
      concepts: [
        {
          term: "The term rule — first term, plus one step less than the seat number, times the difference",
          what: "THE TERM RULE is the family's jump, and it serves every start. In market words: THE TERM AT ANY SEAT IS THE FIRST TERM, PLUS ONE STEP LESS THAN THE SEAT NUMBER OF STEPS. Seat five of the 30-strip: first term 30, difference 6, one step less than five is four — 30 + 4 × 6 = 54. Seat ten of the rows: 4 + 9 × 4 = 40. Seat five of the float (downhill): 40 − 4 × 5 = 20. The rule's logic is one honest walk compressed: to stand at seat five you climb four risers from seat one, and four risers of 6 is 4 × 6 — the walk was always the truth; the rule is the walk, paid once, said forever.",
          why: "Because pure strips (first term one step's worth) were never the whole estate: the 30-strips of the world — standing stocks, opening balances, shelves that begin mid-story — climb by honest constant differences too, and they deserve the same one-multiplication jumps the pure strips earned in Chapter 3. The rule also keeps its own honesty visible: 'one step less than the seat number' is the off-by-one that catches every beginner once, and the market-words version says the walk out loud so the off-by-one is caught in the sentence instead of in the answer.",
          where: "Every far-seat question on any member: 'what does the tenth row hold?', 'what does hour six's stock read?', 'what has the float become after seven bags?'",
          connects: "Chapter 3's position rule (the pure case: when first term = difference, 24 + 3 × 24 = 24 × 4 = 96 — same answer, two forms); the riser check (the rule's audit); Chapter 6 (the rule, run backwards, finds missing first terms).",
          how: "Run three jumps, one per uniform: rows, seat ten — 4 + 9 × 4 = 40 bottles (check by riser: 4 + 8 × 4 = 36 at nine, then 36 + 4 = 40); 30-strip, seat five — 30 + 4 × 6 = 54 (check: 30 + 3 × 6 = 48 at four, then 48 + 6 = 54); float, seat seven — 40 − 6 × 5 = 10 coins (check: 40 − 5 × 5 = 15 at six, then 15 − 5 = 10). Three jumps, three risers, three agreements.",
        },
        {
          term: "Downhill members — negative differences, zero boundaries",
          what: "THE DOWNHILL MEMBERS are the family's draining lists: the float (first term 40, difference −5) walks 40, 35, 30, 25, 20, 15, 10, 5, 0; the Sunday stock (first term 120, difference −24) walks 120, 96, 72, 48, 24, 0. The term rule serves them without modification — seat eight of the float: 40 − 7 × 5 = 5 — and their boundaries are the world's: downhill arithmetic would subtract forever, but floats empty, shelves go bare, and the honest entry records the run-out time (the float reaches zero at seat nine; the stock at seat six, checked by the term rule: 120 − 5 × 24 = 0).",
          why: "Because the market drains as much as it fills, and a family that only answered uphill lists would answer half the ledger. The downhill members also carry the boundary's sharpest lesson: the term rule will happily answer 'seat forty of the float: 40 − 39 × 5' with a negative number — a float of −155 coins, an honest computation of a world that never happens — and the family's discipline is to write the boundary beside every far seat, exactly as the van's 300-kilogram wall always demanded. Arithmetic goes forever; the world gets the last word.",
          where: "Every drain the market runs: floats, stocks, batteries of phones, packets of snacks, hours of the trading day.",
          connects: "Chapter 2's negative steps (the same members, now with the family's full toolset); the run-out time (the boundary question, answered by the rule instead of the walk); the van wall (Lesson 3's boundary case with teeth).",
          how: "Walk the float to its zero with the rule: seat five — 40 − 4 × 5 = 20; seat nine — 40 − 8 × 5 = 0; and the run-out verdict: the ninth bag empties the float (the walk confirms it: the eighth bag leaves 5 − 5 = 0). Then the honest boundary line: 'seats ten and beyond: the rule computes, the world refuses — no bag nine buys ice from an empty float.'",
        },
        {
          term: "The two-terms trick — far-apart facts name the whole family",
          what: "THE TWO-TERMS TRICK rebuilds a whole family from two known terms and their seats: the stained ledger's third term 24 and eighth term 84 are five gaps apart (from seat three to seat eight), so the five gaps carry 84 − 24 = 60, and each gap carries 60 ÷ 5 = 12 — the common difference; then the first term stands two steps below the third: 24 − 2 × 12 = 0. Card: (0, 12) — the twelves from zero, walked clean out of a coffee stain. The trick's law: THE DIFFERENCE BETWEEN TWO TERMS, DIVIDED BY THE NUMBER OF GAPS BETWEEN THEIR SEATS, IS THE COMMON DIFFERENCE — and two terms with seats name a family that one term alone never could.",
          why: "Because damaged pages are the real world's default: ledgers stain, tallies tear, and the market still needs its answers. The trick is also the family test grown to far pairs — the difference holds across five gaps exactly as it holds across one, or the family test never passed in the first place — and it is Chapter 6's whole method arriving early and honestly: two honest neighbours, some known distance apart, and the walk between them that fills the stain. Ben's stained ledger, answered in the chapter's first pages, was this trick doing its first day's work.",
          where: "Every stained, torn or partial page; every family whose membership must be proven from two far facts; Chapter 6's entire subject, previewed in three moves.",
          connects: "The common difference (the trick's whole yield); the family test (the difference must hold at every gap in between — check when the middle seats are readable); Chapter 6's neighbour walk (the trick with one gap, used to find the term in the middle).",
          how: "Run the trick on a second stain, slowly: fifth term 40, ninth term 64 — four gaps; 64 − 40 = 24; 24 ÷ 4 = 6 — difference 6; first term: four steps below seat five is seat one, so 40 − 4 × 6 = 16; card (16, 6); check by walk: 16, 22, 28, 34, 40 — seat five is 40, as promised, and the family is whole from two facts.",
        },
        {
          term: "The riser check — every jump's cheap audit",
          what: "THE RISER CHECK is the family's audit habit, and it never costs more than one extra jump and one step: JUMP TO SEAT N, JUMP TO SEAT N MINUS ONE, WALK ONE STEP — agreement means honest. Seat ten of the rows: 4 + 9 × 4 = 40; seat nine: 4 + 8 × 4 = 36; one riser: 36 + 4 = 40 — agreement. The check is not decoration: the term rule's 'one step less than the seat number' is an off-by-one waiting for the hurried, and the off-by-one lands in the jump but dies in the riser — a jump of 44 at seat ten would face a riser of 36 + 4 = 40, disagree loudly, and be caught before it reached an order form.",
          why: "Because jumps are powerful and powerful needs auditing — Module 2's undo-partnership law, applied to seats. The check also teaches while it audits: a learner who runs the riser check on five jumps has felt 'one step less than the seat number' five times, and the off-by-one that was a trap in the morning is a habit by the evening. Dee's version, for every far number that reaches a slide: 'jump, jump-below, riser — two multiplications and one addition, and the number survives the room.'",
          where: "After every term-rule jump, without exception; every report's far numbers; the seat check of Chapter 3, promoted to family law.",
          connects: "Chapter 3's seat check (the same audit, named); the undo partnership (jump out, riser home — the two roads must agree); Chapter 6 (the check run in reverse to certify found terms).",
          how: "Audit tonight's three jumps: rows seat ten — 4 + 9 × 4 = 40, seat nine 4 + 8 × 4 = 36, riser 36 + 4 = 40, agree; 30-strip seat five — 30 + 4 × 6 = 54, seat four 30 + 3 × 6 = 48, riser 48 + 6 = 54, agree; float seat seven — 40 − 6 × 5 = 10, seat six 40 − 5 × 5 = 15, riser 15 − 5 = 10, agree. Three jumps, three audits, zero escapes — which is the only number a market can afford.",
        },
      ],
      figure: {
        file: "ps_m3_ch4_fig2_rule.png",
        caption: "Figure 3.11 — The term rule and its auditors: the rule itself in market words (the term at any seat is the first term, plus one step less than the seat number, times the difference) run on three uniforms — rows seat ten: 4 + 9 × 4 = 40; 30-strip seat five: 30 + 4 × 6 = 54; float seat seven: 40 − 6 × 5 = 10 — each with its riser check printed beneath (seat nine 36 + 4 = 40; seat four 48 + 6 = 54; seat six 15 − 5 = 10); the downhill panel with the float walking to its zero at seat nine (40 − 8 × 5 = 0, the world refusing seat ten); and the two-terms trick panel — third term 24, eighth term 84, five gaps: 84 − 24 = 60, 60 ÷ 5 = 12, first term 24 − 2 × 12 = 0, card (0, 12), the stain defeated in three moves.",
        reading: [
          "Reading the picture: the left panel is the rule in market words with the three uniforms' jumps stacked beside it — same sentence, three number-sets, and the 'one step less' phrase boxed because that phrase is where the off-by-one lives.",
          "Read the middle panel as the downhill member with its boundary: the float stair descending to its circled zero at seat nine, the term rule's seat-ten answer (a negative number) drawn as a ghost step crossed out — the world's refusal, written where the arithmetic can see it.",
          "Use the right panel as the stain's defeat: two readable terms with their seats labelled, the five gaps drawn as five arrows, the difference 60 shared out as 12 a gap, and the identity card (0, 12) stamped on the rebuilt family — Chapter 6's whole business, previewed in one honest panel.",
        ],
      },
      exercise: {
        title: "Exercise — Jump, drain, rebuild",
        task: "Part one: jump with the term rule, and audit each jump with its riser: (a) seat eight of the trays (first term 12, difference 12); (b) seat twelve of Rosa's pay (first term 3, difference 3); (c) seat six of the Sunday stock (first term 120, difference −24). Part two: the float walks 40, 35, 30... (a) which seat reads zero? (b) what does the rule say for seat twelve, and what does the world say? Part three: rebuild the family from the stain: fourth term 30, seventh term 51.",
        hint: "Part one: first term, plus one step less than the seat number, times the difference: (a) 12 + 7 × 12; (b) 3 + 11 × 3; (c) 120 − 5 × 24. Part two: the zero seat is where the run of bags ends — 40 − 8 × 5 = 0; the rule computes any seat, and the world stops at empty. Part three: fourth to seventh is three gaps: 51 − 30 = 21, 21 ÷ 3 = 7 — difference 7; first term: 30 − 3 × 7.",
        solution: [
          "Three jumps, three audits: (a) trays, seat eight — 12 + 7 × 12 = 96 buns; audit: seat seven 12 + 6 × 12 = 84, riser 84 + 12 = 96, agree. (b) Rosa, seat twelve — 3 + 11 × 3 = 36 coins; audit: seat eleven 3 + 10 × 3 = 33, riser 33 + 3 = 36, agree. (c) Sunday stock, seat six — 120 − 5 × 24 = 0 rolls; audit: seat five 120 − 4 × 24 = 24, riser 24 − 24 = 0, agree — and the audit found the run-out seat for free, which is the downhill member's extra dividend.",
          "The float's boundaries: (a) the zero seat — 40 − 8 × 5 = 0 — seat nine: the ninth bag empties the float, and the audit finds it for free: seat eight reads 40 − 7 × 5 = 5, and the riser 5 − 5 = 0 walks the ninth bag home — the jump, the riser and the walk all agree. (b) The rule computes seat twelve honestly: 40 − 11 × 5 leaves the float at minus fifteen coins — an honest computation of a world that never happens, and the world's refusal is the entry's last line: seats past nine do not exist to the market, and the page writes the boundary, not the ghost.",
          "The stain rebuilt: fourth term 30, seventh term 51 — three gaps between them; 51 − 30 = 21; 21 ÷ 3 = 7 — common difference 7; first term: three steps below seat four is seat one, so 30 − 3 × 7 = 9. Card (9, 7) — and the walk certifies: 9, 16, 23, 30 at seat four, then 37, 44, 51 at seat seven. Two facts, three moves, one family walked clean out of the stain — the trick doing in three lines what the walk used to do in seven.",
        ],
      },
    },
  ],

  terminology: [
    ["Arithmetic sequence", "A sequence whose terms differ by the same amount every time — the constant-step family's formal name."],
    ["Common difference", "The amount every neighbouring pair differs by, certified by subtraction at every pair: the row ladder's is 4."],
    ["Family test", "The membership law: subtract every neighbouring pair and demand the same answer everywhere — or the name is refused."],
    ["Identity card", "A member's two numbers: first term and common difference — the whole member rebuildable from the card alone."],
    ["First term (formal)", "The term at position one — or honestly labelled 'assumed' when the readable page begins mid-stair."],
    ["Term rule", "The family's jump, in market words: the term at any seat is the first term, plus one step less than the seat number, times the difference."],
    ["One step less", "The term rule's off-by-one: seat five stands four risers above seat one — the phrase that keeps the jump honest."],
    ["Riser check", "The jump's audit: jump to seat N, jump to seat N minus one, walk one step — agreement means honest."],
    ["Downhill member", "A family member with a negative difference: the float (40, −5), draining as lawfully as any stair climbs."],
    ["Negative difference", "A common difference with a minus sign — direction is part of the amount, and 'the same amount' counts it."],
    ["Run-out seat", "The seat where a downhill member reads zero: the float's is seat nine — the world's boundary on the arithmetic."],
    ["Ghost seat", "A seat past the boundary, where the rule computes a number the world refuses — written as refused, never as a promise."],
    ["Two-terms trick", "Two terms with their seats name the family: the difference between them, divided by the gaps between the seats, is the common difference."],
    ["Gap", "A step between two seats — the eighth term is five gaps past the third, and each gap carries one common difference."],
    ["Family liar", "A tidy list that fails the family test — 2, 4, 8 — honest elsewhere (Chapter 5's family), expensive only when lent these tools."],
    ["Card 4", "The constant-step test: run the family test at every pair before the name, the tools or the jump are lent."],
    ["Van wall (37 crates)", "The family's boundary with teeth: 37 × 8 = 296 kg rides, 38 × 8 = 304 is refused — 4 over the 300 kg limit."],
  ],

};
