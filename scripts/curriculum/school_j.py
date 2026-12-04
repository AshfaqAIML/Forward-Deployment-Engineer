SCHOOL = {
    "code": "J",
    "title": "Generative AI and LLM Engineering",
    "stage": 3,
    "tagline": "How large language models work, and how to build reliable software on top of them.",
    "description": (
        "This school is the heart of AI-era FDE work. Learners first build accurate mental models of generative AI: "
        "tokens, attention, context windows, sampling parameters and the model landscape of major providers and "
        "open weights - including running models locally with Ollama. They then learn to engineer LLM applications "
        "in Python: API integration, streaming, multi-turn state, prompt patterns, and above all structured, "
        "validated outputs that downstream code can trust. A specialization course covers model adaptation - "
        "when fine-tuning is justified, how instruction datasets are built, and how LoRA fine-tunes are run and "
        "evaluated."
    ),
    "purpose": (
        "Turn learners from AI users into LLM application engineers who understand both the capabilities and the "
        "failure modes of the models every modern enterprise project is built on."
    ),
    "fde_relevance": (
        "LLM applications are the defining FDE workload: prototypes promised in discovery must become reliable, "
        "cost-aware, well-prompted features in production. FDEs must also answer customer questions about "
        "hallucination, privacy and cost fluently - this school provides that fluency alongside the engineering."
    ),
    "prerequisites": [
        "School H course H3: machine learning fundamentals",
        "School F course F4: building APIs in Python (concurrent enrollment acceptable)",
    ],
    "skills": [
        "Explain tokenization, attention, context windows and sampling parameters",
        "Navigate the model landscape and choose models by task, cost and latency",
        "Integrate LLM APIs with streaming, error handling and cost tracking",
        "Design prompts with roles, examples and reasoning scaffolds",
        "Produce validated structured outputs with schemas and repair loops",
        "Build multi-turn applications with conversation state",
        "Specialization: prepare instruction datasets and run LoRA fine-tunes",
    ],
    "outcomes": [
        "Explain clearly how an LLM produces its output and why it fails",
        "Build a working LLM application with sound prompt architecture",
        "Guarantee machine-usable structured outputs from a generative model",
        "Manage tokens, latency and cost deliberately",
        "Specialization: fine-tune a small model and prove the improvement",
    ],
    "deliverables": [
        "A command-line conversational assistant with cost and token reporting",
        "A document extraction service producing schema-validated JSON",
        "A customer-support assistant prototype with evaluation notes",
        "Specialization: a fine-tuned small model with before-and-after evaluation",
    ],
    "expected_courses": ["J1", "J2", "J3"],
}
