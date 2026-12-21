#!/usr/bin/env python3
"""Wire the navigation:

A. curriculum/ chapter READMEs (School A A1/A2, School B B1-M01-C01):
   - lesson titles in the Lessons table become links to the generated .md files
   - platform ids filled in where stale (B1-C01: fdc-1..3)
   - .md editions added to the "Editions in this folder" list
   - B1-C01 status refreshed (lessons are live in the SPA; editions delivered separately)

B. foundation-track/ module READMEs: chapter titles in the Chapters table become
   links to the generated chapter .md files; the editions note mentions .md.
"""
import json, os, re

CLONE = "/tmp/fde-push"
SEED = os.path.join(CLONE, "download/fde-academy-backend/seed/content.json")
CURR = os.path.join(CLONE, "curriculum")
FT = os.path.join(CLONE, "foundation-track")

def slugify(t):
    s = re.sub(r"[^A-Za-z0-9 _]", "_", t)
    s = "_".join(s.split())
    return re.sub(r"__+", "_", s).strip("_")

def md_name(course, cc, ll, title):
    stem = f"FDE_{course}_C{cc}_L{ll}_{slugify(title)}"
    if len(stem) + 3 > 80:
        stem = stem[:77].rstrip("_") + "_"
    return stem + ".md"

def wire_curriculum(seed):
    by_title = {}
    for l in seed["lessons"]:
        if l["courseCode"].startswith("fde_"):
            by_title.setdefault((l["courseCode"], l["title"]), l)
    changed = 0
    for root, dirs, files in os.walk(CURR):
        if "README.md" not in files:
            continue
        folder = root
        rel = folder[len(CURR):].strip("/")
        if rel.count("/") != 3:
            continue
        rpath = os.path.join(folder, "README.md")
        txt = open(rpath).read()
        orig = txt
        m = re.search(r"^# Chapter ([A-Z]+\d+-C\d+) — (.+)$", txt, re.M)
        if not m:
            continue
        code_ch = m.group(1)
        course = code_ch.split("-")[0]
        course_key = "fde_" + course.lower()
        new_rows = []
        for row in re.finditer(r"^\| ([A-Z]+\d+-C\d+-L\d+) \| (.+?) \| ([\d.]+ h) \| (\S+) \|$", txt, re.M):
            code_str, title, hours, pid = row.groups()
            les = by_title.get((course_key, title))
            md = None
            if les:
                cc = code_str.split("-C")[1].split("-")[0]
                ll = code_str.split("-L")[1]
                md = md_name(course, cc, ll, title)
                if not os.path.exists(os.path.join(folder, md)):
                    print("WARN md missing:", os.path.join(rel, md)); md = None
            new_rows.append((row.group(0), code_str, title, hours, pid, les, md))
        # rewrite rows
        for old_row, code_str, title, hours, pid, les, md in new_rows:
            if not md:
                continue
            pid_new = les["code"] if pid == "—" else pid
            new_row = f"| {code_str} | [{title}]({md}) | {hours} | {pid_new} |"
            if old_row != new_row:
                txt = txt.replace(old_row, new_row)
        # editions list: add md entries after the heading; drop entries for files
        # that no longer exist (e.g. superseded md names)
        ed = re.search(r"## Editions in this folder\n\n((?:- .*\n?)+)", txt)
        if ed:
            entries = [e for e in ed.group(1).strip().split("\n")]
            kept = []
            for e in entries:
                fn = re.match(r"- `([^`]+)`", e)
                if fn and not os.path.exists(os.path.join(folder, fn.group(1))):
                    continue  # stale reference
                kept.append(e)
            md_entries = []
            for old_row, code_str, title, hours, pid, les, md in new_rows:
                if md and f"`{md}`" not in kept:
                    md_entries.append(f"- `{md}`")
            if md_entries or len(kept) != len(entries):
                merged = md_entries + kept
                txt = txt.replace(ed.group(0), "## Editions in this folder\n\n" + "\n".join(merged) + "\n")
        # B1-C01 special: status + editions note
        if code_ch == "B1-C01":
            txt = txt.replace(
                "## Editions in this folder\n\n_None yet — this chapter has not been generated._",
                "## Editions in this folder\n\n- Lesson texts (`.md`) — the three lesson files linked in the table above.\n- Interactive lessons — live in the SPA (`scripts/fde_programme/fdc1-3_lesson.js`) and the backend seed.\n- DOCX/PDF learner editions — delivered separately (see `download/fde-chapters/B1-C01/README.md`); the instructor answer key stays outside the public repository.")
            txt = txt.replace(
                "**Pending** — not yet generated (master-curriculum order).",
                "**Complete** — lessons generated, SPA-integrated and CI-verified; lesson texts (`.md`) live in this folder; DOCX/PDF learner editions are delivered separately.")
        if txt != orig:
            open(rpath, "w").write(txt)
            changed += 1
    print(f"curriculum chapter READMEs updated: {changed}")

def wire_foundation():
    changed = 0
    for course_dir in sorted(os.listdir(FT)):
        cpath = os.path.join(FT, course_dir)
        if not os.path.isdir(cpath) or not course_dir.startswith("Course_"):
            continue
        course_no = int(course_dir.split("_")[1])
        for mod_dir in sorted(os.listdir(cpath)):
            mpath = os.path.join(cpath, mod_dir)
            rpath = os.path.join(mpath, "README.md")
            if not mod_dir.startswith("Module_") or not os.path.exists(rpath):
                continue
            mod_no = int(mod_dir.split("_")[1])
            txt = open(rpath).read()
            orig = txt
            # map chN -> md file (current-title md)
            md_by_ch = {}
            for f in os.listdir(mpath):
                mm = re.match(rf"^FDE_Academy_C{course_no}_M{mod_no}_Ch(\d+)_(.+)\.md$", f)
                if mm:
                    md_by_ch.setdefault(int(mm.group(1)), f)
            def link_row(m):
                ch, title, status = m.group(1), m.group(2), m.group(3)
                n = int(ch[2:])
                md = md_by_ch.get(n)
                if md:
                    return f"| {ch} | [{title}]({md}) | {status} |"
                return m.group(0)
            txt = re.sub(r"^\| (ch\d+) \| (.+?) \| (published|in production|not started|planned) \|$", link_row, txt, flags=re.M)
            # editions note
            txt = txt.replace(
                "Chapter editions land in this folder as `FDE_Academy_C{c}_M{m}_Ch<N>_<Title>.docx` / `.pdf`.".format(c=course_no, m=mod_no),
                f"Chapter editions land in this folder as `FDE_Academy_C{course_no}_M{mod_no}_Ch<N>_<Title>.md` (lesson text), `.docx` and `.pdf`.")
            if txt != orig:
                open(rpath, "w").write(txt)
                changed += 1
    print(f"foundation-track module READMEs updated: {changed}")

def main():
    seed = json.load(open(SEED))
    wire_curriculum(seed)
    wire_foundation()

if __name__ == "__main__":
    main()
