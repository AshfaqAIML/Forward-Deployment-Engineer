// School A — Course 1 (lit1) Detailed Syllabus.
// PROMPT 3 deliverable: detailed course syllabus (NOT textbook content).
// Built strictly on the approved School A Master Curriculum (Round 13):
// the 21 lesson titles below are the master curriculum's lit1 lessons,
// verbatim, in the same order. Verified by school_a_verify_lit1_syllabus.js.

module.exports =
{
  "course": {
    "id": "lit1",
    "title": "Computer Literacy and Digital Fundamentals",
    "registryTitle": "Computer Literacy & Digital Confidence",
    "subtitle": "Feeling at home on a computer before anything else",
    "school": "School A — Mathematics and Digital Foundations",
    "phase": "Detailed syllabus (follows the approved master curriculum; precedes content authoring)",
    "version": "1.0 · 1 December 2026",
    "modules": 4,
    "chapters": 8,
    "lessons": 21,
    "hours": 40
  },
  "intro": {
    "about": ["This course teaches you to use a computer with confidence. That is the whole promise, and it is a bigger promise than it sounds. By the end you will be able to find any file you have saved, judge whether a website is trustworthy, write a small table that adds up its own numbers, keep your accounts safe with strong passwords and backups, and type simple instructions into the command line — the plain black window that professional engineers use every day.", "The course starts at the very beginning. Lesson one asks what a computer actually does when you press a key. Nothing in this course assumes you already know. If you have used a phone more than a computer, this course was written for you."],
    "whyItMatters": ["Almost every job now touches a computer, and every technical career is built on top of this comfort. Programming, data work, artificial intelligence, and Forward Deployed Engineering (FDE — the academy's name for engineers who install software solutions at customer sites) all assume you can handle files, read error messages, and stay safe online without hesitating.", "Confidence matters more than speed. A person who is afraid of the screen avoids experimenting, and avoiding experimenting is the one habit that blocks all learning in technical work. This course removes that fear slowly and on purpose."],
    "whereUsed": ["At home: organising photos and documents, personal budgets, safe online shopping and banking.", "In offices: shared documents, email that gets read, finding and recovering files, following written technical instructions.", "In engineering work: every later school of the academy. File discipline is assumed by School B (programming), the internet model is deepened by School D (networks and cloud), the command line is the daily tool of every professional engineer, and the spreadsheet lesson feeds the Level-1 Market-Stall Budget project."],
    "whyEngineer": ["An aspiring engineer needs this course because engineers live inside the machine's filing system. When a program fails, the engineer opens a folder, reads a log file, types a command, and checks a setting — the four skills this course teaches, in the order this course teaches them.", "Engineers also need the safety habits. A single reused password or one untested backup can destroy weeks of work or leak a customer's data. The calm checklist taught here is the professional standard, learned gently."]
  },
  "learningInfo": {
    "targetLearner": "A learner with high-school education or less, little or no computer science knowledge, who may have used a phone far more than a computer and feels uneasy when a screen shows something unexpected. No programming, no mathematics beyond everyday adding, and no prior computer course is assumed.",
    "prerequisites": "Only the Start Here orientation (3 lessons: what an FDE is, how to study at the academy, platform tour). Foundation Mathematics runs in parallel; this course needs nothing more than everyday adding until Chapter 6, and even there only addition and multiplication.",
    "objectives": ["Explain in plain words what a computer does and how hardware and software differ.", "Use the operating system to find, organise, name and recover files without fear.", "Install and remove applications safely, and adjust the settings that matter.", "Describe how the internet works, use a browser well, and judge what a website tells them.", "Write clear email and use cloud storage and online collaboration tools for shared work.", "Protect accounts with strong passwords, two-step login and backups, and keep private data private.", "Open a command-line window, type simple commands, and not be afraid of it."],
    "outcomes": ["The learner can set up and maintain an organised folder tree for a small project.", "The learner can recover a lost file from a backup and explain the 3-2-1 rule.", "The learner can send a well-structured email with an attachment and share a document in the cloud.", "The learner can spot common online scams and unsafe requests and describe what to do instead.", "The learner can run five basic command-line commands (list, change folder, make folder, copy, get help) and describe what each did."],
    "tools": ["Any personal computer (Windows or Mac; both are shown side by side), with permission to install and remove small free applications.", "A working internet connection for Module 2 onward.", "One cloud-storage account (any free tier is enough; the course uses a generic example, not one brand).", "A notebook or simple text file kept as the learner's troubleshooting journal from Chapter 3 onward.", "Optional: a USB stick or external drive for the backup lesson (Chapter 7)."],
    "effort": [
      [
        "Reading the 21 lessons (30 minutes each)",
        10.5
      ],
      [
        "Lesson exercises, guided then independent (21 × ~20 min)",
        7
      ],
      [
        "Lesson knowledge checks (21 × 10 min)",
        3.5
      ],
      [
        "End-of-chapter revision and self-checks (8 × ~15 min)",
        2
      ],
      [
        "Module assessments (4 × ~45 min)",
        3
      ],
      [
        "Course practical tasks (5 tasks)",
        5.5
      ],
      [
        "Final course assessment",
        1.5
      ],
      [
        "Final project: The Organised Machine",
        7
      ]
    ],
    "effortTotal": 40,
    "effortNote": "About 40 guided hours in total, matching the approved master curriculum. A learner studying one hour per day finishes in roughly eight weeks; two hours per day finishes in four weeks. The course is self-paced, and the module assessments can be retried after revision."
  },
  "modules": [
    {
      "no": 1,
      "title": "The machine in front of you",
      "chapters": [
        1,
        2,
        3
      ],
      "introduction": "Module 1 removes the mystery. You learn what a computer actually does when you press a key, where your files live, and why the machine sometimes seems slow. Everything later in the course — and everything in every later school — stands on the mental model built here: the computer as a fast, literal clerk with a desk (memory) and a filing cabinet (storage), run by a manager (the operating system).",
      "objectives": ["Explain the input → processing → output → storage cycle with a everyday example.", "Name the main hardware parts of a computer in plain words and say what each does.", "Distinguish hardware from software, and the operating system from applications.", "Create, name, move, find and reorganise files and folders confidently.", "Read a file path like an address and explain what each part means.", "Explain the difference between memory and storage, and free up space safely.", "Install and remove one small application safely, reading every prompt."],
      "expectedSkills": ["Set up a personal folder tree and keep it tidy without being asked.", "Find any file in under a minute using search or by walking the tree.", "Check and describe a computer's storage and memory in gigabytes.", "Uninstall an application without leaving the system in a mess."]
    },
    {
      "no": 2,
      "title": "Going online",
      "chapters": [
        4,
        5
      ],
      "introduction": "Module 2 explains the internet as it really is: computers passing letters to each other until a letter finds its way. You learn what a browser is (and is not), how to read a web address, how to judge whether a website deserves your trust, how to write email that people actually read, and how cloud storage puts the same file on every machine you own. The trust skills in this module are the calm foundation of all later security habits.",
      "objectives": ["Describe, in one honest paragraph, what happens when a website opens.", "Use browser tabs, history, bookmarks and the address bar deliberately (not by accident).", "Read a URL out loud, part by part, and say what each part is for.", "Judge a website's trustworthiness using a short checklist of signs.", "Write a clear, complete, polite email with a meaningful subject and a correct attachment.", "Explain what cloud storage is, what sync does, and what a share link really shares.", "Collaborate on a document using comments and suggestions without destroying anyone's work."],
      "expectedSkills": ["Reach a known website directly by address rather than searching for it.", "Compare two sources on one story and explain which is more trustworthy and why.", "Share a cloud document with exactly the right permission (view, comment, or edit).", "Recover an earlier version of a shared document after an editing mistake."]
    },
    {
      "no": 3,
      "title": "Working confidently",
      "chapters": [
        6
      ],
      "introduction": "Module 3 is short and powerful: the first spreadsheet table and the file formats that carry work between people. A table that adds up its own numbers is the first taste of telling a machine what to do — the exact idea that programming formalises later. File formats (CSV, PDF, DOCX) are the clothing your work wears when it travels; choosing the wrong format creates real problems that this module teaches you to avoid.",
      "objectives": ["Create a small spreadsheet, enter rows and columns, and write a first formula with SUM.", "Change one number and explain why the total updates itself.", "Say what CSV, PDF, DOCX and XLSX files are for, and choose the right one for a given purpose.", "Save the same work in two formats and describe what changed."],
      "expectedSkills": ["Build a six-row budget table with a working total in under ten minutes.", "Export a table as CSV, open it again, and explain what survived and what did not.", "Send a finished document as PDF and explain why that was (or was not) the right choice."]
    },
    {
      "no": 4,
      "title": "Staying safe and in control",
      "chapters": [
        7,
        8
      ],
      "introduction": "Module 4 teaches the two habits that mark a professional: calm security and the command line. Security first: strong passphrases, a password manager, two-step login with printed recovery codes, and the 3-2-1 backup rule — practised, not just recited. Then the terminal: the plain window where you type instructions instead of clicking. You learn five gentle commands and leave the fear behind, ending with the troubleshooting journal that turns every future problem into a reusable note.",
      "objectives": ["Describe phishing, scams and malware in plain words and list their warning signs.", "Create and remember-strong passphrases, and use a password manager correctly.", "Turn on two-step login for one real account and store recovery codes safely on paper.", "Apply the 3-2-1 backup rule to their own files and test a restore.", "Open a terminal and run the five basic commands: list, change folder, make folder, copy, get help.", "Keep a troubleshooting journal and explain why professionals keep one."],
      "expectedSkills": ["Score any password's strength and explain the verdict.", "Recover a deleted or damaged file from their own backup, unaided.", "Navigate a folder tree using only typed commands.", "React to an error message by reading it and writing it down, not by panicking."]
    }
  ],
  "lessons": [
    {
      "no": 1,
      "ch": 1,
      "title": "What a computer really does",
      "purpose": "Build the input-processing-output-storage model and the fast-and-literal frame that the whole course reuses.",
      "prior": "Start Here only."
    },
    {
      "no": 2,
      "ch": 1,
      "title": "Hardware and software: the two halves",
      "purpose": "Name the touchable parts and the instruction sets, and sort any item into the right half with a reason.",
      "prior": "Lesson 1's four-stage model."
    },
    {
      "no": 3,
      "ch": 1,
      "title": "The operating system: your computer's manager",
      "purpose": "See the OS as the manager handing out desk space and filing permits, and find it on the learner's own machine.",
      "prior": "Lessons 1–2 (hardware/software split)."
    },
    {
      "no": 4,
      "ch": 2,
      "title": "What a file really is",
      "purpose": "Meet the file as a named container with a type and a size, and the drive as the place trees live.",
      "prior": "Lesson 3 (storage belongs to the OS-managed machine)."
    },
    {
      "no": 5,
      "ch": 2,
      "title": "Folder trees that stay findable",
      "purpose": "Build and walk folder trees; understand 'up' and 'inside' until finding things is boring.",
      "prior": "Lesson 4 (files exist and need homes)."
    },
    {
      "no": 6,
      "ch": 2,
      "title": "Naming things so future-you understands",
      "purpose": "Use names and extensions deliberately; reveal hidden extensions; rename safely without breaking types.",
      "prior": "Lessons 4–5 (files inside trees)."
    },
    {
      "no": 7,
      "ch": 3,
      "title": "Memory vs storage in plain words",
      "purpose": "Separate desk from cabinet with numbers; explain slow-when-busy and what saving actually does.",
      "prior": "Lessons 1–4 (the four stages; storage exists)."
    },
    {
      "no": 8,
      "ch": 3,
      "title": "The settings you actually need",
      "purpose": "Find and adjust the handful of settings that matter, and develop the read-before-changing reflex.",
      "prior": "Lesson 3 (the OS manages these things)."
    },
    {
      "no": 9,
      "ch": 3,
      "title": "Installing and removing software safely",
      "purpose": "Install and uninstall one small application through the system, reading every prompt and unticking extras.",
      "prior": "Lessons 5–7 (trees for files, drives for space, restart clears the desk)."
    },
    {
      "no": 10,
      "ch": 4,
      "title": "How the internet works: a letter that finds its way",
      "purpose": "Build the passing-letters model: packets, servers, and no single owner — enough truth for later schools.",
      "prior": "Lessons 2–3 (programs; the OS manages the machine's talk)."
    },
    {
      "no": 11,
      "ch": 4,
      "title": "Browsers and websites: finding and judging",
      "purpose": "Separate browser, search engine and internet; read URLs part by part; run the trust checklist.",
      "prior": "Lesson 10 (the internet model); Lesson 3 (a browser is a program)."
    },
    {
      "no": 12,
      "ch": 4,
      "title": "Email and digital communication that gets read",
      "purpose": "Write email with meaningful subjects, clear bodies and correct attachments — and the rules of tone.",
      "prior": "Lessons 4–6 (attachments are files; extensions say what they are)."
    },
    {
      "no": 13,
      "ch": 5,
      "title": "Cloud storage: the same file on every machine",
      "purpose": "Understand the cloud as someone else's computer, and sync as the keeper of identical copies.",
      "prior": "Lesson 10 (servers); Lesson 4 (files as containers)."
    },
    {
      "no": 14,
      "ch": 5,
      "title": "Working together online: documents and comments",
      "purpose": "Share with exactly the right permission; comment and suggest without destroying; use version history.",
      "prior": "Lesson 13 (cloud and sync)."
    },
    {
      "no": 15,
      "ch": 6,
      "title": "A first table with a formula",
      "purpose": "Build a six-row budget table whose total recalculates — the first taste of instructing the machine.",
      "prior": "Lessons 4–6 (files); everyday adding only."
    },
    {
      "no": 16,
      "ch": 6,
      "title": "Formats: CSV, PDF, DOCX and what they are for",
      "purpose": "Know what each format keeps, loses and is for; choose the right one with reasons.",
      "prior": "Lesson 15 (a table exists to be exported); Lesson 6 (extensions)."
    },
    {
      "no": 17,
      "ch": 7,
      "title": "Computer security and privacy: the calm checklist",
      "purpose": "Meet phishing, scams and malware with the warning-sign checklist, replacing fear with procedure.",
      "prior": "Lesson 11 (padlock ≠ honest; reading addresses)."
    },
    {
      "no": 18,
      "ch": 7,
      "title": "Passwords, managers and two-step login",
      "purpose": "Create passphrases, run a manager, enable 2FA, print recovery codes.",
      "prior": "Lesson 17 (the threat model); Lesson 13 (cloud vaults)."
    },
    {
      "no": 19,
      "ch": 7,
      "title": "Backups: the 3-2-1 habit",
      "purpose": "Apply three copies on two media with one off-site, then test a restore — the proof of a real backup.",
      "prior": "Lessons 7 and 13 (storage and cloud as one medium); Lesson 5 (copying between trees)."
    },
    {
      "no": 20,
      "ch": 8,
      "title": "Meeting the command line, gently",
      "purpose": "Open the terminal, run the five commands, and read answers and errors as information.",
      "prior": "Lessons 4–6 (the tree being walked); Lesson 1 (the literal clerk)."
    },
    {
      "no": 21,
      "ch": 8,
      "title": "A troubleshooting journal of your own",
      "purpose": "Establish the four-field journal format and finish the treasure hunt, converting fear of errors into owned fixes.",
      "prior": "Lesson 20 (commands and error messages)."
    }
  ],
  "chapters": [
    {
      "no": 1,
      "module": 1,
      "title": "What a computer is",
      "purpose": "To replace the mystery with a simple, true model: a computer takes input, processes it, stores it, and produces output — very fast, very literally. Every later lesson quietly reuses this model, so it must be solid before anything else is touched.",
      "topics": ["What a computer does: input, processing, output, storage", "Hardware: the parts you can touch", "Software: the instructions you cannot touch", "The operating system: the manager that runs everything"],
      "subtopics": {
        "What a computer does: input, processing, output, storage": ["pressing a key and seeing a letter, traced stage by stage", "why 'very fast and very literal' explains most computer behaviour", "computers hiding inside phones, tills and washing machines"],
        "Hardware: the parts you can touch": ["screen, keyboard, mouse or trackpad", "the processor (CPU) as the clerk", "memory (RAM) as the desk", "storage (drive) as the filing cabinet", "input and output devices named and sorted"],
        "Software: the instructions you cannot touch": ["programs as recipes: a list of steps the clerk follows", "applications you use vs the system that runs them", "why software cannot be touched but is still real"],
        "The operating system: the manager that runs everything": ["the manager that hands out desk space and filing permits", "meeting Windows and macOS side by side, no favourites", "why phones have operating systems too"]
      },
      "terminology": [
        ["computer", "a machine that takes input, follows stored instructions, and produces output"],
        ["hardware", "the physical parts of a computer — the parts you can touch"],
        ["software", "the sets of instructions that tell the hardware what to do"],
        ["program", "one complete set of instructions, like a recipe"],
        ["operating system", "the main software that manages the machine and runs other programs"],
        ["processor (CPU)", "the part that carries out instructions, one at a time, very fast"],
        ["memory (RAM)", "the working space the computer uses while it works; cleared when power is off"],
        ["storage (drive)", "the permanent space where files are kept when power is off"],
        ["input device", "a part that sends information in, such as a keyboard"],
        ["output device", "a part that shows results, such as a screen"]
      ],
      "specialAttention": ["Memory and storage are different things with confusingly similar names. This chapter deliberately teaches the desk-and-filing-cabinet model and promises a second, numbered pass in Chapter 3 — learners should be told this openly so they do not think one lesson must settle it.", "The screen is not the computer. Learners who equate the two struggle later with files, servers and the cloud.", "'Literal' is the key word of the whole course: the computer does what you say, not what you mean. Plant it here; Chapter 8 harvests it."],
      "everydayExamples": ["A pocket calculator: input (keys), processing (arithmetic), output (display).", "A shop till: scans (input), adds (processing), prints a receipt (output), remembers the day's sales (storage).", "A washing machine with program dials: a computer following a stored recipe."],
      "workedExamples": ["Trace 'press the letter A, see A on screen' through all four stages, naming the hardware part involved at each stage.", "Sort ten mixed items (mouse, browser, keyboard, operating system, spreadsheet app, printer, a song file, CPU, screen, a game) into hardware or software, with reasons.", "Identify the operating system on three devices the learner actually owns, and where each shows its name."],
      "practicalActivities": ["Label the parts: on the learner's own machine, point to and name the input and output devices.", "Find and write down the operating system name and version of the learner's own computer."],
      "exercises": {
        "guided": ["A learner presses the spacebar and a space appears. Name the four stages and the part involved at each. (Hint: follow the Chapter 1 trace table; the spacebar is input like any key.)"],
        "independent": ["Classify, with one sentence of reason each: a USB stick, a photo-editing app, a speaker, an email program, a webcam.", "In your own words (two sentences), explain to an elderly relative why their phone is a computer."]
      },
      "revision": ["None from earlier courses — this is the school's entry point alongside Start Here.", "Self-check before moving on: the learner can trace a keypress through four stages and can say what the operating system is for, without notes."]
    },
    {
      "no": 2,
      "module": 1,
      "title": "Files, folders and drives",
      "purpose": "To give the learner the single most practically useful computer skill: nothing I save is ever lost, and I can find it again in under a minute. The chapter builds the folder-tree mental model and the naming habits that survive years of use.",
      "topics": ["What a file really is", "Folders (directories) and subfolders: the tree", "Drives: where trees live", "File names and extensions: what a name tells you", "Paths: a file's full address", "Finding files: walking the tree, searching, sorting"],
      "subtopics": {
        "What a file really is": ["a named container of information", "every file has a name, a type and a size", "the same photo can be many files in many places"],
        "Folders (directories) and subfolders: the tree": ["folders as drawers, subfolders as dividers", "why one flat list of thousands fails", "opening and closing folders; where 'up' goes"],
        "Drives: where trees live": ["the main drive versus USB sticks and external drives", "drive letters on Windows, one root on macOS", "plugging and unplugging drives safely"],
        "File names and extensions: what a name tells you": ["the dot and the extension as a type label (.jpg photo, .pdf document, .xlsx table)", "why systems hide extensions by default — and how to show them", "renaming without breaking the extension"],
        "Paths: a file's full address": ["reading a path like a postal address, folder by folder", "the separator character (/ or \\) as a staircase", "two files with the same name in different folders are different files"],
        "Finding files: walking the tree, searching, sorting": ["search by name or by type", "sorting by date or size", "the downloads folder as the junk drawer that needs regular tidying"]
      },
      "terminology": [
        ["file", "a named container of information stored on a drive"],
        ["folder (directory)", "a container that holds files and other folders"],
        ["subfolder", "a folder inside another folder"],
        ["drive", "a physical place that stores files, such as the computer's main drive or a USB stick"],
        ["extension", "the short label after the dot in a file name, showing its type, such as .pdf"],
        ["path", "the full address of a file: drive, folders, then file name"],
        ["root", "the top level of a drive, before any folders"]
      ],
      "specialAttention": ["Extensions are hidden by default on most systems. Learners must be shown how to reveal them, or they will later rename budget.pdf.exe into something innocent and be confused.", "Same name, different folder: two files called notes.txt in different folders are different files. This misunderstanding causes real data loss.", "The dot in the name: renaming 'report.pdf' to 'report final' (losing the extension) can make the file unopenable until fixed."],
      "everydayExamples": ["A kitchen: drawers (folders) keep tools sorted; a pile on the counter (the desktop) works until it doesn't.", "A postal address: country, street, house — the path is exactly this idea.", "A library: shelves, then sections, then a numbered book — you never search every shelf."],
      "workedExamples": ["Read the path Documents/FDE-Academy/School-A/notes.txt aloud, naming each part and what it contains.", "Show extensions, then safely rename 'My Budget.xlsx' keeping the .xlsx intact.", "Find every file modified this week in the downloads folder, sorted by date."],
      "practicalActivities": ["Build the personal FDE Academy folder tree (one folder per school, plus Projects and Journal) — the tree the learner keeps for the whole programme.", "The one-minute find: a partner (or the exercise script) names a file; the learner finds it by walking or searching, and times it."],
      "exercises": {
        "guided": ["A friend's file is at Photos/2026/December/market.jpg. Where is the file, in plain words, and what type is it? (Hint: read the path like an address, folder by folder; the extension answers the type.)"],
        "independent": ["Create a three-level folder tree for a small hobby, with files in the right places, and write out the full path of one file.", "Your downloads folder has 200 files. Describe two different ways to find last Tuesday's invoice, and say which you would use."]
      },
      "revision": ["From Chapter 1: storage as the filing cabinet — the tree is what is inside that cabinet.", "Self-check: the learner can write out the full path of a file they created and explain every part."]
    },
    {
      "no": 3,
      "module": 1,
      "title": "Memory, storage and settings",
      "purpose": "To answer the two questions every beginner eventually asks — 'why is my computer slow?' and 'who changed my settings?' — and to make installing and removing software a calm, readable procedure instead of a leap of faith.",
      "topics": ["Memory (RAM) versus storage: the desk and the cabinet, now with numbers", "Units of size: kilobytes, megabytes, gigabytes (gently; Foundation Mathematics does powers properly later)", "What 'saving' actually does", "The settings you actually need", "Installing and removing software safely"],
      "subtopics": {
        "Memory (RAM) versus storage: the desk and the cabinet, now with numbers": ["reading a storage summary in gigabytes", "why a full drive misbehaves", "why closing programs frees the desk", "restarting as the tidy-up that clears the desk"],
        "Units of size: kilobytes, megabytes, gigabytes (gently; Foundation Mathematics does powers properly later)": ["a byte as one letter; a page as a few kilobytes; a photo as a few megabytes; a drive as hundreds of gigabytes", "the letter counts, not the arithmetic"],
        "What 'saving' actually does": ["the move from desk (temporary) to cabinet (permanent)", "why unsaved work dies when power dies", "the autosave habit"],
        "The settings you actually need": ["display brightness and text size", "wifi and sound", "default apps (which program opens which file)", "where to find settings on both systems", "what not to change without reading"],
        "Installing and removing software safely": ["where downloads land and why that matters", "reading what an installer asks (location, shortcuts, extras)", "the untick-the-extras habit", "uninstalling through the system, not by deleting a folder", "permissions prompts and why the system asks"]
      },
      "terminology": [
        ["RAM", "the computer's working memory — the desk — cleared when power is off"],
        ["gigabyte (GB)", "a unit of size; a drive is measured in hundreds of these"],
        ["default app", "the program the system opens automatically for a file type"],
        ["install", "to copy a program onto the computer so the system knows about it"],
        ["uninstall", "to remove a program cleanly, through the system's own tool"],
        ["permissions", "the questions the system asks before a program may do something important"]
      ],
      "specialAttention": ["Memory versus storage, second pass. Learners meet the words again with numbers attached; the lesson should explicitly say 'you met the desk and cabinet in Chapter 1 — now we count them'.", "Installers asking questions is normal; installers with pre-ticked extras (toolbars, extra 'security' programs) are the everyday trap. Teach reading before clicking.", "Deleting a program's folder is not uninstalling. This wrong method leaves the system messy and is extremely common among self-taught users."],
      "everydayExamples": ["Packing a suitcase: what you keep on the desk (RAM) versus what goes in the case (storage).", "Moving into a flat: the installer's questions are the landlord's forms — read them, do not sign blindly.", "A car dashboard: settings are the mirrors and seat position — set once, then forgotten until someone else drives."],
      "workedExamples": ["Read a real storage summary ('256 GB drive, 31 GB free') and say what it means in everyday terms.", "Walk through one real installation of a small free application, reading every screen aloud and unticking one extra.", "Uninstall that same application through the system tool, then confirm the start menu no longer shows it."],
      "practicalActivities": ["Clean-install and then remove one small application, recording every step in the troubleshooting journal (journal starts here, continues to Chapter 8).", "Change one setting deliberately (text size), notice the effect, and change it back."],
      "exercises": {
        "guided": ["A computer is slow with twelve programs open but fast after a restart. Explain why, using desk and cabinet. (Hint: what does restarting do to the desk?)"],
        "independent": ["Your drive says '5 GB free'. List three safe ways to create space and one thing you must never delete.", "An installer offers a 'free toolbar' pre-ticked. What do you do, and why, in two sentences?"]
      },
      "revision": ["From Chapter 1: the four-stage model and the desk/cabinet metaphor — this chapter numbers them.", "From Chapter 2: the folder tree — installs put files into trees, and uninstalls must use the system tool.", "Self-check: the learner can explain slow-when-busy, and can install and remove one program unaided."]
    },
    {
      "no": 4,
      "module": 2,
      "title": "The internet in plain words",
      "purpose": "To build the one honest mental model of the internet — computers passing letters until a letter finds its way — and on top of it, the browser skills and the judgement to decide which websites deserve trust.",
      "topics": ["What the internet is: cables, computers and an agreed language", "What happens when a website opens", "The browser: your window, not the internet", "Web addresses (URLs), read part by part", "Search engines and search results", "Judging what a website tells you"],
      "subtopics": {
        "What the internet is: cables, computers and an agreed language": ["many separate computers, connected", "information cut into letters (packets) that find their way", "no single owner of the whole thing"],
        "What happens when a website opens": ["your computer (the customer) asks a server (the shop) for a page", "the letter travels, the page comes back in pieces and is assembled", "why a page sometimes half-loads"],
        "The browser: your window, not the internet": ["the program that shows pages (a window, not the world)", "tabs, history, bookmarks", "the address bar versus the search box — the most confused pair on the screen"],
        "Web addresses (URLs), read part by part": ["https:// as the envelope type; the padlock means a private line, not an honest shop", "the domain name as the shop's name; the path as the aisle inside", "spotting lookalike domains (paypa1, extra hyphens)"],
        "Search engines and search results": ["how results get ordered; what 'sponsored' means", "choosing better search words", "opening a result in a new tab deliberately"],
        "Judging what a website tells you": ["who wrote this, and why", "date, source, spelling, wild claims, urgency", "checking a second source before believing a big claim"]
      },
      "terminology": [
        ["internet", "the worldwide network of connected computers"],
        ["browser", "a program that requests and displays web pages"],
        ["website", "a set of pages kept on a computer (a server) reachable through the internet"],
        ["server", "a computer whose job is to hand out pages when asked"],
        ["URL", "a web address: the full location of one page"],
        ["domain name", "the website's name inside the URL, such as example.com"],
        ["search engine", "a service that finds pages matching words you type"],
        ["HTTPS (padlock)", "a private line between you and the site — privacy, not honesty"],
        ["tab", "one page held open inside the browser window"]
      ],
      "specialAttention": ["Three different things get merged in beginners' minds: the browser, the search engine, and the internet itself. The lesson must separate them three times, with the window/shop/city picture.", "The padlock trap: learners who are told 'look for the padlock' conclude that a padlock means safe. It means encrypted — scammers encrypt too. Say this explicitly.", "The address bar versus search box: typing a full URL into a search box works often enough that learners never notice the difference — until a lookalike domain appears in results."],
      "everydayExamples": ["Posting a letter that is re-addressed at each sorting office: that is a packet finding its way.", "A shop counter: you (the customer's browser) ask; the assistant (the server) hands over goods (the page).", "Choosing a market stall: a clean uniform (professional design) does not prove honest scales — hence the checklist."],
      "workedExamples": ["Read https://www.example.com/school-a/lessons aloud into its parts and say what each part is for.", "Type one website's address directly into the address bar, then find the same site via a search engine, and describe the difference in what you did.", "Compare the same news story on two different websites and list three reasons one source is more trustworthy."],
      "practicalActivities": ["Bookmark three websites the learner will actually use for this course, in a folder called FDE.", "The two-source check: pick one surprising claim from any website, check it against a second source, and write three sentences on which source won and why."],
      "exercises": {
        "guided": ["A page shows a padlock but asks for your password urgently 'or the account closes today'. What are the two separate questions to ask? (Hint: what does the padlock actually promise, and what does urgency usually mean?)"],
        "independent": ["Write out the parts of this address and what each does: https://www.academy-example.org/library/beginners/lesson-1", "Give three signs that a website deserves suspicion, each in your own words."]
      },
      "revision": ["From Chapter 3: downloads land in the downloads folder — the browser is where most downloads come from.", "From Chapter 1: software as programs — a browser is just another program; there are several, and they matter equally.", "Self-check: the learner can explain browser vs search engine vs internet, and read a URL part by part."]
    },
    {
      "no": 5,
      "module": 2,
      "title": "Your files, everywhere",
      "purpose": "To make cloud storage and online collaboration ordinary and safe: the same file on every machine, shared with exactly the right permission, with mistakes recoverable. This is the learner's first meeting with the ideas School D (Networks and Cloud) later deepens.",
      "topics": ["Cloud storage: what it is, honestly", "Sync: how the same file appears on every machine", "The cloud is someone else's computer", "Sharing: view, comment and edit permissions", "Collaboration: comments, suggestions and version history"],
      "subtopics": {
        "Cloud storage: what it is, honestly": ["a server (Chapter 4's shop computer) that keeps your files", "uploading and downloading", "what free tiers give and take"],
        "Sync: how the same file appears on every machine": ["the background copying that keeps copies identical", "what happens offline", "why deleting on one machine deletes everywhere (usually)"],
        "The cloud is someone else's computer": ["the honest sentence, calmly stated", "what this means for privacy and for backups", "why the 3-2-1 rule of Chapter 7 does not retire just because the cloud exists"],
        "Sharing: view, comment and edit permissions": ["view = can read; comment = can talk; edit = can change", "share links and who can open them", "un-sharing, and why 'anyone with the link' is a big door"],
        "Collaboration: comments, suggestions and version history": ["comments anchored to a sentence", "suggesting rather than overwriting", "version history: the time machine for documents", "two people in one document at once"]
      },
      "terminology": [
        ["cloud storage", "keeping files on a company's servers so you can reach them from any machine"],
        ["sync", "automatic copying that keeps a file identical on all your machines"],
        ["upload / download", "copying a file to / from the cloud"],
        ["share link", "a web address that lets others open a file you chose"],
        ["permission (view / comment / edit)", "what another person is allowed to do with your file"],
        ["version history", "the saved list of a document's earlier states"]
      ],
      "specialAttention": ["Sync deletes as well as saves: deleting on one device removes the file on all devices. This surprises learners and destroys work; it must be named before it is experienced.", "'Anyone with the link' is a door with no lock. The permission levels must be practised with a real share, not just listed.", "The cloud is someone else's computer — teach it as an honest fact to act on (keep a local copy; Chapter 7's rule), not as a scare story."],
      "everydayExamples": ["A bank vault: your money is kept in the bank's building, but it is still yours; you prove who you are to use it.", "A shared notebook in a flat: everyone may write (edit), some may add sticky notes (comment), the landlord may only read (view).", "The time machine idea: version history is being able to walk back to yesterday's version of the notebook."],
      "workedExamples": ["Upload one file to a cloud account, open it on a second device (or browser), edit it, and watch the change appear on the first.", "Share one document three ways (view, comment, edit) and, from the other side, do exactly what each permission allows and nothing more.", "Break a document deliberately (delete a paragraph), then restore it from version history."],
      "practicalActivities": ["The two-machine walk: a full upload-edit-sync-verify loop on the learner's own account, written up in six steps in the journal.", "Group task: three learners comment on one shared document without editing each other's text; compare with the document's version history afterwards."],
      "exercises": {
        "guided": ["You delete a file on your laptop and it vanishes from your phone too. Explain why, in two sentences, using the word sync. (Hint: what does sync keep identical?)"],
        "independent": ["You must share a draft with a colleague for feedback, but they must not change your words. Which permission, and why?", "Name two things version history can save you from, and one thing it cannot."]
      },
      "revision": ["From Chapter 2: folders and trees — the cloud mirrors a folder tree; the same navigation skills apply.", "From Chapter 4: the server as the shop computer — the cloud is many servers doing this for your files.", "Self-check: the learner can share with the right permission and recover a previous version unaided."]
    },
    {
      "no": 6,
      "module": 3,
      "title": "Spreadsheets and documents",
      "purpose": "To give the learner two skills in one chapter: a first table that adds up its own numbers (the first taste of instructing a machine), and the file formats that carry work between people without surprises. This chapter directly feeds the Level-1 Market-Stall Budget project.",
      "topics": ["What a spreadsheet is: rows, columns, cells", "Entering data and writing a first formula (SUM)", "What a formula is: an instruction that recalculates", "File formats: CSV, PDF, DOCX and XLSX — what each is for", "Choosing the right format for the job"],
      "subtopics": {
        "What a spreadsheet is: rows, columns, cells": ["the grid; the cell address (B3) as a name", "why tables beat prose for numbers", "headers as promises about the column below"],
        "Entering data and writing a first formula (SUM)": ["typing numbers and text", "=SUM(B2:B7) read aloud as 'add B2 to B7'", "changing a number and watching the total move", "one more formula: multiplying price by quantity"],
        "What a formula is: an instruction that recalculates": ["a stored instruction, recalculated whenever inputs change", "the connection to Chapter 1's 'literal clerk': the formula does what it says", "the first meeting with 'the machine does the work'"],
        "File formats: CSV, PDF, DOCX and XLSX — what each is for": ["CSV: plain rows of text, universal but plain (formatting and formulas lost)", "PDF: a print-out that looks the same everywhere, but hard to change", "DOCX: a word-processor document, editable, with formatting", "XLSX: the spreadsheet's own format, formulas included", "what is lost when converting (formulas, formatting) and what survives (numbers, words)"],
        "Choosing the right format for the job": ["archive or official: PDF; further editing: DOCX; data exchange between programs: CSV; live calculations: XLSX", "why 'send me the Excel' and 'send me the PDF' are different requests"]
      },
      "terminology": [
        ["spreadsheet", "a program of rows and columns for tables and calculations"],
        ["cell", "one box in the grid, named like B3"],
        ["formula", "an instruction in a cell that calculates, starting with ="],
        ["SUM", "the function that adds a range of cells"],
        ["range", "a block of cells, written B2:B7"],
        ["CSV", "a plain-text format for table data; universal, but plain"],
        ["PDF", "a fixed-layout document format; looks the same everywhere"],
        ["DOCX", "an editable word-processor document format"],
        ["XLSX", "the spreadsheet format that keeps formulas and formatting"]
      ],
      "specialAttention": ["A formula is an instruction, not a value: the moment of understanding is when a changed input moves the total. The lesson must engineer that moment.", "CSV loses formulas: learners who export to CSV and reopen see plain numbers where the formula was, and think the file broke. Show it happening, then explain it.", "PDF is a destination, not a workspace: the habit of sending PDFs for anything that needs editing causes real friction in teams."],
      "everydayExamples": ["A market stall's daily takings: rows of items, a column of prices, a total that updates when a price changes.", "Clothing as formats: CSV is plain underwear (functional, universal), PDF is a photograph of an outfit (looks right, cannot be worn), DOCX/XLSX are the outfits themselves (editable).", "A recipe on paper (PDF) versus the cook's own notebook (DOCX): same words, different futures."],
      "workedExamples": ["Build a six-row budget table (item, price, quantity, line total) with =SUM at the bottom; change one price and watch two numbers move.", "Export that table as CSV, reopen it, and list what survived and what vanished.", "Save a one-page document as both DOCX and PDF; open both and describe the difference in editability."],
      "practicalActivities": ["The mini market budget: build the stall table from memory, add a second sheet tab named 'Week 2', and copy the table into it.", "Format round-trip: one piece of work saved as XLSX, CSV, and PDF, with a three-line journal note on what each is now good for."],
      "exercises": {
        "guided": ["Cell B2 holds 4 and C2 holds =B2*2. You change B2 to 10. What does C2 show, and why? (Hint: what does a formula do when its input changes?)"],
        "independent": ["Your team must each add one row to a shared table over the week. Which format, and why not the other two?", "A customer asks for a copy of the budget that 'looks right and cannot be changed by accident'. Which format, in one sentence of reasoning?"]
      },
      "revision": ["From Chapter 1: the literal clerk — the formula is you instructing the clerk; if the instruction is wrong, the answer is wrong.", "From Chapter 5: sharing — sharing a spreadsheet uses the same permission levels as sharing a document.", "Self-check: the learner can build the table, explain the formula, and pick formats with reasons."]
    },
    {
      "no": 7,
      "module": 4,
      "title": "Security and privacy",
      "purpose": "To replace fear and folklore with a calm, professional checklist: strong passphrases, a password manager, two-step login with printed recovery codes, and the 3-2-1 backup rule — each one practised on a real account, not recited.",
      "topics": ["Threats in plain words: phishing, scams, malware", "Passwords: strength, reuse, and passphrases", "Password managers", "Two-step login (two-factor authentication) and recovery codes", "Backups and the 3-2-1 rule", "Privacy: what you share, and with whom"],
      "subtopics": {
        "Threats in plain words: phishing, scams, malware": ["phishing: a forged letter asking for keys", "urgency and fear as the scammer's tools", "malware: unwanted programs that arrive by trickery", "the warning-sign checklist (unknown sender, urgency, odd address, asking for secrets, too good to be true)"],
        "Passwords: strength, reuse, and passphrases": ["length beats cleverness: 'correct horse battery staple' thinking", "why reuse is the real danger (one leak opens every door)", "passphrases: four random ordinary words"],
        "Password managers": ["one strong master passphrase guarding unique passwords", "the vault metaphor", "what to do when the manager offers to save a password"],
        "Two-step login (two-factor authentication) and recovery codes": ["something you know plus something you have", "codes by app or message", "recovery codes: printed on paper, stored somewhere safe", "the day you lose your phone"],
        "Backups and the 3-2-1 rule": ["3 total copies, 2 different media, 1 off-site", "what counts as different media and as off-site (the cloud counts as one, not all three)", "a backup is not a backup until a restore has been tested"],
        "Privacy: what you share, and with whom": ["what your data trail looks like", "permission prompts on phones and browsers", "deciding what to share, deliberately"]
      },
      "terminology": [
        ["phishing", "a forged message that tries to trick you into giving access or secrets"],
        ["malware", "software that harms or spies, usually installed by trickery"],
        ["passphrase", "a long password made of several random words; strong and memorable"],
        ["password manager", "a program that stores unique passwords behind one master passphrase"],
        ["two-step login (2FA)", "proving identity with a code or app as well as a password"],
        ["recovery codes", "one-time codes that unlock an account when the second step is lost"],
        ["backup", "a spare copy of files kept so loss is recoverable"],
        ["3-2-1 rule", "3 copies, 2 different media, 1 off-site"],
        ["restore", "bringing files back from a backup; the test that makes a backup real"]
      ],
      "specialAttention": ["Urgency is the scammer's main tool, and it works on calm people too. The checklist's first question is always 'what happens if I take ten minutes?' — real institutions survive ten minutes; invented emergencies do not.", "Two-step login creates a new way to be locked out: the lost phone. Recovery codes printed on paper, stored somewhere findable, are the difference between a bad evening and a lost account. Practise the recovery step, not just the enabling step.", "A backup is not a backup until a restore has been tested. Learners will believe this in theory and skip it in practice; the module assessment therefore requires a witnessed restore, not a description of one."],
      "everydayExamples": ["A forged letter from your bank on real-looking paper: phishing is exactly this, at speed and scale.", "House keys: reusing one password is one key for house, office and car — lose it and everything opens.", "Two-step login is house key plus the neighbour's phone call: both needed to get in.", "3-2-1 in the home: original on the laptop, copy on a USB stick at home, copy in the cloud."],
      "workedExamples": ["Score three passwords (q7x!2, Liverpool2026, blue-harbour-lantern-quartz) and explain the ranking with the length-and-unpredictability reasoning.", "Read one real phishing message and mark every warning sign against the chapter checklist.", "Apply 3-2-1 to a real folder: make copy two on a USB stick and copy three in the cloud; then test-restore one file from each."],
      "practicalActivities": ["Set up a password manager and two-step login for one real account, printing and storing the recovery codes (the printed recovery plan of the master curriculum's activity list).", "The restore drill: delete a copied file, recover it from backup, and time the operation for the journal."],
      "exercises": {
        "guided": ["A message from 'your bank' says your account closes in 2 hours unless you confirm your password at the link. Walk the checklist. (Hint: urgency, the real question of who sends banks passwords, and what the link address would show if you read it.)"],
        "independent": ["Explain the 3-2-1 rule to a family member in three sentences, with the family photo collection as the example.", "Why is 'P@ssw0rd2026!' weaker than it looks, and why is 'copper-kettle-mountain-riddle' stronger? Two sentences."]
      },
      "revision": ["From Chapter 4: the padlock means a private line, not an honest shop — phishing arrives on private lines too.", "From Chapter 5: the cloud is one place, so cloud alone cannot be all three of the 3-2-1 copies.", "Self-check: the learner can run the checklist on any message and test-restore a file unaided."]
    },
    {
      "no": 8,
      "module": 4,
      "title": "First steps in the terminal",
      "purpose": "To open the plain black window, type five gentle commands, and leave the fear behind — ending with the troubleshooting journal, the professional habit of writing every problem down, which turns every future error into a reusable note.",
      "topics": ["What the terminal is: talking by typing instead of clicking", "Opening a terminal on Windows and macOS", "Five commands: list (dir/ls), change folder (cd), make folder (mkdir), copy (copy/cp), get help", "Reading the screen: what a command's answer looks like", "Error messages as information, not judgement", "The troubleshooting journal: writing problems down like a professional"],
      "subtopics": {
        "What the terminal is: talking by typing instead of clicking": ["the same computer, addressed by typed words", "command as a short verb phrase: 'list this folder'", "why engineers use it: exact, repeatable, scriptable", "the prompt as the machine's raised eyebrow, waiting"],
        "Opening a terminal on Windows and macOS": ["Windows: Start menu, type 'terminal'; macOS: Applications → Utilities → Terminal", "the window is a program, not a different computer"],
        "Five commands: list (dir/ls), change folder (cd), make folder (mkdir), copy (copy/cp), get help": ["dir (Windows) / ls (macOS): show the folder's contents", "cd Documents: walk into a folder; cd .. : walk up", "mkdir FDE-Practice: make a folder in the current one", "copy a.txt b.txt (Windows) / cp a.txt b.txt (macOS)", "help (Windows) / man ls (macOS): the built-in manual"],
        "Reading the screen: what a command's answer looks like": ["the answer lists names, sizes, dates", "case matters: Documents is not documents", "spaces in names need quotes — met gently, not mastered"],
        "Error messages as information, not judgement": ["'file not found' as the machine answering precisely", "reading before reacting; copying the exact words into the journal", "the Chapter 1 promise harvested: the machine is literal — you typed what you did not mean"],
        "The troubleshooting journal: writing problems down like a professional": ["date, what I did, what happened, what fixed it", "why the journal is an asset: the fix you wrote down is the fix you own", "the habit that marks a professional, started in Chapter 3 and completed here"]
      },
      "terminology": [
        ["terminal", "a window where you type commands to the computer instead of clicking"],
        ["command", "a typed instruction, usually a short verb with details"],
        ["prompt", "the symbol showing the terminal is ready for your command"],
        ["directory", "another word for folder, used in the terminal"],
        ["argument", "the detail after a command, such as the folder name in cd Documents"],
        ["error message", "the terminal telling you precisely what it could not do"],
        ["troubleshooting journal", "a dated log of problems, symptoms and fixes, kept by professionals"]
      ],
      "specialAttention": ["The terminal punishes typos instantly and visibly. This is a feature, not a bug — but it must be framed as such before the first red error, or the old fear returns.", "Case sensitivity (Documents ≠ documents) and the current folder concept ('where am I now?') are the two stumbles; both are resolved by the same habit: list before you act.", "The five commands are deliberately enough to navigate everything from Chapter 2 by keyboard; nothing more is needed, and nothing more should be attempted in a first course."],
      "everydayExamples": ["Texting instead of calling: the terminal is texting the computer; typing is precise, speaking is ambient.", "A polite but extremely literal shop assistant: 'list the shelf', 'go to aisle three', 'make a new aisle' — done exactly as asked.", "A ship's log: the journal is the captain's record of every storm and the fix that worked."],
      "workedExamples": ["Open a terminal, run ls (or dir) in the home folder, and read the answer aloud, naming three things the listing tells you.", "cd into Documents, mkdir a folder called FDE-Practice, copy one file into it, list the folder to prove the copy happened, then cd back up.", "Type a command wrong on purpose (dc instead of cd), read the error message aloud, and record it as the journal's first entry."],
      "practicalActivities": ["The terminal treasure hunt: navigate a prepared folder maze using only the five commands, finding and copying a hidden marker file (the master curriculum's activity).", "Start the troubleshooting journal properly: three real entries from anything that went wrong this week, in the four-field format."],
      "exercises": {
        "guided": ["You type cd documents and see 'no such file or directory', but you know the folder exists. What are the two most likely reasons? (Hint: the chapter's two stumbles — where you are now, and the capital letter.)"],
        "independent": ["Write the exact command sequence to: go to Documents, make a folder called Practice, copy notes.txt into it, and prove it worked. (State your operating system.)", "Why do engineers keep a troubleshooting journal? Three sentences, one example each."]
      },
      "revision": ["From Chapter 2: the folder tree, now walked by typed commands instead of clicks — every command maps to something already learned.", "From Chapter 1: 'literal' — the terminal is the literal clerk with the mask off; every error message is the clerk answering precisely.", "Self-check: the learner completes the treasure hunt unaided and can explain each of the five commands in one sentence."]
    }
  ],
  "assessment": {
    "guidedPractice": "Every lesson's exercise block opens with a guided exercise: the same shape as the worked example, with a hint that points at the exact subtopic to re-read, and a full solution that shows every step. Learners are told to attempt before reading the solution — the attempt, not the answer, is the learning.",
    "independentExercises": "Each lesson then offers one or two independent exercises: new situations, no hint beyond a nudge in brackets, full solutions at the chapter end (house style: every exercise carries a hint and a full solution). Independent exercises are the gate to the knowledge check.",
    "chapterAssessments": "Each of the eight chapters ends with a self-check (can I do the chapter's three key things without notes?) and a 5-question chapter quiz. Chapter quizzes are practice: answers are shown with explanations, and there is no pass mark — the point is to find the holes before they are graded.",
    "moduleAssessments": "Each of the four modules ends with a module assessment (about 45 minutes): a 10-question knowledge check plus one hands-on task (e.g. Module 1: build and navigate a folder tree to a written specification). Pass mark 75%, retakable after revision — the topic-test convention of the platform.",
    "practicalTasks": ["Task 1 (Module 1): Build the personal FDE Academy folder tree to specification, place five named files, and write out the full path of each.", "Task 2 (Module 2): The two-source check — verify one surprising claim against a second source, and write three sentences on which source won and why.", "Task 3 (Module 3): The mini market budget — a six-row table with a working SUM, exported once as CSV and once as PDF, with a journal note on what each export is good for.", "Task 4 (Module 4a): The security setup — password manager configured, two-step login enabled on one real account, recovery codes printed and stored, one 3-2-1 backup made and one restore tested.", "Task 5 (Module 4b): The terminal treasure hunt — navigate the prepared folder maze using only the five commands, find and copy the marker file, and record the route."],
    "finalAssessment": "The final course assessment (about 90 minutes) has two halves: a 25-question knowledge test covering all eight chapters (every question explains its answer afterwards; pass mark 75%) and a 30-minute practical: starting from a deliberately messy provided folder (bad names, everything in downloads, one hidden extension), the learner reorganises it, shares one document with the correct permission, enables a backup, and types the five commands to prove the result. The practical is marked against the course outcomes, not against speed.",
    "finalProject": "The Organised Machine (final project, about 7 hours): the learner sets up their own computer as a working environment for the whole academy — the personal folder tree from Task 1, now with real files; a written naming convention; the password manager and two-step login on their real accounts; a tested 3-2-1 backup of their work; and a one-page 'my machine' document describing their operating system, storage, and the five terminal commands, written for their own future reference. The project is the course's outcomes made visible, and is assessed against a five-point rubric (organisation, naming, security, backup, communication), each dimension scored 0–4 as the platform's project rubrics do.",
    "rubricNote": "Marking follows the platform's existing convention: 0–4 per dimension, pass at 16 of 20, with written feedback against the course outcomes."
  },
  "prerequisiteChecking": {
    "philosophy": "Two rules govern difficulty placement. First, no new concept arrives until the concept it stands on has been used at least once in an exercise. Second, whenever a topic quietly leans on an idea from an earlier course, the syllabus says so explicitly — the Round-12 audit's finding was exactly this kind of silent assumption, and this course refuses to make new ones.",
    "gates": [
      {
        "before": "Chapter 2 (files and folders)",
        "requires": "The four-stage model and the hardware/software split (Chapter 1)",
        "check": "Chapter 1 quiz: the learner traces a keypress through the four stages and classifies six items correctly. Files cannot be understood as 'things in the cabinet' until the cabinet exists."
      },
      {
        "before": "Chapter 3 (memory, storage, settings)",
        "requires": "Folder navigation fluency (Chapter 2)",
        "check": "The learner finds three named files in under a minute each. Installing software lands files in trees; fumbling trees while reading installer prompts overloads the beginner."
      },
      {
        "before": "Chapter 4 (the internet)",
        "requires": "Programs as software and downloads as files (Chapters 1–3)",
        "check": "The learner explains what a browser is (a program) and where its downloads go (the downloads folder). The internet chapter builds servers on the shop-counter picture of programs serving requests."
      },
      {
        "before": "Chapter 5 (cloud)",
        "requires": "The passing-letters internet model and file/folder fluency (Chapters 2, 4)",
        "check": "The learner explains, in two sentences, what happens when a website opens. Cloud storage is 'that server, holding your files' — it cannot be understood before the server exists."
      },
      {
        "before": "Chapter 6 (spreadsheets)",
        "requires": "File formats and extensions (Chapter 2) and everyday adding",
        "check": "The learner renames a file without breaking its extension. The format half of Chapter 6 is extensions grown up; the formula half needs only arithmetic Foundation Mathematics teaches in parallel — and the course uses SUM only."
      },
      {
        "before": "Chapter 7 (security)",
        "requires": "URL reading and the padlock distinction (Chapter 4), and cloud as a medium (Chapter 5)",
        "check": "The learner reads a URL part by part and states what the padlock does and does not mean. Phishing analysis is URL reading under pressure; 3-2-1 needs 'cloud = one medium', not three."
      },
      {
        "before": "Chapter 8 (terminal)",
        "requires": "The full folder tree model (Chapter 2) and the literal-clerk frame (Chapter 1)",
        "check": "The learner writes the full path of a file and explains each part. Every terminal command is tree-walking by typing; and errors are survivable only if 'the machine is literal' is already believed."
      },
      {
        "before": "Final project",
        "requires": "All five practical tasks",
        "check": "Tasks 1–5 recorded in the platform. The project is the tasks assembled into one owned environment; each is a component of it."
      }
    ],
    "revisionFromEarlier": ["Start Here (orientation): the study-habit lessons (spaced practice, finishing exercises before solutions) are assumed and gently reinforced in every chapter's revision guidance — no new study-skills content is duplicated here.", "Foundation Mathematics (parallel course): Chapter 6's formula work assumes only everyday adding and multiplying. Where a learner meets SUM before fm has covered multiplication of decimals, the lesson keeps all prices whole — a deliberate coordination, noted for the authoring phase.", "Nothing from any later school is assumed. Chapters 4, 5 and 7 meet ideas that Schools D and G deepen (networks, cloud, professional security); each meeting is designed to be complete in itself, with an honest 'this returns later' signpost rather than a dangling reference."]
  },
  "quality": {
    "noSkippedFoundations": "Chapter 1 teaches what a computer is before Chapter 2 touches files; files before installing; the internet before the cloud; URLs before phishing; trees before the terminal. Every abstraction (file, server, sync, backup) is introduced through its everyday model first, and the worked examples always precede the independent exercises that reuse them.",
    "noUnexplainedSymbols": "The terminal commands (ls, cd, mkdir, cp) are the only formal notation in the course, and each is introduced as a short verb phrase, spoken aloud, before it is typed. The formula =SUM(B2:B7) is read as a sentence ('add B2 to B7') and written only after the words. No symbol appears in any exercise that its lesson did not speak aloud first.",
    "noDuplicateChapters": "Each of the eight chapters owns exactly one territory: machine model; files and trees; memory/settings/software management; internet and judgement; cloud and collaboration; tables and formats; security and backups; terminal and journal. Where territories touch (e.g. extensions in Ch. 2 returning in Ch. 6's formats), the later chapter revisits with new depth and explicitly names the earlier one, rather than re-teaching.",
    "noVagueHeadings": "Every chapter title names its content ('Files, folders and drives', not 'Computer basics'); every lesson title is a specific, testable claim about what the learner will be able to do. The vague-heading failure mode is checked at review time by asking of each heading: could two reasonable people disagree about what belongs under it? For none of the eight could they.",
    "supportsTextbook": "Each chapter's eleven fields (purpose, topics, subtopics, terminology, special attention, everyday examples, worked examples, practical activities, exercises, revision) map one-to-one onto a textbook chapter's structure; terminology entries seed the glossary; worked and exercise items seed the exercise sets with hint-and-solution already specified. The syllabus is the textbook's contract, and every field is written so an author can open it and write."
  }
};
