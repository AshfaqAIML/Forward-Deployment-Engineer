#!/usr/bin/env python3
"""Worklog-only part of the Round 9 edits (the other three files are done)."""

def edit(path, replacements, must_contain_after=None):
    with open(path, "r", encoding="utf-8") as f:
        text = f.read()
    for old, new in replacements:
        n = text.count(old)
        assert n == 1, f"{path}: expected 1 occurrence of {old[:60]!r}, found {n}"
        text = text.replace(old, new)
    if must_contain_after:
        for s in must_contain_after:
            assert s in text, f"{path}: missing post-edit marker {s[:60]!r}"
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)
    print(f"OK  {path} ({len(replacements)} edits)")

ROW8 = "| 8 | 2026-11-26 | see `git log -1` after this entry | **First real Vercel build triaged**: provider auto-mode hardened (CLI probe + clean 503 `ai_unavailable`); `engines` pinned to `22.x`; +2 tests (suite 111/111); §9c AI-tutor note |"
ROW9 = "| 9 | 2026-11-30 | see `git log -1` after this entry | **GitHub sync**: Rounds 7-8 landed on the repo (`api/`, `vercel.json`, `storage/books/`, provider 503, engines 22.x, handler export, §9c); backend `.gitignore` `storage/` rule dropped (it was why the bundle files never reached GitHub); superseded `src/server.mjs` + junk `-remote origin` removed; suite re-verified 111/111 |"
ENTRY = """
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
"""
edit("/home/z/my-project/download/worklog.md", [
    (ROW8, ROW8 + "\n" + ROW9),
], must_contain_after=["| 9 | 2026-11-30"])
with open("/home/z/my-project/download/worklog.md", "a", encoding="utf-8") as f:
    f.write(ENTRY)
print("OK  worklog.md (row 9 + entry appended)")
