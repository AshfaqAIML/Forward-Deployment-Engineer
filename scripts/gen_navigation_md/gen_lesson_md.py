#!/usr/bin/env python3
"""Generate lesson .md files for the curriculum tree (School A A1/A2, School B B1)
from the SPA app lesson payloads (extract_spa_lessons.js), matching the format of
the A1-C01 lesson markdown files.
"""
import json, os, re, subprocess, sys

CLONE = "/tmp/fde-push"
SPA_JSON = "/tmp/spa_lessons.json"
CURR = os.path.join(CLONE, "curriculum")
EXTRACTOR = "/home/z/my-project/scripts/gen_navigation_md/extract_spa_lessons.js"

def slugify(t):
    s = re.sub(r"[^A-Za-z0-9 _]", "_", t)
    s = "_".join(s.split())
    return re.sub(r"__+", "_", s).strip("_")

def md_name(course, cc, ll, title):
    stem = f"FDE_{course}_C{cc}_L{ll}_{slugify(title)}"
    if len(stem) + 3 > 80:
        stem = stem[:77].rstrip("_") + "_"
    return stem + ".md"

def callout_label(style, x):
    if style == "info":
        return "Note"
    if " — " in x[:60]:
        head = x.split(" — ")[0]
        if len(head) <= 50 and "." not in head:
            return head
    return "Common mistakes"

def render_table(b):
    out = []
    if b.get("caption"):
        out.append(f"*{b['caption']}*")
        out.append("")
    headers = b["headers"]
    out.append("| " + " | ".join(headers) + " |")
    out.append("| " + " | ".join(["---"] * len(headers)) + " |")
    for r in b["rows"]:
        out.append("| " + " | ".join(str(c) for c in r) + " |")
    return out

def render_lesson_md(les, course, code_str, chapter_title):
    lines = []
    lines.append(f"# {les['title']}")
    lines.append("")
    lines.append(f"> **{code_str} · {course} — Chapter: {chapter_title}**")
    lines.append(f"> **Guided time: {les['minutes']} minutes**")
    lines.append(f"> **Module: {les['module']}**")
    lines.append("")
    lines.append("## Learning objectives")
    lines.append("")
    for o in les["objectives"]:
        lines.append(f"- {o}")
    lines.append("")
    for b in les["blocks"]:
        t = b["t"]
        if t == "p":
            lines.append(b["x"]); lines.append("")
        elif t == "callout":
            icon = "ℹ" if b.get("style") == "info" else "⚠"
            lines.append(f"> **{icon} {callout_label(b.get('style','info'), b['x'])}** — {b['x']}")
            lines.append("")
        elif t == "table":
            lines.extend(render_table(b)); lines.append("")
        elif t == "exercise":
            lines.append("---"); lines.append("")
            lines.append("### Exercise"); lines.append("")
            lines.append(b["prompt"]); lines.append("")
            if b.get("hint"):
                lines.append(f"> **Hint** — {b['hint']}"); lines.append("")
            if b.get("solution"):
                lines.append(f"> **Worked solution** — {b['solution']}"); lines.append("")
        elif t == "steps":
            for i, s in enumerate(b.get("items", []), 1):
                lines.append(f"{i}. {s}")
            lines.append("")
        elif t == "ul":
            for s in b.get("items", []):
                lines.append(f"- {s}")
            lines.append("")
        elif t == "code":
            lines.append("```" + b.get("lang", ""))
            lines.append(b["x"])
            lines.append("```")
            lines.append("")
        else:
            txt = b.get("x") or b.get("q") or json.dumps(b)
            lines.append(str(txt)); lines.append("")
    quiz = les.get("quiz") or []
    if quiz:
        lines.append("---"); lines.append("")
        lines.append("## Knowledge check"); lines.append("")
        for i, q in enumerate(quiz, 1):
            lines.append(f"**Q{i}. {q['q']}**"); lines.append("")
            for j, opt in enumerate(q["options"]):
                mark = "✓ " if j == q["answer"] else "   "
                lines.append(f"{mark}{'ABCD'[j]}. {opt}")
            lines.append("")
            lines.append(f"*Answer: {'ABCD'[q['answer']]}. {q['why']}*")
            lines.append("")
    return "\n".join(lines).rstrip() + "\n"

def main():
    # refresh extraction
    out = subprocess.run(["node", EXTRACTOR], capture_output=True, text=True)
    if out.returncode != 0:
        print(out.stderr[:400]); sys.exit(1)
    lessons = json.loads(out.stdout)
    by_id = {l["id"]: l for l in lessons}
    by_course_title = {}
    for l in lessons:
        by_course_title.setdefault((l["course"], l["title"]), l)

    chapter_readmes = []
    for root, dirs, files in os.walk(CURR):
        if "README.md" in files and root != CURR:
            if root[len(CURR):].strip("/").count("/") == 3:
                chapter_readmes.append(os.path.join(root, "README.md"))

    generated = 0
    for rpath in sorted(chapter_readmes):
        txt = open(rpath).read()
        m = re.search(r"^# Chapter ([A-Z]+\d+-C\d+) — (.+)$", txt, re.M)
        if not m:
            continue
        code_ch, chapter_title = m.group(1), m.group(2)
        course = code_ch.split("-")[0]
        course_key = "fde_" + course.lower()
        folder = os.path.dirname(rpath)
        rows = re.findall(r"^\| ([A-Z]+\d+-C\d+-L\d+) \| (.+?) \| ([\d.]+ h) \| (\S+) \|$", txt, re.M)
        for code_str, title, hours, pid in rows:
            les = by_id.get(pid) if pid != "—" else None
            if les is None:
                les = by_course_title.get((course_key, title))
            if les is None:
                continue
            cc = code_str.split("-C")[1].split("-")[0]
            ll = code_str.split("-L")[1]
            name = md_name(course, cc, ll, title)
            body = render_lesson_md(les, course, code_str, les["chapter"])
            with open(os.path.join(folder, name), "w") as f:
                f.write(body)
            generated += 1
    print(f"generated {generated} lesson md files")

if __name__ == "__main__":
    main()
