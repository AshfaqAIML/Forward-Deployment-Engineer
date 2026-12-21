// Course 5 (ps) — Module 6 Chapter 2 content, part E: exercises, revision,
// engineering, answers. Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  exercises: {
    intro: "Nine questions, three sizes. Attempt each on paper before reading its hint; the hints point at the bench, the ladder or the row. The answer key at the end of the chapter carries full worked solutions.",
    beginner: [
      { q: "B1. Say what translation is in modelling, and name the two things a vague word may cross the bench as — never as itself. Then translate 'the bus is always pretty quick' into machine words for a model of tomorrow's commute.", hint: "Translation carries meaning from everyday words into numbers, units and named sources, without changing what is meant. A vague word crosses as a number with a source and date, or as an honest fence. 'Pretty quick' might cross as 'last four rides: 14, 12, 15, 13 minutes — dated this week — fence: not above about 20 at rush hour'." },
      { q: "B2. Walk the festival answer down the ladder and back up: about 168 rolls, crates of 24, crates ride at 8 kilograms. Give the order-pad line and the van-clip line, and show the up-walk that checks each.", hint: "Down: 168 ÷ 24 = 7 crates; 7 × 8 = 56 kilograms. Up: 7 × 24 = 168 rolls; 56 ÷ 8 = 7 crates. The order pad reads '7 crates — about 168 rolls'; the clip reads '56 of 300 kilograms'." },
      { q: "B3. What is the input row, and what two questions does the freshness test ask every entry? Run both on '8 rolls a street, from last spring's wave'.", hint: "The row is the model page's second element: every number the machine eats, dressed with unit, source and date, ranked by trust. Freshness asks: born when, changed since, and does the change reach the number? The 8 was born last spring, on a spring crowd; the season and the fair's crowd have changed; the change reaches it doubtfully — so it stays, fenced." },
    ],
    intermediate: [
      { q: "I1. A helper translates 'covered to nine' as 'average Saturday sales to noon'. Name the drift, run the stranger rebuild test to catch it, and write the honest right-column entry instead.", hint: "The drift is toward the easy proxy: an average of ordinary Saturdays instead of the festival's own nine-o'clock boundary. The rebuild test catches it because 'average to noon' rebuilds 'cover an ordinary morning', not 'cover the festival rush to nine'. The honest entry: 'shelf not empty before nine o'clock — floor: last festival's 144 by nine, dated'." },
      { q: "I2. The corner pitch model says 9 trays — 108 buns. A rival says 'call it 100 buns, it is rounder'. Translate the rival's move: what does the rounding hide, which unit is being rounded in, and which way does the danger run here?", hint: "The rival rounds in buns — the shelf unit — downward, toward comfort: 100 buns is 100 ÷ 12 = 8 trays remainder 4, so the shelf carries 96 plus 4 loose, under the dated 96-by-noon tally with no growth and no grace. The danger on a corner pitch is the stock-out at the rush, so honest rounding runs UP to the full tray: 9 trays, 108 buns." },
      { q: "I3. The takings model walks 168 rolls × 1, 96 buns × 2, 24 bottles × 3 into 432 coins, against an ordinary Saturday's 231. Say which input on this model's row is the weakest witness, and what fence the page should carry because of it.", hint: "The juice count 24 is the weakest — one festival's tally, on a chest the posters feed least; it could sag or surge. The fence: takings hold above about 400 even if juice halves (24 → 12 gives 12 × 3 = 36, so takings 168 + 192 + 36 = 396 — close to 400; and rolls carry the day), and the 'nearly double' verdict survives every honest sag: 396 − 231 = 165 more." },
    ],
    challenging: [
      { q: "C1. Dee says: 'The bench, the ladder and the row are three names for one job.' Say what the one job is, and give one sentence per tool naming what it adds that the other two cannot. Then show all three working on a single input: 'the posters will help'.", hint: "The one job is earning the machine's food — turning the world's sayings into defensible numbers. The bench carries meaning without changing it; the ladder walks the earned numbers between units and listeners, both ways; the row makes the feeding public, ranked and dated. One input: 'the posters will help' crosses the bench as 3 streets × 8 dated, rides no ladder (it is already in rolls), and sits on the row as GROWTH, spring-born, fenced — three tools, one number, defensible.", },
      { q: "C2. Design the input row for Rosa's corner-pitch model — 96 by noon dated, trays of 12, buns 2 coins, day-olds 1 coin, 'a busier fair' — and defend each entry's freshness verdict in one line. Then say which entry Chapter 3 will promote to an assumption stamp, and why that entry and not the tally.", hint: "The tally 96 is a direct witness — stays a base. The tray rule and the prices are stamps-in-waiting: they hold until the world changes (the tray line, the price card) — these get promoted, because they are FROZEN truths the model leans on everywhere, unlike the tally, which is evidence, not a rule. 'A busier fair' is fenced growth: about one tray, expiry at the poster list — the promotion candidate with the softest spine, which is exactly why it gets an expiry." },
      { q: "C3. A model is fed 'enough staff for the rush' and outputs '6 staff'. The day queues badly. Write the post-mortem in this chapter's words: name the likely failure point, the test that was skipped, and the two fixes — one for the translation, one for the row.", hint: "The likely failure: 'the rush' crossed the bench as a comfortable number — maybe an average hour — instead of the dated peak tally; the machine answered the fed question fluently and wrongly. The skipped test: the stranger rebuild — 'six staff' fed back as numbers rebuilds 'cover an average morning', not 'hold the queue through the fair's peak'. Fixes: re-translate the rush from the tally's own hour-by-hour shape, and admit the peak hour to the row as its own dated entry, ranked first — because the answer leans on the peak, and the row's ranking makes that leaning public." },
    ],
  },

  revision: [
    "Translation carries a real problem's meaning from everyday words into the machine's language — numbers, units, named sources — without changing what is meant.",
    "Vague words are numbers in hiding: 'enough' is a floor, 'without waste' is a wall, 'busy' is a dated tally plus a fence — and none of them may cross the bench as itself.",
    "A question in machine words names what is counted, in what unit, bounded how, by when, and for whom — with no word a stranger could read two ways.",
    "The stranger rebuild test finishes every translation: the right column alone must rebuild the original question — a different rebuild means the meaning drifted.",
    "The unit is a modelling decision: the base unit belongs to the question box (rolls for the bake), and every listener's unit is reached by the ladder.",
    "The unit ladder's steps are stamped rules — rolls ÷ 24 = crates, crates × 8 = kilograms, rolls × 1 = coins — and every step is walked both ways, because the up-walk is the check.",
    "When a rung is not clean, round toward the danger — up against stock-outs, down against waste — and write the rounding down.",
    "The model's last mile belongs to the listener: the answer is dressed in the units of the person who must act on it, and given in both units when two must agree.",
    "The input row is the model page's second element: every chosen number with unit, source and date, ranked with the best witness first — no birthplace, no entry.",
    "Every row entry faces the freshness test — born when, changed since, does the change reach the number — and verdicts are written beside the entries: holds, aged, or past.",
  ],

  engineering: [
    "Requirements gathering is the translation bench in engineer's clothes: 'the site should feel fast' must cross as 'page loads under 3 seconds for the median user, dated from this month's telemetry' — or the sprint answers a different noun fluently.",
    "Unit errors are the classic production incident: a factor of 24 between rolls and crates, seconds and milliseconds, grams and kilograms. Walking every conversion both ways is the cheapest regression test ever invented.",
    "Data source documentation is the input row: every number in a pipeline should carry its origin and date, or downstream models inherit smuggled guesses with full confidence.",
    "The stranger rebuild test is exactly what a good reviewer does with a design document: read only the specification, and say back the problem — if they rebuild something sharper or kinder than the ticket, the translation drifted and the code is about to be right about the wrong thing.",
    "'Easy to count' proxies — averages for peaks, last quarter for this one — are the drift direction of every rushed model; engineers learn to smell the proxy and ask for the tally's own shape.",
  ],

  answers: [
    { ref: "B1", answer: [
      "Translation is carrying the problem's meaning across from everyday words into the machine's language — numbers, units and named sources — without changing what is meant. A vague word may cross as a NUMBER with a source and date, or as an honest FENCE — never as itself.",
      "'The bus is always pretty quick' crosses honestly as: 'last four rides: 14, 12, 15, 13 minutes — dated this week, own log — fence: not above about 20 minutes at rush hour, when the quick ones were not.' The saying became a dated base and a fence; the machine can eat that, and only that.",
    ] },
    { ref: "B2", answer: [
      "Down the ladder: 168 ÷ 24 = 7 crates for the order pad; 7 × 8 = 56 kilograms for the van clip. Up the ladder, checking home: 7 × 24 = 168, back at the rolls; 56 ÷ 8 = 7, back at the crates.",
      "The lines as the listeners need them: Ben's pad reads '7 crates — about 168 rolls'; the van's clip reads 'load 56 of 300 kilograms — clearance, does not bind'. One answer, two coats, both reversible.",
    ] },
    { ref: "B3", answer: [
      "The input row is the model page's second element: the table of every number the machine eats, each dressed with unit, source and date, ranked with the best witness first. The freshness test asks: born WHEN, changed SINCE, and does the change REACH the number?",
      "On the 8-a-street: born last spring's wave; changed since — the season turned and the crowd became a fair; the change reaches it doubtfully, so the verdict is 'holds, fenced' — the number stays on the row with its spring birthdate and its fence in public view, where September can find it.",
    ] },
    { ref: "I1", answer: [
      "The drift is toward the easy proxy: an average of ordinary Saturdays to noon, in place of the festival's own nine-o'clock boundary. Averages are notebook-shaped; festivals are not.",
      "The rebuild test catches it: hand a stranger 'average Saturday sales to noon' and they rebuild 'cover an ordinary morning' — a kinder, smaller question than the box's fair Saturday. The honest entry: 'shelf not empty before nine — floor: last festival's 144 by nine, dated' — which rebuilds the rush, the hour and the fear, whole.",
    ] },
    { ref: "I2", answer: [
      "The rival is rounding in the shelf's unit, downward, toward comfort: 100 buns walks up the ladder as 8 trays remainder 4 — and 8 trays carry 96, the dated by-noon tally with zero growth and zero grace. The first busy half-hour strips the shelf bare.",
      "On a corner pitch the danger runs toward the stock-out, so honest rounding climbs to the full tray: 9 trays, 108 buns, with the wall at 10 and the waste priced there — 12 coins of day-old hope. Roundings are decisions; the page makes them in the open.",
    ] },
    { ref: "I3", answer: [
      "The weakest witness is the juice count: one festival's tally of 24 bottles, on the chest the posters feed least, in a market where juice swings with weather harder than rolls do.",
      "The fence: even a juice sag to half — 12 bottles, 12 × 3 = 36 coins — leaves takings at 168 + 192 + 36 = 396 coins, which is 396 − 231 = 165 above the ordinary Saturday: the 'nearly double, not quite' verdict survives every honest sag, and the page says so instead of pretending the juice was ever the strong leg.",
    ] },
    { ref: "C1", answer: [
      "The one job is EARNING the machine's food: turning the world's sayings into defensible numbers. The bench adds the meaning-guard — the crossing cannot change the question; the ladder adds the listener's reach and the check — numbers walk between units, both ways; the row adds the public feeding — ranked, dated entries the page can be argued with through.",
      "One input through all three: 'the posters will help' crosses the BENCH as '3 streets × about 8 rolls a street' (never as 'help'); rides no LADDER (already in rolls, the base unit); and sits on the ROW as GROWTH — 'about 8 a street — last spring's wave, 24 over 3 streets — dated — fenced'. Three tools, one defensible number.",
    ] },
    { ref: "C2", answer: [
      "Rosa's row, ranked: 1 · BASE — '96 buns by noon — corner tally — dated last fair' (freshness: direct witness, holds); 2 · STAMP-in-waiting — 'trays hold 12 — the tray rule' (holds until the line changes); 3 · STAMP-in-waiting — 'buns 2 coins, day-olds 1 — the price card' (holds until the card changes); 4 · FENCED GROWTH — 'a busier fair — about one tray' (spring of its own making; expiry: the poster list).",
      "Chapter 3 promotes the tray rule and the prices — not the tally — because stamps are for FROZEN TRUTHS the model leans on everywhere: the 96 is evidence about one day, but the tray's 12 and the prices are rules about every day. Evidence ages; rules hold or break. That is the whole distinction, and the row makes it visible.",
    ] },
    { ref: "C3", answer: [
      "The post-mortem: the likely failure point is the translation — 'the rush' crossed the bench as a comfortable number (an average hour, a remembered lull) instead of the dated peak tally, and the machine answered the fed question fluently: 6 staff for an ordinary morning, on a fair day.",
      "The skipped test was the stranger rebuild: read back 'six staff' with its inputs and the stranger rebuilds 'cover an average morning' — a smaller, kinder question than the box's queue-holding rush. The fixes: re-translate the rush from the tally's own hour-by-hour shape — the peak hour becomes its own dated entry — and rebuild the row with that peak ranked first, so the page shows what the answer leans on. The arithmetic was never the problem; the feeding was.",
    ] },
  ],

};
