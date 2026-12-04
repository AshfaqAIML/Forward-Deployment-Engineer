"""School 4 - Command Line, Linux and the Developer Workstation."""

from model import ch, mod, course, school

S4 = school(
    num=4,
    name="Command Line, Linux and the Developer Workstation",
    purpose=(
        "Make the terminal the learner's home: navigation, file operations, permissions, "
        "processes, text tools, shell scripting, scheduled work, and safe work on remote "
        "servers over SSH."
    ),
    why=(
        "Deployment, debugging and customer servers happen on Linux, over SSH, in a terminal. "
        "An FDE who fears the shell cannot diagnose a customer's failing server; one who is "
        "fluent moves and inspects faster than any graphical tool allows."
    ),
    prereqs=[2],
    outcomes=[
        "Navigate and manipulate files entirely from the shell.",
        "Explain users, groups, permissions and sudo on a Linux system.",
        "Chain text tools with pipes to find answers inside logs and files.",
        "Write small bash scripts and schedule them with cron.",
        "Work on a remote Linux machine over SSH and move files to and from it.",
    ],
    tools=["A Linux environment (native, WSL2 or a virtual machine)", "VS Code", "SSH client"],
    project={
        "name": "Server Setup and Backup Script",
        "what": "A documented bash backup script, scheduled with cron, that archives a project directory with a timestamp, logs its actions, and refuses to run without its arguments - plus a server-hardening checklist.",
        "skills": ["Shell fluency", "Permissions", "Scripting", "Cron scheduling", "Remote operations"],
    },
    skills=[
        "Shell navigation and file operations", "Linux permission model",
        "Process management", "Environment variables", "Text processing with pipes",
        "Bash scripting", "Cron scheduling", "SSH remote work", "File transfer",
    ],
    courses=[
        course(
            num=1,
            title="The Shell, Linux and Your Toolkit",
            desc=(
                "A single course that turns terminal avoidance into terminal fluency: "
                "survival commands, Linux concepts, text processing, automation and remote "
                "server work."
            ),
            objectives=[
                "Operate confidently without a file manager.",
                "Apply the Linux permission and process model.",
                "Answer questions about files and logs with chained text tools.",
                "Automate repeated work with scripts and cron.",
                "Administer a remote machine over SSH.",
            ],
            modules=[
                mod(1, "The Command Line Survival Kit", [
                    ch(1, "Why the Command Line: Shells, Terminals and Prompts",
                       "Explains what the shell, terminal and prompt are and why professionals live here, with a first guided session.",
                       "Learner can explain the shell-versus-terminal distinction and run their first commands.",
                       "Complete the first guided shell session and log the commands used.",
                       2, ["The shell as a conversation", "Terminal, shell, prompt", "Commands, arguments, flags", "Why the shell outlives every tool"]),
                    ch(2, "Navigating Files and Directories",
                       "Teaches pwd, ls, cd and the path model - absolute, relative, home and dot directories.",
                       "Learner navigates to any location by path without a file manager.",
                       "Navigate a nested directory tree to 10 targets by absolute and relative paths.",
                       2.5, ["Where am I, what is here", "Paths: absolute and relative", "The home shortcut and dot directories", "Tab completion as a superpower"]),
                    ch(3, "Creating, Moving, Copying and Deleting",
                       "Covers mkdir, touch, cp, mv, rm and the safety habits around deletion that cannot be undone.",
                       "Learner reorganizes a directory tree from the shell with no data loss.",
                       "Reorganize a deliberately messy project tree to a target layout from the shell only.",
                       2.5, ["Making files and directories", "Copy and move semantics", "rm and its permanence", "Safety habits before deletion"]),
                    ch(4, "Getting Help: man, --help and Reading Errors",
                       "Teaches man pages, --help, searching within manuals and reading error messages before searching the web.",
                       "Learner answers an unfamiliar-command question from its manual alone.",
                       "Answer five 'what does this flag do' questions using only man and --help.",
                       2, ["Reading a man page without fear", "The --help convention", "Decoding error messages", "When and how to search beyond"]),
                ]),
                mod(2, "Linux Concepts Every FDE Needs", [
                    ch(1, "Linux, Distributions and Why Servers Run Linux",
                       "Explains what Linux is, the major distributions and why most of the internet's servers run it.",
                       "Learner can name two distributions and explain why Linux dominates servers.",
                       "Identify the distribution and version of the learner's environment and record it.",
                       2, ["One kernel, many distributions", "Ubuntu, Debian, and their kin", "Why servers run Linux", "What a package manager is for"]),
                    ch(2, "Users, Groups, Permissions and sudo",
                       "Teaches the user-group-other and read-write-execute model, chmod, chown and what sudo actually grants.",
                       "Learner can diagnose a permission-denied error and fix it deliberately.",
                       "Diagnose and repair three seeded permission problems, writing the cause of each.",
                       3, ["Reading ls -l like a sentence", "chmod symbols and octal", "Ownership and groups", "sudo: borrowing power, owning risk"]),
                    ch(3, "Processes, Signals and Job Control",
                       "Covers processes, foreground and background jobs, kill signals and finding what is consuming a machine.",
                       "Learner can find, inspect, stop and restart a process on a server.",
                       "Start, background, inspect and terminate a process and log the signal choices.",
                       2.5, ["Every running thing is a process", "ps, top and who is eating the CPU", "Foreground, background and jobs", "kill and the signal vocabulary"]),
                    ch(4, "Environment Variables and Shell Configuration",
                       "Explains environment variables, export, PATH and the shell configuration files that set up every login.",
                       "Learner can add a tool to PATH persistently and explain why it works.",
                       "Install a small tool to a local bin, add it to PATH in the correct file, and verify in a new shell.",
                       2.5, ["Variables that travel to programs", "PATH: where commands come from", "Which config file, when", "Inspecting the environment"]),
                ]),
                mod(3, "Text Processing and Automation at the Command Line", [
                    ch(1, "Viewing and Searching Text: cat, less, grep and wc",
                       "Teaches the daily inspection tools for files and logs, including the search patterns an FDE leans on hourly.",
                       "Learner can find a specific failure inside a large log file in under a minute.",
                       "Answer five questions about a 5,000-line sample log using less, grep and wc only.",
                       2.5, ["cat, head, tail and less", "grep: finding needles", "Counting what you found", "Following a live log"]),
                    ch(2, "Pipes and Redirection: Small Tools, Big Answers",
                       "Teaches the Unix philosophy of chaining small tools with pipes and redirecting output to files.",
                       "Learner can build a pipeline that answers a compound question about data.",
                       "Compose three pipelines combining grep, sort and uniq into answers.",
                       3, ["The philosophy of small tools", "Pipes as conveyor belts", "Redirecting stdout and stderr", "Building an answer in stages"]),
                    ch(3, "Scripting Repetitive Work with Bash",
                       "Turns one-off commands into scripts: shebangs, variables, arguments, conditionals and safe defaults.",
                       "Learner can write a script that takes arguments, checks them and does real work.",
                       "Write a log-summarizer script that takes a log path and reports counts by severity.",
                       3, ["From history to script", "Shebang and execution bits", "Arguments and variables", "Failing safely with set -e"]),
                    ch(4, "Cron: Running Things on a Schedule",
                       "Teaches crontab syntax, schedules and the logging habit that makes scheduled jobs debuggable.",
                       "Learner can schedule, verify and inspect a recurring job.",
                       "Schedule the log summarizer daily and verify it ran by reading its output.",
                       2, ["Why scheduled jobs exist", "The crontab format", "Where output goes (and gets lost)", "Debugging a job that never ran"]),
                ]),
                mod(4, "The Developer Workstation and Remote Servers", [
                    ch(1, "VS Code, the Integrated Terminal and Extensions",
                       "Sets up the editor as a professional cockpit: integrated terminal, language support and settings sync.",
                       "Learner's editor runs, edits and executes Python with linting and formatting.",
                       "Complete the workstation verification: run, lint and format a sample project from VS Code.",
                       2.5, ["One window, whole workflow", "Terminal inside the editor", "Extensions that earn their install", "Settings and dotfiles"]),
                    ch(2, "SSH and Working on Remote Machines",
                       "Teaches connecting to remote servers, keys versus passwords, and the safety habits of shared machines.",
                       "Learner can connect to a remote machine with a key and work there comfortably.",
                       "Generate a key pair, connect to a practice server and run the inspection commands there.",
                       3, ["What SSH actually does", "Keys over passwords", "The known_hosts file", "Working comfortably remotely"]),
                    ch(3, "Moving Files: scp and rsync",
                       "Covers copying files to, from and between machines, with rsync's efficiency and dry-run safety.",
                       "Learner can synchronize a project directory to a server and back safely.",
                       "Sync a project directory to the practice server with rsync and verify a round trip.",
                       2.5, ["scp for quick copies", "rsync for real transfers", "Dry-run first, always", "Excludes and trailing slashes"]),
                    ch(4, "A Safe, Reproducible Workstation Checklist",
                       "Consolidates the school into a workstation-hardening and reproducibility checklist used before every later project.",
                       "Learner can rebuild their toolchain from the checklist on a fresh machine.",
                       "Write the personal workstation setup script and test it top to bottom.",
                       2.5, ["Everything you needed, as a list", "Scripts that rebuild your setup", "What belongs in version control", "The disaster-recovery mindset"]),
                ]),
            ],
        ),
    ],
)
