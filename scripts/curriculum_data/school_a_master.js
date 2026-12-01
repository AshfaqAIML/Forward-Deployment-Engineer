// School A Master Curriculum — design data (Round 13, architecture phase).
// READ-ONLY design artefact: nothing here is written into the registry yet.
// Statuses: "live" = lesson exists and is published; "planned" = approved
// syllabus lesson, not yet authored; "new" = proposed by this master
// curriculum. Existing lesson titles are preserved VERBATIM from the registry
// (scripts/web/data1-9.js) so implementation can diff cleanly.

const COURSES_1_5 = [
  {
    id: "lit1", catalogNo: 1,
    title: "Computer Literacy and Digital Fundamentals",
    registryTitle: "Computer Literacy & Digital Confidence",
    subtitle: "Feeling at home on a computer before anything else",
    stage: 1, track: "core", status: "planned",
    hours: 40, lessonCount: 21, existingLessons: 11, newLessons: 10,
    prereqs: [], prereqNote: "None. The school's true entry point alongside Foundation Mathematics.",
    purpose: "This course turns a person who has never really used a computer into someone who can work confidently: finding files, judging websites, writing a small table with a formula, staying safe, and typing a first command into the black window. Every later school assumes this comfort; this course builds it slowly, with no jargon left unexplained.",
    targetLearner: "A learner with high-school education or less, little or no computer science knowledge, who may have used a phone far more than a computer and feels uneasy when a screen shows something unexpected.",
    objectives: [
      "Explain in plain words what a computer does and how hardware and software differ.",
      "Use the operating system to find, organise, name and recover files without fear.",
      "Install and remove applications safely, and adjust the settings that matter.",
      "Describe how the internet works, use a browser well, and judge what a website tells them.",
      "Write clear email and use cloud storage and online collaboration tools for shared work.",
      "Protect accounts with strong passwords, two-step login and backups, and keep private data private.",
      "Open a command-line window, type simple commands, and not be afraid of it.",
    ],
    outcomes: [
      "The learner can set up and maintain an organised folder tree for a small project.",
      "The learner can recover a lost file from a backup and explain the 3-2-1 rule.",
      "The learner can send a well-structured email with an attachment and share a document in the cloud.",
      "The learner can spot common online scams and unsafe requests and describe what to do instead.",
      "The learner can run five basic command-line commands (list, change folder, make folder, copy, get help) and describe what each did.",
    ],
    activities: [
      "Build a personal folder tree for the whole FDE Academy journey and keep it for the rest of the programme.",
      "Clean-install and then remove one small application, writing down every step in a troubleshooting journal.",
      "Compare the same news story on two websites and list reasons one source is more trustworthy.",
      "Set up a password manager and two-step login for one real account, with a printed recovery plan.",
      "Complete a 'terminal treasure hunt': navigate a prepared folder maze using only the command line.",
    ],
    exercises: "Every lesson carries one practical exercise with hint and full solution, in the established house style. Exercises are hands-on and use the learner's own computer (organise this; install that; send this email to yourself).",
    assessments: "A 10-question knowledge check at the end of each lesson (every question explains its answer), plus a topic test (pass mark 75%) covering files, safety, internet and the command line.",
    projects: "Feeds Level-1 project 1.1 (The Market-Stall Budget), which assumes spreadsheet basics and file discipline from this course.",
    requiredKnowledge: [
      "Nothing. This course and Start Here assume no prior knowledge at all.",
    ],
    connections: [
      "School B (Programming): the command-line introduction is the direct on-ramp to the first programming course.",
      "School D (Networks and Cloud): the internet and cloud-storage lessons are the first gentle meeting with later material.",
      "Every school: file discipline and safe habits are assumed everywhere.",
    ],
    modules: [
      { title: "The machine in front of you", status: "existing (expanded)", chapters: [
        { title: "1. What a computer is", lessons: [
          { title: "What a computer really does", status: "new", minutes: 30 },
          { title: "Hardware and software: the two halves", status: "new", minutes: 30 },
          { title: "The operating system: your computer's manager", status: "new", minutes: 30 },
        ]},
        { title: "2. Files, folders and drives", lessons: [
          { title: "What a file really is", status: "planned", minutes: 30 },
          { title: "Folder trees that stay findable", status: "planned", minutes: 30 },
          { title: "Naming things so future-you understands", status: "planned", minutes: 30 },
        ]},
        { title: "3. Memory, storage and settings", lessons: [
          { title: "Memory vs storage in plain words", status: "planned", minutes: 30 },
          { title: "The settings you actually need", status: "planned", minutes: 30 },
          { title: "Installing and removing software safely", status: "planned", minutes: 30 },
        ]},
      ]},
      { title: "Going online", status: "new", chapters: [
        { title: "4. The internet in plain words", lessons: [
          { title: "How the internet works: a letter that finds its way", status: "new", minutes: 30 },
          { title: "Browsers and websites: finding and judging", status: "new", minutes: 30 },
          { title: "Email and digital communication that gets read", status: "new", minutes: 30 },
        ]},
        { title: "5. Your files, everywhere", lessons: [
          { title: "Cloud storage: the same file on every machine", status: "new", minutes: 30 },
          { title: "Working together online: documents and comments", status: "new", minutes: 30 },
        ]},
      ]},
      { title: "Working confidently", status: "existing", chapters: [
        { title: "6. Spreadsheets and documents", lessons: [
          { title: "A first table with a formula", status: "planned", minutes: 30 },
          { title: "Formats: CSV, PDF, DOCX and what they are for", status: "planned", minutes: 30 },
        ]},
      ]},
      { title: "Staying safe and in control", status: "existing (expanded)", chapters: [
        { title: "7. Security and privacy", lessons: [
          { title: "Computer security and privacy: the calm checklist", status: "new", minutes: 30 },
          { title: "Passwords, managers and two-step login", status: "planned", minutes: 30 },
          { title: "Backups: the 3-2-1 habit", status: "planned", minutes: 30 },
        ]},
        { title: "8. First steps in the terminal", lessons: [
          { title: "Meeting the command line, gently", status: "new", minutes: 30 },
          { title: "A troubleshooting journal of your own", status: "planned", minutes: 30 },
        ]},
      ]},
    ],
  },
  {
    id: "fm", catalogNo: 2,
    title: "Foundation Mathematics",
    registryTitle: "Foundation Mathematics",
    subtitle: "Everyday numbers, rebuilt from the ground up",
    stage: 2, track: "core", status: "live (requires expansion)",
    hours: 30, lessonCount: 13, existingLessons: 6, newLessons: 7,
    prereqs: ["start"], prereqNote: "Existing edge start → fm, preserved.",
    purpose: "This course rebuilds school mathematics for someone who may have forgotten it: numbers, the four operations, fractions, decimals, percentages, ratios, negatives, powers, rounding, and units — always through shops, wages, recipes and budgets rather than abstract drills. It closes the silent prerequisite gaps the Round-12 audit found (order of operations, negative numbers, rounding, unit conversion), which six later lessons quietly assume.",
    targetLearner: "A learner who can count and read but is unsure of fractions, percentages or anything with a minus sign; someone who wants mathematics explained through real life, not symbols first.",
    objectives: [
      "Read, compare and round whole numbers and decimals, and explain place value.",
      "Carry out the four operations confidently, in the right order (BIDMAS).",
      "Work with positive and negative numbers using money and temperature models.",
      "Use fractions, decimals and percentages as three views of the same amount.",
      "Solve ratio and proportion problems such as recipes, maps and best buys.",
      "Use powers and square roots in everyday settings like area and file sizes.",
      "Convert measurements and currency using multiplication and division.",
      "Turn word problems into calculations with the understand-plan-solve-check habit.",
    ],
    outcomes: [
      "The learner can compare two supermarket offers and prove which is cheaper per unit.",
      "The learner can compute a wage with overtime, a discount with tax, and a currency conversion without help.",
      "The learner can explain why −3 − (−5) = 2 using a story, not a rule memorised blindly.",
      "The learner can estimate an answer first and use the estimate to catch calculator mistakes.",
    ],
    activities: [
      "Keep a one-week money diary and answer ten questions about it with percentages and ratios.",
      "Convert a recipe for two people into a recipe for seven, then for one.",
      "Measure one room in the house and compute area, then repeat in a different unit system.",
      "Estimate-then-calculate challenge: shopping bills checked against the estimate first.",
    ],
    exercises: "One practical exercise with hint and full solution per lesson (house style, already true for the six live lessons). The maths practice labs (fractions, percentages) already in the platform drill this course.",
    assessments: "Existing topic test tt-fm (pass 75%) extended with order-of-operations, negatives, powers and conversion questions; lesson knowledge checks already exist for live lessons.",
    projects: "Level-1 project 1.1 (The Market-Stall Budget) is this course's capstone: margins, percentages and break-even in one real artefact.",
    requiredKnowledge: [
      "From lit1 (recommended, not required): a first table with a formula — used in the money diary activity.",
      "No mathematics knowledge is assumed beyond counting and reading.",
    ],
    connections: [
      "School B (Programming): every operator, precedence rule and number type in code comes from here.",
      "School G (Business & Finance Fluency, bus1): bus1 already requires fm; percentages and ratios return there at business scale.",
      "School E (Data Engineering): unit discipline and estimation guard every pipeline calculation.",
    ],
    modules: [
      { title: "Numbers and their place", status: "existing (expanded; was 'Numbers and operations')", chapters: [
        { title: "1. Numbers and operations", lessons: [
          { code: "fm-1", title: "The four operations, in real shops", status: "live", minutes: 25 },
          { title: "Number systems and place value: how we write numbers", status: "new", minutes: 30 },
          { title: "Order of operations: the maths traffic law", status: "new", minutes: 30 },
          { title: "Positive and negative numbers: below zero and in debt", status: "new", minutes: 30 },
          { code: "fm-2", title: "Fractions you can see", status: "live", minutes: 25 },
          { code: "fm-3", title: "Decimals and money", status: "live", minutes: 25 },
          { title: "Powers and roots: shortcuts for big and small", status: "new", minutes: 30 },
          { title: "Rounding and estimation: close enough, on purpose", status: "new", minutes: 30 },
          { title: "Measurements and unit conversions: metres, litres, currencies", status: "new", minutes: 30 },
        ]},
      ]},
      { title: "Ratios, percentages and money", status: "existing (expanded)", chapters: [
        { title: "2. Ratios and proportions", lessons: [
          { code: "fm-4", title: "Ratios and best buys", status: "live", minutes: 25 },
          { code: "fm-5", title: "Percentages that mean something", status: "live", minutes: 30 },
        ]},
        { title: "3. Word problems and first models", lessons: [
          { title: "Word problems that tell a story", status: "new", minutes: 30 },
          { code: "fm-6", title: "Break-even: the first business model", status: "live", minutes: 30 },
        ]},
      ]},
    ],
  },
  {
    id: "algebra", catalogNo: 3,
    title: "Algebra: From Expressions to Quadratics",
    registryTitle: "Algebra Essentials",
    subtitle: "Letters, equations and curves, one honest step at a time",
    stage: 3, track: "core", status: "live (requires expansion)",
    hours: 20, lessonCount: 10, existingLessons: 4, newLessons: 6,
    prereqs: ["fm"], prereqNote: "Existing edge fm → algebra, preserved.",
    purpose: "This course takes the learner from 'letters that stand for numbers' all the way to quadratic equations and the machine picture of a function. It makes the course title true: today the live lessons stop at straight-line graphs while the companion book already teaches quadratics, simultaneous equations and inequalities; the expansion brings those chapters into lessons so the course delivers what its name promises.",
    targetLearner: "A learner comfortable with Foundation Mathematics who has never done algebra, or did it long ago and lost it. Every symbol is introduced as a shorthand for something already understood.",
    objectives: [
      "Use variables, constants and coefficients to turn sentences into expressions.",
      "Simplify, expand and factorise expressions, and explain each move in words.",
      "Solve linear equations and inequalities and check the solution in the original problem.",
      "Solve two linear equations together (simultaneous equations) by elimination and by graphs.",
      "Use powers and polynomials, and multiply out expressions such as (x + 3)(x − 2).",
      "Solve quadratic equations by factorising and by the formula, and read their graphs.",
      "Read a function as a machine: input, rule, output, and its picture as a graph.",
    ],
    outcomes: [
      "The learner can translate a customer's pricing story ('50 plus 20 per hour') into an expression and use it.",
      "The learner can solve and, crucially, verify a linear equation and an inequality, showing the check.",
      "The learner can find where two straight lines cross twice over: once algebraically, once graphically.",
      "The learner can factorise x² + 5x + 6, solve the equation, and sketch the curve's shape.",
    ],
    activities: [
      "Phone-plan detective: model three tariffs as linear functions and find the switchover points.",
      "Projectile on paper: throw a ball story into a quadratic, then read the highest point off the graph.",
      "Error hunt: mark three fake student solutions (linear, simultaneous, quadratic) and fix them.",
      "Spreadsheet functions: build an input-rule-output table for a formula, then graph it.",
    ],
    exercises: "One exercise with hint and full solution per lesson (house style, already true for live lessons). The companion book's practice ladders (very easy → challenging) supply additional drill per chapter.",
    assessments: "Existing topic test tt-al (pass 75%) extended with inequalities, simultaneous equations and quadratics; lesson knowledge checks continue per lesson.",
    projects: "Level-1 project 1.2 (The Delivery-Route Logic Pack) uses expressions and equations to compute routes and costs; the break-even model from fm returns here as two simultaneous equations.",
    requiredKnowledge: [
      "From fm: the four operations and order of operations (new fm lesson), negative numbers (new fm lesson), decimals and percentages.",
      "From lit1: the spreadsheet activity 'a first table with a formula' for the function-machine activity.",
    ],
    connections: [
      "School B (Programming): variables, expressions and condition logic are algebra in code; assignment is 'solve for the box'.",
      "School F (AI): every model is y = mx + c grown large; the function picture returns as the neuron.",
      "School A's own linalg1: matrices act on the vectors this course first makes familiar.",
    ],
    modules: [
      { title: "Expressions and patterns", status: "existing", chapters: [
        { title: "4. Expressions", lessons: [
          { code: "al-1", title: "Letters that stand for numbers", status: "live", minutes: 25 },
          { code: "al-2", title: "Expanding and factorising", status: "live", minutes: 25 },
        ]},
      ]},
      { title: "Equations and graphs", status: "existing (expanded)", chapters: [
        { title: "5. Equations", lessons: [
          { code: "al-3", title: "Solving linear equations", status: "live", minutes: 30 },
          { title: "Inequalities: when the answer is a range", status: "new", minutes: 30 },
          { title: "Simultaneous equations: two clues, two unknowns", status: "new", minutes: 30 },
        ]},
        { title: "6. Powers, polynomials and quadratics", lessons: [
          { title: "Powers and polynomials", status: "new", minutes: 30 },
          { title: "Quadratic expressions and how to factorise them", status: "new", minutes: 30 },
          { title: "Quadratic equations: the formula and the curve", status: "new", minutes: 30 },
        ]},
        { title: "7. Functions", lessons: [
          { code: "al-4", title: "Straight-line graphs and what they mean", status: "live", minutes: 30 },
          { title: "Functions and graphs: the machine picture", status: "new", minutes: 30 },
        ]},
      ]},
    ],
  },
  {
    id: "logic", catalogNo: 4,
    title: "Logic, Sets and Proof",
    registryTitle: "Logic & Proof",
    subtitle: "Saying exactly what you mean, and knowing why you are right",
    stage: 4, track: "core", status: "live (requires expansion)",
    hours: 18, lessonCount: 9, existingLessons: 4, newLessons: 5,
    prereqs: ["algebra"], prereqNote: "Existing edge algebra → logic, preserved.",
    purpose: "This course teaches the learner to speak and think with total precision: statements that are true or false, AND/OR/NOT, truth tables, if-then and its traps, sets with union, intersection and complements, and the three workhorse proof shapes (direct, cases, contradiction). It gives sets the full treatment the audit found compressed into one lesson, and adds the missing proof by contradiction.",
    targetLearner: "A learner who can follow an argument but has never written one down in precise steps; who meets words like 'all', 'some' and 'if' daily without checking what they really promise.",
    objectives: [
      "Recognise statements and propositions and say whether each is true, false or not a statement at all.",
      "Build and read truth tables for AND, OR, NOT and conditionals.",
      "Explain implication, the converse trap, and equivalence in everyday language.",
      "Use Boolean logic to describe business rules and search filters.",
      "Describe sets, subsets, unions, intersections and complements with Venn diagrams.",
      "Describe relations and functions between sets, connecting back to the algebra function machine.",
      "Follow and write direct proofs, proofs by cases and proofs by contradiction.",
    ],
    outcomes: [
      "The learner can translate a customer's ('if the order is over 100 and the account is old, then a discount applies') rule into symbols and a truth table.",
      "The learner can prove simple statements directly and by cases, and can run a contradiction argument on a claim like 'the sum of a rational and an irrational is irrational'.",
      "The learner can read a Venn diagram and compute union and intersection counts from real survey data.",
    ],
    activities: [
      "Write the ten business rules of one shop as if-then statements, then find the two that are converses of each other.",
      "Build a truth-table checker in a spreadsheet for AND, OR and NOT.",
      "Survey the class or family on three overlapping questions and present the result as a Venn diagram.",
      "Proof courtroom: one claim, three teams — one argues directly, one by cases, one by contradiction.",
    ],
    exercises: "One exercise with hint and full solution per lesson (house style). The combined companion book's chapter quizzes (multiple choice + short answer) supply extra drill.",
    assessments: "Existing topic test tt-lo (pass 75%) extended with truth tables, set operations and contradiction; lesson knowledge checks continue.",
    projects: "Level-1 project 1.2 (The Delivery-Route Logic Pack) is again the natural capstone: its conditions and rules are this course in action.",
    requiredKnowledge: [
      "From algebra: comfort with symbols standing for values, and the function picture.",
      "From fm: precise arithmetic for truth-table counting and set cardinalities.",
    ],
    connections: [
      "School B (Programming): Boolean expressions, if-statements and loop conditions are this course compiled.",
      "School B (Databases, School C): SQL WHERE clauses are set operations; joins are intersections.",
      "School A's own graphs and stat1: reachability arguments and sampling claims both lean on quantifiers.",
    ],
    modules: [
      { title: "Statements and truth", status: "existing (expanded)", chapters: [
        { title: "8. Statements", lessons: [
          { code: "lo-1", title: "Statements, and, or, not", status: "live", minutes: 25 },
          { title: "Truth tables: every case, on one card", status: "new", minutes: 30 },
          { code: "lo-2", title: "If-then and the converse trap", status: "live", minutes: 25 },
          { title: "Implication, equivalence and Boolean logic", status: "new", minutes: 30 },
        ]},
      ]},
      { title: "Sets", status: "new module (absorbs existing lesson)", chapters: [
        { title: "9. Sets and their elements", lessons: [
          { code: "lo-4", title: "Sets, all and some", status: "live", minutes: 30 },
          { title: "Subsets, union, intersection and complements", status: "new", minutes: 30 },
          { title: "Relations and functions between sets", status: "new", minutes: 30 },
        ]},
      ]},
      { title: "Proof techniques", status: "existing (expanded)", chapters: [
        { title: "10. Reasoning", lessons: [
          { code: "lo-3", title: "Direct proof and proof by cases", status: "live", minutes: 30 },
          { title: "Proof by contradiction: assuming the opposite", status: "new", minutes: 30 },
        ]},
      ]},
    ],
  },
  {
    id: "ps", catalogNo: 5,
    title: "Mathematical Problem Solving",
    registryTitle: "Problem Solving",
    subtitle: "A method for problems nobody has handed you before",
    stage: 5, track: "core", status: "live (requires expansion)",
    hours: 20, lessonCount: 11, existingLessons: 4, newLessons: 7,
    prereqs: ["graphs"], prereqNote: "Existing edge graphs → ps, preserved.",
    purpose: "This course is the school's capstone habit course: the four-step method (understand, plan, solve, check), sorting known from unknown, decomposition, patterns, diagrams and tables, estimation, working backwards, constraints, and checking solutions — then a first honest mathematical model. It is deliberately taught late, when the learner has enough mathematics to feed the method.",
    targetLearner: "A learner who knows the mechanics of arithmetic and algebra but freezes when a problem is stated in words, or is underspecified, or has no obvious formula.",
    objectives: [
      "Restate an unfamiliar problem in their own words and list what is known and what is wanted.",
      "Break large problems into smaller solvable pieces and solve the pieces in a sensible order.",
      "Find and exploit patterns, including working backwards from a desired answer.",
      "Choose and draw the right diagram or table for a problem, and read it back for insight.",
      "Estimate before calculating, and use constraints to rule out impossible answers.",
      "Check a solution four ways (reverse, units, extremes, sanity) and know when it is good enough.",
      "Build a first mathematical model of a real situation and state its assumptions.",
    ],
    outcomes: [
      "Given a messy one-paragraph customer request, the learner produces: a knowns/unknowns table, a plan, a solution and a stated check.",
      "The learner can size an unknown quantity with a Fermi estimate and defend the estimate's error range.",
      "The learner can name the constraints in a scheduling puzzle and explain which candidate answers violate them.",
    ],
    activities: [
      "The coffee-shop ordering process (group task borrowed from ct1's plan, run here with full method discipline).",
      "Fermi sprint: estimate three unknowns about your city, then compare answers and error ranges.",
      "Working-backwards puzzle set: mazes, magic squares and undo-the-recipe problems.",
      "Model one real decision (phone plan, commute route) as a small model with stated assumptions, then defend it.",
    ],
    exercises: "One exercise with hint and full solution per lesson (house style). The practical workbook's eight-section ladder (warm-up to independent assignment) drills the method.",
    assessments: "Lesson knowledge checks per lesson; the existing mock exam already samples this course's method questions. A topic test tt-ps is proposed with this expansion (the course currently has none).",
    projects: "Level-1 projects 1.1 and 1.2 both require the method; the handbook's 'Solution Guidance' sections are written in exactly this four-step shape.",
    requiredKnowledge: [
      "From graphs: modelling a situation as a structure (nodes and edges) — the same instinct, now generalised.",
      "From fm and algebra: enough mechanics to execute the plans this course teaches.",
      "From logic: checking an argument's validity is itself a solution check.",
    ],
    connections: [
      "School B (Programming): writing a program is understand-plan-solve-check with a compiler as the checker.",
      "School G (FDE practice): discovery, scoping and decomposition of customer problems are this method at professional scale.",
      "School F (AI): evaluation and honest summaries are 'checking solutions' applied to models.",
    ],
    modules: [
      { title: "Problem-solving method", status: "existing (expanded)", chapters: [
        { title: "11. The method", lessons: [
          { code: "ps-1", title: "Understand, plan, solve, check", status: "live", minutes: 30 },
          { title: "Known and unknown: sorting what you have", status: "new", minutes: 30 },
          { title: "Breaking big problems into small ones", status: "new", minutes: 30 },
          { title: "Finding and using patterns", status: "new", minutes: 30 },
          { title: "Working backwards from the answer", status: "new", minutes: 30 },
          { code: "ps-2", title: "When the problem is underspecified", status: "live", minutes: 30 },
        ]},
      ]},
      { title: "Modelling and estimation", status: "existing (expanded)", chapters: [
        { title: "12. Estimation", lessons: [
          { code: "ps-3", title: "Fermi estimates: sized right, quickly", status: "live", minutes: 30 },
        ]},
        { title: "13. Tools and models", lessons: [
          { code: "ps-4", title: "Tables and charts that answer questions", status: "live", minutes: 30 },
          { title: "Constraints: what the problem forbids", status: "new", minutes: 30 },
          { title: "Checking solutions: four ways to be sure", status: "new", minutes: 30 },
          { title: "Introduction to mathematical modelling", status: "new", minutes: 30 },
        ]},
      ]},
    ],
  },
];

