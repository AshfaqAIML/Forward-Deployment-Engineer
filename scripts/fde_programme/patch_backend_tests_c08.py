#!/usr/bin/env python3
"""Patch the backend test suite for chapter A1-C08: lesson/quiz counts 56->59
(fda-23/24/25 added; percentage assertions 500/59 and 400/59) and the split
deployment's bridge chunk renumber 26->28 (the 30-chunk deployment: thirteen
fda chunks 04-16 — twelve pairs 1-24 plus the single fda-25 — push data2..views3
to 17-27 and the bridge to 28; Schools stays at 29-30)."""
B = "/home/z/my-project/download/fde-academy-backend"

def patch(path, subs):
    s = open(path, encoding="utf-8").read()
    for old, new in subs:
        assert old in s, f"{path}: pattern not found: {old[:60]}"
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)
    print("patched", path)

patch(f"{B}/test/adaptive.test.js", [
    ("assert.equal(rec.json.overallPct, Math.round(500 / 56));", "assert.equal(rec.json.overallPct, Math.round(500 / 59));"),
    ('assert.equal(codes.length, 56); // 34 foundation lessons + fda-1…22 (2026 programme)', 'assert.equal(codes.length, 59); // 34 foundation lessons + fda-1…25 (2026 programme)'),
])
patch(f"{B}/test/curriculum.test.js", [
    ('assert.equal(lessons, 56); // 34 foundation lessons + fda-1…22 (2026 programme)', 'assert.equal(lessons, 59); // 34 foundation lessons + fda-1…25 (2026 programme)'),
])
patch(f"{B}/test/progress.test.js", [
    ('assert.equal(prog.json.lessonsTotal, 56); // 34 foundation + fda-1…22 (2026 programme)', 'assert.equal(prog.json.lessonsTotal, 59); // 34 foundation + fda-1…25 (2026 programme)'),
    ('assert.equal(prog.json.overallPct, Math.round(400 / 56));', 'assert.equal(prog.json.overallPct, Math.round(400 / 59));'),
])
patch(f"{B}/test/static.test.js", [
    ('assert.ok(html.includes(\'<script src="app/26-bridge.js"></script>\'), "bridge chunk tag present");', 'assert.ok(html.includes(\'<script src="app/28-bridge.js"></script>\'), "bridge chunk tag present");'),
    ('assert.ok(html.indexOf("app/26-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");', 'assert.ok(html.indexOf("app/28-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");'),
    ('const bridge = await fetch(ctx.base + "/app/26-bridge.js");', 'const bridge = await fetch(ctx.base + "/app/28-bridge.js");'),
])
print("all test patches applied")
