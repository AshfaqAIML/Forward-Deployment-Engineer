/* ============ FDE Academy — data part 7: master syllabus registry II (Schools C–E) ============ */
"use strict";
/* syllabus(), SYLLABI, L() defined in data6.js */

/* ================= SCHOOL C — Full-Stack Software Engineering ================= */

syllabus({
  id: "db1", status: "planned", hours: 35, audience: "Learners who can write Python and now meet the customer's data where it lives.",
  outcomes: ["Answer multi-table business questions in SQL", "Design a small schema with keys and relationships", "Change data inside a transaction and explain what it protected"],
  tools: ["PostgreSQL (local install or the platform's mini-SQL lab)", "The market-sales dataset", "A diagram tool (paper first)"],
  assessment: "Ten business questions answered in SQL; a schema design reviewed against a checklist.",
  projects: ["P3.2 The Sales Reporting Database"], prereqCodes: ["py2"],
  modules: [
    { title: "Relational thinking", chapters: [
      { title: "41. Tables and keys", lessons: [L("Rows, columns and the one-fact rule", 25), L("Primary and foreign keys", 30), L("Drawing the relationships", 25)] },
      { title: "42. First queries", lessons: [L("SELECT, WHERE, ORDER BY", 25), L("Aggregations and GROUP BY", 30), L("JOINs: putting tables back together", 35)] } ] },
    { title: "Design and safety", chapters: [
      { title: "43. Schema design", lessons: [L("Normalisation as tidiness (1NF–3NF by feel)", 30), L("Indexes: the table of contents trick", 25)] },
      { title: "44. Changing data safely", lessons: [L("INSERT, UPDATE, DELETE with WHERE discipline", 25), L("Transactions: all or nothing", 30), L("Querying from Python safely (no string SQL)", 25)] } ] },
  ],
});

syllabus({
  id: "web1", status: "planned", hours: 45, audience: "Learners who can program and want to build what the customer actually sees.",
  outcomes: ["Build multi-section pages with clean HTML and CSS", "Make pages react to input with JavaScript", "Publish a website others can open"],
  tools: ["A browser + editor", "HTML/CSS/JavaScript", "A free static host (GitHub Pages or similar)"],
  assessment: "A published personal site reviewed against an accessibility + responsiveness checklist.",
  projects: ["P4.2 The Feedback Dashboard (frontend half)"], prereqCodes: ["prog1", "tools1"],
  modules: [
    { title: "How the web works", chapters: [
      { title: "45. Documents", lessons: [L("HTML: meaning, not looks", 30), L("Forms: how users tell you things", 25), L("Accessibility: building for everyone", 25)] },
      { title: "46. Style", lessons: [L("CSS: the box model made plain", 30), L("Layout with flexbox and grid", 30), L("Responsive: one page, every screen", 25)] } ] },
    { title: "Interactive pages", chapters: [
      { title: "47. JavaScript in the page", lessons: [L("Selecting and changing the page (DOM)", 30), L("Events: reacting to the user", 25), L("fetch(): asking a server for data", 30)] },
      { title: "48. Shipping", lessons: [L("Inspecting your page with devtools", 25), L("Publishing and the link you can share", 20)] } ] },
  ],
});
syllabus({
  id: "react1", status: "planned", pending: true, hours: 0,
  audience: "Learners who can build pages and want to build applications.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["web1", "prog1"],
  modules: [],
});