// ── Course 6: Graphs and Networks (existing, expanded) ──
const COURSES_6_10 = [
  {
    id: "graphs", catalogNo: 6,
    title: "Graphs and Networks",
    registryTitle: "Graphs & Networks",
    subtitle: "Mathematical graph theory, not internet networking",
    stage: 5, track: "core", status: "live (requires expansion)",
    hours: 15, lessonCount: 11, existingLessons: 4, newLessons: 7,
    prereqs: ["logic"], prereqNote: "Existing edge logic → graphs, preserved.",
    purpose: "This course teaches graph theory as a way of thinking about connections: vertices and edges, directed and weighted graphs, degree, paths and cycles, connectivity, trees, adjacency matrices and lists, traversal ideas, shortest paths and practical network problems. It fills the audit's gaps (trees and minimum spanning trees, Euler paths, adjacency representations) while keeping the existing four lessons untouched.",
    targetLearner: "A learner who now thinks in sets and logic and wants to see how mathematics describes connections between things — roads, tasks, people, machines.",
    objectives: [
      "Model a real situation as a graph with vertices and edges, and say what each represents.",
      "Distinguish directed, undirected and weighted graphs and choose the right kind for a problem.",
      "Compute degrees, paths, cycles and connected components on small graphs by hand.",
      "Explain trees, spanning trees and minimum spanning trees, and build small ones by hand.",
      "Represent a graph as an adjacency matrix or adjacency list, and convert between the three views.",
      "Describe breadth-first and depth-first traversal on paper, and run Dijkstra-style shortest-path reasoning on small weighted graphs.",
      "Solve practical problems: route planning, task ordering, connector problems and bottleneck analysis.",
    ],
    outcomes: [
      "The learner can turn a delivery district map into a weighted graph and find the cheapest connecting network by hand (minimum spanning tree).",
      "The learner can write the adjacency matrix of a 6-vertex graph and read a neighbour list back into a drawing.",
      "The learner can trace BFS and DFS orders on paper and explain when each is the better first choice.",
    ],
    activities: [
      "Map the room: model the local transport network as a weighted graph and find the fastest routes.",
      "Connector problem: wire six villages at minimum cost by hand, then verify with a spreadsheet check.",
      "Adjacency flip: given a matrix, draw the graph; given a drawing, build the list.",
      "Task ordering: express a recipe's steps as a directed graph and find a legal cooking order.",
    ],
    exercises: "One exercise with hint and full solution per lesson (house style). The companion book's chapter on graphs supplies extra drill questions.",
    assessments: "Existing topic test tt-gr (pass 75%) extended with trees, MST and adjacency questions; lesson knowledge checks continue.",
    projects: "Level-1 project 1.2 (The Delivery-Route Logic Pack) is the capstone: routes, reachability and bottleneck thinking in one artefact.",
    requiredKnowledge: [
      "From logic: sets (vertices form a set) and precise statements about 'all neighbours' — quantifier discipline.",
      "From fm: weighted addition and comparison for path costs.",
      "From algebra: reading matrix rows and columns as tables of numbers (deepened here, then reused in linalg1).",
    ],
    connections: [
      "School B (Computer Science, cs1/algo1): trees, traversal and shortest paths return as real algorithms with code.",
      "School E (Data Engineering): lineage and dependency graphs are directed graphs.",
      "School A's own linalg1: the adjacency matrix is the learner's first matrix — reused on arrival.",
    ],
    modules: [
      { title: "Graphs and paths", status: "existing (expanded)", chapters: [
        { title: "14. Graphs", lessons: [
          { code: "gr-1", title: "Modelling with nodes and edges", status: "live", minutes: 30 },
          { title: "Directed, undirected and weighted graphs", status: "new", minutes: 30 },
          { title: "Degree, paths and cycles", status: "new", minutes: 30 },
        ]},
        { title: "15. Connectivity and trees", lessons: [
          { code: "gr-3", title: "Connected, or not? Reachability without hope", status: "live", minutes: 30 },
          { title: "Trees and spanning trees", status: "new", minutes: 30 },
          { title: "Minimum spanning trees: connecting cheaply", status: "new", minutes: 30 },
          { title: "Euler paths: every edge exactly once", status: "new", minutes: 30 },
        ]},
      ]},
      { title: "Representations and algorithms", status: "existing (expanded; was 'Flows and networks')", chapters: [
        { title: "16. Representations", lessons: [
          { title: "Graph representations: adjacency matrices and lists", status: "new", minutes: 30 },
        ]},
        { title: "17. Traversal and shortest paths", lessons: [
          { code: "gr-2", title: "Shortest paths, step by step", status: "live", minutes: 30 },
          { title: "Introductory traversal: breadth-first and depth-first on paper", status: "new", minutes: 30 },
          { code: "gr-4", title: "Flows and bottlenecks", status: "live", minutes: 30 },
        ]},
      ]},
    ],
  },
  {
    id: "stat1", catalogNo: 7,
    title: "Probability and Statistics",
    registryTitle: "Business Statistics & Estimation",
    subtitle: "Data, chance, and honest conclusions",
    stage: 5, track: "core", status: "planned (syllabus requires redesign to cover the full brief)",
    hours: 35, lessonCount: 18, existingLessons: 5, newLessons: 13,  // 5 of 18 carry over the existing 8-lesson syllabus (4 as-is, 1 split)
    prereqs: ["ps"], prereqNote: "Existing edge ps → stat1, preserved. ml1 (School F) requires stat1 — that gate stays.",
    purpose: "This course teaches the learner to collect, describe and question data, then to reason about chance: data types, population and sample, tables and charts, mean/median/mode, range, variance and standard deviation, basic probability, independent and dependent events, conditional probability, distributions, sampling and bias, correlation versus causation, and a first honest look at inference. The existing 8-lesson Business Statistics syllabus covers roughly half of this; the master curriculum widens it to the full brief.",
    targetLearner: "A learner who can read numbers and percentages but has never formally met data or chance, and who will later be asked to trust, build or challenge a statistical claim in an AI or data product.",
    objectives: [
      "Say what kind of data they have (categorical, numerical, ordinal) and choose honest summaries for it.",
      "Distinguish population and sample, and describe how a sample was gathered and who is missing from it.",
      "Build and read tables, bar charts, histograms and line charts that answer a stated question.",
      "Compute mean, median and mode, and choose between them knowing how skew moves each.",
      "Compute range, variance and standard deviation, and explain spread in one plain sentence.",
      "Compute probabilities for simple events, and for independent and dependent events with and without replacement stories.",
      "Use conditional probability carefully (test results, filters) without falling for the base-rate trap.",
      "Describe the shape of a distribution, the normal idea, and what sampling bias does to it.",
      "Explain why correlation is not causation, and sketch a confounder.",
      "Read a confidence-style summary the way the existing syllabus teaches: as a smoke test, not a verdict.",
    ],
    outcomes: [
      "Given a raw table of 50 rows, the learner produces a one-page honest summary: the right chart, the right average, one spread number, and one caveat about sampling.",
      "The learner can compute P(A and B) and P(A|B) for small story problems and explain the difference in words.",
      "The learner can take a published claim ('users who use feature X stay 30% longer'), name the likely confounder, and write the two questions they would ask before believing it.",
    ],
    activities: [
      "Collect a real 30-row dataset (weather, prices, step counts) and summarise it three ways.",
      "Dice and card laboratories: verify independence and conditional probability by repeated trials, recording results in a table.",
      "Bias hunt: find one published statistic, describe its sample, and argue who is missing.",
      "A/B fairness check: take two mock experiment results and judge which comparison is fair, reusing the existing syllabus's comparison chapter.",
    ],
    exercises: "One exercise with hint and full solution per lesson (house style, applied to new lessons from day one).",
    assessments: "Lesson knowledge checks per lesson; a topic test tt-st (pass 75%) created with the course; the existing mock exam already samples statistics thinking and will be extended to the probability half.",
    projects: "Feeds Level-2 project 2.2 (The Sales Report Automator) and Level-3 project 3.1 (Clean the Market Dataset), where honest summaries are the deliverable.",
    requiredKnowledge: [
      "From ps: the four-step method and Fermi estimation — used every time a claim must be checked.",
      "From fm: percentages, decimals and rounding — the working currency of every statistic here.",
      "From logic: quantifiers ('most users'), the converse trap, and what a claim actually promises.",
    ],
    connections: [
      "School F (AI): ml1 requires this course — evaluation, honest metrics and overfitting claims are statistics.",
      "School E (Data Engineering): dq1's data-quality checks and bi1's dashboards consume these habits.",
      "dlit1 (elective): its chart-reading and lying-with-statistics chapters are the applied twin of this course; cross-links, no duplication (stat1 owns the mathematics, dlit1 owns the reading).",
    ],
    modules: [
      { title: "Understanding data", status: "new module (redesigned from 'Data and variation')", chapters: [
        { title: "18. Data", lessons: [
          { title: "Understanding data: what we have, what it is", status: "new", minutes: 30 },
          { title: "Types of data: categorical, numerical, ordinal", status: "new", minutes: 30 },
          { title: "Population and sample: who are we asking?", status: "new", minutes: 30 },
          { title: "Collecting data: surveys, logs and experiments", status: "new", minutes: 30 },
        ]},
        { title: "19. Summaries", lessons: [
          { title: "Tables and charts that answer the question", status: "new", minutes: 30 },
          { title: "Mean, median and mode: three kinds of middle", status: "new", minutes: 30 },
          { title: "Range and variation", status: "new", minutes: 30 },
          { title: "Variance and standard deviation, gently", status: "new", minutes: 30 },
        ]},
      ]},
      { title: "Chance", status: "new module", chapters: [
        { title: "20. Basic probability", lessons: [
          { title: "Probability: the mathematics of maybe", status: "new", minutes: 30 },
          { title: "Independent and dependent events", status: "new", minutes: 30 },
          { title: "Conditional probability and the base-rate trap", status: "new", minutes: 30 },
        ]},
        { title: "21. Distributions", lessons: [
          { title: "Probability distributions: patterns of chance", status: "new", minutes: 30 },
          { title: "The normal idea, without the formulae first", status: "new (carried over from existing syllabus)", minutes: 30 },
        ]},
      ]},
      { title: "Honest inference", status: "existing module (redesigned from 'Comparing honestly')", chapters: [
        { title: "22. Samples and comparison", lessons: [
          { title: "Sampling and bias in plain words", status: "new (carried over from existing syllabus)", minutes: 30 },
          { title: "Correlation is not causation", status: "new (carried over from existing syllabus)", minutes: 30 },
          { title: "A/B tests: what makes them fair", status: "new (carried over from existing syllabus)", minutes: 30 },
          { title: "Significance as a smoke test, not a verdict", status: "new (carried over from existing syllabus)", minutes: 30 },
          { title: "Introduction to statistical inference: the honest leap", status: "new", minutes: 30 },
        ]},
      ]},
    ],
  },
  {
    id: "linalg1", catalogNo: 8,
    title: "Linear Algebra for AI",
    registryTitle: "(new course — not yet in the registry)",
    subtitle: "Vectors and matrices: the language models speak",
    stage: 5, track: "advanced", status: "not yet created (new)",
    hours: 25, lessonCount: 13, existingLessons: 0, newLessons: 13,
    prereqs: ["algebra"], prereqNote: "Proposed edge algebra → linalg1 (new). Placed at stage 5 alongside stat1; both feed the AI track.",
    purpose: "This course teaches the mathematics AI is built from: scalars, vectors, coordinates, vector addition and scalar multiplication, magnitude, dot products, matrices, dimensions, matrix operations and multiplication, systems of linear equations, linear transformations, their geometric meaning, and a first honest look at embeddings — vectors that carry meaning. It is the audit's deepest gap: nothing exists in the registry today.",
    targetLearner: "A learner who has finished algebra (especially the function machine and simultaneous equations) and wants to understand what the numbers inside an AI model actually are, before writing any ML code.",
    objectives: [
      "Treat a vector as a list of numbers with geometric meaning, and compute with vectors confidently.",
      "Add and subtract vectors, multiply by scalars, and draw what each operation does.",
      "Compute vector magnitude and dot products, and use the dot product to measure agreement.",
      "Read matrix dimensions, add matrices, multiply them by scalars and by each other, and know why order matters.",
      "Solve small systems of linear equations both by elimination and by matrices.",
      "Describe a linear transformation geometrically (rotation, scaling, reflection) and connect it to a matrix.",
      "Explain, at beginner level, what an embedding is: a vector that places meaning in space.",
    ],
    outcomes: [
      "The learner can compute (2u + 3v), |v| and u·v for small vectors and explain each answer in one plain sentence.",
      "The learner can multiply a 2×2 matrix by a vector, draw the result, and name the transformation.",
      "The learner can set up and solve a 3-unknown system from a story problem, then verify the solution.",
      "The learner can explain why 'king − man + woman ≈ queen' is a vector statement, and what that does and does not prove.",
    ],
    activities: [
      "Spreadsheet vectors: implement vector addition, scalar multiplication and dot product with cell formulas.",
      "Transformation playground on graph paper: apply given matrices to a triangle and name each transformation.",
      "Solve a real pricing system (three products, three constraints) by elimination and by matrix method.",
      "Embedding intuition: place ten familiar words on a 2-D 'meaning map' by hand, then critique the exercise's limits.",
    ],
    exercises: "One exercise with hint and full solution per lesson (house style from day one).",
    assessments: "Lesson knowledge checks per lesson; a topic test tt-la (pass 75%) created with the course.",
    projects: "No dedicated project yet; the course feeds Level-6+ AI projects conceptually. A small optional 'meaning map' artefact may be added to the practical workbook later.",
    requiredKnowledge: [
      "From algebra: the function machine, simultaneous equations (the 2-unknown case is reused for 3), and graph reading.",
      "From graphs: the adjacency matrix — the learner's first matrix, met before it is multiplied.",
      "From fm: powers and roots for magnitude computations.",
    ],
    connections: [
      "School F (AI): dl1's neural networks are matrix multiplications; rag1's embeddings are this course's vectors at work; the proposed edge linalg1 → dl1/rag1 (advisory at first) gives School F honest grounding.",
      "School E (Data Engineering): feature vectors and similarity search reuse dot products.",
      "calc1 (optional): gradients generalise the slope this course's transformations preserve.",
    ],
    modules: [
      { title: "Vectors", status: "new module", chapters: [
        { title: "23. Scalars and vectors", lessons: [
          { title: "Scalars and vectors: one number versus a list", status: "new", minutes: 30 },
          { title: "Coordinates: where things are", status: "new", minutes: 30 },
          { title: "Vector addition and subtraction", status: "new", minutes: 30 },
          { title: "Scalar multiplication and magnitude", status: "new", minutes: 30 },
        ]},
        { title: "24. Products and geometry", lessons: [
          { title: "Dot products: how much two vectors agree", status: "new", minutes: 30 },
          { title: "The geometry of vectors: direction and distance", status: "new", minutes: 30 },
        ]},
      ]},
      { title: "Matrices", status: "new module", chapters: [
        { title: "25. Matrices and their operations", lessons: [
          { title: "Matrices: tables with rules", status: "new", minutes: 30 },
          { title: "Matrix dimensions, addition and scalar multiplication", status: "new", minutes: 30 },
          { title: "Matrix multiplication, step by careful step", status: "new", minutes: 30 },
        ]},
        { title: "26. Systems and transformations", lessons: [
          { title: "Systems of linear equations revisited with matrices", status: "new", minutes: 30 },
          { title: "Linear transformations: matrices as machines", status: "new", minutes: 30 },
          { title: "Geometric interpretation: what the matrix did", status: "new", minutes: 30 },
          { title: "Vectors and embeddings in AI: meaning as direction", status: "new", minutes: 30 },
        ]},
      ]},
    ],
  },
  {
    id: "calc1", catalogNo: 9,
    title: "Calculus for AI and Optimisation",
    registryTitle: "(new course — not yet in the registry)",
    subtitle: "Optional and advanced: how learning curves find their valley",
    stage: 5, track: "advanced (optional)", status: "not yet created (new)",
    hours: 20, lessonCount: 10, existingLessons: 0, newLessons: 10,
    prereqs: ["algebra"], prereqNote: "Proposed edge algebra → calc1 (new, optional). Advisory before ml1, never required.",
    purpose: "This optional course explains, for a learner who already has the function machine, how change is measured and minimised: limits by intuition, rates of change, derivatives, the basic rules, slopes and gradients, the chain rule, and the story of gradient descent — how a model 'learns' by walking downhill on an error curve. It is optional by design: the AI track remains fully usable without it.",
    targetLearner: "A learner heading for the mathematical end of AI who wants to understand, not just run, training; comfortable with algebra and curious about why the loss goes down.",
    objectives: [
      "Read a function's graph and describe its behaviour in words.",
      "Explain a limit intuitively as 'what the value approaches', with tables and graphs.",
      "Compute an average rate of change, then describe the derivative as its limit.",
      "Differentiate small polynomials with the power rule and simple sums.",
      "Connect slope, gradient and the derivative notation they will meet in ML code.",
      "Use the chain rule on nested functions, and explain it as 'sensitivity times sensitivity'.",
      "Describe gradient descent: the learning rate, the valley, and what can go wrong.",
    ],
    outcomes: [
      "The learner can compute f'(x) for small polynomials and evaluate it at a point, explaining the number as a slope.",
      "The learner can walk one gradient-descent trace by hand on a parabola with a given learning rate, and say whether the steps shrink or explode.",
      "The learner can explain in one paragraph, without jargon, what a loss function's minimum means for a trained model.",
    ],
    activities: [
      "Slope laboratory: measure average rates of change for a falling-object story, then compare with the derivative.",
      "Hand-run gradient descent: three learning rates on the same parabola, tabulated and graphed.",
      "Chain-rule untangling: differentiate three nested 'machines' built from everyday formulas.",
      "Explain-it-to-a-customer exercise: write five sentences on why the loss curve went down, for a non-technical reader.",
    ],
    exercises: "One exercise with hint and full solution per lesson (house style from day one).",
    assessments: "Lesson knowledge checks per lesson; an optional topic test tt-ca (pass 75%) for learners who want the credential.",
    projects: "None required. The course's artefacts live in the practical workbook's Level-D/E sections.",
    requiredKnowledge: [
      "From algebra (required): the function machine, straight-line graphs and slope — the object calculus generalises.",
      "From stat1 (recommended): the loss-curve and error ideas that gradients minimise.",
    ],
    connections: [
      "School F (AI): dl1's backpropagation is the chain rule at scale; pev1's training curves are read with this course's eyes.",
      "linalg1 (sibling): multivariable gradients generalise this course's single-variable slopes; the courses reinforce each other but are independent.",
      "School G: optimisation vocabulary returns in scoping conversations about model cost and quality trade-offs.",
    ],
    modules: [
      { title: "Change and its measure", status: "new module", chapters: [
        { title: "27. Functions and limits", lessons: [
          { title: "Functions and graphs, revisited with new eyes", status: "new", minutes: 30 },
          { title: "Introduction to limits: what it approaches", status: "new", minutes: 30 },
          { title: "Rates of change: from averages to an instant", status: "new", minutes: 30 },
        ]},
        { title: "28. Derivatives", lessons: [
          { title: "Derivatives: the slope machine", status: "new", minutes: 30 },
          { title: "Basic differentiation rules", status: "new", minutes: 30 },
          { title: "Slopes and gradients: same idea, new notation", status: "new", minutes: 30 },
          { title: "The chain rule: machines inside machines", status: "new", minutes: 30 },
        ]},
      ]},
      { title: "Optimisation", status: "new module", chapters: [
        { title: "29. Finding the valley", lessons: [
          { title: "Introduction to optimisation: the best we can do", status: "new", minutes: 30 },
          { title: "Gradient descent: learning by walking downhill", status: "new", minutes: 30 },
          { title: "Applications in machine learning: the loss curve explained", status: "new", minutes: 30 },
        ]},
      ]},
    ],
  },
  {
    id: "handbook", catalogNo: 10,
    title: "FDE Project Handbook",
    registryTitle: "(companion resource, not a course)",
    subtitle: "Where foundations meet real engineering problems",
    stage: null, track: "companion resource", status: "exists (requires three additions)",
    prereqs: [], prereqNote: "No prerequisites; used from Level 1 onward.",
    purpose: "The handbook is the bridge from School A's mathematics and digital foundations to practical engineering: sixteen step-by-step projects with business background, requirements, code, testing, security and deployment notes, plus evaluation rubrics. It stays a companion resource — not a course, no lessons, no quizzes — and connects each project's 'Technical Concepts Needed' back to the courses that teach them.",
    targetLearner: "Every learner in the academy; the Level-1 chapters are written for beginners in their first months.",
    objectives: [
      "Give every School A course a practical destination: each project lists the foundation mathematics and digital skills it needs.",
      "Keep the seven-level project ladder coherent: business problem → requirements → solution → demonstration.",
      "Provide evaluation rubrics so learners can self-assess before asking for review.",
    ],
    outcomes: [
      "A learner finishing School A can point at the handbook chapter their new skills unlock.",
      "Every Level-1 project's mathematics prerequisites are traceable to specific School A lessons.",
    ],
    activities: ["The sixteen existing projects plus the three missing ones (below) are themselves the activities."],
    exercises: "Not applicable (companion resource).",
    assessments: "The existing evaluation rubrics workbook (0–4 per dimension, pass at 16+) continues unchanged.",
    projects: "Existing sixteen project chapters are preserved. Three Round-11 projects must be added in the implementation phase: PE-1 (the dashboard project), PF-1 (the churn-prediction sprint) and P7-4 (the ten-checkpoint capstone). Each new chapter follows the established twenty-section structure.",
    requiredKnowledge: [
      "Level-1 chapters: fm (percentages, break-even), algebra (expressions, equations), logic (conditions), ps (the method), lit1 (files, spreadsheet basics).",
    ],
    connections: [
      "All schools: the handbook's seven levels mirror the seven schools; Level 1 is School A's destination.",
      "School G: the capstone level is the FDE programme's exit examination in practice form.",
    ],
    modules: [],
    modulesNote: "Structure: Welcome → seven level parts → sixteen project chapters (20 sections each) → evaluation rubrics. The three additions slot into their levels without disturbing existing chapters.",
  },
];

