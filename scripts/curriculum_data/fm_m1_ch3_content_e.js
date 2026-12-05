// Course 2 (fm) — Module 1 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the mirror, the walks, the comparisons — tested from defining to walking to story-telling. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Define the integers, state both edges, and place −20, +28 and the lift's B2 on the line.", hint: "..., −3, −2, −1, 0, 1, 2, 3, ... — no floor (every negative has a smaller), no ceiling (plus one, forever). −20: twenty left of 0; +28: twenty-eight right; B2 = −2, two below ground." },
      { q: "B2. Sort by position — the sign or the operation: −11; 11 − 5; (−11) + 5; −(−9); 4 − (−2).", hint: "−11 — SIGN (the number negative-eleven). 11 − 5 — OPERATION. (−11) + 5 — both jobs present (the signed number, then the operation). −(−9) — the sign on the sign: the opposite of −9 = +9 (a flip). 4 − (−2) — the operation acting on a signed number ('removes a two-debt: climbs to 6')." },
      { q: "B3. Give the opposite of each, sizes stated: +7; −20; −3; +100; 0.", hint: "−7 (size 7, flipped); +20 (the clearing payment); +3 (the thaw); −100 (the big fall); 0 — itself, the mirror's centre, neither positive nor negative." },
    ],
    intermediate: [
      { q: "I1. Walk the journeys, crossings spoken: 0 →(+5)→ ? →(−9)→ ?; and −6 →(+8)→ ?", hint: "0 +5 = 5; 5 −9: five to zero, four beyond → −4. −6 +8: six to zero, two beyond → +2. The origin is a point on the path, never a wall." },
      { q: "I2. Roles, then the walk: 'the balance is −45' / 'a withdrawal of 12' — sort each into position or change, then walk: start −45, step −12, landing?", hint: "Position: the balance IS −45 (a place). Change: the withdrawal is a step of −12. The walk: −45 →(−12)→ −57 (twelve further below). Each role named, the landing earned."},
      { q: "I3. Compare by the line (reasons spoken): −4 vs −11; −2 vs +1; −99 vs −100; 0 vs −1. Then order: −6, 4, −1, 0, −9, 2.", hint: "−4 > −11 (rightward — the milder cold); +1 > −2 (every positive beats every negative); −99 > −100 (closer to zero — the smaller overdraft); 0 > −1 (nothing negative beats even). Order: −9 < −6 < −1 < 0 < 2 < 4." },
    ],
    challenging: [
      { q: "C1. The van's full day: depot 0, east positive. Legs: +12, −20 (the wrong turn), +9, −4 (the last detour), +6. Walk every landing, speak every crossing, and give the finish with both facts — plus the day's total distance driven against the net position.", hint: "0 →+12→ 12 →−20→ −8 (twelve to zero, eight beyond) →+9→ +1 (eight to zero, one beyond) →−4→ −3 →+6→ +3. Finish: order +3 (east, barely); size 3. Total driven: 12+20+9+4+6 = 51 km; net: +3 km — the path huge, the position tiny." },
      { q: "C2. The signed week, told and judged: open 0; days +9, −14, +5, −2, +12. Walk it, tell the story, give both summaries, and answer: 'which day hurt most, and did the week recover?'", hint: "0 →+9→ 9 →−14→ −5 (nine to zero, five below) →+5→ 0 →−2→ −2 →+12→ +10. Story: strong open, hard Tuesday crossing, recovery to even, a dip, strong close. Order: ends high (+10). Size: Tuesday's 14, down. Hurt most: Tuesday (lowest landing −5 AND biggest fall 14 — both measures). Recovered: YES — from −5, net +15 to +10." },
      { q: "C3. Essay: the integers as the mirror that completes the line. Connect Chapter 2's ledge (the below-none world, surveyed) to the mirror-construction (every whole kept, every negative added in correspondence); the sign-as-direction reading (not a broken positive) to the position-vs-change roles; and the walks-and-flips geometry to the folk-rules it replaces ('two minuses make a plus' as a summary of walks already taken). End with the chapter's sentence: 'the digits advise nothing below zero — the line decides.'", hint: "The ledge demanded numbers; the mirror built them (n paired to −n, zero its own mirror). Direction-reading: cold is not broken heat, an overdraft is not broken savings. Roles: 'is' pins a position, 'fell' fires a step. Geometry first: crossings walked, flips felt — the folk-rules arrive in Module 2 as summaries, already understood. The sentence: comparison by position, not digits — the milder frost is the greater number." },
    ],
  },

  revision: [
    "The integers: ..., −3, −2, −1, 0, 1, 2, 3, ... — the whole numbers mirrored below zero; no floor, no ceiling.",
    "Every integer (except 0) has a size and a direction: +7 above/rightward, −7 below/leftward.",
    "The sign is direction, never an error: −7 is a number, not a broken 7 — cold is not broken heat.",
    "Two minuses, two jobs, told apart by position: FRONT — the sign (−7, a number); BETWEEN — the operation (7 − 3, an action).",
    "The opposite: the mirror across zero — of +7, −7; of −20, +20; of 0, itself. Pairs equidistant from the origin.",
    "−n means 'the opposite of n', not 'a negative': if n = −5, −n = +5. Flip twice, face forward: −(−6) = +6.",
    "A signed number is a STEP: +4 four strides rightward; −9 nine leftward. Size the stride, sign the direction.",
    "The walk is the computation: 0 →(+4)→ 4 →(−9)→ −5. The landing is the answer — no rules consulted.",
    "Position vs change: 'is' announces a place (the balance IS −20); 'fell/rose/moved' announces a step (−20 the day's change). Ask: place or step?",
    "Crossing zero is just walking: −4 →(+9)→ +5 ('four to reach zero, five beyond'). The origin is a point on the path, never a wall.",
    "Opposites cancel at the origin: +5 then −5 lands at 0 — the debt and its exact payment, even.",
    "Flips reverse direction, keep size: rise +5 ↔ fall −5; the double-flip restores the original.",
    "Rightward is more — always: every positive beats 0, 0 beats every negative, and among negatives, closer to zero is greater (−3 > −7: the milder frost).",
    "Below zero, the digit-instinct inverts: smaller digit, bigger number. 'Would you rather owe 7 or owe 3?'",
    "Size vs order, held apart: −7 is LOWER than −3 (order) but BIGGER in size (seven from zero vs three). Comparisons want order; 'how deep/far' wants size.",
    "The signed story: a week's balances as one walk — steps as days, landings as running positions, two summaries at the close (order: where it ended; size: the biggest stride, and its direction).",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the integers are the data world's deltas — every 'change since yesterday', every net-new, every +12%/−8% movement report is this chapter's signed arithmetic, and the position-vs-change distinction is the field's most practical habit: the dashboard's GAUGE (a level — position) against its FLOW (a delta — change) are different numbers answering different questions, conflated only at the report's peril. The signed ledger is the cashflow model, the reconciliation's net, the error-budget's remaining margin: whole-number thinking stops at zero, and business does not.",
    "Programming: signed integers are a literal type (int — the machine's default whole number with a sign bit, and the overflow story is this chapter's floor made of hardware: int32 wraps at −2,147,483,648, the no-floor illusion meeting physics). The minus-on-a-variable (−x) is Lesson 1's notation warning compiled: 'the flip of x, whatever x is', and the comparison bugs of production code are the digit-instinct error, deployed: the sort that puts −9 before −3 ('bigger digits first') has inverted below zero, exactly as the beginner does.",
    "Data work: every change-column is signed (this week minus last week: the deltas run both ways), and the sign discipline of the ledger applies verbatim — a change-column of bare digits has no story and silently misleads ('20' reading as growth when the truth was −20). Level-vs-delta is the analyst's first modelling question ('is this number a stock or a flow?'), and the temperature-week walk is a time-series in embryo: the course's signed story IS the data world's most common object, told at market scale.",
    "AI: training is a signed walk — the loss goes down (negative deltas, the good direction) and occasionally up (positive deltas, the bad hours), and the engineer reads the walk exactly as the chapter reads the stall's week: the landings (current loss), the crossings (the bad epochs), the summaries (order: where the run ended; size: the biggest spike, and which way it pointed). Gradient descent's 'gradient' is a signed step by design — the direction the parameters move — and the flip ('move against the gradient') is this chapter's reversal, at the heart of every model ever trained.",
    "Your next step in this module: Chapter 4 — Rational and Irrational Numbers. The next dashed ring opens: the numbers between the marks. Halves, thirds, and their family (the rationals — every number writable as a fraction) meet first; then the discovery that some lengths refuse every fraction (the diagonal's irrational secret), and the number universe's most surprising ring is revealed.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The integers: ..., −3, −2, −1, 0, 1, 2, 3, ... — the whole numbers mirrored below zero. Edges: NO FLOOR (every negative has a smaller — minus one hundred is beaten by minus one hundred and one) and NO CEILING (plus one, forever).",
        "Placements: −20 sits twenty strides LEFT of the origin (the till-short, below even by twenty); +28 twenty-eight strides RIGHT (the July reading); the lift's B2 is −2 — two below the ground-floor zero, the panel's costume for a leftward number.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The position-sort: −11 — minus at the front: the SIGN (the number negative-eleven, eleven below zero). 11 − 5 — minus between two numbers: the OPERATION (subtraction, Module 2's verb).",
        "(−11) + 5 — BOTH jobs in one expression: the signed number −11 (sign, in brackets), then the operation + between it and 5. −(−9) — the sign ON the sign: the opposite of −9, which is +9 (a flip, not a double-negative-assertion). 4 − (−2) — the operation 4-minus, acting on the signed number −2: 'removing a two-debt' — the climb to 6 that Module 2 will formalise.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The opposites, sizes stated: +7 → −7 (size 7, direction flipped — the rise's fall); −20 → +20 (the clearing payment — a debt of twenty met by a payment of twenty: landing at 0); −3 → +3 (the freeze's thaw).",
        "+100 → −100 (the hundred-degree fall); 0 → 0 — itself: the mirror's centre reflects onto itself, neither positive nor negative, its own opposite. Five pairs, each the same stride from zero, facing away.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Journey one: 0 →(+5)→ 5 (five rightward strides); then →(−9)→: nine leftward from 5 — 'five to reach zero, four beyond' — landing at −4.",
        "Journey two: −6 →(+8)→ — eight rightward from six below — 'six to reach zero, two beyond' — landing at +2. Both crossings spoken in the same rhythm, the origin treated as what it is: a point on the path, passed through mid-stride, never a wall.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The roles: 'the balance is −45' — POSITION (a place: forty-five below even, pinned on the line). 'A withdrawal of 12' — CHANGE (a step: twelve leftward, from wherever the balance sits).",
        "The walk: start at −45 (position); the withdrawal fires a step of −12; the landing: −45 →(−12)→ −57 — twelve further below. Each role named at its turn, the answer earned by geometry: the new balance is −57, a position again.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The comparisons, line-reasoned: −4 > −11 (−4 sits rightward — the milder cold; four below beats eleven below). +1 > −2 (every positive beats every negative — zero's right half outranks its left, without exception). −99 > −100 (closer to zero — the smaller overdraft: ninety-nine below beats one hundred below). 0 > −1 (nothing negative beats even — zero outranks all of the left half).",
        "The ordering: the line walked left to right: −9 < −6 < −1 < 0 < 2 < 4 — three negatives (deepest first), zero, two positives — each leftward neighbour beaten by position, digits consulted nowhere.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The walk, every landing and crossing: 0 →(+12)→ 12 (twelve east); →(−20)→ −8 (twenty west — 'twelve to reach zero, eight beyond': the wrong turn overshoots the depot); →(+9)→ +1 (nine east — 'eight to zero, one beyond'); →(−4)→ −3 (four west, one crossing); →(+6)→ +3 (six east — 'three to zero, three beyond').",
        "The finish, both facts: ORDER — the van ends at +3: east of the depot, barely (three strides above even). SIZE — the net position is 3 km from home.",
        "Path against position: the day's total driving is 12 + 20 + 9 + 4 + 6 = 51 km of strides; the net is +3 km. The journey's two truths — the odometer's 51 (the path, all strides counted) and the map's +3 (the position) — are both real, both signed-story facts: a huge day, a tiny net.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The walk: 0 →(+9)→ 9 (the strong open); →(−14)→ −5 (the hard crossing — 'nine to reach zero, five below': Tuesday's shortfall); →(+5)→ 0 (the recovery to even); →(−2)→ −2 (the dip); →(+12)→ +10 (the strong close).",
        "The story, one breath: 'opened well, crossed hard Tuesday, recovered to even, dipped, closed strong.' The summaries: ORDER — the week ends at +10: high, a good week. SIZE — the biggest single stride was Tuesday's 14, and it pointed down.",
        "The owner's questions: which day hurt most — TUESDAY, on both measures (the lowest landing, −5, and the biggest fall, 14 — order and size agreeing). Did the week recover — YES: from the low of −5, the remaining days walked a net +15 (5 − 2 + 12... the walk: −5 → 0 → −2 → +10), finishing not merely even but ten above: recovered, and then some.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The mirror that answered the ledge: Chapter 2 surveyed the below-none world — the 20-short till, the sub-zero morning, the lift's B1 — real quantities the whole numbers' floor could not name. The integers built the road down by REFLECTION: every whole number kept (0, 1, 2, 3, ... all still there, the system's right half), every one paired with its mirror (−1 for 1, −20 for 20), zero sitting at the centre as its own reflection — the extension that adds without discarding, the pattern every later system follows.",
        "Direction and roles: the sign reads as DIRECTION — a negative is not a broken positive but a quantity pointing the other way (cold is not broken heat; an overdraft is not broken savings; B1 is not a mistake for floor 1). And each signed number plays one of two roles the sentence announces: 'is' pins a POSITION (the balance is −20 — a place on the line); 'fell/rose/moved' fires a CHANGE (a step of −20 — an arrow). The role-question ('place or step?') orders every applied signed problem before any arithmetic begins.",
        "Geometry before rules: the walks make the arithmetic inevitable — crossings are strides through a point (−4 →(+9)→ +5: 'four to reach zero, five beyond'), opposites cancel at the origin (the debt and its exact payment), flips reverse direction and keep size (the double-flip restoring the original: turned, turned back). On this foundation the folk-rules become summaries of walks already taken: 'two minuses make a plus' is the double-flip, felt; 'subtract the sizes, keep the winner's sign' is the crossing, walked. Module 2 will state them; the learner who walked first will recognise them rather than memorise them.",
        "The sentence, and the chapter's heart: 'the digits advise nothing below zero — the line decides.' Comparison by position (the milder frost is the greater number; the smaller overdraft is the richer one), order by geometry, size held apart from order — the number line, complete from end to end, is now the course's home picture. Chapter 4 fills the gaps between its marks.",
      ],
    },
  ],

};
