#!/usr/bin/env bash
# FDE Academy — apply the auth UX redesign and push it to GitHub.
#
# Post-merge edition (2026-12-08): the sync package (this script + the patch)
# is already on `main` via PR #4, and the old `feature/auth-ux-redesign`
# branch was deleted after that merge. This script therefore applies the
# patch on top of `origin/main`.
#
# Usage (from anywhere inside your clone):
#   bash download/auth-redesign/apply.sh          # default: push branch
#                                                 #   feature/auth-redesign-apply,
#                                                 #   then open the printed PR link
#   bash download/auth-redesign/apply.sh main     # commit straight to main
#
# Requires: git, sha256sum (macOS: brew install coreutils).
# Safe to re-run: already-applied states are detected and exited cleanly.
set -euo pipefail
cd "$(dirname "$0")/../.."   # repo root (this script lives in download/auth-redesign/)

EXPECTED_SHA="91d0384ddd8079ff44caec0d6cce498c95a44aca14606e7f60d61821820ebefc"
FILE="download/fde-academy-backend/public/index.html"
PATCH="download/auth-redesign/auth-redesign.patch"
BR="feature/auth-redesign-apply"
TARGET="${1:-branch}"
if [ "$TARGET" != "branch" ] && [ "$TARGET" != "main" ]; then
  echo "usage: apply.sh [branch|main]" >&2
  exit 1
fi
command -v sha256sum >/dev/null 2>&1 || { echo "sha256sum not found (macOS: brew install coreutils)" >&2; exit 1; }

echo "== 1/6 fetch =="
git fetch origin

# Already landed on main? Then there is nothing to do.
MAIN_SHA="$(git show "origin/main:$FILE" 2>/dev/null | sha256sum | cut -d' ' -f1 || true)"
if [ "$MAIN_SHA" = "$EXPECTED_SHA" ]; then
  echo "The redesign is already applied on origin/main — nothing to do."
  exit 0
fi

# Branch mode: already pushed to the apply branch? Point at the PR and stop.
if [ "$TARGET" = "branch" ]; then
  BR_SHA="$(git show "origin/$BR:$FILE" 2>/dev/null | sha256sum | cut -d' ' -f1 || true)"
  if [ "$BR_SHA" = "$EXPECTED_SHA" ]; then
    echo "Already pushed to origin/$BR — open or merge the PR:"
    echo "  https://github.com/AshfaqAIML/Forward-Deployment-Engineer/pull/new/$BR"
    exit 0
  fi
fi

echo "== 2/6 prepare working tree =="
if [ "$TARGET" = "main" ]; then
  if git rev-parse --verify -q main >/dev/null; then
    git checkout -f main
  else
    git checkout -b main origin/main
  fi
  # Refuse to discard local work: if main carries commits origin lacks and
  # they are not this very apply, stop and let the user decide.
  UNPUSHED="$(git rev-list --count origin/main..main 2>/dev/null || echo x)"
  NOW_SHA="$(sha256sum "$FILE" | cut -d' ' -f1)"
  if [ "$UNPUSHED" != "0" ] && [ "$NOW_SHA" != "$EXPECTED_SHA" ]; then
    echo "main has local commits that origin/main lacks:" >&2
    git log --oneline origin/main..main >&2 || true
    echo "Push or stash them first — aborting without touching anything." >&2
    exit 1
  fi
  git reset --hard origin/main
else
  echo "note: creating/resetting $BR from origin/main (local experiments on it are discarded)"
  git checkout -f -B "$BR" origin/main
fi

# A commit needs a git identity. If this machine has none configured, use the
# repo owner's noreply address (yours is never overridden).
if [ -z "$(git config user.email)" ]; then
  echo "note: no git identity configured — using the repo owner's noreply address for the commit"
  git config user.email "149545663+AshfaqAIML@users.noreply.github.com"
  git config user.name "Dar Ishfaq"
fi

echo "== 3/6 apply patch =="
ACTUAL_SHA="$(sha256sum "$FILE" | cut -d' ' -f1)"
if [ "$ACTUAL_SHA" = "$EXPECTED_SHA" ]; then
  echo "patch already applied in this working tree (sha256 matches)"
else
  git apply --check "$PATCH" || { echo "patch does not apply cleanly — is main at the merged sync-package state?" >&2; exit 1; }
  git apply "$PATCH"
fi

echo "== 4/6 verify bytes =="
ACTUAL_SHA="$(sha256sum "$FILE" | cut -d' ' -f1)"
if [ "$ACTUAL_SHA" != "$EXPECTED_SHA" ]; then
  echo "SHA256 MISMATCH — aborting without committing."
  exit 1
fi
echo "sha256 verified: $ACTUAL_SHA"

echo "== 5/6 commit =="
if [ -n "$(git status --porcelain -- "$FILE")" ]; then
  git add "$FILE"
  git commit -m "Auth UX redesign: apply verified patch — sign-in, create-account, forgot-password, welcome, account hub, terms & privacy (index.html sha256 91d0384d)"
else
  echo "nothing to commit (already committed at this state)"
fi

echo "== 6/6 push =="
if [ "$TARGET" = "main" ]; then
  git push origin main
  echo ""
  echo "Done — the redesign is on main. Vercel deploys it automatically."
else
  git push --force-with-lease -u origin "$BR"
  echo ""
  echo "Done. Vercel builds a preview for $BR automatically."
  echo "Open the PR here (merge after checking the preview):"
  echo "  https://github.com/AshfaqAIML/Forward-Deployment-Engineer/pull/new/$BR"
fi
echo "Recovery point: recovery/auth-redesign-baseline  (= main @ 57dc6c9)"
echo "Reminder: sign-in on Vercel needs DATABASE_URL + FDE_JWT_SECRET set first (report §8)."
