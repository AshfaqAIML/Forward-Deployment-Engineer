// Course 1 (lit1) — Module 6 Chapter 6 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures carry the chapter, and they are the wardrobe and the kit. The first is the formats' wardrobe — the five wrappings with their keeps and losses, the send rule, and the live table's SUM. The second is the productivity kit — the four tools, the shortcuts at typing speed, and the templates and time machine.",
    figures: [
      { number: "Figure 6.11", ref: "Lesson 1", note: "The formats' wardrobe: .txt (the words alone — any tool reads it), .docx (the editable letter — the styling openable, the look shifting), .pdf (the exact look everywhere — the editing refused on purpose), .csv (the table as plain text — universal, formula-free), .xlsx (the LIVE table — the numbers that calculate); the send rule and the live table's SUM beneath (=SUM(B2:B5) → 40.75; the entry changed → 43.25 followed)." },
      { number: "Figure 6.12", ref: "Lesson 2", note: "The productivity kit: the four tools (NOTES — the thoughts' drawer; LISTS — the errands' checkmarks; CALENDAR — the appointments' shelf; CLOUD DOCS — the shared page, Chapter 8's doors); the shortcuts at typing speed (Ctrl+C/X/V/Z/F/S — the acts minus the menus, the same chords in every tool); and the templates and version history (the family's voice, reusable; the panic's recovery, one click)." },
    ],
    tables: [
      "One table supports this chapter: the workbench page in Guided practice (the household's job / the tool / the format / the mis-join fixed) — the kit sized to the household, receipted.",
    ],
  },

  practical: [
    "Build the family's first live table this week (the expenses' five rows, the SUM written once, one entry changed, the following watched) — the machine's ledger, alive.",
    "Choose the wrappings for every send this week by the send rule (the PDF for the reads, the docx for the edits, the xlsx for the calculations, the csv for the universals) — the promise named aloud at each send.",
    "Learn two shortcuts per week until the six are furniture (the copy, the cut, the undo, the find, the save) — the acts at typing speed, one per day.",
    "Save one template (the family's letter skeleton, the blanks marked) and start the next letter from it — the voice kept, the minutes saved.",
    "Run the tool audit once: the household's week's jobs listed and matched (one mis-join moved — the accounts to the live table, or the errands to the lists) — the workbench, fitted.",
  ],

  mistakes: [
    { mistake: "Retyping the totals — the dead table's lies.", why: "The total retyped by hand is the ledger that lies: the entries change (the fare's price, the correction) and the hand-typed total stays — the arithmetic's drift, the accounts' quiet falseness. The beginner's dead table is the error factory the live table was born to close.", fix: "The live table, built: the total written ONCE as the formula (=SUM(B2:B5)), the entries changed freely, the total following always — the machine's ledger, alive. The verification habit rides (the script's total checked against the table's — the honesty computed)." },
    { mistake: "Sending the editable draft when the look mattered — the docx that shifts.", why: "The docx's promise is editability (the words and styling openable — and the look SHIFTS per machine: the fonts the recipient lacks, the layout that reflows). The letter meant to be read-as-sent (the signature's page, the formatted notice) arrives shifted — the promise broken by the wrapping's choice.", fix: "The send rule, kept: to be READ send PDF (the exact look, everywhere); to be EDITED send docx (the co-author's welcome). The promise chosen per recipient: the read-only look locked, the editable draft opened." },
    { mistake: "One tool for everything — the thousand-line note, the prose in the spreadsheet.", why: "The mis-joined pairs are the work's friction: the errands buried in the notes (forgotten), the accounts' sums retyped in the word processor (dead totals), the prose fought in the spreadsheet's cells (the layout's war). The one-tool-for-everything is the shoebox's cousin at workbench scale.", fix: "The one-tool-per-job rule, kept: the thoughts in the notes, the errands in the lists, the dates in the calendar, the shared work in the cloud docs, the letters in the docx, the accounts in the xlsx — the audit's re-joins (Lesson 3), the friction's end." },
    { mistake: "The template overwritten — 'I'll just edit the template file this time'.", why: "The template IS the family's voice (the skeleton: the header, the body's moves, the sign-off) — and the overwrite edits the voice into this month's letter (the next letter starts from THIS month's accident). The skeleton's loss is the voice's drift.", fix: "The skeleton kept clean: the template opened, SAVED-AS the new letter's name immediately (Module 4 Ch4's naming — the instance named as the instance), the edits made on the instance; the skeleton's blanks ([date], [name]) never filled in the template file." },
    { mistake: "The version history feared instead of used — 'I might break something in there'.", why: "The time machine is the collaboration's safety net, and the fear of 'the versions' keeps the beginner out of the one room where the mistakes are recoverable: the panic-deletion remains permanent (the history never opened), and the co-author's changes remain mysterious (the diary never read).", fix: "The history, walked once: the paragraph deleted deliberately, the history opened (the times read), the version found, the restore pressed (the paragraph walks back) — the machine felt, the fear retired. The history is read, not feared: the mistakes are the diary's entries." },
    { mistake: "The csv's commas edited by hand — the columns' drift.", why: "The csv is the table as plain text (the commas ARE the columns), and the hand-editing (a comma typed inside a field, a row's comma count changed) breaks the columns' alignment for every tool that reads it — the universal table's corruption, by one comma.", fix: "The csv's craft: the csv is EXPORTED (from the live table — the tool writes the commas), not hand-typed; the hand-edits made in the table, re-exported (the commas written by the machine, always aligned). The csv is the machine's plain text, not the family's typing exercise." },
  ],

  guided: [
    {
      title: "Activity 1 — The wardrobe's walk (15 minutes)",
      text: "Walk the family's tree's files by the wardrobe in the table below: five files (one per format where the family has them), each row filled (the format, the keeps, the losses, the right home). Mark the mis-wrapped files (the letter meant for reading, saved as docx; the table meant for calculating, saved as csv) and re-save one by the send rule. The activity is done when the five rows are receipted and one re-wrapping is done.",
      tableNote: "Table 1 — My wardrobe's walk",
      headers: ["The file", "The format", "The keeps", "The losses", "The right wrapping"],
      widths: [26, 14, 22, 18, 20],
      rows: [
        ["(the letter's draft)", "(docx)", "(the words, the styling — editable)", "(the look shifts)", "(correct for editing)"],
        ["(the letter's sent copy)", "(pdf)", "(the exact look)", "(the editing)", "(correct for reading)"],
        ["(the accounts)", "(xlsx)", "(the live totals)", "(—)", "(correct — the ledger)"],
        ["(the address list)", "(csv)", "(the universal columns)", "(the formulas)", "(correct for any machine)"],
      ],
      tableAfter: "Read the finished walk as the wardrobe's receipt: the files sorted by their promises, the mis-wraps corrected. The send rule is the wardrobe's grammar, and the walk is its rehearsal.",
    },
    {
      title: "Activity 2 — The shortcuts' week (10 minutes, spread over five days)",
      text: "Learn the six shortcuts at one per day, each used three times in real work: the copy (Ctrl+C, V), the cut (X), the undo (Z), the find (F), the save (S) — and the sixth is the family's choice (the duplicate: Ctrl+D). Write the week's receipt ('the acts at typing speed: six chords, the hands' memory'). The activity is done when the sixth chord is as reflexive as the first.",
    },
    {
      title: "Activity 3 — The workbench page (20 minutes, the chapter's artifact)",
      text: "Run the tool audit and write the household's workbench in the table below: the week's jobs matched to the tools and formats, the mis-joined pairs fixed (the accounts to the live table; the errands to the lists), the kit's gaps named (the calendar adopted; the notes app chosen). The workbench page joins the notebook: the household's work, fitted to its tools.",
      tableNote: "Table 2 — My workbench page",
      headers: ["The household's job", "The tool", "The format", "The mis-join fixed"],
      widths: [30, 22, 20, 28],
      rows: [
        ["(the letters)", "(the word processor)", "(docx; sent as pdf)", "(none)"],
        ["(the accounts)", "(the spreadsheet — LIVE)", "(xlsx)", "(moved from the word processor's dead totals)"],
        ["(the errands)", "(the lists tool)", "(the checkmarks)", "(moved from the thousand-line note)"],
        ["(the shared project)", "(the cloud docs)", "(the tool's format)", "(none — Chapter 8's doors)"],
      ],
      tableAfter: "Read the finished workbench as the household's productivity, fitted: the jobs matched to the tools, the mis-joins fixed, the gaps named. The workbench page joins the notebook's audits (the key page, the ladder, the sources' map) — and the yearly review re-fits the bench as the family's work changes.",
    },
  ],

};
