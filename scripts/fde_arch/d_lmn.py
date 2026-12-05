# FDE Master Curriculum v1.0 - Schools L, M and N (source-of-truth + audit corrections)
# All three schools were module-level only in the source; full chapter/lesson breakdowns
# authored per the unified ID convention (C-01/C-02/C-03). C-15 boundaries applied.

SCHOOLS = [
{
 "letter": "L",
 "title": "AI Agents and Intelligent Workflow Automation",
 "stage": "Intermediate",
 "objective": "Develop the ability to build AI systems that interact with tools, execute controlled workflows, and solve multi-step tasks.",
 "project": {
   "name": "School project",
   "brief": "Develop a business operations assistant that can retrieve customer information, create support tickets, prepare reports, and request human approval before executing sensitive actions.",
   "rubric": ["Working multi-step agent behaviour", "Correct and validated tool use", "Safety controls (permissions, approval gates)", "Evaluation of agent behaviour", "Documentation of the workflow and limits"],
 },
 "courses": [
   ("L1", "AI Agent Foundations", "J3", [
     ("Agent Concepts", [
       ("What Agents Are", ["Agents, Tools, Goals and Environments", "Levels of Autonomy"]),
       ("When Agents Help", ["Agentic vs Single-Call Patterns", "Agent Use Cases"]),
     ]),
     ("Agent Architecture", [
       ("The Parts of an Agent", ["Model, Instructions and Tools", "State and the Execution Loop"]),
       ("Designing an Agent", ["Designing the Loop", "Stopping Conditions"]),
     ]),
     ("Agent Decision-Making", [
       ("Planning", ["Task Decomposition", "Planning Strategies"]),
       ("Action Selection", ["Choosing the Next Action", "Recovering from Bad Choices"]),
     ]),
     ("Agent Memory", [
       ("Conversation Memory", ["Conversation Memory", "Short-Term Memory"]),
       ("Persistence", ["Persistent Memory", "Forgetting and Summarizing"]),
     ]),
   ]),
   ("L2", "Tool Calling and Function Integration", "L1, F4, G1", [
     ("Function Calling Fundamentals", [
       ("Defining Tools", ["Tool Schemas", "Tool Descriptions That Models Understand"]),
       ("The Tool Loop", ["Calling Functions from a Model", "Returning Results to the Model"]),
     ]),
     ("Connecting APIs and Databases", [
       ("Connecting External Systems", ["Wrapping an API as a Tool", "Querying Databases via Tools"]),
       ("Real-World Tools", ["Search Tools", "Calculation and Data Tools"]),
     ]),
     ("Tool Validation and Permissions", [
       ("Validation", ["Validating Tool Inputs", "Guarding Tool Outputs"]),
       ("Permissions", ["Tool Permission Models", "Least Privilege for Agents"]),
     ]),
     ("Handling Tool Failures and Retries", [
       ("Failures", ["Common Tool Failure Modes", "Error Messages Agents Can Use"]),
       ("Retries", ["Retry Strategies", "Fallback Tools"]),
     ]),
     ("Human Approval and Controlled Execution", [
       ("Approval Gates", ["Human-in-the-Loop Approval", "Escalation Patterns"]),
       ("Controlled Execution", ["Bounded Execution", "Confirmation for Sensitive Actions"]),
     ]),
   ]),
   ("L3", "Agent Frameworks and Orchestration", "L2", [
     ("LangChain Foundations", [
       ("LangChain Concepts", ["Components and Chains", "First Steps in LangChain"]),
       ("Building with LangChain", ["Chains and Tools", "Structured Output with LangChain"]),
     ]),
     ("LangGraph and Stateful Workflows", [
       ("LangGraph Concepts", ["Graphs and Nodes", "State Management"]),
       ("Stateful Workflows", ["Cycles and Branching", "Checkpointing Workflows"]),
     ]),
     ("Multi-Step Agent Workflows", [
       ("Designing Workflows", ["From Task to Workflow Design", "Steps, Tools and Checks"]),
       ("Robust Workflows", ["Error Paths", "Idempotent Steps"]),
     ]),
     ("Multi-Agent Concepts and Coordination", [
       ("Multi-Agent Patterns", ["Coordinator and Worker Patterns", "Handoffs Between Agents"]),
       ("Coordination Mechanics", ["Shared State", "Message Passing"]),
     ], "Tagged: advanced (optional specialization depth) - see the optional specialisations list in the production rules."),
     ("Agent Framework Selection and Architecture", [
       ("Choosing a Framework", ["Framework Trade-offs", "When to Build Without a Framework"]),
       ("Architecture", ["Framework-Agnostic Design", "Migration and Lock-in Risks"]),
     ]),
   ]),
   ("L4", "Production Agent Engineering", "L3", [
     ("Agent Evaluation and Testing", [
       ("Testing Agents", ["Building Agent Test Cases", "Regression Testing for Agents"]),
       ("Evaluation", ["Scoring Agent Runs", "Human Review of Agent Behaviour"]),
     ]),
     ("Agent Safety and Permissions", [
       ("Safety Design", ["Threats from Agentic Systems", "Permission Boundaries"]),
       ("Controls", ["Sandboxing", "Output Filtering"]),
     ]),
     ("Execution Limits and Cost Management", [
       ("Limits", ["Step and Time Limits", "Runaway Agent Loops"]),
       ("Cost", ["Measuring Agent Costs", "Budgeting Tool and Token Spend"]),
     ]),
     ("Monitoring Agent Behaviour", [
       ("Observability", ["Tracing Agent Steps", "Logging Tool Calls"]),
       ("Alerting", ["Detecting Bad Behaviour", "Alert Thresholds"]),
     ]),
     ("Human-in-the-Loop Workflows", [
       ("Designing Oversight", ["Where Humans Add Value", "Review Queues"]),
       ("Managing Overload", ["Review Fatigue", "Progressive Autonomy"]),
     ]),
     ("Production Deployment and Maintenance", [
       ("Deployment", ["Deploying Agents", "Versioning Prompts and Tools"]),
       ("Maintenance", ["Updating Agents Safely", "Post-Deployment Monitoring"]),
     ], "Boundary: general deployment, containers and CI/CD are taught in School M; this module covers agent-specific deployment concerns."),
   ]),
 ],
},
{
 "letter": "M",
 "title": "Cloud Computing, Docker and Deployment Engineering",
 "stage": "Advanced",
 "objective": "Teach learners to deploy applications outside their local computers and operate them in real environments.",
 "project": {
   "name": "School project",
   "brief": "Containerize and deploy a full-stack application with PostgreSQL, automated testing, HTTPS, and a CI/CD pipeline.",
   "rubric": ["Reproducible containerized build", "Working production deployment with HTTPS", "Database setup and migrations", "Automated pipeline (tests, build, deploy)", "Operational documentation and rollback plan"],
 },
 "courses": [
   ("M1", "Cloud Computing Fundamentals", "D1", [
     ("Cloud Concepts", [
       ("What the Cloud Is", ["Cloud Computing", "Service Models: IaaS, PaaS, SaaS"]),
       ("Deployment Models", ["Public, Private and Hybrid Cloud", "Choosing a Deployment Model"]),
     ]),
     ("Cloud Infrastructure", [
       ("Core Infrastructure", ["Compute", "Storage", "Networking"]),
       ("Virtual Machines", ["Virtual Machines", "Connecting to Cloud VMs with SSH"]),
     ]),
     ("Cloud Services", [
       ("Managed Services", ["Managed Databases", "Object Storage"]),
       ("Hosting Options", ["Serverless Computing", "Application Hosting"]),
     ]),
     ("Cloud Architecture", [
       ("Regions and Resilience", ["Regions and Availability Zones", "Scalability"]),
       ("Designing for Failure", ["Resilience Patterns", "Single Points of Failure"]),
     ]),
     ("Cloud Cost Management", [
       ("Understanding Costs", ["Resource Usage and Pricing", "Reading a Cloud Bill"]),
       ("Controlling Costs", ["Budgeting", "Avoiding Surprise Bills"]),
     ]),
   ]),
   ("M2", "Docker and Containerization", "M1, C2", [
     ("Container Foundations", [
       ("VMs vs Containers", ["Virtual Machines vs Containers", "What Is a Container?"]),
       ("Images", ["Images and Layers", "Image Registries"]),
     ]),
     ("Docker Fundamentals", [
       ("Getting Started", ["Installing Docker", "The Docker CLI"]),
       ("Running Containers", ["Running and Stopping Containers", "Container Logs and Inspection"]),
     ]),
     ("Dockerfiles", [
       ("Writing a Dockerfile", ["From and Layers", "Copying Files and Managing Dependencies"]),
       ("Build Practice", ["Building Images", "Debugging Failed Builds"]),
     ]),
     ("Docker Compose", [
       ("Multi-Container Apps", ["The Compose File", "Service Communication"]),
       ("Compose Workflows", ["Common Compose Commands", "Local Stacks with a Database"]),
     ]),
     ("Container Engineering", [
       ("Persistence and Config", ["Volumes", "Networking in Containers", "Environment Variables"]),
       ("Image Optimization", ["Smaller Images", "Image Optimization Trade-offs"]),
     ]),
   ]),
   ("M3", "Application Deployment", "M2, F4, E2", [
     ("Deployment Foundations", [
       ("Environments", ["Development, Staging and Production", "What Changes in Production"]),
       ("Deployment Basics", ["Deploying a First Application", "Zero-Downtime Thinking"]),
     ]),
     ("Deploying Backend Applications", [
       ("Hosting FastAPI", ["Hosting a FastAPI App", "Managing Application Processes"]),
       ("Production Servers", ["Reverse Proxies", "Workers and Scaling"]),
     ]),
     ("Deploying Frontend Applications", [
       ("Static Hosting", ["Building a Frontend for Production", "Static Hosting Services"]),
       ("CDNs and Caching", ["CDN Basics", "HTTP Caching for Web Performance"]),
     ]),
     ("Database Deployment", [
       ("Managed PostgreSQL", ["Managed PostgreSQL Setup", "Connection Management"]),
       ("Schema in Production", ["Running Migrations in Production", "Backups Before Schema Changes"]),
     ]),
     ("Domain and HTTPS Configuration", [
       ("Domains", ["DNS Records for Your App", "Domain Setup"]),
       ("HTTPS", ["TLS Certificates", "Certificate Renewal"]),
     ]),
     ("Production Configuration", [
       ("Configuration and Secrets", ["Environment Variables in Production", "Managing Secrets"]),
       ("Deployment Settings", ["Configuration Checklists", "Documenting a Deployment"]),
     ]),
   ]),
   ("M4", "DevOps and CI/CD", "M3", [
     ("DevOps Foundations", [
       ("What DevOps Is", ["Development and Operations Collaboration", "The DevOps Mindset"]),
       ("Working Together", ["Shared Responsibility", "Blameless Culture"]),
     ]),
     ("CI/CD Fundamentals", [
       ("Pipelines", ["Build, Test and Deploy Pipelines", "What CI/CD Buys You"]),
       ("Pipeline Design", ["Pipeline Stages", "Fast Feedback"]),
     ]),
     ("GitHub Actions", [
       ("Workflows", ["Workflow Files", "Triggers and Jobs"]),
       ("Automated Testing", ["Running Tests in CI", "Status Checks and Branch Protection"]),
     ]),
     ("Infrastructure as Code", [
       ("Terraform Concepts", ["Declarative Infrastructure", "Terraform Basics"]),
       ("IaC Practice", ["State and Plans", "Applying Changes Safely"]),
     ]),
     ("Release Engineering", [
       ("Releases", ["Versioning", "Rollbacks"]),
       ("Release Management", ["Release Checklists", "Managing Release Risk"]),
     ]),
   ]),
 ],
},
{
 "letter": "N",
 "title": "Production Engineering, Security and Observability",
 "stage": "Advanced",
 "objective": "Ensure learners can build dependable, secure, maintainable applications rather than applications that only work during demonstrations.",
 "project": {
   "name": "School project",
   "brief": "Audit an existing deployed application, identify security and reliability issues, implement improvements, and produce an operational readiness report.",
   "rubric": ["Systematic audit with evidence", "Correct prioritization of issues", "Implemented improvements", "Operational readiness report quality", "Follow-up recommendations"],
 },
 "courses": [
   ("N1", "Software Testing and Quality Assurance", "D3, F4", [
     ("Testing Fundamentals", [
       ("Principles", ["Testing Principles", "What Testing Proves"]),
       ("Planning", ["Test Planning", "Choosing What to Test"]),
     ]),
     ("Unit and Integration Testing", [
       ("Unit Testing", ["Test Frameworks", "Mocks and Fixtures"]),
       ("Integration and Database Tests", ["Integration Testing", "Database Tests"]),
     ], "Boundary (D-03): C2 = run and write a first test; D3 = systematic unit and integration testing as a habit; this course = professional QA."),
     ("End-to-End Testing", [
       ("User Workflows", ["End-to-End Testing", "Browser Automation"]),
       ("Acceptance", ["Acceptance Tests", "When E2E Tests Pay Off"]),
     ]),
     ("Performance Testing", [
       ("Load and Stress", ["Load Testing", "Stress Testing"]),
       ("Response Times", ["Response-Time Testing", "Reading Performance Results"]),
     ]),
     ("AI Testing", [
       ("LLM Test Sets", ["Building LLM Test Datasets", "Expected Behaviour for AI Features"]),
       ("Evaluation Harnesses", ["Evaluation Harnesses", "Regression Testing for AI"]),
     ]),
   ]),
   ("N2", "Security Engineering", "F4, M1", [
     ("Security Foundations", [
       ("Threat Thinking", ["Threats, Vulnerabilities and Risk", "Attack Surfaces"]),
       ("Security Principles", ["Least Privilege", "Defense in Depth"]),
     ]),
     ("Application Security", [
       ("Input and Injection", ["Input Validation", "Injection Attacks"]),
       ("Auth Security", ["Authentication Attacks and Defenses", "Authorization Pitfalls"]),
     ], "Boundary (D-06): attack-surface view; server implementation in F4-M04; client-side integration in G1-M03; enterprise identity architecture in P3-M02."),
     ("Data Security", [
       ("Encryption", ["Encryption at Rest and in Transit", "Secrets Management"]),
       ("Access and Classification", ["Access Policies", "Data Classification"]),
     ]),
     ("API and Cloud Security", [
       ("API Protection", ["API Protection", "Identity and Permissions for APIs"]),
       ("Cloud Security", ["Secure Configurations", "Shared Responsibility in Practice"]),
     ]),
     ("AI Security", [
       ("Prompt-Level Risks", ["Prompt Injection Deep Dive", "Sensitive Data Exposure in AI Features"]),
       ("Agentic Risks", ["Unsafe Tool Use", "AI-Specific Risks Checklist"]),
     ]),
   ]),
   ("N3", "Monitoring and Observability", "M3", [
     ("Observability Foundations", [
       ("The Three Pillars", ["Logs", "Metrics", "Traces"]),
       ("Instrumentation", ["What to Instrument", "Structured Logging"]),
     ]),
     ("Application Monitoring", [
       ("Errors and Performance", ["Error Tracking", "Performance Monitoring"]),
       ("Health", ["Health Checks", "Alerting on Health"]),
     ]),
     ("Distributed Tracing", [
       ("Tracing Requests", ["Requests Across Services", "Correlation IDs"]),
       ("Analyzing Dependencies", ["Dependency Analysis", "Finding Bottlenecks in Traces"]),
     ]),
     ("Incident Management", [
       ("Detection and Investigation", ["Detecting Incidents", "Investigating Incidents"]),
       ("Root Cause and Recovery", ["Root Cause Analysis in Production", "Recovery"]),
     ], "Boundary (D-05): the production incident lifecycle lives here; logical fault-finding in A2-M03; business-process diagnosis in O1-M03."),
     ("AI Observability", [
       ("Model and Token Metrics", ["Model Latency", "Token Costs"]),
       ("AI-Specific Signals", ["Retrieval Quality Metrics", "Agent Execution Traces"]),
     ]),
   ]),
   ("N4", "Reliability and Production Operations", "N3", [
     ("Reliability Fundamentals", [
       ("What Reliability Means", ["Availability", "Reliability and Resilience"]),
       ("Setting Targets", ["Reliability Targets", "Cost of Downtime"]),
     ]),
     ("Error Handling", [
       ("Resilience Patterns", ["Timeouts and Retries", "Circuit Breakers"]),
       ("Degrading Gracefully", ["Graceful Degradation", "Fallbacks"]),
     ], "Boundary (D-07): production failure handling; language mechanics in C1-M04/C2-M04; web error responses in F4-M03; API client resilience in G1-M05."),
     ("Data Recovery", [
       ("Backups", ["Backup Strategies", "Testing Backups"]),
       ("Recovery", ["Restoration", "Disaster Recovery Basics"]),
     ]),
     ("Operational Readiness", [
       ("Runbooks and Alerts", ["Runbooks", "Alerts That Get Acted On"]),
       ("Service Levels", ["Service-Level Indicators", "Service-Level Objectives"]),
     ]),
     ("Incident Response", [
       ("Escalation", ["Escalation Paths", "Roles During Incidents"]),
       ("Learning", ["Postmortems", "Continuous Improvement"]),
     ]),
   ]),
 ],
},
]
