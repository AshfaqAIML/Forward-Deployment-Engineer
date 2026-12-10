#!/usr/bin/env python3
"""Patch the backend test suite for chapter A2-C06: lesson/quiz counts 76->79
(fdb-18..20 added; percentage assertions 500/79 and 400/79) and the split
deployment's bridge chunk renumber 37->38 (the 40-chunk deployment: the new
fdb pairings 25-fdb-17-18 and 26-fdb-19-20 push data2..views3 to 27-37, the
bridge to 38 and Schools to 39-40). Course-level counts (rbac, contentPublish)
are unchanged — fde_a2 was already in_progress."""
B = "/home/z/my-project/download/fde-academy-backend"

def patch(path, subs):
    s = open(path, encoding="utf-8").read()
    for old, new in subs:
        assert old in s, f"{path}: pattern not found: {old[:60]}"
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)
    print("patched", path)

patch(f"{B}/test/adaptive.test.js", [
    ("assert.equal(rec.json.overallPct, Math.round(500 / 76));", "assert.equal(rec.json.overallPct, Math.round(500 / 79));"),
    ('assert.equal(codes.length, 76); // 34 foundation lessons + fda-1…25 + fdb-1…17 (2026 programme)', 'assert.equal(codes.length, 79); // 34 foundation lessons + fda-1…25 + fdb-1…20 (2026 programme)'),
])
patch(f"{B}/test/curriculum.test.js", [
    ('assert.equal(lessons, 76); // 34 foundation lessons + fda-1…25 + fdb-1…17 (2026 programme)', 'assert.equal(lessons, 79); // 34 foundation lessons + fda-1…25 + fdb-1…20 (2026 programme)'),
])
patch(f"{B}/test/progress.test.js", [
    ('assert.equal(prog.json.lessonsTotal, 76); // 34 foundation + fda-1…25 + fdb-1…17 (2026 programme)', 'assert.equal(prog.json.lessonsTotal, 79); // 34 foundation + fda-1…25 + fdb-1…20 (2026 programme)'),
    ('assert.equal(prog.json.overallPct, Math.round(400 / 76));', 'assert.equal(prog.json.overallPct, Math.round(400 / 79));'),
])
patch(f"{B}/test/static.test.js", [
    ('assert.ok(html.includes(\'<script src="app/37-bridge.js"></script>\'), "bridge chunk tag present");', 'assert.ok(html.includes(\'<script src="app/38-bridge.js"></script>\'), "bridge chunk tag present");'),
    ('assert.ok(html.indexOf("app/37-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");', 'assert.ok(html.indexOf("app/38-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");'),
    ('const bridge = await fetch(ctx.base + "/app/37-bridge.js");', 'const bridge = await fetch(ctx.base + "/app/38-bridge.js");'),
])
print("all test patches applied")
