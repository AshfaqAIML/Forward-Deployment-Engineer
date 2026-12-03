// Course 1 (lit1) — Module 5 Chapter 8 content, part A.
// Chapter: "Cloud Storage and Online Collaboration" (Module 5 —
// Understanding the Internet). Chapter 8 of 8 — the module closes: the vault, the
// doors, the time machine.
// Arithmetic in scripts/lit1_m5_math_check.py (doors=3; 3-2-1 recap).
// Source of truth: school_a_lit1_syllabus.js — Module 2 chapter 5
// "Your files, everywhere" (Lessons 13-14), special-attention notes
// used verbatim as design constraints.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Understanding the Internet",
    chapter: "Cloud Storage and Online Collaboration",
    coverTitle: "Cloud Storage and Online Collaboration",
    coverMeta: [
      "Module 5 — Understanding the Internet · Chapter 8 of 8 — module close",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-4 — the roads, the window, the judgement, the writing",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 5, Chapter 8: Cloud storage and online collaboration · FDE Academy",
    intro: {
      para: "The module's last chapter closes the family's online voice with its final skill: the keeping and the sharing. Everything the family makes — documents, photographs, the letters' parcels — has lived so far on one keeper (Module 1's filing cabinet), one copy, one drive failure from loss. This chapter teaches the vault: the cloud, honestly named (somebody else's computer, keeping your files on its keeper, reached by proving who you are), with sync explained as the quiet copying that keeps every copy identical — and with the sharp edge named before it bites: sync deletes as well as saves, and a file removed on one machine vanishes from all of them.",
      para: "The chapter's honesty is its spine, taken straight from the syllabus's own warnings. The cloud is taught as a fact to act on, not a scare story: the vault is convenient and reachable and trustworthy-as-a-bank (you prove who you are to use it; the contents are still yours) — and it is still somebody else's keeper, which is why Module 2 Chapter 4's 3-2-1 rule does not retire just because the cloud exists: the vault counts as ONE of the three copies, never all three, and the family's local copy stays. Sharing is taught the same way: the three permission doors (view, comment, edit) are walked with a real document, and 'anyone with the link' is named exactly as what it is — a door with no lock, chosen deliberately for public things, never the default.",
      para2: "And the chapter's promise to every family member who has ever lost work: mistakes are recoverable here. Comments attach to sentences instead of overwriting them; suggestions edit without destroying; version history keeps the document's earlier states, and a paragraph deleted in an accident walks back to yesterday's version, intact. The syllabus calls this chapter the learner's first meeting with ideas that School D (Networks and Cloud) later deepens — and it is the module's close: the family's online life, drawn whole from the roads to the vault, recited at the end.",
      para3: "Three lessons carry the close. Lesson 1 names the vault: what the cloud honestly is, upload and download as the copying they are, sync with its sharp edge, and the honest trade of the free tier beside the 3-2-1 rule that does not retire. Lesson 2 walks the doors: view, comment, and edit; share links and the unlocked gate; the privacy of the shelf. Lesson 3 teaches the working together — comments, suggestions, version history, two people in one document — and then closes the module: the eight skills recited as one story, and the course's road ahead named.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vault's vocabulary — cloud, sync, upload, download, the local copy — and the doors' vocabulary — share link, permission, version history — are the words the working modules use for a living; the safety module assumes them all.",
    workedIntro: "The worked examples run the close until it is boring: the two-machine walk (upload, edit, sync, verify — six steps, written up); the permission doors walked three ways and checked from the other side; and the broken paragraph restored from version history — the accident made ordinary.",
  },

  objectives: [
    "Say what the cloud honestly is in one sentence — somebody else's computer, keeping your files on its keeper, reached by proving who you are — and keep the vault likeness ready for use.",
    "Explain upload and download as the copying they are, and sync as the quiet background copying that keeps every copy identical — including what happens offline.",
    "Name sync's sharp edge before experiencing it: deleting on one machine deletes everywhere (usually with a grace period in the trash) — and act on it: pause before deleting in a synced folder.",
    "Apply the 3-2-1 rule with the cloud in it: the vault counts as ONE of the three copies, never all three — the family's local copy stays, on the keeper.",
    "Walk the three permission doors deliberately — view (read only), comment (sticky notes), edit (can change) — and choose by the person and the job, not by the speed.",
    "Treat 'anyone with the link' as a door with no lock: whoever the link reaches may open it, links leak by forwarding — used for public things and announced moments, never the default.",
    "Use the working-together tools that protect the work: comments anchored to sentences, suggestions instead of overwrites, and version history — the time machine — to walk a broken document back to an earlier version.",
  ],

  familiar: {
    paras: [
      "The town's bank has always kept the family's savings, and nobody in the family has ever called that mysterious: the money sits in the bank's building, in the bank's vault — and it is still the family's money. To use it, the family proves who it is (the signature, the question only the family can answer), and the vault's discipline is understood by everyone: the bank keeps the treasure better than the house could (guards, records, the fire the house would not survive), and in exchange the family trusts the bank's walls and keeps its own record of what is in there. Nobody keeps all the family's savings only in the bank; there is always the house's copy of the ledger — and the bank, honestly, insists on it.",
      "Now the flat where three students share one notebook, because collaboration has a likeness too. The flat's rule is the doors: the landlord may read the notebook (view — sees everything, touches nothing); the tutor may add sticky notes (comment — talks to the sentences, rewrites none of them); the three students write in the notebook itself (edit — trusted with the work, chosen deliberately, and never given to the whole corridor). And the notebook has a magic property the students discovered by accident: every evening's state is kept — Tuesday's version, Wednesday's version — so the paragraph that was deleted in Thursday's panic walks back to Tuesday, intact, and the accident becomes a story instead of a loss.",
      "And one honest warning, the way the town gives warnings: the one door the flat never uses is the front door propped open with a brick ('so anyone can pop in'). Anyone-can-pop-in is convenience paid for in everything else — the tutor's sticky notes, the landlord's privacy, the students' work all behind a door with no lock. The flat's rule is the rule of this whole chapter: pick the door by the person and the job; prop nothing open; and keep a copy of what matters outside the building, because buildings — even banks — are kept by other people.",
    ],
    transition: "We begin with the vault itself: what the cloud honestly is, and what sync does with your copies.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The vault: what the cloud honestly is",
      paras: [
        "The word 'cloud' is the vaguest in computing, and this lesson gives it its honest body: a server — Chapter 1's shop, somebody else's complete computer — keeping your files on its keeper, reached through the browser or an app, by proving who you are. Around that fact the lesson arranges the copying (upload and download), the quiet keeper of identical copies (sync, with its sharp edge), and the trade (what the free tier gives and takes), with Module 2 Chapter 4's 3-2-1 rule standing guard at the end: the vault is one copy, not three.",
      ],
      concepts: [
        {
          term: "The cloud is somebody else's computer — a fact to act on",
          what: "The cloud is not a mist and not a placeless magic: it is a server — somebody else's complete computer, with its own keeper, its own household of software, its own front desk — that keeps copies of your files on ITS keeper, and hands them to you over the roads when you ask. You reach it by proving who you are (the account: the username and the passphrase — the safety module's subject), the way the family proves who it is at the bank. The files remain yours; the keeping is the service; the trade is trust in their walls plus your own records.",
          why: "Because the honest fact changes behaviour in exactly the right directions. It calms the fear ('is my data even anywhere real?' — yes: a real building, a real keeper, a real company's guard duty — banks were never mysterious either). And it disciplines the convenience ('the vault is MY storage now' — it is a service you use, on somebody else's keeper, under their rules and their outages, which is why the family's local copy stays and why the 3-2-1 rule does not retire). The syllabus's own instruction is that this be taught as an honest fact to act on, not a scare story — and acting on it means both: use the vault wholeheartedly, and keep the house's copy of the ledger.",
          how: "Act on the fact in three small habits. Know your vault: whose service it is (the family's cloud account, named on the support card beside the ISP), and that reaching it means proving who you are. Visit it: open the cloud's page in the browser (Chapter 3's window) or its app, and find the family's files there — the shelf is real, and seeing it dissolves the mist. And keep the ledger: the family's local copies stay on the keeper at home (the next concepts make this precise), because the vault's walls are somebody else's responsibility and the family's copies are the family's.",
          where: "Every 'save to the cloud', every sync, every share link the family will ever use.",
          connects: "Chapter 1's servers and shops are the vault's body (a server is a shop whose job is keeping); Chapter 3's window is how the vault is visited; and Module 2 Chapter 4's 3-2-1 rule is the discipline that survives this lesson — the concept's ending places it exactly.",
        },
        {
          term: "Upload and download — the copying, named",
          what: "The vault's two verbs are plain copying with directions. Upload: copying a file from your keeper up to the vault's shelf (the family's photographs travelling from the laptop to the cloud). Download: copying from the vault's shelf down to your keeper (the same photographs arriving on the phone). Both ride Chapter 1's roads as packets — the same journey as a page, with bigger cargo — and both take the time the cargo and the driveway honestly need: a document is a letter; an album is freight (Chapter 7's big-file rule, felt from the sending side).",
          why: "Because the verbs get mystified ('it uploaded itself'), and the mystification hides the two honest consequences. One: uploading takes road-time — the driveway carries the cargo, which is why the family's evening film stutters while the album climbs (Chapter 1's bandwidth, felt politely). Two: the copies are real copies — the vault's file is a separate file on a separate keeper, which is the whole point: the house fire that takes the laptop's copy takes only one copy. The magic people sense is real (the convenience is wonderful); the mechanics are copying, and copying is the family's oldest skill.",
          how: "Do both verbs once, deliberately, and the mystery dies. Upload: drag the family's test folder to the vault (in the browser's window or the app), watch the progress, and see the files appear on the shelf. Download: open one of them on another device and save it there — the copy arrives. Notice what each took (seconds for the document; minutes for the album, if the driveway was busy) and name the direction out loud: up to the vault, down to the machine. The verbs are the vault's whole interface; everything else — sync, sharing — is these two copies, arranged.",
          where: "Every cloud save, every sync, every photograph that appears on every screen the family owns.",
          connects: "Chapter 7's big-file rule is this concept's traffic law (freight rides by link); Chapter 1's journey and bandwidth are the physics; and sync — the next concept — is the verbs, automated.",
        },
        {
          term: "Sync — the quiet copying that keeps every copy identical",
          what: "Sync is upload and download arranged to run themselves: a quiet background worker that watches the family's synced folders and keeps every copy identical, everywhere — the file edited on the laptop is copied up to the vault and down to the phone, usually within moments, without anyone pressing anything. Offline, sync waits politely: the work continues on the local copy, and the copying completes when the roads return. Sync is why 'the same file on every machine' feels like magic — and it is copying, all the way down.",
          why: "Because sync is the vault's greatest gift and its sharpest edge, and the syllabus is explicit: the edge must be named before it is experienced. The gift is the ordinary miracle the family already relies on (the photograph taken on the phone, appearing on the laptop; the document edited at school, finished at home). The edge: sync deletes as well as saves — a file deleted in a synced folder on one machine is deleted on all of them, because identical means identical (usually with a grace period: the file waits in the vault's trash for a while — find it and bring it back). The beginner who learns this mid-accident loses work; the family that learns it tonight loses nothing, ever.",
          how: "Name the edge, then drill the recoveries. The naming: say it at the family table — 'the synced folder is one folder living in many places; deleting it anywhere deletes it everywhere; pause before deleting in it.' The drills: the trash walk (delete a copy deliberately, find it in the vault's trash, restore it — the grace period felt, the recovery owned); and the offline walk (turn off the wifi, edit the document, watch sync wait, return the roads, watch it complete). Both drills are in the worked examples and the guided practice — the edge, experienced safely, stops being an edge.",
          where: "Every synced folder in the family's life; every photograph that appears on two screens; every delete, forever.",
          connects: "The uploads and downloads beneath (previous concept); the trash walk is version thinking arriving early (Lesson 3's time machine, at file level); and the 3-2-1 rule's third copy rides on sync's reliability — which the next concept keeps honest.",
        },
        {
          term: "What the vault gives and takes — the trade, and the rule that does not retire",
          what: "The honest trade of the free tier: the vault gives reach (the files on every machine, anywhere there are roads), convenience (sync doing the copying), and a professional's disaster recovery (the keeper that does not burn with the house) — and it takes trust (the files on somebody else's keeper, under their rules), dependence (the account and the roads both needed), and limits (the free tier's room is finite — the family's albums will eventually want a bigger shelf or a paid one). And the rule that does not retire, said plainly: the vault counts as ONE of the 3-2-1 copies — three copies, two kinds of media, one off-site — never all three, because the vault is one place, however it feels like everywhere.",
          why: "Because the beginner's two mistakes both come from treating the vault as magic instead of a copy. Mistake one: the vault as the only copy — the account lost, the service changed, or the sync misunderstood, and the 'backed up' files are gone (the vault is a keeper too, and keepers fail — that is why the rule asks for kinds, not just copies). Mistake two: the vault as infinite — the free tier fills, the sync stalls with a polite error nobody reads, and the family discovers at the worst moment that the copying stopped weeks ago. The honest trade, known, turns both mistakes into habits: the local copy stays (copy one, the keeper), the external drive or USB keeps copy two (the second kind of media), the vault is copy three (the off-site) — and the room's number is read occasionally, like the keeper's (Module 3's storage-read habit, vault edition).",
          how: "Place the family's real files on the rule, once. Copy one: the keeper (the laptop's folders — Module 1's tree). Copy two: the second kind of media (the external drive or USB, updated monthly — Module 2 Chapter 4's own lesson). Copy three: the vault (this chapter — reached from anywhere, off-site by definition). Then the check that makes it real (Module 2's own words): a backup is not a backup until a restore has been tested — pull one file from each copy, once, and the family's 3-2-1 is no longer theoretical. And the room-reading habit: the vault's storage page shows what the free tier has left — read it quarterly, beside the quarterly hour (Module 3's habit, one line longer).",
          where: "Every family file that matters: the photographs, the documents, the coursework.",
          connects: "Module 2 Chapter 4 taught the 3-2-1 rule with the vault named in advance ('one off-site — the cloud counts as one, not all three'); Module 3's quarterly hour gains a vault line; and the safety module's backup drill is this check, made witnessed and formal.",
        },
      ],
      figure: {
        file: "lit1_m5_ch8_fig1_vault.png",
        caption: "Figure 5.15 — The vault and sync, honestly: the family's machines and the cloud's shelf (somebody else's computer), upload and download as the copying they are, sync keeping every copy identical — and the sharp edge named: delete on one, vanish on all.",
        reading: [
          "Reading the picture: the family's machines on the left (the laptop, the phone — each holding its own copy on its own keeper), the vault on the right (a server — somebody else's computer — with the files' shelf drawn as a real shelf), and the sync arrows between: upload up to the vault, download down to the machines. The account line is the bank likeness drawn in: you prove who you are to use the vault, and the contents stay yours.",
          "Read the orange panel at the bottom as the lesson's most important sentence: sync deletes as well as saves — the synced folder is one folder living in many places, and a delete anywhere is a delete everywhere (usually with a grace period in the vault's trash). The panel is the family's table-talk; the drills in the worked examples make the edge a story instead of a loss.",
          "Use the picture as the 3-2-1 map: the laptop's copy (copy one), the external drive (copy two — off the drawing, at home), the vault (copy three — off-site). The vault is one copy, however everywhere it feels — and the picture's shelf is visibly a single shelf.",
        ],
      },
      exercise: {
        title: "Exercise — The vault, named and placed",
        task: "Part one: say what the cloud is in one honest sentence, and draw or list the vault likeness's three facts (whose building, how you enter, whose the contents are). Part two: explain sync in two sentences — the gift, and the sharp edge, with the word 'identical' doing its work. Part three: place the family's real files on the 3-2-1 rule — name all three copies and their kinds — and say why the vault cannot be all three.",
        hint: "Somebody else's computer, keeping your files, reached by proving who you are; the contents yours, the keeping theirs. Sync: quiet copying keeping every copy identical — and identical means deletes travel too. The rule: three copies, two kinds of media, one off-site; the vault is one place on one keeper.",
        solution: [
          "The sentence, and the likeness: the cloud is somebody else's computer — a server keeping your files on its keeper, reached by proving who you are (the account), with the contents still yours and the keeping the service. The likeness's three facts: the bank's building keeps the savings (whose building: the service's); you prove who you are to use it (how you enter: the account, the passphrase — the safety module's subject); the money — the files — remain the family's (whose the contents are: yours, with your own ledger kept at home).",
          "Sync, in two sentences: sync is the quiet background copying that keeps every copy of a synced folder identical — edit on the laptop, and the change copies up to the vault and down to the phone, moments later. And identical means identical in both directions: delete on one machine and the deletion copies everywhere too (usually with a grace period in the vault's trash) — the sharp edge, named before it bites, survived by the pause before deleting in a synced folder.",
          "The rule, placed: copy one — the keeper, the laptop's own folders (Module 1's tree); copy two — the second kind of media, the external drive or USB, updated monthly (Module 2 Chapter 4's lesson); copy three — the vault, off-site by definition, reached from anywhere. The vault cannot be all three because it is one place on one keeper: the rule asks for copies AND kinds (two different kinds of media), because keepers fail — including the vault's, which is exactly why the family keeps its own ledger. And the rule's proof stands: a backup is not a backup until a restore has been tested — one file pulled from each copy, once.",
        ],
      },
    },
  ],

};
