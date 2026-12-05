# FDE Master Curriculum v1.0 - Schools O, P and Q (source-of-truth + audit corrections)
# Corrections applied: 9.5 (Course O3 re-scoped verbatim against School P), C-06 boundary notes,
# O1 chapter/lesson structure preserved from source with IDs restored; O2, O4, P and Q
# authored per the unified ID convention (C-01/C-02/C-03).

SCHOOLS = [
{
 "letter": "O",
 "title": "Customer Discovery, Business Analysis and Solution Engineering",
 "stage": "Advanced",
 "objective": "Teach learners how to understand customers, investigate business problems, collect requirements, and translate those requirements into engineering solutions.",
 "project": {
   "name": "School project",
   "brief": "Work through a simulated customer engagement. Interview a fictional business owner, document the existing workflow, identify problems, prepare a requirements document, and present a proposed software solution.",
   "rubric": ["Discovery quality (evidence, not assumptions)", "Accurate workflow documentation", "Clear problem definition", "Traceable requirements", "Customer-ready solution presentation"],
 },
 "courses": [
   ("O1", "Customer Discovery and Business Analysis", "A1", [
     ("Understanding Business Environments", [
       ("Business Models and Operations", ["What Is a Business Model?", "Business Departments"]),
       ("Business Processes and Stakeholders", ["Operational Workflows", "Stakeholders", "Customers and Users", "Business Objectives"]),
     ]),
     ("Customer Discovery", [
       ("Discovery Fundamentals", ["Understanding Customer Needs", "Asking Effective Questions"]),
       ("Interview Techniques", ["Stakeholder Interviews", "Identifying Pain Points", "Observing Existing Workflows", "Discovery Documentation"]),
     ]),
     ("Problem Definition", [
       ("Problem Identification", ["Symptoms vs Root Causes", "Problem Statements"]),
       ("Root Cause Analysis", ["Five Whys", "Fishbone Diagrams", "Constraints and Assumptions"]),
     ], "Boundary (D-05): business-process root cause analysis lives here; logical fault-finding in A2-M03; production incident investigation in N3-M04."),
     ("Business Process Analysis", [
       ("Workflow Mapping", ["Process Mapping", "Flowcharts", "BPMN Fundamentals"]),
       ("Process Improvement", ["Bottleneck Identification", "Automation Opportunities", "Measuring Process Efficiency"]),
     ]),
   ]),
   ("O2", "Requirements Engineering", "O1", [
     ("Functional Requirements", [
       ("Capturing Needs", ["User Needs and Features", "Use Cases"]),
       ("Defining Acceptance", ["Acceptance Criteria", "Writing Testable Requirements"]),
     ]),
     ("Non-Functional Requirements", [
       ("Quality Attributes", ["Security and Performance Requirements", "Availability and Scalability", "Usability"]),
       ("Trade-offs", ["Prioritizing Quality Attributes", "Documenting Constraints"]),
     ]),
     ("Requirements Documentation", [
       ("Document Types", ["BRD, PRD and SRS", "User Stories"]),
       ("Traceability", ["Requirement Traceability", "Keeping Documents Alive"]),
     ]),
     ("Requirements Validation", [
       ("Reviews", ["Stakeholder Reviews", "Finding Ambiguity"]),
       ("Managing Change", ["Prioritization", "Change Management"]),
     ]),
     ("Technical Feasibility", [
       ("Feasibility Inputs", ["Technical Constraints", "Data Availability"]),
       ("Dependencies", ["Dependency Mapping", "Integration Feasibility"]),
     ]),
   ]),
   ("O3", "Engagement-Level Solution Design", "O2, D3", [
     ("Translating Customer Requirements into a Solution Blueprint", [
       ("From Requirements to Blueprint", ["Mapping Requirements to Solution Components", "Writing the Solution Blueprint Document"]),
       ("Solution Blueprints", ["Sketching the Solution", "Checking Against Requirements"]),
     ]),
     ("Solution Documentation the Customer Can Read and Approve", [
       ("Customer-Ready Documents", ["Writing for Non-Technical Readers", "Structuring a Solution Document"]),
       ("Approval", ["Walkthroughs and Sign-off", "Versioning Customer Documents"]),
     ]),
     ("Build vs Buy Decisions for a Single Engagement", [
       ("The Decision", ["Build vs Buy Criteria", "Total Cost of Ownership Basics"]),
       ("Applying It", ["Cost and Time Considerations", "Documenting the Decision"]),
     ]),
     ("Proof-of-Concept and Prototype Design for Customer Validation", [
       ("Designing the POC", ["Scoping a Proof of Concept", "Prototype Design"]),
       ("Validating", ["Customer Validation Sessions", "Learning from Prototypes"]),
     ]),
     ("Solution Review, Sign-off and Handover to Delivery", [
       ("Review and Sign-off", ["Solution Reviews", "Getting Sign-off"]),
       ("Handover", ["Handover Packages", "Handover to Delivery Teams"]),
     ]),
   ], "Correction 9.5 applied: course re-scoped to engagement-level solution design - one solution for one customer within existing enterprise constraints, in documents the customer can read and approve. Cross-system architecture strategy is taught in School P. Moved: O3-M03 (framework/database/infrastructure selection) merges into P2-M03; O3-M02 general architecture documentation merges into P2-M06."),
   ("O4", "Technical Communication and Customer Collaboration", "O3", [
     ("Explaining Technical Concepts to Non-Technical People", [
       ("Translating", ["Jargon Discipline", "Analogies That Land"]),
       ("Checking Understanding", ["Confirming Understanding", "Adjusting to the Audience"]),
     ]),
     ("Technical Meetings and Demonstrations", [
       ("Meetings", ["Running Effective Technical Meetings", "Agendas and Outcomes"]),
       ("Demonstrations", ["Demo Preparation", "Presenting Under Pressure"]),
     ]),
     ("Writing Technical Proposals and Reports", [
       ("Proposals", ["Technical Proposals", "The Structure of a Winning Proposal"]),
       ("Reports", ["Technical Reports", "Executive Summaries"]),
     ]),
     ("Managing Feedback and Expectations", [
       ("Feedback", ["Gathering Feedback", "Closing the Loop"]),
       ("Expectations", ["Setting Expectations", "Managing Changes in Scope"]),
     ]),
     ("Communicating Risks, Blockers and Trade-offs", [
       ("Risks and Blockers", ["Communicating Risks Early", "Presenting Blockers with Options"]),
       ("Trade-offs", ["Explaining Trade-offs in Business Terms", "Trade-off Tables Customers Understand"]),
     ]),
     ("Knowledge Transfer and Customer Handover", [
       ("Handover", ["Knowledge Transfer Sessions", "Handover Documentation"]),
       ("After Handover", ["Support Transitions", "Success Metrics After Delivery"]),
     ]),
   ]),
 ],
},
{
 "letter": "P",
 "title": "System Design, Architecture and Integration Strategy",
 "stage": "Advanced",
 "objective": "Develop the ability to design complete systems instead of treating every feature as an isolated programming task.",
 "project": {
   "name": "School project",
   "brief": "Design a complete architecture for an AI-powered enterprise customer-support system. Include component diagrams, database schema, API specifications, authentication, integrations, and deployment architecture.",
   "rubric": ["Coherent end-to-end architecture", "Justified technology choices", "Complete diagrams and specifications", "Security and failure paths addressed", "Trade-offs documented"],
 },
 "courses": [
   ("P1", "Software Architecture Fundamentals", "D3, F4, G1", [
     ("Architecture Foundations", [
       ("Components and Boundaries", ["Components", "Services", "Boundaries and Responsibilities"]),
       ("Thinking in Architecture", ["What Architecture Decides", "Architecture vs Design"]),
     ]),
     ("Application Architecture", [
       ("Styles", ["Monolithic Architecture", "Modular Architecture", "Microservices Architecture"]),
       ("Comparing Styles", ["Choosing a Style", "Migration Paths"]),
     ]),
     ("Application Communication", [
       ("Synchronous Communication", ["Request-Response Patterns", "Synchronous Trade-offs"]),
       ("Asynchronous Communication", ["Messages and Queues", "Event-Driven Communication"]),
     ]),
     ("Architecture Patterns", [
       ("Structural Patterns", ["Layered Architecture", "Clean Architecture"]),
       ("Reactive Patterns", ["Event-Driven Architecture", "Pattern Selection"]),
     ]),
   ]),
   ("P2", "System Design Fundamentals", "P1, E1, F4", [
     ("Requirements and Design Constraints", [
       ("From Requirements to Design", ["Functional Requirements as Design Inputs", "Turning Constraints into Design Decisions"]),
       ("Constraints", ["Non-Functional Requirements as Constraints", "Real-World Constraint Budgets"]),
     ]),
     ("Designing APIs and Application Components", [
       ("API Design", ["Designing APIs", "API Contracts"]),
       ("Component Design", ["Designing Application Components", "Framework, Database and Infrastructure Selection"]),
     ], "Correction 9.5 applied: engagement-level framework, database and infrastructure selection moved from O3-M03 into this chapter's scope at system level."),
     ("Database and Data Architecture", [
       ("Data Modelling at Scale", ["Database and Data Architecture", "Read/Write Patterns"]),
       ("Data Lifecycle", ["Data Retention and Growth", "Consistency Requirements"]),
     ]),
     ("Caching, Queues and Background Processing", [
       ("Caching", ["Caching Strategies", "Cache Invalidation"]),
       ("Queues and Background Work", ["Queues", "Background Processing"]),
     ]),
     ("Scalability and Reliability", [
       ("Scalability", ["Scaling Up and Out", "Scalability Patterns"]),
       ("Reliability", ["Redundancy and Failover", "Designing for Recovery"]),
     ]),
     ("System Design Documentation and Trade-offs", [
       ("Documentation", ["Architecture Diagrams", "Decision Records"]),
       ("Trade-offs", ["Documenting Trade-offs", "Communicating Architecture to Customers"]),
     ], "Correction 9.5 applied: general architecture documentation moved from O3-M02 into this chapter; the customer-facing variant remains in O3."),
   ]),
   ("P3", "Enterprise Solution Architecture", "P2, G2", [
     ("Understanding Enterprise Technology Environments", [
       ("The Enterprise Landscape", ["Typical Enterprise Stacks", "Legacy System Realities"]),
       ("Working Within Constraints", ["Enterprise Constraints", "Governance and Procurement"]),
     ]),
     ("Identity and Access Management", [
       ("IAM Fundamentals", ["Identity and Access Management", "SSO and Federation"]),
       ("Enterprise Patterns", ["Directory Services", "Service Identities"]),
     ]),
     ("Integrating Enterprise Applications", [
       ("Integration Architecture", ["Integration Topologies", "Data Flow Between Enterprises Systems"]),
       ("Patterns in Practice", ["Anti-Corruption Layers", "Coexistence with Legacy Systems"]),
     ]),
     ("Data Governance and System Boundaries", [
       ("Governance", ["Data Governance in Practice", "Ownership and Stewardship"]),
       ("Boundaries", ["System Boundaries", "Avoiding the Distributed Monolith"]),
     ]),
     ("Enterprise AI Architecture", [
       ("AI in the Enterprise", ["Enterprise AI Architecture Patterns", "Model Procurement vs Self-Hosting"]),
       ("Integration", ["AI Within Existing Enterprise Flows", "Governance for AI Systems"]),
     ]),
     ("Designing Secure and Maintainable Enterprise Solutions", [
       ("Security by Design", ["Security Architecture", "Threat Modelling at Design Time"]),
       ("Maintainability", ["Designing for Change", "Architecture Reviews"]),
     ]),
   ]),
   ("P4", "AI System Architecture", "P2, K3, L3", [
     ("AI Application Architecture", [
       ("Patterns", ["AI Application Architecture Patterns", "Inference in the Request Path"]),
       ("Data and Models", ["Model Serving Patterns", "Data Paths for AI Apps"]),
     ]),
     ("Model Selection and Routing", [
       ("Selection", ["Model Selection Architecture", "Routing Between Models"]),
       ("Evaluation Loops", ["Shadow Testing", "Promoting Models Safely"]),
     ]),
     ("RAG System Architecture", [
       ("RAG at Scale", ["RAG Architecture Patterns", "Ingestion Pipelines"]),
       ("Quality Architecture", ["Retrieval Quality Design", "Citations and Trust"]),
     ]),
     ("Agentic Workflow Architecture", [
       ("Agent Systems", ["Agentic Workflow Architecture", "Tool Design at Scale"]),
       ("Control", ["Oversight Architecture", "Failure Isolation"]),
     ]),
     ("AI Evaluation and Feedback Architecture", [
       ("Evaluation Systems", ["Evaluation Pipelines", "Feedback Collection Architecture"]),
       ("Learning Loops", ["Data Flywheels", "Continuous Evaluation"]),
     ]),
     ("AI Security, Reliability and Cost Trade-offs", [
       ("Security and Reliability", ["AI Security Architecture", "Reliability Budgets for AI Features"]),
       ("Cost", ["Cost Models for AI Systems", "Cost-Quality Trade-offs"]),
     ]),
   ]),
 ],
},
{
 "letter": "Q",
 "title": "Industry Applications and Enterprise AI Solutions",
 "stage": "Advanced",
 "objective": "Help learners understand how engineering capabilities are applied to real business environments.",
 "project": {
   "name": "School project",
   "brief": "Select an industry, identify a real operational problem, design an AI-enabled solution, and prepare a technical implementation proposal.",
   "rubric": ["Accurate industry workflow understanding", "Real, well-defined problem", "Technically sound AI-enabled design", "Honest feasibility and constraint analysis", "Professional proposal quality"],
 },
 "courses": [
   ("Q1", "Enterprise Business Systems", "G2, P2", [
     ("Customer Relationship Management (CRM)", [
       ("What CRMs Do", ["CRM Concepts and Workflows", "CRM Data Models"]),
       ("Working with CRMs", ["CRM APIs and Integration", "Customizing vs Configuring"]),
     ]),
     ("Enterprise Resource Planning (ERP)", [
       ("What ERPs Do", ["ERP Concepts and Modules", "ERP Data and Processes"]),
       ("Working with ERPs", ["ERP Integration Patterns", "Common ERP Constraints"]),
     ]),
     ("Human Resource Management Systems", [
       ("What HRMS Do", ["HRMS Concepts and Workflows", "HRMS Data Sensitivity"]),
       ("Working with HRMS", ["HRMS Integrations", "Compliance Considerations"]),
     ]),
     ("Customer Support and Ticketing Platforms", [
       ("What Ticketing Does", ["Ticketing Workflows and Data", "Support Metrics"]),
       ("Working with Ticketing", ["Ticketing APIs", "Automations and Bots"]),
     ]),
     ("Enterprise Data and Reporting Systems", [
       ("Reporting Landscapes", ["Enterprise Data Flows", "Reporting and BI Concepts"]),
       ("Building Reports", ["Report Design", "Delivering Reports to Business Users"]),
     ]),
     ("Integrating Multiple Enterprise Applications", [
       ("Multi-System Integration", ["Patterns for Multi-System Integration", "Data Consistency Across Systems"]),
       ("Real-World Practice", ["Typical Integration Topologies", "Vendor and Version Realities"]),
     ]),
   ]),
   ("Q2", "Industry-Specific AI Applications", "K3, L3", [
     ("Healthcare", [
       ("Healthcare Workflows", ["Medical Workflows and Administration", "Document Processing in Healthcare"]),
       ("Responsible AI in Healthcare", ["Responsible AI for Regulated Domains", "Privacy and Safety Constraints"]),
     ]),
     ("Finance", [
       ("Financial Workflows", ["Financial Data and Documents", "Risk Workflows"]),
       ("Finance Constraints", ["Compliance Considerations", "Auditability and Explainability"]),
     ]),
     ("Retail and E-commerce", [
       ("Retail Workflows", ["Customer Analytics", "Inventory Management"]),
       ("AI in Retail", ["Recommendation Systems", "Retail AI Constraints"]),
     ]),
     ("Education", [
       ("Education Workflows", ["Learning Assistants", "Student Management"]),
       ("AI in Education", ["Educational Automation", "Equity and Accessibility"]),
     ]),
     ("Manufacturing and Logistics", [
       ("Supply Chains", ["Supply Chain Workflows", "Operational Analytics"]),
       ("Industrial AI", ["Predictive Maintenance", "Logistics Optimization"]),
     ]),
     ("Cross-Industry AI Solutions", [
       ("Reusable Patterns", ["Identifying Reusable Patterns", "Pattern Libraries for AI Solutions"]),
       ("Adapting Solutions", ["Transferring a Solution Between Industries", "Customization vs Reuse"]),
     ]),
   ]),
   ("Q3", "Enterprise AI Implementation", "Q1, Q2, O3", [
     ("Identifying AI Opportunities", [
       ("Finding Opportunities", ["Where AI Creates Value", "Screening Opportunities"]),
       ("Framing", ["Opportunity Framing", "Stakeholder Buy-in"]),
     ]),
     ("Assessing Data and Infrastructure Readiness", [
       ("Readiness Assessment", ["Data Readiness Assessment", "Infrastructure Readiness"]),
       ("Closing Gaps", ["Remediation Planning", "Build vs Buy for Readiness"]),
     ]),
     ("Selecting AI Models and Platforms", [
       ("Selection", ["Model and Platform Selection Criteria", "Vendor Evaluation"]),
       ("Risk in Selection", ["Lock-in and Exit Strategies", "Proof Points Before Committing"]),
     ]),
     ("Integrating AI into Existing Workflows", [
       ("Integration Design", ["Workflow Integration Design", "Change Management for AI Features"]),
       ("Human Factors", ["User Roles with AI", "Training and Support"]),
     ]),
     ("Evaluating Business Impact and ROI", [
       ("Measurement", ["Defining Success Metrics", "Measurement Plans"]),
       ("ROI", ["Cost-Benefit Basics for AI Projects", "Reporting Business Impact"]),
     ]),
     ("AI Adoption, Governance and Scaling", [
       ("Adoption and Governance", ["Driving Adoption", "AI Governance Basics"]),
       ("Scaling", ["Scaling from Pilot to Production", "Programme Management for AI"]),
     ]),
   ]),
 ],
},
]
