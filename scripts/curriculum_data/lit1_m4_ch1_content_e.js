// Course 1 (lit1) — Module 4 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the file, the line, and the fleet, tested from naming to weighing to planning. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what a file is in one sentence, and name the four facts every file carries.", hint: "A named piece of information saved on the keeper. The facts: name, icon, size, last-changed date — readable in the explorer without opening." },
      { q: "B2. Name the five kinds a file can hold. Which kind is the surprise, and what definition makes it a file?", hint: "Text, images, sound, video — and programs. The surprise: programs are files because a program is instructions saved as numbers (Module 3 Chapter 1's definition) — exactly what a file is." },
      { q: "B3. State the sorting sentence that divides every backup decision, and name one file that belongs on each side of the line.", hint: "The family's files are the only copies in the world; the program's files can always be fetched again. Yours: a photograph. The machine's: the browser." },
    ],
    intermediate: [
      { q: "I1. A page of text weighs about 30 KB and a phone photograph about 3 MB. How many pages weigh as much as one photograph? How much do 40 photographs weigh, in MB and in KB? Show the arithmetic.", hint: "3 MB = 3,000 KB; 3,000 ÷ 30 = 100 pages. Forty photographs: 40 × 3 = 120 MB = 120,000 KB — four thousand pages' weight in one album evening." },
      { q: "I2. The family's keeper holds the school letters (12 documents, ~30 KB each) and 800 photographs (~3 MB each). Which family weighs more, by how many times? What does the answer explain about the keeper's fullness?", hint: "Letters: 12 × 30 = 360 KB. Photographs: 800 × 3 = 2,400 MB = 2,400,000 KB. The photographs outweigh the letters about 6,600 to one — the keeper's fullness has an author." },
      { q: "I3. Open a document, change a word, close WITHOUT saving, reopen it. Say exactly what happened — where the change lived, why it died, and what this proves about saving.", hint: "The change lived in the desk's memory (the guest's working copy); closing discarded it; the shelf's parcel was never touched. Proof: opening does not change a file — saving is the only act that writes." },
    ],
    challenging: [
      { q: "C1. The family says: 'we don't need backups — everything important is on my phone.' Diagnose the claim with the fleet view and the sorting sentence, and give the evening's remedy.", hint: "The phone is one small, losable keeper — a fleet member, not a vault; unique photographs live only there. The remedy: the census (what lives ONLY here?), then copy the unique weeks to the main cabinet — Chapter 7's plan follows." },
      { q: "C2. Design the family's file census — the keepers to walk, the question to ask at each, the output to write — and say why the census must be finished before Chapter 7's backup plan is built.", hint: "Laptop, phone, camera card, USB stick; the question: 'what lives ONLY here?'; the output: the inventory table. Chapter 7 protects exactly the census's third column — a plan built without the census protects the wrong things." },
      { q: "C3. Essay: the file as the machine's whole point — connect Module 1's four stages, Module 2's keeper, and Module 3's household to the file's life, then tell the module's road (seven chapters) as the craft of protecting the unique. End with the sentence the family's notebook should carry.", hint: "The clerk serves the guests; the guests serve the files; the files are the family's. The road: file, folder, organise, names, moves, paths, backups. The sentence: the family's files are the only copies in the world — the keeper's craft exists to keep them so." },
    ],
  },

  revision: [
    "A file is a named piece of information saved on the keeper — a letter, a photograph, a song, or a program. A file that is not saved is a thought; a file that is saved is a parcel on a shelf.",
    "Every file carries four facts, readable in the explorer without opening: its name, its icon (the parcel's face, showing its kind), its size (the room it takes), and its last-changed date (the version-sorter).",
    "Files can hold five kinds of things: text, images, sound, video — and programs, because a program is instructions saved as numbers (Module 3 Chapter 1's definition): the guests are parcels on the same shelves as the family's letters.",
    "Files live on the keeper (Module 2's filing cabinet), inside folders (drawers), at addresses (paths — Chapter 6). The desktop is a folder; Documents is a folder; the cabinet has a map.",
    "The line that sorts everything: the family's files are unique — the only copies in the world; the program's files are replaceable — installable from official doors. Back up the family's files, always; the machine's files, never.",
    "The ladder: 1 KB ≈ a page of text (30 KB a page), 1 MB = 1,000 KB ≈ a photograph (3 MB typical), 1 GB = 1,000 MB ≈ a film — and the photographs and the videos are what fill keepers, never the letters.",
    "Opening a file asks the household to launch the right guest for its type; opening does not change the file — the guest works on a desk copy until the family saves. Save early, save often.",
    "The family owns a fleet of keepers: the laptop (the main cabinet), the phone (small and losable), the camera card (waiting photographs), the USB stick (a courier, not a vault). At each, ask: what lives ONLY here?",
    "A copy of a file is the original, again — bit for bit — and it is frozen at the moment it was made: edit the original tomorrow, and yesterday's copy stays as it was. That is the backup idea, met early.",
    "The census question: 'what lives ONLY here?' — asked at every keeper; every honest answer is a unique parcel with no second copy, and a copy to make before Chapter 7.",
    "Weights are computed, never guessed: pages ≈ 30 KB, photographs ≈ 3 MB (100 pages each), video ≈ 80 MB a minute. The keeper's fullness is the photographs' and the videos' doing — the letters are rounding error.",
    "The module's road: file (this chapter), folder, organising, names and types, copy-move-rename-delete, paths, backups — one craft in seven chapters, and its purpose is the sorting sentence: keep the unique things alive.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's craft is files before anything else — configuration files, deployment bundles, client data — and the first professional habit is the same line this chapter teaches: which files are unique (the client's data, the deployment's configuration) and which are replaceable (the code, the packages, re-fetchable from repositories). The census question ('what lives ONLY here?') is asked at every client site before any migration, and the answer is the deployment plan's first page.",
    "Programming: every program the family will ever build is files — source code, images, data — and the program itself is files that open other files. The line sorts there too: source code lives in repositories (fetched again — replaceable), but the data the program holds may be unique and precious. Naming, organising, and knowing file sizes are the programmer's daily furniture, taught here at beginner scale.",
    "Data work: the analyst's whole world is files — the datasets, the reports, the exports — and the ladder arithmetic is the profession's first sanity check ('is this CSV really 40 GB, or did I read it wrong?'). The census is the data audit's ancestor: what exists, where, what lives only there — asked before any migration or cleanup, exactly as Chapter 7 will ask before any backup.",
    "AI: AI tools work on files — reading documents, writing drafts, editing images — and every artifact they help make is a file the family owns. The line applies with a new wrinkle: an AI-generated draft saved once is unique (the family's, to keep and back up); the tool itself is replaceable. The craft of this chapter is what makes AI outputs keepable rather than ephemeral.",
    "Your next step in this course: the file is named and weighed, and the fleet is mapped — Chapter 2 gives the file its home: the folder, the drawer, the tree that turns the cabinet from a pile into a map. Then Chapter 3 builds the family's own tree, Chapter 4 names everything in it, Chapter 5 teaches the five clerk-acts, Chapter 6 reads the addresses, and Chapter 7 makes the copies that outlive disasters. The keeper's craft starts here — with knowing what a file is, and which ones matter.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The sentence: a file is a named piece of information saved on the keeper — text, a photograph, a song, or a program, written to Module 2's drive so it survives past the moment.",
        "The four facts: the name (the file's label, by which it is kept and found), the icon (the small picture showing its kind — the parcel's face), the size (the room it takes on the keeper, in KB and MB), and the last-changed date (the file's own diary line — the answer to 'which version is current?'). All four are readable in the explorer's details view, without opening anything.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The five kinds: text (letters, reports), images (photographs, drawings), sound (songs, voice notes), video (films, clips) — and programs (the guests of Module 3, the system's own files).",
        "The surprise: programs are files too. The definition that makes it so: a program is instructions saved as numbers (Module 3 Chapter 1's definition of software) — and that is exactly what a file is: information saved as numbers. The browser, the photo editor, the operating system's manager — all parcels on the same shelves as the family's letters, wearing the same four facts.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The sorting sentence: the family's files are the only copies in the world — the program's files can always be fetched again. Back up the family's files, always; the machine's files, never.",
        "One file on each side: the family's side — the photograph of last summer (taken once, existing only on the family's keepers; no re-download can ever bring that exact moment back). The machine's side — the browser (a guest of Module 3: whatever happens to it, it installs again from its official door in an afternoon). The line sorts every backup, every uninstall, and every 'what do I save?' decision the family will make.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Pages per photograph: one photograph ≈ 3 MB = 3,000 KB (the course's 1000-based ladder); one page ≈ 30 KB. Pages: 3,000 ÷ 30 = 100. One photograph weighs as much as a hundred pages of text.",
        "Forty photographs: 40 × 3 MB = 120 MB, which is 120,000 KB. In pages: 120,000 ÷ 30 = 4,000 pages of text. One album evening outweighs four thousand pages — which is why the keeper's fullness is the photographs' doing, and why 'we only write letters!' never survives the arithmetic.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The letters: 12 × 30 KB = 360 KB. The photographs: 800 × 3 MB = 2,400 MB = 2,400,000 KB.",
        "The comparison: 2,400,000 ÷ 360 ≈ 6,600. The photographs outweigh the letters by about six thousand seven hundred to one.",
        "What it explains: the keeper's fullness has an author — the photographs, by nature of what they hold (an image is thousands of times heavier than the words describing it). Nothing is wrong: media is heavy. But the growth is predictable (photographs accumulate every weekend), and the keeper's room questions will keep coming — which is why the ladder arithmetic is a habit, not a one-off.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "What happened, exactly: the word processor (a guest) opened the file and loaded a working copy into the desk's memory; the word was changed in that desk copy; closing without saving discarded the desk copy — the change died with it. The keeper's parcel was never touched: its date-modified still reads the last save, its contents still hold the original word.",
        "Why the change died: Module 1 Chapter 4's model — the machine works in the desk (memory) and writes to the shelf (storage) only when told. Saving is the only act that writes; everything else is temporary.",
        "What it proves about saving: opening does not change a file (the family can read freely without fear); unsaved work does not exist (the thought, not the parcel); and 'save early, save often' is the rhythm that keeps the desk's copy and the shelf's copy agreeing — so a power cut costs minutes, never hours.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The diagnosis: 'everything important is on my phone' treats the phone as a vault, and the fleet view says otherwise — the phone is one small keeper among several, the most losable of them (dropped, drowned, stolen, broken), and the census question destroys the claim: 'what lives ONLY on the phone?' — the last weeks' photographs, the voice notes, the scans taken on it. Those are the family's files by the sorting sentence: unique, the only copies in the world.",
        "The claim's other half — 'we don't need backups' — fails on the line itself: the family's files are the only copies in the world, so by definition a backup is the only way a second copy can exist. The phone holds originals, not backups of anything; and the laptop (the main cabinet) holds the family's documents that the phone does not have at all. 'On my phone' is one copy on one keeper — the exact shape of the beginner's tragedy.",
        "The evening's remedy: run the census (the guided practice's table) — walk the phone, list what lives only there; then copy those weeks' photographs and notes to the laptop (the main cabinet) deliberately; and start Chapter 7's plan with the census's third column as its to-do list. The claim is not corrected by argument; it is corrected by one evening of copying.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The census, designed: walk every keeper the family owns — the laptop (the main cabinet: documents, records, photographs, coursework), the phone (photographs, voice notes), the camera card (the weekend's photographs, waiting), the USB stick (the travelling copies) — and at each keeper ask the question that matters: 'what lives ONLY here — what would be lost if this keeper died tonight?' Record the answers in the census table: the keeper, what lives there, what lives ONLY there, the action it asks for.",
        "The output: the family's first inventory — a list with names, counts, and weights (the ladder's arithmetic applied to real folders), with every unique parcel marked. The census also sorts by the line as it goes: the family's files (to protect) against the machine's (to reinstall) — so the plan will not waste copies on installers.",
        "Why Chapter 7 must wait for it: the backup plan protects exactly the census's third column — the unique parcels with no second copy. A plan built without the census protects the wrong things (the installers get copied; the only copy of the summer's photographs does not), misses the scattered uniques (the phone's recent weeks, the card's waiting photographs), and cannot say when it is done. The census is the plan's ground truth: protect what exists, where it exists — nothing more, nothing less.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The file as the machine's whole point: Module 1's model gave the machine its shape — a fast, literal clerk taking input, processing, producing output, and (the fourth stage) storing what matters; the storage stage is the file's birth, the moment a thought becomes a parcel. Module 2 built the keeper — the filing cabinet that holds everything when the power is off, measured in the ladder's units, with the 3-2-1 promise named in advance. Module 3 populated the machine with the household and the guests — themselves files, instructions saved as numbers — whose entire job is opening, changing, and saving the family's files. So the chain runs one way: the hardware serves the software; the software serves the files; and the files are the family's — the reason any of it exists.",
        "The module's road, as the craft of protecting the unique: Chapter 1 named the file and drew the line (the family's files unique; the machine's replaceable). Chapter 2 gives each file a home — the folder, the drawer, the tree. Chapter 3 builds the family's own tree — planned, named, tidy. Chapter 4 names everything in it — labels that say what the parcel is, extensions that tell the household which guest to bring. Chapter 5 teaches the clerk's five acts — copy, move, rename, delete — with the bin as the recovery room. Chapter 6 reads the addresses — the paths that make any file findable in seconds. Chapter 7 makes the copies — three of them, two kinds of media, one off-site — and tests the restore that proves the whole craft. Seven chapters, one purpose: the unique things, kept alive through every failure that does not take the family itself.",
        "The sentence for the notebook: the family's files are the only copies in the world — the keeper's craft exists to keep them so. Every skill in this module is that sentence with hands: naming it, housing it, moving it, addressing it, and — in Chapter 7 — guaranteeing it.",
      ],
    },
  ],

};
