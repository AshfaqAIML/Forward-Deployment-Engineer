#!/usr/bin/env bash
# FDE Academy — apply the auth UX redesign to your clone and push the dev branch.
# Run from anywhere; it locates the repo root itself. Requires: git, sha256sum.
# Safe to re-run: it detects an already-applied patch and skips to the push.
set -euo pipefail
cd "$(dirname "$0")/../.."   # repo root (this script lives in download/auth-redesign/)
EXPECTED_SHA="91d0384ddd8079ff44caec0d6cce498c95a44aca14606e7f60d61821820ebefc"
FILE="download/fde-academy-backend/public/index.html"
PATCH="download/auth-redesign/auth-redesign.patch"

echo "== 1/5 fetch and prepare branch =="
git fetch origin
git checkout -b feature/auth-ux-redesign origin/feature/auth-ux-redesign 2>/dev/null \
  || git checkout feature/auth-ux-redesign
# Reset to the REMOTE BRANCH TIP, not origin/main. The patch travels ON this
# branch: resetting to main would delete the patch file itself (it is tracked
# here but absent on main) and would make the final push non-fast-forward.
# Resetting to the branch tip only discards local experiments on this branch.
git reset --hard origin/feature/auth-ux-redesign

# A commit needs a git identity. If this machine has none configured, use the
# repo owner's noreply address (yours is never overridden).
if [ -z "$(git config user.email)" ]; then
  echo "note: no git identity configured — using the repo owner's noreply address for the commit"
  git config user.email "149545663+AshfaqAIML@users.noreply.github.com"
  git config user.name "Dar Ishfaq"
fi

ACTUAL_SHA="$(sha256sum "$FILE" | cut -d' ' -f1)"
if [ "$ACTUAL_SHA" = "$EXPECTED_SHA" ]; then
  echo "== 2/5 patch already applied (sha256 matches) =="
  echo "== 3/5 verify bytes =="
  echo "sha256 verified: $ACTUAL_SHA"
else
  echo "== 2/5 apply patch =="
  git apply --check "$PATCH"
  git apply "$PATCH"
  echo "== 3/5 verify bytes =="
  ACTUAL_SHA="$(sha256sum "$FILE" | cut -d' ' -f1)"
  if [ "$ACTUAL_SHA" != "$EXPECTED_SHA" ]; then
    echo "SHA256 MISMATCH — aborting without committing."
    exit 1
  fi
  echo "sha256 verified: $ACTUAL_SHA"
fi

if [ -n "$(git status --porcelain -- "$FILE")" ]; then
  echo "== 4/5 commit =="
  git add "$FILE"
  git commit -m "Auth UX redesign: sign-in, create-account, forgot-password, welcome, account hub, terms & privacy (patch 91d0384)"
else
  echo "== 4/5 nothing to commit (already committed) =="
fi

echo "== 5/5 push =="
git push origin feature/auth-ux-redesign
echo ""
echo "Done. Vercel will build a preview for feature/auth-ux-redesign automatically"
echo "(Project -> Deployments -> the new branch deployment). Recovery point:"
echo "  recovery/auth-redesign-baseline  (= main @ 57dc6c9)"
