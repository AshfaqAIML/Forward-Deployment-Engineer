@echo off
setlocal
REM ============================================================
REM  FDE Academy - apply the auth UX redesign and push it.
REM  Post-merge edition (2026-12-08): the sync package (this
REM  script + the patch) is already on main via PR #4, and the
REM  old feature/auth-ux-redesign branch was deleted after that
REM  merge. This script therefore applies the patch on top of
REM  origin/main.
REM
REM  Usage:  apply.cmd            push branch feature/auth-redesign-apply,
REM                                 then open the printed PR link
REM          apply.cmd main       commit straight to main
REM  Requires: git for Windows. Safe to re-run.
REM ============================================================
set EXPECTED_SHA=91d0384ddd8079ff44caec0d6cce498c95a44aca14606e7f60d61821820ebefc
set FILE=download\fde-academy-backend\public\index.html
set PATCH=download\auth-redesign\auth-redesign.patch
set TARGET=%~1
if "%TARGET%"=="" set TARGET=branch
if not "%TARGET%"=="branch" if not "%TARGET%"=="main" (echo usage: apply.cmd [branch or main] & exit /b 1)

REM repo root = two levels above this script
cd /d "%~dp0..\.."

echo == 1/6 fetch ==
git fetch origin
if errorlevel 1 (echo fetch failed & exit /b 1)

REM ---- already landed on main? ----
set MAIN_SHA=
git show "origin/main:download/fde-academy-backend/public/index.html" > "%TEMP%\fde_apply_main.tmp" 2>nul
if errorlevel 1 goto BR_CHECK
for /f "skip=1 delims=" %%H in ('certutil -hashfile "%TEMP%\fde_apply_main.tmp" SHA256') do if not defined MAIN_SHA set MAIN_SHA=%%H
if not "%MAIN_SHA: =%"=="%EXPECTED_SHA%" goto BR_CHECK_DEL
echo Already applied on origin/main - nothing to do.
del "%TEMP%\fde_apply_main.tmp" 2>nul
exit /b 0

:BR_CHECK_DEL
del "%TEMP%\fde_apply_main.tmp" 2>nul
:BR_CHECK
if "%TARGET%"=="main" goto PREP_MAIN
REM ---- branch mode: already pushed to the apply branch? ----
set BR_SHA=
git show "origin/feature/auth-redesign-apply:download/fde-academy-backend/public/index.html" > "%TEMP%\fde_apply_br.tmp" 2>nul
if errorlevel 1 goto PREP_BRANCH
for /f "skip=1 delims=" %%H in ('certutil -hashfile "%TEMP%\fde_apply_br.tmp" SHA256') do if not defined BR_SHA set BR_SHA=%%H
if not "%BR_SHA: =%"=="%EXPECTED_SHA%" goto PREP_BRANCH_DEL
echo Already pushed to origin/feature/auth-redesign-apply - open or merge the PR:
echo   https://github.com/AshfaqAIML/Forward-Deployment-Engineer/pull/new/feature/auth-redesign-apply
del "%TEMP%\fde_apply_br.tmp" 2>nul
exit /b 0

:PREP_BRANCH_DEL
del "%TEMP%\fde_apply_br.tmp" 2>nul
:PREP_BRANCH
echo == 2/6 prepare working tree ==
echo note: creating/resetting feature/auth-redesign-apply from origin/main
git checkout -f -B feature/auth-redesign-apply origin/main
if errorlevel 1 (echo could not create branch off origin/main & exit /b 1)
goto IDENTITY

:PREP_MAIN
echo == 2/6 prepare working tree ==
git rev-parse --verify -q main >nul 2>&1
if errorlevel 1 goto MAKE_MAIN
git checkout -f main
if errorlevel 1 (echo could not checkout main & exit /b 1)
goto GUARD
:MAKE_MAIN
git checkout -b main origin/main
if errorlevel 1 (echo could not checkout main & exit /b 1)

:GUARD
REM Refuse to discard local work: if main carries commits origin lacks and
REM they are not this very apply, stop and let the user decide.
set UNPUSHED=
for /f "delims=" %%C in ('git rev-list --count origin/main..main 2^>nul') do set UNPUSHED=%%C
if "%UNPUSHED%"=="0" goto RESET_MAIN
set NOW_SHA=
for /f "skip=1 delims=" %%H in ('certutil -hashfile "%FILE%" SHA256') do if not defined NOW_SHA set NOW_SHA=%%H
if "%NOW_SHA: =%"=="%EXPECTED_SHA%" goto RESET_MAIN
echo main has local commits that origin/main lacks:
git log --oneline origin/main..main
echo Push or stash them first - aborting without touching anything.
exit /b 1

:RESET_MAIN
git reset --hard origin/main
if errorlevel 1 (echo reset failed & exit /b 1)

:IDENTITY
REM A commit needs a git identity. If this machine has none configured, use
REM the repo owner's noreply address (yours is never overridden).
git config user.email >nul 2>&1
if not errorlevel 1 goto APPLY
echo note: no git identity configured - using the repo owner's noreply address for the commit
git config user.email "149545663+AshfaqAIML@users.noreply.github.com"
git config user.name "Dar Ishfaq"

:APPLY
echo == 3/6 apply patch ==
set ACTUAL_SHA=
for /f "skip=1 delims=" %%H in ('certutil -hashfile "%FILE%" SHA256') do if not defined ACTUAL_SHA set ACTUAL_SHA=%%H
if "%ACTUAL_SHA: =%"=="%EXPECTED_SHA%" (
  echo patch already applied in this working tree - sha256 matches
  goto VERIFY
)
git apply --check "%PATCH%"
if errorlevel 1 (echo patch does not apply cleanly - is main at the merged sync-package state? & exit /b 1)
git apply "%PATCH%"
if errorlevel 1 (echo patch failed & exit /b 1)

echo == 4/6 verify bytes ==
set ACTUAL_SHA=
for /f "skip=1 delims=" %%H in ('certutil -hashfile "%FILE%" SHA256') do if not defined ACTUAL_SHA set ACTUAL_SHA=%%H
if not "%ACTUAL_SHA: =%"=="%EXPECTED_SHA%" (
  echo SHA256 MISMATCH - aborting without committing.
  exit /b 1
)
:VERIFY
echo sha256 verified.

echo == 5/6 commit ==
git add "%FILE%"
git commit -m "Auth UX redesign: apply verified patch - sign-in, create-account, forgot-password, welcome, account hub, terms and privacy (index.html sha256 91d0384d)"
if errorlevel 1 echo note: nothing new to commit - continuing

echo == 6/6 push ==
if "%TARGET%"=="main" goto PUSH_MAIN
git push --force-with-lease -u origin feature/auth-redesign-apply
if errorlevel 1 (echo push failed - check your GitHub credentials & exit /b 1)
echo.
echo Done. Vercel builds a preview for feature/auth-redesign-apply automatically.
echo Open the PR here, then merge after checking the preview:
echo   https://github.com/AshfaqAIML/Forward-Deployment-Engineer/pull/new/feature/auth-redesign-apply
goto END
:PUSH_MAIN
git push origin main
if errorlevel 1 (echo push failed - check your GitHub credentials & exit /b 1)
echo.
echo Done - the redesign is on main. Vercel deploys it automatically.
:END
echo Recovery point: recovery/auth-redesign-baseline  (= main @ 57dc6c9)
echo Reminder: sign-in on Vercel needs DATABASE_URL + FDE_JWT_SECRET set first (report section 8).
