# FDE Academy — Curriculum Tracking

The single source of truth for tracking the whole curriculum with short codes:
**schools `s1…s7`, courses `c1, c2…`, modules `m1, m2…`, chapters `ch1, ch2…`,
lessons `l1, l2…`**. Every unit of the programme has exactly one code path, e.g.
`s1-c2-m3-ch5` = School 1, Course 2, Module 3, Chapter 5.

Update this file in the same commit as any curriculum change (new chapter
generated, course opened, status changed). Codes are permanent: once assigned,
a code never moves to different content.

---

## 1. The code system

| Layer | Code | Scope | Count |
|---|---|---|---|
| School | `s1`–`s7` | global, one per school | 7 |
| Course | `c1, c2, …` | **within each school** (restarts per school) | 51 numbered + Start Here |
| Module | `m1, m2, …` | within the course | varies |
| Chapter | `ch1, ch2, …` | within the module | varies |
| Lesson | `l1, l2, …` | within the chapter | varies |

**Full path example** — `s1-c2-m3-ch5`:

> s1 = School A (Mathematics and Digital Foundations) → c2 = Course 2
> (Foundation Mathematics) → m3 = Module 3 (Fractions) → ch5 = Chapter 5
> (Comparing Fractions).

**How the codes map onto the identifiers already in use:**

| This tracker | Catalogue code | Internal id | Stage | Book/deliverable prefix |
|---|---|---|---|---|
| `s1-c1` | A1 | `lit1` | Stage 1 | `FDE_Academy_C1_M*_Ch*` |
| `s1-c2` | A2 | `fm` | Stage 2 | `FDE_Academy_C2_M*_Ch*` |
| `s1-c3` | A3 | `algebra` | Stage 3 | `FDE_Academy_C3_M*_Ch*` |
| `s1-c4` | A4 | `logic` | Stage 4 | `FDE_Academy_C4_M*_Ch*` |
| `s1-c5` | A5 | `ps` | Stage 5 | `FDE_Academy_C5_M*_Ch*` |
| `s1-c6` … `s1-c9` | A6 … A9 | `graphs`, `stat1`, `lin1`, `calc1` | Stage 5 | courses 6–9 (not opened) |
| `s2-c1` … `s2-c6` | B1 … B6 | `ct1`, `py1`, `oop1`, `algo1`, `tools1`, `cs1` | Stages 6–8 | — |
| `s3-c1` … `s3-c8` | C1 … C8 | `web1`, `prog1`, `react1`, `api1`, `auth1`, `db1`, `swe1`, `sec1` | Stages 9–11 | — |
| `s4-c1` … `s4-c6` | D1 … D6 | `net1`, `cloud1`, `docker1`, `ops1`, `sysd1`, `obs1` | Stages 12–13 | — |
| `s5-c1` … `s5-c4` | E1 … E4 | `da1`, `bi1`, `de1`, `dq1` | Stage 14 | — |
| `s6-c1` … `s6-c10` | F1 … F10 | `ml1`, `mlp1`, `dl1`, `cvnlp1`, `ai1`, `gen1`, `rag1`, `ag1`, `eth1`, `pev1` | Stages 15–16 | — |
| `s7-c1` … `s7-c8` | G1 … G8 | `fde1`, `fde2`, `fde3`, `ent1`, `sa1`, `deploy1`, `pm1`, `career1` | Stages 17–18 | — |
| `s1-c0` | — (unnumbered) | `start` | Stage 1 | the orientation front door |
| `s1-c10` | — (companion) | Project Handbook | all stages | the portfolio companion book |

Notes:

- In this document **`sN` always means SCHOOL N**. The platform's internal stage
  ids (`s1`–`s18` in `scripts/web/data1.js`) are delivery *stages* and are
  always written out as "Stage 1–18" here to avoid confusion.
- School A's book programme is "Course 1 of 10 … Course 10 of 10" in the client
  brief — `s1-c1`…`s1-c10` match those numbers exactly, and courses 1–9 match
  catalogue codes A1–A9 in the same order.
- Deliverable file names already follow this scheme:
  `FDE_Academy_C1_M2_Ch3_…` = `s1-c1-m2-ch3`.

### Status vocabulary

Two independent layers are tracked:

| Layer | Statuses | Meaning |
|---|---|---|
| Platform (interactive site) | `published` / `in progress` / `planned` | verified interactive content on the deployed academy |
| Book programme (print editions) | `done` / `pending` / `not opened` | 16-section house-format chapters generated to DOCX+PDF |

A course can be `published` on the platform (short distilled interactive
version) while its full book is still being written — the layers are tracked
separately below.

---

## 2. Programme status at a glance (2026-12-08)

