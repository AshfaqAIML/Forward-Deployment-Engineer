@echo off
setlocal
REM ============================================================
REM  FDE Academy - sync the tested Round 7-9 lineage to GitHub
REM
REM  BEFORE RUNNING: extract FDE_GitHub_Sync_2026-11-29.zip OVER
REM  this clone folder (right-click the zip > Extract All... >
REM  choose this folder; overwrite when asked).
REM
REM  Then run this script from the clone root.
REM ============================================================

if not exist "download\fde-academy-backend\api\index.js" (
  echo ERROR: download\fde-academy-backend\api\index.js not found.
  echo Extract FDE_GitHub_Sync_2026-11-29.zip over this folder first.
  exit /b 1
)

git pull --ff-only origin main
if errorlevel 1 (
  echo ERROR: could not fast-forward to origin/main. Resolve manually.
  exit /b 1
)

echo.
echo -- Commit 1: Vercel adapter + provider hardening + book bundle --
git add "download/fde-academy-backend"
git commit -m "Vercel serverless adapter + AI provider hardening (Rounds 7-8)" -m "api/ serverless entry with env defaults and storage bootstrap; vercel.json routing with request.path transform, includeFiles storage/**, maxDuration 60; provider auto-mode probes the CLI binary and resolves a clean 503 ai_unavailable; engines pinned 22.x; handler exported for listener-less adapters; 6 seeded book editions tracked for the function bundle; vercel smoke suite; suite verified 111/111"
if errorlevel 1 echo Commit 1 skipped or nothing staged - check the message above.

echo.
echo -- Commit 2: Round 9 sync (docs, worklog, cleanup) --
git rm -q --ignore-unmatch "download/fde-academy-backend/src/server.mjs"
git rm -q --ignore-unmatch -- "-remote origin"
git add README.md .gitignore "download/worklog.md"
git commit -m "Round 9: sync tested lineage to GitHub" -m "READMEs corrected to the verified 111-test count; Vercel deploy path documented (DEPLOYMENT.md 9c); worklog round-9 entry; project zips ignored; superseded src/server.mjs and the stray dash-remote-origin file removed"
if errorlevel 1 echo Commit 2 skipped or nothing staged - check the message above.

echo.
echo -- Pushing to github.com/AshfaqAIML/Forward-Deployment-Engineer --
git push origin main
if errorlevel 1 (
  echo Push FAILED - branch protection or auth. Paste the error to your agent.
  exit /b 1
)

echo.
echo DONE. Vercel auto-redeploys from the push.
echo State check:
git log --oneline -4
git status --short
endlocal
