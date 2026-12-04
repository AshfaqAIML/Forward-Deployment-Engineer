// content1.js — Executive Summary, Audit Basis & Material Profile, Section 1
// Mini-markup: **bold** inside strings is converted to bold runs by the generator.
module.exports = [

  // ============ EXECUTIVE SUMMARY ============
  { h1: "Executive Summary" },
  { p: "This report is a full quality audit of the submitted **Forward Deployed Engineer (FDE) - Entry-Level to Job-Ready Programme: Master Curriculum Proposal**. The audit covers the entire document: 18 Schools (A-R), 61 courses, 299 modules, all announced projects, the master index, and the content production rules. The review applies the six agreed audit dimensions: beginner accessibility, technical accuracy, completeness, curriculum alignment, FDE relevance, and technical implementation readiness." },
  { p: "**Verdict: NOT APPROVED as the master curriculum (source of truth); conditionally accepted as a foundation draft (v0.9).** The architecture is genuinely strong: the 18-school sequence from computing foundations to customer-facing capstone is pedagogically sound, the technology stack is modern and coherent, and the programme is authentically FDE-oriented rather than a generic bootcamp with a new label. Dimension scores: FDE relevance 5.0/5, technical accuracy 4.0/5, beginner accessibility 4.0/5, curriculum alignment 3.5/5, completeness 3.0/5, technical implementation readiness 3.0/5; overall 3.8/5." },
  { p: "Approval is withheld for concrete, fixable defects. The five blocking problems are: (1) the curriculum is incomplete by its own production rules - only 14 of 61 courses have a chapter and lesson breakdown, and the lesson ID scheme defined in the document's own example is applied exactly once in 299 modules; (2) Course A2's chapters use broken, prefix-less IDs while other schools use up to four different listing formats; (3) two courses teach the same topic (Python-to-PostgreSQL connectivity) with no boundary, and Course O3 substantially duplicates School P; (4) C2-M05 requires testing and project practices that are not taught until Schools D, producing out-of-order prerequisites; (5) the final job-readiness gate (R4) and every assessment in the programme have no published criteria, and no learning hours are estimated anywhere in 854 lines." },
  { p: "None of these defects undermines the underlying design. This audit supplies a prioritised correction register (9 corrections at P0, 11 at P1, 4 at P2), rewritten versions of the twelve most defective sections that preserve the original structure, and explicit approval criteria. Once the P0 and P1 corrections are applied, the proposal should be re-audited and is likely to reach approval without structural changes." },

  // ============ AUDIT BASIS ============
  { h1: "Audit Scope, Basis and Material Profile" },
  { h2: "What was audited" },
  { p: "The submission is the complete master curriculum proposal (854 lines): hierarchy definitions, the 18 Schools in Parts I-III with all courses, modules, chapters and lessons listed, per-school projects, the master index with stage labels, the course-creation field example, and the recommended content production rules. The audit request's placeholders for School, Course and Module were left unfilled, so the material is audited as one complete programme-level submission. All counts in this report were verified programmatically from the submitted file, not estimated." },
  { table: {
      caption: "Table 1: Verified material profile of the submitted curriculum",
      headers: ["Measure", "Verified count", "Audit significance"],
      widths: [34, 14, 52],
      rows: [
        ["File length", "854 lines", "Complete document received; the version circulated for review was truncated mid-sentence at \"Do not split a\", but the file itself is complete."],
        ["Schools (A-R)", "18", "Matches the programme's own rule of 18 schools; index and body agree on school order."],
        ["Courses", "61", "Two to four courses per school; naming convention consistent (letter + digit)."],
        ["Modules (unique IDs)", "299", "Every module carries a valid [Course]-M[NN] ID - the only fully consistent ID level."],
        ["Chapters with proper IDs", "62", "Coded chapters exist in only 8 of 61 courses (A1, B1, B2, C1, C2, J1, R1, R2)."],
        ["Chapter lists without IDs", "48", "Six more courses (A2, D1, D2, E1, O1, R3) list chapters by title only or with broken IDs."],
        ["Lesson IDs in the document", "1", "The scheme [Course]-C[NN]-L[NN] appears once - in the worked example - and is never applied to any real lesson list."],
        ["Courses with chapter + lesson detail", "14 of 61", "47 courses (77 percent) stop at module level, including 9 whole schools with no lesson detail at all."],
        ["Estimated learning hours", "0", "The word \"hour\" does not occur in the document. No durations at any level."],
        ["Assessment criteria defined", "0", "\"Module and course assessments\" are promised in the production rules; none is specified anywhere."],
        ["Copy-paste artifacts", "4", "Two leftover favicon image links and two leftover \"OpenAI+2\" / \"OpenAI+3\" citation markers (lines 43, 45, 848, 850)."],
        ["Index/body title mismatches", "1", "School K: \"Embeddings, RAG and Vector Databases\" (index) vs \"Embeddings, Retrieval-Augmented Generation and Vector Databases\" (body)."]
      ]
  }},
  { h2: "Audit basis and standards applied" },
  { p: "The audit applies the six dimensions of the review brief. Because no separate approved syllabus was supplied with the submission, curriculum-alignment findings are judged against three verifiable references: (1) the document's own stated rules - its hierarchy definitions (School, Course, Module, Chapter, Lesson), its ID example (A1-M01, A1-C01, A1-C01-L01), and its content production rules (4-6 modules per course, 4-8 chapters per module, 2-6 lessons per chapter); (2) standard prerequisite progression for computer science, software engineering and AI curricula; and (3) the responsibilities the document itself claims for the FDE role. Wherever a finding rests on (2) or (3) rather than (1), this is stated in the finding." },
  { h2: "Not applicable at this stage" },
  { p: "Three audit checks cannot be applied to this material because it is a curriculum architecture, not lesson content. Code-sample validity: the document contains no code. Command and configuration correctness: no commands appear beyond tool and command names in lesson lists. Exercise alignment: exercises are not yet written for 47 of 61 courses. These checks become mandatory at lesson-production stage, and Section 7 states the standards each lesson must then meet. Their absence here is not counted against the proposal except where the proposal itself promises the missing material (for example, assessments)." },
  { image: { path: "/home/z/my-project/scripts/audit/detail_chart.png", width: 470 } },
  { caption: "Figure 1: Chapter and lesson breakdown coverage by school. Only the blue courses are detailed below module level; 9 of 18 schools have no chapter or lesson detail at all." },

  // ============ SECTION 1 ============
  { h1: "1. Overall Quality Assessment" },
  { h2: "1.1 Dimension scorecard" },
  { table: {
      caption: "Table 2: Audit dimension scores",
      headers: ["Audit dimension", "Score", "Basis for the score"],
      widths: [26, 10, 64],
      rows: [
        ["Beginner accessibility", "4.0 / 5", "Sound order: orientation before computing concepts before code; math school starts from arithmetic and algebra; lesson titles are mostly concrete questions. Held back by bare command-name lessons, unstated prerequisites and three inconsistent listing formats."],
        ["Technical accuracy", "4.0 / 5", "Modern, correct, non-deprecated technology choices throughout. Deductions: FAISS mislabelled a vector database; FULL OUTER JOIN missing from the join list while RIGHT JOIN is present; one taxonomy error in ML; two uncited factual claims about FDE roles."],
        ["Completeness", "3.0 / 5", "School and course architecture is complete and well chosen, but 47 courses lack chapter/lesson breakdowns; several enterprise-essential topics are missing (SSH, data privacy, algorithmic complexity, team methods); hours and assessment criteria are absent everywhere."],
        ["Curriculum alignment", "3.5 / 5", "The prerequisite chain across all 18 schools is essentially correct, which is the hardest thing to get right and the document gets it right. Deductions: four ID/listing formats coexist; A2's broken IDs; several duplication boundaries undefined (E2-M04 vs F4-M05, O3 vs School P)."],
        ["FDE relevance", "5.0 / 5", "Excellent. Customer discovery, requirements, solution design, industry applications, customer handover and adoption are structural, not decorative; projects are business-flavoured end to end; the entry-level disclaimer and the regulated-services note show honest positioning."],
        ["Technical implementation readiness", "3.0 / 5", "No code to check (N/A by nature), but production readiness is weak: no version pinning, no lesson template beyond a topic list, no rubrics, no hour estimates, no lab-environment specification."],
        ["Overall", "3.8 / 5", "Strong foundation draft; not yet a master source of truth."]
      ]
  }},
  { h2: "1.2 What the proposal gets right" },
  { p: "First, the progression is correct. Orientation (A) precedes computing concepts (B), which precede programming (C); developer tooling (D) follows Python rather than delaying first code; databases (E) precede web applications (F) so that F4 can integrate a real database; HTTP and integration (G) precede machine learning (H-I) and generative AI (J); embeddings and RAG (K) precede agents (L); deployment (M) precedes production engineering (N); and the customer-facing schools (O, P, Q) precede the capstone (R). This chain has no circular dependencies and no missing rungs - the single most important property of a technical curriculum, and the most commonly broken one." },
  { p: "Second, the programme is authentically FDE-oriented. School A frames the role and its lifecycle; School O teaches discovery, interviews, problem definition and requirements as first-class engineering skills; School Q grounds solutions in industry workflows; and Course R2 ends with customer acceptance, handover and measured business outcomes rather than a demo. Every school project is business-flavoured (customer and order databases, churn prediction, support assistants, enterprise knowledge bases). The closing note that industry lessons must not pretend to qualify learners for regulated professional services is exactly the right professional boundary." },
  { p: "Third, the technology choices are current, correct and vendor-balanced: Python 3 with venv/pip, PostgreSQL (including pgvector for vectors), FastAPI with SQLAlchemy, React with TypeScript, Docker and Compose, GitHub Actions, Terraform, PyTorch-first deep learning, scikit-learn, LangChain/LangGraph, and a fair survey of vector stores. Nothing in the stack is deprecated or exotic, and the closing recommendation to keep Kubernetes, multi-agent orchestration and advanced ML as optional extensions shows correct scoping for an entry-level programme." },
  { h2: "1.3 The four systemic weaknesses" },
  { p: "First, **the document does not meet its own production rules**. It mandates 4-8 chapters per module and 2-6 lessons per chapter, yet 47 of 61 courses list no chapters or lessons at all - including every course in Schools F through H, K, M, N, P and Q, the technical heart of the programme. The lesson ID convention it demonstrates in its own worked example is never used again. Second, **standards drift**: four different listing formats coexist (ID tables, nested bullets, \"Module: Title - topics\" strings, bare module titles), and A2's chapters carry invalid prefix-less IDs (\"C01 Logical Reasoning\") that collide with School C course codes. Third, **boundaries between overlapping topics are undefined**, most seriously Python-to-PostgreSQL (E2-M04 vs F4-M05) and solution design (O3 vs School P). Fourth, **planning metadata is entirely absent**: no hours, no assessment criteria, no prerequisites, no versions, no rubrics - the document cannot yet be scheduled, staffed or produced against." },
  { p: "The consequences are practical. A learning platform cannot be populated from 47 module-level courses; two teachers writing E2-M04 and F4-M05 independently will produce the same lesson twice; and the 299 modules imply, at a typical 8-12 hours per module, roughly 2,400 to 3,600 hours of study - a scale that cannot be planned with zero hour estimates. (The range is this audit's estimate from standard module lengths, not a figure stated in the proposal.)" }
];
