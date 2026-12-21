// Course 5 (ps) — Module 4 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the wall, the trap, the check, the verdict — moving from naming to gridding to refusing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what a wall is and what a tie is, and give one of each from the van morning.", hint: "A wall refuses (the van's 300, whatever the load reads); a tie moves with its source (the load moves with the crates, priced 8 kilograms per crate)." },
      { q: "B2. State the law of multiple constraints, and say what Ben's 38-kilogram festival candidate (yes at the cart, yes at the purse, no at the layout) proves about it.", hint: "Every wall, at once — a solution to most of the walls is a solution to none of them. Two yeses and one unread wall is a NO." },
      { q: "B3. Name the three verdicts a wall can give, and match them: 40 against 40; 192 against 200; 43 against 40.", hint: "EXACT (40/40, recounted, zero slack); ROOM (192/200, 8 coins spare); REFUSED (43/40, 3 over — the arithmetic attached)." },
    ],
    intermediate: [
      { q: "I1. The wall list for a morning run reads: time at most 60 minutes, distance 5 kilometres, water bottle must come (1 bottle, 1 kilogram to carry). Candidate: run 5 kilometres at a 7-minute pace. Run the all-walls check with the craft order.", hint: "Walls first: time 60, distance 5, bottle 1 kilogram carried. Candidate: 5 kilometres at 7 minutes per kilometre reads 5 × 7 = 35 minutes: TIME room (25 spare), DISTANCE exact — recounted: 5 against 5, and the bottle rides in the hand: whole, yes. Every wall, one sitting." },
      { q: "I2. Explain the one-wall trap to a friend using a real plan of yours, and then say which discipline disarms it — and why that discipline works even under hurry.", hint: "The trap: the loud wall gets read because it glows; the quiet wall collects. The cure: the wall list written first and the all-walls grid — a grid skips cells VISIBLY, so hurry can only leave empty squares that glare, not unread walls that hide." },
      { q: "I3. The exact-fit load reads 33 crates, 6 trays, 4 packs at 300 kilograms against the 300-kilogram van. Give the exact verdict its full ceremony: the celebration, the recount, and the zero-slack warning — priced on three specific additions.", hint: "Celebrate: 33 × 8 + 6 × 4 + 4 × 3 = 264 + 24 + 12 = 300, the wall touched exactly. Re-count: sources 33, 6, 4; prices 8, 4, 3; 300 again. Warn: an extra crate reads 304, an extra tray 304, an extra pack 303 — every addition a refusal." },
    ],
    challenging: [
      { q: "C1. Dee's service must answer within 500 milliseconds at peak, on a budget of 400 dollars a month, and the audit needs 30 days of logs kept. Three candidate designs: X — 490 ms, 420 dollars, 15 days of logs; Y — 480 ms, 390 dollars, 45 days of logs; Z — 510 ms, 350 dollars, 60 days of logs. Run the all-walls grid, and say what the grid shows that each vendor's pitch hid.", hint: "X: latency room (10), budget REFUSED (420 against 400, 20 over) — dead. Y: latency room, budget room (10), logs room (45 against 30): admitted. Z: latency REFUSED (510 against 500): dead. Each pitch led with its winning wall — the grid reads all three.", hint2: "" },
      { q: "C2. The famous 300 was exact against yesterday's wall list. The committee adds a purse of 250 coins and the load's goods price at 1008 coins. Say what this proves about famous solutions and wall lists, and run the honest resize to a 5-crate, 1-tray, 1-pack morning.", hint: "A solution is a solution to the wall list it was CHECKED against; new walls re-open every old verdict — fame does not vote. The resize: 120 rolls at 1 = 120 coins, 12 buns at 2 = 24 coins, 6 bottles at 3 = 18 coins: 120 + 24 + 18 = 162 against 250: ROOM — and 5 × 8 + 4 + 3 = 47 kilograms against 300: ROOM everywhere, a smaller honest morning.", hint2: "" },
      { q: "C3. A friend says: 'Your wall discipline is pessimism — real plans bend.' Answer with the chapter's own distinction: what bends, what refuses, and what a page is FOR — then say what the honest response is when the walls refuse every candidate, using the picnic basket from the chapter's exercise.", hint: "Ties bend (sources grow, routes change), walls refuse (the basket's 8, the paper's 90 minutes) — and the page's job is to tell them apart honestly. When every candidate is refused, the answer is not a bent wall but a named world-change: a second basket, a lighter plan — the wall list says exactly which change the problem needs.", hint2: "" },
    ],
  },

  revision: [
    "A constraint is a wall: a number with a unit, and walls answer — they never move.",
    "A tie moves with its source, priced; a wall refuses whatever arrives: the map's deepest distinction.",
    "The law: a solution satisfies EVERY wall AT ONCE — a solution to most of the walls is a solution to none of them.",
    "The wall list comes first: every wall numbered, with number and unit, before any candidate is hunted — candidates shape lists if lists come second.",
    "The one-wall trap: the loud wall gets read, the quiet wall collects — loudness is memory, not a map.",
    "The all-walls check: every candidate against every wall, in one sitting, every time — a grid that cannot forget.",
    "The craft order: walls first, candidates second, checks third — the sequence that corruption-proofs the hunt.",
    "Wholeness is a wall: crates of 24, trays of 12, packs of 6, never split — 90 ÷ 24 = 3.75 is true arithmetic and an impossible order.",
    "Verdicts are named: ROOM with its margin, EXACT with its recount, REFUSED with its arithmetic — 'it fits' is a shrug wearing a stamp.",
    "Slack is ledgered: each ROOM's margin spendable once; the exact wall's zero watched like the door it is — and when walls refuse everything, a SOURCE grows, never a wall bends; the wall rail — the flow page's fifth element — fences the whole morning.",
  ],

  engineering: [
    "Dee's service objectives are wall lists, one for one: latency under 500 milliseconds, budget under 400 dollars, logs kept 30 days, security scan passed — and the on-call design review reads candidates against the whole rail or not at all. The one-wall trap has her whole team's respect because they have all sprung it: the design that nails latency and doubles the budget, the alert that fires fast and pages on noise, the backup that fits the schedule and keeps seven days of logs instead of thirty — loud walls get read, quiet walls collect, and the grid is the only memory that does not drift.",
    "Production systems live inside layered walls, and the famous outages are famous for the wall nobody listed. Dee's incident reviews always end at the wall list, not the person: 'the deployment passed the tests (loud wall), fit the maintenance window (loud wall) — and wrote to a table nobody's quota list carried (quiet wall, pencil, on a wiki page from three teams ago).' The fix that ships is never 'be more careful'; it is the wall moved into the rail, so the next deploy cannot miss it by accident.",
    "The exact fit has a production name: zero headroom, and it is treated with the chapter's exact ceremony. A database at 90 per cent quota is ROOM with a watched margin; a database at 100 per cent is EXACT — celebrated, re-counted, and scheduled for relief the same week, because every addition past exact is a refusal, and refusals in production do not wait politely at the door: they take the write path down with them. Capacity planning is margin ledgering at scale — slack named, priced, and watched, never discovered.",
    "Validation is the all-walls check, automated. Every request to Dee's services passes the same rail — authenticated (yes/no), rate under limit (number), payload under size (number), schema valid (wholeness: fields whole, types whole) — and the check runs in one place, one sitting, every time, which is why it cannot forget a row the way a hurried human can. The craft order even survives the machine: schemas (walls) are written before handlers (candidates), and the test suite (checks) runs every candidate against every wall on every commit.",
    "And when the walls refuse everything, engineering's honest answer is the chapter's: grow a source or change the world — shard the database (a second basket), cut the feature (a lighter plan), renegotiate the deadline (a longer evening) — but never quietly bend a wall in the plan that the world will not bend at runtime. The wall list's last gift is the same in both markets: it names exactly which change the problem needs, in ink, before the morning discovers it at the worst possible price.",
  ],

  answers: [
    { ref: "B1", answer: [
      "A wall refuses — a number with a unit that answers and never moves. A tie moves with its source, at a price. The van morning: the 300-kilogram limit is a WALL (load 304 and the wall still says 300 — refused); the load's tie to the crates is a TIE (change the crate count and the load moves, priced 8 kilograms per crate). Walls answer, ties move — and every limit in the world is exactly one of the two.",
    ] },
    { ref: "B2", answer: [
      "The law: a solution satisfies EVERY wall AT ONCE — most walls is no walls. Ben's candidate proves it by dying: 38 kilograms against the cart's 40 (yes), 156 coins against the purse's 200 (yes), and a 3-crate layout that splits the 4-row table (no) — two yeses and one unread wall, and the candidate was never a solution at all. Walls do not average; outside one wall is outside, full stop.",
    ] },
    { ref: "B3", answer: [
      "The three verdicts: ROOM — inside with space, the margin named (192 against 200: 8 coins to spare); EXACT — inside with nothing to spare, re-counted before trusted (40 against 40: sources, prices, arithmetic, again); REFUSED — outside, with the arithmetic attached (43 against 40: 3 over, and the candidate is dead at that wall). Every wall reading is exactly one of the three, and 'it fits' is none of them — it is a shrug wearing a stamp.",
    ] },
    { ref: "I1", answer: [
      "The craft order, run whole: WALLS FIRST — time at most 60 minutes, distance exactly 5 kilometres (a wall can be an exact demand, not only a ceiling), bottle carried whole, 1 kilogram. CANDIDATE — 5 kilometres at a 7-minute pace. CHECKS, one sitting: TIME — 5 × 7 = 35 against 60: ROOM, 25 minutes spare; DISTANCE — 5 against 5: EXACT, recounted (the route measured twice, 5 both times); BOTTLE — 1 kilogram, carried in the hand: yes, whole. Three walls, three named verdicts, one admitted run — and the 25 spare minutes are ledgered, spendable once.",
    ] },
    { ref: "I2", answer: [
      "The trap, told with a real plan: my study plan read 'two evenings, one hour each' — and the loud time wall was checked by looking at the calendar, while the quiet wall (the practice paper is a 90-minute whole) waited in the paper's own instructions until Thursday discovered it. The cure: the wall list written first and the all-walls grid — and it works under hurry precisely because the grid is a PLACE: hurry can only skip cells that visibly sit empty, and empty cells glare; an unread wall in the head hides perfectly, which is why the trap lives in heads and not on paper.",
    ] },
    { ref: "I3", answer: [
      "The ceremony, in full: CELEBRATE — 33 × 8 + 6 × 4 + 4 × 3 = 264 + 24 + 12 = 300 against the van's 300: the wall touched exactly, nothing refused, nothing spared. RE-COUNT — sources: 33 crates, 6 trays, 4 packs, read against the order slip; prices: 8, 4, 3, read against the deck; arithmetic: 264 + 24 + 12 = 300, recomputed — 300 stands. WARN — zero slack, and every addition is a refusal: an extra crate reads 300 + 8 = 308; an extra tray reads 300 + 4 = 304; an extra pack reads 300 + 3 = 303 — and the page says so in ink, before the committee suggests any of them.",
    ] },
    { ref: "C1", answer: [
      "The grid, three walls by three candidates: X — latency 490 against 500: ROOM (10 ms); budget 420 against 400: REFUSED (20 over); logs 15 against 30: REFUSED — dead at two walls its pitch never mentioned. Y — 480 against 500: ROOM (20 ms); 390 against 400: ROOM (10 dollars); 45 against 30: ROOM (15 days): ADMITTED, all three margins ledgered. Z — 510 against 500: REFUSED (10 ms over); 350: ROOM; 60: ROOM — dead at the wall its own marketing called 'the fastest option available'. What the pitches hid: each led with its winning wall — Z's speed, X's features, Y's nothing — and the grid reads all three walls at once, which is why vendors hate grids and engineers keep them.",
    ] },
    { ref: "C2", answer: [
      "What it proves: a solution is a solution to the wall list it was CHECKED against — fame is not a verdict, and new walls re-open every old one. The famous 300 was exact against weight; add a 250-coin purse and the same goods price at 792 + 144 + 72 = 1008 coins: REFUSED by 758, and no amount of yesterday's glory changes the reading. The honest resize: 5 crates, 1 tray, 1 pack — 120 rolls at 1 coin, 12 buns at 2 coins (24), 6 bottles at 3 coins (18): 120 + 24 + 18 = 162 against 250: ROOM, 88 coins; and 5 × 8 + 4 + 3 = 47 kilograms against 300: ROOM everywhere — a smaller morning, honestly admitted, with every margin named and nothing famous.",
    ] },
    { ref: "C3", answer: [
      "The answer to the friend: pages are not pessimism — they are honesty about which things bend. TIES bend (sources grow: buy more crates; routes change: ride the bakery road); WALLS refuse (the basket carries 8 kilograms whatever the sandwich wants, the paper needs 90 minutes whatever the evening offers). A plan that treats a wall as bendable is not optimistic — it is wrong twice: wrong about the world, and wrong about where the effort belongs. And when the walls refuse every candidate — as the picnic's did (the people wall demanded 10 kilograms of goods, the basket carries 8) — the honest response is the chapter's close: name the world-change the problem needs — a second basket, a lighter drinks plan, a longer evening — a SOURCE grows, never a wall bends; and the wall list's final gift is saying exactly WHICH change, in ink, before the morning discovers it at the worst possible price.",
    ] },
  ],

};
