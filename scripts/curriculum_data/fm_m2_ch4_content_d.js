// Course 2 (fm) — Module 2 Chapter 4 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the grammar, the cycle and the judgement. The first is the share verb's four parts with the two directions and the forbidden wall's reason. The second is the craft: short division's carries, the long cycle's four labelled moves, the decimal finish, and the break-even computed directly. The third is the head-roads and the decisions: the chunk blocks, the halving staircase, the three-verb remainder kit, and the per-unit pricing chain.",
    figures: [
      { number: "Figure 2.10", ref: "Lesson 1", note: "The four parts on 87 ÷ 6 = 14 r 3; sharing (6 shops, 14 each, 3 over) against grouping (bags of 6, 14 bags, 3 loose); the missing-factor mirror (0.85 × ? = 96); the wall with its reason ('0 × ? = 5 has no answer — the annihilator') and its one-way door." },
      { number: "Figure 2.11", ref: "Lesson 2", note: "The craft: 5,835 ÷ 6 = 972 r 3 with position-carries; the cycle 87 ÷ 6 labelled ASK-MULTIPLY-SUBTRACT-BRING DOWN; the decimal finish 87 ÷ 6 = 14.5; the promised 96 ÷ 0.85 — balance move, cycle, 112.94, reconciled with the 113-roll check." },
      { number: "Figure 2.12", ref: "Lesson 3", note: "The head: chunk blocks (87 = 60 + 24 + 3; 96 = 85 + 10.20 + 0.80-short); the halving road (2,916 → 1,458 → 729) and the factor split (450 ÷ 15 = ÷ 5 ÷ 3); the three verbs on 250 ÷ 8 (31 exist / 32 cover / 31.25 exact); the per-unit chain (1.4375 → 1.44 → 1.50)." },
    ],
    tables: [
      "One table supports this chapter: the division record in Guided practice (the story / the direction / the quotient and remainder / the verb's decision) — every division carrying its four parts and its judgement, the module's most decision-laden receipt.",
    ],
  },

  practical: [
    "Split one real total this week by the cycle: a bill among friends, a batch into portions, a pot into jars — the two-move check written, and the split sentence spoken aloud to the people it serves.",
    "The chunk drill at a shop or pantry: 'how many packs of 4 in this shelf-full?' chunked by tens of packs, the running leftover spoken — the trader's division, run where it lives.",
    "One per-unit costing from your own kitchen or shopping: the total joined, divided by the count, finished exact, then rounded by its verb (the price must cover) — and the premature-rounding check (× the count back) to see the phantom cents the exact figure prevents.",
    "The wall hunt: find one #DIV/0! or 'cannot divide by zero' in your world (a spreadsheet, an app, an empty average) — and say its reason in the chapter's words: 'the annihilator: nothing times anything makes the dividend.'",
    "One three-verb decision from your week: a count that exists, a purchase that must cover, and the exact truth between them — all three from one division, three full sentences.",
  ],

  mistakes: [
    { mistake: "The dropped carry in short division: 5,835 ÷ 6 answered 982 (the tens' carry of 4 lost).", why: "Each position's remainder must travel to the next digit — written small, never held. The head that carries silently drops one under load, and the answer is wrong by a place's worth: 982 against 972, the 4 vanished between positions.", fix: "The written carry beside each next digit (5, 5, 4 travelling), and the chant at every position: 'fifty-three divided by six: eight, five over.' Then the two-move check closes it: 972 × 6 + 3 = 5,835 — the dropped carry cannot survive a check that uses every part." },
    { mistake: "The ritual without the sentence: long division as arrows and 'gotas', the digits placed but the question unasked.", why: "The cycle memorised as a diagram works until an unfamiliar shape appears (a zero in the quotient, a two-digit ask, a decimal finish) — and then the ritual has no sentence to rebuild from. The arrows carry no meaning; the sentence carries all of it.", fix: "Speak the ask at every step: 'how many sixes in twenty-seven? Fours: twenty-four, three over.' The sentence IS the cycle (ask, multiply, subtract, bring down — said, not drawn), and a learner who owns the sentence can rebuild the layout from scratch: widen the question, write the answer, take the groups away, pull down the next digit." },
    { mistake: "The zero in the quotient skipped: 3,507 ÷ 7 answered 51 (or 511).", why: "When a position's running number is smaller than the divisor, that position's answer digit is ZERO — and the beginner skips the column instead of writing it, collapsing the quotient's place structure. 3,507 ÷ 7 runs: 35 ÷ 7 = 5 exactly (nothing carried); the next running number is 0 — smaller than 7 — so the answer digit is 0 (written!); bring down the 7: 7 ÷ 7 = 1. Quotient: 501, and skipping the 0 gives 51 — wrong by tenfold.", fix: "The rule, said once: 'every digit of the dividend earns a digit of the quotient — and some of them earn a ZERO.' When the running number is smaller than the divisor, write the 0 and bring down the next digit (the cycle simply continues). Then the two-move check catches any skipped column: 51 × 7 = 357, which rebuilds nothing like 3,507 — and 501 × 7 = 3,507 ✓." },
  { mistake: "The un-moved balance: 96 ÷ 0.85 run as 96 ÷ 85 (or 0.96 ÷ 0.85).", why: "The divisor's decimal point makes the columns illegal (the ask-step needs whole groups), and the beginner either divides by the 85 as-is (a hundredfold error: 1.13) or scales only one number. The answer looks like a quotient and is wrong by a factor of ten or a hundred.", fix: "The balance move, both sides always: '× 100 BOTH: 9,600 ÷ 85' — the multiply-both licence (Module 1's fractions), keeping the quotient's value while making the columns legal. Then the size signature guards the landing: '96 ÷ 0.85 must be a bit MORE than 96 (dividing by less than one enlarges) — 112.94 passes; 1.13 fails by a hundredfold.'" },
    { mistake: "The remainder rounded by mood: '14 r 2, so 15' (or 'so 14'), direction unasked.", why: "The remainder is rounded by whichever whole feels tidy, without consulting the story's verb — and the two directions give opposite answers on the same number (31 bundles delivered vs 32 packs bought). The tidy round is a coin flip wearing arithmetic.", fix: "The verb check BEFORE any rounding: 'does the story count what EXISTS (deliver, share, fit) — round down; must it COVER (buy, provision, pack for) — round up; does it need the EXACT truth — decimal finish.' Then the sentence states the direction: '31 delivered — have; 32 bought — must cover; 31.25 — exact.' The verb decides; the digits serve." },
    { mistake: "The premature per-unit: 34.50 ÷ 24 rounded to 1.44, then × 24 = 34.56 claimed as the cost.", why: "The per-unit was rounded at the second line instead of the last, and the rounding error (0.0025 per jar) multiplied by the count: six cents of cost that do not exist. The chain's totals drift, and the pricing decision sits on a phantom.", fix: "Carry the exact figure (1.4375) through every line; round ONCE, at the final price, by its verb ('1.44 — the price must cover'). The check: the exact × the count rebuilds the total (1.4375 × 24 = 34.50 ✓); the rounded × the count does not (34.56 ✗) — and that difference is the phantom the discipline prevents." },
  ],

  guided: [
    {
      title: "Activity 1 — One split, spoken and checked (10 minutes)",
      text: "Take one real total to split (a bill, a batch, a time budget) and run the cycle with the sentence spoken at every ask; finish with the two-move check and the split sentence the recipients hear. If the split lands on a remainder, state it and take the exact finish one place further.",
      tableNote: "Table 1 — My split, run and checked",
      headers: ["The step", "The working", "The landing"],
      widths: [30, 42, 28],
      rows: [
        ["(estimate)", "(friendly multiples)", "( )"],
        ["(the cycle, sentence spoken)", "(ask-multiply-subtract-bring down)", "( )"],
        ["(two-move check)", "quotient × divisor + remainder", "( )"],
        ["(the split sentence)", "(what the recipients hear)", "( )"],
      ],
      tableAfter: "Read the finished table as the share verb with all its parts on show: the estimate framing, the cycle carrying, the check proving, the sentence serving. A split that survives this page is a split nobody argues with.",
    },
    {
      title: "Activity 2 — The three verbs, one number (10 minutes)",
      text: "Choose one division with a remainder from your own week (items into packs, minutes into blocks, money into shares) and run all three verbs on it: the exists count (round down), the covers count (round up), and the exact decimal — each with its full sentence, direction stated. The same arithmetic, three worlds, all three yours to choose from.",
    },
    {
      title: "Activity 3 — The division record (15 minutes, the chapter's artifact)",
      text: "Collect (or invent honestly) five divisions from your week — a split, a batch count, a per-unit, a rate, a boundary — and run each through the craft: the direction named (sharing or grouping), the quotient and remainder found, the verb's decision stated, the two-move check written. The record closes with the one division whose answer most changed a decision you made.",
      tableNote: "Table 2 — My division record",
      headers: ["The division (context)", "Direction", "Q and R", "The verb's decision"],
      widths: [32, 16, 16, 36],
      rows: [
        ["(example: 14 days ÷ 3-day batches)", "grouping", "4 r 2", "4 batches run; the 2 days trigger the reorder"],
        ["(my division 1)", "( )", "( )", "( )"],
        ["(my division 2)", "( )", "( )", "( )"],
        ["(my division 3)", "( )", "( )", "( )"],
        ["(my division 4)", "( )", "( )", "( )"],
        ["(my division 5)", "( )", "( )", "( )"],
      ],
      tableAfter: "Keep the finished record: five divisions, five directions, five decisions — the share verb with its judgement attached, the most decision-laden page of the module so far. Chapter 5 turns the question structural: which numbers divide cleanly, and why — the factor world that makes half of these decisions unnecessary.",
    },
  ],

};
