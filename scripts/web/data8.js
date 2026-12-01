/* ============ FDE Academy — data part 8: master syllabus registry III (Schools F–G) ============ */
"use strict";
/* syllabus(), SYLLABI, L() defined in data6.js */

/* ================= SCHOOL F — Artificial Intelligence and AI Engineering ================= */

syllabus({
  id: "ml1", status: "planned", hours: 40, audience: "Learners grounded in data work who now meet 'can we use AI here?' honestly.",
  outcomes: ["Explain in plain words how a model learns from examples", "Train and evaluate regression and classification models", "Detect overfitting and argue for or against ML on a real problem"],
  tools: ["Python + scikit-learn", "A public dataset", "pandas (from de1)"],
  assessment: "A guided ML sprint: clean, split, train, evaluate, and an honest report including what the model gets wrong.",
  projects: ["PF-1 The Churn Prediction Sprint"], prereqCodes: ["de1", "stat1"],
  modules: [
    { title: "Learning from data", chapters: [
      { title: "97. The idea", lessons: [L("What 'learning from data' means precisely", 30), L("Features, labels and the shape of a problem", 25), L("Train, validation, test: the three boxes", 30)] },
      { title: "98. First models", lessons: [L("Linear regression, fit honestly", 30), L("Classification: drawing the decision line", 30), L("The honest metric for the business problem", 30)] } ] },
    { title: "Discipline", chapters: [
      { title: "99. Overfitting", lessons: [L("Memorising is not learning", 25), L("Cross-validation and the cost of complexity", 30)] },
      { title: "100. Judgement", lessons: [L("When the honest answer is 'not ML'", 25), L("Baselines: the simple thing to beat first", 25), L("The honest report: errors, limits, next steps", 30)] } ] },
  ],
});

syllabus({
  id: "dl1", status: "planned", hours: 30, audience: "Learners who want to understand the engine inside modern AI (advanced track).",
  outcomes: ["Build and train a small neural network", "Explain gradients and why training fails", "Judge when deep learning is overkill"],
  tools: ["Python + PyTorch (or TensorFlow)", "A GPU is NOT required — tiny nets on a laptop"],
  assessment: "A trained small network on a toy problem with a written training analysis.",
  projects: [], prereqCodes: ["ml1"],
  modules: [
    { title: "Neurons and layers", chapters: [
      { title: "101. The neuron", lessons: [L("A neuron: weighted sum plus a squish", 25), L("Layers: stacking simple to get powerful", 30), L("Activation functions and why they matter", 25)] },
      { title: "102. Training", lessons: [L("Loss: the number training minimises", 25), L("Gradients and descent, visually", 30), L("Backpropagation as bookkeeping", 30)] } ] },
    { title: "In practice", chapters: [
      { title: "103. Training dynamics", lessons: [L("Learning rates: the Goldilocks dial", 25), L("Why training fails: vanishing, overfitting, bugs", 30)] },
      { title: "104. Judgement", lessons: [L("When deep learning is overkill", 25), L("The tiny project: train, watch, explain", 35)] } ] },
  ],
});

syllabus({
  id: "ai1", status: "live", hours: 2, audience: "Learners with programming + data fundamentals meeting customer-facing AI honestly.",
  outcomes: ["Explain retrieval, grounding and refusals in plain language", "Build a tiny FAQ assistant with a grounded answer rule", "Evaluate answers with a small test set"],
  tools: ["The platform's AI laboratory (offline simulation)"],
  assessment: "Four knowledge checks; the assistant lab and evaluation-set exercise.",
  projects: ["P6.1 The FAQ Assistant"], prereqCodes: ["ml1"],
  modules: [
    { title: "Grounded assistants", chapters: [{ title: "15. Grounding", lessons: [
      L("Why assistants hallucinate — and the grounding rule", 35), L("Build a tiny FAQ assistant (in the AI lab)", 35)] }] },
    { title: "Evaluation", chapters: [{ title: "16. Evaluation", lessons: [
      L("Evaluation sets: scoring an assistant honestly", 35), L("Handover: the human path is a feature", 30)] }] },
  ],
});

syllabus({
  id: "gen1", status: "planned", hours: 25, audience: "Learners who will call LLM APIs as part of customer systems.",
  outcomes: ["Explain what an LLM does and where it fails, without hype", "Design prompts with the right context and output structure", "Call an LLM API from Python and handle its failures"],
  tools: ["An LLM API account (any major provider)", "Python", "The platform's prompt lab"],
  assessment: "A structured-output feature built end to end with failure handling and a cost log.",
  projects: [], prereqCodes: ["ai1", "dl1"],
  modules: [
    { title: "The model", chapters: [
      { title: "105. What LLMs are", lessons: [L("Next-token prediction, plainly", 30), L("Context windows and their limits", 25), L("Where they fail: hallucination, drift, maths", 30)] },
      { title: "106. Steering", lessons: [L("System prompts and roles", 25), L("Few-shot examples that teach the pattern", 25), L("Structured outputs: JSON mode and friends", 30)] } ] },
    { title: "Engineering with them", chapters: [
      { title: "107. APIs", lessons: [L("Calling an LLM from Python", 30), L("Retries, timeouts and graceful failure", 25), L("Counting tokens and costs as you go", 25)] },
      { title: "108. Beyond prompting", lessons: [L("When fine-tuning is (and isn't) the answer", 25), L("The moderation and safety layer", 25)] } ] },
  ],
});

