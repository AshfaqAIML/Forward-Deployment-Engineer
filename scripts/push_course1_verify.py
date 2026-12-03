#!/usr/bin/env python3
"""Verify FDE Academy Course 1 deliverables before the GitHub push.

Checks:
  1. Filename structure: 6 modules, expected chapter counts, both DOCX and PDF.
  2. Magic bytes (DOCX = zip, PDF = %PDF-), non-trivial size.
  3. DOCX opens with python-docx (paragraph count, cover module title).
  4. PDF opens with pypdf (page count).
  5. Course syllabus files exist.

Writes a full manifest to scripts/course1_manifest.json and prints a summary.
"""
import json
import re
from pathlib import Path

DL = Path('/home/z/my-project/download')

EXPECTED = {1: 5, 2: 6, 3: 5, 4: 7, 5: 8, 6: 7}  # module -> chapter count
PAT = re.compile(r'^FDE_Academy_C1_(?:M(\d+)_)?Ch(\d+)_(.+)\.(docx|pdf)$')


def docx_cover_info(path):
    import docx as pydocx
    d = pydocx.Document(str(path))
    paras = [p.text.strip() for p in d.paragraphs if p.text.strip()]
    n = len(paras)
    modline = ''
    for p in paras[:40]:
        if re.search(r'Module\s+\d', p):
            modline = p
            break
    if not modline:
        for t in d.tables[:2]:
            for row in t.rows:
                for cell in row.cells:
                    txt = cell.text.strip()
                    if re.search(r'Module\s+\d', txt):
                        modline = txt
                        break
                if modline:
                    break
            if modline:
                break
    return n, modline, paras[:6]


records, errors, seen = [], [], {}
for f in sorted(DL.glob('FDE_Academy_C1_*')):
    m = PAT.match(f.name)
    if not m:
        errors.append(f'unrecognised filename: {f.name}')
        continue
    mod = int(m.group(1)) if m.group(1) else 1
    ch, title, ext = int(m.group(2)), m.group(3).replace('_', ' '), m.group(4)
    size = f.stat().st_size
    ok, note, extra = True, '', {}
    if size < 10000:
        ok, note = False, note + 'suspiciously small; '
    try:
        if ext == 'docx':
            with open(f, 'rb') as fh:
                if fh.read(4) != b'PK\x03\x04':
                    ok, note = False, note + 'bad zip magic; '
            np_, modline, cover = docx_cover_info(f)
            extra = {'paragraphs': np_, 'module_line': modline, 'cover': cover}
        else:
            with open(f, 'rb') as fh:
                if fh.read(5) != b'%PDF-':
                    ok, note = False, note + 'bad pdf magic; '
            from pypdf import PdfReader
            npg = len(PdfReader(str(f)).pages)
            extra = {'pages': npg}
        note += f"{np_ if ext == 'docx' else npg} {'paragraphs' if ext == 'docx' else 'pages'}"
    except Exception as e:  # noqa: BLE001
        ok = False
        note += f'open failed: {e}'
    records.append({'name': f.name, 'module': mod, 'chapter': ch, 'title': title,
                    'ext': ext, 'size': size, 'ok': ok, 'note': note, **extra})
    seen[(mod, ch, ext)] = seen.get((mod, ch, ext), 0) + 1

struct_errors = []
for mod, nch in EXPECTED.items():
    for ch in range(1, nch + 1):
        for ext in ('docx', 'pdf'):
            c = seen.get((mod, ch, ext), 0)
            if c != 1:
                struct_errors.append(f'M{mod} Ch{ch} .{ext}: count={c}')

syl = [p.name for p in [
    DL / 'FDE_Academy_School_A_C1_Computer_Literacy_Syllabus.docx',
    DL / 'FDE_Academy_School_A_C1_Computer_Literacy_Syllabus.pdf'] if p.exists()]

titles = {}
for r in records:
    if r['ext'] == 'docx' and r.get('module_line'):
        titles.setdefault(r['module'], set()).add(r['module_line'])

summary = {
    'total_files': len(records),
    'docx_files': sum(1 for r in records if r['ext'] == 'docx'),
    'pdf_files': sum(1 for r in records if r['ext'] == 'pdf'),
    'total_bytes': sum(r['size'] for r in records),
    'bad_files': {r['name']: r['note'] for r in records if not r['ok']},
    'filename_errors': errors,
    'structure_errors': struct_errors,
    'syllabus_files': syl,
    'chapters_per_module_docx': {str(m): sum(1 for r in records if r['module'] == m and r['ext'] == 'docx')
                                 for m in EXPECTED},
    'module_title_lines': {str(k): sorted(v) for k, v in sorted(titles.items())},
    'size_ranges': {str(m): [min(r['size'] for r in records if r['module'] == m),
                             max(r['size'] for r in records if r['module'] == m)] for m in EXPECTED},
}
print(json.dumps(summary, indent=2, ensure_ascii=False))
Path('/home/z/my-project/scripts/course1_manifest.json').write_text(json.dumps(records, indent=1))
print('manifest written: scripts/course1_manifest.json')
