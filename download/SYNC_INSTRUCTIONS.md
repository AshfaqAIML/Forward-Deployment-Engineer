# Syncing the tested lineage to GitHub — FDE Academy (2026-11-29)

**Goal:** land the verified Round 7–9 work (Vercel serverless adapter, AI
provider hardening, 111/111 test suite, Round 9 doc sync) on
`github.com/AshfaqAIML/Forward-Deployment-Engineer` — currently at
`67b6a70` ("Refactor server initialization logic in server.mjs").

## What's in the package

- `FDE_GitHub_Sync_2026-11-29.zip` — **only the files that differ** from
  GitHub `main` (23 files, all sha256-verified against the tested tree).
- `sync-to-github.cmd` — one command that stages, commits (2 commits) and
  pushes.

## Steps (from your Windows machine)

1. Extract `FDE_GitHub_Sync_2026-11-29.zip` **over** your local clone of
   `Forward-Deployment-Engineer` (right-click → Extract All → choose the
   clone folder → overwrite when asked). It only touches the 23 files above.
2. In the clone root, run:

   ```cmd
   sync-to-github.cmd
   ```

   It fast-forwards to `origin/main`, makes **Commit 1** (backend core),
   **Commit 2** (docs + cleanup: removes the superseded
   `src/server.mjs` and the stray `-remote origin` file), then pushes.

<details>
<summary>Manual equivalent (if you prefer typing it yourself)</summary>

```cmd
git pull --ff-only origin main

git add "download/fde-academy-backend"
git commit -m "Vercel serverless adapter + AI provider hardening (Rounds 7-8)"

git rm --ignore-unmatch "download/fde-academy-backend/src/server.mjs"
git rm --ignore-unmatch -- "-remote origin"
git add README.md .gitignore "download/worklog.md"
git commit -m "Round 9: sync tested lineage to GitHub"

git push origin main
```

</details>

## After the push

Vercel auto-redeploys from GitHub. The deploy will **still return
`FUNCTION_INVOCATION_FAILED` until the two env vars exist** (Project →
Settings → Environment Variables, Production):

| Key | Value |
|---|---|
| `FDE_JWT_SECRET` | `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `DATABASE_URL` | your PostgreSQL connection string (`?sslmode=require` for Neon/Supabase) |

Then one-time: `node src/db/migrate.js up && node src/db/seed.js` against
that `DATABASE_URL`, redeploy, and check
`https://forward-deployment-engineer.vercel.app/api/v1/health` → `{"ok":true}`.
The full runbook is `download/fde-academy-backend/docs/DEPLOYMENT.md` §9c.

## Deliberately NOT in the sync (and why)

| Excluded | Reason |
|---|---|
| `audit-evidence/e2e_*.json` | the copies already on GitHub are the ones consistent with the current build; the sandbox copies are stale evidence |
| `fde_projects/datasets/*.csv` (3) | regenerated synthetic datasets; the GitHub tree is self-consistent with its own copies and swapping them risks breaking the level-3 project exercises |
| `preview/full-app-tour/*.png` | session preview screenshots, not project content |
| `*.zip`, `FDE-Academy-interactive-preview.html` | archives are gitignored; the preview html is byte-identical to `FDE_Academy_Frontend.html` |
| `storage/assets/*`, `storage/books/<uuid>.*` | test-run upload residue; the new backend `.gitignore` keeps them out permanently while tracking the 6 seeded `*_v1.doc` editions |
| `scripts/repo_diff.py`, `round9_*.py` | session-only tooling |
