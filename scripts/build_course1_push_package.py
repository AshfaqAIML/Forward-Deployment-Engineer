#!/usr/bin/env python3
"""Build the FDE Academy Course 1 GitHub push package.

Reads scripts/course1_manifest.json (produced by push_course1_verify.py),
generates COURSE_INDEX.md and SHA256SUMS.txt, assembles a ready-to-push
repository folder plus one-command push scripts, and packs everything into
a single zip in download/.

The package is self-contained: the user extracts it, runs one script, and
the complete course (README, index, checksums, 38 chapters in DOCX + PDF,
course materials) lands on GitHub in one commit.
"""
import hashlib
import json
import shutil
import zipfile
from pathlib import Path

ROOT = Path('/home/z/my-project')
DL = ROOT / 'download'
SRC = ROOT / 'scripts' / 'github_repo_files'
STAGE = ROOT / 'scripts' / '.staging' / 'course1_pkg'
TOP = 'FDE_Academy_Course_1_GitHub'
REPO = 'FDE-Academy-Course-1-Computer-Literacy'
OWNER = 'Dar-Ishfaq-1'
ZIP_PATH = DL / 'FDE_Academy_Course_1_GitHub_Push_2026-12-03.zip'

MODULE_FOLDERS = {
    1: 'Module_01_Getting_to_Know_Computers',
    2: 'Module_02_Understanding_Computer_Hardware',
    3: 'Module_03_Understanding_Software',
    4: 'Module_04_Working_with_Files_and_Folders',
    5: 'Module_05_Understanding_the_Internet',
    6: 'Module_06_Digital_Safety_and_Productivity',
}
MODULE_TITLES = {
    1: 'Getting to Know Computers',
    2: 'Understanding Computer Hardware',
    3: 'Understanding Software',
    4: 'Working with Files and Folders',
    5: 'Understanding the Internet',
    6: 'Digital Safety and Productivity',
}
COURSE_MATERIALS = [
    'FDE_Academy_School_A_C1_Computer_Literacy_Syllabus.docx',
    'FDE_Academy_School_A_C1_Computer_Literacy_Syllabus.pdf',
    'FDE_Academy_School_A_Learning_Progression.png',
]

CMD_SCRIPT = r'''@echo off
setlocal
rem ============================================================
rem  FDE Academy - Course 1: push the complete course to GitHub
rem  Run this file from the extracted folder (double-click it).
rem ============================================================
set "OWNER=Dar-Ishfaq-1"
set "REPO=FDE-Academy-Course-1-Computer-Literacy"
set "REPO_URL=https://github.com/%OWNER%/%REPO%.git"

where git >nul 2>nul
if errorlevel 1 goto nogit

cd /d "%~dp0%REPO%"
if exist .git goto commit_done
echo [1/3] Preparing the local repository - one commit with the whole course...
git init -q
git add .
git commit -q -m "FDE Academy Course 1: Computer Literacy and Digital Fundamentals - 6 modules, 38 chapters, DOCX + PDF, syllabus"
git branch -M main
goto commit_done

:nogit
echo.
echo [ERROR] Git was not found.
echo         Install it from https://git-scm.com/download/win
echo         - keep all default options - then run this file again.
echo.
pause
exit /b 1

:commit_done
git remote remove origin >nul 2>nul
where gh >nul 2>nul
if errorlevel 1 goto plainpush
echo [2/3] GitHub CLI found - creating the repository and pushing...
gh repo create %OWNER%/%REPO% --public --source . --remote origin --push
if errorlevel 1 goto plainpush
goto done

:plainpush
echo [2/3] Pushing to %REPO_URL% ...
git remote add origin %REPO_URL%
git push -u origin main
if errorlevel 1 goto needrepo
goto done

:needrepo
echo.
echo The push did not succeed. The most common reason: the repository
echo does not exist yet. Create it once, then run this file again:
echo.
echo   1. Open  https://github.com/new
echo   2. Owner: %OWNER%    Name: %REPO%
echo   3. Choose Public. Do NOT tick "Add a README file".
echo   4. Click "Create repository".
echo   5. Run this file again.
echo.
echo If you created it WITH a README by mistake: open the repository on
echo GitHub - Settings - General - Danger Zone - Delete this repository -
echo then recreate it empty as above.
echo.
echo To use a different GitHub account or repository, edit the OWNER and
echo REPO lines at the top of this file.
echo.
pause
exit /b 1

:done
echo.
echo [3/3] Done. Your course is on GitHub:
echo       https://github.com/%OWNER%/%REPO%
echo.
pause
'''

