#!/usr/bin/env python3
"""Diff local workspace vs extracted GitHub repo to plan the commit."""
import hashlib, os, sys

REPO = "/tmp/repo/r"      # extracted repo (main branch)
LOCAL = "/home/z/my-project"  # sandbox workspace

# repo-relative dirs we track
TRACK_REPO = ["download", "scripts", "audit", "README.md", ".gitignore"]
# local-relative counterparts (audit-evidence lives under download/ locally)
ALIAS = {  # repo path prefix -> local path prefix
    "audit": "download/audit-evidence",
}

def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        h.update(f.read())
    return h.hexdigest()

def walk(root, rel_prefix=""):
    out = {}
    base = os.path.join(root, rel_prefix) if rel_prefix else root
    for dirpath, dirnames, filenames in os.walk(base):
        dirnames[:] = [d for d in dirnames if d not in (".git", "node_modules", "__pycache__")]
        for fn in filenames:
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, root)
            out[rel] = sha(full)
    return out

repo_files = {}
for t in TRACK_REPO:
    p = os.path.join(REPO, t)
    if os.path.isdir(p):
        repo_files.update(walk(REPO, t))
    elif os.path.isfile(p):
        repo_files[t] = sha(p)

# local: download/*, scripts/*
local_files = {}
for t in ["download", "scripts"]:
    p = os.path.join(LOCAL, t)
    if os.path.isdir(p):
        local_files.update(walk(LOCAL, t))

# map repo path -> local path
def repo_to_local(rp):
    for k, v in ALIAS.items():
        if rp == k or rp.startswith(k + "/"):
            return v + rp[len(k):]
    return rp

mapped = {repo_to_local(rp): (rp, h) for rp, h in repo_files.items()}

local_set = set(local_files)
repo_set = set(mapped)

local_only = sorted(local_set - repo_set)
repo_only = sorted(repo_set - local_set)
both_differ = sorted(p for p in (local_set & repo_set) if local_files[p] != mapped[p][1])
same = [p for p in (local_set & repo_set) if local_files[p] == mapped[p][1]]

def fsize(rel):
    try:
        return os.path.getsize(os.path.join(LOCAL, rel))
    except OSError:
        try:
            return os.path.getsize(os.path.join(REPO, mapped[rel][0]))
        except Exception:
            return -1

print(f"== SUMMARY: repo={len(repo_set)} files, local={len(local_set)} files, identical={len(same)}")
print(f"\n== LOCAL ONLY (missing on GitHub): {len(local_only)}")
for p in local_only:
    print(f"  {fsize(p):>9}  {p}")
print(f"\n== REPO ONLY (not in sandbox): {len(repo_only)}")
for p in repo_only:
    print(f"  {fsize(p):>9}  {p}")
print(f"\n== BOTH, CONTENT DIFFERS: {len(both_differ)}")
for p in both_differ:
    print(f"  {fsize(p):>9}  {p}   (repo: {mapped[p][0]})")
