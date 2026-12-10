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
  id: "lit1", status: "live", hours: 57,
  note: "The complete textbook — 6 modules, 38 chapters, 114 lessons — is written and verified. Interactive lessons are being entered into the platform module by module.",
  audience: "Absolute beginners who use a computer for browsing and messages but do not feel in control of it.",
  outcomes: ["Understand what a computer is and how it works", "Name the hardware parts and what each one does", "Work confidently with software, files and folders", "Use the internet, email and cloud storage safely", "Protect accounts, data and personal information"],
  tools: ["Windows or macOS computer", "A browser", "The Course 1 textbook (FDE Academy)"],
  assessment: "A knowledge check per chapter in the platform edition; practical checklist tasks per module.",
  projects: ["P1.0 Personal learning setup (folder structure + backup habit)"], prereqCodes: [],
  modules: [
    { title: "Getting to Know Computers", chapters: [
      { title: "What Is a Computer?", lessons: [L("Lesson 1 — What a computer really does", 30), L("Lesson 2 — Hardware and software: the two halves", 30), L("Lesson 3 — The operating system: your computer's manager", 30)] },
      { title: "Why Do We Use Computers?", lessons: [L("Lesson 1 — Four big reasons people use computers", 30), L("Lesson 2 — The partnership: what machines do best, what people do best", 30), L("Lesson 3 — The honest price: costs, dependence, and safety", 30)] },
      { title: "How Does a Computer Work?", lessons: [L("Lesson 1 — The instruction cycle: the processor's routine", 30), L("Lesson 2 — Switches and the binary system: how a machine counts", 30), L("Lesson 3 — From list to app: one program's journey", 30)] },
      { title: "Input, Processing, Output and Storage", lessons: [L("Lesson 1 — Input and processing: the front of the house", 30), L("Lesson 2 — Output and storage: the back of the house, and its arithmetic", 30), L("Lesson 3 — The four stages as one journey, and its limits", 30)] },
      { title: "Different Types of Computers", lessons: [L("Lesson 1 — The four personal shapes", 30), L("Lesson 2 — Beyond your pocket: servers, hidden computers, and the cloud", 30), L("Lesson 3 — The module's close: one story, and what comes next", 30)] },
    ] },
    { title: "Understanding Computer Hardware", chapters: [
      { title: "What Is Computer Hardware?", lessons: [L("Lesson 1 — Sorting hardware by the four stages", 30), L("Lesson 2 — Inside and outside: internal parts and peripherals", 30), L("Lesson 3 — The connectors' corridor: a first look at ports and cables", 30)] },
      { title: "The CPU: The Brain of the Computer", lessons: [L("Lesson 1 — The chip and its neighbourhood", 30), L("Lesson 2 — Speed: what the GHz number honestly says", 30), L("Lesson 3 — Cores: the workers inside one worker", 30)] },
      { title: "Understanding RAM and Memory", lessons: [L("Lesson 1 — RAM: the desk, defined at last", 30), L("Lesson 2 — The overflow: what slow actually is", 30), L("Lesson 3 — How much desk does a life need?", 30)] },
      { title: "Hard Drives, SSDs and Storage", lessons: [L("Lesson 1 — The cabinet and its two designs", 30), L("Lesson 2 — The numbers: what a terabyte holds, and what full means", 30), L("Lesson 3 — The keeper's duty: backup as a system", 30)] },
      { title: "Input Devices and Output Devices", lessons: [L("Lesson 1 — The gate: input devices, one by one", 30), L("Lesson 2 — The delivery: output devices, with the screen as centrepiece", 30), L("Lesson 3 — The merger: touchscreens, and choosing your devices", 30)] },
      { title: "Ports, Cables and Other Computer Parts", lessons: [L("Lesson 1 — The wall: ports, named and recognised", 30), L("Lesson 2 — The corridors: cables, wireless, and the quiet services", 30), L("Lesson 3 — The whole machine: the module's close", 30)] },
    ] },
    { title: "Understanding Software", chapters: [
      { title: "What Is Software?", lessons: [L("Lesson 1 — The invisible half: software defined and sorted", 30), L("Lesson 2 — The journey: from click to running app", 30), L("Lesson 3 — The honest character: copied, updated, broken", 30)] },
      { title: "System Software and Application Software", lessons: [L("Lesson 1 — The household: system software at work", 30), L("Lesson 2 — The guests: application software and its families", 30), L("Lesson 3 — The etiquette: layers, handshakes, and discipline", 30)] },
      { title: "What Is an Operating System?", lessons: [L("Lesson 1 — The manager's job, examined", 30), L("Lesson 2 — The manager's faces: what you see and touch", 30), L("Lesson 3 — One manager idea, many machines", 30)] },
      { title: "How Windows and Linux Work", lessons: [L("Lesson 1 — Two households, one job", 30), L("Lesson 2 — The five duties, side by side", 30), L("Lesson 3 — Living with a household", 30)] },
      { title: "Installing, Updating and Removing Applications", lessons: [L("Lesson 1 — Installing: seating a guest properly", 30), L("Lesson 2 — Updating: the mends, in order", 30), L("Lesson 3 — Removing: leaving cleanly, and the module's close", 30)] },
    ] },
    { title: "Working with Files and Folders", chapters: [
      { title: "What Is a File?", lessons: [L("Lesson 1 — The file: a named piece of information, kept", 30), L("Lesson 2 — The family's files and the machine's files", 30), L("Lesson 3 — Files everywhere, copies and originals, and the module's road", 30)] },
      { title: "What Is a Folder?", lessons: [L("Lesson 1 — The folder: a container that holds containers", 30), L("Lesson 2 — Working with folders: create, fill, read, discipline", 30), L("Lesson 3 — The family's own tree, and the module's road", 30)] },
      { title: "Creating and Organising Folders", lessons: [L("Lesson 1 — Building the tree: the sketch becomes wood", 30), L("Lesson 2 — The gathering: every parcel home, or honestly waiting", 30), L("Lesson 3 — Keeping the tree: the rhythm, the rule, and the road", 30)] },
      { title: "File Names, Extensions and File Types", lessons: [L("Lesson 1 — The two-part name: label, dot, extension", 30), L("Lesson 2 — Working the name: rename, costume, setting, search", 30), L("Lesson 3 — The types in the wild, and the wait folder's promised end", 30)] },
      { title: "Copying, Moving, Renaming and Deleting Files", lessons: [L("Lesson 1 — Copy and move: the two great acts", 30), L("Lesson 2 — Rename in batches, delete to the bin, and the stick", 30), L("Lesson 3 — The safe-handling rules, and the module's road", 30)] },
      { title: "Understanding File Paths", lessons: [L("Lesson 1 — The path: the tree's address, written", 30), L("Lesson 2 — Using the path: the save dialog, the shortcuts, the wild", 30), L("Lesson 3 — The path habit, the stale address, and the road", 30)] },
      { title: "Backups and File Recovery", lessons: [L("Lesson 1 — Why files die, and the rule that answers", 30), L("Lesson 2 — The copies' ceremonies, the rhythms, and the recovery", 30), L("Lesson 3 — The family's plan, the ladder walked, and the module's close", 30)] },
    ] },
    { title: "Understanding the Internet", chapters: [
      { title: "What Is the Internet?", lessons: [L("Lesson 1 — A world of connected computers", 30), L("Lesson 2 — A page's journey: what happens when a website opens", 30), L("Lesson 3 — Everything rides the roads, and the module's map", 30)] },
      { title: "What Is the World Wide Web?", lessons: [L("Lesson 1 — The web: the pages-and-links service", 30), L("Lesson 2 — The page's journey: fetched, drawn, opened", 30), L("Lesson 3 — Websites, the file nature, and the module's road", 30)] },
      { title: "Websites and Web Browsers", lessons: [L("Lesson 1 — The window: the browser's furniture, owned", 30), L("Lesson 2 — Walking the sites: the roof, the door, the rooms", 30), L("Lesson 3 — Making the browser the family's: the shelf, and the road", 30)] },
      { title: "Understanding Web Addresses (URLs)", lessons: [L("Lesson 1 — The address, read part by part", 30), L("Lesson 2 — The trust checklist: six questions, in order", 30), L("Lesson 3 — Judgement in the wild, and trust as a scale", 30)] },
      { title: "Searching for Information Online", lessons: [L("Lesson 1 — The index: what the search engine honestly is", 30), L("Lesson 2 — The asking: keywords, the results page, the loop", 30), L("Lesson 3 — The search in the wild, and the trust connection", 30)] },
      { title: "Uploading and Downloading Files", lessons: [L("Lesson 1 — The two directions: arriving and leaving", 30), L("Lesson 2 — The ceremonies: the download's beats, the upload's doors", 30), L("Lesson 3 — The fleet's transfers, the discipline's summary, and the road", 30)] },
      { title: "Email and Online Communication", lessons: [L("Lesson 1 — The anatomy of an email that gets read", 30), L("Lesson 2 — Attachments: the parcel discipline, both directions", 30), L("Lesson 3 — The inbox in the wild, and the module's road", 30)] },
      { title: "Cloud Storage and Online Collaboration", lessons: [L("Lesson 1 — The vault: what the cloud honestly is", 30), L("Lesson 2 — The doors: sharing with exactly the right permission", 30), L("Lesson 3 — Working together, and the module's close", 30)] },
    ] },
    { title: "Digital Safety and Productivity", chapters: [
      { title: "Creating Strong Passwords", lessons: [L("Lesson 1 — The locks: what the keys guard, and why they fail", 30), L("Lesson 2 — The craft: the passphrase, the manager, the invented answers", 30), L("Lesson 3 — The audit: the family's doors, listed and re-keyed", 30)] },
      { title: "Understanding Two-Factor Authentication", lessons: [L("Lesson 1 — The two locks: knowing and having", 30), L("Lesson 2 — The craft: turn it on, log in with it, print the spares", 30), L("Lesson 3 — The audit and the drill: every important door, two locks", 30)] },
      { title: "Online Scams, Phishing and Malware", lessons: [L("Lesson 1 — The attacks, named: the script, the costume, the harm", 30), L("Lesson 2 — The defences: the refusal drilled, the guards standing", 30), L("Lesson 3 — The six red flags, the response plan, and the road", 30)] },
      { title: "Protecting Personal Information", lessons: [L("Lesson 1 — The ladder: what the details are, and where they live", 30), L("Lesson 2 — The sharing: the checklist, the sweep, the constitution", 30), L("Lesson 3 — The sweep's audit, the breach morning, and the road", 30)] },
      { title: "Safe Software Installation and Updates", lessons: [L("Lesson 1 — The doors: the official sources, and the fake buttons", 30), L("Lesson 2 — The patches: the walls' maintenance, scheduled", 30), L("Lesson 3 — The audit: the guests, their sources, their walls", 30)] },
      { title: "Digital Documents and Productivity Tools", lessons: [L("Lesson 1 — The wardrobe: the formats, and the live table", 30), L("Lesson 2 — The kit: one tool per job, the shortcuts, the time machine", 30), L("Lesson 3 — The tool audit, the first live table, and the road", 30)] },
      { title: "Introduction to the Command Line", lessons: [L("Lesson 1 — The direct line: the terminal, the prompt, the sentence", 30), L("Lesson 2 — The five verbs: the household's vocabulary", 30), L("Lesson 3 — The first session, the right tool, and the course's close", 30)] },
    ] },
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
syllabus({
  id: "lin1", status: "planned", pending: true, hours: 0,
  audience: "Learners completing the mathematics school who will work with data, machine learning or AI.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["algebra", "stat1"],
  modules: [],
});
syllabus({
  id: "calc1", status: "planned", pending: true, hours: 0, optional: true,
  audience: "Learners who want the mathematical depth behind optimisation and learning algorithms. Optional course.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["algebra"],
  modules: [],
});


/* ================= 2026 FDE PROGRAMME — School S (new curriculum, master curriculum v1.0) =================
   Syllabi are the master curriculum's own structure, verbatim: titles, hours and ordering
   from FDE_Programme_Master_Curriculum_Architecture.pdf (dataset: scripts/curriculum/).
   fde_a1 carries real lessons (status live, course in_progress — the lesson-count contract
   allows real <= listed); fde_a2 is planned with its authored structure, like lit1. */
syllabus({
  id: "fde_a1", status: "live", hours: 25,
  note: "The 2026 FDE programme's first course (master curriculum A1: 3 modules, 8 chapters, 25 lessons). Interactive lessons are being entered one unit at a time under the revised content-generation workflow, starting at A1-C01-L01; the syllabus below is the complete approved structure from the master curriculum.",
  audience: "This course introduces the forward deployed engineer as a professional role: where it came from, what its practitioners do all day, and how they deliver value at customer sites.",
  outcomes: ["Learners can describe the FDE role, its origins and its core responsibilities", "Learners can walk through a typical FDE working day and name the artefacts it produces", "Learners can contrast FDE work with software engineering, data science and consulting work", "Learners can map the AI solutions industry and its main player categories", "Learners can describe enterprise AI adoption stages, barriers, buyer personas and user personas", "Learners can explain the programme's structure, hours and assessment model", "Learners can set up a personal study system and draft a personal learning plan"],
  tools: ["Slack", "Notion or Obsidian", "Trello or GitHub Projects", "Google Workspace", "Markdown", "Zoom", "GitHub Pages"],
  assessment: "A written assessment combining short-answer questions on the FDE role and industry landscape with submission of the personal learning plan, reviewed against the course outcomes.",
  projects: [], prereqCodes: [],
  modules: [
    { title: "The Forward Deployed Engineer: Role, Origins and Delivery Model", chapters: [
      { title: "Defining the Forward Deployed Engineer Role and Its Origins", lessons: [L("What Does a Forward Deployed Engineer Actually Do?", 90), L("From Field Engineering to Forward Deployment: Origins of the Role", 60), L("Where FDEs Sit: Org Charts, Teams and Triggering Conditions", 30)] },
      { title: "A Day in the Life of a Forward Deployed Engineer", lessons: [L("Morning on Site: Stand-Ups, Customer Check-Ins and Daily Planning", 60), L("Midday Deep Work: Integration Tasks, Data Investigation and Problem Solving", 60), L("Afternoon Demos, Handovers and the End-of-Day Status Report", 60)] },
      { title: "FDE Deliverables and Adjacent Roles: SWE, Data Scientist and Consultant", lessons: [L("Deliverable Types: Integrations, Configurations, Analyses, Runbooks and Enablement", 60), L("FDE versus Software Engineer: Product Code versus Site Code", 60), L("FDE versus Data Scientist, ML Engineer and Implementation Consultant", 60)] }
    ] },
    { title: "The AI Solutions Industry and Enterprise Adoption Landscape", chapters: [
      { title: "Mapping the AI Solutions Industry: Providers, Platforms and Services", lessons: [L("The Foundation Layer: Model Providers and GPU Infrastructure", 60), L("Platforms and SaaS: Applied AI Products for Business Users", 60), L("The Services Layer: Consultancies, Integrators and Managed Services", 60)] },
      { title: "How Enterprises Adopt AI: Stages, Barriers and Value", lessons: [L("The Adoption Curve: Awareness, Pilot, Proof and Production Scale", 90), L("Why AI Pilots Stall: Data Readiness, Trust, Skills and Compliance", 60), L("Where Value Concentrates: Use Cases That Reach Production", 30)] },
      { title: "Buyers, Users and Stakeholders in Enterprise AI Purchases", lessons: [L("Buyer Personas: Who Signs and What They Fear", 60), L("User Personas: The People Who Actually Touch the System", 60), L("Stakeholder Mapping for a Live Engagement", 60)] }
    ] },
    { title: "Programme Roadmap, Portfolio-First Learning and Personal Study System", chapters: [
      { title: "The Programme Roadmap: Stages, Schools and Portfolio-First Learning", lessons: [L("Programme Architecture: Stages, Schools and the Hour Map", 60), L("Stage-by-Stage Tour: From Computing Foundations to Customer Delivery", 60), L("The Assessment Model: Quizzes, Assignments, Projects and Gates", 60), L("Portfolio-First Learning: Evidence over Certificates", 60)] },
      { title: "Building a Personal Study System That Survives 48 Weeks", lessons: [L("The Weekly Study Workflow: Plan, Learn, Build, Reflect, Publish", 60), L("Your Learning Environment: Notes, Tasks and Reference Tracking", 60), L("Drafting the Personal Learning Plan", 60)] }
    ] }
  ]
});

syllabus({
  id: "fde_a2", status: "planned", hours: 20,
  note: "The 2026 FDE programme's second course (master curriculum A2: 2 modules, 6 chapters, 20 lessons). The syllabus below is the complete approved structure from the master curriculum; interactive lessons begin when Course A1's content round completes, per the curriculum's order.",
  audience: "This course installs the working practices that customer-facing engineers rely on daily: writing clear emails, status updates and meeting notes; maintaining engineer-grade documentation; and behaving like a consultant inside delivery teams.",
  outcomes: ["Learners can write structured professional emails with a single clear ask", "Learners can produce weekly status updates that non-technical stakeholders read and trust", "Learners can capture meeting notes and publish minutes with owners and deadlines", "Learners can write short READMEs, runbooks and decision records for handover", "Learners can manage stakeholder expectations and hold difficult conversations", "Learners can collaborate async in remote delivery teams using standard tools", "Learners can give and receive structured feedback and apply professional ethics basics"],
  tools: ["Google Workspace", "Slack", "Zoom or Microsoft Teams", "Confluence or Notion", "Jira or Trello", "Markdown", "Loom"],
  assessment: "A written exam on communication, consulting and ethics scenarios plus submission of the customer email pack and runbook, assessed against the course rubrics.",
  projects: [], prereqCodes: ["fde_a1"],
  modules: [
    { title: "Engineering Communication and Documentation Fundamentals", chapters: [
      { title: "Writing Emails and Status Updates That Customers Read", lessons: [L("Email Anatomy: Subject Lines, Opening Context and One Clear Ask", 60), L("The Weekly Status Update: Progress, Plan, Risks and Asks", 90), L("Tone, Register and Plain Language for Customer-Facing Engineers", 60), L("The Editing Pass: Cutting Words, Formatting for Skimmers, Proofreading", 30)] },
      { title: "Meeting Preparation, Notes and Action-First Follow-Up", lessons: [L("Before the Meeting: Agendas, Roles and Desired Outcomes", 60), L("Live Note-Taking: Capturing Decisions, Actions and Open Questions", 60), L("Publishing Minutes and Chasing Action Items", 60), L("Async-First Collaboration: Channels, Threads and Time Zones", 60)] },
      { title: "Engineer Documentation: Runbooks, READMEs and Knowledge Habits", lessons: [L("Documentation Types: READMEs, Runbooks, Decision Records", 60), L("Writing for Rereaders: Structure, Headings and Searchability", 90), L("The Documentation Habit: Personal Knowledge Bases and Team Norms", 30)] }
    ] },
    { title: "Consulting Mindset, Teamwork and Remote Collaboration", chapters: [
      { title: "The Consulting Mindset: Expectations, Trust and Difficult Conversations", lessons: [L("Earning Trusted-Advisor Status: Consulting Behaviours That Work", 60), L("Expectation Management: Scope, Timelines and Bad News Early", 90), L("Saying No, Offering Alternatives and Escalating Well", 30)] },
      { title: "Delivery Teams, Remote Collaboration and Time Management", lessons: [L("Roles on a Delivery Team: FDE, PM, SWE and Customer Counterparts", 60), L("Remote Collaboration Tools, Hybrid Meetings and Etiquette", 60), L("Time Management for Field Engineers: Calendars, Focus and Travel", 60)] },
      { title: "Feedback, Ethics and Your First 90 Days", lessons: [L("Giving and Receiving Feedback: The SBI Model in Practice", 60), L("Professional Ethics: Data Privacy, Honesty and Scope Boundaries", 60), L("Your First 90 Days as a Junior FDE", 60)] }
    ] }
  ]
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
  id: "py1", status: "planned", hours: 85, audience: "Learners who finished Computational Thinking and are starting Python — one course from first program to advanced automation.",
  outcomes: ["Write and run Python from an empty file", "Use variables, decisions, loops and functions", "Read error messages and fix the usual bugs", "Process text and CSV files into summaries", "Structure a multi-file script a teammate could run"],
  tools: ["Python 3 installed on your machine", "A proper editor (VS Code)", "The terminal", "The csv, pathlib and json modules", "A virtual environment"],
  assessment: "Per-chapter exercises with worked solutions; three mini-programs reviewed against checklists; graded scripts (auto-checked outputs) plus a code-review exchange.",
  projects: ["P2.1 The Expense Tracker (Python edition)", "P2.2 The Sales Report Automator"], prereqCodes: ["ct1"],
  modules: [
    { title: "Python from zero", chapters: [
      { title: "21. First steps", lessons: [L("Install Python and run your first file", 25), L("Variables, numbers and strings", 30), L("Decisions and loops, in Python", 30)] },
      { title: "22. Functions", lessons: [L("Defining and calling functions", 30), L("Reading a traceback without panic", 25)] } ] },
    { title: "Real little programs", chapters: [
      { title: "23. Collections", lessons: [L("Lists: ordered workhorses", 30), L("Dictionaries: labelled data", 30), L("Choosing between them, with reasons", 25)] },
      { title: "24. Mini-projects", lessons: [L("Expense calculator", 35), L("A small text game", 35), L("A file-based report generator (preview)", 35)] } ] },
    { title: "Files and data", chapters: [
      { title: "25. Files", lessons: [L("Reading and writing text files", 30), L("CSV in, tidy tables out", 30), L("JSON: data that travels", 25)] },
      { title: "26. Comprehensions and errors", lessons: [L("Comprehensions: loops that build data", 30), L("Exceptions: failing usefully", 30)] } ] },
    { title: "Automation", chapters: [
      { title: "27. Modules and structure", lessons: [L("Splitting code into modules", 30), L("Virtual environments and packages", 25), L("argparse: scripts with knobs", 25)] },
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

syllabus({
  id: "oop1", status: "planned", pending: true, hours: 0,
  audience: "Learners who can write working Python and now need structure that scales beyond one file.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["py1"],
  modules: [],
});
