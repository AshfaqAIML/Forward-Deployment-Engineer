// Course 1 (lit1) — Module 4 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the container, the tree, and the discipline, tested from naming to building to judging. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what a folder is in one sentence, and match the cabinet likeness: cabinet, drawer, folder-within, paper — to keeper, folder, subfolder, file.", hint: "A container that holds files and other folders. The cabinet = the keeper; the drawer = a folder; the folder within the drawer = a subfolder; the paper = a file." },
      { q: "B2. Name the three surfaces that are secretly folders, and say what lands in each without the family choosing.", hint: "Desktop (the screen's pile — its folder with a view), Documents (saves without an explicit choice), Downloads (the browser's parcels)." },
      { q: "B3. Recite the folder ceremony's three steps, and say why the name is typed immediately.", hint: "Open the parent; right-click, New Folder; name it while selected, Enter. The name-while-selected habit is what keeps 'New folder (2)' from ever being born." },
    ],
    intermediate: [
      { q: "I1. The shoebox question: one thousand receipts in one box versus the same thousand in a two-level tree. Compare the cost at filing time and at retrieval time, and say when the tree pays for itself.", hint: "Filing: the box is free, the tree costs one decision per receipt. Retrieval: the box costs minutes per receipt, forever; the tree costs three clicks. The tree pays for itself at the second retrieval — and collects for years." },
      { q: "I2. Judge this tree with the discipline's three questions: 'Documents > School > 2026 > Term 1 > Essays > Drafts > essay-final.docx'. Say what fails, and sketch the flattened version.", hint: "Six levels — the maze (question one fails); 'Drafts' holds one file (question two fails); the fix: Documents > School > essay-final.docx — the year and the 'final' live in the NAME (Chapter 4)." },
      { q: "I3. Explain the difference between the folder view and the tree view, and say why structure problems (mazes, loner folders, duplicate names) are invisible in the folder view.", hint: "The room versus the map. The folder view shows one drawer's contents; structure is about HOW drawers relate — visible only from the map's height." },
    ],
    challenging: [
      { q: "C1. The family member proposes: 'let's make a folder for every month, inside a folder for every year, inside Documents.' Judge the proposal with the depth discipline and the census, and offer the better design.", hint: "The calendar maze: months that hold three files each — structure without cargo (the one-file-folder test fails twelve times a year). Better: folders by family (School, Home, Receipts), the date in the file's name; a year folder only where a year's cargo is genuinely heavy (Receipts > 2026, if the receipts demand it)." },
      { q: "C2. Design the family's filing ceremony as a short policy — five rules at most, each justified — covering: the parent choice, the immediate naming, the plain words, the depth discipline, and the fleet (the phone's albums, the stick's mirror).", hint: "One rule per habit: the parent answered before the click; the name in one motion; plain words in the family's language; two to three levels, loners folded up; the fleet mirrors the craft (albums on the phone, the stick findable in ten seconds)." },
      { q: "C3. Essay: the tree as the keeper's map — connect Chapter 1's file to Chapter 2's folder, tell what the tree buys (findability) and what it costs (the one decision at filing time), and lay the module's road as the tree's growth. End with the sentence the family's sketch page should carry.", hint: "The parcel gets an address; the address is the findability; the cost is paid once. The road: Chapter 3 builds the sketch, Chapter 4 names the leaves, Chapter 5 moves the branches, Chapter 6 reads the addresses, Chapter 7 copies the whole tree. The sentence: a place for everything, everything in its place — the tree is how the family keeps that promise." },
    ],
  },

  revision: [
    "A folder is a container that holds files and other folders — the cabinet's drawer, and the machine's one quiet improvement: folders nest inside each other as deep as needed.",
    "The tree: the keeper is level zero; its folders are level one; folders within them are level two; the files are the leaves (level three usually). Branches spread; leaves stop.",
    "Folders exist for findability: a place for everything, everything in its place. A thousand files in one folder is a shoebox — everything is THERE and nothing is producible on demand; the same files in a tree are found by walking: three small decisions instead of one big one.",
    "The shoebox's account: cheaper at filing time (zero decisions), ruinous at retrieval time (minutes per receipt, forever). The tree pays one decision per parcel and collects forever at retrieval. It pays for itself at the second retrieval.",
    "The surfaces are folders: the Desktop (the pile with a view), Documents (the default drawer for saves), Downloads (the arrivals drawer — where the browser drops every parcel). 'Where did it come from?' and 'where did it go?' end here.",
    "The folder ceremony, both households: open the parent first (the place answered before the click); right-click, New Folder; name it immediately while selected, Enter. Named in one motion — no 'New folder (2)' is ever born.",
    "Files arrive by the move: click, drag onto the folder's face (or cut and paste); confirm both ends (the destination grows, the origin shrinks). Chapter 5 gives the full copy-versus-move ceremony.",
    "The tree view is the cabinet's map: every drawer as a branch, expandable at a click, the whole structure visible at once. Structure problems are judged in the map — they are invisible at room scale.",
    "The depth discipline: two to three levels — deep enough to sort, shallow enough to see. Four or more is the maze (the shoebox wearing structure's clothes); the years and versions live in the file's name, not in folders for every calendar page.",
    "The one-file-folder question: a folder holding a single file is asked whether it earns its keep — usually not; fold the loner up, and let names carry what folders were doing.",
    "The fleet runs the same craft smaller: the phone's roll is a shoebox until albums exist; the camera card's folders belong to the camera; the stick's tree must mirror the laptop's discipline — a backup of chaos is chaos, labelled.",
    "The family's starter tree, sketched for Chapter 3: keeper > Documents > School, Home, Receipts > files — plain names in the family's language, two levels, every folder holding a census family. The sketch is the build's brief.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): every client deployment lives in a folder tree — and the FDE's tree discipline is this chapter's, at professional scale: environments as level-one folders (staging, production), clients beneath, artefacts at the leaves, and the depth held at two-three levels because 'where is the config?' is a question answered under pressure. The census's third column ('what lives ONLY here?') is the deployment inventory, and the shoebox taming is called environment cleanup — billed by the hour when skipped.",
    "Programming: the codebase IS a folder tree, and its grammar is this chapter's: packages or modules at level one, features beneath, files at the leaves — with the same failure modes (the maze of nested wrappers; the lone file in its own folder) and the same cure (sort, do not bury). The tree view is the programmer's first navigation tool, and 'New folder (2)' has ended more code reviews than any bug.",
    "Data work: the analyst's project tree decides whether the work survives its own success — raw data, processed data, outputs, and reports as level-one folders, dated files within, and the discipline kept so that 'the numbers from March' are findable in March of next year. The shoebox tax, at data scale, is called 'we rebuilt the dataset because we couldn't find the last one'.",
    "AI: AI tools read and write into folder trees — drafts land somewhere, exports land somewhere — and the family's tree is what makes AI outputs keepable: every generated document goes to a deliberate folder by the same ceremony. The alternative — a Downloads drawer full of anonymous AI drafts — is the shoebox reborn at generation speed.",
    "Your next step in this course: the container is named and the map is drawn — Chapter 3 builds: the sketch becomes the family's real tree, folder by folder by the ceremony, and the census's scattered parcels are gathered home. Then Chapter 4 names the leaves (extensions and types), Chapter 5 teaches the five clerk-acts on the tree, Chapter 6 reads its addresses, and Chapter 7 copies the whole thing. The tree is the module's spine, and it is drawn.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The sentence: a folder is a container that holds files and other folders — the keeper's drawer, and the one thing the paper cabinet could only imitate (a folder within a folder is a drawer within a drawer).",
        "The likeness, matched: the cabinet = the keeper (the whole drive); the drawer = a folder (Documents, Pictures, the household's own); the folder within the drawer = a subfolder (School inside Documents); the paper = a file (the named parcel at the tree's leaf). The machine copied the office's oldest organisation, then improved it with nesting.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The three surfaces: the Desktop — a folder whose contents show on the screen's surface (the visible pile is its files); Documents — the household's default drawer, where saves land when the family does not choose a place; Downloads — the arrivals drawer, where the browser drops every parcel it fetches.",
        "What lands without the family choosing: Desktop — whatever is saved to the desktop by habit or by sloppy dialogs; Documents — every 'Save' that was not given an explicit folder; Downloads — every download, every installer, every emailed attachment saved from the browser. Knowing the three default destinations answers 'where did it go?' and 'where did this come from?' in one lesson.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The ceremony: step one — open the parent folder (the place answered before the click: 'where shall this live?'); step two — right-click the empty space and choose New Folder; step three — type the name immediately, while it is selected, and press Enter.",
        "Why the name comes immediately: the selection is the machine's one offer to name the folder for free; skip it and the folder is born 'New folder' — a container with no stated purpose that will breed 'New folder (2)' and hide its contents from the family's own memory within a year. The name-while-selected habit is the difference between a folder and a mystery.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "At filing time: the shoebox is cheaper — dropping a receipt in the box costs zero decisions; the tree costs one (which folder?). Over a thousand receipts: the box costs nothing, the tree costs a thousand one-second decisions.",
        "At retrieval time: the accounts flip completely. The shoebox costs minutes of scanning per receipt — every time, forever — and often ends in failure ('I'll just print it again'), which is a second cost: re-creation. The tree costs three clicks (which drawer? which folder? there), with no memory of names required — only the map.",
        "When the tree pays for itself: at the second retrieval. One filing session's worth of decisions is repaid by the second time anything is needed; from the third retrieval onward, the tree is pure dividend. Over the tree's life, the shoebox's tax is measured in hours and the tree's in minutes — the folder buys its keep, and the purchase is Chapter 3's.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "Question one — levels: six from Documents to the file (School, 2026, Term 1, Essays, Drafts). The discipline says two or three; this is the maze — the shoebox wearing structure's clothes. Failure.",
        "Question two — folders earning their keep: 'Drafts' holds one file (essay-final.docx); 'Term 1' and 'Essays' likely hold a handful between them. Folders without cargo — structure for its own sake. Failure.",
        "Question three — repeat names: none here, but the pattern to watch is stated (two folders with the same name on one line is a smell).",
        "The flattened version: Documents > School > essay-final.docx — two levels, and the information the maze was carrying lives in the file's NAME instead: 'essay-2026-term1-final.docx' (Chapter 4's dates-in-names craft). Same findability as the maze promised, at one-third the depth — and the map shows the file's whole route at a glance.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The folder view: the explorer's main pane — the contents of one drawer at a time. It answers 'what is in HERE?' and nothing else; the family stands inside a room with no view of the building.",
        "The tree view: the folders panel — the whole cabinet's map, every drawer as a branch, expandable and collapsible, with the map and the room on one screen (click a branch in the panel; the room shows its contents).",
        "Why structure problems are invisible in the folder view: structure is about how drawers RELATE — what nests in what, how deep the tree runs, whether a folder holds a family or a lone file. The folder view shows contents, never relations: standing inside the maze, every room looks ordinary. The maze, the loner folder, and the duplicate names are all relation problems — and relations are only visible from the map's height. Hence the habit: navigate by the tree view; judge the tree in the tree view; fix in the folder view.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The judgement, with the discipline: the proposal builds a calendar maze — twelve month-folders a year, most holding three or four files. Question one (levels): Documents > years > months is three levels before any family folder exists — the family's own tree would start at level four. Question two (folders earning their keep): the one-file-folder test fails twelve times a year — structure without cargo, at calendar scale. Question three (repeat names): guaranteed — every year's 'January', indistinguishable in the tree panel from every other.",
        "The census check: the proposal also fails the census — the family's files do not sort by month; they sort by FAMILY (school letters, household records, receipts). A calendar tree answers 'when did we file it?' (nobody's question) instead of 'what kind of thing is it?' (the family's actual question at retrieval).",
        "The better design: folders by family — Documents > School, Home, Receipts — with time living in the file's NAME ('scan-bill-2026-02.pdf': Chapter 4's ISO dates, sortable and searchable). Where a family's cargo is genuinely heavy and time-bound, one year-folder is honest (Receipts > 2026, holding a real box of parcels) — but that is a decision made by weight, not by calendar reflex. The rule the proposal missed: the tree sorts by what things ARE; the name remembers when they happened.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Rule one — the parent first: no folder is created until its place is answered ('which drawer does this belong in?') — the ceremony's step one is the tree's discipline made physical. (Reason: a folder created in the wrong place is Chapter 5's moving problem, pre-installed.)",
        "Rule two — the name in one motion: every folder is named the moment it is created, in plain words that say what lives inside. (Reason: 'New folder (2)' is the shoebox's seed; the name is the folder's purpose, stated while the machine offers it for free.)",
        "Rule three — the plain words: folder names speak the family's language (School, Home, Receipts — not 'docs_final', not 'misc'). (Reason: the tree is the household's map, drawn for the household's hands; mystery names are mysteries to their own makers within a year.)",
        "Rule four — the depth discipline: two to three levels, judged in the tree view; the one-file-folder question asked honestly; the years and versions live in file names, not calendar folders. (Reason: sort, do not bury — the maze is the shoebox wearing structure's clothes.)",
        "Rule five — the fleet mirrors: the phone gets albums by the same plain names; the stick's tree must be findable in ten seconds by a stranger; and Chapter 7's copies will mirror the original's tree exactly. (Reason: the craft is one craft across every keeper — and a backup of chaos is chaos, labelled.)",
      ],
    },
    {
      ref: "C3",
      answer: [
        "From file to tree: Chapter 1 made every saved thing a parcel — named, sized, dated, on the keeper. But parcels loose on a shelf are a shoebox: the keeper holds thousands, and holds them uselessly, because 'where is it?' has no answer. Chapter 2's folder is the cure — the container that gives every parcel an address within the cabinet ('in Documents, in School'), and the nesting is the quiet miracle: folders within folders, so the tree sorts as deep as the household needs while staying one visible map. The tree view draws it; the depth discipline keeps it honest; the ceremony builds it one branch at a time.",
        "What the tree buys and costs: it buys findability — the ability to put hands on any file in seconds, months later, without memory or luck: the retrieval question ('which of a thousand?') traded for three small walks ('which of ten?' three times). It costs one decision per parcel at filing time — 'which folder?' — paid once, honestly, at the moment the parcel is born. The shoebox inverts the account (free filing, ruinous retrieval), and every family pays one or the other forever; the tree is the cheaper subscription by years.",
        "The road, as the tree's growth: Chapter 3 builds the sketch — the family's real tree, folder by folder by the ceremony, and the census's scattered parcels gathered home. Chapter 4 names the leaves — labels and types that say what every parcel is. Chapter 5 moves the branches — the clerk's five acts, safely, with the bin as the recovery room. Chapter 6 reads the addresses — the tree's routes written down as paths. Chapter 7 copies the whole tree — three copies, tested restore. And the next module fills the tree weekly, as the roads deliver new parcels. The sentence for the sketch page: a place for everything, everything in its place — the tree is how the family keeps that promise, and this chapter drew it.",
      ],
    },
  ],

};
