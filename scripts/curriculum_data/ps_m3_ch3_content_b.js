// Course 5 (ps) — Module 3 Chapter 3 content, part B: Lesson 2
// (the two questions, the position rule, both ways) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The two questions: climb to the next, jump to the Nth",
      paras: [
        "The seats are named; this lesson puts them to work. The climber's question and the jumper's question, the position rule that answers jumps with one multiplication, the table read both ways — and the running total standing beside the strip, which looks like the sequence's twin and is its cumulative cousin, and the two must never be confused.",
      ],
      concepts: [
        {
          term: "The climber's question — 'what comes next?'",
          what: "THE CLIMBER'S QUESTION is the step-walker's question: 'what is the NEXT term?' — one seat beyond the last known one. The crates: after 96 comes 96 + 24 = 120. The packs: after 18 comes 18 + 6 = 24. The float, downhill: after 25 comes 25 − 5 = 20. It is answered by walking one riser from the last term with the step — start nowhere else, jump nowhere else — and it is the right question exactly when the world asks for the next thing: the next crate racked, the next hour's stock, the next stop's bank. It costs one step and it answers one seat: the one after the last one you know.",
          why: "Because it is the sequence's most honest question and its most limited one. Honest: it uses only verified facts — the last known term and the checked step — and predicts exactly one seat beyond the evidence. Limited: it cannot leap. Asked 'what do ten crates hold?', the climber walks ten risers from the first term — 96 + 24 = 120, 120 + 24 = 144, 144 + 24 = 168, 168 + 24 = 192, 192 + 24 = 216, 216 + 24 = 240 — six honest risers from seat four, and every riser is a chance to slip. The market rewards the climber's honesty and then, immediately, asks the question the climber cannot afford.",
          where: "Every 'and then?' the market asks: the next rack, the next hour, the next stop, the next day's takings column.",
          connects: "Chapter 2's step rules (the climber is one of them, wearing seat-talk); the jumper's question (next concept: the leap the climber cannot make); Chapter 4 (the term rule — the jump made formal for the whole constant-step family).",
          how: "Run the climber three times, once per family: crates — after 120 (seat five) comes 120 + 24 = 144 at seat six; packs — after 30 (seat five) comes 30 + 6 = 36 at seat six; Rosa — after 12 (seat four) comes 12 + 3 = 15 at seat five. Three families, three risers, three answers — and notice the climber never once needed a position number above the LAST known seat, which is exactly its limit and its honesty.",
        },
        {
          term: "The jumper's question and the position rule — 'what stands at place N?'",
          what: "THE JUMPER'S QUESTION is the business question: 'what does the TENTH crate hold? What does stop TWELVE bank? What does the fridge order's nine packs carry?' — a far seat asked by number. The market's strips answer it by THE POSITION RULE: term = step × position — the crates' tenth seat is 24 × 10 = 240; Rosa's twelfth stop is 3 × 12 = 36; the nine-pack order is 6 × 9 = 54. The rule works for every strip whose first term is one step's worth (the crates: first term 24 = one crate) — and Chapter 4 will grow it into the full family rule that works for every start; here it retires the climb for every strip the market actually stocks.",
          why: "Because the climb is where counting costs the market its evenings: 'ten crates' climbed is six risers from a known seat and a chance to slip on each; 'ten crates' jumped is one multiplication and the times table doing what times tables exist to do. The jump is also self-auditing in a way the climb is not: a jump to seat ten can be checked by a jump to seat nine and one riser (24 × 9 = 216, then 216 + 24 = 240 — agreement), while a ten-riser climb buries a slip at riser four and lets it ride to the end.",
          where: "Every order form, every 'how many in N?' question, every far seat the market asks by number.",
          connects: "The times tables (the jump IS the table row); Chapter 2's skip counting (unmasked at last: the strip was the table all along); Chapter 4's term rule (the same jump, grown to serve every start).",
          how: "Answer Monday's three order questions by jump, and check each by one riser: ten crates — 24 × 10 = 240, checked from nine: 24 × 9 = 216, then 216 + 24 = 240. Twelve stops — 3 × 12 = 36, checked from eleven: 3 × 11 = 33, then 33 + 3 = 36. Nine packs — 6 × 9 = 54, checked from eight: 6 × 8 = 48, then 48 + 6 = 54. Three jumps, three checks, zero climbs.",
        },
        {
          term: "Reading both ways — position-to-term and term-to-position",
          what: "A seated table answers in BOTH directions. POSITION-TO-TERM is the jumper's direction: seat nine of the 6s — 6 × 9 = 54 bottles. TERM-TO-POSITION is the customer's direction: 'the fridge order is 54 bottles — how many packs?' — which seat holds 54? The 6s run 6 × 1 = 6, 6 × 2 = 12... the term 54 sits at seat nine, because 6 × 9 = 54 — and the honest reverse sentence is '54 ÷ 6 = 9, so nine packs.' The two directions are undo partners, exactly as Module 2 named them: multiply goes out, divide comes home; a table that can only be read one way is half a table, and the market's questions arrive from both.",
          why: "Because real questions are mostly reverse questions. Customers arrive with a TOTAL ('54 bottles') and want the count ('nine packs'); managers arrive with a TARGET ('36 coins banked') and want the stops ('twelve'); nobody walks up and asks for 'position nine of the six-times strip' — that is the seller's side of the table, and the buyer's side reads backwards. Reading both ways is also the first honest meeting with Chapter 6: a term whose position must be FOUND is a missing value walking the other direction, and the divide that answers it is the undo partner, doing what undo partners do.",
          where: "Every order ('how many packs for 54?'), every target ('how many stops for 36 coins?'), every 'how many of these make that?' the market runs.",
          connects: "The undo partnership (Module 2 — multiply out, divide home); the fair-share and grouping costumes (the divide side: 54 ÷ 6 = 9 is a grouping question wearing seat-talk); Chapter 6 (finding positions and finding terms are the same skill, aimed opposite ways).",
          how: "Run one fact down both roads: 'seat nine of the 6s' — out: 6 × 9 = 54 bottles. Home: 'which seat holds 54?' — 54 ÷ 6 = 9, seat nine. Then Rosa's road: 'stop twelve' — out: 3 × 12 = 36 coins; home: 'she banked 36 — how many stops?' — 36 ÷ 3 = 12 stops. Two families, both roads, four sentences — and every customer question the market asks is one of the four.",
        },
        {
          term: "The running total — the strip's cumulative cousin",
          what: "Beside every strip stands its RUNNING TOTAL — the list of partial sums — and the two must never be confused. The packs: the STRIP is 6, 12, 18, 24 (one pack, two packs, three packs, four packs); the RUNNING TOTAL is what has accumulated when you add the strip's terms as they come: 6, then 6 + 12 = 18, then 6 + 12 + 18 = 36, then 6 + 12 + 18 + 24 = 60. The strip's fourth seat says 24 bottles stand at seat four; the running total's fourth seat says 60 bottles have passed the counter across four shipments. Both are sequences; they answer different questions, and mixing them double-orders the market's fridge or halves it, depending on which way the mistake lands.",
          why: "Because the running total is not exotic — it is the tally sheet, the odometer, the takings column, the total-bottles line on every delivery note the market runs; it is the JOIN of everything so far, which is Module 2's most common job wearing a sequence's coat. And the confusion is a real one with real costs: 'the fridge needs 36 bottles' read against the strip (seat six, 6 × 6 = 36) instead of the running total (seat three, 6 + 12 + 18 = 36) is the difference between an order form that says six packs and a delivery schedule that only ever made three shipments — one fridge short or one fridge swamped, depending on which way the mistake lands. The honest page writes BOTH tables when both questions are live, labelled STRIP and RUNNING TOTAL, and never lets either answer the other's question.",
          where: "Every tally sheet, odometer, takings column and delivery note; the total line of every running count the market keeps.",
          connects: "Module 2's join (the running total is a chain of joins); the position rule (the strip answers by multiply; the running total answers by adding, seat by seat — different rules, different tables); Chapter 5's wonder number (the doubling strip's running total is where 1 + 2 + 4 + 8 grows teeth).",
          how: "Write both tables for three packs and read them side by side: STRIP — seat 1: 6, seat 2: 12, seat 3: 18; RUNNING TOTAL — seat 1: 6, seat 2: 6 + 12 = 18, seat 3: 6 + 12 + 18 = 36. Then answer the two questions that must not be confused: 'what stands at seat three?' — 18 bottles (the strip); 'how many bottles have arrived in all by seat three?' — 36 (the running total, and the Saturday stock — the market can tell the difference, and the page must too).",
        },
      ],
      figure: {
        file: "ps_m3_ch3_fig2_position.png",
        caption: "Figure 3.8 — The two questions and both roads: the climber's riser (96 + 24 = 120, one step from the last known seat) beside the jumper's leap (24 × 10 = 240, one multiplication to the far seat, checked by one riser from seat nine: 24 × 9 = 216, then 216 + 24 = 240); the both-ways panel — the 6s table read out (6 × 9 = 54) and home (54 ÷ 6 = 9, nine packs for the fridge order); and the cousins panel: the STRIP 6, 12, 18, 24 beside the RUNNING TOTAL 6, 18, 36, 60 with the warning stamped between them — different questions, different tables, never let one answer the other.",
        reading: [
          "Reading the picture: the left panel is two arrows over the same table — the climber's short riser from the last seat, the jumper's long arc over all the seats to the far one, both landing on honest numbers because each carries its own check.",
          "Read the middle panel as the two roads: out by multiply (6 × 9 = 54), home by divide (54 ÷ 6 = 9) — the undo partnership riding on seats, and the customer's question written on the home road, because that is the road customers actually arrive on.",
          "Use the right panel as the cousins: two tables side by side — strip over running total — with the Saturday stock 36 sitting at the running total's seat three (6 + 12 + 18 = 36) and the warning stamped between them: the strip answers 'what stands at seat N?', the total answers 'how much so far?', and neither answers the other.",
        ],
      },
      exercise: {
        title: "Exercise — Climb, jump, read home, mind the total",
        task: "Part one: answer by climb and then by jump, and check the jump with one riser: (a) what does seat eight of the trays hold? (b) what does stop ten of Rosa's pay bank? Part two: read both roads twice: (a) the 24s — seat four out, '96 rolls' home; (b) the 12s — 'which seat holds 60?' Part three: a delivery note's running total reads 90 bottles after three shipments. (a) Write the running total table. (b) What did shipment three carry, if shipments one and two carried 6 and 12? (c) Say which table answers 'how much so far?' and which answers 'what did this shipment carry?'",
        hint: "Part one: the climb needs the step (+12 trays, +3 pay); the jump is one multiplication — 12 × 8 and 3 × 10 — checked from the seat below. Part two: out by multiply, home by divide. Part three: the running total JOINS each shipment: 6 + 12 = 18 after two; the third shipment made the total 90, so it carried 90 − 18 = 72.",
        solution: [
          "Both ways, checked: (a) trays, seat eight — climb: 36 + 12 = 48, 48 + 12 = 60, 60 + 12 = 72, 72 + 12 = 84, 84 + 12 = 96 at eight... or jump: 12 × 8 = 96 buns, checked from seven: 12 × 7 = 84, then 84 + 12 = 96 — agreement, and the jump cost one multiplication where the climb cost five risers. (b) Rosa, seat ten — jump: 3 × 10 = 30 coins, checked from nine: 3 × 9 = 27, then 27 + 3 = 30. Agreement.",
          "Both roads, twice each: (a) the 24s — out: 'seat four is 24 × 4 = 96 rolls'; home: 'the term 96 sits at seat four, because 96 ÷ 24 = 4' — four crates hold 96. (b) the 12s — home question 'which seat holds 60?': 60 ÷ 12 = 5, seat five — and out again to check: 12 × 5 = 60. The out-road is the times table; the home-road is the undo partner; together they are the whole table.",
          "The running total, honestly: (a) RUNNING TOTAL — seat 1: 6, seat 2: 6 + 12 = 18, seat 3: 90 — and the honest table says so with its arithmetic shown: 18 + 72 = 90. (b) shipment three carried 90 − 18 = 72 bottles — the term at seat three of the STRIP is found by subtracting the running total's seat two from its seat three (or by its own strip rule, if one exists, which the strip 6, 12, 72 must answer honestly... read the shipments as they came: two friendly, one bulk — the page keeps both tables labelled). (c) 'How much so far?' is the RUNNING TOTAL's question; 'what did this shipment carry?' is the STRIP's — and the delivery note that lets one answer the other will short or swamp the fridge, which is the cousins' whole sermon.",
        ],
      },
    },
  ],

  terminology: [
    ["Sequence", "A list of numbers written in order, where each number has its own place — the places make the list what it is."],
    ["Term", "The number at a place in a sequence: in 24, 48, 72, the third term is 72."],
    ["Position", "The seat a term sits in: 72 sits at position three of the crate sequence."],
    ["First term", "The term at position one — the start, seated where all market starts sit."],
    ["Position table", "The sequence's home on paper: positions across the top, terms underneath, one seat per place."],
    ["Seat-talk", "The honest sentence forms: 'the term at position N is T' and 'the position of the term T is N' — both directions, always."],
    ["Climber's question", "'What comes next?' — answered by walking one step from the last known term; honest for one seat beyond the evidence."],
    ["Jumper's question", "'What stands at place N?' — answered by the position rule with one multiplication; the business question."],
    ["Position rule", "For the market's strips: term = step × position — the times table standing up straight, seat by seat."],
    ["Out and home", "The two reading roads of a position table: out by multiply (seat to term), home by divide (term to seat) — undo partners."],
    ["Reverse question", "A customer's question: arriving with a total and asking for the seat — which position holds this term?"],
    ["Running total", "The list of partial sums beside a strip: 6, then 6 + 12 = 18, then 6 + 12 + 18 = 36 — the tally, the odometer, the takings column."],
    ["Partial sum", "One seat of the running total: the join of every term so far."],
    ["Strip", "The term list itself — 6, 12, 18, 24 — as against its cumulative cousin, the running total."],
    ["Order", "The arrangement that makes a sequence: swap two entries and it is a different sequence, because the places make the numbers what they are."],
    ["Seat check", "A jump's cheap audit: jump to seat N, jump to seat N − 1, walk one riser — agreement means the leap was honest."],
    ["Card 3", "The position table: seat the numbers before you trust them, because a seated number answers by pointing."],
  ],

};
