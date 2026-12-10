#!/usr/bin/env python3
"""Patch the backend test suite for chapter A1-C07: lesson/quiz counts 52->56
(fda-19/20/21/22 added; percentage assertions 500/56 and 400/56) and the split
deployment's bridge chunk renumber 24->26 (the 28-chunk deployment: eleven fda
chunks 04-14 push data2..views3 to 15-25 and bridge to 26)."""
B = "/home/z/my-project/download/fde-academy-backend"

def patch(path, subs):
    s = open(path, encoding="utf-8").read()
    for old, new in subs:
        assert old in s, f"{path}: pattern not found: {old[:60]}"
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)
    print("patched", path)

patch(f"{B}/test/adaptive.test.js", [
    ("assert.equal(rec.json.overallPct, Math.round(500 / 52));", "assert.equal(rec.json.overallPct, Math.round(500 / 56));"),
    ('assert.equal(codes.length, 52); // 34 foundation lessons + fda-1…18 (2026 programme)', 'assert.equal(codes.length, 56); // 34 foundation lessons + fda-1…22 (2026 programme)'),
])
patch(f"{B}/test/curriculum.test.js", [
    ('assert.equal(lessons, 52); // 34 foundation lessons + fda-1…18 (2026 programme)', 'assert.equal(lessons, 56); // 34 foundation lessons + fda-1…22 (2026 programme)'),
])
patch(f"{B}/test/progress.test.js", [
    ('assert.equal(prog.json.lessonsTotal, 52); // 34 foundation + fda-1…18 (2026 programme)', 'assert.equal(prog.json.lessonsTotal, 56); // 34 foundation + fda-1…22 (2026 programme)'),
    ('assert.equal(prog.json.overallPct, Math.round(400 / 52));', 'assert.equal(prog.json.overallPct, Math.round(400 / 56));'),
])
patch(f"{B}/test/static.test.js", [
    ('assert.ok(html.includes(\'<script src="app/24-bridge.js"></script>\'), "bridge chunk tag present");', 'assert.ok(html.includes(\'<script src="app/26-bridge.js"></script>\'), "bridge chunk tag present");'),
    ('assert.ok(html.indexOf("app/24-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");', 'assert.ok(html.indexOf("app/26-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");'),
    ('const bridge = await fetch(ctx.base + "/app/24-bridge.js");', 'const bridge = await fetch(ctx.base + "/app/26-bridge.js");'),
])
print("all test patches applied")
