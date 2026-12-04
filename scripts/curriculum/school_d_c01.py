COURSE = {
    "title": "The Command Line and Linux for Engineers",
    "stage": 1,
    "track": "Core",
    "description": (
        "This course turns the terminal from an intimidating black window into the learner's daily working "
        "environment. Starting on Ubuntu Linux or WSL2, learners master the filesystem, file operations, text "
        "tools, permissions, processes and SSH, then compose commands into pipelines and redirection. The "
        "second half converts that fluency into bash scripting with variables, arguments, conditions, loops "
        "and functions that fail safely. The course closes with cron scheduling and the Linux Automation "
        "Toolkit, three documented scripts that run unattended on the learner's own machine."
    ),
    "study": [
        "The Linux filesystem: paths, navigation, hidden files and safe file operations",
        "Viewing, editing and searching text with cat, less, head, tail, nano and grep",
        "First regular expressions for precise matching",
        "Pipes, redirection and classic pipelines with wc, sort, uniq and cut",
        "Users, groups, permissions, sudo and process management",
        "Environment variables, PATH and remote access with ssh",
        "Bash scripting: shebangs, variables, arguments, conditionals, loops and functions",
        "Scheduling with cron and logging script output as evidence",
    ],
    "why_fde": (
        "FDEs deploy and debug software where it actually runs: Linux servers reached through a terminal "
        "window. Customers expect an engineer who can log in, read logs, fix permissions, restart processes "
        "and automate the routine parts of the work without a graphical interface. This course builds "
        "exactly that fluency, plus the scripting habits that turn one-off fixes into reusable automation."
    ),
    "prerequisites": ["B1", "C2"],
    "tech": [
        "Ubuntu Linux or WSL2 on Windows",
        "bash shell",
        "nano and VS Code terminal",
        "grep",
        "ssh",
        "cron",
    ],
    "outcomes": [
        "Navigate, inspect and reorganize the Linux filesystem entirely from the shell",
        "View, edit and search text files with cat, less, nano, grep and basic regular expressions",
        "Compose pipelines and redirect output to answer real data questions in one line",
        "Diagnose and change permissions, ownership and sudo usage deliberately",
        "Inspect and control processes, jobs and environment variables",
        "Connect to remote machines and run commands over ssh",
        "Write, debug and document bash scripts that validate input and fail safely",
    ],
    "assessments": [
        "Command-line drills after each chapter: timed filesystem, text and permission tasks graded from the learner's command history",
        "A pipeline and permissions lab: answer five questions about a sample log using grep, pipes and redirection",
        "A scripting checkpoint: three short scripts with input validation, graded on safe failure behavior and useful error messages",
        "Course project: the Linux Automation Toolkit, three documented scripts scheduled with cron, defended in a short recorded walkthrough",
    ],
    "assignments": [
        "Rebuild a deliberately scrambled directory tree using only mkdir, touch, cp, mv and rm",
        "Answer five questions about a provided server log using only grep, wc, sort and uniq",
        "Harden a supplied careless script: validation, error messages and nonzero exit codes",
        "Run a personal backup script from cron for three consecutive days and submit its log file",
    ],
    "project": "The Linux Automation Toolkit - three documented bash scripts that automate a real task (backup, cleanup, report), scheduled with cron on your own machine.",
    "modules": [
        {
            "title": "The Shell, the Terminal and the Linux Filesystem",
            "description": (
                "This module builds terminal confidence from the very first prompt. Learners set up Ubuntu "
                "Linux or WSL2, learn what a shell actually is, and master the filesystem operations behind "
                "every later engineering task: navigating, creating, copying, moving and deleting files "
                "without a graphical file manager. It closes with the safety habits that prevent the "
                "classic command-line disasters."
            ),
            "purpose": "Build terminal confidence and filesystem mastery so every later command-line task feels like muscle memory.",
            "concepts": [
                "The shell, the terminal and the console disambiguated",
                "Absolute paths, relative paths, the home directory and hidden files",
                "Creating, copying, moving and deleting files and directories",
                "Why the command line is unforgiving and how to protect yourself",
                "Self-service help: tab completion, --help, man pages and dry runs",
            ],
            "why": "Every deployment, debugging session and automation task in the rest of the programme happens in this environment.",
            "prerequisites": [
                "Basic computer use: files, folders and installing programs",
                "Accurate typing habits",
                "School B concepts of files and operating systems",
            ],
            "objectives": [
                "Explain what a shell, a terminal and a console each are",
                "Navigate the filesystem with pwd, ls and cd using absolute and relative paths",
                "Create, copy, move and delete files and directories safely",
                "Look up any unknown command with tab completion, --help and man pages",
            ],
            "activities": [
                "Setup lab: install Ubuntu or WSL2 and run the first ten commands",
                "Filesystem obstacle course: navigate, create, copy, move and delete under time pressure",
                "Safety drills: recover from simulated mistakes using dry runs and verification habits",
            ],
            "competencies": [
                "Can move around the filesystem without a file manager",
                "Can predict what any given path refers to before running a command",
                "Can reorganize directory trees confidently from the shell",
                "Can look up an unknown command without external help",
                "Can avoid and mitigate the classic rm disasters",
            ],
            "chapters": [
                {
                    "title": "Why the Command Line: Shells, Terminals and Linux",
                    "description": (
                        "This chapter answers the question every beginner asks: why bother with a black "
                        "window? It disambiguates shells, terminals and consoles, explains why servers and "
                        "automation live on the command line, and gets every learner's machine - native "
                        "Ubuntu or Windows with WSL2 - running real commands on day one."
                    ),
                    "understand": "Learners will understand what the shell is, why engineers rely on it, and how their own machine is set up for terminal work.",
                    "why": "Motivation first: learners who see the payoff tolerate the learning curve.",
                    "topics": [
                        "Why engineers use the command line: speed, servers and automation",
                        "Shells versus terminals versus consoles: the precise meanings",
                        "Linux distributions and why Ubuntu is the learning standard",
                        "Installing Ubuntu Linux or WSL2 on Windows",
                        "First commands: pwd, whoami, date, echo and uname",
                    ],
                    "terms": [
                        "shell", "terminal", "console", "bash", "WSL2", "Ubuntu", "kernel",
                    ],
                    "examples": [
                        "An engineer restarting a customer service on a remote server at 2 a.m. from a phone terminal",
                        "A GUI task that takes eleven clicks but exactly one typed command in bash",
                    ],
                    "demos": [
                        "Opening a terminal on Ubuntu and on Windows with WSL2 and running the first five commands in each",
                        "Running uname -a and cat /etc/os-release to identify the installed system",
                    ],
                    "applications": [
                        "Operating headless servers that have no graphical interface",
                        "Repeating the same task reliably across many machines",
                        "Following professional installation instructions that assume a terminal",
                    ],
                    "exercises": [
                        "Match shell, terminal, console and kernel to their correct definitions",
                        "Install Ubuntu or WSL2 and capture the output of uname -a as proof",
                        "List three tasks in your own week that a command-line tool could do faster",
                    ],
                    "prerequisites": ["None - this is the first chapter of the course"],
                    "outcomes": [
                        "Explain why servers and automation make the command line essential",
                        "Distinguish a shell from a terminal and a console",
                        "Run a working Ubuntu or WSL2 environment and execute first commands",
                    ],
                    "lessons": [
                        {
                            "title": "Why Engineers Live in the Terminal: Speed, Servers, Automation",
                            "description": (
                                "The lesson makes the case for the command line with concrete scenarios: a "
                                "slow GUI deployment on fifty servers versus one scripted command, and the "
                                "moment an engineer fixes a customer issue from a phone with nothing but a "
                                "terminal."
                            ),
                            "concepts": ["Why the command line matters professionally", "Servers without screens"],
                            "topics": [
                                "Speed: one typed command versus multi-step GUI journeys",
                                "Servers: remote Linux machines with no graphical desktop",
                                "Automation: commands that can be saved, scripted and repeated",
                                "Reproducibility: typed actions can be shared as exact text",
                            ],
                            "objectives": [
                                "Explain three professional reasons engineers prefer the terminal",
                                "Contrast a GUI deployment with a command-line deployment",
                                "Identify tasks in your own week that automation could take over",
                            ],
                            "terms": ["command line", "GUI", "server", "automation"],
                            "examples": [
                                "Restarting a service on fifty servers with one scripted command",
                                "An engineer fixing a customer problem from a phone terminal",
                            ],
                            "demos": [],
                            "activities": [
                                "List three tasks from your own week that a command-line tool could do faster, with your reasons",
                            ],
                            "outcome": "The learner can articulate why terminal fluency is a professional engineering requirement.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Shells, Terminals and Consoles: Untangling the Vocabulary",
                            "description": (
                                "Learners sort out the three confused words of terminal life: the terminal is "
                                "the window you type into, the shell is the program reading and running what "
                                "you type, and the console is the machine's direct low-level channel. Bash is "
                                "introduced as the shell this course standardizes on."
                            ),
                            "concepts": ["Terminal versus shell versus console", "What bash actually does"],
                            "topics": [
                                "The terminal: the window or interface you type into",
                                "The shell: the program that reads, parses and executes commands",
                                "The console: the direct channel to the machine",
                                "bash: the Bourne Again Shell and why the course uses it",
                            ],
                            "objectives": [
                                "Define terminal, shell and console precisely",
                                "Explain what bash does between pressing Enter and seeing output",
                                "Identify which of the three you are using at any moment",
                            ],
                            "terms": ["terminal emulator", "shell", "bash", "console", "prompt"],
                            "examples": [
                                "A terminal window running bash on Ubuntu",
                                "The same terminal window starting a different shell to show the boundary",
                            ],
                            "demos": [
                                "Running echo $SHELL and echo $0 to see which shell is answering",
                            ],
                            "activities": [
                                "Run echo $SHELL in your terminal and record which shell answered",
                            ],
                            "outcome": "The learner can use the words terminal, shell and console correctly in professional conversation.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Setting Up Ubuntu or WSL2 and Running Your First Commands",
                            "description": (
                                "A guided installation lab: native Ubuntu Linux or WSL2 on Windows, opening "
                                "the terminal, and running pwd, whoami, date, echo and uname to watch the "
                                "machine answer back. The lesson ends with a checkpoint that proves the "
                                "environment works for the whole course."
                            ),
                            "concepts": ["Ubuntu installation paths", "First commands and the prompt"],
                            "topics": [
                                "Choosing your path: native Ubuntu, dual boot or WSL2 on Windows",
                                "Installing WSL2 from PowerShell with wsl --install",
                                "Opening a terminal and reading the prompt",
                                "First commands: pwd, whoami, date, echo and uname",
                                "Updating packages with sudo apt update as the first rite",
                            ],
                            "objectives": [
                                "Install a working Ubuntu or WSL2 environment",
                                "Run five first commands and interpret their output",
                                "Verify the installation with uname -a and cat /etc/os-release",
                            ],
                            "terms": ["WSL2", "distribution", "Ubuntu", "prompt", "apt"],
                            "examples": [
                                "A Windows learner installing WSL2 with wsl --install",
                                "A Linux desktop learner verifying an existing bash environment",
                            ],
                            "demos": [
                                "wsl --install in PowerShell, then first login, then sudo apt update inside Ubuntu",
                            ],
                            "activities": [
                                "Install your environment, run pwd, whoami, date, echo hello and uname -a, and save the output as your first checkpoint",
                            ],
                            "outcome": "The learner has a working Ubuntu or WSL2 terminal and has executed their first real commands.",
                            "hours": 1.5,
                        },
                    ],
                },
                {
                    "title": "Navigating the Filesystem: Paths and Movement",
                    "description": (
                        "This chapter maps the territory every command operates on. Learners use pwd and ls "
                        "to know exactly where they are, move with cd in absolute and relative paths, and "
                        "discover long listings, hidden files and the shortcuts - tilde, bare cd and cd - - "
                        "that make movement fast."
                    ),
                    "understand": "Learners will understand the Linux directory tree and can move anywhere in it without hesitation.",
                    "why": "Every later command names a file, and every filename lives somewhere in the path system taught here.",
                    "topics": [
                        "pwd and ls: knowing where you are and what is here",
                        "Absolute paths from the root and relative paths from the current directory",
                        "Moving with cd, including the dot dot and dash shortcuts",
                        "ls options: -l, -a and -h, plus reading file types",
                        "Home directory shortcuts: tilde and the bare cd",
                    ],
                    "terms": [
                        "directory", "path", "root directory", "home directory", "working directory",
                        "hidden file", "parent directory",
                    ],
                    "examples": [
                        "Reading an error message that names a path and going straight to it",
                        "Comparing the output of ls, ls -l and ls -la on the same directory",
                    ],
                    "demos": [
                        "A guided tour from / to the home directory with pwd, ls and cd at each step",
                        "Interpreting the first character of an ls -l listing as the file type",
                    ],
                    "applications": [
                        "Locating the config file an installation error message refers to",
                        "Inspecting project directories without opening a file manager",
                    ],
                    "exercises": [
                        "Answer ten where-am-I questions using only pwd, ls and cd",
                        "Predict the destination of a cd command before running it",
                    ],
                    "prerequisites": ["Chapter 1: a working Ubuntu or WSL2 terminal"],
                    "outcomes": [
                        "State the working directory at all times and prove it with pwd",
                        "Move to any directory using absolute or relative paths",
                        "List files including hidden ones and identify their types",
                    ],
                    "lessons": [
                        {
                            "title": "Knowing Where You Are with pwd and ls",
                            "description": (
                                "The lesson drills the two awareness commands: pwd prints the working "
                                "directory and ls lists what lives there. Learners build the habit of "
                                "checking location and contents before every command that changes anything."
                            ),
                            "concepts": ["Working directory awareness", "Listing directory contents"],
                            "topics": [
                                "pwd: printing the full path of the working directory",
                                "ls: listing files and folders at the current location",
                                "Why location matters: commands act where you are",
                                "The check-first habit: pwd and ls before risky operations",
                            ],
                            "objectives": [
                                "Run pwd and explain each part of the printed path",
                                "Run ls and distinguish files from directories in the listing",
                                "Form the habit of verifying location before acting",
                            ],
                            "terms": ["working directory", "pwd", "ls", "directory"],
                            "examples": [
                                "Running pwd in your home directory and then in /etc",
                                "An ls listing of a project folder before renaming anything inside it",
                            ],
                            "demos": [
                                "pwd and ls run in three different directories to show that context changes everything",
                            ],
                            "activities": [
                                "Navigate to /etc, run pwd and ls, and note in two sentences what you found",
                            ],
                            "outcome": "The learner can always state their current location and its contents on demand.",
                            "hours": 1,
                        },
                        {
                            "title": "Moving Around with cd: Absolute and Relative Paths",
                            "description": (
                                "Movement is taught as two mental models: absolute paths that start at the "
                                "root slash and relative paths that start wherever you stand. Learners "
                                "practice both, plus the dot dot shortcut for climbing toward the root."
                            ),
                            "concepts": ["Absolute paths", "Relative paths"],
                            "topics": [
                                "The root directory / as the anchor of every absolute path",
                                "Relative paths resolved against the current directory",
                                "cd with a full path versus a short hop",
                                "Going up with .. and sideways with ../sibling",
                                "Reading path separators fluently",
                            ],
                            "objectives": [
                                "Construct an absolute path to any location in the tree",
                                "Construct relative paths from the current directory",
                                "Explain when absolute beats relative and the reverse",
                            ],
                            "terms": ["absolute path", "relative path", "root directory", "path separator"],
                            "examples": [
                                "Reaching /var/log two ways: from your home directory and from /etc",
                            ],
                            "demos": [
                                "cd /var/log from home, then a sequence of relative hops with .. back and forth",
                            ],
                            "activities": [
                                "Complete a cd treasure hunt that requires both absolute and relative paths",
                            ],
                            "outcome": "The learner can reach any directory by either path style without trial and error.",
                            "hours": 1,
                        },
                        {
                            "title": "What ls Really Shows: Long Listings, Hidden Files and File Types",
                            "description": (
                                "Learners upgrade ls with -l for the long listing, -a for hidden dotfiles "
                                "and -h for human-readable sizes, then learn to read the first character of "
                                "each entry as its file type: dash for a file, d for a directory, l for a "
                                "link."
                            ),
                            "concepts": ["Long listings", "Hidden dotfiles", "File type characters"],
                            "topics": [
                                "ls -l: permissions, links, owner, group, size, date, name",
                                "ls -a: revealing hidden files that start with a dot",
                                "ls -lh: sizes in human-readable form",
                                "Reading the first character: - for files, d for directories, l for links",
                                "Sorting and color cues in the default listing",
                            ],
                            "objectives": [
                                "Decode every column of an ls -l listing",
                                "Reveal hidden files with ls -a and explain their purpose",
                                "Classify a listing entry as file, directory or link on sight",
                            ],
                            "terms": ["long listing", "dotfile", "symbolic link", "permission string"],
                            "examples": [
                                "A .bashrc file that stayed invisible until ls -a",
                                "A project directory before and after ls -l",
                            ],
                            "demos": [
                                "Running ls, ls -l, ls -la and ls -lh on the same directory and comparing the four views",
                            ],
                            "activities": [
                                "Inspect your home directory with ls -la and identify three hidden files and their purposes",
                            ],
                            "outcome": "The learner can extract owner, size, type and hidden status from any ls output.",
                            "hours": 1,
                        },
                        {
                            "title": "Finding Your Way Home: Tilde, Bare cd and cd -",
                            "description": (
                                "Fast movement is the difference between feeling lost and feeling fluent. "
                                "The lesson covers tilde as the home alias, bare cd as the instant way home "
                                "and cd - as the back button between your two most recent locations."
                            ),
                            "concepts": ["Tilde expansion", "Quick navigation shortcuts"],
                            "topics": [
                                "Tilde ~ as shorthand for the home directory",
                                "Bare cd: return home from anywhere in one stroke",
                                "cd - : jumping to the previous directory",
                                "Chaining shortcuts with tab completion",
                                "When a command expands ~ and when you must type the path",
                            ],
                            "objectives": [
                                "Use tilde paths to reach files under your home directory quickly",
                                "Use bare cd and cd - to move efficiently",
                                "Combine shortcuts with tab completion for speed",
                            ],
                            "terms": ["tilde", "expansion", "shortcut", "previous directory"],
                            "examples": [
                                "Jumping between a project folder and /etc with cd -",
                                "Reaching a deeply nested folder under home with one tilde path",
                            ],
                            "demos": [
                                "A rapid navigation drill mixing cd, cd - and ~ paths across four directories",
                            ],
                            "activities": [
                                "Race the clock through a five-folder circuit using only shortcuts, then repeat with full paths",
                            ],
                            "outcome": "The learner moves through the filesystem at conversational speed.",
                            "hours": 1,
                        },
                    ],
                },
                {
                    "title": "Creating, Copying, Moving and Deleting Safely",
                    "description": (
                        "This chapter teaches the verbs of file management: mkdir, touch, cp, mv and rm. "
                        "It treats deletion with the respect it deserves - the terminal has no recycle bin - "
                        "and installs the safety habits of tab completion, --help, man pages and preview "
                        "checks that protect every command the learner will ever run."
                    ),
                    "understand": "Learners will understand how to build, copy, move and delete directory structures safely, with habits that prevent irreversible mistakes.",
                    "why": "rm disasters are the most famous accidents in computing; this chapter makes them unlikely.",
                    "topics": [
                        "mkdir, mkdir -p and touch: creating directories and files",
                        "cp, cp -r and mv: copying, renaming and moving",
                        "rm and rm -r: permanent deletion without a recycle bin",
                        "Why the terminal is unforgiving and what that means for habits",
                        "Safety habits: tab completion, --help, man pages and preview checks",
                    ],
                    "terms": [
                        "mkdir", "touch", "cp", "mv", "rm", "recursive flag", "man page",
                    ],
                    "examples": [
                        "Building a project folder tree with mkdir -p in one command",
                        "A cautionary tale of rm -rf run in the wrong directory",
                    ],
                    "demos": [
                        "Creating, copying, moving and deleting a practice directory tree step by step with verification after each command",
                    ],
                    "applications": [
                        "Setting up a clean folder structure for a customer project",
                        "Cleaning up temporary files without touching anything real",
                    ],
                    "exercises": [
                        "Rebuild a printed directory tree using only mkdir and touch",
                        "Write down the exact command to rename a project folder and why it is safe",
                    ],
                    "prerequisites": ["Chapter 2: navigation and paths"],
                    "outcomes": [
                        "Create nested directory trees and files on demand",
                        "Copy, rename and move files and directories deliberately",
                        "Delete with full awareness of irreversibility",
                    ],
                    "lessons": [
                        {
                            "title": "Creating Directories and Files with mkdir and touch",
                            "description": (
                                "Creation starts here: mkdir builds directories, touch makes empty files, "
                                "and the -p flag builds whole parent chains in one stroke. Learners scaffold "
                                "a realistic project structure they will reuse for every exercise in the "
                                "course."
                            ),
                            "concepts": ["Directory creation", "Empty file creation"],
                            "topics": [
                                "mkdir: creating a single directory",
                                "mkdir -p: creating nested parents in one command",
                                "touch: creating an empty file or updating a timestamp",
                                "Verifying creation with ls before moving on",
                            ],
                            "objectives": [
                                "Create single and nested directories with mkdir and mkdir -p",
                                "Create empty files with touch",
                                "Verify every creation with ls before proceeding",
                            ],
                            "terms": ["mkdir", "touch", "parent directory", "timestamp"],
                            "examples": [
                                "Building project/data/raw and project/data/processed with one mkdir -p command",
                                "Creating a notes.txt placeholder with touch before filling it in",
                            ],
                            "demos": [
                                "mkdir -p ~/fde-course/module01/practice, then touch notes.txt, then ls verification",
                            ],
                            "activities": [
                                "Scaffold the fde-course directory tree you will use for every later exercise in this course",
                            ],
                            "outcome": "The learner can build any directory structure from a printed diagram in minutes.",
                            "hours": 1,
                        },
                        {
                            "title": "Copying, Renaming and Moving with cp and mv",
                            "description": (
                                "Two workhorse commands are compared side by side: cp duplicates, mv renames "
                                "or relocates, and the -r flag extends both to entire directories. Learners "
                                "practice the destination rules that trip up every beginner."
                            ),
                            "concepts": ["Copying files and directories", "Renaming and moving"],
                            "topics": [
                                "cp source destination for single files",
                                "cp -r for entire directories",
                                "mv as rename-in-place and as move-across-directories",
                                "Destination conventions: a directory means into, a name means rename",
                                "Overwriting risks: what mv silently replaces",
                            ],
                            "objectives": [
                                "Copy files and directories with cp and cp -r",
                                "Rename and relocate with mv",
                                "Predict whether a command copies, moves, renames or overwrites",
                            ],
                            "terms": ["cp", "mv", "overwrite", "destination"],
                            "examples": [
                                "Copying report.txt to report-backup.txt before editing the original",
                                "Moving a finished script into the scripts directory with mv",
                            ],
                            "demos": [
                                "cp, cp -r and mv demonstrated on a practice tree with ls checks after each step",
                            ],
                            "activities": [
                                "Duplicate and reorganize a five-file practice folder using only cp and mv",
                            ],
                            "outcome": "The learner can reorganize files confidently while predicting each command's exact effect.",
                            "hours": 1,
                        },
                        {
                            "title": "Deleting with rm: Why the Terminal Is Unforgiving",
                            "description": (
                                "Deletion on the command line is usually permanent. The lesson explains how "
                                "rm works, what -r and -f really mean, why the infamous rm -rf pattern "
                                "deserves fear, and how to build a pause-before-Enter reflex that protects "
                                "every future session."
                            ),
                            "concepts": ["Permanent deletion", "Destructive flag awareness"],
                            "topics": [
                                "rm for files and rm -r for directories",
                                "What -f forces and why it removes safety nets",
                                "The rm -rf pattern and famous industry disasters",
                                "Reading your own command twice before pressing Enter",
                                "The verification ritual: pwd, ls, then rm",
                            ],
                            "objectives": [
                                "Delete files and directories with rm and rm -r deliberately",
                                "Explain why -f is dangerous and when it is justified",
                                "Apply a personal pause ritual before any destructive command",
                            ],
                            "terms": ["rm", "recursive", "force flag", "irreversible operation"],
                            "examples": [
                                "A widely reported case of rm -rf run against the wrong directory",
                                "Deleting one temp file carefully after verifying its full path",
                            ],
                            "demos": [
                                "Deleting a practice directory with rm -r after a narrated pwd and ls verification",
                            ],
                            "activities": [
                                "Perform three supervised deletions on practice files, narrating your safety checks aloud",
                            ],
                            "outcome": "The learner deletes only what they intend to, with a permanent-deletion reflex that never sleeps.",
                            "hours": 1,
                        },
                        {
                            "title": "Safety Habits That Save You: Tab Completion, --help, man and Dry Runs",
                            "description": (
                                "The chapter closes with self-reliance: tab completion prevents typos, "
                                "--help gives quick summaries, man pages give the full manual, and preview "
                                "techniques show what a command will do before it does anything at all."
                            ),
                            "concepts": ["Self-service help", "Previewing command effects"],
                            "topics": [
                                "Tab completion: fewer keystrokes and fewer typos",
                                "command --help: the quick option summary",
                                "man command: reading the full manual and searching it with /",
                                "Previewing risky arguments by echoing them first",
                                "The ls-before-rm habit applied everywhere",
                            ],
                            "objectives": [
                                "Complete paths with tab and notice what failed completion means",
                                "Look up any command's options with --help and man",
                                "Preview a risky command's arguments before committing",
                            ],
                            "terms": ["tab completion", "man page", "help flag", "dry run"],
                            "examples": [
                                "Using man rm to confirm what -r does before trusting a forum post",
                                "Echoing a path expansion before using it in a destructive command",
                            ],
                            "demos": [
                                "Tab-completing a long path, then opening man ls and searching for the -h option",
                            ],
                            "activities": [
                                "Answer five unknown-command questions using only --help and man",
                            ],
                            "outcome": "The learner can teach themselves any new command without leaving the terminal.",
                            "hours": 1,
                        },
                    ],
                },
            ],
        },
        {
            "title": "Working with Text, Permissions and Processes",
            "description": (
                "This module covers the day-to-day operations of a server-side engineer. Learners view, "
                "edit and search text with cat, less, head, tail, nano and grep, compose commands with "
                "pipes and redirection, control access with users, groups, permissions and sudo, manage "
                "processes and environment variables, and open shells on remote machines with ssh."
            ),
            "purpose": "Build the everyday text, access and process operations of a server-side engineer.",
            "concepts": [
                "Viewing and editing text files from the terminal",
                "Searching with grep and first regular expressions",
                "Standard output, pipes and redirection",
                "Users, groups, permissions and sudo",
                "Processes, signals, background jobs and environment variables",
                "Remote access with ssh",
            ],
            "why": "Logs, config files and processes are what a working engineer actually touches on a customer's Linux server.",
            "prerequisites": [
                "Filesystem navigation from Module 1",
                "Comfort running commands in bash",
            ],
            "objectives": [
                "View, edit and search text files without a GUI editor",
                "Chain commands into pipelines and save output to files",
                "Read and modify permissions with ls -l, chmod and sudo",
                "Inspect and control processes and background jobs",
                "Configure environment variables and connect to machines with ssh",
            ],
            "activities": [
                "Log archaeology lab: answer five questions about a service using only cat, head, tail and grep",
                "Pipeline workshop: compose three-command pipelines that summarize a directory listing",
                "Permissions clinic: set correct group access on a shared practice folder",
                "Process control lab: start, suspend, background and terminate jobs on purpose",
            ],
            "competencies": [
                "Can open, read and search any text file on the machine",
                "Can build a pipeline that answers a data question in one line",
                "Can diagnose a permission-denied error and fix it properly",
                "Can manage running processes and background jobs",
                "Can open a shell on a remote machine with ssh",
            ],
            "chapters": [
                {
                    "title": "Reading and Searching Text Files",
                    "description": (
                        "Almost everything on a Linux machine is a text file: logs, configs, scripts and "
                        "code. This chapter trains cat, less, head and tail for viewing, nano for "
                        "editing, and grep plus first regular expressions for searching - the exact "
                        "toolkit for reading a server's story."
                    ),
                    "understand": "Learners will understand how to open, view, edit and search any text file on the machine from the terminal.",
                    "why": "Reading logs and configs is the single most common act of server debugging.",
                    "topics": [
                        "cat, less, head and tail for viewing files",
                        "Editing files with nano",
                        "grep: searching files for matching lines",
                        "First regular expressions: anchors, wildcards and character classes",
                        "Combining grep flags: -i, -v, -n, -c and -r",
                    ],
                    "terms": [
                        "cat", "less", "head", "tail", "nano", "grep", "regular expression",
                    ],
                    "examples": [
                        "Finding the one error line in a 10,000-line log with grep",
                        "Watching a live log grow with tail -f during a service start",
                    ],
                    "demos": [
                        "Searching a simulated server log with progressively refined grep patterns",
                    ],
                    "applications": [
                        "Finding the cause of a crash in a service's log file",
                        "Editing a config file on a server that has no GUI",
                    ],
                    "exercises": [
                        "Extract every line containing ERROR from a sample log with grep",
                        "Write one grep pattern that matches a date, an IP address and an email address",
                    ],
                    "prerequisites": ["Module 1: filesystem navigation and file creation"],
                    "outcomes": [
                        "View any size of text file comfortably with the right tool",
                        "Make and save simple edits with nano",
                        "Search text with grep and basic regular expressions",
                    ],
                    "lessons": [
                        {
                            "title": "Four Ways to Read a File: cat, less, head and tail",
                            "description": (
                                "Each viewer has a job: cat pours the whole file out, less pages through "
                                "it, head shows the start and tail shows the end. Learners practice "
                                "choosing the right tool by file size and purpose, including tail -f for "
                                "watching a live log."
                            ),
                            "concepts": ["File viewers by purpose", "Paging through long files"],
                            "topics": [
                                "cat: short files in one burst",
                                "less: paging, searching with / and quitting with q",
                                "head -n and tail -n: the first and last lines",
                                "tail -f: watching a live log as it grows",
                            ],
                            "objectives": [
                                "Choose the correct viewer for a given file and purpose",
                                "Search within less using the / key",
                                "Watch a growing log with tail -f and stop it with Ctrl+C",
                            ],
                            "terms": ["cat", "less", "head", "tail", "paging"],
                            "examples": [
                                "Reading a 30-line config file with cat",
                                "Paging a 10,000-line log with less and jumping with /error",
                            ],
                            "demos": [
                                "cat, head, tail and less run on the same long file to compare their behavior",
                            ],
                            "activities": [
                                "Use all four viewers on a provided sample log and note when each one wins",
                            ],
                            "outcome": "The learner opens and reads any text file on the machine without hesitation.",
                            "hours": 1,
                        },
                        {
                            "title": "Editing Files in the Terminal with nano",
                            "description": (
                                "A terminal-only server still needs edits. Learners open files in nano, "
                                "move with the arrow keys, save with Ctrl+O followed by Enter, exit with "
                                "Ctrl+X and search with Ctrl+W - enough to change any config file in a "
                                "pinch."
                            ),
                            "concepts": ["Terminal text editing", "Saving and exiting correctly"],
                            "topics": [
                                "Opening a file: nano notes.txt, including files that do not exist yet",
                                "Reading the bottom bar of shortcut hints",
                                "Saving with Ctrl+O and exiting with Ctrl+X",
                                "Searching within the file with Ctrl+W",
                                "When nano is the right choice versus the VS Code terminal",
                            ],
                            "objectives": [
                                "Open, edit and save a file with nano",
                                "Search within an open file using Ctrl+W",
                                "Decide when nano beats opening a desktop editor",
                            ],
                            "terms": ["nano", "Ctrl+O", "Ctrl+X", "text editor"],
                            "examples": [
                                "Fixing a typo in a config file on a remote server where only nano is available",
                                "Creating a quick notes file from the terminal in seconds",
                            ],
                            "demos": [
                                "nano notes.txt: edit, save with Ctrl+O, exit with Ctrl+X, verify with cat",
                            ],
                            "activities": [
                                "Create, edit and save a notes file entirely inside nano, then verify it with cat",
                            ],
                            "outcome": "The learner can make and save text edits on any machine, graphical interface or not.",
                            "hours": 1,
                        },
                        {
                            "title": "Finding Needles with grep: Searching Text Precisely",
                            "description": (
                                "Searching gets serious with grep: match lines by string, refine with -i "
                                "for case, -v for inversion, -n for line numbers, -c for counts and -r to "
                                "descend through directories. Real log files make the practice feel like "
                                "real debugging."
                            ),
                            "concepts": ["Line matching", "Search flags that narrow results"],
                            "topics": [
                                "grep 'pattern' file: the basic search",
                                "-i for case-insensitive and -v for inverted matching",
                                "-n for line numbers and -c for counting matches",
                                "-r for recursive search through directories",
                                "Combining flags: grep -rn ERROR /var/log",
                            ],
                            "objectives": [
                                "Find matching lines in a file with grep",
                                "Narrow results with -i, -v, -n, -c and -r",
                                "Count occurrences of a pattern in a log file",
                            ],
                            "terms": ["grep", "pattern", "match", "inverted match", "recursive search"],
                            "examples": [
                                "Finding every ERROR line in a service log",
                                "Counting failed login attempts with grep -c",
                            ],
                            "demos": [
                                "grep, grep -i, grep -c and grep -rn demonstrated against a simulated log",
                            ],
                            "activities": [
                                "Answer five questions about a provided sample log using only grep and its flags",
                            ],
                            "outcome": "The learner can locate any pattern in any file or directory within seconds.",
                            "hours": 1,
                        },
                        {
                            "title": "First Regular Expressions: Matching Patterns, Not Just Words",
                            "description": (
                                "Beyond fixed strings, regular expressions match shapes: a caret anchors "
                                "the start of a line, a dollar sign anchors the end, a dot matches any "
                                "character and a star repeats. Learners build precise patterns for dates, "
                                "addresses and error codes step by step."
                            ),
                            "concepts": ["Anchors and wildcards", "Repetition in patterns"],
                            "topics": [
                                "Literal matches versus pattern matches",
                                "Anchors: ^ for line start and $ for line end",
                                "The dot as any single character",
                                "Star for repetition of the previous item",
                                "Character classes: [0-9], [a-f] and [A-Za-z]",
                            ],
                            "objectives": [
                                "Write patterns using anchors, dot, star and character classes",
                                "Explain what a given pattern will and will not match",
                                "Test a pattern safely against sample lines with grep",
                            ],
                            "terms": ["regular expression", "anchor", "wildcard", "character class"],
                            "examples": [
                                "A pattern that matches only lines beginning with ERROR",
                                "Matching a date-shaped string like 2025-01-15 with [0-9] classes",
                            ],
                            "demos": [
                                "Building a pattern for IP-address-shaped strings in grep, testing it line by line",
                            ],
                            "activities": [
                                "Write and test three patterns: an anchored word, a digit class and a repeated character",
                            ],
                            "outcome": "The learner can turn a vague description of a line into a precise, testable pattern.",
                            "hours": 1,
                        },
                    ],
                },
                {
                    "title": "Pipes, Redirection and Command Composition",
                    "description": (
                        "The Unix philosophy - small tools that do one thing well - becomes practice here. "
                        "Learners redirect output into files with > and >>, chain commands with the pipe, "
                        "and build classic pipelines with wc, sort, uniq and cut that summarize raw data "
                        "in a single line."
                    ),
                    "understand": "Learners will understand how data flows between commands and files, and can compose small tools into powerful one-line solutions.",
                    "why": "Pipelines are the conceptual heart of the command line and the direct ancestor of data-processing code.",
                    "topics": [
                        "Standard output and standard error as separate streams",
                        "Redirecting output to files with > and >>",
                        "The pipe: feeding one command's output to the next",
                        "Classic pipeline tools: wc, sort, uniq and cut",
                        "Reading pipelines as stages of a data flow",
                    ],
                    "terms": [
                        "standard output", "standard error", "pipe", "redirection", "wc", "sort", "uniq",
                    ],
                    "examples": [
                        "Counting error lines per service with grep ERROR piped to sort and uniq -c",
                        "Saving a directory listing to a report file with redirection",
                    ],
                    "demos": [
                        "Building a three-stage pipeline that summarizes a log file in one line",
                    ],
                    "applications": [
                        "Producing a quick usage summary for a customer update",
                        "Capturing command output as evidence in a bug report",
                    ],
                    "exercises": [
                        "Build a pipeline that counts unique words in a file",
                        "Redirect a command's output to a file, then append to it with >>",
                    ],
                    "prerequisites": ["Chapter 4: reading and searching text"],
                    "outcomes": [
                        "Explain the flow of output through redirection and pipes",
                        "Save command output to files with > and >>",
                        "Compose multi-command pipelines that answer real questions",
                    ],
                    "lessons": [
                        {
                            "title": "Standard Output: Every Command Produces a Stream",
                            "description": (
                                "The lesson reframes output as plumbing: when a command prints, it writes "
                                "a stream that can flow to the screen, into a file or into another "
                                "command. Standard error is introduced as the separate channel that keeps "
                                "failures from mixing with results."
                            ),
                            "concepts": ["Output as a stream", "Separate error channel"],
                            "topics": [
                                "What standard output actually is",
                                "The screen as just one possible destination",
                                "Standard error as a separate channel",
                                "Why separating results from errors is useful",
                            ],
                            "objectives": [
                                "Explain what standard output and standard error are",
                                "Predict which channel a given message will use",
                                "Describe the possible destinations of a stream",
                            ],
                            "terms": ["standard output", "standard error", "stream", "channel"],
                            "examples": [
                                "A command printing results to standard output and a warning to standard error",
                                "Redirecting only the errors away to leave clean results on screen",
                            ],
                            "demos": [
                                "Running one command that produces both results and an error, then sending each stream somewhere different",
                            ],
                            "activities": [
                                "Run a command that produces both output and an error, and observe the two streams",
                            ],
                            "outcome": "The learner can explain where a command's output can flow and why that matters.",
                            "hours": 1,
                        },
                        {
                            "title": "Redirecting Output to Files with > and >>",
                            "description": (
                                "Redirection captures streams into files: > creates or overwrites and >> "
                                "appends without destroying. Learners save listings, logs and reports, and "
                                "learn the caution checklist that prevents an accidental overwrite of a "
                                "needed file."
                            ),
                            "concepts": ["Output redirection", "Overwrite versus append"],
                            "topics": [
                                "command > file: create or overwrite",
                                "command >> file: append without destroying",
                                "Redirecting errors with 2> and combining with &>",
                                "The clobber risk: check before you overwrite",
                            ],
                            "objectives": [
                                "Save command output to a file with >",
                                "Append safely to an existing file with >>",
                                "Explain the difference in risk between > and >>",
                            ],
                            "terms": ["redirection", "overwrite", "append", "clobber"],
                            "examples": [
                                "Saving today's disk report with df -h > disk-report.txt",
                                "Appending a dated line to a worklog with date >> worklog.txt",
                            ],
                            "demos": [
                                "df -h redirected to a file, a second run appended with >>, then both verified with cat",
                            ],
                            "activities": [
                                "Build a small daily worklog file using date and >> appends across the session",
                            ],
                            "outcome": "The learner can capture any command's output to a file deliberately and safely.",
                            "hours": 1,
                        },
                        {
                            "title": "The Pipe: Small Tools Composed into One Command",
                            "description": (
                                "The vertical bar is the command line's most powerful character. Learners "
                                "connect commands so the output of one becomes the input of the next, and "
                                "feel the Unix philosophy click with ls | wc -l and cat log | grep ERROR "
                                "| wc -l."
                            ),
                            "concepts": ["Pipes as composition", "Unix philosophy in practice"],
                            "topics": [
                                "The | symbol connecting two commands",
                                "Reading a pipeline left to right as stages",
                                "Why small single-purpose tools compose",
                                "Piping long output into less for comfortable viewing",
                            ],
                            "objectives": [
                                "Explain what a pipeline does to data at each stage",
                                "Build two-command pipelines on demand",
                                "Route long output into less for inspection",
                            ],
                            "terms": ["pipe", "pipeline", "standard input", "Unix philosophy"],
                            "examples": [
                                "Counting entries in a directory with ls | wc -l",
                                "Counting error lines with cat access.log | grep ERROR | wc -l",
                            ],
                            "demos": [
                                "Building and dissecting a three-stage pipeline while narrating the data at each stage",
                            ],
                            "activities": [
                                "Compose three pipelines that answer real questions about your course files",
                            ],
                            "outcome": "The learner can chain commands fluidly to answer questions no single tool can.",
                            "hours": 1,
                        },
                        {
                            "title": "Counting, Filtering and Summarizing with wc, sort and uniq",
                            "description": (
                                "Learners assemble the professional classics: sorting with sort, "
                                "collapsing duplicates with uniq -c, counting with wc and slicing columns "
                                "with cut. The capstone pipeline turns a raw log into a ranked error "
                                "summary in one line."
                            ),
                            "concepts": ["Summarizing pipelines", "Sorting and deduplicating"],
                            "topics": [
                                "wc -l and wc -w for counting lines and words",
                                "sort and sort -r for ordering results",
                                "uniq -c after sort: collapsing and counting duplicates",
                                "cut -d and -f for slicing columns",
                                "The capstone: grep ERROR log | sort | uniq -c | sort -rn",
                            ],
                            "objectives": [
                                "Count lines and words with wc",
                                "Sort and deduplicate results with sort and uniq -c",
                                "Extract columns with cut and build a ranked summary pipeline",
                            ],
                            "terms": ["wc", "sort", "uniq", "cut", "column"],
                            "examples": [
                                "A ranked list of the most frequent error types in a week of logs",
                                "Counting files per directory with a composed pipeline",
                            ],
                            "demos": [
                                "grep ERROR access.log | sort | uniq -c | sort -rn built stage by stage with live output",
                            ],
                            "activities": [
                                "Produce a top-five summary of a provided log file in a single pipeline, saved to a file with >",
                            ],
                            "outcome": "The learner can summarize a raw text file into a decision-ready report in one line.",
                            "hours": 1.5,
                        },
                    ],
                },
                {
                    "title": "Users, Groups and Permissions",
                    "description": (
                        "Permission denied is the most common error on a multi-user system. This chapter "
                        "decodes the ls -l permission string, changes permissions with chmod in both "
                        "notations, escalates carefully with sudo, and explains the group model real "
                        "server teams rely on."
                    ),
                    "understand": "Learners will understand who can read, write and execute what, and how to change those rights deliberately.",
                    "why": "Every deployment, log file and script on a customer machine touches the permission system.",
                    "topics": [
                        "Reading the ls -l permission string: owner, group and others",
                        "What r, w and x mean for files and for directories",
                        "chmod with symbolic letters and with octal numbers",
                        "sudo: superuser powers, the audit trail and the risks",
                        "Ownership changes with chown as a careful one-example topic",
                    ],
                    "terms": [
                        "owner", "group", "others", "chmod", "sudo", "execute permission",
                        "permission denied", "chown",
                    ],
                    "examples": [
                        "A script that exists but will not run until chmod +x",
                        "A log file only root can read, and why the application cannot write it",
                    ],
                    "demos": [
                        "chmod +x on a script with the before-and-after ls -l comparison",
                    ],
                    "applications": [
                        "Making a delivered script runnable for a customer",
                        "Diagnosing why an application cannot write to a directory",
                    ],
                    "exercises": [
                        "Translate five permission strings into plain English",
                        "Fix a deliberately broken set of permissions on a practice folder",
                    ],
                    "prerequisites": ["Chapter 4: ls -l long listings"],
                    "outcomes": [
                        "Decode any permission string on sight",
                        "Change permissions with symbolic and octal chmod",
                        "Use sudo deliberately and know when it is justified",
                    ],
                    "lessons": [
                        {
                            "title": "Reading Permission Strings: Owner, Group and Others in ls -l",
                            "description": (
                                "The ten-character block at the start of every long listing is a map of "
                                "access rights. Learners decode r, w and x for the three audiences - "
                                "owner, group and others - and predict which operations will succeed and "
                                "which will end in permission denied."
                            ),
                            "concepts": ["Permission string structure", "Three permission audiences"],
                            "topics": [
                                "The file type character followed by three permission triads",
                                "r for read, w for write, x for execute",
                                "Owner, group and others as the three audiences",
                                "Why directories need x before you can enter them",
                                "Predicting permission denied before it happens",
                            ],
                            "objectives": [
                                "Decode each character of a permission string",
                                "Predict whether a specific operation will succeed",
                                "Explain why directories treat the execute bit differently",
                            ],
                            "terms": ["permission string", "owner", "group", "others", "execute bit"],
                            "examples": [
                                "A file with rw-r--r-- that others can read but not edit",
                                "A directory without x that cannot be entered at all",
                            ],
                            "demos": [
                                "Creating files with different permissions and reading their ls -l strings",
                            ],
                            "activities": [
                                "Translate five ls -l lines into plain-English access descriptions",
                            ],
                            "outcome": "The learner reads any permission string instantly and predicts access failures.",
                            "hours": 1,
                        },
                        {
                            "title": "Changing Permissions with chmod: Letters and Numbers",
                            "description": (
                                "Two notations, one skill: learners add execute with chmod +x, revoke "
                                "write with chmod -w and set exact patterns like 644 with octal numbers, "
                                "verifying every change with ls -l before moving on."
                            ),
                            "concepts": ["Symbolic permission changes", "Octal permission numbers"],
                            "topics": [
                                "chmod +x and chmod -x: the script-maker's daily habit",
                                "Symbolic changes per audience: u+w, g+r, o-r",
                                "Octal digits: 7 as rwx, 6 as rw-, 4 as r--",
                                "Common patterns: 644 for files and 755 for scripts",
                                "Verifying with ls -l after every change",
                            ],
                            "objectives": [
                                "Add and remove permissions with symbolic chmod",
                                "Set an exact permission pattern with octal notation",
                                "Choose an appropriate pattern for a file versus a script",
                            ],
                            "terms": ["chmod", "symbolic mode", "octal mode", "execute permission"],
                            "examples": [
                                "chmod +x backup.sh before its first run",
                                "chmod 600 on a private notes file",
                            ],
                            "demos": [
                                "chmod 644, then chmod +x, with an ls -l verification after each step",
                            ],
                            "activities": [
                                "Set up a practice folder whose files match a printed permission specification exactly",
                            ],
                            "outcome": "The learner can set any file's permissions to a stated requirement and prove it.",
                            "hours": 1,
                        },
                        {
                            "title": "Superuser Access with sudo: Powers, Risks and the Audit Trail",
                            "description": (
                                "sudo lifts the usual limits, and with them the stakes. Learners run "
                                "authorized commands with sudo, meet the password prompt, read the audit "
                                "trail every use leaves behind, and rehearse the two questions that "
                                "prevent careless escalation."
                            ),
                            "concepts": ["Privilege escalation", "Careful sudo habits"],
                            "topics": [
                                "Why the root account exists for administrative work",
                                "sudo command: asking politely for elevated rights",
                                "The password prompt and the short timeout",
                                "The audit trail: every sudo use is logged",
                                "Changing ownership with sudo chown in one careful example",
                            ],
                            "objectives": [
                                "Run a command that needs elevation with sudo",
                                "Explain why the sudo log protects you in a dispute",
                                "Apply the two questions before escalating: do I need it, and what exactly will run?",
                            ],
                            "terms": ["sudo", "root", "superuser", "privilege escalation", "audit trail"],
                            "examples": [
                                "sudo apt update as the everyday legitimate use",
                                "A careless sudo chmod that broke a system directory",
                            ],
                            "demos": [
                                "sudo apt update, then finding the same action recorded with grep sudo /var/log/auth.log",
                            ],
                            "activities": [
                                "Perform one legitimate sudo task and write down the two-question check you applied first",
                            ],
                            "outcome": "The learner escalates privileges deliberately, with reasons they could defend in a review.",
                            "hours": 1,
                        },
                    ],
                },
                {
                    "title": "Processes, Environment Variables and SSH",
                    "description": (
                        "This chapter moves from files to activity: what is running with ps and top, how "
                        "to control it with kill, jobs and background execution, the environment "
                        "variables every process inherits, and how to reach an entirely different "
                        "machine with ssh."
                    ),
                    "understand": "Learners will understand processes, their environment and remote access, completing the everyday server-side toolkit.",
                    "why": "Deploying, debugging and operating software all mean managing processes on machines you reach over SSH.",
                    "topics": [
                        "ps and top: seeing what runs",
                        "kill, jobs and background processes",
                        "Environment variables, PATH and export",
                        "ssh: connecting to another computer securely",
                    ],
                    "terms": [
                        "process", "PID", "signal", "background job", "environment variable",
                        "PATH", "ssh", "host",
                    ],
                    "examples": [
                        "Finding and restarting a stuck process on a customer server",
                        "Adding a personal scripts directory to PATH permanently",
                    ],
                    "demos": [
                        "ssh into a practice server and inspecting it with hostname, ps and top",
                    ],
                    "applications": [
                        "Diagnosing a hung service on a remote machine",
                        "Running a long job in the background over an ssh session",
                    ],
                    "exercises": [
                        "Find and stop a runaway process using ps and kill",
                        "Create, export and unset an environment variable and observe the effect",
                    ],
                    "prerequisites": ["Module 2: text tools and permissions"],
                    "outcomes": [
                        "Inspect running processes and identify resource hogs",
                        "Start, suspend, background and terminate jobs deliberately",
                        "Configure environment variables including PATH",
                        "Open a shell on a remote machine with ssh",
                    ],
                    "lessons": [
                        {
                            "title": "Seeing Running Programs with ps and top",
                            "description": (
                                "Programs in motion become visible: ps aux lists every process with "
                                "owners and IDs, while top shows a live, self-updating view of CPU and "
                                "memory. Learners find one specific process by piping ps into grep, "
                                "preparing for process control in the next lesson."
                            ),
                            "concepts": ["Process listing", "Live resource monitoring"],
                            "topics": [
                                "What a process is: a running program with an ID",
                                "ps aux: every process, every user, full detail",
                                "Finding one process: ps aux | grep bash",
                                "top: the live dashboard sorted by CPU and memory",
                                "The PID as the handle for everything you do to a process",
                            ],
                            "objectives": [
                                "List all running processes with ps aux",
                                "Locate a specific process with ps aux | grep name",
                                "Read a top display and identify the heaviest process",
                            ],
                            "terms": ["process", "PID", "ps", "top"],
                            "examples": [
                                "Finding the PID of a stuck script before stopping it",
                                "Watching CPU usage in top while a heavy command runs",
                            ],
                            "demos": [
                                "ps aux, then ps aux | grep bash, then a live top session with an intentional load running",
                            ],
                            "activities": [
                                "Hunt down five named processes on your machine and record their PIDs",
                            ],
                            "outcome": "The learner can identify any running process and its resource usage on demand.",
                            "hours": 1,
                        },
                        {
                            "title": "Controlling Jobs with kill, Ctrl+Z, bg and fg",
                            "description": (
                                "Control follows sight: kill sends signals to a PID, Ctrl+Z suspends the "
                                "foreground job, bg resumes it in the background, fg brings it back, and "
                                "the ampersand starts detached from the beginning. Learners practice each "
                                "move on harmless sleep jobs."
                            ),
                            "concepts": ["Signals and termination", "Job control"],
                            "topics": [
                                "kill PID and the polite TERM signal",
                                "kill -9 as the last resort and its risks",
                                "Ctrl+Z, bg and fg: suspending and resuming jobs",
                                "Starting a command with & from the start",
                                "jobs: listing the session's background work",
                            ],
                            "objectives": [
                                "Terminate a process politely with kill",
                                "Suspend, background and resume jobs with Ctrl+Z, bg and fg",
                                "Explain when kill -9 is justified and what it skips",
                            ],
                            "terms": ["kill", "signal", "background job", "job control", "SIGTERM"],
                            "examples": [
                                "Suspending a long download and resuming it in the background",
                                "Stopping a script stuck in a loop without killing the terminal",
                            ],
                            "demos": [
                                "Starting sleep 300 &, listing it with jobs, killing it by PID, verifying with ps",
                            ],
                            "activities": [
                                "Run three practice jobs and shepherd each through suspend, background and kill",
                            ],
                            "outcome": "The learner starts, manages and stops processes entirely on purpose.",
                            "hours": 1,
                        },
                        {
                            "title": "Environment Variables and PATH: Settings Every Process Inherits",
                            "description": (
                                "The lesson reveals invisible configuration: environment variables carry "
                                "settings to every program, and PATH decides which file runs when you type "
                                "a bare command name. Learners read variables with echo, set them with "
                                "export and make them permanent in .bashrc."
                            ),
                            "concepts": ["Environment variables", "Command lookup through PATH"],
                            "topics": [
                                "Reading a variable: echo $HOME and echo $PATH",
                                "How bash resolves a typed command name through PATH",
                                "Creating and exporting a session variable",
                                "Making changes permanent by editing .bashrc",
                                "Why command not found is usually a PATH problem",
                            ],
                            "objectives": [
                                "Read and explain environment variables with echo",
                                "Trace how bash finds an executable through PATH",
                                "Add a directory to PATH temporarily and permanently",
                            ],
                            "terms": ["environment variable", "PATH", "export", ".bashrc", "command not found"],
                            "examples": [
                                "Adding a personal scripts directory to PATH so scripts run by name",
                                "Setting EDITOR=nano so other tools open the right editor",
                            ],
                            "demos": [
                                "Dissecting echo $PATH, then export PATH=$PATH:~/bin, then running a script by bare name",
                            ],
                            "activities": [
                                "Put a script directory on your PATH permanently and verify it in a fresh terminal",
                            ],
                            "outcome": "The learner configures their shell environment deliberately instead of tolerating defaults.",
                            "hours": 1,
                        },
                        {
                            "title": "Connecting with ssh: Opening a Shell on Another Computer",
                            "description": (
                                "Remote work arrives: ssh user@host opens an encrypted shell on a "
                                "distant machine. Learners practice the flow against a practice server "
                                "or a second machine, verify the fingerprint prompt on first contact, run "
                                "a single remote command and exit cleanly."
                            ),
                            "concepts": ["Remote shells", "First-connection trust"],
                            "topics": [
                                "What ssh does: an encrypted shell on another machine",
                                "The syntax: ssh username@hostname",
                                "The first-connection fingerprint prompt and what to check",
                                "Running one remote command: ssh user@host date",
                                "Ending the session cleanly with exit",
                            ],
                            "objectives": [
                                "Connect to a remote machine with ssh user@host",
                                "Explain the fingerprint prompt and verify it before accepting",
                                "Run a single remote command without opening a full session",
                            ],
                            "terms": ["ssh", "host", "fingerprint", "remote shell", "encryption"],
                            "examples": [
                                "Checking a service on a customer server without leaving your laptop",
                                "Running date on a remote machine to confirm connectivity",
                            ],
                            "demos": [
                                "ssh into a practice server, running hostname and uptime, then exiting with exit",
                            ],
                            "activities": [
                                "Connect to a practice machine, run three diagnostic commands and log the session output",
                            ],
                            "outcome": "The learner can open and use a shell on a remote machine confidently and safely.",
                            "hours": 1,
                        },
                    ],
                },
            ],
        },
        {
            "title": "Shell Scripting and Automation for Engineers",
            "description": (
                "This module converts command-line knowledge into automation. Learners write their first "
                "bash scripts with shebangs, variables and arguments, add decisions, loops and functions, "
                "validate input and fail safely, then schedule recurring work with cron and capture logs "
                "as evidence. The course project - three documented, scheduled scripts - is built here."
            ),
            "purpose": "Turn command-line knowledge into reliable, scheduled automation an engineer can hand to a customer.",
            "concepts": [
                "Shebangs, executable permission and running scripts",
                "Variables, arguments and output in bash",
                "Conditionals, loops and functions",
                "Input validation and safe failure behavior",
                "cron scheduling and crontab syntax",
                "Logging script output for evidence and handover",
            ],
            "why": "Automation is the payoff of the whole course: work that repeats gets scripted, scheduled and documented.",
            "prerequisites": [
                "Command composition from Module 2",
                "File permissions and chmod +x",
                "Familiarity with a program's inputs and outputs",
            ],
            "objectives": [
                "Write runnable bash scripts with correct shebangs and permissions",
                "Add decisions, loops and functions to scripts",
                "Validate user input and fail with useful messages and exit codes",
                "Schedule scripts with cron and capture their output to log files",
            ],
            "activities": [
                "First-script workshop: hello.sh, sysinfo.sh and a script that greets the caller by argument",
                "Failure clinic: break three scripts on purpose and improve their error messages",
                "Cron practice: schedule a daily marker script and verify its log the next day",
                "Project build lab: assemble, document and schedule the Linux Automation Toolkit",
            ],
            "competencies": [
                "Can write, run and debug a bash script from scratch",
                "Can validate input and handle errors with useful messages",
                "Can schedule and verify recurring work with cron",
                "Can document a script so a colleague can run it without help",
                "Can read cron entries and log files to diagnose what ran and when",
            ],
            "chapters": [
                {
                    "title": "Your First Bash Scripts",
                    "description": (
                        "A script is just saved commands with a first line that says who interprets them. "
                        "This chapter builds hello.sh and beyond: the shebang, chmod +x, variables with "
                        "echo, and arguments that let one script serve many purposes."
                    ),
                    "understand": "Learners will understand how a text file becomes a runnable program that accepts input and produces output.",
                    "why": "Scripts are the smallest possible automation unit and the foundation of the course project.",
                    "topics": [
                        "The shebang line and what it declares",
                        "chmod +x and running with ./script.sh",
                        "Variables and echo for output",
                        "Arguments: $1, $2, $#, $@ and $0",
                        "Command substitution with $()",
                    ],
                    "terms": [
                        "shebang", "executable script", "variable", "echo", "argument",
                        "command substitution",
                    ],
                    "examples": [
                        "hello.sh: three lines that print a greeting",
                        "A script that reports the machine's name and date in five lines",
                    ],
                    "demos": [
                        "Writing, chmodding and running a first script live, from nano to ./hello.sh",
                    ],
                    "applications": [
                        "Saving a repeated setup routine as one runnable file",
                        "Handing a colleague a script instead of a list of instructions",
                    ],
                    "exercises": [
                        "Write and run a script that prints three lines about your machine",
                        "Modify a greeting script to use a name passed as an argument",
                    ],
                    "prerequisites": ["Modules 1 and 2: filesystem, text editing and permissions"],
                    "outcomes": [
                        "Create an executable bash script from an empty file",
                        "Use variables and echo for output",
                        "Pass arguments into a script and use them",
                    ],
                    "lessons": [
                        {
                            "title": "Shebang, chmod +x and Running Your First Script",
                            "description": (
                                "From typed commands to saved program in ten minutes: learners write a "
                                "three-line script in nano, begin it with the shebang line, grant execution "
                                "with chmod +x and run it with ./hello.sh, then diagnose the classic errors "
                                "along the way."
                            ),
                            "concepts": ["Script anatomy", "Making a file executable and running it"],
                            "topics": [
                                "Why saving commands in a file is automation",
                                "The shebang #!/bin/bash as the interpreter line",
                                "chmod +x: granting the execute permission",
                                "Running with ./hello.sh and why the ./ prefix matters",
                                "The classic permission denied error and its fix",
                            ],
                            "objectives": [
                                "Create a script file with a correct shebang",
                                "Make it executable with chmod +x and run it with ./",
                                "Diagnose a permission-denied error on a script",
                            ],
                            "terms": ["shebang", "executable bit", "script", "interpreter"],
                            "examples": [
                                "hello.sh printing a greeting",
                                "A permission-denied failure fixed by chmod +x",
                            ],
                            "demos": [
                                "nano hello.sh, chmod +x hello.sh, ./hello.sh - the full first run, including the failure before the fix",
                            ],
                            "activities": [
                                "Write and run a first script that prints your name and today's date using date",
                            ],
                            "outcome": "The learner can turn any sequence of commands into a runnable script file.",
                            "hours": 1,
                        },
                        {
                            "title": "Storing and Printing Values with Variables and echo",
                            "description": (
                                "Scripts need memory: learners assign variables without spaces around the "
                                "equals sign, read them back with dollar signs, compose messages with echo "
                                "and capture command output with $(), building a small system-information "
                                "script as they go."
                            ),
                            "concepts": ["Variable assignment", "Composing output with echo"],
                            "topics": [
                                "Assignment: NAME=value with no spaces around the equals sign",
                                "Reading values back with $NAME and the quoting rules",
                                "Composing messages with echo",
                                "Capturing command output with $(), such as TODAY=$(date +%F)",
                                "Naming habits that avoid collisions with real commands",
                            ],
                            "objectives": [
                                "Assign and read variables correctly in bash",
                                "Compose output strings with echo and quotes",
                                "Capture a command's output into a variable with $()",
                            ],
                            "terms": ["variable", "echo", "quoting", "command substitution"],
                            "examples": [
                                "Capturing $(date +%F) into a variable for a report header",
                                "A script that greets the current user with $USER",
                            ],
                            "demos": [
                                "Building sysinfo.sh with HOSTNAME=$(hostname) and echo lines for the date and user",
                            ],
                            "activities": [
                                "Write sysinfo.sh that prints the date, the user and the working directory using variables",
                            ],
                            "outcome": "The learner stores, reuses and prints values inside a script without quoting errors.",
                            "hours": 1,
                        },
                        {
                            "title": "Script Arguments: Making One Script Serve Many Uses",
                            "description": (
                                "Arguments turn a fixed script into a tool. Learners read $1 and $2, count "
                                "inputs with $#, reference everything at once with $@ and use $0 in "
                                "messages, then rebuild a greeting script so one file serves any caller."
                            ),
                            "concepts": ["Positional parameters", "Parameterized scripts"],
                            "topics": [
                                "Positional parameters: $1, $2, $3",
                                "$# counting arguments and $@ holding all of them",
                                "Using arguments as filenames in commands",
                                "$0 as the script's own name in usage messages",
                            ],
                            "objectives": [
                                "Pass and read arguments in a script",
                                "Use $# and $@ to handle any number of inputs",
                                "Rewrite a fixed script into a parameterized one",
                            ],
                            "terms": ["positional parameter", "argument", "argument count"],
                            "examples": [
                                "greet.sh Alice producing Hello, Alice",
                                "A backup script that takes its target folder as $1",
                            ],
                            "demos": [
                                "Rebuilding greet.sh to use $1 with a fallback, then calling it with different arguments",
                            ],
                            "activities": [
                                "Adapt a backup script to accept source and destination folders as $1 and $2",
                            ],
                            "outcome": "The learner can parameterize scripts so one file handles many situations.",
                            "hours": 1,
                        },
                    ],
                },
                {
                    "title": "Scripting Logic: Variables, Conditions and Loops",
                    "description": (
                        "Scripts that decide, repeat and reuse are programs. This chapter adds if/else "
                        "tests for conditions, for and while loops for repetition, functions for reuse, "
                        "and - most professionally - input validation that fails safely with useful "
                        "messages instead of silent damage."
                    ),
                    "understand": "Learners will understand how to add decisions, repetition and structure to scripts, and how to make scripts that refuse bad input gracefully.",
                    "why": "An unvalidated script run by cron is an unattended accident waiting to happen.",
                    "topics": [
                        "if/elif/else with test conditions",
                        "for and while loops",
                        "Functions: define once, call anywhere",
                        "Validating arguments and failing safely",
                        "Exit status, $? and meaningful exit codes",
                    ],
                    "terms": [
                        "if statement", "test", "for loop", "while loop", "function",
                        "exit status", "standard error",
                    ],
                    "examples": [
                        "A script that refuses to run without a backup target",
                        "A loop that processes every .log file in a folder",
                    ],
                    "demos": [
                        "Growing a script from fragile to defensive: if checks, a loop and a validation function added live",
                    ],
                    "applications": [
                        "A nightly cleanup script that only touches files that pass a safety check",
                        "A report script that validates its inputs before doing any work",
                    ],
                    "exercises": [
                        "Write a script that exits with an error message when given no arguments",
                        "Convert a copy-paste sequence into a loop that processes a whole folder",
                    ],
                    "prerequisites": ["Chapter 8: first scripts, variables and arguments"],
                    "outcomes": [
                        "Write conditional logic with if/elif/else",
                        "Automate repetition with for and while loops",
                        "Structure scripts with functions",
                        "Validate input and exit early with clear errors",
                    ],
                    "lessons": [
                        {
                            "title": "Decisions in bash: if, else and Testing Conditions",
                            "description": (
                                "Decisions arrive through if, then, elif, else and fi, powered by test "
                                "conditions that compare numbers, strings and file states. Learners write a "
                                "script that changes behavior based on its arguments and on what exists on "
                                "disk."
                            ),
                            "concepts": ["Conditional execution", "File and string tests"],
                            "topics": [
                                "The if then fi skeleton",
                                "Testing strings: -z for empty and = for equality",
                                "Testing numbers: -eq, -lt and -gt",
                                "Testing files: -f exists and -d is a directory",
                                "elif and else for multi-way branches",
                            ],
                            "objectives": [
                                "Write if/elif/else branches in a script",
                                "Choose the right test for strings, numbers and files",
                                "Explain which branch a given input will take",
                            ],
                            "terms": ["if statement", "test", "condition", "branch"],
                            "examples": [
                                "A backup script that refuses when the target folder does not exist",
                                "A greeting that changes by time of day",
                            ],
                            "demos": [
                                "Building check.sh that tests -d on a folder and prints a clear verdict for each branch",
                            ],
                            "activities": [
                                "Write a script that takes a filename and reports whether it exists using if and -f",
                            ],
                            "outcome": "The learner writes scripts that take different paths based on input and machine state.",
                            "hours": 1,
                        },
                        {
                            "title": "Repetition Without Copy-Paste: for and while Loops",
                            "description": (
                                "Loops replace pasted repetition: for walks a list of items, while repeats "
                                "until a condition changes, and do and done frame the body. Learners "
                                "process whole folders in a few lines and learn when each loop type fits."
                            ),
                            "concepts": ["Iteration over lists", "Condition-driven repetition"],
                            "topics": [
                                "for item in list with a do-done body",
                                "Iterating files with for f in *.txt",
                                "while condition: repeating until it flips",
                                "Counting loops with a counter variable",
                                "Choosing between for and while",
                            ],
                            "objectives": [
                                "Write a for loop over an explicit list and over a glob",
                                "Write a while loop that stops on a condition",
                                "Choose the correct loop type for a given task",
                            ],
                            "terms": ["for loop", "while loop", "loop body", "glob"],
                            "examples": [
                                "Renaming every .log file in a folder with a for loop",
                                "A countdown script with while",
                            ],
                            "demos": [
                                "A for f in *.txt loop that echoes and counts each file it processes",
                            ],
                            "activities": [
                                "Write a script that greets every file in a folder by name using a for loop",
                            ],
                            "outcome": "The learner automates any repetitive file operation with the right loop.",
                            "hours": 1,
                        },
                        {
                            "title": "Functions in bash: Define Once, Reuse Everywhere",
                            "description": (
                                "Repeated blocks get names: learners wrap logic into functions with "
                                "parentheses and braces, call them from several places, pass arguments like "
                                "mini-scripts, and split a growing script into readable parts that stay "
                                "maintainable."
                            ),
                            "concepts": ["Function definition", "Reusable structure"],
                            "topics": [
                                "Defining greet() followed by braces, then calling greet",
                                "Function arguments: $1 inside a function",
                                "Returning values through echo and command substitution",
                                "Organizing a script: usage, helper and main functions",
                                "Names that document intent",
                            ],
                            "objectives": [
                                "Define and call functions in a bash script",
                                "Pass arguments into functions",
                                "Restructure a linear script into named functions",
                            ],
                            "terms": ["function", "function call", "helper", "usage function"],
                            "examples": [
                                "A print_error function reused by every failing check",
                                "A usage function that prints help when arguments are missing",
                            ],
                            "demos": [
                                "Refactoring a five-step script into usage(), backup() and report() functions",
                            ],
                            "activities": [
                                "Refactor one of your earlier scripts into at least two named functions",
                            ],
                            "outcome": "The learner structures scripts with functions so they stay readable as they grow.",
                            "hours": 1,
                        },
                        {
                            "title": "Validating Input and Failing Safely: Scripts That Refuse Bad Input",
                            "description": (
                                "Professional scripts protect the user: learners check argument count with "
                                "$#, verify paths before acting, print a usage message, send complaints to "
                                "standard error and exit with meaningful codes - the habits that make "
                                "cron-run scripts trustworthy."
                            ),
                            "concepts": ["Input validation", "Safe failure behavior"],
                            "topics": [
                                "Checking $# before touching anything",
                                "Verifying directories and files exist with -d and -f",
                                "Printing a usage message on bad input",
                                "Writing complaints to standard error with >&2",
                                "Exiting with 0 on success and nonzero on failure",
                            ],
                            "objectives": [
                                "Validate argument count and content before acting",
                                "Emit clear error messages to standard error",
                                "Exit with codes that report success or failure",
                            ],
                            "terms": ["validation", "usage message", "exit code", "standard error"],
                            "examples": [
                                "A cleanup script that refuses to run without an age argument",
                                "Usage output that teaches the caller the correct syntax",
                            ],
                            "demos": [
                                "Adding validation to backup.sh: argument check, -d test, usage message and exit codes",
                            ],
                            "activities": [
                                "Harden one of your scripts so it rejects empty, wrong and dangerous-looking input cleanly",
                            ],
                            "outcome": "The learner writes scripts that refuse bad input loudly and act only on verified data.",
                            "hours": 1.5,
                        },
                    ],
                },
                {
                    "title": "Scheduling and Automation with cron",
                    "description": (
                        "The module and course close with unattended operation. Learners write crontab "
                        "schedules in five fields, log output with timestamps, and build, document and "
                        "schedule the three-script Linux Automation Toolkit as the course project, with a "
                        "plain README for handover (Git-based collaboration follows in the next course)."
                    ),
                    "understand": "Learners will understand how to schedule recurring work, capture its evidence and deliver a documented automation toolkit.",
                    "why": "Scheduled, logged automation is the professional form of every recurring task an FDE inherits from a customer.",
                    "topics": [
                        "cron syntax: minute, hour, day of month, month, weekday",
                        "Editing the crontab with crontab -e and listing with crontab -l",
                        "Redirecting script output to timestamped log files",
                        "The toolkit project: backup, cleanup and report scripts",
                        "Documenting automation for handover with a README",
                    ],
                    "terms": [
                        "cron", "crontab", "daemon", "schedule field", "log file", "timestamp", "README",
                    ],
                    "examples": [
                        "A daily 3 a.m. backup entry and its log line",
                        "A weekly cleanup that prunes old reports",
                    ],
                    "demos": [
                        "Scheduling backup.sh at 3 a.m. daily and reading the next morning's log entry",
                    ],
                    "applications": [
                        "Nightly backup rotation on your own machine",
                        "Weekly report generation delivered to a shared folder",
                    ],
                    "exercises": [
                        "Translate five written schedules into cron syntax and back",
                        "Trace a failed scheduled run using only its log file",
                    ],
                    "prerequisites": ["Chapter 9: scripted logic and validation"],
                    "outcomes": [
                        "Write and install crontab entries for any schedule",
                        "Capture and read script logs with timestamps",
                        "Deliver three documented, scheduled scripts as the course project",
                    ],
                    "lessons": [
                        {
                            "title": "Scheduling by the Clock: cron Syntax and crontab",
                            "description": (
                                "Learners read and write the five cron fields - minute, hour, day of month, "
                                "month and weekday - edit their personal crontab with crontab -e, list it "
                                "with crontab -l and confirm entries by scheduling a marker script that "
                                "fires within a minute."
                            ),
                            "concepts": ["cron schedule syntax", "Personal crontab management"],
                            "topics": [
                                "The five fields of a cron entry",
                                "Stars, lists, ranges and the step slash",
                                "crontab -e to edit and crontab -l to list",
                                "Common schedules: daily at 3, weekly on Monday, every 15 minutes",
                                "The absolute-path habit: cron does not inherit your PATH",
                            ],
                            "objectives": [
                                "Write cron entries for stated schedules",
                                "Install and verify entries with crontab -e and crontab -l",
                                "Explain why cron entries need absolute paths",
                            ],
                            "terms": ["cron", "crontab", "schedule", "daemon"],
                            "examples": [
                                "0 3 * * * as the nightly backup schedule",
                                "*/15 * * * * as the every-fifteen-minutes check",
                            ],
                            "demos": [
                                "crontab -e: adding a one-minute marker entry and watching it fire",
                            ],
                            "activities": [
                                "Schedule a marker script to run within one minute and capture proof of the run",
                            ],
                            "outcome": "The learner can schedule any recurring task with cron and prove that it runs.",
                            "hours": 1,
                        },
                        {
                            "title": "Logging Script Output: Evidence That Automation Ran",
                            "description": (
                                "Unattended scripts must leave evidence. Learners append timestamped output "
                                "to log files with >> and $(date), capture errors with 2>&1, keep logs from "
                                "growing forever, and diagnose a failed run using only the log - the closest "
                                "thing cron gives you to a console."
                            ),
                            "concepts": ["Output logging", "Timestamped evidence"],
                            "topics": [
                                "Redirecting script output: script >> log 2>&1",
                                "Prepending timestamps with $(date +%F) on each line",
                                "Pruning logs so they do not grow forever",
                                "Reading a log to reconstruct what happened overnight",
                                "The empty log as a first clue: did the script even run?",
                            ],
                            "objectives": [
                                "Log a script's output with timestamps to a file",
                                "Capture both output and errors with >> and 2>&1",
                                "Reconstruct a night's activity from a log file alone",
                            ],
                            "terms": ["log file", "timestamp", "2>&1", "log pruning"],
                            "examples": [
                                "A backup log with one timestamped line per night",
                                "Diagnosing a cleanup script that silently skipped a folder",
                            ],
                            "demos": [
                                "Adding logging to backup.sh: a dated line per run, then reading the log back with cat and grep",
                            ],
                            "activities": [
                                "Add timestamped logging to your toolkit scripts and inspect the evidence afterwards",
                            ],
                            "outcome": "The learner's scheduled scripts produce logs that prove what ran, when and with what result.",
                            "hours": 1,
                        },
                        {
                            "title": "The Linux Automation Toolkit: Three Scheduled, Documented Scripts",
                            "description": (
                                "The course project lands: learners assemble backup.sh, cleanup.sh and "
                                "report.sh with validation, logging and comments, schedule all three with "
                                "cron on their own machine, and write a README that lets anyone else run "
                                "the toolkit - the exact shape of a professional automation handover."
                            ),
                            "concepts": ["Project assembly", "Documentation and handover"],
                            "topics": [
                                "backup.sh: copying a folder to a timestamped backup with cp -r",
                                "cleanup.sh: deleting old files with find -mtime, introduced here as the project's one new tool",
                                "report.sh: counting files and reporting disk space with wc, ls -lht and df -h",
                                "Scheduling all three in crontab at staggered times",
                                "Writing the README: purpose, schedule, logs and manual run instructions",
                            ],
                            "objectives": [
                                "Assemble three working, validated scripts",
                                "Schedule all three with cron and verify their logs",
                                "Document the toolkit so a stranger could run it",
                            ],
                            "terms": ["handover", "README", "backup rotation", "scheduled task"],
                            "examples": [
                                "Nightly backup at 3, cleanup at 4 and report at 5, each with its own log",
                                "A README that a customer's IT contact could follow unaided",
                            ],
                            "demos": [
                                "Live assembly: validation, logging and crontab entries for all three toolkit scripts",
                            ],
                            "activities": [
                                "Build, document and schedule the Linux Automation Toolkit on your machine, then verify the first automated run",
                            ],
                            "outcome": "The learner delivers three documented, cron-scheduled scripts and can prove each one runs.",
                            "hours": 2,
                        },
                    ],
                },
            ],
        },
    ],
}
