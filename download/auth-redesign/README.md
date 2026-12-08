# FDE Academy — Auth Redesign Sync Package

This package (merged to `main` via **PR #4**, 2026-12-08) carries the **login & account creation UI/UX redesign** as a verified patch, plus its report.

## Status

- Package merged to `main` (`48cf669`). The branch `feature/auth-ux-redesign` was deleted after the merge (normal GitHub behaviour).
- The redesign itself is **not applied yet**: `download/fde-academy-backend/public/index.html` on `main` is still the pre-redesign build (`cc2cf9e9…`). One command applies it — see below.

## What's here

| File | Purpose |
|---|---|
| `FDE_Academy_Auth_Redesign_Report.md` | Full report: Phase 1 findings, implementation, tests (all passing), security, accessibility, version control, limitations. |
| `auth-redesign.patch` | Unified git diff of `download/fde-academy-backend/public/index.html` against the pre-redesign build. Applies cleanly on `main`; result sha256 `91d0384ddd8079ff44caec0d6cce498c95a44aca14606e7f60d61821820ebefc`. |
| `apply.sh` | One command: apply patch → sha256-verify → commit → push (Linux/macOS/Git-Bash). |
| `apply.cmd` | Same for Windows. |

## Why a patch?

The redesign lives in one 517 KB single-file SPA — too large for the tooling used in the authoring sandbox to push directly, and this repo already uses sync packages (Rounds 55/62/64). The patch is byte-verified: after `git apply`, `sha256sum` of `public/index.html` must equal the value above or the script aborts without committing.

> Integrity note: the build was recreated deterministically after a sandbox recycle (every recorded edit replayed onto pristine `main`) and then **fully re-verified**: 113/113 backend tests, 13/13 browser tests against a real backend, VLM visual review. The checksum above is the re-verified build.

## Apply (from your clone root)

```bash
git fetch origin
git checkout main && git reset --hard origin/main   # or use a fresh clone
bash download/auth-redesign/apply.sh                # pushes branch feature/auth-redesign-apply, prints the PR link
# Windows:          download\auth-redesign\apply.cmd
# Straight to main: bash download/auth-redesign/apply.sh main
```

The script fetches, applies the patch, sha256-verifies the result, commits and pushes. Safe to re-run: already-applied states are detected and exited cleanly. Default mode pushes `feature/auth-redesign-apply` — open the printed PR link and merge after checking the Vercel preview. Rollback point: `recovery/auth-redesign-baseline` (= main @ `57dc6c9`).

## Heads-up before testing sign-in on Vercel

The live API currently returns `FUNCTION_INVOCATION_FAILED` because the deployment lacks `DATABASE_URL` and `FDE_JWT_SECRET` (see report §8 and `docs/DEPLOYMENT.md` §9c). Until those are set in the Vercel dashboard, the new auth pages show their honest "server not reachable" state. Full functionality was verified end-to-end against a real backend locally (113/113 backend tests + 13/13 browser tests).
