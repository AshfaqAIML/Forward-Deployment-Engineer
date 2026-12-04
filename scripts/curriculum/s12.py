"""School 12 - Software Engineering and System Design Fundamentals."""

from model import ch, mod, course, school

S12 = school(
    num=12,
    name="Software Engineering and System Design Fundamentals",
    purpose=(
        "Raise code from working to maintainable, and add the system design vocabulary and "
        "discipline - components, trade-offs, non-functional requirements, design documents "
        "and reviews - that FDE solution work runs on."
    ),
    why=(
        "FDEs deliver into codebases that outlive their visit and design solutions under "
        "real constraints. The gap between a learner and a hire is rarely syntax; it is "
        "readable code, tests others can trust, and the ability to design and defend an "
        "architecture."
    ),
    prereqs=[7, 10, 11],
    outcomes=[
        "Refactor safely with tests as the safety net.",
        "Participate in code reviews as giver and receiver.",
        "Design a small system's components, data flows and trade-offs from requirements.",
        "Write architecture records and design documents others can follow.",
        "Present and defend a design in a review setting.",
    ],
    tools=["Python", "pytest", "The learner's prior project code", "A diagramming tool (draw.io or Mermaid)"],
    project={
        "name": "Solution Design Document for Your Own System",
        "what": "A complete design document for the learner's own S10 ticket API plus S9 dashboard - component and data-flow diagrams, an architecture decision record (ADR) set, non-functional requirements, trade-off analysis and a design review recorded in writing - upgrading one weak point found in review.",
        "skills": ["System design", "Design documentation", "ADR writing", "Trade-off analysis", "Design review"],
    },
    skills=[
        "Readable code discipline", "Refactoring", "Code review",
        "Test strategy", "Component thinking", "Data flow design",
        "Non-functional requirements", "Architecture records", "Design documentation",
        "Trade-off communication",
    ],
    courses=[
        course(
            num=1,
            title="Engineering Practices for Maintainable Software",
            desc=(
                "The habits that make code a team asset: readable structure, safe refactoring "
                "under tests, review culture and a deliberate test strategy."
            ),
            objectives=[
                "Write code structured for change.",
                "Refactor behavior-preserving with tests as proof.",
                "Review code constructively in both directions.",
                "Choose what to test where with a deliberate strategy.",
            ],
            modules=[
                mod(1, "Writing Code Others Can Read", [
                    ch(1, "Naming, Structure and the Cost of Cleverness",
                       "Teaches naming, function size, module boundaries and why clever code is a liability in shared codebases.",
                       "Learner can refactor a clever implementation into a boring, readable one without behavior change.",
                       "Refactor a deliberately clever module into a readable one, tests green throughout.",
                       3, ["Names that carry intent", "Functions small enough to be sure of", "Module boundaries and single responsibilities", "Boring is a feature"]),
                    ch(2, "Refactoring Safely with a Test Safety Net",
                       "Teaches the refactoring loop: cover, refactor, verify - and the moves that appear in every refactoring session.",
                       "Learner can perform named refactoring moves with tests proving behavior preserved.",
                       "Perform a five-move refactoring sequence on legacy-style code with a growing test suite.",
                       3.5, ["The cover-refactor-verify loop", "Extract, inline, rename, move", "Strangler pattern for big changes", "Knowing when not to refactor"]),
                    ch(3, "Code Reviews: Giving, Receiving and Growing",
                       "Practices review culture: structured feedback, the review checklist and receiving critique as information.",
                       "Learner gives a structured review and revises code from received review.",
                       "Complete a paired review cycle on a partner's S10 project with a written review log.",
                       2.5, ["Why reviews exist", "The review checklist", "Phrasing that lands", "Receiving without defending"]),
                ]),
                mod(2, "Testing Beyond Unit Tests", [
                    ch(1, "The Test Pyramid and What to Test Where",
                       "Teaches the unit-integration-end-to-end spectrum and the deliberate choice of what lives at which level.",
                       "Learner can place a given test need at the right level with reasons.",
                       "Place twelve test needs on the pyramid and defend three edge placements.",
                       2.5, ["The pyramid and its economics", "Unit: fast and specific", "Integration: real collaborators", "End-to-end: few and trusted"]),
                    ch(2, "API and Integration Testing in Practice",
                       "Builds the integration test suite for the S10 API: fixtures, database handling and deterministic runs.",
                       "Learner can write deterministic integration tests against a real API and database.",
                       "Build the integration suite for the ticket API with clean runs twice in a row.",
                       3.5, ["Testing through the API boundary", "Database fixtures and isolation", "Determinism under repetition", "What integration tests must never mock"]),
                    ch(3, "Writing Code That Is Testable by Design",
                       "Covers dependency injection, seams and pure-function design that make hard-to-test code a choice.",
                       "Learner can make an untestable module testable with seams and injection.",
                       "Make a clock-and-network-bound module fully testable and add its tests.",
                       3, ["Why some code resists testing", "Seams and injection in plain Python", "Pure cores, thin shells", "Testability as a design signal"]),
                ]),
            ],
        ),
        course(
            num=2,
            title="System Design for FDEs",
            desc=(
                "Component thinking, data flows and the non-functional requirements that "
                "decide real architectures, ending in the design document and review that "
                "form the school project."
            ),
            objectives=[
                "Decompose a system into components with clear responsibilities.",
                "Design data flows and choose synchronous versus asynchronous communication.",
                "Reason about reliability, scalability and cost under stated requirements.",
                "Produce and present a complete solution design document.",
            ],
            modules=[
                mod(1, "Thinking in Components", [
                    ch(1, "Clients, Servers, Databases, Caches and Queues",
                       "Introduces the standard component vocabulary and the responsibility each carries in almost every architecture.",
                       "Learner can label a real system diagram's components and responsibilities.",
                       "Label two real-world architecture diagrams and write each component's one-line responsibility.",
                       2.5, ["The standard cast of components", "What each component is for", "Where AI components sit", "Reading diagrams fluently"]),
                    ch(2, "Synchronous versus Asynchronous Communication",
                       "Teaches request-response versus queues and events, and matching the pattern to the user's patience.",
                       "Learner can classify interactions and justify the communication choice.",
                       "Classify eight interactions as sync or async and defend each choice.",
                       3, ["Waiting versus fire-and-forget", "Queues as shock absorbers", "Events as facts", "Choosing by user promise"]),
                    ch(3, "Drawing Architecture Diagrams People Can Follow",
                       "Teaches diagram discipline: boxes, labeled arrows, boundaries and the legend habit.",
                       "Learner can produce a clean diagram a stranger can walk through unaided.",
                       "Redraw one of your own project architectures to diagram-review standard.",
                       2.5, ["Diagrams as arguments", "Boundaries, boxes and labeled arrows", "The legend and the reader", "Common diagram crimes"]),
                ]),
                mod(2, "Designing for Real Requirements", [
                    ch(1, "From Business Process to Data Flow",
                       "Practices tracing a business process through the system that serves it, step by step, actor by actor.",
                       "Learner can map a described business process to a complete data-flow design.",
                       "Map the ticket-resolution process to a data-flow design with actors and stores.",
                       3, ["Processes as journeys", "Actors, steps and data touched", "Finding the process the software forgot", "The design narrative"]),
                    ch(2, "Non-Functional Requirements: Reliability, Scalability and Cost",
                       "Teaches the requirements nobody states and everybody feels, with the capacity arithmetic that grounds them.",
                       "Learner can derive capacity numbers from stated requirements and identify the first bottleneck.",
                       "Derive capacity estimates for a stated scenario and defend the first thing to break.",
                       3.5, ["The requirements behind the requirements", "Back-of-envelope capacity math", "The first bottleneck discipline", "Cost as a design constraint"]),
                    ch(3, "Build, Buy and Configure Decisions",
                       "Covers the make-or-buy decision in its modern form, including AI services, and the total-cost view FDEs owe customers.",
                       "Learner can argue a build-buy-configure decision with a total-cost table.",
                       "Write a build-buy decision memo for one AI feature with total costs.",
                       2.5, ["The three options, honestly", "Total cost of ownership in one table", "Where AI services fit the decision", "Reversibility as a tiebreaker"]),
                    ch(4, "Design Documents and Architecture Decision Records",
                       "Teaches the writing that makes designs reviewable: the lightweight design doc and the ADR format.",
                       "Learner can write a design doc and ADRs that a reviewer can act on.",
                       "Draft the school project's design document skeleton with three ADRs.",
                       3, ["The one-page design doc", "ADR: context, decision, consequences", "Living documents and staleness", "Writing for the reviewer"]),
                ]),
                mod(3, "Design Review Studio", [
                    ch(1, "Presenting and Defending a Design",
                       "Practices the design walkthrough: the narrative, the trade-offs and answering challenge questions with evidence.",
                       "Learner presents a design and survives challenge questions with grounded answers.",
                       "Present the project design in a recorded walkthrough and field three seeded challenges.",
                       3, ["The design narrative arc", "Leading with trade-offs", "Hearing challenge as data", "What strong answers have in common"]),
                    ch(2, "Design Reviews and Critique as a Skill",
                       "Reviews real designs as an exercise: finding the gap, the risk and the unstated assumption in someone else's architecture.",
                       "Learner can critique a design constructively with specific, actionable findings.",
                       "Deliver a written critique of a sample architecture with prioritized findings.",
                       3, ["The reviewer's checklist", "Severity: gap, risk, assumption", "Critique that helps the author", "Learning from other people's mistakes"]),
                ]),
            ],
        ),
    ],
)
