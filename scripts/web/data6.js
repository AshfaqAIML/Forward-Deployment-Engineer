/* ============ FDE Academy — data part 6: master syllabus registry I (Schools A–B) ============
   Every course in COURSES has a full syllabus here: target learner, outcomes,
   estimated effort, tools, assessment strategy, projects, machine-checkable
   prerequisite codes and the complete module → chapter → lesson breakdown.
   LIVE courses mirror their actually-published content exactly (lesson
   titles and minutes are the real ones). PLANNED courses carry the authored
   breakdown that the next authoring rounds will fill — never counted as
   complete. */
"use strict";

/* SYLLABI, syllabus() and L() are declared in data1.js (load order matters) */

/* ================= SCHOOL A — Mathematics and Digital Foundations ================= */

syllabus({
  id: "start", status: "live", hours: 1, audience: "Absolute beginners on day one — no assumptions at all.",
  outcomes: ["Say what an FDE does and does not do", "Run a study routine you can keep", "Navigate the platform unaided"],
  tools: ["This website", "A notebook (paper or digital)"],
  assessment: "Three knowledge checks (one per lesson).",
  projects: [], prereqCodes: [],
  modules: [{ title: "Getting ready", chapters: [{ title: "Orientation", lessons: [
    L("What is a Forward Deployed Engineer?", 10), L("How to study here (and actually finish)", 12), L("A tour of the platform", 10)] }] }],
});

syllabus({
  id: "lit1", status: "planned", hours: 25, audience: "Learners who use a computer for browsing and messages but do not feel in control of it.",
  outcomes: ["Organise files and folders so nothing is lost", "Use settings, cloud storage and spreadsheets calmly", "Protect accounts with strong passwords and two-step login", "Fix small everyday problems and know when to ask for help"],
  tools: ["Windows or macOS computer", "A browser", "A free cloud storage account", "A spreadsheet app (Excel, Google Sheets or LibreOffice)"],
  assessment: "Practical checklist tasks (folder tree, backup habit, password manager) plus a final knowledge check per module.",
  projects: ["P1.0 Personal learning setup (folder structure + backup habit)"], prereqCodes: [],
  modules: [
    { title: "The machine in front of you", chapters: [
      { title: "1. Files, folders and drives", lessons: [L("What a file really is", 20), L("Folder trees that stay findable", 25), L("Naming things so future-you understands", 15)] },
      { title: "2. Memory, storage and settings", lessons: [L("Memory vs storage in plain words", 20), L("The settings you actually need", 20), L("Installing and removing software safely", 25)] } ] },
    { title: "Working confidently", chapters: [
      { title: "3. Spreadsheets and documents", lessons: [L("A first table with a formula", 25), L("Formats: CSV, PDF, DOCX and what they are for", 20)] },
      { title: "4. Staying safe and recoverable", lessons: [L("Passwords, managers and two-step login", 25), L("Backups: the 3-2-1 habit", 20), L("A troubleshooting journal of your own", 15)] } ] },
  ],
});

syllabus({
  id: "fm", status: "live", hours: 3, audience: "Anyone whose school maths needs rebuilding — taught through shop and budget stories.",
  outcomes: ["Compute with whole numbers, fractions and percentages confidently", "Model cost, revenue and break-even", "Read and build simple tables and charts"],
  tools: ["Paper and calculator", "The platform's maths widgets"],
  assessment: "Six knowledge checks + Topic test (70% to pass).",
  projects: ["P1.1 The Market-Stall Budget"], prereqCodes: [],
  modules: [
    { title: "Numbers and operations", chapters: [{ title: "1. Numbers and operations", lessons: [
      L("The four operations, in real shops", 25), L("Fractions you can see", 25), L("Decimals and money", 25)] }] },
    { title: "Ratios, percentages and money", chapters: [{ title: "2. Ratios and proportions", lessons: [
      L("Ratios and best buys", 25), L("Percentages that mean something", 30), L("Break-even: the first business model", 30)] }] },
  ],
});

