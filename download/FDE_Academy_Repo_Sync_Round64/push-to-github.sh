#!/usr/bin/env bash
# Push the reconciled FDE Academy main (Round 64, 2026-12-07) to GitHub.
#
# What this does:
#   1. verifies the bundle's SHA-256 checksum,
#   2. finds or creates a clone of AshfaqAIML/Forward-Deployment-Engineer,
#   3. fetches the latest main from GitHub (satisfies the bundle prerequisites),
#   4. applies the bundle and fast-forwards local main,
#   5. verifies the result matches the bundle's recorded head exactly,
#   6. pushes main to GitHub (fast-forward only — nothing is force-pushed).
#
# Usage:
#   bash push-to-github.sh [path-to-existing-clone]
#
# If no path is given, the script runs inside the current directory when it is
# a suitable clone, or clones fresh into ./fde-repo.
set -euo pipefail
cd "$(dirname "$0")"

BUNDLE="fde-academy-main-2026-12-07.bundle"
BUNDLE_ABS="$(cd "$(dirname "$BUNDLE")" && pwd)/$(basename "$BUNDLE")"
REPO_URL="https://github.com/AshfaqAIML/Forward-Deployment-Engineer.git"

echo "== 1/6 checksum verification =="
if command -v sha256sum >/dev/null 2>&1; then
  sha256sum -c SHA256SUMS.txt
elif command -v shasum >/dev/null 2>&1; then
  shasum -a 256 -c SHA256SUMS.txt
else
  echo "No sha256 tool found — skipping checksum step." >&2
fi

echo "== 2/6 locate or create the clone =="
CLONE_DIR="${1:-}"
if [ -z "$CLONE_DIR" ]; then
  if git remote get-url origin 2>/dev/null | grep -q "Forward-Deployment-Engineer"; then
    CLONE_DIR="."
    echo "Using the current directory as the clone."
  else
    echo "Cloning fresh (read-only, public)…"
    git clone --quiet "$REPO_URL" fde-repo
    CLONE_DIR="fde-repo"
  fi
fi
cd "$CLONE_DIR"

echo "== 3/6 fetch latest main from GitHub =="
git fetch origin main

echo "== 4/6 apply the bundle =="
git bundle verify "$BUNDLE_ABS" >/dev/null
EXPECT_HEAD="$(git bundle list-heads "$BUNDLE_ABS" | awk '$2 == "refs/heads/main" {print $1}')"
if [ -z "$EXPECT_HEAD" ]; then
  echo "ERROR: bundle does not carry refs/heads/main — aborting." >&2
  exit 1
fi
echo "Bundle head: $EXPECT_HEAD"
git fetch "$BUNDLE_ABS" refs/heads/main:refs/remotes/bundle/main

echo "== 5/6 fast-forward local main =="
git checkout -q main
git merge --ff-only refs/remotes/bundle/main
HEAD_NOW="$(git rev-parse HEAD)"
if [ "$HEAD_NOW" != "$EXPECT_HEAD" ]; then
  echo "ERROR: main is at $HEAD_NOW, expected $EXPECT_HEAD — aborting before push." >&2
  exit 1
fi
echo "main is at the bundle head $HEAD_NOW"

echo "== 6/6 push to GitHub =="
git push origin main
echo
echo "Done. https://github.com/AshfaqAIML/Forward-Deployment-Engineer main"
echo "is now at $HEAD_NOW (Round 63-64: C5-M2 complete + the post-recycle"
echo "reconcile merge that keeps every existing file)."
echo "Vercel will redeploy the production site automatically from main."