syllabus({
  id: "api1", status: "planned", hours: 45, audience: "Learners building their first service — the FDE's daily bread.",
  outcomes: ["Build and run a REST API with five or more routes", "Validate input and return useful errors", "Connect an API to a database with safe queries"],
  tools: ["Python + Flask (or FastAPI)", "PostgreSQL", "curl or the platform's API lab", "A free hosting tier"],
  assessment: "An orders API with tests, docs and a public deployment, reviewed against a rubric.",
  projects: ["P4.1 The Task Tracker API"], prereqCodes: ["db1", "web1"],
  modules: [
    { title: "Servers and routes", chapters: [
      { title: "49. HTTP from the server side", lessons: [L("What a web framework does for you", 25), L("Routes, methods and status codes", 30), L("JSON in, JSON out", 25)] },
      { title: "50. Correct input handling", lessons: [L("Validation: refuse early, explain why", 30), L("Errors that help the caller fix it", 25)] } ] },
    { title: "Real services", chapters: [
      { title: "51. Persistence", lessons: [L("The database behind the API", 30), L("Parameterised queries always", 25)] },
      { title: "52. Deployment", lessons: [L("Configuration outside the code", 25), L("Deploying so a colleague can call it", 30), L("Documenting endpoints so strangers succeed", 25)] } ] },
  ],
});

syllabus({
  id: "swe1", status: "planned", hours: 35, audience: "Learners whose Stage-11 API works and now must become code a team trusts.",
  outcomes: ["Write tests that fail before the fix and pass after", "Debug systematically instead of guessing", "Refactor behaviour-preserving and review kindly"],
  tools: ["pytest", "Git branches and pull requests", "A CI service (GitHub Actions)"],
  assessment: "The Task Tracker API hardened: test suite, cleaner structure, CI green, docs.",
  projects: [], prereqCodes: ["api1"],
  modules: [
    { title: "Testing", chapters: [
      { title: "53. Test-first habits", lessons: [L("A test is a claim about behaviour", 25), L("pytest: arrange, act, assert", 30), L("Fixtures and the test database", 30)] },
      { title: "54. Coverage that means something", lessons: [L("What coverage does and does not tell you", 25), L("Testing sad paths and boundaries", 25)] } ] },
    { title: "Quality habits", chapters: [
      { title: "55. Debugging", lessons: [L("Narrowing: binary search for bugs", 30), L("Reading tracebacks and logs like a detective", 25)] },
      { title: "56. Refactoring and review", lessons: [L("Small refactors, provably safe", 25), L("Giving and receiving review well", 25), L("CI: the robot that runs your tests", 25)] } ] },
  ],
});

syllabus({
  id: "auth1", status: "planned", hours: 40, audience: "Anyone building a system with accounts — or connecting two systems that were never designed to meet — which is nearly every customer system.",
  outcomes: ["Hash passwords properly and explain why", "Protect routes with sessions or tokens", "Apply role-based permissions without guesswork", "Receive and verify a webhook safely", "Design retries and idempotency into a connector", "Diagnose where an integration broke"],
  tools: ["Flask/FastAPI", "bcrypt or argon2", "JWT libraries (for understanding)", "A webhook test service", "Request logs"],
  assessment: "Adding secure accounts to the Task Tracker API, reviewed against a security checklist; a connector with a written failure playbook.",
  projects: [], prereqCodes: ["api1", "swe1"],
  modules: [
    { title: "Accounts", chapters: [
      { title: "57. Passwords", lessons: [L("Why plain-text storage is the original sin", 25), L("Hashing with salt (bcrypt/argon2)", 30)] },
      { title: "58. Sessions", lessons: [L("Cookies and sessions", 25), L("Tokens: stateless sessions (JWT)", 30)] } ] },
    { title: "Permissions", chapters: [
      { title: "59. Authorization", lessons: [L("Authentication vs authorization", 20), L("Roles and the permission matrix", 30), L("Testing that the locks work", 25)] } ] },
    { title: "Talking systems", chapters: [
      { title: "60. Push vs pull", lessons: [L("Polling: simple, wasteful, sometimes right", 25), L("Webhooks: receiving push correctly", 30), L("Verifying the caller (signatures)", 30)] },
      { title: "61. Surviving bad days", lessons: [L("Retries with backoff", 25), L("Idempotency: doing it twice, once", 30)] } ] },
    { title: "When it breaks", chapters: [
      { title: "62. Diagnosis", lessons: [L("Correlation IDs and request logs", 25), L("The integration outage playbook", 30)] } ] },
  ],
});


