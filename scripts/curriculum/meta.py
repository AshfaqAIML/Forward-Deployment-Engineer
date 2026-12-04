"""Programme-level metadata: stages, subject-area traceability, competency map,
assessment framework, study sequence, technology choices and references."""

PROGRAM_TITLE = "Forward Deployed Engineer"
PROGRAM_SUBTITLE = "Complete Entry-Level to Job-Ready Learning Programme"
DOC_TITLE = "Master Curriculum Architecture"
DOC_VERSION = "Version 1.0 - for review"
DOC_DATE = "December 2026"

STAGES = [
    {
        "num": 1,
        "name": "Absolute Beginner Foundations",
        "schools": "1-6",
        "intent": (
            "Takes a learner with basic computer knowledge to the point where they can read and "
            "write small programs, work comfortably in a terminal, use Git and GitHub, and "
            "understand the machines, networks and mathematics that later schools assume. "
            "The FDE role, its vocabulary and its working habits are introduced here so that "
            "every later skill has a customer context."
        ),
        "gate": (
            "Learner can build and test a small Python program that reads files and produces "
            "output, manage it in a Git repository, and explain what happens when that program "
            "is run on a machine and served over the internet."
        ),
    },
    {
        "num": 2,
        "name": "Core Software and Data Engineering",
        "schools": "7-12",
        "intent": (
            "Builds the professional engineering core: problem-solving with data structures, "
            "relational databases and SQL, frontend development with HTML, CSS, JavaScript and "
            "TypeScript, backend development with REST APIs, data pipelines, and the system "
            "design and engineering practices that turn code into maintainable products."
        ),
        "gate": (
            "Learner can design a relational schema, expose it through a documented and secured "
            "REST API with a component-based web frontend, load data into it through a repeatable "
            "pipeline, and defend the design in a short written architecture document."
        ),
    },
    {
        "num": 3,
        "name": "AI Application Engineering and Deployment",
        "schools": "13-17",
        "intent": (
            "Applies the engineering core to modern AI systems: machine learning fundamentals, "
            "generative AI and LLM APIs, prompt engineering with structured outputs, embeddings "
            "and vector databases, RAG systems, agents and tool calling, enterprise integration, "
            "end-to-end AI application development, evaluation, and production deployment with "
            "containers, CI/CD, security and observability."
        ),
        "gate": (
            "Learner can build, evaluate and deploy a grounded AI application - for example a "
            "retrieval-augmented assistant with citations - on public infrastructure with "
            "automated tests, monitoring and a documented runbook."
        ),
    },
    {
        "num": 4,
        "name": "Customer-Facing Engineering and Production Projects",
        "schools": "18",
        "intent": (
            "Concentrates the customer-facing half of the FDE role that technical schools can "
            "only simulate: discovery and requirements, solution design and technical "
            "communication, a production-grade capstone built for a simulated customer, and the "
            "portfolio, interview and job-search skills that convert competence into offers."
        ),
        "gate": (
            "Learner can run a discovery conversation, turn findings into a scoped and "
            "cost-conscious solution design, deliver and demo the deployed capstone, and present "
            "a portfolio that evidences every stage of the programme."
        ),
    },
]

