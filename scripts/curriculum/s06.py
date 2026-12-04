"""School 6 - Mathematics and Statistics Foundations for AI."""

from model import ch, mod, course, school

S6 = school(
    num=6,
    name="Mathematics and Statistics Foundations for AI",
    purpose=(
        "Give learners exactly the mathematics and statistics AI engineering needs - vectors, "
        "similarity, gradients, distributions and honest evaluation - with formulas connected "
        "to code at every step."
    ),
    why=(
        "Embeddings are vectors, retrieval is similarity, model training is gradient descent "
        "and AI evaluation is statistics. FDEs who can explain these mechanics in plain "
        "language earn customer trust that pure prompt-skill never will."
    ),
    prereqs=[3],
    outcomes=[
        "Rearrange and read the formulas that appear in AI documentation.",
        "Compute and explain dot products and cosine similarity, the heart of embeddings.",
        "Explain gradients as the direction learning follows.",
        "Summarize a dataset numerically and visually without being fooled by it.",
        "Explain sampling, confidence and statistical significance to a customer.",
    ],
    tools=["Python with numpy", "The learner's journal for formula notebooks"],
    project={
        "name": "Similarity and Dataset Analysis Notebook",
        "what": "A documented Python notebook that builds small vectors from real word co-occurrence counts, computes cosine similarities, and produces an honest summary - statistics and charts - of a small business dataset.",
        "skills": ["Numerical Python", "Vector thinking", "Similarity computation", "Data summarization", "Statistical honesty"],
    },
    skills=[
        "Formula literacy", "Function graphing", "Exponentials and logarithms",
        "Vector operations", "Cosine similarity", "Matrix intuition",
        "Gradient intuition", "Descriptive statistics", "Probability basics",
        "Sampling and confidence", "Hypothesis testing literacy",
    ],
    courses=[
        course(
            num=1,
            title="Mathematical Foundations for Machine Learning",
            desc=(
                "Algebra fluency, functions and graphs, the vector and matrix intuition that "
                "embeddings and neural networks are built from, and gradients without the "
                "calculus exam."
            ),
            objectives=[
                "Read and rearrange the formulas that appear in technical documentation.",
                "Explain exponential and logarithmic behavior in cost and scale contexts.",
                "Operate on vectors and matrices in Python and interpret the results.",
                "Explain what a gradient is and how learning follows it.",
            ],
            modules=[
                mod(1, "Algebra, Functions and Graphs", [
                    ch(1, "Numbers, Percentages and the Mathematics You Actually Need",
                       "Refreshes arithmetic, percentages, ratios and unit reasoning in engineering contexts like cost per request and utilization.",
                       "Learner computes ratios and percentage changes correctly, including the percentage-point trap.",
                       "Compute cost-per-token and utilization figures for a given usage table.",
                       2.5, ["Percentages and percentage points", "Ratios and rates", "Units and sanity checks", "The cost formulas of cloud work"]),
                    ch(2, "Variables, Equations and Rearranging Formulas",
                       "Teaches reading a formula as a sentence and rearranging it to solve for the quantity of interest.",
                       "Learner can rearrange a given formula for any variable and verify with a number.",
                       "Rearrange five engineering formulas and verify each with a worked example.",
                       2.5, ["Formulas as sentences", "Rearranging with balance", "Substitution and checking", "Formulas from documentation, decoded"]),
                    ch(3, "Functions, Graphs and Rates of Change",
                       "Covers input-output thinking, reading graphs fluently and slope as rate, the basis for later gradient intuition.",
                       "Learner can sketch a described relationship and read rates off a graph.",
                       "Sketch and annotate five described relationships including one piecewise cost curve.",
                       2.5, ["Functions as machines", "Reading graphs like an engineer", "Slope as rate of change", "Piecewise functions and pricing"]),
                    ch(4, "Exponentials, Logarithms and the Language of Scale",
                       "Explains exponential growth and decay, logarithms as their inverse, and why both dominate loss curves, token costs and log scales.",
                       "Learner can reason about orders of magnitude and convert between log and linear statements.",
                       "Solve order-of-magnitude problems: loss curves, token budgets and log-scale charts.",
                       2.5, ["Exponential growth and decay", "Logarithms as undo buttons", "Orders of magnitude", "Reading log-scaled charts honestly"]),
                ]),
                mod(2, "Linear Algebra Intuition for Embeddings", [
                    ch(1, "Vectors: Magnitude, Direction and Points in Space",
                       "Introduces vectors as lists with geometry: position, direction and length, computed with numpy.",
                       "Learner can add, scale and measure vectors in code and explain the geometry.",
                       "Implement vector operations in numpy and verify lengths and directions numerically.",
                       3, ["A vector is a list with geometry", "Adding and scaling", "Length and normalization", "numpy as the calculator of this school"]),
                    ch(2, "Dot Products and Cosine Similarity: The Heart of Embeddings",
                       "Builds the single most reused formula in the programme: dot products, angles and cosine similarity, with word examples.",
                       "Learner computes and interprets cosine similarity between simple feature vectors and explains when it misleads.",
                       "Compute similarities among five product vectors and rank them, explaining the ranking.",
                       3, ["The dot product as agreement", "From dot product to angle", "Cosine similarity worked by hand", "When similarity misleads"]),
                    ch(3, "Matrices as Transformations and Data Tables",
                       "Introduces matrices both as data tables and as transformations, enough to read documentation about embeddings and weights.",
                       "Learner can multiply a matrix by a vector by hand once and in code, and explain the row/column view.",
                       "Apply a small transformation matrix to a set of points and describe what it did.",
                       3, ["Matrices as tables and as verbs", "Matrix-vector multiplication", "Reading weight matrices without fear", "Why neural networks are matrices"]),
                    ch(4, "Distance Metrics Beyond Cosine",
                       "Covers Euclidean and Manhattan distances and the choice among metrics that vector databases expose as options.",
                       "Learner can choose and defend a distance metric for a stated scenario.",
                       "Compare rankings under three metrics for a small dataset and explain the differences.",
                       2.5, ["Euclidean distance", "Manhattan distance", "Metric choice and its consequences", "What vector databases ask you to choose"]),
                ]),
                mod(3, "Calculus Intuition for Machine Learning", [
                    ch(1, "Derivatives as Slopes and Sensitivity",
                       "Teaches the derivative as sensitivity: how much the output moves when the input nudges.",
                       "Learner can estimate a derivative numerically and interpret its sign and size.",
                       "Estimate derivatives of a cost function numerically and interpret the results.",
                       2.5, ["Slope at a point", "Numerical estimation in code", "Sensitivity reading of derivatives", "Where derivatives appear in ML docs"]),
                    ch(2, "Gradients: How Models Learn Direction",
                       "Explains gradients as multi-dimensional derivatives and descent as walking downhill, with the loss landscape picture.",
                       "Learner can explain gradient descent on a two-variable surface in plain language.",
                       "Implement gradient descent on a tiny function and plot the path it takes.",
                       3, ["The gradient is a direction", "Walking downhill, step by step", "Learning rate as step size", "The loss landscape picture"]),
                    ch(3, "Why FDEs Rarely Compute Derivatives by Hand",
                       "Sets expectations honestly: frameworks compute gradients; engineers need the intuition to read learning curves and diagnose training.",
                       "Learner can read a loss curve and hypothesize causes for its shape.",
                       "Diagnose three learning curves (diverging, stuck, healthy) and write hypotheses.",
                       2, ["Frameworks do the calculus", "What engineers still need", "Reading learning curves", "A vocabulary for training problems"]),
                ]),
            ],
        ),
        course(
            num=2,
            title="Statistics and Probability Essentials",
            desc=(
                "Descriptive statistics, probability thinking, sampling and honest evaluation "
                "reasoning - the statistics that AI evaluation reports and customer dashboards "
                "are made of."
            ),
            objectives=[
                "Summarize and visualize a dataset honestly.",
                "Reason with probability, expectation and common distributions.",
                "Explain sampling, sample size and confidence in plain language.",
                "Apply hypothesis-testing thinking to evaluation and A/B questions.",
            ],
            modules=[
                mod(1, "Describing Data", [
                    ch(1, "Types of Data and Summary Statistics",
                       "Teaches measurement types, mean, median, spread and the choice of statistic that tells the truth.",
                       "Learner computes and chooses summary statistics appropriate to a skewed dataset.",
                       "Summarize a skewed revenue dataset with the right statistics and explain the choice.",
                       2.5, ["Categorical, ordinal, numeric", "Mean, median and when each lies", "Spread: range, percentiles, deviation", "Choosing the honest summary"]),
                    ch(2, "Visualizing Distributions",
                       "Covers histograms, box plots and scatter plots as diagnostic tools that reveal what summaries hide.",
                       "Learner can pick the right plot for a question and read outliers from it.",
                       "Produce and annotate three plots that each reveal something the summary hid.",
                       2.5, ["Histograms and bin choices", "Box plots at a glance", "Scatter plots and relationships", "Outliers as signals"]),
                    ch(3, "Correlation, Confounds and Statistical Traps",
                       "Covers correlation's limits, confounding and the classic traps that make naive dashboards dangerous.",
                       "Learner can spot a confound in a stated 'finding' and explain the trap.",
                       "Debunk three seeded 'findings' by identifying the trap in each.",
                       2.5, ["Correlation is not causation, precisely", "Confounds in the wild", "Simpson's paradox in one example", "Traps that survive peer review"]),
                ]),
                mod(2, "Probability Thinking", [
                    ch(1, "Probability Basics for Engineers",
                       "Introduces probability as long-run frequency, the rules of combination and expectation as the engineering shortcut.",
                       "Learner can compute expected values for cost and quality decisions.",
                       "Compute expected cost of three retry strategies and recommend one.",
                       2.5, ["Probability as frequency", "AND, OR and independence", "Expected value as a decision tool", "Applying expectation to system design"]),
                    ch(2, "Random Variables and Common Distributions",
                       "Covers the named shapes that appear everywhere: uniform, normal, long-tail and their engineering meanings.",
                       "Learner can match a scenario to a distribution shape and explain why.",
                       "Match eight system scenarios to distribution shapes and defend the matches.",
                       2.5, ["Random variables", "Uniform and normal", "Long tails and what they break", "Why latency is never 'average'"]),
                    ch(3, "Sampling and Why Sample Size Matters",
                       "Teaches samples, statistics as estimates, bias versus variance and why small evaluations mislead.",
                       "Learner can explain why a 20-example test set cannot support a strong claim.",
                       "Show by simulation how sample size changes evaluation conclusions.",
                       3, ["Samples as estimates", "Bias versus noise", "The law of large numbers, honestly", "Simulating the truth about n"]),
                ]),
                mod(3, "Making Decisions with Data", [
                    ch(1, "Estimation and Confidence Intervals",
                       "Introduces interval estimates and the honest phrasing of uncertainty that customers deserve.",
                       "Learner can state a result with an interval and explain what it does and does not mean.",
                       "Compute confidence intervals for three evaluation results and phrase them for a customer.",
                       2.5, ["Point estimates and intervals", "What 95 percent confidence means", "Communicating uncertainty", "Intervals on evaluation reports"]),
                    ch(2, "Hypothesis Testing and A/B Thinking",
                       "Covers the null hypothesis, significance and the multiple-comparison trap, in the A/B vocabulary of product work.",
                       "Learner can read an A/B result and say correctly whether the change is supported.",
                       "Judge four A/B readouts, including one underpowered and one peeking-affected case.",
                       3, ["The null hypothesis in plain words", "Significance and its misuse", "Multiple comparisons and peeking", "A/B tests you can defend"]),
                    ch(3, "Metrics for Evaluating AI Systems: A First Look",
                       "Connects the school to the programme ahead: accuracy's limits, precision, recall and the base-rate trap, foreshadowing S13 and S16.",
                       "Learner can explain why a 99 percent accurate model can be useless.",
                       "Compute precision and recall for a fraud scenario and explain the business meaning.",
                       2.5, ["Accuracy's dirty secret", "Precision and recall in one table", "Base rates and imbalance", "The metric must match the cost of errors"]),
                ]),
            ],
        ),
    ],
)
