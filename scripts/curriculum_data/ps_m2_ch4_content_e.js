// Course 5 (ps) — Module 2 Chapter 4 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — families, bars, timelines, maps — moving from picking families to auditing drawings. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Run the diagram chooser on each question and name the family: (a) 'What is left in the float after 10 coins go to ice?' (b) 'How long between the 9:00 van and the 10:00 crowd?' (c) 'Which round is shorter — by the bakery or past the cold-store?'", hint: "Unknown amount → bar (a gap); unknown time → timeline (a stretch); unknown route → map (an unpriced path)." },
      { q: "B2. Draw the stock bar for the buns: start 48, sold 30. What is the gap, and which operation did the gap choose? Then audit the bar.", hint: "The gap sits in the slices, so it chose a removal: 48 − 30. The audit rebuilds the whole: gap + sold." },
      { q: "B3. Draw the comparison bar for the two riding loops: 7.3 km and 6.5 km. What is the drawn space, and what does the space say in minutes at 12 km an hour?", hint: "Two bars, different lengths, the space between their ends is the question — 0.8 km — and the rate repeats over it for minutes." },
    ],
    intermediate: [
      { q: "I1. The van bar: order three says 28 crates, 10 trays, 6 packs. (a) Draw the slices and read the fit BEFORE summing. (b) Audit with one join. (c) One more pack (3 kg)? One more tray (4 kg)? One more crate (8 kg)? Read all three verdicts off the room.", hint: "224 + 40 + 18 = 282 against 300 — the room is drawn before it is summed, and each verdict is a shape, not a sum." },
      { q: "I2. Draw the cooler's timeline from 8:15 (death, bottles 12 degrees, warming 1 degree per 10 minutes) and shade the stretch to 10:00. (a) How long is the stretch? (b) Which degrees does it cover? (c) Why does the drawing say the morning was a 'make it cold again' problem, not a 'keep it cold' one?", hint: "105 minutes from 8:15 to 10:00; at 1 degree per 10 minutes the bottles would pass through 18 more degrees than the promise allows — the timeline's own arithmetic, shaded as geometry." },
      { q: "I3. Rosa's shortcut, the return version: ice collected at the cold-store, but the bakery must STILL be visited after the stall (empty trays returned) before heading home. New loop: depot → 2.4 → stall → 1.8 → bakery → 1.9 → cold-store → 2.9 → depot. (a) Price the loop in km and riding minutes. (b) Compare with the old 7.3 km loop. (c) What does the comparison bar say now?", hint: "The shortcut's saving was counted on the stall → depot middle; this loop KEEPS the bakery and adds the cold-store — join all five arrows before comparing, and let the bar give the honest verdict." },
    ],
    challenging: [
      { q: "C1. Design the van's order yourself: choose crates, trays and packs so the load is BETWEEN 290 and 300 kg, with the leftover room big enough for one more tray but NOT one more crate. Draw the bar, audit it, and write the constraint the drawing proves.", hint: "Work from the drawing backwards: room must be at least 4 kg and under 8 kg — so the plan lands between 292 and 296. Find any slice combination that lands there, then prove it with the audit join." },
      { q: "C2. Thursday's bank run, drawn: takings must reach 300 coins by 19:00; the 15:00 till held 176; the evening runs 4 hours. (a) Draw the mixed road as a BAR: the whole 300, the 15:00 slice 176, the gap as the evening's work. (b) Solve the gap. (c) Turn the gap into a needed rate, and draw the rate as four equal evening slices. (d) The 16:00 hour takes 40 — redraw and re-read.", hint: "The mixed road was five sentences in Chapter 3; tonight it is ONE DRAWING: whole 300, known slice 176, evening gap 124 — and the four evening slices re-slice the gap into a rate the afternoon can see." },
      { q: "C3. Pick a problem from YOUR week that you solved in words, and re-solve it as a drawing: pick the family, draw the unknown as a gap, stretch or unpriced path, run the operation the drawing chooses, and audit. Then answer: what did the drawing see that the words buried? Write two sentences — and mount Tool 4 if you have not yet.", hint: "The best candidates are comparisons ('how much more…') and schedules ('when do we need to start…') — the two shapes words bury most often." },
    ],
  },

  revision: [
    "Drawing diagrams is the fourth strategy: pictures aimed at SOLVING, not at showing — the unknown drawn before the arithmetic runs.",
    "There are three families: the part-whole bar, the timeline, and the map — every solving diagram is one of the three wearing local clothes.",
    "The part-whole bar draws the whole as a long box and the parts as labelled slices; a missing part is a GAP in the slices (a removal), a missing whole is an EMPTY TOP LINE (a join).",
    "The comparison bar draws two bars side by side; the difference is the visible SPACE where the long bar runs alone — the 'how many more' trap's drawn cure.",
    "The timeline draws events as marks and times as labels; every 'when' question becomes a DISTANCE on the line.",
    "The map draws places as boxes and routes as labelled arrows; every route question becomes an arrow chain, and two loops become one comparison.",
    "The aiming rule: draw first, arithmetic second — if you can point at the unknown (gap, stretch, unpriced path) before computing, the diagram is aimed.",
    "The diagram chooser runs at the door: unknown amount → bar; unknown time → timeline; unknown route → map.",
    "A visible room (the drawn strip between plan and limit) is where the next decision lives — one more tray fits, one more crate does not.",
    "Every diagram carries the audit: the parts must re-add to the whole — one join per bar, run on the drawing, every time.",
  ],

  engineering: [
    "Every capacity conversation in engineering is the van bar. 'The service handles 300 requests per second; the new feature adds 240 from the batch job, 48 from the webhooks and 12 from the cron' — one bar, three slices, and the exact fit that says 'nothing else ships this week' is VISIBLE before anyone argues about it. Dee keeps a bar on the team dashboard for the service's budget: every new feature is a slice drawn before it is coded, and the refusal of one-more-feature is a shape, not a meeting. Systems fail from overload that a bar would have refused at design time; that is the whole content of the term 'capacity planning', drawn.",
    "Incident response is timelines, and the timeline is the incident's first artefact. '14:20 deploy · 14:33 alerts · 14:36 rollback decided · 14:41 traffic restored' — four marks, three shaded stretches, and the two numbers leadership actually asks for (time to detect, 13 minutes; time to restore, 20 minutes) are distances the drawing reads for itself. Dee's postmortems open with the timeline, before any prose: the prose argues about causes, but the timeline settles the WHEN questions, and settling the whens first keeps the causes honest.",
    "Architecture diagrams are the map with the unit rule enforced. Boxes are services, arrows are calls, and every arrow carries its number — requests per second, latency, payload size. The two-loop comparison is every failover design ever argued: the short path against the safe path, drawn to one scale, and the trade made on paper before it is made in production. The map's law from this chapter survives at every scale: same scale, same unit, every arrow labelled — or the comparison is an opinion, not a design.",
    "The audit join is every dashboard's terms of honesty: the parts must re-add to the whole, or the dashboard is lying. Dee's team has a rule that every funnel chart ends with its audit line — signups by source must re-add to total signups, revenue by product to total revenue — because dashboards are believed the way drawings are believed, wholeheartedly and without checking. The one-join audit, learned on the van's 240 + 48 + 12 = 300, is the cheapest data-quality test in existence, and the one data teams most often skip.",
    "And the diagram chooser is the whiteboard's first question: what is the unknown's shape? An unknown amount is a bar; an unknown time is a timeline; an unknown flow is a map — and the meeting that starts by choosing the family is the meeting that ends on time. Dee's version of the aiming rule is taped to the team's whiteboard, verbatim from this chapter: 'Draw first, argue second — if you cannot point at the unknown, you are not drawing, you are decorating.' The junior engineer who internalises it stops taking notes in meetings and starts leaving them.",
  ],

  answers: [
    { ref: "B1", answer: [
      "(a) BAR — an unknown amount (what remains in the float), drawn as a gap in the slices: 40 − 10 = 30 coins. (b) TIMELINE — an unknown time is given here as the stretch between two marks: 10:00 − 9:00 = 60 minutes (and the drawing carries it as geometry, no subtraction needed at all). (c) MAP — an unknown route: two loops drawn to one scale, the shorter one read off the drawing (6.5 km against 7.3, the 0.8 difference as visible length). Three shapes of unknown, three families, five seconds of choosing each.",
    ] },
    { ref: "B2", answer: [
      "The stock bar: whole 48 buns on top, slice 30 sold, gap '?'. The gap sits in the slices — an unknown PART — so the drawing chose a removal before any subtraction ran: 48 − 30 = 18 buns left. The audit: 18 + 30 = 48 ✓ — the parts re-add, the whole is rebuilt, and the drawing's verdict and the subtraction's agree, as they must whenever both are honest.",
    ] },
    { ref: "B3", answer: [
      "The comparison bar: 7.3 km drawn long, 6.5 km drawn short beneath it, the space between their ends shaded — 7.3 − 6.5 = 0.8 km, the drawn space. In minutes at 12 km an hour: the rate repeats over the space, 0.8 ÷ 12 × 60 = 4 minutes — the same four minutes the map priced, now visible twice (kilometres as a space, minutes as a rate). Two drawings, one verdict, and neither can be argued with in the way the sentence 'it feels shorter' invites.",
    ] },
    { ref: "I1", answer: [
      "(a) Slices drawn: crates 28 × 8 = 224 kg, trays 10 × 4 = 40 kg, packs 6 × 3 = 18 kg — the drawing reads 'comfortable' before any join: the slices end well short of the 300 line. (b) The audit: 224 + 40 + 18 = 282 kg ✓ against the 300 whole — 18 kg of room. (c) The room's verdicts, read off the strip: one more PACK (3 kg) fits — room becomes 15; one more TRAY (4 kg) fits — room becomes 14; one more CRATE (8 kg) fits TOO — room becomes 10, still inside the rule. All three fit, and the drawing ranks them by what remains afterwards — the room's arithmetic, done as geometry.",
    ] },
    { ref: "I2", answer: [
      "(a) The shaded stretch, 8:15 to 10:00: 105 minutes. (b) At 1 degree per 10 minutes, 105 minutes covers 10.5 degrees — from 12 the bottles would reach 22.5 by ten o'clock with nothing done: the stretch IS the arithmetic, shaded. (c) The drawing says 'make it cold again' because the promise (8 degrees) sits to the LEFT of the death mark entirely — the promise was crossed before 8:15 (the 40-minute stretch from Chapter 3 and Module 1), so the morning's work was never 'hold the line'; it was 'go back and fetch it'. The timeline shows both facts as geometry and lets no sentence soften either.",
    ] },
    { ref: "I3", answer: [
      "(a) The five-arrow loop, joined: 2.4 + 1.8 + 1.9 + 2.9 = 9.0 km — wait, honest arithmetic: 2.4 + 1.8 = 4.2; 4.2 + 1.9 = 6.1; 6.1 + 2.9 = 9.0 km. Riding minutes: 9.0 ÷ 12 × 60 = 45 minutes. (b) Against the old 7.3 km (36.5 minutes): the new loop is 1.7 km and 8.5 riding minutes LONGER. (c) The comparison bar's verdict: the shortcut's saving exists only when the cold-store REPLACES the bakery leg — keep the bakery AND add the cold-store, and the 'shortcut' becomes the long way, drawn and undeniable. The bar catches what the sentence 'it is on the way, more or less' had buried — and that catch is worth a chapter.",
    ] },
    { ref: "C1", answer: [
      "Working the drawing backwards: room ≥ 4 kg and < 8 kg means the plan lands in 292-296 kg. One honest landing: 33 crates (264) + 5 trays (20) + 4 packs (12) = 296 kg — room exactly 4: one more tray fits (room 0), one more crate does not (needs 8, has 4). Audit: 264 + 20 + 12 = 296 ✓ against 300. The constraint the drawing proves: 'the plan fills to within one tray of the rule and no closer' — the drawn strip is 4 kg wide, the tray fits it exactly, and the crate is refused by geometry before it is refused by arithmetic. (Any landing in 292-296 with the audit passing is a correct answer — the constraint, not the combination, is the finding.)",
    ] },
    { ref: "C2", answer: [
      "(a) The bar: whole 300 coins, slice 176 (the 15:00 till), gap '?' — the evening's work, drawn as the space from 176's edge to 300's edge. (b) The gap: 300 − 176 = 124 coins. (c) Four equal evening slices: 124 ÷ 4 = 31 coins an hour — the needed rate, drawn as four identical slices of 31, and the audit runs both ways: 31 × 4 = 124 ✓ and 176 + 124 = 300 ✓. (d) The 16:00 redraw: slice 176 grows by 40 to 216, the gap shrinks to 300 − 216 = 84, and the three remaining hours re-slice: 84 ÷ 3 = 28 coins an hour — the rate fell, the evening eased, and the drawing told the whole story in one picture: a strong hour redraws the bar, and the redrawn bar is the evening's new plan.",
    ] },
    { ref: "C3", answer: [
      "My word-solved problem, redrawn: 'the phone bill — the monthly plan is 20 coins and last month's extras made it 31; why is it always 'about thirty'?' As a BAR: whole 31 (the bill), slice 20 (the plan), gap 11 — and eleven coins of extras drawn as their own little slices is a picture the words never made me see. Solving: the gap chose a removal (31 − 20) before I ran it, and the audit holds (20 + 11 = 31). What the drawing saw that the words buried: the extras are more than HALF the plan — 11 against 20 — which the sentence 'about thirty' had been folding into a single number for a year. Two sentences, one bar, and the phone plan is renegotiated on Friday — the drawing earning its keep, once again, at the exact moment the words ran out.",
    ] },
  ],

};
