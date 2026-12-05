# FDE Master Curriculum v1.0 - Schools H, I, J and K (source-of-truth + audit corrections)
# Corrections applied: E-03 (H3-M03 task/algorithm rewording), 9.6 (K2-M02 taxonomy verbatim),
# C-15 boundaries, J1 chapter/lesson structure preserved from source with IDs restored.

SCHOOLS = [
{
 "letter": "H",
 "title": "Mathematics, Statistics and Machine Learning Foundations",
 "stage": "Core",
 "objective": "Build enough mathematical and statistical knowledge to understand, implement, and evaluate AI systems.",
 "project": {
   "name": "School project",
   "brief": "Build a customer churn prediction or sales forecasting application, evaluate its model, and expose predictions through an API.",
   "rubric": ["Correct data preparation", "Sound model choice and training", "Honest evaluation (right metrics, no leakage)", "Working prediction API", "Interpretation of results in business terms"],
 },
 "courses": [
   ("H1", "Mathematics for AI and Machine Learning", "B1", [
     ("Arithmetic and Algebra", [
       ("Expressions and Equations", ["Expressions and Equations", "Solving for Unknowns"]),
       ("Functions and Exponents", ["Functions and Their Graphs", "Exponents and Logarithms"]),
     ]),
     ("Linear Algebra", [
       ("Vectors", ["Vectors", "Vector Operations"]),
       ("Matrices", ["Matrices", "Matrix Multiplication", "Dot Products and Transformations"]),
     ]),
     ("Calculus Foundations", [
       ("Functions and Derivatives", ["What a Derivative Tells You", "Gradients"]),
       ("Optimization Intuition", ["Finding Minima", "How Learning Relates to Optimization"]),
     ]),
     ("Probability", [
       ("Probability Basics", ["Events and Probability", "Conditional Probability", "Bayes' Theorem"]),
       ("Probability Distributions", ["Common Distributions", "Expectation and Variance"]),
     ]),
   ]),
   ("H2", "Statistics and Data Analysis", "H1", [
     ("Descriptive Statistics", [
       ("Central Tendency", ["Mean, Median and Mode", "Choosing a Measure of Center"]),
       ("Spread", ["Variance and Standard Deviation", "Range and Interquartile Range", "When Spread Matters"]),
     ]),
     ("Data Distributions", [
       ("Shapes of Data", ["Histograms", "Skewness and Outliers"]),
       ("Positions in Data", ["Percentiles", "Comparing Distributions"]),
     ]),
     ("Inferential Statistics", [
       ("Sampling", ["Sampling Basics", "Sampling Error"]),
       ("Hypothesis Testing", ["Confidence Intervals", "Hypothesis Testing Basics"]),
     ]),
     ("Correlation and Regression", [
       ("Relationships", ["Correlation", "Correlation vs Causation"]),
       ("Linear Regression", ["Simple Linear Regression", "Limitations of Linear Models"]),
     ]),
     ("Data Visualization", [
       ("Choosing Charts", ["Charts for Different Questions", "Distributions in Practice"]),
       ("Analytical Interpretation", ["Reading Charts Critically", "Common Visualization Mistakes"]),
     ]),
   ]),
   ("H3", "Machine Learning Fundamentals", "H2", [
     ("Introduction to ML", [
       ("Learning Paradigms", ["What Is Machine Learning?", "Supervised, Unsupervised and Reinforcement Learning"]),
       ("The ML Lifecycle", ["ML Applications", "The ML Lifecycle"]),
     ]),
     ("Data Preparation", [
       ("Features and Labels", ["Features and Labels", "Encoding Categorical Data"]),
       ("Scaling and Splitting", ["Feature Scaling", "Train/Test Splitting"]),
     ]),
     ("Supervised Learning", [
       ("Supervised Tasks", ["Regression Tasks", "Classification Tasks"]),
       ("Algorithms", ["Linear and Logistic Regression", "Decision Trees", "Ensemble Methods"]),
     ], "Correction E-03 applied: supervised tasks (regression, classification) are separated from algorithms (linear and logistic regression, decision trees, ensemble methods)."),
     ("Unsupervised Learning", [
       ("Clustering", ["Clustering Basics", "K-Means in Plain Terms"]),
       ("Structure and Anomalies", ["Dimensionality Reduction", "Anomaly Detection"]),
     ]),
     ("Model Evaluation", [
       ("Classification Metrics", ["Accuracy, Precision and Recall", "F1 and Confusion Matrices"]),
       ("Ranking and Thresholds", ["ROC-AUC", "Choosing a Threshold"]),
     ]),
     ("Model Improvement", [
       ("Validation and Tuning", ["Cross-Validation", "Hyperparameters"]),
       ("Generalization", ["Overfitting", "Regularization"]),
     ]),
   ]),
   ("H4", "Practical ML with Python", "H3", [
     ("NumPy, Pandas and Data Preparation", [
       ("NumPy", ["NumPy Arrays", "Array Operations"]),
       ("Pandas", ["Pandas DataFrames", "Cleaning Data with Pandas"]),
     ]),
     ("Matplotlib, Seaborn and Data Exploration", [
       ("Matplotlib", ["Matplotlib Basics", "Common Chart Types"]),
       ("Seaborn", ["Seaborn for Statistical Charts", "Exploratory Analysis Workflow"]),
     ]),
     ("Scikit-learn Pipelines", [
       ("Pipelines", ["Why Pipelines", "Building a Scikit-learn Pipeline"]),
       ("Preprocessing in Pipelines", ["Transformers", "Avoiding Data Leakage in Pipelines"]),
     ]),
     ("Building and Evaluating ML Projects", [
       ("Building a Model", ["From Data to Trained Model", "Evaluation Workflow"]),
       ("Iterating", ["Improving a Model", "Documenting an ML Experiment"]),
     ]),
     ("Model Saving, Loading and Serving through APIs", [
       ("Persisting Models", ["Saving and Loading Models", "Versioning Model Files"]),
       ("Serving", ["Serving Predictions from a Script", "Serving Predictions through an API"]),
     ]),
   ]),
 ],
},
{
 "letter": "I",
 "title": "Deep Learning and AI Engineering Foundations",
 "stage": "Intermediate",
 "objective": "Understand neural networks and the major AI techniques that underpin modern intelligent applications.",
 "project": {
   "name": "School project",
   "brief": "Develop an image classification application and a text classification application, then integrate one model into a web application.",
   "rubric": ["Working trained models", "Sound training setup (data splits, metrics)", "Correct integration into the web app", "Honest evaluation of limitations", "Documentation of the pipeline"],
 },
 "courses": [
   ("I1", "Deep Learning Fundamentals", "H3", [
     ("Neural Network Foundations", [
       ("Artificial Neurons", ["Artificial Neurons", "Perceptrons"]),
       ("Inside a Network", ["Weights and Biases", "Activation Functions"]),
     ]),
     ("Neural Network Training", [
       ("Forward and Backward", ["Forward Propagation", "Loss Functions"]),
       ("Learning", ["Backpropagation", "Gradient Descent"]),
     ]),
     ("Deep Learning Architectures", [
       ("Core Architectures", ["Fully Connected Networks", "Convolutional Networks (CNNs)"]),
       ("Sequence and Attention", ["Recurrent Networks (RNNs)", "Transformers"]),
     ]),
     ("Model Training", [
       ("Training Mechanics", ["Datasets and Batching", "Epochs and Optimizers"]),
       ("Training Practice", ["Regularization", "GPU Computation"]),
     ]),
     ("Model Evaluation", [
       ("Validation and Generalization", ["Validation Strategies", "Overfitting and Underfitting"]),
       ("Performance Analysis", ["Performance Analysis", "Comparing Runs"]),
     ]),
   ]),
   ("I2", "PyTorch and Practical Deep Learning", "I1", [
     ("PyTorch Fundamentals", [
       ("Tensors", ["Tensors", "Tensor Operations"]),
       ("Automatic Differentiation", ["Autograd", "Computational Graphs"]),
     ]),
     ("Neural Network Development", [
       ("Layers and Models", ["Building Models with Layers", "Loss Functions and Optimizers"]),
       ("Custom Components", ["Custom Modules", "Debugging a Model"]),
     ]),
     ("Training Workflows", [
       ("Data and Training Loops", ["DataLoaders", "Training Loops"]),
       ("Validation and Checkpoints", ["Validation Loops", "Saving and Restoring Checkpoints"]),
     ]),
     ("Transfer Learning", [
       ("Pretrained Models", ["Model Hubs", "Loading Pretrained Weights"]),
       ("Fine-Tuning and Extraction", ["Fine-Tuning", "Feature Extraction"]),
     ]),
     ("Deep Learning Projects", [
       ("Image Classification Project", ["Building an Image Classifier", "Measuring and Reporting Results"]),
       ("Text Classification Project", ["Building a Text Classifier", "Model Inference"]),
     ]),
   ]),
   ("I3", "Computer Vision and Natural Language Processing Foundations", "I2", [
     ("Computer Vision", [
       ("Images as Data", ["Images and Pixels", "Basic Image Processing"]),
       ("Vision Tasks", ["Image Classification", "Object Detection"]),
     ]),
     ("NLP Foundations", [
       ("Text Processing", ["Text Processing", "Tokenization", "Stemming and Lemmatization"]),
       ("Representing Text", ["Embeddings: First Look", "Bag-of-Words vs Embeddings"]),
     ]),
     ("Transformer Fundamentals", [
       ("Attention", ["Attention", "Positional Encoding"]),
       ("The Transformer", ["The Transformer Architecture", "Why Transformers Won"]),
     ]),
     ("Pretrained Models", [
       ("Model Hubs", ["Using Model Hubs", "Inference Pipelines"]),
       ("Applied Transfer Learning", ["Transfer Learning for Text", "Transfer Learning for Images"]),
     ]),
   ]),
 ],
},
{
 "letter": "J",
 "title": "Generative AI and Large Language Model Engineering",
 "stage": "Intermediate",
 "objective": "Teach learners how to develop useful applications using generative AI and foundation models.",
 "project": {
   "name": "School practical projects",
   "brief": "AI customer-support assistant; document summarization application; intelligent email and message generator; business report analysis assistant; AI-powered customer query classification system.",
   "rubric": ["Useful, grounded application behaviour", "Correct and cost-aware API usage", "Structured outputs and validation", "Evaluation with test cases", "Documentation of prompts and limits"],
 },
 "courses": [
   ("J1", "Generative AI Foundations", "I3", [
     ("Introduction to Generative AI", [
       ("Generative AI Concepts", ["What Is Generative AI?", "Discriminative vs Generative Models", "Common Applications"]),
       ("Foundation Models", ["Foundation Models", "Modalities"]),
     ]),
     ("Large Language Models", [
       ("LLM Architecture", ["What Is an LLM?", "Transformer-Based Models", "Inference"]),
       ("LLM Capabilities", ["Tokens", "Context Windows", "Model Limitations"]),
     ]),
     ("Model Selection", [
       ("Model Providers", ["Open and Hosted Models", "Model APIs"]),
       ("Model Evaluation", ["Quality", "Latency", "Cost", "Privacy", "Choosing the Right Model"]),
     ]),
   ]),
   ("J2", "Prompt Engineering and Structured AI Outputs", "J1", [
     ("Prompt Fundamentals", [
       ("Prompt Structure", ["Instructions, Context and Role", "Examples in Prompts"]),
       ("Iterating on Prompts", ["Prompt Patterns", "Testing Prompts"]),
     ]),
     ("Advanced Prompting", [
       ("Few-Shot and Decomposition", ["Few-Shot Prompting", "Task Decomposition"]),
       ("Reasoning and Templates", ["Reasoning Strategies", "Reusable Prompt Templates"]),
     ]),
     ("Structured Outputs", [
       ("JSON Outputs", ["Getting JSON from Models", "Schemas for Outputs"]),
       ("Validation", ["Validating Structured Outputs", "Constrained Generation"]),
     ]),
     ("Prompt Evaluation", [
       ("Test Cases", ["Building Prompt Test Cases", "Checking Consistency"]),
       ("Iteration", ["Detecting Hallucinations", "Prompt Iteration Loops"]),
     ]),
     ("Prompt Security", [
       ("Injection", ["Prompt Injection", "Untrusted Input"]),
       ("Leakage", ["Data Leakage via Prompts", "Safe Prompt Patterns"]),
     ]),
   ]),
   ("J3", "Building Applications with LLM APIs", "J2, F4", [
     ("LLM API Foundations", [
       ("API Credentials and Requests", ["API Credentials and Keys", "Requests and Responses"]),
       ("Model Parameters", ["Temperature and Sampling", "Choosing Parameters"]),
     ]),
     ("Application Integration", [
       ("Python SDKs", ["Calling LLMs from Python", "Backend Endpoints for AI Features"]),
       ("Frontend Connections", ["Streaming to the Frontend", "Handling AI Errors in the UI"]),
     ]),
     ("Conversation Management", [
       ("Message History", ["Message History", "Trimming Long Conversations"]),
       ("Conversation State", ["Conversation State", "Context Management"]),
     ]),
     ("Tool Calling", [
       ("Function Definitions", ["Defining Tools for Models", "Tool Selection"]),
       ("Handling Tool Results", ["Returning Results to the Model", "Tool Failure Handling"]),
     ]),
     ("Multimodal Applications", [
       ("Images and Documents", ["Image Understanding", "Document Processing"]),
       ("Audio", ["Audio Input", "Audio Output"]),
     ]),
     ("Cost and Performance", [
       ("Token Usage and Caching", ["Measuring Token Usage", "Caching Responses"]),
       ("Scaling Techniques", ["Streaming", "Batching", "Model Selection for Cost"]),
     ]),
   ]),
   ("J4", "LLM Application Development", "J3", [
     ("AI Application Architecture", [
       ("Architecture Patterns", ["Thin Wrapper vs Engineered Application", "Components of an LLM App"]),
       ("Configuration and Secrets", ["Managing Prompts and Config", "API Keys and Secrets"]),
     ]),
     ("Building AI Assistants and Chatbots", [
       ("Assistant Design", ["Designing an Assistant Persona", "Grounding Assistants in Data"]),
       ("Chatbot Engineering", ["Conversation Design", "Escalation to Humans"]),
     ]),
     ("Document Understanding and Extraction", [
       ("Extraction", ["Structured Extraction from Documents", "Evaluating Extraction Quality"]),
       ("Documents at Scale", ["Processing Document Batches", "Cost-Aware Document Pipelines"]),
     ]),
     ("AI-Powered Search and Information Processing", [
       ("Search with LLMs", ["Keyword and Semantic Search Basics", "Answer Generation over Search Results"]),
       ("Information Processing", ["Summarization", "Classification and Routing"]),
     ], "Boundary: embedding-based retrieval and full RAG architecture are taught in School K; this module covers search and processing directly on and around LLM APIs."),
     ("Integrating LLM Applications with Business Workflows", [
       ("Workflow Integration", ["Mapping a Business Task to an LLM Feature", "Integration Points with Enterprise Systems"]),
       ("Adoption", ["Rolling Out an AI Feature to Users", "Measuring Value and Usage"]),
     ]),
   ]),
 ],
},
{
 "letter": "K",
 "title": "Embeddings, Retrieval-Augmented Generation and Vector Databases",
 "stage": "Intermediate",
 "objective": "Teach learners to build AI applications that retrieve relevant information from private documents, knowledge bases, and enterprise data.",
 "project": {
   "name": "School project",
   "brief": "Build an enterprise knowledge assistant that answers questions from uploaded documents and provides references to the source material.",
   "rubric": ["Retrieval quality (relevant chunks, citations)", "Correct embedding and vector store usage", "Grounded answers with references", "Evaluation of retrieval and answers", "Documentation of the pipeline"],
 },
 "courses": [
   ("K1", "Embeddings and Semantic Search", "J1, H1", [
     ("Embedding Foundations", [
       ("Vectors and Embeddings", ["What Is an Embedding?", "Embedding Models"]),
       ("Semantic Representations", ["Semantic Similarity", "Choosing an Embedding Model"]),
     ]),
     ("Similarity and Distance", [
       ("Similarity Measures", ["Cosine Similarity", "Dot Product"]),
       ("Distance Metrics", ["Distance Metrics", "Comparing Metric Choices"]),
     ]),
     ("Semantic Search", [
       ("Query and Document Embeddings", ["Embedding Queries and Documents", "How Query and Document Embeddings Relate"]),
       ("Nearest-Neighbor Retrieval", ["Nearest-Neighbor Search", "Top-k Results and Thresholds"]),
     ]),
     ("Embedding Applications", [
       ("Search and Recommendation", ["Semantic Search Applications", "Recommendation Basics"]),
       ("Clustering", ["Clustering Embeddings", "Evaluating Clusters"]),
     ]),
   ]),
   ("K2", "Vector Database Engineering", "K1", [
     ("Vector Database Fundamentals", [
       ("Storage and Retrieval", ["Vector Storage", "Vector Indexing", "Retrieval Patterns"]),
       ("Metadata and Filtering", ["Metadata Filtering", "Hybrid Queries"]),
     ]),
     ("Vector Search Technologies: Libraries, Embedded Stores and Databases", [
       ("Three Categories", ["Search Libraries: FAISS", "Embedded Vector Stores: Chroma", "Server Vector Databases: Qdrant, Weaviate and Pinecone"]),
       ("Choosing a Category", ["When to Use Each Category", "Deployment and Cost Implications"]),
     ], "Correction 9.6 applied (verbatim scope): the module covers the difference between search libraries (FAISS), embedded vector stores (Chroma) and server vector databases (Qdrant, Weaviate, Pinecone), and when to choose each category for a customer project."),
     ("PostgreSQL and pgvector", [
       ("Vector Columns in PostgreSQL", ["pgvector Basics", "Similarity Search in SQL"]),
       ("Filtering and Scaling", ["Metadata Filtering with pgvector", "When pgvector Is Enough"]),
     ]),
     ("Indexing and Optimization", [
       ("Index Structures", ["Approximate Nearest-Neighbor Indexes", "Index Trade-offs"]),
       ("Performance", ["Search Performance", "Tuning Retrieval"]),
     ]),
     ("Vector Database Management", [
       ("Managing Stored Embeddings", ["Updating and Deleting Vectors", "Reindexing Strategies"]),
       ("Evaluating a Vector Store", ["Evaluating Stored Embeddings", "Monitoring Drift"]),
     ]),
   ]),
   ("K3", "Retrieval-Augmented Generation (RAG)", "K2, J3", [
     ("RAG Fundamentals", [
       ("Why RAG", ["Limitations of Standalone LLMs", "Retrieval and Grounded Generation"]),
       ("RAG Architecture", ["The RAG Pipeline", "Grounded Answers and Citations"]),
     ]),
     ("Document Ingestion", [
       ("Extracting Content", ["PDF, DOCX and HTML Extraction", "Text Extraction and Metadata"]),
       ("Cleaning Ingested Content", ["Cleaning Extracted Text", "Handling Scanned and Messy Documents"]),
     ]),
     ("Chunking Strategies", [
       ("Chunking Fundamentals", ["Fixed-Size Chunking", "Recursive Chunking"]),
       ("Advanced Chunking", ["Semantic Chunking", "Structure-Aware Chunking"]),
     ]),
     ("Retrieval Strategies", [
       ("Retrieval Modes", ["Dense Retrieval", "Sparse Retrieval", "Hybrid Retrieval"]),
       ("Targeted Retrieval", ["Metadata-Based Retrieval", "Tuning the Top-k"]),
     ]),
     ("RAG Generation", [
       ("Context Construction", ["Building the Context Window", "Prompt Design for Grounded Answers"]),
       ("Answer Generation", ["Generating with Citations", "Refusing When Retrieval Is Empty"]),
     ]),
     ("Advanced RAG", [
       ("Improving Retrieval", ["Reranking", "Query Rewriting"]),
       ("Beyond Single Queries", ["Multi-Query Retrieval", "Contextual Retrieval"]),
     ]),
     ("RAG Evaluation", [
       ("Evaluating Retrieval", ["Retrieval Quality Metrics", "Building a Retrieval Test Set"]),
       ("Evaluating Answers", ["Answer Relevance", "Faithfulness and Citation Accuracy"]),
     ]),
     ("RAG Production Engineering", [
       ("Operating RAG", ["Access Control", "Source Updates"]),
       ("Reliability", ["Monitoring RAG Systems", "Failure Handling"]),
     ]),
   ]),
   ("K4", "Enterprise Knowledge Systems", "K3, G2", [
     ("Enterprise Document Processing", [
       ("Document Landscapes", ["Enterprise Document Sources", "Processing Pipelines at Scale"]),
       ("Quality and Metadata", ["Document Quality Control", "Metadata and Classification"]),
     ]),
     ("Knowledge Base Architecture", [
       ("Designing the Knowledge Base", ["Knowledge Base Structure", "Freshness and Update Cycles"]),
       ("Multilingual and Formats", ["Multilingual Content", "Format Diversity"]),
     ]),
     ("Retrieval from Multiple Data Sources", [
       ("Federated Retrieval", ["Retrieving from Multiple Systems", "Merging and Ranking Results"]),
       ("Source-Aware Answers", ["Source Attribution", "Conflicts Between Sources"]),
     ]),
     ("Role-Based Document Access", [
       ("Access Models", ["Role-Based Access Basics", "Row- and Document-Level Security"]),
       ("Enforcement", ["Enforcing Access in Retrieval", "Auditing Access"]),
     ]),
     ("Enterprise Knowledge Assistant Deployment", [
       ("Deployment", ["Deploying the Assistant", "Integrating with Enterprise Tools"]),
       ("Operation", ["Monitoring Quality", "Feedback and Improvement Loops"]),
     ]),
   ]),
 ],
},
]