# ---------------------------------------------------------------------------
# Traceability: every subject area from the programme brief maps to a home in
# the 18 schools. "decision" records where the brief's 32 areas were merged,
# split or re-sequenced and why.
# ---------------------------------------------------------------------------
SUBJECT_AREAS = [
    ("Introduction to Forward Deployment Engineering", "S1", "Both S1 courses cover the role, lifecycle and working habits."),
    ("Computer and internet fundamentals", "S2", "Split into two courses: machines and software, then networks and the web."),
    ("Programming fundamentals", "S3", "Merged with Python into one school; the first course is language-first, not pseudo-code."),
    ("Python programming", "S3", "Courses 2 and 3 cover the ecosystem, testing and OOP after first-principles programming."),
    ("JavaScript and TypeScript fundamentals", "S9", "One school, two courses; TypeScript is taught after practical JavaScript."),
    ("Command line, Linux, and development environments", "S4", "Single course covering shell, Linux concepts, text processing, workstation and SSH."),
    ("Git and GitHub", "S5", "Standalone school so version control is solid before Stage 2 collaborative work."),
    ("Data structures and problem-solving fundamentals", "S7", "Taught in Python after collections are known from S3, before algorithm-heavy interviews in S18."),
    ("Mathematics and statistics foundations for AI", "S6", "Placed at the end of Stage 1 so cosine similarity is known before embeddings in S14."),
    ("SQL and relational databases", "S8", "SQLite to PostgreSQL; schema design studio is the school project."),
    ("Data handling and integration", "S11", "pandas plus ETL thinking; enterprise integration patterns moved to S15-C3 where they are applied."),
    ("HTML, CSS, and frontend fundamentals", "S9", "First two modules of course 1."),
    ("Backend development and REST APIs", "S10", "FastAPI course includes consuming external APIs and webhooks, both daily FDE work."),
    ("Software engineering and system design fundamentals", "S12", "Two courses: engineering practices, then system design for FDEs."),
    ("Machine learning foundations", "S13", "Course 1: supervised learning and honest evaluation with scikit-learn."),
    ("Deep learning foundations", "S13", "Course 2 at working depth using pretrained models; fine-tuning theory tagged [Specialization]."),
    ("Generative AI and large language models", "S14", "Course 1 covers mechanics, APIs, local models and cost."),
    ("Prompt engineering and structured outputs", "S14", "Course 2 treats prompting as an engineering discipline with tests."),
    ("Embeddings and vector databases", "S14", "Course 3; chunking taught here, retrieval tuning later in S15."),
    ("Retrieval-Augmented Generation (RAG)", "S15", "Course 1 spans first chatbot to production patterns such as multi-tenancy."),
    ("AI agents and tool/function calling", "S15", "Course 2 includes agent architectures, MCP and safety."),
    ("AI application development", "S16", "Course 1 builds a full-stack AI product end to end."),
    ("Testing and evaluation of AI systems", "S16", "Course 2: golden sets, LLM-as-judge, CI regression for AI apps."),
    ("Cloud computing and deployment", "S17", "Course 1 is vendor-neutral; labs deploy on local Docker and a free-tier PaaS."),
    ("Docker and containerization", "S17", "Course 2, before CI/CD which depends on it."),
    ("CI/CD and basic MLOps", "S17", "Course 3: GitHub Actions plus prompt/config versioning and eval-gated deploys."),
    ("Security, privacy, and responsible AI", "S17", "Course 4 anchors the topic; secrets, auth and prompt-injection risks are threaded earlier too."),
    ("Monitoring, logging, observability, and debugging", "S17", "Course 5; debugging habits introduced as early as S3 and S9."),
    ("Customer discovery and requirements engineering", "S18", "Course 1; S1 gives an awareness preview only, to avoid duplication."),
    ("Solution design and technical communication", "S18", "Course 2, immediately before the capstone that applies it."),
    ("Production-ready projects and capstone development", "S18", "Course 3 runs three build sprints with a handover pack and demo."),
    ("FDE interview and portfolio preparation", "S18", "Course 4 closes the programme with portfolio, resume and interview practice."),
]

# ---------------------------------------------------------------------------
# Skills-to-role competency map. Depth levels:
#   Core    - can perform independently at entry level
#   Working - can perform with occasional guidance
#   Aware   - understands concepts and vocabulary; limited hands-on
# ---------------------------------------------------------------------------
ROLE_LEVELS = ["Core", "Working", "Aware"]
ROLE_MAP = [
    # (skill area, Entry-Level FDE, AI/ML Engineer, Integration Engineer, Data Engineer, Full-Stack Developer)
    ("Python programming", "Core", "Working", "Working", "Working", "Working"),
    ("JavaScript and TypeScript", "Working", "Aware", "Working", "Aware", "Core"),
    ("SQL and relational modeling", "Core", "Working", "Core", "Core", "Working"),
    ("Linux and the command line", "Core", "Working", "Core", "Core", "Working"),
    ("Git and collaborative development", "Core", "Core", "Core", "Core", "Core"),
    ("Testing and quality practices", "Working", "Working", "Working", "Working", "Core"),
    ("REST API development", "Core", "Working", "Core", "Working", "Core"),
    ("Component-based frontend development", "Working", "Aware", "Working", "Aware", "Core"),
    ("Data pipelines and ETL", "Working", "Aware", "Core", "Core", "Working"),
    ("System design and architecture", "Working", "Working", "Working", "Working", "Core"),
    ("Machine learning foundations", "Working", "Core", "Aware", "Working", "Aware"),
    ("Deep learning with pretrained models", "Working", "Core", "Aware", "Aware", "Aware"),
    ("LLM APIs, prompting and structured outputs", "Core", "Core", "Working", "Aware", "Working"),
    ("Embeddings and vector search", "Core", "Core", "Working", "Working", "Aware"),
    ("RAG system engineering", "Core", "Core", "Working", "Working", "Working"),
    ("AI agents and tool calling", "Core", "Core", "Working", "Aware", "Working"),
    ("Enterprise system integration (OAuth2, sync patterns)", "Working", "Aware", "Core", "Working", "Working"),
    ("AI system testing and evaluation", "Core", "Core", "Aware", "Working", "Working"),
    ("Cloud and PaaS deployment", "Core", "Working", "Core", "Working", "Core"),
    ("Docker and containerization", "Core", "Working", "Core", "Working", "Core"),
    ("CI/CD and basic MLOps", "Working", "Core", "Working", "Working", "Core"),
    ("Security, privacy and responsible AI", "Working", "Working", "Core", "Working", "Working"),
    ("Monitoring and observability", "Working", "Working", "Core", "Working", "Core"),
    ("Customer discovery and requirements", "Core", "Aware", "Working", "Aware", "Aware"),
    ("Solution design and technical communication", "Core", "Working", "Core", "Working", "Working"),
]
ROLES = [
    "Entry-Level FDE (target role)",
    "AI/ML Engineer",
    "Integration Engineer",
    "Data Engineer",
    "Full-Stack Developer",
]

