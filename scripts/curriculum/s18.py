"""School 18 - Customer-Facing Engineering, Capstone and Career Launch."""

from model import ch, mod, course, school

S18 = school(
    num=18,
    name="Customer-Facing Engineering, Capstone and Career Launch",
    purpose=(
        "Concentrate the customer-facing half of the FDE role: discovery and requirements, "
        "solution design and technical communication, a production-grade capstone built for "
        "a simulated customer, and the portfolio and interview preparation that convert "
        "competence into offers."
    ),
    why=(
        "Technical schools can only simulate customers; this school makes the customer the "
        "subject. FDEs are hired for judgment under ambiguity and trusted for communication "
        "under pressure, and both are practiced skills, not personality traits."
    ),
    prereqs=[17],
    outcomes=[
        "Run a discovery conversation and synthesize findings into problem statements.",
        "Write requirements with acceptance criteria that survive contact with reality.",
        "Scope an MVP, estimate honestly and present trade-offs to stakeholders.",
        "Design solutions for a customer's constraints and defend them in review.",
        "Explain AI systems to non-technical audiences without hype.",
        "Deliver a deployed capstone with handover documentation and a demo.",
        "Present a portfolio and pass entry-level FDE interview loops.",
    ],
    tools=["Everything from Stages 1-3", "Interview and portfolio templates", "A capstone brief from the simulated customer"],
    project={
        "name": "The Production Capstone: Discovery to Demo",
        "what": "A complete simulated-customer engagement: discovery notes and requirements for a realistic AI application, a solution design document with ADRs, three build sprints producing a deployed, tested, monitored application with evaluation evidence, a handover pack (runbook, user guide, AI policy), and a recorded demo presentation - the portfolio centerpiece.",
        "skills": ["Discovery", "Requirements engineering", "Scoping and estimation", "Solution design", "Full-stack delivery", "Evaluation", "Deployment and operations", "Documentation", "Demo and communication"],
    },
    skills=[
        "Stakeholder mapping", "Discovery interviewing", "Workflow observation",
        "Problem synthesis", "User stories and acceptance criteria",
        "Non-functional requirements", "MVP scoping", "Estimation and trade-off communication",
        "Solution design", "Design documents", "Explaining AI without hype",
        "Demo craft", "Managing expectations", "Difficult conversations",
        "Sprint planning", "Handover documentation", "Portfolio construction",
        "Resume and profile writing", "Technical interviewing", "Behavioral interviewing",
    ],
    courses=[
        course(
            num=1,
            title="Customer Discovery and Requirements Engineering",
            desc=(
                "The front end of an FDE engagement: understanding stakeholders, interviewing "
                "and observing, synthesizing findings, and writing requirements and scopes "
                "that customers sign."
            ),
            objectives=[
                "Map stakeholders and their differing definitions of success.",
                "Run discovery interviews and workflow observations.",
                "Synthesize findings into prioritized problem statements.",
                "Write requirements with acceptance criteria and scope an honest MVP.",
            ],
            modules=[
                mod(1, "Understanding the Customer", [
                    ch(1, "Stakeholders, Users and Buyers: Who You Actually Serve",
                       "Maps the cast of a customer engagement and the different success criteria each brings.",
                       "Learner can build a stakeholder map with success criteria per stakeholder.",
                       "Build the stakeholder map for the capstone brief with success criteria per stakeholder.",
                       3, ["The cast and their incentives", "Users vs buyers vs blockers", "Success criteria that differ", "Mapping before you talk"]),
                    ch(2, "Discovery Interviews: Questions That Reveal Work",
                       "Teaches the discovery interview: open questions, workflow probing, the five whys and note discipline.",
                       "Learner can run a 20-minute discovery interview and produce structured notes.",
                       "Run a 20-minute mock discovery interview and deliver structured notes.",
                       3.5, ["Questions that open, questions that close", "Probing the workflow, not the wish", "The five whys, applied gently", "Notes and quotes: evidence discipline"]),
                    ch(3, "Observing Workflows: What People Do Versus What They Say",
                       "Teaches direct observation - the gap between stated and actual process - and the recording of the current state.",
                       "Learner can observe a workflow and produce an accurate current-state map with pain points.",
                       "Observe a real or role-played workflow and deliver the current-state map.",
                       3.5, ["Why watching beats asking", "Recording the current state", "Finding the pain points and workarounds", "The shadow process that runs the show"]),
                    ch(4, "Synthesis: From Notes to Problem Statements",
                       "Turns interview and observation notes into prioritized problem statements with evidence.",
                       "Learner can synthesize messy notes into prioritized problem statements.",
                       "Synthesize the discovery notes into five evidence-backed problem statements, ranked.",
                       3.5, ["Affinity mapping the notes", "Problem statements with evidence", "Prioritization with the customer", "The read-back: confirming you heard"]),
                ]),
                mod(2, "Writing Requirements People Can Build From", [
                    ch(1, "User Stories and Acceptance Criteria",
                       "Teaches the requirements unit: user stories with testable acceptance criteria, sized to be done.",
                       "Learner can write a requirement set with acceptance criteria a tester can verify.",
                       "Write the capstone's ten core user stories with testable acceptance criteria.",
                       3.5, ["The story format and why it works", "Acceptance criteria as tests", "Sizing stories to be done", "Slicing the hard ones"]),
                    ch(2, "Non-Functional Requirements from the Customer's World",
                       "Surfaces the unstated requirements - security, privacy, availability, data volume, cost ceilings - from the customer's context.",
                       "Learner can extract the non-functional requirements hiding in a customer scenario.",
                       "Extract the capstone's non-functional requirements with sources, and get them confirmed.",
                       3, ["The requirements nobody writes down", "Asking about limits and fear", "Numbers where numbers belong", "Confirming and recording"]),
                    ch(3, "Data and Integration Requirements",
                       "Specifies where data lives, what flows where, what accesses what - the requirements that make or break AI projects.",
                       "Learner can write the data and integration requirements including access and constraints.",
                       "Write the capstone's data and integration requirements with access constraints.",
                       3, ["Data inventory and ownership", "Flows and access needs", "Constraints: privacy, residency, volume", "Writing what integrators can build from"]),
                    ch(4, "Requirement Reviews and Sign-Off",
                       "Closes the requirements phase: the review meeting, the walk-through, the changes process and sign-off.",
                       "Learner can walk a stakeholder through requirements and manage changes after sign-off.",
                       "Run the requirements walk-through, incorporate feedback, and obtain sign-off.",
                       3, ["The walk-through that finds gaps", "Recording decisions and changes", "Sign-off as a shared promise", "Managing change after the signature"]),
                ]),
                mod(3, "Scoping, Estimation and Proposals", [
                    ch(1, "MVP Thinking and Cutting Scope Without Losing the Point",
                       "Teaches the MVP discipline: the smallest thing that tests the value hypothesis, and what to cut with the customer.",
                       "Learner can cut a bloated wishlist to a coherent MVP with an explicit deferral list.",
                       "Cut the capstone wishlist to an MVP with a deferral list the customer agrees to.",
                       3.5, ["Value hypothesis first", "The cut list as a deliverable", "Deferring without disappointing", "Coherence over completeness"]),
                    ch(2, "Estimates, Risks and the Trade-off Conversation",
                       "Covers honest estimation under uncertainty: ranges, confidence, risk registers and the trade-offs customers actually choose between.",
                       "Learner can present an estimate with ranges and risks and guide a trade-off decision.",
                       "Present the capstone estimate with ranges and risks, and record the trade-off decisions taken.",
                       3.5, ["Why point estimates lie", "Ranges, confidence and honesty", "The risk register that earns trust", "Trade-offs as a menu, not an apology"]),
                    ch(3, "Lightweight Proposals and Statements of Work",
                       "Assembles discovery into a proposal a stakeholder can approve: problem, approach, scope, timeline, risks and costs.",
                       "Learner can write a one-to-two page proposal that a stakeholder can decide from.",
                       "Write the capstone proposal and take it through a mock approval conversation.",
                       3, ["The proposal skeleton that works", "Saying no in writing", "Costs and timelines in ranges", "The approval conversation"]),
                ]),
            ],
        ),
        course(
            num=2,
            title="Solution Design and Technical Communication",
            desc=(
                "The FDE's design and communication practice: architecting within a "
                "customer's constraints, writing solution documents, and explaining, "
                "presenting and defending technical work to non-technical audiences."
            ),
            objectives=[
                "Design solutions within real constraints of stack, budget and team.",
                "Write solution design documents with defensible decisions.",
                "Explain AI systems and their limits without hype.",
                "Deliver demos and handle questions, doubt and pushback."
            ],
            modules=[
                mod(1, "From Requirements to Solution Design", [
                    ch(1, "Designing Within the Customer's Constraints",
                       "Teaches design under real constraints: their stack, their budget, their team's skills, their data reality.",
                       "Learner can produce a design that fits stated constraints with explicit trade-offs.",
                       "Produce the capstone design that fits the brief's constraints, trade-offs explicit.",
                       3.5, ["Constraints as design material", "The stack you inherit", "Budget and skills as hard edges", "Fitting versus fighting"]),
                    ch(2, "Writing the Solution Design Document",
                       "Assembles the S12 document skills into a full solution design: architecture, data flows, ADRs, risks and the evaluation plan.",
                       "Learner can write a complete solution design document from requirements.",
                       "Deliver the capstone solution design document with diagrams and ADRs.",
                       4, ["The design document skeleton", "Diagrams that carry the argument", "ADRs for the real decisions", "The evaluation plan inside the design"]),
                ]),
                mod(2, "Communicating with Non-Technical Stakeholders", [
                    ch(1, "Explaining AI Systems Without Hype",
                       "Teaches the explanation craft: what large language models do, what they cannot do, and the vocabulary that builds trust - with the same honesty about RAG, agents and evaluation.",
                       "Learner can explain the capstone system and its limits to a non-technical audience in five minutes.",
                       "Record the five-minute non-technical explanation and pass the comprehension check quiz.",
                       3.5, ["The five-minute explanation frame", "Confident honesty about limits", "Analogies that work and analogies that lie", "Answering 'can it just...' questions"]),
                    ch(2, "Demos That Land: Structure and Storyline",
                       "Teaches demo craft: the customer's story as the plot, the live product as the proof, the failure plan as the parachute.",
                       "Learner can build and rehearse a demo with a storyline and a fallback.",
                       "Build the capstone demo script with a rehearsed live path and a fallback path.",
                       3.5, ["The demo is a story about them", "Structure: problem, path, proof", "The rehearsal discipline", "The failure parachute"]),
                    ch(3, "Questions, Doubt and Pushback",
                       "Practices the hard conversations: skeptical CFOs, worried legal, scope-creep requests and 'the intern built something like this'.",
                       "Learner can handle hostile and skeptical questions with evidence and composure.",
                       "Run the pushback gauntlet: eight seeded hard questions, answered with composure.",
                       3, ["What pushback really means", "Answering with evidence, not enthusiasm", "Saying 'we will find out' professionally", "The composure practices"]),
                    ch(4, "Status Updates and Managing Expectations",
                       "Covers the ongoing communication rhythm: honest status, bad news early, expectation resets and the paper trail.",
                       "Learner can deliver bad news and reset expectations without losing trust.",
                       "Deliver a bad-news status update and an expectation reset, and get the 'thank you for telling us' response.",
                       3, ["The status rhythm that prevents surprises", "Bad news travels first", "Expectation resets and options", "The paper trail as protection"]),
                ]),
            ],
        ),
        course(
            num=3,
            title="The Production-Ready Capstone Project",
            desc=(
                "The programme's centerpiece: a simulated-customer engagement taken from "
                "discovery through design, three build sprints, deployment, evaluation, "
                "handover documentation and the demo."
            ),
            objectives=[
                "Run a complete engagement from brief to handover.",
                "Build to requirements under a realistic sprint cadence.",
                "Deploy, evaluate and document a production-grade system.",
                "Deliver the demo and lead the post-project review."
            ],
            modules=[
                mod(1, "Capstone Discovery and Design", [
                    ch(1, "The Capstone Briefs and Choosing Your Customer Scenario",
                       "Introduces the realistic capstone briefs - for example, a support knowledge assistant, an internal document-intake copilot, or a sales-enablement agent - and how to choose deliberately.",
                       "Learner selects a brief and articulates why it fits their evidence strategy.",
                       "Select the brief and write the selection rationale against the evaluation rubric.",
                       3, ["The briefs and their deliberate differences", "Choosing for evidence, not comfort", "The rubric that will judge the work", "The engagement plan"]),
                    ch(2, "Discovery, Requirements and the Design Sprint",
                       "Runs the full front end - interviews, synthesis, requirements, design - on a compressed, realistic cadence.",
                       "Learner produces signed-off requirements and a complete design document before build begins.",
                       "Complete discovery, requirements and the design document and pass the readiness review.",
                       6, ["The compressed front end", "Readiness review: go or iterate", "The design under deadline", "Freezing scope honestly"]),
                ]),
                mod(2, "Capstone Build Sprints", [
                    ch(1, "Sprint One: Foundations - Data, Skeleton and Pipeline",
                       "Builds the walking skeleton: repositories, CI, data ingestion, the deployable empty shell - proving the pipeline before the features.",
                       "Learner ships a deployed skeleton with data flowing and CI green.",
                       "Deliver the walking skeleton: deployed, CI-green, data flowing, with the sprint review notes.",
                       6, ["Walking skeleton first", "Data in before features on", "Deployed on day one of build", "The sprint one review"]),
                    ch(2, "Sprint Two: Core Features - Retrieval, Assistant and Integration",
                       "Builds the product's core: the retrieval pipeline, the assistant behavior, and the key integration or tool.",
                       "Learner ships the core features meeting their acceptance criteria, with tests.",
                       "Deliver the core features with acceptance criteria verified and tests passing.",
                       7, ["Building to acceptance criteria", "The evaluation harness alongside features", "Integration and tools, live", "The sprint two review"]),
                    ch(3, "Sprint Three: Harden, Evaluate and Polish",
                       "Covers the production pass: security checklist, cost caps, monitoring, the evaluation report and the demo-path polish.",
                       "Learner ships the hardened system with its evaluation report and cost evidence.",
                       "Complete the hardening checklist and deliver the evaluation report with cost evidence.",
                       6, ["The production checklist", "The evaluation report", "Cost and latency, evidenced", "Demo-path polish"]),
                ]),
                mod(3, "Launch, Handover and Review", [
                    ch(1, "Deployment, Monitoring and the Runbook",
                       "Deploys the final system to production infrastructure with monitoring, alerts and the complete operational runbook.",
                       "Learner's system runs in production with working alerts and a tested runbook.",
                       "Deploy to production, verify alerts fire, and complete the runbook drill.",
                       5, ["The production deployment", "Monitoring and alerts, live", "The runbook that passes the drill", "Handover to operations"]),
                    ch(2, "The Handover Pack and User Documentation",
                       "Produces the handover pack: user guide, admin guide, architecture overview, AI policy and the knowledge a successor needs.",
                       "Learner delivers a handover pack a successor can run the system from.",
                       "Deliver the handover pack and pass the 'can a stranger run this?' review.",
                       4.5, ["What a successor actually needs", "User guide: task-first writing", "Admin and operations guide", "The knowledge transfer session"]),
                    ch(3, "The Demo and the Post-Project Review",
                       "Delivers the demo to the simulated customer, handles the question round, and runs the retrospective that converts the project into lessons.",
                       "Learner delivers the demo, answers the question round, and produces the retrospective.",
                       "Deliver the recorded demo and the post-project retrospective with three systemic lessons.",
                       4.5, ["The demo, delivered", "The question round", "Scoring against the rubric, honestly", "The retrospective that compounds"]),
                ]),
            ],
        ),
        course(
            num=4,
            title="FDE Career, Portfolio and Interview Preparation",
            desc=(
                "Converting competence into offers: the case-study portfolio, writing about "
                "work, the resume and profile, and the interview loop - technical, system "
                "design, AI-application and behavioral - rehearsed to honesty."
            ),
            objectives=[
                "Assemble a portfolio that evidences the full programme.",
                "Write the resume and profile that survive six-second screens.",
                "Pass technical, system design and AI-application interview rounds.",
                "Handle behavioral and customer-scenario rounds with prepared honesty.",
            ],
            modules=[
                mod(1, "Portfolio and Proof of Work", [
                    ch(1, "The Case-Study Portfolio",
                       "Teaches the case-study format - problem, constraints, decisions, result, evidence - and converts the programme's projects into it.",
                       "Learner's portfolio presents at least six projects as case studies with evidence.",
                       "Convert the programme's projects into case-study pages with evidence links.",
                       3.5, ["What reviewers actually look for", "The case-study template", "Decisions over descriptions", "READMEs that carry the story"]),
                    ch(2, "Writing and Publishing About Your Work",
                       "Covers the public proof layer: the technical blog post, the LinkedIn presence and the deployment demo as discoverable evidence.",
                       "Learner publishes at least one technical write-up of a real project decision.",
                       "Publish the technical write-up of one capstone decision and link it in the portfolio.",
                       3, ["Why writing compounds careers", "The decision write-up format", "Publishing without fear", "The demo link that works"]),
                ]),
                mod(2, "Applications and Interviews", [
                    ch(1, "The FDE Resume and Professional Profile",
                       "Builds the resume for FDE screens: impact lines, evidence density and the profile that matches how FDEs are searched for.",
                       "Learner produces a resume and profile that pass a mock six-second screen.",
                       "Deliver the resume and profile and pass the six-second screen test with a panel.",
                       3, ["The screen from the reviewer's side", "Impact lines with numbers", "Evidence density beats length", "Profiles that get found"]),
                    ch(2, "Technical Screens: Coding and Debugging",
                       "Rehearses the coding screen with the S7 method and the debugging screen with live problem-solving narrated aloud.",
                       "Learner passes timed mock coding and debugging screens with narration.",
                       "Pass two timed mock screens and record the narration for self-review.",
                       4, ["What screens really test", "The method, out loud", "Debugging screens: the trail is the answer", "Recovering from a blank moment"]),
                    ch(3, "System Design and AI Application Design Rounds",
                       "Rehearses the design round with the FDE twist: design for a customer's constraints, present trade-offs, answer pushback.",
                       "Learner completes a timed design round that survives follow-up questions.",
                       "Complete the timed design round and handle three follow-up challenges.",
                       4, ["The design round structure", "Constraints first, always", "The AI application twist", "Follow-ups: where rounds are won"]),
                    ch(4, "Behavioral and Customer-Scenario Rounds",
                       "Prepares the behavioral round with the story bank method and the customer-scenario round that FDE loops include.",
                       "Learner delivers prepared stories and handles a difficult-customer scenario credibly.",
                       "Build the story bank and run the difficult-customer scenario round.",
                       3.5, ["The story bank method", "Signals interviewers read", "The customer-scenario round", "Honesty about limits, rehearsed"]),
                    ch(5, "Take-Homes, Live Demos and the Offer",
                       "Covers the final gauntlet: take-home assignments, live demo interviews, negotiating with evidence, and choosing between offers.",
                       "Learner completes a take-home to a scoring rubric and rehearses the live demo interview.",
                       "Complete the timed take-home and rehearse the live demo interview to the rubric.",
                       3.5, ["Take-homes: scope discipline under time", "Live demos: your own product, their questions", "Negotiating with evidence", "Choosing the right first role"]),
                ]),
            ],
        ),
    ],
)
