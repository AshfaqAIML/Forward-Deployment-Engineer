#!/usr/bin/env bash
# FDE Academy — apply the auth UX redesign to your clone and push the dev branch.
# Run from anywhere; it locates the repo root itself. Requires: git, sha256sum.
set -euo pipefail
cd "$(dirname "$0")/../.."   # repo root (this script lives in download/auth-redesign/)
EXPECTED_SHA="38f7e930517444fc6fcc87537537cb64f90ed5b072e719212bb842e9c8b56fe3"
FILE="download/fde-academy-backend/public/index.html"
PATCH="download/auth-redesign/auth-redesign.patch"

echo "== 1/5 fetch and prepare branch =="
git fetch origin
git checkout -b feature/auth-ux-redesign origin/feature/auth-ux-redesign 2>/dev/null \
  || git checkout feature/auth-ux-redesign
git reset --hard origin/main

echo "== 2/5 apply patch =="
git apply --check "$PATCH"
git apply "$PATCH"

echo "== 3/5 verify bytes =="
ACTUAL_SHA=$(sha256sum "$FILE" | cut -d' ' -f1)
if [ "$ACTUAL_SHA" != "$EXPECTED_SHA" ]; then
  echo "SHA256 MISMATCH — aborting without committing."
  exit 1
fi
echo "sha256 verified: $ACTUAL_SHA"

echo "== 4/5 commit =="
git add "$FILE"
git commit -m "Auth UX redesign: sign-in, create-account, forgot-password, welcome, account hub, terms & privacy (patch 38f7e93)"

echo "== 5/5 push =="
git push origin feature/auth-ux-redesign
echo ""
echo "Done. Vercel will build a preview for feature/auth-ux-redesign automatically"
echo "(Project -> Deployments -> the new branch deployment). Recovery point:"
echo "  recovery/auth-redesign-baseline  (= main @ 57dc6c9)"
