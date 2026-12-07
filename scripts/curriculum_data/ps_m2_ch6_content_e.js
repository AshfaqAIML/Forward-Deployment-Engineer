// Course 5 (ps) — Module 2 Chapter 6 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — rounding, fencing, assumptions, padding — moving from fifteen-second estimates to professional promises. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Round each to its friendly number and estimate the total aloud: 96 + 42 + 31 (call it what it is — a rough join).", hint: "96 → 100, 42 → 40, 31 → 30: the friendly join is about 170. The exact is for the column, not the planning question." },
      { q: "B2. Say the order of magnitude first, then fence: (a) a till that should read about 300 reads 30 — what happened? (b) The van's 300 ÷ 8 — fence the answer with two multiplications before dividing.", hint: "(a) One magnitude down — the classic missing zero. (b) 8 × 40 = 320 (over), 8 × 35 = 280 (under): the answer lives in the high thirties." },
      { q: "B3. Run estimate-first on this: 'Five crates of rolls at 24 each — roughly how many rolls is that for the morning?' Then compute the exact and give the gap report with its verdict.", hint: "Friendly: 5 × 24 is close to 5 × 25 = 'about 125' (24 → 25); exact 120; gap 5 in 120 — about 4 in 100, close." },
    ],
    intermediate: [
      { q: "I1. Rosa's Sunday round is walked, not ridden: 6 km an hour. Estimate the riding-walking time for the 7.3 km round, name the assumption, and fence the answer before the exact. Then give the two-stage answer against the exact 73 minutes.", hint: "7.3 → about 7; at 6 km/h a kilometre costs 10 minutes: about 70. Fence: '60 to 80 — a bit over an hour.' Exact 73: gap 3 in 73, about 4 in 100, close." },
      { q: "I2. Choose the safe direction and say why, one sentence each: (a) the estimate of Saturday's takings, for a supplier who must be paid 280; (b) the estimate of the closing chain's length, for a bus at 19:45; (c) the estimate of the van load, against the 300-kilogram rule.", hint: "The direction is chosen by what breaks when reality differs: a short takings figure starves a promise; a short chain misses a bus; a light load breaks a rule." },
      { q: "I3. The 15:00 till holds 176 coins and the bank needs 300 by 19:00. (a) Estimate the needed rate in your head (friendly numbers only). (b) Compute the exact rate. (c) Run the gap report — and say what the friendly rounding of 124 cost.", hint: "124 is about 125; 125 ÷ 4 is about 30 — but wait, honest friendliness: 120 ÷ 4 = 30 or 125 ÷ 4 = 'a bit over 31': the exact 31, the gap, and which friendly number you chose all belong in the report." },
    ],
    challenging: [
      { q: "C1. Saturday's full load: 120 rolls, 48 buns, 36 bottles at prices 1, 2, 3 — the big day. (a) Estimate the takings in fifteen seconds, fence first. (b) Compute the exact. (c) Gap report with verdict. (d) A friend estimates 'about 250' — what does their gap report say, and which friendly rounding of theirs do you suspect?", hint: "(a) 120 stays friendly, 48 → 50, 36 → 40: 120 + 100 + 120 = about 340. (b) Exact: 120 + 96 + 108 = 324. (c) Gap 16 in 324, about 5 in 100, close. (d) A 250 estimate is 74 under — that is not loose, that is a different day or a missed line: suspect the juice was omitted (108 of the answer).", },
      { q: "C2. Dee quotes a customer: 'The dashboard will take about three weeks — two engineers, full days, testing included.' Name four assumptions the estimate rides on, say which one moves the answer most, and re-quote the estimate safely if that assumption fails.", hint: "Assumptions include: scope unchanged (the feature list frozen) · the data source cooperates (access granted on day one) · testing means the agreed amount, not the discovered amount · both engineers stay (no vacation). Scope creep usually moves the answer most; re-quote padded toward the customer's safety.", },
      { q: "C3. Write your own estimation charter — five lines you will follow for one month: fence first, name the assumption, round toward the danger, report every gap, promise only the padded rough. Then run it on ONE real number tonight and report how it felt to say the rough answer before knowing the exact.", hint: "The charter is the tool's label in your own words; the honest report at the end is the interesting part — most people feel the temptation to wait for the exact, and naming that temptation is the habit being born.", },
    ],
  },

  revision: [
    "Estimation is answering roughly, on purpose, FIRST — a tool with its own jobs, not a failed exact answer.",
    "Round each number to its friendly neighbour — the nearest ten for counts, halves and wholes for awkward ones — then compute the easy way.",
    "The order of magnitude is the free check: about 300, not about 30 or 3,000 — the leading digit catches the catastrophe.",
    "Estimate-first: the rough answer is said aloud and written down BEFORE the exact runs — a net rigged before the walk.",
    "The gap report states estimate, exact, and the gap as a share: 10 in 300 is about 3 in every 100 — with a verdict: close, loose, or caught.",
    "Every estimate rides on a named assumption, and the rate is the load-bearing one: 7 km is about 35 minutes at 12 km an hour and about 70 at 6.",
    "When the rough is all there is, round toward the danger: over on spending, loads and times; under on takings — reality the pleasant surprise.",
    "The fence: two easy multiplications instead of one hard division — 8 × 40 = 320 over, 8 × 35 = 280 under, the answer lives in the high thirties.",
    "The two-stage answer is the professional pair: 'about 310 — exactly 300, the gap 10, about 3 in 100, close.'",
    "Promise only the padded rough: 'back by eleven, usual pace, bakery permitting' — the exact arrival is the pleasant surprise the promise bought.",
  ],

  engineering: [
    "Dee's rule for every system she has ever shipped: no number leaves the desk without a fence around it. 'The migration will take about six hours — the dump is roughly 40 GB at about 8 GB an hour, plus overhead' — and the exact 5 hours 40 minutes lands inside, checked, because the rough was built from named rates before the job started. Engineers who estimate after the fact write captions; engineers who estimate first write checks. The fifteen-second habit from Amara's bank call is the same muscle that catches a 3,000-minute job promised as 300 — one order of magnitude, free, forever.",
    "Named assumptions are the whole craft of capacity estimates. 'The service handles about 1,600 requests a second at peak' rides on the assumption that the peak STAYS a peak — the marketing campaign, the flash sale, the holiday. Dee's capacity reviews spend most of their hour on the assumptions, not the arithmetic, because the arithmetic is easy and the assumptions are where outages are born. 'At what peak?' is this chapter's 'at what pace?', asked at industrial scale — and the engineer who cannot name their estimate's engine is quoting a rumour with decimals.",
    "Safe-direction rounding is every deadline that survived contact with reality. Padding is not dishonesty; it is where the unknown lives, given a number: the two-week estimate that is really 'about ten days if nothing goes wrong' is quoted as two weeks BECAUSE things go wrong, and the ratio is a professional's calibration. Dee's team calls it the 'planning poker' spread, and its honest name is the safe direction: over on time, under on promises, and the gap report run at the end of every project so the padding ratio stays honest too.",
    "The gap report is the retrospective's spine. 'We estimated about three weeks; it took four' is a 33-in-100 gap — loose — and the retrospective's job is to find WHICH friendly number lied: the scope assumption (it moved, twice), the testing assumption ('testing included' assumed the agreed amount, not the discovered amount), or the estimate's own optimism. Teams that skip the gap report repeat their looseness forever; teams that run it calibrate, and their 'about three weeks' slowly becomes the most reliable number in the company. That is all a good estimator is: a person who reports their gaps.",
    "And the padded promise is the customer relationship, in one clause. 'Data migration completes by Sunday 06:00, rollback window held' is a two-stage answer wearing an on-call pager: the padded rough, the named assumption (the frozen scope, the cooperating source system), and the exact as the pleasant surprise when it lands at 04:40. The engineer who promises exacts breaks promises hourly and trusts no one; the engineer who promises padded roughs, named, keeps a thousand of them and is trusted with the big ones. Dee's version closes the module's arc: 'Precision is for the ledger; honesty about the rough is for people.'",
  ],

  answers: [
    { ref: "B1", answer: [
      "The friendly join: 96 → 100, 42 → 40, 31 → 30 — about 170, said aloud in seconds. The exact (169, if you are curious — and note how the friendly numbers almost cancelled their errors: +4, −2, −1) is the column's job; the planning question only ever needed the 170. Rounding errors that cancel are the friendly numbers' quiet kindness — and the gap report is how you learn which ones do not.",
    ] },
    { ref: "B2", answer: [
      "(a) The till is one magnitude down — the tens instead of the hundreds: the classic missing zero, caught for free by the magnitude check that 'about 300' had already installed. (b) The fence: 8 × 40 = 320 (over the rule), 8 × 35 = 280 (under) — the answer lives between 35 and 40, in the high thirties; the exact 37.5 lands inside, and the whole-units rule cuts to 37. Fence, exact, constraint — the answer arrived checked, and the division was never run in anyone's head.",
    ] },
    { ref: "B3", answer: [
      "Estimate-first: 24 is about 25, so five crates are about 5 × 25 = 125 rolls — 'about 125 for the morning.' Exact: 5 × 24 = 120. Gap report: 5 over, 5 in 120, about 4 in 100 — CLOSE, the net held. And the calibration note: rounding 24 UP to 25 always leans high by 1-in-24 — a friendly number with a known lean, worth remembering the way Ben remembers his coin-rounding's 3-in-100.",
    ] },
    { ref: "I1", answer: [
      "The estimate, assumption named: 7.3 km is about 7; AT 6 KM AN HOUR a kilometre costs 10 minutes, so about 70 minutes — 'about 70, walking, no stops.' The fence: '60 to 80 — a bit over an hour.' The exact: 7.3 ÷ 6 × 60 = 73 minutes — inside the fence. Two-stage answer: 'about 70 — exactly 73, the gap 3 in 73, about 4 in 100, close.' The pace assumption doubled the answer compared to the riding round, which is the whole chapter inside one Sunday.",
    ] },
    { ref: "I2", answer: [
      "(a) Takings for a 280-coin supplier promise — UNDER: 'about 280, maybe a little more' when 300 might come. The promise is kept with room; over-promising bounces and loses the supplier. (b) The closing chain for a 19:45 bus — OVER: 'about 40 minutes' when 32 is likely. The bus is caught by the padded estimate and missed by the optimistic one. (c) The load against 300 kg — OVER: 'call it 250' for a 244-plan. The rule survives surprises; the optimistic load breaks at the scale. Three directions, three dangers, all chosen on purpose.",
    ] },
    { ref: "I3", answer: [
      "(a) The friendly rate: needed 124 → about 125; 125 ÷ 4 ≈ 'a bit over 30' — or the friendlier cut: 120 ÷ 4 = 30, so 'about 30, maybe a touch more.' (b) Exact: 124 ÷ 4 = 31 coins an hour. (c) Gap report: rough 30, exact 31, gap 1 in 31, about 3 in 100 — close. What the friendliness cost: the choice to cut 124 to 120 (not 125) under-said the rate by exactly 1 — a rounding that leans LOW on a needed rate, the unsafe direction for a promise: had the plan run at 30, the bank would have come up 4 coins short by 19:00. Even a 'close' gap has a direction, and promises care about the direction more than the size.",
    ] },
    { ref: "C1", answer: [
      "(a) The fifteen-second fence: 120 stays (already friendly), 48 → 50, 36 → 40; coins: 120 × 1 + 50 × 2 + 40 × 3 = 120 + 100 + 120 = about 340. (b) Exact: 120 + 96 + 108 = 324. (c) Gap: 16 in 324, about 5 in 100 — close, with both roundings (48 → 50, 36 → 40) leaning high, as ten-roundings of numbers just under do. (d) The friend's 250: gap 324 − 250 = 74 UNDER, about 23 in 100 — not loose but MISSING, and the suspect is the juice line: 108 coins is almost exactly the error. The gap report's fourth verdict, the human one: some gaps are not rounding at all but a line that was never estimated — 'about 250' was really an estimate of rolls-and-buns alone, wearing the whole day's hat.",
    ] },
    { ref: "C2", answer: [
      "The four assumptions: (1) SCOPE — the feature list is frozen on Monday; (2) DATA — the customer's source system access arrives on day one, not week two; (3) TESTING — 'testing included' means the agreed amount, not the amount the testing discovers is needed; (4) PEOPLE — both engineers stay on it, no vacation, no recall to a fire. The one that moves the answer most: SCOPE — the estimate's three weeks is really three weeks of a specific list, and the list historically grows by a third, which is a 33-in-100 gap before any other assumption stumbles. The safe re-quote, padded and named: 'About four weeks — the two engineers, the scope we signed today, access on day one; if the list grows or access slips, I re-quote the day I know.' The padding is not fear; it is the unknown, priced honestly — and the re-quote clause is the named assumption, wearing a promise's clothes.",
    ] },
    { ref: "C3", answer: [
      "My charter, five lines: I fence first — the rough answer aloud before any column. I name the pace, the price and the queue every time I quote a number. I round toward the danger: over on my costs and my times, under on what I promise to pay in. I report every gap in numbers and a verdict word, written down. And I promise only the padded rough, to others and to myself. Tonight's number: tomorrow's study session — rough answer first, 'about 45 minutes' (two blocks and a break, friendly numbers); the temptation to wait until I have 'really counted' was strong and physical, and saying the 45 anyway felt like signing something — which, the chapter taught me, is exactly what it was: an estimate with my name on it, net and all.",
    ] },
  ],

};
