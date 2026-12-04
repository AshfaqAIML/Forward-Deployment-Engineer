SCHOOL = {
    "code": "L",
    "title": "AI Agents and Workflow Automation",
    "stage": 3,
    "tagline": "Tool-using LLM agents, orchestration and enterprise workflow automation.",
    "description": (
        "This school extends LLM applications from answering to acting. Learners master function calling and tool "
        "design: turning APIs into tools models can call safely, including the Model Context Protocol. They study "
        "agent architectures - planning loops, memory, guardrails, budgets and human approval - and when a simple "
        "workflow beats an autonomous agent. A second course brings the automation perspective: mapping business "
        "processes, choosing between rules, AI steps and human checkpoints, building with low-code platforms such "
        "as n8n, and shipping a document-processing pipeline capstone that combines OCR, extraction, validation, "
        "routing and human review."
    ),
    "purpose": (
        "Teach learners to build agentic and workflow systems that reliably complete real business tasks - "
        "and to know when not to use an agent at all."
    ),
    "fde_relevance": (
        "Customers buy outcomes, not chat: the economic value of AI arrives through automation of real workflows. "
        "FDEs design the boundary between deterministic steps, AI judgment and human approval - the defining "
        "architecture decision of enterprise AI delivery."
    ),
    "prerequisites": [
        "School J course J2: structured outputs from LLMs",
        "School K course K1: retrieval for agent context (concurrent enrollment acceptable)",
    ],
    "skills": [
        "Design tool schemas and wrap APIs as model-usable tools",
        "Implement function-calling loops with error handling and budgets",
        "Structure agents with planning, memory and stop conditions",
        "Apply the Model Context Protocol for portable tool integration",
        "Map business processes and design human-in-the-loop automation",
        "Build AI workflows on low-code platforms such as n8n",
        "Test, log and monitor agent behavior in production",
    ],
    "outcomes": [
        "Convert a set of APIs into a coherent, safe tool surface for a model",
        "Build a reliable agent that completes a multi-step task with approval gates",
        "Design an automation that combines rules, AI and human checkpoints",
        "Deliver a monitored document-processing pipeline end to end",
        "Argue when an agent is the wrong answer",
    ],
    "deliverables": [
        "A documented tool library wrapping a real API for model use",
        "A tested multi-step agent with logging, budgets and human approval",
        "A low-code workflow automating a realistic business process",
        "A document processing pipeline capstone with monitoring and runbook",
    ],
    "expected_courses": ["L1", "L2"],
}
