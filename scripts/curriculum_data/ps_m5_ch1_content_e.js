// Course 5 (ps) — Module 5 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the check, the roads, the page — moving from naming to choosing to auditing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what a check is, and the independence rule it must obey. Then test the pair '24 × 5 = 120 checked by recounting 24, 48, 72, 96, 120' — what does the second road share, and what could it never catch?", hint: "A check is a second road to the same answer, walked differently. The recount shares no numbers-as-method — it can catch a slip or even a wrong rule, but ask what it shares with the FIRST road's source." },
      { q: "B2. Rosa's festival pay is 3 × 16 = 48 coins. Undo it on the reverse road, and say in one sentence what the undo proves and what it does not.", hint: "48 ÷ 3 = 16 stops back at the route list's number — the multiplication is proven. But the undo reuses 48 and 3: what does that mean if the route list itself says 15?" },
      { q: "B3. Ben's change line reads: goods 37, note 100, change 63. Walk the count-up road and the reverse road, and say what each shares with the subtraction it checks.", hint: "Count up: 37 → 40 is 3, 40 → 100 is 60, so 3 + 60 = 63 — no subtraction anywhere. Reverse: 63 + 37 = 100 — back at the note." },
    ],
    intermediate: [
      { q: "I1. The takings line says 63 + 96 + 72 = 231 and the drawer says 231 coins. Ben calls it double-checked. Name the pair's structure, what it can never catch, and add the one road that completes the audit.", hint: "The drawer is the world's copy — a genuinely independent source. But ask where BOTH the sum and the drawer came from: what wrote the takings line, and could the same misreading feed both?" },
      { q: "I2. The load line says 6 crates ride at 6 × 8 = 48 kilograms, inside the 300-kilogram wall. Run all four roads on the 48, and write the verdict line for each road — including one road that reads the wall itself.", hint: "Reverse: 48 ÷ 8 = 6 crates back. Second method: 8, 16, 24, 32, 40, 48 counted by crates. Sense: kilograms, and 48 sits between one crate (8) and the wall (300). Anchor: the wall post — is 48 below 300, and by how much?" },
      { q: "I3. A friend says: 'I checked my change twice — I re-counted the coins in my hand both times.' Name the mistake in the checking, name the trap from the lesson, and rebuild the check so it could actually fail.", hint: "Counting the same coins twice is a redo in place — the same hand, the same pile, the same likely slip. What would a different road look like at a market counter, with no extra tools?" },
    ],
    challenging: [
      { q: "C1. Dee says: 'At work we have a rule — no engineer approves their own change.' Explain the rule using the independence rule and the copy-check, then say what the rule costs, and what it buys.", hint: "A self-review shares the author's blind spots, assumptions and tiredness — the strongest stacked check there is. Cost: another engineer's time, a day of delay. What it buys: catching exactly the mistakes the author cannot see — which is the only kind left after the author's own careful pass." , hint2: "" },
      { q: "C2. The festival bill is 408 coins against a purse wall of 200 for one payment. Ben's fix: pay 200 first, then 408 − 200 = 208 on the second trip. Check the fix with the reverse road and the fence road, then write the verdict line — and say what the wall would say about a 'pay it all at once, the supplier trusts us' plan.", hint: "Reverse: 200 + 208 = 408, the bill restored — passed. Fence: each trip's payment must sit at or below 200, and 200 = 200 and 208 > 200 — check the second trip's wall honestly. What did Module 4's gate discipline say about trusting walls to bend?", hint2: "" },
      { q: "C3. Amara says: 'An answer with no road beside it is a rumour, however good the arithmetic inside it was.' Explain both halves — why the arithmetic can be good and the answer still a rumour, and what changes when the road is written — using the festival near-miss as the specimen.", hint: "Ben's arithmetic was flawless and his input was stale — good roads, wrong map. What does writing the road beside the claim change about where the mistake gets caught: at six o'clock in pencil, or at quarter past eight in the world?", hint2: "" },
    ],
  },

  revision: [
    "A check is a second road to the same answer, walked differently — a claim one road reaches is a claim; a claim two agreeing roads reach is a checked claim.",
    "A redo is not a check: same numbers, same order, same moves — it catches slips of the hand and inherits everything else.",
    "The independence rule: a check must be able to fail — whatever it shares with the answer, it cannot catch.",
    "The reverse check undoes the operation: 144 ÷ 24 = 6 by 6 × 24 = 144; 100 − 37 = 63 by 63 + 37 = 100 — back at the start, or loudly off it.",
    "The second method changes the moves: count up instead of subtract, count by 24s instead of dividing, add bottom to top.",
    "The sense check reads units first and fences second — kilograms are not coins, and 5 crates cannot carry 144 rolls when 5 × 24 = 120.",
    "The anchor check reads a known true number nearby — the fresh card, the wall, the posted price — and asks which side of it the answer stands.",
    "The verdict is a written word — passed or failed, with the road's arithmetic beside it; an unwritten verdict decays into a feeling.",
    "The inspector's four questions, in order: is the question right, is the arithmetic right, is the size right, would I sign it?",
    "The check page — claim, road, verdict — is the problem book's third page beside the parts page and the flow page, and no answer is finished until a road back has been walked.",
  ],

  engineering: [
    "Code review is the check page in engineer's clothes. A second engineer walks a different road through the change — reading it cold, without the author's memory of intent — and the rule Dee's team posts on the wall is the independence rule verbatim: no engineer approves their own change. The reason is the copy-check: a self-review shares the author's blind spots, assumptions and tiredness, so it is the strongest stacked check there is and the weakest real one.",
    "Continuous integration is the reverse road, automated. The tests store the expected outputs, derived once by hand from the requirements, and every code change re-derives them by its own route: agreement means passed, disagreement fails loudly before anything ships. A green test run is a verdict word — written by a machine that cannot feel rightness, which is precisely its value.",
    "The anchor road is what dashboards and canary metrics are: known-good baselines posted beside every new number, so that an answer landing on the wrong side of its post is refused before anyone computes anything. Dee reads any new metric with the sense and anchor questions first — could that even be true, and is it on the right side of yesterday? — and only then reaches for the exact roads.",
    "Postmortems begin where failed verdicts go: every incident write-up on Dee's team is a check page entry enlarged — the claim that was wrong, the road that was NOT walked, the verdict the world wrote instead, and the fix that makes the same failure loud next time. The discipline of writing verdicts in good weeks is what makes the bad weeks legible: the page is already open, the spine already drawn.",
    "And the signature rule is the last line of every review: approved, with a name on it. Engineers sign verdicts the way Amara signs the bank slip — the name is the receipt that a road was actually walked by an actual person, and the whole industry's trust in 'LGTM' is exactly the market's trust in a counter-signature: small, boring, and the difference between a claim and a checked claim.",
  ],

  answers: [
    { ref: "B1", answer: [
      "A check is a second road to the same answer, walked differently, obeying the independence rule: it must be able to fail — it must not share the original's sources, moves or assumptions. The pair: the recount by 24s (24, 48, 72, 96, 120) shares only the world's crate size with the multiplication — it is genuinely independent as a method, able to catch a slip or a mis-remembered rule. What it can never catch: a wrong INPUT — if only 4 crates were actually loaded, the honest recount of five crates' worth still says 120. Both roads read the count of crates from the same source: stacked at the source, and the anchor road (count the crates in the van) is what completes the cover.",
    ] },
    { ref: "B2", answer: [
      "The reverse road: 48 ÷ 3 = 16 stops — back at the route list's number, and the multiplication is proven: 3 × 16 truly is 48. What it does not prove: the route list itself. The undo reuses the pay rule (3) and the total (48); if the route only ran 15 stops, then the honest pay is 3 × 15 = 45, and the reverse road blesses the wrong 48 forever — a wrong question, checked rightly, still returns TRUE. The undo proves the arithmetic and nothing but the arithmetic.",
    ] },
    { ref: "B3", answer: [
      "The count-up road: 37 → 40 is 3, 40 → 100 is 60, so the change is 3 + 60 = 63 — arrived without subtracting anywhere, so a slip in subtraction cannot survive it. The reverse road: 63 + 37 = 100 — back at the note itself. What each shares: the count-up shares the two end numbers (37, 100) but no operation with the subtraction; the reverse shares the numbers but reverses the move. Together they cover slips and method; only an anchor road on the goods total (is 37 today's real price?) would cover the input — the three roads' blind spots interlock into full cover.",
    ] },
    { ref: "I1", answer: [
      "The pair's structure: the drawer is the world's copy — an independent SOURCE, which makes it a genuinely strong road, stronger than any arithmetic on the line. But the takings line and the drawer's count both come from the same morning's reading: the goods sold, priced, and totalled by the same head at the same till. If a shelf label was misprinted all morning — buns posted at 2 coins but labelled 3 — then 48 buns bring 48 × 3 = 144 coins instead of the honest 48 × 2 = 96, and the drawer's pile agrees with the sum perfectly: both roads bless the mispriced takings, because both are downstream of the label. The completing road is the anchor: read the posted price list, and the mislabel catches at the shelf, where it was born.",
    ] },
    { ref: "I2", answer: [
      "Road 1, reverse: 48 ÷ 8 = 6 crates — back at the load count: PASSED. Road 2, second method: count by crates, 8, 16, 24, 32, 40, 48 — six crates said by adding: PASSED. Road 3, sense: the unit is kilograms, and 48 sits between one crate's 8 and the wall's 300, closer to the bottom: inside every fence: PASSED. Road 4, anchor — the wall post: 48 < 300, and the room left is 300 − 48 = 252 kilograms: PASSED, with the room written beside it. Four verdicts, four lines — and the load leaves with a receipt for each road.",
    ] },
    { ref: "I3", answer: [
      "The mistake: counting the same coins in the same hand twice is a redo in place — the same eyes, the same pile, the same rhythm, so any slip (a coin stuck to another, a coin already counted) repeats both times. The trap name from the lesson: a copy-check — comfort in duplicate, stamped CHECKS NOTHING NEW. A check that could fail: count the change INTO the customer's hand a different way — coins into the tray first, then to the hand; or walk the count-up road: 37 → 40 is 3, 40 → 100 is 60, and hand 3 coins then 60 coins. Different moves, same destination: the truth gets two independent witnesses and the slip gets no place to hide.",
    ] },
    { ref: "C1", answer: [
      "The rule, explained: a self-review shares the author's blind spots — the same assumptions that produced the mistake produced the review that misses it; the author's tired eyes proofread their own handwriting, which is the closed circle of Figure 5.2 in human form. It costs: another engineer's attention — the scarcest resource a team has — and often a day of waiting, which is the honest trade of checking (Module 4's trade, reborn: extra steps bought because they pay). It buys: the only mistakes left after the author's own careful pass are the ones invisible to the author — wrong assumptions, misread requirements, blind spots — and a second walker is the only road that parts from the original early enough to catch them. The rule is not an insult to the author; it is arithmetic about where mistakes live.",
    ] },
    { ref: "C2", answer: [
      "The fix checked: reverse — 200 + 208 = 408, the bill restored whole: the split loses nothing. Fence — each trip must sit at or below the 200-coin wall: the first trip is 200 = 200, exactly on the wall (the wall is a maximum, so ON it is allowed); the second trip is 208 > 200, OVER the wall — the fence FAILS the second trip, and the honest fix is a three-way split: 200 + 200 + 8 = 408, every trip inside the wall with room to spare. The verdict line: 'CLAIM — bill 408 in wall-safe payments; ROAD — 200 + 200 + 8 = 408, each trip at or under 200; VERDICT — PASSED, and the two-trip version FAILED on the second trip.' The 'trust us' plan is Module 4's gate discipline refused: walls do not bend for friendship — the whole point of painting a wall is that it holds even when you are in a hurry, and a wall that bends is a wish, not a wall.",
    ] },
    { ref: "C3", answer: [
      "The first half — good arithmetic, still a rumour: Ben's division, multiplication and totals were flawless; the wrongness lived in the INPUT (a stale card in a memory), which no arithmetic road can see. The arithmetic is the engine of the answer, and the question is its map — a perfect engine on a stale map arrives promptly at the wrong shelf. The second half — what writing the road changes: a written road beside the claim makes the answer's evidence VISIBLE and checkable by anyone, including the writer's future tired self: the check line 'card read fresh at six — 144' turns the invisible input into a visible step, and the anchor question catches the stale memory before the van is loaded. A rumour is an answer whose evidence lives in nobody's hands; a written road is an answer whose evidence lives on a page — catchable at six o'clock in pencil instead of at quarter past eight in the world.",
    ] },
  ],

};
