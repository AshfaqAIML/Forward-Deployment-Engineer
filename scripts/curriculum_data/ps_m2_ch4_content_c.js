// Course 5 (ps) — Module 2 Chapter 4 content, part C: Lesson 3
// (the timeline and map solving, the chooser, Tool 4) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The line and the map solve: the cooler's clock, Rosa's shortcut, and Tool 4",
      paras: [
        "The bars are worked; this lesson aims the timeline and the map, gives the diagram chooser its final form, and mounts the fourth tool beside the first three.",
      ],
      concepts: [
        {
          term: "The timeline solving — the cooler's clock, laid out",
          what: "THE COOLER'S CLOCK is Module 1's famous morning, now drawn as a timeline and solved by distances: 7:35 promise crossed · 8:15 cooler dies, bottles at 12 degrees · 8:20 bottles into the chest · 9:00 depot van with ice · 10:00 the crowd. The timeline's questions were Module 1's facts: 'when was the promise crossed?' is the 40-minute distance BEFORE 8:15 — un-walked there, drawn here — (12 − 8) × 10 = 40 minutes back to 7:35; 'how long from death to crowd?' is the 105-minute distance forward (8:15 to 10:00); 'how long did the move take?' is the tiny 5-minute stretch between 8:15 and 8:20. Every sentence that was hard as words is a shaded stretch on the line — and the line also carries the morning's SCARIEST fact as geometry: the crowd at 10:00 sits a full 105 minutes from the death, but the promise was already broken 40 minutes BEFORE the death — the line shows both without emphasising either.",
          why: "Because the timeline is where schedules stop being abstract: Rosa's 81.5-minute chain, drawn as a line with six marks and the 11:00 van at the end, shows the 8.5 minutes of slack as a visible empty stretch — the number Chapter 2 computed, now visible to a customer, a manager, or a learner who distrusts subtraction. Incident timelines are the working world's version: '14:20 deploy · 14:33 first alert · 14:36 rollback decided' is the cooler morning wearing a pager, and the questions asked of it ('how long between deploy and first alert?') are the line's distances.",
          where: "Every project plan and incident review; every recipe with stages; every morning routine and every bus timetable ever argued with.",
          connects: "Working backwards (Chapter 3 — the 7:35 crossing was its un-walk; the timeline draws un-walks as leftward distances); the step chain (Chapter 2 — its links, drawn as marks); the aiming rule (the timeline is aimed when the unknown is a stretch).",
          how: "Draw the cooler's clock once, five marks, and read three answers off the line: 40 minutes before the death (the promise broken), 105 minutes from death to crowd, 5 minutes for the move. Then shade the stretch a question is about BEFORE computing it — the shading IS the choosing, the same way a bar's gap is.",
        },
        {
          term: "The map solving — Rosa's shortcut, priced",
          what: "ROSA'S SHORTCUT is the map's starring question, and it arrives the way working questions do: as a rumour with numbers. The cold-store behind the bakery is a new stop (Thursday's ice is collected there, not at the depot), and the map needs only three new arrows drawn to price the change: stall → cold-store 1.2 km, cold-store → depot 2.9 km, beside the old loop's stall → bakery 1.8, bakery → depot 3.1. Two loops, both drawn: the old — 2.4 + 1.8 + 3.1 = 7.3 km; the new — 2.4 + 1.2 + 2.9 = 6.5 km. The comparison bar's cousin, drawn in kilometres: the new loop is 0.8 km shorter, and at Rosa's 12 km an hour the saving is a drawn fact — 7.3 km costs 36.5 riding minutes, 6.5 km costs 32.5, and the shortcut buys back 4 minutes of Saturday for 0 minutes of money.",
          why: "Because route arguments are the working world's most expensive arguments and its cheapest to settle: the sentence version of Rosa's question takes a meeting; the map version takes a glance. The pricing habit — compare the loops, then repeat the rate over the winner — is exactly what delivery companies, field engineers and school-run planners do daily, and the map is the drawing that makes the settlement honest: no loop is defended by hope when both are drawn to the same scale with the same unit on every arrow.",
          where: "Every route plan and detour debate; every service area and warehouse pick-path; every network topology ever drawn on a whiteboard.",
          connects: "The comparison bar (the same trap's cure, drawn in km); the step chain (the loops ARE chains); Chapter 6 (estimation — the rough version: 'about 7 against about 6 and a half, call it a kilometre saved'), which checks the map's answer before the map is drawn.",
          how: "Price the shortcut once, drawn: old loop arrows 2.4 + 1.8 + 3.1 → 7.3 km; new loop arrows 2.4 + 1.2 + 2.9 → 6.5 km; comparison drawn as two arrows of different length; saved 0.8 km; at 12 km/h the old loop costs 7.3 ÷ 12 × 60 = 36.5 minutes, the new 6.5 ÷ 12 × 60 = 32.5 minutes — four minutes back, visible as geometry.",
        },
        {
          term: "The diagram chooser — which family, at a glance",
          what: "THE DIAGRAM CHOOSER is Module 1's face chooser, promoted to solving size, and it asks one question: WHAT IS THE UNKNOWN'S SHAPE? An unknown AMOUNT (how many, how much, how much is left, how many more) is a gap or a space → the BAR family. An unknown TIME (when, how long between) is a stretch → the TIMELINE. An unknown ROUTE or DISTANCE (which way, how far around) is an unpriced path → the MAP. Some questions wear two shapes — Rosa's shortcut is a map outside and a comparison bar inside — and the chooser's answer is BOTH, drawn together, the map for the routes and the bar for the verdict. The chooser runs before the drawing the way every chapter's chooser runs before its work: five seconds, at the door.",
          why: "Because the families are only three, and knowing three families turns 'should I draw something?' from a talent into a decision. The beginner's drawing failure is almost never bad boxes — it is the wrong family: timelines drawn for amount questions (marks that hold nothing), bars drawn for routes (slices that go nowhere). The chooser names the unknown's shape first, and the shape names the family, and the family names the operation — one five-second chain of pointing that replaces a paragraph of guessing.",
          where: "Every problem page's first five seconds; every meeting that starts with 'can we draw this?'; every exam question worth more than two marks.",
          connects: "Chapter 1's chooser (the pattern of choosing-at-the-door, now at its third size); the aiming rule (the chooser's verdict, drawn); Tool 4 (the label that carries them both).",
          how: "Run the chooser on three questions aloud: 'what did the buns take?' — an unknown amount → BAR (the smudge as a gap, Chapter 3's staircase drawn as a bar). 'When was the promise crossed?' — an unknown time → TIMELINE (the 40-minute stretch). 'Which way round is shorter?' — an unknown route → MAP (two loops, drawn). Three questions, three families, five seconds each.",
        },
        {
          term: "Tool 4 mounted — drawing diagrams, aimed",
          what: "TOOL 4 is DRAWING DIAGRAMS, and its label keeps the whole craft in one breath: 'Run the diagram chooser first: unknown amount → bar; unknown time → timeline; unknown route → map. Draw BEFORE the arithmetic, with the unknown as a gap, a stretch or an unpriced path — the drawing's shape chooses the operation. Label everything: units on every box, arrow and slice, Module 1's grammar. Audit at the end: the parts re-add to the whole. Use: whenever the words blur, the numbers pile up, or two plans must be compared. Cost: one rough drawing — thirty seconds with practice.' The label ends with the tool's quietest and largest promise: a drawing can be argued with, and a memory cannot.",
          why: "Because this tool is the one the other three lean on: chains are drawn as timelines when they get long; backwards walks start from drawn ends; comparisons that words trap are cured by bars. The shelf now holds four tools and they INTERLOCK — chooser for the operation, chain for the order, backwards for the far end, diagram for the shape — and the interlocking is the point: strategies on this shelf are not alternatives but neighbours, used together, one problem wearing several tools at once. Chapter 5 adds the fifth neighbour, and the module's craft is the neighbourhood.",
          where: "The shelf's fourth hook; every whiteboard in the learner's future; every problem page from tonight with a drawing beside the five lines.",
          connects: "Tools 1-3 (the interlocking shelf); Chapter 5 (tables — the diagram's columnar sibling, and the fifth tool); Module 4 (conditions choosing between drawn chains); Module 6 (modelling — where diagrams become models).",
          how: "Mount it tonight, label and all. Then say the shelf from memory, one clause each: chooser — name the job; chain — one job per step; backwards — undo in reverse and prove it forward; diagram — draw the unknown, aim before running. Four clauses, four tools, and one problem page tonight wearing all four: the five lines, the operation line, the chain, and now a drawing beside them.",
        },
      ],
      figure: {
        file: "ps_m2_ch4_fig3_line_map.png",
        caption: "Figure 2.12 — The line and the map solve: the cooler's clock as a timeline (7:35 crossed · 8:15 dies at 12 degrees · 8:20 moved · 9:00 van · 10:00 crowd — with the 40-minute broken-promise stretch and the 105-minute death-to-crowd stretch shaded); Rosa's shortcut priced on the map (old loop depot → 2.4 → stall → 1.8 → bakery → 3.1 → depot = 7.3 km, against the new loop stall → 1.2 → cold-store → 2.9 → depot, whole = 6.5 km — 0.8 km shorter, four riding minutes saved at 12 km/h); the diagram chooser's three verdicts; and Tool 4 mounted with its label beside Tools 1-3, three hooks waiting.",
        reading: [
          "Reading the picture: the left panel is the cooler's clock — five marks on one line, the two shaded stretches labelled with their questions, and the timeline's hardest truth drawn plainly: the promise broke 40 minutes before anyone noticed.",
          "Read the centre panel as the priced map: both loops drawn to the same scale, every arrow labelled in kilometres, the comparison drawn as the two loops' different lengths, and the saving stamped at the bottom — 0.8 km, four minutes.",
          "Use the right panel as the chooser and the shelf: three unknown-shapes with their three families, and Tool 4's label beside the first three tools. The chapter closes where the module's middle begins: four tools interlocked, three hooks waiting.",
        ],
      },
      exercise: {
        title: "Exercise — Line, map, chooser, shelf",
        task: "Part one: draw a timeline of your own morning — five marks, honest clock times — and read two distances off it that you did not know before drawing. Part two: price a route question on a map, real or invented: two loops, every arrow labelled, the comparison drawn, and the shorter loop's saving given in BOTH kilometres and minutes at 12 km an hour. Part three: run the diagram chooser on three questions from your week (one bar, one timeline, one map), and mount Tool 4 with its label before saying the shelf from memory — four tools, one clause each.",
        hint: "Part one: the two distances should SURPRISE you slightly — that is the timeline's signature. Part two: copy the shortcut's shape: same start, same end, different middles, one rate. Part three: unknown amount → bar; unknown time → timeline; unknown route → map.",
        solution: [
          "My morning's line, drawn: 6:50 wake · 7:15 dressed · 7:28 breakfast done · 7:41 out the door · 8:04 at the market. Two distances read: dressing took 25 minutes (6:50 → 7:15) — I had guessed 'about ten'; breakfast-to-door was 33 minutes (7:28 → 8:04) — I had never once measured the leaving-the-house chain. Both distances surprised me, and one of them (the 25-minute dressing) is a finding the words had been hiding for years: the timeline made it visible.",
          "My route question, priced: to the depot from the stall — the long way by the bakery: stall → 1.8 → bakery → 3.1 → depot = 4.9 km; the short way past the cold-store: stall → 1.2 → cold-store → 2.9 → depot = 4.1 km. Comparison drawn as two paths: the cold-store way is 0.8 km shorter; at 12 km an hour, 4.9 km costs 24.5 riding minutes and 4.1 km costs 20.5 — four minutes saved, same verdict as the loop question, because it IS the loop question with the depot end fixed. The map prices both, the drawing settles it, and no meeting is required.",
          "The chooser, run on my week: 'how much of the month's budget is left?' — unknown amount → BAR (gap in the slices). 'How long until the train, if I leave now?' — unknown time → TIMELINE (the stretch between now and the platform). 'Which shop run is shorter — market and bank, or bank and market?' — unknown route → MAP (two loops, arrows labelled). Tool 4, mounted with its label; the shelf, said from memory: chooser — name the job · chain — one job per step · backwards — undo in reverse, prove it forward · diagram — draw the unknown, aim before running. Four tools, four clauses, three hooks waiting for the module's second half.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The van bar, drawn twice: exact fit and visible room",
      setup: "Draw the van bar for two orders against the 300-kilogram rule, read each fit off the drawing before any column is summed, and audit both. Order one: 30 crates, 12 trays, 4 packs. Order two: 35 crates and 5 packs. Weights: crate 8 kg, tray 4 kg, pack 3 kg. Then answer, from the drawings: does one more tray fit order one? Does one more crate fit order two?",
      steps: [
        "Draw the whole: one long box, top line 300 kg — the rule, painted on the door and now on the board.",
        "Slices, order one, computed small and drawn large: crates 30 × 8 = 240 kg; trays 12 × 4 = 48 kg; packs 4 × 3 = 12 kg. The slices run edge to edge: 240 + 48 + 12 = 300, exactly — the fit is a FACT OF GEOMETRY before it is a fact of arithmetic, and the drawing refuses anything more by its own shape.",
        "One more tray on order one: the tray slice would grow by 4 kg and poke past the 300 line — refused by the picture, no sum needed. (The sum agrees, afterwards: 300 + 4 = 304 > 300.)",
        "Slices, order two: crates 35 × 8 = 280 kg; packs 5 × 3 = 15 kg. The slices stop at 295, with a visible strip of 5 kg between the plan's edge and the rule's edge — the room is drawn, not derived.",
        "The room's own decisions, read inside the strip: one more tray (4 kg) fits inside 5 kg of room; one more crate (8 kg) does not — the strip is too short, and the eye says so before the column does. The audit, both bars: 240 + 48 + 12 = 300 ✓ and 280 + 15 = 295 ✓ — the parts re-add, the drawings tell the truth, and the yard's verdicts (refusal, room, and room's limits) all arrived as shapes first.",
      ],
    },
    {
      title: "Worked example 2 — The stock bar and the comparison bar: one gap, one space",
      setup: "Thursday's rolls and buns: the stall opened with 120 rolls and 48 buns; by close, 96 rolls and 42 buns were sold. (a) Draw the stock bar for the rolls and solve the gap. (b) Draw the comparison bar for rolls sold against buns sold and solve the space. (c) Draw the bun leftovers against a 12-bun tray and say what the drawing finds. Audit every bar.",
      steps: [
        "The stock bar, rolls: whole 120 on top, slice 96 sold, gap '?' left. The gap sits in the slices — an unknown PART — so the operation is removal: 120 − 96 = 24 rolls left. The gap was the chooser: the drawing named the operation before the subtraction ran.",
        "The comparison bar, sold against sold: rolls 96 drawn long, buns 42 drawn short beneath, the space between their ends shaded and labelled '?'. The space is a measured difference — removal again, but of a different kind: 96 − 42 = 54 more rolls than buns sold. Two bars of different lengths cannot be added; the trap of Chapter 1 is structurally impossible to spring on this drawing.",
        "The bun leftovers against the tray: buns left 48 − 42 = 6, drawn as a short bar against the tray's 12 — the short bar is HALF the tray's length, and the drawing's finding is a unit finding: the leftovers do not fill one tray, so 'how many trays-full remain?' answers 'zero full trays and half of one' — the honest costume, chosen by the drawing, not by the words.",
        "The audit, three joins: 24 + 96 = 120 ✓ (the stock rebuilt); 42 + 54 = 96 ✓ (the long bar rebuilt from the short one plus the space); 6 + 42 = 48 ✓ (the buns' own whole). Three bars, three proofs, and every unknown tonight was first a gap, a space or a half-length — a shape, pointed at, before it was ever a number.",
      ],
    },
    {
      title: "Worked example 3 — Rosa's shortcut, priced on the map",
      setup: "The ice collection moves to the cold-store behind the bakery from Thursday. Old loop: depot → 2.4 km → stall → 1.8 km → bakery → 3.1 km → depot. New loop: depot → 2.4 km → stall → 1.2 km → cold-store → 2.9 km → depot. Rosa rides at 12 km an hour. Draw both loops on one map, price them in kilometres and in riding minutes, and give the saving. Then: with the stops still 45 minutes in all, and Rosa leaving at 9:30 against the 11:00 ice van, what does the shortcut do to the slack?",
      steps: [
        "Draw the map: three boxes for the old loop (depot, stall, bakery) with its three arrows, the cold-store added as a fourth box with two new arrows — every arrow labelled in kilometres, both loops drawn to the same scale so their lengths can be COMPARED as geometry.",
        "Price the old loop: 2.4 + 1.8 + 3.1 = 7.3 km; riding minutes = 7.3 ÷ 12 × 60 = 36.5. Price the new loop: 2.4 + 1.2 + 2.9 = 6.5 km; riding minutes = 6.5 ÷ 12 × 60 = 32.5. The comparison is drawn as the two loops' different lengths — 0.8 km shorter, before any rate is mentioned.",
        "The saving, both units: 0.8 km of distance; 36.5 − 32.5 = 4 riding minutes. At the same speed, distance saved and time saved tell one story — the map's verdict in the morning's two currencies.",
        "The new chain, total and slack: riding 32.5 + stops 45 = 77.5 minutes; leaving 9:30 → back at 10:47.5, against the 11:00 van — slack = 90 − 77.5 = 12.5 minutes, up from 8.5. The shortcut turned four riding minutes into four slack minutes, and the slack — Chapter 2's number — is now drawn as a visible empty stretch on the timeline.",
        "The audit: old loop 2.4 + 1.8 + 3.1 = 7.3 ✓ rebuilt from the map's arrows; new loop 2.4 + 1.2 + 2.9 = 6.5 ✓; the proof walk agrees — 10:47.5 + 12.5 = 11:00 exactly. The map priced the change, the timeline banked it, and the whole argument was settled by two drawings and one rate, before any sentence was built.",
      ],
    },
  ],

};
