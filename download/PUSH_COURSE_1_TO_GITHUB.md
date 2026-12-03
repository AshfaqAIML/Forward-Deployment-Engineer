# Push Course 1 to GitHub (3 December 2026)

Course 1 — Computer Literacy and Digital Fundamentals — is complete and
verified. Everything is packed into one zip in this folder:

**`FDE_Academy_Course_1_GitHub_Push_2026-12-03.zip`** (26.9 MB)

## What to do (about a minute)

1. Download and extract the zip anywhere on your computer.
2. Windows: double-click `push-to-github.cmd`
   Mac/Linux: run `bash push-to-github.sh`

The script:

- makes the local git repository with **one commit containing the whole course**,
- creates the GitHub repository `Dar-Ishfaq-1/FDE-Academy-Course-1-Computer-Literacy`
  for you if the GitHub CLI (`gh`) is installed,
- pushes everything: README, course index, checksums, the syllabus and all
  **38 chapters (DOCX + PDF, 76 files, 1,138 PDF pages)**.

Without `gh`, the script asks you to create the repository once at
<https://github.com/new> (Owner `Dar-Ishfaq-1`, Name
`FDE-Academy-Course-1-Computer-Literacy`, Public, **no** README) and then you
simply run it again.

## Why a package instead of a direct push

- The GitHub connection available in this workspace **cannot create
  repositories** (the integration lacks that permission), and it can only
  transfer small text files — not the 32 MB of book binaries.
- The sandbox itself has no GitHub push credentials, and the connected account
  has no access to `AshfaqAIML/Forward-Deployment-Engineer`.
- So the complete, verified course travels as one self-contained package, and
  a single command on your machine lands it on GitHub.

## Want it somewhere else?

Edit the `OWNER` / `REPO` lines at the top of the script (for example
`OWNER=AshfaqAIML`). The target repository must exist and be **empty** (no
README). For a repository that already has files — such as your existing
`Forward-Deployment-Engineer` clone — copy the course folder into the clone
and commit there as before.

## What was verified before packaging

- 76 book files: correct six-module / 38-chapter structure, valid DOCX and
  PDF containers, every file opened and page-counted (1,138 PDF pages total).
- Every chapter has exactly 3 lessons and the full sixteen-part structure,
  including the answer key.
- `SHA256SUMS.txt` inside the package carries the checksum of every file.