syllabus({
  id: "rag1", status: "planned", hours: 35, audience: "Learners building the workhorse of customer AI: answers from the customer's own documents.",
  outcomes: ["Build a RAG pipeline over a document set", "Choose chunking and retrieval settings from evidence", "Return answers with citations a customer can check"],
  tools: ["Python", "An embedding API", "A vector store (even a tiny local one)", "A realistic customer document pack"],
  assessment: "A retrieval assistant over a document pack: cited answers + an eval set of twenty questions.",
  projects: ["P6.2 Document Search & Answers"], prereqCodes: ["gen1"],
  modules: [
    { title: "Retrieval", chapters: [
      { title: "109. Embeddings", lessons: [L("Meaning as coordinates", 30), L("Chunking: how to cut a document", 30), L("Vector search: nearest neighbours at scale", 25)] },
      { title: "110. Hybrid retrieval", lessons: [L("Keyword + vector: the honest hybrid", 25), L("Reranking and the top-k dial", 25)] } ] },
    { title: "Grounded generation", chapters: [
      { title: "111. The pipeline", lessons: [L("Assembling the RAG loop", 30), L("Citations the customer can verify", 25), L("Refusals: 'I don't know' as a feature", 25)] },
      { title: "112. Evaluation", lessons: [L("The 20-question eval set", 30), L("Measuring retrieval quality separately", 25)] } ] },
  ],
});

syllabus({
  id: "ag1", status: "planned", hours: 25, audience: "Advanced learners building LLM systems that act, not just answer.",
  outcomes: ["Give an LLM tools and bound its permissions", "Design an agent loop that fails safely", "Test agent behaviour before trusting it"],
  tools: ["Python", "An LLM API with function calling", "A sandboxed tool environment"],
  assessment: "A small tool-using agent with a permission boundary and a behaviour test log.",
  projects: [], prereqCodes: ["rag1"],
  modules: [
    { title: "Tools", chapters: [
      { title: "113. Function calling", lessons: [L("Describing tools so the model uses them", 30), L("The permission boundary: what it may never do", 25)] },
      { title: "114. Loops", lessons: [L("Plan → act → observe → repeat", 30), L("Stopping conditions and the runaway loop", 25)] } ] },
    { title: "Guardrails", chapters: [
      { title: "115. Safety", lessons: [L("Human-in-the-loop for anything that matters", 25), L("Logging every action for audit", 25)] },
      { title: "116. Testing", lessons: [L("Scenario tests for agent behaviour", 30), L("When agents are the wrong tool", 20)] } ] },
  ],
});

syllabus({
  id: "pev1", status: "planned", hours: 25, audience: "Learners taking AI features to real customers with real money on the line.",
  outcomes: ["Build an evaluation set that catches regressions", "Add guardrails and monitor drift in production", "Estimate and reduce cost and latency"],
  tools: ["Your RAG project", "A logging/monitoring stack (from obs1)", "A spreadsheet for cost modelling"],
  assessment: "The production-AI package: eval set, monitoring plan, cost estimate per month, incident playbook.",
  projects: [], prereqCodes: ["rag1", "obs1"],
  modules: [
    { title: "Evaluation", chapters: [
      { title: "117. Eval sets", lessons: [L("Writing the questions that catch regressions", 30), L("Scoring: human, model-assisted, automated", 30)] },
      { title: "118. Guardrails", lessons: [L("Input and output filters", 25), L("The escalation path to a human", 25)] } ] },
    { title: "Production", chapters: [
      { title: "119. Monitoring", lessons: [L("Watching quality drift, not just uptime", 30), L("The AI incident playbook", 25)] },
      { title: "120. Economics", lessons: [L("Cost per query, modelled honestly", 25), L("Latency budgets and perceived speed", 25), L("The monthly cost estimate before they ask", 25)] } ] },
  ],
});

/* ================= SCHOOL G — Forward Deployed Engineering and Professional Practice ================= */

