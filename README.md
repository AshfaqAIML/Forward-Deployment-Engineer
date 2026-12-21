# FDE Academy — Forward Deployed Engineer Programme

![Curriculum](https://img.shields.io/badge/curriculum-v1.0%20master%20architecture-blue)
![Scale](https://img.shields.io/badge/scale-18%20schools%20%C2%B7%2042%20courses%20%C2%B7%20988%20lessons-teal)
![Guided hours](https://img.shields.io/badge/guided%20hours-1%2C130%20over%2048%20weeks-orange)
![Backend tests](https://img.shields.io/badge/backend%20tests-114%2F114%20passing-brightgreen)
![Platform](https://img.shields.io/badge/platform-Node.js%2022%20%C2%B7%20zero%20runtime%20deps-success)
![Database](https://img.shields.io/badge/database-PostgreSQL%2013%2B%20%7C%20embedded%20PGlite-336791)
![Content progress](https://img.shields.io/badge/content%20progress-48%2F988%20lessons%20(15%20chapters%20live)-yellow)

**A production-grade training platform and curriculum system that takes absolute beginners to job-ready Forward Deployed Engineers** — 18 schools, 42 courses, 109 modules, 288 chapters, 988 lessons and 1,130 guided hours of fully specified content, delivered through a self-contained web application with machine-verified knowledge checks, print-edition book production, and an audited content pipeline that pushes one verified chapter at a time.

The platform is engineered to an approved architectural constraint: a **Node.js backend with zero runtime dependencies** (Node stdlib only; `pg` is required only in PostgreSQL mode), a **single-file SPA that works fully offline**, and **one database adapter** — PostgreSQL for production, embedded PGlite for dev and test, so the full test suite runs real PostgreSQL semantics with no server.

---

## Preview & Code — always side by side

Every deliverable in this repository follows one rule: **what you can open and see on one side, the source that produces it on the other.** Use this table as the permanent navigation.

| Preview — open this | Code — where it lives |
|---|---|
| **Interactive SPA** — [`download/FDE_Academy_Frontend.html`](download/FDE_Academy_Frontend.html) (open directly in any browser; works fully offline, ~0.7 MB single file) | [`scripts/web/`](scripts/web/) — `core.js`, `data1–9.js` (lesson content), `views1–3.js`, `bridge.js`; assembled by `build.py` |
| **Landing page** — [`download/FDE_Academy_Landing.html`](download/FDE_Academy_Landing.html) | [`scripts/web/head.html`](scripts/web/head.html) + views sources |
| **Full stack locally** — `bash ops/deploy.sh` serves the API + SPA (PGlite, migrate, seed, publish) | [`download/fde-academy-backend/`](download/fde-academy-backend/) — `src/`, 12 migrations, `seed/content.json`, 114 tests, 12 ops docs |
| **Print editions** — foundation books + workbooks (DOCX/PDF) in [`foundation-track/`](foundation-track/); School A lesson editions in [`curriculum/School_A_.../`](curriculum/) chapter folders | [`download/fde-book-pipeline/`](download/fde-book-pipeline/) — `build.py`, `publish.py`, `pipeline/` |
| **Course 1 complete book** — [`foundation-track/Course_01_Computer_Literacy_and_Digital_Fundamentals/FDE_Academy_Course_1_Book_Computer_Literacy.pdf`](foundation-track/Course_01_Computer_Literacy_and_Digital_Fundamentals/FDE_Academy_Course_1_Book_Computer_Literacy.pdf) (17 MB, 6 modules) | [`foundation-track/Course_01_Computer_Literacy_and_Digital_Fundamentals/`](foundation-track/Course_01_Computer_Literacy_and_Digital_Fundamentals/) — per-module chapter DOCX/PDF + `SHA256SUMS.txt` |
| **Curriculum catalogue** — [`download/FDE_Academy_Curriculum_Catalogue.pdf`](download/FDE_Academy_Curriculum_Catalogue.pdf) | [`scripts/curriculum/`](scripts/curriculum/) — the structured dataset (`curriculum.json`, `courses/*.json`), byte-for-byte the source of the master PDF |
| **Mandatory content-generation standard** — [`FDE_CONTENT_GENERATION_STANDARD.md`](FDE_CONTENT_GENERATION_STANDARD.md) | one complete chapter per execution; Markdown, DOCX, PDF, answer key, source register, SVGs, platform integration and verified release gates |
| **Programme progress ledger** — [`FDE_Programme_Progress.md`](FDE_Programme_Progress.md) | same file — authoritative across sessions, read before continuing any round |
| **Curriculum tracker** — [`TRACKING.md`](TRACKING.md) (`s/c/m/ch` code system, per-module production status) | same file |
| **Generated lesson texts** — [`scripts/fde_programme/`](scripts/fde_programme/) (`fda2–fda15_lesson.js` live) | same files — pushed per chapter, then integrated into the SPA data parts and backend seed |
| **QA evidence** — [`audit/`](audit/) (findings JSON, E2E journey logs) | [`scripts/audit/`](scripts/audit/), `audit_site.py`, `audit_books.py` |

---

## Table of contents

1. [System architecture](#system-architecture)
2. [Curriculum architecture — the 2026 master](#curriculum-architecture--the-2026-master)
3. [The 18 schools](#the-18-schools)
4. [The 42 courses](#the-42-courses)
5. [Prerequisite dependency map](#prerequisite-dependency-map)
6. [Curriculum progression graphs](#curriculum-progression-graphs)
7. [Content production pipeline](#content-production-pipeline)
8. [Assessment architecture](#assessment-architecture)
9. [Progress status](#progress-status)
10. [Repository map](#repository-map)
11. [Quickstart](#quickstart)
12. [Verification gates](#verification-gates)
13. [Curriculum generations](#curriculum-generations)
14. [Content workflow rules](#content-workflow-rules)

---

## System architecture

The approved project requirement is deliberately spartan and portable: no framework, no ORM, no runtime npm dependencies. Everything below runs from a stock Node.js 22 runtime.

```mermaid
flowchart LR
    subgraph Client["Client — any modern browser"]
        SPA["Single-file SPA<br/>one HTML file, works fully offline<br/>(~0.7 MB, no build step at runtime)"]
    end

    subgraph Server["Node.js backend — zero runtime dependencies (stdlib only)"]
        direction TB
        HTTP["HTTP API + static file serving<br/>serves the SPA from public/"]
        ADAPTER["One database adapter<br/>(PGlite | PostgreSQL switch)"]
        MIG["12 migrations<br/>50 tables + 5 views"]
        SEED["seed/content.json<br/>canonical curriculum payload<br/>49 lessons + 49 quizzes seeded"]
        VERCEL["Vercel serverless entry<br/>api/ + vercel.json"]
    end

    subgraph Storage["Storage"]
        direction TB
        PG[("PostgreSQL 13+<br/>production mode")]
        PGL[("Embedded PGlite<br/>dev + test (no server)")]
    end

    SPA -- "REST/JSON over HTTP" --> HTTP
    HTTP --> ADAPTER
    MIG --> ADAPTER
    SEED --> HTTP
    ADAPTER --> PG
    ADAPTER --> PGL
    VERCEL -.-> HTTP
```

**Engineering decisions worth knowing:**

| Decision | Rationale |
|---|---|
| Zero runtime dependencies | The backend deploys to any Node host with `npm ci` touching only dev dependencies; nothing can break in production because of a transitive dependency. |
| Single-file SPA | Learners can download one HTML file and study fully offline — a hard requirement for a self-paced academy. Canonical sources live in `scripts/web/`; the built artifact is never hand-edited. The served split edition (`public/index.html` + `public/app/*.js`) is regenerated from sources by the in-repo build system, [`scripts/spa/`](scripts/spa/). |
| PGlite for dev/test | The 114-test suite runs real PostgreSQL semantics in-memory with no server, while production uses the same SQL against real PostgreSQL through the same adapter. |
| Seed as canonical payload | `seed/content.json` is the single source of curriculum data for the backend; the SPA carries an identical offline copy, and `sync.py` + `counts_db.mjs`/`counts_spa.mjs` prove the two never drift. |

**Deployment targets:** any Node host (Render, Railway, Fly.io) or **Vercel directly from GitHub** — the tested serverless adapter (`api/` + `vercel.json`) is included. Exact runbooks: `download/fde-academy-backend/docs/DEPLOYMENT.md` §9b (hosted) and §9c (Vercel serverless).

---

## Curriculum architecture — the 2026 master

The authoritative source of truth is the **Master Curriculum Architecture & Source-of-Truth Syllabus, v1.0, issued 04 December 2026** — mirrored in this repository as a structured dataset in [`scripts/curriculum/`](scripts/curriculum/) (verified byte-for-byte against the PDF). All textbook chapters, coding labs, assessments and projects are derived from it; nothing is invented downstream.

| Attribute | Detail |
|---|---|
| Programme | Forward Deployed Engineer — Entry-Level to Job-Ready Programme |
| Scale | **18 Schools · 42 Courses · 109 Modules · 288 Chapters · 988 Lessons** |
| Total guided hours | **1,130 hours over 48 weeks** (~24 h/week full-time; 8–9 months longer part-time) |
| Structure | 4 stages (S1–S4), 17 graded portfolio projects (P01–P17) |
| Learner profile | Assumes **no engineering experience at all** — every concept is taught from first principles |

**Identification code scheme** (stable identifiers used by every material, repository path, assessment and progress record in this repo):

| Level | Format | Example | Count |
|---|---|---|---|
| School | Letter | `C` | 18 |
| Course | `{School}{Number}` | `C1` | 42 |
| Module | `{Course}-M{NN}` | `C1-M04` | 109 |
| Chapter | `{Course}-C{NN}` | `C1-C07` | 288 |
| Lesson | `{Course}-C{NN}-L{NN}` | `C1-C07-L02` | 988 |
| Project | `P{NN}` | `P13` | 17 |

Chapter numbers run continuously across all modules of a course; lesson numbers run continuously within each chapter.

**The four stages:**

| Stage | Theme | Schools | Guided hours | Weeks |
|---|---|---|---|---|
| **S1** | Foundations — orientation, computers, Python, Linux & Git | A, B, C, D | 270 | 1–12 |
| **S2** | Data & web engineering | E, F, G | 220 | 13–21 |
| **S3** | AI engineering & production | H, I, J, K, L, M, N | 405 | 22–37 |
| **S4** | Customer delivery — discovery, design, industry, capstone | O, P, Q, R | 235 | 38–48 |

Stages S1–S3 are compulsory for all learners. Stage S4 contains the core customer-facing schools plus one elective specialisation (School I2 computer vision and School Q2 industry studio may be taken as guided electives where the learner's target market requires them).

---

## The 18 schools

| School | Title | Stage | Courses | Hours | Focus |
|---|---|---|---|---|---|
| **A** | Forward Deployed Engineering Orientation and Programme Foundations | S1 | 2 | 45 | The FDE role, industry landscape, delivery model, professional working practices |
| **B** | Computer Systems, Networks and Computational Thinking | S1 | 3 | 75 | Computers, OS and internet from first principles; logic, decomposition; data formats and the enterprise software ecosystem |
| **C** | Python Programming and Software Engineering | S1 | 3 | 105 | Python from zero to intermediate; OOP, design and code quality; data structures and algorithms |
| **D** | Linux Systems, Git and the Developer Toolchain | S1 | 2 | 45 | Ubuntu command line, permissions, processes, shell scripting; Git/GitHub collaborative workflows |
| **E** | Databases, SQL and Data Engineering | S2 | 3 | 80 | Relational theory, SQL from first principles, PostgreSQL engineering, data processing with Python |
| **F** | Web Development: Frontend, Backend and Full-Stack Engineering | S2 | 3 | 95 | HTML/CSS/JavaScript/React, FastAPI backend engineering, full-stack application development |
| **G** | API Engineering and Enterprise System Integration | S2 | 2 | 45 | OpenAPI-first design, API security, resilient clients, CRM/ERP integration, middleware patterns |
| **H** | Mathematics, Statistics and Machine Learning Foundations | S3 | 2 | 60 | The maths behind ML as working intuition; classical ML with scikit-learn |
| **I** | Deep Learning and Computer Vision | S3 | 2 | 55 | PyTorch foundations, training loops, transfer learning, applied computer vision |
| **J** | Generative AI and Large Language Model Engineering | S3 | 2 | 50 | LLM technology stack, prompt engineering, structured outputs, LLM application patterns |
| **K** | Embeddings, Vector Databases and Retrieval-Augmented Generation | S3 | 2 | 55 | Semantic search, pgvector/Chroma/FAISS, building grounded RAG systems |
| **L** | AI Agents, Tool Use and Workflow Automation | S3 | 2 | 50 | Function calling, the agent loop, multi-agent orchestration, MCP, automation |
| **M** | Cloud Computing, Docker and Deployment Engineering | S3 | 3 | 70 | AWS foundations, Docker containerisation, CI/CD pipelines, MLOps |
| **N** | Testing, Security and Production Operations | S3 | 3 | 65 | pytest/QA, AI system evaluation, application security, responsible AI, monitoring and observability |
| **O** | Customer Discovery and Requirements Engineering | S4 | 2 | 40 | Stakeholder interviews, discovery synthesis, requirements, solution scoping |
| **P** | Solution Design, Architecture and Technical Communication | S4 | 2 | 45 | C4 modelling, architecture decision records, documentation, client demos and proposals |
| **Q** | Industry-Specific Enterprise AI Applications | S4 | 2 | 50 | Vertical AI patterns (finance, health, legal, retail…), specialisation studio |
| **R** | Capstone Projects, Portfolio and Career Preparation | S4 | 2 | 100 | End-to-end customer solution delivery, portfolio, career preparation, interview mastery |

---

## The 42 courses

Recommended sequence (the numbers are stable course codes, not just ordinals).

| # | Code | Course title | School | Weeks |
|---|---|---|---|---|
| 1 | A1 | The Forward Deployed Engineer: Role, Industry and Delivery Model | A | 1 |
| 2 | A2 | Professional Working Practices for Customer-Facing Engineers | A | 2 |
| 3 | B1 | How Computers, Operating Systems and the Internet Work | B | 3 |
| 4 | B2 | Computational Thinking, Logic and Problem Solving | B | 4 |
| 5 | B3 | Data Formats, Files and the Enterprise Software Ecosystem | B | 5 |
| 6 | C1 | Python Programming from Beginner to Intermediate | C | 6–8 |
| 7 | C2 | Software Engineering with Python: OOP, Design and Code Quality | C | 9 |
| 8 | C3 | Data Structures, Algorithms and Problem Solving in Python | C | 10 |
| 9 | D1 | Linux Systems and the Command Line for Engineers | D | 11 |
| 10 | D2 | Git, GitHub and Collaborative Development Workflows | D | 12 |
| 11 | E1 | Relational Databases and SQL from First Principles | E | 13 |
| 12 | E2 | PostgreSQL Engineering and Applied Data Modelling | E | 14 |
| 13 | E3 | Data Processing and Engineering with Python | E | 15 |
| 14 | F1 | Frontend Engineering: HTML, CSS, JavaScript and Modern Interfaces | F | 16–17 |
| 15 | F2 | Backend Engineering with Python and FastAPI | F | 18 |
| 16 | F3 | Full-Stack Application Development | F | 19 |
| 17 | G1 | API Engineering: Design, Documentation and Consumption | G | 20 |
| 18 | G2 | Enterprise System Integration and Middleware Patterns | G | 21 |
| 19 | H1 | Mathematics and Statistics for Machine Learning | H | 22 |
| 20 | H2 | Machine Learning Foundations with scikit-learn | H | 23 |
| 21 | I1 | Deep Learning Foundations with PyTorch | I | 24 |
| 22 | I2 | Computer Vision and Applied Deep Learning | I | 25 |
| 23 | J1 | Generative AI Foundations and the LLM Technology Stack | J | 26 |
| 24 | J2 | Prompt Engineering, Structured Outputs and LLM Application Patterns | J | 27 |
| 25 | K1 | Embeddings, Semantic Search and Vector Databases | K | 28 |
| 26 | K2 | Retrieval-Augmented Generation: Building Grounded AI Systems | K | 29 |
| 27 | L1 | AI Agents, Function Calling and Tool-Using Systems | L | 30 |
| 28 | L2 | Agentic Workflows, Multi-Agent Orchestration and Automation | L | 31 |
| 29 | M1 | Cloud Computing Foundations and Architecture | M | 32 |
| 30 | M2 | Docker Containerisation and Cloud Deployment | M | 33 |
| 31 | M3 | CI/CD Pipelines and MLOps Foundations | M | 34 |
| 32 | N1 | Software Testing, Quality Assurance and AI System Evaluation | N | 35 |
| 33 | N2 | Application Security, Privacy and Responsible AI | N | 36 |
| 34 | N3 | Production Operations: Monitoring, Observability and Debugging | N | 37 |
| 35 | O1 | Customer Discovery and Stakeholder Engagement | O | 38 |
| 36 | O2 | Requirements Engineering and Solution Scoping | O | 39 |
| 37 | P1 | Solution Architecture and System Design | P | 40 |
| 38 | P2 | Technical Communication, Documentation and Client Presentation | P | 41 |
| 39 | Q1 | Industry AI Solution Patterns and Vertical Playbooks | Q | 42 |
| 40 | Q2 | Specialisation Studio: Building an Industry AI Solution | Q | 43 |
| 41 | R1 | Capstone Project: End-to-End Customer Solution Delivery | R | 44–47 |
| 42 | R2 | Portfolio, Career Preparation and FDE Interview Mastery | R | 48 |

<details>
<summary><b>Programme technology stack per school</b> (click to expand)</summary>

| School | Primary technologies, libraries and tools |
|---|---|
| A | Slack, Notion/Obsidian, Trello/GitHub Projects, Google Workspace, Markdown, Zoom, GitHub Pages |
| B | Task Manager/Activity Monitor, browser dev tools, hex viewers (HxD/xxd), nslookup/dig, VirtualBox, Wireshark (guided), draw.io, trace tables, pseudocode conventions |
| C | Python 3.12, VS Code + Python extension, pip/PyPI, venv, pathlib, datetime, json, csv, argparse, logging, pdb, dataclasses, typing, Protocols, mypy, Ruff, Black, pyproject.toml |
| D | Ubuntu LTS, GNU Bash, coreutils, chmod/chown/sudo, apt, systemctl, journalctl, OpenSSH, cron, tar/gzip, Git, GitHub |
| E | SQL, SQLite + sqlite3 CLI, DB Browser for SQLite, draw.io ER diagrams, CSV seed datasets, PostgreSQL, psql, pgAdmin, pg_dump/pg_restore, EXPLAIN ANALYZE, psycopg, SQLAlchemy |
| F | HTML5, CSS3, JavaScript (ES2020), Chrome DevTools, VS Code Live Server, React 18, Vite, public JSON APIs, Python 3.12, FastAPI, Uvicorn, Pydantic, SQLAlchemy, curl/HTTPie |
| G | OpenAPI 3, Swagger UI, Redoc, requests, httpx, OAuth 2.0, JWT, Spectral, RabbitMQ, Webhooks |
| H | NumPy, Matplotlib, pandas, Jupyter Notebook, Python math/random/statistics, scikit-learn |
| I | PyTorch, torch.nn, autograd, torchvision, NumPy, Matplotlib, Google Colab + CUDA, tqdm, FastAPI, Pillow |
| J | OpenAI-compatible LLM APIs, Ollama, LiteLLM, tiktoken, httpx, curl, Llama open-weight models, Pydantic, json, re, pytest |
| K | sentence-transformers, NumPy, pgvector, Chroma, FAISS, scikit-learn (PCA, t-SNE, CountVectorizer), OpenAI/Cohere embedding APIs, rank_bm25, LangChain, LlamaIndex |
| L | Python 3.11+, OpenAI-compatible chat APIs, function calling + JSON Schema, Pydantic, MCP, SQLite, Docker, LangGraph (+ checkpointers), FastAPI |
| M | AWS console/CLI, EC2, S3, RDS, VPC + security groups, Bedrock, AWS Pricing Calculator, Docker Engine/CLI, Dockerfile |
| N | pytest, pytest-cov, FastAPI TestClient, requests, Playwright, jsonschema, GitHub Actions, OWASP Top 10, bandit, pip-audit |
| O | Miro, FigJam, Confluence, Dovetail, Google Forms, Otter.ai/Teams transcription, Jira, Balsamiq, GitHub Issues, Google Sheets |
| P | C4 model + Structurizr DSL, Mermaid, PlantUML, MADR templates + adr-tools, OpenAPI, Docker Compose, PostgreSQL, pgvector, Qdrant, MkDocs, Markdown |
| Q | Python + pandas (vertical data profiling), scikit-learn (fraud/risk baselines), LLM APIs with structured outputs, vector databases, PostgreSQL (regulatory data models), FastAPI, pattern-library templates |
| R | FastAPI, PostgreSQL, pgvector, LLM provider APIs, Docker, GitHub Actions, pytest, Grafana, GitHub, Markdown, Hugo, GitHub Pages |

</details>

---

## Prerequisite dependency map

Knowledge flows along these edges, drawn from the prerequisite statements of the master curriculum. Stage bands give the recommended overall order; schools inside a band follow their course sequence.

```mermaid
graph LR
    subgraph S1["Stage S1 — Foundations (270 h)"]
        A["A · FDE Orientation"]
        B["B · Computer Systems"]
        C["C · Python"]
        D["D · Linux & Git"]
    end
    subgraph S2["Stage S2 — Data & Web (220 h)"]
        E["E · Databases & SQL"]
        F["F · Web Development"]
        G["G · APIs & Integration"]
    end
    subgraph S3["Stage S3 — AI & Production (405 h)"]
        H["H · Maths & ML"]
        I["I · Deep Learning"]
        J["J · GenAI & LLMs"]
        K["K · Embeddings & RAG"]
        L["L · Agents"]
        M["M · Cloud & Docker"]
        N["N · Testing & Ops"]
    end
    subgraph S4["Stage S4 — Customer Delivery (235 h)"]
        O["O · Discovery"]
        P["P · Solution Design"]
        Q["Q · Industry AI"]
        R["R · Capstone"]
    end

    A --> B
    A --> C
    B --> C
    B --> E
    C --> E
    B --> F
    C --> F
    D --> F
    E --> F
    C --> G
    E --> G
    F --> G
    C --> H
    H --> I
    H --> J
    I --> J
    F --> J
    E --> K
    H --> K
    J --> K
    G --> L
    J --> L
    K --> L
    D --> M
    F --> M
    C --> N
    F --> N
    J --> N
    K --> N
    M --> N
    A --> O
    F --> P
    G --> P
    J --> P
    K --> P
    M --> P
    O --> P
    K --> Q
    L --> Q
    G --> Q
    N --> Q
    P --> Q
    O --> R
    P --> R
    Q --> R
```

---

## Curriculum progression graphs

**Guided hours by school** (1,130 total). The biggest single investment is Python (School C, 105 h) — the programme's core language — followed by web development (F, 95 h) and the 100-hour capstone school (R).

```mermaid
xychart-beta
    title "Guided hours by school"
    x-axis ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R"]
    y-axis "Guided hours" 0 --> 110
    bar [45, 75, 105, 45, 80, 95, 45, 60, 55, 50, 55, 50, 70, 65, 40, 45, 50, 100]
```

**Stage distribution** — where the 1,130 hours sit:

| Stage | Schools | Guided hours | Share of programme | Programme phase |
|---|---|---|---|---|
| S1 | A B C D | 270 | 23.9% | Weeks 1–12 — foundations |
| S2 | E F G | 220 | 19.5% | Weeks 13–21 — data & web engineering |
| S3 | H I J K L M N | 405 | 35.8% | Weeks 22–37 — AI engineering & production |
| S4 | O P Q R | 235 | 20.8% | Weeks 38–48 — customer delivery & capstone |

---

## Content production pipeline

Content is not written ad hoc. One chapter at a time, it moves through a machine-verified pipeline from the master curriculum to the live platform and the print editions:

```mermaid
flowchart TD
    PDF["Master Curriculum PDF<br/>v1.0 — 04 Dec 2026 (source of truth)"] --> DS["Structured dataset<br/>scripts/curriculum/ (JSON)"]
    DS --> GEN["Chapter generation<br/>every lesson of one chapter, in exact sequence<br/>(typically 3 lessons of full educational text)"]
    GEN --> COV{"Machine coverage check<br/>every topic, subtopic, term, example,<br/>hands-on activity, objective, outcome?"}
    COV -- "gaps found" --> GEN
    COV -- "FULL COVERAGE" --> INT["Platform integration<br/>SPA data parts + backend seed<br/>lesson fda-N, quiz quiz-fda-N,<br/>simplerExample / nextChallenge enrichment"]
    INT --> GATES["Verification gates<br/>114/114 backend tests · sync.py A–D green<br/>catalogue_check 45/45 · headless render,<br/>no page errors, non-blank screenshots"]
    GATES --> DOCS["Document editions<br/>DOCX + PDF per lesson, verified page-by-page"]
    DOCS --> PUSH["Commit & push<br/>staged commits to main"]
    GATES --> PUSH
    PUSH --> PROG["Progress records updated<br/>FDE_Programme_Progress.md + TRACKING.md"]
    PROG -->|"next NEXT instruction"| GEN
```

**How a chapter lands** (the binding workflow, from [`FDE_Programme_Progress.md`](FDE_Programme_Progress.md)):

1. **One chapter per execution** — every lesson of one chapter is generated in a single pass, in the master curriculum's exact sequence. Never skip, reorder, duplicate or merge entries.
2. **Source of truth** — every title, hour, topic, subtopic, term, example, hands-on activity, objective and outcome comes from the master curriculum dataset. Nothing is invented, simplified, rearranged or substituted.
3. **Full coverage, machine-checked** — the coverage checker must print `FULL COVERAGE` (lesson fields + all chapter terms, examples, applications and exercises) before anything is integrated.
4. **Two editions, identical wording** — each unit lands as a platform lesson (SPA data parts + backend seed) and a document edition (DOCX + PDF).
5. **All gates green before "done"** — see [Verification gates](#verification-gates).
6. **Record, then stop** — the progress record is updated, and the pipeline waits for the explicit NEXT instruction.

---

## Assessment architecture

Assessment is continuous, practical and cumulative — every level of the hierarchy carries its own instrument:

| Level | Assessment instrument | Purpose |
|---|---|---|
| Lesson | Hands-on activity + knowledge checks inside the lesson | Immediate practice and feedback |
| Chapter | Chapter exercises (2–4 per chapter) spanning the chapter's lessons | Confirm integrated understanding |
| Module | Practical laboratory / activity set + module competencies checklist | Confirm applied skill |
| Course | 2–4 practical assignments + final assessment (project, presentation or written exam) | Confirm course outcomes |
| Stage | Stage-gate portfolio review — learner presents stage projects and defends engineering decisions | Progression decision |
| Programme | Capstone delivery, documentation package and demo day | Job-readiness evidence |

**Capstone assessment rubric:**

| Dimension | Weight | What is assessed |
|---|---|---|
| Discovery & scoping | 15% | Quality of requirements, stakeholder understanding, scope discipline |
| Solution architecture | 15% | Soundness of design, documented trade-offs, technology choices |
| Implementation quality | 35% | Working software: application, AI features, data and integrations |
| Quality & security | 15% | Test coverage, AI evaluation, security review, responsible-AI practice |
| Delivery & communication | 20% | Deployment, documentation, monitoring story, demo-day presentation |

A learner passes the programme with a complete capstone (**≥ 60% overall, no dimension below 40%**), a portfolio of the seventeen projects, and a stage-gate record signed off across all four stages.

**Project progression ladder:** seventeen graded projects (P01–P17) anchor the portfolio. Each is scoped so it can be completed with the skills taught up to that point, and each adds one more dimension of professional realism — code review, client briefs, evaluation, deployment — until the capstone replicates a complete customer engagement from discovery to demo day.

---

## Progress status

Live status of 2026-master content generation (authoritative record: [`FDE_Programme_Progress.md`](FDE_Programme_Progress.md)):

**Progress chart** — regenerated from the completed-ledger rows and the curriculum dataset by [`scripts/progress/progress_chart.py`](scripts/progress/progress_chart.py) (zero hardcoded progress numbers; re-run after every completed chapter):

![Content-generation progress chart](scripts/progress/progress_chart.png)

| Chapter | Lessons | Platform lessons | Status |
|---|---|---|---|
| A1-C01 — Defining the Forward Deployed Engineer Role and Its Origins | 3 | `fda-1` … `fda-3` | Complete — generated, integrated, verified |
| A1-C02 — A Day in the Life of a Forward Deployed Engineer | 3 | `fda-4` … `fda-6` | Complete — generated, integrated, verified |
| A1-C03 — FDE Deliverables and Adjacent Roles: SWE, Data Scientist and Consultant | 3 | `fda-7` … `fda-9` | Complete — generated, integrated, verified |
| A1-C04 — Mapping the AI Solutions Industry: Providers, Platforms and Services | 3 | `fda-10` … `fda-12` | Complete — generated, integrated, verified |
| A1-C05 — How Enterprises Adopt AI: Stages, Barriers and Value | 3 | `fda-13` … `fda-15` | Complete — generated, integrated, verified |
| A1-C06 — Buyers, Users and Stakeholders in Enterprise AI Purchases | 3 | `fda-16` … `fda-18` | Complete — generated, integrated, verified |
| A1-C07 — The Programme Roadmap: Stages, Schools and Portfolio-First Learning | 4 | `fda-19` … `fda-22` | Complete — generated, integrated, verified |
| A1-C08 — Building a Personal Study System That Survives 48 Weeks | 3 | `fda-23` … `fda-25` | Complete — generated, integrated, verified — **Course A1 complete (25 of 25)** |
| A2-C01 — Writing Emails and Status Updates That Customers Read | 4 | `fdb-1` … `fdb-4` | Complete — generated, integrated, verified |
| A2-C02 — Meeting Preparation, Notes and Action-First Follow-Up | 4 | `fdb-5` … `fdb-8` | Complete — generated, integrated, verified |
| A2-C03 — Engineer Documentation: Runbooks, READMEs and Knowledge Habits | 3 | `fdb-9` … `fdb-11` | Complete — generated, integrated, verified — **module A2-M01 complete** |
| A2-C04 — The Consulting Mindset: Expectations, Trust and Difficult Conversations | 3 | `fdb-12` … `fdb-14` | Complete — generated, integrated, verified — **module A2-M02 opens** |
| A2-C05 — Delivery Teams, Remote Collaboration and Time Management | 3 | `fdb-15` … `fdb-17` | Complete — generated, integrated, verified |
| A2-C06 — Feedback, Ethics and Your First 90 Days | 3 | `fdb-18` … `fdb-20` | Complete — generated, integrated, verified — **module A2-M02 complete, Course A2 complete (20 of 20), School A complete (45 of 45 — the programme's first finished school)** |
| … 274 more chapters | 943 | — | Pending, in master-curriculum order |

**Position:** 45 of 988 lessons (4.6%) · 14 of 288 chapters · 5 of 109 modules complete · 45 of 1,130 guided hours · **School A complete at 45 of 45** (Course A1 25 of 25 + Course A2 20 of 20) — next entry B1-C01-L01 (Course B1 opens).

**Platform integration state:** 79 seeded lessons + 79 quizzes (34 foundation-track + 45 new-curriculum), SPA rebuilt (40-chunk split deployment, ~2.0 MB, regenerated byte-for-byte from sources by `scripts/spa/`), 114/114 backend tests green, SPA↔source drift checks green (`sync.py` A/C/D — B inherited-superseded by the `scripts/spa/` build since Round 74), catalogue_check 45/45, full syllabus-coverage verification passing for every delivered chapter.

---

## Repository map

| Path | Contents |
|---|---|
| [`FDE_Programme_Progress.md`](FDE_Programme_Progress.md) | **The progress record** for 2026-master content generation — read before any new round |
| [`TRACKING.md`](TRACKING.md) | Curriculum tracker for the foundation track: the `s/c/m/ch` code system (schools `s1`–`s7`) with per-module production status |
| [`curriculum/`](curriculum/) | **The 2026 master curriculum tree** — 18 Schools · 42 Courses · 109 Modules · 288 Chapters; navigate School → Course → Module → Chapter → Lesson, every index README links down one level and every produced lesson ships its full text as `.md` in the chapter folder (School A complete: 45 lessons + B1-C01: 3) |
| [`foundation-track/`](foundation-track/) | **The 2025–26 foundation track** — School A (Mathematics and Digital Foundations), Courses 1–10 with module folders; every published chapter (109 of Courses 1–5) carries its full lesson text as `.md` next to the DOCX/PDF editions, linked from the module README |
| [`foundation-track/Course_01_Computer_Literacy_and_Digital_Fundamentals/`](foundation-track/Course_01_Computer_Literacy_and_Digital_Fundamentals/) | Complete Course 1 package: the 12 MB book (DOCX/PDF), per-module chapter editions, `SHA256SUMS.txt` |
| [`download/fde-academy-backend/`](download/fde-academy-backend/) | The deployable backend: `src/`, 12 migrations (50 tables + 5 views), `seed/content.json`, `test/` (114 tests), `ops/deploy.sh`, `docs/` (12 documents incl. ARCHITECTURE, API, SCHEMA, SECURITY, DEPLOYMENT), Vercel serverless entry (`api/` + `vercel.json`) |
| [`download/fde-book-pipeline/`](download/fde-book-pipeline/) | Book production pipeline: curriculum → print editions (`build.py`, `publish.py`, `pipeline/`, output in `dist/`) |
| [`download/fde_projects/`](download/fde_projects/) | Project Handbook companion: datasets and per-level project source code |
| [`download/fde_design/`](download/fde_design/) | Website design sources: wireframes, diagrams, embed assets |
| [`scripts/web/`](scripts/web/) | Canonical SPA sources (`core.js`, `data1–9.js`, `views1–3.js`, `bridge.js`) + `build.py` + `sync.py` (4 drift checks) — see [`scripts/web/README.md`](scripts/web/README.md) |
| [`scripts/spa/`](scripts/spa/) | Split-deployment build system: `manifest.json` + `build.mjs` assemble `public/index.html` + `public/app/*.js` byte-for-byte reproducibly from the pinned legacy build, the 2026 patches, the glue and the authored lesson texts — the deployment regenerates from sources on every push |
| [`scripts/fde_programme/`](scripts/fde_programme/) | 2026-master chapter generation: lesson texts (`fda2_lesson.js` onward), coverage checkers, render checkers, seed updaters, per-chapter integration scripts |
| [`scripts/curriculum/`](scripts/curriculum/) | The structured master-curriculum dataset (`curriculum.json`, `courses/*.json`, per-school builders) — byte-for-byte the source of the master PDF |
| [`scripts/progress/`](scripts/progress/) | Content-generation progress chart: `progress_chart.py` reads the ledger + curriculum dataset (zero hardcoded numbers) and renders the README-embedded `progress_chart.png` |
| [`scripts/counts_db.mjs`](scripts/counts_db.mjs), [`scripts/counts_spa.mjs`](scripts/counts_spa.mjs) | Content-verification scripts (pristine-seed SQL counts vs the SPA's offline copy) |
| [`download/`](download/) | All deliverables: 6 books + workbooks, reports, catalogues, inventories, built frontend artifacts, `worklog.md` (round-by-round handover log) |
| [`audit/`](audit/) | QA evidence from the audit round (findings JSON, E2E journey logs) |

---

## Quickstart

**Backend + full stack (local reference deployment):**

```bash
cd download/fde-academy-backend
npm ci              # installs dev dependencies only (PGlite etc.)
npm test            # 114 tests; each file gets a pristine in-memory PostgreSQL
bash ops/deploy.sh  # PGlite + migrate + seed + publish books, then serve
```

Open the served `public/index.html` (the SPA).

**Frontend workflow** (canonical sources are in `scripts/web/` — never edit the built HTML):

```bash
python3 scripts/web/build.py    # rebuilds BOTH artifact copies
python3 scripts/web/sync.py     # 4 integrity checks — must stay green
```

**Requirements:** Node.js 22.x (engines-pinned; suite also passes on 24), npm, Python 3 (frontend workflow scripts), PostgreSQL 13+ only for production mode — development and tests use embedded PGlite, no server needed.

---

## Verification gates

Every content round must pass all of these before it is marked complete:

| Gate | Command / check | Expected |
|---|---|---|
| Backend suite | `FDE_DB=pglite npm test` | 114/114 (lesson/quiz counts asserted) |
| SPA ↔ sources drift | `python3 scripts/web/sync.py` | Checks A–D all green |
| Catalogue integrity | `python3 scripts/web/catalogue_check.py` | 45/45 entries |
| Content coverage | `scripts/fde_programme/coverage_check_cNN.py` | `FULL COVERAGE` |
| Render check | `scripts/fde_programme/lesson_render_check_cNN.py` (headless Chromium) | All lesson pages render, no page errors, non-blank screenshots |
| Document editions | docgen + `verify_pdf.py` | Page-by-page verification, no placeholders |
| DB ↔ SPA counts | `scripts/counts_db.mjs` + `scripts/counts_spa.mjs` | Identical |

---

## Curriculum generations

This repository carries two curriculum generations, and both are live:

1. **The 2025–26 foundation track** (built first): 18 stages, 34 lessons with machine-verified knowledge checks, 5 topic tests and a mock exam, 6 print-edition books, 15 portfolio projects, interactive maths/coding labs. Tracked by [`TRACKING.md`](TRACKING.md) using the `s/c/m/ch` code system (schools `s1`–`s7`). Course 1 (Computer Literacy) is fully published in [`foundation-track/Course_01_Computer_Literacy_and_Digital_Fundamentals/`](foundation-track/Course_01_Computer_Literacy_and_Digital_Fundamentals/).
2. **The 2026 master curriculum** (current source of truth): 18 schools A–R, 42 courses, 988 lessons — described above, being generated chapter by chapter into the same platform. New-curriculum schools A–G map to platform school key `S` (stage `ps1` = Stage S1); course ids are `fde_a1`, `fde_a2`, …; lesson ids follow a per-course prefix (`fda-N` for Course A1, `fdb-N` for Course A2, …) with quiz codes `quiz-fda-N` / `quiz-fdb-N`.

The platform was audited and recovered as of 2026-11-26; the tested Vercel adapter landed 2026-11-30 with the suite re-verified before push. Known open items are listed in the latest entry of [`download/worklog.md`](download/worklog.md).

---

## Content workflow rules

For anyone contributing curriculum content (binding — see [`FDE_Programme_Progress.md`](FDE_Programme_Progress.md) for the full text):

- **One chapter per execution**, every lesson in the master curriculum's exact sequence — never skip, reorder, duplicate or merge.
- **The master curriculum is the only source of truth** for titles, hours, topics, terminology, examples, activities, objectives and outcomes.
- **Full coverage, no placeholders** — every topic and subtopic of the unit's syllabus entry; generic summaries are not acceptable.
- **Two editions per unit** with identical wording: platform lesson + document edition.
- **All verification gates green** before a unit is marked complete.
- **Update the progress records, then stop** and wait for the explicit NEXT instruction.
