# FDE Master Curriculum v1.0 - Schools C and D (source-of-truth + audit corrections)
# Corrections applied: 9.9 (C1-M04 Big-O lessons), U-02 (C2-C08 rename), 9.3 (C2-M05 re-scope,
# Option B verbatim), C-20 (C2 troubleshooting lesson + local-only programme note),
# 9.2 (D1 rewrite verbatim), 9.8 (D3-M01 team methods), C-15 boundaries (D-03, D-04, D-05, D-07).

SCHOOLS = [
{
 "letter": "C",
 "title": "Programming Foundations and Python Engineering",
 "stage": "Beginner",
 "objective": "Develop strong programming fundamentals before introducing complex frameworks and AI technologies.",
 "project": {
   "name": "School C practical projects",
   "brief": "Student record manager, expense tracker, file processing application, customer management application, and automated report generator (all local-only by design).",
   "rubric": ["Functionality (requirements met)", "Code quality (readable, structured, tested where taught)", "Correct use of language features", "Documentation and README", "Completion of the stated scope"],
 },
 "courses": [
   ("C1", "Programming Fundamentals", "A2, B1", [
     ("Programming Concepts", [
       ("Introduction to Programming", ["What Is Programming?", "Source Code", "Compilers and Interpreters"]),
       ("Program Structure", ["Syntax and Semantics", "Program Execution", "Errors"]),
     ]),
     ("Programming Logic", [
       ("Variables and Data Types", ["Variables", "Constants", "Integers", "Floats", "Strings", "Boolean Values"]),
       ("Control Flow", ["Operators", "Conditional Statements", "Loops"]),
     ]),
     ("Reusable Programming", [
       ("Functions", ["Functions", "Parameters", "Arguments", "Return Values"]),
       ("Data Collections", ["Lists", "Tuples", "Dictionaries", "Sets"]),
     ]),
     ("Problem Solving", [
       ("Algorithms", ["Searching: Linear and Binary Search", "Sorting: Why Order Matters", "How Fast Is an Algorithm? Big-O Intuition Without Proofs", "Choosing the Right Approach for a Problem"]),
       ("Error Handling", ["Debugging", "Exceptions", "Input Validation", "Writing Modular Code"]),
     ], "Correction 9.9 applied: efficiency reasoning (Big-O intuition) added because R3-M04 interview preparation presupposes it."),
   ]),
   ("C2", "Python Programming from Beginner to Intermediate", "C1", [
     ("Python Foundations", [
       ("Python Environment", ["Installing Python", "Setting Up VS Code", "The Python Interpreter and REPL", "Troubleshooting Python Installation Problems"]),
       ("Python Syntax", ["Variables", "Data Types", "Operators", "Input and Output"]),
     ], "Correction C-20 applied: installation troubleshooting lesson added; reference lab environment is stated in the programme overview."),
     ("Python Programming", [
       ("Control Structures", ["Conditions", "Loops"]),
       ("Functions and Modules", ["Functions", "Scope", "Lambda Functions", "Importing Modules", "Packages"]),
     ]),
     ("Python Data Structures", [
       ("Collections", ["Lists", "Tuples", "Sets", "Dictionaries"]),
       ("Strings and Files", ["String Operations", "File Handling", "JSON and CSV"]),
     ]),
     ("Practical Python", [
       ("Object-Oriented Programming", ["Classes", "Objects", "Inheritance", "Encapsulation"]),
       ("Iterators, Generators, Decorators and Exception Handling", ["Iterators", "Generators", "Decorators", "Exception Handling"]),
     ], "Correction U-02 applied: the vague chapter title Advanced Foundations is replaced by the topics it actually contains."),
     ("Python Project Fundamentals", [
       ("Organizing a Python Project", ["Project Structure and Modules", "Virtual Environments: venv and pip", "Declaring Dependencies: requirements.txt"]),
       ("Finding and Fixing Problems", ["Reading Error Messages and Tracebacks", "Debugging Techniques", "Logging Basics", "Running Your First Unit Test"]),
     ], "Programme note (correction 9.3): all School C projects are local-only by design. Version control is introduced in D2-M01; systematic testing in D3-M03; professional QA in School N1. Boundary (D-03): C2 = run and write a first test only."),
   ]),
 ],
},
{
 "letter": "D",
 "title": "Developer Tools, Linux and Software Engineering",
 "stage": "Beginner",
 "objective": "Teach learners to work in professional development environments and collaborate on software projects.",
 "project": {
   "name": "School project",
   "brief": "Build a Python application, manage its source code on GitHub, write tests, document it, and collaborate using branches and pull requests.",
   "rubric": ["Functionality of the application", "Repository hygiene (branches, commits, PRs)", "Test coverage of core behaviour", "Documentation quality", "Collaboration evidence (reviewed pull requests)"],
 },
 "courses": [
   ("D1", "Linux and Command-Line Engineering", "B1", [
     ("Command-Line Foundations", [
       ("Introduction to the Terminal", ["What Are the Shell and the Terminal?", "Running Your First Commands: pwd and ls", "Getting Help: man, --help and apropos"]),
       ("Navigating and Managing the File System", ["Understanding Paths: Absolute, Relative, cd and pwd", "Creating and Removing: mkdir, touch, rm and rmdir", "Copying and Moving: cp and mv"]),
     ]),
     ("File and Process Management", [
       ("Working with File Contents", ["Viewing Files: cat, less, head and tail", "Searching Inside Files: grep", "Finding Files: find", "Combining Commands: Pipes and Redirection"]),
       ("Managing Running Programs", ["Listing Processes: ps and top", "Controlling Processes: kill and Signals"]),
     ]),
     ("Linux Administration", [
       ("Permissions and Users", ["Reading and Setting Permissions: chmod", "Changing Ownership: chown and chgrp", "Running Commands as Another User: sudo", "Users and Groups"]),
       ("Environment Configuration and Remote Access", ["Environment Variables and the PATH", "Connecting to Remote Servers: ssh and scp", "Transferring Files: scp, rsync and sftp"]),
     ], "Correction 9.2 applied: SSH, scp and rsync lessons added here because M1-M02 (cloud virtual machines) and M3-M02 (hosting applications) silently assumed them."),
     ("Practical Linux and Shell Automation", [
       ("Shell Scripting", ["Bash Basics: Variables, Arguments and Exit Codes", "Writing Your First Automation Script"]),
       ("Troubleshooting a Linux System", ["Reading System Logs", "Investigating Disk Usage", "Diagnosing Problematic Processes"]),
     ], "Correction 9.2 applied: scripting consolidated in this module (D-04); Shell Scripts removed from D1-M03."),
   ]),
   ("D2", "Git, GitHub and Collaborative Development", "D1", [
     ("Version Control Foundations", [
       ("Version Control Concepts", ["Why Version Control Matters", "What Is a Repository?"]),
       ("Git Fundamentals", ["git init, git add and git commit", "git status and the Staging Area", "Viewing History with git log"]),
     ]),
     ("Working with GitHub", [
       ("Remote Repositories", ["GitHub Repositories", "git push and git pull"]),
       ("Branching and Merging", ["Branches", "Merge Conflicts", "Pull Requests"]),
     ]),
     ("Professional Collaboration", [
       ("Team Workflows", ["Code Reviews", "Issues and Project Boards"]),
       ("Repository Management", ["README Files", ".gitignore", "Commit Messages", "Release Tags"]),
     ]),
   ]),
   ("D3", "Software Engineering Fundamentals", "C2, D2", [
     ("The Software Development Lifecycle and How Teams Work", [
       ("Lifecycle Phases", ["Requirements", "Planning and Design", "Development", "Testing", "Release"]),
       ("Team Working Methods", ["Agile Values and Scrum Ceremonies", "Kanban Basics", "How FDE Engagements Map to Sprints and Tickets"]),
     ], "Correction 9.8 applied: team working methods added because the School D project requires collaboration the original never taught. Boundaries (D-05): customer engagement lifecycle in A1-M03; production incident lifecycle in N3-M04."),
     ("Software Quality", [
       ("Code Readability and Modularity", ["Writing Readable Code", "Designing Modular Components"]),
       ("Maintainability and Refactoring", ["Maintainability Practices", "Refactoring Techniques", "Code Reviews in Practice"]),
     ]),
     ("Testing Foundations", [
       ("Unit and Integration Testing", ["Unit Testing in Practice", "Integration Testing", "Test Cases and Assertions"]),
       ("End-to-End Testing and Debugging", ["End-to-End Testing", "Systematic Debugging"]),
     ], "Boundary (D-03): C2 = run and write a first test; D3 = systematic unit and integration testing as a habit; N1 = professional QA including end-to-end, performance and AI-specific testing."),
     ("Engineering Practices", [
       ("Documentation and Configuration", ["Writing Documentation", "Managing Configuration"]),
       ("Dependencies and Error Handling", ["Dependency Management", "Error Handling as an Engineering Practice"]),
     ], "Boundary (D-07): error handling spiral - language mechanics in C1-M04 and C2-M04; engineering practice here; web error responses in F4-M03; API client resilience in G1-M05; production failure handling in N4-M02."),
   ]),
 ],
},
]