syllabus({
  id: "fde1", status: "planned", hours: 20, audience: "Every learner — start practising with real or role-played customers early (from Python I onward).",
  outcomes: ["Run a discovery interview without leading the answers", "Write findings the customer confirms are true", "Separate the stated request from the underlying problem"],
  tools: ["A notebook (paper works)", "A recording you are permitted to make", "A partner for role-play"],
  assessment: "A recorded (consented) or role-played discovery interview with findings the 'customer' confirms.",
  projects: [], prereqCodes: [],
  modules: [
    { title: "Listening", chapters: [
      { title: "121. The interview", lessons: [L("Open questions and comfortable silence", 25), L("The five whys, without interrogating", 25), L("Watching the work, not just asking about it", 25)] },
      { title: "122. Findings", lessons: [L("Writing what they said, not what you heard", 25), L("The confirmation email that prevents rework", 20)] } ] },
    { title: "Framing", chapters: [
      { title: "123. The real problem", lessons: [L("Stated request vs underlying problem", 25), L("Constraints: money, time, skills, politics", 25)] },
      { title: "124. Practice", lessons: [L("The role-played discovery call", 35)] } ] },
  ],
});

syllabus({
  id: "fde2", status: "planned", hours: 15, audience: "Learners turning customer conversations into honest, staged work.",
  outcomes: ["Scope a project into stages with clear boundaries", "Give an estimate with its assumptions stated", "Define success metrics before building"],
  tools: ["A one-page proposal template", "A estimation worksheet"],
  assessment: "A written scope for a role-played engagement, reviewed against the scoping rubric.",
  projects: [], prereqCodes: ["fde1"],
  modules: [
    { title: "Scope", chapters: [
      { title: "125. Boundaries", lessons: [L("In scope, out of scope, written down", 25), L("Staging: the smallest honest first step", 25)] },
      { title: "126. Estimates", lessons: [L("Estimating with ranges and confidence", 25), L("Assumptions: the list that saves you later", 20)] } ] },
    { title: "Agreement", chapters: [
      { title: "127. Success", lessons: [L("Success metrics defined before building", 25), L("The one-page proposal", 30)] } ] },
  ],
});

syllabus({
  id: "fde3", status: "planned", hours: 15, audience: "Learners who will stand in front of a customer demo, and who will one day deliver bad news.",
  outcomes: ["Run a demo that shows the customer their problem solved", "Deliver bad news early without losing trust", "Handle scope change and pushback professionally"],
  tools: ["Your working software", "A demo script template", "A partner for the difficult-conversation drill"],
  assessment: "A demo delivered to a role-playing customer plus a written setback update.",
  projects: [], prereqCodes: ["fde2"],
  modules: [
    { title: "Showing", chapters: [
      { title: "128. Demos", lessons: [L("The demo script: their problem, your screen", 25), L("Live demos: rehearsed, but honest", 25)] },
      { title: "129. Difficult moments", lessons: [L("Bad news early: the trust arithmetic", 25), L("Scope pushback without confrontation", 25)] } ] },
    { title: "Practice", chapters: [
      { title: "130. Role-plays", lessons: [L("The demo, delivered (recorded)", 35), L("The setback update, written and delivered", 30)] } ] },
  ],
});

syllabus({
  id: "sa1", status: "planned", hours: 25, audience: "Advanced learners designing whole systems under customer constraints.",
  outcomes: ["Design a small system end to end and justify each piece", "Choose boring, maintainable technology under constraints", "Document architecture so a successor can extend it"],
  tools: ["A diagram tool (draw.io or paper)", "Everything from Schools C–F"],
  assessment: "An end-to-end design for a realistic engagement with trade-offs documented.",
  projects: [], prereqCodes: ["cloud1", "de1", "pev1"],
  modules: [
    { title: "Design", chapters: [
      { title: "131. Requirements to architecture", lessons: [L("From success metrics to component boxes", 30), L("Data flow first, boxes second", 25), L("The build-vs-buy-vs-borrow question", 25)] },
      { title: "132. Trade-offs", lessons: [L("Boring technology wins", 25), L("Writing the trade-off table a customer reads", 25)] } ] },
    { title: "Documentation", chapters: [
      { title: "133. The architecture doc", lessons: [L("The one-page architecture diagram", 30), L("Decisions and their reasons (ADRs)", 25), L("The handover-ready repository", 25)] } ] },
  ],
});

syllabus({
  id: "eth1", status: "planned", hours: 15, audience: "Everyone building with customer data or AI — the questions arrive in every meeting now.",
  outcomes: ["Apply data-protection thinking to a real project", "Spot fairness and privacy risks in a data or AI design", "State an AI system's limits honestly to a customer"],
  tools: ["A data-protection checklist (GDPR-style principles, jurisdiction-neutral)"],
  assessment: "A privacy + fairness review of your own capstone-track project.",
  projects: [], prereqCodes: [],
  modules: [
    { title: "Data protection", chapters: [
      { title: "134. Personal data", lessons: [L("What counts as personal data", 25), L("Purpose, minimisation, consent in practice", 25)] },
      { title: "135. Fairness", lessons: [L("Bias: where it enters and how to look for it", 25), L("The model card: stating limits honestly", 25)] } ] },
    { title: "Responsibility", chapters: [
      { title: "136. Honest AI", lessons: [L("Saying what the system cannot do", 25), L("The escalation duty: when humans must stay in the loop", 25)] } ] },
  ],
});

