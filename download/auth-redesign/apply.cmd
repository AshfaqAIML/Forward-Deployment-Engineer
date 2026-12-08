@echo off
setlocal
REM ============================================================
REM  FDE Academy - apply the auth UX redesign and push the dev
REM  branch. Run from the repo root (or double-check paths).
REM  Requires: git for Windows. Safe to re-run.
REM ============================================================
set EXPECTED_SHA=91d0384ddd8079ff44caec0d6cce498c95a44aca14606e7f60d61821820ebefc
set FILE=download\fde-academy-backend\public\index.html
set PATCH=download\auth-redesign\auth-redesign.patch

echo == 1/5 fetch and prepare branch ==
git fetch origin
if errorlevel 1 (echo fetch failed & exit /b 1)
git checkout -b feature/auth-ux-redesign origin/feature/auth-ux-redesign 2>nul
if errorlevel 1 git checkout feature/auth-ux-redesign
if errorlevel 1 (echo could not find branch & exit /b 1)
REM Reset to the REMOTE BRANCH TIP, not origin/main. The patch travels ON this
REM branch: resetting to main would delete the patch file itself (it is tracked
REM here but absent on main) and would make the final push non-fast-forward.
git reset --hard origin/feature/auth-ux-redesign
if errorlevel 1 (echo could not reset to origin/feature/auth-ux-redesign & exit /b 1)

REM A commit needs a git identity. If this machine has none configured, use the
REM repo owner's noreply address (yours is never overridden).
git config user.email >nul 2>&1
if errorlevel 1 (
  echo note: no git identity configured - using the repo owner's noreply address for the commit
  git config user.email "149545663+AshfaqAIML@users.noreply.github.com"
  git config user.name "Dar Ishfaq"
)

set ACTUAL_SHA=
for /f "skip=1 delims=" %%H in ('certutil -hashfile "%FILE%" SHA256') do if not defined ACTUAL_SHA set ACTUAL_SHA=%%H
if "%ACTUAL_SHA: =%"=="%EXPECTED_SHA%" (
  echo == 2/5 patch already applied - sha256 matches ==
  echo == 3/5 verify bytes: sha256 verified ==
  goto COMMIT
)

echo == 2/5 apply patch ==
git apply --check "%PATCH%"
if errorlevel 1 (echo patch does not apply cleanly - is the branch at its sync-package tip? & exit /b 1)
git apply "%PATCH%"
if errorlevel 1 (echo patch failed & exit /b 1)

echo == 3/5 verify bytes ==
set ACTUAL_SHA=
for /f "skip=1 delims=" %%H in ('certutil -hashfile "%FILE%" SHA256') do if not defined ACTUAL_SHA set ACTUAL_SHA=%%H
if not "%ACTUAL_SHA: =%"=="%EXPECTED_SHA%" (
  echo SHA256 MISMATCH - aborting without committing.
  exit /b 1
)
echo sha256 verified.

:COMMIT
echo == 4/5 commit ==
git add "%FILE%"
git commit -m "Auth UX redesign: sign-in, create-account, forgot-password, welcome, account hub, terms & privacy (patch 91d0384)"
if errorlevel 1 echo note: nothing new to commit - continuing

echo == 5/5 push ==
git push origin feature/auth-ux-redesign
if errorlevel 1 (echo push failed - check your GitHub credentials & exit /b 1)

echo.
echo Done. Vercel builds a preview for feature/auth-ux-redesign automatically.
echo Recovery point: recovery/auth-redesign-baseline  (= main @ 57dc6c9)
