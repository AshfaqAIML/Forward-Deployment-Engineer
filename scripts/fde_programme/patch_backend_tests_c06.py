#!/usr/bin/env python3
"""Patch the backend test suite for chapter A1-C06: lesson/quiz counts 49->52
(fda-16/17/18 added; percentage assertions 500/52 and 400/52) and the split
deployment's bridge chunk renumber 23->24 (the 26-chunk deployment: nine fda
chunks 04-12 push data2..views3 to 13-23 and bridge to 24)."""
B = "/home/z/my-project/download/fde-academy-backend"

def patch(path, subs):
    s = open(path, encoding="utf-8").read()
    for old, new in subs:
        assert old in s, f"{path}: pattern not found: {old[:60]}"
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)
    print("patched", path)

patch(f"{B}/test/adaptive.test.js", [
    ("assert.equal(rec.json.overallPct, Math.round(500 / 49));", "assert.equal(rec.json.overallPct, Math.round(500 / 52));"),
    ('assert.equal(codes.length, 49); // 34 foundation lessons + fda-1…15 (2026 programme)', 'assert.equal(codes.length, 52); // 34 foundation lessons + fda-1…18 (2026 programme)'),
])
patch(f"{B}/test/curriculum.test.js", [
    ('assert.equal(lessons, 49); // 34 foundation lessons + fda-1…15 (2026 programme)', 'assert.equal(lessons, 52); // 34 foundation lessons + fda-1…18 (2026 programme)'),
])
patch(f"{B}/test/progress.test.js", [
    ('assert.equal(prog.json.lessonsTotal, 49); // 34 foundation + fda-1…15 (2026 programme)', 'assert.equal(prog.json.lessonsTotal, 52); // 34 foundation + fda-1…18 (2026 programme)'),
    ('assert.equal(prog.json.overallPct, Math.round(400 / 49));', 'assert.equal(prog.json.overallPct, Math.round(400 / 52));'),
])
patch(f"{B}/test/static.test.js", [
    ("assert.ok(html.includes('<script src=\"app/23-bridge.js\"></script>'), \"bridge chunk tag present\");", "assert.ok(html.includes('<script src=\"app/24-bridge.js\"></script>'), \"bridge chunk tag present\");"),
    ('assert.ok(html.indexOf("app/23-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");', 'assert.ok(html.indexOf("app/24-bridge.js") > html.indexOf("app/01-core.js"), "chunks load in order");'),
    ('const bridge = await fetch(ctx.base + "/app/23-bridge.js");', 'const bridge = await fetch(ctx.base + "/app/24-bridge.js");'),
])
print("all test patches applied")
