// Course 1 (lit1) — Module 4 Chapter 6 content, part A.
// Chapter: "Understanding File Paths" (Module 4 — Working with Files
// and Folders). Chapter 6 of 7 — the tree's addresses.
// Arithmetic in scripts/lit1_m4_math_check.py (path parts).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Working with Files and Folders",
    chapter: "Understanding File Paths",
    coverTitle: "Understanding File Paths",
    coverMeta: [
      "Module 4 — Working with Files and Folders · Chapter 6 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-5 — the tree, built, labelled, and worked",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 4, Chapter 6: Understanding file paths · FDE Academy",
    intro: {
      para: "The tree is built, labelled, and worked — and every file in it has an address that most users never read: the path. This chapter teaches the addresses: what a path is (the file's route from the root of the keeper to the file itself, written as one line), how it is read part by part (the drive, the rooms, the file — left to right, each step a folder, the last step the file), and the two accents the world's households write it in (the Windows backslash starting at a drive letter; the Linux forward slash starting at the root). The path is where Chapters 1-5's whole model becomes written language: the tree drawn in Chapter 2, the labels crafted in Chapter 4, and the acts of Chapter 5 all have addresses, and the addresses can be read, spoken, and written.",
      para: "The chapter's practical centre is the habit that prevents the lost file entirely: read the address before saving. The blind save — pressing Save without looking where the dialog says the file will live — is the lost file's birth, and every 'where did it go?' story in the family's history is a blind save wearing a memory. The read save never loses one: the dialog's address bar says where the file WILL live, the family reads it (two seconds), and the file lands where it was meant. The same habit runs after searching (the found file's address tells where it truly lives — and whether it belongs there) and when helping another family member (the path spoken aloud travels to another machine on paper).",
      para2: "The chapter keeps the accents honest and equal: Windows and Linux write the same address with different punctuation (the backslash and the drive letter; the forward slash and the root written as a single slash) — Module 3 Chapter 4's two households, one craft, at the address level. No accent is better; both are read left to right, both have a root, both name every room between the start and the file.",
      para3: "Three lessons carry the chapter. Lesson 1 reads the path: the address defined, the parts named, both accents walked, and the explorer's address bar introduced (where you are, written). Lesson 2 uses the path: the save dialog read before saving, the full address against the folder-you-stand-in, the shortcuts that make deep trees livable, and the path in the wild. Lesson 3 installs the habit and names the failure mode (the stale address — the moved file's old address no longer answers), and points to the module's last chapter: the guarantees.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The addresses' vocabulary — path, root, drive, separator, the address bar — is the language of every support call, every tutorial, and every later course; the family speaks it from this chapter on.",
    workedIntro: "The worked examples read and use the addresses until they are boring: one path read part by part in both accents; the blind save cured (the dialog read aloud, the file where the family meant it); and the found file's address read — the misfiled parcel re-homed by its own address.",
  },

  objectives: [
    "Say what a path is in one sentence — the file's route from the root of the keeper to the file, written as one line — and draw it against the tree (Chapter 2's map, written).",
    "Read a path part by part, left to right: the root or drive, each folder as a room, the last step the file — and say what the separators (the slashes) are doing.",
    "Walk both accents — the Windows path (the drive letter, the backslashes) and the Linux path (the root as a single slash, the forward slashes) — and say that they are the same address in two punctuations.",
    "Use the explorer's address bar: click it once and where you are becomes written — the tree's current room, named.",
    "Read the save dialog's address before pressing Save — and state the blind save as the lost file's birth, prevented.",
    "Distinguish the full address (from the root) from directions from where you stand, and use the shortcuts (pinned folders, recent files) that make deep trees livable.",
    "Apply the path habit family-wide: read before saving, read after searching, speak the route when helping someone on another machine.",
  ],

  familiar: {
    paras: [
      "Every postal address is a path, and the world has agreed on its grammar for centuries: the smallest thing last, the biggest first — or reversed, depending on the country's custom, and consistently within each. A letter addressed 'Adeyemi, 14 Palm Street, Ikeja, Lagos, Nigeria' names every container from the person up to the country: the person lives in the house, the house is on the street, the street is in the district, the district in the city, the city in the nation. Miss one level and the letter still arrives (the postman's local knowledge); miss the street and it does not. The address works because every level is named, in order, without gaps.",
      "The office's filing room reads addresses the same way, aloud: 'the green cabinet, second drawer, folder marked INSURANCE, the paper behind the blue divider' — four levels, named in order, and any clerk in the building could fetch the paper from the instruction alone. The address is how the filing room's knowledge travels: from one clerk's memory to another's, on paper, without walking. The room's map is useless if its addresses cannot be written — and the family's tree, from Chapter 3 on, is exactly such a room.",
      "And one likeness for the two accents: the same house, addressed in two countries' customs — one writes the number first and the country last, the other reverses it, and both are correct, at home. A traveller learns to read both; neither traveller declares the other's custom wrong. The machine's two households (Windows and Linux, Module 3 Chapter 4) address the same tree in two punctuations, and the family reads both — the craft is the reading, not the punctuation's politics.",
    ],
    transition: "We begin with the address itself: what a path is, and how it is read.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The path: the tree's address, written",
      paras: [
        "Every file's location can be written as one line — the path — and this lesson reads the line: what it is, its parts in order, the two accents the world writes it in, and the explorer's address bar that shows where you are. By the lesson's end, the tree of Chapters 2-5 is no longer just a picture; it is a map with addresses, and the addresses can be spoken.",
      ],
      concepts: [
        {
          term: "A path is the file's address — the route, written as one line",
          what: "A path is the file's full address on the keeper: the route from the very top of the tree (the root) down through every folder to the file itself, written as one line. 'C:\\Users\\Ada\\Documents\\School\\letter.docx' says: the drive C, then the folder Users, then Ada's folder, then Documents, then School — and there, the file letter.docx. Every file has exactly one full address (the tree has no forks that share a leaf), and the address is read left to right: each step is a folder, the last step is the file. Chapter 2's tree was the picture; the path is the same tree, written.",
          why: "Because the address is where the tree's findability becomes portable knowledge: 'my letter is in School' is the family's memory; 'C:\\Users\\Ada\\Documents\\School\\letter.docx' is the letter's address — writable on paper, speakable on the phone, followable by another person on another machine. The beginner's 'it's somewhere in my documents' cannot be written, followed, or supported; the path can do all three. And the path is what the machine itself reads: every open, every save, every shortcut is the machine following an address — the household's whole work is addresses, executed.",
          how: "Write one real address on paper, from the tree. Open the explorer at the family's School folder; click the address bar once (it turns from the friendly crumbs into the written line); read it left to right aloud ('the drive C, Users, Ada, Documents, School'); copy it to the notebook beside the file's name. The tree, the address, and the paper: the family has just written a file's location in the machine's own language — the skill the whole chapter drills.",
          where: "Every file, every folder, every machine — the path is the universal address; the explorer's address bar writes it on demand.",
          connects: "Chapter 2's tree is the map the path writes; Chapter 4's labels are the last step's words; and Module 5's browser will name addresses too (the web's addresses — the same idea, one world over).",
        },
        {
          term: "Reading a path part by part — root, rooms, file",
          what: "The path is read left to right, and its parts have names. The root: the very top of the tree — on Windows, the drive ('C:\\' — the colon says 'drive'); on Linux, the single slash ('/' — pronounced 'root'). The rooms: each folder between the root and the file, separated by the separator (the backslash on Windows, the forward slash on Linux) — each step descends one level of Chapter 2's tree. The file: the last step, the leaf itself, wearing its extension (Chapter 4's type, riding the label). Reading 'C:\\Users\\Ada\\Documents\\School\\letter.docx' aloud: 'drive C, Users, Ada, Documents, School — letter.docx' — five steps, four rooms, one file.",
          why: "Because the reading is the skill that turns the line from noise into directions: the beginner sees 'C:\\Users\\Ada\\...' as machine soup; the family that reads parts sees a route with rooms ('the drive, the household's folder, the drawer, the folder, the file') — and can answer the three practical questions instantly: where does this file live (follow the rooms), why can't it be found (one of the rooms is wrong), and where would a copy live (the same route, a different last step). The separators are the doorways between the rooms — which is why they are the forbidden characters of Chapter 4 (a file named with a slash would break the doorway grammar).",
          how: "Read three paths aloud, part by part, with the tree beside. The family's letter: 'C:, Users, Ada, Documents, School, letter.docx' — and each part pointed to on the tree view (the route walked as it is read). A deeper file: '...Documents\\Receipts\\2026\\scan-bill.pdf' — three rooms under Documents, the year folder the honest exception (Chapter 2's discipline, felt). A neighbour's path on a stick ('E:\\backup\\Documents\\...') — the drive letter changed: the same tree, a different cabinet. The reading is seconds, and it is the support-call skill for life.",
          where: "Every address bar, every error message ('file not found: ...'), every tutorial and support page — all written in paths.",
          connects: "Chapter 2's levels are the parts (level one, level two — the path counts them); Chapter 4's extensions ride the last part; and the forbidden characters of Chapter 4 are the separators, kept for exactly this grammar.",
        },
        {
          term: "The two accents — Windows and Linux, one address",
          what: "The world's two big households write the same address in two punctuations. The Windows accent: the address starts with a drive letter and a colon ('C:\\'), the folders are separated by backslashes ('\\'), and each keeper (each drive) has its own letter (C for the main cabinet, E for the stick when it is plugged in). The Linux accent: the address starts at the root, written as a single forward slash ('/'), the folders are separated by forward slashes ('/'), and every keeper is mounted into the one tree (the stick appears as a folder inside the tree, not as a separate letter). Same information, same order (root, rooms, file), different punctuation — and the reading is identical: left to right, each step a room, the last step the file.",
          why: "Because the family meets both accents (the laptop and the stick on Windows; the Linux household of Module 3 Chapter 4; the web's addresses use the forward-slash family), and the beginner who thinks in one accent is stranded by the other's punctuation. The deeper lesson is the course's oldest: one craft, either household — the tree (Chapter 2), the labels (Chapter 4), and the acts (Chapter 5) were identical across households, and the addresses are too: root, rooms, file. The punctuation is the household's dialect; the route is the truth.",
          how: "Read the same file's address in both accents, side by side, and mark what changed: 'C:\\Users\\Ada\\Documents\\School\\letter.docx' against '/home/Ada/Documents/School/letter.docx' — the drive letter and backslash became the root slash and forward slashes; every room kept its name and order. Then the stick's arrival, told in both accents: Windows gives it a letter ('E:\\'); Linux mounts it in the tree ('/media/Ada/STICK/'). The file's route is the same route; the punctuation is the household's habit.",
          where: "Every machine the family will ever touch; every tutorial; the web's addresses (the forward-slash family).",
          connects: "Module 3 Chapter 4's two-households lesson is this concept's parent; Chapter 4's forbidden characters are the two slashes and their cousins (the grammar, kept); and Module 5's web addresses use the forward-slash family — the accent met here is the web's own.",
        },
        {
          term: "The address bar — where you are, written",
          what: "The explorer's address bar is the path made visible: the strip at the top of the window that shows where you are. Normally it draws the route as friendly crumbs (the boxes you can click to climb); click the empty part of the bar once, and it turns into the written line (the full path, selectable and copyable). The address bar is also writable the other way: type or paste an address into it and the explorer walks there — the address as a command. It is the single most useful strip on the window: where you are, written; where you want to go, typed.",
          why: "Because 'where am I?' is the deep-tree question, and the answer is usually visible but unread: the crumbs show the route in pictures; the written bar shows it in the machine's language (copyable to the notebook, pasteable into a message, comparable between two windows). The beginner loses files in deep trees because 'where am I' was never written; the family that reads the bar knows its position at every step — and the Chapter 3 tree's routes become written routes the family can paste into messages and support calls.",
          how: "Learn the bar's three uses, one per minute. Use one — read: navigate three folders deep and click the bar; the full address appears; read it aloud part by part. Use two — copy: with the bar in its written form, Ctrl+C the address into the notebook (the file's location, on paper). Use three — go: paste a neighbour's address into the bar, press Enter, and the explorer walks there (the address as the command). Three uses, one strip — the tree's map and its search-and-rescue, in one.",
          where: "Every explorer window; every save dialog (its address line is the same idea — Lesson 2); every support conversation.",
          connects: "Chapter 2's tree view is the map; the address bar is the map's written legend; Chapter 5's searches end at the address bar (the found file's location, made readable); and the save dialog of Lesson 2 is the bar's most important appearance.",
        },
      ],
      figure: {
        file: "lit1_m4_ch6_fig1_path.png",
        caption: "Figure 4.11 — The path as an address: the same file's route written in both accents — the Windows path (the drive letter, the backslashes) and the Linux path (the root as a single slash, the forward slashes) — each part named (the drive, the household, the drawer, the folder, the file), and the path's three facts beneath.",
        reading: [
          "Reading the picture: one file's address, written twice. The Windows accent (teal): 'C:\\Users\\Ada\\Documents\\School\\letter.docx' — the drive letter with its colon, the backslashes as doorways, the rooms in order, the file last. The Linux accent (orange): '/home/Ada/Documents/School/letter.docx' — the root as a single slash, the forward slashes as doorways, the same rooms in the same order. Same address, two punctuations — the household's dialect, not the route's truth.",
          "Read each part's label beneath its segment as the route's story: the drive (which cabinet), the household's folder (whose home), Documents (the drawer), School (the family's folder), and the file (the leaf — wearing its extension from Chapter 4). Left to right: each step descends one level of Chapter 2's tree.",
          "Use the craft panel as the chapter's three facts: one file, one full address; the address read left to right (each step a folder, the last the file); and the address bar as the writer (click it once — where you are becomes written, copyable, and pasteable).",
        ],
      },
      exercise: {
        title: "Exercise — The address, read and written",
        task: "Part one: read this path part by part, aloud: 'C:\\Users\\Ada\\Documents\\Receipts\\2026\\scan-bill.pdf'. Part two: write the same file's route in the Linux accent, and say what changed and what did not. Part three: use the address bar's three uses on the family's real tree — read it, copy it to the notebook, and paste a neighbour's address to walk there.",
        hint: "Drive C, Users, Ada, Documents, Receipts, 2026, scan-bill.pdf — seven steps, six rooms, one file. The Linux accent: '/home/Ada/Documents/Receipts/2026/scan-bill.pdf' — the punctuation changed, every room kept its name. The three uses: read, copy, go.",
        solution: [
          "The reading, part by part: 'C:' — the drive (the cabinet; the colon says drive); 'Users' — the machine's households folder; 'Ada' — this household's folder; 'Documents' — the household's drawer (Chapter 1's reveal); 'Receipts' — the family's folder (Chapter 3's build); '2026' — the honest year-folder (the weight demanded it — Chapter 2's exception); 'scan-bill.pdf' — the file, the leaf, wearing its extension (Chapter 4). Six rooms, one file — the route walked, left to right.",
          "The Linux accent, written: '/home/Ada/Documents/Receipts/2026/scan-bill.pdf'. What changed: the punctuation only — the drive letter and backslashes became the root slash and forward slashes (the root written as '/'; the doorways leaning the other way). What did not change: every room's name, their order, and the file at the end — the route is the truth; the punctuation is the household's dialect.",
          "The three uses, performed: read — three folders deep, the bar clicked, the full address read aloud part by part (where am I: answered, in writing); copy — the written address Ctrl+C'd into the notebook (the file's location, on paper — travelable, supportable); go — a neighbour's pasted address walked to by the bar (the address as the command; the machine's route-following, borrowed). Three uses, one strip — and the tree is now a map with written addresses.",
        ],
      },
    },
  ],

};
