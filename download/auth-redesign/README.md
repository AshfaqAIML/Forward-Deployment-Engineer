# FDE Academy — Auth Redesign Sync Package

This branch carries the **login & account creation UI/UX redesign** as a verified patch, plus its report.

## What's here

| File | Purpose |
|---|---|
| `FDE_Academy_Auth_Redesign_Report.md` | Full report: Phase 1 findings, implementation, tests (all passing), security, accessibility, version control, limitations. |
| `auth-redesign/auth-redesign.patch` | Unified git diff of `download/fde-academy-backend/public/index.html` against `main` (`57dc6c9`). Applies cleanly; result sha256 `38f7e930517444fc6fcc87537537cb64f90ed5b072e719212bb842e9c8b56fe3`. |
| `auth-redesign/apply.sh` | One command: apply patch → sha256-verify → commit → push (Linux/macOS/Git-Bash). |
| `auth-redesign/apply.cmd` | Same for Windows. |

## Why a patch?

The redesign lives in one 518 KB single-file SPA — too large for the tooling used in the authoring sandbox to push directly, and this repo already uses sync packages (Rounds 55/62/64). The patch is byte-verified: after `git apply`, `sha256sum` of `public/index.html` must equal the value above or the script aborts without committing.

## Apply (from your clone root)

```bash
git fetch origin
git checkout feature/auth-ux-redesign
bash download/auth-redesign/apply.sh      # Windows: download\auth-redesign\apply.cmd
```

Vercel then builds the branch preview automatically. Merge to `main` only after preview verification. Rollback point: `recovery/auth-redesign-baseline` (= main @ `57dc6c9`).

## Heads-up before testing sign-in on Vercel

The live API currently returns `FUNCTION_INVOCATION_FAILED` because the deployment lacks `DATABASE_URL` and `FDE_JWT_SECRET` (see report §8 and `docs/DEPLOYMENT.md` §9c). Until those are set in the Vercel dashboard, the new auth pages show their honest "server not reachable" state. Full functionality was verified end-to-end against a real backend locally (113/113 backend tests + 13/13 browser tests).
