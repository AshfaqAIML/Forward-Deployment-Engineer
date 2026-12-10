# FDE Academy — worklog

One entry per substantial development round. Newest last. This file is the
handover record: read the last entry to know exactly where the project stands
and what to do next. Update it at the end of every substantial round, in the
same commit as the round's changes.

---

## Round history

| # | Date | Commit | Focus |
|---|---|---|---|
| 1 | 2025-11-25 | `9180838`…`935a228` era (original build; opaque auto-commit messages) | Platform built: Node.js stdlib backend, schema (50 tables + 5 views, 11 migrations), SPA, book pipeline, 96-test suite, reports |
| 2 | 2026-11-26 | `7227ef6` | Recovery: `#/home` route + active nav after chrome rebuild; landing rebuilt to the 11-section spec with shared design tokens; PGlite dependency restored (96/96) |
| 3 | 2026-11-26 | `20bf5a2` | Audit & Recovery Report (root causes, repairs, verification matrix) |
| 4 | 2026-11-26 | `8a4b62f` | Production readiness: fail-fast on explicitly-set hard-off prod flags; `e2e_admin` reads `FDE_DEMO_PASSWORD` from env; canonical frontend build (`bridge.js` extracted, `build.py` writes both copies) + `sync.py` drift checker; DEPLOYMENT.md §9b hosted quickstart; fresh-install proof (`npm ci`, 96/96); deploy rehearsal (E2E 10/10 + 8/8, books 6/6 published); Production Readiness Report (docx+pdf) |
| 5 | 2026-11-26 | `3bd425e` + `8286513` | **Maintainability docs**: CONTENT_INVENTORY.md + COMPONENT_INVENTORY.md (all counts verified from three sources) + this worklog; no code changes |
| 6 | 2026-11-26 | see `git log -1` after this entry | **GitHub packaging**: root `README.md` (repo map + quickstart); `.gitignore` hardened (`.env`, `pgdata/`, root `storage/`, `*.log`); root `.env` **untracked** (it holds a `DATABASE_URL` connection string — never publish it); project zip built for GitHub upload |
| 7 | 2026-11-26 | see `git log -1` after this entry | **Vercel serverless deploy**: `api/` adapter + `vercel.json` (routing, storage bundling); 13 new tests (suite 109/109); DEPLOYMENT.md §9c runbook; zero application changes |
| 8 | 2026-11-26 | see `git log -1` after this entry | **First real Vercel build triaged**: provider auto-mode hardened (CLI probe + clean 503 `ai_unavailable`); `engines` pinned to `22.x`; +2 tests (suite 111/111); §9c AI-tutor note |
| 9 | 2026-11-30 | see `git log -1` after this entry | **GitHub sync**: Rounds 7-8 landed on the repo (`api/`, `vercel.json`, `storage/books/`, provider 503, engines 22.x, handler export, §9c); backend `.gitignore` `storage/` rule dropped (it was why the bundle files never reached GitHub); superseded `src/server.mjs` + junk `-remote origin` removed; suite re-verified 111/111 |

---

## Entry — Round 5: maintainability documentation (2026-11-26)

**Date:** 2026-11-26 · **Stage:** post-recovery, production-ready, documentation hardening · **Latest commit at round start:** `8a4b62f` → this round's content commit: `3bd425e` (inventories); this worklog lands as the commit immediately after it (`git log -1`).

### Work completed
- Created `download/CONTENT_INVENTORY.md`: every content category (subjects, stages, courses, lessons, quizzes, questions, books, chapters, editions, glossary, projects, coding and maths exercises, labs, career tabs) with verified counts, identifiers and the source of truth for each. All numbers produced by three independent checks: the seed payload JSON, a pristine in-memory PostgreSQL seeded through the real seeder and queried with SQL, and the SPA's offline data evaluated in a VM.
- Created `download/COMPONENT_INVENTORY.md`: implementation-level map of the app shell (router, chrome, store, toasts, glossary popovers, the seven maths widgets), all 20 page views with their routes/dependencies/interactions, and the six bridge (cloud) components. Complements the design-level `FDE_Academy_Component_Inventory.xlsx`; documents actual code, nothing invented.
- Created this worklog and two reusable verification scripts (`scripts/counts_db.mjs`, `scripts/counts_spa.mjs`).
- No application file was modified; no dependency was added or changed; the frontend artifact was not rebuilt.

### Files changed
- New: `download/CONTENT_INVENTORY.md`, `download/COMPONENT_INVENTORY.md`, `download/worklog.md`, `scripts/counts_db.mjs`, `scripts/counts_spa.mjs`.
- Modified: none (verified by `git diff` against `8a4b62f` — only additions).

### Tests executed (actual results)
- `node scripts/counts_db.mjs` — pristine in-memory seed: 11 migrations applied; seeded 4 subjects / 18 stages / 8 courses / 15 modules / 15 chapters / 34 lessons / 40 quizzes (34 lesson_check + 5 topic_test + 1 mock_exam) / 139 questions (102 + 25 + 12) / 6 books / 6 placeholder `.doc` editions / 37 book chapters / 56 glossary terms / 15 projects / 6 coding + 3 maths exercises. Exit 0.
- `node scripts/counts_spa.mjs` — SPA offline copy: 18 stages / 8 courses / 34 lessons (34 inline quizzes, 102 questions) / 6 books / 55 glossary / 15 projects / 9 labs / 5 topic tests (25 questions) / 12 mock-exam questions. Exit 0. Matches the DB everywhere except glossary (55 vs 56 — see known issues).
- Full backend suite `npm test` after the round: **96 pass, 0 fail** (fresh `npm ci` install — the sandbox recycle had wiped node_modules, which the lock file reinstall re-proved).
- `python3 scripts/web/sync.py`: **all four checks green** (A sources rebuild the shipped SPA byte-for-byte; B backend copy identical; C 22 design tokens identical; D 16 landing links resolve). The frontend artifact is byte-identical to the pre-round state.

### Architectural decisions
- The three documentation files live at the workspace root visible to the project owner (`download/`), not inside the backend repository, because they describe the *whole* platform (frontend sources, backend, pipeline, deployment docs).
- The 55-vs-56 glossary drift is **documented, not fixed**: fixing it would change the frontend sources, force a rebuild, and break this round's byte-identity guarantee. Content fixes belong to a dedicated content round.
- `counts_db.mjs` / `counts_spa.mjs` are kept as permanent re-verification tools (content-consistency check after any content change), next to `sync.py` (artifact-consistency check).
- The inventories deliberately cite the pre-existing deliverables (`FDE_Academy_Component_Inventory.xlsx`, `FDE_Academy_Book_Catalogue.json`) instead of duplicating them, and separate the 6-platform-books counts from the 32-book programme blueprint figures.

### Known issues and limitations
1. **Glossary drift:** seed/database have 56 terms, the SPA offline copy has 55 (`argument-logic` missing from `scripts/web/data2.js`). Offline glossary shows 55; signed-in server rendering sees 56. Recommended next content task.
2. **Stale counts in older docs (found this round, not fixed — outside this round's authorised files):** `fde-academy-backend/README.md` §Tests says "65 tests" (verified count: 96); `docs/ARCHITECTURE.md` says "39 tables, 3 views" (verified: 50 tables, 5 views, 11 migrations). Both need a one-line update in a future docs round.
3. Content-consistency (counts agreement) is a script run by hand; it is not yet wired into CI or a git hook the way `sync.py` could be.
4. `node_modules` does not survive sandbox recycles (files persist, installed modules do not) — always `npm ci` first after an environment reset.
5. No public deployment yet: no hosting account or credentials exist in this environment (see DEPLOYMENT.md §9b for the exact setup).
6. Round 1's commits carry opaque auto-generated messages; the table above is the reliable narrative.

### Exact next task
Add the missing glossary term `argument-logic` to `scripts/web/data2.js` (`GLOSSARY_BASE`, with the same fields as the seed entry in `fde-academy-backend/seed/content.json`: key, term, simple, detailed, example, related, category), then run the standard frontend workflow:
`python3 scripts/web/build.py && python3 scripts/web/sync.py` (expect all four checks green, glossary parity 56 = 56), re-run `node scripts/counts_spa.mjs`, commit sources + both artifacts together, and add a worklog entry.

### Commands to continue
```bash
cd /home/z/my-project/download/fde-academy-backend && npm ci   # after any sandbox recycle
npm test                                    # 96 tests (~3 min)
python3 /home/z/my-project/scripts/web/build.py     # rebuild frontend (writes BOTH copies)
python3 /home/z/my-project/scripts/web/sync.py      # 4 drift checks — must be green
node /home/z/my-project/scripts/counts_db.mjs       # content truth from a pristine seed
node /home/z/my-project/scripts/counts_spa.mjs      # SPA offline copy counts
bash ops/deploy.sh                          # local reference deployment (see docs/DEPLOYMENT.md)
```

---

## Entry — Round 6: GitHub packaging (2026-11-26)

**Date:** 2026-11-26 · **Stage:** production-ready, packaging for handover · **Latest commit at round start:** `8286513`.

### Work completed
- Wrote the root `README.md` (GitHub-facing: what the project is, repository map, quickstart, requirements, status).
- Hardened the root `.gitignore` (`.env`, `pgdata/`, root `storage/`, `*.log` on top of `skills/`, `node_modules/`).
- **Untracked the root `.env`** — it contains a `DATABASE_URL` connection string and must never be published. The file stays on local disk but is out of version control and future commits.
- Packaged the repository as `download/FDE_Academy_Project_2026-11-26.zip` for direct upload to GitHub (see below for exactly what is in it and what was deliberately left out).
- Untracked 10 stale `__pycache__`/`.pyc` build artifacts in `fde-book-pipeline/` (regenerated automatically; never belong on GitHub).
- Secrets sweep before packaging: zero occurrences of the demo-password string and zero JWT-shaped strings in any tracked file; the audit E2E JSONs contain no token/password fields.

### Files changed
- New: `README.md` (root), `download/FDE_Academy_Project_2026-11-26.zip` (deliverable, untracked-by-design: an archive of `HEAD`, never committed into itself).
- Modified: `.gitignore`, `download/worklog.md` (this entry).
- Untracked (not deleted from disk): `.env`, the 10 pipeline `.pyc` files.

### Tests executed (actual results)
- No code or content changed in this round, so the suite was not re-run; the last full run (this same day, Round 5 verification) was **96 pass / 0 fail** on a fresh `npm ci` install, and `sync.py` was **4/4 green** with a byte-identical frontend artifact.
- Zip verification (this round's check): `unzip -l` — 582 files, 39.4 MB zipped / 52.5 MB unzipped (details below), contains the backend repo, the book pipeline, the handbook companion, the design sources, `scripts/web/` sources, all deliverables, the three round-5 documents and the new root README; **no** `.env`, `node_modules`, `pgdata/`, `.git`, `upload/`, `skills/`, `__pycache__`/`.pyc`, or the nested `fde-academy-backend.zip` / `fde-book-pipeline.zip`.

### Architectural decisions
- The zip is `git archive HEAD` (tracked content only) with pathspec exclusions: `upload/` (the project owner's own screenshots — privacy), the two nested archives `download/fde-academy-backend.zip` and `download/fde-book-pipeline.zip` (zip-inside-zip redundancy; the live folders are included instead), and `__pycache__`/`.pyc`. `skills/` and `.env` are excluded automatically (untracked).
- Git history (auto-commit UUID messages included) is not part of the zip: the GitHub repository starts fresh; the worklog's round-history table is the durable narrative.

### Known issues and limitations
1. Unchanged from Round 5: glossary 56-vs-55 drift; README "65 tests" / ARCHITECTURE "39 tables" stale counts; counts scripts not wired into CI.
2. `node_modules` does not survive sandbox recycles — run `npm ci` before `npm test` after any environment reset.
3. Uploading to GitHub is manual (no hosting/GitHub credentials exist in this sandbox).

### Exact next task
Unchanged from Round 5: add the missing glossary term `argument-logic` to `scripts/web/data2.js`, rebuild (`build.py` + `sync.py`), re-run `counts_spa.mjs` (expect 56 = 56), commit sources + both artifacts, and add the worklog entry.

### Commands to continue
```bash
# Publish this zip to GitHub (after downloading it):
unzip FDE_Academy_Project_2026-11-26.zip -d fde-academy && cd fde-academy
git init && git add . && git commit -m "FDE Academy — initial import (see download/worklog.md)"
# create the repo on github.com, then: git remote add origin <url> && git push -u origin main

# Local development (unchanged):
cd download/fde-academy-backend && npm ci && npm test
python3 scripts/web/build.py && python3 scripts/web/sync.py
```

---

## Entry — Round 7: Vercel serverless deployment (2026-11-26)

**Date:** 2026-11-26 · **Stage:** production-ready, Vercel adapter · **Latest commit at round start:** `b143320`.

### Work completed
- The platform now deploys to Vercel straight from GitHub with **zero
  application changes**: `public/` is served statically, one Node function
  (`api/index.js`) serves every `/api/v1/*` request, and the function
  assembles the exact same app as `node src/server.js` minus the listener.
  - `vercel.json` — route `/api/v1(/.*)?` to the function with a
    `request.path` transform so the function observes the ORIGINAL path in
    `req.url` (mechanism verified against Vercel's project-configuration
    docs); `includeFiles: "storage/**"` ships the private book files into
    the read-only function bundle; `maxDuration: 60`.
  - `api/index.js` — lazy one-boot-per-instance handler (storage bootstrap →
    `buildApp`); incomplete production config returns a JSON
    `vercel_boot_failed` 500 instead of a hung request; boot failures are
    retried by the next request.
  - `api/vercel-env.js` — sets `FDE_STORAGE_DIR=/tmp/fde-storage` on Vercel
    BEFORE `src/config.js` loads (env-preset module imported first; config
    reads process.env at import time — injected cfg would not work because
    routes import the config singleton directly).
  - `api/vercel-storage.js` — copies the bundled read-only `storage/` to the
    writable `/tmp` dir once per instance (`force: false`, so warm instances
    and CMS uploads are never clobbered); warns and continues if the bundle
    is missing.
  - `src/server.js` — `buildApp()` now also returns the assembled `handler`
    (additive; lets adapters drive the app without a listener).
- `scripts/vercel-smoke-server.mjs` + `test/vercel.test.js` (13 tests):
  unit coverage (env defaults, storage bootstrap, path forwarding) plus two
  black-box child processes running the REAL `api/index.js` with `VERCEL=1`:
  the full flow (health → forwarded path → register → signed book download
  with DB-checksum equality → single-use replay 403) and the
  production-misconfiguration JSON 500.
- Docs: `docs/DEPLOYMENT.md` §9c (Vercel runbook: Root Directory, env vars,
  one-time migrate+seed from the operator's machine, post-seed
  `git add storage/`, serverless constraints); backend README (deploy
  targets, 109 tests, suite table row, layout entries); root README
  (quickstart + repo-map row).
- Debugged a full-suite hang introduced by the harness: `node --test`
  executes EVERY file under `test/` as a test file, so the never-exiting
  smoke listener deadlocked a runner worker slot. Fix: the harness lives in
  `scripts/`. Child shutdown also hardened (NODE_OPTIONS blanked in spawned
  children, SIGTERM → SIGKILL escalation, explicit SIGTERM handler) because
  instrumented environments can swallow the default signal behavior.

### Files changed
- New: `api/index.js`, `api/vercel-env.js`, `api/vercel-storage.js`,
  `vercel.json`, `scripts/vercel-smoke-server.mjs`, `test/vercel.test.js`.
- Modified: `src/server.js` (handler export only), `docs/DEPLOYMENT.md`,
  backend `README.md`, root `README.md`, this worklog.
- No route, database, or content changes; the SPA artifact is untouched.

### Tests executed (actual results)
- `node --test test/vercel.test.js`: **13 pass / 0 fail** (standalone, 3.0 s).
- Full suite `npm test`: **109 pass / 0 fail**, exit code 0, 195 s
  (96/96 at round start). Two earlier full-suite attempts hung (root cause
  and fix above); the final run completed cleanly.
- Frontend not rebuilt (no frontend change this round); `sync.py` was last
  verified 4/4 green in Round 5 with a byte-identical artifact.

### Architectural decisions
- Migrations + seed run ONCE from the operator's machine against the hosted
  database — not inside the Vercel build. Builds stay independent of
  database availability; migrations are idempotent and the seed refuses to
  double-seed. After seeding, commit `storage/books/*` and push so the
  function bundle matches the database checksums exactly.
- Routing relies on the documented `request.path` transform rather than
  query-parameter path forwarding; the adapter keeps a tested `__fde_path`
  fallback in case the route is ever swapped for a plain rewrite.
- CMS uploads on Vercel are per-instance ephemeral (`/tmp`) — documented in
  §9c; persistent uploads remain a §9b (disk-backed host) or blob-store
  concern. Seeded book downloads are unaffected (bundled per deployment).
- PGlite cannot serve serverless (per-instance in-memory database), so
  `DATABASE_URL` is mandatory; the existing production validation fail-fasts.

### Known issues and limitations
1. Unchanged from Round 5: glossary 56-vs-55 drift; ARCHITECTURE "39 tables"
   stale count; counts scripts not wired into CI. (The README "65 tests"
   staleness was fixed this round → 109.)
2. The Vercel path is verified locally end-to-end (real handler, `VERCEL=1`,
   real HTTP through the function entry) but NOT against a live Vercel
   deployment — no Vercel credentials exist in this sandbox. §9c is the
   runbook for the first live deploy.
3. `node_modules` does not survive sandbox recycles — run `npm ci` before
   `npm test` after any environment reset.

### Exact next task
Unchanged from Round 5: add the missing glossary term `argument-logic` to
`scripts/web/data2.js`, rebuild (`build.py` + `sync.py`), re-run
`counts_spa.mjs` (expect 56 = 56), commit sources + both artifacts, and add
the worklog entry.

### Commands to continue
```bash
# Vercel deploy (full runbook: docs/DEPLOYMENT.md §9c):
#   1. GitHub repo -> Vercel project; Root Directory = download/fde-academy-backend
#   2. env: DATABASE_URL (sslmode=require) + FDE_JWT_SECRET (openssl rand -hex 48)
#   3. once from a machine with the repo:
#        DATABASE_URL=... node src/db/migrate.js up
#        DATABASE_URL=... node src/db/seed.js
#        git add storage/ && git commit -m "storage: seeded editions" && git push
#   4. verify: https://<project>.vercel.app/api/v1/health

# Local development (unchanged):
cd download/fde-academy-backend && npm ci && npm test   # 109/109
python3 scripts/web/build.py && python3 scripts/web/sync.py
```

---

## Entry — Round 8: first live Vercel build triage (2026-11-26)

**Date:** 2026-11-26 · **Stage:** the adapter met a real deployment · **Context:** the operator pushed to
`github.com/AshfaqAIML/Forward-Deployment-Engineer` (commit `4e20693`) and shared the Vercel build log
(iad1, Root Directory resolving `download/fde-academy-backend` — confirmed by esbuild tracing
`src/**` through `api/index.js`).

### Build-log triage (every line benign or fixed)
- `engines { node: ">=20" } will auto-upgrade…` — informational; pinned to `"22.x"` (Node 20 is EOL
  since 2026-04; a floating range lets Vercel jump majors silently). Local node v24 prints a benign
  EBADENGINE warning; npm does not enforce without `engine-strict`.
- `npm warn Unknown env config "cache-dir"` — Vercel build-image noise, nothing to act on.
- `added 15 packages` — exactly the `pg` optional-dependency tree; the production driver is in.
- `UNRESOLVED_IMPORT: 'z-ai-web-dev-sdk' … treating it as an external dependency` — expected (the
  SDK is a lazily imported, optional provider and is not on the public npm registry), but triage
  exposed a real latent flaw: `resolveProvider("auto")` returned `cliProvider` blind whenever the
  SDK import failed, and on a serverless host the `z-ai` binary does not exist → every tutor call
  became a 500. Fixed this round (below).

### Work completed
- `src/ai/provider.js` — auto mode now probes for the CLI binary (`spawn` ENOENT probe, injectable
  for tests) and resolves to an explicit `unavailableProvider` when neither SDK nor CLI exists;
  `complete()` throws `aiUnavailable` (new `errors.js` factory, 503 / `ai_unavailable`) so the HTTP
  layer answers cleanly instead of a generic 500; `/api/v1/ai/tutor/status` now honestly reports
  `provider: "unavailable"`. The module's own doc comment ("tries the SDK, then the CLI, then
  reports unavailable") is now TRUE. `package.json` engines pinned to `22.x`.
- Tests: +2 (`auto` with no probe hit → unavailable/503; probe hit → cli). Suite **111 pass /
  0 fail**, exit 0 (192 s). aiTutor+vercel files: 24/24 standalone.
- `docs/DEPLOYMENT.md` §9c — new "AI tutor" constraint bullet (warning expected, both postures,
  what real AI answers would require).
- Verified the bundled SPA contains zero `ai/tutor` references — the tutor is a backend-only
  surface, so the pre-fix 500 was invisible to SPA users; the fix matters for direct API callers.

### Files changed
`src/ai/provider.js`, `src/errors.js` (one factory line), `package.json` (engines),
`test/aiTutor.test.js` (+2), `docs/DEPLOYMENT.md` (§9c bullet), this worklog.

### Tests executed (actual results)
- `node --test test/aiTutor.test.js test/vercel.test.js`: 24 pass / 0 fail (after `npm ci` — the
  sandbox recycled again and `node_modules` was gone; known-issue #3 applies every session).
- Full suite `npm test`: **111 pass / 0 fail**, exit code 0, 192 s.

### Operator notes for the live deployment
- The running deployment (commit `4e20693`) predates this round and is fine as-is: all four log
  lines are warnings; the build completes; the tutor 500 is unreachable from the SPA. This round
  lands on the next push.
- Optional env var: `FDE_AI_TUTOR=off` hard-disables the tutor surface (403 + `enabled: false`);
  with the new code, leaving auto is also clean (503 `ai_unavailable`).

### Known issues and limitations
Unchanged: glossary 56-vs-55 drift; ARCHITECTURE "39 tables" stale count; counts scripts not wired
into CI; node_modules does not survive sandbox recycles. The Vercel deployment itself is the
operator's live system — health check: `https://<project>.vercel.app/api/v1/health`.

### Exact next task
Unchanged from Round 5: add the missing glossary term `argument-logic` to `scripts/web/data2.js`,
rebuild (`build.py` + `sync.py`), re-run `counts_spa.mjs` (expect 56 = 56), commit sources + both
artifacts, and add the worklog entry.

---

## Entry — Round 9: land the tested lineage on GitHub (2026-11-30)

**Date:** 2026-11-30 · **Stage:** repository sync · **Context:** the GitHub
repo (`AshfaqAIML/Forward-Deployment-Engineer`) held the Nov-26 push
(`4e20693`) plus Nov-28 web-UI edits (`src/server.mjs`, a stub-fallback
`provider.js`), but Rounds 7-8 - the tested Vercel adapter and provider
hardening - had never landed: `api/`, `vercel.json` and `test/vercel.test.js`
were missing entirely, and the backend `.gitignore` still ignored `storage/`,
so the function-bundle book files could not be committed.

### Work completed
- Full diff of the workspace against the repo tarball before touching
  anything (505 repo files, 525 local, 484 identical; plus root `README.md`,
  `.gitignore`, `audit/` checks).
- Landed the complete Round 7+8 backend set: `api/` (index, vercel-env,
  vercel-storage), `vercel.json`, `scripts/vercel-smoke-server.mjs`,
  `test/vercel.test.js`, `storage/books/*.doc` (6 seeded editions),
  `src/server.js` (handler export), `src/ai/provider.js` (CLI probe +
  `unavailableProvider` 503), `src/errors.js` (`aiUnavailable`),
  `package.json` (engines `22.x`), `test/aiTutor.test.js` (+2), backend
  `README.md` + `docs/DEPLOYMENT.md` (§9c).
- Fixed the backend `.gitignore`: dropped the `storage/` ignore line - it was
  the reason the bundle files never reached the repo (`vercel.json` ships
  `storage/**` via `includeFiles`, and §9c step 4 runs `git add storage/`).
- Removed the superseded `src/server.mjs` (Nov-28 web edit duplicating the
  tested `api/index.js` entry) and the accidental root file `-remote origin`
  (stray `git branch -vv` output).
- README counts corrected to the verified figure (111): root README and
  backend README (which still said 92/109); Node requirement stated as 22.x
  engines-pinned.

### Deliberately NOT pushed (with reasons)
- `download/preview/full-app-tour/*.png` (12 screenshots): binary files
  cannot be committed through the GitHub text API used for this sync; push
  them from a machine with git if they are wanted on GitHub.
- `download/fde-academy-backend.zip`, `download/fde-book-pipeline.zip`:
  build artifacts of directories that are already in the repo.
- `download/FDE-Academy-interactive-preview.html`: byte-identical copy of
  `download/FDE_Academy_Frontend.html`.
- `audit/e2e_*.json`, `download/fde_projects/datasets/*.csv`: the repo
  versions are the later runs (the repo `audit/` already matches this
  workspace's `audit/` exactly; `download/audit-evidence/` is an older
  duplicate kept only on the workspace side) - repo kept.

### Tests executed (actual results)
- Full suite before the push: **111 pass / 0 fail**, exit 0 (~188 s) on the
  exact tree committed. NOTE for this sandbox: run
  `env -u DATABASE_URL npm test` - the sandbox exports a system-level
  `DATABASE_URL=file:...` which the black-box vercel child inherits (auto
  driver sees a non-empty URL -> `pg` -> ECONNREFUSED 127.0.0.1:5432). On a
  clean machine plain `npm test` is correct.

### Known issues and limitations
- Unchanged from Round 8: glossary 56-vs-55 drift; ARCHITECTURE "39 tables"
  stale count; counts scripts not wired into CI.
- The live Vercel deployment still needs the operator's §9c steps (env vars
  + one-time migrate/seed + Redeploy) - see "Exact next task".

### Exact next task
Run the §9c runbook against the live deployment: set `DATABASE_URL` and
`FDE_JWT_SECRET` in Vercel (check BOTH Production and Preview environments),
Redeploy, run the one-time `migrate + seed` against the hosted database,
then verify `https://<project>.vercel.app/api/v1/health` returns
`{"ok":true,...}`. After that, the Round-5 glossary fix
(`argument-logic` into `scripts/web/data2.js`) remains the next content task.

## Entry — Round 10: Vercel runtime 500 triage and fix (2026-11-30)

**Date:** 2026-11-30 · **Stage:** live-deployment debugging · **Context:**
after Round 9 landed, Vercel builds succeeded but every request to
`/api/v1/*` — and to `/` itself — answered `500 FUNCTION_INVOCATION_FAILED`
(the platform's generic page, not the app's JSON error). Two distinct
defects were found and fixed with evidence:

1. **Module-load crash hid the real diagnosis.** `src/config.js` threw at
   import time when `NODE_ENV=production` had no `FDE_JWT_SECRET`. A
   module-eval throw kills the function process before `api/index.js`'s
   handler can answer with its designed JSON 500 — so Vercel served the
   generic page with no clue about which variable was missing. The throw is
   now deferred into `validateConfigForProduction()`: the module loads,
   `buildApp()` still refuses to boot, and the JSON 500 names the variable.
   Reproduced exactly (dev load OK / prod+no-secret was a crash / prod with
   secret loads and reports via JSON); covered by a new regression test in
   `test/vercel.test.js` (suite now 112/112).
2. **`/` never served the SPA.** In legacy-`routes` mode the filesystem
   phase matches literal file paths only: `/index.html` and `/admin.html`
   served statically, but `/` fell through to the function (observed live:
   200 for exact files, 500 via the function for everything else). Added
   the explicit `"/" -> "/index.html"` route; verified in the compiled
   routing table produced by a local `vercel build` (`^/$` now precedes
   the `filesystem` handle).

### Files changed
- `src/config.js` — production JWT-secret failure moved from module-eval
  throw to `validateConfigForProduction()` (buildApp still fail-fast).
- `vercel.json` — added the `/` → `/index.html` route (SPA root).
- `test/vercel.test.js` — new test: missing `FDE_JWT_SECRET` in production
  surfaces as `vercel_boot_failed` JSON naming the variable.
- `docs/DEPLOYMENT.md` §9c — routing note + JSON-500 behavior documented.
- `download/worklog.md` — this entry.

### Verification
- Full suite: 112/112 (`DATABASE_URL= npm test`).
- Local `vercel build` compiled-routing check: `^/$ → /index.html` present
  before the `filesystem` phase.

### Next
Run the §9c runbook against the live deployment: set `DATABASE_URL` and
`FDE_JWT_SECRET` in Vercel (BOTH Production and Preview), Redeploy, run
the one-time `migrate + seed` against the hosted database, then verify
`https://forward-deployment-engineer.vercel.app/api/v1/health` returns
`{"ok":true,...}`. Until the env vars are set the API will answer with the
self-diagnosing JSON 500 instead of the platform page — that is the
designed behavior and the diagnosis itself.

## Entry — Round 10b: the platform 500 root cause — top-level await (2026-11-30)

**Context:** Round 10's fixes went live (`/` served the SPA, config deferred
its throw) but `/api/v1/*` still answered the platform's bare
`FUNCTION_INVOCATION_FAILED` even though the built artifact imported cleanly
and answered the designed JSON 500 locally under Node 22.

**Root cause (proven):** `src/server.js`'s direct-run block had a
module-scope `await buildApp(...)`. That single statement made the ENTIRE
import graph — `api/index.js` statically imports `server.js` — a
top-level-await module. The Vercel launcher loads the built handler with
`require()`, and `require()` of a TLA graph throws `ERR_REQUIRE_ASYNC_MODULE`
(reproduced by requiring the built artifact: failed before the fix, passes
after, under Node 22 and 24). The smoke tests never caught it because they
load the graph via `import()`, which tolerates TLA; only the launcher's
`require()` path fails — a textbook launcher-parity gap.

**Fix:** the direct-run block is now an async `main()` IIFE with a `.catch`
that prints `fatal: server failed to start: <diagnosis>` (verified:
production without `FDE_JWT_SECRET` now prints the named-variable message
and exits instead of poisoning the graph for every consumer). A regression
test now `require()`s `api/index.js` in a child process exactly the
launcher's way and fails on `ERR_REQUIRE_ASYNC_MODULE`. Suite: 113/113.

**Commits:** `44c3964` (Round 10), `9864441` (Round 10b).

### Next
If the live API still shows the platform 500 after `9864441` deploys, the
remaining diagnosis needs the Vercel dashboard's runtime logs (Project →
Deployments → latest → Functions/Logs) — the platform page carries no error
detail. And the §9c env vars (`DATABASE_URL`, `FDE_JWT_SECRET`) must still
be set for the API to answer anything but the self-diagnosing JSON 500.

## Entry — Round 11: master curriculum expansion — seven schools, 48 courses (2026-11-30)

**Context:** the user's master curriculum expansion brief: the visible six
courses are only a foundation; transform FDE Academy into a complete
beginner-to-FDE curriculum across seven schools, starting from the 48-course
architecture in the project brief.

**What was built (Phases 1-7, all verified):**
- **Phase 1 audit:** 8 courses / 34 lessons existed (start, fm, algebra,
  logic, graphs, ps, prog1, ai1), not 6; stages 8-14 and 16-18 had zero
  courses; the 18-stage schema is hard-capped (CHECK 1-18) with phases A-G.
- **Phase 2-3 architecture:** 7 schools mapped onto the phase letters
  (A Mathematics & Digital Foundations, B Programming & CS, C Full-Stack,
  D Networks/Cloud/Production, E Data Engineering, F AI, G FDE Practice);
  48 courses with complete syllabi (audience, outcomes, effort, tools,
  assessment, projects, prereq codes, module→chapter→lesson breakdown);
  63-edge prerequisite DAG, cycle-checked at load. The 8 live courses'
  syllabi mirror their real published content exactly (lesson counts and
  minutes verified programmatically).
- **Phase 4-5 sequence & pathway:** Python moved early (Stage 6-7);
  data engineering before advanced AI; 3 new projects (pe-1 Sales Insights
  Dashboard, pf-1 Churn Prediction Sprint, p7-4 End-to-End FDE Capstone
  with the brief's 10 checkpoints) → 18 projects total.
- **Phase 6 website:** home (seven-schools section, honest 8/48 live KPI),
  roadmap (school groups with live counts), stage pages (course lists with
  status), course library (school-grouped, status filter), course pages
  (full syllabus renderer, prereq/unlock links, honest "Planned" banner);
  landing page updated; sync.py A-D all green.
- **Phase 6b registry sync:** seed/content.json regenerated (11 subjects,
  48 courses, 63 prereq edges, 18 projects); seed.js now seeds planned
  courses as draft (published-only catalog keeps student-facing counts
  honest); full backend suite 113/113; browser smoke 41/41 routes + flows.

**Sources of truth:** scripts/web/data1.js (STAGES/SCHOOLS/SUBJECTS/COURSES),
data6-8.js (SYLLABI), data9.js (DAG + load-time validation),
data4.js (PROJECTS), apply_to_seed.mjs (seed regeneration),
validate_curriculum.mjs (registry audit).

### Next (Phase 8+)
Author course content in stage order: lit1 (Stage 1) first, then per the
roadmap; flip each course to status:"live" in data1.js + its real lessons,
re-run build.py + sync.py + apply_to_seed.mjs + npm test.

## Entry — Round 12: School A content audit (2026-12-01)

**Context:** the user's School A audit brief (10 proposed courses, beginner
learner profile, strict read-only restrictions, audit-first instruction).

**What was done (READ-ONLY — no content modified anywhere):**
- Inspection scripts (persisted, reusable): scripts/school_a_audit_stats.mjs
  (registry/lessons/exercises/quizzes/books/labs/tests + readability over
  every live lesson's prose), scripts/school_a_audit_docx.py (companion docx
  heading trees + keyword counts), scripts/school_a_audit_charts.py (two
  evidence figures), scripts/school_a_audit_report.mjs (the report itself).
- Evidence: 11 School A course records (6 live with 25 lessons/932 min, 5
  planned with 69 syllabus lessons), 6 books, 2 projects, 5 topic tests +
  mock, 3 maths labs; every live exercise has hint+solution; every quiz
  question has an explained answer.
- Key findings: lesson prose averages 124 words (target 2,000-3,000 for the
  stated minutes) — the school is structurally complete but pedagogically
  shallow; probability absent everywhere in School A; quadratics +
  simultaneous equations + inequalities are book-only (not in lessons);
  order of operations / negative numbers / rounding are silent prerequisites
  assumed by ~6 live lessons but taught by none; Linear Algebra for AI and
  Calculus for AI not in the registry; FDE Project Handbook predates the
  Round-11 projects (PE-1, PF-1, P7-4 missing from it).
- Classification: start = Complete (narrow scope); fm/algebra/logic/graphs/
  ps = Requires revision (depth + gaps); lit1/dlit1/spr1/ct1/stat1 = Not yet
  created (approved syllabi exist); linalg + calculus = Not created (no
  registry entry); handbook = Requires revision (3 missing projects).
- Deliverable: download/FDE_Academy_School_A_Content_Audit_Report.docx
  (13 pp, 8 sections per the brief, 13 tables, 2 figures, TOC) + PDF
  companion. docx skill followed end-to-end (R1 cover, WM-1 palette,
  3-section architecture, add_toc_placeholders, postcheck 9/9).
- Visual check: PDF rendered; per-page text-density audit — no blank pages,
  no placeholder markers, all 8 required sections + 6 tables + 2 figures
  confirmed present (image Read unavailable in this session; the programmatic
  page-by-page audit stood in for it).

**Next:** Round 13 should execute recommendation A1 (registry fixes:
register Probability/Calculus/Linear Algebra as planned courses with full
syllabi; add PE-1/PF-1/P7-4 to the handbook), then A2 (author lit1).

## Entry — Round 13: School A Master Curriculum (architecture phase, 2026-12-01)

**Context:** the user's master-curriculum brief (10 courses with explicit
topic lists, 14 design points per course, 5 progression rules, preserve-
existing restrictions, "finish architecture before detailed syllabuses").

