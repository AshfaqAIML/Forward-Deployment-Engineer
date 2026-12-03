// Course 1 (lit1) — Module 6 Chapter 6 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the wardrobe, the kit, and the audit, tested from naming to building to teaching. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. State the five formats' keeps-and-losses, one line each.", hint: "txt: the words alone (any tool). docx: the editable styling (the look shifts). pdf: the exact look (the editing refused). csv: the universal columns (the formulas lost). xlsx: the calculating totals." },
      { q: "B2. Write the live table's total formula for the cells B2 to B5, and say what happens when B3's number changes.", hint: "=SUM(B2:B5). The total FOLLOWS: the ledger recalculates — no retyping, the machine's arithmetic." },
      { q: "B3. Name the kit's four tools and match each to one household job.", hint: "Notes (the thoughts), lists (the errands), calendar (the dates), cloud docs (the shared work) — one tool per job." },
    ],
    intermediate: [
      { q: "I1. The family must send the school a letter the office must PRINT exactly as drawn, and a separate draft the teacher will EDIT. Choose the two wrappings and say each promise.", hint: "The print-exact letter: PDF (the look locked — the editing refused on purpose). The teacher's draft: DOCX (the words and styling openable — the changes welcome). The promises: read-exact vs editable." },
      { q: "I2. The accounts' total was retyped by hand last month and is now wrong. Diagnose with the dead-table lesson, and give the live table's cure — with the formula.", hint: "The dead table: the entries changed, the hand-typed total stayed — the ledger lies. The cure: the total written ONCE as =SUM(B2:B5), the entries changed freely, the total following always — the machine's arithmetic." },
      { q: "I3. Why is CSV 'read by any machine', and what does it lose? Name one errand where csv is the right wrapping and one where it is wrong.", hint: "The plain text's universality: the commas' columns, no styling, no formulas — any tool reads them. Right: the address list for any tool. Wrong: the accounts (the live totals are the point — csv would kill them)." },
    ],
    challenging: [
      { q: "C1. The family member says: 'PDF is better — it always looks right, so we should send everything as PDF.' Answer with the wardrobe's trade (the lock is also the loss), the send rule's promises, and the one-tool-per-job rule.", hint: "The pdf's lock is its loss: the look exact AND the editing refused — the co-author's draft, the accountant's calculations, the teacher's edits all die in the pdf. The send rule: the promise chosen per recipient. One tool per job." },
      { q: "C2. Design the household's document policy as five rules, each justified — covering: the wardrobe's choice, the live table, the templates, the version history, and the csv's craft.", hint: "One rule per habit: the promise chosen per send (the send rule); the totals written once as formulas (the live ledger); the skeletons kept clean (the template saved-as); the history walked, not feared (the time machine); the csv exported, never hand-typed (the commas are the machine's)." },
      { q: "C3. Essay: the workbench as the household's productivity — tell the wardrobe (the formats' promises), the kit (the four tools), the shortcuts (the acts at speed), and the audit (the mis-joins fixed). End with the workbench's page as the household's fitted bench.", hint: "The wardrobe: the promise per format; the kit: the tool per job; the shortcuts: the acts at speed; the audit: the mis-joins moved. The page: the household's work, fitted to its tools — the productivity written by the household." },
    ],
  },

  revision: [
    "The wardrobe's five formats: .txt keeps the words alone; .docx keeps the editable styling; .pdf keeps the exact look everywhere; .csv keeps the universal rows and columns; .xlsx keeps the numbers that CALCULATE.",
    "The send rule: to be READ send pdf; to be EDITED send docx; to be CALCULATED send xlsx; to be READ BY ANY MACHINE send csv; to be SKIMMED send txt — the promise chosen per recipient.",
    "The live table is the machine's ledger: the total written ONCE as the formula (=SUM(B2:B5)), the entries changed freely, the total following always — the dead table (the totals retyped) is the error factory.",
    "The formula's grammar: '=' says calculate, 'SUM' says add, 'B2:B5' says the range — the machine's sentence, obeyed literally (Module 1's clerk, met as a tool).",
    "One tool per job: the letter is not a spreadsheet, the accounts are not a letter — the job decides the tool, the tool decides the wrapping, and the mis-joined pair is the friction's home.",
    "The kit's four tools: NOTES (the thoughts' drawer), LISTS (the errands' checkmarks), CALENDAR (the appointments' shelf), CLOUD DOCS (the shared page — Chapter 8's doors).",
    "The shortcuts are the acts at typing speed: Ctrl+C copy, Ctrl+X cut, Ctrl+V paste, Ctrl+Z undo, Ctrl+F find, Ctrl+S save — the same six chords in every tool.",
    "The template is the family's saved skeleton: started-from every month (saved-as immediately — the instance named), the blanks marked, the skeleton kept out of the working files.",
    "The version history is the cloud docs' time machine: every save a kept state; the panic's recovery one click — and the backups (Module 4 Ch7) are the layer beneath (the history keeps the document; the copies keep the files).",
    "The csv is exported, never hand-typed: the commas are the columns, written by the machine — the hand's comma is the universal table's corruption.",
    "The tool audit: the household's weekly work listed and matched to the tools — the mis-joined pairs moved, the gaps named, the workbench fitted. Yearly reviewed.",
    "The workbench's page: the household's jobs, tools, and formats on one page — the productivity written by the household, fitted to the household.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's documents are the wardrobe at professional scale — the client-facing copies as PDF (the look contractual), the drafts as docx (the co-author's edits), the configs as csv (the universal tables), the runbooks versioned (the time machine's professional form: the git history). The one-tool-per-job rule is the FDE's tooling discipline, and the live table is the deployment's tracking sheet.",
    "Programming: the programmer's formats are the wardrobe's cousins (the source as text, the binary as compiled, the data as csv/json) — and the version history is version control (every save a kept state: Chapter 1 of the programmer's craft). The template is the project's scaffold, and the SUM's formula is the first function: the machine-instruction's grammar, learned at the spreadsheet.",
    "Data work: the analyst's outputs are the wardrobe's wardrobe — the reports as PDF (the look contractual), the working tables as xlsx (the live calculations), the exchanges as csv (the universal format) — and the SUM is the analyst's daily bread (the totals verified by script, the honesty computed). The csv's round trip is the data exchange's universal contract.",
    "AI: the AI tools write into the wardrobe's formats (the drafts as docx, the summaries as pdf, the tables as xlsx/csv) — and the family's craft applies: the AI's output re-wrapped for its promise (the draft edited in docx, the send locked in pdf), the AI's csv verified (the machine's commas, still checked), and the workbench's audit extended to the AI tools (one tool per job — the AI included).",
    "Your next step in this course: the tools are fitted — Chapter 7 teaches the command line: the direct line to the household's tree (the commands as sentences — verb + thing; the five verbs: pwd, ls, cd, mkdir, cat), the no-bin caution respected, and the course's close: Modules 1-6 recited, the kit complete.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        ".txt — KEEPS the words alone (any tool reads it); LOSES all styling. .docx — KEEPS the words and the styling, EDITABLE; LOSES the exact look (the shift per machine). .pdf — KEEPS the exact look everywhere; LOSES the easy editing (the lock is the promise). .csv — KEEPS the rows and columns as plain text (any tool reads them); LOSES the formulas and styling. .xlsx — KEEPS the numbers that CALCULATE (the live totals); the machine's ledger.",
        "The wardrobe's logic: every format is a promise (the words, the editability, the exact look, the universality, the calculation) — and the promise chosen per recipient is the send rule.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The formula: =SUM(B2:B5) — typed into the total cell: '=' says calculate, 'SUM' says add, 'B2:B5' says the cells from B2 to B5.",
        "When B3's number changes: the total FOLLOWS — the ledger recalculates itself (the new sum appears without being touched): the machine's arithmetic, the syllabus's SUM, alive. The dead table's alternative (the total retyped) is the error factory: the entries changed, the total forgotten — the ledger lying quietly.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The kit's four tools: NOTES — the thoughts' drawer (the idea captured where it lands); LISTS — the errands' checkmarks (the shopping, the packing, the steps); CALENDAR — the appointments' shelf (the dates kept, the reminders set); CLOUD DOCS — the shared page (two people, one document — the comments, the suggestions, the version history).",
        "The matches: the letter's idea → the notes; the shopping → the lists; the school's evening → the calendar; the project with the co-author → the cloud docs. The rule: one tool per job — the thoughts in the notes, the errands in the lists, the dates in the calendar, the shared work in the cloud docs.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The print-exact letter: PDF — the promise 'read exactly as drawn': the fonts embedded, the layout locked, the editing refused on purpose (the office prints what the family drew).",
        "The teacher's draft: DOCX — the promise 'editable': the words and styling openable, the teacher's changes welcome, the look allowed to shift (the shift is the editability's price, paid gladly here).",
        "The two promises, named: read-exact (the pdf's lock — the look's guarantee) vs editable (the docx's openness — the changes' invitation). The wardrobe's grammar, applied: the promise chosen per recipient — the same household, two wrappings, two honest sends.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The diagnosis: the dead table — the total retyped by hand is not the ledger's arithmetic but the typist's memory: the entries changed (the corrections, the additions) and the hand-typed total stayed — the accounts now LIE (quietly, plausibly, dangerously).",
        "The cure: the live table — the total cell holds the formula (=SUM(B2:B5)), written once; the entries changed freely; the total following every change (the machine's arithmetic, the recalculation automatic). The verification habit rides: the script's total checked against the table's (the honesty computed, the ledger's truth proven).",
        "The craft's sentence: the total is written once, by the machine, and followed forever — the retyping is retired, and the lies with it.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Why csv is universal: the csv is the table as PLAIN TEXT — the commas are the columns, the lines are the rows, and nothing else exists (no styling, no formulas, no format's opinions): any tool on any machine reads the commas and the lines identically. The plain text's honesty is the universality.",
        "What it loses: the formulas (the live totals die — the csv's totals are text, not calculations) and the styling (the bold, the widths, the colours — gone). The csv is the table's skeleton, without the ledger's life.",
        "The errands: csv is RIGHT for the address list shared to any machine (the universal columns: the addresses read by every tool — the export's purpose); csv is WRONG for the accounts (the live totals ARE the point: the csv would freeze them — the ledger killed by the export). The wardrobe's rule, applied: the promise decides the wrapping.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The pdf's trade, named: the pdf's lock IS its loss — the exact look everywhere (the promise kept) AND the editing refused (the co-author's draft dead, the accountant's calculations dead, the teacher's edits dead). The pdf is the perfect wrapping for the read-only promise and the wrong wrapping for every other.",
        "The send rule's promises, per recipient: the read-only recipient gets pdf (the look's guarantee); the editing recipient gets docx (the openness's invitation); the calculating recipient gets xlsx (the ledger's life); the universal recipient gets csv (the plain text's reach). The promise is the recipient's, and the wrapping serves it.",
        "The one-tool-per-job rule, as the closing: 'everything as pdf' is one tool doing every job — the co-author, the accountant, and the teacher are all served the read-only lock, and three jobs are broken by one habit. The rule's shape: the job decides the tool, the tool decides the wrapping, and the household's sends are as various as the household's recipients. The pdf is the wardrobe's sealed wrapper — worn when the promise is the seal, and never worn when the promise is the work.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Rule one — the send rule: every outgoing document's wrapping chosen by its promise (read → pdf, edit → docx, calculate → xlsx, universal → csv, skim → txt). (Reason: the promise is the recipient's experience — the wrapping is the promise's clothes.)",
        "Rule two — the live ledger: every household's totals written ONCE as formulas (=SUM...), the entries changed freely, the totals followed — the dead totals retired. (Reason: the hand-typed total is the ledger that lies; the machine's arithmetic is the truth that follows.)",
        "Rule three — the skeletons clean: the templates saved once (the family's voice), started-from by saved-as (the instances named), the blanks marked, the template file never edited into an instance. (Reason: the skeleton is the voice — the overwrite is the drift.)",
        "Rule four — the history walked: the cloud docs' version history checked after every mistake (the panic's recovery: one click) and read for the collaboration (the co-author's diary) — the backups beneath it (Module 4 Ch7's copies: the files' layer). (Reason: the time machine is the safety net — feared, it is unused; walked, it is furniture.)",
        "Rule five — the csv exported: the csv files are written by the machine (exported from the live tables), never hand-typed (the commas are the columns — the machine's alignment). (Reason: the universal table's honesty is the machine's commas; the hand's comma is the corruption.)",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The wardrobe: the formats' craft is choosing the promise — .txt for the words, .docx for the edit, .pdf for the exact look, .csv for the universal table, .xlsx for the calculating ledger. Each keeps something and loses something, and the sender's job is naming the promise before choosing the wrapping: the send rule is the wardrobe's grammar, spoken at every send.",
        "The kit: the productivity's four drawers — the notes (the thoughts captured where they land), the lists (the errands' checkmarks), the calendar (the dates and the reminders), the cloud docs (the shared pages, Chapter 8's doors) — one tool per job, the jobs named by the audit, the tools chosen to fit.",
        "The shortcuts: Module 4 Ch5's acts at typing speed — the copy, the cut, the undo, the find, the save: six chords, the same in every tool, the hands' memory doing what the menus' hunting spent. The shortcuts are the acts' grammar made reflex.",
        "The audit: the household's weekly work listed and matched — the mis-joined pairs moved (the accounts from the word processor's dead totals to the live table's SUM; the errands from the thousand-line note to the lists), the gaps named (the calendar adopted; the notes chosen), the workbench fitted to the household's actual work. The audit's page is the workbench's receipt.",
        "The ending: the workbench's page is the household's productivity, written by the household — the jobs, the tools, the formats, the shortcuts, the templates, the time machine: one fitted bench, sized to one family. The course taught the instruments; the workbench is where the family signs its own productivity, the way the constitution signed its privacy. The bench is fitted; the terminal is next — the direct line beneath the bench, the course's graduation.",
      ],
    },
  ],

};
