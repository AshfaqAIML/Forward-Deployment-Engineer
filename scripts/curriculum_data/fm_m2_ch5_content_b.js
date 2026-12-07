// Course 2 (fm) — Module 2 Chapter 5 content, part B: Lesson 2
// (common multiples and the LCM; common factors and the GCD; the
// two tools' uses) + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The common ground: LCM and GCD",
      paras: [
        "The anatomy is owned; this lesson finds where two numbers' structures MEET. Common multiples (the shared rows of two tables) give the LEAST common multiple — the meeting day, the common pack; common factors (the shared divisors) give the GREATEST common factor — the largest fair split, the fraction-simplifier. The two tools are the chapter's working hands, and their uses run from the delivery calendar to the fraction that Module 1 simplified by instinct.",
      ],
      concepts: [
        {
          term: "Common multiples and the LCM — the meeting day",
          what: "A COMMON multiple of two numbers is a multiple of both: the multiples of 4 (4, 8, 12, 16, 20, 24...) and of 6 (6, 12, 18, 24, 30...) share 12, 24, 36... — the rows where the two tables meet. The LEAST common multiple, LCM(4, 6) = 12, is the first of them — the earliest day both delivery vans return, the smallest tray that packs into boxes of both sizes. The finding method: list both chains to their first overlap — the 4s and 6s meet at 12 (fourth 4, second 6). A faster road when the lists are long: take the LARGER number's chain and test each entry for membership in the smaller's: for 8 and 12, walk the 12s (12? not a multiple of 8; 24? 24 ÷ 8 = 3 ✓) — LCM(8, 12) = 24.",
          why: "Because the LCM is the working world's synchroniser: the schedules that re-align (two buses, two suppliers, two payroll cycles), the packs that must fit two ways (boxes of 6 AND crates of 8), and — in the course's own structure — the COMMON DENOMINATOR of Module 1's fractions: the meeting ground of 3rds and 4ths was twelfths, and twelfths is LCM(3, 4) = 12, now with its name and its reason. The beginner's guess-that-it's-the-product (4 × 6 = 24 is A common multiple — but the LEAST is 12) is corrected by the list: the meeting may come early, and only the list (or the larger-chain walk) says when.",
          where: "Delivery and shift calendars; packings that must fit two sizes; the fractions' common denominators (Module 1's meeting grounds, named); any 'when do the cycles re-align?' question.",
          connects: "Module 1 Chapter 5's common denominator — the LCM in fraction costume; the multiples' chains from Lesson 1; the GCD (next concept) is the same meeting on the factor side — and the two together open number theory.",
          how: "Find three LCMs by the chains: LCM(4, 6) — the 4s: 4, 8, 12...; the 6s: 6, 12...: meet at 12. LCM(8, 12) — walk the 12s: 12 (not ÷ 8), 24 (÷ 8 = 3 ✓): 24. LCM(3, 4) — the 3s: 3, 6, 9, 12; the 4s: 4, 8, 12: meet at 12 ('the fractions' twelfths — Module 1's meeting ground, now named'). Say the use each time: 'the vans meet on day 12; the trays pack both ways from 24; the thirds and quarters meet in twelfths.'",
        },
        {
          term: "Common factors and the GCD — the largest fair split",
          what: "A COMMON factor of two numbers divides both: 24 and 36 share the factors 1, 2, 3, 4, 6, 12 (24's list meets 36's list). The GREATEST common factor, GCF(24, 36) = 12, is the largest of the shared divisors — the largest number of equal shares both totals can serve: 12 helpers get 2 rolls (24 ÷ 12) and 3 pastries (36 ÷ 12) each, with nothing left of either. The finding method: hunt the factors of the smaller number (the mirror hunt of Lesson 1), then take the largest that also divides the larger: 24's factors 1, 2, 3, 4, 6, 8, 12, 24 — test from the top: 24? (36 ÷ 24 not clean); 12? (36 ÷ 12 = 3 ✓) — GCF = 12.",
          why: "Because the GCD is the structure behind two of mathematics' most-used moves: the FAIR SPLIT (the largest equal shares two totals can both serve — the festival's helpers, the estate's division) and the SIMPLIFICATION (a fraction reduces by a common factor, and the GCD reduces it fully in one step: 8/12 ÷ 4 = 2/3, where 4 = GCF(8, 12) — Module 1's step-by-step simplification, now with its engine exposed). The professional's everyday pair — 'split fairly' and 'simplify fully' — both run on this one tool, and the course ahead (ratios, probabilities, algebra) leans on the simplify side constantly.",
          where: "Fair splits of two totals (shares, portions, divisions); fraction simplification to lowest terms (the GCD as the one-step engine); ratio reduction (next module); any 'what is the largest that divides both?' question.",
          connects: "Module 1 Chapter 5's simplification — the engine exposed (the stepwise ÷2, ÷3 was hunting the GCD in pieces); Lesson 1's factor hunts, joined; the LCM as the mirror tool (the multiple side of the same structure).",
          how: "Find three GCDs by the top-down test: GCF(24, 36) — the smaller's factors from the top: 24 fails, 12 works (36 ÷ 12 = 3): 12. GCF(8, 12) — 8's factors 1, 2, 4, 8: 8 fails (12 ÷ 8 not clean), 4 works: 4 ('the 8/12 simplifier'). GCF(18, 24) — 18's factors from the top: 18 fails, 9 fails (24 ÷ 9 not clean), 6 works (24 ÷ 6 = 4): 6. Each with its use: '12 shares; the full simplifier; the 6-share split.'",
        },
        {
          term: "The two tools together — the structure's working pair",
          what: "The LCM and GCD are the same structure working from its two ends, and the professional runs them as a pair. The packing question: 'trays that pack into boxes of 6 AND crates of 8' — LCM(6, 8) = 24 (the 24-tray is the smallest that fits both). The splitting question: 'the largest equal shares of 24 rolls and 36 pastries' — GCF(24, 36) = 12. And a beautiful fact worth meeting once: for two numbers, LCM × GCD = the product of the numbers — LCM(4, 6) × GCF(4, 6) = 12 × 2 = 24 = 4 × 6 ✓. The two tools are not independent: they are the two ends of one seesaw, and knowing either (with the product) gives the other: LCM(8, 12) = 8 × 12 ÷ GCF(8, 12) = 96 ÷ 4 = 24 ✓.",
          why: "Because the pair-complete view prevents the classic mix-up (searching the LCM among factors, or the GCD among multiples — the flipped-coin error at tool level): the LCM is a MULTIPLE (at least both numbers, usually bigger); the GCD is a FACTOR (at most the smaller number, usually smaller) — and the sentence 'the meeting is a multiple; the split is a factor' pins the roles. The LCM × GCD = product identity is the first taste of the number theory the machine's world runs on (the cryptography of Course 1's security chapter began in facts like this), and it is also a working shortcut: find the easier tool, compute the other from the product.",
          where: "Packing and scheduling (LCM) beside splitting and simplifying (GCD) — most real structure questions use one of the two; the product identity as a shortcut and a check.",
          connects: "The coin of Lesson 1, at tool level; the fractions' meeting grounds (LCM) and simplifications (GCD) — the two structural faces of Module 1's fraction craft; the number theory ahead (Chapter 6's primes are the atoms both tools are built from).",
          how: "Run the pair on two number-pairs: (4, 6) — LCM 12 (the vans' meeting), GCD 2 (the largest equal split of 4 and 6: two shares), and the identity: 12 × 2 = 24 = 4 × 6 ✓. (8, 12) — GCD 4 (found first, by the factor test), LCM from the identity: 96 ÷ 4 = 24 ✓ (and by the chain: the 12s walk to 24). Say the roles each time: 'the meeting is a multiple; the split is a factor.'",
        },
      ],
      figure: {
        file: "fm_m2_ch5_fig2_common.png",
        caption: "Figure 2.14 — The common ground: the multiples of 4 and 6 as two chains meeting first at 12 (the LCM — the delivery vans' meeting day), with the second meeting at 24 marked; the factor lists of 24 and 36 overlapping in 1, 2, 3, 4, 6, 12 (the common factors), the greatest circled — the GCD as the largest fair split; and the seesaw identity LCM × GCD = product (12 × 2 = 24 = 4 × 6; 24 × 4 = 96 = 8 × 12).",
        reading: [
          "Reading the picture: the top panel is the two chains — the multiples of 4 and the multiples of 6 as two number lines stacked, their overlaps ringed (12 first, 24 second), the first ring labelled 'the LCM: day 12, both vans return.' The chains run off the page right: the common multiples never end, and the least is the calendar's fact.",
          "Read the middle panel as the overlap of two factor lists — 24's factors and 36's factors drawn as two sets with their intersection circled (1, 2, 3, 4, 6, 12), the 12 bold: the GCD, with the fair-split picture beneath (12 helpers, 2 rolls and 3 pastries each, nothing left of either).",
          "Use the bottom panel as the seesaw: LCM and GCD on a beam balanced by the product — 12 × 2 = 24 = 4 × 6, and 24 × 4 = 96 = 8 × 12 — the identity printed once, with the working sentence: 'the meeting is a multiple; the split is a factor; and the two together weigh exactly the product.'",
        ],
      },
      exercise: {
        title: "Exercise — Meetings and splits",
        task: "Part one: LCM(8, 12) by the larger-chain walk, and LCM(3, 4) by both chains — with each use named (the crate-fitting tray; the fractions' ground). Part two: GCF(24, 36) top-down, and GCF(8, 12) — with the fair split and the simplifier each serves. Part three: the seesaw — verify LCM × GCD = product for both pairs, and use it to find LCM(8, 12) from its GCD.",
        hint: "LCM(8, 12): the 12s walk — 12 fails, 24 works: 24. LCM(3, 4) = 12 (the twelfths). GCF(24, 36) = 12 (36 ÷ 12 = 3; the 12-share split). GCF(8, 12) = 4 (8/12 ÷ 4 = 2/3). Seesaw: 24 × 4 = 96 = 8 × 12 ✓; LCM(8, 12) = 96 ÷ 4 = 24 ✓.",
        solution: [
          "The LCMs: LCM(8, 12) — walk the 12s: 12 is not a multiple of 8; 24 ÷ 8 = 3 ✓ — LCM = 24 ('the 24-tray packs into boxes of 6... the fitting use: crates of 8 and boxes of 6 both take it — the smallest such tray'). LCM(3, 4) — the 3s: 3, 6, 9, 12; the 4s: 4, 8, 12: meet at 12 ('the thirds and quarters meet in twelfths — Module 1's meeting ground, now named: it was the LCM all along').",
          "The GCDs: GCF(24, 36) — the smaller's factors from the top: 24 fails (36 ÷ 24 unclean), 12 works (36 ÷ 12 = 3): 12 — the largest fair split: 12 helpers, 24 ÷ 12 = 2 rolls and 36 ÷ 12 = 3 pastries each. GCF(8, 12) — 8 fails, 4 works: 4 — the simplifier: 8/12 ÷ 4 = 2/3, fully reduced in one step.",
          "The seesaw: (8, 12) — LCM 24 × GCD 4 = 96 = 8 × 12 ✓; and used backward: LCM(8, 12) = (8 × 12) ÷ GCD = 96 ÷ 4 = 24 ✓ — the identity as shortcut and check. (3, 4): LCM 12 × GCD 1 = 12 = 3 × 4 ✓ — the GCD of 1 (no shared factor but 1) is why the LCM is the full product: numbers that share nothing meet as late as possible. The pair's roles, said: the meeting is a multiple; the split is a factor.",
        ],
      },
    },
  ],

  terminology: [
    ["Factor", "A number that divides another cleanly: 4 is a factor of 24 (24 ÷ 4 = 6, no remainder)."],
    ["Factor pair", "Two factors whose product is the number: 24 = 4 × 6 — every pair an array rectangle."],
    ["Mirrored pairs", "The pairs straddle the square root: as one factor climbs the other falls — and the hunt stops at the mirror."],
    ["Factor hunt", "The craft: test candidates 1, 2, 3... to the square root; each clean division gives BOTH members of a pair; stop when the candidate's square exceeds the number."],
    ["Perfect square signature", "A square number's factor count is ODD — the mirror pair meets: 36 = 6 × 6, nine factors."],
    ["Multiple", "The number times any whole number: the multiples of 6 are 6, 12, 18, 24... — the table's row, the skip-counting chain."],
    ["Skip-counting", "The head-road through a number's multiples: count by sixes, with landmarks every fifth hop (30, 60)."],
    ["The coin", "'4 is a factor of 24' and '24 is a multiple of 4' are ONE fact read from its two ends. Factors at most the number; multiples at least it."],
    ["Common multiple", "A multiple of two numbers: 12 is a common multiple of 4 and 6 — a row where the two tables meet."],
    ["LCM (least common multiple)", "The first shared row: LCM(4, 6) = 12 — the meeting day, the smallest tray that packs both ways, the fractions' common denominator."],
    ["Larger-chain walk", "The fast LCM road: walk the larger number's multiples, testing each for membership in the smaller's: LCM(8, 12) via 12, 24."],
    ["Common factor", "A factor of two numbers: 24 and 36 share 1, 2, 3, 4, 6, 12."],
    ["GCD / GCF (greatest common factor)", "The largest shared divisor: GCF(24, 36) = 12 — the largest fair split, the one-step fraction simplifier (8/12 ÷ 4 = 2/3)."],
    ["Top-down GCD test", "The fast GCD road: the smaller number's factors from the top, the first that divides the larger wins."],
    ["Seesaw identity", "LCM × GCD = the product of the two numbers: 12 × 2 = 24 = 4 × 6 — the two tools as one structure; a shortcut and a check."],
    ["Coprime", "Two numbers whose GCD is 1 — they share no factor: 3 and 4 meet only at their product (LCM 12 = 3 × 4)."],
  ],

};