// ── electives, entry point and companion resources (context, unchanged) ──
const EXTRAS = {
  start: {
    id: "start", title: "Start Here: Study Skills & Orientation", stage: 1, status: "live (complete for its scope)",
    role: "The school's front door: three lessons on what an FDE is, how to study here, and a platform tour. Unchanged by this design.",
  },
  dlit1: {
    id: "dlit1", title: "Data Literacy: Reading Business Numbers", stage: 2, status: "planned (unchanged scope)",
    role: "Elective twin of stat1's reading half: charts, trends, averages as a reader. Cross-linked, not merged: stat1 owns the mathematics, dlit1 owns the reading.",
  },
  spr1: {
    id: "spr1", title: "Spreadsheet Engineering", stage: 2, status: "planned (unchanged scope)",
    role: "Elective that turns lit1's first table into engineering-grade sheets: input blocks, lookups, checks. Feeds School E habits early.",
  },
  ct1: {
    id: "ct1", title: "Computational Thinking", stage: 3, status: "planned (unchanged scope)",
    role: "Elective bridge to School B: decomposition, conditions, pseudocode, dry-running. Algebra → ct1 edge exists and stays.",
  },
  books: {
    role: "Six companion books map one-to-one onto the live courses (foundation mathematics, combined algebra/logic/graphs/problem solving, and others); the book layer is preserved as the deep layer of the school.",
  },
  workbook: { role: "The practical workbook (eight-section A–E ladder per chapter) is preserved as the drill layer." },
};

