#!/usr/bin/env python3
"""Build download/FDE_GitHub_Sync_2026-12-09.zip: the bulk platform files whose
bytes cannot travel the text-only tool channel (data1.js with fda-1…9, the
43-lesson backend seed, the rebuilt SPA in both locations) plus the eighteen
2026-programme unit document editions (docx + PDF, chapters A1-C01/C02/C03),
with README, push scripts and SHA256SUMS. Files are stored at their
repo-relative paths. Supersedes the 2026-12-08 zips."""
import zipfile, os, hashlib

BASE = "/home/z/my-project"
out = f"{BASE}/download/FDE_GitHub_Sync_2026-12-09.zip"

EDITIONS = sorted(f for f in os.listdir(f"{BASE}/download")
                  if f.startswith("FDE_Programme_A1_C0") and (f.endswith(".docx") or f.endswith(".pdf")))
assert len(EDITIONS) == 18, EDITIONS

PLATFORM = [
    "scripts/web/data1.js",
    "download/fde-academy-backend/seed/content.json",
    "download/FDE_Academy_Frontend.html",
    "download/fde-academy-backend/public/index.html",
]

README = """# FDE GitHub Sync — 2026-12-09 (chapter A1-C03 round)

Carries the bulk platform state of the chapter A1-C03 round, whose bytes cannot
travel the text-only tool channel:

- scripts/web/data1.js — SPA data part 1, now carrying platform lessons
  fda-1 … fda-9 (chapters A1-C01, A1-C02, A1-C03 complete)
- download/fde-academy-backend/seed/content.json — backend seed: 43 lessons,
  43 quizzes (34 foundation + fda-1…9), registry parts regenerated
- download/FDE_Academy_Frontend.html — the rebuilt single-file SPA (641 KB)
- download/fde-academy-backend/public/index.html — the backend's served copy,
  byte-identical to the shipped SPA (sync.py check B)
- the eighteen 2026-programme unit document editions (docx + PDF) for
  chapters A1-C01, A1-C02 and A1-C03

Everything else in the round (lesson texts fda7/8/9_lesson.js, the round's
scripts, the three patched backend test files, FDE_Programme_Progress.md and
TRACKING.md) was pushed directly to GitHub.

To land these on main, from a clone of AshfaqAIML/Forward-Deployment-Engineer:
copy this folder's files into the clone root (paths are repo-relative), then
run one of the push scripts. This zip supersedes FDE_GitHub_Sync_2026-12-08.zip.
"""
SH = """#!/bin/sh
# One-command push: run from a clone of AshfaqAIML/Forward-Deployment-Engineer
# with these files copied in place (repo-relative paths).
set -e
git add scripts/web/data1.js download/fde-academy-backend/seed/content.json \\
        download/FDE_Academy_Frontend.html download/fde-academy-backend/public/index.html \\
        download/FDE_Programme_A1_C0*.docx download/FDE_Programme_A1_C0*.pdf
git commit -m "Chapter A1-C03 round: platform state (fda-1…9, 43-lesson seed, rebuilt SPA) + unit document editions" || true
git push origin main
"""
CMD = """@echo off
REM One-command push: run from a clone of AshfaqAIML/Forward-Deployment-Engineer
REM with these files copied in place (repo-relative paths).
git add scripts/web/data1.js download/fde-academy-backend/seed/content.json ^
        download/FDE_Academy_Frontend.html download/fde-academy-backend/public/index.html ^
        download/FDE_Programme_A1_C0*.docx download/FDE_Programme_A1_C0*.pdf
git commit -m "Chapter A1-C03 round: platform state (fda-1…9, 43-lesson seed, rebuilt SPA) + unit document editions"
git push origin main
"""

digests = {}
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for rel in PLATFORM:
        data = open(os.path.join(BASE, rel), "rb").read()
        z.writestr(rel, data)
        digests[rel] = hashlib.sha256(data).hexdigest()
    for f in EDITIONS:
        data = open(f"{BASE}/download/{f}", "rb").read()
        z.writestr(f"download/{f}", data)
        digests[f"download/{f}"] = hashlib.sha256(data).hexdigest()
    z.writestr("README.md", README)
    z.writestr("push-to-github.sh", SH)
    z.writestr("push-to-github.cmd", CMD)
    z.writestr("SHA256SUMS.txt", "\n".join(f"{v}  {k}" for k, v in digests.items()) + "\n")

print("zip:", out, os.path.getsize(out), "bytes;",
      len(PLATFORM), "platform files +", len(EDITIONS), "editions")
