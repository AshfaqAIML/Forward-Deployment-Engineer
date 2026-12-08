@echo off
setlocal
REM ============================================================
REM  FDE Academy - apply the auth UX redesign and push the dev
REM  branch. Run from the repo root (or double-check paths).
REM  Requires: git for Windows.
REM ============================================================
set EXPECTED_SHA=91d0384ddd8079ff44caec0d6cce498c95a44aca14606e7f60d61821820ebefc
set FILE=download\fde-academy-backend\public\index.html
set PATCH=download\auth-redesign\auth-redesign.patch

echo == 1/5 fetch and prepare branch ==
git fetch origin
git checkout -b feature/auth-ux-redesign origin/feature/auth-ux-redesign 2>nul
if errorlevel 1 git checkout feature/auth-ux-redesign
if errorlevel 1 (echo could not find branch & exit /b 1)
git reset --hard origin/main
if errorlevel 1 (echo could not reset to origin/main & exit /b 1)

echo == 2/5 apply patch ==
git apply --check "%PATCH%"
if errorlevel 1 (echo patch does not apply cleanly - is main unchanged? & exit /b 1)
git apply "%PATCH%"
if errorlevel 1 (echo patch failed & exit /b 1)

echo == 3/5 verify bytes ==
for /f "skip=1 delims=" %%H in ('certutil -hashfile "%FILE%" SHA256') do if not defined ACTUAL_SHA set ACTUAL_SHA=%%H
if not "%ACTUAL_SHA: =%"=="%EXPECTED_SHA%" (
  echo SHA256 MISMATCH - aborting without committing.
  exit /b 1
)
echo sha256 verified.

echo == 4/5 commit ==
git add "%FILE%"
git commit -m "Auth UX redesign: sign-in, create-account, forgot-password, welcome, account hub, terms & privacy (patch 91d0384)"

echo == 5/5 push ==
git push origin feature/auth-ux-redesign
if errorlevel 1 (echo push failed - check your GitHub credentials & exit /b 1)

echo.
echo Done. Vercel builds a preview for feature/auth-ux-redesign automatically.
echo Recovery point: recovery/auth-redesign-baseline  (= main @ 57dc6c9)