| | Count | Detail |
|---|---|---|
| Schools | 7 | s1–s7 (A–G) |
| Courses in catalogue | 52 | 51 numbered (A1–G8) + Start Here |
| Platform `published` | 6 | s1-c0, s1-c2, s1-c3, s1-c4, s1-c5, s1-c6 |
| Platform `in progress` | 5 | s1-c1, s3-c2, s6-c5, fde_a1, fde_a2 (2026 track) |
| Platform `planned` | 44 | of which 12 have no authored syllabus yet |
| Book chapters generated (s1, courses 1–5) | **109** | C1 38/38 · C2 15/58 · C3 6/57 · C4 11/33 · C5 39/39 |
| Book chapters remaining in opened courses | 116 | C2 43 · C3 51 · C4 22 |
| Book courses not yet opened | 5 | s1-c6 … s1-c10 |

**Book programme scoreboard (School A):**

| Course | Code | Modules | Chapters | Done | Status |
|---|---|---|---|---|---|
| Course 1 — Computer Literacy | `s1-c1` | 6 | 38 | 38 | **complete** (single-volume book compiled) |
| Course 2 — Foundation Mathematics | `s1-c2` | 9 | 58 | 15 | in production (m1, m2 done) |
| Course 3 — Algebra | `s1-c3` | 8 | 57 | 6 | in production (m1 done) |
| Course 4 — Logic, Sets and Proof | `s1-c4` | 5 | 33 | 11 | in production (m1, m2 done) |
| Course 5 — Mathematical Problem Solving | `s1-c5` | 6 | 39 | 39 | **complete** (closed Round 69) |
| Course 6 — Graphs and Networks | `s1-c6` | — | — | 0 | not opened |
| Course 7 — Probability and Statistics | `s1-c7` | — | — | 0 | not opened |
| Course 8 — Linear Algebra for AI | `s1-c8` | — | — | 0 | not opened |
| Course 9 — Calculus for AI (optional) | `s1-c9` | — | — | 0 | not opened |
| Course 10 — FDE Project Handbook | `s1-c10` | — | — | 0 | companion, not opened |

Standing debts (from the worklog): C2 m2 cross-reference remap to the new m1
chapter numbering + C2 single-volume book compile; course maps exist only for
c2–c5 (`scripts/{fm,al,lg,ps}_course*_map.json`).

---

## 3. s1 — School A: Mathematics and Digital Foundations

> Stages 1–5 · catalogue letter A · the production school. Course-level codes
> `s1-c0` … `s1-c10`.

### s1-c0 — Start Here: Study Skills & Orientation

Platform `published` · 1 module · 1 chapter · 3 lessons · 1 h.
`m1 Getting ready → ch1 Orientation` (l1 What is an FDE? · l2 How to study
here · l3 A tour of the platform).

### s1-c1 — Computer Literacy and Digital Fundamentals (A1, `lit1`)

Platform `in progress` (textbook complete; interactive lessons being entered
module by module). Book **complete**: 6 modules, 38 chapters, 114 lessons —
compiled as the 992-page single-volume Course 1 book.

| Module | Chapters | Titles (ch1, ch2, …) |
|---|---|---|
| `m1` Getting to Know Computers | 5 ✓ | What Is a Computer? · Why Do We Use Computers? · How Does a Computer Work? · Input, Processing, Output and Storage · Different Types of Computers |
| `m2` Understanding Computer Hardware | 6 ✓ | What Is Computer Hardware? · The CPU: The Brain of the Computer · Understanding RAM and Memory · Hard Drives, SSDs and Storage · Input Devices and Output Devices · Ports, Cables and Other Computer Parts |
| `m3` Understanding Software | 5 ✓ | What Is Software? · System Software and Application Software · What Is an Operating System? · How Windows and Linux Work · Installing, Updating and Removing Applications |
| `m4` Working with Files and Folders | 7 ✓ | What Is a File? · What Is a Folder? · Creating and Organising Folders · File Names, Extensions and File Types · Copying, Moving, Renaming and Deleting Files · Understanding File Paths · Backups and File Recovery |
| `m5` Understanding the Internet | 8 ✓ | What Is the Internet? · What Is the World Wide Web? · Websites and Web Browsers · Understanding Web Addresses (URLs) · Searching for Information Online · Uploading and Downloading Files · Email and Online Communication · Cloud Storage and Online Collaboration |
| `m6` Digital Safety and Productivity | 7 ✓ | Creating Strong Passwords · Understanding Two-Factor Authentication · Online Scams, Phishing and Malware · Protecting Personal Information · Safe Software Installation and Updates · Digital Documents and Productivity Tools · Introduction to the Command Line |

### s1-c2 — Foundation Mathematics (A2, `fm`)

Platform `published` (distilled interactive course: m1 Numbers and operations ·
m2 Ratios, percentages and money — 6 lessons). Book in production: 9 modules,
58 chapters, 15 done.

