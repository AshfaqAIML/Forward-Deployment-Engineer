"""School 11 - Data Handling and Integration."""

from model import ch, mod, course, school

S11 = school(
    num=11,
    name="Data Handling and Integration",
    purpose=(
        "Turn raw customer data into usable data: pandas for analysis and cleaning, file "
        "formats in depth, ETL pipelines into databases, and the integration patterns that "
        "move data between systems reliably."
    ),
    why=(
        "FDE engagements typically begin with customer data: exports, spreadsheets, CSV "
        "dumps and APIs that must become clean, queryable data before any AI feature can be "
        "built. Data wrangling is the most common first week of an FDE project."
    ),
    prereqs=[8, 10],
    outcomes=[
        "Load, clean, transform and analyze tabular data with pandas.",
        "Parse and normalize messy real-world files and formats.",
        "Build repeatable ETL pipelines that land data in a database with validation.",
        "Design integrations between systems using sound patterns for sync and idempotency.",
    ],
    tools=["Python", "pandas", "PostgreSQL", "The S8 project database"],
    project={
        "name": "Nightly Customer Data Sync Pipeline",
        "what": "A repeatable pipeline that ingests messy customer CSV exports, cleans and validates them, lands them in the PostgreSQL project database through a staging table, logs every step, emails or logs an alert on failure, and can be scheduled and re-run safely - plus a data-quality report.",
        "skills": ["pandas", "Data cleaning", "ETL design", "Staging patterns", "Validation", "Scheduling", "Operational logging"],
    },
    skills=[
        "DataFrames", "Data cleaning", "Transformation", "Merging and reshaping",
        "File format handling", "ETL design", "Bulk loading", "Pipeline validation",
        "Idempotency", "Sync patterns", "Operational logging",
    ],
    courses=[
        course(
            num=1,
            title="Practical Data Engineering with Python",
            desc=(
                "pandas proficiency, the classic data-bug zoo, ETL into databases, and the "
                "integration patterns that appear in nearly every FDE engagement."
            ),
            objectives=[
                "Analyze and clean tabular data with pandas.",
                "Fix the classic encoding, date and identifier bugs in real files.",
                "Build validated, repeatable pipelines into a database.",
                "Apply integration patterns for moving data between systems.",
            ],
            modules=[
                mod(1, "DataFrames with pandas", [
                    ch(1, "Series, DataFrames and Loading Real Files",
                       "Introduces the DataFrame mental model and loads the messy realities: bad headers, footers and mixed types.",
                       "Learner can load a problematic file into a clean frame and explain every skip and rename.",
                       "Load three deliberately awkward CSVs into clean DataFrames with documented choices.",
                       3, ["The DataFrame as a smart table", "read_csv and its rescue options", "Inspecting before trusting", "Documenting load decisions"]),
                    ch(2, "Selecting, Filtering and Transforming Data",
                       "Teaches column selection, boolean filtering, derived columns and vectorized thinking over loops.",
                       "Learner can express transformations as vectorized operations rather than row loops.",
                       "Rewrite four row-loop transformations as vectorized pandas operations.",
                       3, ["Selecting with loc and iloc", "Boolean masks as questions", "New columns from old", "Vectorized thinking"]),
                    ch(3, "Grouping, Joining and Reshaping",
                       "Covers groupby as the pivot of analysis, merge as the SQL join of pandas, and reshaping between long and wide.",
                       "Learner can translate an SQL report into pandas and back.",
                       "Reimplement three SQL queries from S8 in pandas and verify identical results.",
                       3.5, ["groupby: split-apply-combine", "merge: joins in pandas", "Long vs wide and when to pivot", "Translation drills: SQL and pandas"]),
                    ch(4, "Cleaning Messy Real-World Data",
                       "Runs the classic cleaning gauntlet: missing values, duplicates, units, categories and typos, with judgment over recipes.",
                       "Learner can produce and defend a cleaning plan for a new messy dataset.",
                       "Deliver a cleaned customer-export dataset with a written, justified cleaning plan.",
                       3.5, ["The missing-value decision tree", "Duplicates and near-duplicates", "Standardizing categories and units", "Documenting every choice"]),
                ]),
                mod(2, "Files, Formats and the Classic Data Bugs", [
                    ch(1, "CSV, Excel and JSON in Depth",
                       "Goes deep on the formats of customer reality: CSV dialects, Excel quirks and JSON's nested messes.",
                       "Learner can load each format's hard cases and choose the right tool per file.",
                       "Round-trip a dataset through CSV, Excel and JSON, cataloging what breaks each time.",
                       3, ["CSV dialects and their traps", "Excel: sheets, types and dates", "Deep JSON and normalization", "Choosing by structure, not habit"]),
                    ch(2, "Parsing PDFs, Office Documents and HTML",
                       "Extracts text and tables from the document formats customers actually send.",
                       "Learner can extract structured content from a real PDF and know when extraction is hopeless.",
                       "Extract tables from two real PDFs and an HTML report, then assess extraction quality honestly.",
                       3, ["Why PDFs resist parsing", "Text and table extraction tools", "HTML as a data source", "Quality assessment and honest limits"]),
                    ch(3, "Encoding, Dates and Identifiers: The Bug Zoo",
                       "Concentrates the classic bugs - encodings, date parsing, identifier mismatches - into a deliberate bug-fixing workout.",
                       "Learner can diagnose each bug class from its symptom in under a minute.",
                       "Fix the ten-bug zoo: three encodings, four date bugs, three identifier bugs, each with a symptom log.",
                       3, ["The mojibake family", "The date bug family", "Identifiers and the invisible space", "A symptom-to-bug field guide"]),
                ]),
                mod(3, "Moving Data: ETL Fundamentals", [
                    ch(1, "Extract-Transform-Load Thinking",
                       "Introduces ETL as a design discipline: stages, contracts between stages and failure isolation.",
                       "Learner can draw an ETL pipeline with its stage contracts and failure points.",
                       "Design the project pipeline on paper with stage contracts before any code.",
                       3, ["Why pipelines, not scripts", "The three stages and their contracts", "Failure isolation", "Designing before coding"]),
                    ch(2, "Landing Data in Databases in Bulk",
                       "Covers the load stage: staging tables, bulk inserts, upserts and reconciliation counts.",
                       "Learner can land a cleaned dataset with a verified row reconciliation.",
                       "Land the cleaned dataset to PostgreSQL via staging with reconciliation counts passing.",
                       3, ["Staging as the airlock", "Bulk insert strategies", "Upserts and slowly changing data", "Reconciliation as proof"]),
                    ch(3, "Validating Pipelines and Their Data",
                       "Teaches data validation: schema checks, expectation suites and the pipeline's own self-checks.",
                       "Learner can state data expectations that fail loudly before bad data lands.",
                       "Add an expectation suite to the pipeline and demonstrate it catching a poisoned file.",
                       3, ["Expectations as tests for data", "Schema and value checks", "Fail loudly, before landing", "Validation reports"]),
                ]),
                mod(4, "Integration Patterns for FDEs", [
                    ch(1, "Systems of Record, Sync and Integration Topologies",
                       "Covers the architectural patterns: system of record, one-way sync, bidirectional sync and event flows.",
                       "Learner can choose an integration topology for a scenario and name its risks.",
                       "Choose topologies for three scenarios and write the risk list for each.",
                       2.5, ["Who owns which truth", "One-way sync and its simplicity", "Bidirectional sync and conflict pain", "Events as integration glue"]),
                    ch(2, "Change Detection: Polling, Updated-At and Webhooks",
                       "Teaches how integrations notice change: polling strategies, cursor fields and webhook triggers.",
                       "Learner can design a change-detection strategy with its failure modes covered.",
                       "Design change detection for two APIs, one polling and one webhook, including the missed-event case.",
                       3, ["Polling: cost and staleness", "Cursors and updated-at fields", "Webhooks as change signals", "The missed-event problem"]),
                    ch(3, "Idempotency, Retries and Exactly-Once Thinking",
                       "Consolidates the reliability trio that all real integrations need, with the practical rule: idempotent by design, retried by default.",
                       "Learner can make a pipeline safe to re-run from scratch without duplicates.",
                       "Make the project pipeline fully idempotent and prove it by double-running it.",
                       3, ["Idempotency keys and natural keys", "Retries meet idempotency", "At-least-once and what it costs you", "Proving safety by re-running"]),
                ]),
                mod(5, "The Pipeline Project", [
                    ch(1, "Project: From Customer Exports to a Live Database",
                       "Builds the school project: the complete ingest-to-database pipeline with cleaning, validation and reconciliation.",
                       "Learner delivers the running pipeline over real messy files.",
                       "Deliver the full pipeline passing its end-to-end test with three input files.",
                       4.5, ["Assembling the stages", "The test files, including poison", "Running and fixing", "Handover notes"]),
                    ch(2, "Project: Operations - Scheduling, Logging and Alerts",
                       "Turns the pipeline into an operated service: schedule, structured logs, failure alerts and a runbook.",
                       "Learner's pipeline runs unattended and reports its health.",
                       "Schedule the pipeline, prove the failure alert fires, and write the one-page runbook.",
                       3.5, ["Cron and the schedule", "Structured logs worth reading", "Alerts that reach a human", "The one-page runbook"]),
                ]),
            ],
        ),
    ],
)
