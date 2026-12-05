// Course 2 (fm) — Module 2 Chapter 5 content, part C: Lesson 3
// (the divisibility tests; the structure's chains: packing menus,
// calendars, simplifications) + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The fast tests, and the structure run on the stall",
      paras: [
        "The tools are owned; this lesson makes the candidate-testing fast and spends the structure. The divisibility tests (last-digit for 2, 5, 10; digit-sum for 3 and 9; last-two-digits for 4) turn factor hunts from trial divisions into glances; and the chapter's chains run the structure on the stall's real questions: the pack menu (a batch's factor pairs as a choice of box sizes), the calendar (the LCM as the delivery rhythm), and the simplification (the GCD as the one-step fraction reducer) — closing with the prime preview that Chapter 6 takes up.",
      ],
      concepts: [
        {
          term: "The last-digit tests — 2, 5, 10",
          what: "Three memberships read from the LAST DIGIT alone. A number is a multiple of 2 (even) exactly when its last digit is 0, 2, 4, 6 or 8 — Module 1's even test, now a factor test ('is 2 a factor?'). A multiple of 5 exactly when the last digit is 0 or 5 (the counting-by-fives rhythm: every number ends 0 or 5). A multiple of 10 exactly when the last digit is 0 (the tens themselves). So 3,250: even (ends 0 ✓ a multiple of 2), a multiple of 5 (ends 0 ✓), a multiple of 10 (ends 0 ✓) — and 3,251 is none of the three (ends 1).",
          why: "Because these three tests are free — no arithmetic, one glance — and they sieve out two-thirds of the candidates in every factor hunt before any division is done. The reason they work is worth one sentence each: only the last digit decides whether the tens-and-above (all multiples of 10) subtract away evenly — a number is even exactly when its odd-shaped leftover (the last digit) is even; the same logic for 5 and 10, which also divide every ten. The tests also close a loop the course opened early: Module 1 Chapter 1's odd/even last-digit rule was the first divisibility fact the learner met — now it has its family and its reason.",
          where: "Factor hunts (the first sieve: cross out odd candidates when hunting an even number's factors); parity questions (can this total split in two?); the 5s and 10s of money and measurement.",
          connects: "Module 1 Chapter 1's odd/even test, grown into a family; the digit-sum tests (next concept) as the second sieve; Chapter 6's prime hunt runs these tests before touching a division.",
          how: "Read five numbers at sight: 3,250 — ends 0: multiples of 2, 5 AND 10 (three factors, one glance). 144 — ends 4: even, not 5, not 10. 875 — ends 5: a multiple of 5, odd, not 10. 1,001 — ends 1: none of the three. 96 — ends 6: even. Say the tests' logic once: 'the tens subtract away; the last digit decides.'",
        },
        {
          term: "The digit-sum tests — 3 and 9",
          what: "A number is a multiple of 3 exactly when its DIGIT SUM is; and of 9 exactly when its digit sum is (a multiple of 9). 144: digits 1 + 4 + 4 = 9 — a multiple of 9 (144 = 9 × 16) and hence of 3 (144 = 3 × 48). 875: 8 + 7 + 5 = 20 — not a multiple of 3; so 3 is not a factor of 875. 4,032: 4 + 0 + 3 + 2 = 9 — a multiple of both 3 and 9 (4,032 = 3 × 1,344 = 9 × 448). The digit sum may itself be summed again for big numbers (Module 1's nines cast): 987: 9 + 8 + 7 = 24, and 2 + 4 = 6 — a multiple of 3, not of 9 (987 = 3 × 329).",
          why: "Because 3 and 9 are the tests that feel like magic until the reason is met — and the reason is the nines cast's own secret: every power of ten (10, 100, 1,000...) leaves remainder 1 when divided by 9 (10 = 9 + 1; 100 = 99 + 1...), so a number and its digit sum carry the same remainder — same remainder means same divisibility. The learner who met Module 1's cast ('nines hide in every ten') already owns the picture; this chapter spends it as a factor test. Practically: the 3-test is the factor hunt's second sieve (after the evens), and the 9-test is the cast's own membership question.",
          where: "Factor hunts (the second sieve); the 3s and 9s of tables and totals; the nines cast's structure, explained; the checksum logic of the digital world (Course 1's parity bits — the same 'cheap test on digits' idea).",
          connects: "Module 1 Chapter 2's nines cast — the same remainder fact, now a divisibility test; the last-digit tests as the first sieve; Chapter 6's prime hunt sieves by 2, 3, 5 before any division.",
          how: "Test five numbers at sight: 144 — digit sum 9: multiples of 3 and 9. 875 — 20: neither. 4,032 — 9: both. 987 — 24 → 6: multiple of 3 only. 5,835 — 5 + 8 + 3 + 5 = 21 → 3: multiple of 3, not 9 (21 is not a multiple of 9). Then say the reason once, in the chapter's words: 'every ten hides a nine — so the number and its digit sum carry the same remainder.'",
        },
        {
          term: "The 4-test (and the 8) — the last-two-digits trick",
          what: "A number is a multiple of 4 exactly when its LAST TWO DIGITS are: 3,254 — the last two are 54; 54 ÷ 4 = 13 r 2, so 3,254 is not a multiple of 4 (and 4 is not a factor). 2,916 — last two 16; 16 ÷ 4 = 4 ✓: 2,916 is a multiple of 4 (2,916 = 4 × 729 — Chapter 4's halving road, explained: every hundred is 4 × 25, so the hundreds subtract away, and the last two digits decide). The 8-test goes one digit further — the last THREE digits: 3,016 — last three 016 = 16; 16 ÷ 8 = 2 ✓: a multiple of 8 (3,016 = 8 × 377). The pattern is the powers-of-two family: 2 (last digit), 4 (last two), 8 (last three) — each test one digit deeper, because 10, 100, 1,000 divide by the family one power at a time.",
          why: "Because the 4-test is the market's own (packs of 4, boxes of 4, the quarter-hours of a shift) and the halving road of Chapter 4 now has its reason: a number is divisible by 4 exactly when its half is even — the same test in halving costume. The powers-of-two pattern (one digit per power) is also the machine's world showing through: the binary family tests by digits exactly as the decimal family does — Course 1's two-digit arithmetic had its own 'last digit' tests, and the pattern generalises. Practically: the 4-test completes the everyday sieve (2, 3, 4, 5, 9, 10 — six of the common divisors read from digits alone), and the honest note stands: 7 has no easy test — the trial division it deserves.",
          where: "Packs of 4 and 8; the quarter-hours; the halving road's reason; the everyday factor hunt's third sieve.",
          connects: "Chapter 4's halving road (÷ 4 = two halvings — now explained); Module 1's place value (the hundreds subtract away: the same 'tens hide' logic as the 3-test, one level up); the machine's binary tests — the same pattern, base two.",
          how: "Test four numbers at sight: 3,254 — last two 54: not a multiple of 4. 2,916 — 16: is (and the halving road agrees: 1,458, then 729 — two clean halvings). 5,832 — last two 32: 32 ÷ 4 = 8 ✓ (and 5,832 = 4 × 1,458 — Chapter 4's short-division dividend, a multiple of 4 all along). 3,016 — last three 016: a multiple of 8. Say the pattern once: 'the powers of two test one digit deeper apiece: 2, 4, 8.'",
        },
        {
          term: "The structure run on the stall — menus, calendars, simplifications",
          what: "The chapter's close chains the structure into the stall's three structural questions. THE PACK MENU: a batch of 42 jars boxes equally — the factor pairs of 42 (1 × 42, 2 × 21, 3 × 14, 6 × 7) are the menu: six boxes of seven, or seven of six, or fourteen of three — and the shelf's sizes choose. THE CALENDAR: the flour van every 4 days, the spice van every 6 — LCM(4, 6) = 12: both return on day 12, and again on day 24 — the delivery rhythm, one number. THE SIMPLIFICATION: 8/12 reduced fully by the GCD 4 in one step (2/3) — Module 1's stepwise simplification, now with its engine named: the steps were hunting the GCD in pieces. And the preview: 42's factor list contains numbers that factor no further (2, 3, 7 — the atoms) and numbers that do (6, 14, 21, 42) — the distinction Chapter 6 names: prime and composite.",
          why: "Because structure questions are the questions the verbs alone cannot answer: 'does it pack?' (factor), 'when do they meet?' (LCM), 'what is the simplest form?' (GCD), 'which numbers are atoms?' (prime) — and the stall's real planning runs on all four. The chains also complete the module's arc from doing to seeing: Ben began the module fearing the columns; he ends it reading the numbers' anatomy — the factor pairs as a menu, the multiples as a calendar, the GCD as an engine — and Chapter 6's primes are the anatomy's finest cut: the numbers that cannot be broken.",
          where: "Packing menus and shelf planning; delivery and shift calendars; fraction and ratio simplification (the course's constant companion); the prime preview that Chapter 6 takes up.",
          connects: "Lessons 1-2's hunts and tools, spent on real questions; Module 1 Chapter 5's fractions — the simplification engine exposed; Chapter 6's primes — the factor lists' atoms, isolated next.",
          how: "Run the three chains, named: 'the menu: 42 = 6 × 7 chosen — six boxes of seven jars' (the shelf's size decides). 'The calendar: LCM(4, 6) = 12 — both vans on day 12, and again on 24: the rhythm written once.' 'The simplification: 8/12 — GCF(8, 12) = 4 — ÷ both = 2/3, fully reduced in one step (the engine Module 1 used piecewise).' Then the preview, said once: '42's factors split into atoms (2, 3, 7) and breakables (6, 14, 21) — the next chapter's distinction.'",
        },
      ],
      figure: {
        file: "fm_m2_ch5_fig3_tests.png",
        caption: "Figure 2.15 — The fast tests and the chains: the last-digit tests (3,250 ends 0 — multiples of 2, 5, 10 at a glance); the digit-sum tests (144: 1 + 4 + 4 = 9 — a multiple of 9 and 3; 'every ten hides a nine'); the 4-test on the last two digits (2,916: 16 ÷ 4 ✓ — the halving road explained); and the stall's three chains — the pack menu (42's factor pairs), the calendar (LCM(4, 6) = 12), the simplification (8/12 ÷ GCD 4 = 2/3).",
        reading: [
          "Reading the picture: the top panel is the six everyday tests as a sieve — the last-digit row (2, 5, 10), the digit-sum row (3, 9), the last-two-digits row (4) — each with one worked example and its one-line reason. The honest footnote: '7 has no easy test — it earns its trial division.'",
          "Read the middle panel as the tests' reason, drawn once: a number split into its tens-and-above (a block of complete tens) and its last digit — the block divides cleanly by 2, 5, 10 (and the hundreds by 4, the thousands by 8), so the leftover digit decides; and for 3 and 9, every ten hides a nine, so the digits carry the remainder. Two pictures, six tests.",
          "Use the bottom panel as the stall's structure: the 42-jar menu (four pair-rectangles, the 6 × 7 chosen), the calendar with both vans' days marked and the day-12 meeting ringed, and the fraction 8/12 with the GCD 4 dividing both parts to 2/3 — three questions, three tools, one anatomy.",
        ],
      },
      exercise: {
        title: "Exercise — Tests at sight, structure spent",
        task: "Part one: test at sight — 5,835 (digit sum 21: 3? 9?); 3,254 (last two 54: 4? ends 4: 2?); 1,001 (ends 1, digit sum 2: any of 2, 3, 4, 5, 9, 10?). Part two: LCM(6, 8) — the tray that packs into boxes of 6 AND crates of 8 — and the second such tray. Part three: the pack menu for 36 jars (all factor pairs), the GCD simplification of 18/24, and the preview: which of 36's factors are atoms?",
        hint: "5,835: digit sum 21 → multiple of 3, not 9; ends 5 → multiple of 5. 3,254: even (2 ✓); 54 not ÷ 4 (✗); digit sum 14 (not 3). 1,001: none of the six. LCM(6, 8) = 24; second 48. Menu: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6. 18/24 ÷ GCD 6 = 3/4. Atoms of 36's factors: 2 and 3 (the rest break: 4, 6, 9, 12, 18, 36).",
        solution: [
          "The tests, at sight: 5,835 — digit sum 5 + 8 + 3 + 5 = 21, itself 2 + 1 = 3: a multiple of 3 (5835 = 3 × 1,945), NOT of 9 (21 is not); ends 5: a multiple of 5 (5,835 = 5 × 1,167). 3,254 — ends 4: even (a multiple of 2); last two 54: 54 = 4 × 13 + 2, NOT a multiple of 4; digit sum 14: not 3, not 9; ends 4: not 5, not 10. 1,001 — ends 1 (not 2, 5, 10), digit sum 2 (not 3, 9), last two 01 (not 4): none of the six — the trial divisions it deserves (and 1,001 = 7 × 11 × 13, the famous all-awkward number).",
          "The packing LCM: LCM(6, 8) — walk the 8s: 8 (not ÷ 6), 16 (not), 24 (÷ 6 = 4 ✓): 24 — the smallest tray that boxes by 6 and crates by 8; the second: 48 (the meeting rhythm — every 24 up the chain).",
          "The menu and the engine: 36's pairs — 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6 (the mirror meets: 36 is a square, nine factors, an odd count); the menu serves shelf sizes 2, 3, 4, 6, 9, 12, 18. 18/24 — GCF(18, 24) = 6: ÷ both = 3/4, fully reduced in one step. The preview: 36's factors split into atoms (2, 3 — they factor no further) and breakables (4, 6, 9, 12, 18, 36) — the distinction Chapter 6 names: prime and composite.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The tray of 24, in every rectangle",
      setup: "The training-table question: find every way the tray of 24 arrays as a rectangle — the full factor hunt by the mirror, both members of every pair, and the uses each pair serves.",
      steps: [
        "The hunt, candidates in order: 1 (24 ÷ 1 = 24 ✓ — pair 1 × 24, the single row); 2 (÷ 2 = 12 ✓ — 2 × 12, the double column); 3 (÷ 3 = 8 ✓ — 3 × 8, the shelf display); 4 (÷ 4 = 6 ✓ — 4 × 6, the counter tray); 5 (÷ 5 = 4 r 4 ✗ — no rectangle).",
        "The stop: 5 fails, and 5² = 25 > 24 — the hunt is done. Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24 — four pairs, eight factors, found in five tests (four clean, one failed) instead of twenty-three trials.",
        "The mirror, checked: the pairs (1, 24), (2, 12), (3, 8), (4, 6) straddle √24 ≈ 4.9 — every pair beyond the mirror already found as an earlier pair's reflection. And the structure note: 24 is NOT a square (no pair meets), so its factor count is EVEN — eight.",
        "The uses, named: 1 × 24 the delivery layout; 2 × 12 the shelf; 3 × 8 the window display; 4 × 6 the counter — four pack menus, one tray's anatomy, and every 'does it box?' question answered by the list.",
      ],
    },
    {
      title: "Worked example 2 — The calendar: two vans, one rhythm",
      setup: "The flour van every 4 days, the spice van every 6, both today. When do both return together — and how many meetings in a 30-day month? Run the LCM, verify by both roads, and write the calendar line.",
      steps: [
        "Road one, the chains: the 4s — 4, 8, 12, 16, 20, 24, 28...; the 6s — 6, 12, 18, 24, 30... The first shared row: 12 — LCM(4, 6) = 12; the second: 24; the third: 36 (beyond the month).",
        "Road two, the seesaw: GCF(4, 6) = 2 (the shared factors of 4 and 6 are 1 and 2); LCM = (4 × 6) ÷ 2 = 24 ÷ 2 = 12 ✓ — both roads agree.",
        "The month's meetings: days 12 and 24 — two shared deliveries in the 30-day month (and the next on day 36, next month's business).",
        "The calendar line, written once: 'Both vans: day 12, day 24 — the LCM rhythm (every 12 days).' One number from the structure, replacing a month of double-checking two separate schedules.",
      ],
    },
    {
      title: "Worked example 3 — The batch of 42, boxed by structure (the chapter's capstone)",
      setup: "The chilli-oil batch: 42 jars to box equally, and the shelf takes boxes of at most 8. Find the menu (all factor pairs), choose by the shelf's limit, split a 42-jar batch and a 56-jar batch between the same box count if both must box equally — and simplify the label's fraction 42/56.",
      steps: [
        "The menu, hunted by the mirror: 1 (42 ÷ 1 ✓: 1 × 42); 2 (÷ 2 = 21 ✓: 2 × 21); 3 (÷ 3 = 14 ✓: 3 × 14); 6 (÷ 6 = 7 ✓: 6 × 7); stop at 7 (7² = 49 > 42 — and 7 is itself the mirror's edge... the honest stop: after 6, the next candidate 7 pairs with 6 already found: 6 × 7 IS the 7-pair). Factors: 1, 2, 3, 6, 7, 14, 21, 42 — four pairs.",
        "The shelf's choice: boxes of at most 8 — the menu's pairs with both members ≤ 8... the box size is the smaller member: 1, 2, 3, 6, 7 all fit — the natural choice is 6 × 7 (six boxes of seven — near-square, the least shelf footprint) or 7 × 6 (seven of six). The menu serves; the shelf decides.",
        "The double batch: 42 jars and 56 jars, both to box into the SAME count of equal boxes — the box count must divide both: the common factors of 42 and 56 — 42's factors {1, 2, 3, 6, 7, 14, 21, 42}, 56's {1, 2, 4, 7, 8, 14, 28, 56}: shared {1, 2, 7, 14} — and the greatest, 14: fourteen boxes, 3 jars and 4 jars per box respectively (42 ÷ 14 = 3; 56 ÷ 14 = 4). The GCD as the batch-coordinator.",
        "The label: 42/56 — GCF(42, 56) = 14: ÷ both = 3/4 (the ratio of the two batches, fully reduced: 'the small batch is three-quarters of the large') — and the same 14 that coordinated the boxes simplified the label. One structure, three uses: menu, coordination, simplification — the anatomy, spent.",
      ],
    },
  ],

};
