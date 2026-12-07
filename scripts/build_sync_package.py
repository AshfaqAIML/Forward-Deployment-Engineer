#!/usr/bin/env python3
"""Build FDE_GitHub_Sync_2026-11-29.zip — the exact file delta between the
sandbox's tested lineage (rounds 7-9, suite 111/111) and GitHub main @ 67b6a70,
plus the Windows one-command sync script (CRLF) that commits and pushes it.

Included: Vercel adapter (api/, vercel.json, smoke script, tests), provider
hardening (provider.js, errors.js, server.js handler export, package.json
engines), the 6 seeded book editions for the function bundle, §9c runbook,
both READMEs, root .gitignore, worklog round-9.

Excluded on purpose (see SYNC_INSTRUCTIONS.md): audit-evidence e2e jsons
(repo copy is the one consistent with the current build), regenerated CSV
datasets (repo tree is self-consistent; swapping risks breaking the project
exercises), preview screenshots, zip archives, the byte-duplicate interactive
preview html, storage test-upload residue, and session-only scripts.
"""
import os, zipfile, hashlib

LOCAL = "/home/z/my-project"
OUT_ZIP = os.path.join(LOCAL, "download", "FDE_GitHub_Sync_2026-11-29.zip")
OUT_CMD = os.path.join(LOCAL, "download", "sync-to-github.cmd")

BACKEND = "download/fde-academy-backend"
FILES = [
    # --- commit 1: backend core (Vercel adapter + provider fix + books) ---
    f"{BACKEND}/.gitignore",
    f"{BACKEND}/package.json",
    f"{BACKEND}/vercel.json",
    f"{BACKEND}/api/index.js",
    f"{BACKEND}/api/vercel-env.js",
    f"{BACKEND}/api/vercel-storage.js",
    f"{BACKEND}/scripts/vercel-smoke-server.mjs",
    f"{BACKEND}/src/server.js",
    f"{BACKEND}/src/errors.js",
    f"{BACKEND}/src/ai/provider.js",
    f"{BACKEND}/test/vercel.test.js",
    f"{BACKEND}/test/aiTutor.test.js",
    f"{BACKEND}/docs/DEPLOYMENT.md",
    f"{BACKEND}/README.md",
    *[f"{BACKEND}/storage/books/{b}_v1.doc" for b in ("alg", "fm", "gph", "hb", "log", "ps")],
    # --- commit 2: sync docs + cleanup ---
    "README.md",
    ".gitignore",
    "download/worklog.md",
]

CMD = r"""@echo off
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
"""

def main():
    missing = [f for f in FILES if not os.path.isfile(os.path.join(LOCAL, f))]
    assert not missing, f"missing sources: {missing}"
    assert len(FILES) == len(set(FILES)), "duplicate paths in list"

    if os.path.exists(OUT_ZIP):
        os.remove(OUT_ZIP)
    with zipfile.ZipFile(OUT_ZIP, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for rel in FILES:
            z.write(os.path.join(LOCAL, rel), arcname=rel.replace("/", os.sep))

    # byte-exact round-trip verification of every entry
    with zipfile.ZipFile(OUT_ZIP) as z:
        names = z.namelist()
        assert len(names) == len(FILES), f"zip has {len(names)} entries, expected {len(FILES)}"
        for rel in FILES:
            want = hashlib.sha256(open(os.path.join(LOCAL, rel), "rb").read()).hexdigest()
            got = hashlib.sha256(z.read(rel.replace("/", os.sep))).hexdigest()
            assert want == got, f"byte mismatch in zip for {rel}"
        total = sum(i.file_size for i in z.infolist())

    # the .cmd MUST be CRLF for cmd.exe safety
    with open(OUT_CMD, "w", encoding="utf-8", newline="\r\n") as f:
        f.write(CMD)
    data = open(OUT_CMD, "rb").read()
    assert b"\r\n" in data and data.count(b"\n") == data.count(b"\r\n")

    print(f"OK  {OUT_ZIP}  entries={len(FILES)}  uncompressed={total}B  "
          f"zip={os.path.getsize(OUT_ZIP)}B")
    print(f"OK  {OUT_CMD}  {os.path.getsize(OUT_CMD)}B  (CRLF)")
    for rel in FILES:
        print("   ", rel)

if __name__ == "__main__":
    main()
