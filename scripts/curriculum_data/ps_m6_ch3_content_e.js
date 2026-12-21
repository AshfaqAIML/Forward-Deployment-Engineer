// Course 5 (ps) — Module 6 Chapter 3 content, part E: exercises, revision,
// engineering, answers. Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  exercises: {
    intro: "Nine questions, three sizes. Attempt each on paper before reading its hint; the hints point at the dial, the stamp or the ritual. The answer key at the end of the chapter carries full worked solutions.",
    beginner: [
      { q: "B1. Say what a variable is and what a range is, in modelling. Then set the festival model's dial: name the variable, give its range, and defend both ends in one line each.", hint: "A variable is an input the model lets move on purpose; its range is the honest span of movement, both ends defended. The festival's s runs 0 (a rain day — the rained-off spring wave witnessed it) to 6 (the print budget's ceiling — Ms. Ifeoma's sheet, dated)." },
      { q: "B2. What are a stamp's four parts? Cut the festival's price stamp in full.", hint: "Name, value, source, expiry. PRICES FLAT — roll 1, bun 2, juice 3 — source: the price card — expiry: the flour bill." },
      { q: "B3. Compute the notch answers for s = 2 and s = 5, and say which corridor end each one is nearer to — and why the model refuses to answer s = 8.", hint: "s = 2 gives 144 + 8 × 2 = 160, nearer the floor 144; s = 5 gives 144 + 40 = 184, nearer the wall 192. s = 8 is beyond the dial — no notch, no witness — so the model refuses: beyond the range, re-cut with evidence." },
    ],
    intermediate: [
      { q: "I1. A planner says: 'Let us just assume the posters reach 4 streets — it is the middle of the budget.' Name the two rules this breaks, in this chapter's words, and give the honest alternative.", hint: "Rule broken first: freezing the dial — the streets are what the bake question turns on, so they move or the model never answers 'what if'. Rule broken second: freezing at a comfortable middle rather than evidence — 'the middle of the budget' is arithmetic, not a witness. The honest alternative: s runs 0 to 6 with the answer computed per notch, and the CHOICE of print run is Ms. Ifeoma's decision to argue about, made in daylight on the dial." },
      { q: "I2. The flour bill rises on Thursday, after the stamps were cut on Monday. Walk the ritual for the price stamp: what is read, what is decided, and what happens to the takings model's 432?", hint: "Read: the bill, fresh — flour up a quarter. Decide: the card has not moved yet, so the stamp re-freezes for this festival (the takings' 432 stands — today's prices hold today) but the stamp's expiry shortens to the next card, and the next model re-freezes higher. The 432 keeps its date; the NEXT 432 does not." },
      { q: "I3. Which of the festival model's numbers are givens, which is the variable, and which are assumptions? Sort all five row entries — 144, 8-a-street, s, crate 24, van 300 — and say which kind the 8-a-street really is, fences and all.", hint: "144 and 300 are givens (card, plate — read from the world). s is the variable (chosen by the print run, ranged). Crate 24 is an inherited assumption. The 8-a-street is the subtle one: a given-with-doubt — read from the dated spring wave, but fenced because the season and the crowd changed; it stays on the input row as evidence, not on the stamp row as a freeze." },
    ],
    challenging: [
      { q: "C1. 'The corridor from Chapter 1 is the variable's shadow.' Explain the sentence fully: which dial ends make the floor and the wall, why the chosen point 168 is a notch rather than a fence, and what changes on the page the day the print run chooses 6 streets.", hint: "The floor 144 is the dial's 0-notch (rain end); the wall 192 is the 6-notch (budget end); the chosen 168 is the 3-notch — a decision on the dial, not a fence drawn by hand. If the print run chooses 6, the CHOSEN point moves to 192 — the corridor stays (it is the range's shadow), the answer moves (it is the notch's), and Chapter 5's answer row moves with it: 8 crates, 8 × 8 = 64 kilograms, still under the plate.", },
      { q: "C2. Design the stamp row for Rosa's corner-pitch model — and say which stamp is the most dangerous one on her page, and what its expiry should be to keep the danger honest.", hint: "Rosa's freezes: tray 12 (inherited — the tray line); prices 2 and 1 (inherited — the card); the shuttle runs all day (source: a published timetable — a PROMISE, not a record); the fair is bigger (source: the poster — thin). The most dangerous is the shuttle stamp: a promise source with no counts behind it, and her afternoon trade leans on it. Its expiry must be the FIRST Saturday's counts — the earliest real evidence — and until then her wall stays modest." },
      { q: "C3. A model with three stamps — weather, prices, rivals — ships its answer. All three expiries fire the same week, and all three re-checks pass: the freezes hold. Explain what the model gained from running the rituals anyway, in terms a manager would repeat to their team.", hint: "The rituals bought three things: a dated service history (the page now says 're-checked this week' — trust with receipts); early warning that survived (any one of the three could have moved — the week's bell rang three times and each ring was answered in five minutes, not one festival morning); and the habit itself (a model whose expiries all fire and all pass this week is a model that will still be honest the week they fire and fail). The manager's line: we did not learn the weather — we learned the bell works." },
    ],
  },

  revision: [
    "A variable is an input the model lets move on purpose, so it can answer 'what if' — the festival's s, the streets the posters reach, with an answer at every notch.",
    "A range is the honest span of movement, both ends defended from evidence: s runs 0 (the rained-off spring wave, dated) to 6 (the print budget's ceiling, dated).",
    "Numbers on the page come in three kinds: givens (read from the world), variables (set by the modeller, ranged), assumptions (frozen on purpose, stamped).",
    "The dial has no ghost notches: beyond the range, the model refuses — 're-cut me with evidence' — and the refusal is written before the question is asked.",
    "The corridor from Chapter 1 is the variable's shadow: the floor is the rain notch, the wall is the budget notch, and the chosen point is the notch the decision-maker picks.",
    "An assumption is a number frozen so the model can compute at all — weather holds, prices flat, no rival stall, crates stay 24.",
    "Two rules of freezing: freeze what the question leans on, never what it turns on; freeze at the evidence's number, never the wish's.",
    "A stamp has four parts — name, value, source, expiry — and Mr. Osei's rule stands: a stamp without an expiry is a souvenir.",
    "Inherited stamps are borrowed with credit: Osei's crate 24, the tray's 12, the van's 300 — listed with their elders' names, because a model is only as honest as its borrowings are visible.",
    "When an expiry fires, the ritual runs: read the source fresh, re-freeze or re-cut, write the date — five minutes a stamp, and the page carries its own service history.",
  ],

  engineering: [
    "Configuration flags and feature toggles are variables: every 'what if we enable it for half the users?' question is a hand on a dial, and a dial without a defended range ships experiments nobody can interpret.",
    "System dependencies are inherited stamps: the library version, the API rate limit, the third-party uptime — someone else's discipline, borrowed. Listing them with their sources is what makes an incident review findable instead of mystical.",
    "Capacity plans freeze load assumptions the way the bakery freezes weather — and the honest ones carry expiries: 'traffic profile as of this quarter's peak, re-check at the next release.' The plan that survives is the plan that re-checks on time.",
    "'We assume' in a design document is the honest freeze — the sentence that says where knowledge ends and books the re-check. Documents without it are laminated, not living.",
    "The refusal habit is production hygiene: a model, a forecast, or an auto-scaler asked to operate beyond its calibrated range should refuse loudly, not extrapolate silently — the blank beyond the dial's sixth notch is a feature.",
  ],

  answers: [
    { ref: "B1", answer: [
      "A variable is an input the model deliberately lets move, so the page can answer 'what if' instead of nodding once; its range is the honest span of that movement, both ends defended from evidence — not mood.",
      "The festival dial: s — streets the posters reach — 0 to 6. LOW: 0, a rain day reaches no streets — last spring's rained-off wave witnessed it, dated. HIGH: 6 — the print budget's ceiling, Ms. Ifeoma's sheet, dated this week. Between them, an answer at every notch: 144, 152, 160, 168, 176, 184, 192.",
    ] },
    { ref: "B2", answer: [
      "The four parts: NAME (what is frozen), VALUE (the frozen setting), SOURCE (who says so, dated), EXPIRY (when the freeze is re-checked).",
      "The price stamp: PRICES FLAT — roll 1 coin, bun 2 coins, juice 3 coins — source: the price card — expiry: the flour bill. When the bill moves, the bell rings, and the next card re-freezes the next model's numbers.",
    ] },
    { ref: "B3", answer: [
      "s = 2: 144 + 8 × 2 = 160 — nearer the floor 144, the rain end's neighbourhood. s = 5: 144 + 8 × 5 = 184 — nearer the wall 192, the budget end's.",
      "s = 8 is refused: the dial runs 0 to 6, both ends defended, and 8 streets is a notch that does not exist — no witness, no budget line. The page answers 'beyond my range — re-cut the variable with evidence', because fluent extrapolation (144 + 64 = 208, confidently) is exactly what ranges exist to prevent.",
    ] },
    { ref: "I1", answer: [
      "Two rules broken: first, FREEZING THE DIAL — the streets are what the bake question turns on, and freezing them answers the question before asking it; the model becomes a machine for repeating one choice with unearned confidence.",
      "Second, FREEZING AT ARITHMETIC INSTEAD OF EVIDENCE — 'the middle of the budget' is a calculation about ink, not a witness about streets. The honest alternative: s runs 0 to 6 with an answer per notch, and the choice of print run stays Ms. Ifeoma's decision — argued in daylight on the dial, where the page can show her what each choice means in rolls.",
    ] },
    { ref: "I2", answer: [
      "The ritual: READ — Thursday's bill, fresh: flour up a quarter on the sack. DECIDE — the price card has not moved yet: today's prices stand today, so the stamp re-freezes for this festival with a shortened fuse — 'prices flat — the card, dated — expiry: the next card, and the card's expiry is this bill.'",
      "The 432 keeps its date: this festival's takings were walked at the standing card — 168 × 1, 96 × 2, 24 × 3 — so 432 stands, dated. But the NEXT model re-freezes higher: a roll may leave 1 coin behind, the corridor widens, and the page said so on Thursday — five minutes after the bell, not one festival morning after the fact.",
    ] },
    { ref: "I3", answer: [
      "The sort: 144 — GIVEN (the card's own witness, dated). 300 — GIVEN (the van's plate). s — VARIABLE (the print run's choice, ranged 0 to 6). Crate 24 — ASSUMPTION, inherited (Osei's stamp, expiry at the line change).",
      "The 8-a-street is a GIVEN-WITH-DOUBT: read from the dated spring wave — evidence, not a freeze — but fenced because the season and the crowd have changed since its birth. It lives on the input row with its doubt in public; it has not earned a stamp's four windows, and the page does not pretend otherwise.",
    ] },
    { ref: "C1", answer: [
      "The sentence unpacked: the corridor's ends are the dial's ends wearing answer's clothes. The FLOOR 144 is the 0-notch — the rain end, last year held. The WALL 192 is the 6-notch — the budget end, every coin of ink. The CHOSEN 168 is the 3-notch — and a notch is a DECISION on the dial, not a fence drawn by hand: Ms. Ifeoma's print run, made in daylight.",
      "The day the print run chooses 6: the corridor stays exactly where it was — 144 to 192, the range's shadow — but the chosen point moves to 192, and the answer row moves with it: 8 crates, a load of 8 × 8 = 64 kilograms (still under the plate's 300), and a wall with no grace left above it. Nothing about the model's honesty changed; only the decision did — which is the whole point of drawing the corridor from the dial instead of from feelings.",
    ] },
    { ref: "C2", answer: [
      "Rosa's stamp row: TRAY — 12 buns — inherited, the tray line's stamp — expiry: the line change. PRICES — bun 2, day-old 1 — inherited, the card's — expiry: the card. SHUTTLE RUNS ALL DAY — pass-by holds through the afternoon — source: the shuttle company's published timetable, dated — expiry: the first Saturday's counts. FAIR IS BIGGER — about one tray's growth — source: the fair's poster, thin — expiry: the poster list's next printing.",
      "The most dangerous stamp is the SHUTTLE: its source is a promise, not a record — no counts have ever witnessed it — and Rosa's afternoon trade leans on it with her wall's height. Its expiry must be the FIRST Saturday's counts, the earliest real evidence, and until that expiry passes, her wall stays modest and the stamp carries a 'promise-source' mark. Dangerous stamps are not forbidden; unexpiring ones are.",
    ] },
    { ref: "C3", answer: [
      "What the rituals bought, even with all three freezes passing: first, a DATED SERVICE HISTORY — the page now reads 're-checked this week' on all three stamps, which is trust with receipts; anyone reading the model knows its walls were inspected, not assumed.",
      "Second, PROOF THE BELL WORKS: three expiries fired and three five-minute rituals ran — the team learned that the mechanism of honesty functions, which matters more this week than the weather it reported. The week all three expiries fire and all three FAIL, the bell will have been proven and the page will re-cut in minutes instead of breaking in a morning. The manager's line: we did not learn the weather — we learned the bell works; and a working bell is the cheapest insurance a forecast can buy.",
    ] },
  ],

};
