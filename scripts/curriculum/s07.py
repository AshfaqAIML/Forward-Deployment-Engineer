"""School 7 - Data Structures and Problem Solving."""

from model import ch, mod, course, school

S7 = school(
    num=7,
    name="Data Structures and Problem-Solving Fundamentals",
    purpose=(
        "Build deliberate problem-solving: decomposing unfamiliar problems, choosing "
        "structures by access pattern, and a repeatable method for problems you have never "
        "seen before."
    ),
    why=(
        "FDEs meet novel problems weekly. Interview processes test exactly this school, and "
        "customer work rewards engineers who pick data structures by reasoning rather than "
        "habit, and who can say how expensive their solution is."
    ),
    prereqs=[3],
    outcomes=[
        "Decompose an unfamiliar problem into solvable parts before coding.",
        "Choose a data structure by access pattern and justify the choice.",
        "Analyze an algorithm's growth intuitively and state its cost.",
        "Apply a repeatable method to interview-style problems.",
    ],
    tools=["Python", "The learner's journal as a problem log"],
    project={
        "name": "Problem Log and Complexity Cheat Sheet",
        "what": "A public repository of ten solved problems with the method applied, structure choices justified, complexity stated, and a one-page personal data-structure decision cheat sheet.",
        "skills": ["Problem decomposition", "Structure selection", "Complexity reasoning", "Method discipline"],
    },
    skills=[
        "Problem decomposition", "Pattern recognition", "Algorithmic thinking",
        "Complexity intuition", "Structure selection", "Recursion", "Search and sort literacy",
    ],
    courses=[
        course(
            num=1,
            title="Computational Thinking and Core Data Structures",
            desc=(
                "The problem-solving method, the core structures behind every efficient "
                "program, and deliberate practice on classic problems."
            ),
            objectives=[
                "Apply a four-step method to unfamiliar problems.",
                "Map problems to the structure their access pattern demands.",
                "Estimate algorithm cost intuitively.",
                "Solve standard interview-style problems with clean, explained code.",
            ],
            modules=[
                mod(1, "The Problem-Solving Method", [
                    ch(1, "Decomposition, Patterns and Abstraction",
                       "Teaches the four moves of computational thinking with problems that make each move visible.",
                       "Learner can decompose a word problem into parts before touching code.",
                       "Decompose three word problems into input-process-output tables and subtasks.",
                       2.5, ["The four moves", "Seeing patterns", "Hiding detail with abstraction", "Practicing on paper first"]),
                    ch(2, "From Problem Statement to Algorithm",
                       "Walks from understanding to plan to code, with the worked-example method that builds transferable skill.",
                       "Learner writes a plan in plain-English steps before coding every time.",
                       "Write plain-English plans for five problems, then implement and compare.",
                       3, ["Restating the problem", "Working examples by hand", "The plan-first discipline", "When the plan is wrong"]),
                    ch(3, "Big-O Without the Math Anxiety",
                       "Introduces growth intuition: constant, linear and quadratic behavior, and the vocabulary engineers use daily.",
                       "Learner states the growth of a loop-based function and compares alternatives.",
                       "Classify 12 code snippets by growth and order them by cost at large n.",
                       3, ["Counting operations, not seconds", "The big families of growth", "Reading Big-O statements", "Why quadratic kills at customer scale"]),
                ]),
                mod(2, "Core Structures and When to Use Them", [
                    ch(1, "Stacks and Queues: Order as a Design Decision",
                       "Teaches the two access disciplines - last-in-first-out and first-in-first-out - with undo and ticket-queue examples.",
                       "Learner implements both structures and matches scenarios to the correct one.",
                       "Implement stack and queue on a list and solve two scenario-matching exercises.",
                       3, ["LIFO and its undo superpower", "FIFO and fair processing", "Implementing on plain lists", "Scenarios that choose for you"]),
                    ch(2, "Hash Tables Under the Hood: Why Dicts Are Fast",
                       "Explains hashing, buckets and collisions enough to explain why dictionary lookup is near-instant and when it degrades.",
                       "Learner can explain a hash table's mechanics and predict a bad-key scenario.",
                       "Build a mini hash table with a hash function and demonstrate a collision.",
                       3, ["Hashing a key to an address", "Collisions and their remedies", "Why lookup is 'constant'", "When hashing fails"]),
                    ch(3, "Trees and Graphs: Modeling Relationships and Networks",
                       "Introduces trees and graphs as the shapes of hierarchy and connection, from file systems to customer graphs.",
                       "Learner can represent a hierarchy and a network in Python and traverse each.",
                       "Represent an org chart and a follow network, then implement traversal of both.",
                       3, ["Trees as hierarchies", "Graphs as connections", "Representations in Python", "Walking: depth-first and breadth-first"]),
                    ch(4, "Choosing Structures by Access Pattern",
                       "Consolidates a decision procedure: name the operations, count their frequency, pick the structure that makes the frequent case cheap.",
                       "Learner justifies structure choices by access pattern in a table.",
                       "Fill a structure-decision table for six scenarios and defend two rows.",
                       2.5, ["Name the operations first", "Frequency decides the structure", "The decision table", "Real designs trade off"]),
                ]),
                mod(3, "Searching, Sorting and Recursion", [
                    ch(1, "Linear and Binary Search",
                       "Contrasts the two searches, the sorted-data requirement and the speed gap intuition from Module 1.",
                       "Learner implements both and states when binary search is illegal.",
                       "Implement both searches and benchmark them on sorted data of three sizes.",
                       2.5, ["Searching in a line", "Dividing the space in half", "The sorted requirement", "When binary search bites"]),
                    ch(2, "Sorting Ideas and When Sorting Matters",
                       "Surveys sorting approaches at idea level and the pre-sort pattern that simplifies many problems.",
                       "Learner can decide whether to sort first and choose a key.",
                       "Solve three problems where pre-sorting is the trick, and one where it is a trap.",
                       2.5, ["Sorting as problem simplification", "Keys and stability", "The costs of sorting first", "The trap of needless sorting"]),
                    ch(3, "Recursion Without Fear",
                       "Teaches recursion as self-referential problem solving with the base-case discipline, using file trees as the natural example.",
                       "Learner can trace a recursive call stack and write a base case correctly.",
                       "Implement recursive directory listing and a nested-data summarizer with tests.",
                       3, ["A function that calls itself", "Base cases and the leap of faith", "Tracing with the stack", "Recursion on nested data"]),
                ]),
                mod(4, "Interview-Style Problem Practice", [
                    ch(1, "A Repeatable Method for Unfamiliar Problems",
                       "Assembles the school into a timed method: clarify, examples, plan, code, test, and communicate throughout.",
                       "Learner applies the method under a 25-minute constraint.",
                       "Solve one unseen problem using the method and record a process log.",
                       3, ["Clarify before code", "Working the example", "Narrating while coding", "Testing your own work on purpose"]),
                    ch(2, "Ten Classic Problems and Their Lessons",
                       "Works ten standard problems, each chosen to teach one transferable pattern.",
                       "Learner solves the ten and writes the pattern each one teaches.",
                       "Complete the ten-problem set with pattern notes for each solution.",
                       4, ["Frequency maps and counting", "Two pointers and windows", "Accumulators and best-so-far", "Recursion on nested shapes"]),
                ]),
            ],
        ),
    ],
)
