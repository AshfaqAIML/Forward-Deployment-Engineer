"""School 17 - Cloud Deployment, Containers, CI/CD and Production Operations."""

from model import ch, mod, course, school

S17 = school(
    num=17,
    name="Cloud Deployment, Containers, CI/CD and Production Operations",
    purpose=(
        "Take working applications to running, observed, secure production systems: cloud "
        "deployment concepts, Docker, CI/CD pipelines, LLMOps versioning, security and "
        "responsible AI practice, and monitoring and debugging in production."
    ),
    why=(
        "The FDE's name contains 'deployed'. Customers keep software that runs reliably, "
        "stays within budget, resists abuse and can be debugged at 3 a.m. - and the habits "
        "that produce those qualities are exactly this school."
    ),
    prereqs=[10, 12, 16],
    outcomes=[
        "Deploy containerized applications to a platform-as-a-service with proper configuration and HTTPS.",
        "Write Dockerfiles and Compose environments and push images to registries.",
        "Build CI/CD pipelines that test, evaluate and deploy automatically with rollback paths.",
        "Harden deployments against the OWASP risks and AI-specific threats, and operate responsibly with customer data.",
        "Run systems with structured logs, metrics, tracing, alerts and runbooks, and debug them in production.",
    ],
    tools=["Docker and Docker Compose", "GitHub Actions", "A free-tier PaaS account (for example, Render)", "A domain or the platform's default domain", "The S16 support copilot as the deployment target"],
    project={
        "name": "Production Deployment of the Support Copilot",
        "what": "The S16 support copilot deployed end to end: Dockerized, deployed via CI/CD to a free-tier platform with environment-based configuration and HTTPS, secrets managed properly, an OWASP-based security review completed, structured logging and health monitoring live, an alert that fires on failure, and a runbook - plus a production report with the deployment pipeline diagram and evidence of a rolled-back bad release.",
        "skills": ["Docker", "PaaS deployment", "CI/CD pipelines", "Eval-gated releases", "Security review", "Secrets management", "Monitoring and alerting", "Runbook writing"],
    },
    skills=[
        "Cloud service literacy", "PaaS deployment", "Environment configuration",
        "Secrets management", "Container concepts", "Dockerfiles",
        "Docker Compose", "Image registries", "CI pipelines", "CD and rollbacks",
        "Prompt and config versioning", "Eval-gated deployment", "Threat modeling basics",
        "Least privilege", "PII handling", "Prompt injection defense",
        "Responsible AI practice", "Structured logging", "Metrics and health checks",
        "Tracing", "Alerting", "On-call and runbooks", "Incident review",
    ],
    courses=[
        course(
            num=1,
            title="Cloud Computing and Deployment Fundamentals",
            desc=(
                "Cloud concepts without vendor hype, deploying a first application to a "
                "free-tier platform-as-a-service, and the configuration, domain and cost "
                "discipline that production demands."
            ),
            objectives=[
                "Reason about compute options: servers, containers and serverless.",
                "Deploy an application to a PaaS with managed supporting services.",
                "Manage configuration, secrets and domains in the cloud.",
                "Read a cloud bill and control cost."
            ],
            modules=[
                mod(1, "Cloud Concepts Without Vendor Hype", [
                    ch(1, "What the Cloud Actually Is: Someone Else's Computers",
                       "Demystifies the cloud as rented, managed computers, and the vendor-neutral model underneath every provider's marketing.",
                       "Learner can explain what a cloud provider operates and what remains their own responsibility.",
                       "Write the responsibility split for a deployed web app across self-managed, PaaS and raw-server options.",
                       2.5, ["Renting managed computers", "The responsibility split, drawn", "The same ideas behind every vendor", "Why FDEs must speak cloud plainly"]),
                    ch(2, "Compute Options: Servers, Containers and Serverless",
                       "Covers the three compute shapes and the deployment, scaling and cost profile of each.",
                       "Learner can choose a compute option for a given workload and defend it.",
                       "Choose compute options for three workloads, including one AI-inference-bound case.",
                       3, ["Virtual machines: the familiar box", "Containers: packed and portable", "Serverless: functions on demand", "Matching the option to the workload"]),
                    ch(3, "Managed Databases, Managed AI and the Cost Discipline",
                       "Covers managed services - databases, caches, model APIs - and the unit-cost arithmetic that keeps cloud bills predictable.",
                       "Learner can estimate a deployment's monthly cost from its usage profile and spot cost risks.",
                       "Estimate the copilot's monthly cost at three usage levels and mark the two biggest risks.",
                       3, ["Managed databases and their pricing shape", "Model APIs as metered utilities", "Estimating before deploying", "Budgets, alerts and the surprise list"]),
                ]),
                mod(2, "Deploying Your First Application", [
                    ch(1, "From Localhost to the Internet: The Deployment Mental Model",
                       "Maps every gap between 'works on my machine' and 'runs in production': processes, environments, dependencies, data and restarts - then closes it by deploying to a free-tier PaaS.",
                       "Learner can deploy a working application to a public URL and explain each gap that was closed.",
                       "Deploy the S10 ticket API to a free-tier PaaS and pass its public smoke test.",
                       3.5, ["The five gaps of deployment", "What a PaaS does for you", "First deploy, step by step", "Verifying the public URL"]),
                    ch(2, "Environments, Configuration and Secrets in the Cloud",
                       "Teaches environment-based configuration in deployment reality: variables, secret stores and never-bake-secrets-into-images.",
                       "Learner can configure a deployed app entirely through environment variables and rotate a secret without redeploying.",
                       "Move all copilot configuration to environment variables and demonstrate a secret rotation.",
                       3, ["Config by environment", "Where secrets live and do not", "Rotation without downtime", "Auditing what ships in the image"]),
                    ch(3, "Domains, HTTPS, Health Checks and Restarts",
                       "Covers the production contract: custom domains, certificates, health endpoints and what the platform does when health fails.",
                       "Learner can wire a health endpoint, explain certificate handling and demonstrate restart-on-failure.",
                       "Add a health endpoint, break it deliberately, and document the platform's recovery behavior.",
                       3, ["Domains and certificates as routine", "Health endpoints as the contract", "Restart policies and failure detection", "Zero-downtime ideas, plainly"]),
                ]),
            ],
        ),
        course(
            num=2,
            title="Docker and Containerization",
            desc=(
                "Containers from concept to practice: images, layers, Dockerfiles, Compose "
                "environments and registries - the packaging that makes deployment and "
                "collaboration reproducible."
            ),
            objectives=[
                "Explain what images and containers are and why they exist.",
                "Write efficient Dockerfiles for Python applications.",
                "Run multi-service local environments with Compose.",
                "Publish images to a registry for deployment."
            ],
            modules=[
                mod(1, "Container Concepts", [
                    ch(1, "Why 'It Works on My Machine' Happens",
                       "Demonstrates the environment problem once, painfully, then shows the container as its systematic solution.",
                       "Learner can reproduce an environment failure and explain which layer mismatch caused it.",
                       "Reproduce a dependency-mismatch failure between two machines, then fix and explain it.",
                       2.5, ["The mismatch tour: versions, libraries, files", "Reproducing the classic failure", "Isolation as the idea", "What problems remain unsolved"]),
                    ch(2, "Images and Containers: The Snapshot Idea",
                       "Teaches images as frozen snapshots and containers as running instances, with layers as the efficiency mechanism.",
                       "Learner can explain image, container, layer and registry and their relationships.",
                       "Label an annotated diagram of the image-container-registry relationship correctly.",
                       2.5, ["Images: frozen and shippable", "Containers: images, running", "Layers and the sharing win", "Registries as the library"]),
                ]),
                mod(2, "Dockerizing Applications", [
                    ch(1, "Writing Your First Dockerfile",
                       "Teaches the Dockerfile vocabulary - base image, copy, install, run - and the run-local-build workflow.",
                       "Learner can write a Dockerfile that runs a Python application correctly.",
                       "Containerize the ticket API and run it locally with a passing smoke test.",
                       3, ["The Dockerfile as a recipe", "Base images and choosing them", "COPY, install and expose", "Running and verifying locally"]),
                    ch(2, "Layer Caching and Small Images",
                       "Covers the build cache discipline - order for cache hits - and the slim-image practices that speed deploys and cut risk.",
                       "Learner can restructure a Dockerfile for cache hits and cut its size substantially.",
                       "Restructure the copilot Dockerfile and measure build time and image size before and after.",
                       3, ["How the cache works", "Ordering for cache hits", "Slim bases and multi-stage ideas", "Measuring what you ship"]),
                    ch(3, "Docker Compose: Multi-Service Local Environments",
                       "Teaches Compose for the realistic local stack: application, database and cache as one command.",
                       "Learner can define and run a three-service local environment for the copilot.",
                       "Define the copilot's local stack in Compose, including its database, and verify a clean first run.",
                       3, ["Services in one file", "Networking between services", "Volumes and data that survives", "One command up, one command down"]),
                    ch(4, "Registries and the Road to Production Containers",
                       "Covers publishing images to registries and how deployment platforms consume them - the bridge to CI/CD.",
                       "Learner can push an image to a registry and deploy from it.",
                       "Push the copilot image to a registry and deploy it by reference from the PaaS.",
                       2.5, ["Registries: public and private", "Tagging as versioning", "Push, pull, deploy", "From registry to running service"]),
                ]),
            ],
        ),
        course(
            num=3,
            title="CI/CD and Basic LLMOps",
            desc=(
                "GitHub Actions pipelines that test, build and deploy automatically - "
                "extended with the AI-era operations discipline: versioning prompts and "
                "configs together and gating deploys on evaluation."
            ),
            objectives=[
                "Build a CI pipeline that runs tests on every commit.",
                "Automate deployment on merge with a rollback path.",
                "Version prompts, data and configuration as one releasable unit.",
                "Gate releases on evaluation suites."
            ],
            modules=[
                mod(1, "Continuous Integration with GitHub Actions", [
                    ch(1, "CI Thinking: Every Commit Gets Checked",
                       "Establishes the CI contract: every push runs the same checks a human reviewer would demand.",
                       "Learner can explain what CI prevents and what belongs in a pipeline.",
                       "Define the check contract for the copilot: every check a reviewer should demand, justified.",
                       2.5, ["From 'works for me' to 'the pipeline says'", "What belongs in CI - and what does not", "Fast feedback as the design goal", "The badge as a promise"]),
                    ch(2, "Your First Pipelines: Test, Lint and Build",
                       "Implements the standard pipeline in GitHub Actions: workflows, jobs, caching and artifacts.",
                       "Learner can build a green pipeline with tests, linting and a container build.",
                       "Build the copilot CI pipeline with tests, lint and image build passing on a fresh commit.",
                       3.5, ["Workflow anatomy in YAML", "Jobs, steps and caching", "Secrets in CI, done right", "Reading and fixing red pipelines"]),
                ]),
                mod(2, "Continuous Delivery and Rollbacks", [
                    ch(1, "From Pipeline to Production: Deploy on Merge",
                       "Automates the last mile: pipeline builds the image, pushes it and deploys it with environment promotion.",
                       "Learner can wire merge-to-deploy automation and verify it end to end.",
                       "Wire the deploy-on-merge pipeline and verify with a real commit reaching production.",
                       3.5, ["The deploy job", "Promoting between environments", "Deploy checks and timing", "Proof: commit to URL"]),
                    ch(2, "Rollbacks, Feature Flags and Bad Releases",
                       "Covers recovery as a designed feature: rollback paths, flag-based kill switches and the release discipline that makes rollback rare.",
                       "Learner can execute a rollback under a timer and cut a bad feature with a flag.",
                       "Execute a timed rollback drill and a flag kill-switch drill, writing the incident notes for each.",
                       3, ["Reversibility as a requirement", "Rollback drills, timed", "Flags as blast-radius control", "The release checklist"]),
                ]),
                mod(3, "LLMOps: Versioning and Eval-Gated Releases", [
                    ch(1, "Versioning Prompts, Config and Data Together",
                       "Teaches the AI-era release unit: code, prompts, model choices and reference data versioned as one coherent release.",
                       "Learner can ship a release where prompts and code travel together with traceable versions.",
                       "Package a copilot release with versioned prompts and configs and demonstrate traceability.",
                       3, ["The expanded release unit", "Prompts in the repository", "Model choice as configuration", "Traceability from answer to version"]),
                    ch(2, "Eval-Gated Deployment: Quality as a Release Check",
                       "Wires the S16 golden-set suite into the pipeline: no deploy that regresses quality, with thresholds that mean something.",
                       "Learner can gate a deploy on evaluation and demonstrate a blocked bad release.",
                       "Add the eval gate to the pipeline and demonstrate it blocking a deliberately degraded release.",
                       3.5, ["Evaluations in the pipeline", "Thresholds and their meaning", "When evals are flaky", "The blocked-release report"]),
                    ch(3, "The MLOps Landscape and Where It Is Heading [Optional]",
                       "Orients learners in the wider MLOps world - experiment tracking, monitoring for model drift - at awareness depth.",
                       "Learner can name the MLOps practices that matter and when each becomes necessary.",
                       "Write the one-page MLOps landscape map for the portfolio notes.",
                       2.5, ["Experiment tracking", "Model registries and lineage", "Drift and its monitoring", "What to adopt when"],
                       tag="optional"),
                ]),
            ],
        ),
        course(
            num=4,
            title="Security, Privacy and Responsible AI",
            desc=(
                "The security, privacy and responsible AI practices FDE deployments are "
                "judged by: threat thinking, secrets and least privilege, personal data, "
                "AI-specific threats like prompt injection, and frameworks and policies "
                "customers ask about."
            ),
            objectives=[
                "Think in threats: who attacks what, how and why.",
                "Manage secrets and access with least privilege.",
                "Handle personal data responsibly in AI systems.",
                "Defend against AI-specific threats, including prompt injection.",
                "Apply responsible AI frameworks and write a deployment AI policy."
            ],
            modules=[
                mod(1, "Security Fundamentals for Deployed Engineers", [
                    ch(1, "Threat Thinking: Who Attacks What and Why",
                       "Introduces threat modeling at FDE depth: assets, entry points, attackers and the OWASP risk lens.",
                       "Learner can produce a simple threat model for a deployed application.",
                       "Threat-model the copilot in one page: assets, entry points and top five risks.",
                       3, ["Assets, entry points and actors", "The OWASP Top 10 as a checklist", "Threat modeling in one page", "Risk-ranked findings"]),
                    ch(2, "Secrets Management: Keys Are the Crown Jewels",
                       "Covers the secret lifecycle: creation, storage, rotation and the audit that proves none leaked into code or history.",
                       "Learner can run the secret lifecycle and clean a leaked secret from history.",
                       "Rotate every copilot secret and scrub one planted secret from Git history.",
                       3, ["Every secret has a lifecycle", "Storage: environment, vaults, never Git", "Rotation as routine", "When a secret leaks: the response"]),
                    ch(3, "Least Privilege and Access Design",
                       "Teaches access design: service accounts, scopes, database roles and the audit trail customers require.",
                       "Learner can scope every component's access to the minimum and document the reasoning.",
                       "Scope the copilot's components to least privilege and pass the access audit checklist.",
                       3, ["Principle of least privilege, concretely", "Service accounts and their scopes", "Database roles and query rights", "The access audit trail"]),
                ]),
                mod(2, "Data Privacy in Customer Deployments", [
                    ch(1, "Personal Data: What Counts and How to Minimize",
                       "Covers what personal data is, minimization by design and the data inventory customers request.",
                       "Learner can build a data inventory with minimization decisions for an AI feature.",
                       "Build the copilot's data inventory with each field's purpose and minimization decision.",
                       3, ["Personal data beyond names", "Purpose limitation and inventory", "Minimization by design", "The data inventory customers ask for"]),
                    ch(2, "Retention, Residency and Deletion",
                       "Covers the lifecycle questions customers' legal teams ask: how long data lives, where it goes and how it dies.",
                       "Learner can define retention, residency and deletion behavior for a deployed feature.",
                       "Write the data lifecycle policy for the copilot and implement the retention job.",
                       3, ["Retention schedules by purpose", "Residency and region choices", "Deletion that includes backups and logs", "The lifecycle policy"]),
                    ch(3, "Prompt Injection and Data Exfiltration in AI Systems",
                       "Teaches the AI-specific threats customers now expect defenses for: direct and indirect prompt injection, tool abuse and exfiltration channels.",
                       "Learner can demonstrate an indirect prompt injection and a defense that contains it.",
                       "Demonstrate indirect injection through a poisoned document and contain it with layered defenses.",
                       3.5, ["Injection: the new injection", "Indirect injection through content", "Tool abuse and escalation limits", "Defense in depth for AI systems"]),
                ]),
                mod(3, "Responsible AI Practice", [
                    ch(1, "Bias, Fairness and Honest Expectation Setting",
                       "Covers where bias enters AI systems and the fairness vocabulary, with the expectation-setting FDEs owe customers.",
                       "Learner can identify bias entry points in a pipeline and set honest expectations about them.",
                       "Audit the copilot for bias entry points and write the expectation-setting section of the report.",
                       3, ["Where bias enters pipelines", "Fairness vocabulary that works in meetings", "Auditing your own system", "Expectations that prevent lawsuits"]),
                    ch(2, "Disclosure, Human Oversight and the Deployment AI Policy",
                       "Turns frameworks - NIST AI RMF and OWASP resources - into a one-page AI policy a customer can sign.",
                       "Learner can write a deployment AI policy covering disclosure, oversight and limits.",
                       "Write the copilot's AI policy, cross-referenced to the frameworks, and note what it commits the team to.",
                       3, ["What regulators and customers now expect", "NIST AI RMF as a shared vocabulary", "Disclosure and human oversight design", "The one-page AI policy"]),
                ]),
            ],
        ),
        course(
            num=5,
            title="Monitoring, Logging and Observability",
            desc=(
                "Operating what you deployed: structured logs, metrics and health, tracing "
                "requests through the stack, debugging AI behavior in production, and the "
                "alerting, on-call and incident habits that keep systems trusted."
            ),
            objectives=[
                "Implement structured logging and meaningful metrics.",
                "Trace a request end to end across services.",
                "Debug AI behavior with production evidence.",
                "Run alerts, on-call rotations and runbooks, and learn from incidents."
            ],
            modules=[
                mod(1, "Operating a Deployed System", [
                    ch(1, "Observability: Logs, Metrics and Traces",
                       "Introduces the three pillars of observability and the questions each answers about a running system.",
                       "Learner can assign a production question to the right pillar and instrument for it.",
                       "Assign 15 production questions to logs, metrics or traces and justify the edge cases.",
                       3, ["Three pillars, three questions", "What logs answer", "What metrics answer", "What traces answer"]),
                    ch(2, "Structured Logging in Python That People Can Read",
                       "Teaches structured JSON logging with request IDs and the query discipline that makes logs usable at 3 a.m.",
                       "Learner can convert print debugging to structured logs and answer questions with them.",
                       "Convert the copilot to structured logging and answer five questions from its logs alone.",
                       3, ["Structured beats print, always", "Levels that mean something", "Request IDs across the stack", "Never log these things"]),
                    ch(3, "Metrics That Matter and Health Dashboards",
                       "Covers the metrics worth tracking - latency, errors, saturation, cost, tokens - and a simple dashboard that answers 'is it healthy?'",
                       "Learner can define a health metric set with alert thresholds and build the dashboard.",
                       "Define the copilot's metric set and thresholds and publish a health dashboard.",
                       3, ["Latency, errors and saturation", "Cost and token metrics for AI", "Thresholds that mean something", "The one-glance health page"]),
                ]),
                mod(2, "Debugging in Production", [
                    ch(1, "Tracing a Request End to End",
                       "Implements request tracing through API, retrieval, model and database - and reads it to find where time and errors live.",
                       "Learner can trace a slow request and pinpoint the expensive stage.",
                       "Trace a slow copilot request and cut its latency by fixing the stage the trace indicts.",
                       3.5, ["Correlation IDs in practice", "Instrumenting each stage", "Reading a trace like a detective", "Finding the expensive stage"]),
                    ch(2, "Debugging AI Behavior in Production",
                       "Applies the S16 debug method in production: reproduce with real logged context, bisect the pipeline, and fix under evidence.",
                       "Learner can debug a production AI failure from logs to root cause.",
                       "Diagnose a seeded production failure from logs and traces, and write the postmortem note.",
                       3.5, ["Production debugging, colder and harder", "Reproducing from logged context", "Bisecting the live pipeline", "The evidence-first fix"]),
                ]),
                mod(3, "Alerts, On-Call and Incident Practice", [
                    ch(1, "Alerts That Reach a Human, Runbooks That Work",
                       "Designs the alerting layer - what wakes a human, what waits for morning - and the runbooks that make 3 a.m. survivable.",
                       "Learner can define alert severity tiers and write the two runbooks a system needs first.",
                       "Write the alert rules and the two core runbooks, then pass a simulated 3 a.m. drill.",
                       3.5, ["Alert fatigue and how to cause it", "Severity tiers and paging rules", "The runbook template that works", "The 3 a.m. drill"]),
                    ch(2, "Incident Reviews and Learning Culture",
                       "Covers blameless postmortems, the incident timeline habit and turning incidents into tests and guardrails.",
                       "Learner can run a postmortem that produces systemic fixes rather than blame.",
                       "Run the postmortem for the deployment drill's incident and ship its two systemic fixes.",
                       3, ["Blameless, and why it works", "Timeline discipline", "Actions: tests, alerts, guardrails", "Learning as the product of incidents"]),
                ]),
            ],
        ),
    ],
)
