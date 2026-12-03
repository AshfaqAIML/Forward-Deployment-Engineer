// Course 1 (lit1) — Module 4 Chapter 1 content, part A.
// Chapter: "What Is a File?" (Module 4 — Working with Files and
// Folders). Chapter 1 of 7 — the module opens: the keeper's craft.
// Arithmetic in scripts/lit1_m4_math_check.py (sizes 1000-based).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Working with Files and Folders",
    chapter: "What Is a File?",
    coverTitle: "What Is a File?",
    coverMeta: [
      "Module 4 — Working with Files and Folders · Chapter 1 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 1's keeper and Module 3's household — now the family's own files",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 4, Chapter 1: What is a file? · FDE Academy",
    intro: {
      para: "Three modules have built the machine and its model. Module 1 drew the fast, literal clerk — input, processing, output, and the storage stage where everything worth keeping is written down. Module 2 opened the case and met the keeper: the drive that holds everything when the power is off, with the 3-2-1 backup rule named in advance. Module 3 taught the software — the household that manages and the guests that serve, every one of them instructions saved as numbers. This module is where the family's own work finally takes the stage: the files. Everything the family will ever make with the machine — every letter, photograph, record, and table — is a file, and this module teaches the keeper's craft: what files are, how folders organise them, how names and types work, how they are copied and moved and recovered, how their addresses are read, and how they are backed up so that no failure takes them.",
      para: "The module matters because files are the machine's whole point. The hardware serves the software; the software serves the files — the family's documents, photographs, and records are the reason any of it exists, and they are the one part of the machine that cannot be replaced: a broken program can be installed again from its official door, but a lost photograph is lost everywhere, forever, because nothing else in the world has a copy. That asymmetry — programs replaceable, your files unique — is the module's spine, and it is stated in the first lesson so that every skill afterwards (naming, organising, copying, backing up) knows what it is protecting.",
      para2: "The chapter keeps the course's promises while it works. The keeper is still Module 2's filing cabinet, and a file is still a parcel on its shelf — named, sized, and dated, exactly as Module 3 Chapter 5's receipts taught the family to read installs. Software is still instructions saved as numbers (Module 3 Chapter 1's sentence), and this chapter's quietest revelation is that programs are files too — the guests are parcels on the same shelves as the family's letters. And the arithmetic habit holds: file sizes are counted in the course's 1000-based kilobytes and megabytes, computed rather than guessed.",
      para3: "Three lessons carry the chapter. Lesson 1 names the file: what it is, what it holds, where it lives, and the four-plus-one kinds (text, images, sound, video — and programs). Lesson 2 draws the line that sorts everything: the family's files against the program's files — yours unique, theirs replaceable — with file size and the act of opening a file between. Lesson 3 widens the lens: files on every device the family owns, copies and originals, and the module's road — six chapters of the keeper's craft, from folders to backups.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The file's own vocabulary — name, size, icon, kind — is the daily vocabulary of the keeper's craft; the module's six remaining chapters assume every one of them.",
    workedIntro: "The worked examples make the abstract concrete: one file followed from keystroke to shelf; the family's files sorted from the machine's files in one evening's census; and the size arithmetic done honestly — five photographs, one album, and what the keeper says.",
  },

  objectives: [
    "Say what a file is in one sentence — a named piece of information saved on the keeper — and place every document, photograph, and program inside that definition.",
    "Name the four things every file carries: its name, its icon (showing its type), its size, and its last-changed date — and read all four in the file explorer at a glance.",
    "List what files can hold — text, images, sound, video, and programs — and connect programs back to Module 3's definition (instructions saved as numbers).",
    "Draw the line between the family's files (unique — the only copies in the world) and the program's files (replaceable — installable again from official doors), and state why the line sorts every backup decision.",
    "Read a file's size in kilobytes and megabytes with the course's 1000-based units, and compare two files' sizes to say which is heavier and why.",
    "Open a file deliberately — choosing the right program for the job — and describe what the household does when a file is double-clicked.",
    "Find files on every device the family owns (laptop, phone, camera card, USB stick) and say which copies are originals and which are copies.",
  ],

  familiar: {
    paras: [
      "Every office has a filing cabinet, and every filing cabinet holds papers — and the paper is the right likeness for a file, because a paper is exactly what a file is. One paper, one matter: a letter, a photograph, a receipt, a form. Each has a name (written on it, or on its tab), a kind (a letter is a letter; a photograph is a photograph), a size (one page or twenty), and a date (when it was made or last changed). The cabinet keeps them all when the office is closed and the lights are off — and the papers are the office's whole point: the desks, the chairs, the clerk, and the electricity all exist so that these papers can be written, kept, and found again.",
      "Now watch the office clerk handle one paper, because it shows what the machine does with every file. The clerk writes the letter (creating it), writes a name on its tab (naming it), puts it in a folder in the second drawer (organising it), takes a photocopy for the archive (copying it), carries the original to the client's drawer (moving it), corrects the tab when the matter changes (renaming it), and — when the matter is done and the retention list says so — shreds it (deleting it). Every one of those acts has a machine equivalent, and this module teaches all of them. The cabinet's craft is the keeper's craft, and it is older and wiser than any computer.",
      "And one likeness for the asymmetry that gives the module its spine: the office's filing cabinet holds two kinds of papers. The client letters and the photographs and the signed contracts — the papers that exist nowhere else, that no printer could reprint and no clerk could rewrite from memory. And the printed forms and the instruction sheets — the papers the office ordered from the stationer's catalogue, replaceable by one phone call. The clerk backs up the first kind with her life and never bothers photocopying the second. Every filing cabinet in the world makes this distinction; by the end of Lesson 2, the family will too.",
    ],
    transition: "We begin with the paper itself: what a file is, and what every file carries.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The file: a named piece of information, kept",
      paras: [
        "The word 'file' is used every day and understood rarely — 'my files', 'file this', 'a file folder' — and behind the familiarity hides a simple, exact idea. This lesson names it: what a file is, the four things every file carries, what files can hold, and where they live. By the lesson's end, every object the family has ever saved on any machine will be a known thing with a known shape.",
      ],
      concepts: [
        {
          term: "A file is a named piece of information saved on the keeper",
          what: "A file is a named piece of information — text, a photograph, a song, a video — saved on the keeper so that it survives past the moment. Every word of the definition works. Named: the file carries a label (the name) by which it is kept and found; unnamed information is a thought, not a file. Information: the contents mean something to a person — a letter's words, a photo's image, a song's sound. Saved on the keeper: written to Module 2's filing cabinet — the drive that keeps everything when the machine is off. Work that is not saved dies with the power; work that is saved becomes a parcel on a shelf, keepable for decades.",
          why: "Because the definition is the foundation the whole module stands on, and the beginner's confusions all come from half-knowing it. The person who thinks a file is 'the icon on the desktop' cannot say where it lives (the icon is a handle, not the file). The person who thinks 'it's in the machine somewhere' cannot find it again (it is on the keeper, at an address — Chapter 6's subject). And the person who thinks unsaved work is safe loses it at the power cut (saved means written to the keeper — nothing else counts). One exact definition, learned once, and every later skill has something true to stand on.",
          how: "Test the definition against the family's own machine. Open the file explorer (the window that shows the keeper's contents — the cabinet's drawers made visible) and look at anything: a document, a photograph, an installer left over from Module 3 Chapter 5's ceremony. Each one has a name, a kind, a size, a date — the definition's four facts, printed on the face of every file. Say the sentence over one real file, naming its facts aloud: 'this is a file: named school-report, holding text, saved on the keeper, 240 KB, changed Tuesday.' The abstract becomes a parcel in the hand.",
          where: "Every act of computing: the letter written at noon, the photograph taken at the weekend, the song downloaded at midnight — all files, all on keepers.",
          connects: "Module 1 Chapter 4's storage stage is where files are born (the fourth stage of every cycle); Module 2 Chapter 4's keeper is where they live; and this module is where the family learns to work with them — this chapter names the parcel, and six chapters teach the craft.",
        },
        {
          term: "What every file carries — name, icon, size, date",
          what: "Every file presents four facts, visible in the file explorer without opening it. The name: the file's label — the words the family gave it, plus the type suffix (Chapter 4's subject). The icon: the small picture that shows the file's kind — a document's page, a photograph's thumbnail, a program's emblem — the parcel's face. The size: the room the file takes on the keeper, counted in kilobytes and megabytes (the course's 1000-based units). The date: when the file was last changed — the file's own diary line, and the family's best tool for answering 'which version is the new one?'",
          why: "Because these four facts are how files are managed without opening them — the clerk reads tabs and dates before pulling a paper out, and so does the family. The name is findability (Chapter 4's whole craft). The icon is recognition at a glance. The size is room-keeping (a photograph is thousands of times heavier than a letter, and the keeper's space is finite — Module 2's arithmetic). The date is truth: when two files share a name, the date says which is current; when a folder looks wrong, the dates tell the story. Beginners ignore all four and open everything; the family that reads the facts first works faster and safer.",
          how: "Read the four facts on five real files, aloud, until it is reflex. In the file explorer, switch the view to the one that shows details (the list with columns: name, date modified, type, size) — the cabinet's card catalogue. Pick a document (small size, recent date), a photograph (heavier by hundreds of times), a video (heaviest), an old file (a year's dust on its date). For each: name (what does the label say about the contents?), icon (what kind?), size (how much room?), date (how fresh?). The reading takes seconds and answers the question beginners answer by opening: 'what is this thing?'",
          where: "Every file explorer view, every folder the family will ever open — the four facts are the surface of the whole keeper.",
          connects: "The name gets its full craft in Chapter 4 (names, extensions, types); the size gets its arithmetic in Lesson 2 and Module 2 Chapter 4's room-keeping; the date is the version-sorter that Chapter 5's renaming and Chapter 7's backups both lean on.",
        },
        {
          term: "What files hold — text, images, sound, video, and programs",
          what: "A file can hold any kind of information the machine can store, and the family's days touch five kinds. Text: letters, reports, lists — the written word. Images: photographs, drawings, scans — the visible world. Sound: songs, voice notes, recordings. Video: films and clips — images and sound moving together. And the fifth kind, the quiet one: programs — the guests of Module 3, which are files too, because a program is instructions saved as numbers, and that is exactly what a file is. The kinds differ in what they hold and in their weight: a page of text is light; a photograph is heavier; a video is heaviest of all.",
          why: "Because the kinds explain the machine's whole economy of room and time. The beginner asks why the keeper fills up ('it's just documents!') — because one minute of video outweighs a hundred pages of text by a thousandfold, and photographs accumulate like tides. The kinds also explain behaviour: why a photograph opens in one guest and a letter in another (Chapter 4's types and their programs), and why copying a video to a USB stick takes a breath while the text file lands instantly (the roads and the room, feeling weight). Module 3 Chapter 1's sentence — software is instructions saved as numbers — comes full circle here: the programs are files on the same shelves, wearing the same four facts.",
          how: "Weigh the kinds honestly, once, with the arithmetic habit. A page of text: about 20-30 KB (the course's 1000-based KB — a thousand bytes each). A photograph from a phone: about 3 MB (three thousand KB — a hundred pages' weight in one picture). A minute of video: tens to hundreds of MB. Compare: five photographs weigh about 15 MB — as much as roughly five hundred pages of text (5 × 3 MB = 15 MB; one page ≈ 30 KB, so 15,000 KB ÷ 30 ≈ 500). The arithmetic is the course's: computed, not guessed — and it explains the keeper's fullness before Chapter 7 ever has to.",
          where: "Every folder in the family's life — the kinds mix everywhere, and the weights explain what the keeper is doing.",
          connects: "Module 3 Chapter 1's definition (instructions saved as numbers) includes the guests in the file family; Module 2's KB/MB/GB ladder is the counting system; and Chapter 4 maps kinds to extensions and programs.",
        },
        {
          term: "Where files live — on the keeper, in folders, at addresses",
          what: "Files live on the keeper — Module 2's drive, the filing cabinet that keeps everything when the machine sleeps. But the keeper is not one flat shelf: it is a cabinet of drawers, and the drawers are folders — containers that hold files and other folders, nested like the office's drawers within drawers. Every file sits inside at least one folder, and its exact position — which drawer, which folder, which folder within — is its address: the path, Chapter 6's whole subject. The file explorer is the window onto all of it: the cabinet opened, the drawers visible, the facts readable.",
          why: "Because 'where does my file actually live?' is the beginner's first lost-file question, and the answer has three layers that must be kept separate: the keeper (which drive — the cabinet), the folder (which drawer — Chapter 2's subject), and the path (the full address — Chapter 6). The beginner who conflates them searches the whole machine for a file whose location they could have read off its address. The desktop itself is a folder (the top of the desk, not a magic surface), and 'my documents' is another — knowing this turns the screen's furniture into the cabinet's map.",
          how: "Open the file explorer and walk one layer at a time. The keeper: the explorer's sidebar names the drives (the cabinet or cabinets the family owns). The folders: open the keeper and see the drawers — Documents, Pictures, Downloads, and the family's own. The files: open a folder and see the parcels, each wearing its four facts. Then the address: click the explorer's address bar once and the path appears (the file's full address, read part by part in Chapter 6). Three layers, one walk — the machine's storage becomes a cabinet with a map.",
          where: "Every save, every find, every backup — all of it lives or dies on knowing where files are.",
          connects: "Chapter 2 gives the folder its full treatment (the drawer, the tree); Chapter 6 reads the address; Module 5's browser will drop new parcels into the Downloads drawer (the on-ramp folder) — the family will already know where that is.",
        },
      ],
      figure: {
        file: "lit1_m4_ch1_fig1_file.png",
        caption: "Figure 4.1 — A file, drawn: the named parcel on the keeper's shelf — name (with its type suffix), icon, size, last-changed date, and the contents saved as numbers — with the five kinds a file can hold, and the keeper line beneath.",
        reading: [
          "Reading the picture: one file as the cabinet sees it. The name at the top (school-report.docx — label first, type last: Chapter 4's two-part name), the icon as the parcel's face, the size and date as the other two facts, and the orange strip as the contents — the report's words, saved as numbers, exactly as Module 3 Chapter 1 said software is. The parcel's shape is the same for every kind: only the contents and the weight differ.",
          "Read the five kinds beneath as the family's whole inventory: text, images, sound, video — the family's information — and programs in orange, the guests of Module 3, which are files too. The weights climb left to right: a letter is light, a video is heavy, and the keeper's room is finite.",
          "Use the bottom line as the chapter's definition anchor: a file that is not saved is a thought; a file that is saved is a parcel on a shelf. Every skill in this module — naming, organising, copying, backing up — acts on parcels, and every skill assumes the parcel was saved first.",
        ],
      },
      exercise: {
        title: "Exercise — The file, named and weighed",
        task: "Part one: say what a file is in one sentence, then read the four facts (name, icon, size, date) of any file you can see. Part two: a page of text weighs about 30 KB and a phone photograph about 3 MB — how many pages of text weigh as much as ONE photograph? Show the arithmetic. Part three: name the five kinds a file can hold, and say which kind is the surprise and why.",
        hint: "A named piece of information saved on the keeper. The arithmetic: 3 MB = 3,000 KB; 3,000 ÷ 30 = 100 pages per photograph. The surprise: programs are files too — Module 3's guests are parcels on the same shelves.",
        solution: [
          "The sentence and the facts: a file is a named piece of information saved on the keeper. Reading a real file: its name (the label — what the contents are called, with the type suffix at the end), its icon (the parcel's face, showing the kind), its size (the room it takes — 240 KB for the report), and its last-changed date (the file's own diary line — which of two same-named files is current). Four facts, readable in the explorer's details view without opening anything.",
          "The arithmetic, shown: one photograph ≈ 3 MB and 1 MB = 1,000 KB (the course's 1000-based units), so one photograph ≈ 3,000 KB. One page of text ≈ 30 KB. Pages per photograph: 3,000 ÷ 30 = 100. ONE photograph weighs as much as a hundred pages of text — which is why photographs fill keepers while letters never do, and why the five-photograph weekend weighs 5 × 3 = 15 MB.",
          "The five kinds: text (letters, reports), images (photographs, drawings), sound (songs, voice notes), video (films, clips) — and programs, the surprise: the guests of Module 3 are files too, because a program is instructions saved as numbers (Module 3 Chapter 1's definition), which is exactly what a file is. The browser, the photo editor, the system's own manager — all parcels on the same shelves as the family's letters, wearing the same four facts.",
        ],
      },
    },
  ],

};