syllabus({
  id: "dlit1", status: "planned", hours: 15, audience: "Learners comfortable with Foundation Mathematics who want to read business numbers critically.",
  outcomes: ["Interpret averages, spreads and trends correctly", "Spot misleading charts and headline statistics", "Ask the questions that verify a number"],
  tools: ["A spreadsheet app", "Real published charts (news, reports)"],
  assessment: "Knowledge checks per chapter; a critique task on a real published chart.",
  projects: [], prereqCodes: ["fm"],
  modules: [
    { title: "Reading numbers", chapters: [
      { title: "3. Averages and spread", lessons: [L("Mean, median and the skew that chooses between them", 25), L("Spread: how different the numbers really are", 20)] },
      { title: "4. Trends and comparisons", lessons: [L("Percentage change and the base it hides", 25), L("Index numbers and 'up 12% since when?'", 20)] } ] },
    { title: "Reading pictures", chapters: [
      { title: "5. Charts that answer questions", lessons: [L("The right chart for the question", 25), L("Axes, baselines and truncated bars", 20)] },
      { title: "6. Lying with statistics (defence)", lessons: [L("Correlation is not causation", 25), L("Sampling: who is missing from the number?", 20)] } ] },
  ],
});

syllabus({
  id: "spr1", status: "planned", hours: 18, audience: "Learners who will deliver their first analyses as spreadsheets before any code.",
  outcomes: ["Build structured, formula-driven spreadsheet models", "Design sheets another person can audit", "Add checks that catch broken inputs"],
  tools: ["Excel, Google Sheets or LibreOffice Calc"],
  assessment: "Knowledge checks; a graded model build with an audit trail.",
  projects: [], prereqCodes: ["fm"],
  modules: [
    { title: "Structured sheets", chapters: [
      { title: "7. Tables and references", lessons: [L("One fact in one place: input blocks", 25), L("Lookups that do not quietly break", 25)] },
      { title: "8. Formulas that scale", lessons: [L("Absolute and relative references", 20), L("Named ranges and self-documenting models", 20)] } ] },
    { title: "Trustworthy sheets", chapters: [
      { title: "9. Checks and errors", lessons: [L("Cross-checks and control totals", 25), L("Conditional formats that flag trouble", 20)] },
      { title: "10. Sharing", lessons: [L("Protecting cells and sheets", 20), L("Printing and PDF exports that fit", 15)] } ] },
  ],
});

syllabus({
  id: "algebra", status: "live", hours: 2, audience: "Learners who finished Foundation Mathematics and need letters-that-stand-for-numbers.",
  outcomes: ["Build and simplify expressions from word problems", "Solve linear equations and check solutions", "Read straight-line and quadratic graphs"],
  tools: ["Paper and calculator", "The platform's graph widgets"],
  assessment: "Four knowledge checks + Topic test.",
  projects: [], prereqCodes: ["fm"],
  modules: [
    { title: "Expressions and patterns", chapters: [{ title: "3. Expressions", lessons: [
      L("Letters that stand for numbers", 25), L("Expanding and factorising", 25)] }] },
    { title: "Equations and graphs", chapters: [{ title: "4. Equations", lessons: [
      L("Solving linear equations", 30), L("Straight-line graphs and what they mean", 30)] }] },
  ],
});

