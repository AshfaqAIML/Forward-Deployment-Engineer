#!/usr/bin/env python3
"""Arithmetic verification for Course 1, Module 1, chapters 2-5.
Every number quoted in these chapters is either computed here or deliberately
qualitative (words like 'billions', 'dozens'). Storage units are 1000-based
(KB = 1000 bytes), as taught in Chapter 4. Run before writing content; cite
only printed results."""
import sys

fails = []

def chk(label, got, expect):
    ok = abs(got - expect) < 1e-9
    if not ok:
        fails.append(label)
    print(f"{'OK  ' if ok else 'FAIL'} {label}: {got} (expect {expect})")

# ---------- Chapter 2: the class survey and the writing race ----------
chk("survey: 18 of 30 in percent", 18 / 30 * 100, 60.0)
chk("survey: 12 of 30 in percent", 12 / 30 * 100, 40.0)
chk("survey: 9 of 30 in percent", 9 / 30 * 100, 30.0)
chk("typing 40 wpm for 15 min (words)", 40 * 15, 600)
chk("handwriting 20 wpm: 600 words needs minutes", 600 / 20, 30.0)
chk("typing 40 wpm: 600 words needs minutes", 600 / 40, 15.0)
chk("time saved: 30 min vs 15 min (ratio)", 30 / 15, 2.0)

# ---------- Chapter 3: speed and binary ----------
chk("1 GHz in cycles per second", 1e9, 1000000000)
chk("2.5 GHz in cycles per second", 2.5e9, 2500000000)
chk("100 cycles at 2.5 GHz in seconds", 100 / 2.5e9, 4e-8)
chk("seconds in one year (365.25 days)", 365.25 * 24 * 3600, 31557600)
one_billion_years = 1e9 / 31557600
print(f"INFO 1,000,000,000 seconds in years: {one_billion_years:.4f} (cite as about 31.7)")
chk("1e9 seconds ~ 31.7 years", round(one_billion_years, 1), 31.7)
chk("binary 101 = 4+0+1", 1 * 4 + 0 * 2 + 1 * 1, 5)
chk("binary 1011 = 8+0+2+1", 1 * 8 + 0 * 4 + 1 * 2 + 1 * 1, 11)
chk("binary 110 = 4+2", 1 * 4 + 1 * 2 + 0 * 1, 6)
chk("2 switches -> 2x2 patterns", 2 * 2, 4)
chk("3 switches -> 2x2x2 patterns", 2 * 2 * 2, 8)
chk("8 switches -> patterns", 2 ** 8, 256)

# ---------- Chapter 4: measuring information ----------
chk("2500 bytes in KB", 2500 / 1000, 2.5)
chk("2.5 KB in MB", 2.5 / 1000, 0.0025)
chk("16 GB in MB", 16 * 1000, 16000)
chk("16 GB in KB", 16 * 1000 * 1000, 16000000)
chk("16 GB phone, 250 KB photos -> count", 16000000 / 250, 64000)
chk("1 GB in MB", 1 * 1000, 1000)
chk("1 GB of 5 MB songs -> count", 1000 / 5, 200)
chk("128 GB minus 32 GB used (GB left)", 128 - 32, 96)
chk("96 GB in MB", 96 * 1000, 96000)
chk("96 GB of 5 MB songs -> count", 96000 / 5, 19200)
chk("60 songs x 5 MB (MB)", 60 * 5, 300)

# ---------- Chapter 2 additions ----------
chk("900 words at 20 wpm (minutes)", 900 / 20, 45.0)
chk("900 words at 40 wpm (minutes)", 900 / 40, 22.5)
chk("time saved: 45 - 22.5 (minutes)", 45 - 22.5, 22.5)
chk("15 of 25 in percent", 15 / 25 * 100, 60.0)
chk("10 of 25 in percent", 10 / 25 * 100, 40.0)
chk("1000 receipts x 3 s each (seconds)", 1000 * 3, 3000)
chk("3000 seconds in minutes", 3000 / 60, 50.0)
chk("1000 receipts x 0.001 s each (seconds)", 1000 * 0.001, 1.0)
chk("50 minutes vs 1 second (ratio)", 50 * 60 / 1, 3000.0)
chk("600 words at 15 wpm (minutes)", 600 / 15, 40.0)
chk("600 words at 30 wpm (minutes)", 600 / 30, 20.0)

print()
if fails:
    print("FAILURES:", fails)
    sys.exit(1)
print("ALL MATH FOR CH2-CH5 VERIFIED")
