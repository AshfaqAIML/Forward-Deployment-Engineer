#!/usr/bin/env python3
"""Arithmetic verification for Course 1, Module 2 (Understanding Computer
Hardware), chapters 1-6. Every number quoted in these chapters is computed
here or is deliberately qualitative. Storage units 1000-based (as taught in
M1 Ch4). No external hardware statistics are invented: speeds are compared
qualitatively; only derived arithmetic appears as numbers."""
import sys

fails = []

def chk(label, got, expect):
    ok = abs(got - expect) < 1e-9
    if not ok:
        fails.append(label)
    print(f"{'OK  ' if ok else 'FAIL'} {label}: {got} (expect {expect})")

# ---------- Chapter 1: hardware categories ----------
chk("4 stage categories x 3 example devices each", 4 * 3, 12)
chk("internal + external split of 10 parts", 10 - 6, 4)  # 6 internal, 4 external in the example

# ---------- Chapter 2: the CPU ----------
chk("2.5 GHz cycles per second", 2.5e9, 2500000000)
chk("2.5 GHz cycles per minute", 2.5e9 * 60, 150000000000)
chk("8 tasks on 4 cores (tasks each)", 8 / 4, 2.0)
chk("4 cores x 2 tasks (total)", 4 * 2, 8)
chk("1 core doing 8 sequential tasks vs 4 cores x 2 (ratio)", 8 / 2, 4.0)
chk("100 cycles at 2.5 GHz (seconds)", 100 / 2.5e9, 4e-8)

# ---------- Chapter 3: RAM ----------
chk("4 GB in MB", 4 * 1000, 4000)
chk("8 GB in MB", 8 * 1000, 8000)
chk("50 browser tabs x 100 MB (MB)", 50 * 100, 5000)
chk("50 tabs at 100 MB vs 4 GB (MB over)", 5000 - 4000, 1000)
chk("50 tabs at 100 MB vs 8 GB (MB spare)", 8000 - 5000, 3000)
chk("10 light programs x 200 MB (MB)", 10 * 200, 2000)

# ---------- Chapter 4: storage ----------
chk("1 TB in GB", 1 * 1000, 1000)
chk("1 TB vs 256 GB (ratio)", 1000 / 256, 3.90625)
print("INFO 1 TB vs 256 GB ratio: 3.90625 (cite as almost four times)")
chk("1 TB at 3 MB photos -> count", 1000000 / 3, 333333.3333333333)
print("INFO photos on 1 TB at 3 MB: 333,333.3 (cite as about 333,000)")
chk("1 TB at 1.5 GB films -> count", 1000 / 1.5, 666.6666666666666)
print("INFO films on 1 TB at 1.5 GB: 666.7 (cite as about 660)")
chk("256 GB - 40 GB system and apps (GB free)", 256 - 40, 216)
chk("216 GB at 3 MB photos -> count", 216000 / 3, 72000)
chk("3-2-1 rule: 3 copies on 2 kinds of media, 1 offsite (copies)", 3, 3)

# ---------- Chapter 5: input and output ----------
chk("1920 x 1080 pixels", 1920 * 1080, 2073600)
print("INFO Full HD grid: 2,073,600 pixels (cite as over two million)")
chk("60 frames/s x 2,073,600 pixels (pixel-draws per second)", 60 * 2073600, 124416000)
print("INFO 60 fps full-colour redraw: 124,416,000 pixel updates per second")
chk("2^24 colour shades (24-bit)", 2 ** 24, 16777216)
print("INFO 24-bit colour: 16,777,216 shades (cite as more than sixteen million)")
chk("two monitors, Full HD each (pixels)", 2 * 2073600, 4147200)

# ---------- Chapter 6: ports, cables ----------
chk("4 USB ports x 2 uses each (example uses)", 4 * 2, 8)
chk("cable lengths: 2 m + 3 m + 5 m (m)", 2 + 3 + 5, 10)

print()
if fails:
    print("FAILURES:", fails)
    sys.exit(1)
print("ALL MATH FOR MODULE 2 (CH1-CH6) VERIFIED")