// ── the learning progression (the brief's four rules, made concrete) ──
const PROGRESSION = {
  rules: [
    { rule: "Teach basic computer literacy and mathematics first.",
      how: "Stage 1–2: lit1 and fm (with start) run in parallel from day one. Neither requires the other; both are required before algebra. The Round-12 audit found six later lessons silently assuming arithmetic lit1/fm did not teach — the expanded fm closes those gaps before algebra needs them." },
    { rule: "Introduce programming in School B without forcing learners to complete all advanced mathematics.",
      how: "PROPOSED CHANGE (the one marked registry edit): School B's entry course prog1 currently requires ps (stage 5, the top of the old chain). This design moves the requirement DOWN to algebra (stage 3): computer comfort + foundation mathematics + basic algebra is enough to start programming; graphs, logic depth, ps and stat1 become parallel companions rather than gates. Nothing is deleted: the ps → prog1 edge is replaced by algebra → prog1, and ps stays required for stat1. Learners aiming at the AI track still meet stat1 before ml1, exactly as the next rule demands." },
    { rule: "Teach probability and statistics before advanced data science and machine learning.",
      how: "The existing edge stat1 → ml1 is preserved and now carries real weight: the redesigned 16-lesson stat1 (with the probability half the audit found missing) is completed before School F's ml1. de1 (School E) also precedes ml1 via the existing chain, so data engineering and statistics arrive together at the ML gate." },
    { rule: "Teach linear algebra before the more mathematical parts of AI.",
      how: "New course linalg1 (stage 5, advanced track) is proposed with edge algebra → linalg1, and advisory edges linalg1 → dl1/rag1 marked for School F's mathematical courses. Advisory means: shown in the map, recommended in course pages, but not enforced by the platform, so the AI track is not blocked for learners who skip it. This keeps the gate honest without re-erecting the wall the second rule removes." },
    { rule: "Keep calculus optional.",
      how: "calc1 is registered as an optional advanced elective (edge algebra → calc1). It appears in the map and catalogue clearly marked optional, is recommended alongside dl1 for learners who want to understand training, and enforces nothing." },
  ],
  stages: [
    { stage: 1, theme: "Getting started", courses: ["start (live)", "lit1 (planned → 20 lessons)"], gate: "Gate A1: computer comfort and study habits in place." },
    { stage: 2, theme: "Foundations", courses: ["fm (live → 15 lessons)", "dlit1 (elective)", "spr1 (elective)"], gate: "Gate A2: everyday mathematics confident; electives may run alongside." },
    { stage: 3, theme: "Symbols and structure", courses: ["algebra (live → 10 lessons)", "ct1 (elective)"], gate: "Gate A3: algebra in place — programming may now begin (proposed new edge to prog1)." },
    { stage: 4, theme: "Precision", courses: ["logic (live → 9 lessons)"], gate: "Gate A4: precise statements, sets and proofs." },
    { stage: 5, theme: "Connections, chance and the AI gate", courses: ["graphs (live → 9 lessons)", "ps (live → 10 lessons)", "stat1 (planned → 16 lessons)", "linalg1 (new, advanced)", "calc1 (new, optional advanced)"], gate: "Gate A5: the AI track's mathematics gate — stat1 required before ml1; linalg1 advisory before the mathematical AI courses; calc1 optional." },
  ],
};

