# FDE Master Curriculum v1.0 - Schools E, F and G (source-of-truth + audit corrections)
# Corrections applied: 9.10 (E1-M04 join set), 9.4 (E2-M04 / F4-M05 boundaries verbatim),
# C-11 (E3-M06 data privacy module), C-14 (regex lesson in E3-M03), C-15 boundaries (D-06, D-07, D-08).

SCHOOLS = [
{
 "letter": "E",
 "title": "Data Management, SQL and Data Engineering",
 "stage": "Core",
 "objective": "Teach learners to work with structured data, relational databases, enterprise information, and data pipelines.",
 "project": {
   "name": "School project",
   "brief": "Build a customer and order management database, import sample data, create SQL reports, and connect it to a Python application.",
   "rubric": ["Schema correctness (keys, constraints, normalization)", "SQL report correctness", "Working Python connection layer", "Data import quality", "Documentation of the schema and queries"],
 },
 "courses": [
   ("E1", "Database Fundamentals and SQL", "C2", [
     ("Database Foundations", [
       ("Introduction to Databases", ["What Is a Database?", "Database Management Systems"]),
       ("Relational Database Concepts", ["Tables", "Rows", "Columns", "Primary Keys", "Foreign Keys"]),
     ]),
     ("SQL Fundamentals", [
       ("Querying Data", ["SELECT", "FROM", "DISTINCT"]),
       ("Filtering and Sorting", ["WHERE", "ORDER BY", "LIMIT", "Comparison Operators", "Logical Operators"]),
     ]),
     ("SQL Operations", [
       ("Data Manipulation", ["INSERT", "UPDATE", "DELETE"]),
       ("Aggregation", ["COUNT", "SUM", "AVG", "GROUP BY", "HAVING"]),
     ]),
     ("Advanced SQL", [
       ("Joining Tables", ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"]),
       ("Subqueries and CTEs", ["UNION and UNION ALL", "Subqueries", "Common Table Expressions", "Window Functions"]),
     ], "Correction 9.10 applied: FULL OUTER JOIN added and UNION distinguished from UNION ALL."),
     ("Database Engineering", [
       ("Database Design", ["ER Diagrams", "Normalization", "Constraints"]),
       ("Performance and Transactions", ["Indexes", "Transactions", "ACID", "Query Optimization"]),
     ]),
   ]),
   ("E2", "PostgreSQL and Database Application Development", "E1", [
     ("PostgreSQL Setup and Architecture", [
       ("Installing and Setting Up PostgreSQL", ["Installing PostgreSQL", "psql and the Client Tools", "Creating Databases and Users"]),
       ("PostgreSQL Architecture", ["Server Processes and Connections", "The Data Directory and Configuration Files"]),
     ]),
     ("Database Design and Schema Management", [
       ("Schema Design in PostgreSQL", ["PostgreSQL Data Types", "Constraints and Defaults", "Schemas and Naming Conventions"]),
       ("Schema Evolution", ["ALTER TABLE and Migrations", "Managing Schema Changes Safely"]),
     ]),
     ("PostgreSQL Queries and Advanced Features", [
       ("Advanced Queries", ["Full-Text Search", "JSON Columns", "Views and Materialized Views"]),
       ("Query Analysis", ["Indexes and EXPLAIN", "Window Functions in Practice"]),
     ], "Correction U-03 applied: the features named in the module title are now explicit."),
     ("Connecting Python Programs to PostgreSQL", [
       ("The psycopg Driver", ["Connecting with psycopg", "Parameterized Queries"]),
       ("Building a Data Script", ["Managing Credentials with Environment Variables", "Handling Connection Errors", "Building a Command-Line Reporting Script"]),
     ], "Correction 9.4 applied (verbatim scope): the psycopg driver, connection strings, managing credentials with environment variables, parameterized queries, handling connection errors, and building a small command-line reporting script. Boundary: object-relational mapping inside web applications is taught in F4-M05."),
     ("Database Security, Backups, Migrations and Performance", [
       ("Security and Backups", ["Roles and Permissions", "Backup and Restore with pg_dump"]),
       ("Migrations and Performance", ["Migration Tools and Practices", "Monitoring and Tuning Basics"]),
     ]),
   ]),
   ("E3", "Data Engineering Fundamentals", "C2, E1", [
     ("Data Formats", [
       ("Working with CSV and JSON", ["CSV Files: Structure and Pitfalls", "JSON Files and Nested Data"]),
       ("Working with XML and Parquet", ["XML Documents", "Parquet and Columnar Formats", "Choosing a Format for the Task"]),
     ]),
     ("Data Ingestion", [
       ("Ingesting from Files and APIs", ["Reading Files in Python", "Ingesting from APIs"]),
       ("Ingesting from Databases and Batches", ["Database Imports", "Batch Import Patterns"]),
     ]),
     ("Data Cleaning and Transformation", [
       ("Cleaning Data", ["Missing Values and Duplicates", "Validation Rules"]),
       ("Transforming Data", ["Common Data Transformations", "Regular Expressions for Data Cleaning"]),
     ], "Correction C-14 applied: regular expressions lesson added here (grep appears in D1-M02 and text processing in I3-M02; regex underpins all three)."),
     ("Data Pipelines", [
       ("Building Pipelines", ["ETL and ELT Patterns", "Scheduling and Orchestration"]),
       ("Pipeline Reliability", ["Handling Pipeline Failures", "Monitoring Pipeline Runs"]),
     ]),
     ("Enterprise Data Fundamentals", [
       ("Data Platforms", ["Data Warehouses", "Data Lakes"]),
       ("Data Quality and Governance", ["Metadata and Data Quality", "Data Governance Basics", "Data Lineage and Catalogs"]),
     ]),
     ("Data Privacy and PII Handling", [
       ("Personal Data Fundamentals", ["What Is Personal Data?", "GDPR and CCPA-Style Obligations for Engineers"]),
       ("Protecting Customer Data", ["Data Minimization", "Anonymization and Pseudonymization", "Safe Handling of Customer Data Extracts"]),
     ], "Correction C-11 applied: dedicated data privacy and PII handling module added at working-engineer level (missing concept M-02)."),
   ]),
 ],
},
{
 "letter": "F",
 "title": "Web Development and Full-Stack Engineering",
 "stage": "Core",
 "objective": "Develop the ability to build usable applications with frontend interfaces and backend services.",
 "project": {
   "name": "School project",
   "brief": "Develop a full-stack customer management system with user authentication, CRUD operations, database connectivity, and a responsive interface.",
   "rubric": ["Functional CRUD and authentication flows", "Data model correctness", "Frontend usability and responsiveness", "Security basics applied", "Code and project documentation"],
 },
 "courses": [
   ("F1", "HTML, CSS and Web Fundamentals", "C2", [
     ("Web Architecture", [
       ("How Websites Work", ["How a Website Loads", "Browsers and Servers"]),
       ("Domains and Hosting", ["Domain Names and DNS", "Types of Hosting"]),
     ]),
     ("HTML", [
       ("HTML Fundamentals", ["HTML Elements and Document Structure", "Links and Images"]),
       ("Forms and Semantics", ["Forms and Input Fields", "Semantic HTML", "Accessibility Basics"]),
     ]),
     ("CSS", [
       ("CSS Fundamentals", ["Selectors and the Cascade", "The Box Model"]),
       ("CSS Layout", ["Flexbox", "Grid", "Responsive Design"]),
     ]),
     ("Interface Engineering", [
       ("Building Interface Components", ["Navigation and Common Components", "Forms with Validation and Feedback"]),
       ("Interface Quality", ["User Experience Basics", "Cross-Browser and Device Testing"]),
     ]),
   ]),
   ("F2", "JavaScript and TypeScript", "F1", [
     ("JavaScript Foundations", [
       ("Values and Operations", ["Variables and Types", "Operators", "Conditions"]),
       ("Repetition and Functions", ["Loops", "Functions"]),
     ]),
     ("Functions and Objects", [
       ("Working with Objects", ["Arrays", "Objects and Methods"]),
       ("Scope and Reuse", ["Scope", "Reusable Functions"]),
     ]),
     ("Modern JavaScript", [
       ("Modules and Async Code", ["ES Modules", "Promises and async/await"]),
       ("Error Handling", ["Error Handling in Async Code", "Debugging JavaScript in the Browser"]),
     ]),
     ("Browser Programming", [
       ("The DOM and Events", ["The DOM", "Events and Forms"]),
       ("Data in the Browser", ["fetch and APIs", "Browser Storage"]),
     ]),
     ("TypeScript", [
       ("TypeScript Fundamentals", ["Types and Interfaces", "Generics and Unions"]),
       ("Type-Safe Design", ["Type-Safe Application Design", "Setting Up a TypeScript Project"]),
     ]),
   ]),
   ("F3", "Frontend Development with React", "F2", [
     ("React Foundations", [
       ("React Concepts", ["What Is React?", "Components and JSX"]),
       ("Props and State", ["Props", "State"]),
     ]),
     ("React Application Development", [
       ("Interactivity", ["Hooks in Practice", "Events and Forms"]),
       ("Conditional Rendering", ["Conditional Rendering", "Lists and Keys"]),
     ]),
     ("Routing and Data", [
       ("Routing", ["Client-Side Routing", "Route Parameters and Navigation"]),
       ("Data and Loading States", ["API Requests from React", "Loading and Error States"]),
     ]),
     ("Frontend Engineering", [
       ("Component Quality", ["Reusable Components", "State Management Options"]),
       ("Accessibility and Testing", ["Accessibility in React", "Testing Components"]),
     ]),
   ]),
   ("F4", "Backend Development with FastAPI", "F2, E2", [
     ("Backend Foundations", [
       ("Client-Server Architecture", ["Client-Server Architecture", "HTTP from the Server Side"]),
       ("Backend Responsibilities", ["What Backends Do", "Request Handling Basics"]),
     ]),
     ("FastAPI Foundations", [
       ("Routes and Parameters", ["Routes and Request Parameters", "Path, Query and Body Parameters"]),
       ("Responses and Schemas", ["Responses and Schemas", "Validation with Pydantic"]),
     ]),
     ("Application Architecture", [
       ("Structuring an Application", ["Routers and Services", "Models and Validation"]),
       ("Error Handling", ["Error Handling in APIs", "Consistent Error Responses"]),
     ]),
     ("Authentication and Authorization", [
       ("Authentication", ["Sessions and Cookies", "JSON Web Tokens"]),
       ("Authorization", ["Roles and Permissions", "Protected Endpoints"]),
     ], "Boundary (D-06): this course implements authentication server-side; API keys and OAuth from the client side are taught in G1-M03; the attack-surface view in N2-M02; enterprise identity architecture in P3-M02."),
     ("Database Integration for Web Applications", [
       ("SQLAlchemy ORM", ["SQLAlchemy Models", "Sessions in Request Handlers"]),
       ("Migrations and Transactions", ["Alembic Migrations", "Transactions Across API Requests"]),
     ], "Correction 9.4 applied (verbatim scope): SQLAlchemy ORM models, sessions in request handlers, Alembic migrations, and transaction handling across API requests. Boundary: raw SQL, drivers and script-level connectivity are taught in E2-M04. Boundary (D-08): F4 constructs API servers; designing, documenting and hardening external APIs is taught in School G (pagination in G1-M02)."),
   ]),
 ],
},
{
 "letter": "G",
 "title": "APIs, Integrations and Enterprise Systems",
 "stage": "Core",
 "objective": "Develop the skills required to connect applications, services, data sources, and enterprise platforms.",
 "project": {
   "name": "School project",
   "brief": "Build a system that connects a customer database, external business API, notification service, and reporting interface.",
   "rubric": ["Working end-to-end integration", "Correct API usage (auth, errors, limits)", "Data consistency across components", "Failure handling and retries", "Integration documentation and handover notes"],
 },
 "courses": [
   ("G1", "API Engineering", "F4, E1", [
     ("API Fundamentals", [
       ("API Concepts", ["What Is an API?", "HTTP Methods"]),
       ("Requests and Responses", ["Endpoints", "Requests and Responses", "JSON in APIs"]),
     ]),
     ("REST API Design", [
       ("Resource Design", ["Resources and Collections", "Status Codes and Headers"]),
       ("Data Handling", ["Pagination", "Filtering and Sorting"]),
     ]),
     ("Authentication", [
       ("API Keys and OAuth", ["API Keys", "OAuth 2.0 Flows"]),
       ("Token Lifecycles", ["Access Tokens", "Refresh Tokens"]),
     ], "Boundary (D-06): this course covers authentication from the client/third-party side; server implementation in F4-M04; attack surface in N2-M02; enterprise identity architecture in P3-M02."),
     ("API Documentation and Testing", [
       ("Documentation", ["OpenAPI and Swagger", "Writing Usable API Documentation"]),
       ("Testing", ["Postman Collections", "Automated API Tests"]),
     ]),
     ("API Reliability", [
       ("Resilience", ["Rate Limits", "Retries and Timeouts"]),
       ("Robustness", ["Idempotency", "Error Handling in API Clients"]),
     ], "Boundary (D-07/D-08): API client resilience is taught here; web error responses in F4-M03; production failure handling in N4-M02."),
   ]),
   ("G2", "Third-Party and Enterprise Integration", "G1", [
     ("Integration Fundamentals", [
       ("Integration Patterns", ["Point-to-Point vs Hub Integration", "Choosing an Integration Pattern"]),
       ("Data Exchange and Dependencies", ["Data Exchange Formats", "Service Dependencies and Coupling"]),
     ]),
     ("Webhooks and Events", [
       ("Event-Driven Communication", ["Webhooks", "Event-Driven Patterns"]),
       ("Webhook Reliability", ["Webhook Verification", "Retries and Replay"]),
     ]),
     ("External Services", [
       ("Common Integrations", ["Email and Messaging Services", "Payment APIs"]),
       ("Storage and Files", ["Cloud Storage APIs", "File Transfer Integration"]),
     ]),
     ("Enterprise Integration", [
       ("Core Enterprise Systems", ["CRM Systems", "ERP Systems", "HRMS Systems"]),
       ("Ticketing and Identity", ["Ticketing Platforms", "Identity Systems and SSO"]),
     ]),
     ("Integration Reliability", [
       ("Synchronization", ["Data Synchronization", "Reconciliation"]),
       ("Failure Handling", ["Duplicate Prevention", "Failure Recovery"]),
     ]),
   ]),
   ("G3", "Data and Application Interoperability", "G1, E3", [
     ("Data Mapping and Transformation", [
       ("Data Mapping", ["Mapping Fields Between Systems", "Handling Nested Structures"]),
       ("Data Transformation", ["Format Conversion Patterns", "Transformation Pitfalls"]),
     ]),
     ("JSON Schema and Data Validation", [
       ("Schemas", ["JSON Schema Basics", "Versioning a Data Contract"]),
       ("Validation", ["Validating Data Contracts", "Handling Invalid Data"]),
     ]),
     ("File-Based and Database Integrations", [
       ("File-Based Integration", ["Batch File Exchange", "File Formats and Encoding Pitfalls"]),
       ("Database Integrations", ["Database-to-Database Integration", "Change Detection"]),
     ]),
     ("Batch and Real-Time Synchronization", [
       ("Batch Synchronization", ["Batch Sync Patterns", "Scheduling and Windows"]),
       ("Real-Time Synchronization", ["Streaming and Change Data Capture", "Choosing a Synchronization Mode"]),
     ]),
     ("Integration Testing and Documentation", [
       ("Integration Testing", ["Testing Integration Points", "Contract Tests"]),
       ("Integration Documentation", ["Documenting an Integration", "Runbooks and Handover"]),
     ]),
   ]),
 ],
},
]