/* ================= SCHOOL D — Networks, Cloud and Production Engineering ================= */

syllabus({
  id: "net1", status: "planned", hours: 25, audience: "Learners whose systems are about to live on a network (that is, all of them).",
  outcomes: ["Explain the full path of a request in correct, simple terms", "Use ping, curl and DNS tools to locate a failure", "Read raw HTTP traffic and spot the problem"],
  tools: ["ping, curl, dig/nslookup, traceroute", "Browser devtools network tab"],
  assessment: "A simulated incident: locate where the chain breaks and write the diagnostic playbook.",
  projects: [], prereqCodes: ["cs1"],
  modules: [
    { title: "The connection", chapters: [
      { title: "63. Addresses and names", lessons: [L("IP addresses and ports", 25), L("DNS: the phone book of the internet", 30), L("Routing: how packets find their way", 25)] },
      { title: "64. HTTP up close", lessons: [L("Requests, responses and headers", 25), L("HTTPS: what the padlock really means", 30)] } ] },
    { title: "Diagnosis", chapters: [
      { title: "65. Tools", lessons: [L("ping and traceroute: is it alive? where does it die?", 25), L("curl: talking to servers by hand", 30), L("Reading the devtools network tab", 25)] },
      { title: "66. Incidents", lessons: [L("The four places a connection breaks", 30), L("The simulated outage walkthrough", 30)] } ] },
  ],
});

syllabus({
  id: "sec1", status: "planned", hours: 20, audience: "Everyone shipping software; especially before the first cloud deployment.",
  outcomes: ["Keep secrets out of code and Git", "Apply least privilege to a real setup", "Explain what HTTPS protects and what it does not"],
  tools: ["Environment variables and .env files (gitignored)", "A secrets manager (concept + one real one)", "Dependency audit tools"],
  assessment: "A security review of your own Stage-11 API against a checklist; a secrets-handling walkthrough.",
  projects: [], prereqCodes: ["net1", "auth1"],
  modules: [
    { title: "Thinking like a defender", chapters: [
      { title: "67. Threats", lessons: [L("The attacker's economics", 25), L("Injection, XSS and the input boundary", 30), L("The principle of least privilege", 25)] },
      { title: "68. Secrets", lessons: [L("Secrets never in Git (and how to clean up)", 25), L("Environment variables and secret managers", 25)] } ] },
    { title: "Hardening", chapters: [
      { title: "69. Dependencies", lessons: [L("Your supply chain: packages and audits", 25), L("Updating without breaking the world", 20)] },
      { title: "70. Response", lessons: [L("Backups as a security control", 20), L("When to sound the alarm (and to whom)", 25)] } ] },
  ],
});

syllabus({
  id: "cloud1", status: "planned", hours: 30, audience: "Learners moving from 'works on my machine' to 'runs in the cloud'.",
  outcomes: ["Run and secure a small VM, then shut it down cleanly", "Deploy an API with configuration outside the code", "Set billing alerts and estimate monthly cost"],
  tools: ["A free/low-cost cloud account (AWS, GCP or Azure)", "The cloud CLI", "A managed PostgreSQL instance"],
  assessment: "The Stage-11 API live on a low-cost tier with billing alarms and a written cost estimate.",
  projects: ["P5.1 Package & Ship (cloud half)"], prereqCodes: ["net1", "swe1"],
  modules: [
    { title: "The cloud shape", chapters: [
      { title: "71. Building blocks", lessons: [L("Regions, zones and the global network", 25), L("Virtual machines: a computer you rent", 30), L("Object storage: files with a URL", 25)] },
      { title: "72. Managed services", lessons: [L("Managed databases: someone else patches at 3am", 25), L("Permissions: IAM and least privilege in practice", 30)] } ] },
    { title: "Running there", chapters: [
      { title: "73. Deployment", lessons: [L("Configuration and secrets in the cloud", 25), L("Deploying the API (step by step)", 35), L("Custom domains and HTTPS certificates", 25)] },
      { title: "74. Money", lessons: [L("How cloud billing actually works", 25), L("Billing alarms on day one", 20), L("The monthly cost estimate a customer asks for", 25)] } ] },
  ],
});

