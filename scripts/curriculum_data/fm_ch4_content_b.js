// Course 2 (fm) — Module 1 Chapter 4 content, part B: Lesson 2
// (adding and subtracting signed numbers as street walks; the double
// minus) + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The moves: adding and subtracting below zero",
      paras: [
        "The street is drawn; this lesson walks it. Addition with signs becomes a walk in the sign's direction; subtraction becomes the walk the operation demands, including the celebrated case of removing a debt (5 − (−3) = 8 — a gain in disguise). Every rule is walked first, computed second, and checked by landing position.",
      ],
      concepts: [
        {
          term: "Adding signed numbers — walks in the sign's direction",
          what: "To add a signed number: stand at the first number and walk the second's DISTANCE in the second's DIRECTION. Adding a positive walks right: −3 + 10 starts at −3 and walks 10 right, crossing zero, landing at 7. Adding a negative walks left: 5 + (−8) starts at 5 and walks 8 left, crossing zero the other way, landing at −3. The two same-direction cases: two positives (3 + 4: right 3, right 4 → 7) and two negatives (−3 + (−4): left 3, left 4 → −7 — the signs share, the distances add). When the signs differ, the walks oppose and the landing depends on which distance wins: −40 + 60 = +20 (the rightward 60 beats the leftward 40 by 20, landing right of zero); 40 + (−60) = −20 (the mirror).",
          why: "Because the walk rule IS addition, made visible: the '+' sign in '−3 + 10' is the operation, and the sign carried by each number is its direction. The beginner's memorised rules ('same signs add, different signs subtract and keep the bigger sign') are all compressions of the walk — but the walk cannot be misremembered, because it is a place you go, not a sentence you recall. And the walk explains the thermometer story that opened the chapter: −3 + 10 = 7 is a morning becoming noon, crossing freezing on the way.",
          how: "Walk four additions on a drawn street, saying start, direction, distance, landing: −3 + 10 (start −3, right 10 → 7); 5 + (−8) (start 5, left 8 → −3); −40 + 60 (start −40, right 60 → +20 — the debt cleared, twenty ahead); −5 + (−4) (start −5, left 4 → −9 — the debts stacking). Then compress: same-direction walks add distances (−5 + (−4): 4 + 5 = 9 left → −9); opposing walks subtract distances (−40 + 60: 60 − 40 = 20, direction of the bigger → +20).",
          where: "Temperature climbs and falls; ledger running totals; bank balances moving through zero; game scores above and below par.",
          connects: "Chapter 1's number line and Chapter 2's column work: when an addition crosses zero, the walk is exactly the borrow Chapter 2 performed (5 + (−8) borrows 5 from the 8 — landing −3); Chapter 3's AS lane now carries signed travellers.",
        },
        {
          term: "Subtracting signed numbers — walk what the operation removes",
          what: "Subtraction's street rule: 'a − b' means start at a and walk the distance |b| in the direction OPPOSITE to b's sign (subtracting removes b's kind of step). Subtracting a positive walks LEFT (5 − 3: right-start, 3 left → 2 — familiar ground). Subtracting a NEGATIVE walks RIGHT: 5 − (−3) starts at 5 and walks 3 RIGHT, landing 8 — because removing a left-step (a debt of 3) has the effect of a right-step (a gain of 3). The famous cases, all one rule: 3 − 5 = −2 (start 3, remove 5 right-steps → walk 5 left, crossing zero); −3 − 4 = −7 (start −3, remove 4 → left 4 more); −3 − (−4) = 1 (start −3, remove a 4-debt → right 4, crossing zero to +1).",
          why: "Because subtraction-as-removal, read through the costume grammar of Lesson 1, generates every case from one intuition: removing a debt is a gain (5 − (−3) = 8 — the supplier forgives 3 of the debt and Amara is 3 better off); removing a gain is a loss. The walk rule is the intuition made physical, and it dissolves the double-minus mystery: '−(−4)' is not a symbol trick, it is the direction reversal of removal — the street's evidence that two reversals make a return. The ledger has known this forever: every credit note (a removal of a debt) moves the balance RIGHT.",
          how: "Walk the four subtraction shapes aloud, naming the costume of each minus: 5 − 3 (operation; remove 3 right-steps → left 3 → 2). 3 − 5 (remove 5 → left 5, cross zero → −2). −3 − 4 (the debt grows: left 4 from −3 → −7). 5 − (−3) (operation removes the SIGN-number −3: a debt of 3 forgiven → right 3 → 8). Then the compression, spoken: 'subtracting a number = adding its opposite' — 5 − (−3) = 5 + 3; −3 − 4 = −3 + (−4) — one rule, every case.",
          where: "Debt forgiveness and credit notes; temperature drops ('it was 4, fell 7: 4 − 7 = −3'); bank withdrawals past zero; every AS-lane expression with signed travellers.",
          connects: "The compression 'subtract = add the opposite' is the algebra course's daily bread (Stage 3); Chapter 3's partner rule (A and S on one lane) is why the compression is legal — moving a number across the lane's operator flips its sign.",
        },
        {
          term: "The double minus — removing a removal",
          what: "The case −(−4) = +4 and its expression-form 5 − (−3) = 8 both say: two reversals make a return. On the street: −(−4) reflects −4 across zero (opposite of −4 is +4); 5 − (−3) removes a debt of 3 from 5 (right-step effect, landing 8). In the ledger: a 40 debt (−40) reduced by a 15 credit note (−(−15)) leaves −25 — owing 25, an improvement of 15. In speech: 'I no longer owe you the 3 I owed' is worth +3 to your position. The pattern generalises: an even number of minus costumes on one number reads positive; an odd number reads negative — −(−(−3)) = −3 (three flips: left, right, left).",
          why: "Because the double minus is the single most-asked question in school mathematics ('two minuses make a plus — but WHY?'), and the street answers with a picture instead of an authority: reversal of a reversal is the original — the mirror of the mirror, the refund of the refund, un-owing what you owed. Owning the PICTURE (not the slogan) protects against the slogan's overreach ('two minuses make a plus' does NOT mean 5 − 3 + 2 = 10!). The costume count (even → positive, odd → negative) turns any stack of signs into a one-second read.",
          how: "Walk three stacked-sign cases aloud, counting costumes: −(−4): two signs — flip twice — +4. 5 − (−3): the operation subtracts the signed number −3 — remove a debt — 8. −(−(−3)): three flips — left, right, left — −3. Then the ledger sentence: 'a 40 debt with a 15 credit note: −40 − (−15) = −40 + 15 = −25 — still owing, but 15 better.'",
          where: "Credit notes and refunds; 'undo the undo' in every editing tool; opposite-of-opposite in coordinates; the algebra of Stage 3, where stacked signs are routine.",
          connects: "The reflection picture is the opposite tool from Lesson 1; programming's double negation (!!x) is the same structure in code (Course 1's JavaScript uses it to coerce truthiness); the machine's signed arithmetic depends on it at the hardware level.",
        },
        {
          term: "Signed sums — the ledger's running total",
          what: "A running total with signed numbers is a chain of walks, and Chapter 3's staircase keeps it honest. The stall's signed week: start at 0; Monday +80; Tuesday −40 (flour); Wednesday +95; Thursday −60 (re-stock); Friday +55. The ledger lines: 0 + 80 = 80; 80 − 40 = 40; 40 + 95 = 135; 135 − 60 = 75; 75 + 55 = 130. Each line is one walk, one landing, and the landing is the next start. The week's other reading: total gains 80 + 95 + 55 = 230; total losses 40 + 60 = 100; net = 230 − 100 = 130 — both routes agree, and the agreement is the check.",
          why: "Because bank statements, expense sheets and the FDE's reconciliation files are exactly this: a column of signed numbers and a running total that must not drift. The two-route check (walk each line vs sum the gains and losses separately) is the professional's self-audit, catching a dropped line or a mistyped sign; and the running-total form teaches the AS lane with signed travellers — every line of Chapter 3 now runs both directions through zero. The estimate habit guards it too: 'gains about 230, losses about 100, net about 130' — before the exact walk begins.",
          how: "Run your own signed week in a two-column ledger (the event; the running total), five lines minimum, at least two negatives. Then check by the second route: total the positives, total the negatives, combine (opposing walks: the bigger wins, sign of the bigger). Finish with the spoken comparison: 'route one says 130, route two says 130 — the ledger is proved.'",
          where: "Bank statements; expense claims; the stall's week; project burn-rate charts; any time series that crosses zero.",
          connects: "Chapter 2's named lines and Chapter 3's staircase are the ledger's layout; the platform's later data course reads exactly such columns; Chapter 6 will run the same ledger with decimal amounts.",
        },
      ],
      figure: {
        file: "fm_m1_ch4_fig2_walks.png",
        caption: "Figure 4.2 — The walks, drawn: −3 + 10 crossing zero to +7 (the thermometer's morning); 5 + (−8) crossing the other way to −3; the double minus 5 − (−3) = 8 shown as debt-removed-is-gain; and the signed week's five-walk ledger beside a number line, both routes meeting at 130.",
        reading: [
          "Reading the picture: four walk panels. Panel one: −3 + 10 — the arrow starts at −3 (freezing side), crosses zero, lands at +7: the morning becoming noon. Panel two: 5 + (−8) — the arrow starts right of zero, walks 8 left, crosses zero, lands at −3: the overdraft entered. Crossing zero in EITHER direction is the chapter's new landscape.",
          "Read panel three as the double minus, resolved physically: 5 − (−3) — the debt of 3 (drawn as a leftward chip at −3) is removed from position 5, and the effect is a rightward walk to 8. The caption inside: 'forgiven debt = gain.' Panel four: the week's ledger — five arrows chained (right 80, left 40, right 95, left 60, right 55), landings marked 80, 40, 135, 75, 130, with the two-route check beneath: gains 230 − losses 100 = 130.",
          "Use the bottom strip as the compression, spoken once: 'subtracting a number = adding its opposite' — every subtraction case in this lesson is an addition in disguise, and the disguise is the costume flip.",
        ],
      },
      exercise: {
        title: "Exercise — The walks, run and checked",
        task: "Part one: walk −3 + 10 and 5 + (−8) on a drawn street, naming start, direction, distance, landing. Part two: walk 3 − 5, −3 − 4 and 5 − (−3), naming the costume of each minus. Part three: the signed week (start 0; +80, −40, +95, −60, +55) — run the ledger lines, then check by the two-route method and state the final position in ledger words.",
        hint: "Walks: −3 → right 10 → 7. 5 → left 8 → −3. Subtractions: 3 → left 5 → −2; −3 → left 4 → −7; 5 removes a 3-debt → right 3 → 8. Week: 80, 40, 135, 75, 130; gains 230 − losses 100 = 130.",
        solution: [
          "The additions: −3 + 10 — start at −3 (three left of zero), walk 10 RIGHT (adding a positive), cross zero after 3 steps, land at +7: the thermometer's climb. 5 + (−8) — start at 5, walk 8 LEFT (adding a negative), cross zero after 5 steps, land at −3: the overdraft.",
          "The subtractions, costumes named: 3 − 5 (operation): remove 5 → walk 5 left → land −2. −3 − 4 (operation): the debt grows → 4 left from −3 → −7. 5 − (−3) (operation subtracts the SIGN-number −3): remove a 3-debt → walk 3 RIGHT → land 8. All three compress to 'subtract = add the opposite': 3 + (−5); −3 + (−4); 5 + 3.",
          "The week: ledger lines 0 + 80 = 80; 80 − 40 = 40; 40 + 95 = 135; 135 − 60 = 75; 75 + 55 = 130. Two-route check: gains 80 + 95 + 55 = 230; losses 40 + 60 = 100; net 230 − 100 = 130. Final position in ledger words: 130 ahead — both routes agree, the ledger is proved.",
        ],
      },
    },
  ],

  terminology: [
    ["Negative number", "An amount below zero, written with a minus sign: −3 (minus three / negative three) — a debt, a freeze, a withdrawal."],
    ["Positive number", "An amount above zero: +3 or plain 3 — the counting numbers, now with their family name."],
    ["Integer", "Any whole number, positive, negative or zero: ..., −2, −1, 0, 1, 2, ... — the smallest family where subtracting anything from anything works."],
    ["Sign", "The direction marker of a number: + (above zero) or − (below zero). Also, the costume the − symbol wears when it belongs to a number's name."],
    ["Number line (extended)", "The street of Chapter 1, mirrored: zero in the middle, positives walking right, negatives walking left in equal steps."],
    ["Absolute value", "A number's distance from zero, written |n|: |−3| = 3, |3| = 3 — the size, ignoring direction."],
    ["Opposite", "The number across zero, the same distance on the other side: the opposite of 3 is −3; the opposite of −3 is 3."],
    ["Double minus", "Two minus costumes on one number: −(−3) = 3 — the opposite of the opposite, a reversal reversed (removing a debt is a gain)."],
    ["Walk rule", "Addition as street travel: stand at the first number, walk the second's distance in the second's direction."],
    ["Crossing zero", "A walk that passes through 0 — the new landscape this chapter adds to arithmetic (−3 + 10 crosses to +7)."],
    ["Subtract = add the opposite", "The compression of all subtraction cases: a − b = a + (opposite of b) — 5 − (−3) = 5 + 3."],
    ["Running total", "A ledger's position after each event — each line's landing is the next line's start."],
    ["Two-route check", "Verifying a signed sum both ways: walk each line, AND total the gains and losses separately — the routes must agree."],
    ["Costume (of the minus sign)", "The two jobs of '−': an operation between numbers (5 − 3) or the sign of a number (−3). Told apart by position."],
    ["Even/odd costume count", "A stack of minus costumes on one number: even reads positive, odd reads negative — −(−(−3)) = −3."],
    ["Overdraft", "A bank balance below zero — the money street's most familiar negative."],
  ],

};
