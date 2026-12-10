#!/usr/bin/env python3
"""Assemble the FDE Academy frontend in two editions from the same sources:

1. Single-file edition (this script's live purpose):
     download/FDE_Academy_Frontend.html                — all parts inlined into one HTML file

2. Split deployment (SUPERSEDED since Round 74 — kept only as the mirror that
   scripts/web/sync.py check A verifies; do NOT deploy its output):
     download/fde-academy-backend/public/index.html   — the shell
     download/fde-academy-backend/public/app/*.js     — the JS parts
   The deployed split edition is owned by scripts/spa/build.mjs, which builds
   from the same web sources PLUS the scripts/spa/patches/ parts (the December
   2026 restructure changes — groupLabel, the Schools section, the fd course
   prefixes fda/fdb/…) that this script deliberately does not apply. Run
   scripts/spa/build.mjs AFTER this script whenever the deployment must be
   rebuilt; this script's split output is immediately replaced.

data1.js (the largest part) is split further at top-level `lesson({` boundaries
so every served file stays small enough to travel the GitHub contents API in a
single call: catalogue block, foundation-lessons block, then the 2026-programme
lessons in consecutive pairs (fda lessons only — the fdb course and later
prefixes ride the single-file edition here and the build.mjs deployment).
"""
import re
import subprocess
from pathlib import Path

WEB = Path("/home/z/my-project/scripts/web")
BACKEND_PUBLIC = Path("/home/z/my-project/download/fde-academy-backend/public")
SINGLE_FILE = Path("/home/z/my-project/download/FDE_Academy_Frontend.html")

PARTS = ["core.js", "data1.js", "data2.js", "data3.js", "data4.js", "data5.js",
         "data6.js", "data7.js", "data8.js", "data9.js",
         "views1.js", "views2.js", "views3.js"]
BRIDGE = "bridge.js"

# ---------------------------------------------------------------- data1 split
def split_data1(src: str):
    """Split data1.js into: catalogue, foundation lessons, fda pairs."""
    lesson_starts = [m.start() for m in re.finditer(r"^lesson\(\{", src, re.M)]
    assert lesson_starts, "no top-level lesson() calls found in data1.js"

    fda_ranges = []  # (start, end) per fda lesson
    for i, pos in enumerate(lesson_starts):
        end = lesson_starts[i + 1] if i + 1 < len(lesson_starts) else len(src)
        seg = src[pos:end]
        m = re.search(r'id: "fda-(\d+)"', seg)
        if m:
            fda_ranges.append((pos, end))

    assert fda_ranges, "no fda lessons found in data1.js"
    first_lesson = lesson_starts[0]
    fda_start = fda_ranges[0][0]

    chunks = [
        ("02-data1-catalogue.js", src[:first_lesson]),
        ("03-data1-start-math-lessons.js", src[first_lesson:fda_start]),
    ]
    # fda lessons in consecutive pairs (last chunk may be a single lesson);
    # numbering continues after the fixed 02/03 chunks: 04, 05, ...
    i = 0
    n = 4
    while i < len(fda_ranges):
        pair = fda_ranges[i:i + 2]
        start = pair[0][0]
        end = pair[-1][1]
        a = re.search(r'id: "fda-(\d+)"', src[pair[0][0]:pair[0][1]]).group(1)
        b = re.search(r'id: "fda-(\d+)"', src[pair[-1][0]:pair[-1][1]]).group(1)
        fname = f"{n:02d}-fda-{int(a):02d}-{int(b):02d}.js" if len(pair) == 2 else f"{n:02d}-fda-{int(a):02d}.js"
        chunks.append((fname, src[start:end]))
        i += 2
        n += 1
    return chunks

# ---------------------------------------------------------------- build
def main():
    head = (WEB / "head.html").read_text(encoding="utf-8")
    parts_src = {p: (WEB / p).read_text(encoding="utf-8") for p in PARTS + [BRIDGE]}

    # syntax-check every source part first
    for p, s in parts_src.items():
        r = subprocess.run(["node", "--check", str(WEB / p)], capture_output=True, text=True)
        if r.returncode != 0:
            raise SystemExit(f"SYNTAX FAIL in {p}:\n{r.stderr}")

    # --- split-deployment chunks, in execution order -----------------
    app_dir = BACKEND_PUBLIC / "app"
    app_dir.mkdir(parents=True, exist_ok=True)
    for old in app_dir.glob("*.js"):
        old.unlink()

    manifest = []  # (filename, content) — EXECUTION ORDER

    # 1. core engine, 2-16. data1 (split: catalogue, foundation lessons, twelve
    # fda pairs plus the single fda-25 for the 25 authored lessons), 17-27.
    # data2..data9, views, 28. bridge — numbering kept monotonic alongside
    # scripts/spa/build.mjs (chapter A1-C08).
    manifest.append(("01-core.js", parts_src["core.js"]))
    for fname, content in split_data1(parts_src["data1.js"]):
        manifest.append((fname, content))

    simple = {
        "core.js": "01-core.js",
        "data2.js": "17-data2.js", "data3.js": "18-data3.js", "data4.js": "19-data4.js",
        "data5.js": "20-data5.js", "data6.js": "21-data6.js", "data7.js": "22-data7.js",
        "data8.js": "23-data8.js", "data9.js": "24-data9.js",
        "views1.js": "25-views1.js", "views2.js": "26-views2.js", "views3.js": "27-views3.js",
        "bridge.js": "28-bridge.js",
    }
    order = ["data2.js", "data3.js", "data4.js", "data5.js",
             "data6.js", "data7.js", "data8.js", "data9.js",
             "views1.js", "views2.js", "views3.js", BRIDGE]
    for p in order:
        manifest.append((simple[p], parts_src[p]))

    # sanity: sorted filenames must equal execution order (numbering is monotonic)
    names = [f for f, _ in manifest]
    assert names == sorted(names), f"manifest order != sorted order: {names}"

    for fname, content in manifest:
        (app_dir / fname).write_text(content.rstrip() + "\n", encoding="utf-8")
    # each chunk must be standalone-valid JS
    for fname in names:
        r = subprocess.run(["node", "--check", str(app_dir / fname)], capture_output=True, text=True)
        if r.returncode != 0:
            raise SystemExit(f"SYNTAX FAIL in app/{fname}:\n{r.stderr}")

    # --- shell index.html --------------------------------------------
    tags = "\n".join(f'<script src="app/{f}"></script>' for f in names)
    assert "</body>" in head
    shell = head.replace("</body>", tags + "\n</body>")
    (BACKEND_PUBLIC / "index.html").write_text(shell, encoding="utf-8")

    # --- single-file edition (byte-format owned by sync.py's assemble();
    # keep the two in lockstep) ---
    js = "\n;\n".join(parts_src[p] for p in PARTS)
    single = head.replace("</body>", "<script>\n" + js + "\n</script>\n\n<script>\n"
                          + parts_src[BRIDGE] + "</script>\n</body>")
    SINGLE_FILE.write_text(single, encoding="utf-8")

    open("/tmp/fde_combined.js", "w").write(js)
    r = subprocess.run(["node", "--check", "/tmp/fde_combined.js"], capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit("COMBINED SYNTAX FAIL:\n" + r.stderr[:2000])

    print("split deployment:")
    for f, c in manifest:
        print(f"  app/{f:<34} {len(c) // 1024:>4} KB")
    print(f"  public/index.html (shell) {(len(shell)) // 1024} KB")
    print("single-file edition:", SINGLE_FILE, len(single) // 1024, "KB")
    print("combined JS syntax OK — all editions built")

if __name__ == "__main__":
    main()