syllabus({
  id: "ct1", status: "planned", hours: 20, audience: "Beginners about to start programming who need the thinking first.",
  outcomes: ["Decompose a messy problem into solvable pieces", "Write step-by-step instructions a stranger could follow", "Trace and debug a process on paper"],
  tools: ["Paper, sticky notes, flowchart stencils (or a free draw tool)"],
  assessment: "Knowledge checks; a partner-tested instruction set and a flowchart with a decision.",
  projects: [], prereqCodes: [],
  modules: [
    { title: "Decomposition and patterns", chapters: [
      { title: "11. Breaking problems down", lessons: [L("Decomposition: boxes inside boxes", 25), L("Patterns: what repeats, what changes", 25)] },
      { title: "12. Rules as conditions", lessons: [L("Business rules as if-then statements", 25), L("Edge cases: the empty, the huge, the weird", 20)] } ] },
    { title: "Algorithms on paper", chapters: [
      { title: "13. Steps and traces", lessons: [L("Pseudocode a stranger can follow", 25), L("Flowcharts with decisions", 25), L("Dry-running: predicting on paper", 25)] },
      { title: "14. Debugging before code", lessons: [L("Finding the faulty step", 20), L("The coffee-shop ordering process (group task)", 30)] } ] },
  ],
});

syllabus({
  id: "logic", status: "live", hours: 2, audience: "Learners who can handle algebra and want the reasoning layer behind reliable systems.",
  outcomes: ["Write precise and/or/not/if-then statements", "Test claims with truth tables and counterexamples", "Apply direct proof and proof by cases"],
  tools: ["Paper", "Truth-table widgets on the platform"],
  assessment: "Four knowledge checks + Topic test.",
  projects: ["P1.2 Delivery-Route Logic Pack"], prereqCodes: ["algebra"],
  modules: [
    { title: "Statements and truth", chapters: [{ title: "5. Statements", lessons: [
      L("Statements, and, or, not", 25), L("If-then and the converse trap", 25)] }] },
    { title: "Proof techniques", chapters: [{ title: "6. Reasoning", lessons: [
      L("Direct proof and proof by cases", 30), L("Sets, all and some", 30)] }] },
  ],
});

syllabus({
  id: "graphs", status: "live", hours: 2, audience: "Learners finishing the mathematics school who want to model networks.",
  outcomes: ["Model situations as graphs (nodes and edges)", "Find shortest paths and explain assumptions", "Judge reachability and redundancy"],
  tools: ["Paper", "The platform's graph widgets"],
  assessment: "Four knowledge checks + Topic test.",
  projects: [], prereqCodes: ["logic"],
  modules: [
    { title: "Graphs and paths", chapters: [{ title: "7. Graphs", lessons: [
      L("Modelling with nodes and edges", 30), L("Shortest paths, step by step", 30)] }] },
    { title: "Flows and networks", chapters: [{ title: "8. Connectivity", lessons: [
      L("Connected, or not? Reachability without hope", 30), L("Flows and bottlenecks", 30)] }] },
  ],
});

syllabus({
  id: "ps", status: "live", hours: 2, audience: "Every learner — the method course that makes later stages tractable.",
  outcomes: ["Apply understand-plan-solve-check", "Estimate sensibly and state assumptions", "Check plausibility before trusting answers"],
  tools: ["Paper", "The platform's estimation drills"],
  assessment: "Four knowledge checks + Mock exam A (Foundations).",
  projects: [], prereqCodes: ["graphs"],
  modules: [
    { title: "Problem-solving method", chapters: [{ title: "9. The method", lessons: [
      L("Understand, plan, solve, check", 30), L("When the problem is underspecified", 25)] }] },
    { title: "Modelling and estimation", chapters: [{ title: "10. Estimation", lessons: [
      L("Fermi estimates: sized right, quickly", 30), L("Tables and charts that answer questions", 30)] }] },
  ],
});

syllabus({
  id: "stat1", status: "planned", hours: 20, audience: "Learners heading toward data work or ML who need honest statistics.",
  outcomes: ["Summarise data with the right measure", "Reason about samples and uncertainty", "Compare options honestly, including A/B basics"],
  tools: ["A spreadsheet app", "Later: Python (pandas preview)"],
  assessment: "Knowledge checks; an interpretation task on a real dataset summary.",
  projects: [], prereqCodes: ["ps"],
  modules: [
    { title: "Data and variation", chapters: [
      { title: "17. Distributions", lessons: [L("Histograms and the shape of data", 25), L("The normal idea, without the formulae first", 25)] },
      { title: "18. Samples", lessons: [L("Sampling and bias in plain words", 25), L("Confidence without the ceremony", 20)] } ] },
    { title: "Comparing honestly", chapters: [
      { title: "19. Comparison", lessons: [L("A/B tests: what makes them fair", 25), L("Significance as a smoke test, not a verdict", 20)] },
      { title: "20. Practice", lessons: [L("Reading a real results table", 25), L("Writing the honest summary", 20)] } ] },
  ],
});

