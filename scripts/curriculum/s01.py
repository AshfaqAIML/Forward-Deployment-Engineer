"""School 1 - Forward Deployment Engineering Foundations."""

from model import ch, mod, course, school

S1 = school(
    num=1,
    name="Forward Deployment Engineering Foundations",
    purpose=(
        "Introduce the Forward Deployed Engineer (FDE) role, the customer-facing engineering "
        "mindset, and the study system, portfolio and toolchain the rest of the programme runs on."
    ),
    why=(
        "FDE work is organized around customer outcomes rather than product backlogs. Learners "
        "who understand the role, keep a learning journal and build a public portfolio from "
        "week one progress faster and finish the programme with evidence of skill rather than "
        "only certificates."
    ),
    prereqs=[],
    outcomes=[
        "Explain what an FDE is, does and is accountable for, to a non-technical listener.",
        "Describe the customer engagement lifecycle from first call to handover.",
        "Operate a study system: journal, spaced practice and a getting-unstuck routine.",
        "Maintain a public portfolio repository with readable project documentation.",
        "Analyze a real deployment story and identify the engineering decisions in it.",
    ],
    tools=["GitHub account and repository", "VS Code", "Markdown learning journal", "Modern browser"],
    project={
        "name": "Portfolio Repository and Deployment Story Analysis",
        "what": "A public GitHub portfolio with a learning journal plus a 500-word structured analysis of one real AI deployment case, answering what was built, for whom, what broke and why the design choices were made.",
        "skills": ["Role vocabulary", "Written technical communication", "Evidence-first documentation", "Portfolio practice"],
    },
    skills=[
        "FDE role literacy", "Customer engagement lifecycle literacy",
        "Learning-in-public habits", "Case-study analysis", "Portfolio practice",
    ],
    courses=[
        course(
            num=1,
            title="The Forward Deployed Engineer Role and Ecosystem",
            desc=(
                "Defines the FDE role, its place in the software industry, and the engagement "
                "lifecycle that frames every technical topic in the rest of the programme."
            ),
            objectives=[
                "Define the FDE role and distinguish it from adjacent engineering roles.",
                "Walk through the stages of a customer engagement and the artifacts each stage produces.",
                "Recognize the systems and stack an FDE deploys into at a customer site.",
            ],
            modules=[
                mod(1, "Understanding the FDE Role", [
                    ch(1, "What a Forward Deployed Engineer Is and Does",
                       "Defines the FDE as an engineer deployed alongside customers who configures, extends, integrates and ships products into real business environments.",
                       "Learner can explain the FDE role in two plain sentences to a non-technical listener.",
                       "Write a 150-word role summary in the learning journal.",
                       2, ["Where the role came from", "Build, integrate, deploy, support: the four FDE activities", "How FDE teams are organized", "What success looks like in the first year"]),
                    ch(2, "How FDE Work Differs from Product Engineering, Data Science and Consulting",
                       "Contrasts the FDE with the software engineer, data scientist, solutions architect and consultant on mission, cadence and deliverables.",
                       "Learner can place a given task description on the correct role and justify the placement.",
                       "Sort a list of 12 real task cards by role and defend two choices in writing.",
                       2, ["Product engineering: roadmap and codebase", "Data science: models and experiments", "Consulting: recommendations without shipping", "The FDE overlap and the difference that matters"]),
                    ch(3, "The Customer Engagement Lifecycle from First Call to Handover",
                       "Walks the lifecycle: discovery, solution design, build, deploy, monitor and handover, with the artifact each stage owes the customer.",
                       "Learner can name the six lifecycle stages and one artifact per stage.",
                       "Draw the engagement lifecycle as a diagram in the journal and annotate each stage's artifact.",
                       2.5, ["First call and discovery", "Proposal and solution design", "Build and iterate with the customer", "Deploy, monitor and hand over"]),
                    ch(4, "The Skills Map of a Job-Ready FDE",
                       "Previews the skills this programme builds and maps them to the four stages, so learners can self-assess and plan.",
                       "Learner can locate their own current level on the programme skills map.",
                       "Complete the baseline self-assessment checklist against the skills map.",
                       2, ["Technical skills vs customer-facing skills", "The four-stage skills map", "Self-assessment against the map", "Planning gaps deliberately"]),
                ]),
                mod(2, "The Technology and Business Landscape FDEs Work In", [
                    ch(1, "How Software Companies Deliver Value: Products, Platforms and Services",
                       "Explains products, platforms and services as business models and why companies hire FDEs to close the last mile to each customer.",
                       "Learner can explain why a product that works for most customers still needs deployed engineering for the rest.",
                       "Write a short journal note: one product, one platform, one service, and where each needs an FDE.",
                       2, ["Products and their limits at customer sites", "Platforms and ecosystems", "Services and consulting models", "The last-mile problem FDEs solve"]),
                    ch(2, "The Modern AI Application Stack an FDE Deploys Into",
                       "Tours the stack - frontend, API, database, model APIs, vector store, monitoring - as a picture learners will build piece by piece.",
                       "Learner can label the components of a modern AI application architecture diagram.",
                       "Label a blank architecture diagram of an AI assistant and describe one data flow end to end.",
                       2.5, ["Frontend, backend and data layer", "Where model APIs sit", "Vector stores and why they appear", "Operations and monitoring around the stack"]),
                    ch(3, "Reading a Customer's Existing Systems: A Guided Tour",
                       "Introduces the enterprise systems an FDE most often meets - CRM, ERP, ticketing, data warehouse - and how they connect.",
                       "Learner can identify which customer system owns a given piece of business data.",
                       "Match 10 business statements to the system of record that owns each fact.",
                       2, ["CRMs: where customer relationships live", "ERPs: orders, inventory, finance", "Ticketing and support systems", "Data warehouses and exports"]),
                ]),
            ],
        ),
        course(
            num=2,
            title="Learning Setup, Portfolio and Study System",
            desc=(
                "Establishes the working environment, the portfolio repository and the study "
                "habits that carry a self-directed learner through an 800-hour programme."
            ),
            objectives=[
                "Set up every account and tool the programme uses.",
                "Create and structure a portfolio repository with a learning journal.",
                "Apply a repeatable study and getting-unstuck routine.",
            ],
            modules=[
                mod(1, "Your Learning Environment and Portfolio Foundation", [
                    ch(1, "How This Programme Is Organized and How to Use It",
                       "Explains schools, courses, modules, chapters and lessons, the identification codes, tags and hour budgets, and how to plan study around them.",
                       "Learner can navigate the curriculum inventory and locate any chapter by its code.",
                       "Look up three given chapter codes in the companion workbook and note their schools.",
                       2, ["The five-level hierarchy", "Identification codes and tags", "How hour budgets work", "Planning a week of study"]),
                    ch(2, "Setting Up the Tools the Programme Uses",
                       "Installs and verifies Python, VS Code, Git and a browser devtools setup, producing a working toolchain before any heavy content begins.",
                       "Learner's machine passes a toolchain verification checklist.",
                       "Run the setup verification checklist and record results in the journal.",
                       2.5, ["Installing Python and checking the version", "VS Code and the integrated terminal", "Git installation and first configuration", "Browser developer tools orientation"]),
                    ch(3, "Creating Your Portfolio Repository and Learning Journal",
                       "Creates the public GitHub repository that will hold every artifact of the programme, with a journal structure that survives 800 hours.",
                       "Learner has a public repository with journal and project folders and a first commit.",
                       "Publish the portfolio repository with a journal entry for week one.",
                       2.5, ["Repository structure for a career", "README that grows with you", "Journal formats that work", "Commit messages as documentation"]),
                    ch(4, "Study Systems for Self-Directed Learners",
                       "Teaches spaced practice, exercise-first learning and a getting-unstuck routine so long programmes are completed, not abandoned.",
                       "Learner can describe and schedule their own study routine and stuck protocol.",
                       "Write a personal study protocol: schedule, routine and getting-unstuck rules.",
                       2, ["Spaced practice and why cramming fails for engineering", "Exercise-first learning", "The 30-minute stuck rule", "Tracking energy and honesty in the journal"]),
                ]),
                mod(2, "Thinking and Working Like an FDE from Day One", [
                    ch(1, "Learning in Public and Documenting Decisions",
                       "Shows how publishing work and recording decisions builds the trust and visibility that FDE careers run on.",
                       "Learner can write a short decision record: context, options, choice, reason.",
                       "Publish one decision record in the journal using the four-part format.",
                       2, ["Why engineers publish", "The four-part decision record", "Writing for future readers", "Handling imperfection in public"]),
                    ch(2, "Case Study Analysis: A Real AI Deployment Story",
                       "Applies a repeatable analysis method to one publicized deployment of AI technology, separating what was built, for whom and why it worked or failed.",
                       "Learner can analyze an unfamiliar deployment story using the five-question method.",
                       "Write the 500-word deployment story analysis that anchors this school's project.",
                       3, ["Finding credible deployment stories", "The five-question analysis method", "Separating vendor claims from architecture", "Writing the analysis for a reader"]),
                    ch(3, "Baseline Self-Assessment and Your Personal Learning Plan",
                       "Turns the skills map into a personal plan with priorities, checkpoints and honest time estimates.",
                       "Learner has a written personal learning plan with stage checkpoints.",
                       "Draft the personal learning plan and link it from the portfolio README.",
                       2, ["Honest baselines beat optimistic ones", "Choosing priorities from the skills map", "Checkpoint cadence", "Reviewing the plan monthly"]),
                ]),
            ],
        ),
    ],
)
