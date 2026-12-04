SCHOOL = {
    "code": "G",
    "title": "APIs and Enterprise System Integration",
    "stage": 2,
    "tagline": "How software talks to software - web APIs, contracts, webhooks and the systems that run companies.",
    "description": (
        "Modern enterprises are constellations of systems joined by APIs. This school first makes learners fluent in "
        "the language of web APIs: what an API really is, how to read documentation, authenticate, paginate and "
        "respect rate limits, and how to design and document clean REST interfaces with OpenAPI contracts. It then "
        "turns to the enterprise reality an FDE walks into: CRM, ERP, HR and ITSM systems, their integration "
        "patterns, and the iPaaS platforms that connect them. Learners finish by building a real end-to-end business "
        "workflow integration across multiple SaaS services."
    ),
    "purpose": (
        "Turn API consumers into API professionals and prepare learners for the integration-heavy reality of "
        "enterprise engagements, where most project risk lives between systems rather than inside them."
    ),
    "fde_relevance": (
        "FDE projects live or die on integration: the AI feature must read the customer's CRM, write to their system "
        "of record and notify their people. Discovering, designing and hardening these connections is a defining "
        "FDE activity, and hands-on enterprise integration experience is one of the strongest differentiators an "
        "entry-level candidate can show."
    ),
    "prerequisites": [
        "School C course C4: Python engineering practice",
        "School E course E2: data processing (for integration data flows)",
    ],
    "skills": [
        "Consume web APIs professionally: auth, pagination, rate limits, retries",
        "Design clean REST interfaces with resources, status codes and errors",
        "Write and read OpenAPI specifications as contracts",
        "Handle webhooks, events and idempotent processing",
        "Map enterprise systems: CRM, ERP, HRIS, ITSM and their data models",
        "Build integration workflows with APIs and low-code platforms",
        "Keep systems in sync with sound patterns and safe error handling",
    ],
    "outcomes": [
        "Build a robust API client library with retry and rate-limit handling",
        "Design and document an API others can implement without questions",
        "Implement and verify a webhook-based event flow",
        "Deliver a working multi-system business workflow integration",
        "Reason about enterprise integration architecture and its failure modes",
    ],
    "deliverables": [
        "A documented, reusable Python API client library with tests",
        "An OpenAPI specification for a designed service with mock walkthrough",
        "An end-to-end business workflow integration across at least two SaaS systems",
    ],
    "expected_courses": ["G1", "G2"],
}
