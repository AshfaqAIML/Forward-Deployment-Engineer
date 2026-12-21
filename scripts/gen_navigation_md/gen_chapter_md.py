#!/usr/bin/env python3
"""Generate chapter .md files for the foundation-track courses (C1-C5) from
scripts/curriculum_data JS sources, one markdown file per chapter, placed next
to the chapter's DOCX/PDF editions in the module folder.

A Node helper dumps each chapter's merged data as JSON; this script renders it.
"""
import json, os, re, subprocess, sys, glob

CLONE = "/tmp/fde-push"
DATA = os.path.join(CLONE, "scripts/curriculum_data")
FT = os.path.join(CLONE, "foundation-track")
ASSETS = os.path.join(CLONE, "scripts/assets")

# course dir name -> (content prefix, {module_no: filename pattern})
COURSES = {
    "Course_01_Computer_Literacy_and_Digital_Fundamentals": ("lit1", {1: "lit1_ch{n}"} ),
    "Course_02_Foundation_Mathematics": ("fm", {1: "fm_m1_ch{n}", 2: "fm_m2_ch{n}"}),
    "Course_03_Algebra_From_Expressions_to_Quadratics": ("al", {1: "al_m1_ch{n}"}),
    "Course_04_Logic_Sets_and_Proof": ("lg", {1: "lg_m1_ch{n}", 2: "lg_m2_ch{n}"}),
    "Course_05_Mathematical_Problem_Solving": ("ps", {m: f"ps_m{m}_ch{{n}}" for m in range(1, 7)}),
}
# default pattern for lit1 modules 2-6
COURSES["Course_01_Computer_Literacy_and_Digital_Fundamentals"][1].update(
    {m: f"lit1_m{m}_ch{{n}}" for m in range(2, 7)})

NODE_DUMP = r'''
const parts = process.argv.slice(1).map(f => require(f));
const m = {};
for (const p of parts) for (const [k, v] of Object.entries(p)) {
  if (k === "lessons") m.lessons = (m.lessons || []).concat(v);
  else m[k] = v;
}
console.log(JSON.stringify(m));
'''

def slug(t):
    s = re.sub(r"[^A-Za-z0-9 _]", "_", t)
    s = "_".join(s.split())
    return re.sub(r"__+", "_", s).strip("_")

def load_chapter(stems):
    """stems: list of file paths (parts a..e). Returns merged dict."""
    abs_stems = [os.path.abspath(s) for s in stems]
    out = subprocess.run(["node", "-e", NODE_DUMP, *abs_stems], capture_output=True, text=True, cwd=CLONE)
    if out.returncode != 0:
        raise RuntimeError(out.stderr[:400])
    return json.loads(out.stdout)

def esc_cell(x):
    return str(x).replace("|", "\\|").replace("\n", " ")

def clean_title(t):
    return re.sub(r"^Chapter \d+ — ", "", t).strip()