| Module | Chapters | Status | Titles (ch1, ch2, …) |
|---|---|---|---|
| `m1` Understanding Numbers | 7 | **done** (re-authored R58) | What Are Numbers? · Natural Numbers and Whole Numbers · Integers: Positive and Negative Numbers · Rational and Irrational Numbers · Real Numbers · Number Lines and Comparing Numbers · Place Value and Rounding |
| `m2` Basic Arithmetic | 8 | **done** (R57; cross-ref remap pending) | Addition · Subtraction · Multiplication · Division · Understanding Factors and Multiples · Prime and Composite Numbers · Order of Operations (BODMAS) · Estimation and Mental Mathematics |
| `m3` Fractions | 8 | pending | What Is a Fraction? · Numerators and Denominators · Types of Fractions · Equivalent Fractions · Comparing Fractions · Adding and Subtracting Fractions · Multiplying and Dividing Fractions · Converting Fractions into Other Forms |
| `m4` Decimals | 7 | pending | Understanding Decimal Numbers · Decimal Place Value · Comparing Decimals · Adding and Subtracting Decimals · Multiplying and Dividing Decimals · Converting Fractions and Decimals · Rounding Decimal Numbers |
| `m5` Percentages | 7 | pending | What Is a Percentage? · Converting Fractions into Percentages · Converting Decimals into Percentages · Finding a Percentage of a Number · Percentage Increase and Decrease · Discounts, Profit and Loss · Percentage Change in Real-Life Problems |
| `m6` Ratios and Proportions | 7 | pending | What Is a Ratio? · Writing and Simplifying Ratios · Comparing Ratios · Understanding Proportions · Direct Proportion · Inverse Proportion · Solving Real-Life Ratio Problems |
| `m7` Powers and Roots | 7 | pending | Understanding Powers and Exponents · Multiplying Powers · Dividing Powers · Zero and Negative Exponents · Square Roots · Cube Roots · Scientific Notation |
| `m8` Measurements and Units | 8 | pending | Understanding Units of Measurement · Length, Distance and Height · Mass and Weight · Time and Temperature · Area and Perimeter · Volume · Converting Measurement Units · Understanding Digital Storage Units: KB, MB, GB and TB |
| `m9` Mathematical Problem Solving | 6 | pending | Understanding Word Problems · Identifying Important Information · Choosing the Correct Mathematical Operation · Solving Multi-Step Problems · Checking and Estimating Answers · Applying Mathematics to Everyday Situations |

### s1-c3 — Algebra: From Expressions to Quadratics (A3, `algebra`)

Platform `published` (distilled: m1 Expressions and patterns · m2 Equations and
graphs — 4 lessons). Book in production: 8 modules, 57 chapters, 6 done.

| Module | Chapters | Status | Titles (ch1, ch2, …) |
|---|---|---|---|
| `m1` Introduction to Algebra | 6 | **done** (R59) | What Is Algebra? · Why Do We Need Algebra? · Understanding Variables · Constants and Coefficients · Terms in Algebra · Writing Simple Algebraic Expressions |
| `m2` Working with Expressions | 8 | pending | Understanding Algebraic Expressions · Like and Unlike Terms · Simplifying Expressions · Adding Algebraic Expressions · Subtracting Algebraic Expressions · Multiplying Expressions · Dividing Simple Expressions · The Distributive Property |
| `m3` Understanding Equations | 7 | pending | What Is an Equation? · Understanding the Equals Sign · Solving One-Step Equations · Solving Two-Step Equations · Solving Multi-Step Equations · Equations with Variables on Both Sides · Solving Equations from Word Problems |
| `m4` Inequalities | 6 | pending | What Is an Inequality? · Understanding Inequality Symbols · Solving Simple Inequalities · Solving Multi-Step Inequalities · Representing Inequalities on a Number Line · Real-Life Uses of Inequalities |
| `m5` Coordinate Geometry and Graphs | 7 | pending | Understanding the Coordinate Plane · The X-Axis and Y-Axis · Ordered Pairs · Plotting Points · Understanding Straight-Line Graphs · Slope and Intercepts · Graphing Linear Equations |
| `m6` Functions and Relationships | 7 | pending | What Is a Function? · Input and Output · Function Notation · Domain and Range · Tables and Graphs of Functions · Linear Functions · Understanding Different Types of Relationships |
| `m7` Powers and Polynomials | 6 | pending | Understanding Algebraic Powers · Introduction to Polynomials · Monomials, Binomials and Trinomials · Adding and Subtracting Polynomials · Multiplying Polynomials · Factorising Simple Expressions |
| `m8` Quadratic Expressions and Equations | 10 | pending | What Is a Quadratic Expression? · Understanding Quadratic Equations · Expanding Simple Quadratic Expressions · Factorising Quadratics · Solving Quadratic Equations by Factorisation · Solving Quadratics by Completing the Square · The Quadratic Formula · Understanding the Discriminant · Graphs of Quadratic Functions · Real-Life Applications of Quadratic Equations |

### s1-c4 — Logic, Sets and Proof (A4, `logic`)

