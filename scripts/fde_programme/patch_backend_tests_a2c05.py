#!/usr/bin/env python3
"""Patch the backend test suite for chapter A2-C05: lesson/quiz counts 73->76
(fdb-15..17 added; percentage assertions 500/76 and 400/76) and the split
deployment's bridge chunk renumber 35->37 (the 39-chunk deployment: the new fdb
pairing 24-fdb-15-16 plus the singleton 25-fdb-17 pushes data2..views3 to 26-36,
the bridge to 37 and Schools to 38-39). Course-level counts (rbac, contentPublish)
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
    ("assert.equal(rec.json.overallPct, Math.round(500 / 73));", "assert.equal(rec.json.overallPct, Math.round(500 / 76));"),
    ('assert.equal(codes.length, 73); // 34 foundation lessons + fda-1…25 + fdb-1…14 (2026 programme)', 'assert.equal(codes.length, 76); // 34 foundation lessons + fda-1…25 + fdb-1…17 (2026 programme)'),
])
patch(f"{B}/test/curriculum.test.js", [
    ('assert.equal(lessons, 73); // 34 foundation lessons + fda-1…25 + fdb-1…14 (2026 programme)', 'assert.equal(lessons, 76); // 34 foundation lessons + fda-1…25 + fdb-1…17 (2026 programme)'),
])
patch(f"{B}/test/progress.test.js", [
    ('assert.equal(prog.json.lessonsTotal, 73); // 34 foundation + fda-1…25 + fdb-1…14 (2026 programme)', 'assert.equal(prog.json.lessonsTotal, 76); // 34 foundation + fda-1…25 + fdb-1…17 (2026 programme)'),
    ('assert.equal(prog.json.overallPct, Math.round(400 / 73));', 'assert.equal(prog.json.overallPct, Math.round(400 / 76));'),
])
patch(f"{B}/test/static.test.js", [
    ('assert.ok(html.includes(\'<script src="app/35-bridge.js"></script>\'), "bridge chunk tag present");', 'assert.ok(html.includes(\'<script src="app/37-bridge.js"></script>\'), "bridge chunk tag present");'),
    ('assert.ok(html.indexOf("app/35-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");', 'assert.ok(html.indexOf("app/37-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");'),
    ('const bridge = await fetch(ctx.base + "/app/35-bridge.js");', 'const bridge = await fetch(ctx.base + "/app/37-bridge.js");'),
])
print("all test patches applied")
