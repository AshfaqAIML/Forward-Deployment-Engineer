"""School 16 - AI Application Development, Testing and Evaluation."""

from model import ch, mod, course, school

S16 = school(
    num=16,
    name="AI Application Development, Testing and Evaluation",
    purpose=(
        "Assemble everything into complete AI applications - architecture, conversation "
        "state, streaming, full-stack product work - and build the evaluation discipline "
        "that keeps AI quality from quietly degrading."
    ),
    why=(
        "Customers buy applications, not pipelines, and they keep them only if quality holds. "
        "The FDE's differentiator is delivering a complete product and backing it with "
        "evidence: golden sets, regression suites and a quality report a customer can read."
    ),
    prereqs=[15],
    outcomes=[
        "Design an AI application's architecture: state, sessions, streaming and model boundaries.",
        "Build a complete full-stack AI application with frontend and backend.",
        "Build golden sets and run LLM-as-judge evaluations with known blind spots.",
        "Gate AI quality changes with regression suites in CI and A/B thinking.",
        "Debug bad outputs systematically through the full stack.",
    ],
    tools=["FastAPI backend", "React and TypeScript frontend", "A model API or local model", "The S15 assistant as a foundation"],
    project={
        "name": "Support Copilot: Full-Stack AI Application with Evaluation",
        "what": "A complete, deployed-quality support copilot - chat interface over the S15 knowledge assistant with streaming answers, citations, conversation history, feedback capture, and guardrails - delivered with a golden-set evaluation report, a CI-gated regression suite, and a before-and-after quality narrative from one deliberate improvement iteration.",
        "skills": ["AI application architecture", "Streaming UX", "Session and state design", "Full-stack assembly", "Evaluation engineering", "Regression gating", "Feedback loops"],
    },
    skills=[
        "AI application architecture", "Conversation state design", "Streaming implementation",
        "Chat UX design", "Long-running task patterns", "Feature flags",
        "Non-deterministic testing", "Golden set construction", "LLM-as-judge methodology",
        "Human review loops", "Regression gating", "A/B evaluation",
        "AI output debugging", "Feedback capture",
    ],
    courses=[
        course(
            num=1,
            title="End-to-End AI Application Development",
            desc=(
                "The architecture and product patterns of real AI applications, assembled in "
                "a full-stack project: the support copilot with streaming, history and "
                "guardrails."
            ),
            objectives=[
                "Architect an AI application's state, sessions and model boundaries.",
                "Implement streaming and long-running task patterns.",
                "Build chat UX that handles the states real users produce.",
                "Ship a complete full-stack AI application.",
            ],
            modules=[
                mod(1, "Architecture Patterns for AI Applications", [
                    ch(1, "The Anatomy of an AI Application",
                       "Maps the standard AI application architecture: UI, orchestration, model calls, retrieval, state and logs - and where each failure hides.",
                       "Learner can draw the copilot's architecture and name its stateful and stateless parts.",
                       "Draw the copilot architecture with every component's responsibility stated.",
                       3, ["The layers of an AI app", "Stateless and stateful parts", "Where costs and failures concentrate", "The architecture you will build"]),
                    ch(2, "Conversation, Sessions and History",
                       "Designs conversation state: what to store, what to resend, summarization and the token budget.",
                       "Learner can design a session store with bounded history and a summarization rule.",
                       "Implement sessions with bounded history and verify the token budget holds at turn twenty.",
                       3.5, ["What a conversation is, in storage", "History budgets and the resend question", "Summarization as compression", "Session stores and their schemas"]),
                    ch(3, "Streaming Responses and Cancellation",
                       "Implements token streaming end to end - model to API to UI - plus cancellation and error mid-stream.",
                       "Learner can deliver a streaming chat experience with working cancellation and error recovery.",
                       "Implement streaming through the stack and demonstrate mid-stream cancellation and failure recovery.",
                       3.5, ["Why streaming defines the experience", "Server-sent events and the frontend", "Cancellation and abandonment", "Errors mid-stream, handled"]),
                    ch(4, "Long Tasks, Progress and Background Jobs [Optional]",
                       "Covers the non-chat pattern: long AI jobs with progress reporting and resumability.",
                       "Learner can design a long-running AI job with progress and resumability.",
                       "Implement a background document-summarization job with progress reporting.",
                       3, ["When chat is the wrong shape", "Job queues and progress", "Resumability and retries", "Communicating long waits"],
                       tag="optional"),
                ]),
                mod(2, "Building the Product Layer", [
                    ch(1, "Chat UX Fundamentals for AI Products",
                       "Designs the chat interface users trust: streaming, citations, regenerate, feedback and honest error states.",
                       "Learner can build a chat UI with citations, regenerate and feedback capture.",
                       "Implement the chat UI with citations, regenerate and feedback buttons wired to the backend.",
                       3.5, ["The anatomy of a trustworthy chat UI", "Citations and evidence display", "Regenerate and edit-before-send", "Feedback as a data flywheel"]),
                    ch(2, "Guardrails in the Product: Input, Output and Escalation",
                       "Places S15 guardrails into the product: input screening, output filtering and visible escalation to a human.",
                       "Learner can integrate guardrails visibly into the product experience.",
                       "Integrate the guardrail set with visible escalation paths and demonstrate each firing.",
                       3, ["Guardrails as product features", "Input and output screening, visibly", "Escalation and its UX", "Honesty about refusals"]),
                    ch(3, "Configuration, Feature Flags and Admin Controls",
                       "Covers the operational levers: model choice per task, feature flags, and admin controls that de-risk customer rollouts.",
                       "Learner can flag AI features and change models without deploys.",
                       "Implement feature flags and the model-choice setting with a live switch demonstration.",
                       3, ["Flags as rollout insurance", "Model choice as configuration", "Admin controls customers ask for", "Kill switches and audit trails"]),
                    ch(4, "Full-Stack Assembly: Wiring It Together",
                       "Connects frontend, backend, retrieval, models and sessions into one running product with clean boundaries.",
                       "Learner can assemble the full stack with all components wired and observable.",
                       "Wire the full copilot stack end to end and pass the smoke-test scenario script.",
                       4, ["The assembly order", "Contracts between layers", "Observability from day one", "The smoke-test script"]),
                ]),
                mod(3, "The Full-Stack AI Project", [
                    ch(1, "Project: Support Copilot - Backend and Retrieval",
                       "Builds the copilot backend: sessions, retrieval, guardrails, logging and the API surface.",
                       "Learner delivers the backend meeting its API contract with tests.",
                       "Deliver the backend with its API contract tests passing.",
                       5, ["The API contract", "Sessions and retrieval integration", "Guardrails and logging", "The backend test suite"]),
                    ch(2, "Project: Support Copilot - Frontend and Experience",
                       "Builds the copilot frontend: streaming chat, citations, states, feedback and admin toggle.",
                       "Learner delivers the frontend meeting the experience checklist.",
                       "Deliver the frontend passing the experience checklist including failure states.",
                       4.5, ["The experience checklist", "Streaming and citations in the UI", "States and feedback", "The admin toggle"]),
                    ch(3, "Project: Support Copilot - Integration, Polish and Hardening",
                       "Hardens the assembled product: end-to-end tests, cost caps, error handling and the delivery checklist.",
                       "Learner ships the complete copilot with its delivery checklist green.",
                       "Ship the copilot with the delivery checklist green and the demo script rehearsed.",
                       4, ["End-to-end scenario tests", "Cost caps and safety limits", "Error handling audit", "The delivery checklist"]),
                ]),
            ],
        ),
        course(
            num=2,
            title="Testing and Evaluating AI Systems",
            desc=(
                "The evaluation discipline that keeps AI products trustworthy: golden sets, "
                "LLM-as-judge with its blind spots, human review loops, regression suites in "
                "CI and systematic debugging of bad outputs."
            ),
            objectives=[
                "Design test levels that respect non-determinism.",
                "Build and maintain golden sets and evaluation datasets.",
                "Run LLM-as-judge evaluations with known limitations stated.",
                "Gate quality with CI regression suites and A/B comparisons.",
            ],
            modules=[
                mod(1, "Why AI Testing Is Different", [
                    ch(1, "Non-Determinism and What It Means for Quality",
                       "Confronts the core difference: same input, varying output - and the testing designs that still give confidence.",
                       "Learner can design assertions for non-deterministic outputs with tolerance bands.",
                       "Write a test suite for three prompt tasks using property checks and tolerance bands.",
                       3, ["Same input, different output", "Deterministic wrappers around probabilistic cores", "Properties over exact matches", "Testing the system, not the token"]),
                    ch(2, "Test Levels for AI Applications",
                       "Places AI tests on the pyramid: unit validators, integration contracts, end-to-end scenarios and evaluation suites.",
                       "Learner can assign each AI test need to its level and name its cost.",
                       "Map the copilot's test needs across all levels with cost estimates.",
                       3, ["Validators and contracts as unit tests", "Retrieval tests as integration tests", "Scenario suites as end-to-end tests", "Evaluation as the new top level"]),
                ]),
                mod(2, "Evaluation Engineering", [
                    ch(1, "Golden Sets: Building Datasets That Steer",
                       "Teaches the construction and maintenance of golden sets: coverage, hard cases, labels and change review.",
                       "Learner can build a coverage-aware golden set with documented labeling rules.",
                       "Build the copilot's 60-case golden set with labeling rules and coverage map.",
                       3.5, ["What a golden set is really for", "Sampling for coverage, not comfort", "Labeling rules and disagreement", "Maintaining the set as the product moves"]),
                    ch(2, "LLM-as-Judge: Scalable, Useful and Flawed",
                       "Implements LLM-as-judge evaluation with its failure modes - position bias, verbosity bias, self-preference - and mitigations.",
                       "Learner can run a judge, demonstrate a bias, and mitigate it in the rubric.",
                       "Run the judge on the golden set, demonstrate one bias, and mitigate it measurably.",
                       3.5, ["The judge pattern and its economy", "Rubric design for judges", "The known biases, demonstrated", "Mitigations and spot checks"]),
                    ch(3, "Human Review Loops and Feedback Capture",
                       "Covers the human layer: feedback buttons, review queues, sampling strategies and closing the loop into datasets.",
                       "Learner can design a feedback pipeline that feeds the golden set.",
                       "Design and wire the feedback pipeline from UI button to review queue to dataset.",
                       3, ["Feedback as a data source", "Review queues and sampling", "Disagreement as signal", "Closing the loop safely"]),
                    ch(4, "Retrieval and Agent Metrics, Specifically",
                       "Builds the metrics for the two hard cases: retrieval quality (hit rate, MRR) and agent quality (task success, trajectory efficiency).",
                       "Learner can compute and interpret retrieval and agent metrics from real runs.",
                       "Compute retrieval and agent metrics for the copilot and write the interpretation report.",
                       3.5, ["Retrieval metrics computed by hand", "Agent task success and trajectory review", "The cost of each metric", "The evaluation report structure"]),
                ]),
                mod(3, "Quality Operations", [
                    ch(1, "Regression Suites in CI for AI Applications",
                       "Gates every change with the golden-set suite in CI: thresholds, flakiness management and human-readable reports.",
                       "Learner can gate a prompt or model change on an automated suite with thresholds.",
                       "Wire the golden-set suite into CI and gate one deliberate regression with it.",
                       3.5, ["Suites as change gates", "Thresholds that mean something", "Flakiness and repeated runs", "Reports people actually read"]),
                    ch(2, "A/B Thinking for AI Features",
                       "Applies S6 statistics to AI features: online versus offline evaluation, guardrail metrics and honest readouts.",
                       "Learner can design an A/B comparison for an AI feature with a proper guardrail set.",
                       "Design the A/B plan for a retrieval change with metrics and guardrails, and simulate the readout.",
                       3, ["Offline evaluation's ceiling", "Online comparisons for AI behavior", "Guardrail metrics", "Honest readouts under noise"]),
                    ch(3, "Debugging Bad Outputs: A Systematic Method",
                       "Consolidates the debugging method through the whole stack: bisect the pipeline, isolate the stage, reproduce, fix, and add the case to the suite.",
                       "Learner can debug a bad output to its responsible stage and turn it into a test.",
                       "Debug three seeded bad outputs to their stages and add each as a permanent test.",
                       3.5, ["Bisecting the AI stack", "Prompt, retrieval, code or model?", "Reproducing the intermittent", "Every bug becomes a test"]),
                ]),
            ],
        ),
    ],
)
