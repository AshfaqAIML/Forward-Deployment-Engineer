// Course 2 (fm) — Module 1 Chapter 3 content, part B: Lesson 2
// (walking the line: steps and positions; signed comparison; ordering)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Walking the line: steps, positions, and the new comparisons",
      paras: [
        "The mirror is built; this lesson makes it MOVE. Signed numbers become STEPS (+4: four rightward; −9: nine leftward), journeys become walks (start somewhere, take signed steps, land somewhere), and the line's geometry takes over the arithmetic: where you land is the answer, no rules to memorise. Then the comparisons: 'rightward is more' — the rule that survives unchanged from the whole numbers but turns the old digit-instinct upside down among the negatives (−3 is greater than −7; the smaller digit is the bigger number, down here).",
      ],
      concepts: [
        {
          term: "Steps on the line — signed numbers as motion",
          what: "A signed number is a STEP: +4 means four steps RIGHTWARD; −9 means nine steps LEFTWARD. The size is the stride's length; the sign is its direction. A JOURNEY is steps taken in sequence: start at 0, take +4 (land at 4), then −9 (walk nine left: land at −5) — the journey's total is the landing position, and the walk IS the computation: no rule was recalled, the line was simply walked. Three journeys to feel: (+6, −10) — six right, ten left: land at −4; (−2, −3) — two left, three left: land at −5 (same-direction steps accumulate); (+5, −5) — five right, five left: land at 0 (opposites cancel — the debt and its payment).",
          why: "Because the walk makes signed arithmetic GEOMETRICAL before it is ever procedural: 'what is (+6) combined with (−10)?' is not a rule to apply but a path to trace, and the learner who traces it owns the answer's WHY (ten leftward strides beat six rightward ones by four: −4) rather than its what. The walk also cleanly separates the two roles signed numbers play — POSITION (a place on the line: 'the till at −20') and CHANGE (a step: 'the day moved the balance −20') — the distinction every thermometer (is vs fell) and every bank statement (balance vs transaction) depends on. Module 2's addition and subtraction of integers will be exactly these walks, named and columnised.",
          where: "Temperature changes (rose 4, fell 9: the day's walk); balance changes (payments and debits); elevators (up 3, down 7); every 'net' quantity (the journey's landing).",
          connects: "Lesson 1's direction-reading (signs as directions, now as strides); position-vs-change (next concept); Module 2's signed addition (these walks, formalised); Chapter 6's line mastery.",
          how: "Walk three journeys on a drawn line, each step traced: 0 →(+4)→ 4 →(−9)→ −5 ('the landing is the answer'). 0 →(−2)→ −2 →(−3)→ −5 ('leftward accumulating'). 0 →(+5)→ 5 →(−5)→ 0 ('opposites cancel — even'). Then reverse-engineer one: 'start at −3, land at +2: what step?' (five rightward — +5: the walk read backward is the missing-step question).",
        },
        {
          term: "Position vs change — 'is' against 'moved'",
          what: "Signed numbers play two roles, and the fluent reader tells them apart. POSITION: where you ARE — 'the temperature IS −3' (three below zero, a place); 'the balance IS −20' (the till's current state); 'we ARE on B2' (two below ground). CHANGE: how you MOVED — 'the temperature FELL 3 degrees' (a step of −3, from wherever you were); 'the day's takings were −20 against the float' (a movement, not a place); 'the lift went down 2' (a step of −2). The same signed number serves both roles, but the SENTENCE says which: 'is' announces a position; 'rose/fell', 'rose/dropped', 'moved', 'changed' announce steps. The classic confusion — answering 'the temperature fell 4, from 2: what is it now?' with '4' (a position read as a change) or '−4' (a change read as a position) — dissolves once the roles are named.",
          why: "Because position-vs-change is the conceptual spine of every applied signed-number problem: forecasts ('−3 tonight' — position; 'falling 5 through the evening' — change), statements ('balance −45.20' — position; 'transaction −12.00' — change), and the FDE's world entire (a stock LEVEL vs a stock DELTA: the dashboard's gauge vs its flow). The learner who asks 'is this a place or a step?' before computing has asked the question that orders every signed story problem — and the chapter installs the question as habit before any formula exists to hide behind.",
          where: "Thermometers and forecasts; bank statements (balance vs transaction); stock levels vs movements; velocities vs positions (the science course's preview); every dashboard's gauges and flows.",
          connects: "The walks (steps are changes; landings are positions); Module 2's word problems (the story's verbs saying which role); the FDE's level-vs-delta distinction (this concept, industrial).",
          how: "Sort six sentences into position or change: 'the balance is −45.20' (POSITION — a place); 'a withdrawal of 12.00' (CHANGE — a step); 'it is 3 below outside' (POSITION); 'it fell 5 overnight' (CHANGE); 'B2, the car park' (POSITION); 'the lift rose 3 floors' (CHANGE). Then the two-part problem, roles named: 'start: 2 degrees (position); change: fell 5 (step −5); now: the walk 2 →(−5)→ −3 (position again)' — each role played in its turn.",
        },
        {
          term: "Comparing signed numbers — rightward is more, always",
          what: "The comparison rule for integers: FURTHER RIGHT IS GREATER — one single rule, unchanged from the whole numbers, with a new consequence among the negatives. Read the line: every positive beats 0 (right of it); 0 beats every negative; and among two negatives, the one closer to zero is GREATER (−3 right of −7: −3 > −7) — the DIGIT-INSTINCT INVERTS down here: smaller digit, bigger number (−3 beats −7, as a 3-degree frost beats a 7-degree one — warmer; a 20 overdraft beats a 100 one — richer). The full ordering: ..., −5 < −3 < −1 < 0 < +1 < +3 < +5 — the line decides everything; the digits advise nothing below zero.",
          why: "Because digit-thinking ('7 is more than 3, so −7 is more than −3') is the single most common signed-number error, and it survives years of drill unless the LINE replaces the instinct: the learner who SEES −7 left of −3, every time, compares correctly by geometry rather than incorrectly by digits. The real-world anchors make the rule feel right rather than imposed: warmer frost (−3 > −7: true on every skin), richer overdraft (−20 > −100: true in every bank), higher floor (B1 above B2: true in every lift) — the comparisons are already known in life; the line merely systematises them. And the rule's single-form ('rightward is more') survives every later extension — fractions, decimals, reals — unaltered: this chapter teaches it once, for the whole course.",
          where: "Every signed comparison: temperatures, balances, floors, goal differences, elevations; ordering any mixed list; the inequality writing of Chapter 6.",
          connects: "Chapter 2's 'rightward is more' (extended leftward); the absolute-distance idea (next concept's mirror: size vs order — the two things a signed number carries, held apart); Chapter 6's symbols (<, >) writing these comparisons.",
          how: "Compare five pairs, line-reasoning spoken: −3 vs −7 ('−3 right of −7: −3 GREATER — the milder frost'); −20 vs −100 ('−20 greater — the smaller overdraft'); −1 vs +1 ('+1 greater — every positive beats every negative'); −50 vs 0 ('0 greater — nothing negative beats even'); −8 vs −2 ('−2 greater'). Then order the mixed list: −8, 3, −2, 0, −5, 7 → −8 < −5 < −2 < 0 < 3 < 7 ('the line walked left to right').",
        },
        {
          term: "Size vs order — the two things a signed number carries",
          what: "A signed number carries two facts, and the chapter holds them apart: its ORDER (where it sits: rightward is more) and its SIZE (its distance from zero — the mirror's stride length, always a non-negative quantity). The pair's dance: −7 has a bigger SIZE than −3 (seven steps from zero vs three) but a LOWER order (further left — less). The thermometer says it best: −7 is COLDER (lower) but its distance from zero is BIGGER (a deeper dip below the mark). The bank says it too: a −100 overdraft is WORSE (lower) than −20 and BIGGER in size (a hundred from even vs twenty). Chapter 1's matching is not wasted: size is the counting craft's heir (distance — how far), order is the line's craft (position — which side and where).",
          why: "Because size-vs-order confusion powers the classic stumpers: 'which is bigger, −7 or −3?' answered by size ('7 is more than 3') when order was asked — and its twin, 'which drop is bigger?' answered by order ('−3 is more') when size was asked ('the fall to −7 was deeper: size 7'). Naming the two facts lets the learner check WHICH one the question wants: comparisons and orderings want ORDER (the line); 'how far from zero', 'how deep', 'how much did it move' want SIZE (the distance). The idea is completed in Chapter 6 as ABSOLUTE VALUE (the size, formalised with its notation |n|) — planted here as 'the distance from zero', felt on the line before it is ever written in symbols.",
          where: "Depths and heights ('how far below zero' vs 'which is lower'); movement sizes ('how big a drop'); the absolute value of Chapter 6; every error-margin and tolerance question (size, not order).",
          connects: "Chapter 1's counting (size's ancestor) and the line (order's home); the opposites' equal sizes (Lesson 1: +7 and −7, both seven from 0); Chapter 6's |n| (the notation, arriving); Module 2's signed multiplication (sign rules, where order and size interact).",
          how: "Give both facts for six numbers, order then size: −7 ('order: low — left of −3; size: 7 from zero'); −3 ('higher; size 3'); +9 ('high; size 9'); 0 ('the centre; size 0 — the smallest size there is'); −100 ('very low; size 100'); +1 ('the smallest positive order; size 1'). Then the question-sort: 'which is colder, −3 or −7?' (ORDER — −7); 'which dip is deeper?' (SIZE — the −7's); 'which overdraft hurts more?' (ORDER — −100); 'which payment clears a −20?' (SIZE — a +20, the opposite: same size, flipped direction).",
        },
      ],
      figure: {
        file: "fm_m1_ch3_fig2_walk.png",
        caption: "Figure 1.8 — Walking the line: signed steps as strides (+4 rightward, −9 leftward — size the stride, sign the direction); the journey 0 →(+4)→ 4 →(−9)→ −5, traced; position vs change ('the balance IS −20' — a place; 'the day moved it −20' — a step); and the comparisons — rightward is more, always (−3 > −7: the milder frost; smaller digit, bigger number, below zero; size vs order: −7 lower but bigger-strided).",
        reading: [
          "Reading the picture: the top panel is the stride-language — two arrows from a point, +4 marching right (four even strides marked), −9 marching left (nine), with the caption: 'size the stride, sign the direction.'",
          "Read the middle panel as the journey traced: a stick-walker starting at 0, stepping +4 (landing 4, marked), then −9 (nine leftward strides drawn as a long arrow crossing zero, landing −5) — the landing circled: 'the walk is the computation; the landing is the answer.' Beside it, the two roles: a bank statement with 'BALANCE −20' (position, a pin on the line) against 'TRANSACTION −20' (change, an arrow) — 'is' against 'moved.'",
          "Use the bottom panel as the comparisons: the line with −7 and −3 marked, −3 rightward and crowned ('−3 > −7: the milder frost — smaller digit, bigger number, below zero'), the ordering row ..., −5 < −3 < −1 < 0 < +1 < +3 beneath, and the size-vs-order pair drawn: −7's distance-from-zero bracketed (size 7 — deeper) against its leftward position (order: lower). Two facts, one number, held apart.",
        ],
      },
      exercise: {
        title: "Exercise — Walks, roles, comparisons",
        task: "Part one: walk 0 →(+6)→ ... →(−10)→ ..., and 0 →(−2)→ ... →(−3)→ ... — landings stated, each step traced on a drawn line. Part two: sort six sentences into position or change ('the balance is −45'; 'a withdrawal of 12'; 'it is 3 below'; 'it fell 5'; 'level B2'; 'rose 3 floors'), then solve 'start 2°, fell 5: now?' with roles named. Part three: compare by the line (−4 vs −11; −2 vs +1; −99 vs −100), and order the list −6, 4, −1, 0, −9, 2.",
        hint: "Part one: +6 lands at 6; −10 from there lands at −4 (ten left beats six right by four). −2 lands at −2; −3 more lands at −5 (leftward accumulating). Part two: positions — is −45, is 3 below, level B2; changes — withdrawal 12, fell 5, rose 3. Start 2 (position), step −5: land at −3. Part three: −4 > −11 (rightward, milder); +1 > −2 (every positive beats every negative); −99 > −100 (closer to zero). Order: −9 < −6 < −1 < 0 < 2 < 4.",
        solution: [
          "The walks: journey one — start 0; step +6: six rightward strides, landing at 6; step −10: ten leftward, crossing zero and passing it by four: landing at −4 ('ten left beats six right by four — the size of the shortfall'). Journey two — start 0; step −2: landing −2; step −3: three more leftward, same direction accumulating: landing −5. Two landings, both found by walking — no rules consulted, the line deciding.",
          "The roles: POSITIONS — 'the balance is −45' (a place: forty-five below even), 'it is 3 below' (a place on the thermometer), 'level B2' (two below ground). CHANGES — 'a withdrawal of 12' (a step of −12), 'it fell 5' (a step of −5), 'rose 3 floors' (a step of +3). The two-part problem: start at 2 degrees (POSITION); the fall of 5 is a STEP of −5; the walk: 2 →(−5)→ −3 — now at −3 (POSITION again): the roles named at every turn, the answer owned.",
          "The comparisons, line-reasoned: −4 > −11 (−4 sits rightward — the milder cold); +1 > −2 (every positive beats every negative — zero's right half outranks all of its left); −99 > −100 (closer to zero — the smaller overdraft; one step beats none). The ordering: the line walked left to right: −9 < −6 < −1 < 0 < 2 < 4 — three negatives, zero, two positives, each leftward neighbour beaten.",
        ],
      },
    },
  ],

  terminology: [
    ["Integers", "The whole numbers mirrored below zero: ..., −3, −2, −1, 0, 1, 2, 3, ... — no floor, no ceiling; every number with a size and (except 0) a direction."],
    ["Positive", "Above zero, rightward: +7 (the plus often silent — 7). The old whole-number territory."],
    ["Negative", "Below zero, leftward: −7 — a quantity pointing the other way; not a broken positive."],
    ["Sign", "The direction-mark: + (rightward/above) or − (leftward/below). Read as direction, never as an error."],
    ["Sign (vs operation)", "Two jobs, one symbol: at the FRONT of a number, a sign (−7 is a number); BETWEEN numbers, the operation of subtraction (7 − 3, Module 2's verb). Position tells them apart."],
    ["Opposite", "The mirror across zero: the opposite of +7 is −7; of −20, +20; of 0, itself. Pairs equidistant from the origin, facing away."],
    ["−n (the notation, read carefully)", "'The opposite of n' — not 'a negative': if n = −5, then −n = +5. The minus on n flips n; it does not assert negativity."],
    ["Step", "A signed number as motion: +4 is four strides rightward; −9 nine leftward. Size the stride, sign the direction."],
    ["Walk / journey", "Steps taken in sequence, traced on the line: 0 →(+4)→ 4 →(−9)→ −5. The landing is the answer; the walk is the computation."],
    ["Position", "Where you ARE on the line: 'the balance IS −20' — 'is' announces a place. The pin on the line."],
    ["Change", "How you MOVED: 'fell 5' — a step of −5 from wherever you were. The arrow on the line."],
    ["Rightward is more", "The one comparison rule, unchanged across systems: further right, greater. Among negatives, the smaller digit is the bigger number (−3 > −7)."],
    ["Digit-instinct inversion", "The trap below zero: '7 more than 3' misleads among negatives. The line replaces the instinct: position decides, digits advise nothing."],
    ["Size (distance from zero)", "The stride's length, always non-negative: −7's size is 7. Deeper dip, bigger size — distinct from order (which way, and where)."],
    ["Size vs order", "The two facts a signed number carries: −7 is LOWER (order) than −3 but BIGGER in size (seven from zero vs three). Comparisons want order; 'how far/how deep' wants size."],
  ],

};