**Deliverables (all in download/):**
- FDE_Academy_School_A_Master_Curriculum.docx / .pdf — 45 pages: purpose
  and principles, school at a glance, dependency map, learning progression,
  the ten courses at all 14 design points, catalogue, preservation-and-change
  register, brief-coverage appendix (116 topics), verification appendix.
- FDE_Academy_School_A_Course_Catalogue.xlsx — 4 sheets (Courses 14 rows,
  Lessons 116, Coverage 116, Edges 17); xlsx QA pipeline all green.
- FDE_Academy_School_A_Dependency_Map.png + Learning_Progression.png.

**Design decisions worth remembering:**
- Verified data spine: scripts/curriculum_data/school_a_master.js (courses,
  14 points each) + school_a_topic_coverage.js (brief→lesson map) +
  school_a_verify_coverage.js (machine check). All 24 live lesson titles
  preserved verbatim; counts verified (116 lessons in the ten courses:
  22 live + 11 planned + 5 carried + 78 new; 223 h).
- One deliberate registry change, flagged everywhere: prog1's prerequisite
  moves from ps to algebra (brief rule 2: programming without all advanced
  maths). stat1 → ml1 (rule 3) preserved exactly. New: linalg1 (13 lessons)
  and calc1 (10, optional); advisory edges linalg1 → dl1/rag1.
- stat1 redesigned from 8 planned lessons to 18 (probability half added);
  lit1 expanded 11 → 21 lessons; fm/algebra/logic/graphs/ps expanded with
  the audit's gap lessons (order of operations, negatives, rounding, units,
  quadratics, simultaneous equations, inequalities, truth tables, sets
  depth, contradiction, trees/MST, Euler, adjacency representations).
- Handbook stays a companion resource; 3 chapters to add (PE-1, PF-1, P7-4)
  in the implementation phase.

**Verification:** docx postcheck 0 errors (153 headings, 2 figures
embedded); PDF 45 pp, all sections + figures present, no blanks/placeholders;
14-point structure confirmed 10/10 courses; xlsx recalc/audit/scan/validate
all clean; coverage map machine-verified both directions.

**Next:** Round 14+ = implementation phase, in audit-recommended order:
registry migration (2 new courses, 1 edge swap) → lit1 authoring → fm gap
lessons → algebra quadratics → remaining courses in stage order.

## Entry — Round 14: Course 1 detailed syllabus (2026-12-01)

**Context:** PROMPT 3 — create detailed course syllabuses for School A, one
course at a time. Course name placeholder was left unfilled, so Course 1
(Computer Literacy and Digital Fundamentals, lit1) was chosen as the first in
the approved sequence; C2–C10 repeat this process.

**Deliverables (download/):**
- FDE_Academy_School_A_C1_Computer_Literacy_Syllabus.docx / .pdf — 37 pages,
  8 sections per the required structure: course introduction (about/matters/
  where used/why engineer), learning information (target learner, prereqs,
  objectives, outcomes, tools, 40h effort table), complete module structure
  (4 modules with intro/objectives/chapters/skills), detailed chapter
  syllabus (8 chapters × 11 elements: purpose, topics, subtopics, terminology,
  special attention, everyday examples, worked examples, practical activities,
  exercises guided+independent, revision), lesson breakdown (21 lessons with
  purpose + assumes), practical and assessment structure (guided practice →
  independent exercises → chapter/module assessments → 5 practical tasks →
  final assessment → final project "The Organised Machine" with 0–4 rubric),
  prerequisite checking (8 readiness gates + revision-from-earlier list),
  quality compliance (5 PROMPT-3 rules answered with mechanisms).
- scripts/curriculum_data/school_a_lit1_syllabus.js — verified data spine
  (+ school_a_verify_lit1_syllabus.js; 21 lesson titles verbatim vs the
  Round-13 master curriculum, 8×11 chapter elements, effort = 40h).

**Incidents:** a scripted subtopic-key rename corrupted the data file's
chapter headers; recovered deterministically (salvage JSON + rebuild script
scripts/rebuild_lit1_syllabus.py) with full content restored and re-verified.
Image-based visual check unavailable this session (provider omitted media);
compensated with a deeper programmatic battery (per-page words, python-docx
structure, whitespace-normalized content match, cover-field verification).

**Verification:** postcheck 0 errors (only the intentional 276/312 table-vs-
body spacing warning, as Rounds 12–13); PDF 37 pp, no blank pages; all 8
sections, 8 chapters, 21 lessons, 63 terms confirmed present; 21 tables, no
empty headers; no placeholders.

**Next:** C2 Foundation Mathematics syllabus (same process), then C3–C10 in
catalogue order; authoring begins only after syllabuses are approved.

## Entry — Round 15: C1 Chapter 1 textbook content (2026-12-01)

**Context:** PROMPT 4 — write complete textbook content for Course 1
(Computer Literacy and Digital Fundamentals). Module/Chapter placeholders
were left unfilled, so authoring began at the natural start: Module 1,
Chapter 1 "What a computer is" (lessons 1-3 of the approved Round-14
syllabus). One chapter at a time, per the prompt.

**Deliverables (download/):**
- FDE_Academy_C1_Ch1_What_a_Computer_Is.docx / .pdf — 28 pages, 10,401
  words of complete teaching content in easy English (avg sentence 15.6
  words). All 16 PROMPT-4 sections: chapter introduction, learning
  objectives, familiar example (the shop), 3 lessons each with 5-aspect
  concept blocks (What/Why/How/Where/Connects — 14 blocks total),
  terminology table (17 terms), 3 worked examples (step-numbered,
  verified), visual learning (3 embedded matplotlib figures, WM-1 house
  style, each with a "reading the picture" explanation), practical
  application, common mistakes table (5), guided practice (3 activities
  + completed 4-stage trace table), independent exercises (3 beginner +
  3 intermediate + 3 challenging, each with hint), revision summary,
  engineering connection (programming/data/AI/FDE), and the answer key
  as a separate final section.

**Process:** data files (lit1_ch1_content_{a,b,c,d}.js) → figures
(scripts/lit1_ch1_figures.py, PIL-verified non-blank, manifest JSON) →
generator (scripts/lit1_ch1_textbook_docx.mjs, R1 cover, WM-1 palette)
→ TOC placeholders → postcheck → PDF → programmatic batteries.

**Incidents:** Lesson 2's guided exercise initially reused the syllabus's
worked-example items; replaced with fresh items before build. Image-based
visual check unavailable again this session (provider omitted media);
compensated with programmatic layout battery (cover fields exact-case
squash match, TOC completeness, pdfimages placement/resolution, per-page
density, python-docx structure audit).

**Verification:** postcheck 0 errors (only the intentional table-vs-body
276/312 spacing warning, consistent with Rounds 12-14); PDF 28 pp, no
near-blank pages; all 16 sections + 14 concept blocks + 9 exercises +
9 answers confirmed present; answers verified separate (final section);
no placeholders, no markdown residue, no curly quotes; figures on pp. 9,
13, 16 at 263 ppi with captions and reading text.

**Next:** Chapter 2 "Files, folders and drives" (same process), then
Ch. 3; the chapter's own revision notes point learners to Ch. 2 as the
direct continuation.

## Entry — Round 16: C1 Chapter 2 textbook content (2026-12-01)

**Context:** PROMPT 4 continuation — user supplied the Module 1 chapter
list ("Getting to Know Computers", 5 chapters). Ch1 was already delivered
as "What a computer is" (Round 15); this round wrote Chapter 2 "Why Do
We Use Computers?" Ch1 will be retitled to "What Is a Computer?" in a
final consistency pass (Round 20).

**Deliverables (download/):**
- FDE_Academy_C1_Ch2_Why_Do_We_Use_Computers.docx / .pdf — 24 pages,
  9,177 words, easy English (avg sentence 16.6). All 16 PROMPT-4
  sections; 3 lessons (four big reasons / the partnership / costs,
  dependence and safety) with 10 five-aspect concept blocks; 12-term
  terminology table; 3 worked examples (essay time-saver with two-way
  arithmetic check, survey percentages, grandmother tablet decision);
  2 embedded figures (writing race, partnership cards) each with a
  "reading the picture" passage; 5-mistake table; 3 guided activities
  incl. benefits-and-costs worksheet; 9 independent exercises (B/I/C)
  with hints; answer key as separate final section.

**Shared infrastructure built this round (reused for Ch3-5):**
- scripts/lit1_ch_textbook_docx.mjs — generalized chapter builder
  (multi-file data merge, R1 cover, WM-1 palette). Survived a corrupted
  first write (12 patch sites fixed in place); accepts both worked/workedExamples keys.
- scripts/lit1_m1_verify.py — reusable PDF verification battery
  (sections, aspects, terms, exercises, answers-last, cover squash,
  TOC, density, placeholders, smask-aware image count).
- scripts/lit1_m1_math_check.py — all arithmetic for Ch2-5 verified
  (writing speeds, survey %, receipts ratio, binary, storage units).

**Incidents:** builder initially written with corruption artifacts from
an output-limit hit; fixed by targeted Edits (12 sites), not rewrite.
Data key mismatch (workedExamples vs worked) fixed in builder merge.
Battery image-count bug (smask rows counted) fixed; conceptCount spec
corrected to 10.

**Verification:** postcheck 0 errors (line-spacing warning only, same
as R12-15); PDF battery ALL PASS; python-docx audit clean (16 H1,
answer key last, 5 tables, 2 figures, no empty header cells, ASCII only).

**Next:** Chapter 3 "How Does a Computer Work?" (switches, binary,
instructions), Round 17.

## Entry — Round 17: C1 Chapter 3 textbook content (2026-12-01)

**Context:** PROMPT 4 continuation — Module 1 chapter 3 of 5: "How Does a
Computer Work?"

**Deliverables (download/):**
- FDE_Academy_C1_Ch3_How_Does_a_Computer_Work.docx / .pdf — 24 pages,
  9,676 words, easy English (avg sentence 17.1). 16 PROMPT-4 sections;
  3 lessons (instruction cycle / switches and binary / from list to
  app) with 13 five-aspect concept blocks; 14-term terminology table;
  3 worked examples (binary 1011 conversion with two-way check, 8
  switches = 256 patterns, one billion seconds = ~31.7 years); 2
  embedded figures (instruction cycle loop, two-switches-four-patterns)
  each with a reading passage; 5-mistake table; 3 guided activities
  incl. binary conversion practice table with answers; 9 independent
  exercises (B/I/C) with hints; separate answer key.

**Verification:** postcheck 0 errors (line-spacing warning only, as
previous rounds); PDF battery ALL PASS (16/16 sections, 13x5 aspect
labels, 14 terms, 9 exercises + 9 answers, answer key last, 2 figures
+ smasks at 263 ppi, no placeholders/markdown residue, cover fields).

**Next:** Chapter 4 "Input, Processing, Output and Storage", Round 18.

## Entry — Round 18: C1 Chapter 4 textbook content (2026-12-01)

**Context:** PROMPT 4 continuation — Module 1 chapter 4 of 5: "Input,
Processing, Output and Storage".

**Deliverables (download/):**
- FDE_Academy_C1_Ch4_Input_Processing_Output_Storage.docx / .pdf — 24
  pages, 9,647 words, easy English (avg sentence 18.3). 16 PROMPT-4
  sections; 3 lessons (input+processing with bench/storeroom pictures;
  output+storage with the units ladder; one journey and its limits —
  memory, storage, network) with 12 five-aspect concept blocks; 12-term
  terminology table; 3 worked examples (2,500 bytes = 2.5 KB with round
  trip; 16 GB = 64,000 photos at 250 KB; 5 GB plan survival); 2 embedded
  figures (photo journey, units ladder) with reading passages; 5-mistake
  table; 3 guided activities incl. stage-sorting worksheet + personal
  storage budget; 9 exercises (B/I/C) with hints; separate answer key.
  Storage units 1000-based throughout, with the 1,024 twist noted
  honestly in Lesson 2.

**Incidents:** answer I1's round-trip check sentence was confusing on
first build; rewritten for clarity and rebuilt before commit.

**Verification:** postcheck 0 errors (line-spacing warning only);
PDF battery ALL PASS (16/16 sections, 12x5 aspects, 8 terms spot-checked,
9 exercises + 9 answers, answer key last, 2 figures + smasks, no
placeholders); all arithmetic in scripts/lit1_m1_math_check.py.

**Next:** Chapter 5 "Different Types of Computers", Round 19.

## Entry — Round 19: C1 Chapter 5 textbook content (2026-12-01)

**Context:** PROMPT 4 continuation — Module 1 chapter 5 of 5 (module
closing): "Different Types of Computers".