Platform `published` (distilled: m1 Statements and truth · m2 Proof techniques
— 4 lessons). Book in production: 5 modules, 33 chapters, 11 done. (Proof
modules beyond the client's 5-module list are expected in a later brief.)

| Module | Chapters | Status | Titles (ch1, ch2, …) |
|---|---|---|---|
| `m1` Foundations of Logic | 5 | **done** (R60) | What Is Logic? · What Is a Statement? · Propositions and Their Truth Values · Simple and Compound Statements · Negation: Making a Statement Negative |
| `m2` Logical Operations | 6 | **done** (R71) | Logical AND (Conjunction) · Logical OR (Disjunction) · Logical NOT (Negation) · Exclusive OR (XOR) · Combining Logical Operations · Understanding Boolean Values |
| `m3` Truth Tables and Logical Equivalence | 6 | pending | What Is a Truth Table? · Building Truth Tables · Truth Tables for AND, OR and NOT · Truth Tables for Compound Statements · Understanding Logical Equivalence · Basic Laws of Boolean Logic |
| `m4` Conditional Statements and Quantifiers | 7 | pending | Conditional Statements: If and Then · Converse, Inverse and Contrapositive · Biconditional Statements · Necessary and Sufficient Conditions · Universal Quantifiers · Existential Quantifiers · Negating Statements with Quantifiers |
| `m5` Introduction to Sets | 9 | pending | What Is a Set? · Elements and Set Notation · Empty Sets and Universal Sets · Subsets and Proper Subsets · Union of Sets · Intersection of Sets · Difference and Complement of Sets · Venn Diagrams · Cartesian Products |

### s1-c5 — Mathematical Problem Solving (A5, `ps`)

Platform `published` (distilled: m1 Problem-solving method · m2 Modelling and
estimation — 4 lessons). Book **complete** (closed Round 69): 6 modules,
39 chapters.

| Module | Chapters | Status | Titles (ch1, ch2, …) |
|---|---|---|---|
| `m1` Understanding Problems | 6 | **done** (R61) | What Is a Problem? · Understanding What a Question Is Asking · Identifying Known and Unknown Information · Identifying Constraints · Breaking a Large Problem into Smaller Parts · Representing Problems with Words, Tables and Diagrams |
| `m2` Basic Problem-Solving Strategies | 7 | **done** (R63) | Choosing the Correct Mathematical Operation · Solving Problems Step by Step · Working Backwards · Drawing Diagrams · Making Tables · Using Estimation · Trying Simple Cases |
| `m3` Patterns and Mathematical Reasoning | 7 | **done** (R65) | What Is a Pattern? · Number Patterns · Understanding Sequences · Arithmetic Sequences · Geometric Sequences · Finding Missing Values · Recognizing Rules and Relationships |
| `m4` Logical and Structured Problem Solving | 6 | **done** (R66) | Breaking Problems into Smaller Steps · Identifying Relationships · Comparing Possible Solutions · Making Decisions Using Conditions · Solving Problems with Multiple Constraints · Choosing an Efficient Solution |
| `m5` Checking and Improving Solutions | 6 | **done** (R67) | Checking Mathematical Answers · Finding and Correcting Mistakes · Understanding Common Reasoning Errors · Estimating Before Calculating · Comparing Different Solution Methods · Explaining Why a Solution Works |
| `m6` Introduction to Mathematical Modelling | 7 | **done** (R69) | What Is a Mathematical Model? · Turning Everyday Problems into Mathematics · Choosing Variables and Assumptions · Building Simple Mathematical Relationships · Solving a Model · Checking Whether the Model Makes Sense · Understanding the Limits of a Model |

### s1-c6 … s1-c10 — not yet opened

| Code | Course | Platform status | Book |
|---|---|---|---|
| `s1-c6` (A6, `graphs`) | Graphs and Networks | `published` (distilled interactive: m1 Graphs and paths · m2 Flows and networks) | course 6 — not opened |
| `s1-c7` (A7, `stat1`) | Probability and Statistics | `planned` (authored syllabus: 2 modules / 4 chapters) | course 7 — not opened |
| `s1-c8` (A8, `lin1`) | Linear Algebra for AI | `planned` (syllabus pending) | course 8 — not opened |
| `s1-c9` (A9, `calc1`) | Calculus for AI and Optimisation | `planned`, optional (syllabus pending) | course 9 — not opened |
| `s1-c10` | FDE Project Handbook | companion resource (projects P1–P7) | course 10 — not opened |

---

## 4. s2–s7 — the catalogue schools

All courses below are in the approved 51-course catalogue
(`scripts/web/data1.js`, database migration 0011). Platform statuses as of
2026-12-07; book production has not started outside School A. "Syllabus"
shows the authored module plan (module → chapters) that future authoring
rounds will expand; `pending` = syllabus awaiting approval.

### s2 — School B: Programming and Computer Science (Stages 6–8)

| Code | Catalogue | Course | Platform | Hours | Syllabus |
|---|---|---|---|---|---|
| `s2-c1` | B1 | Computational Thinking and Problem Solving | planned | 20 | m1 Decomposition and patterns (2ch) · m2 Algorithms on paper (2) |
| `s2-c2` | B2 | Python Programming — Beginner to Advanced | planned | 85 | m1 Python from zero (2) · m2 Real little programs (2) · m3 Files and data (2) · m4 Automation (2) |
| `s2-c3` | B3 | Object-Oriented Programming and Software Design | planned | — | pending |
| `s2-c4` | B4 | Data Structures and Algorithms | planned | 30 | m1 Searching and sorting (2) · m2 Structures and cost (2) |
| `s2-c5` | B5 | Git, GitHub, Linux and Developer Tools | planned | 25 | m1 The terminal (2) · m2 Version control (2) |
| `s2-c6` | B6 | Computer Architecture and Operating Systems | planned | 35 | m1 Inside the machine (2) · m2 The connected machine (2) |

### s3 — School C: Full-Stack Software Engineering (Stages 9–11)

| Code | Catalogue | Course | Platform | Hours | Syllabus |
|---|---|---|---|---|---|
| `s3-c1` | C1 | HTML, CSS and Web Fundamentals | planned | 45 | m1 How the web works (2ch) · m2 Interactive pages (2) |
| `s3-c2` | C2 | JavaScript and TypeScript | **in progress** | 3 | m1 First programs (1) · m2 Loops and functions (1) — live |
| `s3-c3` | C3 | Frontend Development with React | planned | — | pending |
| `s3-c4` | C4 | Backend Development with Python and FastAPI | planned | 45 | m1 Servers and routes (2) · m2 Real services (2) |
| `s3-c5` | C5 | APIs, HTTP, Authentication and Integrations | planned | 40 | m1 Accounts (2) · m2 Permissions (1) · m3 Talking systems (2) · m4 When it breaks (1) |
| `s3-c6` | C6 | SQL, PostgreSQL and Database Engineering | planned | 35 | m1 Relational thinking (2) · m2 Design and safety (2) |
| `s3-c7` | C7 | Software Engineering, Testing and Debugging | planned | 35 | m1 Testing (2) · m2 Quality habits (2) |
| `s3-c8` | C8 | Application Security Fundamentals | planned | 20 | m1 Thinking like a defender (2) · m2 Hardening (2) |

### s4 — School D: Networks, Cloud and Production Engineering (Stages 12–13)

| Code | Catalogue | Course | Platform | Hours | Syllabus |
|---|---|---|---|---|---|
| `s4-c1` | D1 | Computer Networking and Internet Protocols | planned | 25 | m1 The connection (2ch) · m2 Diagnosis (2) |
| `s4-c2` | D2 | Cloud Computing — AWS, Azure and GCP | planned | 30 | m1 The cloud shape (2) · m2 Running there (2) |
| `s4-c3` | D3 | Docker and Containerisation | planned | — | pending |
| `s4-c4` | D4 | DevOps, CI/CD and Infrastructure as Code | planned | 30 | m1 Pipelines (2) · m2 Recovery (2) |
| `s4-c5` | D5 | System Design and Distributed Systems | planned | — | pending |
| `s4-c6` | D6 | Monitoring, Reliability and Production Operations | planned | 20 | m1 Seeing the system (2) · m2 When it burns (1) |

### s5 — School E: Data Engineering and Analytics (Stage 14)

| Code | Catalogue | Course | Platform | Hours | Syllabus |
|---|---|---|---|---|---|
| `s5-c1` | E1 | Data Analysis with Python | planned | — | pending |
| `s5-c2` | E2 | Data Visualisation and Business Intelligence | planned | 20 | m1 Designing for decisions (2ch) · m2 Trusted numbers (2) |
| `s5-c3` | E3 | Data Engineering and ETL Pipelines | planned | 30 | m1 Mess is normal (2) · m2 Pipelines (2) |
| `s5-c4` | E4 | Data Warehousing, Data Quality and Governance | planned | 45 | m1 Analytical SQL (2) · m2 Trustworthy reporting (2) · m3 Trust as engineering (2) · m4 Agreements (1) |

### s6 — School F: Artificial Intelligence and AI Engineering (Stages 15–16)

| Code | Catalogue | Course | Platform | Hours | Syllabus |
|---|---|---|---|---|---|
| `s6-c1` | F1 | Machine Learning Foundations | planned | 40 | m1 Learning from data (2ch) · m2 Discipline (2) |
| `s6-c2` | F2 | Practical Machine Learning with Scikit-learn | planned | — | pending |
| `s6-c3` | F3 | Deep Learning and Neural Networks | planned | 30 | m1 Neurons and layers (2) · m2 In practice (2) |
| `s6-c4` | F4 | Computer Vision and Natural Language Processing | planned | — | pending |
| `s6-c5` | F5 | Generative AI and Large Language Models | **in progress** | 2 | m1 Grounded assistants (1) · m2 Evaluation (1) — live |
| `s6-c6` | F6 | Prompt Engineering and Structured Outputs | planned | 25 | m1 The model (2) · m2 Engineering with them (2) |
| `s6-c7` | F7 | Embeddings, Vector Databases and RAG | planned | 35 | m1 Retrieval (2) · m2 Grounded generation (2) |
| `s6-c8` | F8 | AI Agents, Tools and Workflow Orchestration | planned | 25 | m1 Tools (2) · m2 Guardrails (2) |
| `s6-c9` | F9 | LLM Evaluation, AI Safety and Guardrails | planned | 15 | m1 Data protection (2) · m2 Responsibility (1) |
| `s6-c10` | F10 | Production AI Engineering and LLMOps | planned | 25 | m1 Evaluation (2) · m2 Production (2) |

### s7 — School G: Forward Deployed Engineering and Professional Practice (Stages 17–18)

| Code | Catalogue | Course | Platform | Hours | Syllabus |
|---|---|---|---|---|---|
| `s7-c1` | G1 | Business Analysis and Customer Discovery | planned | 32 | m1 Listening (2ch) · m2 Framing (2) · m3 The customer's money (2) |
| `s7-c2` | G2 | Requirements Engineering and Problem Definition | planned | 15 | m1 Scope (2) · m2 Agreement (1) |
| `s7-c3` | G3 | Technical Communication and Client Collaboration | planned | 30 | m1 Showing (2) · m2 Practice (1) · m3 Documents (2) |
| `s7-c4` | G4 | Enterprise Systems and Legacy Integrations | planned | — | pending |
| `s7-c5` | G5 | Solution Architecture and Technical Decision-Making | planned | 25 | m1 Design (2) · m2 Documentation (1) |
| `s7-c6` | G6 | Production Deployment, Customer Adoption and Handover | planned | — | pending |
| `s7-c7` | G7 | Project Management and Delivery | planned | — | pending |
| `s7-c8` | G8 | FDE Career Preparation and Technical Interviews | planned | 20 | m1 The portfolio (2) · m2 Interviews (1) |

---

## 5. Update rules

1. When a chapter is generated and verified, flip its module row to `done` and
   update the scoreboard counts, in the same commit as the chapter deliverables.
2. When a course opens, add its module table (or syllabus line) with per-module
   chapter lists from the client brief / course map.
3. When the platform status of a course changes (e.g. `lit1` modules finish
   entering the platform), update the platform status columns in §2–§4.
4. Codes are immutable: `s1-c2-m3-ch5` always means Foundation Mathematics →
   Fractions → Comparing Fractions. New content gets new codes; codes are never
   reused or renumbered.
5. The authoritative sources this file summarises: `scripts/web/data1.js`
   (schools/courses registry), `scripts/web/data6-8.js` (platform syllabi),
   `scripts/{fm,al,lg,ps}_course*_map.json` (book course maps),
   `download/worklog.md` (round-by-round history).


---

## 6. The 2026 FDE programme track (new master curriculum)

A second curriculum generation now runs alongside the 2025-26 foundation
track: the **2026 FDE programme** (master curriculum v1.0, issued 04 December
2026 — 18 schools, 42 courses, 109 modules, 288 chapters, 988 lessons,
1,130 guided hours; source PDF `upload/FDE_Programme_Master_Curriculum_Architecture.pdf`,
dataset `scripts/curriculum/`). Its authoritative progress record is
**`FDE_Programme_Progress.md`** (project root) — read that first for the
2026 track; this section maps it onto the platform.

Platform mapping (DB stores school keys and stage phases as char(1); A-G
belong to the 2025-26 track, so the 2026 track uses free letters):

| Master curriculum | Platform |
|---|---|
| School A — FDE Orientation and Programme Foundations | school key `S`, stage `ps1` (number 19) |
| Course A1 — The Forward Deployed Engineer: Role, Industry and Delivery Model | course `fde_a1` (code-less, like `start`), in progress, syllabus live (25 lessons listed, 25 authored — complete) |
| Course A2 — Professional Working Practices for Customer-Facing Engineers | course `fde_a2`, in progress, syllabus live (20 lessons listed, 20 authored — complete, A2-C01 through A2-C06) |
| Lesson A1-C01-L01 | platform lesson `fda-1` (90 min), quiz `quiz-fda-1` — generated, integrated, verified 2026-12-08 |
| Lesson A1-C01-L02 | platform lesson `fda-2` (60 min), quiz `quiz-fda-2` — generated, integrated, verified 2026-12-08 |
| Lesson A1-C01-L03 | platform lesson `fda-3` (30 min), quiz `quiz-fda-3` — generated, integrated, verified 2026-12-08; chapter A1-C01 complete (3 of 3 lessons) |
| Lesson A1-C02-L01 | platform lesson `fda-4` (60 min), quiz `quiz-fda-4` — generated, integrated, verified 2026-12-08 |
| Lesson A1-C02-L02 | platform lesson `fda-5` (60 min), quiz `quiz-fda-5` — generated, integrated, verified 2026-12-08 |
| Lesson A1-C02-L03 | platform lesson `fda-6` (60 min), quiz `quiz-fda-6` — generated, integrated, verified 2026-12-08; chapter A1-C02 complete (3 of 3 lessons) |
| Lesson A1-C03-L01 | platform lesson `fda-7` (60 min), quiz `quiz-fda-7` — generated, integrated, verified 2026-12-09 |
| Lesson A1-C03-L02 | platform lesson `fda-8` (60 min), quiz `quiz-fda-8` — generated, integrated, verified 2026-12-09 |
| Lesson A1-C03-L03 | platform lesson `fda-9` (60 min), quiz `quiz-fda-9` — generated, integrated, verified 2026-12-09; chapter A1-C03 complete (3 of 3 lessons) |
| Lesson A1-C04-L01 | platform lesson `fda-10` (60 min), quiz `quiz-fda-10` — generated, integrated, verified 2026-12-09 (first lesson of Module A1-M02) |
| Lesson A1-C04-L02 | platform lesson `fda-11` (60 min), quiz `quiz-fda-11` — generated, integrated, verified 2026-12-09 |
| Lesson A1-C04-L03 | platform lesson `fda-12` (60 min), quiz `quiz-fda-12` — generated, integrated, verified 2026-12-09; chapter A1-C04 complete (3 of 3 lessons) |
| Lesson A1-C05-L01 | platform lesson `fda-13` (90 min), quiz `quiz-fda-13` — generated, integrated, verified 2026-12-09; document edition delivered 2026-12-10 |
| Lesson A1-C05-L02 | platform lesson `fda-14` (60 min), quiz `quiz-fda-14` — generated, integrated, verified 2026-12-09; document edition delivered 2026-12-10 |
| Lesson A1-C05-L03 | platform lesson `fda-15` (30 min), quiz `quiz-fda-15` — generated, integrated, verified 2026-12-09; chapter A1-C05 complete (3 of 3); document edition delivered 2026-12-10 |
| Lesson A1-C06-L01 | platform lesson `fda-16` (60 min), quiz `quiz-fda-16` — generated, integrated, verified 2026-12-10 |
| Lesson A1-C06-L02 | platform lesson `fda-17` (60 min), quiz `quiz-fda-17` — generated, integrated, verified 2026-12-10 |
| Lesson A1-C06-L03 | platform lesson `fda-18` (60 min), quiz `quiz-fda-18` — generated, integrated, verified 2026-12-10; chapter A1-C06 complete (3 of 3) — module A1-M02 complete |
| Lesson A1-C07-L01 | platform lesson `fda-19` (60 min), quiz `quiz-fda-19` — generated, integrated, verified 2026-12-10 (first lesson of Module A1-M03) |
| Lesson A1-C07-L02 | platform lesson `fda-20` (60 min), quiz `quiz-fda-20` — generated, integrated, verified 2026-12-10 |
| Lesson A1-C07-L03 | platform lesson `fda-21` (60 min), quiz `quiz-fda-21` — generated, integrated, verified 2026-12-10 |
| Lesson A1-C07-L04 | platform lesson `fda-22` (60 min), quiz `quiz-fda-22` — generated, integrated, verified 2026-12-10; chapter A1-C07 complete (4 of 4 — the programme's first four-lesson chapter) |
| Lesson A1-C08-L01 | platform lesson `fda-23` (60 min), quiz `quiz-fda-23` — generated, integrated, verified 2026-12-10 |
| Lesson A1-C08-L02 | platform lesson `fda-24` (60 min), quiz `quiz-fda-24` — generated, integrated, verified 2026-12-10 |
| Lesson A1-C08-L03 | platform lesson `fda-25` (60 min), quiz `quiz-fda-25` — generated, integrated, verified 2026-12-10; chapter A1-C08 complete (3 of 3) — module A1-M03 complete and Course A1 complete (25 of 25 — the programme's first finished course) |
| Lesson A2-C01-L01 | platform lesson `fdb-1` (60 min), quiz `quiz-fdb-1` — generated, integrated, verified 2026-12-10 — Course A2 opens (first fdb-prefix lesson) |
| Lesson A2-C01-L02 | platform lesson `fdb-2` (90 min), quiz `quiz-fdb-2` — generated, integrated, verified 2026-12-10 |
| Lesson A2-C01-L03 | platform lesson `fdb-3` (60 min), quiz `quiz-fdb-3` — generated, integrated, verified 2026-12-10 |
| Lesson A2-C01-L04 | platform lesson `fdb-4` (30 min), quiz `quiz-fdb-4` — generated, integrated, verified 2026-12-10; chapter A2-C01 complete (4 of 4) — Course A2 open at 4 of 20 |
| Lesson A2-C02-L01 | platform lesson `fdb-5` (60 min), quiz `quiz-fdb-5` — generated, integrated, verified 2026-12-10 |
| Lesson A2-C02-L02 | platform lesson `fdb-6` (60 min), quiz `quiz-fdb-6` — generated, integrated, verified 2026-12-10 |
| Lesson A2-C02-L03 | platform lesson `fdb-7` (60 min), quiz `quiz-fdb-7` — generated, integrated, verified 2026-12-10 |
| Lesson A2-C02-L04 | platform lesson `fdb-8` (60 min), quiz `quiz-fdb-8` — generated, integrated, verified 2026-12-10; chapter A2-C02 complete (4 of 4) — Course A2 at 8 of 20 |
| Lesson A2-C03-L01 | platform lesson `fdb-9` (60 min), quiz `quiz-fdb-9` — generated, integrated, verified 2026-12-10 — first lesson of the module's final chapter |
| Lesson A2-C03-L02 | platform lesson `fdb-10` (90 min), quiz `quiz-fdb-10` — generated, integrated, verified 2026-12-10 |
| Lesson A2-C03-L03 | platform lesson `fdb-11` (30 min), quiz `quiz-fdb-11` — generated, integrated, verified 2026-12-10; chapter A2-C03 complete (3 of 3) — module A2-M01 complete, Course A2 at 11 of 20 |
| Lesson A2-C04-L01 | platform lesson `fdb-12` (60 min), quiz `quiz-fdb-12` — generated, integrated, verified 2026-12-10 — module A2-M02 opens (first lesson of its first chapter) |
| Lesson A2-C04-L02 | platform lesson `fdb-13` (90 min), quiz `quiz-fdb-13` — generated, integrated, verified 2026-12-10 |
| Lesson A2-C04-L03 | platform lesson `fdb-14` (30 min), quiz `quiz-fdb-14` — generated, integrated, verified 2026-12-10; chapter A2-C04 complete (3 of 3) — module A2-M02 open at one of three chapters, Course A2 at 14 of 20 |
| Lesson A2-C05-L01 | platform lesson `fdb-15` (60 min), quiz `quiz-fdb-15` — generated, integrated, verified 2026-12-10 — second chapter of module A2-M02 opens |
| Lesson A2-C05-L02 | platform lesson `fdb-16` (60 min), quiz `quiz-fdb-16` — generated, integrated, verified 2026-12-10 |
| Lesson A2-C05-L03 | platform lesson `fdb-17` (60 min), quiz `quiz-fdb-17` — generated, integrated, verified 2026-12-10; chapter A2-C05 complete (3 of 3) — module A2-M02 open at two of three chapters, Course A2 at 17 of 20 |
| Lesson A2-C06-L01 | platform lesson `fdb-18` (60 min), quiz `quiz-fdb-18` — generated, integrated, verified 2026-12-10 — the final chapter of module A2-M02 opens |
| Lesson A2-C06-L02 | platform lesson `fdb-19` (60 min), quiz `quiz-fdb-19` — generated, integrated, verified 2026-12-10 |
| Lesson A2-C06-L03 | platform lesson `fdb-20` (60 min), quiz `quiz-fdb-20` — generated, integrated, verified 2026-12-10; chapter A2-C06 complete (3 of 3) — module A2-M02 complete, Course A2 complete (20 of 20), School A complete (45 of 45) |
| Prerequisite edge | `fde_a2` requires `fde_a1` (data9 DAG) |
| Later schools | new A-G -> keys S,T,U,V,W,X,Y; new H-R -> their real letters (free); stages ps2-ps4 open as their first schools enter |

Status: 45 of 988 programme lessons live (chapters A1-C01 through A1-C08 and
A2-C01 through A2-C06 complete — Course A1 finished: fda-1 … fda-25; Course A2
finished too: fdb-1 … fdb-20 of 20; 79 lessons and 79 quizzes in the seed,
114/114 backend tests; split deployment at 40 chunks — the twenty-lesson fdb
course pairs into 17-26, the final batch 25-fdb-17-18 and 26-fdb-19-20, pushing
the bridge to 38 and Schools to 39-40). School A: 45 of 45 — complete, the
programme's first finished school.
Course A1: 25 of 25 — complete. Course A2: 20 of 20 — complete, all six
chapters (A2-C01, Writing Emails and Status Updates That Customers Read;
A2-C02, Meeting Preparation, Notes and Action-First Follow-Up; A2-C03,
Engineer Documentation: Runbooks, READMEs and Knowledge Habits; A2-C04,
The Consulting Mindset: Expectations, Trust and Difficult Conversations;
A2-C05, Delivery Teams, Remote Collaboration and Time Management; A2-C06,
Feedback, Ethics and Your First 90 Days) — modules A2-M01 and A2-M02 both
complete. Content generation is
chapter-by-chapter under the revised Prompt 4 workflow (master-curriculum
order, stop after each chapter) — see `FDE_Programme_Progress.md` for the
ledger and the next entry (B1-C01-L01 — What a Computer Actually Is: Input,
Processing, Output, 1.5 h — Course B1 opens, How Computers, Operating Systems
and the Internet Work, School B, 24 lessons, fresh prefix fdc, school key T,
course id fde_b1).
