// Course 5 (ps) — Module 5 Chapter 1 content, part B: Lesson 2
// (the four roads back: reverse, second method, sense, anchor) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The four roads back, and the independence rule at work",
      paras: [
        "A check needs a road, and roads can be built once and walked forever. This lesson builds the four standard roads — reverse, second method, sense, anchor — each with its strength and its blind spot, so that on any morning you can pick the road that catches the mistake you are most likely to have made.",
      ],
      concepts: [
        {
          term: "Road 1 — the reverse check: undo the operation",
          what: "THE REVERSE CHECK walks the operation backwards: every operation has an undo. Division is undone by multiplication: 144 ÷ 24 = 6 is checked by 6 × 24 = 144 — if the undo returns the starting number, the operation was done truly. Subtraction is undone by addition: change 100 − 37 = 63 is checked by 63 + 37 = 100. The undo always asks one question: do we arrive back where we started? Arrive — the arithmetic passed; land anywhere else — it failed, and loudly.",
          why: "Because it is the fastest full-strength check in arithmetic: mechanical, quiet, and total against slips in the operation itself. It costs one move (the cheapest of the four roads), asks nothing of the world, and can be run in the head while the till is still open. This is the road the market's best hands run without ever naming it — the baker checks a subtraction with an addition before the customer's hand has left the counter.",
          where: "Every division, every subtraction, every change handed over a counter; every crate count; every split of a bill.",
          connects: "The inverse pair idea (division and multiplication, subtraction and addition — each the other's undo); Road 2 (the second method — the road for when one move of undo is not enough); the verdict (a reverse that lands off the start is a written FAILED, not a shrug).",
          how: "Run it three ways on the festival morning: 144 ÷ 24 = 6 undone by 6 × 24 = 144 — passed, back at the card's number. Rosa's festival pay 3 × 16 = 48 undone by 48 ÷ 3 = 16 stops — passed, back at the route list. The change 100 − 37 = 63 undone by 63 + 37 = 100 — passed, back at the note; three roads back, three passed verdicts, thirty seconds of walking.",
        },
        {
          term: "Road 2 — the second method: different moves, same destination",
          what: "THE SECOND METHOD reaches the answer by a different route through different moves. The change counted up instead of subtracted: from 37 up to 40 is 3, from 40 up to 100 is 60, so the change is 3 + 60 = 63 — arriving where 100 − 37 = 63 arrived, without ever subtracting. The multiplication broken apart: 6 × 24 walked as 6 × 20 = 120 and 6 × 4 = 24, then 120 + 24 = 144. A second method shares the QUESTION with the original but none of the MOVES — which makes it the natural partner of the reverse check.",
          why: "Because the reverse road, for all its speed, reuses the answer's own two numbers — it is strong against slips and blind against wrong inputs. A second method that gathers its inputs differently (the shelf, the tray, the drawer — not the card) can catch what the reverse road cannot. And two different methods that agree give the answer two independent witnesses, which is as strong as checking gets in arithmetic.",
          where: "Change at the counter (count up); crate counts (count by 24s: 24 + 24 + 24 + 24 + 24 + 24 = 144); takings (add the coins, then add the notes, then combine); any number the till, the tray or the drawer can produce a second way.",
          connects: "The count-up road (Module 2's make-tens, reborn as a check); the method table (Chapter 5 — the whole chapter is this road, grown to full size); stacked checks (Lesson 3 — two methods that share one source are one witness, not two).",
          how: "Two methods on the festival buns: FIRST — the rule road: 96 ÷ 12 = 8 trays. SECOND — the counting road: trays leave the rack two at a time, 12 + 12 = 24 buns gone... walk it as trays: 12, 24, 36, 48, 60, 72, 84, 96 — eight trays said by counting, no division anywhere. Two roads, one answer: 8 trays, twice-earned.",
        },
        {
          term: "Road 3 — the sense check: units first, then size",
          what: "THE SENSE CHECK asks whether the answer could possibly be true, before checking whether it exactly is. Units first: crates are not rolls, kilograms are not coins, stops are not pay — an answer wearing the wrong unit is wrong however beautiful its arithmetic. Then size: the change from 100 cannot be 173; five crates cannot carry 144 rolls when each holds 24 and 5 × 24 = 120; a festival morning's takings cannot be less than an ordinary Saturday's. Size questions are fence questions — more than this, less than that — and fences refuse nonsense before arithmetic is consulted.",
          why: "Because wrong answers are rarely subtly wrong — they are usually off by a truck: a wrong unit, a dropped place, a count that beats the physical world's maximum. Sense is the cheapest road of all (it costs one squint) and catches the biggest family of errors, which is why engineers run it first: Dee reads any new number on a dashboard and asks 'could that even be true?' before she asks 'is it exactly right?'",
          where: "Every answer, before every other road: wrong-unit catches at the mouth, fence catches at the shelf, impossible sizes caught before the van leaves.",
          connects: "The fence (Chapter 4 grows this road into estimation — a fence built BEFORE the calculation); the anchor (Road 4 — the fence's favourite posts are known true numbers); the units line on the parts page (Module 1 — units named before work begins; sense checking is the parts page's unit list, enforced).",
          how: "Run sense on the load: 6 crates at 8 kilograms each — could the load be 48 kilograms? Units: kilograms, yes. Size: one crate is 8 and six crates must weigh more than one — 6 × 8 = 48 is bigger than 8 and smaller than the van's whole wall of 300: inside the fence. Sense passed in five seconds; only now is the answer worth an exact road.",
        },
        {
          term: "Road 4 — the anchor check: a known true number nearby",
          what: "THE ANCHOR CHECK reads a known true number near the answer and asks the fence question: which side of it does the answer fall? Anchors are the numbers the world has already vouched for: the card's 144, the ordinary Saturday's 120, Rosa's 3 coins a stop, the van's 300-kilogram wall, the crate's 24. Festival is bigger than ordinary — so the crate count must be MORE than 5, whatever else is true. Anchors bound answers from the outside, without doing any arithmetic at all.",
          why: "Because anchors are the only road that catches the wrong QUESTION. The reverse and second-method roads check the arithmetic OF a question; if the question is stale — yesterday's card, last month's price, the usual five crates — every honest road through it passes and the answer is still wrong. The anchor road reads the world's fresh numbers: the card as rewritten, the wall as painted, the price list as posted. Ben's festival morning is the module's founding specimen: no anchor was consulted, and arithmetic alone could not save it.",
          where: "The card before every order; the wall before every load; the purse before every purchase; yesterday's takings before tonight's count; the posted price before the shelf label.",
          connects: "The freshness question (Chapter 5 — inputs have a shelf life; a method is only as fresh as its numbers); the trap deck (Chapter 3 — the familiar-answer trap is the anchor road left unwalked); Module 3's honest test (the pattern's tested range IS its anchor — beyond the range, rules are guesses).",
          how: "Anchor the festival morning at six o'clock, before any arithmetic: card says 144 (anchor, fresh); ordinary Saturdays say 120 (anchor, old); the order of 5 crates sits BELOW the ordinary anchor while festival sits ABOVE it — the fence screams, no division needed. Order 6 crates by the rule if you like, but the ANCHOR alone already refused 5: this is the road that works when arithmetic is the thing you doubt least.",
        },
      ],
      figure: {
        file: "ps_m5_ch1_fig2_reverse.png",
        caption: "Figure 5.2 — Redo and copy-check versus real roads back: the left panel shows a redo — the same sum 63 + 96 + 72 re-added in the same order, drawing a closed circle that inherits every mistake, stamped CHECKS NOTHING NEW; the middle panel shows the reverse road — 144 ÷ 24 = 6 undone by 6 × 24 = 144, an arrow that genuinely lands back on the card's 144 or fails off it, stamped ABLE TO FAIL = ABLE TO CHECK; the right panel shows the anchor road — the fresh festival card 144 and the stale ordinary card 120 as two posts, with Ben's '5 crates' landing on the stale side while the true need sits past 120, stamped THE ROAD THAT CATCHES THE WRONG QUESTION.",
        reading: [
          "Reading the picture: the closed circle on the left is the shape to fear — a road that returns to its own starting point has no way to arrive anywhere new, and a check that shares everything catches nothing.",
          "Read the middle panel's arrow as the independence rule in one image: the undo genuinely could have landed on 120 or 168 — the fact that it lands on 144 is information, not ceremony.",
          "Read the right panel as the festival morning in miniature: two posts (fresh card, stale card), one wrong answer standing comfortably on the stale side — and the check that catches it needs no arithmetic at all, only the habit of asking which post the answer stands beside.",
        ],
      },
      exercise: {
        title: "Exercise — Choose the road for each mistake",
        task: "Four answers are about to leave the stall, each with a different likely mistake: (a) 48 ÷ 3 = 16 said for Rosa's festival pay, and Ben suspects his division; (b) a change of 63 from 100, and Ben suspects the goods total 37 might be yesterday's price; (c) 8 trays for the buns, and Ben suspects he wrote 'trays' where he needed 'buns'; (d) 6 crates at 8 kilograms called '48 coins', and Ben suspects the unit. For each, name the one road that catches that mistake, run it, and write the verdict.",
        hint: "Suspected arithmetic — the reverse road. Suspected stale input — the anchor road, which reads the fresh source. Suspected unit — the sense road, units first. And for (d), the sense road again — kilograms cannot be paid as coins.",
        solution: [
          "(a) The reverse road: 16 × 3 = 48 — back at the pay rule's honest total, verdict PASSED. Had it landed off — say the slip said fifteen stops, undone as 15 × 3 = 45, nowhere near 48 — the verdict is FAILED and the honest answer 16 replaces it.",
          "(b) The anchor road: read the fresh shelf list. If today's goods ring up 37, the change 100 − 37 = 63 stands; if the shelf list moved to 39, the honest change is 100 − 39 = 61, and yesterday's 63 would overpay by 63 − 61 = 2 coins. The reverse road blesses both answers equally — only the anchor road reads the world.",
          "(c) The sense road, units first: '8 trays' answers 'how many trays hold the buns' — but the question asked for the display, and the display counts BUNS. The buns are 8 × 12 = 96; the unit was wrong, and 8 was a true answer wearing the wrong coat. Verdict: FAILED by unit, fixed by restating — 96 buns, in 8 trays.",
          "(d) The sense road again, and it costs one squint: kilograms measure load, coins measure money — '48 coins' cannot ride in a van. The load is 48 kilograms; the COIN bill for 6 crates at, say, a crate fee is a different question entirely. The unit line on the parts page exists precisely so this verdict gets written before the mouth says the number.",
        ],
      },
    },
  ],

  terminology: [
    ["Check", "A second road to the same answer, walked differently — the answer is a claim until one road back has been walked."],
    ["Claim", "An unverified answer — true, false or fate-unknown; what every answer is called until its road back is walked and its verdict written."],
    ["Redo", "The original work repeated: same numbers, same order, same moves — catches slips of the hand, and nothing else."],
    ["Copy-check", "A check that shares its source, moves or assumptions with the original — a redo wearing a check's coat."],
    ["Independence rule", "A check must be able to fail: whatever it shares with the answer — sources, moves, maker — it cannot catch."],
    ["Verdict", "The written word a check ends in — passed or failed, with the road's arithmetic beside it; never a feeling."],
    ["Road back", "Any independent route to the same answer; the four standard roads are reverse, second method, sense and anchor."],
    ["Reverse check", "Undoing the operation to return to the start: 144 ÷ 24 = 6 checked by 6 × 24 = 144; the fastest full-strength road."],
    ["Second method", "Reaching the answer by different moves — counting up instead of subtracting, counting by 24s instead of dividing."],
    ["Sense check", "Units first, then size: could this even be true? Wrong units and impossible sizes are refused before exact arithmetic is consulted."],
    ["Fence", "A size boundary an answer must fall inside: 5 crates cannot carry 144 rolls when 5 × 24 = 120; fences refuse nonsense cheaply."],
    ["Anchor", "A known true number nearby — the fresh card, the wall, the posted price — read to ask which side of it the answer falls."],
    ["Freshness", "Whether an input was read from the world recently — the festival card is fresh, last month's price list is stale, and stale inputs pass every honest road."],
    ["Check page", "The problem book's third page: claim, road, verdict — where answers go to be watched before they touch the world."],
    ["Check line", "The check page's one-line form: claim, road and verdict in a single line under any answer — the habit for ordinary mornings."],
    ["Stacked checks", "Two checks that share a weakness — two roads both starting from the same stale card bless each other and the mistake."],
    ["Finding out in production", "Dee's name for checking after the world answers back — the van already loaded, the customer already short; the festival morning, in other words."],
  ],

};
