SCHOOL = {
    "code": "I",
    "title": "Deep Learning and Computer Vision",
    "stage": 3,
    "tagline": "Neural networks from first principles with PyTorch, plus applied computer vision.",
    "description": (
        "This school opens the black box of modern AI. Learners build a neural network by hand in NumPy to see "
        "exactly how weights, losses and gradients work, then graduate to PyTorch: tensors, autograd, modules, "
        "training loops and checkpoints. They learn the practical craft of training real networks - data "
        "preparation, overfitting diagnosis, experiment tracking and reproducibility. The specialization course "
        "applies these foundations to computer vision: images as tensors, convolutional networks, transfer learning "
        "and an industry-style visual inspection project."
    ),
    "purpose": (
        "Give learners real understanding of how deep learning works - enough to debug training, reason about "
        "transformer-based models later, and apply deep learning to vision problems through transfer learning."
    ),
    "fde_relevance": (
        "Enterprise AI increasingly means deep learning: document understanding, image-based inspection and the "
        "transformer models behind LLMs share these foundations. FDEs who can diagnose a failing training run or "
        "explain what transfer learning does earn immediate credibility with technical customers."
    ),
    "prerequisites": [
        "School H course H3: classical machine learning workflow",
        "School H course H1: linear algebra and calculus intuition",
    ],
    "skills": [
        "Explain neurons, activations, losses and gradient descent concretely",
        "Implement small neural networks in NumPy from scratch",
        "Build, train and evaluate networks with PyTorch",
        "Diagnose overfitting, instability and data problems during training",
        "Track experiments and reproduce results",
        "Apply convolutional networks and transfer learning to image tasks",
    ],
    "outcomes": [
        "Build and train a working neural network in PyTorch from a blank file",
        "Diagnose and fix common training failures",
        "Deliver a trained image classifier with an honest evaluation",
        "Explain deep learning fundamentals to a technical customer audience",
        "Decide when deep learning is overkill for a tabular business problem",
    ],
    "deliverables": [
        "A NumPy neural network trained on a small dataset, documented step by step",
        "A PyTorch image classifier with experiment log and evaluation report",
        "Specialization: an applied computer vision project such as visual defect inspection",
    ],
    "expected_courses": ["I1", "I2"],
}
