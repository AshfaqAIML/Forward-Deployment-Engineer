#!/usr/bin/env python3
"""Full navigation verification:

1. Every markdown link in every README (root, curriculum tree, foundation-track)
   resolves to an existing file.
2. The chain root -> curriculum -> school -> course -> module -> chapter -> lesson md
   is walkable for School A/B produced chapters; and root -> foundation-track ->
   course -> module -> chapter md for Courses 1-5.
3. Figures referenced in generated .md files exist.
4. Counts of md leaves.
"""
import os, re, sys

CLONE = "/tmp/fde-push"
problems = []

def check_links_in(md_path):
    folder = os.path.dirname(md_path)
    txt = open(md_path, encoding="utf-8").read()
    # markdown links [x](target) — ignore http(s) and anchors
    for m in re.finditer(r"\]\(([^)#]+?)(#[^)]*)?\)", txt):
        t = m.group(1).strip()
        if t.startswith(("http://", "https://", "mailto:")):
            continue
        p = os.path.normpath(os.path.join(folder, t))
        if not os.path.exists(p):
            problems.append(f"broken link in {os.path.relpath(md_path, CLONE)}: {t}")
    # images ![x](target)
    for m in re.finditer(r"!\[[^\]]*\]\(([^)]+)\)", txt):
        t = m.group(1).split()[0]
        if t.startswith(("http://", "https://", "mailto:")):
            continue
        p = os.path.normpath(os.path.join(folder, t))
        if not os.path.exists(p):
            problems.append(f"broken image in {os.path.relpath(md_path, CLONE)}: {t}")

def main():
    # 1+3: all READMEs and all generated md
    md_files = []
    for sub in ("curriculum", "foundation-track"):
        for root, dirs, files in os.walk(os.path.join(CLONE, sub)):
            for f in files:
                if f.endswith((".md", ".MD")):
                    md_files.append(os.path.join(root, f))
    md_files.append(os.path.join(CLONE, "README.md"))
    for p in md_files:
        check_links_in(p)
    print(f"checked {len(md_files)} markdown files (READMEs + lesson/chapter md)")

    # 2: chain checks
    # curriculum chain: every chapter README with a Lessons table must link >=1 md
    chap_total, chap_with_md = 0, 0
    for root, dirs, files in os.walk(os.path.join(CLONE, "curriculum")):
        if "README.md" in files and root.count(os.sep) - CLONE.count(os.sep) == 5:
            txt = open(os.path.join(root, "README.md"), encoding="utf-8").read()
            if "## Lessons" in txt:
                chap_total += 1
                rows = re.findall(r"^\| [A-Z]+\d+-C\d+-L\d+ \| (.+?) \|", txt, re.M)
                linked = [r for r in rows if r.startswith("[")]
                if linked and len(linked) == len(rows):
                    chap_with_md += 1
                elif linked:
                    problems.append(f"partial lesson links: {root}")
    print(f"curriculum chapters with lessons table: {chap_total}, fully linked: {chap_with_md}")

    # foundation chain: module READMEs must link chapter md for published chapters
    mod_total, ch_linked, ch_pub = 0, 0, 0
    for root, dirs, files in os.walk(os.path.join(CLONE, "foundation-track")):
        if "README.md" in files and re.match(r"^Module_\d+_", os.path.basename(root)):
            txt = open(os.path.join(root, "README.md"), encoding="utf-8").read()
            mod_total += 1
            for m in re.finditer(r"^\| (ch\d+) \| (.+?) \| (published|in production|not started|planned) \|$", txt, re.M):
                title, status = m.group(2), m.group(3)
                if status == "published":
                    ch_pub += 1
                    if not title.startswith("["):
                        problems.append(f"published chapter not linked: {os.path.join(root, m.group(1))}")
                    else:
                        ch_linked += 1
    print(f"foundation modules: {mod_total}; published chapters: {ch_pub}, linked: {ch_linked}")

    # 4: leaf counts
    lesson_md = sum(1 for root, d, fs in os.walk(os.path.join(CLONE, "curriculum"))
                    for f in fs if f.endswith(".md") and re.match(r"FDE_[AB]\d+_C\d+_L\d+_", f))
    chapter_md = sum(1 for root, d, fs in os.walk(os.path.join(CLONE, "foundation-track"))
                     for f in fs if f.endswith(".md") and re.match(r"FDE_Academy_C\d+_M\d+_Ch\d+_", f))
    print(f"lesson md files in curriculum tree: {lesson_md}")
    print(f"chapter md files in foundation-track: {chapter_md}")

    print()
    if problems:
        print(f"PROBLEMS ({len(problems)}):")
        for p in problems[:50]:
            print("  -", p)
        sys.exit(1)
    print("ALL CHECKS PASSED")

if __name__ == "__main__":
    main()