# ---------------------------------------------------------------------------
# Assessment framework
# ---------------------------------------------------------------------------
ASSESSMENT_PHILOSOPHY = (
    "The programme is assessed on evidence, not seat time. Every level of the content "
    "hierarchy ends in a check that produces an artifact or a demonstrated skill, and every "
    "assessment is measured against a published rubric rather than a curve. The pass bar is "
    "'Meets' on every rubric row; learners who fall short re-study only the failed rows and "
    "re-attempt, because later chapters depend on earlier ones being genuinely secure."
)

ASSESSMENT_LEVELS = [
    {
        "name": "End-of-chapter knowledge checks",
        "scope": "Every chapter",
        "form": "Five to eight short self-marked questions mixing recall and application, "
                "plus the named chapter exercise performed in the learner's own repository.",
        "rubric": "Chapter exercises are checked against the stated outcome; the learner "
                  "self-scores against worked guidance.",
    },
    {
        "name": "End-of-module practical exercises",
        "scope": "Every module",
        "form": "One consolidated mini-task that combines the module's chapters into a single "
                "small artifact (a script, a query set, a page, a prompt suite).",
        "rubric": "Four-row rubric: correctness, completeness, code or content quality, and a "
                  "written explanation of one design decision.",
    },
    {
        "name": "End-of-course assessments",
        "scope": "Every course",
        "form": "A 30-60 minute closed-book knowledge test plus an open-book practical build "
                "task using the course's skills on a fresh scenario.",
        "rubric": "Knowledge test pass mark 80 percent; practical task scored on the standard "
                  "four-row rubric with course-specific criteria.",
    },
    {
        "name": "Stage-gate reviews",
        "scope": "End of each of the four stages",
        "form": "The learner presents the stage's portfolio artifacts in a recorded walkthrough "
                "and answers 'why' questions about decisions, simulating a customer review.",
        "rubric": "A stage-specific rubric built from the stage's declared gate; the walkthrough "
                  "and the artifacts must independently reach 'Meets'.",
    },
    {
        "name": "Capstone project examination",
        "scope": "End of the programme",
        "form": "The simulated-customer capstone: discovery notes, requirements, solution "
                "design, deployed application, tests, evaluation results, runbook, handover "
                "documentation and a live demo.",
        "rubric": "Eight-row rubric: discovery quality, requirements discipline, solution "
                  "design, build quality, testing and evaluation, deployment and operations, "
                  "documentation, and the demo as customer communication.",
    },
]

RUBRIC_SCALE = (
    "Four-point scale used throughout: Not yet - the artifact is missing or does not run; "
    "Developing - runs but has gaps against the criteria; Meets - satisfies every criterion, "
    "the programme's pass bar; Exceeds - satisfies every criterion and shows one deliberate, "
    "well-argued improvement beyond the brief."
)

AI_USE_POLICY = (
    "Knowledge tests are closed-book and closed-AI. Practical exercises may be built with AI "
    "assistance, but the learner must write, in their own words, how any AI-generated portion "
    "works and must be able to explain or modify it on demand in stage-gate walkthroughs. The "
    "capstone requires a short disclosure of the AI tools used and where."
)