/* ================= SCHOOL B — Programming and Computer Science ================= */

syllabus({
  id: "prog1", status: "live", hours: 3, audience: "First-time programmers — concepts taught in the browser sandbox before installing anything.",
  outcomes: ["Write and run small JavaScript programs", "Use variables, decisions and loops correctly", "Predict output before running — then verify"],
  tools: ["The platform's sandboxed code lab (JS)"],
  assessment: "Five knowledge checks + Topic test.",
  projects: ["P2.1 The Expense Tracker"], prereqCodes: ["ps"],
  modules: [
    { title: "First programs", chapters: [{ title: "11. First programs", lessons: [
      L("Values, variables and your first program", 30), L("Decisions: if, else and comparison", 30), L("Loops that do the boring work", 30)] }] },
    { title: "Loops and functions", chapters: [{ title: "12. Functions", lessons: [
      L("Functions: naming a computation", 30), L("Testing: prove it works, then say so", 30)] }] },
  ],
});

syllabus({
  id: "py1", status: "planned", hours: 40, audience: "Learners who finished Programming Foundations I (or can already read basic code) and are starting Python.",
  outcomes: ["Write and run Python from an empty file", "Use variables, decisions, loops and functions", "Read error messages and fix the usual bugs"],
  tools: ["Python 3 installed on your machine", "A proper editor (VS Code)", "The terminal"],
  assessment: "Per-chapter exercises with worked solutions; three mini-programs reviewed against checklists.",
  projects: ["P2.1 The Expense Tracker (Python edition)"], prereqCodes: ["prog1"],
  modules: [
    { title: "Python from zero", chapters: [
      { title: "21. First steps", lessons: [L("Install Python and run your first file", 25), L("Variables, numbers and strings", 30), L("Decisions and loops, in Python", 30)] },
      { title: "22. Functions", lessons: [L("Defining and calling functions", 30), L("Reading a traceback without panic", 25)] } ] },
    { title: "Real little programs", chapters: [
      { title: "23. Collections", lessons: [L("Lists: ordered workhorses", 30), L("Dictionaries: labelled data", 30), L("Choosing between them, with reasons", 25)] },
      { title: "24. Mini-projects", lessons: [L("Expense calculator", 35), L("A small text game", 35), L("A file-based report generator (preview)", 35)] } ] },
  ],
});

syllabus({
  id: "py2", status: "planned", hours: 45, audience: "Learners with Python I who want automation: files, data and reusable structure.",
  outcomes: ["Process text and CSV files into summaries", "Choose data structures from evidence", "Structure a multi-file script a teammate could run"],
  tools: ["Python 3 + VS Code", "The csv, pathlib and json modules", "A virtual environment"],
  assessment: "Graded scripts (auto-checked outputs) plus a code-review exchange.",
  projects: ["P2.2 The Sales Report Automator"], prereqCodes: ["py1"],
  modules: [
    { title: "Files and data", chapters: [
      { title: "25. Files", lessons: [L("Reading and writing text files", 30), L("CSV in, tidy tables out", 30), L("JSON: data that travels", 25)] },
      { title: "26. Comprehensions and errors", lessons: [L("Comprehensions: loops that build data", 30), L("Exceptions: failing usefully", 30)] } ] },
    { title: "Automation", chapters: [
      { title: "27. Modules and structure", lessons: [L("Splitting code into modules", 30), L("Virtual environments and packages", 25), L(" argparse: scripts with knobs", 25)] },
      { title: "28. Automation patterns", lessons: [L("Walking folders safely", 30), L("Logging what a script did", 25), L("Scheduling on your own machine (cron/task manager)", 25)] } ] },
  ],
});

