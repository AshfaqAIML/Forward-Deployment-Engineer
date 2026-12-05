# Push the reconciled FDE Academy repo to GitHub (3 December 2026)

This package reconciles the two halves of the FDE Academy repository and
pushes the result to GitHub, bringing the live Vercel site up to date.

## What happened

The repository had diverged:

- **GitHub (`AshfaqAIML/Forward-Deployment-Engineer`)** had the
  seven-schools course catalogue (merged as PR #1, commit `b532372`), and
  the live site already served it.
- **The local workspace** had 45 unpushed commits: the complete Course 1
  book, the restructure tooling, verification reports, and the worklog.

The two sides were reconciled with a merge commit (`389701f`): every
catalogue/web file is **byte-identical to what is already deployed** (so
the live site does not change), and all 45 local commits are preserved on
top. The result was verified: `sync.py` all green, backend tests
**113/113**, curriculum validator OK, and the catalogue DOM check 44/45
(the single failure is a pre-existing check bug — it fails identically on
the live site — not a regression; details in the worklog Round 55 entry).

## What to do (about a minute)

1. Download and extract this zip anywhere on your computer.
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

## What lands on GitHub

- The 48 commits: Course 1 complete book (DOCX + PDF), chapter
  DOCX/PDFs for modules 1–6, the School A audit reports, restructure
  tooling, the Round 54/55 worklog, and the catalogue integration
  report.
- The reconcile merge commit, which keeps the deployed catalogue (PR #1)
  as the authoritative version of all web files.
- **No changes to the deployed site's behaviour**: `public/index.html`
  after the push is byte-identical to what the live site serves today.

## Files in this package

| File | Purpose |
| --- | --- |
| `fde-academy-main-2026-12-03.bundle` | The 46 commits (97 MB), full history of the reconciled main |
| `push-to-github.sh` / `push-to-github.cmd` | One-command push scripts (Mac/Linux/Windows) |
| `SHA256SUMS.txt` | Checksums of the bundle and scripts |
| `README.md` | This file |

## If something goes wrong

- *"bundle prerequisites cannot be verified"* — your clone is behind:
  the script fetches `main` from GitHub first, so this only happens if
  GitHub itself was unreachable. Re-run.
- *"fast-forward failed"* — someone pushed to `main` after
  `b532372`. In that case fetch and merge, or ask for a fresh bundle;
  do not force-push.
- The push uses normal credentials; nothing is force-pushed, and the
  script aborts if `main` would end up anywhere other than the bundle's
  recorded head commit.
