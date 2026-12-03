// Course 1 (lit1) — Module 4 Chapter 5 content, part A.
// Chapter: "Copying, Moving, Renaming and Deleting Files" (Module 4 —
// Working with Files and Folders). Chapter 5 of 7 — the five clerk-acts.
// Arithmetic in scripts/lit1_m4_math_check.py (act counts).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Working with Files and Folders",
    chapter: "Copying, Moving, Renaming and Deleting Files",
    coverTitle: "Copying, Moving, Renaming and Deleting Files",
    coverMeta: [
      "Module 4 — Working with Files and Folders · Chapter 5 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-4 — the parcels, the tree, the labels",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 4, Chapter 5: Copying, moving, renaming and deleting files · FDE Academy",
    intro: {
      para: "Chapter 1 named the office clerk's five acts — create, organise, copy, move, rename, and delete — and promised that every one has a machine equivalent. Chapters 2-4 taught the first two (the folders and the labels). This chapter teaches the rest, formally and at speed: copying (the file, twice), moving (the file, once, elsewhere), renaming in batches (the label's craft, at tree scale), and deleting (the bin as the recovery room — with the restore that proves it). The multi-select is met as the engine that makes the acts fast, and undo is named honestly: the household's one-step regret, useful and limited.",
      para: "The chapter's centre is the distinction every safe act depends on: copy versus move. A copy is the file, twice — the original stays, a perfect duplicate appears elsewhere, frozen at its moment (which is exactly what backups are). A move is the file, once, at a new address — the origin's list shrinks, the destination's grows, no versions are born. Every gathering drag of Chapter 3 was a move; every backup copy of Chapter 7 will be a copy; and the beginner's disasters come almost entirely from doing one when meaning the other. The chapter teaches the keys, the tells, and the confirmation habits that make the difference permanent in the hands.",
      para2: "Deleting gets its full honest treatment here: the bin is the recovery room — deleted parcels wait there whole and restorable, until the bin is emptied (or its schedule empties it), at which point the parcel is truly gone. The bin's limits are named (it holds this keeper's deletions; a stick's delete may skip it; the room is temporary), and the real safety net is named too: the copies of Chapter 7 — because a household that trusts the bin alone trusts one room to hold everything it has ever regretted.",
      para3: "Three lessons carry the chapter. Lesson 1 teaches the two great acts: copy and move, with the multi-select as the engine. Lesson 2 completes the five: renaming in batches, deleting and the bin, the stick and safe removal, and undo. Lesson 3 states the safe-handling rules (copy before experimenting, one act one intent, rename don't re-create) and the module's road.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The acts' vocabulary — copy, cut, paste, multi-select, the bin, restore, eject, undo — is the clerk's working vocabulary; Chapter 7's backups assume every word.",
    workedIntro: "The worked examples perform the acts until they are boring: one afternoon, all five acts, narrated on the family's real tree; the tree copied to the stick (the backup rehearsal, with safe ejection); and the accident recovered — a deleted folder walked home from the bin.",
  },

  objectives: [
    "State the copy-versus-move distinction exactly — copy: the file twice (the original stays; the duplicate frozen at its moment); move: the file once, at a new address — and choose the right act for the job.",
    "Copy files deliberately (Ctrl+C, Ctrl+V; or drag between keepers, where the household copies by default) and verify the copy both ends — the original intact, the duplicate at its address.",
    "Move files deliberately (Ctrl+X, Ctrl+V; or drag within the keeper) with the both-ends confirmation, and gather whole families at speed with the multi-select (click, shift-click, Ctrl-click, Ctrl+A).",
    "Rename in batches — the label's craft applied to whole families — and never rename by re-creating the file.",
    "Delete to the bin, restore from the bin, and state the bin's honest limits (this keeper's deletions; temporary; emptied by hand or schedule) — with Ctrl+Z as the one-step regret, used immediately.",
    "Copy to a USB stick and eject it safely (the tray icon, eject) — Module 2 Chapter 6's safe-removal lesson, applied to the fleet.",
    "Apply the safe-handling rules: copy before experimenting, one act one intent, rename don't re-create — and say why Chapter 7's copies are the real safety net beneath the bin.",
  ],

  familiar: {
    paras: [
      "The office clerk's desk has five tools, and the craft is knowing which one the moment needs. The photocopier makes a copy — the original stays in the folder, the duplicate goes where the work needs it (the archive, the post) — and the duplicate is a photograph of this morning: if the letter is edited tomorrow, the archive's copy holds yesterday's truth, which is exactly what an archive is for. The courier moves the original — one paper, a new drawer; nothing is duplicated, nothing is lost, and the clerk confirms both ends (the old drawer empty, the new drawer full) because a courier who does not look is not a courier.",
      "Now the label writer and the shredder, because the clerk's tools have moods. The label writer changes what a paper says about itself — the paper is the same paper, the tab is new; the clerk never re-types a whole letter to change its label (that is how two versions of one letter are born, an hour apart, both 'the real one'). The shredder is the last tool and the most respected: papers into the shredder are gone — the office's rule is that the shredder is used deliberately, on named papers, for named reasons, and the pending tray sits between the folder and the shredder: nothing is shredded the day it is removed from a drawer. The pending tray is the bin's likeness, and its rule is the bin's.",
      "And one likeness for undo, honest as the tool itself: the clerk's eraser takes back the last stroke — one stroke, sometimes two. It does not take back the morning. The household that works carefully (copies before experiments, both ends confirmed) rarely needs the eraser; the household that relies on it learns its limits the hard way. The eraser is for the moment the mistake is seen — and the copies (Chapter 7's subject) are for everything else.",
    ],
    transition: "We begin with the distinction everything depends on: copy, versus move.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Copy and move: the two great acts",
      paras: [
        "Everything this chapter teaches rests on one distinction, and the lesson gives it a full room: copy (the file, twice — the original stays; the duplicate appears, frozen at its moment) and move (the file, once — a new address, no duplicates born). The ceremony for each is taught with its keys and its drag form, the multi-select is met as the engine of speed, and the both-ends confirmation becomes the hands' habit.",
      ],
      concepts: [
        {
          term: "Copy versus move — the distinction, stated exactly",
          what: "Copy: the file, twice. The original stays exactly where it was; a perfect duplicate appears at the address you chose — bit for bit the same, and frozen at its moment (edit the original tomorrow, and the copy holds today — which is what backups are, done on purpose). Move: the file, once, elsewhere. The same parcel at a new address — the origin's list shrinks, the destination's grows, and nothing is duplicated. The household's default tells them apart for you: dragging within one keeper moves; dragging to a different keeper (the USB stick, another drive) copies by default — because a courier between buildings photocopies first and lets you shred the original yourself.",
          why: "Because every disaster in this chapter's territory is one act mistaken for the other. The gather that meant to move but copied (the family now owns two versions of every letter — the version problem born by the dozen); the backup that meant to copy but moved (the 'backup' emptied the original — the family's files now live on one stick); the tidy-up that meant to copy and moved (the tree's branch gone from its home). The distinction is also the module's spine in miniature: copies are Chapter 7's whole philosophy (perfect, independent, frozen at their moment), and moves are Chapter 3's gathering (one parcel, one address, findable).",
          how: "Feel the difference once, deliberately, with the both-ends check. Copy: right-click the file, Copy; open another folder; right-click, Paste — the original still there, the duplicate here, two parcels. Move: drag the file to another folder in the same keeper — the origin's list shrinks by one, the destination grows by one, one parcel. Read both ends aloud the first five times; the hands learn the acts, the eyes learn the confirmation — and the acts never surprise again.",
          where: "Every act in the keeper; every copy to the fleet (the stick, the card); every gathering and backup to come.",
          connects: "Chapter 3's gathering was this lesson's move, met early; Chapter 7's backups are this lesson's copy, done by rhythm; and the safe-handling rules (Lesson 3) are the distinction, made into habits.",
        },
        {
          term: "Copying deliberately — the ceremony and the frozen moment",
          what: "The copy ceremony, in keys: click the file (or multi-select the family), Ctrl+C (copy — the household remembers the selection), open the destination, Ctrl+V (paste — the duplicate appears at the chosen address). In drags: dragging to a different keeper copies (the stick, the external drive); dragging within one keeper copies only when the Ctrl key is held (the household's rule: same-keeper drags move, keyed drags copy — Chapter 1 of the tells). The ceremony's confirmation is the both-ends read: the original intact (never touched), the duplicate present at its new address, with the copy's date saying the moment it was made.",
          why: "Because the copy is the safe act — the act you can always afford. The beginner's fear ('will copying disturb the original?') is answered by the model: copying writes a new parcel and leaves the old one untouched; nothing moves, nothing changes, nothing is at risk. The frozen moment is the copy's gift and its limit, both worth naming now: the copy will not follow later edits (a copy from Monday does not hold Wednesday's changes — which is the archive's purpose and the version trap's edge). And the copy is the safe-experiments rule's engine (Lesson 3): the risky act runs on the copy, and the original never leaves the shelf.",
          how: "Run one ceremony for each purpose, named aloud. The backup copy: the family's photographs copied to the stick (Ctrl+C, open the stick, Ctrl+V, both ends read, the progress bar watched for the heavy cargo — Chapter 1's ladder at work). The experiment copy: the letter copied into a scratch folder, the risky edit performed on the duplicate, the original never touched. The sending copy: the file copied to a sending folder (the next module's attachments will formalise this). Three copies, three purposes — and the frozen moment understood in each.",
          where: "Every backup (Chapter 7), every experiment, every send; the fleet's keepers.",
          connects: "Chapter 7's 3-2-1 copies are this act, by rhythm; Chapter 1's copies-and-originals lesson is this concept's theory; and Lesson 3's copy-before-experiments rule is its discipline.",
        },
        {
          term: "Moving deliberately — the ceremony and the both-ends habit",
          what: "The move ceremony, in keys: click the file (or multi-select), Ctrl+X (cut — the household marks the parcel for relocation; it stays visible at the origin until pasted), open the destination, Ctrl+V (paste — the parcel relocates; the origin's copy is removed). In drags: dragging within one keeper moves (the Chapter 3 gathering's everyday form). The ceremony's discipline is the both-ends confirmation, performed every time until it is reflex: the origin's list shrank by exactly the moved count, the destination's grew by exactly that count — and the moved file is opened once (it survived the move, bit for bit).",
          why: "Because the move is the act that reorganises the tree, and the tree's safety is the both-ends habit's whole job. The cut's intermediate state is the beginner's confusion point (cut a file and the origin still shows it until pasted — 'did I lose it?' — no: cut means 'ready to relocate'; the parcel moves at paste). The habit also catches the rare failures (the paste that landed in the wrong folder; the drag that dropped between folders) while they are seconds old — the clerk's both-ends rule, which Chapter 3 installed, kept at speed.",
          how: "Move one family at speed, with the habit. Multi-select the family (the next concept), Ctrl+X, open the destination, Ctrl+V — and the both-ends read: origin minus the family, destination plus it. Then the wrong-paste drill, once, deliberately: paste into the wrong folder, and fix it with another move (the same ceremony — the mistake is a relocation, not a loss). The move, misfired and corrected in ten seconds, teaches more than ten perfect moves: the act is reversible by the same act.",
          where: "Every gathering, every reorganisation, every quarterly tidy's fixes.",
          connects: "Chapter 3's gathering ran this ceremony informally; Chapter 6's paths name the addresses the moves travel between; and the both-ends habit is Module 3's read-before-clicking discipline, in the hands.",
        },
        {
          term: "The multi-select — the engine of speed",
          what: "The acts become fast when they run on families instead of single files, and the multi-select is the engine. Click the first file; shift-click the last — the whole run between selects. Ctrl-click the stragglers — each click adds or removes one. Ctrl+A selects everything in the open folder (handle with care — 'everything' means everything). The selected family then takes any act as one: one copy (a whole family duplicated), one move (the kind-drag of Chapter 3's gather, at speed), one delete (a whole family to the bin). The selection is the household remembering your family; the act is performed once.",
          why: "Because the acts at single-file scale are patience, and patience is where the shortcuts are born (the re-creates, the 'I'll do it later's). The multi-select converts the gathering's hundred parcels into six kind-drags (Chapter 3's receipt: 25 minutes, not an evening), the batch rename into one ceremony (Lesson 2), and the cleanup into one deliberate selection. The care it demands is honest: a multi-select misfire moves or deletes a family at once — which is why the selection is read before the act (the count checked: 'I selected 12, not 120?') and the both-ends habit is non-negotiable at family scale.",
          how: "Learn the three selections on the family's real files, with the read-aloud count. The run: click the first, shift-click the last, and read the count the explorer shows ('12 selected' — is 12 right?). The stragglers: Ctrl-click to add or remove one, count again. The everything: Ctrl+A in a folder holding three files (the safe practice), count, and deselect (Esc or a click). Then one act at family scale: the three-file family moved in one ceremony, both ends, counts read. The engine, felt once, is the gather's speed for life.",
          where: "Every batch act; the gather's kind-drags; Chapter 7's whole-tree copies.",
          connects: "Chapter 3's gather used the engine informally; Lesson 2's batch renames run it; and the safety habits (read the count before the act) are Lesson 3's rules, in miniature.",
        },
      ],
      figure: {
        file: "lit1_m4_ch5_fig1_copymove.png",
        caption: "Figure 4.9 — Copy versus move: the file twice (the original stays; the duplicate frozen at its moment — backups, sending, safe experiments) against the file once, elsewhere (filing, gathering, reorganising — both ends confirmed). The multi-select strip and undo's honest limits beneath.",
        reading: [
          "Reading the picture: the two great acts, side by side. Copy (teal): the original stays, the duplicate appears at the chosen address — two parcels, the copy frozen at its moment (it will not follow later edits — the archive's purpose and the version trap's edge). Move (orange): the same parcel at a new address — the origin shrinks, the destination grows, no versions born. The keys are named on each panel (Ctrl+C/V; Ctrl+X/V — or the drags, with the household's same-keeper-moves rule).",
          "Read the multi-select strip as the engine of speed: click, shift-click (the run), Ctrl-click (the stragglers), Ctrl+A (everything — carefully), and the count read before the act. The gather's kind-drags, the batch renames, and the whole-tree copies all run on this engine.",
          "Use the undo panel as the honest small print: Ctrl+Z takes back the last act, the moment the mistake is seen — one step on some households, a few on others. It is the moment's tool, not the strategy; the bin (this chapter) and the copies (Chapter 7) are the real safety net.",
        ],
      },
      exercise: {
        title: "Exercise — The two acts, performed and told apart",
        task: "Part one: perform a copy and a move on the family's tree, each with its keys, each confirmed both ends — and say the distinction aloud as you work. Part two: multi-select a family (the run, the stragglers, the count read), move it in one ceremony, and confirm. Part three: a family member says 'I copied the tree to the stick — wait, did I move it? The tree is empty!' Diagnose what happened and the fix.",
        hint: "Copy: Ctrl+C, Ctrl+V — two parcels, the original intact. Move: Ctrl+X, Ctrl+V — one parcel, new address. The count read before the act. The diagnosis: the stick-drag copied by default, but the tree 'empty' says a move happened — the tree is in the bin or on the stick; restore or move back, and the distinction is learned.",
        solution: [
          "The acts, performed: the copy — Ctrl+C on the letter, open the scratch folder, Ctrl+V: the original intact in School, the duplicate in the scratch folder, two parcels, the copy's date saying its moment. The move — Ctrl+X on a misfiled receipt, open Receipts, Ctrl+V: the origin's list shrinks by one, the destination grows by one, one parcel at a new address. The distinction, said aloud while working: 'copy = twice; move = once, elsewhere.'",
          "The family, at speed: the run selected (click the first letter, shift-click the last — the explorer counts '8 selected'), two stragglers Ctrl-clicked in ('10 selected' — the count read aloud before the act), Ctrl+X, Receipts opened, Ctrl+V — and the both-ends read: School minus ten, Receipts plus ten, one letter opened once (survived the move, bit for bit). The gather's speed, felt in one ceremony.",
          "The diagnosis: two possibilities, and the tree's location tells which. If the tree is on the stick: the drag to the stick MOVED (some households' stick-drag moves with the Ctrl key released at the wrong moment) — the fix: the tree is intact on the stick; move it back (Ctrl+X on the stick, open the keeper, Ctrl+V), and re-copy deliberately (Ctrl+C this time — the distinction, now felt). If the tree is in the bin: the family deleted rather than moved — restore from the bin (right-click, Restore; the parcel walks home), and the backup is redone as a copy. Either way the both-ends confirmation would have caught it in the act — which is why the habit exists.",
        ],
      },
    },
  ],

};