SH_SCRIPT = r'''#!/usr/bin/env bash
# ============================================================
#  FDE Academy - Course 1: push the complete course to GitHub
#  Run from the extracted folder:  bash push-to-github.sh
# ============================================================
set -e
OWNER="Dar-Ishfaq-1"
REPO="FDE-Academy-Course-1-Computer-Literacy"
REPO_URL="https://github.com/${OWNER}/${REPO}.git"
cd "$(dirname "$0")/${REPO}"
command -v git >/dev/null 2>&1 || { echo "Git not found. Install it from https://git-scm.com first."; exit 1; }

if [ ! -d .git ]; then
  echo "[1/3] Preparing the local repository - one commit with the whole course..."
  git init -q
  git add .
  git commit -q -m "FDE Academy Course 1: Computer Literacy and Digital Fundamentals - 6 modules, 38 chapters, DOCX + PDF, syllabus"
  git branch -M main
fi

git remote remove origin >/dev/null 2>&1 || true
if command -v gh >/dev/null 2>&1; then
  echo "[2/3] GitHub CLI found - creating the repository and pushing..."
  if gh repo create "${OWNER}/${REPO}" --public --source . --remote origin --push; then
    echo "[3/3] Done: https://github.com/${OWNER}/${REPO}"
    exit 0
  fi
  echo "gh did not succeed - trying a normal push..."
fi

echo "[2/3] Pushing to ${REPO_URL} ..."
if git remote add origin "$REPO_URL" && git push -u origin main; then
  echo "[3/3] Done: https://github.com/${OWNER}/${REPO}"
else
  cat <<EOF

The push did not succeed. The most common reason: the repository does not
exist yet. Create it once, then run this script again:

  1. Open  https://github.com/new
  2. Owner: ${OWNER}    Name: ${REPO}
  3. Choose Public. Do NOT tick "Add a README file".
  4. Click "Create repository", then run this script again.

If you created it WITH a README by mistake: delete it on GitHub
(Settings - General - Danger Zone - Delete this repository) and recreate
it empty as above.

To use a different GitHub account or repository, edit OWNER and REPO at
the top of this script.
EOF
  exit 1
fi
'''

README_FIRST = r'''FDE ACADEMY - COURSE 1 - GITHUB PUSH PACKAGE (3 December 2026)
==============================================================

WHAT IS IN HERE
---------------
FDE-Academy-Course-1-Computer-Literacy/   the complete course, ready to push:

    README.md, COURSE_INDEX.md, .gitignore, SHA256SUMS.txt
    00_Course_Materials/   course-design syllabus (DOCX + PDF),
                           School A learning-progression chart
    Module_01_Getting_to_Know_Computers/       5 chapters
    Module_02_Understanding_Computer_Hardware/ 6 chapters
    Module_03_Understanding_Software/          5 chapters
    Module_04_Working_with_Files_and_Folders/  7 chapters
    Module_05_Understanding_the_Internet/      8 chapters
    Module_06_Digital_Safety_and_Productivity/ 7 chapters

    Every chapter in two formats - editable DOCX + print-ready PDF.
    76 book files, 1,138 PDF pages, about 32 MB.

push-to-github.cmd   one command for Windows (double-click it)
push-to-github.sh    the same for Mac/Linux (run: bash push-to-github.sh)

HOW TO PUSH - ABOUT A MINUTE
----------------------------
  1. Extract this zip anywhere on your computer.
  2. Windows:    double-click  push-to-github.cmd
     Mac/Linux:  run           bash push-to-github.sh

The script makes the local git repository (one commit containing the whole
course), creates the GitHub repository for you if the GitHub CLI (gh) is
installed, and pushes. Without gh it asks you to create the repository once
at https://github.com/new (Owner: Dar-Ishfaq-1, Name:
FDE-Academy-Course-1-Computer-Literacy, Public, no README) and then you run
the script again.

NOTES
-----
- If your computer's Git is signed in to a different GitHub account, sign
  in as Dar-Ishfaq-1 when the browser asks, or edit the OWNER and REPO
  lines at the top of the script to point at a repository you own.
- Everything here was verified before packaging: all 76 files open cleanly
  (DOCX and PDF), the six-module / 38-chapter structure is complete, every
  chapter has its three lessons and answer key, and SHA256SUMS.txt carries
  the checksum of every file in the package.
'''


def kb(n):
    return f'{n / 1024:.0f} KB'


