SCHOOL = {
    "code": "M",
    "title": "Cloud Computing, Docker and Deployment",
    "stage": 3,
    "tagline": "AWS fundamentals, containers, CI/CD and shipping software to real servers.",
    "description": (
        "Software that never deploys changes nothing. This school takes learners from cloud fundamentals - accounts, "
        "IAM, EC2, S3, RDS and serverless on AWS with cost discipline - through Docker containerization of their "
        "full-stack applications, to real deployment engineering: provisioning a server, configuring Nginx and "
        "HTTPS, running services with systemd, and automating build, test and release with GitHub Actions. The "
        "school ends where FDE work ends: at a running system with a domain, a pipeline and a rollback plan."
    ),
    "purpose": (
        "Make deployment a routine, budget-aware, repeatable practice rather than a feared one-time event, using "
        "the same tools and workflows professional teams use, so that shipping a working system to a customer's "
        "infrastructure feels as normal as running its tests."
    ),
    "fde_relevance": (
        "Deployment is the FDE's signature moment: the value the customer bought arrives when the system runs "
        "somewhere the customer controls. FDEs must provision safely, watch costs, containerize for portability "
        "and leave behind a pipeline the customer's team can operate."
    ),
    "prerequisites": [
        "School D course D1: command line and SSH basics",
        "School F course F4: a deployable application to ship",
        "School N course N1 (concurrent enrollment acceptable): tests to run in CI",
    ],
    "skills": [
        "Operate an AWS account safely: IAM, MFA, budgets and billing alarms",
        "Provision and secure cloud compute, storage and database services",
        "Reason about managed services, serverless and build-versus-buy",
        "Containerize applications with Dockerfiles and Docker Compose",
        "Deploy to a Linux server with Nginx, HTTPS and systemd",
        "Automate build, test and release with GitHub Actions",
        "Plan staging environments, migrations and rollback",
    ],
    "outcomes": [
        "Run an AWS project account without financial surprises",
        "Containerize and run a multi-service application stack",
        "Deploy a secured web application to a cloud server with a domain",
        "Maintain a CI/CD pipeline from commit to release",
        "Hand over a deployed system with a rollback plan",
    ],
    "deliverables": [
        "A documented AWS lab account with security baselines and budgets",
        "A containerized full-stack application with compose configuration",
        "A deployed application on a cloud server with HTTPS and CI/CD",
    ],
    "expected_courses": ["M1", "M2", "M3"],
}
