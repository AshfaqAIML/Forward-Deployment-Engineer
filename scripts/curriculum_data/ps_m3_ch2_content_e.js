// Course 5 (ps) — Module 3 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — steps, starts, demands, drains — moving from finding to writing to jumping. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Find the step at every pair, then write 'start, step' for each: (a) the crate stair 24, 48, 72; (b) the pack strip 6, 12, 18; (c) the coin line 3, 6, 9; (d) the claimed list 10, 20, 40.", hint: "Subtract each neighbouring pair: (a) 48 − 24 = 24, 72 − 48 = 24; (b) 12 − 6 = 6, 18 − 12 = 6; (c) 6 − 3 = 3, 9 − 6 = 3; (d) check both pairs honestly — the demand decides." },
      { q: "B2. Continue each list two places from the rule alone: (a) trays 12, 24, 36; (b) Rosa's pay 3, 6, 9; (c) the float 25, 20, 15.", hint: "Says the step, then the next case: (a) +12 twice; (b) +3 twice; (c) −5 twice — downhill is still a rule." },
      { q: "B3. Name the family — even, odd or neither — and say how you know: (a) 48 rolls; (b) 27 buns; (c) 36 bottles; (d) 45 coins.", hint: "Even numbers count by 2 from 2 (pairs, none over); odd numbers count by 2 from 1 (always one standing over). Pairs are the test: 48 = 24 pairs, 27 = 13 pairs with 1 over." },
    ],
    intermediate: [
      { q: "I1. Write the skip count by 12s to the tenth place, unmask it as a times table, and answer from the table row alone: how many buns in nine trays?", hint: "The list runs 12, 24, 36, ... — each entry a tray's worth; the ninth place is one table row, not a climb." },
      { q: "I2. The stock list reads 96, 72, 48 through the morning. Find the step, write start-and-step, walk it forward to zero, and say when the shelf reads bare. Then check the walk by climbing back up with the undo partner.", hint: "72 − 96 is a fall of 24; the walk down subtracts until 24 − 24 = 0; the climb back up adds until the start returns — the walk is honest only if it is reversible." },
      { q: "I3. The market's left stalls are numbered 1, 3, 5, 7, 9 and the right stalls 2, 4, 6, 8, 10. (a) What step do both families share? (b) What start does each have? (c) Ben says 'stall 7 must be odd because it is on the left.' Is the family's membership decided by the street, or by the start-and-step? Answer in one sentence with the rule.", hint: "The street shows WHICH family, but the family is a number fact: odd = start 1, step +2 — and 7 arrives by 1 + 2 + 2 + 2, three steps from the start." },
    ],
    challenging: [
      { q: "C1. Rosa banks 3 coins a stop. Her list after four stops reads 12. (a) Walk it to the twelfth stop, honestly, writing each riser. (b) Say the twelfth stop by the table row. (c) Her round today runs only nine stops — what banks at nine, and what would the rule wrongly promise if the boundary were ignored?", hint: "(a) climb by +3 from 12; (b) one multiplication, 3 × 12 = 36; (c) 3 × 9 = 27 banks at nine — and the rule promises nothing beyond the stops that actually happened: the boundary is the round's, not the rule's.", hint2: "" },
      { q: "C2. The ledger shows three readable rows: 48, 72, 96. Card 2 is run: the step is found, the fourth row is predicted and later found to be 120. (a) Write the two-number rule as far as it is honestly known, labelling the start's status. (b) The market's Saturday order tops out at five rows — write the boundary into the entry. (c) A second ledger shows 24, __, 96 with the middle row smudged — write what Card 2 can and cannot honestly say tonight, and name the chapter that finishes the job.", hint: "(a) step +24 at every readable pair; the start is 48 only if the first row is the stair's first — label it 'assumed'. (b) 96 + 24 = 120 at four, 120 + 24 = 144 at five — and five is the wall. (c) the smudge is a gap, not a step question — Chapter 6's neighbour walk.", hint2: "" },
      { q: "C3. Dee says: 'Half my dashboards are two shapes — something climbs by the same amount, or something drains by the same amount. Name the step and you can skip to the end.' Explain what the skipping means for each shape, using one climb and one drain from this chapter, and name the one question the drain asks that the climb never does.", hint: "The climb skips the count (ten crates 240, one row, no risers); the drain skips the countdown (zero at five hours, 120 ÷ 24 = 5, one move). Only the drain asks 'when does it end?' — the run-out time, zero's boundary question.", hint2: "" },
    ],
  },

  revision: [
    "A number pattern is a list where one amount repeats under a rule — and most market rules are steps.",
    "The step is found by subtraction at every neighbouring pair: 48 − 24 = 24 means the stair steps 24.",
    "The constant-step demand: every pair, the same answer — or the honest verdict is 'a list, not a pattern'.",
    "The stall's three families: the 24s (crates), the 12s (trays), the 6s (packs) — one shape, three number-sets.",
    "A step rule carries a whole pattern in two numbers: start and step — 'start 24, step +24: five crates 120'.",
    "Even numbers count by 2 from 2; odd numbers count by 2 from 1 — same step, different starts, no number in common.",
    "Skip counting is the times table in market clothes: 6, 12, 18 is 6 × 1, 6 × 2, 6 × 3 standing on a shelf.",
    "A negative step is a step: start 40, step −5 walks the float downhill to zero as honestly as any stair climbs.",
    "Downhill patterns end at zero in the world — the boundary belongs to the shelf, not the arithmetic.",
    "Card 2 is the step finder: any two neighbours name the step, every pair must agree, and the gap is Chapter 6's business.",
  ],

  engineering: [
    "Dee's monitoring graphs are step families at scale. Request rates climbing 120, 240, 360 an hour is a stair with a step of 120 — and the incident question is the stair's question: what is the next case? The engineer who has said the step out loud has already answered the boss's 'where will this be in an hour?' before the graphs refresh. The step is the first line of every escalation ticket, because a number that climbs by a known step is a number you can plan against.",
    "The constant-step demand is how Dee reads dashboards without being fooled by them. A metric that rises 2, then 4, then 8 gets the demand run at every pair — and the disagreement (the step doubling) is not a broken dashboard but a broken ASSUMPTION: exponential growth wearing a linear coat. Linear plans (add a server per week) meet geometric reality (traffic doubling), and the demand is the two-subtraction check that catches the costume before the plan ships.",
    "Negative steps are capacity planning's daily bread. Storage draining by 40 gigabytes a day is 'start 900, step −40' — and the run-out time is the ticket's deadline: the walk to zero says how many days remain, and the arithmetic would happily keep draining past a disk that no longer exists. Every retention policy and every backup rotation is a downhill pattern with a zero boundary the world, not the math, owns.",
    "The two-number rule is the runbook entry, in miniature. 'Queue depth grows start 0, step +12 per minute' carries a whole afternoon in two numbers, and the on-call engineer answers 'when does the queue hit 120?' by one fair-share move — 120 ÷ 12 = 10 minutes — instead of watching the graph to find out. Runbooks that carry patterns as two numbers make 3 a.m. answers cheap; runbooks that carry them as paragraphs make 3 a.m. slow.",
    "And the recount is the tech debt of counting. Every hour a team recounts what a written rule already answers — 'how many users in ten batches?' climbed one batch at a time — is an hour the rule was never trusted to do its work. Dee's team has a name for the fix: 'write the step rule, retire the recount' — the same two-number discipline this chapter mounts on the rules line, and the same reason: the rule is written ONCE and checked ONCE, while the recount is paid again and again, forever, until someone writes the rule down.",
  ],

  answers: [
    { ref: "B1", answer: [
      "The four lists, judged by the demand: (a) 48 − 24 = 24 and 72 − 48 = 24 — one answer: start 24, step +24. (b) 12 − 6 = 6 and 18 − 12 = 6 — start 6, step +6. (c) 6 − 3 = 3 and 9 − 6 = 3 — start 3, step +3. (d) 20 − 10 = 10 but 40 − 20 = 20 — the step doubles between its own pairs: the demand FAILS, and the honest verdict is 'not a step pattern' (Chapter 5 will name its family).",
    ] },
    { ref: "B2", answer: [
      "The next two places, said from the rules: (a) trays — 36 + 12 = 48, then 48 + 12 = 60 (start 12, step +12). (b) Rosa's pay — 9 + 3 = 12, then 12 + 3 = 15 (start 3, step +3). (c) the float — 15 − 5 = 10, then 10 − 5 = 5 (start 40, step −5), one step from zero, and the boundary question is now the page's business.",
    ] },
    { ref: "B3", answer: [
      "The families: (a) 48 — EVEN: pairs with none standing over (24 pairs of rolls, no loner). (b) 27 — ODD: 13 pairs with 1 over, the standing loner is the odd's tell. (c) 36 — EVEN: 18 pairs, none over (six packs of 6, 6 × 6 = 36, pairs all the way down). (d) 45 — ODD: 22 pairs with 1 over. Membership is a number fact — start-and-step — never a street's opinion: 7 is odd because 1 + 2 + 2 + 2 lands on it, not because of which side it stands on.",
    ] },
    { ref: "I1", answer: [
      "The unmasking: the skip count by 12s runs 12, 24, 36, 48, 60, 72, 84, 96, 108, 120 — and underneath it stands the twelve-times table, row by row (12 × 1 = 12 through 12 × 10 = 120). Nine trays hold one table row: 12 × 9 = 108 buns — said by row, no climb, and the climb's last three risers (84 + 12 = 96, 96 + 12 = 108) agree with it, as they always must.",
    ] },
    { ref: "I2", answer: [
      "The step: 72 − 96 is a fall of 24, and 48 − 72 agrees — start 96, step −24. The walk to zero: 96 − 24 = 72, 72 − 24 = 48, 48 − 24 = 24, 24 − 24 = 0 — the shelf reads bare after four falls. The climb back: 0 + 24 = 24, 24 + 24 = 48, 48 + 24 = 72, 72 + 24 = 96 — four risers return the start; the walk is reversible, so it is honest, and the run-out time is four.",
    ] },
    { ref: "I3", answer: [
      "(a) Both families step +2. (b) The left stalls start at 1; the right stalls start at 2. (c) The membership is decided by start-and-step, never by the street: odd is 'start 1, step +2', and 7 belongs because 1 + 2 + 2 + 2 arrives at it in three steps — a stall numbered 7 on the right side would still be odd, and the street's opinion of it is worth nothing against the rule.",
    ] },
    { ref: "C1", answer: [
      "(a) The honest walk: 12 + 3 = 15 at five, 15 + 3 = 18 at six, 18 + 3 = 21 at seven, 21 + 3 = 24 at eight, 24 + 3 = 27 at nine, 27 + 3 = 30 at ten, 30 + 3 = 33 at eleven, 33 + 3 = 36 at twelve — eight risers, every one a +3. (b) The table row: 3 × 12 = 36 coins, one multiplication, agreeing with the walk. (c) Nine stops bank 3 × 9 = 27 coins — and today's rule promises nothing about stop twelve, because stop twelve never happened: the boundary is the round's, not the rule's, and the entry that ignores it is an entry betting on a delivery that was never made.",
    ] },
    { ref: "C2", answer: [
      "(a) The readable pairs give 72 − 48 = 24 and 96 − 72 = 24 — step +24 at every readable pair; the start is 48 only if the first row is the stair's first, so the honest entry reads 'start 48 (assumed), step +24: fourth row predicted 120 and found 120, tested.' (b) The boundary: 96 + 24 = 120 at four, and 120 + 24 = 144 at five — 'five rows is the Saturday wall; the sixth is not promised.' (c) The smudge hides a MIDDLE row, and Card 2's honest finding is only this: the step is +24 where it is readable. The hidden row is a gap, and gaps are Chapter 6's neighbour walk — found by walking, not by wishing.",
    ] },
    { ref: "C3", answer: [
      "The skipping, both shapes: the CLIMB is the crate stair — 'ten crates' answers by one table row, 24 × 10 = 240, instead of ten risers counted on fingers; the DRAIN is the Sunday stock — 'when does the shelf read zero?' answers by one fair-share move, 120 ÷ 24 = 5 hours, instead of five falls watched on a clock. The drain's one extra question: 'when does it END?' — the run-out time, zero's boundary — because a climb's arithmetic goes on forever harmlessly, while a drain's arithmetic would keep subtracting past a shelf, a float or a disk that the world emptied first.",
    ] },
  ],

};