syllabus({
  id: "ops1", status: "planned", hours: 30, audience: "Learners who want shipping to be boring — repeatably, safely boring.",
  outcomes: ["Build a pipeline that tests and deploys on every push", "Containerise an application and explain the image", "Restore a system from backup and prove it works"],
  tools: ["GitHub Actions (or similar CI)", "Docker", "A backup target"],
  assessment: "The full loop on your own project: push → test → image → deploy → monitor → rehearsed restore.",
  projects: ["P5.2 Operate It"], prereqCodes: ["cloud1"],
  modules: [
    { title: "Pipelines", chapters: [
      { title: "75. CI", lessons: [L("The pipeline file: steps on every push", 30), L("Test, then build, then deploy (in that order)", 25)] },
      { title: "76. Containers", lessons: [L("What a container actually is", 25), L("Writing a small Dockerfile", 30), L("Images, layers and why small is good", 25)] } ] },
    { title: "Recovery", chapters: [
      { title: "77. Environments", lessons: [L("Dev, staging, production — same shape, different settings", 25), L("Configuration per environment without chaos", 25)] },
      { title: "78. Backup and restore", lessons: [L("What to back up (data, config, code, secrets policy)", 25), L("The rehearsed restore: doing it before you must", 30)] } ] },
  ],
});

syllabus({
  id: "obs1", status: "planned", hours: 20, audience: "Advanced learners responsible for systems customers depend on.",
  outcomes: ["Instrument a service with logs and one useful alert", "Tell signal from noise in dashboards", "Run a written incident drill and write the honest postmortem"],
  tools: ["Structured logging", "A metrics/monitoring service (free tier)", "A status page (even a simple one)"],
  assessment: "An incident drill executed end to end with a postmortem reviewed against the template.",
  projects: [], prereqCodes: ["ops1"],
  modules: [
    { title: "Seeing the system", chapters: [
      { title: "79. Logs and metrics", lessons: [L("Structured logs: events, not essays", 25), L("Metrics: rates, errors, duration", 25), L("Dashboards that answer 'is it healthy?'", 25)] },
      { title: "80. Alerts", lessons: [L("Alert on symptoms, not causes", 25), L("One useful alert beats twenty noisy ones", 25)] } ] },
    { title: "When it burns", chapters: [
      { title: "81. Incidents", lessons: [L("The incident drill (role-played)", 35), L("The honest postmortem: what happened, why, what changes", 30)] } ] },
  ],
});
syllabus({
  id: "docker1", status: "planned", pending: true, hours: 0,
  audience: "Learners who want their application to run identically on their machine, in CI and in production.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["cloud1"],
  modules: [],
});
syllabus({
  id: "sysd1", status: "planned", pending: true, hours: 0,
  audience: "Learners designing systems bigger than one machine.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["ops1", "swe1"],
  modules: [],
});

/* ================= SCHOOL E — Data Engineering and Analytics ================= */

syllabus({
  id: "de1", status: "planned", hours: 30, audience: "Learners meeting the sentence that starts most engagements: 'the data is a mess'.",
  outcomes: ["Clean a genuinely messy file with pandas", "Write a pipeline that reruns without duplicating data", "Add checks that notice bad input early"],
  tools: ["Python + pandas", "The messy market-sales CSV", "A virtual environment per project"],
  assessment: "A chaotic CSV cleaned, loaded and modelled with a written data-quality note.",
  projects: ["P3.1 Clean the Market Dataset"], prereqCodes: ["db1", "py2"],
  modules: [
    { title: "Mess is normal", chapters: [
      { title: "82. Formats", lessons: [L("CSV, JSON, Excel and their traps", 25), L("Encodings and the day Unicode saved you", 25)] },
      { title: "83. Cleaning with pandas", lessons: [L("Loading and first look: shape, head, describe", 30), L("Missing values: drop, fill or flag?", 30), L("Duplicates and the keys that reveal them", 25), L("Types and parsing dates properly", 30)] } ] },
    { title: "Pipelines", chapters: [
      { title: "84. ETL thinking", lessons: [L("Extract, transform, load as one honest story", 25), L("Rerunnable by design (idempotency for data)", 30)] },
      { title: "85. Quality checks", lessons: [L("Expectations: the contract data must keep", 25), L("Failing loudly on bad input", 25), L("Scheduling and the daily run", 25)] } ] },
  ],
});
syllabus({
  id: "da1", status: "planned", pending: true, hours: 0,
  audience: "Learners meeting a dataset for the first time and expected to say something true about it.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["py1", "stat1"],
  modules: [],
});