def build_course_index(records):
    lines = [
        '# Course 1 — File Index', '',
        'Every chapter of **Computer Literacy and Digital Fundamentals** in both formats,',
        'with file sizes and PDF page counts. Files live in the module folders shown',
        'below, under their original production names.', '',
    ]
    total_pages = sum(r.get('pages', 0) for r in records if r['ext'] == 'pdf')
    total_bytes = sum(r['size'] for r in records)
    lines += [
        f'- Chapters: **{len(records) // 2}** (DOCX + PDF = {len(records)} files)',
        f'- Total PDF pages: **{total_pages:,}**',
        f'- Total size: **{total_bytes / 1024 / 1024:.1f} MB**', '',
    ]
    for mod in range(1, 7):
        lines.append(f'## {MODULE_FOLDERS[mod]}')
        lines.append(f'*Module {mod} — {MODULE_TITLES[mod]}*')
        lines.append('')
        lines.append('| # | Chapter | DOCX | PDF | Pages |')
        lines.append('|---|---------|------|-----|-------|')
        docs = sorted((r for r in records if r['module'] == mod and r['ext'] == 'docx'),
                      key=lambda r: r['chapter'])
        pdfs = {(r['module'], r['chapter']): r for r in records if r['ext'] == 'pdf'}
        for d in docs:
            p = pdfs[(mod, d['chapter'])]
            lines.append(f"| {d['chapter']} | {d['title']} | {kb(d['size'])} | {kb(p['size'])} | {p.get('pages', '—')} |")
        lines.append('')
    lines += ['## 00_Course_Materials', '', '| File | Size |', '|------|------|']
    for name in COURSE_MATERIALS:
        lines.append(f'| {name} | {kb((DL / name).stat().st_size)} |')
    lines.append('')
    return '\n'.join(lines)


def sha256(path):
    h = hashlib.sha256()
    with open(path, 'rb') as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def main():
    records = json.loads((ROOT / 'scripts' / 'course1_manifest.json').read_text())
    bad = [r for r in records if not r['ok']]
    assert not bad, f'refusing to package: bad files {bad}'
    assert len(records) == 76, f'expected 76 records, got {len(records)}'

    # 1. Generate COURSE_INDEX.md next to the other repo text files.
    (SRC / 'COURSE_INDEX.md').write_text(build_course_index(records))

    # 2. Fresh staging tree.
    if STAGE.exists():
        shutil.rmtree(STAGE)
    top = STAGE / TOP
    repo = top / REPO
    repo.mkdir(parents=True)

    # 3. Repo text files.
    for name in ('README.md', 'COURSE_INDEX.md', '.gitignore'):
        shutil.copy2(SRC / name, repo / name)

    # 4. Course materials + books into module folders.
    materials_dir = repo / '00_Course_Materials'
    materials_dir.mkdir()
    for name in COURSE_MATERIALS:
        shutil.copy2(DL / name, materials_dir / name)
    for r in records:
        dest = repo / MODULE_FOLDERS[r['module']] / r['name']
        dest.parent.mkdir(exist_ok=True)
        shutil.copy2(DL / r['name'], dest)

    # 5. SHA256SUMS.txt for every repo file (except itself).
    entries = []
    for f in sorted(repo.rglob('*')):
        if f.is_file() and f.name != 'SHA256SUMS.txt':
            entries.append((f.relative_to(repo).as_posix(), sha256(f)))
    (repo / 'SHA256SUMS.txt').write_text(
        ''.join(f'{h}  {p}\n' for p, h in entries))

    # 6. Push scripts + README_FIRST at the package root.
    (top / 'push-to-github.cmd').write_text(CMD_SCRIPT)
    (top / 'push-to-github.sh').write_text(SH_SCRIPT)
    (top / 'README_FIRST.txt').write_text(README_FIRST)

    # 7. Zip it.
    if ZIP_PATH.exists():
        ZIP_PATH.unlink()
    with zipfile.ZipFile(ZIP_PATH, 'w', zipfile.ZIP_DEFLATED) as zf:
        for f in sorted(top.rglob('*')):
            if f.is_file():
                zf.write(f, f.relative_to(STAGE).as_posix())

    # 8. Verify the zip.
    with zipfile.ZipFile(ZIP_PATH) as zf:
        names = zf.namelist()
        assert len(names) == 3 + 4 + len(COURSE_MATERIALS) + 76, f'unexpected zip count {len(names)}'
        # spot-check integrity: extract two files and compare hashes
        import tempfile
        with tempfile.TemporaryDirectory() as td:
            for r in (records[0], records[75]):
                arc = f'{TOP}/{REPO}/{MODULE_FOLDERS[r["module"]]}/{r["name"]}'
                out = Path(td) / r['name']
                with zf.open(arc) as src, open(out, 'wb') as dst:
                    shutil.copyfileobj(src, dst)
                assert sha256(out) == sha256(DL / r['name']), f'hash mismatch: {r["name"]}'
    print('PACKAGE OK')
    print('zip      :', ZIP_PATH, f'({ZIP_PATH.stat().st_size / 1024 / 1024:.1f} MB)')
    print('entries  :', len(names))
    print('repo root:', repo)
    n_files = sum(1 for f in repo.rglob('*') if f.is_file())
    print('repo files (incl. SHA256SUMS.txt):', n_files)


if __name__ == '__main__':
    main()
