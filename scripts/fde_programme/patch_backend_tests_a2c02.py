#!/usr/bin/env python3
"""Patch the backend test suite for chapter A2-C02: lesson/quiz counts 63->67
(fdb-5..8 added; percentage assertions 500/67 and 400/67) and the split
deployment's bridge chunk renumber 30->32 (the 34-chunk deployment: the new
fdb pairs 19-fdb-05-06 and 20-fdb-07-08 push data2..views3 to 21-31 and the
bridge to 32; Schools moves to 33-34). Course-level counts (rbac,
contentPublish) are unchanged — fde_a2 was already in_progress."""
B = "/home/z/my-project/download/fde-academy-backend"

def patch(path, subs):
    s = open(path, encoding="utf-8").read()
    for old, new in subs:
        assert old in s, f"{path}: pattern not found: {old[:60]}"
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)
    print("patched", path)

patch(f"{B}/test/adaptive.test.js", [
    ("assert.equal(rec.json.overallPct, Math.round(500 / 63));", "assert.equal(rec.json.overallPct, Math.round(500 / 67));"),
    ('assert.equal(codes.length, 63); // 34 foundation lessons + fda-1…25 + fdb-1…4 (2026 programme)', 'assert.equal(codes.length, 67); // 34 foundation lessons + fda-1…25 + fdb-1…8 (2026 programme)'),
])
patch(f"{B}/test/curriculum.test.js", [
    ('assert.equal(lessons, 63); // 34 foundation lessons + fda-1…25 + fdb-1…4 (2026 programme)', 'assert.equal(lessons, 67); // 34 foundation lessons + fda-1…25 + fdb-1…8 (2026 programme)'),
])
patch(f"{B}/test/progress.test.js", [
    ('assert.equal(prog.json.lessonsTotal, 63); // 34 foundation + fda-1…25 + fdb-1…4 (2026 programme)', 'assert.equal(prog.json.lessonsTotal, 67); // 34 foundation + fda-1…25 + fdb-1…8 (2026 programme)'),
    ('assert.equal(prog.json.overallPct, Math.round(400 / 63));', 'assert.equal(prog.json.overallPct, Math.round(400 / 67));'),
])
patch(f"{B}/test/static.test.js", [
    ('assert.ok(html.includes(\'<script src="app/30-bridge.js"></script>\'), "bridge chunk tag present");', 'assert.ok(html.includes(\'<script src="app/32-bridge.js"></script>\'), "bridge chunk tag present");'),
    ('assert.ok(html.indexOf("app/30-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");', 'assert.ok(html.indexOf("app/32-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");'),
    ('const bridge = await fetch(ctx.base + "/app/30-bridge.js");', 'const bridge = await fetch(ctx.base + "/app/32-bridge.js");'),
])
print("all test patches applied")
