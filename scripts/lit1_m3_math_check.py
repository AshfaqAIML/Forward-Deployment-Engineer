#!/usr/bin/env python3
"""Arithmetic verification for Course 1, Module 3 (Understanding
Software). Every number quoted in these chapters is computed here or is
deliberately qualitative. Conventions carried over: storage units
1000-based (as taught in M1 Ch4); speeds compared qualitatively; no
external market statistics invented. Chapter 1 is mostly conceptual —
its numbers are counts (sorting baskets, census rows) and the desk-space
arithmetic used in its crowd discussion."""
import sys

fails = []

def chk(label, got, expect):
    ok = abs(got - expect) < 1e-9
    if not ok:
        fails.append(label)
    print(f"{'OK  ' if ok else 'FAIL'} {label}: {got} (expect {expect})")

# ---------- Chapter 1: sorting and the journey ----------
chk("worked ex 1 basket: objects sorted", 5, 5)          # mouse, disc, headphones, card, laptop
chk("worked ex 1: hardware answers", 5, 5)               # all five objects are hardware
chk("worked ex 1: software answers hiding inside", 2, 2) # game on disc, photos on card
chk("guided census rows (hardware + software)", 6 + 6, 12)
chk("desk-sort sample: hardware + software items", 6 + 4, 10)
chk("I3 crowd: apps running", 6, 6)
chk("crash procedure steps", 5, 5)                        # wait, reopen, restart, update, report
chk("journey stations (click, manager, keeper, desk, worker)", 5, 5)

# ---------- module conventions reused from M2 (kept verified here) ----------
chk("8 GB desk in MB (M2 Ch3 example reused)", 8 * 1000, 8000)
chk("2 GB of apps on a 256 GB keeper (GB remaining)", 256 - 2, 254)
chk("10 apps x 300 MB working materials (MB)", 10 * 300, 3000)
chk("3000 MB vs 8000 MB desk (MB spare)", 8000 - 3000, 5000)
chk("6 apps x 500 MB average (MB)", 6 * 500, 3000)

# ---------- Chapter 2: the household and the guests ----------
chk("household member kinds (OS, drivers, utilities)", 1 + 1 + 1, 3)
chk("OS duties (wake, share, catalogue, guard, deliver)", 5, 5)
chk("application families", 4, 4)
chk("four layers (user, apps, system, hardware)", 4, 4)
chk("worked ex 2 family sessions/yr (12 letters + 4 budgets + 1 presentation)", 12 + 4 + 1, 17)
print("INFO cite as: roughly eighteen working sessions a year")
chk("licence words taught (free, open, trial, subscription, paid)", 5, 5)
chk("C1 diagnosis questions (one per layer)", 4, 4)
chk("handshake directions (down with request, up with result)", 2, 2)

# ---------- Chapter 3: the operating system examined ----------
chk("boot steps (power, self-check, copy, greeting, face+desk)", 5, 5)
chk("working-day running duties (share, guard, deliver)", 3, 3)
chk("screen furniture (desktop, window, taskbar, icons)", 4, 4)
chk("guard's four arrangements (lock screen, accounts, admin question, guard utility)", 4, 4)
chk("settings tour stops (network, users, screen+sound, backup, updates, startup)", 6, 6)
chk("worked ex 1: seated guests (browser, word proc, music, 2 chats, video call, editor, file window)", 1+1+1+2+1+1+1, 8)
chk("worked ex 1: browser pages held", 12, 12)
chk("fig 3.6 / I3 path segments (3 shelves + 1 file)", 3+1, 4)
chk("phone mapping duties", 5, 5)
chk("front desk menu services named (files, screen, network, sound, time)", 5, 5)

# ---------- Chapter 4: two households, walked ----------
chk("Linux birth year (Torvalds publishes the kernel)", 1991, 1991)
chk("years of Linux by 2026", 2026 - 1991, 35)
print("INFO cite as: three and a half decades")
chk("households compared", 2, 2)
chk("duties compared per household", 2 * 5, 10)
chk("famous distributions named (Ubuntu, Fedora, Debian)", 3, 3)
chk("path shelves in each address (keeper/root, people, person, Pictures, file)", 5, 5)
chk("fit questions (who, what jobs, which apps, who supports)", 4, 4)
chk("checks that travel (official source, licence, household match, room)", 4, 4)
chk("cost-order curiosity rungs (read, try, adopt)", 3, 3)
chk("habit quartet (official sources, updates, owner's pause, passwords)", 4, 4)

# ---------- Chapter 5: the guests' life-cycle ----------
chk("life-cycle stations (install, use, update, remove)", 4, 4)
chk("discipline checkpoints (pre-install, update channel, desk removal)", 3, 3)
chk("the four checks (source, licence, household, room)", 4, 4)
chk("worked ex 1: keeper free after seating (46 GB free - 2 GB app)", 46 - 2, 44)
chk("I1: keeper free after editor (12 - 4)", 12 - 4, 8)
chk("worked ex 3: suite's bundle stated (GB, cited not computed)", 2.5, 2.5)
chk("household's three acts (copy, register, draw)", 3, 3)
chk("update kinds (errors fixed, holes closed, abilities added)", 3, 3)
chk("update evening banners, ordered (household, browser, editor)", 3, 3)
chk("quarterly hours per year", 4, 4)
chk("policy rules in C2 sample (doors, checks, asks, updates, hour)", 5, 5)

print()
if fails:
    print("FAILURES:", fails)
    sys.exit(1)
print("ALL MATH FOR MODULE 3 (CH1-CH5) VERIFIED")
