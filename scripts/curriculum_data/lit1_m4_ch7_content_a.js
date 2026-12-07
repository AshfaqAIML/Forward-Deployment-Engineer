// Course 1 (lit1) — Module 4 Chapter 7 content, part A.
// Chapter: "Backups and File Recovery" (Module 4 — Working with Files
// and Folders). Chapter 7 of 7 — the module closes: the guarantees.
// Arithmetic in scripts/lit1_m4_math_check.py (3-2-1 recap; rhythms).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Working with Files and Folders",
    chapter: "Backups and File Recovery",
    coverTitle: "Backups and File Recovery",
    coverMeta: [
      "Module 4 — Working with Files and Folders · Chapter 7 of 7 — module close",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-6 — the tree, built, labelled, worked, and addressed",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 4, Chapter 7: Backups and file recovery · FDE Academy",
    intro: {
      para: "Six chapters built the keeper's craft: the file named (Chapter 1), the tree raised (Chapters 2-3), the labels crafted (Chapter 4), the acts learned (Chapter 5), the addresses read (Chapter 6). This chapter — the module's close — teaches the craft's last and greatest skill: the guarantees. The family's files are the only copies in the world (Chapter 1's line), and this chapter ends that sentence's danger: by its end, the family's files are not the only copies — there are three, on two kinds of media, with one off-site, and a restore has been tested to prove them. Module 2 Chapter 4 named the 3-2-1 rule in advance; this chapter delivers it, whole, as a working rhythm.",
      para: "The chapter's honesty begins with why: files die. The keeper's drive fails (every drive fails eventually — the question is when, and whether the household was ready); the deletion happens (the mis-click, the misunderstanding — Chapter 5's bin catches this week's, not every week's); the machine is lost or stolen (the fleet's small keepers travel, and travel is loss's route); and the house itself meets fire or flood (the disaster that takes every keeper in the building at once). No single act prevents these; the 3-2-1 rule survives them — three copies, on two kinds of hardware, with one kept away from the house, so that no single failure takes more than one copy.",
      para2: "The chapter also delivers what to back up (the family's side of Chapter 1's line — the unique parcels; never the program's files, which are reinstallable), the rhythms that keep the copies current (the weekly two minutes, the monthly refresh, the quarterly tested restore), and the recovery ladder (the bin for this week's regret; the second media for the dead keeper; the off-site for the disaster — climbed calmly, cheapest rung first). And the module closes with the recitation: seven chapters, one craft, the syllabus's promise — 'nothing I save is ever lost' — kept by findability and guarantees together.",
      para3: "Three lessons carry the close. Lesson 1 names the rule: why files die, the 3-2-1 whole, what to back up, and the tested restore that proves it. Lesson 2 works the copies: the second media's ceremony (copy, verify, eject safely), the off-site's honest options, the rhythms, and recovery without a backup (the bin first; the limits honest). Lesson 3 writes the family's plan (the census turned into one page), walks the recovery ladder, and closes the module — the craft recited, the course's road named.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The guarantees' vocabulary — the 3-2-1 rule, the second media, the off-site copy, the tested restore, the recovery ladder — is the language of every professional backup conversation; the family speaks it from this chapter on.",
    workedIntro: "The worked examples deliver the chapter's goods: the family's backup plan written (the census turned into one page); the first full backup evening (the tree copied, the vault's copy made, the restore tested); and the disaster rehearsed — the keeper 'dies', and the new-keeper restore walks through it calmly.",
  },

  objectives: [
    "Name why files die — the keeper's failure, the deletion, the loss or theft, the house's disaster — and say why no single act prevents them but the 3-2-1 rule survives them.",
    "State the 3-2-1 rule whole: three copies of every file that matters, on two kinds of media, with one copy off-site — and say what each part protects against.",
    "Draw the family's side of the line for backups: the unique parcels (the documents, the photographs, the records) copied; the program's files never (reinstallable from official doors).",
    "Perform the second media's ceremony: the tree copied to the external drive or stick, verified, and ejected safely (Module 2 Chapter 6's discipline, at the moment it pays).",
    "Keep the copies current by rhythm: the weekly two minutes, the monthly refresh, the quarterly hour extended (the tested restore, the vault's room read).",
    "Perform a tested restore: one file pulled from each copy, opened, and confirmed whole — the proof that turns the copies from an idea into a guarantee.",
    "Climb the recovery ladder calmly: the bin for this week's regret, the second media for the dead keeper, the off-site for the disaster — cheapest rung first, panic never.",
  ],

  familiar: {
    paras: [
      "Every old town has a record office, and every record office keeps its ledgers three ways — because the office's founders learned the lesson in fire. One ledger works in the office (the keeper: written in daily, carried in hands). A second copy is transcribed each month onto good paper and kept in the office's iron cabinet (the second media: different container, different weaknesses). A third copy lives in the bank's vault across the river (the off-site: a different building entirely, beyond any fire the office can have). The founders' rule, written over the door: no single fire, flood, or theft may take more than one copy. Three copies, two containers, one across the river — the town has counted this way for three hundred years.",
      "Now the copying itself, because the record office's craft is in the rhythm. The transcription is not done 'when someone remembers' — it is done weekly (the small, frequent transcription that never becomes a project), monthly (the full ledger carried to the iron cabinet), and yearly (the audit: one page pulled from each copy and read against the others — the test that proves the copies are real and whole). The clerk who relies on memory is the clerk who loses a year; the office that relies on rhythm loses a week, at most — and the weekly loss is the price of the whole system, small and honest.",
      "And one likeness for the recovery, because recovery is a mood before it is a method: the day the office's working ledger is damaged, the clerk does not run to the vault shouting — she climbs the ladder. The damaged page is re-copied from yesterday's transcription (the nearest copy, the calmest repair); had the whole ledger burned, the iron cabinet's copy would come home; had the office itself burned, the vault's copy would begin the office again. The ladder is climbed from the nearest rung, calmly, because panic climbs two rungs at once and falls between them. The town's sentence over the recovery desk: nearest copy first, calm always.",
    ],
    transition: "We begin with the rule itself: why files die, and how three copies answer.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Why files die, and the rule that answers",
      paras: [
        "The guarantee's first half is honesty about the threat: files die, and they die in ways no skill of Chapters 2-6 can prevent. This lesson names the four deaths, teaches the 3-2-1 rule whole (three copies, two kinds of media, one off-site), settles what to back up (the family's side of the line), and performs the act that turns the rule from a plan into a guarantee: the tested restore.",
      ],
      concepts: [
        {
          term: "Why files die — the four deaths, named",
          what: "The family's files face four deaths, and each is named so that the rule's design is understood rather than memorised. The deletion: the mis-click, the misunderstanding, the tidying that went too far — Chapter 5's bin catches this week's, and the emptied bin does not catch anything. The keeper's failure: every drive fails eventually — the question is when (drives die young and die old; the statistics do not care how careful the family was). The loss or theft: the fleet's small keepers travel (the phone, the card, the stick), and travel is loss's route — the machine itself walks out of cafés. The house's disaster: fire, flood, the surge that kills every plugged-in keeper at once — the disaster that takes the whole building's copies in one event.",
          why: "Because each death defeats a different naive defence, and the rule is built to survive all four. The bin defends against the deletion (and only this week's); the careful hands defend against nothing (the drive's failure is not the family's fault); the house's safety defends against nothing (the house is exactly what the disaster takes); and the single backup defends against one death — but sits on the same shelf as the original for the house's fire. The rule's three parts each answer a death: the copies answer the deletion and the failure; the two kinds of media answer the hardware's common fates; the off-site answers the house. No single failure takes more than one copy.",
          how: "Tell the four deaths against the family's own census (Chapter 1's table — the photographs, the documents, the records), and for each death, name the loss as it would land: 'the deletion: the album folder mis-clicked; the bin saves this week's only. The keeper's failure: the drive that holds the tree — four gigabytes of photographs — dies on a Tuesday. The loss: the phone with three weeks' un-copied photographs, left on the train. The house: the surge on the storm night.' Then the rule, introduced as the answer to all four at once — and the chapter's remaining lessons deliver it as rhythm and habit.",
          where: "Every keeper the family owns; every file the census counted; the chapter's whole reason to exist.",
          connects: "Chapter 1's line (the family's files are unique) prices the deaths; Chapter 5's bin is the first rung of the recovery ladder; and Module 2 Chapter 4's 3-2-1 promise is the rule this lesson delivers whole.",
        },
        {
          term: "The 3-2-1 rule, whole — three copies, two kinds of media, one off-site",
          what: "The rule, stated fully: every file that matters exists as three copies, on two kinds of media, with one copy off-site. Copy one: the keeper — the laptop's own folders (the working originals, Chapter 3's tree). Copy two: the second media — the external drive or the USB stick (a different keeper, of different hardware, in a different room: its failure is independent of the laptop's). Copy three: the off-site — a copy kept away from the house (the online vault — the next module teaches it properly; or the honest interim, a drive rotated to a relative's house). The rule's three parts each answer a death: the three copies survive any single deletion or failure; the two kinds of media survive the hardware's common fates (the laptop's drive and the external drive do not die the same Tuesday); the off-site survives the house.",
          why: "Because each part of the rule exists to defeat a shortcut the beginner will otherwise take. One copy (the naive backup): survives nothing — the backup dies with the original or sits in the same fire. Two copies, same media, same shelf: survives the deletion, dies with the house (and often dies with the drive — same hardware, same age, same Tuesday). Three copies, two kinds of media, same house: survives everything but the house — which is why the third part (off-site) is not decoration: the fire takes every keeper in the building at once, and the vault across the river (or the relative's house) is the only copy the fire cannot reach. The rule is not superstition; it is the four deaths, answered part by part.",
          how: "Place the family's real files on the rule, as the census's completion. Copy one: the keeper's tree (Chapters 2-3's work — where the family lives daily). Copy two: the external drive or stick, the tree copied whole (Chapter 5's ceremony — the mirror checked, the eject safe). Copy three: the off-site (the vault — the next module's proper lesson; the interim honestly named: a second drive rotated to a relative's, monthly). The rule's proof, named now and drilled in Lesson 2: a backup is not a backup until a restore has been tested — one file pulled from each copy, opened, confirmed whole.",
          where: "The family's every file that matters; the census's whole list; the quarterly hour's audit.",
          connects: "Module 2 Chapter 4's rule is this lesson's parent (named there, delivered here); Chapter 5's copy act and safe ejection are the hands; and the next module's cloud is the vault's proper home.",
        },
        {
          term: "What to back up — the family's side of the line",
          what: "The rule's scope is Chapter 1's line, applied: back up the family's side — the unique parcels (the documents, the photographs, the records, the coursework; the census's every item) — and never the machine's side (the programs, the system's files, the installers: reinstallable from official doors, Module 3 Chapter 5's ceremony). The scope is decided once (the census's third column: what lives ONLY here) and revisited quarterly (the hour's reading). The practical form: the family's tree (Documents and Pictures — Chapters 2-3's work) copied whole; the machine's folders excluded by not being in the tree.",
          why: "Because the scope decides the backups' cost and their honesty. Backing up the machine's side wastes the copies' room (the installers and programs are gigabytes of replaceable cargo) and teaches the wrong habit ('everything is backed up' — when the unique photographs were the point). Missing the family's side is the tragedy (the unique parcels, un-copied). The line also prices the off-site: the family's tree is gigabytes (Chapter 1's arithmetic), not terabytes — the vault's free tiers and the stick's room are enough, when the scope is honest.",
          how: "Set the scope once, from the census, and write it: 'the backup covers: Documents (whole), Pictures (whole), and nothing else' — the two drawers that hold the family's side, copied whole for simplicity's sake (sorting inside the backup invites mistakes; the whole-drawer copy is the honest, simple form). The exclusions named (the machine's side — never copied), and the quarterly check: the census re-read, any new family folder added to the scope, any dead folder retired.",
          where: "The family's tree; the backup plan's one page (Lesson 3); every copy's contents.",
          connects: "Chapter 1's line is the scope's authority; Chapter 3's tree is the scope's shape (the drawers are the plan); and Module 3 Chapter 5's data question asked this same question at uninstall time (the guest's files, the family's files).",
        },
        {
          term: "The tested restore — the proof that turns copies into guarantees",
          what: "The tested restore is the rule's proof: a backup is not a backup until a restore has been tested — one file pulled from each copy (the keeper's tree is the working copy; the pull is from the second media and the off-site), opened, and confirmed whole (the photograph displays; the document's words are there; the record's numbers calculate). The drill is quarterly (with the hour), deliberate (a file chosen, its copy located, the restore performed by the copy's own ceremony), and recorded (the notebook's line: which file, from which copy, restored when).",
          why: "Because the untested backup is the household's most common self-deception: the copies exist, the rhythm ran, the room was never full — and the one evening the restore is needed, the copy turns out to be unreadable (the drive's connection died months ago; the vault's export was never finished; the file copied was the wrong one). The tested restore converts the copies from an idea into a guarantee by performing the one act the guarantee exists for: taking a file BACK. Module 2 Chapter 4 said it in advance; the drills of Chapter 5 and the next module's vault will each re-prove it; the quarterly rhythm is where it lives.",
          how: "Run the first tested restore tonight, small and honest: choose one file (the family's choice — a photograph is the emotional test; a document the practical one), find it on the second media (the drive's tree mirrors the original — Chapter 5's copy, Chapter 3's shape), copy it back to a scratch folder (not over the original — the restore practised safely), open it, confirm it whole. Repeat from the off-site (the vault's download, or the interim drive). Record both. The drill's receipt: 'restored from copy two: whole; restored from copy three: whole. The guarantee is real.'",
          where: "The quarterly hour; every copy the family ever makes; the disaster's far side (the recoveries of Lesson 2's ladder).",
          connects: "Chapter 5's copy act is the restore's reverse (the same ceremony, the other direction); Chapter 1's uniqueness rule is what the restore protects; and the next module's vault makes the third copy's restore a browser's download.",
        },
      ],
      figure: {
        file: "lit1_m4_ch7_fig1_321.png",
        caption: "Figure 4.13 — The 3-2-1 rule, drawn whole: copy one (the keeper — the working tree), copy two (the second media — the external drive or stick), copy three (the off-site — the vault, or the drive at a relative's); two kinds of media, one off-site — with what to back up (the family's side of the line) and the proof (the tested restore) beneath.",
        reading: [
          "Reading the picture: the rule's three copies as three boxes. Copy one (teal): the keeper — the working tree, where the family lives daily. Copy two (orange): the second media — the external drive or stick, a different keeper of different hardware in a different room. Copy three (grey): the off-site — the vault (an online copy on somebody else's keeper, the next module's proper lesson) or the honest interim (a drive rotated to a relative's house).",
          "Read the two middle lines as the rule's arithmetic: two kinds of media (the keeper's drive and the external drive — different hardware, different fates: they do not die the same Tuesday) and one off-site (the fire takes the house, not the river's copy). Each part answers one of the four deaths; no single failure takes more than one copy.",
          "Use the two bottom panels as the scope and the proof: the family's side of the line backed up (the unique parcels — never the reinstallable programs), and the tested restore performed quarterly (one file pulled from each copy, opened, confirmed) — the drill that turns the copies from an idea into a guarantee.",
        ],
      },
      exercise: {
        title: "Exercise — The rule, stated and placed",
        task: "Part one: name the four deaths, and say which part of the 3-2-1 rule answers each. Part two: place the family's real files on the rule — all three copies, their media kinds, and the off-site's honest interim. Part three: recite the tested restore's drill and say why the untested backup is the household's self-deception.",
        hint: "The deletion, the keeper's failure, the loss, the house — answered by the three copies, the two kinds of media, and the off-site respectively. The placement: the keeper's tree, the external drive, the vault (or the rotated drive). The restore: one file pulled from each copy, opened, confirmed — quarterly, recorded.",
        solution: [
          "The four deaths, answered: the deletion (the mis-click, the over-tidying) — answered by the three copies (the deleted original survives on the other two — and the bin catches this week's first). The keeper's failure (the drive that dies eventually) — answered by the second media (a different keeper, different hardware: the copy survives the drive's Tuesday). The loss or theft (the phone, the card, the stick travelling) — answered by the copies on the keepers that stayed home. The house's disaster (the fire, the flood, the surge) — answered by the off-site (the only copy the house's disaster cannot reach).",
          "The placement, real: copy one — the keeper, the laptop's tree (Documents and Pictures whole: Chapter 3's work, the working originals). Copy two — the external drive: the tree copied whole (Chapter 5's ceremony, the mirror checked, the eject safe), a different keeper of different hardware, kept in a different room. Copy three — the off-site: the vault (the online copy — the next module teaches it properly), with the honest interim named (a second drive rotated monthly to a relative's house, beyond the house's disasters). The scope written: Documents and Pictures whole; the machine's side never (reinstallable).",
          "The tested restore's drill, and the deception it prevents: the drill — one file chosen, found on the second media, copied back to a scratch folder (never over the original — the restore practised safely), opened, confirmed whole; the same from the off-site; both recorded ('restored from copy two: whole; from copy three: whole'). The untested backup is the household's self-deception because the copies can fail silently: the drive's connection died months ago, the vault's copy never finished, the wrong folder was copied — and none of it shows until the evening the restore is needed. The drill performs the one act the guarantee exists for: taking a file BACK. Performed quarterly, it converts the copies from an idea into a fact.",
        ],
      },
    },
  ],

};
