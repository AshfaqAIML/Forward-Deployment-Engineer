// Course 1 (lit1) — Module 4 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the acts, the bin, and the layers, tested from performing to diagnosing to designing the household's safety. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. State the copy-versus-move distinction exactly, with the keys for each, and one honest use of each.", hint: "Copy: the file twice — the original stays, the duplicate frozen at its moment (Ctrl+C/V; backups, sending, experiments). Move: the file once, elsewhere (Ctrl+X/V; filing, gathering, reorganising)." },
      { q: "B2. Name the three multi-select moves and the one habit that must ride with all of them.", hint: "Click the first; shift-click the last (the run); Ctrl-click the stragglers; Ctrl+A (everything — carefully). The habit: the count read aloud before the act." },
      { q: "B3. What is the bin, what can it do, and what are its two honest limits?", hint: "The recovery room: deleted parcels wait whole and restorable. Limits: this keeper's deletions only (a stick's delete may skip it), and temporary — emptied by hand or schedule, after which the parcel is truly gone." },
    ],
    intermediate: [
      { q: "I1. A family member dragged the tree to the stick and the tree is now 'empty'. Diagnose both possibilities, give the fix for each, and say which habit would have caught it in the act.", hint: "Either the stick-drag moved (the tree is on the stick — move it back, re-copy deliberately) or the tree was deleted (the bin — restore). The habit: the both-ends check at the act — origin and destination read before the hand left the mouse." },
      { q: "I2. The batch rename: describe the ceremony for ten photographs (multi-select, F2, the household numbering), name the craft rules that still apply, and say what the family reads after.", hint: "Multi-select, F2, the family label typed ('park-visit-2026-02-15'), the household numbers (1)-(10). The rules: plain words, the ISO date, the extensions intact (labels change, types never). After: the family read — labels sorted, the story in order." },
      { q: "I3. Sort the four accidents into the safety layers and give each remedy: 'the file mis-dragged this second'; 'the letter deleted Tuesday, regretted today'; 'the keeper drowned in January'; 'the rename misfired a minute ago'.", hint: "Undo (the second): the mis-drag, the rename. The bin (the week): Tuesday's delete — restore. The copies (the disaster): the drowned keeper — and only the copies. The household that knows the layers never confuses them." },
    ],
    challenging: [
      { q: "C1. The family member proposes: 'the bin is enough backup — everything deleted comes back.' Correct the claim with the bin's two limits and the layer it actually occupies, and say what Chapter 7's copies add that the bin cannot.", hint: "The bin is the recent past's room: this keeper's deletions only, and temporary (emptied by hand or schedule — truly gone after). The copies: independent keepers, off-site, surviving the bin's emptying, the stick's loss, and the keeper's death. The bin restores Tuesday; the copies survive January." },
      { q: "C2. Design the household's safe-handling policy as five rules, each justified in the chapter's vocabulary, covering: the copy-before-experiments rule, the count-and-both-ends habit, the rename-don't-re-create rule, the stick's ejection, and the bin's schedule.", hint: "One rule per habit: the risky act runs on the duplicate; the count read, both ends confirmed; one parcel, better label; the tray icon's permission before any pull; the bin emptied quarterly with the hour — never in panic." },
      { q: "C3. Essay: the five acts as the clerk's toolkit, learned whole — connect Chapter 1's five-act promise to this chapter's delivery, tell the layered safety as the architecture beneath the acts, and lay the road (the addresses, the guarantees). End with the rule of acts as the household's sentence.", hint: "Chapter 1's clerk promised create-organise-copy-move-rename-delete; Chapters 2-5 delivered. The layers: undo, the bin, the copies — each depth its tool. The road: Chapter 6 the addresses, Chapter 7 the guarantees. The sentence: one act, one intent, both ends confirmed — and the copies beneath, for everything else." },
    ],
  },

  revision: [
    "The distinction every safe act depends on: copy is the file twice (the original stays; the duplicate frozen at its moment — which is what backups are); move is the file once, elsewhere (the origin shrinks, the destination grows, no versions born).",
    "The copy ceremony: Ctrl+C then Ctrl+V (or the drag to another keeper, which copies by default) — the original untouched, the duplicate at its address, both ends read.",
    "The move ceremony: Ctrl+X then Ctrl+V (or the same-keeper drag) — one parcel at a new address; the both-ends confirmation every time, and the moved parcel opened once (survived bit for bit).",
    "The multi-select is the engine: click the first, shift-click the last (the run), Ctrl-click the stragglers, Ctrl+A (everything — carefully); the count read aloud before any family-scale act.",
    "The batch rename: multi-select, F2, the family's label typed, the household numbers them — the craft at family speed, with the extensions intact and the labels read after (the story in order).",
    "Deleting sends the parcel to the bin — the recovery room: whole, restorable, right-click Restore walks it home. The bin is temporary (emptied by hand or schedule) and keeper-specific (a stick's delete may skip it).",
    "The emptied parcel is truly gone: no undo, no bin-within-the-bin — which is why the unique parcels' copies (Chapter 7) exist before any emptying could matter, and why the bin is emptied on schedule, never in panic.",
    "The stick's copy finishes at the eject: the tray icon, the machine's permission awaited — pulling mid-write is how copies die. Module 2 Chapter 6's safe-removal lesson, at the moment it pays.",
    "Undo (Ctrl+Z) is the one-step regret: the freshest second, used immediately — real, limited (one step or a few, gone with the window), and never a strategy.",
    "The layered safety: undo for the freshest second; the bin for the recent past; the copies (Chapter 7's 3-2-1) for everything else — the household that knows the layers never confuses them.",
    "The safe-handling rules: copy before experimenting (the risky act runs on the duplicate); one act, one intent, both ends confirmed; rename, don't re-create (one parcel, better label — two versions of one letter is a mystery born).",
    "The rule of acts, as the household's sentence: one act, one intent, both ends confirmed — and the copies beneath, for everything else.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the deployment's file operations are the five acts under pressure — the client's data copied before any migration touches it (copy before experimenting, at contractual scale), the moves confirmed both ends (the origin's counts reconciled), the deletes named and logged (the bin's schedule made formal), and the layered safety expressed as backups that outlive every recovery room. The FDE's first rule at a client site is this chapter's first rule: copy before experimenting.",
    "Programming: version control IS this chapter at professional scale — every commit is a copy (the frozen moment, exactly as taught), every branch is a parallel tree, every merge is a confirmed both-ends, and the undo is 'revert' with the same honest limits. The programmer who learned copy-versus-move here reads a repository's safety model as furniture.",
    "Data work: the analyst's cardinal rule is copy before transforming — the raw data never touched (the original on the shelf), every transformation run on duplicates, and the deletes named and logged. The multi-select and the batch rename are the data wrangler's daily furniture, and the bin's limits are why the raw folder is backed up before any cleanup runs.",
    "AI: AI-assisted work multiplies the acts — generating variants (copies), reorganising outputs (moves), renaming the keepers (labels) — and the discipline holds at generation speed: the risky generation runs on copies, the keeps are deliberate acts with named reasons, and the churn is held by the anti-churn rule (Chapter 3's). The household that learned the acts here will run AI tools as a clerk, not as a gambler.",
    "Your next step in this course: the acts are in the hands and the layers are known — Chapter 6 reads the tree's addresses: paths, the routes that make any file's location writable on paper and followable by a stranger (the deep tree made writable). Chapter 7 guarantees the tree: the three copies, the tested restore — Module 2's promise, made whole. Then the world: the next module takes the family online, where the craft is practised weekly at full scale.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "Copy: the file, twice. The original stays exactly where it was; a perfect duplicate appears at the chosen address — frozen at its moment (later edits do not follow). Keys: Ctrl+C, Ctrl+V. Honest uses: backups (Chapter 7's copies ARE this act, by rhythm), sending (the next module's attachments), safe experiments (the risky act runs on the duplicate).",
        "Move: the file, once, elsewhere. The same parcel at a new address — the origin's list shrinks, the destination's grows, and nothing is duplicated. Keys: Ctrl+X, Ctrl+V (or the same-keeper drag). Honest uses: filing (the gather), reorganising (the quarterly's approved changes), gathering the fleet's uniques.",
        "The distinction's weight: every disaster in the acts' territory is one act mistaken for the other — the copy-that-meant-move births a dozen versions; the move-that-meant-copy empties the tree. The keys said aloud at the act, and the both-ends check, keep the acts what they were intended to be.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The three moves: click the first file, then shift-click the last — the whole run between them selects; Ctrl-click the stragglers — each click adds or removes one; Ctrl+A — everything in the open folder (carefully, in known folders only).",
        "The riding habit: the count, read aloud before the act — the explorer says the number ('12 selected'), and the act runs only when the count and the intent agree. The multi-select's power is the misfire's danger (a family moved, renamed, or deleted that the family never chose) — the count is the cheap check that makes the power safe.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The bin: the recovery room — deleted parcels wait there whole and restorable; right-click, Restore, walks the parcel home to the address it left.",
        "The two honest limits: it is keeper-specific (it holds what was deleted from this keeper's folders — a USB stick's delete may skip the bin entirely; the stick is too small to keep a waiting room), and it is temporary (emptied by hand or by the household's schedule — and the emptied parcel is truly gone: no undo, no bin-within-the-bin). The bin is the recent past's room; Chapter 7's copies are the room that survives everything.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Possibility one — the drag moved: some households' stick-drag relocates when the modifier key is released mid-drag; the tree now lives on the stick, whole. The fix: the tree is not lost — move it back (Ctrl+X on the stick's tree, open the keeper, Ctrl+V), verify both ends, and then perform the backup as a deliberate COPY (Ctrl+C this time — the distinction, now felt in the family's own incident).",
        "Possibility two — the tree was deleted: the family deleted rather than moved (a selection misfire), and the tree is in the bin. The fix: open the bin, restore the tree (right-click, Restore — the parcels walk home whole), verify the counts, and re-do the copy properly.",
        "The habit that catches it in the act: the both-ends confirmation — origin and destination read before the hand leaves the mouse ('the tree still there AND the stick filling? — copy; the tree gone and the stick full? — move'). At family scale, the count is read too ('1 folder copied'). The misfire caught at the act costs ten seconds; discovered an hour later it costs the diagnosis — and this question is the diagnosis, taught in advance.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The ceremony: the ten photographs multi-selected (click the first, shift-click the last — '10 selected' read aloud); F2 (or right-click, Rename); the family's label typed — 'park-visit-2026-02-15' — and Enter; the household numbers the copies automatically ((1) through (10)), and the extensions stay intact throughout (the batch edits labels; types never move).",
        "The craft rules that still apply: plain words that say the story (the park visit — the camera's IMG_2041 said a number); the ISO date (the day, big to small — sortable in every list); versions by dates, never by 'final' (the numbering is the household's, and the date is the family's).",
        "What the family reads after: the renamed family, sorted by name — the labels in order, the story told ('park-visit-2026-02-15 (1)' through '(10)'), the extensions all .jpg (the types never moved), and the finder's test passed: in a year, 'park-visit-2026' finds the whole family. One ceremony where ten would have been patience — and the honesty kept.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "'The file mis-dragged this second' — undo (the freshest second): Ctrl+Z immediately, the parcel walks back, both ends confirmed after. The layer's whole territory is the second; the immediate use is what makes it work.",
        "'The letter deleted on Tuesday, regretted today' — the bin (the recent past): undo's memory has passed (days of acts since), so the recovery room is the answer — the bin opened, the letter restored (right-click, Restore), the return confirmed. The bin's limit named while restoring: it holds until emptied — and the quarterly hour is when that happens.",
        "'The keeper drowned in January' — the copies (Chapter 7's 3-2-1): and ONLY the copies. Undo and the bin drowned with the keeper — they are the keeper's own memory; the copies live on other keepers (the second media, the off-site vault) precisely so that this accident has an answer. The tested restore (Chapter 7's proof) is what turns the copies from an idea into the household's guarantee.",
        "'The rename misfired a minute ago' — undo (the freshest minutes): Ctrl+Z returns the old label; and if the minute has passed, the rename ceremony redoes it (a rename is its own undo — the same act, reversed deliberately). The sort's lesson: the layers match the depths, and the household that knows the depths never wastes the wrong tool on the right accident.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The bin's two limits, stated: it is keeper-specific (it holds what was deleted from this keeper's folders — a stick's delete may skip it, and the bin certainly does not follow the fleet), and it is temporary (emptied by hand or by the household's schedule — and the emptied parcel is truly gone: no undo, no bin-within-the-bin). The layer the bin occupies is the recent past: Tuesday's regretted delete, restored today. That is its whole job, and it does it well.",
        "What the claim misses: 'everything deleted comes back' is true only until the emptying — and the emptying is part of the bin's design (a bin that never empties is a shoebox with a lid). The family's unique parcels deleted on the same afternoon as the emptying are gone by the line's own rule: the only copies in the world, destroyed.",
        "What Chapter 7's copies add that the bin cannot: independence (the copies live on other keepers — the second media and the off-site vault — and do not drown, empty, or get tidied with the original), permanence (a copy from last month holds last month's truth, whatever the bin did), and coverage (the copies protect against the keeper's death, the stick's loss, and every emptied bin — the bin protects against one hour's regret on one keeper). The correction, as the household's sentence: the bin restores Tuesday; the copies survive January. The bin is the first layer of regret; the copies are the last layer of loss.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Rule one — copy before experimenting: any act the family is unsure of runs on a duplicate (the copy made deliberately, the experiment performed on it, the original never leaving the shelf). (Reason: the undo of last resort, built before the risk — the original is the one thing no accident can touch.)",
        "Rule two — the count and both ends: every family-scale act begins with the count read aloud ('12 selected' — is 12 right?) and ends with the both-ends check (origin minus, destination plus — or, for copies, both intact and the duplicate present). (Reason: the multi-select's power is the misfire's danger; the misfires are caught at the act, where fixing costs seconds.)",
        "Rule three — rename, don't re-create: a better label is the rename ceremony; the re-created file is refused (two versions of one truth is a mystery born). (Reason: the version problem is the keeper's most expensive disease, and its cure is one parcel, one truth, one address.)",
        "Rule four — the stick's ejection: every stick and drive copy finishes at the tray icon — eject, the machine's permission awaited, the pull after. (Reason: the write finishes after the bar; the pull mid-write is how copies die — and Chapter 7's second copy lives on exactly such sticks.)",
        "Rule five — the bin's schedule: the bin is emptied quarterly, with the hour, deliberately — never in panic, never 'to clean up'. (Reason: the bin is the recent past's room — emptied on the family's schedule, the emptied parcels truly gone, and the copies standing beneath so that even the emptied bin is survivable.)",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The promise, and the delivery: Chapter 1's office clerk performed five acts on every paper — create, organise, copy, move, rename, and delete — and promised a machine equivalent for each. The course delivered them in order: the create and the organise in Chapters 2-3 (the tree, built and filled), the labels in Chapter 4 (the rename's craft), and this chapter the rest — copy (the file, twice, frozen at its moment), move (the file, once, at a new address), the batch rename (the craft at family speed), and delete (to the bin, the recovery room). The multi-select is the engine that made the acts family-scale, and the both-ends habit is what made them safe — Chapter 3's gathering, seen now as this chapter's move, run at speed.",
        "The architecture beneath: the acts are innocent; the accidents come from the habits around them — so the safe-handling rules ride with every act (copy before experimenting; one act, one intent, both ends; rename, don't re-create), and the layered safety stands beneath the rules: undo for the freshest second (the mis-drag caught in the keystroke), the bin for the recent past (Tuesday's delete, restored today), and the copies for everything else (the drowned keeper of January — the layer only Chapter 7 can build). The household that knows the layers never confuses them, and never trusts one to do another's job.",
        "The road, and the sentence: two chapters finish the craft. Chapter 6 reads the tree's addresses — paths, the routes written on paper and followed by strangers, so the deep tree is writable and the family's knowledge travels. Chapter 7 guarantees the tree — the three copies (the keeper, the second media, the off-site vault), the tested restore that proves them, the rhythm that keeps them current: Module 2 Chapter 4's promise, made whole. And the next module takes the family online, where the roads deliver new parcels weekly into a tree whose craft is complete. The household's sentence, earned by five acts and two chapters still to come: one act, one intent, both ends confirmed — and the copies beneath, for everything else.",
      ],
    },
  ],

};
