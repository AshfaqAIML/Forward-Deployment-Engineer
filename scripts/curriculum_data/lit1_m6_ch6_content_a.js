// Course 1 (lit1) — Module 6 Chapter 6 content, part A.
// Chapter: "Digital Documents and Productivity Tools" (Module 6 —
// Digital Safety and Productivity). Chapter 6 of 7 — the tools.
// Arithmetic in scripts/lit1_m6_math_check.py (SUM, CSV columns).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 6,
    module: "Module 6 — Digital Safety and Productivity",
    chapter: "Digital Documents and Productivity Tools",
    coverTitle: "Digital Documents and Productivity Tools",
    coverMeta: [
      "Module 6 — Digital Safety and Productivity · Chapter 6 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 4 Ch4's types; Module 5 Ch8's collaboration — now the wardrobe and the kit",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 6, Chapter 6: Digital documents and productivity tools · FDE Academy",
    intro: {
      para: "The safety kit is built; this chapter teaches the tools the kit protects — the documents and the productivity tools the family's work actually lives in. The formats' wardrobe (Module 4 Ch4's types, grown: what each format keeps and loses — txt, docx, pdf, csv, xlsx), the live table (the numbers that CALCULATE — the syllabus's SUM: the machine's ledger, alive), the one-tool-per-job rule (the letter is not a spreadsheet), and the productivity kit (notes, lists, calendar, cloud docs — one tool per job, the shortcuts as the speed).",
      para: "The chapter's cross-references are the course's payoff: Module 4 Ch4's extensions are the wardrobe's labels; Module 5 Ch8's collaboration is the cloud docs' craft; Module 4 Ch5's shortcuts are the keyboard's speed; and the safety kit (Chapters 1-5) is what makes the tools' roofs trustworthy. The syllabus's own phrase — 'digital documents and productivity tools' — is taught as the household's workbench.",
      para2: "The chapter's arithmetic is the live table's: the SUM that follows the numbers (computed with the course's scripts — the machine's ledger verified), and the CSV's commas (the table as plain text — the columns counted).",
      para3: "Three lessons carry the chapter. Lesson 1 teaches the wardrobe: the formats' keeps and losses, the live table's SUM, the pdf's promise, and the one-tool-per-job rule. Lesson 2 teaches the kit: the four tools, the shortcuts, the templates, and the version history. Lesson 3 runs the audit (what the family makes weekly → the right tool), walks the first live table, and opens the module's road (the terminal — the direct line).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The tools' vocabulary — the wardrobe, the live table, the SUM, the template, the shortcuts — is the household's workbench language; the one-tool-per-job rule is its grammar.",
    workedIntro: "The worked examples run the tools until they are boring: the first live table built and verified; the letter exported to PDF; and the CSV's round trip (the table as plain text, read back by any tool).",
  },

  objectives: [
    "Name the wardrobe's five formats and each one's keeps-and-losses (txt the words alone; docx the editable letter; pdf the exact look; csv the table as text; xlsx the live table).",
    "Build a live table and use SUM: the formula entered, a number changed, the total following — the machine's ledger, alive.",
    "State the wardrobe's send rule — to be READ send PDF, to be EDITED send docx, to be CALCULATED send xlsx, to be READ BY ANY MACHINE send csv — and the one-tool-per-job rule.",
    "Name the productivity kit's four tools (notes, lists, calendar, cloud docs) and match each to the household's jobs.",
    "Use the keyboard's shortcuts at speed (Ctrl+C/X/V/Z/F/S — Module 4 Ch5's acts, minus the menus).",
    "Use the templates (start from last month's letter) and the version history (the accident's recovery — Module 5 Ch8's time machine).",
    "Run the family's tool audit: what the household makes weekly, matched to the right tool — the kit sized to the household.",
  ],

  familiar: {
    paras: [
      "The town office's desk set is the tools' first likeness: the PEN (the letter's writing — the words, styled and signed), the STAMP and the PRESS (the copies made official — the look fixed, everywhere the same), the LEDGER (the accounts' book — the columns and the sums that follow the entries), and the CLIPBOARD (the lists, the notes, the day's errands). One tool per job: the letter written with the pen, the official copy made with the press, the accounts kept in the ledger, the errands on the clipboard — and the clerk who writes the accounts with the pen is the clerk whose sums never follow.",
      "Now the ledger's magic, because the live table is the ledger's heir: the ledger's TOTAL LINE is written in pencil ONCE (the sum's formula: 'add the column above'), and every entry added or changed moves the total — the ledger recalculates itself at every entry. The clerk does not re-add the column; the ledger's total FOLLOWS. The machine's live table is this ledger, exactly: the sum written once, the entries changed freely, the total following always.",
      "And one likeness for the wardrobe, the formats' craft: the town's courier carries parcels in different wrappings for different promises — the sealed wax wrapper (the look that must not change: the legal copy), the open basket (the goods that will be repacked: the editable draft), the standard crate (the goods every courier can carry: the plain text). The sender chooses the wrapping for the PROMISE, not for the habit: the legal copy sealed, the draft in the basket, the plain goods in the crate. The wardrobe's rule is the courier's rule.",
    ],
    transition: "We begin with the wardrobe: the formats, their keeps and losses, and the sending rule.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The wardrobe: the formats, and the live table",
      paras: [
        "Module 4 Ch4 named the extensions (the types' biography); this lesson grows them into the wardrobe: what each format KEEPS and LOSES, the send rule (the promise the wrapping makes), and the live table — the xlsx ledger whose totals follow the entries. The wardrobe's craft is choosing the wrapping for the promise.",
      ],
      concepts: [
        {
          term: "The wardrobe — five formats, their keeps and losses",
          what: "The family's five formats, each with its promise. .txt — the plain note: KEEPS the words alone; LOSES all styling (the machine's simplest parcel — any tool reads it). .docx — the editable letter: KEEPS the words and the styling, editable; LOSES the exact look (the letter shifts, machine to machine). .pdf — the read-anywhere page: KEEPS the EXACT look everywhere; LOSES the easy editing (on purpose — the look's promise is the lock). .csv — the table as plain text: KEEPS the rows and columns, readable by any tool; LOSES the formulas and the styling. .xlsx — the LIVE table: KEEPS the numbers that calculate (the formulas, the totals that follow); LOSES nothing — the machine's ledger.",
          why: "Because the wardrobe's keeps-and-losses are the sending decisions' facts: the beginner sends whatever format the tool saved (the docx letter that shifts on the recipient's machine; the xlsx table the recipient's phone cannot open); the family that knows the wardrobe sends the PROMISE (the read-only look as PDF, the editable draft as docx, the calculating table as xlsx, the universal table as csv).",
          how: "Read the wardrobe against the family's actual files: the letters (docx — editable), the sent copies (pdf — the look locked), the accounts (xlsx — the live table), the exports (csv — the plain text), the notes (txt — the words). The wardrobe, met in the family's own tree.",
          where: "Every file the family makes; every attachment sent (Module 5 Ch6's parcels, dressed).",
          connects: "Module 4 Ch4's extensions are the labels; Module 5 Ch6's attachments are the wardrobe's roads; and the send rule (next concept) is the wardrobe's grammar.",
        },
        {
          term: "The live table — the numbers that calculate, and SUM",
          what: "The live table (xlsx) is the machine's ledger: the rows and columns hold the numbers, and the TOTAL line holds a formula — =SUM(B2:B5), 'add the cells from B2 to B5' — written ONCE. The magic: every entry changed (the bus fare corrected from 12.50 to 15.00) moves the total (43.25 — no retyping, no re-adding: the ledger recalculates). The formula's grammar is the course's arithmetic made machine: '=' says 'calculate', 'SUM' says 'add', 'B2:B5' says 'the cells from B2 to B5' — the ledger's pencil line, written once and followed forever.",
          why: "Because the live table is the syllabus's SUM and the beginner's first machine-instruction: the family writes a sentence the MACHINE obeys (the literal clerk's first direct order — Module 1's model, met as a tool), and the obedience is arithmetic (the total follows the numbers, exactly, forever). The dead table (the total retyped by hand) is the beginner's error factory (the entries changed, the total forgotten — the ledger lies); the live table is the cure.",
          how: "Build the first live table, slowly: five expenses entered (the rows), the total cell selected, =SUM(B2:B5) typed, Enter — the total appears (40.75). Change one entry (12.50 → 15.00): the total moves (43.25) WITHOUT being touched. The ledger's magic, felt once: the total follows.",
          where: "The household's accounts; the expenses; the project's numbers.",
          connects: "Module 1's literal clerk is the formula's obedience; Module 4 Ch1's arithmetic is the numbers' honesty; and Chapter 7's terminal is the machine-instruction's next step (the direct line).",
        },
        {
          term: "The send rule — the promise the wrapping makes",
          what: "The wardrobe's grammar: choose the format for the PROMISE. To be READ, not changed → PDF (the look locked, everywhere the same). To be EDITED → docx (the words and styling, openable). To be CALCULATED → xlsx (the live table's totals following). To be READ BY ANY MACHINE → csv (the plain text's universality). To be SKIMMED → txt (the words alone). And the one-tool-per-job rule beneath them: the letter is not a spreadsheet (the letter's prose in xlsx is the tool's misuse); the accounts are not a letter (the sums in docx are the dead table). One job, one tool; one promise, one wrapping.",
          why: "Because the send rule is where the wardrobe meets the roads (Module 5 Ch6's attachments): the recipient's experience is the sender's choice (the pdf's exact look received; the docx's shifted look received; the xlsx's live totals received — or the format the recipient's tool refuses). The beginner sends by the saving habit; the family sends by the promise.",
          how: "Choose the wrappings for one week's sends, aloud: the permission letter (read, not changed — PDF); the draft for the co-author (edited — docx); the accounts for the accountant (calculated — xlsx); the address list for any tool (csv). Four sends, four promises — the rule, felt.",
          where: "Every attachment; every export; every save.",
          connects: "Module 5 Ch6's attachments are the roads; Module 4 Ch4's extensions are the labels; and the one-tool-per-job rule is the kit's grammar (Lesson 2).",
        },
        {
          term: "One tool per job — the grammar of the workbench",
          what: "The one-tool-per-job rule: each of the household's jobs has its tool, and the tools are not interchangeable. The LETTER (the prose, the styling, the signature) is the word processor's job (docx). The ACCOUNTS (the numbers, the columns, the totals) are the spreadsheet's job (xlsx). The FIXED LOOK is the pdf's job. The UNIVERSAL TABLE is the csv's job. The QUICK THOUGHT is the note's job (txt, or the notes tool). The job decides the tool; the tool's format decides the wrapping; and the mis-joined job-tool pair (the accounts in the word processor; the letter in the spreadsheet) is the work's friction and the errors' home.",
          why: "Because the rule is the workbench's grammar: the beginner fights the tools (the letter's layout in the spreadsheet — the cells fighting the prose; the accounts' sums in the word processor — the tab-maintained totals, dead) instead of choosing the tool. The family's workbench is sized and sorted (Lesson 3's audit): one tool per job, the jobs named, the tools chosen.",
          how: "Audit one mis-joined job, aloud: the household's accounts kept in the word processor (the tabs as columns, the totals retyped — the dead table's lies) — moved to the live table (the columns proper, the SUM written once, the totals following). The friction's end, felt.",
          where: "The household's every job; Lesson 3's audit.",
          connects: "The wardrobe (this lesson) is the rule's formats; the kit (Lesson 2) is the rule's tools; and the audit (Lesson 3) is the rule's enforcement.",
        },
      ],
      figure: {
        file: "lit1_m6_ch6_fig1_wardrobe.png",
        caption: "Figure 6.11 — The formats' wardrobe: the five formats drawn with their keeps and losses (txt the words alone; docx the editable letter; pdf the exact look; csv the table as text; xlsx the live table) — the send rule and the live table's SUM beneath.",
        reading: [
          "Reading the picture: the five formats as the wardrobe's five wrappings, each with its keeps and losses: .txt (the plain note — the words alone, any tool reads it), .docx (the editable letter — the styling openable, the look shifting), .pdf (the read-anywhere page — the exact look locked, the editing refused on purpose), .csv (the table as plain text — the rows and columns universal, the formulas lost), .xlsx (the LIVE table — the numbers that calculate).",
          "Read the send rule as the wardrobe's grammar: to be READ send pdf; to be EDITED send docx; to be CALCULATED send xlsx; to be READ BY ANY MACHINE send csv; to be SKIMMED send txt — and one tool per job beneath them.",
          "Use the live table's panel as the lesson's magic: the total line written once (=SUM(B2:B5) → 40.75), the entry changed (12.50 → 15.00), the total following (43.25) — the ledger's pencil line, alive. The machine's ledger: the syllabus's SUM, felt.",
        ],
      },
      exercise: {
        title: "Exercise — The wardrobe, worn",
        task: "Part one: state the five formats' keeps-and-losses, one line each. Part two: choose the wrappings for four sends — the permission letter (read, not changed), the draft for the co-author (edited), the accounts for the accountant (calculated), the address list for any machine — and name each promise. Part three: build the live table's total (five expenses, =SUM(B2:B5)), change one entry, and say what followed.",
        hint: "The keeps: txt the words; docx the editable styling; pdf the exact look; csv the universal columns; xlsx the calculating totals. The sends: pdf, docx, xlsx, csv — four promises. The magic: the total followed without being touched.",
        solution: [
          "The wardrobe, one line each: .txt keeps the words alone (any tool reads it; no styling travels). .docx keeps the words and the styling, EDITABLE (the look shifts per machine). .pdf keeps the EXACT look everywhere (the editing refused — the lock is the promise). .csv keeps the rows and columns as plain text (any tool reads it; the formulas and styling lost). .xlsx keeps the numbers that CALCULATE (the totals following; the machine's ledger).",
          "The wrappings, chosen: the permission letter — PDF (read, not changed: the look locked, the signature's page exact). The draft for the co-author — DOCX (edited: the words and styling openable, the co-author's changes welcome). The accounts for the accountant — XLSX (calculated: the live totals travel, the accountant's work rides them). The address list for any machine — CSV (universal: the rows and columns plain, any tool reads them). Four sends, four promises — the wardrobe's grammar, spoken.",
          "The live table, felt: four expenses entered (12.50, 8.20, 15.75, 4.30); the total cell's formula typed (=SUM(B2:B5)); Enter — 40.75 appears. One entry changed (12.50 → 15.00) — the total moves to 43.25 WITHOUT being touched: the ledger recalculated itself. What followed: the total — the machine's arithmetic, the syllabus's SUM, alive on the family's first live table.",
        ],
      },
    },
  ],

};
