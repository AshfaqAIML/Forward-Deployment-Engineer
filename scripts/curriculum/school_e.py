SCHOOL = {
    "code": "E",
    "title": "Databases, SQL and Data Engineering",
    "stage": 2,
    "tagline": "Relational thinking, SQL mastery, practical data pipelines and the modern persistence landscape.",
    "description": (
        "Software remembers; databases are how. This school teaches the relational model from first principles, then "
        "builds SQL fluency from the first SELECT to joins, aggregations, subqueries and schema design with "
        "normalization. Learners then move to data engineering practice: cleaning, joining and reshaping real-world "
        "data with pandas, and building repeatable pipelines that move data from files and APIs into databases. The "
        "school closes with the broader persistence landscape - Redis, MongoDB, warehouses and data platforms - so "
        "learners can reason about which store fits which workload, especially the workloads AI applications create."
    ),
    "purpose": (
        "Make learners fluent with structured data end to end: designing sound schemas, querying professionally, "
        "processing messy real-world data, and choosing the right persistence technology for each job."
    ),
    "fde_relevance": (
        "Every FDE engagement touches customer data: discovery includes data audits, integrations move data between "
        "systems, and AI applications are only as good as the data flowing through them. SQL is the single most "
        "frequently used FDE tool after Python itself, and data pipeline debugging is a large share of real "
        "deployment work."
    ),
    "prerequisites": [
        "School C: Python programming at C2 level or beyond",
        "School D: command-line basics for running database tools",
    ],
    "skills": [
        "Design normalized relational schemas with keys and constraints",
        "Write professional SQL: joins, aggregations, subqueries and CTEs",
        "Analyze query plans and use indexes appropriately",
        "Clean, join and reshape messy datasets with pandas",
        "Build repeatable ETL pipelines from files and APIs into databases",
        "Operate Redis, MongoDB and adjacent store types at an introductory level",
        "Reason about warehouses, lakes and data governance at concept level",
    ],
    "outcomes": [
        "Turn a described business domain into a well-designed database schema",
        "Answer real analytical questions with confident SQL",
        "Deliver a documented data pipeline that runs reliably",
        "Choose and justify a persistence technology for a given workload",
        "Audit a customer's data landscape and report findings clearly",
    ],
    "deliverables": [
        "A SQL business analysis project answering ten real questions from a raw dataset",
        "An end-to-end ETL pipeline: public API to cleaning to PostgreSQL",
        "A polyglot persistence demo combining relational, cache and document stores",
        "A data audit report for a simulated customer",
    ],
    "expected_courses": ["E1", "E2", "E3"],
}