syllabus({
  id: "bus1", status: "planned", hours: 12, audience: "Elective: learners who want their technical choices to make business sense out loud.",
  outcomes: ["Read a simple profit-and-loss statement", "Connect a technical choice to its cost and revenue effect", "Speak the customer's financial language in proposals"],
  tools: ["A sample P&L", "Your project cost estimates"],
  assessment: "A one-page business case for a technical decision in your own portfolio.",
  projects: [], prereqCodes: ["fm"],
  modules: [
    { title: "The customer's money", chapters: [
      { title: "137. Statements", lessons: [L("Revenue, cost, margin — the five-line P&L", 25), L("Unit economics: cost per thing", 25)] },
      { title: "138. Value", lessons: [L("How technical choices show up in the P&L", 25), L("The business case, one page", 25)] } ] },
  ],
});

syllabus({
  id: "tw1", status: "planned", hours: 15, audience: "Everyone — the deliverable that outlives every project.",
  outcomes: ["Write a README a stranger can follow", "Keep a runbook that survives an incident", "Document decisions and their reasons"],
  tools: ["Markdown", "Your existing repositories"],
  assessment: "A documentation pack for one project: README, runbook and one ADR.",
  projects: [], prereqCodes: ["tools1"],
  modules: [
    { title: "Documents", chapters: [
      { title: "139. README", lessons: [L("The README a stranger can follow", 25), L("Runbooks: instructions for 3am", 25)] },
      { title: "140. Decisions", lessons: [L("ADRs: decisions and their reasons", 25), L("The handover document checklist", 25)] } ] },
  ],
});

syllabus({
  id: "cap1", status: "planned", hours: 60, audience: "Graduates of the technical programme — the whole curriculum converges here.",
  outcomes: ["Deliver a working system that solves a stated business need", "Integrate APIs, a database and AI where they genuinely help", "Test, deploy, monitor and hand over professionally"],
  tools: ["Everything from Schools B–G", "The FDE capstone brief pack"],
  assessment: "The capstone rubric: ten checkpoints from problem understanding to documented handover, each evidenced.",
  projects: ["P7-4 The End-to-End FDE Capstone (10 checkpoints)"], prereqCodes: ["sa1", "pev1", "fde3"],
  modules: [
    { title: "The engagement", chapters: [
      { title: "141. Understand", lessons: [L("The brief, the customer, the real problem", 30), L("Requirements and constraints, written down", 30)] },
      { title: "142. Design", lessons: [L("The solution design and its trade-offs", 40), L("The plan: stages, risks, success metrics", 30)] } ] },
    { title: "The build", chapters: [
      { title: "143. Build", lessons: [L("Building the application (guided sprint I)", 60), L("Integrating the API, database and AI parts (sprint II)", 60)] },
      { title: "144. Prove", lessons: [L("Testing correctness, security and reliability", 45), L("Deploying the system", 40)] } ] },
    { title: "The handover", chapters: [
      { title: "145. Operate", lessons: [L("Monitoring its performance", 30), L("Explaining the solution to the customer (the demo)", 30)] },
      { title: "146. Close", lessons: [L("Documentation and handover pack", 30), L("The retrospective and the honest self-review", 25)] } ] },
  ],
});

syllabus({
  id: "career1", status: "planned", hours: 20, audience: "Learners finishing the programme and entering the market.",
  outcomes: ["Write case studies that explain decisions, not just results", "Present a portfolio in five minutes", "Complete mock technical and behavioural interviews"],
  tools: ["Your portfolio (projects + capstone)", "A resume template", "The Career Centre"],
  assessment: "Mock interviews with written feedback; a final portfolio review against the rubric.",
  projects: [], prereqCodes: ["cap1"],
  modules: [
    { title: "The portfolio", chapters: [
      { title: "147. Case studies", lessons: [L("The case study: problem, decisions, results", 25), L("The portfolio a stranger can navigate in five minutes", 25)] },
      { title: "148. Applications", lessons: [L("The honest resume", 25), L("Finding the roles and reading the job ads", 20)] } ] },
    { title: "Interviews", chapters: [
      { title: "149. Practice", lessons: [L("The mock technical interview", 40), L("The mock behavioural interview (STAR, honestly)", 30), L("The six-month learning plan after the academy", 20)] } ] },
  ],
});