# ---------------------------------------------------------------------------
# Study sequence guidance
# ---------------------------------------------------------------------------
STUDY_SEQUENCE = [
    {
        "step": 1,
        "title": "Stage 1 in order: S1 to S6",
        "detail": "Study S1 to S5 sequentially; each school assumes the previous one's habits. "
                  "S6 mathematics may be interleaved with S3-S5 practice: study one math module "
                  "per week alongside programming so formulas stay connected to code.",
    },
    {
        "step": 2,
        "title": "Stage 2 with one deliberate parallel: S7 to S12",
        "detail": "S7, S8 and S9 can partly overlap: learners alternating database days and "
                  "frontend days retain both better. S10 requires S8 and S9. S11 and S12 assume "
                  "everything before them and are best taken sequentially.",
    },
    {
        "step": 3,
        "title": "Stage 3 in strict order: S13 to S17",
        "detail": "The AI schools are the most dependency-dense part of the programme: S14 "
                  "embeddings assume S6 similarity; S15 RAG assumes S14; S16 assumes S15; S17 "
                  "deployment assumes S10 and S16. Do not reorder this stage.",
    },
    {
        "step": 4,
        "title": "Stage 4 as a block: S18",
        "detail": "The customer-facing school works best taken as an unbroken block, because "
                  "discovery feeds design, design feeds the capstone, and the career course "
                  "rewrites the portfolio while the capstone is fresh.",
    },
    {
        "step": 5,
        "title": "Optional and specialization detours",
        "detail": "Modules tagged [Optional] can be skipped on a first pass without breaking "
                  "dependencies and revisited after the stage-gate. [Specialization] modules "
                  "are best deferred until after S18, when the learner's target role is clear.",
    },
    {
        "step": 6,
        "title": "Cadence and review checkpoints",
        "detail": "After every module: run the knowledge checks and the module exercise, and "
                  "update the learning journal. After every course: take the course assessment "
                  "before opening the next course. At every stage gate: record the portfolio "
                  "walkthrough before advancing, even when self-assessed.",
    },
]

PLACEMENT_NOTE = (
    "Learners with prior experience should use each school's outcomes table as a placement "
    "self-check: pass the end-of-course assessment cold and skip the school; fail any row and "
    "study the matching modules only. The dependency map in Part C states exactly which "
    "schools each later school assumes."
)

# ---------------------------------------------------------------------------
# Technology choices (vendor-neutral rationale)
# ---------------------------------------------------------------------------
TECH_CHOICES = [
    ("Core language", "Python", "Dominant language for AI engineering and data work; gentle syntax for beginners; taught first so every later school can use it.", "Transfers directly to any Python-based employer stack."),
    ("Secondary language", "JavaScript, then TypeScript", "The language of browsers and of many customer frontends; TypeScript adds the type discipline enterprise codebases expect.", "Transfers to all major frontend frameworks."),
    ("Databases", "SQLite, then PostgreSQL", "SQLite runs everywhere with zero setup for early chapters; PostgreSQL is the open-source standard for real deployments.", "SQL skills transfer to every relational engine."),
    ("Vector stores", "Chroma or Qdrant locally; pgvector for SQL-based deployments", "Open-source, run locally, and each represents a different deployment shape an FDE will actually meet.", "Vector search concepts transfer to all managed vector services."),
    ("Backend framework", "FastAPI", "Modern, typed, auto-documented; the most common Python choice for AI application services.", "Routing, validation and async concepts transfer to any web framework."),
    ("Frontend framework", "React", "The most requested component library in AI application and dashboard work; a compact course covers what an FDE needs.", "Component thinking transfers to Vue, Svelte and others."),
    ("Local models", "Ollama", "Runs open-weights models on the learner's own machine, so AI chapters never depend on paid accounts.", "The same models are available on every major cloud."),
    ("Model APIs", "Any OpenAI-compatible endpoint", "The OpenAI-compatible request format is an industry-wide de facto standard; exercises name the shape, not the vendor.", "One client library pattern works across providers."),
    ("Containers", "Docker and Docker Compose", "The industry-standard container toolchain; skills are identical on every operating system and cloud.", "Direct transfer to container-based cloud services."),
    ("CI/CD", "GitHub Actions", "Integrated with the GitHub workflow learners already use; YAML concepts transfer to all CI systems.", "Pipeline concepts transfer to GitLab CI and cloud build tools."),
    ("Deployment labs", "Local machine plus one free-tier platform-as-a-service", "Concepts are taught vendor-neutrally; labs use a free PaaS (such as Render) chosen only for accessibility, with the same steps mapped to equivalents on major clouds.", "Deployment thinking transfers; vendor consoles differ only in layout."),
    ("Security references", "OWASP Top 10 and OWASP GenAI resources, NIST AI RMF", "Free, vendor-neutral, internationally recognized frameworks.", "Framework vocabulary transfers across all enterprise customers."),
    ("Tool interoperability", "Model Context Protocol (MCP)", "An open standard for connecting models to tools and data sources; taught as one example of a broader pattern.", "Pattern-based; other protocols will follow the same shape."),
    ("Editor and tooling", "VS Code, Git, GitHub", "Free, industry-standard, and used together in the overwhelming majority of engineering teams.", "Universal."),
]

