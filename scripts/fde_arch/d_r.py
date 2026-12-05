# FDE Master Curriculum v1.0 - School R (source-of-truth + audit corrections)
# Corrections applied: 9.7 (R4 defined verbatim - chapters, pass criteria, entry rule),
# U-06 (R1 lesson lists differentiated per project), chapter/lesson IDs restored (C-01/C-03).

SCHOOLS = [
{
 "letter": "R",
 "title": "FDE Capstone Projects, Portfolio and Career Preparation",
 "stage": "Job readiness",
 "objective": "Combine all previous knowledge into realistic, end-to-end engineering engagements and prepare learners to demonstrate their capabilities.",
 "project": {
   "name": "Final deliverable",
   "brief": "A complete customer-facing engineering project, a public portfolio repository, technical documentation, a live or recorded demonstration, and an explanation of the engineering decisions made.",
   "rubric": ["Completeness of the customer-facing project", "Portfolio and documentation quality", "Demonstration effectiveness", "Engineering decision explanation", "Job-readiness across the R4 assessment gates"],
 },
 "courses": [
   ("R1", "Practical FDE Engineering Projects", "F4, E2, K3, M4", [
     ("Business Application Development", [
       ("Customer Management System", ["Requirement Gathering for a CRM", "Customer Database Design", "Building the CRM Backend", "Building the CRM Frontend"]),
       ("Order Management System", ["Order Data and Concurrency Considerations", "Building the Order Processing API", "Order Reporting and Deployment"]),
     ], "Correction U-06 applied: lesson lists differentiated per project instead of repeating identical steps."),
     ("Enterprise Integration", [
       ("Multi-System Integration", ["Connecting External Services", "Data Synchronization Between Systems", "Authentication for Integrations"]),
       ("Workflow Automation", ["Automating a Business Workflow", "Error Handling in Integrations", "Integration Monitoring"]),
     ]),
     ("AI Application Development", [
       ("Enterprise RAG Assistant", ["Document Ingestion for the Assistant", "Embeddings and Vector Search", "LLM Integration and Answer Quality"]),
       ("AI Business Automation", ["Retrieval Evaluation", "AI Workflow Deployment"]),
     ]),
     ("Production Engineering", [
       ("Production Readiness", ["Security Review", "Testing the Project", "Containerizing with Docker", "Setting Up CI/CD"]),
       ("Monitoring and Optimization", ["Monitoring and Logging", "Performance Optimization", "Cost Optimization"]),
     ]),
   ]),
   ("R2", "End-to-End FDE Capstone Engagements", "R1, O3, P4", [
     ("Customer Discovery and Project Scoping", [
       ("Customer Problem Investigation", ["Stakeholder Interviews", "Workflow Analysis", "Problem Definition"]),
       ("Requirements and Project Planning", ["Requirements Documentation", "Project Scope", "Success Metrics"]),
     ]),
     ("Solution Architecture and Design", [
       ("Technical Architecture", ["Architecture Diagrams", "Technology Selection"]),
       ("Data and Integration Design", ["Database Design", "API Contracts", "Security Design", "Deployment Planning"]),
     ]),
     ("Development and Implementation", [
       ("Application Development", ["Frontend Development", "Backend Development", "Database Integration"]),
       ("AI and Enterprise Integration", ["External APIs", "AI Integration", "Error Handling"]),
     ]),
     ("Testing and Deployment", [
       ("Quality Assurance", ["Unit Testing", "Integration Testing", "AI Evaluation"]),
       ("Production Deployment", ["Docker", "CI/CD", "Cloud Deployment", "Security Validation"]),
     ]),
     ("Customer Delivery and Handover", [
       ("Customer Acceptance", ["User Acceptance Testing", "Customer Demonstration", "Documentation"]),
       ("Production Operations", ["Monitoring", "Incident Handling", "Knowledge Transfer", "Measuring Business Outcomes"]),
     ]),
   ], "Course note: the capstone runs the full engagement lifecycle from discovery to measured outcomes; project lessons are longer and instructor-supported."),
   ("R3", "Portfolio and Professional Documentation", "R2", [
     ("GitHub Portfolio Development", [
       ("Repository Organization", ["Project Repositories", "Code Quality Signals"]),
       ("Professional README and Documentation", ["README Writing", "Architecture Diagrams", "Demo Videos"]),
     ]),
     ("Technical Case Studies", [
       ("Project Case Study Writing", ["Defining the Problem", "Approach and Architecture", "Telling the Implementation Story"]),
       ("Communicating Engineering Impact", ["Presenting Results Honestly", "Stating Limitations and Lessons"]),
     ]),
     ("Professional Profile", [
       ("FDE Resume Development", ["Technical Skills on a Resume", "Project Descriptions"]),
       ("LinkedIn and GitHub Presentation", ["Evidence of Impact", "Role-Specific Applications"]),
     ]),
     ("Technical Interview Preparation", [
       ("Programming and System Design Interviews", ["Python Problems", "SQL Questions", "API Design", "Debugging"]),
       ("AI Engineering Interviews", ["RAG Architecture", "Production Scenarios"]),
     ], "Correction C-12 dependency closed: Big-O intuition added to C1-M04 makes Python interview preparation sound."),
     ("FDE Customer and Behavioural Interviews", [
       ("Customer Scenarios", ["Ambiguous Problems", "Technical Trade-offs"]),
       ("Engineering Communication", ["Stakeholder Communication", "Project Ownership", "Conflict Resolution"]),
     ]),
   ]),
   ("R4", "FDE Job Readiness Assessment", "R1, R2, R3", [
     ("Programming Competency Assessment", [
       ("Python Problem Solving", ["Guided Practice: Timed Python Exercises", "Assessment: Timed Python Problem Set"]),
       ("Code Quality Review", ["Rubric Walkthrough: What Good Code Looks Like", "Assessment: Code Quality Review"]),
     ], "Pass: solve 4 of 5 timed exercises with working, readable, tested code."),
     ("Database and API Assessment", [
       ("SQL and Data Modelling", ["Guided Practice: Unseen Schemas", "Assessment: SQL Against an Unseen Schema"]),
       ("API Design and Consumption", ["Guided Practice: Documented API Integration", "Assessment: Documented API Integration"]),
     ], "Pass: correct queries against an unseen schema; one documented API integration."),
     ("Full-Stack Application Assessment", [
       ("Build a Small Authenticated CRUD Application", ["Preparation: Plan the Build", "Assessment: Build the Application"]),
       ("Rubric Review", ["Self-Review Against the Rubric", "Assessment: Rubric Defence"]),
     ], "Pass: rubric-published build (functionality, security, code quality)."),
     ("AI Application and RAG Assessment", [
       ("Build a Grounded Assistant", ["Preparation: Scope the Assistant", "Assessment: Build the Grounded Assistant"]),
       ("Evaluate Retrieval Quality and Cost", ["Preparation: The Evaluation Plan", "Assessment: Report Retrieval Metrics and Cost"]),
     ], "Pass: answer relevance and retrieval metrics reported with citations."),
     ("Deployment and Production Assessment", [
       ("Containerize and Deploy", ["Assessment: Containerize and Deploy the Service", "Assessment: Verify the Deployment"]),
       ("Secure, Monitor and Document", ["Assessment: Security Checklist, Health Check and Monitoring", "Assessment: Write the Runbook"]),
     ], "Pass: deployed service with HTTPS, a health check, monitoring and a runbook."),
     ("Customer Discovery and Solution Design Assessment", [
       ("Mock Engagement: Interview and Requirements", ["Assessment: Mock Customer Interview", "Assessment: Requirements Document"]),
       ("Proposed Architecture", ["Assessment: Proposed Architecture Document", "Assessment: Walk a Reviewer Through the Architecture"]),
     ], "Pass: requirements document and architecture a reviewer can follow."),
     ("Final Technical and Project Defence", [
       ("Capstone Presentation", ["Prepare the Capstone Presentation", "Rehearse the Presentation"]),
       ("Decision Defence and Q&A", ["Preparing for the Defence", "Assessment: Panel Defence and Q&A"]),
     ], "Programme rule (correction 9.7): every R4 assessment publishes its rubric in advance and defines a retake policy. Entry to R4-M07 requires completion of R4-M01 to R4-M06. Pass: panel review against the published capstone rubric."),
   ], "Course note (correction 9.7): entry to R4 requires completion of Schools A-Q and Courses R1-R3."),
 ],
},
]
