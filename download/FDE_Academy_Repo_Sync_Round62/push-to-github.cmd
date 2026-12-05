@echo off
REM Push the reconciled FDE Academy main (Round 62, 2026-12-05) to GitHub.
REM Mirrors push-to-github.sh. Usage: push-to-github.cmd [path-to-existing-clone]
setlocal enabledelayedexpansion
cd /d "%~dp0"

set BUNDLE=fde-academy-main-2026-12-05.bundle
set REPO_URL=https://github.com/AshfaqAIML/Forward-Deployment-Engineer.git

echo == 1/6 checksum verification ==
where sha256sum >nul 2>&1
if %errorlevel%==0 (
  sha256sum -c SHA256SUMS.txt
) else (
  where certutil >nul 2>&1
  if !errorlevel!==0 (
    for /f "skip=1 tokens=1" %%H in ('certutil -hashfile %BUNDLE% SHA256') do (
      if not defined HASH set HASH=%%H
    )
    findstr /i /c:"!HASH!" SHA256SUMS.txt >nul
    if !errorlevel!==0 (
      echo checksum OK
    ) else (
      echo checksum MISMATCH — do not use this bundle. & exit /b 1
    )
  ) else (
    echo No checksum tool found - skipping checksum step.
  )
)

echo == 2/6 locate or create the clone ==
if "%~1"=="" (
  git remote get-url origin 2>nul | findstr /c:"Forward-Deployment-Engineer" >nul
  if !errorlevel!==0 (
    set CLONE_DIR=.
    echo Using the current directory as the clone.
  ) else (
    echo Cloning fresh ^(read-only, public^)...
    git clone --quiet %REPO_URL% fde-repo
    if !errorlevel! neq 0 echo Clone failed. & exit /b 1
    set CLONE_DIR=fde-repo
  )
) else (
  set CLONE_DIR=%~1
)
cd /d "%CLONE_DIR%"
if !errorlevel! neq 0 echo Cannot enter !CLONE_DIR!. & exit /b 1

echo == 3/6 fetch latest main from GitHub ==
git fetch origin main
if !errorlevel! neq 0 echo Fetch failed. & exit /b 1

echo == 4/6 apply the bundle ==
if not exist "%~dp0%BUNDLE%" ( echo Bundle file missing: %~dp0%BUNDLE% & exit /b 1 )
set BUNDLE_PATH=%~dp0%BUNDLE%
git bundle verify "!BUNDLE_PATH!" >nul
if !errorlevel! neq 0 echo Bundle verification failed. & exit /b 1
for /f "tokens=1,2" %%H in ('git bundle list-heads "!BUNDLE_PATH!"') do (
  if "%%I"=="refs/heads/main" set EXPECT_HEAD=%%H
)
if not defined EXPECT_HEAD (
  echo ERROR: bundle does not carry refs/heads/main - aborting.
  exit /b 1
)
echo Bundle head: !EXPECT_HEAD!
git fetch "!BUNDLE_PATH!" refs/heads/main:refs/remotes/bundle/main
if !errorlevel! neq 0 echo Bundle fetch failed. & exit /b 1

echo == 5/6 fast-forward local main ==
git checkout -q main
git merge --ff-only refs/remotes/bundle/main
if !errorlevel! neq 0 echo Fast-forward failed ^(is main ahead elsewhere?^). & exit /b 1
for /f %%H in ('git rev-parse HEAD') do set HEAD_NOW=%%H
if not "!HEAD_NOW!"=="!EXPECT_HEAD!" (
  echo ERROR: main is at !HEAD_NOW!, expected !EXPECT_HEAD! - aborting before push.
  exit /b 1
)
echo main is at the bundle head !HEAD_NOW!

echo == 6/6 push to GitHub ==
git push origin main
if !errorlevel! neq 0 echo Push failed. & exit /b 1
echo.
echo Done. https://github.com/AshfaqAIML/Forward-Deployment-Engineer main
echo is now at !HEAD_NOW! ^(52 commits: the Round 45b-61 workspace work + the
echo Round 62 reconcile merge with PR #1 + worklog^).
echo Vercel will redeploy the production site automatically from main.
endlocal