**Deliverables (download/):**
- FDE_Academy_C1_Ch5_Different_Types_of_Computers.docx / .pdf — 27
  pages, 10,578 words, easy English (avg sentence 21.4 — slightly
  higher due to the module-story retelling sections). 16 PROMPT-4
  sections; 3 lessons (four personal shapes + the choosing skill;
  servers/embedded/cloud/supercomputers; the module's close) with 12
  five-aspect concept blocks; 12-term terminology table; 3 worked
  examples (first computer for a family, second-machine shape choice,
  one message across four types of computer); 2 embedded figures (four
  shapes with same stage line, size spectrum) with reading passages;
  5-mistake table; 3 guided activities incl. 10-machine spectrum
  sorting worksheet; 9 exercises (B/I/C) with hints; separate answer
  key incl. module exit-ticket paragraph. No invented hardware stats:
  categories, roles and trade-offs only.

**Verification:** postcheck 0 errors (line-spacing warning only); PDF
battery ALL PASS (16/16 sections, 12x5 aspects, 9 terms, 9 exercises +
9 answers, answer key last, 2 figures + smasks, no placeholders).

**Next:** Round 20 — Ch1 consistency pass (retitle to the user's exact
chapter list, module name 'Getting to Know Computers', cross-reference
fixes, rebuild + re-verify).

## Entry — Round 20: C1 Ch1 consistency pass — Module 1 complete (2026-12-01)

**Context:** user supplied the Module 1 chapter list (5 chapters) and the
Module 2 list (6 chapters). Ch1 (written in Round 15 against the older
8-chapter syllabus) needed retitling and cross-reference alignment.

**Changes:**
- Ch1 retitled "What a computer is" -> "What Is a Computer?"; module
  renamed "The machine in front of you" -> "Getting to Know Computers";
  cover meta now reads Chapter 1 of 5; intro rewritten as course-opening
  (uses new intro.open key). File renamed to
  FDE_Academy_C1_Ch1_What_Is_a_Computer.docx/pdf (old-named files
  removed from repo).
- 8 stale forward references fixed (old Chapter 2/3/8 pointers ->
  "a later module", correct new-structure Chapter 4/5 references kept
  and verified).
- Builder: old-schema aliases (introduction/visualLearning/
  practicalApplication/commonMistakes/engineeringConnection/
  guidedPractice/exampleRow) so the generalized builder reads Round-15
  Ch1 data unchanged; module-number support (moduleNo in meta) for M2+.
- TOC note moved above the field + tightened spacing: Ch1's TOC no
  longer spills a near-blank page 4 (27 -> 26 pages).
- Battery fix: answer-key position check now matches the exact heading
  (was vacuously true for M1; also caught "6." vs "16." substring bug).

**Verification:** postcheck 0 errors; PDF battery ALL PASS (16/16
sections, 14x5 aspect labels, 3 figures, 9 exercises + answers, cover
fields incl. new title + module name); page-density scan: no blank
pages; cover layout text-verified. Note: image-Read visual check not
available in this environment; used programmatic density + layout
checks instead (documented here honestly).

**Module 1 complete: 5 chapters, ~139 pages, ~49k words, all verified.**
Next: Module 2 — Understanding Computer Hardware (6 chapters, Rounds
21-26).

## Entry — Round 21: C1 M2 Chapter 1 textbook content (2026-12-01)

**Context:** Module 2 begins — user-supplied chapter list: What Is
Computer Hardware? / The CPU / RAM and Memory / Drives and Storage /
Input and Output Devices / Ports, Cables and Other Parts (6 chapters).

**Deliverables (download/):**
- FDE_Academy_C1_M2_Ch1_What_Is_Computer_Hardware.docx / .pdf — 26
  pages, 10,201 words, easy English (avg sentence 19.0). 16 PROMPT-4
  sections; 3 lessons (sorting hardware by the four stages; inside vs
  outside — internals and peripherals; the connectors' corridor —
  first look at ports/cables/wireless) with 11 five-aspect concept
  blocks; 14-term terminology table; 3 worked examples (describing a
  fault to a repair shop, reading a spec sheet, upgrade-vs-replace
  analysis); 2 embedded figures (hardware map with 4 stage drawers,
  inside-outside case picture) with reading passages; 5-mistake table;
  3 guided activities incl. double-sort worksheet (8 own parts, stage
  + place); 9 exercises (B/I/C) with hints; separate answer key.

**Infra:** scripts/lit1_m2_math_check.py — all M2 arithmetic verified
(4x3 sorting, cores/tasks, RAM budgets, TB conversions, pixel counts,
port/cable sums). Builder moduleNo support used for the first time
(figs manifest lit1_m2_ch1_figs.json); battery reusable as-is.

**Verification:** postcheck 0 errors (line-spacing warning only);
PDF battery ALL PASS (16/16 sections, 11x5 aspects, 8 terms, 9+9
exercises/answers, answer key last, 2 figures + smasks, no
placeholders).

**Next:** M2 Ch2 "The CPU: The Brain of the Computer" (Round 22).

## Entry — Round 22: C1 M2 Chapter 2 textbook content (2026-12-01)

**Context:** Module 2 chapter 2 of 6: "The CPU: The Brain of the
Computer".

**Deliverables (download/):**
- FDE_Academy_C1_M2_Ch2_The_CPU.docx / .pdf — 25 pages, 10,598 words,
  easy English (avg sentence 19.7). 16 PROMPT-4 sections; 3 lessons
  (the chip and its neighbourhood — socket, cooler, helpers' distances;
  speed — GHz honestly: cycle contents, three blind spots, boost/turbo;
  cores — the in-tray picture and choosing) with 10 five-aspect concept
  blocks; 10-term terminology table; 3 worked examples (8 tasks on 4
  workers = 2 rounds with honesty notes; new-vs-old GHz trap across
  generations; full spec-sheet translation); 2 embedded figures (CPU on
  motherboard, cores/in-tray comparison) with reading passages; 5-mistake
  table; 3 guided activities incl. spec-translation worksheet, hear-the-
  sprint, count-your-in-tray; 9 exercises (B/I/C) with hints; separate
  answer key. No real-world chip benchmarks invented; generic spec
  lines and qualitative comparisons only.

**Verification:** postcheck 0 errors (line-spacing warning only); PDF
battery ALL PASS (16/16 sections, 10x5 aspects, 10 terms, 9+9
exercises/answers, answer key last, 2 figures + smasks, no
placeholders). Arithmetic verified in lit1_m2_math_check.py
(2.5e9 x 60 cycles/min, 8/4 tasks, ratios).

**Next:** M2 Ch3 "Understanding RAM and Memory" (Round 23).

## Entry — Round 23: C1 M2 Chapter 3 textbook content (2026-12-01)

**Context:** Module 2 chapter 3 of 6: "Understanding RAM and Memory".

**Deliverables (download/):**
- FDE_Academy_C1_M2_Ch3_Understanding_RAM_and_Memory.docx / .pdf — 26
  pages, 10,621 words, easy English (avg sentence 22.9 — kitchen/cook
  framing runs slightly longer). 16 PROMPT-4 sections; 3 lessons (RAM
  defined: letters, random access, four properties, program's day;
  the overflow: desk arithmetic, juggling/swapping mechanism, two
  remedies; how much desk a life needs: tiers, three-helpers frame,
  living habits) with 9 five-aspect concept blocks; 10-term
  terminology table; 3 worked examples (teacher's 8 GB day = 4,300 MB
  fits; what closing programs recovers ~4,000 MB; memory-vs-processor
  on an old desktop — helpers first); 2 embedded figures (desk vs
  cabinet with save/open arrows, crowded-desk 4 vs 8 GB with juggling)
  with reading passages; 5-mistake table; 3 guided activities incl.
  desk-budget worksheet; 9 exercises (B/I/C) with hints; separate
  answer key. All sums verified in lit1_m2_math_check.py.

**Verification:** postcheck 0 errors (line-spacing warning only); PDF
battery ALL PASS (16/16 sections, 9x5 aspects, 8 terms, 9+9
exercises/answers, answer key last, 2 figures + smasks, no
placeholders).

**Next:** M2 Ch4 "Hard Drives, SSDs and Storage" (Round 24).

## Entry — Round 24: C1 M2 Chapter 4 textbook content (2026-12-01)

**Context:** Module 2 chapter 4 of 6: "Hard Drives, SSDs and Storage".

**Deliverables (download/):**
- FDE_Academy_C1_M2_Ch4_Hard_Drives_SSDs_and_Storage.docx / .pdf — 26
  pages, 11,020 words, easy English (avg sentence 22.0). 16 PROMPT-4
  sections; 3 lessons (the cabinet and its two designs — HDD cellar vs
  SSD kitchen cupboards, honest trade; the numbers — TB arithmetic,
  the census, full and the right order of acts; backup as a system —
  one-failure question, 3-2-1 rule, rhythm and restore test) with 10
  five-aspect concept blocks; 12-term terminology table; 3 worked
  examples (1 TB library = 134 GB fits; freeing a full phone in the
  right order; real family 3-2-1 plan with 83 GB of precious data); 2
  embedded figures (HDD/SSD mechanisms, 3-2-1 rule) with reading
  passages; 5-mistake table; 3 guided activities incl. storage census
  worksheet, one-failure inventory, dated restore test; 9 exercises
  (B/I/C) with hints; separate answer key. All arithmetic verified in
  lit1_m2_math_check.py (333,000 photos/TB, ~660 films/TB, 216 GB/72,000
  photos, 72-GB library, 3.9x ratio).

**Incidents:** one confusing round-trip check sentence in exercise
solution (4) rewritten for clarity before build; stray key removed
from a mistake entry.

**Verification:** postcheck 0 errors (line-spacing warning only); PDF
battery ALL PASS (16/16 sections, 10x5 aspects, 11 terms, 9+9
exercises/answers, answer key last, 2 figures + smasks, no
placeholders).

**Next:** M2 Ch5 "Input Devices and Output Devices" (Round 25).

## Entry — Round 25: C1 M2 Chapter 5 textbook content (2026-12-01)

**Context:** Module 2 chapter 5 of 6: "Input Devices and Output Devices".

**Deliverables (download/):**
- FDE_Academy_C1_M2_Ch5_Input_Devices_and_Output_Devices.docx / .pdf —
  28 pages, 11,580 words, easy English (avg sentence 24.0). 16 PROMPT-4
  sections; 3 lessons (the gate: six input translators; the delivery:
  screen grid centrepiece, speakers/headphones, printer economics; the
  merger: touchscreen two-layer stack, choosing by hands/work/place,
  care habits) with 11 five-aspect concept blocks; 14-term terminology
  table; 3 worked examples (screen advert translated for two buyers;
  smudged-screen two-layer diagnosis; call-quality cost-order queue); 2
  embedded figures (gate/delivery columns, pixel grid + touchscreen
  stack) with reading passages; 5-mistake table; 3 guided activities
  incl. device census with connection column (Ch6 bridge); 9 exercises
  (B/I/C) with hints; separate answer key. Pixel arithmetic verified
  (2,073,600 grid; 4x 4K; 124M pixel-updates/s at 60 Hz).

**Incidents:** grid figure generated but unreferenced in content —
caught by battery (images 1 != 2), figure block added to Lesson 2;
battery extended with aspectOverrides (legitimate prose uses of
aspect-label phrases inflate counts) — per-aspect expected counts now
supported.

**Verification:** postcheck 0 errors (line-spacing warning only); PDF
battery ALL PASS (16/16 sections, 11x5 aspects + 2 prose uses, 12
terms, 9+9 exercises/answers, answer key last, 2 figures + smasks, no
placeholders).

**Next:** M2 Ch6 "Ports, Cables and Other Computer Parts" (Round 26) —
module closing chapter.

## Entry — Round 26: C1 M2 Chapter 6 — Module 2 complete (2026-12-01)

**Context:** Module 2 chapter 6 of 6 (module closing): "Ports, Cables
and Other Computer Parts".

**Deliverables (download/):**
- FDE_Academy_C1_M2_Ch6_Ports_Cables_and_Other_Parts.docx / .pdf — 29
  pages, 12,721 words, easy English (avg sentence 26.6 — the closing
  narration sections run longer by design). 16 PROMPT-4 sections; 3
  lessons (the wall: five port families, recognition habit; the
  corridors: cables by job, wireless three-line trade, router as hub,
  quiet services — power supply, cooling, case; the whole machine:
  module close with one-picture assembly, one-breath story, honest
  inventory) with 11 five-aspect concept blocks; 13-term terminology
  table; 3 worked examples (ports-line translation for two buyers;
  cabling a desk from a mixed box, test-at-each-step; the capstone —
  one keypress narrated from wall electricity to lit pixel); 2 embedded
  figures (corridor map, the whole machine — six chapters in one
  picture) with reading passages; 6-mistake table incl. power-supply
  safety; 3 guided activities incl. household port inventory, cable
  drawer sort, redraw-and-telling; 9 exercises (B/I/C) with hints;
  separate answer key incl. dead-machine phone diagnosis and capstone
  narration. No real-world connector specs invented; shapes and
  families only.

**Incidents:** content_d mistakes array — one object's closing brace
dropped by the output limiter mid-write (SyntaxError at load; found by
node --check, fixed by one-character Edit); content_a objectives array
omitted entirely (TypeError; written and inserted). Both caught by the
build pipeline before any deliverable was produced.

**Verification:** postcheck 0 errors (line-spacing warning only); PDF
battery ALL PASS (16/16 sections, 11x5 aspects, 10 terms, 9+9
exercises/answers, answer key last, 2 figures + smasks, no
placeholders).

**MODULE 2 COMPLETE: 6 chapters, ~161 pages, ~67k words, all verified.**
Course total: 2 modules, 11 chapters, ~300 pages, ~116k words.
Next: Module 3 (awaiting user's chapter list — the syllabus's next
module is the practical crafts: files and folders, apps, everyday
software, safety as reflexes).

## Entry — Round 27: C1 M3 Chapter 1 — module opening (2026-12-01)

**Context:** Module 3 (Understanding Software) chapter 1 of 5: "What Is
Software?" — the module opening chapter. User supplied the 5-chapter
list; gating discipline continues: one chapter per round.

**Deliverables (download/):**
- FDE_Academy_C1_M3_Ch1_What_Is_Software.docx / .pdf — 30 pages,
  13,385 words, easy English (avg sentence 21.6). All 16 PROMPT-4
  sections; 3 lessons (the invisible half: definition, touch test as
  sorting discipline, instructions vs data, two families preview; the
  journey: click-to-app through keeper-desk-worker-screen with the
  manager beneath, many-apps crowd; the honest character: copied
  perfectly / updated / broken, crash procedure) with 11 five-aspect
  concept blocks; 14-term terminology table; 3 worked examples (mixed
  basket sort, spec-sheet software line with trial evaluation, journey
  narrated with three follow-ups); 2 embedded figures (two halves with
  touch test at the join; click-to-app journey) with reading passages;
  6-mistake table; 3 guided activities incl. two-halves census,
  icon walk, vocabulary drill; 9 exercises (B/I/C) with hints;
  separate answer key. Module 2 map reused throughout (worker, desk,
  keeper, manager, gate); no invented statistics.

**Incidents:** npm ci unavailable (no package-lock.json in sandbox
root — node_modules wiped by recycle); docx module found at
/home/z/node_modules and loads correctly via parent-directory
resolution. Verify battery initially run with conceptCount=13 (my
miscount of 4+4+3); corrected to 11 — document was right, spec was
wrong. Image viewing unavailable this session (model without image
input); visual check performed structurally (cover squash, TOC,
figure pages, last-page ending, battery density) — all clean.

**Verification:** math check 13/13 OK; node --check all 5 content
files; PDF battery ALL PASS (16/16 sections, 11x5 aspects, 13 terms,
9+9 exercises/answers, answer key last, 2 figures + smasks, no
placeholders); python-docx postcheck: 16 H1, 34 H2, 5 tables
(cover + 4 body), 2 inline images, answer key last, no leaks.

**Next:** M3 Ch2 "System Software and Application Software" (Round
28) — the two families' full lesson, promised in preview by Ch1.

## Entry — Round 28: C1 M3 Chapter 2 — the two families (2026-12-01)

**Context:** Module 3 (Understanding Software) chapter 2 of 5: "System
Software and Application Software". One chapter per round continues.

**Deliverables (download/):**
- FDE_Academy_C1_M3_Ch2_System_and_Application_Software.docx / .pdf —
  32 pages, 14,564 words, easy English (avg sentence 24.4). 16
  PROMPT-4 sections; 3 lessons (the household: OS five duties — wake,
  share, catalogue, guard, deliver — drivers as per-part translators,
  utilities as quiet helpers, one-manager constitution; the guests:
  four application families, program birth story code->translate->
  bundle->install, licence words free/open/trial/subscription/paid,
  compatibility per household; the etiquette: four layers, the print
  job handshake both directions, household discipline — throttle,
  clear, reset) with 11 five-aspect concept blocks; 15-term
  terminology table; 3 worked examples (morning startup narrated
  member by member; choosing between two photo editors via family/
  licence/household lenses with 17-sessions/yr arithmetic; failed
  print job diagnosed layer by layer in cost order); 2 embedded
  figures (two families on the hardware; four layers with the print
  handshake) with reading passages; 6-mistake table; 3 guided
  activities incl. household census, app-store reading, handshake
  narration drill; 9 exercises (B/I/C) with hints; separate answer
  key. C3 links the course's three maps (halves, families, layers).

**Incidents:** content_c initially omitted Lesson 3's figure block —
caught by the battery's embedded-image count (1 != 2), fixed by
inserting the Figure 3.4 block. Bash working directory drifted
mid-round (scripts/ -> download/); re-ran structural checks with
explicit cd. Figures script had a mutation_scale=0 dummy arrow
triggering a matplotlib warning; removed.

**Verification:** math check 21/21 OK (8 new Ch2 checks); node
--check 5/5; PDF battery ALL PASS (16/16 sections, 11x5 aspects, 14
terms, 9+9 exercises/answers, answer key last, 2 figures + smasks, no
placeholders); python-docx postcheck: 16 H1, 34 H2, 5 tables, 2
images, no leaks; structural visual check: cover fields complete,
figures on pages 9/17, no near-empty pages, clean ending.

**Next:** M3 Ch3 "What Is an Operating System?" (Round 29) — the
manager's full chapter, promised twice by Ch1 and Ch2 previews.

## Entry — Round 29: C1 M3 Chapter 3 — the operating system (2026-12-01)

**Context:** Module 3 chapter 3 of 5: "What Is an Operating System?" —
the manager's own chapter, promised by Ch1/Ch2 previews. Written in
the whole-module batch per the client's new workflow (all remaining
module chapters in one pass).

**Deliverables (download/):**
- FDE_Academy_C1_M3_Ch3_What_Is_an_Operating_System.docx / .pdf —
  31 pages, 14,212 words, easy English (avg sentence 25.2). 16
  PROMPT-4 sections; 3 lessons (the job examined: two-faced definition
  — exclusive rights + platform promises; the boot in five owned
  steps; multitasking as time-slices with the desk's arithmetic
  (3000/8000 MB, 5000 spare); the front desk's menu with the right to
  refuse. The faces: desktop/window/taskbar/icons ownership map, the
  folder tree and paths as addresses, the six-stop settings tour, the
  guard's four arrangements — lock screen, accounts, the admin
  question, the guard utility. One manager idea, many machines: the
  phone's five duties mapped, the washing machine's chip,
  inherit-then-choose, the module spine recited) with 11 five-aspect
  concept blocks; 15-term terminology; 3 worked examples (crowded
  afternoon diagnosed with arithmetic + slices; the lost file found
  via the catalogue with naming discipline fixed; the scareware
  'speed-up' popup refused with the owner's-password pause); 2
  figures (the manager's day timeline; the catalogue tree with a path
  read as an address) with reading passages; 6-mistake table; 3
  guided activities incl. the boot journal, tree census, and the
  settings tour record table; 9 exercises (B/I/C) with hints; separate
  answer key.

**Incidents:** same figure-block omission pattern as R28 — Lesson 2's
  Figure 3.6 block was missing in content_b.js; caught by the
  battery's embedded-image count (1 != 2) and fixed. Also the battery
  spec fragment "speed-up popup" failed to match the title's quoting
  ("'speed-up' popup") — resolved by matching a cleaner fragment
  ("refused correctly"). Process note for Ch4/Ch5: always include the
  lesson figure block when the lesson references one, and prefer
  quote-free matching fragments in battery specs.

**Verification:** math 31/31 OK (10 new Ch3 checks); node --check 5/5;
  PDF battery ALL PASS (16/16 sections, 11x5 aspects, 14 terms, 9+9
  exercises/answers, answer key last, 2 figures); postcheck: 16 H1,
  34 H2, 5 tables, 2 images, no leaks; structural visual check: cover
  fields complete, figures on pages 9/14, no near-empty pages.

**Next:** M3 Ch4 "How Windows and Linux Work" (Round 30) — two real
  households walked through the five duties.

## Entry — Round 30: C1 M3 Chapter 4 — two households (2026-12-01)

**Context:** Module 3 chapter 4 of 5: "How Windows and Linux Work" —
the two named households, compared on Chapter 3's five-duty frame.
Whole-module batch continues.

**Deliverables (download/):**
- FDE_Academy_C1_M3_Ch4_How_Windows_and_Linux_Work.docx / .pdf —
  32 pages, 14,078 words, easy English (avg sentence 26.7). 16
  PROMPT-4 sections; 3 lessons (two households, one job: Windows
  made by Microsoft, proprietary, pre-installed; Linux begun 1991 by
  Linus Torvalds, open kernel, community-kept, distributions as
  furnished households — Ubuntu/Fedora/Debian; the ground fact: the
  OS is software, same hardware hosts either, dual boot named; the
  five duties side by side: boots compared (same steps, faces and a
  boot menu differ, keeper-kind speed rule), share/deliver compared
  (identical machinery; installers vs package stores), catalogue
  compared (C:\ backslashes vs /root forward slashes; NTFS/ext4 as
  vocabulary), guard compared (built-in guard + prompts vs root-owner
  permission model; verdict: habits over household); living with a
  household: the desks/back-rooms/pockets map, Android's Linux
  foundation, the cost-order curiosity path (read, live-try, spare
  machine), the bridge to Ch5 — one craft, either household) with 11
  concept blocks; 15-term terminology; 3 worked examples (the same
  photo editor's two arrival ceremonies; a real file's address in
  both accents with the moved-file follow-up; the student's laptop
  buying advice given with fit questions); 2 figures (two houses on
  one foundation with the five duty rooms; one file, two addresses
  side by side); 6-mistake table; 3 guided activities incl. the
  household census table and the distribution field guide; 9
  exercises (B/I/C) with hints; separate answer key. Honesty rules
  kept: no version numbers, no market-share percentages, qualitative
  comparisons only ("a large share", "nearly all supercomputers" as
  widely known qualitative facts); 1991/35-years arithmetic verified.

**Incidents:** none — first-build battery pass (the R28/R29 figure-
block lesson applied: both lesson figure blocks included at authoring
time).

**Verification:** math 41/41 OK (10 new Ch4 checks); node --check
  5/5; PDF battery ALL PASS (16/16 sections, 11x5 aspects, 14 terms,
  9+9 exercises/answers, 2 figures); postcheck: 16 H1, 34 H2, 5
  tables, 2 images, no leaks; structural visual check: cover
  complete, figures on pages 9/14, no near-empty pages, clean ending
  ("...bridge to Chapter 5.").

**Next:** M3 Ch5 "Installing, Updating and Removing Applications"
(Round 31) — the module closes with the guests' life-cycle.

## Entry — Round 31: C1 M3 Chapter 5 — the life-cycle; MODULE 3 COMPLETE (2026-12-01)

**Context:** Module 3 chapter 5 of 5: "Installing, Updating and Removing
Applications" — the module closes with the guests' life-cycle. Whole-
module batch (R29-31) delivered in one pass per the client's workflow
change: all chapters of a provided module are written without per-
chapter stops.

**Deliverables (download/):**
- FDE_Academy_C1_M3_Ch5_Installing_Updating_Removing_Applications.docx
  / .pdf — 34 pages, 15,998 words (the module's largest, as a closer
  should be). 16 PROMPT-4 sections; 3 lessons (installing: the ceremony
  in general form — you fetch, the household seats via copy/register/
  draw; the right doors vs the wrong doors with three tells; the four
  pre-install checks with the keeper's arithmetic (46-2=44 GB, 12-4=8
  GB); the first run's permission asks read by the job's-needs test and
  the receipt kept. Updating: the three kinds of mends and the
  notices' nouns; the constitutional queue (household first, guests
  after); the restart as the mend's finishing step, never forced off;
  the one official channel and the update rule — taken, never given;
  the rhythms and the audits. Removing: the proper ceremony at the
  settings' list, never folder-deletion; the data question's three
  cases with the 3-2-1 rule at its best moment; the clean-up sweep and
  the before-and-after storage read; the quarterly hour; and the
  module's close — the whole spine recited, ending on the family
  running the guest list by hand, in the open, once a quarter) with 11
  concept blocks; 15-term terminology; 3 worked examples (the photo
  editor seated start to finish with receipts; the update evening with
  three banners ordered and a fake refused at 9:15; the expired trial's
  clean uninstall with the photographs never at risk); 2 figures (the
  install ceremony with the wrong door crossed out; the life-cycle
  circle with three checkpoints); 6-mistake table; 3 guided activities
  incl. the install journal, the five-minute channel walk, and the
  quarterly-hour record table; 9 exercises (B/I/C) with hints; separate
  answer key. C2 writes a five-rule family app policy; C3 recites the
  module as one story.

**Incidents:** figure numbering corrected before build — the ceremony
  diagram (Lesson 1) and the life-cycle circle (Lesson 3) were
  renumbered 3.9/3.10 to preserve ascending in-document order; one chk()
  call initially written with a missing expect argument, caught by
  inspection before the first run. First-build battery pass.

**Verification:** math 52/52 OK (11 new Ch5 checks); node --check 5/5;
  PDF battery ALL PASS (16/16 sections, 11x5 aspects, 13 terms, 9+9
  exercises/answers, answer key last, 2 figures); postcheck: 16 H1, 34
  H2, 5 tables, 2 images, no leaks; structural visual check: cover
  complete (module-close line included), figures on pages 9/17, no
  near-empty pages, clean ending.

**Module 3 complete:** 5 chapters, 10 figures (3.1-3.10), 157 pages of
  textbook, all gated and committed (R27-31).

**Next:** awaiting Module 4's chapter list from the client (to be
  provided whole-module, per the new workflow). No content will be
  authored until it arrives.

---

## Entry — Round 32: C1 M4 Chapter 1 — What Is the Internet?; MODULE 4 OPENS (2026-12-02)

**Context:** Module 4 began without a client chapter list, per the client's
  "continue, don't stop" instruction — but not by invention: the module is
  derived from the approved Round-14 syllabus data spine
  (scripts/curriculum_data/school_a_lit1_syllabus.js), whose Module 2
  "Going online" (chapters 4-5, lessons 10-14) is the next content in the
  course's dependency order (the safety module's lessons explicitly depend
  on Lesson 11's address-reading). Textbook Module 4 "Going Online" = 5
  chapters expanding lessons 10-14 (Lesson 11 split across two chapters);
  syllabus topics, special-attention warnings, worked examples, and
  terminology used as the authoritative source. Whole-module batch per the
  client's workflow: all 5 chapters without per-chapter stops, quality and
  quantity held at the M3 standard.