syllabus({
  id: "tools1", status: "planned", hours: 25, audience: "Learners about to work the way working engineers work.",
  outcomes: ["Move and inspect files from the terminal", "Commit in small steps with clear messages", "Branch, pull-request and merge on GitHub"],
  tools: ["Terminal (bash or PowerShell)", "VS Code", "Git + a GitHub account"],
  assessment: "A published repository with a real README, sensible history and one merged branch — reviewed against a checklist.",
  projects: [], prereqCodes: ["py1"],
  modules: [
    { title: "The terminal", chapters: [
      { title: "29. Commands", lessons: [L("pwd, ls, cd: where am I?", 20), L("mkdir, cp, mv, rm — with respect", 25), L("Finding things: find, grep, | pipes", 30)] },
      { title: "30. The editor", lessons: [L("VS Code setup for Python", 25), L("Multi-cursor editing and search-replace discipline", 20)] } ] },
    { title: "Version control", chapters: [
      { title: "31. Git fundamentals", lessons: [L("init, add, commit: the snapshot habit", 30), L("diff and log: reading history", 25), L("branches and merging", 30)] },
      { title: "32. GitHub", lessons: [L("Remotes, push, pull", 25), L("Pull requests: proposing change politely", 30), L("Writing a README a stranger can follow", 25)] } ] },
  ],
});

syllabus({
  id: "cs1", status: "planned", hours: 35, audience: "Learners who can code and now need to understand the machine under it.",
  outcomes: ["Explain bytes, memory and storage in plain words", "Trace the journey from URL to rendered page", "Say why a program is slow using evidence"],
  tools: ["Python for experiments", "Browser developer tools (first look)"],
  assessment: "Knowledge checks; a one-page 'what happens when you press Enter' explainer.",
  projects: [], prereqCodes: ["py2"],
  modules: [
    { title: "Inside the machine", chapters: [
      { title: "33. Bits and memory", lessons: [L("Binary, bytes and why 8", 25), L("Memory vs storage vs CPU caches", 25), L("Text as numbers: encodings", 25)] },
      { title: "34. Programs and processes", lessons: [L("From source to running program", 25), L("Processes, threads and the OS referee", 30)] } ] },
    { title: "The connected machine", chapters: [
      { title: "35. The web request", lessons: [L("DNS, TCP, HTTP: the relay race", 30), L("What the browser does with the bytes", 25)] },
      { title: "36. Performance", lessons: [L("Why programs are slow: measuring first", 30), L("Caches: the reason anything is fast", 25)] } ] },
  ],
});

syllabus({
  id: "algo1", status: "planned", hours: 30, audience: "Learners who want algorithmic literacy measured on real data (advanced track).",
  outcomes: ["Implement and time search and sort in Python", "Choose data structures from evidence", "Reason about algorithm cost in plain language"],
  tools: ["Python", "timeit / simple benchmarks"],
  assessment: "Timed implementation comparisons with a written verdict.",
  projects: [], prereqCodes: ["cs1"],
  modules: [
    { title: "Searching and sorting", chapters: [
      { title: "37. Search", lessons: [L("Linear search and its cost", 25), L("Binary search and the sortedness price", 30)] },
      { title: "38. Sort", lessons: [L("Simple sorts you can explain", 30), L("Why the good ones are divide-and-conquer", 30)] } ] },
    { title: "Structures and cost", chapters: [
      { title: "39. Structures", lessons: [L("Arrays vs linked lists, honestly", 25), L("Hash tables: the trick behind dictionaries", 30), L("Trees and when they earn their keep", 25)] },
      { title: "40. Cost", lessons: [L("Big-O as a weather report", 25), L("Space-time trade-offs in one worked example", 25)] } ] },
  ],
});
