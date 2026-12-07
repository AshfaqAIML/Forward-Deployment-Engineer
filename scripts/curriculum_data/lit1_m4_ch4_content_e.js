// Course 1 (lit1) — Module 4 Chapter 4 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the label, the type, and the diagnosis, tested from reading to renaming to refusing. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Read 'scan-bill-2026-02-15.pdf' part by part, and say what each part is for.", hint: "The label (scan-bill — what it is), the ISO date (2026-02-15 — big to small, sortable), the extension (.pdf — the type: the read-anywhere page)." },
      { q: "B2. Match the common extensions to their guests: .docx, .pdf, .jpg, .mp3, .xlsx, .mp4, .zip.", hint: "The word processor; the reader; the photo viewer; the music player; the spreadsheet; the video player; and the parcel of parcels — unpacked on arrival." },
      { q: "B3. Name the seven forbidden characters, and say why the keeper keeps them for itself.", hint: "Slash, backslash, colon, asterisk, question mark, quotation mark, angle brackets. The address's grammar: the slash separates the path, the colon names the drive, the asterisk and question mark are the search's wildcards." },
    ],
    intermediate: [
      { q: "I1. Rename these three to craft, naming the rule each rewrite uses: 'IMG_2041.jpg' (the weekend's park visit, 15 February 2026); 'essay-final-final2.docx' (edited last on 17 February); 'download(4).pdf' (the library's membership form, 16 February).", hint: "'park-visit-2026-02-15.jpg' (plain words + ISO date); 'essay-2026-02-17.docx' (versions by dates, never 'final'); 'membership-form-library-2026-02-16.pdf' (source + thing + date). The extension untouched in every case." },
      { q: "I2. 'letter.txt' is renamed to 'letter.pdf' so the application will accept it. Say exactly what happened, what opens now, and the honest fix — including how you would tell a rename from a conversion if you watched both.", hint: "The costume changed; the contents did not — the reader opens the text and sees nonsense. The fix: the word processor opens the original and Save As writes a real PDF (new parcel, visible seconds). The tell: a rename is a blink touching nothing; a conversion takes seconds writing a whole new file." },
      { q: "I3. Give the three-check diagnosis for: 'no extension, 28 KB, dated last March, found on the old USB stick' — and name the verdict.", hint: "Check one: no extension — the map cannot seat a guest, so nothing is double-clicked. Check two: 28 KB is the text range; March matches the stick's last use. Check three: the family's own export. Verdict: opened with the safe general guest, read, given its true extension (.txt), filed home." },
    ],
    challenging: [
      { q: "C1. The family member asks: 'why not just hide the extensions? The names look cleaner.' Answer with the trick's anatomy, the three gifts of the visible ending, and the one drill that makes the suffix furniture.", hint: "The hidden ending is the double-extension trick's habitat ('photo.jpg.exe' displays as 'photo.jpg'). The gifts: the true type readable before opening; the type-guest map teachable; the costume visible at a glance. The drill: read the endings aloud across the family's folders once — furniture in a day." },
      { q: "C2. Design the family's naming policy as a short standard — five rules at most, each justified — covering: the label's words, the ISO dates, the separators and forbidden characters, versions by dates, and the fleet's consistency.", hint: "One rule per habit: plain words that say the story; ISO dates big to small; hyphens/underscores, never the seven; versions by dates never by 'final'; the same words on every keeper (the stick mirrors the laptop)." },
      { q: "C3. Essay: the honest-wait folder's promise, kept — tell the diagnosis procedure (the three checks, in order) as one story, run it on Chapter 3's three residents (the 0 KB fragment, 'invoice_FINAL_FINAL(2).pdf', the extension-less address list), and say what 'no mysteries left in the keeper' means for the module's road.", hint: "The extension, then the size and date, then the source — each check framing the next. The verdicts: named-deleted (empty fragment), filed home (the invoice, renamed to craft), diagnosed and dressed (the address list, given .txt). The road: the acts, the addresses, the guarantees — the keeper fully legible to its own family." },
    ],
  },

  revision: [
    "A file name is two parts wearing one line: the label (the family's words — what it is, and when from) and the extension (the type, after the last dot — read by the machine). The label speaks to people; the extension speaks to the household.",
    "The common extensions cover most of the family's days: .txt the plain note, .docx the word processor's document, .pdf the read-anywhere page, .jpg the photograph, .png the drawing, .mp3 the song, .mp4 the video, .xlsx the live table, .zip the parcel of parcels.",
    "The extension decides the guest: double-clicking works because the household reads the type and seats the associated program; right-click, 'open with' edits the map deliberately — once, or always for the type.",
    "The label's craft: plain words that say what it is; dates in ISO order (2026-02-15 — big to small, sortable, unambiguous); hyphens or underscores that travel (spaces become %20 on the roads); versions by dates, never by 'final'.",
    "The seven forbidden characters — / \\ : * ? \" < > — are the address's grammar (the path's slashes, the drive's colon, the search's wildcards); the keeper refuses them, and the family's craft works around them with hyphens.",
    "Renaming changes the label in place (slow-click or F2), the same parcel with a better label, the extension intact — and never by re-creating the file (the version problem's birth).",
    "The costume rule: renaming is not converting — changing the extension changes the costume, not the contents ('letter.txt' to 'letter.pdf' is still a text file, opening as nonsense). Conversion is a program's job: Save As, export — visible seconds writing a new parcel.",
    "The double-extension trick: the true type is the LAST extension ('photo.jpg.exe' is a program), hidden by the shipping setting — and killed by one flip: show file extensions, family-wide. The setting's three gifts: the true type readable, the map teachable, the costume visible.",
    "Search by name is the walking skill's complement: search the right folder (not the whole keeper), with the label's words (nouns plus the distinguishing word) — and the empty results are the naming craft's to-do list.",
    "The type families in the wild: the plausible strangers learned in passing (.csv, .html, .png, .wav), the machine's own crowd (never the family's business), and the exotic unknowns (the wait folder's residents — diagnosed, never clicked to find out).",
    "The diagnosis procedure, three checks in order: the extension (the true ending — what family?), the size and date (the ladder frames the weight's meaning; the date recalls the source), the source (whose parcel, how trusted). Three verdicts: filed home, deliberately opened, named-deleted — with reasons.",
    "The honest-wait folder's promise is kept: no mysteries left in the keeper — every parcel named to craft, typed honestly, and filed at an address. The institution re-found quarterly; the reading skill is the family's.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the deployment artefacts live and die by their names — the client's configuration file named 'config.yaml' and the data export named 'export-2026-02-15.csv' are findable in seconds at the client site, while 'final_v2_NEW(3)' is the FDE's most expensive archaeology. The extension reading is supply-chain discipline ('is this really the .exe the vendor signed?'), and the ISO dates in artefact names are what make a rollback findable under pressure.",
    "Programming: the compiler and the interpreter read extensions exactly as the household does — the type decides the tool — and the forbidden characters are the shell's and the path's grammar: a file named with a wildcard is a script's bad day. The naming policy (plain words, ISO dates, versions by dates) is the commit message's sibling, and 'final-final2' in a repository is how hotfixes get lost.",
    "Data work: the analyst's files are named for reproducibility — 'sales-2026-02.csv' is found, sorted, and trusted, while 'sales_final(7).xlsx' is re-derived from scratch every time it is needed. The extension reading is the format's biography ('is this really CSV, or an Excel file renamed?'), and the type-census is the data inventory's first page.",
    "AI: AI tools generate files at mood speed — drafts, images, exports — and every one arrives wearing a generated name ('output_3_final.txt'). The family's naming craft is what makes AI outputs keepable: renamed to the story at intake (what it is, when, which version), typed honestly, filed at an address. The costume lesson doubles as the AI lesson: a generated file is a parcel from a source, read before trusted.",
    "Your next step in this course: every leaf in the tree now says what it is — Chapter 5 works the tree at speed: copying, moving, renaming in batches, and deleting to the bin (the five clerk-acts, with the multi-select met formally and the copy-versus-move ceremony taught whole). Chapter 6 reads the tree's addresses (paths), Chapter 7 guarantees it (the three copies and the tested restore) — and the keeper's craft is complete.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The label — 'scan-bill': the family's plain words saying what it is (a scanned bill). The date — '2026-02-15': ISO order, big to small (year, month, day), which sorts chronologically in every list and is unambiguous to every reader.",
        "The extension — '.pdf': the type, written after the last dot — the read-anywhere page, to be read and not accidentally edited. Three parts, one line: what it is, when it is from, what kind it is — the file's whole biography, readable before opening.",
      ],
    },
    {
      ref: "B2",
      answer: [
        ".docx — the word processor (the editable document). .pdf — the reader (the read-anywhere page; nothing edits it by accident). .jpg — the photo viewer (the photograph). .mp3 — the music player (the song, the voice note). .xlsx — the spreadsheet (the live table, its numbers still calculating). .mp4 — the video player (the clip). .zip — the parcel of parcels (a folder folded into one file, unpacked on arrival).",
        "The pattern behind all seven: the extension is the type — the household reads it and seats the right guest, the icon shows it, and the family reads it before opening anything (the setting, ON).",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The seven: the forward slash, the backslash, the colon, the asterisk, the question mark, the quotation mark, and the angle brackets — / \\ : * ? \" < >.",
        "Why the keeper keeps them: they are the address's grammar. The slash separates the path's folders (Chapter 6's addresses); the colon names the drive; the asterisk and the question mark are the search's wildcards ('report*' meaning 'any report'); the angle brackets belong to the system's own notation. A file wearing them would confuse the machine's reading of its own addresses — so the literal clerk refuses the name outright. The family's craft works around them with hyphens and underscores, which cost nothing: plain words never needed the seven.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "'IMG_2041.jpg' → 'park-visit-2026-02-15.jpg'. The rules used: plain words that say the story (the park visit — the camera's own 'IMG_2041' says a number, not a story); the ISO date in big-to-small order (the day it happened — sortable in every list, unambiguous in February 2027); the extension left intact (.jpg — renaming changes the label, never the type).",
        "'essay-final-final2.docx' → 'essay-2026-02-17.docx'. The rule used: versions by dates, never by 'final' (the word 'final' is a mood — final until Thursday's edit; the date says exactly which version is current, and the next version takes the next date). The extension intact.",
        "'download(4).pdf' → 'membership-form-library-2026-02-16.pdf'. The rules used: the source and the thing in plain words (the library's membership form — 'download(4)' says neither); the ISO date (the 16th); the extension intact. The renamed file then moves to its home (Receipts or Home, by the census — Chapter 3's gather, one parcel, both ends).",
      ],
    },
    {
      ref: "I2",
      answer: [
        "What happened: a relabel, not a conversion — the text file's contents were never touched, and the '.pdf' on the end is now a costume the contents do not match. The household's map reads the extension and seats the PDF reader; the reader opens the file and finds plain text where the PDF's structure should be: nonsense, an error, or a page of strange characters. The application that 'wouldn't accept it' still cannot read it — the costume fooled no one but the family.",
        "What opens now: the reader — and it fails honestly, because the file is not a PDF. (Some programs guess mercifully and open it as text; the family should not rely on mercy — the label says one thing, the contents another, and the machine's literalness is the course's oldest lesson.)",
        "The honest fix: the word processor opens the original 'letter.txt', and Save As — choosing the PDF format — writes a real PDF as a new parcel (visible seconds, new contents, the conversion the family actually wanted); the mislabelled file is renamed back to 'letter.txt', because it was never a PDF.",
        "The tell, if you watched both: a rename is a blink — the label changes and nothing else moves (same size, same date, same contents); a conversion takes visible seconds and produces a whole new file (a new parcel, named by the family, with the program's progress on show). Blink = label; seconds = contents.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Check one — the extension: there is none; the household's map cannot seat a guest, so nothing is double-clicked (the map's refusal is respected — this is exactly why the wait folder existed). Check two — the size and the date: 28 KB is the text range (Chapter 1's ladder: a page or two of plain text; not a photograph's 3 MB, not a video's hundreds); the date — last March — matches the stick's last use, which the family remembers (the export evening for the old printer).",
        "Check three — the source: the old USB stick, and the family's own export from the address book — the source is the family itself: trusted, and the contents' shape (a list) fits the story.",
        "The verdict: opened with the safe general guest (the text editor opens anything without danger — it never runs what it shows), the contents read (a plain-text address list, exactly as the three checks predicted), the true extension given by rename ('addresslist.txt' — the costume-less file dressed honestly), and the parcel filed home (Home > Contacts). The wait folder's procedure, performed whole: read, weigh, source — verdict, named.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The trick's anatomy, told first: the double-extension trick is a program (an .exe) named so that the costume's front shows and the true type hides in the tail — 'photo.jpg.exe' displays as 'photo.jpg' on a machine with endings hidden, and the family's double-click runs the program. The hiding is the shipping setting ('hide extensions for known file types'), and the trick's designers know it is on by default. 'Cleaner names' is the costume's sales pitch — the hidden ending is not tidiness; it is the blindness the trick eats.",
        "The three gifts of the visible ending: one — the true type of every file is readable before anything is opened (the biography, in three or four letters); two — the type-guest map becomes teachable (the family reads '.docx' and knows the word processor; '.jpg' and knows the viewer; the map is on every file's face); three — the costume is visible at a glance (the tail shows, the trick dies in the reading, and Chapter 3's receiving procedure gains its sharpest check).",
        "The one drill that makes the suffix furniture: read the endings aloud across the family's folders, once — the Documents letters (.docx), the Receipts records (.pdf), the Pictures photographs (.jpg) — and one honest tail-check on anything received from outside. Within a day the suffix is furniture the eye reads without effort, and the 'cleaner look' argument is retired by the only counter that matters: the cleaner look is what the trick is made of.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Rule one — the label's words: every file is named in plain words that say what it is ('scan-permission-form', not 'scan(3)') — the story a stranger could read. (Reason: the label is the findability; mood names expire and machine names never existed as meaning.)",
        "Rule two — the ISO date: every file whose WHEN matters carries the date big to small ('2026-02-15'), which sorts chronologically in every list and is unambiguous everywhere. (Reason: the newest file floats to the top of every sort — half the version problem solved by craft.)",
        "Rule three — the separators and the seven: hyphens or underscores between words (never spaces, if the file will travel — the roads turn spaces into '%20'), and never the seven forbidden characters (the address's grammar). (Reason: the name must survive the roads and the keeper's own reading of addresses.)",
        "Rule four — versions by dates, never by 'final': the next version takes the next date ('essay-2026-02-17' supersedes 'essay-2026-02-15'), and the word 'final' is retired from the vocabulary. (Reason: 'final' is a mood that expires; dates are facts that sort — and the newest is always findable.)",
        "Rule five — the fleet's consistency: the same idea, the same words, on every keeper (the stick mirrors the laptop exactly; the phone's albums mirror the tree's families). (Reason: Chapter 7's copies land in folders that must match, and the family's map-memory works across devices only when the maps agree.)",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The procedure, as one story: the honest-wait folder was founded in Chapter 3 with two rules — no deletion by reflex, no filing by guesswork — and a promised end: the diagnosis. The procedure runs three checks per parcel, in an order where each check frames the next. Check one, the extension: the true ending read (the setting ON) — what family does the parcel claim? A known family seats its guest; an unknown or absent ending routes the parcel to the safe general guest (the text editor — it opens anything without danger). Check two, the size and the date: the ladder's arithmetic against the claim (a 'report' of 0 KB is empty or broken; a 'photo' of 3 MB is plausible; 28 KB is the text range), and the date against the family's memory of its own weeks. Check three, the source: whose parcel, when, how trusted — the final evidence before the verdict. Three verdicts exist: filed home (type and family known), deliberately opened (type known, contents worth checking, guest safe), or named-deleted (empty, broken, duplicate, or junk — the reason on the day's list).",
        "The three residents, run: the 0 KB fragment ('scan(2).pdf') — the extension said PDF, the size said nothing (zero bytes: a page would be 30 KB), the source said the interrupted scan (the original still on the desk) — verdict: named-deleted, the original re-scanned. The 'invoice_FINAL_FINAL(2).pdf' — the extension said the safe reader, the 210 KB said a real page, the source said the supplier's December email — opened deliberately, read, renamed to craft ('invoice-supplier-2025-12.pdf'), filed to Receipts (and the payment chased, the family discovers). The extension-less 'addresslist' — no map entry (nothing double-clicked), 28 KB and March said text and the stick, the source said the family's own export — opened with the text editor, identified, dressed honestly ('addresslist.txt'), filed to Home > Contacts.",
        "What 'no mysteries left' means for the road: every parcel in the keeper is now legible to its own family — named to craft, typed honestly, filed at an address — and the module's remaining chapters work on a keeper the family can fully read. Chapter 5 works the parcels in groups (the five clerk-acts, at speed); Chapter 6 writes the addresses down (paths — any file's location on paper, followable by a stranger); Chapter 7 copies the whole legible tree (three copies, tested restore). The road's skills all assume what this chapter built: a keeper whose every label says the truth. That is what 'no mysteries' buys — and the wait folder, re-founded quarterly, is the institution that keeps it true.",
      ],
    },
  ],

};