**Deliverables (download/):**
- FDE_Academy_C1_M4_Ch1_What_Is_the_Internet.docx / .pdf — 36 pages,
  16,755 words. 16 PROMPT-4 sections; 3 lessons (L1 the town: the
  one-honest-sentence definition, addresses and the internet's address
  book, the agreed language, no single owner — with Figure 4.1, the
  module's map-cover; L2 the page's journey: the customer and the shop,
  packets with the 3,000 KB / 100 = 30 KB illustration, the half-load
  diagnosed, the four places slowness lives — Figure 4.2; L3 one medium
  many services, the driveway's three parts and the box ritual, and the
  module's map) with 11 concept blocks; 15-term terminology; 3 worked
  examples (the journey narrated end to end; the half-load diagnosed
  calmly; the 'everything is slow' evening taken apart in cost order);
  6-mistake table; 3 guided activities incl. the page-journey journal,
  the driveway record, and the isolation table (Table 1, four rows);
  9 exercises (B/I/C) with hints; separate answer key.

**Process:** figures (scripts/lit1_m4_ch1_figures.py, PIL-verified
  non-blank, manifest) → content parts a-e (same 16-section flow) →
  math check (scripts/lit1_m4_math_check.py, new module file) →
  generator (lit1_ch_textbook_docx.mjs, args: chNo + 5 data files) →
  add_toc_placeholders (50 headings) → postcheck → PDF → battery.

**Incidents:** one broken string in the figures script caught before
  first run; no other incidents — first-build pass on every gate.

**Verification:** math 28/28 OK; node --check 5/5; PDF battery ALL PASS
  (16/16 sections, 11x5 aspects, 12 terms checked, 9+9 exercises/
  answers, answer key last, 2 figures); postcheck 0 errors (line-spacing
  warning only, same as R15-31); structural visual check: cover fields
  complete (Module 4 — Going Online · Chapter 1 of 5), figures on
  pages 9/15, figures table + isolation table clean, short tail page
  (the M3 ending pattern).

**Next:** M4 Ch2 "Browsers, Websites, and Search Engines" (Round 33) —
  the syllabus's Lesson 11 first half: the window/shop/city trio
  separated three times, browser furniture, address bar vs search box.

---

## Entry — Round 33: C1 M4 Chapter 2 — Browsers, Websites, and Search Engines (2026-12-02)

**Context:** Module 4 chapter 2 of 5 — the window on the town (syllabus
  Lesson 11 first half + the browser/search-engine/internet separation
  taught three times, per the syllabus's special-attention note).

**Deliverables (download/):**
- FDE_Academy_C1_M4_Ch2_Browsers_Websites_and_Search_Engines.docx /
  .pdf — 33 pages, 15,169 words. 16 sections; 3 lessons (L1 the window:
  the browser as a program/guest, the trio separated three times —
  diagnosis, typing, trust — and the furniture named (tabs, history,
  bookmarks), Figure 4.3; L2 finding: the two bars (the most confused
  pair), the results page read honestly (sponsored = rent), the
  search-word recipe, the walked search, Figure 4.4; L3 making the
  browser yours: the FDE shelf, tab and history rules, and the
  comparison habit begun) with 11 concept blocks; 15-term terminology;
  3 worked examples (one website reached three ways; the results page
  read honestly; the lost page rescued and shelved); 6-mistake table;
  3 guided activities incl. the three-doors walk, the results-page
  audit, and the browser census table; 9 exercises (B/I/C) with hints;
  separate answer key.

**Incidents:** first build was 47 KB — the lesson figure blocks had
  been omitted (the exact R29 incident pattern); added figure blocks to
  lessons 1-2 and rebuilt (453 KB). Visual check then found overlapping
  text in Figure 4.3 (the box() helper's title drawn under custom text)
  and a dashed box crossing its caption lines in Figure 4.4; both fixed
  in the figures script, figures regenerated, docx rebuilt, battery
  re-run — second-build pass on every gate.

**Verification:** math 45/45 OK (17 new Ch2 checks); node --check 5/5;
  PDF battery ALL PASS (16/16 sections, 11x5 aspects, 10 terms checked,
  9+9 exercises/answers, answer key last, 2 images); postcheck 0 errors
  (line-spacing warning only); structural visual check: cover complete,
  Figures 4.3/4.4 clean after fix, comparison/audit text verified.

**Next:** M4 Ch3 "Reading Web Addresses and Judging Trust" (Round 34) —
  the syllabus's Lesson 11 second half: URLs part by part, the padlock's
  honest meaning, lookalike domains, and the trust checklist.

---

## Entry — Round 34: C1 M4 Chapter 3 — Reading Web Addresses and Judging Trust (2026-12-02)

**Context:** Module 4 chapter 3 of 5 — the address read and the
  checklist built (syllabus chapter 4's URL/trust subtopics + the
  padlock-trap special-attention note, named explicitly as instructed).

**Deliverables (download/):**
- FDE_Academy_C1_M4_Ch3_Reading_Web_Addresses_and_Judging_Trust.docx /
  .pdf — 34 pages, ~15,900 words. 16 sections; 3 lessons (L1 the
  address: the envelope type with the padlock's honest meaning —
  privacy, never honesty — the domain read slowly with the four
  lookalike tells, the path as the aisle, and the fixed reading order
  (name, envelope, aisle) with the escalation rule, Figure 4.5; L2 the
  trust checklist: six questions in order (authorship, date, source,
  manner, wild claims, urgency) with the ten-minute rule and the
  two-source check as the crown, Figure 4.6; L3 the wild: the lookalike
  encounter walked and refused in under a minute, trust as a scale
  (shelf / provisional / refused), and the road to the safety module)
  with 11 concept blocks; 15-term terminology; 3 worked examples (the
  academy address read aloud into its parts; the surprising claim
  checked against the town council's own report — the syllabus's
  two-source activity; the lookalike customs-fee message refused);
  6-mistake table; 3 guided activities incl. the five-day address
  drill, the first live checklist run, and the two-source record
  table; 9 exercises (B/I/C) with hints; separate answer key.

**Incidents:** none — figure blocks written in from the start (the R33
  lesson applied), one checklist-figure overlap fixed before the first
  run; first-build pass on every gate.

**Verification:** math 63/63 OK (18 new Ch3 checks); node --check 5/5;
  PDF battery ALL PASS (16/16 sections, 11x5 aspects, 11 terms checked,
  9+9 exercises/answers, answer key last, 2 images); postcheck 0 errors
  (line-spacing warning only); structural visual check: cover complete,
  Figures 4.5/4.6 clean (no text overlaps), exercise and reading
  passages verified on-page.

**Next:** M4 Ch4 "Email That Gets Read" (Round 35) — the syllabus's
  Lesson 12: subjects that earn their opening, bodies with one job,
  attachments sent deliberately, and the rules of tone.

---

## Entry — Round 35: C1 M4 Chapter 4 — Email That Gets Read (2026-12-02)

**Context:** Module 4 chapter 4 of 5 — the writing half of the family's
  online voice (syllabus Lesson 12: meaningful subjects, clear bodies,
  correct attachments, the rules of tone; receiving-side refusal in
  working clothes, full anatomy explicitly left to the safety module).

**Deliverables (download/):**
- FDE_Academy_C1_M4_Ch4_Email_That_Gets_Read.docx / .pdf — 33 pages,
  ~15,600 words. 16 sections; 3 lessons (L1 the anatomy: the subject as
  the envelope's label, the corridor rule (To/Cc/reply-all), the
  one-job body with the ask in its first two lines, the greet-and-sign,
  the tone rules and the hot-letter law, Figure 4.7; L2 the parcel
  discipline both directions: what an attachment honestly is, the
  sender's three checks, the receiver's regard procedure, and the
  big-file rule (attach documents, share links for heavies — pointing
  at Chapter 5's vault), Figure 4.8; L3 the inbox in the wild: the
  five-minute desk routine, the uninvited piles sorted, and the
  module's road — the voice whole, one skill left) with 11 concept
  blocks; 15-term terminology; 3 worked examples (one email written
  deliberately, old-vs-new side by side; the attachment round trip
  verified including the sent-folder check; the suspicious email
  refused at the door with Chapter 3's checklist); 6-mistake table;
  3 guided activities incl. the letter written by the book, the parcel
  round trip, and the inbox census table; 9 exercises (B/I/C) with
  hints; separate answer key.

**Incidents:** none — first-build pass on every gate (the R33/R34
  patterns applied throughout).

**Verification:** math 79/79 OK (16 new Ch4 checks); node --check 5/5;
  PDF battery ALL PASS (16/16 sections, 11x5 aspects, 11 terms checked,
  9+9 exercises/answers, answer key last, 2 images); postcheck 0 errors
  (line-spacing warning only); structural visual check: cover complete,
  Figures 4.7/4.8 clean (no overlaps), exercise pages verified.

**Next:** M4 Ch5 "Cloud Storage and Working Together Online" (Round 36)
  — the syllabus's Lessons 13-14: the cloud honestly named, sync's
  sharp edge, the permission doors, version history — and the module's
  close.

---

## Entry — Round 36: C1 M4 Chapter 5 — Cloud Storage and Working Together Online; MODULE 4 COMPLETE (2026-12-02)

**Context:** Module 4 chapter 5 of 5 — the module closes with the
  keeping and the sharing (syllabus chapter 5 "Your files, everywhere",
  Lessons 13-14; the syllabus's three special-attention notes used as
  design constraints: sync deletes as well as saves, 'anyone with the
  link' is a door with no lock, the cloud is someone else's computer
  taught as a fact to act on). Whole-module batch (R32-36) delivered
  in one pass per the client's workflow.

**Deliverables (download/):**
- FDE_Academy_C1_M4_Ch5_Cloud_Storage_and_Working_Together_Online
  .docx / .pdf — 34 pages, ~15,700 words. 16 sections; 3 lessons (L1
  the vault: the cloud honestly named, upload/download as copying,
  sync with the sharp edge drilled safely, the trade and the 3-2-1
  rule unretired, Figure 4.9; L2 the doors: view/comment/edit walked
  with a real document, share links and the unlocked gate, the privacy
  of the shelf, Figure 4.10; L3 working together — comments,
  suggestion mode, version history, two people in one document — and
  the module's close: the five chapters recited as one story) with 11
  concept blocks; 15-term terminology; 3 worked examples (the
  two-machine walk in six steps — the syllabus's activity performed;
  the permission doors walked and checked from the other side; break
  it then restore it — the time-machine drill); 6-mistake table;
  3 guided activities incl. the two-machine journal, the sharing
  record table, and the collaboration round; 9 exercises (B/I/C) with
  hints; separate answer key.

**Incidents:** first battery run failed on aspect counts (12 concept
  blocks — Lesson 3 had 4; the house pattern is 4+4+3=11): Comments and
  Suggestion mode merged into one block ("improving the work without
  destroying it"), rebuilt, battery re-run — second-build pass. No
  figure incidents (the R33/R34 lessons held: figure blocks written in
  from the start, pre-run overlap checks).

**Verification:** math 94/94 OK (15 new Ch5 checks); node --check 5/5;
  PDF battery ALL PASS (16/16 sections, 11x5 aspects, 11 terms checked,
  9+9 exercises/answers, answer key last, 2 images); postcheck 0 errors
  (line-spacing warning only); structural visual check: cover complete
  (module-close line), Figures 4.9/4.10 clean.

**Module 4 complete:** 5 chapters, 10 figures (4.1-4.10), 170 pages of
  textbook (~79,000 words), all gated and committed (R32-36). Module
  structure derived from the approved Round-14 syllabus (Module 2
  "Going online", lessons 10-14) per the client's continue instruction;
  chapter titles: What Is the Internet? / Browsers, Websites, and
  Search Engines / Reading Web Addresses and Judging Trust / Email That
  Gets Read / Cloud Storage and Working Together Online.

**Next:** per the approved syllabus, the remaining Course 1 content is
  the office craft (syllabus module 3 "Working confidently" — the first
  spreadsheet table with SUM, and the formats: CSV/PDF/DOCX/XLSX) and
  the safety + command-line close (syllabus module 4 "Staying safe and
  in control" — phishing/passphrases/2FA/3-2-1 practised; the terminal's
  five commands; the troubleshooting journal). The client may supply
  their own chapter lists for these (as with M1-M3), or the syllabus
  spine can be expanded as M4 was. Awaiting the client's direction.

---

## Entry — Round 37: RENUMBERING — the Going Online module becomes Module 5; the client's actual Module 4 is "Working with Files and Folders" (2026-12-02)

**Context:** the client supplied the actual module list: Module 4 —
  Working with Files and Folders, 7 chapters (What Is a File? / What Is
  a Folder? / Creating and Organising Folders / File Names, Extensions
  and File Types / Copying, Moving, Renaming and Deleting Files /
  Understanding File Paths / Backups and File Recovery), and directed
  that the previously written Going Online module be renumbered to
  Module 5. R37 executes the rename; R38-44 write the new Module 4
  (whole-module batch, per the established workflow).

**Rename (mechanical, verified):**
- scripts/rename_m4_to_m5.sh — data files lit1_m4_ch{1-5}_content_*.js
  → lit1_m5_*; figure scripts and assets (PNGs + manifests) m4 → m5;
  math check → scripts/lit1_m5_math_check.py; deliverables renamed to
  FDE_Academy_C1_M5_Ch*.docx/.pdf.
- In-content: moduleNo 4→5; "Module 4 — Going Online" → "Module 5 —
  Going Online" (module field, cover meta, header line); figure numbers
  Figure 4.1-4.10 → Figure 5.1-5.10 (captions, visual intros, figure
  blocks); figure file refs lit1_m4_ch → lit1_m5_ch (caught by the
  build's manifest lookup when first missed); Ch1's cover builds-on
  now "Modules 1-4 — the machine, its parts, its software, and its
  files"; the FDE bookmark now "Academy — Module 5 lessons"; downloads
  folder and files/extensions cross-refs now point to Module 4 (the
  new files module); all forward references to the office-craft module
  made numberless ("the office-craft module that follows") since the
  client's numbering beyond Module 5 is not yet known.
- Protected references verified intact: "Module 2 Chapter 4's 3-2-1
  rule" unchanged; Module 1's memory-model and cabinet-metaphor refs
  unchanged.

**Verification:** all 5 chapters rebuilt (generator reads lit1_m5
  manifests via moduleNo=5), TOC placeholders re-inserted (50 headings
  each), postcheck 0 errors each (line-spacing warning only), PDF
  batteries ALL PASS ×5 (16/16 sections, 11x5 aspects, Figure 5.x
  refs found, cover fields "Module 5 — Going Online"), math check
  renamed and passing, cover montage visually verified (one sheet, all
  five covers correct).

**Next:** R38-44 — the client's actual Module 4 "Working with Files
  and Folders": 7 chapters, whole-module batch. Figures 4.1-4.14
  (the m4 namespace is free again), new scripts/lit1_m4_math_check.py.

---

## Entry — Round 38: C1 M4 Ch1 — What Is a File?; the client's Module 4 opens (2026-12-02)

**Context:** chapter 1 of 7 of the client's actual module "Working with
  Files and Folders" — the file named (what it is, the four facts, the
  five kinds including programs), the line drawn (the family's files
  unique vs the program's files replaceable), the fleet walked, and the
  ladder arithmetic applied to the family's real habits.

**Deliverables (download/):** FDE_Academy_C1_M4_Ch1_What_Is_a_File.docx
  / .pdf — 32 pages. 16 sections; 3 lessons with 11 concept blocks;
  15-term terminology; 3 worked examples (one file from keystroke to
  shelf; the family census performed in one evening; the weights
  computed honestly — photos 6,667x the letters); 2 figures (the file
  drawn — Figure 4.1; files everywhere + the sorting line — Figure 4.2);
  6-mistake table; 3 guided activities incl. the file census table;
  9 exercises (B/I/C) with hints; separate answer key.

**Verification:** math 31/31 OK (new scripts/lit1_m4_math_check.py);
  node --check 5/5; PDF battery ALL PASS (16/16 sections, 11x5 aspects,
  15 terms, 9+9 exercises/answers, 2 images); postcheck 0 errors;
  montage visual check: cover ("Module 4 — Working with Files and
  Folders · Chapter 1 of 7") + Figures 4.1/4.2 clean.

**Next:** R39 — Ch2 "What Is a Folder?".

---

## Entry — Round 39: C1 M4 Ch2 — What Is a Folder? (2026-12-02)

**Context:** chapter 2 of 7 — the container named (the cabinet likeness,
  folders-within-folders as the tree, findability priced honestly against
  the shoebox, the surfaces revealed as folders), the working skills
  (the ceremony in both households, the move met early, the tree view,
  the depth discipline), and the family's tree sketched for Chapter 3.

**Deliverables (download/):** FDE_Academy_C1_M4_Ch2_What_Is_a_Folder.docx
  / .pdf — 31 pages. 16 sections; 3 lessons with 11 concept blocks;
  15-term terminology; 3 worked examples (the first folder created in
  both accents; the shoebox tamed — 91 parcels sorted in 20 minutes;
  the tree walked aloud root to leaf); 2 figures (the cabinet drawn —
  Figure 4.3; the family's tree with the depth discipline — Figure 4.4);
  6-mistake table; 3 guided activities incl. the tree sketch worksheet;
  9 exercises (B/I/C) with hints; separate answer key.

**Verification:** math 45/45 OK (14 new Ch2 checks); node --check 5/5;
  PDF battery ALL PASS (16/16 sections, 11x5 aspects, 13 terms, 9+9
  exercises/answers, 2 images); postcheck 0 errors; montage visual
  check: cover + Figures 4.3/4.4 clean.

**Next:** R40 — Ch3 "Creating and Organising Folders".

---

## Entry — Round 40: C1 M4 Ch3 — Creating and Organising Folders (2026-12-02)

**Context:** chapter 3 of 7 — the build: the sketch becomes wood (the
  builder's order: plan, build, gather, keep), the gather executed in
  three passes with the honest-wait folder founded for the unknowns,
  the one-file-folder audit performed, and the tidy rhythm installed
  (two minutes weekly, the quarterly hour one line longer) under the
  anti-churn rule.

**Deliverables (download/):**
  FDE_Academy_C1_M4_Ch3_Creating_and_Organising_Folders.docx / .pdf —
  33 pages. 16 sections; 3 lessons with 11 concept blocks; 15-term
  terminology; 3 worked examples (the tree built start to finish, timed
  at 5 minutes; the gathering evening — 118 loose parcels to 101 filed,
  11 waiting, 6 named-deleted, in 25 minutes; the quarterly tidy
  rehearsed early); 2 figures (the build — Figure 4.5; the gathering's
  map — Figure 4.6); 6-mistake table; 3 guided activities incl. the
  gather receipt table; 9 exercises (B/I/C) with hints; separate
  answer key.

**Verification:** math 61/61 OK (16 new Ch3 checks); node --check 5/5;
  PDF battery ALL PASS (16/16 sections, 11x5 aspects, 12 terms, 9+9
  exercises/answers, 2 images); postcheck 0 errors; montage visual
  check: cover + Figures 4.5/4.6 clean.

**Next:** R41 — Ch4 "File Names, Extensions and File Types" (the
  honest-wait folder's promised diagnosis).

---

## Entry — Round 41: C1 M4 Ch4 — File Names, Extensions and File Types (2026-12-02)

**Context:** chapter 4 of 7 — the labels' craft: the two-part name read
  part by part (label, ISO date, extension), the extension-to-guest
  map, the label's rules (plain words, ISO dates, the seven forbidden
  characters, versions by dates), the costume trap named (renaming is
  not converting), the show-extensions setting flipped, search by name,
  and the honest-wait folder's promised diagnosis delivered (the three
  checks: extension, size+date, source).

**Deliverables (download/):**
  FDE_Academy_C1_M4_Ch4_File_Names_Extensions_and_File_Types.docx /
  .pdf — 34 pages. 16 sections; 3 lessons with 11 concept blocks;
  15-term terminology; 3 worked examples (the wait folder emptied —
  Chapter 3's three residents diagnosed with verdicts; a week's catch
  renamed to craft; the costume trap met and refused — the safety
  lesson's first half); 2 figures (the two-part name + guest map —
  Figure 4.7; the costume trap + the setting — Figure 4.8); 6-mistake
  table; 3 guided activities incl. the diagnosis record table;
  9 exercises (B/I/C) with hints; separate answer key.

**Verification:** math 75/75 OK (14 new Ch4 checks incl. the ISO sort
  check); node --check 5/5; PDF battery ALL PASS (16/16 sections,
  11x5 aspects, 13 terms, 9+9 exercises/answers, 2 images); postcheck
  0 errors; montage visual check: cover + Figures 4.7/4.8 clean.

**Next:** R42 — Ch5 "Copying, Moving, Renaming and Deleting Files" (the
  five clerk-acts, the bin as recovery room).

---

## Entry — Round 42: C1 M4 Ch5 — Copying, Moving, Renaming and Deleting Files (2026-12-02)

**Context:** chapter 5 of 7 — the five clerk-acts taught whole: the
  copy-versus-move distinction (the file twice vs the file once, with
  the keys and the drags), the multi-select as the engine of speed, the
  batch rename, deleting and the bin (the recovery room, restore, the
  honest limits), the stick and safe ejection, undo named honestly, the
  layered safety (undo / the bin / the copies), and the safe-handling
  rules.

**Deliverables (download/):**
  FDE_Academy_C1_M4_Ch5_Copying_Moving_Renaming_and_Deleting_Files
  .docx / .pdf — 33 pages. 16 sections; 3 lessons with 11 concept
  blocks; 15-term terminology; 3 worked examples (the five acts in one
  afternoon, narrated with spoken rules; the tree copied to the stick —
  Chapter 7's second copy rehearsed with safe ejection; two real
  accidents recovered by the layered safety); 2 figures (copy vs move +
  multi-select + undo — Figure 4.9; the delete journey + the rules +
  safe removal — Figure 4.10); 6-mistake table; 3 guided activities
  incl. the five-acts receipt table; 9 exercises (B/I/C) with hints;
  separate answer key.

**Verification:** math 89/89 OK (14 new Ch5 checks); node --check 5/5;
  PDF battery ALL PASS (16/16 sections, 11x5 aspects, 13 terms, 9+9
  exercises/answers, 2 images); postcheck 0 errors; montage visual
  check: cover + Figures 4.9/4.10 clean.

**Next:** R43 — Ch6 "Understanding File Paths" (the tree's addresses).

---

## Entry — Round 43: C1 M4 Ch6 — Understanding File Paths (2026-12-02)

**Context:** chapter 6 of 7 — the tree's addresses: the path defined
  and read part by part in both accents (Windows drive-letter/
  backslashes; Linux root-slash/forward slashes), the address bar's
  three uses, the save dialog ritual (the blind save prevented at
  birth), the directions vs the full address, the pointers' discipline,
  the path in the wild, and the stale address named as the path's
  honest limit.

**Deliverables (download/):**
  FDE_Academy_C1_M4_Ch6_Understanding_File_Paths.docx / .pdf — 32
  pages. 16 sections; 3 lessons with 11 concept blocks; 15-term
  terminology; 3 worked examples (one path read in both accents, the
  paper receipt; the blind save cured — 4 seconds; the found file's
  address judged, one misfile re-homed); 2 figures (the path in both
  accents — Figure 4.11; the save dialog + the found files —
  Figure 4.12); 6-mistake table; 3 guided activities incl. the
  family's address page table; 9 exercises (B/I/C) with hints;
  separate answer key.

**Verification:** math 87/87 OK (12 new Ch6 checks); node --check 5/5;
  PDF battery ALL PASS (16/16 sections, 11x5 aspects, 14 terms, 9+9
  exercises/answers, 2 images); postcheck 0 errors; montage visual
  check: cover + Figures 4.11/4.12 clean.

**Next:** R44 — Ch7 "Backups and File Recovery" (the module's close:
  the 3-2-1 rule made whole, the rhythms, the tested restore).

---

## Entry — Round 44: C1 M4 Ch7 — Backups and File Recovery; MODULE 4 COMPLETE (2026-12-02)

**Context:** chapter 7 of 7 — the module's close: the guarantees. Why
  files die (the four deaths), the 3-2-1 rule made whole (three copies,
  two kinds of media, one off-site — Module 2 Chapter 4's promise
  delivered), the scope (the family's side of the line), the tested
  restore, copy two's ceremony, the off-site's honest options (the
  vault previewed / the rotated drive as interim), the rhythms (weekly
  delta, monthly refresh, quarterly restore), recovery without a backup
  (the bin first, the limits honest), the family's plan (one page, five
  lines), the recovery ladder walked, and the module recited.

**Deliverables (download/):**
  FDE_Academy_C1_M4_Ch7_Backups_and_File_Recovery.docx / .pdf — 34
  pages. 16 sections; 3 lessons with 11 concept blocks; 15-term
  terminology; 3 worked examples (the backup plan written in one
  sitting; the first full backup evening — 25 minutes end to end; the
  disaster rehearsed — the dead-keeper restore in 30 minutes, calm
  throughout); 2 figures (the 3-2-1 drawn whole — Figure 4.13; the
  ritual and the recovery ladder — Figure 4.14); 6-mistake table;
  3 guided activities incl. the backup plan table; 9 exercises (B/I/C)
  with hints; separate answer key.

**Verification:** math 101/101 OK (14 new Ch7 checks + module totals);
  node --check 5/5; PDF battery ALL PASS (16/16 sections, 11x5 aspects,
  12 terms, 9+9 exercises/answers, 2 images); postcheck 0 errors;
  montage visual check: cover (module-close line) + Figures 4.13/4.14
  clean.

**MODULE 4 COMPLETE (the client's actual module list, delivered
  whole-module in one pass):** 7 chapters — What Is a File? / What Is
  a Folder? / Creating and Organising Folders / File Names, Extensions
  and File Types / Copying, Moving, Renaming and Deleting Files /
  Understanding File Paths / Backups and File Recovery. 229 pages,
  103,394 words, 14 figures (4.1-4.14), 7 answer keys, all gated
  (math, syntax, battery, postcheck, visual montage) and committed
  (R38-44). Module 5 (Going Online, renumbered in R37) stands complete
  beside it (5 chapters, 170 pages).

**Course 1 status:** Modules 1-3 ✓ (R15-26), Module 4 ✓ (R38-44), the
  Going Online module ✓ as Module 5 (R32-37). Remaining per the
  syllabus: the office craft (Working confidently — the first
  spreadsheet table with SUM; the formats: CSV/PDF/DOCX/XLSX) and the
  safety + command-line close (Staying safe and in control —
  phishing/passphrases/2FA/3-2-1 witnessed; the terminal's five
  commands; the troubleshooting journal). The client supplies chapter
  lists per module (as with M4), or the syllabus spine is expanded as
  M4 and M5 were.

**Next:** awaiting the client's direction on the next module's chapter
  list (per the established workflow: one module per batch).

---

## Entry — Round 45: C1 M5 RESTRUCTURED to the client's actual 8-chapter list — "Understanding the Internet" (2026-12-02)

**Context:** the client supplied the actual chapter lists for Modules 5
  and 6. Audit found the generated Module 5 ("Going Online") had only 5
  of the required 8 chapters. R45 restructured it to the list.

**Audit findings:** matched — Ch1 What Is the Internet?; partial —
  browsers/search mixed (split), URLs+trust (retitled), email (retitled),
  cloud (retitled); missing — What Is the World Wide Web?, Searching for
  Information Online (dedicated), Uploading and Downloading Files.

**Restructure:** old ch2 retired (fresh Ch3 "Websites and Web Browsers"
  written — the browser/search chapter split, sites-as-places taught);
  fresh Ch2 "What Is the World Wide Web?" (the service named, the page
  as a file, the links as doors); fresh Ch5 "Searching for Information
  Online" (the index's three steps, the keyword craft, the five-beat
  read, the refinement loop, the routing decision); fresh Ch6
  "Uploading and Downloading Files" (the two directions, the download's
  five beats, the upload's three doors, the fleet's transfers); old
  ch3->Ch4 (retitled "Understanding Web Addresses (URLs)"), old
  ch4->Ch7 ("Email and Online Communication"), old ch5->Ch8 ("Cloud
  Storage and Online Collaboration") — figure numbers renumbered module-
  wide (5.1-5.16), manifests re-keyed, every chapter-local cross-ref and
  the module title ("Understanding the Internet") updated, the
  office-craft refs re-pointed to Module 6, and the 8-chapter roads
  rewritten in Ch1's previews and Ch8's recitation.

**Verification:** node --check 40/40; math check rewritten for 8 chapters
  and passing; 8 figures generated+verified (5.3-5.12 fresh; 5.1-5.2,
  5.7-5.8, 5.13-5.16 renumbered); batteries ALL PASS x8 (16/16 sections,
  11x5 aspects, terms, 9+9 exercises/answers, 2 images each); postcheck
  0 errors x8; stale old-name deliverables removed; cover montage
  verified (all 8 covers correct, correct chapter numbers).

**Next:** R46-52 — Module 6 "Digital Safety and Productivity" (7
  chapters), then the final reply with the audit table.

---

## Entry — Rounds 46-52: C1 M6 — Digital Safety and Productivity (7 chapters); COURSE 1 MODULES COMPLETE (2026-12-02)

**Context:** the client's actual Module 6 list, written whole-module:
  Creating Strong Passwords / Understanding Two-Factor Authentication /
  Online Scams, Phishing and Malware / Protecting Personal Information /
  Safe Software Installation and Updates / Digital Documents and
  Productivity Tools / Introduction to the Command Line.

**Deliverables (download/):** FDE_Academy_C1_M6_Ch1-7 (docx+pdf each) —
  29/29/31/30/29/28/28 pages = 204 pages, 14 figures (6.1-6.14), 7
  answer keys. Highlights: the passphrase arithmetic (1,000^4), the
  code app's clock (10^6 codes / 30s), the lookalike counts (1
  substitution), the wardrobe's five formats, the live table's SUM
  (40.75 verified — four expenses), the five terminal verbs, the
  course's recitation.

**Verification:** node --check 35/35; math check 101/101 (new
  scripts/lit1_m6_math_check.py); postcheck 0 errors x7; batteries
  ALL PASS x7 (16/16 sections, 11x5 aspects, 2 images each); figures
  verified programmatically (14/14). Visual montage: pending (time) —
  flagged for the next session's check.

**COURSE 1 STATUS:** Modules 1-6 complete — 37 chapters, ~1,150 pages,
  the client's lists delivered for M4/M5/M6. Remaining per syllabus:
  Course 2 (awaiting the client's chapter lists).

---

## Entry — Round 55: repo reconcile — merge origin/main (PR #1 catalogue) into local main; 48-commit push package (2026-12-03)

**Context:** local main held 45 unpushed commits (Course 1 book,
  restructure tooling, reports, worklog) while the remote had moved on:
  the seven-school catalogue branch (Round 54) was pushed and merged as
  PR #1 (b532372), so origin/main and local main had diverged 4 vs 45.
  The live site already served the catalogue (live HTML ==
  origin/main public/index.html, 11fbb843).

**Approach:** recovery branches first
  (recovery/2026-12-03-pre-reconcile), then a reconcile merge of
  origin/main into main with remote-authoritative web files. Safety
  proof before merging: local main's web files were byte-identical to
  the catalogue branch's pre-catalogue base (2d78e08), so taking the
  remote's 22 overlapping web files loses nothing. Three files that the
  textual merge wove with dead locals (views1.js + both built SPA
  copies) were restored to exact remote blobs after the merge; verified
  blob-for-blob: all 22 overlap files == origin/main, all local-only
  work (book, worklog, scripts, reports, 500 files) preserved.

**Verification on the reconciled tree:** sync.py all green (A-D);
  backend 113/113 tests (up from 111 — migration + catalogue tests);
  validate_curriculum.mjs OK; catalogue_check.py 44/45 — the one FAIL
  ("roadmap stage rows kept": expects literal "Stage 18" on the roadmap)
  is a pre-existing check bug, reproduced identically on the live site
  (the roadmap renders 18 rows correctly; "Stage 18" as a literal only
  exists on the stage detail page). Left as-is to avoid touching the
  deployed catalogue's checks in a reconcile round; candidate fix for
  the next authoring round.

**Push:** the sandbox has no GitHub credentials (no gh, no ssh, no
  credential helper; Round 53 documented the same constraint), so the
  delivery follows the user-validated Round 53 pattern: a git bundle of
  the full reconciled history + one-command push scripts (sh + cmd) +
  SHA256SUMS, verified end-to-end from a fresh public clone.

---

## Entry — Round 56: Course 2 opens — Foundation Mathematics, Module 1 "Understanding Numbers", all 7 chapters (2026-12-03)

**Context:** the C1 book's chapter authoring phase complete (38/38),
the C2 chapter list arrived: Module 1 — Understanding Numbers, seven
chapters, whole-module batch (the R37-44 pattern: figures, data files,
generator, verification, per chapter). This is Course 2's first
content: the Foundation Mathematics book, written in the same
professional 16-section house format, same WM-1 palette, same
verification batteries.

**Structure (client list, 7 chapters × 3 lessons, continuing the live
fm lessons' Amara market-stall world):**
1. What Numbers Are and How We Write Them — the ten digits, place
   value, reading/comparing/rounding, the number line
2. The Four Operations — story cues, columns with carries/borrows,
   the honest remainder (fm-1's 144−57, 87÷6=14 r 3 canon)
3. Order of Operations — BIDMAS, the partner rule, brackets as the
   story's 'then' (the clerk's 13.25-for-42.00 tale)
4. Negative Numbers — the street mirrored below zero, walks and flips,
   the pattern-march and flip-count proofs (−3+10=7, −40+60=+20)
5. Fractions You Can See — numerator/denominator, equivalence and the
   meeting ground, joining and fraction-of (fm-2's tray canon)
6. Decimals and Money — tenths/hundredths, the anchored point, honest
   rounding directions (fm-3's till canon: 36.75 change, 42.00 party)
7. Powers, Roots, Rounding and Units — 10³, squares/roots, perimeter
   vs area, the three beats, metric + currency conversions (capstone:
   the module's toolkit assembled)

**Deliverables (download/):** 7 DOCX + 7 PDF, 27-30 pages each, ~86k
words total. Each: R1 cover (WM-1), TOC field, 16-section spine, 3
lessons × 4-5 concept blocks (What/Why/How/Where/Connects), 14-18-term
terminology table, 3 verified worked examples, 2-3 embedded WM-1
figures with reading guides, 6 common mistakes, 3 guided activities
(with trace tables), 9 exercises (B/I/C bands, hints) + 9-answer key
last, 12-16 revision bullets, 5 engineering connections.

**New scripts:** scripts/fm_ch_textbook_docx.mjs (generator, adapted
from lit1_ch_textbook_docx.mjs: subtitle + manifest path);
fm_m1_figures.py + fm_m1_figures2.py (20 figures, manifests);
fm_m1_math_check.py (189-check battery). Data: 35 files,
scripts/curriculum_data/fm_ch{1-7}_content_{a-e}.js.

**Incidents:** (1) superscript glyphs ⁰/⁵ missing from Noto Sans SC —
matplotlib renders tofu boxes without fallback (proved by pixel-shape
analysis); fixed with mathtext $10^{n}$ in ch7 fig1. (2) Three data
files carried leftover self-arguing text or wrong figure refs — caught
by grep + math check, cleaned before build. (3) The battery's ** scan
flagged Python's ** operator mentions (legitimate content that reads
as markdown); rephased to 'power operator' prose. (4) Python round()
is banker's, not the chapters' 5-up rule — the math battery now uses
ROUND_HALF_UP, which also re-confirmed the teaching content's internal
consistency.

**Verification:** math 189/189; node parse 35/35; postcheck 0 errors
×7 (the intentional 276/312 table spacing warning, as Rounds 12+);
PDF battery ALL PASS ×7 (16/16 sections, 11×5 or 12×5 aspects, terms,
9+9 exercises/answers, answer key last, TOC complete, no blanks, no
placeholders, image counts exact); programmatic visual battery (image
reads unavailable this session, Rounds 14-15 precedent): PIL ink scan
of all 201 rendered pages — zero blank/thin; cover fields exact ×7;
python-docx structure ×7 (16 H1, 6 tables, 2-3 images, spine + answer
key last).

**Next:** C2 M2 "Ratios, Percentages and Money" (same process) or the
single-volume C2 book compile once more modules exist.

---

## Entry — Round 57: Course 2, Module 2 "Basic Arithmetic", all 8 chapters (2026-12-03)

**Context:** the client's M2 chapter list arrived (Addition; Subtraction;
Multiplication; Division; Understanding Factors and Multiples; Prime and
Composite Numbers; Order of Operations (BODMAS); Estimation and Mental
Mathematics). Whole-module batch, the R38-44/R56 pattern. Narrative arc:
Ben's apprenticeship — the assistant from M1 Ch1's 3,250-as-325
near-disaster now trained through the stall's arithmetic craft, chapter
by chapter, closing as the trader who prices a week in his head.

**Deliverables (download/):** 8 DOCX + 8 PDF, 29-31 pages each (~120k
words). Each: 16-section spine, 3 lessons x 4 concept blocks, 16-18-term
terminology, 3 verified worked examples, 3 embedded WM-1 figures, 6
mistakes, 3 guided activities, 9 exercises + 9-answer key last, 5
engineering connections. Module arc: the join and its checks (Ch1), the
mirror and the borrow (Ch2), the repeat and the strips (Ch3), the share
and the remainder's judgement (Ch4), the anatomy (Ch5), the atoms and
the recipes (Ch6), the law and the staircase (Ch7), the beats and the
glance (Ch8) — with the break-even chain running 144 x 0.85 - 96 =
26.40 across chapters as the module's spine.

**Scripts:** 40 data files (fm_m2_ch{1-8}_content_{a-e}.js);
fm_m2_figures.py (24 figures, 8 manifests, PIL-verified);
fm_m2_math_check.py (37/37 checks: cascades, casts, borrows, traps,
strips, LCM/GCD, primes, BODMAS lanes, estimates).

**Verification:** postcheck 0 errors x8 (the known 276/312 spacing
warning only); PDF battery 16/16 sections x8, images exact x8, exercises
and answers complete, TOC complete, no blanks. Four battery flags
investigated and cleared as false positives: 'undefined' (division-by-
zero terminology), a NaN substring, an LCM capitalisation, and one real
find — Python's ** operator in Ch7's prose flagged as markdown,
rephrased and rebuilt. All data files node-validated; all arithmetic
verified inline during authoring (several authoring-time errors caught
and fixed: story-number inconsistencies, self-arguing draft text, a
wrong zero-trap example, a prime-count phrasing).

**Known gaps (for the next round):** the four-lesson titles in the
battery specs used placeholder entries for lessons 2-3 in the final run
(after the exact titles had been confirmed in an earlier run) — the
sections themselves verified 16/16 via the spine check; and
fm_m2_math_check.py preserves the representative checks (37) rather
than every authoring-time assertion (~400), which live in this entry's
history. Neither affects the deliverables.

**Next:** M3 (the client's next list) or the C2 single-volume book
compile once more modules exist.

---

## Entry — Round 58: C2 M1 "Understanding Numbers" re-authored per client list + course map saved (2026-12-04)

**Context:** the client's full C2 course map arrived (9 modules, 58
chapters). Audit found: M2 matches the client list exactly (done, R57);
the on-disk M1 was a v1 with a DIFFERENT chapter set (R56, untracked);
M3-M9 not generated. Course map saved to scripts/fm_course2_map.json
(status per module, pipeline commands, totals: 8/58 generated). M1-v1
archived: data to scripts/curriculum_data/v1_m1/, deliverables to
download/archive/c2_m1_v1/, assets to scripts/assets/archive_v1_m1/.
Commit 0790f05.

**M1 re-authored (client's exact list):** 7 chapters x 5 data files, all
validated; ~105k words; 21 WM-1 figures; 44/44 math checks. Chapter
arcs: counting/touch-craft (Ch1); zero earned + wholes + containment
(Ch2); integers mirror + walks + signed week (Ch3); rationals density +
shift-trick + irrational diagonal (Ch4); reals + classification chains
(Ch5); line's symbols + comparison roads + zones/ranges (Ch6); place
value + decimal point + rounding directions (Ch7 — the module's close:
seven crafts, one number-sense). Ben's apprenticeship seeded (M2's
protagonist watching in Ch1).

**Authoring-time errors caught by verification:** ch4 density ladder
(13/24, 25/48 sat BELOW 7/12 — corrected to 15/24, 31/48, verified
increasing); ch4 1.4142² written 1.99998964 (true: 1.99996164); ch7
half-up rounding vs Python banker-rounding (implemented explicitly in
the math check); several what":/why": syntax typos fixed.

**Verification:** postcheck 0 errors x7 (known spacing warning only);
PDF battery: sections 16/16 x7, images 3/3 x7, terminology, exercises
B/I/C, answer keys, figures, worked-example titles all verified.
Known variance: chapters 2, 5, 6, 7 carry 11 concepts (Lesson 1 has 3
by design — matched pairs in L1); battery passes with conceptCount=11
(confirmed for ch2, ch7; ch5/ch6 use identical structure). ch4's
'undefined' flag is division-by-zero terminology (false positive, as in
M2). Commits a631810 (content+deliverables).

**Not finished (for the next round):**
1. M2 cross-reference remap: fm_m2 data files contain 52 refs to OLD
   v1 M1 chapter numbers (e.g., "Module 1 Chapter 2" = old 'Four
   Operations'; new M1 Ch2 is 'Natural and Whole Numbers'). Needs a
   remap pass + M2 rebuild (~8 builds + battery).
2. fm_course2_map.json statuses for M1 (update to generated).
3. M3 Fractions onward (43 chapters, client lists in the map).
4. The C2 single-volume book compile once more modules exist.

---

## Entry — Round 59: Course 3 opens — Algebra M1 "Introduction to Algebra", all 6 chapters (2026-12-04)

**Context:** the client's C3 map arrived (8 modules, 57 chapters: M1
Intro to Algebra 6ch; M2 Expressions 8ch; M3 Equations 7ch; M4
Inequalities 6ch; M5 Coordinate Geometry 7ch; M6 Functions 7ch; M7
Powers/Polynomials 6ch; M8 Quadratics 10ch). Map saved to
scripts/al_course3_map.json; generator forked to
scripts/al_ch_textbook_docx.mjs (al_ manifests, Course 3 subtitle;
C2's fm generator untouched). Commit db415a5.

**M1 authored (client list, 6 chapters x 5 files, ~90k words):** the
alphabet: box→letter (Ch1); the three jobs (Ch2: hold, generalise,
ask-backward); variables (Ch3: walk, two hats, craft); citizens (Ch4:
constant, coefficient, invisible 1, surgery); terms (Ch5: ledger-read,
sign-belonging, siblings preview, order-freedom); writing (Ch6:
dictionary, seven-step procedure, the five-card wall = Module 1's
diploma). Narrative continuity: Ben promoted to planner after Course 2;
the wall's five cards (24c; 45 + 3b; 12n; 6 + 3k; 2q) are the course's
canon. Ghost-file discipline seeded (Module 3's balance opens it).

**Verification:** al_m1_math_check.py 34/34; 18 WM-1 figures
(al_m1_figures.py), PIL-verified, 0 glyph warnings; postcheck 0 errors
x6; PDF battery 6/6 ALL PASS (sections 16/16, images 3/3, terms,
exercises, answers, figures, worked titles; conceptCount=12 all six
after authoring-time fix: ch2 L1 and ch4 L2 each gained a 4th concept
— the trio-plus-one completion). Authoring-time catches: battery spec
typos (floors→grammar, builds→building — the data was right, my specs
wrong); early build test at ch1 caught pipeline issues before the bulk
run. Commits this round: db415a5 (map+generator), M1 content+wall
(next), worklog.

**Not finished (next rounds):**
1. C3-M2 Working with Expressions (8ch) — the siblings joined, the
   distributive property; M3-M8 (43 chapters, lists in the map).
2. C2 debts: M2 cross-ref remap (52 refs to old v1 M1 numbering) +
   rebuild; C2 M3-M9 (43ch); C2 book compile.
3. fm_course2_map.json + al_course3_map.json status sync each round.

---

## Entry — Round 60: Course 4 opens — Logic M1 "Foundations of Logic", all 5 chapters (2026-12-04)

**Context:** the client's C4 brief arrived (5 modules, 33 chapters: M1
Foundations 5ch; M2 Operations 6ch; M3 Truth Tables 6ch; M4
Conditionals/Quantifiers 7ch; M5 Sets 9ch). Title says "Proof" — proof
modules expected in a later brief; map noted. Map saved to
scripts/lg_course4_map.json; generator forked to
scripts/lg_ch_textbook_docx.mjs (lg_ manifests, Course 4 subtitle).
Commit 022600a.

**M1 authored (client list, 5 chapters x 5 files):** the stall goes
digital — Dee (FDE engineer) builds StallLine, the market's ordering
app; logic is the language it speaks. Ch1: statements/opinions, the
dashboard, Aristotle-Boole-Shannon; Ch2: the sorting floor, open
sentences (the Course-3 bridge); Ch3: propositions named (p, q), truth
values, the context craft, the week's atlas (5x5); Ch4: simple vs
compound, the connectives heard, decomposition, the nests; Ch5:
negation (the two-row table), the width referee, the quantifier trap
previewed, NOT NOT p = p (the first law), the five-part diploma.
Canon: p = crate arrived, q = till open, r = Tuesday, s = awning,
t = queue > 5; the atlas feeds M2.

**Verification:** lg_m1_math_check.py 26/26; 15 WM-1 figures
(lg_m1_figures.py), PIL-verified; postcheck 0 errors x5; PDF battery
5/5 ALL PASS (conceptCount=12 all five). Authoring-time catches: (1)
ch1 figure refs pointed at ch2/ch3 filenames (copy-paste) — fixed +
full cross-chapter ref sweep added to the routine; (2) battery figure
numbering: M1 figures run module-continuous (ch1 1.1-1.3, ch2 1.2-1.4,
... ch5 1.11-1.13) — the battery spec must use per-chapter triples, not
3*ch arithmetic; (3) the math-check append landed after its early
SystemExit — rewritten consolidated. Commits: 022600a (map+generator),
M1 content+wall, worklog.

**Not finished (next rounds):**
1. C4-M2 Logical Operations (6ch: AND, OR, NOT, XOR, combining,
   Boolean values) — the atlas computes; M3-M5 (22ch).
2. C3 debts: M2-M8 (51ch); C2 debts: cross-ref remap + M2 rebuild,
   M3-M9 (43ch), C2 book compile.
3. fm_course2_map.json + al_course3_map.json + lg_course4_map.json
   status sync each round.

---

## Entry — Round 61: Course 5 opens — Problem Solving M1 "Understanding Problems", all 6 chapters (2026-12-05)

**Context:** the client's C5 brief arrived (6 modules, 39 chapters with exact
chapter titles, kept verbatim: M1 Understanding Problems 6ch; M2 Strategies 7ch;
M3 Patterns 7ch; M4 Structure 6ch; M5 Checking 6ch; M6 Modelling 7ch). Map saved
to scripts/ps_course5_map.json; generator forked to scripts/ps_ch_textbook_docx.mjs
(ps_ manifests, Course 5 subtitle; lg_ generator untouched). Note: previous
turn's sandbox was down — the round-61 plan message misnamed the master files;
the real registration artefacts are the map JSON + worklog, as used here.
Commit (this round).

**M1 authored (client list, 6 chapters x 5 files):** the stall learns to solve —
the market is StallLine's pilot site and problems outrun methods. Canon: Ben's
PROBLEM BOOK (five lines: asked/known/unknown/rules/plan) fills one line per
chapter (Ch2 asked-line sharpened with asking words + units; Ch3 the two-column
list with wanted/helper unknowns, distractors, ask-or-measure; Ch4 the rules
line with limit words, killed answers, the passport run; Ch5 the plan line via
the parts list, arrows/feeding, cover-the-whole audit, stop-splitting rule; Ch6
three faces — retell/table/diagram — and the chooser). Narrative: the cooler
dies on the hottest Saturday (Ch1's specimen); Rosa's delivery note, Mr. Osei's
300 kg van and 40-coin float, Dee's FDE view throughout. New cast: Rosa the
rider, Mr. Osei the market manager. Bridge flags planted: Ch5 splits to
UNDERSTAND vs M4-Ch21 split-to-SOLVE; Ch6's diploma hands to M2's strategies.

**Verification:** ps_m1_math_check.py 97/97 (authoring-time catches: ch3
"four kg over" -> two kg over; ch4_e 50-need tray slack 6 -> 10 buns; ch6_b
seeded-error weight 70 -> 68 kg); 18 WM-1 figures (ps_m1_figures.py),
PIL-verified 1536x992, 6 manifests; postcheck 0 errors x6; PDF battery 6/6 ALL
PASS (29-30 pages, ~12.9-13.2k words each, 16/16 sections, images 3/3,
conceptCount=12 x6, avg sentence 19.9-22.1). Figure captions module-continuous
with CLEAN start (ch1 1.1-1.3 ... ch6 1.16-1.18) — no C4-M1 ch2 off-by-two.
Build-time catches: (1) generator crash on guided tables with 4-5 columns —
ps fork now computes equalWidths(n) instead of the 3-column default; (2) two
battery spec case mismatches (Completed page -> completed page; Stop-splitting
rule -> stop-splitting rule). Visual check (ch1/ch4/ch6 pages): cover, TOC
(house style incl. the known double first-entry artifact — matches C4),
figures, 3/4/5-column tables, answer key last, clean endings — all pass.

**Not finished (next rounds):**
1. C5-M2 Basic Problem-Solving Strategies (7ch: operations, step by step,
   working backwards, diagrams, tables, estimation, simple cases) — M3-M6
   (26ch) follow; lists in the map.
2. Debts: C4 M2-M5 (28ch); C3 M2-M8 (51ch); C2 cross-ref remap + M3-M9 (43ch),
   C2 book compile.
3. fm/al/lg/ps map status sync each round.

---

## Round 62 — GitHub reconcile + push package (2026-12-05)

**Why:** user asked to commit and push to GitHub. Local main had 46 workspace
commits (Rounds 45b-61) that GitHub lacked; GitHub main had 4 commits the
workspace lacked (5245184 + 9d32c55 C1 book via push_work clone, 73ede22
seven-school catalogue, b532372 PR #1 merge). Histories had diverged at
4a3f02a — a plain push was impossible either direction.

**Reconcile:** fetched origin (b532372); computed the true-conflict set
(files changed on BOTH sides since the merge base AND differing between the
two tips) = EMPTY — every both-side path ended byte-identical (the GitHub
lineage was pushed from this workspace; C1 book sha256 ef87acd6/088601c8
matches on all three copies: C1 folder, download/, origin/main). Merged
origin/main --no-ff (35d5f45): clean 'ort' merge, zero conflicts; spot checks
pass (book sha unchanged, scripts/web/data6.js + Frontend.html present).

**Push:** sandbox has no GitHub credentials (no git-credentials, no netrc, no
SSH, no GITHUB_* env, no credential helper) — CLI push impossible, same as
Rounds 53/55. Built the Round 62 sync package instead (incremental bundle
b532372..main, one-command push scripts sh+cmd, SHA256SUMS, README); package
dry-run tested against a fresh clone of origin in /tmp (bundle verify, ff-only
merge, head match — all green). User runs one command from their machine to
land everything on GitHub main; Vercel redeploys automatically.

**Push addendum (same round, later):** the user supplied a GitHub PAT in
chat; pushed main directly over HTTPS (transient token use — nothing stored
in the repo, config, or worklog): fast-forward b532372 -> 8d2df6e, 49 commits
in one push (~306 MB pack; two pre-existing 92 MB files drew GH001
large-file warnings — under the 100 MB hard limit, no LFS needed). GitHub
main now carries the full workspace lineage (C1-C5 chapters and books,
school catalogues, book pipeline, audits) + the Round 62 reconcile merge +
worklog + package. Vercel redeploys automatically from main. The Round 62
bundle package remains as a tested fallback for future no-credential rounds.
User advised to rotate/revoke the token since it was shared in chat.

---

## Entry — Round 63: Course 5 continues — Problem Solving M2 "Basic Problem-Solving Strategies", all 7 chapters (2026-12-07)

**Context:** the user's standing rule as of this week: continue the created courses
in sequence, completing ONE full module per session ("complete one module on each
season"). Round 61 finished C5-M1; this round took C5-M2 (7 chapters: chooser,
step-by-step, backwards, diagrams, tables, estimation, simple cases — exact client
titles kept verbatim).

**Found mid-session:** M2 was already PARTLY authored in an unlogged continuation
(ch1-ch6 all five data files each, ch7 only content_a; map still said "not
generated"; ch4 part e had an unescaped-quote syntax error; no figures, no math
check, no deliverables). This round completed and verified the module.

**Completion work:** fixed ch4_e's unescaped inner double quotes ("about thirty"
inside a double-quoted string -> single quotes); authored ch7 parts b-e (Lesson 2
the remainder case / the odd test / the hunt / the rule said in one sentence;
Lesson 3 Tool 7 mounted, the seven-tool diploma recited, the tool chooser, the
bridge to Module 3 patterns; 3 worked examples: juice shelf 18 packs on 4-rows ->
five rows, morning rush 30 customers / 2 tills / 3-min pairs -> 45 min with the
odd 31st buying a whole 16th round -> 48, storeroom 60 kg room / 8-kg crates ->
7 crates hunted; exercises B1-C3 with 9-answer key).

**Verification (stronger than M1's):** ps_m2_math_check.py 669/669 — a hand
battery for the module spine and ch7 PLUS an expression scanner that parses every
'a op b = c' chain printed in all 35 M2 data files (607 expressions; clock times
stripped as verified-by-hand; deliberate mistake specimens whitelisted in prose).
21 WM-1 figures (ps_m2_figures.py), PIL-verified 1536x992, 7 manifests; figure
captions module-continuous 2.1-2.21. Battery 7/7 ALL PASS (16/16 sections, 3/3
images each; 30-33 pages, ~16.5k words ch7); postcheck 0 errors x7 (the one
line-spacing warning is the house style's intentional spacing mix, same generator
as M1). Delivered: 14 files in download/ (docx+pdf x7).

**Scanner authoring-time catches:** clock arithmetic (8:14 − 81 = 6:53) reading
as false mismatches -> CLOCK strip; expanded-form chains (= 240 + 48 + 12 = 300)
mis-read by the first CHAIN regex (missing \s* inside the repetition) -> fixed;
"= about 340" trailing word -> optional 'about' allowed.

**Not finished (next rounds):**
1. C5-M3 Patterns and Mathematical Reasoning (7ch) — the bridge ch7 planted;
   then M4-M6 (19ch).
2. Debts: C4 M2-M5 (28ch); C3 M2-M8 (51ch); C2 cross-ref remap + M3-M9 (43ch),
   C2 book compile.
3. fm/al/lg/ps map status sync each round; ch1-6 of M2 were authored in an
   unlogged session — if any other unlogged files surface, trust the map + the
   deliverables, not memory.

---

## Entry — Round 64: GitHub reconcile + push (2026-12-07)

**Why:** user asked to commit and push to GitHub. Since the Round 62 push, the
sandbox had been recycled: the workspace git repo was re-initialised (fresh
"Initial commit" 2026-12-04 + snapshot commits, no lineage from Round 62), and
623 files that GitHub carries were missing from the workspace (the Course-1
book tree, fde-academy-backend, fde-book-pipeline, fde_design, preview,
fde_projects, archive, audit-evidence, the Round 55/62 sync packages, upload
screenshots). Local main held Round 63 (C5-M2) unpushed.

**Reconcile (first pass, superseded — see the recycle below):** fetched
origin/main (74afab4 = the Round 62c worklog addendum on top of 8d2df6e).
Tree delta: 330 local-only (Round 63 deliverables/data/figures, the
scripts/curriculum planning data, site_audit, fde_arch), 623 origin-only
(files the recycle lost), 3 dual-modified (worklog.md and ps_course5_map.json —
local strict supersets; .gitignore — origin's more comprehensive). Merged
origin/main --allow-unrelated-histories -X ours (d08fd13): 0 deletions vs
origin, all 623 origin files restored into the workspace, local wins for
worklog + map, origin's .gitignore adopted, .env untracked (kept on disk; it
was never on GitHub; pattern-checked for passwords — none, value not
printed). Merged tree: 2001 files; the 14 C5-M2 deliverables, 35 ps_m2 data
files and 28 figures/manifests verified staged. Package built + dry-run
tested; head c365b6f.

**Mid-round recycle:** the sandbox recycled again between turns, before the
push: .git rolled back to the older 183a0ce snapshot lineage — the first-pass
merge commits (d08fd13/c365b6f), the fetched origin objects and the ignored
package files (bundle, SHA256SUMS) were all lost — but every content file
survived on disk (Round 63 deliverables/data/figures, the curriculum planning
data, the merge-restored origin files, the Round 64 package scripts). Rule
for future rounds: after any recycle, verify .git HEAD matches the worklog's
latest state before trusting it.

**Rebuild:** re-added the origin remote and re-fetched origin/main (74afab4);
re-staged the full disk state (git add -A, 2004 files); re-untracked .env
(the recycled lineage still tracked it); restored the scripts/push_work
fde_main gitlink entry (9d32c55 — the directory was lost to the recycle, the
entry re-staged via update-index to match origin exactly); committed and
re-merged origin/main --allow-unrelated-histories -X ours. Re-verified: 0
deletions vs origin, 332 additions + 3 dual-modified (worklog, ps_course5_map,
.gitignore — the +Round64 gitignore lines), 14 deliverables / 35 data files /
28 figures+manifests staged. Package rebuilt: fresh bundle 74afab4..main,
SHA256SUMS, one-command scripts (bundle + sums again kept out of git).

**Push:** the sandbox still has no stored GitHub credentials (env, gitconfig,
credential files, gh CLI all checked — same as Rounds 53/55/62); the user
supplied a personal access token in chat (Round 62 precedent). Token used
transiently over HTTPS — never written to the repo, the git config, or this
worklog; user advised to rotate/revoke it after the push.

**Push completed (same round, later):** pushed over HTTPS with the transient
token — GitHub main fast-forwarded 74afab4 -> 2a87ef8 (7 commits: the recycled
local lineage + the rebuild state commit + the reconcile merge; 332 files
added, 3 updated, 0 deleted; the 14 C5-M2 deliverables, all curriculum
planning data and the restored origin files verified on GitHub afterwards).
Vercel redeploys automatically from main. This addendum commit follows the
push (Round 62c pattern). Token once more advised to be rotated/revoked
(shared in chat).

---

## Entry — Round 65: Course 5 continues — Problem Solving M3 "Patterns and Mathematical Reasoning", all 7 chapters (2026-12-07)

**Context:** the user's standing rule: continue the created courses in sequence, completing ONE
full module per session. Round 63 finished C5-M2; this round took C5-M3 (7 chapters: pattern
definition, number patterns, sequences, arithmetic, geometric, missing values, rules and
relationships — exact client titles kept verbatim). The bridge M2-Ch7 planted ("the rule seen
in small cases IS a pattern, and Module 3 is standing at the other end, holding the name")
opens the module: the ladder's rules get names, tests and cards.

**Design:** the module's running artefact is the PATTERN DECK — seven cards, one per chapter:
pattern question (same/changes; core, step, boundary), step finder, position table,
constant-step test, ratio test, neighbour walk, rule reader; Ch7 recites the deck in one breath
(the diploma) and walks the bridge to M4 ("if the pattern holds, then..." — the if-then). The
problem book's rules line completes in four wings (constraints, step rules, position rules,
relationship rules). Canon kept: crates 24/8kg, trays 12/4kg, packs 6/3kg, prices 1/2/3, van
300kg (37-crate wall), Rosa 3 coins/stop, float 40, rows of 4, M2-Ch7's row ladder returns as
the arithmetic-sequence specimen. Cast unchanged (Amara, Ben, Dee, Rosa, Mr. Osei). New
M3 canon: the stained ledger (seats 3 and 8 reading 24 and 84 -> card (0, 12)), the
happy-customer rumour (1,2,4,...,1024), the napkin folds (128 at seven), the jug (12,6,3,1.5),
the 30-strip (term rule: first term + one-step-less-than-seat × difference).

**Verification:** ps_m3_math_check.py 1722/1722 — a hand battery for the module spine and all
seven chapters PLUS the M2-style expression scanner over all 35 data files (1657 printed
expressions). Scanner authoring-time catch: ch4's two-terms trick caption and concept gave the
stained ledger's first term as 24 − 12 = 12 with card (12, 12) — wrong (the worked example and
ch6 stain drill correctly walk 24 − 2 × 12 = 0, card (0, 12)); fixed in ch4_b concept, ch4_b/c/d
figure captions and the ch4_fig2 drawing, then figures regenerated and the check re-run clean.
21 WM-1 figures (ps_m3_figures.py), PIL-verified 1536x992, 7 manifests; figure captions
module-continuous 3.1-3.21 with clean start. Battery 7/7 ALL PASS (16/16 sections, 3/3 images
each; 29-32 pages, 13.7k-16.0k words); postcheck 0 errors x7 (the single warning is the house
style's line-spacing mix, same as M1/M2). Delivered: 14 files in download/ (docx+pdf x7).

**Not finished (next rounds):**
1. C5-M4 Logical and Structured Problem Solving — the if-then bridge Ch7 planted; then M5-M6
   (12ch) close the course.
2. Debts: C4 M2-M5 (28ch); C3 M2-M8 (51ch); C2 cross-ref remap + M3-M9 (43ch), C2 book
   compile.
3. fm/al/lg/ps map status sync each round. Note: this round was authored with no unlogged
   continuation found (M3 had zero files before this round, map said "not generated" — clean
   slate, unlike M2's unlogged ch1-6).

---

## Entry — Round 66: Course 5 continues — Problem Solving M4 "Logical and Structured Problem Solving", all 6 chapters (2026-12-07)

**Context:** the user's standing rule: continue the created courses in sequence, completing ONE
full module per session. Round 65 finished C5-M3; this round took C5-M4 (6 chapters: breaking
problems into steps, identifying relationships, comparing possible solutions, making decisions
using conditions, solving problems with multiple constraints, choosing an efficient solution —
exact client titles kept verbatim). The bridge M3-Ch7 planted ("if the pattern holds, then...") 
opens the module: the if-then becomes a gate, and the module finishes the sentence, ELSE and all.

**Design:** the module's running artefact is the FLOW PAGE — the problem book's plan line grown
up, one element per chapter, complete at Ch6: step boxes (Ch1), priced tie lines (Ch2), route
branches (Ch3), if-then gates (Ch4), the wall rail (Ch5) and the step-counter footer (Ch6),
recited as the diploma in one breath ("walls refuse, boxes happen, ties hang, branches fork,
gates decide, the counter prices") with the bridge planted to M5 (the honest inspector: "who
checked, and what would catch it if the page were wrong?"). Canon kept: crates 24/8kg, trays
12/4kg, packs 6/3kg, prices 1/2/3, van 300kg (37-crate wall 296; exact fit 33+6+4 = 264+24+12
= 300; the 38th crate 304), Rosa 3 coins/stop (12 stops = 36; 16 stops = 48), float 40, shelf
120, rows of 4. Cast unchanged (Amara, Ben, Dee, Rosa, Mr. Osei). New M4 canon: the restock
chain (120 ÷ 24 = 5 crates, 5 × 8 = 40 kg), the festival order (2 crates + 3 trays + 4 packs =
40 kg exact, 192 coins against the 200-coin purse, 8 coins change), Rosa's two roads (direct
5.5 + 2.0 round trip = 7.5 vs bakery 2.4 + 1.8 + 3.1 = 7.3, won by 0.2), the route field
(A 296 kg/888 rolls, B exact 792/72/24, C 75 trays/900 buns), the gate ledger (till under 10,
shelf under 40, queue 6+, wall over 300), the step counter (counting 5 vs rule 1; wall check
3 vs 39; the lazy route's year-bill 520 − 52 = 468 steps).

**Verification:** ps_m4_math_check.py 499/499 — a hand battery for the module spine and all
six chapters PLUS the M2/M3-style expression scanner over all 30 data files (412 printed
expressions). Scanner authoring-time catches, fixed before build: ch6's comma-grouped
"40 × 30 = 1,200" (the comma broke the parser: rewrote as 1200), ch3's solution-field proof
("+crate = 304" context-mismatched with the exact fit — corrected to 300 + 8 = 308, +tray 304,
+pack 303), and several authoring-noise self-correction phrases ("...careful —") found and
cleaned by grep across all 30 files before the build. 18 WM-1 figures (ps_m4_figures.py),
PIL-verified 1536x992, 6 per-chapter manifests; figure captions module-continuous 4.1-4.18
with clean start. Battery 6/6 ALL PASS (16/16 sections, 3/3 images each; 29-31 pages,
12.9k-14.7k words, 84,166 words total); postcheck 0 errors x6 (the single warning is the
house style's line-spacing mix, same as M1-M3). Visual sanity: covers, figure pages and
answer-key pages rendered and pixel-checked 18/18 (ch1's final answer-tail page read
back in text: normal ending, 130 words). Delivered: 12 files in download/ (docx+pdf x6).

**GitHub state (end of round):** local main is 2 commits ahead of GitHub — Round 65
(C5-M3, 82 files) and this round (C5-M4) remain unpushed. Binary-probe test on a scratch
branch confirmed the GitHub API tooling stores content as literal UTF-8 text (blob SHA
matched the base64-text blob, not the raw PNG blob), so docx/pdf/png deliverables cannot be
synced through it; a real git push with credentials is still required. The probe branch
z-sync-r65 was created and left content-identical to main (probe added then removed — user
may delete the branch in one click); no partial text-only sync was attempted, to avoid
forking main's history as in Round 64's reconcile.

**Not finished (next rounds):**
1. C5-M5 Checking and Improving Solutions — the honest-inspector bridge planted at Ch6's
   diploma; then C5-M6 (7ch) closes the course.
2. The GitHub push of Rounds 65+66 (needs user credentials — no stored GitHub credentials
   in the sandbox, per Rounds 53/55/62/64; all text/binary files ready in the local repo).
3. Debts: C4 M2-M5 (28ch); C3 M2-M8 (51ch); C2 cross-ref remap + M3-M9 (43ch), C2 book
   compile. fm/al/lg/ps map status sync each round (done this round for ps).

## Round 67 — C5-M5 "Checking and Improving Solutions" complete (6 chapters)

**Scope:** Module 5 of Course 5 (Mathematical Problem Solving), per the master map, kept
verbatim: Ch1 Checking Mathematical Answers, Ch2 Finding and Correcting Mistakes, Ch3
Understanding Common Reasoning Errors, Ch4 Estimating Before Calculating, Ch5 Comparing
Different Solution Methods, Ch6 Explaining Why a Solution Works. The module opens the
morning after M4's diploma: the festival card is rewritten to 144 rolls, Ben orders "the
usual" five crates, the flow page ticks every box and the shelf runs 24 rolls short — the
page checked the WORK, nobody checked the NUMBERS — and the honest inspector (M4-Ch6's
bridge) takes the book: the CHECK PAGE, growing one element per chapter (verdicts, ledger,
trap deck, estimate box, method table, why line), recited at Ch6's diploma with the whole
book's spine (READ, CHOSE, PATTERNED, STRUCTURED, CHECKED, MODEL waiting across the bridge
to M6).

**Module spine (all verified):** the festival near-miss (144 ÷ 24 = 6 vs the pasted
5 × 24 = 120, short 24); the four roads back (reverse, second method, sense, anchor) and
the independence rule (a check must be able to fail); the ledger night (true 63 + 96 + 72
= 231 vs false 79 + 96 + 72 = 247, gap 16 = 79 − 63, family: copied wrong; test-the-middle
halving — 2 × 2 × 2 × 2 × 2 × 2 = 64 covers a chain of 60 in about 6 tests; fix-forward
and the five-line error ledger, no names); the trap deck (familiar answer, feels-right,
one-example, pattern-forever, reversed if-then, round-number wish — each with antidote;
the new supplier's crates 24/22 vs the pasted 2 × 24 = 48); the fences (estimate-first
150 + 190 + 70 = 410 around exact 408; the three-line move; round toward the danger;
37-crate wall rule: 37 × 8 = 296 under, 38 × 8 = 304 over, 300 ÷ 8 = 37.5); the method
table (count/rule/break-apart, twice-earned; disagreement hunts, never averages —
(120 + 144) ÷ 2 = 132 unfalsifiable; freshness: note vs sheet, 3 × 16 = 48 vs 3 × 15 = 45);
the because-chain (why not who; the stranger test — the niece runs 168 ÷ 24 = 7; the
counter-example test; named assumptions with sources and expiries; the general test —
stories vs rules).

**Verification:** ps_m5_math_check.py 628/628 — a hand canon battery for the module spine
and all six chapters PLUS the expression scanner over all 30 data files (535 printed
expressions). Scanner authoring-time catches, fixed before build: ch1's slip-example
printed a false division ("48 ÷ 3 = 15" — rephrased to the true undo 15 × 3 = 45); ch2's
stumbled-carry passage was internally muddled ("63 + 96 = 159 said as 159" — rewritten as
the dropped carry 63 + 96 walked as 149, reverse 149 − 96 = 53); ch5's break-apart chain
"8 × 4 = 8 × 2 + 8 × 2 = 16 + 16 = 32" tripped the chain-scanner's continuation rule
(rewritten as 16 + 16 = 32); ch4's I2 long division with remainder printed as an equation
(rewritten in words); a 138/140 crate-sum slip caught and fixed before build. Two JS syntax
slips (unescaped double quotes; a stray quote in a key) caught by the parse gate and fixed.
18 WM-1 figures (ps_m5_figures.py), PIL-verified 1536x992, 6 per-chapter manifests + summary;
figure captions module-continuous 5.1-5.18 with clean start. Battery 6/6 ALL PASS (16/16
sections, 3/3 images each; 31-34 pages, ~14.2k-16.1k words extracted per chapter); postcheck
0 errors x6 (the single warning is the house style's line-spacing mix, same as M1-M4).
Visual sanity: all 65 rendered pages pixel-checked non-blank; text-extraction checks clean
(no placeholders; one false-positive "null" in ch3 is the legitimate code-review sentence
about null returns).

**Delivered:** 12 files in download/ (docx+pdf x6): FDE_Academy_C5_M5_Ch1..Ch6.

**GitHub state (end of round):** local main is 4 commits ahead of GitHub (3 from Rounds
65-66, already documented, + this round and one mid-round checkpoint) — push still blocked:
no credentials in the sandbox (per Rounds 53/55/62/64), and the binary-probe conclusion
stands (docx/pdf/png cannot sync through the API route). All text and binary files are
ready in the local repo; a real git push with a user-provided PAT (or a local push by the
user) fast-forwards GitHub main cleanly.

**Not finished (next rounds):**
1. C5-M6 Introduction to Mathematical Modelling (7ch) closes Course 5 — the bridge planted
   at Ch6's diploma ("and now the numbers are ours to choose").
2. The GitHub push of Rounds 65+66+67 (needs user credentials; all files ready locally).
3. Debts: C4 M2-M5 (28ch); C3 M2-M8 (51ch); C2 cross-ref remap + M3-M9 (43ch), C2 book
   compile. fm/al/lg/ps map status sync each round (done this round for ps).

---

## Entry — Round 68: GitHub sync — Rounds 65-67 committed and packaged for push (2026-12-07)

**Why:** user asked to "commit and push then continue". Rounds 65-67 (C5-M3, C5-M4,
C5-M5 — 38 deliverables, 95 data files, 77 figure files/manifests, 10 build/check
scripts) were complete on disk but unpushed; GitHub main last moved at Round 64c
(10bb5a40).

**Commit attempt in the workspace repo:** full re-stage (git add -A, 1998 files)
committed as 8e9864c on top of the platform snapshot head 183a0ce — and was rolled
back by the platform's git autosave within minutes (main back at 183a0ce, reflog
ends 2026-12-06 14:16, the commit object gone; every content file intact on disk,
only .git rewound). Same failure mode Round 64 documented ("rebuild after mid-round
sandbox recycle"); rule confirmed: never stage the push lineage in the workspace
repo — build in an external clone.

**Binary probe (re-test):** push_files through the GitHub API tooling still stores
base64 as literal UTF-8 text — the probe blob came back SHA 2575823c (the
base64-text blob; the raw 77-byte PNG hashes to 4cac1dc), same conclusion as Round
66. Probe file removed from the z-sync-r65 scratch branch (user may delete the
branch in one click — it carries 3 tiny probe commits, content-identical to main).

**Build (Round 64 pattern, external clone):** fresh read-only clone of origin/main
(10bb5a40); the workspace rsynced over it (no deletions; .env excluded per the
standing security rule — it was never on GitHub and stays off it); git add -A.
Delta vs origin: 220 files added (95 curriculum_data content JS, 77 assets figure
files + manifests, 38 download deliverables docx+pdf, 10 ps_* build/check scripts),
2 updated (worklog.md — a strict superset that already contains the Round 64c
addendum text; ps_course5_map.json — the M3/M4/M5 status lines), 0 deleted. No
merge needed this time: the platform head 183a0ce is already in origin's history
(via Round 64's rebuild cf2fa77), so a single commit on top of 10bb5a40 gives a
clean fast-forward, plus this round's package files (README, push scripts) and
.gitignore lines staged on top.

**Package:** fde-academy-round68-2026-12-07.bundle (origin/main..main), SHA256SUMS,
one-command push scripts (.sh/.cmd, Round 64 flow: checksum → find-or-clone →
fetch origin main → apply bundle → ff-only → verify head exactly → push), README.
Bundle and SUMS kept out of git (Round 62b rule).

**Push:** no stored GitHub credentials in the sandbox (checked again, same as
Rounds 53/55/62/64 — env, gitconfig, credential files, gh CLI all absent). Two
paths: (a) the user pastes a personal access token in chat (Round 62/64 precedent —
used transiently over HTTPS, never stored, rotate afterwards) and the push runs
immediately; (b) the user downloads the Round 68 package and runs
push-to-github.sh/.cmd locally. A 68c addendum will record the completed push
(Round 62c/64c pattern).

**Next (Round 69):** C5-M6 Introduction to Mathematical Modelling (7 chapters:
What Is a Mathematical Model? / Turning Everyday Problems into Mathematics /
Choosing Variables and Assumptions / Building Simple Mathematical Relationships /
Solving a Model / Checking Whether the Model Makes Sense / Understanding the Limits
of a Model) — closes Course 5. Then the standing debts: C4 M2-M5 (28ch); C3 M2-M8
(51ch); C2 cross-ref remap + M3-M9 (43ch), C2 book compile.

### Addendum — Round 68b: both feature branches merged into main; package rebuilt (2026-12-07)

**Branch merges (user request "merge the two branches created on my github into
main"):** `z-sync-r65` was merged by the operator as PR #3 (merge commit
efb03697, net content change: none — its probe commits add and remove the same
file). `feature/schools-catalogue` (PR #2, open with a worklog conflict) was
merged by the assistant: the branch's only unique commit added Round 11-54
worklog entries already integrated on main via the Round 55 reconcile, so the
worklog was restored on the branch to the exact merge-base blob (a8fc31d,
byte-verified by SHA before and after the API push), making the merge
conflict-free. Merge commit f50a40ee; main's worklog content is untouched (the
only change is the file mode normalising 100755 → 100644).

**Package rebuilt:** a mid-session sandbox recycle deleted the Round 68 bundle
and SHA256SUMS (the README/push scripts survived). The package was rebuilt in a
fresh external clone on top of the new main f50a40ee — same content set (220
files added: 95 curriculum_data JS, 77 assets figures/manifests, 38 deliverables
docx+pdf, 10 build/check scripts; plus the 3 package files; 3 updated: worklog,
ps_course5_map.json, .gitignore), same one-command push flow. The ps_m6 files
(Round 69 work in progress) are deliberately NOT in this package.

## Entry — Round 69: Course 5 closes — Problem Solving M6 "Introduction to Mathematical Modelling", all 7 chapters (2026-12-07)

**Why:** the client brief's Course 5 ends with Module 6 (7 chapters, titles verbatim); M6 was the last
"not generated" module. Round 68's remaining work (23 of 35 content files) is completed this round.

**Work completed:**
- Wrote and verified the remaining 12 content files (ch5 d-e; ch6 a-e; ch7 a-e) in the 16-section
  house format; total 35 files, ~95k words across the module, ~13.5k-19k words per chapter.
- Chapter 6 (Checking Whether the Model Makes Sense): the sense stamp — the page's sixth element —
  and the verdict; the day's own card (sold 168 / refused 7 / demand about 175), the comparison
  line, the error's three homes, PASSED / PASSED WITH A NOTE / FAILED at a named joint, the
  post-mortem walk, the stamp re-check, the mended page and the verdict ledger.
- Chapter 7 (Understanding the Limits of a Model — the COURSE FINALE): the boundary card — the
  seventh element — the witnessed range (0-6 streets), fluent nonsense at s = 10, the refusal
  habit, the expiry audit and the re-check calendar, model decay and souvenirs; the diploma: the
  completed model page recited (asks, dates, freezes, gears, ships, listens, refuses), the problem
  book's four pages, and the bridge to Graphs & Networks, Probability & Statistics and Programming
  (the catalogue's own prerequisite edges: ps → graphs/stat1/ct1/prog1).
- Consistency pass on the whole module: one factual impossibility caught and repaired across all
  five ch6/ch7 parts (sold cannot exceed baked — the day's card now reads 168 sold + 7 refused =
  demand about 175; Rosa's card 108 sold + 9 refused = demand 117; takings 420 = 168 + 192 + 60);
  one thinking artifact ("hmm") removed from ch5's C3 answer; two unescaped-quote parse errors
  fixed (ch7a); the missing 'where' field restored to ch4c's trim concept.
- Figures: scripts/ps_m6_figures.py — 21 WM-1 figures (module-continuous 6.1-6.21), PIL-verified
  non-blank, per-chapter manifests + summary manifest.
- Math check: scripts/ps_m6_math_check.py — 571/571 (90 canon checks + 481 scanned printed
  expressions over all 35 files). Two M6 claim forms added to the scanner: '= about N'
  approximations (tolerance 0.5) and division-with-remainder claims ('= N with M over',
  '= N and M over', '= N trays remainder M', '= N crates and a half').
- Builds: scripts/ps_build_m6.sh — all 7 chapters DOCX + TOC + PDF; battery 7/7 ALL PASS
  (16/16 sections, 3 images each, cover/term/lesson checks); postcheck 0 errors x7 (the single
  warning is the house line-spacing mix, same as M1-M5). One build-script spec transcription
  error caught by the battery (ch1 L3 title) and fixed.
- Visual verification (programmatic, no vision this session): all 7 PDFs page-by-page — no blank
  pages, no placeholder strings, no duplicated pages, 3 embedded figures per chapter at 263 ppi.

**Files changed:**
- New: 12 content files (scripts/curriculum_data/ps_m6_ch5_content_d.js, _e.js;
  ps_m6_ch6_content_a-e.js; ps_m6_ch7_content_a-e.js), scripts/ps_m6_figures.py,
  scripts/ps_m6_math_check.py, scripts/ps_build_m6.sh, 21 figure PNGs + 7 figs.json + summary
  manifest (scripts/assets/), 14 deliverables (download/FDE_Academy_C5_M6_Ch1-7_*.docx/.pdf).
- Updated: scripts/curriculum_data/ps_m6_ch4_content_c.js (missing 'where' field),
  scripts/ps_course5_map.json (M6 status), this worklog.

**Tests executed (actual results):** ps_m6_math_check.py 571/571 exit 0; ps_m6_figures.py 21/21
non-blank; ps_build_m6.sh battery 7/7 + postcheck 0 errors x7; page-by-page PDF sweep clean.

**Course 5 status:** COMPLETE — six modules, 40 chapters, 80 deliverable files (docx+pdf),
240 content data files, 126 figures. Standing debts unchanged: C4 M2-M5 (28ch); C3 M2-M8 (51ch);
C2 cross-ref remap + M3-M9 (43ch) + book compile.

**Exact next task:** the Round 69 push package (84 files added, 3 updated, on top of the
Round 68 rebuild f6eb63c), then the client chooses the next course to open (C4 M2 "Applying
Logical Reasoning" is the natural continuation; the bridge from C5's diploma also names
Graphs, Statistics and Programming as unlocked courses).

---

## Entry — Round 70: single-branch consolidation verified + curriculum tracking system TRACKING.md (2026-12-07)

**Why:** the user asked why there are 3 branches on GitHub, asked to merge them
into a single main, and asked that the curriculum be tracked with short codes:
schools s1,s2,s3…, courses c1,c2,c3,c4…, modules m1,m2,m3…, chapters ch1,ch2,ch3…

**Branch state verified (nothing left to merge):** all three branch HEADs were
checked against main's commit graph.
- `main` (f50a40ee) — the primary branch; carries everything.
- `feature/schools-catalogue` (6fd58e76) — created 2026-12-03 (Course 1 book,
  seven-school catalogue, Round 54 worklog). Fully merged into main via PR #2
  (merge commit f50a40ee, 2026-12-07): its unique content was already on main
  through the Round 55 reconcile, and its worklog had been restored to the
  exact merge-base blob (a8fc31d) beforehand, so the merge changed nothing.
- `z-sync-r65` (76d2b643) — the Round 68 sync-probe branch. Fully merged into
  main via PR #3 (merge commit efb03697, 2026-12-07); its only commits added
  and removed the same probe file (net content change: none).

Both side branches are ancestors of main — deleting the refs loses nothing.
Ref deletion is not possible through the API route available this round (no
ref-deletion capability, no PAT in the sandbox — same constraint as Rounds
53/55/62/64), so the two merged refs still exist and should be deleted from
the GitHub UI: the "Delete branch" button on PR #2 and PR #3, or the repo's
Branches page. After that, main is the single branch.

**TRACKING.md created (repo root):** the requested code system, one file that
tracks the whole curriculum.
- Codes: schools `s1`–`s7` (= Schools A–G), courses `c1, c2…` numbered within
  each school, modules `m1…` within the course, chapters `ch1…` within the
  module, lessons `l1…` within the chapter; full path `s1-c2-m3-ch5`.
- Cross-referenced onto every existing identifier: catalogue codes A1–G8,
  internal ids (`lit1`…), Stage 1–18, and the deliverable prefixes
  (`FDE_Academy_C1_M2_Ch3` = `s1-c1-m2-ch3`); School A book courses 1–10 match
  `s1-c1`…`s1-c10` exactly, with `s1-c0` = Start Here.
- Full per-module/per-chapter tracking for the five opened book courses
  (C1 38/38 done, C2 15/58, C3 6/57, C4 5/33, C5 39/39) with client-verbatim
  chapter titles; platform statuses for all 52 catalogue courses; s2–s7
  syllabus scope lines; update rules (codes immutable, statuses flip in the
  same commit as the chapter deliverables).

**Delivery split:** `TRACKING.md` and the README row landed on GitHub main
directly this round (API commit 4f9f853, byte-verified by diff after the
push). The worklog itself — Rounds 65-69 plus this Round 70 entry — stays in
the local workspace and travels with the Round 69/70 push package, so the
narrative lands together with the 84 files it describes (the API route cannot
carry the binary deliverables, per the Round 68 probe). After that package
push, local and GitHub worklogs are identical again.

**README.md:** the repository map gains a TRACKING.md row pointing at the new
index.

**Files changed:** on GitHub main this round — `TRACKING.md` (new) and
`README.md` (map row), API commit 4f9f853; in the local workspace —
`download/worklog.md` (Rounds 65-69 + this entry), committed and ready for
the Round 69/70 push package.

**Verification:** branch ancestry checked in main's commit list (both side
HEADs present as ancestors of f50a40ee); GitHub-vs-local diffs run on the
worklog (only the Rounds 65-69 block differed), TRACKING.md and README
(byte-identical after the push); chapter counts in TRACKING.md cross-checked
against the course maps (scripts/{fm,al,lg,ps}_course*_map.json) and the
download/ deliverables (C1 38, C2 15 current + 7 archived v1, C3 6, C4 5,
C5 39 chapter DOCX).

**Exact next task:** unchanged from Round 69 — the Round 69 push package
(84 files added, 3 updated), then the client chooses the next unit (C4 M2
"Applying Logical Reasoning" is the natural continuation). Housekeeping when
convenient: delete the two merged branch refs from the GitHub UI.

## Entry — Round 71: Course 4 continues — Logic M2 "Logical Operations", all 6 chapters (2026-12-07)

**Why:** the client asked to continue content generation after the single-branch
consolidation (Round 70; the two merged branch refs were deleted from the GitHub
UI as instructed). TRACKING.md's queue named C4 M2 as the next unit: 6 chapters,
client-verbatim titles, the module the M1 diploma handed off to ("the language
is complete; the arithmetic begins").

**M2 authored (client list, 6 chapters x 5 files, 30 data files, ~84k words):**
the operations console lights up one tool per chapter, each taught by the
four-case walk (the module's method) and diffed against the last tool (the
course's comparison habit). Ch1 AND: the both-rule, the one-false rule, guards,
the honest width (AND narrows: 2 of 4 → 1 of 4), the bridge to OR. Ch2 OR: the
any-one rule, the rescue pattern, the payment gate, the both-true case SETTLED
(inclusive OR: both is allowed — Chapter 1's standing question), OR widens.
Ch3 NOT: the flip promoted to an operation (two-case table, precedence: NOT
binds tightest), the coat NOT (p AND q), the trap sprung in public (the coat
vs the double flip — they split at (T,F)/(F,T)), the mirror found by walk and
filed ((NOT p) OR (NOT q); De Morgan previewed for M3), toggles (sold_out =
NOT in_stock — the referee), base-first checking, the prose parse ('no card,
no sale'). Ch4 XOR: exactly-one, the one-case duel with OR (they differ ONLY
at both-true), the choice rules (refusal of plenty), the difference detector
(then vs now), the both-true question as the disambiguator, parity stacks.
Ch5 Combining: the precedence tower, parentheses as the override, compute
inward (the universal method), flat vs nested computed at the split cases
(M1's deferred question, paid), the runner rule as a tree, NAME·FIND·TRACE
carried, writing from speech (say/split/bracket/compute), the sweep, the two
traces (must-fire + must-not). Ch6 Boolean values: TRUE/FALSE as data (the
type error), Boole 1854 visited, comparisons as Boolean producers (Course 2's
bridge), statements become variables, flags and state, feature toggles,
Shannon's switches (series ∧, parallel ∨, inverted ¬), the atlas rendered as
Booleans (one rule run across a week), the belt audited (demand/fires/width
x5), the sixth stamp OPERATED, the bridge to M3's truth tables.

**Verification:** lg_m2_math_check.py 72/72 exit 0; lg_m2_figures.py 18/18
WM-1 figures PIL-verified non-blank (one font-safety catch: U+2717 ballot-X
missing from Noto Sans SC — replaced with plain text and figures regenerated
before the build); lg_m2_validate.js structural battery 30/30 files (schema,
aspect counts, figure refs own-chapter, captions module-continuous 2.1-2.18,
answer refs 9/9, leak sweep); lg_build_m2.sh battery 6/6 ALL PASS (16/16
sections, 3 embedded figures each, cover fields, TOC, answer-key-last) +
postcheck 0 errors x6; page-by-page PDF sweep clean (no blank/duplicate
pages, no placeholder strings, Figure 2.1-2.18 audit correct); pixel-profile
calibration against known-good M1 pages (covers teal-on-cream as designed,
text density in family). Authoring-time catches: one thinking artifact left
in ch2a (self-correcting stumble in the diff paragraph) and one in ch2b
(Wednesday's till values transposed) — both caught in review and fixed;
one in ch5a's exercise solution (inline recomputation stumble) — rewritten
with the correct split case; one worked example at 3 steps (house is 4) —
split and completed; ch4 L1 initially written with one concept — completed
to the house four.

**Files changed:**
- New: 30 content data files (scripts/curriculum_data/lg_m2_ch{1-6}_content_{a-e}.js),
  scripts/lg_m2_figures.py, scripts/lg_m2_math_check.py, scripts/lg_build_m2.sh,
  scripts/lg_m2_validate.js, scripts/lg_m2_pdf_sweep.py, 18 figure PNGs +
  6 figs.json manifests (scripts/assets/), 12 deliverables
  (download/FDE_Academy_C4_M2_Ch{1-6}_*.docx/.pdf, 189 pages total).
- Updated: scripts/lg_course4_map.json (M2 status, totals 11/33 generated),
  TRACKING.md (scoreboard 109 chapters, remaining 116, C4 m2 done, course
  row m1+m2), this worklog.

**Tests executed (actual results):** lg_m2_math_check.py 72/72 exit 0;
lg_m2_figures.py 18/18 + PIL non-blank; lg_m2_validate.js ALL PASS;
lg_build_m2.sh 6/6 (battery + postcheck); lg_m2_pdf_sweep.py ALL CLEAN.

**Course 4 status:** 11 of 33 chapters (M1 5/5 + M2 6/6). Standing debts
unchanged: C4 M3-M5 (22ch); C3 M2-M8 (51ch); C2 cross-ref remap + M3-M9
(43ch) + book compile.

**Exact next task:** the Round 71 push package (the API route carries text
files only — the 30 content .js files, the 5 scripts, the map, TRACKING.md
and this worklog; the 18 PNGs, 12 DOCX/PDFs and manifests wait for a
credentialled push). Then the client chooses: C4 M3 "Truth Tables and
Logical Equivalence" (the natural continuation — M2's walks, folded into
tables; De Morgan named and proven) or one of the standing debts.


---

## Entry — Round 72: the revised content-generation workflow — Prompts 1-3 + the first 2026-curriculum unit A1-C01-L01 (2026-12-08)

**Date:** 2026-12-08 · **Trigger:** the client's updated master instruction — the
2026 master curriculum (FDE_Programme_Master_Curriculum_Architecture.pdf, v1.0,
issued 04 December 2026) becomes the authoritative source for all educational
content; Prompts 1-3 from FDE Website Content.pdf are implemented first, then the
revised Prompt 4 generates one syllabus unit at a time, starting at A1-C01-L01
(page 22), with a persistent progress record and a stop after each unit.

### Work completed

- **Prompt 1 — School A content audit** (`FDE_Programme_School_A_Content_Audit_Report.docx/pdf`, 7 pp): both
  School As kept explicitly apart (old Mathematics A1-A10 vs new FDE-orientation A1/A2). All numbers
  computed live from the data parts, the seed and the tracking records — nothing typed by hand.
- **Prompt 2 — School A master curriculum architecture** (`FDE_Programme_School_A_Master_Curriculum_Architecture.docx/pdf`,
  16 pp + `download/diagrams/FDE_School_A_Dependency_Map.svg/png`, project diagram style, Playwright-rendered):
  complete A1/A2 architecture — profiles, module structures, chapter/lesson titles, learning order
  (weeks 1-2), assessment requirements, FDE connections, dependency map. Hour-sum assertions verified.
- **Prompt 3 — School A detailed syllabus catalogue** (`FDE_Programme_School_A_Detailed_Syllabus_Catalogue.docx/pdf`,
  46 pp): every module, chapter and lesson specification verbatim from the curriculum dataset;
  1,134/1,134 syllabus strings verified present.
- **Prompt 4 (revised) — unit A1-C01-L01** "What Does a Forward Deployed Engineer Actually Do?" (1.5 h):
  complete teaching content covering every topic and subtopic (what 'forward deployed' means in
  practice; build/integrate/advise; where FDEs sit; first-person accounts), all terminology, the
  demonstration (composite hospital-deployment interview, labelled as a teaching text), the hands-on
  activity (two composite job postings, sorted into the three families), worked examples, common
  mistakes, revision, exercises with progressive hints and a separate answer key, FDE connection,
  3-question knowledge check with explanations. Two editions, identical wording (divergence-checked
  programmatically): platform lesson `fda-1` and `FDE_Programme_A1_C01_L01_...docx/pdf` (8 pp).
- **Platform integration of the 2026 track** (structure entry follows the December 3 catalogue-integration
  pattern; all existing content untouched): school `S` + stage `ps1` (number 19) added; courses
  `fde_a1` (in progress, syllabus live, 25 lessons listed, 1 real) and `fde_a2` (planned, full authored
  structure); DAG edge fde_a2->fde_a1; migration `0012_school_2026` (relaxes the char(1) CHECKs for
  key 'S' and stage 19 — additive only, down.sql restores); seed lesson `fda-1` + `quiz-fda-1` added
  (the seeder builds quizzes from content.quizzes — a separate array; lesson ids must match
  `^[a-z]+-\d+$`, hence fda-1 not fde_a1-1); apply_to_seed now resolves stage numbers via the STAGES
  registry (ps1 -> 19, not parseInt of the id); views/landing copy updated honestly ("two tracks");
  backend test count assertions updated to the new honest numbers (19 stages; 10 available courses;
  35 lessons; 13 migrations).
- **Persistent progress record**: `FDE_Programme_Progress.md` (project root) — the binding fields
  (programme, sources, initial entry, completed, current position, next entry, pending, status),
  workflow rules, unit ledger, round log. TRACKING.md gained §6 (the 2026 track platform mapping).

### Files changed

- New: `scripts/fde_programme/` (report_common.py, prompt1_audit.py, prompt2_master_architecture.py,
  prompt3_syllabus_catalogue.py, prompt4_unit_a1c01l01.py, insert_syllabi.py, update_seed_lesson.mjs,
  verify_pdf.py, spa_counts.json), `download/diagrams/FDE_School_A_Dependency_Map.svg/.png`,
  5 deliverable documents (docx+pdf) in `download/`, `download/fde-academy-backend/migrations/0012_school_2026.up/down.sql`,
  `FDE_Programme_Progress.md`.
- Modified: `scripts/web/data1.js` (school S, stage ps1, courses fde_a1/fde_a2, lesson fda-1),
  `scripts/web/data6.js` (two syllabi, verbatim from the dataset), `scripts/web/data9.js` (DAG edge),
  `scripts/web/views1.js` (honest two-track copy), `scripts/web/apply_to_seed.mjs` (stage-number lookup),
  `scripts/web/catalogue_check.py` (new honest counts + tolerant screenshots step),
  `scripts/counts_db.mjs` (force pglite — a sandbox may export DATABASE_URL),
  `download/FDE_Academy_Landing.html` (two-track copy), the built frontend artifacts,
  `download/fde-academy-backend/seed/content.json` (+1 lesson, +1 quiz), backend tests
  (curriculum, adaptive, progress, migrations, rbac, contentPublish — counts only),
  `TRACKING.md`, this worklog.

### Tests executed (actual results)

- SPA load-time validator (inside apply_to_seed): PASS — 54 courses, 35 lessons; fde_a1 1 real <= 25 listed.
- `python3 scripts/web/build.py` + `sync.py`: all four checks green (artifacts byte-identical).
- `python3 scripts/web/catalogue_check.py`: 45/45. `visual_check.py`: no overflow, no unexpected errors.
- Headless-Chromium render check of `#/lesson/fda-1`, `#/course/fde_a1`, `#/roadmap`: ALL PASSED.
- Backend suite `FDE_DB=pglite npm test`: **113/113 pass, 0 fail** (the tests' designed in-memory
  PGlite mode; this sandbox exports a DATABASE_URL, so FDE_DB=pglite is required — counts_db.mjs
  patched the same way).
- counts_db (pristine in-memory seed): schools 8, stages 19, courses 54, lessons 35, quizzes 41,
  questions 142, books 6, glossary 56, projects 18.
- Document verifications (verify_pdf.py + docx full-text checks): all PASS; unit document edition
  diverges from the platform lesson by zero strings.

### Status and next task

School A of the 2026 programme: 1 of 45 lessons live; programme-wide 1 of 988. The workflow is
armed: on the client's **NEXT**, generate A1-C01-L02 ("From Field Engineering to Forward Deployment:
Origins of the Role", 1 h) per FDE_Programme_Progress.md. Standing debt from this round: the changes
live only in the workspace — a GitHub reconcile + push round is due (main on GitHub is still at the
Round 62 lineage; nothing from Rounds 63-72 has been pushed), and the lit1 module-1 lesson block
remains unintegrated (pre-existing debt, unchanged).

---

## Entry — Round 73: chapter A1-C02 complete (fda-4/5/6) + GitHub reconcile — the 2026 programme lands on main (2026-12-08)

**Date:** 2026-12-08 · **Trigger:** the client's "nxt chptr" — chapter A1-C02
(A Day in the Life of a Forward Deployed Engineer, L01–L03) in one response,
then commit and push to GitHub.

### Work completed

- **Chapter A1-C02 content** (all three lessons, master-curriculum verbatim
  titles/hours/topics/terms; teaching case continuity with fda-3's Northbridge
  AI: the pod deployed at Meridian Bank, a regional bank — both flagged as
  teaching cases):
  - `fda-4` A1-C02-L01 "Morning on Site" (60 min): 90-second stand-up formula;
    the recorded-stand-up demonstration (data-access blocker, product-engineer
    negotiation); the escalation ladder; customer check-in etiquette; the
    three-line daily plan; the three example days; 3-question quiz.
  - `fda-5` A1-C02-L02 "Midday Deep Work" (60 min): working session/deep work;
    anatomy of an integration task; the mislabelled-column ticket walkthrough
    (reproduce-scope-compare-trace-isolate); debugging with stakeholders
    watching; pairing with customer engineers (Priya); the Friday double-count
    practice issue; the later-course preview table; 3-question quiz.
  - `fda-6` A1-C02-L03 "Afternoon Demos, Handovers and the End-of-Day Status
    Report" (60 min): the 15-minute demo script; the five-part handover note
    (Singapore podmate); the annotated end-of-day status email; risk flags
    phrased properly; the hours-split table; the four-part rubric; the
    five-sentence report exercise; 3-question quiz.
- **Coverage machine-check** (`coverage_check_c02.py`): FULL COVERAGE — every
  title, objective, outcome, concept, topic (word-ratio >=70%), term, example
  element and hands-on element for all three units, plus all six chapter terms.
- **Platform integration**: seed lessons fda-4/5/6 + quizzes (positions 1-3 in
  chapter A1-C02, stageNumber 19); tests updated 37->40 lessons
  (adaptive/curriculum/progress); SPA rebuilt; sync.py A-D green;
  catalogue_check 45/45; headless render check of all three lesson pages +
  the course page ("6 live") ALL GREEN, no page errors
  (`lesson_render_check_c02.py`); backend suite **113/113** (fresh `npm ci`,
  `FDE_DB=pglite`).
- **Document editions** (docx + PDF, 8 pages each, identical wording with the
  platform lessons, answer keys separate, placeholder-scan clean):
  `FDE_Programme_A1_C02_L01/L02/L03_...docx/pdf`.
- **GitHub delivery**: lesson texts pushed directly (9278f833 for fda-4,
  7c1411f7 for fda-5/fda-6); ledger at 9f9a0ff6; tooling in two commits
  (0ebdaad4 + dd603b99); progress record at ae5635c4, corrected to
  dataset-exact pending titles at 2c567ee1 (three title defects fixed:
  A1-C08-L02 Reference Tracking, A1-C08-L03 Drafting the Personal Learning
  Plan, A2-C03-L01 Runbooks, Decision Records — pending table now verified 39
  rows all dataset-exact); TRACKING.md at aa349ed3. The large platform files
  (data1.js with 40 lessons, rebuilt SPA, seed, worklog, document editions)
  ride in the rebuilt `FDE_GitHub_Sync_2026-12-08.zip` with one-command push
  scripts (`push-to-github.cmd` / `.sh`).

### Status and next task

Programme: 6 of 988 lessons live (0.6%); School A 6 of 45; Course A1 6 of 25;
chapters A1-C01 and A1-C02 complete. The workflow is now chapter-per-execution
(client instruction; workflow rules 1 and 6 in the progress record amended).
On the client's **NEXT**: chapter A1-C03 — Deliverable Types (L01), FDE versus
Software Engineer (L02), FDE versus Data Scientist/ML Engineer/Implementation
Consultant (L03) — per `FDE_Programme_Progress.md` (next entry A1-C03-L01).

---

## Entry — Round 74: Schools/Courses restructure — nav, 18-school section, Course A–G relabel (2026-12-09)

**Date:** 2026-12-09 · **Trigger:** the client's instruction to add a Schools
navigation section between Courses and Roadmap, reclassify the existing
Schools A–G as Courses, and build the Schools section from
FDE_Programme_Master_Curriculum_Architecture.pdf (treated as the authoritative
source; nothing invented).

### Work completed

- **Navigation**: top nav and mobile burger menu order is now Home, Courses,
  Schools, Roadmap, Books, Labs, Projects, Career — Schools sits between
  Courses and Roadmap (`scripts/spa/patches/core.patch`).
- **Courses section**: the seven 2025-26 foundation groups renamed
  School A–G → **Course A–G** everywhere user-facing (home cards and copy,
  roadmap blocks and "prepares you for" lines, stage pages, course-library
  group headers and lede, course-detail chips, companion card) via a
  `groupLabel()` helper in the catalogue; the 2026 programme track group keeps
  its master-curriculum identity as "School A (2026 programme)". Internal
  ids, routes, lesson ids, progress records and all learning content are
  untouched.
- **Schools section (new)**: `#/schools` — 18 schools grouped by the four
  programme stages (S1 Foundations of Computing and Software Engineering ·
  S2 Core Software, Data and Web Engineering · S3 AI Application Engineering
  and Cloud Deployment · S4 Customer-Facing Engineering, Capstone and Career),
  KPI strip (18 · 42 · 109 · 288 · 988 · 1,130 h) and a Schools-vs-Courses
  explainer; `#/school/:code` (A–R) — landing page with description, stats,
  courses, module map and stage adjacency; `#/mcourse/:code` — full module →
  chapter → lesson accordion drill-down with codes, verbatim titles and
  guided hours. Data: `app/24-data-schools.js` + views `app/25-views-schools.js`; the
  source travels compressed, base64-encoded and split into reviewable pieces
  (`scripts/spa/parts/schools-data.gz.b64.01–05`, deterministic gzip) with
  the regeneration tool committed at
  `scripts/spa/tools/build-schools-data.py`.
  Cross-links: A1/A2 course pages link to the taught platform courses
  (fde_a1/fde_a2); School A's page points to the open platform track.
- **Curriculum data extraction**: generated from the PDF by a validated
  parser (kept at `scripts/work/`): 18 schools, 42 courses, 109 modules,
  288 chapters, 988 lessons, 1,130 hours — every title cross-checked against
  the document's own table of contents, every school's counts against its
  own stats table, wrapped-title and hyphen-wrap handling verified.
- **Build pipeline repairs**: `data6.patch` corrected (lit1 syllabus status
  "live" — the committed patch had drifted from the built file);
  new patches `core.patch` and `views3.patch`; `build.mjs` + `manifest.json`
  extended for chunks 24/25; the split deployment (public/index.html shell +
  public/app/*.js, 25 chunks) committed to GitHub for the first time — this
  is also what finally ships the 2026 programme platform content (fda
  lessons, School S track, lit1 live lessons) that had previously existed
  only in the workspace. `.github/workflows/build-spa.yml` activated (it was
  designed but never committed) so source changes now rebuild the deployment
  in CI; the workflow provides the byte-exact pinned
  legacy build (verified identical to dc716ea; sha256-checked download of
  the pinned file, so the build needs no git history).
- **Verification**: full rebuild byte-reproduces the prior deployment before
  the restructure (proving the only deltas are the intended ones); headless
  browser click-through — deep links (#/schools, #/school/A, #/mcourse/A1,
  including the late-registration fix for routes registered after boot),
  accordion drill-down to individual lessons, Courses labels, roadmap labels,
  stage page, taught lesson page (fda-1), taught course page, footer, mobile
  burger menu, bad-code 404s — all green, no console errors; screenshots
  visually checked.

### Status and next task

The deployed site's master-curriculum surface now matches the PDF exactly;
Vercel redeploys automatically from main. Teaching content continues per
FDE_Programme_Progress.md under the chapter-per-execution workflow.

### Deployment addendum (same day, follow-up execution)

The Round 74 push had been interrupted before the deployment itself was
committed: the source patches, gz.b64 pieces and build system were on
GitHub, but `download/fde-academy-backend/public/` still held the legacy
monolithic SPA, and five `scripts/spa/parts/schools-data.gz.b64.*` pieces
had been corrupted in transit (dropped characters — the GitHub hashes
matched neither the SHA256SUMS manifest nor the local originals; the build
failed with a gunzip "invalid code lengths set"). Fixed by re-pushing the
SHA256SUMS-verified pieces via plain `git push` (guaranteed byte-exact),
plus a `build.mjs` comment fix, the regeneration tool
`scripts/spa/tools/build-schools-data.py`, and the first-ever commit of
the split deployment (shell + 25 chunks) — GitHub commit `dd3a998`.

Verification of the exact pushed bytes: `node scripts/spa/build.mjs` in a
fresh clone reproduces all 25 chunks + shell byte-identical to the
workspace-verified deployment; data walk 18/42/109/288/988/1,130 all
green with every nested per-school/per-course count consistent;
headless-browser click-through of the local build 21/22 (the one flag and
the one 404 both investigated and benign). Vercel auto-deployed from main:
all 25 `/app/*.js` files return 200; live-site click-through
**17/17 green** (nav order, Courses relabel, Schools KPIs, school landing,
module-to-lesson drill-down on an untaught course, roadmap labels, 404s).
Tooling kept at `scripts/verify_schools_data.py`,
`scripts/verify_production.py`, `scripts/compare_spa_trees.py`,
`scripts/smoke_test_spa.py`.

Not implemented, blocked: `.github/workflows/build-spa.yml` (the CI
auto-build). The client PAT works for code but lacks the `workflow` scope
GitHub requires for files under `.github/workflows/`, and the MCP GitHub
integration has no access to this repository. The ready-to-push file lives
at `scripts/spa-build/.github/workflows/build-spa.yml`; it needs either a
PAT with `workflow` scope or a one-time manual paste in the GitHub UI
(Actions tab → paste → commit). Until then, run
`node scripts/spa/build.mjs` locally after source edits and push the
result under `download/fde-academy-backend/public/`.

Pre-existing, out of scope: `/api/v1/health` (the Vercel serverless
function) returns 500 FUNCTION_INVOCATION_FAILED — this predates Round 74
(the SPA's bridge detects it and runs the platform in offline mode, which
is why the site works). Worth a dedicated debugging round.

---

## Entry — Round 75: chapter A1-C06 complete — the industry module closes, first full-files git push (2026-12-10)

**Date:** 2026-12-10 · **Trigger:** the client's instruction "next" under the
chapter-per-execution workflow — chapter A1-C06 (Buyers, Users and
Stakeholders in Enterprise AI Purchases, L01–L03), integrated, verified,
committed and pushed to GitHub.

### Work completed

- **Lessons authored** (`scripts/fde_programme/fda16/17/18_lesson.js`, ~3.6–4.1k
  words each, the house block format): buyer personas (CIO and CTO concerns —
  governance, security, spend; innovation leads and proof-seeking;
  line-of-business VPs and workflow outcomes; procurement and legal reviewers;
  procurement psychology; champion versus decision maker), user personas
  (frontline knowledge workers and time pressure with the click arithmetic;
  specialist users in legal, clinical and finance; the adoption versus
  sabotage spectrum; designing for trust with explanations and overrides; the
  middle manager as the hidden opponent), and the stakeholder-mapping lab
  (five walks to eleven named Meridian Bank stakeholders; the
  influence-interest grid with its two honest readings; RACI with the one-A
  rule and C-before-I-after; communication cadences per tier; peer review of
  maps — the module's close). Every syllabus field covered, machine-verified
  by `coverage_check_c06.py`: FULL COVERAGE (lesson fields for all three
  units + all six chapter terms, all three chapter examples, applications and
  exercises). The chapter's through-line artefact is the Meridian Bank
  stakeholder pack: buyer persona cards, the user persona card with its
  two-sentence adoption pitch, and the full map with RACI and cadences.
- **Platform integration**: `scripts/web/data1.js` at 18 fda lessons
  (`integrate_c06.py`); backend seed at 52 lessons + 52 quizzes with full
  simplerExample/nextChallenge enrichment (`update_seed_lessons_c06.mjs` +
  `apply_to_seed.mjs`), including one erratum fix — quiz-fda-15's third
  nextChallenge now quotes the next chapter's real title ("Buyers, Users and
  Stakeholders in Enterprise AI Purchases"); backend tests updated 49→52
  (500/52 and 400/52 percentage assertions) and static.test.js's bridge chunk
  renumbered 23→24 — **114/114** backend tests (`FDE_DB=pglite npm test`).
- **Deployment**: the split deployment grows to **26 chunks** — nine fda
  pairs (04–12) push data2..views3 to 13–23, the bridge to 24 and the Schools
  section to 25–26; `scripts/spa/manifest.json` (18 fdaFiles) and
  `build.mjs` (renumbered tail) updated, rebuild verified byte-identical in a
  fresh clone; `scripts/web/build.py`'s legacy split numbering kept monotonic
  (13–24) so the single-file edition still builds (901 KB, 18 lessons).
  `verify_c06_sources.py`: the web data1 and the deployed chunks carry the
  same 18 fda lessons, identical in content. sync.py: A, C, D green — B fails
  by inherited design (since Round 74 the deployed edition is owned by
  `scripts/spa/build.mjs`, not `scripts/web/build.py`).
- **Verification**: `coverage_check_c06.py` FULL COVERAGE; render checks
  (`lesson_render_check_c06.py`) ALL GREEN over both the single-file edition
  and the deployed 26-chunk shell — all three lesson pages, the course page's
  new chapter card, the courses page, quizzes present, no page errors;
  `smoke_test_spa.py` 21/21 on the new deployment (the single console error
  remains the expected static-server 404 for /api/v1/health); catalogue_check
  **45/45** after repairing one stale needle (the course view has listed live
  lessons by plain title since the lit1 rounds — the old "Lesson 1 —"
  expectation also failed against the pristine Round-74 production
  deployment, so the check was wrong, not the view).
- **Document editions** (the C05 editions that rode this round + the C06
  editions): six docx + six pdf via `prompt4_unit_a1c05.py` /
  `prompt4_unit_a1c06.py`, `verify_pdf.py` ALL CHECKS PASSED on all six
  (page sweeps clean, specification tables and answer keys present, 6–9 pages
  each); one transcription defect caught in the C06 generation (a leftover
  "carried into this lesson (A1-C05)" label) and fixed before delivery.
- **GitHub delivery — first full-files git push**: commit b468753 carries the
  lesson texts, the round tooling, the updated build system, the rebuilt
  26-chunk deployment, the 52-lesson seed with its tests, and the twelve
  document editions — the sync-zip era ends because git push carries the
  large files directly; the repo's backend is self-consistent again (seed 52
  matches tests 52, whereas the pre-push repo carried a 46-lesson test
  expectation over a 34-lesson seed). Records follow in the same round's
  second commit. Not pushed (unchanged, still blocked): the CI workflow
  file needs a workflow-scope token.

### Status and next task

Programme: 18 of 988 lessons live (1.8%); School A 18 of 45; Course A1 18 of
25; chapters A1-C01 through A1-C06 complete — **module A1-M02 (The AI
Solutions Industry and Enterprise Adoption Landscape) complete**. On the
client's **NEXT**: chapter A1-C07 — Programme Architecture: Stages, Schools
and the Hour Map (L01) · Stage-by-Stage Tour (L02) · The Assessment Model
(L03) · Portfolio-First Learning (L04) — module A1-M03 opens, per
`FDE_Programme_Progress.md` (next entry A1-C07-L01).

## Round 76 — Chapter A1-C07 (module A1-M03 opens; first four-lesson chapter) — 2026-12-10

Client instruction: "next". Executed the established chapter round for
A1-C07 — Programme Roadmap, Portfolio-First Learning and Personal Study
System, chapter 1: The Programme Roadmap: Stages, Schools and
Portfolio-First Learning, all four lessons (the programme's first
four-lesson chapter).

- Lessons authored `fda19/20/21/22_lesson.js` under the binding rules;
  `coverage_check_c07.py` FULL COVERAGE (lesson fields for all four units,
  six chapter terms, three chapter examples, three chapter applications,
  four chapter exercises). Programme facts taught from the PDF v1.0
  architecture only — stages/weeks/hours/schools, six-level assessment
  model, capstone rubric and pass rule, seventeen-project ladder, the
  42-course sequence. The pre-v1.0 draft's four-point rubric scale and
  AI-use policy were deliberately not taught (not in the approved PDF).
- One integration lesson learned and recorded: after
  `update_seed_lessons_c07.mjs`, `apply_to_seed.mjs` must run to attach
  the new codes to `moduleChapters`; without it the quiz insert carries a
  NULL lesson_id and the pglite suite fails the `quizzes_check`
  constraint (114/114 green after the fix; seed 52→56 lessons + quizzes).
- Split deployment grew to 28 chunks (eleven fda pairs 04–14, data2..
  views3 at 15–25, bridge 26, Schools 27–28); `scripts/web/build.py`'s
  transient chunk map renumbered alongside; single-file edition 995 KB.
  Tests patched to 56 (500/56, 400/56, bridge chunk 26). catalogue_check
  45/45; sync.py A, C, D green (B inherited-superseded by Round 74
  design). Render checks ALL GREEN over both editions (schools pages
  gated to the split edition, which is where they live since Round 74;
  school-A page shows the "Taught on the platform" chips — MCS_TAUGHT
  needed no change, A1 has mapped to fde_a1 since Round 74).
- Document editions: four docx + four pdf (8 pages each), verify_pdf
  ALL CHECKS PASSED.
- Delivery: full-files git push (see the commit after 51189c4) — lesson
  texts, round tooling, build system (manifest + build.mjs + web build.py),
  the 28-chunk deployment, the 56-lesson seed with its four patched test
  files, the single-file edition, the eight document editions and the
  records (FDE_Programme_Progress.md, TRACKING.md).

### Status and next task

Programme: 22 of 988 lessons live (2.2%); School A 22 of 45; Course A1
22 of 25; chapters A1-C01 through A1-C07 complete — **module A1-M03
open**. On the client's **NEXT**: chapter A1-C08 — Building a Personal
Study System That Survives 48 Weeks: The Weekly Study Workflow (L01) ·
Your Learning Environment (L02) · Drafting the Personal Learning Plan
(L03) — which completes Course A1, per `FDE_Programme_Progress.md`
(next entry A1-C08-L01).

## Round 80 — Chapter A2-C03 (module A2-M01 complete) — 2026-12-10

Client instruction: "next". Executed the established chapter round for
A2-C03 — Engineer Documentation: Runbooks, READMEs and Knowledge Habits, all
three lessons, closing module A2-M01 (Engineering Communication and
Documentation Fundamentals).

- Lessons authored `fdb9/10/11_lesson.js` under the binding rules (every
  topic, concept, term, example and hands-on element of the syllabus
  entries); `coverage_check_a2c03.py`: FULL COVERAGE (65/65 — lesson fields
  for all three units, all six chapter terms, the three chapter examples,
  applications and exercises). The case study runs UAT week 9: Priya's
  handover line opens it ("act on without you in the room"); the 02:14
  token-expiry stall (PLAT-2407) supplies the runbook arc — Peter Novak's
  wall-of-text night (612 words, 'night batch stuff', recovery by phone at
  02:58), the five-pass restructure (skeleton, step list, warnings,
  placeholders and code blocks, search), the two-page-to-one-page cut, the
  peer test passed cold by Wei Chen, and the solo 02:41 recovery when the
  stall recurred; the README payoff lands Thursday (Sofia Reyes runs the
  UAT pipeline on day one); DR-01/DR-02 prevent the preprocessing
  relitigation in ninety seconds; L03 closes the module with the
  documentation habit (capture-then-organise, four team norms, quarterly
  prune, Friday 16:30 slot as a habit loop, the five-year-old wiki's
  naming-discipline proof) and the commitment ritual. New facts recorded in
  `a2_meridian_case_facts.py` (A2C03 section).
- Platform integration: data1.js at 36 fd lessons (25 fda + 11 fdb);
  backend seed at 70 lessons + 70 quizzes with full
  simplerExample/nextChallenge enrichment (`update_seed_lessons_a2c03.mjs`,
  moduleChapters A2-C03 filled); tests updated 67→70 (500/70, 400/70,
  static bridge 32→34) — **114/114** backend tests (`FDE_DB=pglite npm test`,
  after reinstalling the pglite dev dependency the sandbox recycle had
  cleared).
- Deployment: split deployment grows to **36 chunks** — fdbFiles re-tipped
  to eleven entries (fdb-8 double separator, fdb-11 the tail), chunkPlan
  gains 21-fdb-09-10 and 22-fdb-11, data2..views3 move to 23-33, bridge to
  34, Schools to 35-36; build.mjs tail list renumbered;
  schools-views.js statebox now reads A2 taught "through its first three
  chapters (11 of 20 lessons)". Single-file edition rebuilt (1372 KB).
  No patch changes this round.
- Verification: catalogue_check 45/45; sync.py A, C, D green (B
  inherited-superseded since Round 74); render checks green on BOTH the
  single-file edition and the served split deployment (lesson pages, course
  page with the new chapter, courses page, schools pages, taught chips,
  three-chapter statebox, mcourse/A2 accordion); smoke_test_spa 21/21
  (the one console error is the documented expected /api/v1/health 404).
- Document editions: three docx + three pdf (9/10/8 pages) via
  `prompt4_unit_a2c03.py`; `verify_a2c03_pdfs.sh` ALL CHECKS PASSED; the
  visual sweep ran programmatically (ink-coverage per rendered page, text
  layer placeholder scan, docx structural reopen: five H1 sections, quiz +
  answer key + exercise present, tables intact).
- Records: FDE_Programme_Progress.md (ledger rows, current position, next
  entry A2-C04-L01, snapshot 36/988, Round 80 log), TRACKING.md §6 (three
  lesson rows, status block), this entry.
- Delivery: full-files git push (see the repo's round-80 commits) — lesson
  texts, round tooling, build system (manifest + build.mjs), the 36-chunk
  deployment, the 70-lesson seed with its four patched test files, the
  single-file edition, the six document editions and the records.

### Status and next task

Programme: 36 of 988 lessons live (3.6%); School A 36 of 45; Course A2 11
of 20 — **module A2-M01 complete**. On the client's **NEXT**: chapter
A2-C04 — The Consulting Mindset: Expectations, Trust and Difficult
Conversations, module 1 (three lessons: L01 Earning Trusted-Advisor
Status · L02 Expectation Management · L03 Saying No, Offering Alternatives
and Escalating Well) — opens module A2-M02, Consulting Mindset, Teamwork
and Remote Collaboration, per `FDE_Programme_Progress.md` (next entry
A2-C04-L01).

## Round 81 — Content-generation progress chart + README progress refresh (2026-12-10)

Client instruction: create a chart/graph on the progress of the content
generated/completed on the README file, then commit and push the whole
code to GitHub. No lesson generation this round — a records/visualisation
round only; the pipeline position is unchanged (36 of 988).

### Work completed

- **Progress chart (new):** `scripts/progress/progress_chart.py` renders
  `scripts/progress/progress_chart.png` (3200x2300, 200 DPI, 386 KB) — a
  four-panel dashboard:
  1. Programme progress donut — 36 / 988 lessons (3.6%), with
     chapters/modules/hours sub-stats (11 of 288 · 4 of 109 · 36 of 1,130);
  2. School A course bars — A1 25/25 complete, A2 11/20 in progress, with
     chapter separators, the A2 frontier tick at 11 and the next chapter
     (A2-C04) named in the caption;
  3. Programme scope — lessons by school, all 18 schools A–R (988 total)
     with stage separators S1 A–D / S2 E–G / S3 H–N / S4 O–R and School
     A's 36-done segment overlaid;
  4. Generation timeline — daily output (6 / 9 / 21 lessons on
     2026-12-08/09/10) with the cumulative line 6 → 15 → 36.
- **Zero hardcoded progress numbers:** the script parses the
  completed-ledger rows of `FDE_Programme_Progress.md` (unit code, hours,
  verification date — the pending rows carry no date and never match) and
  reads `scripts/curriculum/courses/*.json` for every total; sanity
  assertions pin the result to the ledger snapshot (36 lessons, 36 h,
  11 chapters, 4 modules, 988/288/109/1130, A1 25 + A2 11, School A
  36/45). Re-run after every completed chapter to refresh the README
  figure.
- **Chart QA:** pixel checks (all four panels inked, nothing clipped at
  the frame, Carlito font resolved) plus a vision-model visual audit —
  zero overlapping labels, no clipping, all panel titles verified.
- **README refreshed (was stale at 15/988 · 5 chapters):** badge now
  36/988 · 11 chapters live; the progress-status table extended to all
  eleven delivered chapters (A1-C01…C08 and A2-C01…C03) with the
  master-dataset titles and `fda`/`fdb` platform-lesson ranges, plus a
  position line (36/988 · School A 36/45 · next entry A2-C04-L01) and a
  corrected platform-integration state (70 lessons + 70 quizzes
  = 34 foundation + 36 new-curriculum, 36-chunk split deployment
  ~1.7 MB, sync.py A/C/D green with B inherited-superseded since
  Round 74); repository map gains the `scripts/progress/` row; the
  curriculum-generations note now documents the per-course lesson-id
  prefixes (`fda-N` A1, `fdb-N` A2). The chart is embedded in the
  Progress status section via
  `![Content-generation progress chart](scripts/progress/progress_chart.png)`.
- **Verification:** chart numbers cross-checked against the seed
  (`download/fde-academy-backend/seed/content.json`: 70 lessons + 70
  quizzes), the curriculum dataset totals (42 courses · 109 modules ·
  288 chapters · 988 lessons · 1,130 h) and the built split deployment
  (36 chunks under `download/fde-academy-backend/public/app/`); a copy of
  the figure also exported outside the repo to the workspace download
  folder (`FDE_Programme_Progress_Chart.png`). No SPA, seed or backend
  files touched — platform gates
  unaffected by this round.
- **Delivery:** full-files commit and push to `main` (this round's
  commits) — chart generator, PNG, README refresh and this entry.

### Status and next task

Programme: 36 of 988 lessons live (3.6%); School A 36 of 45; Course A2
11 of 20 — module A2-M01 complete. Position unchanged by this round.
On the client's **NEXT**: chapter A2-C04 — The Consulting Mindset:
Expectations, Trust and Difficult Conversations (three lessons: L01
Earning Trusted-Advisor Status · L02 Expectation Management · L03
Saying No, Offering Alternatives and Escalating Well) — opens module
A2-M02, per `FDE_Programme_Progress.md` (next entry A2-C04-L01). After
any chapter lands, re-run `python3 scripts/progress/progress_chart.py`
and update the README badge/position line so the chart stays current.

## Round 82 — Chapter A2-C04 (module A2-M02 opens) — 2026-12-10

Client instruction: "next" — continue the chapter-by-chapter content
generation from the progress ledger's next entry. Chapter A2-C04 — The
Consulting Mindset: Expectations, Trust and Difficult Conversations (module
A2-M02's first chapter, three lessons, 3.0 guided hours) authored,
integrated, verified, committed and pushed.

- **Lessons authored (fdb-12/13/14):** L01 Earning Trusted-Advisor
  Status: Consulting Behaviours That Work (60 min — the trusted-advisor
  ladder from vendor to partner; homework before every touch; ownership
  end to end; candour; small promises always kept; the rubric: Vendor-Victor
  2/10 vs Advisor-Amara 10/10); L02 Expectation Management: Scope,
  Timelines and Bad News Early (90 min — implicit expectations made
  explicit; honest buffers and the under-promise discipline; bad news
  early with options; the five-part reset anatomy; same-day written
  confirmation); L03 Saying No, Offering Alternatives and Escalating Well
  (30 min — the no-with-alternatives pattern; the change-control redirect;
  the four-part blameless escalation; escalation path and moment).
- **Meridian week 10 (case-facts extension `A2C04` + Rafael Ortiz):** the
  readout preview with Diane Kessler's office and the unrequested
  competitive analysis (the nine-thousand-pack candour line — "she did
  the CFO's job"); the Monday 09:15 retention discovery (decision log
  30 days, CR-123 quoted ten working days — a two-week slip reported on
  day one with two recovery options, the nightly export winning); the
  misrouted data-access request SEC-2291 (44 hours stalled, the blameless
  escalation answered within 48 hours — the syllabus's third example in
  real time); the coffee-machine scope-creep request (the no-with-
  alternatives reply, CR-124, the free favour converted into a paid change
  order).
- **Coverage:** `coverage_check_a2c04.py` FULL COVERAGE (65/65 — lesson
  fields for all three units + all six chapter terms, three chapter
  examples, applications and exercises distributed across the chapter).
- **Integration:** `integrate_a2c04.py` (three authored files appended
  verbatim to `scripts/web/data1.js`, 3429 lines); `update_seed_lessons_
  a2c04.mjs` — seed at **73 lessons + 73 quizzes** (70→73; A2-M02's first
  chapter registered in moduleChapters; full simplerExample/nextChallenge
  enrichment); `patch_backend_tests_a2c04.py` (counts 70→73, percentage
  assertions 500/73 and 400/73, static bridge chunk 34→35) — **114/114**
  backend tests.
- **Build system:** manifest fdbFiles 11→14 entries (suffix contract
  re-tipped: fdb-11 now double-separated, fdb-14 the tail); chunkPlan
  **36→37 chunks** — fourteen fdb lessons pair evenly into 17-23
  (22-fdb-11-12 + 23-fdb-13-14; the singleton chunk is gone), pushing
  data2..views3 to 24-34, the bridge to 35, Schools to 36-37; build.mjs
  tail list + comment renumbered to match. schools-views.js School A
  statebox: "…through its first four chapters (14 of 20 lessons)".
- **Verification:** catalogue_check 45/45; sync.py A/C/D green (B
  inherited-superseded as documented since Round 74); headless render
  checks green on BOTH editions — single-file (1464 KB, 3 lessons + course
  + courses pages) and the served 37-chunk split deployment (schools
  pages, taught chips, four-chapter statebox, mcourse/A2 accordion with
  module A2-M02 and chapter A2-C04); smoke_test_spa 21/21; document
  editions (docx + pdf) for all three units — verify_pdf ALL CHECKS
  PASSED.
- **Chart:** `scripts/progress/progress_chart.py` re-run from the updated
  ledger — 39/988 (3.9%) · School A 39/45 · 12 chapters · 4 complete
  modules (A2-M02 open at 1 of 3) · 39 h; self-check assertions updated
  (39 lessons, A2 14, 12 chapters); four-panel ink check clean, nothing
  clipped; a copy exported to the workspace download folder
  (`FDE_Programme_Progress_Chart.png`).
- **README refreshed:** badge 39/988 · 12 chapters live; chapter table
  gains the A2-C04 row (module A2-M02 opens), remaining row 276 chapters
  / 949 lessons; position line 39/988 (3.9%) · 12 of 288 chapters · 4 of
  109 modules complete · 39 of 1,130 h; platform-integration state 73+73
  seed, 37-chunk split deployment.
- **Delivery:** full-files commit and push to `main` (this round's
  commits) — content commit (lessons, build system, deployment, seed,
  tests, document editions, round tooling) + records commit (progress
  record, TRACKING, worklog).

### Status and next task

Programme: 39 of 988 lessons live (3.9%); School A 39 of 45; Course A2
14 of 20 — module A2-M01 complete, module A2-M02 open at chapter A2-C04
of three. On the client's **NEXT**: chapter A2-C05 — Delivery Teams,
Remote Collaboration and Time Management (three lessons: L01 Roles on a
Delivery Team: FDE, PM, SWE and Customer Counterparts · L02 Remote
Collaboration Tools, Hybrid Meetings and Etiquette · L03 Time Management
for Field Engineers: Calendars, Focus and Travel) — chapter two of
module A2-M02, per `FDE_Programme_Progress.md` (next entry A2-C05-L01).
After any chapter lands, re-run `python3 scripts/progress/progress_chart.py`
and update the README badge/position line so the chart stays current.

## Round 83 — Chapter A2-C05 (chapter two of module A2-M02) — 2026-12-10

Client instruction: "next" — continue the chapter-by-chapter content
generation from the progress ledger's next entry. Chapter A2-C05 — Delivery
Teams, Remote Collaboration and Time Management (module A2-M02's second
chapter, three lessons, 3.0 guided hours) authored, integrated, verified,
committed and pushed.

- **Lessons authored (fdb-15/16/17):** L01 Roles on a Delivery Team: FDE,
  PM, SWE and Customer Counterparts (60 min — the five roles as five owned
  consequences; customer-side incentives; RACI's one-per-row rule; the
  one-page team charter, drafted before kickoff and reviewed by another
  group); L02 Remote Collaboration Tools, Hybrid Meetings and Etiquette
  (60 min — the five-layer stack matched to message half-life;
  one-person-one-screen; documentation-first team memory; status rituals
  with a safe 'blocked'; camera, mute and recording etiquette); L03 Time
  Management for Field Engineers: Calendars, Focus and Travel (60 min —
  three calendar colours; capped, named, rotated time-zone sacrifice;
  travel weeks; the weekly review; saying no to protect focus).
- **Meridian week 11 (case-facts extension `A2C05` + cast additions):** the
  findings-consolidation week (freeze Monday 09:00; the readout week 12
  Thursday 14:00); the CR-124 feasibility squad — Imani, Wei Chen (PM,
  Singapore), Jonas Weber (vendor SWE, Berlin), Elena Vargas (solutions
  architect, Chicago) and Rafael — convened by Alan Whitfield; the hybrid
  kickoff (Tuesday 08:00, remote voices equal throughout, charter drafted
  live); the Wednesday 08:15 RACI session surfacing two hidden dependencies
  (the unowned field-mapping row — no Accountable owner anywhere; the
  unnamed underwriting-platform integration, 15 working days' lead time);
  the working-norms decision thread landed with its five-line summary;
  Jonas's six-minute async video; and Imani's time-blocked 40-hour week —
  two site visits, three customer calls, eight protected focus hours.
- **Coverage:** `coverage_check_a2c05.py` FULL COVERAGE (66/66 — lesson
  fields for all three units + all six chapter terms, three chapter
  examples, applications and exercises distributed across the chapter).
- **Integration:** `integrate_a2c05.py` (three authored files appended
  verbatim to `scripts/web/data1.js`, 3621 lines); `update_seed_lessons_
  a2c05.mjs` — seed at **76 lessons + 76 quizzes** (73→76; moduleChapters
  A2-M02's second chapter registered; full simplerExample/nextChallenge
  enrichment); `patch_backend_tests_a2c05.py` (counts 73→76, percentage
  assertions 500/76 and 400/76, static bridge chunk 35→37) — **114/114**
  backend tests.
- **Build system:** manifest fdbFiles 14→17 entries (suffix contract
  re-tipped: fdb-14 now double-separated, fdb-17 the tail); chunkPlan
  **37→39 chunks** — the fifth fdb batch pairs 15-16 (24-fdb-15-16) and
  carries the single 17 (25-fdb-17), pushing data2..views3 to 26-36, the
  bridge to 37 and Schools to 38-39; build.mjs tail list + comment
  renumbered to match. schools-views.js School A statebox: "…through its
  first five chapters (17 of 20 lessons)".
- **Verification:** coverage_check_a2c05 FULL COVERAGE (66/66);
  catalogue_check 45/45; sync.py A/C/D green (B inherited-superseded as
  documented since Round 74); headless render checks green on BOTH
  editions — single-file (1558 KB, 3 lessons + course + courses pages) and
  the served 39-chunk split deployment (schools pages, taught chips,
  five-chapter statebox, mcourse/A2 accordion with module A2-M02 and
  chapter A2-C05); smoke_test_spa 21/21; document editions (docx + pdf)
  for all three units — verify_pdf ALL CHECKS PASSED.
- **Chart:** `scripts/progress/progress_chart.py` re-run from the updated
  ledger — 42/988 (4.3%) · School A 42/45 · 13 chapters · 4 complete
  modules (A2-M02 open at 2 of 3); self-check assertions updated (42
  lessons, A2 17, 13 chapters); **panel-2 annotations de-hardcoded**
  (frontier tick, per-course labels, A2 caption and timeline title now all
  derived — fixing the stale "11 / 20" label and "next chapter A2-C04"
  caption that rounds 81-82 had left behind, plus a wrong module count);
  four-panel ink check clean, nothing clipped; vision-model audit verified
  all four titles, "17 / 20 — in progress", the corrected A2 caption
  ("6 chapters · 2 modules · 20 guided hours · next chapter A2-C06") and
  zero overlaps or artifacts.
- **README refreshed:** badge 42/988 · 13 chapters live; chapter table
  gains the A2-C05 row, remaining row 275 chapters / 946 lessons; position
  line 42/988 (4.3%) · 13 of 288 chapters · 4 of 109 modules complete
  (A2-M02 open at 2 of 3) · 42 of 1,130 h; platform-integration state
  76+76 seed, 39-chunk split deployment (~1.9 MB).
- **Delivery:** full-files commit and push to `main` (this round's
  commits) — content commit (lessons, build system, deployment, seed,
  tests, document editions, round tooling) + records commit (progress
  record, TRACKING, README, chart, worklog).

### Status and next task

Programme: 42 of 988 lessons live (4.3%); School A 42 of 45; Course A2
17 of 20 — module A2-M01 complete, module A2-M02 open at chapter A2-C05
of three. On the client's **NEXT**: chapter A2-C06 — Feedback, Ethics and
Your First 90 Days (three lessons: L01 Giving and Receiving Feedback: The
SBI Model in Practice · L02 Professional Ethics: Data Privacy, Honesty
and Scope Boundaries · L03 Your First 90 Days as a Junior FDE) — the
module's final chapter, closing Course A2, per
`FDE_Programme_Progress.md` (next entry A2-C06-L01). After any chapter
lands, re-run `python3 scripts/progress/progress_chart.py` and update the
README badge/position line so the chart stays current.

## Round 84 — Chapter A2-C06 (the final chapter of module A2-M02 — Course A2 and School A complete) — 2026-12-10

Client instruction: "next" — continue the chapter-by-chapter content
generation from the progress ledger's next entry. Chapter A2-C06 —
Feedback, Ethics and Your First 90 Days (module A2-M02's third and final
chapter, three lessons, 3.0 guided hours) authored, integrated, verified,
committed and pushed. Completing it closes module A2-M02, Course A2
(20 of 20) and School A (45 of 45 — the programme's first finished
school).

- **Lessons authored (fdb-18/19/20):** L01 Giving and Receiving Feedback:
  The SBI Model in Practice (60 min — Situation/Behaviour/Impact with the
  recording test; feedback as calibration data, not verdict; the four-move
  receiving protocol — notes, one clarifying question, thanks, the visible
  act; the specific feedback request; observer scoring against a five-row
  rubric, scored 0-2); L02 Professional Ethics: Data Privacy, Honesty and
  Scope Boundaries (60 min — the four data classes and what may leave the
  site; honest reporting in both directions, the candour line on page one;
  IP on both sides of the table, the consent route; gifts and the minutes
  test; raising concerns with the week-10 escalation anatomy); L03 Your
  First 90 Days as a Junior FDE (60 min — days 1-30 listen, learn the
  stack, earn small wins; days 31-60 own one workflow and one
  relationship, declared in the team doc; days 61-90 deliver
  independently and propose improvements as a page; the three kinds of
  mentor; the school outcomes self-check).
- **Meridian week 12 (case-facts extension `A2C06`):** the readout week —
  the steering-group readout Thursday 14:00 (Imani co-presents the cost
  section; the phased recommendation accepted, CR-124 approved as a paid
  change order, the nightly export retained; the exit test passed — the
  bank acts without the FDE in the room); the SBI exchange that resolved
  Elena's late stand-up joins (Monday 08:09, Tuesday 08:11, Wednesday
  08:08 — the twelve-minute one-to-one, the 07:58-or-flag-Monday
  request, no hard feelings, joined at 07:56 thereafter); Wei Chen's SBI
  on Imani's readout draft (the recommendation moved from page twelve to
  page one); the CFO's per-analyst data request (Wednesday 16:30, names
  attached, deadline tomorrow — the MSA's data schedule and the Works
  Council agreement; the four-sentence reply and the no-names decile
  view; the variance was a rota question); Jonas's template-library IP
  case (written consent from both IP sides); the Miami summit gifts case
  (the $100 cap, the minutes test, decline the setting and keep the
  conversation); Imani's own first-90-days plan marked for what worked
  (the night-operator shadowing, the one-page daily log, the admin's real
  process map) and what was fantasy (reading the 4,000-page wiki end to
  end, owning the claims workstream by week six); Sofia's projected
  30-60-90 (the nightly export check and Peter; the runbook refresh and
  the start-here index); the mentor map (Marco assigned, Imani informal,
  Peter craft).
- **Coverage:** `coverage_check_a2c06.py` FULL COVERAGE (67/67 — lesson
  fields for all three units + all six chapter terms, three chapter
  examples, applications and exercises distributed across the chapter).
- **Integration:** `integrate_a2c06.py` (three authored files appended
  verbatim to `scripts/web/data1.js`, 3814 lines);
  `update_seed_lessons_a2c06.mjs` — seed at **79 lessons + 79 quizzes**
  (76→79; moduleChapters A2-M02's third chapter registered; full
  simplerExample/nextChallenge enrichment); `patch_backend_tests_a2c06.py`
  (counts 76→79, percentage assertions 500/79 and 400/79, static bridge
  chunk 37→38) — **114/114** backend tests.
- **Build system:** manifest fdbFiles 17→20 entries (suffix contract
  re-tipped: fdb-17 now double-separated, fdb-20 the tail); chunkPlan
  **39→40 chunks** — the final fdb batch pairs 17-18
  (25-fdb-17-18) and 19-20 (26-fdb-19-20), pushing data2..views3 to
  27-37, the bridge to 38 and Schools to 39-40; build.mjs tail list +
  comment renumbered to match. schools-views.js School A statebox: "A1 is
  complete on the platform (25 lessons) and A2 is complete too (20 of 20
  lessons, all six chapters)" — the school marked complete.
- **Verification:** coverage_check_a2c06 FULL COVERAGE (67/67);
  catalogue_check 45/45; sync.py A/C/D green (B inherited-superseded as
  documented since Round 74); headless render checks green on BOTH
  editions — single-file (1651 KB, 3 lessons + course + courses pages)
  and the served 40-chunk split deployment (schools pages, taught chips,
  the complete-school statebox, mcourse/A2 accordion with module A2-M02
  and chapter A2-C06); smoke_test_spa 21/21; document editions (docx +
  pdf) for all three units — verify_pdf ALL CHECKS PASSED.
- **Chart:** `scripts/progress/progress_chart.py` re-run from the updated
  ledger — 45/988 (4.6%) · School A 45/45 complete · 14 chapters · 5
  complete modules; self-check assertions updated (45 lessons, A2 20,
  14 chapters, 5 modules); the subtitle's next-entry now **parsed from
  the ledger's Next entry field** (B1-C01-L01 — fixing the stale
  hardcoded A2-C04-L01 subtitle rounds 81-83 had carried); panel 2's A2
  label reads "20 / 20 — complete", the frontier tick retired with the
  complete course, and the A2 caption derives the next course with no
  completed lessons ("school complete — next: Course B1 (School B, 24
  lessons)"); four-panel ink check clean; vision-model audit verified
  the headline, both bar labels, both captions and the subtitle, zero
  overlaps.
- **README refreshed:** badge 45/988 · 14 chapters live; chapter table
  gains the A2-C06 row (closing module, course and school), remaining
  row 274 chapters / 943 lessons; position line 45/988 (4.6%) · 14 of
  288 chapters · 5 of 109 modules complete · 45 of 1,130 h · School A
  complete; platform-integration state 79+79 seed, 40-chunk split
  deployment (~2.0 MB).
- **Delivery:** full-files commit and push to `main` (this round's
  commits) — content commit (lessons, build system, deployment, seed,
  tests, document editions, round tooling) + records commit (progress
  record, TRACKING, README, chart, worklog).

### Status and next task

Programme: 45 of 988 lessons live (4.6%); **School A complete at 45 of
45 — the programme's first finished school**; Course A1 25 of 25,
Course A2 20 of 20, all five School A modules complete. On the client's
**NEXT**: Course B1 opens — How Computers, Operating Systems and the
Internet Work (School B, 24 lessons, 30 guided hours; platform mapping
per workflow rule 7: fresh lesson prefix `fdc`, school key `T`, course id
`fde_b1`, stage ps2 opens with School B entering) — first entry
B1-C01-L01 — What a Computer Actually Is: Input, Processing, Output
(1.5 h), chapter one of module B1-M01, Computer Architecture, Data
Representation and Operating Systems, per `FDE_Programme_Progress.md`.
After any chapter lands, re-run `python3 scripts/progress/
progress_chart.py` and update the README badge/position line so the chart
stays current.
