"""School 5 - Version Control and Collaboration with Git and GitHub."""

from model import ch, mod, course, school

S5 = school(
    num=5,
    name="Version Control and Collaboration with Git and GitHub",
    purpose=(
        "Make Git a reflex: repositories, commits, history, branches, merges, pull requests "
        "and the recovery skills that make mistakes cheap instead of fatal."
    ),
    why=(
        "Every artifact an FDE delivers - code, configuration, prompts, documentation - is "
        "expected to live in version control, and much FDE work is delivered through pull "
        "requests into customer or company repositories. Git fluency is table stakes."
    ),
    prereqs=[4],
    outcomes=[
        "Initialize, commit to and inspect a repository with intentional history.",
        "Branch, merge and resolve conflicts without fear.",
        "Deliver work through pull requests with reviewable commits.",
        "Recover lost work using reflog, reset and revert appropriately.",
    ],
    tools=["Git", "GitHub account", "The learner's portfolio repository from S1"],
    project={
        "name": "Collaborative Repository with Pull Request Workflow",
        "what": "A feature delivered to a shared repository through a branch, a described pull request, review comments addressed, and a clean merge - documented with a workflow diagram in the portfolio.",
        "skills": ["Git fundamentals", "Branching", "Pull request workflow", "Conflict resolution", "Recovery skills"],
    },
    skills=[
        "Git fundamentals", "History and inspection", "Branching and merging",
        "Conflict resolution", "Remote collaboration", "Pull requests and review",
        "Commit hygiene", "Recovery operations", "Repository documentation",
    ],
    courses=[
        course(
            num=1,
            title="Git and Collaborative Development",
            desc=(
                "One course from first commit to professional collaboration: the Git model, "
                "branching, GitHub workflows, and the recovery skills that turn disasters into "
                "ten-minute detours."
            ),
            objectives=[
                "Explain the Git object model well enough to predict what operations do.",
                "Keep a clean, reviewable commit history.",
                "Resolve merge conflicts calmly and correctly.",
                "Deliver changes through pull requests and respond to review.",
                "Recover from the classic Git disasters.",
            ],
            modules=[
                mod(1, "Git Fundamentals", [
                    ch(1, "Why Version Control Exists and How Git Thinks",
                       "Frames the problems version control solves and builds the mental model: snapshots, not deltas; the three areas: working directory, staging, repository.",
                       "Learner can state what is in each of the three areas at any moment.",
                       "Draw the three-area diagram and annotate where five commands move changes.",
                       2.5, ["The problems Git solves", "Snapshots, files and history", "Working directory, staging area, repository", "Why staging exists"]),
                    ch(2, "Repositories, Commits and the Staging Area",
                       "Practices the daily loop: status, add, commit and the message conventions that make history readable.",
                       "Learner commits work in small units with messages that pass a review checklist.",
                       "Convert one large messy change into three well-messaged commits.",
                       2.5, ["Creating and cloning repositories", "The daily status-add-commit loop", "What a commit actually stores", "Messages as future documentation"]),
                    ch(3, "Viewing History and Understanding Changes",
                       "Teaches log, show, diff and the archaeology of finding when and why a change entered the code.",
                       "Learner can find the commit that introduced a line and read its context.",
                       "Trace a planted bug to its introducing commit using log, diff and blame.",
                       2.5, ["log: reading the story", "show and diff: reading a change", "blame without shame", "Searching history for the why"]),
                    ch(4, "Undoing Things Safely",
                       "Covers amend, restore, reset and checkout/switch as recovery tools, with a decision table for which is safe when.",
                       "Learner chooses the correct undo operation for five stated situations.",
                       "Recover from five staged disaster scenarios using the decision table.",
                       3, ["Unstaging vs discarding", "Amend: rewriting the tip", "reset's three modes", "A decision table for undo"]),
                ]),
                mod(2, "Branching and Merging", [
                    ch(1, "Branches: Why and How",
                       "Explains branches as movable labels on commits and why parallel work wants them.",
                       "Learner can create, switch and delete branches and explain what a branch is in one sentence.",
                       "Run a three-branch parallel-work exercise and diagram where each label points.",
                       2.5, ["A branch is a label", "Creating, switching, deleting", "Merging in pictures first", "Branch naming conventions"]),
                    ch(2, "Merging and Resolving Conflicts",
                       "Teaches merge mechanics, fast-forward versus merge commits and a calm, procedural method for conflicts.",
                       "Learner resolves a three-file conflict without losing either side's intent.",
                       "Resolve three seeded conflicts and write what each side intended.",
                       3, ["What a merge commit is", "Fast-forward vs three-way", "The conflict markers, decoded", "A procedure for resolving calmly"]),
                    ch(3, "Branching Workflows Used in Industry",
                       "Covers feature branches, trunk-based development and when each fits, connecting to the pull-request workflow next.",
                       "Learner can choose and defend a branching strategy for a small team scenario.",
                       "Pick a strategy for three team scenarios and defend each choice in the journal.",
                       2, ["Feature branch workflow", "Trunk-based development", "Long-lived branches and their cost", "Choosing by team reality"]),
                ]),
                mod(3, "GitHub and Team Collaboration", [
                    ch(1, "Remotes, Push and Pull",
                       "Connects local work to GitHub: remotes, fetch, pull, push and the origin concept.",
                       "Learner can explain fetch versus pull and push safely to a shared remote.",
                       "Set up two clones, exchange commits and resolve the non-fast-forward rejection.",
                       2.5, ["What a remote is", "fetch vs pull vs clone", "push and its rejections", "origin and upstream"]),
                    ch(2, "Pull Requests and Code Review",
                       "Teaches the pull-request workflow end to end: description, review comments, revisions and the merge decision.",
                       "Learner delivers a change through a described, reviewed pull request.",
                       "Open, describe, review and merge a pull request in the shared exercise repository.",
                       3, ["What a pull request contains", "Writing the description reviewers need", "Giving and taking review comments", "Merging and cleanup"]),
                    ch(3, "Issues, Projects and Repository Documentation",
                       "Covers GitHub issues, labels, projects and the README-plus-docs that make repositories usable by others.",
                       "Learner links work to issues and maintains repository documentation.",
                       "File two issues, link them to commits and complete the repository documentation audit.",
                       2.5, ["Issues as the shared memory", "Labels and projects", "The README contract", "What makes a repository trustworthy"]),
                    ch(4, ".gitignore, Licensing and Repository Hygiene",
                       "Covers what never belongs in a repository, ignore patterns, licenses and the hygiene habits that keep repositories small and safe.",
                       "Learner keeps secrets and junk out of history and can explain license basics.",
                       "Audit a sample repository for ignore gaps, accidental artifacts and missing license.",
                       2.5, ["What never to commit", "Writing ignore patterns", "Licenses in one page", "Keeping history clean and small"]),
                ]),
                mod(4, "Git in Professional Projects", [
                    ch(1, "Commits That Tell a Story",
                       "Practices commit message discipline: imperative subjects, explained bodies and splitting changes so review is possible.",
                       "Learner's history passes a commit-quality audit.",
                       "Rewrite a five-commit messy history into three exemplary commits and note the lessons.",
                       2.5, ["The anatomy of a good message", "One commit, one idea", "Splitting a tangled change", "Rebasing to tell the story"]),
                    ch(2, "Tags, Releases and Versioning Ideas",
                       "Introduces tags, GitHub releases and semantic versioning vocabulary that later CI/CD work builds on.",
                       "Learner can tag, describe and publish a release.",
                       "Tag and publish a release of the S3 converter with release notes.",
                       2, ["Tags as permanent labels", "GitHub releases", "Version numbers that mean something", "What CI/CD will automate later"]),
                    ch(3, "Recovering from Real Git Disasters",
                       "Runs the advanced recovery drills: dropped commits, wrong branch, force-push aftermath and detached heads.",
                       "Learner recovers from the three classic disasters using reflog and a calm method.",
                       "Survive three disaster drills and document the reflog trail for each rescue.",
                       3, ["The reflog is your safety net", "Lost commit recovery drill", "The force-push aftermath", "Detached heads and where commits go"]),
                ]),
            ],
        ),
    ],
)
