"""School 14 - Generative AI, LLM Engineering, Prompting and Embeddings."""

from model import ch, mod, course, school

S14 = school(
    num=14,
    name="Generative AI, LLM Engineering, Prompting and Embeddings",
    purpose=(
        "Build genuine LLM engineering literacy: how models and APIs work, provider-neutral "
        "calling, cost and latency discipline, prompting as an engineering discipline with "
        "structured outputs, and embeddings and vector databases."
    ),
    why=(
        "LLM integration is the current center of FDE work. Customers expect more than a "
        "chat box: structured data extraction, reliable tool interfaces, grounded answers "
        "and predictable costs. This school is where prompting stops being tricks and becomes "
        "engineering - testable, versioned and measurable."
    ),
    prereqs=[6, 10, 13],
    outcomes=[
        "Explain tokens, context windows, sampling and hallucination at working depth.",
        "Call model APIs provider-neutrally, including local models, with cost and latency discipline.",
        "Design, version and regression-test prompts that produce validated structured output.",
        "Operate vector databases with chunking, metadata and similarity search for the RAG school ahead.",
    ],
    tools=["Any OpenAI-compatible model API", "Ollama for local models", "Pydantic for output validation", "Chroma, Qdrant or pgvector", "An evaluation notebook"],
    project={
        "name": "Prompt Library and Structured Extraction Service",
        "what": "A versioned prompt library in Git plus a small service that extracts structured data (fields, confidence, source spans) from unstructured customer emails into validated JSON, with schema validation, repair behavior, a golden-set regression suite, and a measured cost-per-document report.",
        "skills": ["Prompt design", "Structured outputs", "Output validation", "Local model operation", "Embedding generation", "Vector database operation", "Cost measurement"],
    },
    skills=[
        "LLM mechanics literacy", "Provider-neutral API usage", "Local model operation",
        "Cost and latency discipline", "Prompt design", "System and role prompting",
        "Few-shot design", "Structured output engineering", "Output validation and repair",
        "Prompt versioning and testing", "Embedding model selection", "Chunking",
        "Vector database operation", "Similarity search",
    ],
    courses=[
        course(
            num=1,
            title="Large Language Models and the Generative AI Landscape",
            desc=(
                "The mechanics engineers need: tokens, context, sampling, limits, and the "
                "operational discipline of calling models - provider-neutrally, locally, and "
                "under budget."
            ),
            objectives=[
                "Explain how LLMs produce text and why they fail when they do.",
                "Call model APIs through the OpenAI-compatible pattern and locally with Ollama.",
                "Manage temperature, sampling and context budgets deliberately.",
                "Track and optimize cost and latency of AI features.",
            ],
            modules=[
                mod(1, "How LLMs Work - Enough to Engineer With Them", [
                    ch(1, "Tokens, Context Windows and Why LLMs Forget",
                       "Explains tokenization and context as the budget that shapes every design decision in AI applications.",
                       "Learner can estimate token costs of prompts and explain the forgetting cliff.",
                       "Measure real token counts for varied prompts and plot context budget usage.",
                       3, ["Text becomes tokens", "The context window as a budget", "Why models forget the middle", "Designing inside the budget"]),
                    ch(2, "Training, Inference and Where Answers Come From",
                       "Separates the training that made the model from the inference that answers, and why the distinction matters commercially and legally.",
                       "Learner can explain why a model cannot 'look up' new facts and what customers are told about training.",
                       "Write the customer-facing explainer: where answers come from and what training means here.",
                       2.5, ["How models were trained, briefly", "Inference as next-token choice", "Why models cannot know your data", "Answering the training-data question"]),
                    ch(3, "Temperature, Sampling and Why Outputs Vary",
                       "Teaches sampling parameters as engineering controls, with reproducibility and its price.",
                       "Learner can choose parameters for extraction versus ideation tasks and explain why.",
                       "Run the same prompt across parameter grids and write the reproducibility findings.",
                       2.5, ["Determinism is a spectrum", "Temperature and top-p, practically", "Choosing by task type", "Seeds, reproducibility and their costs"]),
                    ch(4, "Hallucination, Calibration and the Limits of Models",
                       "Covers the failure mode every customer asks about, its causes, and the mitigations that actually work.",
                       "Learner can explain why hallucination cannot be fully eliminated and design mitigations.",
                       "Induce hallucinations deliberately, classify their types, and map one mitigation to each.",
                       3, ["Why models confabulate", "The calibration illusion", "Mitigations that work: grounding, abstention, verification", "Setting customer expectations honestly"]),
                ]),
                mod(2, "Calling Models Like an Engineer", [
                    ch(1, "The Chat Completions Pattern Across Providers",
                       "Teaches the OpenAI-compatible request pattern that dominates the industry, with system and user roles and streaming responses.",
                       "Learner can implement a provider-neutral client with error handling and streaming.",
                       "Build a client wrapper that works against two providers with a switch and a fallback.",
                       3, ["One request shape, many providers", "Roles and message structure", "Streaming responses", "Errors, retries and provider fallback"]),
                    ch(2, "Local Models with Ollama: Zero-Dependency AI",
                       "Runs open-weights models locally, learning model selection, resource limits and the offline deployment shape some customers demand.",
                       "Learner can run a local model and articulate when local beats hosted.",
                       "Serve a local model with Ollama and produce the local-versus-hosted decision table.",
                       3, ["Open-weights models at your desk", "Serving and resource limits", "The local decision: privacy, cost, capability", "A customer conversation about local"]),
                    ch(3, "Cost, Latency and Rate Limits: The Operations View",
                       "Builds the measurement habit: cost per call, latency budgets, token discipline and rate-limit handling.",
                       "Learner can measure and reduce a feature's cost per request by at least a third.",
                       "Instrument a client for cost and latency, then optimize a prompt to cut measured spend.",
                       3, ["Counting tokens is counting money", "Latency budgets and user patience", "Rate limits as engineering constraints", "Caching: the biggest lever"]),
                    ch(4, "Choosing Models by Task and Budget",
                       "Teaches the model-selection framework: capability, context, cost and privacy, and re-evaluating as the field changes.",
                       "Learner can produce and defend a model-selection matrix for a scenario.",
                       "Build the selection matrix for three scenarios including one privacy-constrained one.",
                       2.5, ["Capability tiers and what they mean", "The selection matrix", "Re-evaluation triggers", "Avoiding model-name lock-in"]),
                ]),
            ],
        ),
        course(
            num=2,
            title="Prompt Engineering and Structured Outputs",
            desc=(
                "Prompting as an engineering discipline: instruction design, few-shot "
                "selection, structured output schemas, validation and repair, and version "
                "control with regression testing."
            ),
            objectives=[
                "Design instructions that survive real-world input variety.",
                "Constrain models to schemas with structured output modes.",
                "Validate and repair model output programmatically.",
                "Version prompts and gate changes with regression suites.",
            ],
            modules=[
                mod(1, "Prompting as Engineering", [
                    ch(1, "Prompts as Programs: Instructions, Context and Examples",
                       "Teaches the prompt as a program: explicit instructions, context injection and worked examples, with the failure taxonomy of vague prompts.",
                       "Learner can dissect a prompt into its four parts and diagnose a failing prompt's part.",
                       "Dissect and repair three failing prompts, naming the failing part each time.",
                       3, ["The anatomy of a prompt", "Instructions: task, format, constraints", "Context: what the model needs and no more", "The failure taxonomy"]),
                    ch(2, "System Prompts and Role Design",
                       "Covers the system prompt as policy - persona, scope, refusal rules - and its interaction with user input.",
                       "Learner can write a system prompt that survives adversarial user input.",
                       "Write an assistant policy prompt and run the ten-probe adversarial test against it.",
                       3, ["Policy, not personality", "Scope, refusals and edge rules", "When user content meets policy", "The adversarial probe habit"]),
                    ch(3, "Few-Shot Patterns and Example Selection",
                       "Teaches few-shot examples as the highest-leverage prompt component and the discipline of choosing and maintaining examples.",
                       "Learner can improve a task with few-shot examples and explain selection choices.",
                       "Improve extraction quality with few-shot examples and ablate their contribution in a table.",
                       3, ["Examples teach better than instructions", "Choosing examples: coverage and contrast", "How many and how long", "Maintaining the example set"]),
                    ch(4, "Reasoning Patterns: Chain-of-Thought and Decomposition",
                       "Covers stepwise reasoning patterns, when they help accuracy and when they only burn tokens.",
                       "Learner can decide and test when reasoning patterns pay for their tokens.",
                       "Test reasoning patterns on two tasks and write the token-cost versus accuracy verdict.",
                       3, ["Thinking in tokens", "Structured reasoning patterns", "When more tokens lie", "Cost-aware reasoning decisions"]),
                ]),
                mod(2, "Structured Outputs", [
                    ch(1, "JSON Mode and Schema-Constrained Generation",
                       "Teaches forcing valid JSON against a schema, the single most important integration skill in AI engineering.",
                       "Learner can constrain a model to a schema and parse output into validated objects.",
                       "Implement schema-constrained extraction of tickets from emails into validated objects.",
                       3.5, ["Why free text fails integrations", "JSON modes and their guarantees", "Writing the schema from the data need", "Parsing into typed objects"]),
                    ch(2, "Tool Schemas as Structured Contracts",
                       "Introduces tool and function schemas as the structured-output contract that powers agents in School 15.",
                       "Learner can write a tool schema the model calls correctly and validate its arguments.",
                       "Define two tool schemas and verify correct calls against a call log.",
                       3, ["Functions as the model's vocabulary", "Writing precise schemas", "Validation of arguments", "From schema to reliable calls"]),
                    ch(3, "Validation, Repair and the Boundary Discipline",
                       "Covers the output boundary: validate with schemas, repair with retries and feedback, log every failure mode.",
                       "Learner can implement a validate-repair-log loop with measurable failure rates.",
                       "Build the repair loop for the extraction service and chart its failure-rate reduction.",
                       3.5, ["Trust nothing, validate everything", "Repair as feedback, not hope", "Failure-mode logging", "The boundary discipline"]),
                ]),
                mod(3, "Managing Prompts at Scale", [
                    ch(1, "Prompt Libraries, Versioning and Change Review",
                       "Treats prompts as code: files in Git, semantic versioning, changelogs and review before deployment.",
                       "Learner can run a prompt library with versioned changes and review gates.",
                       "Establish the prompt library in Git with versioning and a change-review template.",
                       2.5, ["Prompts are code", "Versioning and changelogs", "The review gate", "Documenting intent with prompts"]),
                    ch(2, "Prompt Regression Testing with Golden Sets",
                       "Builds the regression harness: golden input-output pairs, run on every prompt change, with thresholds.",
                       "Learner can gate a prompt change on a regression suite with pass thresholds.",
                       "Build the golden-set suite for the extraction prompts and gate one real change with it.",
                       3.5, ["Golden sets as snapshots of intent", "From vibes to thresholds", "Running on every change", "When the suite says no"]),
                ]),
            ],
        ),
        course(
            num=3,
            title="Embeddings and Vector Databases",
            desc=(
                "From the embedding mathematics of S6 to production vector stores: model "
                "choice, chunking, indexing and the search quality discipline that School 15 "
                "builds RAG on."
            ),
            objectives=[
                "Choose and use embedding models for a domain.",
                "Chunk documents deliberately and measure the difference.",
                "Operate a vector database with metadata and filtering.",
                "Evaluate and tune retrieval quality honestly.",
            ],
            modules=[
                mod(1, "Embeddings from Intuition to Application", [
                    ch(1, "Embeddings: Meaning as Geometry",
                       "Connects S6 cosine similarity to real semantic search: similar meanings, nearby vectors, in practice.",
                       "Learner can explain and demonstrate semantic search finding paraphrases keywords miss.",
                       "Build a mini semantic search over 50 support questions and show the keyword-miss case.",
                       3, ["Meaning as direction, revisited", "What embeddings capture and miss", "Building a first semantic search", "The keyword-miss demonstration"]),
                    ch(2, "Choosing and Using Embedding Models",
                       "Covers embedding model selection, dimensions, multilingual needs and switching costs.",
                       "Learner can select an embedding model for a domain and measure its fit.",
                       "Compare two embedding models on a small relevance test and recommend one with evidence.",
                       2.5, ["Families of embedding models", "Dimensions, cost and quality", "Domain and language fit", "Switching costs and mitigation"]),
                    ch(3, "Chunking: Slicing Documents for Retrieval",
                       "Teaches chunking strategies - fixed, overlapping, structural - and their measurable effect on retrieval.",
                       "Learner can choose a chunking strategy with measured evidence rather than habit.",
                       "Compare chunking strategies on a real document set with the retrieval harness built in-course.",
                       3.5, ["Why chunking decides retrieval", "Fixed, overlap and structural strategies", "Metadata attached at chunk time", "Measuring the difference"]),
                ]),
                mod(2, "Vector Search Systems", [
                    ch(1, "Vector Databases: Chroma, Qdrant and pgvector",
                       "Operates the three store shapes an FDE will meet: embedded, standalone and the database you already run.",
                       "Learner can load, query and filter a vector store in two of the three shapes.",
                       "Load the same corpus into a vector store in two shapes and run identical filtered queries.",
                       3.5, ["The three deployment shapes", "Collections, vectors and metadata", "Filtered similarity search", "Choosing by the surrounding system"]),
                    ch(2, "Similarity Search in Practice: Top-K, Thresholds and Hybrid Signals",
                       "Tunes retrieval behavior: k values, score thresholds and combining signals for precision.",
                       "Learner can tune a retrieval endpoint's k and threshold against measured relevance.",
                       "Tune retrieval parameters against a labeled relevance set and chart the trade-off.",
                       3, ["Top-K and its consequences", "Score thresholds and calibration", "Where vectors miss: identifiers and codes", "Preview: hybrid with keywords"]),
                    ch(3, "Indexing Strategies and Scale Trade-offs [Optional]",
                       "Covers approximate indexes and their quality-speed trade-offs at awareness-plus depth for larger deployments.",
                       "Learner can explain the approximate-index trade-off and when exact search is right.",
                       "Demonstrate the recall-versus-speed trade-off on a growing corpus and write the notes.",
                       2.5, ["Exact search and its ceiling", "Approximate indexes as compromises", "Recall as the budget", "Right-sizing indexes"],
                       tag="optional"),
                ]),
            ],
        ),
    ],
)
