SCHOOL = {
    "code": "K",
    "title": "Embeddings, Vector Databases and Retrieval-Augmented Generation",
    "stage": 3,
    "tagline": "Semantic search, vector stores and the complete engineering of production RAG systems.",
    "description": (
        "Retrieval-augmented generation is the most deployed enterprise AI pattern, and this school engineers it "
        "end to end. Learners start with meaning as vectors: embedding models, cosine similarity and nearest-neighbor "
        "search, then master vector databases - Chroma, Qdrant and pgvector - with metadata filtering and hybrid "
        "retrieval. The RAG course builds the complete pipeline: document ingestion, chunking strategies, retrieval "
        "quality, reranking, citations, and above all evaluation - golden datasets, retrieval metrics and "
        "faithfulness checks - finishing with an enterprise document question-answering system with a measurement "
        "harness."
    ),
    "purpose": (
        "Produce engineers who can build the retrieval half of modern AI systems and - critically - measure and "
        "improve retrieval quality rather than guess at it."
    ),
    "fde_relevance": (
        "Enterprise AI is mostly private-data AI: customers want answers grounded in their documents, policies and "
        "tickets. RAG engagements are the standard first project an FDE runs, and the difference between a demo and "
        "a production system is exactly the ingestion discipline, retrieval quality and evaluation practice taught "
        "here."
    ),
    "prerequisites": [
        "School J course J2: LLM application engineering",
        "School H course H1: vectors and similarity intuition",
    ],
    "skills": [
        "Explain embeddings and measure semantic similarity programmatically",
        "Operate vector databases: indexing, CRUD, filtering and hybrid search",
        "Design document ingestion pipelines with sound chunking",
        "Improve retrieval with query transformation and reranking",
        "Ground generated answers with citations and guard against hallucination",
        "Evaluate RAG systems with golden datasets and LLM-as-judge discipline",
        "Reason about RAG latency, cost and freshness",
    ],
    "outcomes": [
        "Build a semantic search application over a real document collection",
        "Stand up and operate a vector database in Postgres or a dedicated store",
        "Deliver an end-to-end RAG system with evaluation harness",
        "Diagnose and measurably improve retrieval quality",
        "Communicate RAG trade-offs to technical and business audiences",
    ],
    "deliverables": [
        "A semantic search application with measured retrieval quality",
        "A document ingestion pipeline handling real messy files",
        "An enterprise document Q&A system with evaluation report and improvement log",
    ],
    "expected_courses": ["K1", "K2"],
}
