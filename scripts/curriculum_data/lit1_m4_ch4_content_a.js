// Course 1 (lit1) — Module 4 Chapter 4 content, part A.
// Chapter: "File Names, Extensions and File Types" (Module 4 — Working
// with Files and Folders). Chapter 4 of 7 — the labels' craft, and the
// honest-wait folder's promised diagnosis.
// Arithmetic in scripts/lit1_m4_math_check.py (name parts, dates).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Working with Files and Folders",
    chapter: "File Names, Extensions and File Types",
    coverTitle: "File Names, Extensions and File Types",
    coverMeta: [
      "Module 4 — Working with Files and Folders · Chapter 4 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 3's tree and the honest-wait folder's queue",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 4, Chapter 4: File names, extensions and file types · FDE Academy",
    intro: {
      para: "The tree stands, filled and tidy — and every file in it wears a label the family wrote. This chapter teaches the label's craft: the file name read as the two-part thing it is (the label the family chooses, the extension the type wears), the extension as the file's biography (three or four letters that say what kind it is and which guest will open it), and the naming discipline that makes a keeper searchable for years (plain words, ISO dates, no forbidden characters, and versions told by dates rather than by the word 'final').",
      para: "The chapter also collects a debt the module has owed since Chapter 3: the honest-wait folder's diagnosis. The unknowns — the 0 KB fragment, the 'invoice_FINAL_FINAL(2).pdf', the file with no extension at all — have been waiting in their labelled queue for exactly this chapter's skill, and the worked examples empty the queue, parcel by parcel. And the chapter performs one setting that changes the family's safety more than any other single click: showing file extensions, so every file's true type is readable before it is opened — the costume trick ('photo.jpg.exe') dies the day the endings are visible.",
      para2: "The chapter keeps the course's arithmetic and honesty habits throughout: the ISO date order is computed (big to small, sortable, unambiguous), the common extensions are taught as facts (not guessed), and the renaming-is-not-converting lesson is stated plainly — changing a file's costume does not change its contents, because the machine is literal and the letters at the end of a name are a label, not a spell.",
      para3: "Three lessons carry the chapter. Lesson 1 reads the name: the two parts, the extension's meaning, the extension-to-guest map, and the label's craft. Lesson 2 works the name: renaming a file properly, the costume trap named and refused, the show-extensions setting, and search by name. Lesson 3 widens: the type families in the wild, the honest-wait folder emptied (the promised diagnosis), and the module's road.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The labels' vocabulary — extension, type, association, ISO date, the forbidden characters — is the working vocabulary of every file the family will ever name; the safety module assumes it all.",
    workedIntro: "The worked examples deliver the chapter's promises: the honest-wait folder emptied (the three unknowns diagnosed, parcel by parcel); the family's names brought to craft (a week's catch renamed properly); and the costume trap met and refused — before it is ever clicked.",
  },

  objectives: [
    "Read a file name as two parts — the label (the family's words) and the extension (the type, after the dot) — and say what each part is for.",
    "Name the common extensions and their kinds (.docx text, .pdf the read-anywhere page, .jpg the photograph, .mp3 the song, .mp4 the video, .xlsx the live table, .zip the parcel of parcels) and match each to its guest.",
    "Explain that the extension decides the guest: double-clicking works because the household reads the type and seats the right program — and choose the guest deliberately with 'open with' when needed.",
    "Apply the label's craft: plain words that say what it is, dates in ISO order (2026-02, big to small), hyphens or underscores instead of spaces, and versions told by dates rather than by 'final'.",
    "Rename a file properly — the file's own rename ceremony (slow click or F2), the label edited, the extension left intact — and never rename by re-creating the file.",
    "State the costume rule exactly: changing an extension changes the costume, not the contents (renaming .txt to .pdf converts nothing), and turn on 'show file extensions' family-wide.",
    "Empty the honest-wait folder by diagnosis — read the extension, weigh the file, check the source — so every unknown is filed truly or named-deleted.",
  ],

  familiar: {
    paras: [
      "Every town's parcels office writes labels two ways, and only one of them survives a month. The first way is the mood: 'the parcel', 'the important one', 'the final one' — labels that mean something today and nothing in February, because moods expire. The second way is the clerk's: 'Northgate order — collected 14 February', 'Alderman Smith's reply — sent 2 March' — labels that say what the thing IS and WHEN it happened, readable by any clerk in the office, including the one who wrote it and no longer remembers. The clerk's labels cost a breath more at writing time; they save an hour at finding time; and the office's whole memory lives in them.",
      "Now the parcels' types, because the parcels office sorts by kind before it sorts by anything else. The envelopes go to the letter rack, the tubes to the tube shelf, the crates to the crate bay — and the type is written on every label as a stamp: LETTER, PARCEL, FRAGILE, LEGAL. The stamp decides the handling: a letter is read; a fragile parcel is carried gently; a legal envelope is opened by two people. Nobody opens a crate to find out what it is — the stamp already said. And the stamps are small, standard, and agreed by every parcels office in the country, which is why any clerk can read any shelf.",
      "And one warning the parcels office teaches with a story it never lets anyone forget: the day a new clerk re-labelled a crate of FRAGILE glass as LEGAL, because the client asked for 'something more official-looking'. Nothing about the glass changed — the same glass, the same crate — but every handler who read the stamp handled it wrong, and the glass broke. The stamp is not decoration; it is instructions to every hand that follows. Relabel a parcel and you have told every future handler something false. The machine's version of this story is this chapter's costume trap, and it is told on page one of Lesson 2.",
    ],
    transition: "We begin with the label itself: the two-part name, read part by part.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The two-part name: label, dot, extension",
      paras: [
        "Every file's name is two things wearing one line: the label the family chose, and the extension the type wears — joined by a dot. 'school-visit-letter.docx' is a label ('school-visit-letter') and a type ('.docx'), and the two halves do different jobs for different readers: the label speaks to people (what is this?), the extension speaks to the machine (what kind is this, and which guest?). This lesson reads both halves, learns the common extensions and their guests, and sets the label's craft — the rules that make names readable for years.",
      ],
      concepts: [
        {
          term: "The two parts of a name — and what each part is for",
          what: "A file name has two parts, separated by the last dot: the label (everything before it — the family's chosen words) and the extension (everything after it — three or four letters naming the type). 'report-2026-02.docx': the label is 'report-2026-02' (what it is, when from), the extension is '.docx' (a word processor document). The two parts serve two audiences: the label is for humans — the family, searching and recognising; the extension is for the machine — the household reads it to choose the guest, and the fleet's every program reads it to decide how the file may be handled.",
          why: "Because the two-part structure explains the behaviours beginners find mysterious. Why does double-clicking open the right program? The household read the extension (the type-guest map, the next concept). Why does the explorer group files the way it does? The extensions sort. Why does a file 'change' when its ending changes? It does not — the label and the extension are separate, and Chapter 2's costume trap (Lesson 2) lives exactly in the difference. And why do names with TWO dots behave oddly? Every dot is a potential part-divider, and the machine reads the LAST one — which is how the costume trick hides.",
          how: "Read five real names, part by part, aloud. 'school-visit-letter.docx' — label: school-visit-letter (plain words: the school, the visit, the letter); extension: .docx (the word processor). 'IMG_2041.jpg' — label: IMG_2041 (the camera's own words — the family's rename improves it, Lesson 2); extension: .jpg (a photograph). 'scan-bill-2026-02-15.pdf' — label with the ISO date; extension: .pdf (the read-anywhere page). The reading is seconds, and it is the diagnosis skill the honest-wait folder has been promised.",
          where: "Every file, every folder, every device — the two-part name is universal.",
          connects: "Chapter 1's four facts included the name; this lesson takes the name apart; and the guest map it reveals is the household's oldest furniture (Module 3's guests, finally matched to their cargo).",
        },
        {
          term: "What the extension says — the common types, honestly",
          what: "The extension names the file's type, and a small set covers most of the family's life. Text and documents: .txt (the plain note — anything can open it), .docx (the word processor's document), .pdf (the read-anywhere page — the clothing for anything that must look the same everywhere and must not be edited by accident). Images: .jpg (the photograph), .png (the drawing with transparency). Sound: .mp3 (the song, the voice note). Video: .mp4 (the clip). Live tables: .xlsx (the spreadsheet — its numbers still calculate). And the parcel of parcels: .zip (a folder folded into one file, to be unpacked on arrival). The set is small, learnable in a sitting, and covers the family's days almost completely.",
          why: "Because the extension is the file's biography — the type tells the family what is inside before anything is opened, which guest will open it, how heavy it is likely to be (a .jpg outweighs a .txt by the hundredfold; Chapter 1's ladder), and what it may be safely done to (a .pdf is read; a .docx is edited). The beginner who cannot read extensions lives by double-click and surprise; the family that reads them walks the tree with the contents already known. And the small set is enough: the exotic types arrive rarely, and the habit (read the ending, look it up if unknown — never open to find out) covers them.",
          how: "Learn the set as a table, then verify it against the family's own files. In the explorer, sort a folder by type (click the Type column) and read what the family actually owns: the .docx letters, the .pdf records, the .jpg photographs, the .mp4 clips — the family's type-census, probably four kinds. Then the honest line for the exotic arrivals: 'unknown extension = unknown contents; read the name, check the source, and if it must be opened, right-click and open with the safe general guest — or leave it for the safety module's deeper lesson.'",
          where: "Every file's face; every download; every attachment (the next module's parcels arrive wearing these stamps).",
          connects: "Chapter 1's five kinds are the types' families; Module 3's guests are the map's right column; and Module 5's formats chapter (the office craft) will add the professional's view — what each format keeps and what it loses.",
        },
        {
          term: "The extension decides the guest — the association, met deliberately",
          what: "When a file is double-clicked, the household reads its extension and seats the guest the type is associated with: .docx opens the word processor, .jpg the photo viewer, .pdf the reader. This association is the map that makes double-clicking work — and the family can edit the map deliberately: right-click, 'Open with', choose the guest (once, or always for this type). The deliberate path is also the diagnosis path: when a file opens in the wrong guest, or nothing opens at all, the map — not the file — is usually where the question lives.",
          why: "Because the association explains and fixes the beginner's two recurring surprises. The wrong guest ('my photograph opened in the editor!'): the map points this type at a guest the family did not expect — fixed by the deliberate open-with (choose the viewer), optionally 'always'. The refused door ('double-click does nothing'): no guest is seated for this type (the extension-less file of Chapter 3's wait folder; the exotic type), or the file itself is broken (the 0 KB fragment) — the map, checked first, tells which. The map is also why the costume trick (Lesson 2) is dangerous: the household reads the LAST extension and trusts the costume.",
          how: "Use the deliberate path once per family-kind. The photograph: right-click, Open with, the viewer (not the editor) — and 'always' if that is the family's choice. The letter: the word processor. The unknown from the wait folder: right-click, Open with, the safe general guest (the text editor opens anything without danger; the viewer refuses politely) — and read what appears before deciding anything. The map, used deliberately three times, is furniture: the family opens files by intention, and the surprises end.",
          where: "Every double-click; every wrong-guest surprise; every wait-folder diagnosis.",
          connects: "Module 3's guests are the map's right column (each type seated with its worker); Chapter 1's open-with experiment ran this map once; and Lesson 2's costume trap is the map's vulnerability, closed by the show-extensions setting.",
        },
        {
          term: "The label's craft — plain words, ISO dates, no forbidden characters",
          what: "The label is the family's words, and the craft has four rules. Plain words that say what it is ('school-visit-letter', not 'document1'). Dates in ISO order — big to small, year-month-day ('2026-02-15'), which sorts chronologically in every list and is unambiguous (Feb-26 could be any century). Separators that travel: hyphens or underscores, never spaces if the file will be emailed or uploaded (spaces become '%20' on the roads — Chapter 1's packets, carrying the gap as code). And no forbidden characters: the seven the keeper keeps for itself — / \ : * ? \" < > — because they are the address's punctuation (the path's slashes and the search's wildcards), not the family's. Versions: told by dates ('report-2026-02-15', 'report-2026-02-17'), never by 'final' ('final', 'final-final', 'final-FINAL(2)' is version chaos wearing confidence).",
          why: "Because the label is the file's findability, and the four rules are each a failure mode prevented. Plain words survive memory (the family finds 'school-visit-letter' in a year; 'document1' is every document ever). ISO dates make lists chronological automatically — the newest file floats to the top of every sort, which is the version problem half-solved by craft. Travel-safe separators mean the file's name survives the roads intact (the next module's attachments arrive named as they were sent). The forbidden characters are refused by the keeper itself (the machine will reject the name — the literal clerk protecting its own address grammar). And dates-as-versions retire the 'final' lie: the file that is final today is superseded next Tuesday, and the dates never pretended otherwise.",
          how: "Rename one week's catch to craft, as the worked example does. The camera's 'IMG_2041.jpg' becomes 'park-visit-2026-02-15.jpg' (what, where, when — the label says the story). The 'scan(3).pdf' becomes 'scan-bill-2026-02.pdf'. The 'essay-final-final2.docx' becomes 'essay-2026-02-17.docx' (the date says which is current; the word 'final' is retired with honour). Then the check: sort the renamed folder by name — the dates fall in order, the newest at the bottom (or top, reversed), and the week's story reads itself down the list.",
          where: "Every file the family will ever create or rename; every folder name too (Chapter 2's plain words, the same craft one level up).",
          connects: "Chapter 2's folder names are this craft at branch scale; Chapter 5's renaming ceremony is the craft's hands; and the next module's attachments arrive and travel with these labels (the parcel discipline, pre-built).",
        },
      ],
      figure: {
        file: "lit1_m4_ch4_fig1_name.png",
        caption: "Figure 4.7 — The two-part name, read part by part: the label (what it is), the ISO date (big to small), the extension (the type, after the dot) — with the extension-to-guest map beneath, the label's craft, and the forbidden characters marked.",
        reading: [
          "Reading the picture: one name cut into its three working parts. The label (teal) — 'report' — plain words saying what it is. The date (orange) — '-2026-02' — ISO order, big to small, sortable in every list. The extension (ink) — '.docx' — the type, after the dot: what kind it is, and which guest will open it. One file's whole story, in its name.",
          "Read the guest map beneath as the household's seating chart: .docx to the word processor, .pdf to the reader, .jpg to the photo viewer, .mp3 to the music player, .xlsx to the spreadsheet, .mp4 to the video player — the common six, covering most of the family's days. The map is why double-clicking works, and 'open with' is how the family edits it deliberately.",
          "Use the two craft panels as the naming rules' card: the label's craft (plain words, ISO dates, travel-safe separators, versions by dates — never 'final') and the forbidden characters (the seven the keeper keeps for its own address grammar — the machine will refuse them, which is the literal clerk protecting the paths of Chapter 6).",
        ],
      },
      exercise: {
        title: "Exercise — The name, read and written to craft",
        task: "Part one: read these three names part by part, saying what each part is for: 'scan-bill-2026-02-15.pdf'; 'IMG_2041.jpg'; 'essay-final-final2.docx'. Part two: rewrite all three to craft, with the rules named as you use them. Part three: name the forbidden characters and say why the keeper keeps them for itself.",
        hint: "Label, date, extension — read in that order. The rewrites: 'scan-bill-2026-02-15' is already craft; 'IMG_2041' wants the story ('park-visit-2026-02-15.jpg'); 'essay-final-final2' wants the date ('essay-2026-02-17.docx'). The seven: / \\ : * ? \" < > — the address's punctuation.",
        solution: [
          "The readings: 'scan-bill-2026-02-15.pdf' — label 'scan-bill' (what it is: a scanned bill), date '2026-02-15' (ISO order: the 15th of February, 2026 — unambiguous and sortable), extension '.pdf' (the read-anywhere page: a record, to be read, not edited). 'IMG_2041.jpg' — label 'IMG_2041' (the camera's own words: which number, not what it is), extension '.jpg' (a photograph). 'essay-final-final2.docx' — label 'essay-final-final2' (version chaos: which 'final' is current? the label cannot say), extension '.docx' (the word processor's document).",
          "The rewrites, to craft: 'IMG_2041.jpg' → 'park-visit-2026-02-15.jpg' (plain words that say the story; the ISO date in big-to-small order; the hyphens travel-safe; the extension untouched — renaming changes the label, never the type). 'essay-final-final2.docx' → 'essay-2026-02-17.docx' (the date says which version is current — the 'final' retired with honour; the extension intact). 'scan-bill-2026-02-15.pdf' stays — it is already the craft (and serves as the family's pattern: what-it-is + when + .type).",
          "The forbidden characters: slash, backslash, colon, asterisk, question mark, quotation mark, and the angle brackets — seven marks the keeper keeps for itself, because they are the address's grammar: the slash separates the path's folders (Chapter 6), the colon names the drive, the asterisk and question mark are the search's wildcards. A file wearing them would confuse the machine's own reading of addresses — so the literal clerk refuses the name outright. The family's labels work around them with hyphens and underscores, which is no loss: the plain-words craft never needed them.",
        ],
      },
    },
  ],

};
