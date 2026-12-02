// Course 1 (lit1) — Module 4 Chapter 2 content, part A.
// Chapter: "What Is a Folder?" (Module 4 — Working with Files and
// Folders). Chapter 2 of 7 — the drawer that makes the cabinet usable.
// Arithmetic in scripts/lit1_m4_math_check.py (tree counts).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Working with Files and Folders",
    chapter: "What Is a Folder?",
    coverTitle: "What Is a Folder?",
    coverMeta: [
      "Module 4 — Working with Files and Folders · Chapter 2 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's file — the named parcel on the keeper",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 4, Chapter 2: What is a folder? · FDE Academy",
    intro: {
      para: "Chapter 1 named the file — the named parcel on the keeper — and ended with the beginner's first lost-file question hanging in the air: a keeper holds thousands of parcels, and 'somewhere in there' is not an answer. This chapter names the thing that turns the pile into a map: the folder. A folder is a container that holds files and other folders — the cabinet's drawer, drawn inside the machine, and (the quiet miracle) holding smaller drawers within itself, so the household can sort as finely as it needs while everything stays in one visible tree.",
      para: "The folder is where the office likeness from Chapter 1 becomes exact. The machine's pioneers did not invent a new organisation; they copied the office's oldest one: the cabinet holds drawers, the drawers hold folders, the folders hold papers — and folders hold folders, which is the one thing the paper world only imitated (a folder in a folder is a drawer in a drawer). Everything the family will ever do to organise its files — Chapter 3's tree-building, Chapter 5's moves, Chapter 6's address-reading — is this one idea, used well: files live inside folders, folders live inside folders, and the tree that results is the map.",
      para2: "The chapter also teaches the discipline that folders demand, because containers can hoard as easily as they organise: the depth rule (two to three levels — deep enough to sort, shallow enough to see), the plain-name rule (folders speak the family's language), and the honesty rule (a folder earns its keep by holding things; a folder with one file in it is a question, not an answer). The syllabus's own emphasis — files and folder trees, nothing lost — begins here: 'nothing I save is ever lost' is first a matter of having a place for everything.",
      para3: "Three lessons carry the chapter. Lesson 1 names the folder: the container, the tree it begins, the findability it buys, and the surprise that the familiar surfaces (Desktop, Documents, Downloads) are themselves folders. Lesson 2 walks the working skills: creating a folder (the ceremony, both households), putting files in, reading the explorer's tree view, and the depth discipline. Lesson 3 plans the family's own tree (Chapter 3 will build it), looks at folders on the other devices, and lays the module's road.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The tree's vocabulary — folder, subfolder, branch, leaf, level — is the daily language of the keeper's craft; Chapter 3 builds with it, and Chapter 6's paths read it aloud.",
    workedIntro: "The worked examples run the tree until it is boring: the first folder created and used, both households side by side; the shoebox tamed (one chaotic folder sorted into a tree in twenty minutes); and the tree walked aloud — three levels, read from root to file.",
  },

  objectives: [
    "Say what a folder is in one sentence — a container that holds files and other folders — and match it to the cabinet likeness (drawer, folder, paper).",
    "Explain folders-within-folders as the tree: levels, branches, and leaves — and read a drawn three-level tree without hesitation.",
    "State why folders exist — findability: a place for everything, everything in its place — and say what a thousand-file shoebox costs versus the same files in a tree.",
    "Name the standard drawers (Documents, Pictures, Music, Video, Downloads) and say what each is for — including that the Desktop itself is a folder.",
    "Create a folder deliberately — right-click, New Folder, named immediately — in either household's file manager, and put files into it.",
    "Apply the depth discipline: two to three levels, folders that earn their keep, and the one-file-folder question asked honestly.",
    "Sketch the family's own first tree (Documents > School, Home, Receipts) in readiness for Chapter 3's build.",
  ],

  familiar: {
    paras: [
      "Open any office filing cabinet and the lesson is already there. The cabinet does not hold papers loosely — papers loose in a cabinet would be a paper avalanche, findable by luck. The cabinet holds drawers; the drawers hold folders; the folders hold papers, standing upright with their tabs showing, each folder labelled in the clerk's own hand: CLIENTS — A to D, INVOICES — 2026, INSURANCE. And in the best-kept offices, the folders hold folders: the CLIENTS drawer holds a folder per letter of the alphabet, and the A folder holds the actual client papers. Three levels, and any paper in the building can be in the clerk's hands in under a minute.",
      "Now the shoebox, because every household owns one and the contrast teaches the whole lesson. The shoebox holds receipts — every receipt the family ever received, unsorted, one thousand of them, in one box. Is the shoebox organised? No. Is it useless? No — everything is THERE. The shoebox's failure is not storage; it is findability: the box holds everything and can produce nothing on demand. The cabinet with the tree produces anything in seconds; the shoebox produces everything in an hour. Same papers, same box-size — the difference is the folders, and it is the difference between a filing system and a pile.",
      "And one likeness for the folders-within-folders, because it is the machine's one quiet invention: the office's folders sit side by side in the drawer — the machine's folders sit inside each other. The CLIENTS folder in the machine can hold a folder per client, each of which holds the client's letters, invoices, and contracts — sorting as deep as the household needs, without buying a second cabinet. The tree grows downward, and the drawer never fills up. That single difference is why the machine's cabinet, used well, beats the paper one at its own game.",
    ],
    transition: "We begin with the folder itself: the container, the tree, and what findability honestly costs.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The folder: a container that holds containers",
      paras: [
        "The folder is the keeper's drawer — and it is the whole organisation story in one object. This lesson names it, draws the tree it begins, prices the findability it buys, and reveals the surprise hiding in plain sight: the surfaces the family uses every day (the Desktop, Documents, Downloads) are themselves folders, sitting in the tree like every other drawer.",
      ],
      concepts: [
        {
          term: "A folder is a container that holds files and other folders",
          what: "A folder is a container on the keeper: it holds files, and it holds other folders — which hold files and other folders, and so on. That single sentence is the whole machine. The folder has a name (given by the family, Chapter 4's craft), holds whatever the family puts in it, and keeps its contents together as one thing the family can move, copy, and back up as a unit (Chapter 5's skills work on folders exactly as on files). In the file explorer, a folder shows as the familiar manila face — the drawer, drawn.",
          why: "Because the container is what turns storage into organisation. Chapter 1's definition made every file a parcel; but parcels loose on a shelf are a shoebox — the machine can hold thousands, and hold them uselessly. The folder gives every parcel an address within the cabinet ('in Documents, in School'), which is what makes 'where is it?' answerable, what makes 'put it with its kind' possible, and what makes Chapter 6's paths readable at all. The beginner's lost file is almost never lost — it is in a folder the beginner does not remember; the organised family's file is never lost, because its folder is its memory.",
          how: "See the container working, once. Open the explorer and look at Documents: it holds files AND folders side by side — and the folders hold more. Click into one folder, then into a folder inside it: the explorer walks the tree, and the address bar (Chapter 6's subject) shows the route. The lesson's sentence — a container that holds files and other folders — is verified by the walking: each click descends one level, and the contents change to that level's holdings.",
          where: "Every keeper, every device — the folder is the universal container, on the laptop, the phone, the card, and the stick.",
          connects: "Chapter 1's file is what the folder holds; Chapter 3 builds the family's own folders; Chapter 5 moves whole folders (and their contents) in one act; and Chapter 6's paths are the tree's addresses, read aloud.",
        },
        {
          term: "Folders within folders — the tree begins",
          what: "The folder's quiet miracle is nesting: a folder can hold folders, which hold folders, which hold files — organisation as deep as the household needs, in one tree. The tree has levels (how deep you are — the keeper is level zero, the first folders are level one, folders inside them level two, files usually sitting at level three), branches (the folders that fan out from a point), and leaves (the files at the ends, which hold no folders — a file is the tree's last stop). The explorer draws the tree sideways (the folders panel on the left, expandable branch by branch), and once the family sees it, every keeper is that tree.",
          why: "Because the tree is the mental model that makes everything later work. The beginner sees the explorer as 'lists of things'; the family that sees a TREE sees structure: this folder is inside that one, this file is three levels deep, this branch is the household's, that one is the school's. The tree is also what makes the depth discipline (Lesson 2) thinkable — 'how deep is too deep?' is a question about levels, and levels are the tree's own counting. And it is the syllabus's own phrase — 'the folder tree', 'nothing lost' — made real: a tree with a place for everything has no loose ends.",
          how: "Read one real tree, aloud, level by level. The keeper (level zero) holds Documents, Pictures, Music, Video, Downloads (level one). Inside Documents: School, Home, Receipts (level two). Inside School: the files (level three — the leaves). Say it as an address as you go: 'the keeper, then Documents, then School, then the letter' — the family has just read a path (Chapter 6 teaches the reading fully), and the tree made it obvious.",
          where: "Every keeper on every device; the explorer's folders panel is the tree, always visible.",
          connects: "Chapter 3 plans and builds the family's own tree; Chapter 6 reads the tree's addresses part by part; and the depth discipline of Lesson 2 is the tree's grammar rule.",
        },
        {
          term: "Findability — what the folder buys, and what the shoebox costs",
          what: "Folders exist for one purpose: findability — the ability to put hands on any file in seconds, on demand, months later, without searching. The mathematics of it is honest: a thousand files in one folder must be searched (the eye scanning, or the machine's search box — slow, and only as good as the memory of the name); the same thousand files in a tree — a handful of level-one drawers, each with its level-two folders — are found by WALKING (which drawer? which folder? there), three clicks, no memory required. The tree trades one big decision ('which of a thousand?') for three small ones ('which of ten?' three times).",
          why: "Because findability is the difference between a filing system and a pile, and the beginner's keeper is usually a pile with a machine attached. The cost of the shoebox is not storage (everything is THERE); it is the retrieval tax, paid every single time: minutes of scanning, 'I know it's here somewhere', the re-download or re-creation of files that exist but cannot be produced. The tree pays once, at filing time (one decision: which folder?), and collects forever at retrieval time. The course's phrase — 'nothing I save is ever lost' — is, at bottom, a findability promise: the file exists AND its place is known.",
          how: "Feel the tax, once, honestly. Open the family's most crowded folder (Downloads is the usual suspect) and time finding a specific file by eye: the honest answer is usually 'found it, but slowly'. Then look at a tidy tree — Documents > School — and time finding a letter: three clicks. The comparison, felt in seconds, is the folder's whole sales pitch, and Chapter 3's build is the purchase.",
          where: "Every 'where is that file?' moment, forever — and every one of them is cheaper in a tree.",
          connects: "Chapter 3's build is the purchase; Chapter 4's naming makes the walk faster (labels that say what the parcel is); Chapter 6's paths are the walk written down; and the next module's downloads will test the tree weekly (parcels arriving into Downloads, to be filed).",
        },
        {
          term: "The surfaces are folders — Desktop, Documents, Downloads",
          what: "The names the family already knows are folders wearing familiar faces. The Desktop is a folder (its contents show on the screen's surface — a folder with a view). Documents is a folder (the household's default drawer for the family's own work). Downloads is a folder (where the browser drops every parcel it fetches — Chapter 1 of the next module will make it famous). Pictures, Music, Videos: the standard drawers, one per media kind. Pictures is where the camera's imports land; Downloads is where everything arrives; and everything on the famous Desktop pile is simply files in the Desktop folder, stacked.",
          why: "Because the reveal reframes the machine's furniture as the cabinet's map, and it dissolves two beginner confusions at once. First: 'the desktop' is not a special place — it is a folder like any other, which is why its pile behaves like a shoebox (everything thrown where the hand lands) and why tidying it is Chapter 3's work like any other. Second: 'Documents' and 'Downloads' are not magic words — they are the household's default drawers, which is why new parcels land there without the family choosing. Knowing the surfaces are folders means knowing where to LOOK first: the file that 'vanished' after a download is in Downloads; the file saved without looking is usually in Documents.",
          how: "Verify the reveal, once, in the explorer. Find Desktop in the explorer's tree: it is there, a folder among folders — open it and see the screen-pile's contents listed as files. Find Downloads: open it and meet every parcel the browser has fetched this year (the installers, the PDFs, the photographs — Chapter 1's census found them here). The mystery of 'where do they come from?' and 'where did it go?' ends here: arrivals land in Downloads; saves without looking land in Documents; the Desktop is just the folder with the view.",
          where: "Every household, every day — the surfaces are the family's first three folders, whether named or not.",
          connects: "Chapter 3's build works with the standard drawers, not against them (the family's folders live inside Documents); the next module's downloads will make Downloads the busiest drawer in the house; and Chapter 6's paths will name all of them as addresses.",
        },
      ],
      figure: {
        file: "lit1_m4_ch2_fig1_cabinet.png",
        caption: "Figure 4.3 — The cabinet, drawn: the keeper holding its drawers (Documents, Pictures, Music, Video, Downloads), Documents holding its own folders (School, Home, Receipts), and School holding its files — three levels of the tree, with the office likeness beside it.",
        reading: [
          "Reading the picture: the keeper drawn as the whole outer box (the cabinet), its level-one drawers along the top (the standard folders), one drawer (Documents) opened to show level two (the household's own folders), and one of those (School) opened to show level three — the files themselves, named parcels at the tree's leaves. Three levels, one drawing: the tree is the cabinet seen all at once.",
          "Read the orange panel as the chapter's likeness, stated exactly: cabinet = the keeper, drawer = a folder, folder within the drawer = a folder within a folder, paper = a file — and the machine's one improvement (folders within folders, nested as deep as needed) noted in the lesson.",
          "Use the bottom panel as the chapter's purpose line: findability — a place for everything, everything in its place — with the shoebox's honest cost named (it holds everything and produces nothing on demand), and Chapter 3's build pointed at.",
        ],
      },
      exercise: {
        title: "Exercise — The container, named and walked",
        task: "Part one: say what a folder is in one sentence, and read a three-level tree aloud (keeper → level one → level two → file). Part two: the shoebox question — one thousand receipts in one box versus the same thousand in a tree: what does each cost at filing time and at retrieval time? Part three: name the three surfaces that are secretly folders, and say what lands in each without the family choosing.",
        hint: "A container that holds files and other folders. The walk: three small decisions instead of one big one. The surfaces: Desktop (the folder with a view), Documents (the default drawer for saves), Downloads (where the browser's parcels land).",
        solution: [
          "The sentence and the walk: a folder is a container that holds files and other folders. The three-level read: the keeper (level zero) holds Documents, Pictures, Music, Video, Downloads (level one); inside Documents sit School, Home, Receipts (level two); inside School sit the files (level three — the leaves). Said as an address: 'the keeper, then Documents, then School, then school-visit-letter' — a path, read for the first time.",
          "The shoebox's honest account: at FILING time the shoebox is cheaper (drop the receipt in the box: zero seconds; the tree costs one decision: which folder?). At RETRIEVAL time the accounts flip: the shoebox costs minutes of scanning per receipt, every time, forever (and often ends in 'I'll just print it again'); the tree costs three clicks (which drawer? which folder? there). Filed a thousand times, the shoebox's tax is hours; the tree's is minutes. The folder buys its keep at the second retrieval, and pays dividends for years.",
          "The three surfaces: the Desktop — a folder whose contents show on the screen (the visible pile is the Desktop folder's files); Documents — the household's default drawer, where saves without an explicit choice land; Downloads — where the browser drops every parcel it fetches (the arrivals drawer). 'Where did it go?' and 'where did this come from?' are both answered by the reveal.",
        ],
      },
    },
  ],

};