# ---------------------------------------------------------------------------
# References - official documentation only, canonical entry points
# ---------------------------------------------------------------------------
REFERENCES = [
    ("Foundations and Python", [
        ("Python 3 documentation (tutorial and standard library)", "https://docs.python.org/3/"),
        ("Python Packaging User Guide - pip and virtual environments", "https://packaging.python.org/"),
        ("pytest documentation", "https://docs.pytest.org/"),
        ("Unicode and character encoding", "https://www.unicode.org/"),
    ]),
    ("Systems, Linux and collaboration", [
        ("GNU Bash reference manual", "https://www.gnu.org/software/bash/manual/"),
        ("Linux man-pages project", "https://man7.org/linux/man-pages/"),
        ("Ubuntu Server documentation", "https://ubuntu.com/server/docs"),
        ("OpenSSH manual pages", "https://man.openbsd.org/ssh"),
        ("Git documentation", "https://git-scm.com/doc"),
        ("GitHub Docs (Actions, pull requests, repositories)", "https://docs.github.com/"),
        ("Visual Studio Code documentation", "https://code.visualstudio.com/docs/"),
    ]),
    ("Data and databases", [
        ("PostgreSQL documentation", "https://www.postgresql.org/docs/"),
        ("SQLite documentation", "https://www.sqlite.org/docs.html"),
        ("pandas documentation", "https://pandas.pydata.org/docs/"),
        ("NumPy documentation", "https://numpy.org/doc/"),
    ]),
    ("Web and APIs", [
        ("MDN Web Docs - HTML, CSS, JavaScript and HTTP", "https://developer.mozilla.org/"),
        ("TypeScript documentation", "https://www.typescriptlang.org/docs/"),
        ("React documentation", "https://react.dev/"),
        ("FastAPI documentation", "https://fastapi.tiangolo.com/"),
        ("Pydantic documentation", "https://docs.pydantic.dev/"),
        ("OAuth 2.0 framework", "https://oauth.net/2/"),
    ]),
    ("Machine learning and AI", [
        ("scikit-learn documentation", "https://scikit-learn.org/stable/"),
        ("Hugging Face documentation (models, transformers)", "https://huggingface.co/docs"),
        ("Ollama project (local model runtime)", "https://github.com/ollama/ollama"),
        ("Chroma vector database documentation", "https://docs.trychroma.com/"),
        ("Qdrant vector database documentation", "https://qdrant.tech/documentation/"),
        ("pgvector extension for PostgreSQL", "https://github.com/pgvector/pgvector"),
        ("Model Context Protocol specification", "https://modelcontextprotocol.io/"),
        ("OpenAI API reference (example of the OpenAI-compatible pattern)", "https://platform.openai.com/docs/"),
        ("Anthropic API documentation (second provider example)", "https://docs.anthropic.com/"),
    ]),
    ("Production, security and operations", [
        ("Docker documentation", "https://docs.docker.com/"),
        ("GitHub Actions documentation", "https://docs.github.com/actions"),
        ("OWASP Top 10 Web Application Security Risks", "https://owasp.org/www-project-top-ten/"),
        ("OWASP Generative AI Security resources", "https://genai.owasp.org/"),
        ("NIST AI Risk Management Framework", "https://www.nist.gov/itl/ai-risk-management-framework"),
        ("Render platform documentation (lab deployment target)", "https://render.com/docs/"),
    ]),
]
