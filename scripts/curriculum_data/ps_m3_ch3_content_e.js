// Course 5 (ps) — Module 3 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — seats, terms, jumps, both roads — moving from naming to jumping to minding the cousins. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Seat the crate stair, places one to five, and say each fact both ways: (a) the 72; (b) the 120; (c) the 24.", hint: "Seat-talk is one discipline said twice: 'the term at position three is 72' and 'the position of the term 72 is three' — both directions for each number." },
      { q: "B2. Answer by pointing at your seated table, then by arithmetic: (a) what does seat three of the packs hold? (b) which seat of the 24s holds 96? (c) which seat of Rosa's pay holds 15?", hint: "Out-road by multiply (6 × 3), home-road by divide (96 ÷ 24; 15 ÷ 3) — and pointing is allowed only on a table that is already drawn." },
      { q: "B3. Say what the first term is, and why it matters: (a) the crate sequence; (b) Rosa's pay run; (c) a page whose readable rows begin 48, 72, 96 with the rows above smudged.", hint: "The first term sits at position one — and the smudged page's honest entry must say what is known and what is assumed: the start is the term at position one, or it is labelled." },
    ],
    intermediate: [
      { q: "I1. The market asks: 'the weekend order needs 144 buns — how many trays, and what does the tenth tray question look like answered both ways?' Use the 12s.", hint: "Home-road: 144 ÷ 12 = 12 trays. The tenth tray, out-road: 12 × 10 = 120 buns — and the two roads' undo partnership is the check." },
      { q: "I2. The fridge order reads 48 bottles. (a) Which seat of the 6s holds 48? (b) The running total after three shipments of 6, 12, 18 reads what? (c) Why must the order form's 48 be a strip question, not a running-total one — and what number would the running total's seat three hold if 48 were its question?", hint: "(a) 48 ÷ 6 = 8 — seat eight. (b) 6 + 12 + 18 = 36. (c) 'How many packs is 48 bottles?' asks about ONE shipment's worth; a running total that reached 48 would have to answer 'how much so far?' — and its seats run 6, 18, 36, 60, never 48 at all." },
      { q: "I3. Rosa's pay seats as 3, 6, 9, 12, 15. (a) Answer seat nine and seat twelve by jump, checking each with one riser. (b) She banked 36 coins today — what seat is that, and does the rule say anything about a thirteenth stop that did not happen?", hint: "(a) 3 × 9 = 27, checked from 3 × 8 = 24 then 24 + 3 = 27; 3 × 12 = 36, checked from 33 + 3 = 36. (b) 36 ÷ 3 = 12 — twelve stops; and the rule promises nothing about stops that never happened: the boundary is the round's." },
    ],
    challenging: [
      { q: "C1. The Saturday order needs 240 rolls. (a) By the home-road, how many crates? (b) The van rule says 8 kg a crate and a 300 kg limit — write the seat where the crate sequence meets the van's wall, and what the wall refuses. (c) The market also wants the rolls in TWO deliveries of half each — how many crates ride the first van, and what does the boundary say then?", hint: "(a) 240 ÷ 24 = 10 crates. (b) The crates' weight seats as 8, 16, 24 — the wall: 37 × 8 = 296 rides, 38 × 8 = 304 is refused (304 − 300 = 4 over). (c) Half of 10 crates is 5 crates — 5 × 8 = 40 kg, far inside; the wall only bites near seat 37.", hint2: "" },
      { q: "C2. Ben's ledger page has three readable rows: 24, 48, 72 — with rows four and five smudged, and Saturday's order known to be five rows of 120 total... (a) Name what the readable rows seat as, honestly, including the start's status. (b) Seat the full stair as far as the evidence allows. (c) The order's five rows total 120 — is that number the STRIP's seat five, the RUNNING TOTAL's seat five, or ambiguous until the ledger says which? Answer with the cousins' discipline.", hint: "(a) Readable from seat one: first term 24, step +24 at every readable pair. (b) Seats 1-3: 24, 48, 72; seats 4-5 are gaps until walked (Chapter 6) — predicted by rule: 72 + 24 = 96, 96 + 24 = 120. (c) 'Rows totalling 120' is total-talk; 'a fifth row holding 120' is strip-talk — 24 + 48 + 72 + 96 + 120 = 360 is the running total's seat five, and the ledger must say which 120 it means.", hint2: "" },
      { q: "C3. Dee's version: 'Every list I own is two rows — the key on top, the value underneath. Seats first, numbers second, and the questions you can answer are only limited by the table.' Explain what she means, using one strip and one running total from this chapter, and name the one thing seats alone can never give a list — the thing Chapter 1 had to add.", hint: "Seats make questions pointable (out and home) and make tables auditable — but seating numbers does not seat rules: the demand of Chapter 1 is what decides whether a seated list is a table of facts or a table of rules, and no tidy rows can substitute.", hint2: "" },
    ],
  },

  revision: [
    "A sequence is a list of numbers where each number has its own place, in order — the places make the list what it is.",
    "The term is the number at a place; the position is the seat; the first term is the start, seated at position one.",
    "The position table seats the sequence: positions across the top, terms underneath, one seat per place, nothing riding without a seat.",
    "The climber's question — 'what comes next?' — walks one step from the last known term; honest for exactly one seat beyond the evidence.",
    "The jumper's question — 'what stands at place N?' — is the business question, answered for pure strips by the position rule: term = step × position.",
    "Read the table both ways: out by multiply, home by divide — the undo partnership riding on seats, and customers mostly travel the home road.",
    "A jump is checked with one riser: jump to seat N, jump to seat N minus one, walk one step — agreement means the leap was honest.",
    "The running total sits beside the strip — 6, 12, 18 against 6, 18, 36 — and the two answer different questions; label them and never let one answer the other's.",
    "Seating numbers does not seat rules: Rosa's legs seated honestly hold three true facts and no step — a table of facts, not a table of rules.",
    "Card 3 is the position table: seat the numbers before you trust them — a seated number answers by pointing, and a number without a seat is just a pile.",
  ],

  engineering: [
    "Dee's dashboards are position tables with better lighting. Every metric is two rows — timestamps on top, values underneath — and 'what was the value at hour nine?' is answered by pointing, or by the query engine doing the pointing. The vocabulary of this chapter is the vocabulary of every monitoring system: term (the value), position (the time), first term (the baseline). Engineers who seat their data answer questions under pressure; engineers who keep spoken lists re-derive them, slowly, while the pager waits.",
    "Out and home are the two query directions of every database. 'Give me the value at key 9' is the out-road; 'which key holds value 54?' is the home-road — and in production, the home-road has a name: a reverse lookup, an index scan, a search. Dee's team builds the out-road first (that is what storage is) and then pays for the home-road with an index, because customers arrive with values and ask for keys exactly as the fridge order arrived with 54 bottles and asked for nine packs.",
    "The strip and the running total are the difference between a metric and a counter. 'Requests per minute' is a strip — 120, 240, 360, each minute's own value at its own seat. 'Total requests served' is a running total — 120, then 360, then 720, the join of everything so far — and Dee's alerting has to know which is which, because 'we served 540 total' and 'we serve 540 a minute' are different incidents wearing the same number. The cousins' discipline is a monitoring manual in miniature: label the tables, or page the wrong team.",
    "The seat check is the cheap audit every report deserves. A stakeholder asks 'what will storage be in ten days?' — the jump: draining 40 gigabytes a day from a 900-gigabyte disk means 40 × 10 = 400 gone, 900 − 400 = 500 left... and the honest analyst checks the jump with one riser (day nine plus one day: 9 × 40 = 360, then 360 + 40 = 400 — agreement) before the meeting, because a jump that cannot survive one riser cannot survive a review. Dee's rule for interns: 'every far number you present gets a neighbour check before it gets a slide' — two multiplications, one riser, and the number survives the room.",
    "And the honest limits are why dashboards carry confidence labels. A tidy graph of daily signups looks exactly as lawful as a tidy graph of crate stacking — straight rows, even seats — and the demand of this chapter (pairs agreeing) is what separates the two: signups trend, crates stack by rule. Dee's dashboards mark trend-lines 'history, not law' in the legend, which is the engineer's version of writing 'a table of facts' under a takings table — the same honesty, wearing a lanyard.",
  ],

  answers: [
    { ref: "B1", answer: [
      "Seated: positions 1, 2, 3, 4, 5 over terms 24, 48, 72, 96, 120. (a) The 72: 'the term at position three is 72' and 'the position of the term 72 is three'. (b) The 120: 'the term at position five is 120' and 'the position of the term 120 is five'. (c) The 24: 'the term at position one is 24' — the first term — 'and the position of the term 24 is one'. Six sentences, two directions, one discipline.",
    ] },
    { ref: "B2", answer: [
      "Pointed and computed: (a) seat three of the packs holds 6 × 3 = 18 bottles. (b) The 24s' seat holding 96: 96 ÷ 24 = 4 — seat four. (c) Rosa's seat holding 15: 15 ÷ 3 = 5 — seat five, five stops. Each home-road divide is the out-road multiply's undo partner, and pointing was only legal because the tables were already drawn — the card's law in action.",
    ] },
    { ref: "B3", answer: [
      "(a) The crate sequence's first term is 24 — one crate's worth at seat one. (b) Rosa's pay first term is 3 — one stop's worth. (c) The smudged page's readable rows begin at 48: the honest entry says 'first term unknown — readable from seat two (assumed start 48 if the rows begin the stair)'. The first term matters because every walk starts there and every pure rule hangs from it: a borrowed start answers every seat one off, and an assumed start is a start labelled.",
    ] },
    { ref: "I1", answer: [
      "The weekend order: home-road — 144 ÷ 12 = 12 trays. The tenth tray both ways: out — 12 × 10 = 120 buns; home — 'which seat holds 120? 120 ÷ 12 = 10'. The two roads are undo partners, and the order form reads '144 buns = 12 trays' with its arithmetic shown, which is the market's version of a check that runs itself.",
    ] },
    { ref: "I2", answer: [
      "(a) 48 ÷ 6 = 8 — seat eight of the 6s; eight packs. (b) The running total: 6 + 12 + 18 = 36 bottles after three shipments. (c) The order form's 48 is a strip question — 'how many packs is 48 bottles?' asks about packs of one shipment's worth, answered by the strip's seat eight — while a running total that 'reached 48' would answer 'how much so far?'; and the 6s' running total never lands on 48 at all (its seats run 6, 18, 36, 60), which is the cousins' whole warning drawn in numbers.",
    ] },
    { ref: "I3", answer: [
      "(a) Seat nine: 3 × 9 = 27 coins, checked from seat eight: 3 × 8 = 24, then 24 + 3 = 27. Seat twelve: 3 × 12 = 36 coins, checked from seat eleven: 3 × 11 = 33, then 33 + 3 = 36. Both jumps survive their risers. (b) She banked 36: 36 ÷ 3 = 12 — seat twelve, twelve stops. The rule says nothing about a thirteenth stop that did not happen: the boundary belongs to the round, and an entry that predicts past it is betting on a delivery never made — the same fence the van's 300 kilograms always kept.",
    ] },
    { ref: "C1", answer: [
      "(a) 240 ÷ 24 = 10 — ten crates. (b) The weight seats as 8, 16, 24, ... — and the wall: 37 × 8 = 296 kg rides, but 38 × 8 = 304 kg is refused, because 304 − 300 = 4 kg over the limit. Seat 37 is the last seat the wall permits. (c) Two deliveries of half: 120 rolls = 120 ÷ 24 = 5 crates ride the first van — 5 × 8 = 40 kg, far inside the wall; the wall only bites near seat 37, and the honest entry writes both numbers: 'ten crates in two vans of five — 40 kg each, wall untouched.'",
    ] },
    { ref: "C2", answer: [
      "(a) The readable rows seat as positions 1, 2, 3 with terms 24, 48, 72 — first term 24 (readable at seat one, not assumed), step +24 demanded and holding at both readable pairs. (b) The stair, as far as evidence allows: seats 1-3 read 24, 48, 72; seats 4-5 are GAPS — predicted by rule at 72 + 24 = 96 and 96 + 24 = 120, and Chapter 6's neighbour walk will make those predictions proof. (c) 'Five rows totalling 120' is TOTAL-talk — the running total's question — while 'a fifth row holding 120' is STRIP-talk; and the two are different numbers: the strip's seat five is 120, but the running total's seat five is 24 + 48 + 72 + 96 + 120 = 360. The ledger must say which 120 it means, and the cousins' discipline is the whole answer: label the tables, and neither answers the other's question.",
    ] },
    { ref: "C3", answer: [
      "Dee's meaning, on both tables: seats make questions pointable — the pack strip seated lets anyone answer 'seat three?' (6 × 3 = 18) and 'which seat holds 54?' (54 ÷ 6 = 9) by pointing, out and home; the running total seated (6, 18, 36) lets anyone answer 'how much so far?' — and pointed questions get answered by anyone, under pressure, without re-deriving anything, which is what a two-row table is FOR. The one thing seats alone never give: a rule. Seating Rosa's legs (2.4, 1.8, 3.1) makes them perfectly pointable and perfectly lawless — the demand of Chapter 1 (pairs agreeing) is what decides facts from rules, and no straight row of seats can substitute for it. Tables point; tests decide.",
    ] },
  ],

};
