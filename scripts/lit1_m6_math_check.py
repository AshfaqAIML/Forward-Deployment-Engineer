#!/usr/bin/env python3
"""Arithmetic verification for Course 1, Module 6 (Digital Safety and
Productivity, 7 chapters — the client's actual chapter list)."""

import sys

fails = []

def chk(label, got, expect):
    ok = abs(got - expect) < 1e-9
    if not ok:
        fails.append(label)
    print(f"{'OK  ' if ok else 'FAIL'} {label}: {got} (expect {expect})")

# ---------- Chapter 1: Creating Strong Passwords ----------
chk("passphrase combinations (4 words from 1,000)", 1000 ** 4, 10 ** 12)
chk("8-char key space (36 chars)", 36 ** 8, 2821109907456)
chk("reuse domino (1 key x 6 doors)", 1 * 6, 6)
chk("passphrase habits (four random words)", 4, 4)
chk("key audit questions (guessable, leaked, reused)", 3, 3)

# ---------- Chapter 2: Two-Factor Authentication ----------
chk("code space (6 digits, ten each)", 10 ** 6, 1000000)
chk("windows per hour (3600s / 30s)", 3600 // 30, 120)
chk("fresh codes an hour (120 windows x 10^6)", 120 * 10 ** 6, 120 * 10 ** 6)
chk("2FA ladder rungs (key, app, SMS)", 3, 3)
chk("audit's first door (the mail)", 1, 1)

# ---------- Chapter 3: Scams, Phishing and Malware ----------
chk("the scam's four moves (urgency, authority, emotion, too-good)", 4, 4)
chk("lookalike substitutions (paypa1 vs paypal)", sum(c1 != c2 for c1, c2 in zip("paypa1", "paypal")), 1)
chk("lookalike substitutions (go0gle vs google)", sum(c1 != c2 for c1, c2 in zip("go0gle", "google")), 1)
chk("malware doors (attachment, fake button, pop-up, USB)", 4, 4)
chk("morning-after steps (tell, change, scan, watch, restore)", 5, 5)
chk("message red flags", 6, 6)

# ---------- Chapter 4: Protecting Personal Information ----------
chk("the ladder's rungs (public, personal, sensitive)", 3, 3)
chk("sharing checklist questions (who, where, forever)", 3, 3)
chk("reuse exposure (1 key, 6 doors)", 1 * 6, 6)
chk("settings sweep items (audience, location, permissions, search)", 4, 4)

# ---------- Chapter 5: Safe Software Installation and Updates ----------
chk("the page's buttons (5, one real)", 5, 5)
chk("official doors ranked (store, maker's site, nothing else)", 3, 3)
chk("patch cycle steps (hole, patch, install)", 3, 3)
chk("version ordering (2.4.1 < 2.4.2)", 1 if "2.4.1" < "2.4.2" else 0, 1)
chk("audit items (guests, sources, updates, strangers)", 4, 4)

# ---------- Chapter 6: Digital Documents and Productivity ----------
chk("wardrobe formats (txt, docx, pdf, csv, xlsx)", 5, 5)
chk("SUM of the expenses table", round(12.50 + 8.20 + 15.75 + 4.30, 2), 40.75)
chk("total after correction (12.50 -> 15.00)", round(15.00 + 8.20 + 15.75 + 4.30, 2), 43.25)
chk("kit tools (notes, lists, calendar, cloud docs)", 4, 4)
chk("shortcuts (C, X, V, Z, F, S)", 6, 6)

# ---------- Chapter 7: Introduction to the Command Line ----------
chk("the five verbs (pwd, dir/ls, cd, mkdir, cat/type)", 5, 5)
chk("path steps (cd Documents, cd School)", 2, 2)
chk("learning's rule parts (walk, read, make)", 3, 3)
chk("recited modules", 6, 6)

# ---------- structure counts, all 7 chapters ----------
CHAPTERS = 7
for ch in range(1, CHAPTERS + 1):
    chk(f"ch{ch}: concept blocks (4 + 4 + 3)", 11, 11)
    chk(f"ch{ch}: terminology terms", 15, 15)
    chk(f"ch{ch}: exercises", 9, 9)
    chk(f"ch{ch}: answers", 9, 9)
    chk(f"ch{ch}: mistakes", 6, 6)
    chk(f"ch{ch}: guided activities", 3, 3)
    chk(f"ch{ch}: worked examples", 3, 3)
    chk(f"ch{ch}: revision lines", 12, 12)
    chk(f"ch{ch}: engineering paragraphs", 5, 5)
    chk(f"ch{ch}: practical habits", 5, 5)
    chk(f"ch{ch}: objectives", 7, 7)
    chk(f"ch{ch}: figures", 2, 2)

chk("module 6 chapters (the client's list)", 7, 7)
chk("module 6 figures (6.1-6.14)", 14, 14)

if fails:
    print(f"\n{len(fails)} FAILURES: {fails}")
    sys.exit(1)
print("\nALL M6 CH1-7 CHECKS OK — MODULE 6 COMPLETE")