syllabus({
  id: "bi1", status: "planned", hours: 20, audience: "Learners whose numbers must be read and trusted by a customer.",
  outcomes: ["Design a dashboard around a real decision", "Pick charts that answer the question asked", "Write captions that state what numbers mean — and don't"],
  tools: ["A BI tool (Metabase, Superset or Grafana — free tiers)", "The star schema from sqla1"],
  assessment: "A dashboard reviewed against the 'would a busy manager trust this?' rubric.",
  projects: ["PE-1 The Sales Insights Dashboard"], prereqCodes: ["da1", "de1"],
  modules: [
    { title: "Designing for decisions", chapters: [
      { title: "90. The decision first", lessons: [L("What choice will this screen change?", 25), L("The one number that matters (KPIs honestly)", 25)] },
      { title: "91. Charts", lessons: [L("Choosing the chart that answers the question", 25), L("Colour, labels and the end of decoration", 20)] } ] },
    { title: "Trusted numbers", chapters: [
      { title: "92. Captions and caveats", lessons: [L("Writing the caption that states the limits", 25), L("Freshness: when was this true?", 20)] },
      { title: "93. Shipping the dashboard", lessons: [L("Sharing, permissions and the Monday morning test", 25)] } ] },
  ],
});

syllabus({
  id: "dq1", status: "planned", hours: 45, audience: "Learners responsible for the numbers a whole team depends on — warehousing, quality and governance as one discipline.",
  outcomes: ["Model a small star schema for reporting", "Answer analytical questions in one query", "Define quality checks for a real pipeline", "Track lineage from source to dashboard", "Write the data contract a team can actually keep"],
  tools: ["PostgreSQL", "The cleaned sales dataset", "Great Expectations (or hand-rolled checks)", "A lineage diagram tool (even a whiteboard)"],
  assessment: "A data contract plus quality checks wired into the pipeline, with a lineage diagram; ten analytical questions answered over the star schema.",
  projects: [], prereqCodes: ["de1", "da1"],
  modules: [
    { title: "Analytical SQL", chapters: [
      { title: "86. Aggregation power", lessons: [L("GROUP BY beyond the basics", 30), L("Window functions: rows in context", 35), L("CTEs: readable analytical queries", 25)] },
      { title: "87. Modelling for analysis", lessons: [L("Star schemas: facts and dimensions", 30), L("Grain: the question that prevents double counting", 25)] } ] },
    { title: "Trustworthy reporting", chapters: [
      { title: "88. Change over time", lessons: [L("Slowly changing dimensions (the basic patterns)", 30), L("Cohorts and retention, gently", 25)] },
      { title: "89. Practice", lessons: [L("Ten questions, one dataset (workshop)", 40)] } ] },
    { title: "Trust as engineering", chapters: [
      { title: "94. Quality", lessons: [L("Dimensions of data quality", 25), L("Checks that run where data flows", 25)] },
      { title: "95. Lineage", lessons: [L("Where did this number come from?", 25), L("Ownership: who answers when it breaks?", 25)] } ] },
    { title: "Agreements", chapters: [
      { title: "96. Contracts", lessons: [L("The data contract, written down", 30), L("Versioning data like code", 25)] } ] },
  ],
});
