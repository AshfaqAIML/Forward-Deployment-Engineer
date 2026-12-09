#!/usr/bin/env python3
"""Rebuild download/FDE_GitHub_Sync_2026-12-09.zip for the chapter A1-C04 round:
the bulk platform files whose bytes cannot travel the text-only tool channel
(data1.js with fda-1…12, the 46-lesson backend seed, the rebuilt SPA in both
locations) plus the twenty-four 2026-programme unit document editions
(docx + PDF, chapters A1-C01/C02/C03/C04), with README, push scripts and
SHA256SUMS. Files are stored at their repo-relative paths. This build
supersedes every earlier zip (it is cumulative)."""
import zipfile, os, hashlib

BASE = "/home/z/my-project"
out = f"{BASE}/download/FDE_GitHub_Sync_2026-12-09.zip"

EDITIONS = sorted(f for f in os.listdir(f"{BASE}/download")
                  if f.startswith("FDE_Programme_A1_C0") and (f.endswith(".docx") or f.endswith(".pdf")))
assert len(EDITIONS) == 24, EDITIONS

PLATFORM = [
    "scripts/web/data1.js",
    "download/fde-academy-backend/seed/content.json",
    "download/FDE_Academy_Frontend.html",
    "download/fde-academy-backend/public/index.html",
]

README = """# FDE GitHub Sync — 2026-12-09 (chapter A1-C04 round, cumulative)

Carries the bulk platform state of the chapter A1-C04 round, whose bytes cannot
travel the text-only tool channel:

- scripts/web/data1.js — SPA data part 1, now carrying platform lessons
  fda-1 … fda-12 (chapters A1-C01, A1-C02, A1-C03, A1-C04 complete)
- download/fde-academy-backend/seed/content.json — backend seed: 46 lessons,
  46 quizzes (34 foundation + fda-1…12), registry parts regenerated
- download/FDE_Academy_Frontend.html — the rebuilt single-file SPA (705 KB)
- download/fde-academy-backend/public/index.html — the backend's served copy,
  byte-identical to the shipped SPA (sync.py check B)
- the twenty-four 2026-programme unit document editions (docx + PDF) for
  chapters A1-C01, A1-C02, A1-C03 and A1-C04

Everything else in the round (lesson texts fda10/11/12_lesson.js, the round's
scripts, the three patched backend test files, FDE_Programme_Progress.md and
TRACKING.md) was pushed directly to GitHub.

To land these on main, from a clone of AshfaqAIML/Forward-Deployment-Engineer:
copy this folder's files into the clone root (paths are repo-relative), then
run one of the push scripts. This build supersedes all earlier zips.
"""
SH = """#!/bin/sh
# One-command push: run from a clone of AshfaqAIML/Forward-Deployment-Engineer
# with these files copied in place (repo-relative paths).
set -e
git add scripts/web/data1.js download/fde-academy-backend/seed/content.json \\
        download/FDE_Academy_Frontend.html download/fde-academy-backend/public/index.html \\
        download/FDE_Programme_A1_C0*.docx download/FDE_Programme_A1_C0*.pdf
git commit -m "Chapter A1-C04 round: platform state (fda-1…12, 46-lesson seed, rebuilt SPA) + unit document editions" || true
git push origin main
"""
CMD = """@echo off
REM One-command push: run from a clone of AshfaqAIML/Forward-Deployment-Engineer
REM with these files copied in place (repo-relative paths).
git add scripts/web/data1.js download/fde-academy-backend/seed/content.json ^
        download/FDE_Academy_Frontend.html download/fde-academy-backend/public/index.html ^
        download/FDE_Programme_A1_C0*.docx download/FDE_Programme_A1_C0*.pdf
git commit -m "Chapter A1-C04 round: platform state (fda-1…12, 46-lesson seed, rebuilt SPA) + unit document editions"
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
