# Push the reconciled FDE Academy repo to GitHub (7 December 2026)

This package lands all the work since the last GitHub push (Round 62) onto
GitHub main, bringing the live Vercel site's repository up to date.

## What's in this push

- **Round 63 — Course 5, Module 2 "Basic Problem-Solving Strategies"**:
  all 7 chapters — 14 deliverable files (DOCX + PDF), 35 lesson data files,
  21 figures with 7 manifests, math check 669/669, chapter battery 7/7 — plus
  the worklog entry and the course-map status update.
- **Curriculum planning data that had never been pushed**: `scripts/curriculum`
  (the 18-school skeletons, course definitions, pages, authoring specs),
  site-audit and architecture tooling.
- **A reconcile merge** with the current GitHub main (`74afab4`): the sandbox
  was recycled since the last push and its git history restarted, so the
  workspace and GitHub histories had no common ancestor. The merge keeps
  **every file already on GitHub** (nothing is deleted or overwritten),
  adds all new work on top, and ends as a clean fast-forward — no force
  push, no history rewrite.
- Security hygiene: `.env` is untracked (it was never on GitHub; no
  passwords in it), and GitHub's more complete `.gitignore` is adopted.

## What to do (about a minute)

1. Download and extract this zip; keep all files in the same folder.
2. Windows: double-click `push-to-github.cmd`
   Mac/Linux: run `bash push-to-github.sh`
3. When it asks for credentials, authenticate with your GitHub account
   (`AshfaqAIML`) — a browser window or a personal access token works.

The script (both `.sh` and `.cmd` do the same):

1. verifies the bundle's SHA-256 checksum,
2. finds your existing clone (or makes a fresh read-only one),
3. fetches the latest `main` from GitHub — this also satisfies the
   bundle's prerequisites,
4. applies the bundle and fast-forwards `main` (no force-push, no
   history rewrite),
5. checks the result matches the bundle's recorded head commit exactly,
6. pushes `main` to GitHub. **Vercel redeploys automatically.**

You can pass an existing clone path as an argument, e.g.:
`bash push-to-github.sh /path/to/Forward-Deployment-Engineer`

## Files in this package

| File | Purpose |
| --- | --- |
| `fde-academy-main-2026-12-07.bundle` | The Round 64 commits (`74afab4..main`), full history of the reconciled main |
| `push-to-github.sh` / `push-to-github.cmd` | One-command push scripts (Mac/Linux/Windows) |
| `SHA256SUMS.txt` | Checksums of the bundle and scripts |
| `README.md` | This file |

## If something goes wrong

- *"bundle prerequisites cannot be verified"* — your clone is behind:
  the script fetches `main` from GitHub first, so this only happens if
  GitHub itself was unreachable. Re-run.
- *"fast-forward failed"* — someone pushed to `main` after `74afab4`.
  In that case fetch and merge, or ask for a fresh bundle; do not force-push.
- The push uses normal credentials; nothing is force-pushed, and the
  script aborts if `main` would end up anywhere other than the bundle's
  recorded head commit.
