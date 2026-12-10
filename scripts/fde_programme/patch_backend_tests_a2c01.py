#!/usr/bin/env python3
"""Patch the backend test suite for chapter A2-C01: lesson/quiz counts 59->63
(fdb-1..4 added; percentage assertions 500/63 and 400/63) and the split
deployment's bridge chunk renumber 28->30 (the 32-chunk deployment: thirteen
fda chunks 04-16 and two new fdb chunks 17-18 push data2..views3 to 19-29 and
the bridge to 30; Schools moves to 31-32)."""
B = "/home/z/my-project/download/fde-academy-backend"

def patch(path, subs):
    s = open(path, encoding="utf-8").read()
    for old, new in subs:
        assert old in s, f"{path}: pattern not found: {old[:60]}"
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)
    print("patched", path)

patch(f"{B}/test/adaptive.test.js", [
    ("assert.equal(rec.json.overallPct, Math.round(500 / 59));", "assert.equal(rec.json.overallPct, Math.round(500 / 63));"),
    ('assert.equal(codes.length, 59); // 34 foundation lessons + fda-1…25 (2026 programme)', 'assert.equal(codes.length, 63); // 34 foundation lessons + fda-1…25 + fdb-1…4 (2026 programme)'),
])
patch(f"{B}/test/curriculum.test.js", [
    ('assert.equal(lessons, 59); // 34 foundation lessons + fda-1…25 (2026 programme)', 'assert.equal(lessons, 63); // 34 foundation lessons + fda-1…25 + fdb-1…4 (2026 programme)'),
])
patch(f"{B}/test/progress.test.js", [
    ('assert.equal(prog.json.lessonsTotal, 59); // 34 foundation + fda-1…25 (2026 programme)', 'assert.equal(prog.json.lessonsTotal, 63); // 34 foundation + fda-1…25 + fdb-1…4 (2026 programme)'),
    ('assert.equal(prog.json.overallPct, Math.round(400 / 59));', 'assert.equal(prog.json.overallPct, Math.round(400 / 63));'),
])
patch(f"{B}/test/static.test.js", [
    ('assert.ok(html.includes(\'<script src="app/28-bridge.js"></script>\'), "bridge chunk tag present");', 'assert.ok(html.includes(\'<script src="app/30-bridge.js"></script>\'), "bridge chunk tag present");'),
    ('assert.ok(html.indexOf("app/28-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");', 'assert.ok(html.indexOf("app/30-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");'),
    ('const bridge = await fetch(ctx.base + "/app/28-bridge.js");', 'const bridge = await fetch(ctx.base + "/app/30-bridge.js");'),
])
print("all test patches applied")