// ── counts (single source for docx + xlsx + verification) ──
const COUNTS = {
  existingRegistryCourses: 11, proposedTotalCourses: 14,
  liveCourses: 6, plannedCourses: 5, newCourses: 2,
  liveLessonsExisting: 25, liveMinutesExisting: 647,
  plannedLessonsExisting: 44,
  lessonsByCourse: { start: 3, lit1: 21, fm: 13, algebra: 10, logic: 9, graphs: 11, ps: 11, stat1: 18, linalg1: 13, calc1: 10 },
  newLessonTotals: 116, // lessons across the ten courses after this design (excludes start's 3)
  allSchoolALessons: 119, // 3 (start) + 116
  hoursByCourse: { start: 1, lit1: 40, fm: 30, algebra: 20, logic: 18, graphs: 15, ps: 20, stat1: 35, linalg1: 25, calc1: 20 },
  totalHours: 223,
  newRegistryEdges: [
    { from: "algebra", to: "prog1", type: "proposed (replaces ps → prog1)", why: "Programming entry needs algebra, not the whole School A chain — the brief's second rule." },
    { from: "algebra", to: "linalg1", type: "proposed (new course)", why: "Linear algebra builds directly on the function machine and simultaneous equations." },
    { from: "algebra", to: "calc1", type: "proposed (new optional course)", why: "Calculus generalises the slope met in straight-line graphs." },
    { from: "linalg1", to: "dl1", type: "advisory (shown, not enforced)", why: "Deep learning is matrix multiplication; recommended before the mathematical AI courses." },
    { from: "linalg1", to: "rag1", type: "advisory (shown, not enforced)", why: "Embeddings and similarity search are vector mathematics." },
  ],
};

module.exports = { COURSES_1_5, COURSES_6_10, EXTRAS, PROGRESSION, COUNTS };

