#!/usr/bin/env python3
"""Patch the backend test suite for chapter A2-C03: lesson/quiz counts 67->70
(fdb-9..11 added; percentage assertions 500/70 and 400/70) and the split
deployment's bridge chunk renumber 32->34 (the 36-chunk deployment: the new fdb
chunks 21-fdb-09-10 and 22-fdb-11 push data2..views3 to 23-33 and the bridge to
34; Schools moves to 35-36). Course-level counts (rbac, contentPublish) are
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
    ("assert.equal(rec.json.overallPct, Math.round(500 / 67));", "assert.equal(rec.json.overallPct, Math.round(500 / 70));"),
    ('assert.equal(codes.length, 67); // 34 foundation lessons + fda-1…25 + fdb-1…8 (2026 programme)', 'assert.equal(codes.length, 70); // 34 foundation lessons + fda-1…25 + fdb-1…11 (2026 programme)'),
])
patch(f"{B}/test/curriculum.test.js", [
    ('assert.equal(lessons, 67); // 34 foundation lessons + fda-1…25 + fdb-1…8 (2026 programme)', 'assert.equal(lessons, 70); // 34 foundation lessons + fda-1…25 + fdb-1…11 (2026 programme)'),
])
patch(f"{B}/test/progress.test.js", [
    ('assert.equal(prog.json.lessonsTotal, 67); // 34 foundation + fda-1…25 + fdb-1…8 (2026 programme)', 'assert.equal(prog.json.lessonsTotal, 70); // 34 foundation + fda-1…25 + fdb-1…11 (2026 programme)'),
    ('assert.equal(prog.json.overallPct, Math.round(400 / 67));', 'assert.equal(prog.json.overallPct, Math.round(400 / 70));'),
])
patch(f"{B}/test/static.test.js", [
    ('assert.ok(html.includes(\'<script src="app/32-bridge.js"></script>\'), "bridge chunk tag present");', 'assert.ok(html.includes(\'<script src="app/34-bridge.js"></script>\'), "bridge chunk tag present");'),
    ('assert.ok(html.indexOf("app/32-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");', 'assert.ok(html.indexOf("app/34-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");'),
    ('const bridge = await fetch(ctx.base + "/app/32-bridge.js");', 'const bridge = await fetch(ctx.base + "/app/34-bridge.js");'),
])
print("all test patches applied")
