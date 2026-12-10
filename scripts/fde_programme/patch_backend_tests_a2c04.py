#!/usr/bin/env python3
"""Patch the backend test suite for chapter A2-C04: lesson/quiz counts 70->73
(fdb-12..14 added; percentage assertions 500/73 and 400/73) and the split
deployment's bridge chunk renumber 34->35 (the 37-chunk deployment: the new fdb
pairing 22-fdb-11-12 and 23-fdb-13-14 pushes data2..views3 to 24-34 and the
bridge to 35; Schools moves to 36-37). Course-level counts (rbac, contentPublish) are
unchanged — fde_a2 was already in_progress."""
B = "/home/z/my-project/download/fde-academy-backend"

def patch(path, subs):
    s = open(path, encoding="utf-8").read()
    for old, new in subs:
        assert old in s, f"{path}: pattern not found: {old[:60]}"
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)
    print("patched", path)

patch(f"{B}/test/adaptive.test.js", [
    ("assert.equal(rec.json.overallPct, Math.round(500 / 70));", "assert.equal(rec.json.overallPct, Math.round(500 / 73));"),
    ('assert.equal(codes.length, 70); // 34 foundation lessons + fda-1…25 + fdb-1…11 (2026 programme)', 'assert.equal(codes.length, 73); // 34 foundation lessons + fda-1…25 + fdb-1…14 (2026 programme)'),
])
patch(f"{B}/test/curriculum.test.js", [
    ('assert.equal(lessons, 70); // 34 foundation lessons + fda-1…25 + fdb-1…11 (2026 programme)', 'assert.equal(lessons, 73); // 34 foundation lessons + fda-1…25 + fdb-1…14 (2026 programme)'),
])
patch(f"{B}/test/progress.test.js", [
    ('assert.equal(prog.json.lessonsTotal, 70); // 34 foundation + fda-1…25 + fdb-1…11 (2026 programme)', 'assert.equal(prog.json.lessonsTotal, 73); // 34 foundation + fda-1…25 + fdb-1…14 (2026 programme)'),
    ('assert.equal(prog.json.overallPct, Math.round(400 / 70));', 'assert.equal(prog.json.overallPct, Math.round(400 / 73));'),
])
patch(f"{B}/test/static.test.js", [
    ('assert.ok(html.includes(\'<script src="app/34-bridge.js"></script>\'), "bridge chunk tag present");', 'assert.ok(html.includes(\'<script src="app/35-bridge.js"></script>\'), "bridge chunk tag present");'),
    ('assert.ok(html.indexOf("app/34-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");', 'assert.ok(html.indexOf("app/35-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");'),
    ('const bridge = await fetch(ctx.base + "/app/34-bridge.js");', 'const bridge = await fetch(ctx.base + "/app/35-bridge.js");'),
])
print("all test patches applied")
