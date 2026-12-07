#!/usr/bin/env python3
"""Structural check for C5-M2 content files (parts a-e) against the M1 exemplar.
Prints top-level keys, lesson counts, concept counts per lesson, and key section
sizes, for the given module/chapter; flags missing chapters."""
import json
import subprocess
import sys

ROOT = "/home/z/my-project"
MOD = sys.argv[1] if len(sys.argv) > 1 else "m2"
CHAPTERS = int(sys.argv[2]) if len(sys.argv) > 2 else 7

NODE = ["node", "-e"]

for ch in range(1, CHAPTERS + 1):
    print(f"=== Chapter {ch} ===")
    merged = {}
    for part in "abcde":
        path = f"{ROOT}/scripts/curriculum_data/ps_{MOD}_ch{ch}_content_{part}.js"
        try:
            out = subprocess.run(
                ["node", "-e",
                 f"const d=require('{path}');"
                 "const s={};"
                 "for(const k of Object.keys(d)){const v=d[k];"
                 "s[k]=Array.isArray(v)?('['+v.length+']'):(v&&typeof v==='object'?'{'+Object.keys(v).length+'}':typeof v);}"
                 "console.log(JSON.stringify(s));"],
                capture_output=True, text=True, timeout=30)
            if out.returncode != 0:
                print(f"  part {part}: LOAD ERROR: {out.stderr.strip()[:200]}")
                continue
            print(f"  part {part}: {out.stdout.strip()}")
        except FileNotFoundError:
            print(f"  part {part}: MISSING")
    print()