def render(md, rel_assets="../../../scripts/assets"):
    L = []
    meta = md["meta"]
    h1 = meta.get("coverTitle") or clean_title(meta.get("chapter", ""))
    L.append(f"# {h1}")
    L.append("")
    L.append(f"> **{meta.get('course','')}**")
    L.append(f"> **{meta.get('module','')}**")
    cm = meta.get("coverMeta") or []
    for line in cm:
        L.append(f"> {line}")
    L.append("")

    # objectives
    if md.get("objectivesIntro"):
        L.append("## Learning objectives"); L.append("")
        L.append(md["objectivesIntro"]); L.append("")
    elif md.get("introduction") and not md.get("objectives"):
        pass
    if md.get("objectives"):
        if not md.get("objectivesIntro"):
            L.append("## Learning objectives"); L.append("")
        for o in md["objectives"]:
            L.append(f"- {o}")
        L.append("")

    # introduction
    intro_paras = []
    mi = meta.get("intro") or {}
    if isinstance(mi, dict):
        if mi.get("open"): intro_paras.append(mi["open"])
        if mi.get("para"): intro_paras.append(mi["para"])
    elif isinstance(mi, str):
        intro_paras.append(mi)
    ip = md.get("introduction")
    if ip:
        if isinstance(ip, dict):
            intro_paras += [ip[k] for k in sorted(ip.keys(), key=lambda x: int(x))]
        elif isinstance(ip, list):
            intro_paras += ip
    if intro_paras:
        L.append("## Introduction"); L.append("")
        for p in intro_paras: L.append(p); L.append("")

    # familiar
    fam = md.get("familiar") or {}
    if fam.get("paras"):
        L.append("## Starting from something familiar"); L.append("")
        for p in fam["paras"]: L.append(p); L.append("")
        if fam.get("transition"):
            L.append(f"*{fam['transition']}*"); L.append("")

    # lessons
    figs = []
    for les in md.get("lessons", []):
        ltitle = les.get("title", "")
        lno = les.get("no", "?")
        if not re.match(rf"^Lesson {lno} — ", ltitle):
            ltitle = f"Lesson {lno} — {ltitle}"
        L.append(f"## {ltitle}")
        L.append("")
        for p in les.get("paras", []) or []:
            L.append(p); L.append("")
        cons = les.get("concepts") or []
        if cons:
            L.append("**Terms of this lesson**"); L.append("")
            for c in cons:
                L.append(f"**{c['term']}** — {c.get('what','')}")
                L.append("")
                for key, lab in (("why", "Why it matters"), ("where", "Where you meet it"),
                                 ("how", "How it works"), ("connects", "Connects to")):
                    if c.get(key):
                        L.append(f"- *{lab}*: {c[key]}")
                L.append("")
        fig = les.get("figure")
        if fig and fig.get("file"):
            figs.append(fig["file"])
            L.append(f"![{fig.get('caption','figure')}]({rel_assets}/{fig['file']})")
            L.append("")
            if fig.get("caption"):
                L.append(f"*{fig['caption']}*"); L.append("")
            if fig.get("reading"):
                L.append(f"> **How to read this figure** — {fig['reading']}"); L.append("")
        ex = les.get("exercise")
        if ex:
            L.append(f"### {ex.get('title','Exercise')}")
            L.append("")
            if ex.get("task"): L.append(ex["task"]); L.append("")
            if ex.get("hint"): L.append(f"> **Hint** — {ex['hint']}"); L.append("")
            if ex.get("solution"): L.append(f"> **Worked solution** — {ex['solution']}"); L.append("")

    def sec(key, title, alias=None):
        v = md.get(key) or md.get(alias) if alias else md.get(key)
        return v

    # terminology
    term = md.get("terminology")
    if term:
        L.append("## Terminology"); L.append("")
        ti = meta.get("termsIntro")
        if ti: L.append(ti); L.append("")
        L.append("| Term | Meaning |")
        L.append("| --- | --- |")
        for t in term:
            if isinstance(t, (list, tuple)) and len(t) >= 2:
                L.append(f"| {esc_cell(t[0])} | {esc_cell(t[1])} |")
            elif isinstance(t, dict):
                L.append(f"| {esc_cell(t.get('term',''))} | {esc_cell(t.get('meaning') or t.get('what',''))} |")
        L.append("")

    # worked examples
    we = md.get("workedExamples")
    if we:
        L.append("## Worked examples"); L.append("")
        wi = meta.get("workedIntro")
        if wi: L.append(wi); L.append("")
        for w in we:
            L.append(f"### {w.get('title','')}")
            L.append("")
            if w.get("setup"): L.append(w["setup"]); L.append("")
            for i, s in enumerate(w.get("steps", []), 1):
                L.append(f"{i}. {s}")
            L.append("")

    # visual learning
    vis = md.get("visual") or md.get("visualLearning")
    if vis:
        L.append("## Visual learning"); L.append("")
        if vis.get("intro"): L.append(vis["intro"]); L.append("")
        for f in vis.get("figures", []):
            L.append(f"- **{f.get('number','')}** ({f.get('ref','')}): {f.get('note','')}")
        L.append("")

    # practical application
    pr = md.get("practical") or md.get("practicalApplication")
    if pr:
        L.append("## Practical application"); L.append("")
        for p in pr: L.append(f"- {p}")
        L.append("")

    # common mistakes
    mi2 = md.get("mistakes") or md.get("commonMistakes")
    if mi2:
        L.append("## Common mistakes"); L.append("")
        L.append("| Mistake | Why it happens | The fix |")
        L.append("| --- | --- | --- |")
        for m_ in mi2:
            L.append(f"| {esc_cell(m_.get('mistake',''))} | {esc_cell(m_.get('why',''))} | {esc_cell(m_.get('fix',''))} |")
        L.append("")

    # guided practice
    gu = md.get("guided") or md.get("guidedPractice")
    if gu:
        L.append("## Guided practice"); L.append("")
        for g in gu:
            L.append(f"### {g.get('title','')}")
            L.append("")
            if g.get("text"): L.append(g["text"]); L.append("")

    # exercises
    exs = md.get("exercises")
    if exs:
        L.append("## Exercises"); L.append("")
        if exs.get("intro"): L.append(exs["intro"]); L.append("")
        for lab, key in (("B", "beginner"), ("I", "intermediate"), ("C", "challenging")):
            for i, q in enumerate(exs.get(key, []) or [], 1):
                L.append(f"**{lab}{i}.** {q.get('q','')}")
                L.append("")
                if q.get("hint"):
                    L.append(f"> **Hint** — {q['hint']}"); L.append("")

    # revision
    rv = md.get("revision")
    if rv:
        L.append("## Revision"); L.append("")
        for r in rv: L.append(f"- {r}")
        L.append("")

    # engineering connection
    en = md.get("engineering") or md.get("engineeringConnection")
    if en:
        L.append("## Engineering connection"); L.append("")
        for e in en: L.append(e); L.append("")

    # answers
    ans = md.get("answers")
    if ans:
        L.append("## Answer key"); L.append("")
        L.append("*Attempt every exercise before reading the answers — the attempt is the learning.*")
        L.append("")
        for a in ans:
            body = " ".join(a.get("answer", [])) if isinstance(a.get("answer"), list) else str(a.get("answer", ""))
            L.append(f"**{a.get('ref','')}.** {body}")
            L.append("")

    return "\n".join(L).rstrip() + "\n", figs

