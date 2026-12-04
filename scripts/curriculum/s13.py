"""School 13 - Machine Learning and Deep Learning Foundations."""

from model import ch, mod, course, school

S13 = school(
    num=13,
    name="Machine Learning and Deep Learning Foundations",
    purpose=(
        "Build working machine learning literacy: when learning beats rules, how models are "
        "trained and evaluated honestly, deep learning intuition, and competent use of "
        "pretrained models and embeddings."
    ),
    why=(
        "FDEs deploy AI systems into business processes; customers ask what the model can and "
        "cannot do, why a prediction was wrong and whether their data is being trained on. "
        "Answers require genuine ML literacy, and the embeddings at the heart of every RAG "
        "system are machine learning."
    ),
    prereqs=[6, 7],
    outcomes=[
        "Decide when a rule, a lookup or a learned model is the right tool.",
        "Train and evaluate regression and classification models with scikit-learn.",
        "Diagnose overfitting and leakage honestly, with the metrics the problem deserves.",
        "Explain neural network mechanics at the level customers need.",
        "Use pretrained models and generate embeddings for real text.",
    ],
    tools=["Python", "scikit-learn", "numpy and pandas", "Hugging Face ecosystem (usage level)"],
    project={
        "name": "Ticket Routing Model with Honest Evaluation Report",
        "what": "A trained text-classification model that routes support tickets to teams, built with scikit-learn and real-style data, delivered with an honest evaluation report: train/test methodology, metric selection defended, baseline comparison, error analysis of the worst cases, and a written recommendation of where the model should and should not be trusted.",
        "skills": ["ML workflow", "Feature engineering", "Model training", "Evaluation", "Error analysis", "Trust communication"],
    },
    skills=[
        "ML problem framing", "Feature thinking", "Regression and classification",
        "scikit-learn workflow", "Model evaluation", "Overfitting diagnosis",
        "Data leakage awareness", "Clustering basics", "Neural network intuition",
        "Pretrained model usage", "Embedding generation",
    ],
    courses=[
        course(
            num=1,
            title="Machine Learning Concepts and Practice",
            desc=(
                "The supervised learning workflow end to end with scikit-learn: framing, "
                "training, honest evaluation and error analysis, plus unsupervised patterns "
                "at working depth."
            ),
            objectives=[
                "Frame business problems as ML problems - or argue against ML.",
                "Train, tune and evaluate standard models.",
                "Diagnose overfitting and leakage with evidence.",
                "Run clustering for exploratory work.",
            ],
            modules=[
                mod(1, "Machine Learning Thinking", [
                    ch(1, "What Machine Learning Is and When Rules Beat Learning",
                       "Defines learning from data and the decision frame: rules, lookup, ML and heuristics, with cost-of-error reasoning.",
                       "Learner can recommend rules versus learning for five scenarios with reasons.",
                       "Write recommendations for five scenarios and defend two choices in detail.",
                       2.5, ["Learning as fitting patterns", "The four tools: rules, lookup, learning, heuristics", "When learning wins anyway", "Cost of errors as the deciding frame"]),
                    ch(2, "Features, Labels and Training Data",
                       "Teaches the vocabulary of examples, features and labels, and why data quality decides more than algorithm choice.",
                       "Learner can turn a business goal into an examples-features-labels specification.",
                       "Specify the training data table for the ticket-routing problem from a process description.",
                       3, ["Examples as rows of evidence", "Features and labels", "Where labels come from, honestly", "Data quality as the ceiling"]),
                    ch(3, "The ML Workflow: From Data to Deployed Model",
                       "Previews the workflow the school practices end to end: collect, split, train, evaluate, iterate, deploy expectations.",
                       "Learner can narrate the workflow and name the artifact of each step.",
                       "Map the workflow onto the school project and note where each artifact will live.",
                       2.5, ["The workflow as a loop", "Splitting before you look", "Iteration under evidence", "Deployment as the beginning"]),
                ]),
                mod(2, "Supervised Learning in Practice", [
                    ch(1, "Regression: Predicting Numbers",
                       "Trains first regression models with the linear-family intuition and the evaluation residuals teach.",
                       "Learner can train, inspect and evaluate a regression model and read its errors.",
                       "Train a handling-time regression model and analyze its worst predictions.",
                       3, ["Predicting a number", "The linear family's intuition", "Fitting and residuals", "Reading error distributions"]),
                    ch(2, "Classification: Predicting Categories",
                       "Trains classifiers and meets class imbalance - the situation most business problems actually present.",
                       "Learner can train a classifier and explain why raw accuracy misleads under imbalance.",
                       "Train the ticket-category classifier and expose the accuracy trap with a confusion matrix.",
                       3.5, ["From numbers to categories", "Decision boundaries", "Class imbalance everywhere", "The confusion matrix as a budget"]),
                    ch(3, "Your First Trained Model with scikit-learn",
                       "Runs the standard fit-predict-evaluate workflow with text features, connecting pandas data to the model.",
                       "Learner can execute the scikit-learn workflow from dataframe to scored model.",
                       "Complete the fit-predict-evaluate loop on the routing dataset in a notebook.",
                       3, ["The estimator API's one shape", "Text as features", "Pipelines as assembly lines", "Saving and loading models"]),
                    ch(4, "Overfitting, Underfitting and the Bias-Variance Idea",
                       "Teaches the central failure and its diagnosis with train/test curves and the complexity dial.",
                       "Learner can diagnose over- versus under-fitting from curves and correct it.",
                       "Produce and fix both failure modes deliberately, with learning curves as evidence.",
                       3.5, ["Memorizing versus learning", "The train-test gap as a symptom", "Learning curves read properly", "The complexity dial"]),
                ]),
                mod(3, "Evaluating Models Honestly", [
                    ch(1, "Train, Test and Cross-Validation Done Right",
                       "Covers splitting discipline, cross-validation and the leakage paths that quietly invalidate results.",
                       "Learner can detect leakage in a data pipeline and fix the split honestly.",
                       "Detect the seeded leakage in a prepared notebook and re-evaluate honestly.",
                       3, ["Splitting before looking", "Cross-validation and when it matters", "Leakage: the silent killer", "The evaluation contract"]),
                    ch(2, "Metrics That Match the Business Problem",
                       "Connects S6 statistics to model choice: precision, recall, F1 and threshold tuning by cost of errors.",
                       "Learner can choose metrics by error costs and tune a threshold to a business constraint.",
                       "Tune the routing model threshold for two stated business constraints and defend each.",
                       3, ["Precision and recall, again, now yours", "Thresholds as business decisions", "Multi-class metric families", "Writing the metric into the contract"]),
                    ch(3, "Baselines: The Number You Must Beat",
                       "Establishes the baseline discipline - majority class, rules and simple features - that keeps ML honest.",
                       "Learner can build a strong non-ML baseline and compare a model against it fairly.",
                       "Build a keyword-rule baseline and compare it with the trained model in one table.",
                       2.5, ["Why baselines humble models", "The majority and rules baselines", "Fair comparison discipline", "Reporting the gap honestly"]),
                    ch(4, "Error Analysis: Learning from What the Model Gets Wrong",
                       "Practices systematic error analysis - grouping failures, finding slices, and turning findings into next actions.",
                       "Learner can produce an error analysis that changes the next modeling decision.",
                       "Deliver the error analysis of the worst 30 predictions with grouped findings.",
                       3, ["Reading errors as data", "Slicing and grouping failures", "Findings to actions", "The error analysis habit"]),
                ]),
                mod(4, "Unsupervised Patterns [Working Depth]", [
                    ch(1, "Clustering: Finding Groups Without Labels",
                       "Trains clustering for exploration and segmentation, with the honest question: are these clusters real?",
                       "Learner can cluster data and assess whether the clusters mean something.",
                       "Cluster the ticket dataset and assess two clusters for business meaning.",
                       3, ["Grouping without answers", "K-means and its assumptions", "Choosing k without wishful thinking", "Assessing whether clusters are real"]),
                    ch(2, "Anomaly Detection: Finding the Unusual [Optional]",
                       "Covers anomaly detection patterns for fraud, outliers and drift at awareness-plus depth.",
                       "Learner can apply a simple anomaly detector and explain its false-alarm trade-off.",
                       "Detect anomalies in a usage dataset and tune the trade-off deliberately.",
                       2.5, ["Anomaly as low likelihood", "Simple detectors that work", "False alarms as the budget", "Where anomalies matter in operations"],
                       tag="optional"),
                ]),
            ],
        ),
        course(
            num=2,
            title="Deep Learning Foundations",
            desc=(
                "Neural networks from the neuron upward, training as gradient descent from "
                "S6, and the working use of pretrained models and embeddings that modern AI "
                "engineering actually requires."
            ),
            objectives=[
                "Explain neurons, layers, activations and training loops mechanically.",
                "Use pretrained models through the standard APIs.",
                "Generate and inspect embeddings for real text.",
                "Reason about GPUs, inference cost and the train-versus-prompt decision.",
            ],
            modules=[
                mod(1, "Neural Networks from the Ground Up", [
                    ch(1, "From a Classifier to a Neuron",
                       "Builds the neuron from the linear classifier the learner already knows, with weights as learned attention.",
                       "Learner can explain a single neuron's computation with a worked example.",
                       "Compute a tiny neuron's output by hand, then verify in numpy.",
                       3, ["The linear model in disguise", "Weights, biases and one worked example", "Stacking into a network", "Why depth helps"]),
                    ch(2, "Layers, Activations and Why Nonlinearity Matters",
                       "Teaches activation functions as the ingredient that lets stacks learn anything, with the universal-intuition picture.",
                       "Learner can explain what breaks without activations.",
                       "Demonstrate the collapse without activations in numpy and explain the finding.",
                       3, ["Activation as the bend in the line", "The popular activations and their jobs", "Depth times nonlinearity", "The intuition picture"]),
                    ch(3, "Training Loops, Loss and What Actually Happens",
                       "Connects S6 gradients to the real training loop: loss, backpropagation as gradient bookkeeping, and epochs.",
                       "Learner can narrate one training step and read a loss curve as history.",
                       "Train a tiny network step by step and annotate its loss curve.",
                       3, ["Loss as the training compass", "Backpropagation as bookkeeping", "Epochs, batches and steps", "Reading loss curves fluently"]),
                ]),
                mod(2, "Using Pretrained Models", [
                    ch(1, "Pretrained Models and Transfer: Why Fine-Tuning Works",
                       "Explains pretraining and transfer at concept level: models learned generally useful representations that small data can adapt.",
                       "Learner can explain why pretrained models dominate industry practice.",
                       "Write the plain-language explainer: why pretraining changed everything.",
                       2.5, ["Learning from everything, then specializing", "What transfer actually transfers", "Why small data works now", "The economics that drive the practice"]),
                    ch(2, "Running Pretrained Models with Hugging Face",
                       "Practices the standard usage pattern: loading a model, running inference and choosing between hosted and local execution.",
                       "Learner can run a pretrained model locally and compare with a hosted API.",
                       "Run a classifier locally via Hugging Face and write the local-versus-hosted comparison note.",
                       3, ["The model zoo and its conventions", "Loading and running inference", "Local execution and its hardware reality", "Hosted APIs as the other option"]),
                    ch(3, "Embedding Models: From Text to Vectors",
                       "Generates real embeddings and connects them to S6 cosine similarity - the bridge to School 14's vector databases.",
                       "Learner can embed texts and verify that similarity ranking matches intuition.",
                       "Embed 20 support questions and verify sensible similarity rankings with cosine scores.",
                       3, ["Text becomes a vector", "Choosing an embedding model", "Similarity in practice", "The bridge to vector databases"]),
                ]),
                mod(3, "The Modern AI Stack in Context", [
                    ch(1, "GPUs, Inference and the Economics of AI Features",
                       "Explains GPU versus CPU inference, batching and the cost arithmetic that decides deployment shapes.",
                       "Learner can estimate the cost of an AI feature from a usage scenario.",
                       "Estimate monthly inference costs for two usage scenarios and defend the arithmetic.",
                       2.5, ["Why GPUs and when you do not need one", "Batching as the throughput trick", "The cost arithmetic of features", "Serving shapes: local, hosted, dedicated"]),
                    ch(2, "When to Train, When to Prompt and When to Use Rules",
                       "Consolidates the decision frame FDEs owe every customer, connecting rules, retrieval, prompting and fine-tuning.",
                       "Learner can write a defensible recommendation across the four options.",
                       "Write the recommendation memo for a customer scenario spanning all four options.",
                       2.5, ["The four-tool frame, revisited with depth", "Retrieval before training", "Fine-tuning's true price", "The memo a customer needs"]),
                    ch(3, "Model Formats and Serving Options [Specialization]",
                       "Covers the packaging and serving landscape - quantization, formats and serving runtimes - for learners heading toward ML-adjacent roles.",
                       "Learner can explain quantization's trade-off and serve a model once in a container.",
                       "Serve a small quantized model locally in a container and write the trade-off notes.",
                       3, ["Model file formats and their worlds", "Quantization: size, speed, quality", "Serving runtimes and APIs", "A serving decision table"],
                       tag="specialization"),
                ]),
            ],
        ),
    ],
)
