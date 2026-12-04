SCHOOL = {
    "code": "N",
    "title": "Testing, Security and Production Engineering",
    "stage": 3,
    "tagline": "Quality engineering, security and privacy, and the observability that keeps systems alive.",
    "description": (
        "This school turns working software into trustworthy software. Learners build a testing discipline with "
        "pytest across the stack - units, APIs, data pipelines and browsers - and learn the team practices of code "
        "review and quality gates. The security course covers the OWASP Top 10 with concrete Python examples, "
        "secrets and dependency management, data privacy principles and the specific threats of AI systems such as "
        "prompt injection. The production course completes the picture: structured logging, metrics, dashboards, "
        "alerts and incident response, culminating in a realistic production debugging exercise."
    ),
    "purpose": (
        "Instill the three professional disciplines - quality, security and observability - that separate an FDE "
        "customers trust from a prototyper they tolerate, and make each one a checked, practiced habit rather than "
        "a theoretical ideal."
    ),
    "fde_relevance": (
        "FDEs operate inside other people's businesses under their security review, privacy obligations and "
        "reliability expectations. Tests get changes accepted, security reviews get deployments approved, and "
        "observability is what lets the engineer sleep after go-live - all three are core FDE competencies, not "
        "specialist extras."
    ),
    "prerequisites": [
        "School F course F4: applications worth testing and securing",
        "School J course J2: LLM features to guard and monitor",
        "School M course M3 (concurrent enrollment acceptable): deployment context",
    ],
    "skills": [
        "Write unit, integration and browser tests with pytest and Playwright",
        "Apply test-driven habits and review code constructively",
        "Audit applications against the OWASP Top 10 in Python code",
        "Manage secrets, dependencies and configuration safely",
        "Apply privacy principles and data classification to project data",
        "Defend LLM applications against prompt injection and data leakage",
        "Instrument services with structured logs, metrics and health checks",
        "Run incidents with runbooks, alerts and blameless postmortems",
    ],
    "outcomes": [
        "Deliver a tested application with CI-enforced quality gates",
        "Complete a security review checklist on a real application",
        "Classify and protect customer data appropriately",
        "Harden an LLM application against injection and leakage",
        "Instrument, monitor and debug a production service methodically",
    ],
    "deliverables": [
        "A tested application with a CI-enforced test suite and coverage report",
        "A completed security review document with findings and fixes",
        "A monitoring setup with logs, metrics, dashboard and alert rules",
        "An incident report from a simulated production failure",
    ],
    "expected_courses": ["N1", "N2", "N3"],
}
