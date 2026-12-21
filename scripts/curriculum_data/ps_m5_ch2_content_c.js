// Course 5 (ps) — Module 5 Chapter 2 content, part C: Lesson 3
// (fix it forward: the downstream walk and the error ledger) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — Fix it forward: the downstream walk and the error ledger",
      paras: [
        "Found and named is still not fixed. This lesson teaches the correction: why the fix must land at the source and never at the tail, how the fix must be walked downstream through everything that consumed the wrong number, and how the whole story is recorded in the error ledger — the check page's second element, and the difference between a market that learns and a market that only forgives.",
      ],
      concepts: [
        {
          term: "Fix the source, never the tail",
          what: "A wrong number poisons everything downstream of it — and invites a lazy fix: patch the FAR END to match the world, and the morning looks right. On ledger night, the lazy fix writes 231 over the total 247 and goes to bed. THE DISCIPLINE OF THIS LESSON: fix the SOURCE — the roll line's 79 becomes the card's 63 — and let every number downstream RECOMPUTE from the truth. The tail is a symptom; the source is the disease; and a patched tail buries the disease under a number that looks cured.",
          why: "Because a patched tail leaves the wrong line wrong — and the wrong line is tomorrow's input. Monday's order was built from the roll line's 79: patch the total, and Monday over-orders by 79 − 63 = 16 rolls anyway. The tail forgives the evening and poisons the week; the source fix costs one more minute at the ledger and buys the whole week. There is a rule of thumb in it: never correct a number whose fix ends at the page — correct the number whose fix ends at the SHELF.",
          where: "Ledger night (fix the line, not the total); the pay note (fix the note, not the memory of it); the order (fix the order, not the van load it produced).",
          connects: "The error arrow (the source is where the arrow begins); the downstream walk (next concept — the fix does not end at the source either); patching the tail (the anti-pattern, named in the terminology).",
          how: "Run both fixes on ledger night honestly. THE PATCH: total 247 scratched to 231, drawer agrees, bed. THE SOURCE FIX: roll line 79 re-read against the card, rewritten 63; the total recomputed, 63 + 96 + 72 = 231, agreeing with the drawer BY ARITHMETIC rather than by decree; and one more line — the ledger's Monday order — re-run before it bites, which is the next concept's whole subject.",
        },
        {
          term: "The downstream walk — every consumer of the wrong number",
          what: "THE DOWNSTREAM WALK is the fix's second half: after correcting the source, walk the corrected number through EVERYTHING that consumed the wrong one — every sum it fed, every order it priced, every decision it swung. On ledger night the roll line's 79 fed the total (recomputed), the takings report (rebuilt), and Monday's order (drawn from the false sold-count): each gets the true 63 walked through it, and each downstream number either survives the walk (unchanged, now honest) or changes with the source — the same spread as the mistake, but in truth's direction.",
          why: "Because a corrected number that stops at its own line is half a fix — the downstream numbers stay poisoned, wearing yesterday's error into tomorrow's decisions. The mistake flowed downhill automatically; the fix does not flow anywhere unless walked. This is the asymmetry every beginner learns the hard way: errors propagate for free, corrections cost a walk — and the walk's cost is exactly why the error ledger records who found it early, before the poison reached the week.",
          where: "Ledger totals to reports to orders; crate counts to load weights to wall checks; pay notes to envelopes to bank slips; any number that feeds a decision.",
          connects: "Module 4's chain rule (downstream is what the chain rule built: one step's output is the next's input — so a corrected output is a new hand-off that must be handed down); the error ledger (the walk's receipts, in writing); Chapter 5's freshness (a downstream number is only as fresh as its furthest source).",
          how: "Walk the 63 all the way: roll line 79 → 63 (the source). Total: 63 + 96 + 72 = 231, matches the drawer. Monday's order: the stock card's sold column now reads 63 sold, so the Monday need computes from the TRUE 81 left — not from the false 63 left that the ledger's world implied. The takings report: 231, initialled. The walk's last line goes in the ledger entry itself: 'walked: total, report, Monday order — all recomputed from 63.'",
        },
        {
          term: "The error ledger — the market's memory",
          what: "THE ERROR LEDGER is the check page's second element: a running record of every mistake the market catches, in five lines — the DATE, the FINDING (what was wrong, in numbers), the FAMILY, the FIX, and the PREVENTION (the change that makes the same mistake loud next time, or impossible). Its rule is old and stern: name the family, never the finder. The ledger's subjects are numbers and systems; the finder's prize is the entry's existence — proof the hunt ran — and nothing else is asked of anyone.",
          why: "Because a market without memory forgives the same mistake every week, at full price each time. The ledger is how a mistake is paid for ONCE and then owned — the prevention line turns each finding into a standing defence: the roll line gets read back against the card; the slip gets ticked on the page; the pay reads the sheet, not the list. Six months of ledger entries is a risk map of the whole stall, which is exactly what Dee's team reads first when something breaks at 3 a.m.",
          where: "The check page, second element; every team that gets better instead of merely older; Dee's incident reviews — the same five lines, in engineer's clothes.",
          connects: "The blameless rule (the ledger's culture, made structural); the trap deck (Chapter 3 — reasoning errors get the same treatment: named, carded, prevented); the prevention line (Module 4's done markers were receipts; the prevention is a receipt for the FUTURE).",
          how: "Write ledger night's entry: 'DATE — festival Saturday. FINDING — roll line read 79 where the card said 63; total said 247 against a drawer of 231. FAMILY — copied wrong (transcription). FIX — line re-read against the card, rewritten 63; total, report and Monday order walked downstream. PREVENTION — takings lines are read back against the card aloud before the total is drawn.' Five lines, no names, and Monday already safer than Saturday was.",
        },
        {
          term: "The blameless rule — systems catch, blame buries",
          what: "THE BLAMELESS RULE runs the whole chapter: hunts ask where and what kind, never who; ledger entries name families, not finders. Not because people are fragile — because blame is a bad hunter's tool: it narrows eyes (you re-check where you resented looking), it teaches finders to hide what they find (the next mistake becomes its finder's problem), and it mistakes the lesson's subject — a mistake found is a SYSTEM that failed to catch it, and blaming the person who last touched the system is a category error with a body count.",
          why: "Because the goal is a stall where mistakes surface at six o'clock in pencil, not at close of business in coin — and mistakes surface early only where surfacing is safe. Dee says it the engineer's way: you get the mistake reports your culture pays for. A blameless ledger is a standing bounty on bad news, and bad news caught early is the cheapest goods the market deals in.",
          where: "Every ledger entry, every hunt, every team; anywhere a mistake has ever been hidden for a day and cost a week.",
          connects: "Hunt before blame (Lesson 1's discipline, now structural); the error ledger (the record that makes blame unnecessary — the system remembers so nobody has to be an example); Chapter 3's trap deck (traps catch MINDS, not people: the same six traps catch everyone, which is why they get cards, not culprits).",
          how: "Watch the rule hold on the worst night: a festival ledger where BEN's own line was the wrong one. The entry reads 'roll line read 79 against the card's 63' — the finder's name is on the HUNT (Ben ran it), not on the mistake, and the next sentence is the prevention, not the apology. Monday, the read-back ritual runs because the ledger says so, not because anyone is being watched — the system caught, and everyone moved on.",
        },
      ],
      figure: {
        file: "ps_m5_ch2_fig3_fix.png",
        caption: "Figure 5.6 — Fix it forward: the left panel shows the patch — the total 247 scratched over to 231 to match the drawer, with the roll line's false 79 still standing and a Monday order box downstream glowing red, stamped PATCHES THE EVENING, POISONS THE WEEK; the right panel shows the source fix and the downstream walk — the roll line re-read against the card (79 → 63), the total recomputed as 63 + 96 + 72 = 231 agreeing with the drawer by arithmetic, and the walk's arrows continuing to the takings report and to Monday's order, each re-run from the true 63 and stamped WALKED; between the panels at the bottom, the error ledger's entry card: date, finding, family, fix, prevention — five lines, no names.",
        reading: [
          "Reading the picture: the left panel's scratched total is the fix that looks finished — and the red Monday box is the week it quietly costs; a patch ends at the page, and the page is not where mistakes bite.",
          "Read the right panel's arrows as the fix's real length: from the card through the line, the total, the report, and out to Monday's order — the same reach the mistake had, walked in the other direction.",
          "Read the entry card at the bottom as the chapter's promise: five lines and no names, and a prevention line that turns Saturday's sixteen coins into Monday's free read-back ritual.",
        ],
      },
      exercise: {
        title: "Exercise — Fix the festival takings report",
        task: "The festival takings report was drawn from the false ledger: 'Festival Saturday — takings 247 coins, takings per item 264, our best festival yet.' The truth: the roll line was 63, the drawer held 231, and the items count (144 + 96 + 24 = 264) was right all along. Part one: fix the report at its source and walk the fix to every sentence. Part two: write the error ledger entry in five lines. Part three: the prevention line suggests a read-back ritual — write the one-sentence ritual, and say which mistake family it makes loud.",
        hint: "Part one: which sentence consumed the false 79? The items sentence consumed 264, which never touched 79 — check each sentence's inputs honestly. Part two: five lines, no names. Part three: what ritual would have caught 63-becoming-79 at the moment of copying?",
        solution: [
          "The fix, walked: the report's source is the roll line (63, per the card and drawer) — so 'takings 247 coins' re-runs to 'takings 63 + 96 + 72 = 231 coins.' The items sentence (144 + 96 + 24 = 264 items) consumed nothing but the honest counts: it stands unchanged, now honest by arithmetic rather than by luck. The 'best festival yet' sentence consumed the total: 231 against the old ordinary Saturday's drawer — 231 still beats a normal morning, so the sentence survives the walk with a new number in it, and the report leaves the page true in every line.",
          "The ledger entry: 'DATE — festival Saturday. FINDING — roll line read 79 against the card's 63; report total said 247 against a drawer of 231. FAMILY — copied wrong (transcription). FIX — line re-read and rewritten 63; total, report and 'best yet' claim walked downstream to 231. PREVENTION — takings lines are read back against the card aloud, before any total is drawn.'",
          "The ritual: 'Every takings line is read aloud from the card, and a second ear confirms the number before the pen moves.' The family it makes loud: COPIED WRONG — a read-back catches the 63-becoming-79 at the moment of copying, which is the only moment it is cheap; afterwards it is a hunt, and a hunt is always more expensive than an ear.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The ledger night, finished",
      setup: "The drawer holds 231 coins; the ledger's total says 247; the roll line says 79; the card says 63 stocked-and-sold. Run the whole chapter on it: find, name, fix, walk, record.",
      steps: [
        "FIND: the posts — the drawer's 231, the card's 63 — stand outside the ledger and refuse the total. Test the middle: the bun line, vouched by the trays (48 of 96 stocked left unsold, so 48 × 2 = 96 coins): right. The juice line, vouched by the empty rack (24 × 3 = 72): right. The first wrong number is the roll line's 79; the last right number before it is the card's 63; the arrow is one hand-off long — card to ledger.",
        "NAME: the arithmetic around the false 79 is perfect — 79 + 96 + 72 = 247, honestly — and the difference (79 − 63 = 16) survives any redo. A true number, a false copy, perfect arithmetic around it: FAMILY — copied wrong, a transcription slip on the card-to-ledger hand-off.",
        "FIX: at the source — the line is re-read against the card and rewritten 63. Not the total: the total is a symptom, and patching it would leave the false 79 standing as Monday's input.",
        "WALK: the total recomputes — 63 + 96 + 72 = 231, agreeing with the drawer by arithmetic; the takings report re-runs at 231; Monday's order re-draws from the true 81 rolls left (144 stocked − 63 sold), not from the false 63 the error implied. Three downstream numbers, each re-handed the truth the chain rule demands.",
        "RECORD: the ledger entry, five lines — date, finding, family, fix, prevention — ending: 'takings lines are read back against the card aloud, before any total is drawn.' Sixteen coins found, named, fixed, walked and buried where they can never cost twice.",
      ],
    },
    {
      title: "Worked example 2 — The short-packed crate",
      setup: "Festival stock-take: the rule says six crates hold 6 × 24 = 144 rolls. The shelf count says 140. Nobody at the stall packed anything — so where does the hunt go? Find, name, fix, walk.",
      steps: [
        "FIND: the posts — the shelf itself, counted twice: 140. The chain — six crates received, the crate rule (24 from Module 3's deck, tested and stamped): 6 × 24 = 144. Drawer and chain disagree: the first wrong number is the 144, and the last right number is the count of crates — six of them, standing in the van, countable. The arrow is the CRATE RULE itself.",
        "NAME: the chain ran perfectly and read a world that moved: one crate came from Mr. Osei holding 20 rolls, not 24 — the count-road's arithmetic, 5 × 24 + 20 = 120 + 20 = 140, matches the shelf exactly. FAMILY — wrong input: the world's crate changed under a tested rule, and Module 3's warning stands behind the verdict: rules hold where tested, and a new supplier's crate is new fog.",
        "FIX: trust the count, this once — the count is the post; 140 goes on the card. But the fix is bigger than the number: the rule gets re-tested (Module 3's honest test, run forward: the next three crates are counted on arrival — 24, 24, 24 — and the rule earns its stamp back or loses it, honestly).",
        "WALK: the card's 140 walks downstream: Monday's order re-draws from 140 stocked − 63 sold — a true 77 left, not the false 81; the festival takings line, which priced sold rolls, never consumed the 144 and stands; the van load, which weighed six crates at 6 × 8 = 48 kilograms, survives — crates weigh 8 kilograms however many rolls they hold.",
        "RECORD AND PREVENT: 'FINDING — crate count 140 against the rule's 144; one crate held 20. FAMILY — wrong input (supplier's crate changed). FIX — card re-truthed to 140; rule re-tested on the next arrivals. PREVENTION — crates are counted on arrival, before the signature: a receiving step joins the flow page.' The missing step was the lesson all along: the stall trusted a hand-off it never checked.",
      ],
    },
    {
      title: "Worked example 3 — Rosa's pay note",
      setup: "The pay envelope says 48 coins — 3 × 16 stops, per the route list. Rosa's ticked sheet says 15: the sixteenth stop crossed out at midday, cancelled with a phone call. Find, name, fix — and decide who eats the 3 coins.",
      steps: [
        "FIND: the posts — the ticked sheet (15, the world as driven) and the envelope (48). The chain — the route list (16 stops) feeding the pay rule 3 × 16 = 48 — runs perfectly. The first wrong number is the route list's 16; the last right numbers are the sheet and the rule. The arrow is the list-to-envelope hand-off.",
        "NAME: the chain was perfect and its world moved — a stop died at midday and the list never heard. FAMILY — wrong input: a stale source feeding an honest rule. (Note what it is NOT: not an arithmetic slip — 3 × 16 = 48 is flawless — and not copied wrong — the 16 was copied truly from a list that had stopped being true.)",
        "FIX: the pay re-draws from the fresh source — 3 × 15 = 45 coins — and the list is corrected so tomorrow starts honest. The 3 coins: 48 − 45 = 3 coins were overpaid, and the blameless rule decides who eats them — nobody: the SYSTEM eats them, once, and the prevention pays the difference back forever.",
        "WALK: the envelope's number (45), the pay ledger (48 → 45, initialled), next week's opening balance (adjusted by the 3 the ledger now knows about), and the route list itself (15 completed stops, one cancelled, noted). Four consumers, all re-handed the truth.",
        "PREVENT: 'Pay is drawn from the ticked sheet, never from the route list — the sheet is the world as driven; the list is only the plan.' The prevention is Chapter 1's anchor rule made structural: the freshest source outranks the proudest one, and envelopes follow sheets, forever.",
      ],
    },
  ],

};