def main():
    stats = {"chapters": 0, "missing_fig": [], "no_docx": []}
    for course_dir, (prefix, modmap) in COURSES.items():
        cpath = os.path.join(FT, course_dir)
        if not os.path.isdir(cpath):
            print("missing course dir", course_dir); continue
        course_no = int(course_dir.split("_")[1])
        for mod_dir in sorted(os.listdir(cpath)):
            if not mod_dir.startswith("Module_"): continue
            mod_no = int(mod_dir.split("_")[1])
            pattern = modmap.get(mod_no)
            if not pattern: continue
            mpath = os.path.join(cpath, mod_dir)
            # find chapter stems in this module
            stems = {}
            for f in sorted(os.listdir(DATA)):
                m = re.match(rf"^{pattern.format(n='(\\d+)')}_content_([a-e])\.js$", f)
                if m:
                    stems.setdefault(int(m.group(1)), []).append(os.path.join(DATA, f))
            for ch_no, parts in sorted(stems.items()):
                merged = load_chapter(parts)
                chapter_title = clean_title(merged["meta"].get("chapter", ""))
                # md name always follows the current content title (= module README title)
                base = f"FDE_Academy_C{course_no}_M{mod_no}_Ch{ch_no}_{slug(chapter_title)}"
                has_docx = any(re.match(rf"^{re.escape(base)}\.docx$", f) for f in os.listdir(mpath))
                if not has_docx:
                    old = [f for f in os.listdir(mpath)
                           if re.match(rf"^FDE_Academy_C{course_no}_(M{mod_no}_)?Ch{ch_no}_.*\.docx$", f)]
                    stats["no_docx"].append((base, old[0] if old else None))
                out, figs = render(merged)
                for fg in figs:
                    if not os.path.exists(os.path.join(ASSETS, fg)):
                        stats["missing_fig"].append((base, fg))
                with open(os.path.join(mpath, base + ".md"), "w") as fh:
                    fh.write(out)
                stats["chapters"] += 1
    print(f"chapters rendered: {stats['chapters']}")
    print(f"chapters whose docx edition carries an older title: {len(stats['no_docx'])}")
    for b, old in stats["no_docx"]: print("   ", b, "| docx:", old)
    print(f"missing figures: {len(stats['missing_fig'])}")
    for b, f in stats["missing_fig"][:20]: print("   ", b, "->", f)

if __name__ == "__main__":
    main()
