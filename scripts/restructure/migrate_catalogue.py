#!/usr/bin/env python3
"""One-shot migration: restructure the SPA curriculum registry to the approved
seven-school, 51-course catalogue (plus the unnumbered Start Here course).

Operations (all anchor-based, each verified):
  data1.js : replace SCHOOLS/SUBJECTS/COURSES region with data1_new_region.js
  data6.js : lit1 -> real approved Course 1 structure (6 modules, 38 chapters,
             114 lessons from the delivered textbook); delete dlit1, spr1;
             merge py1+py2 -> py1 (B2); add pending lin1, calc1, oop1
  data7.js : merge int1 -> auth1 (C5), sqla1 -> dq1 (E4); delete int1, sqla1;
             patch bi1 prereqCodes; add pending react1, docker1, sysd1, da1
  data8.js : merge bus1 -> fde1 (G1), tw1 -> fde3 (G3); delete bus1, tw1, cap1;
             patch career1 prereqCodes; add pending mlp1, cvnlp1, ent1, deploy1, pm1
"""
import json, re, sys, pathlib

WEB = pathlib.Path("/home/z/my-project/scripts/web")
RESTRUCT = pathlib.Path("/home/z/my-project/scripts/restructure")
C1 = json.load(open("/tmp/c1_lessons.json"))

def read(p): return (WEB / p).read_text()
def write(p, s): (WEB / p).write_text(s)

BLOCK_RE = r'syllabus\(\{\n  id: "%s",.*?\n\}\);\n'

def find_block(src, cid):
    m = re.search(BLOCK_RE % re.escape(cid), src, re.S)
    if not m:
        sys.exit(f"FATAL: block {cid} not found")
    return m

def delete_block(src, cid):
    m = find_block(src, cid)
    return src[:m.start()] + src[m.end():]

def replace_block(src, cid, new_text):
    m = find_block(src, cid)
    return src[:m.start()] + new_text + src[m.end():]

ops = []

# ---------------- data1.js ----------------
src = read("data1.js")
start = src.index("/* The seven schools")
end = src.index("const LESSENS = [];" if False else "const LESSONS = [];")
region = (RESTRUCT / "data1_new_region.js").read_text()
write("data1.js", src[:start] + region + "\n" + src[end:])
ops.append("data1: SCHOOLS/SUBJECTS/COURSES region replaced")

# ---------------- data6.js ----------------
# 1. lit1 -> real approved Course 1 structure
module_titles = {m["no"]: m["title"] for m in []}  # placeholder, filled below
mods = {}
for c in C1:
    mods.setdefault(c["mod"], {"title": c["mtitle"], "chapters": []})["chapters"].append(c)

def clean_chapter_title(t):
    return re.sub(r"^Chapter \d+ — ", "", t)

lines = []
lines.append('syllabus({')
lines.append('  id: "lit1", status: "planned", hours: 57,')
lines.append('  note: "The complete textbook — 6 modules, 38 chapters, 114 lessons — is written and verified. Interactive lessons are being entered into the platform module by module.",')
lines.append('  audience: "Absolute beginners who use a computer for browsing and messages but do not feel in control of it.",')
lines.append('  outcomes: ["Understand what a computer is and how it works", "Name the hardware parts and what each one does", "Work confidently with software, files and folders", "Use the internet, email and cloud storage safely", "Protect accounts, data and personal information"],')
lines.append('  tools: ["Windows or macOS computer", "A browser", "The Course 1 textbook (FDE Academy)"],')
lines.append('  assessment: "A knowledge check per chapter in the platform edition; practical checklist tasks per module.",')
lines.append('  projects: ["P1.0 Personal learning setup (folder structure + backup habit)"], prereqCodes: [],')
lines.append('  modules: [')
for mno in sorted(mods):
    m = mods[mno]
    lines.append(f'    {{ title: "{m["title"]}", chapters: [')
    for ch in m["chapters"]:
        ls = ", ".join(f'L("{l}", 30)' for l in ch["lessons"])
        lines.append(f'      {{ title: "{clean_chapter_title(ch["title"])}", lessons: [{ls}] }},')
    lines.append('    ] },')
lines.append('  ],')
lines.append('});\n')
lit1_block = "\n".join(lines)

src = read("data6.js")
src = replace_block(src, "lit1", lit1_block)
src = delete_block(src, "dlit1")
src = delete_block(src, "spr1")
src = delete_block(src, "py2")

# 2. py1 -> merged B2 (py1 + py2 modules)
py1_merged = '''syllabus({
  id: "py1", status: "planned", hours: 85, audience: "Learners who finished Computational Thinking and are starting Python — one course from first program to advanced automation.",
  outcomes: ["Write and run Python from an empty file", "Use variables, decisions, loops and functions", "Read error messages and fix the usual bugs", "Process text and CSV files into summaries", "Structure a multi-file script a teammate could run"],
  tools: ["Python 3 installed on your machine", "A proper editor (VS Code)", "The terminal", "The csv, pathlib and json modules", "A virtual environment"],
  assessment: "Per-chapter exercises with worked solutions; three mini-programs reviewed against checklists; graded scripts (auto-checked outputs) plus a code-review exchange.",
  projects: ["P2.1 The Expense Tracker (Python edition)", "P2.2 The Sales Report Automator"], prereqCodes: ["ct1"],
  modules: [
    { title: "Python from zero", chapters: [
      { title: "21. First steps", lessons: [L("Install Python and run your first file", 25), L("Variables, numbers and strings", 30), L("Decisions and loops, in Python", 30)] },
      { title: "22. Functions", lessons: [L("Defining and calling functions", 30), L("Reading a traceback without panic", 25)] } ] },
    { title: "Real little programs", chapters: [
      { title: "23. Collections", lessons: [L("Lists: ordered workhorses", 30), L("Dictionaries: labelled data", 30), L("Choosing between them, with reasons", 25)] },
      { title: "24. Mini-projects", lessons: [L("Expense calculator", 35), L("A small text game", 35), L("A file-based report generator (preview)", 35)] } ] },
    { title: "Files and data", chapters: [
      { title: "25. Files", lessons: [L("Reading and writing text files", 30), L("CSV in, tidy tables out", 30), L("JSON: data that travels", 25)] },
      { title: "26. Comprehensions and errors", lessons: [L("Comprehensions: loops that build data", 30), L("Exceptions: failing usefully", 30)] } ] },
    { title: "Automation", chapters: [
      { title: "27. Modules and structure", lessons: [L("Splitting code into modules", 30), L("Virtual environments and packages", 25), L("argparse: scripts with knobs", 25)] },
      { title: "28. Automation patterns", lessons: [L("Walking folders safely", 30), L("Logging what a script did", 25), L("Scheduling on your own machine (cron/task manager)", 25)] } ] },
  ],
});
'''
src = replace_block(src, "py1", py1_merged)

# 3. pending blocks — School A (after stat1) and School B (end of file)
pending_a = '''syllabus({
  id: "lin1", status: "planned", pending: true, hours: 0,
  audience: "Learners completing the mathematics school who will work with data, machine learning or AI.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["algebra", "stat1"],
  modules: [],
});
syllabus({
  id: "calc1", status: "planned", pending: true, hours: 0, optional: true,
  audience: "Learners who want the mathematical depth behind optimisation and learning algorithms. Optional course.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["algebra"],
  modules: [],
});
'''
m = find_block(src, "stat1")
src = src[:m.end()] + pending_a + src[m.end():]

pending_b = '''syllabus({
  id: "oop1", status: "planned", pending: true, hours: 0,
  audience: "Learners who can write working Python and now need structure that scales beyond one file.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["py1"],
  modules: [],
});
'''
src = src.rstrip() + "\n\n" + pending_b
write("data6.js", src)
ops.append("data6: lit1 real structure, dlit1/spr1/py2 removed, py1 merged B2, pending lin1/calc1/oop1")

# ---------------- data7.js ----------------
src = read("data7.js")

auth1_merged = '''syllabus({
  id: "auth1", status: "planned", hours: 40, audience: "Anyone building a system with accounts — or connecting two systems that were never designed to meet — which is nearly every customer system.",
  outcomes: ["Hash passwords properly and explain why", "Protect routes with sessions or tokens", "Apply role-based permissions without guesswork", "Receive and verify a webhook safely", "Design retries and idempotency into a connector", "Diagnose where an integration broke"],
  tools: ["Flask/FastAPI", "bcrypt or argon2", "JWT libraries (for understanding)", "A webhook test service", "Request logs"],
  assessment: "Adding secure accounts to the Task Tracker API, reviewed against a security checklist; a connector with a written failure playbook.",
  projects: [], prereqCodes: ["api1", "swe1"],
  modules: [
    { title: "Accounts", chapters: [
      { title: "57. Passwords", lessons: [L("Why plain-text storage is the original sin", 25), L("Hashing with salt (bcrypt/argon2)", 30)] },
      { title: "58. Sessions", lessons: [L("Cookies and sessions", 25), L("Tokens: stateless sessions (JWT)", 30)] } ] },
    { title: "Permissions", chapters: [
      { title: "59. Authorization", lessons: [L("Authentication vs authorization", 20), L("Roles and the permission matrix", 30), L("Testing that the locks work", 25)] } ] },
    { title: "Talking systems", chapters: [
      { title: "60. Push vs pull", lessons: [L("Polling: simple, wasteful, sometimes right", 25), L("Webhooks: receiving push correctly", 30), L("Verifying the caller (signatures)", 30)] },
      { title: "61. Surviving bad days", lessons: [L("Retries with backoff", 25), L("Idempotency: doing it twice, once", 30)] } ] },
    { title: "When it breaks", chapters: [
      { title: "62. Diagnosis", lessons: [L("Correlation IDs and request logs", 25), L("The integration outage playbook", 30)] } ] },
  ],
});
'''
src = replace_block(src, "auth1", auth1_merged)
src = delete_block(src, "int1")

dq1_merged = '''syllabus({
  id: "dq1", status: "planned", hours: 45, audience: "Learners responsible for the numbers a whole team depends on — warehousing, quality and governance as one discipline.",
  outcomes: ["Model a small star schema for reporting", "Answer analytical questions in one query", "Define quality checks for a real pipeline", "Track lineage from source to dashboard", "Write the data contract a team can actually keep"],
  tools: ["PostgreSQL", "The cleaned sales dataset", "Great Expectations (or hand-rolled checks)", "A lineage diagram tool (even a whiteboard)"],
  assessment: "A data contract plus quality checks wired into the pipeline, with a lineage diagram; ten analytical questions answered over the star schema.",
  projects: [], prereqCodes: ["de1", "da1"],
  modules: [
    { title: "Analytical SQL", chapters: [
      { title: "86. Aggregation power", lessons: [L("GROUP BY beyond the basics", 30), L("Window functions: rows in context", 35), L("CTEs: readable analytical queries", 25)] },
      { title: "87. Modelling for analysis", lessons: [L("Star schemas: facts and dimensions", 30), L("Grain: the question that prevents double counting", 25)] } ] },
    { title: "Trustworthy reporting", chapters: [
      { title: "88. Change over time", lessons: [L("Slowly changing dimensions (the basic patterns)", 30), L("Cohorts and retention, gently", 25)] },
      { title: "89. Practice", lessons: [L("Ten questions, one dataset (workshop)", 40)] } ] },
    { title: "Trust as engineering", chapters: [
      { title: "94. Quality", lessons: [L("Dimensions of data quality", 25), L("Checks that run where data flows", 25)] },
      { title: "95. Lineage", lessons: [L("Where did this number come from?", 25), L("Ownership: who answers when it breaks?", 25)] } ] },
    { title: "Agreements", chapters: [
      { title: "96. Contracts", lessons: [L("The data contract, written down", 30), L("Versioning data like code", 25)] } ] },
  ],
});
'''
src = replace_block(src, "dq1", dq1_merged)
src = delete_block(src, "sqla1")

# bi1 prereq patch: dlit1 retired -> da1
src, n = re.subn(r'projects: \["PE-1 The Sales Insights Dashboard"\], prereqCodes: \["de1", "dlit1"\]',
                 'projects: ["PE-1 The Sales Insights Dashboard"], prereqCodes: ["da1", "de1"]', src)
if n != 1: sys.exit("FATAL: bi1 prereq patch failed")

# pending blocks: react1 (School C, after web1), docker1+sysd1 (School D, after obs1), da1 (School E, after de1)
pending_c = '''syllabus({
  id: "react1", status: "planned", pending: true, hours: 0,
  audience: "Learners who can build pages and want to build applications.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["web1", "prog1"],
  modules: [],
});
'''
m = find_block(src, "web1")
src = src[:m.end()] + pending_c + src[m.end():]

pending_d = '''syllabus({
  id: "docker1", status: "planned", pending: true, hours: 0,
  audience: "Learners who want their application to run identically on their machine, in CI and in production.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["cloud1"],
  modules: [],
});
syllabus({
  id: "sysd1", status: "planned", pending: true, hours: 0,
  audience: "Learners designing systems bigger than one machine.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["ops1", "swe1"],
  modules: [],
});
'''
m = find_block(src, "obs1")
src = src[:m.end()] + pending_d + src[m.end():]

pending_e = '''syllabus({
  id: "da1", status: "planned", pending: true, hours: 0,
  audience: "Learners meeting a dataset for the first time and expected to say something true about it.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["py1", "stat1"],
  modules: [],
});
'''
m = find_block(src, "de1")
src = src[:m.end()] + pending_e + src[m.end():]
write("data7.js", src)
ops.append("data7: auth1 merged C5, dq1 merged E4, int1/sqla1 removed, bi1 patched, pending react1/docker1/sysd1/da1")

# ---------------- data8.js ----------------
src = read("data8.js")

fde1_merged = '''syllabus({
  id: "fde1", status: "planned", hours: 32, audience: "Every learner — start practising with real or role-played customers early, and read the business around them.",
  outcomes: ["Run a discovery interview without leading the answers", "Write findings the customer confirms are true", "Separate the stated request from the underlying problem", "Read a simple profit-and-loss statement", "Connect a technical choice to its cost and revenue effect"],
  tools: ["A notebook (paper works)", "A recording you are permitted to make", "A partner for role-play", "A sample P&L"],
  assessment: "A recorded (consented) or role-played discovery interview with findings the 'customer' confirms; a one-page business case for a technical decision.",
  projects: [], prereqCodes: ["fm"],
  modules: [
    { title: "Listening", chapters: [
      { title: "121. The interview", lessons: [L("Open questions and comfortable silence", 25), L("The five whys, without interrogating", 25), L("Watching the work, not just asking about it", 25)] },
      { title: "122. Findings", lessons: [L("Writing what they said, not what you heard", 25), L("The confirmation email that prevents rework", 20)] } ] },
    { title: "Framing", chapters: [
      { title: "123. The real problem", lessons: [L("Stated request vs underlying problem", 25), L("Constraints: money, time, skills, politics", 25)] },
      { title: "124. Practice", lessons: [L("The role-played discovery call", 35)] } ] },
    { title: "The customer's money", chapters: [
      { title: "137. Statements", lessons: [L("Revenue, cost, margin — the five-line P&L", 25), L("Unit economics: cost per thing", 25)] },
      { title: "138. Value", lessons: [L("How technical choices show up in the P&L", 25), L("The business case, one page", 25)] } ] },
  ],
});
'''
src = replace_block(src, "fde1", fde1_merged)
src = delete_block(src, "bus1")

fde3_merged = '''syllabus({
  id: "fde3", status: "planned", hours: 30, audience: "Learners who will stand in front of a customer demo, deliver bad news one day, and leave documents that outlive the project.",
  outcomes: ["Run a demo that shows the customer their problem solved", "Deliver bad news early without losing trust", "Handle scope change and pushback professionally", "Write a README a stranger can follow", "Keep a runbook that survives an incident"],
  tools: ["Your working software", "A demo script template", "A partner for the difficult-conversation drill", "Markdown"],
  assessment: "A demo delivered to a role-playing customer, a written setback update, and a documentation pack: README, runbook and one ADR.",
  projects: [], prereqCodes: ["fde2", "tools1"],
  modules: [
    { title: "Showing", chapters: [
      { title: "128. Demos", lessons: [L("The demo script: their problem, your screen", 25), L("Live demos: rehearsed, but honest", 25)] },
      { title: "129. Difficult moments", lessons: [L("Bad news early: the trust arithmetic", 25), L("Scope pushback without confrontation", 25)] } ] },
    { title: "Practice", chapters: [
      { title: "130. Role-plays", lessons: [L("The demo, delivered (recorded)", 35), L("The setback update, written and delivered", 30)] } ] },
    { title: "Documents", chapters: [
      { title: "139. README", lessons: [L("The README a stranger can follow", 25), L("Runbooks: instructions for 3am", 25)] },
      { title: "140. Decisions", lessons: [L("ADRs: decisions and their reasons", 25), L("The handover document checklist", 25)] } ] },
  ],
});
'''
src = replace_block(src, "fde3", fde3_merged)
src = delete_block(src, "tw1")
src = delete_block(src, "cap1")

src, n = re.subn(r'projects: \[\], prereqCodes: \["cap1"\],',
                 'projects: [], prereqCodes: ["sa1", "fde3"],', src)
if n != 1: sys.exit("FATAL: career1 prereq patch failed")

# pending blocks: mlp1+cvnlp1 (School F, after pev1), ent1/deploy1/pm1 (School G, before career1)
pending_f = '''syllabus({
  id: "mlp1", status: "planned", pending: true, hours: 0,
  audience: "Learners who understand ML foundations and want the hands-on scikit-learn workflow.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["ml1"],
  modules: [],
});
syllabus({
  id: "cvnlp1", status: "planned", pending: true, hours: 0,
  audience: "Learners taking deep learning into its two flagship application domains.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["dl1"],
  modules: [],
});
'''
m = find_block(src, "pev1")
src = src[:m.end()] + pending_f + src[m.end():]

pending_g = '''syllabus({
  id: "ent1", status: "planned", pending: true, hours: 0,
  audience: "Learners facing the systems real customers already run.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["auth1", "fde2"],
  modules: [],
});
syllabus({
  id: "deploy1", status: "planned", pending: true, hours: 0,
  audience: "Learners taking a working system to a live customer environment.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["cloud1", "fde3"],
  modules: [],
});
syllabus({
  id: "pm1", status: "planned", pending: true, hours: 0,
  audience: "Learners who will own delivery, not just code.",
  outcomes: [], tools: [],
  assessment: "To be published when the detailed syllabus is approved.",
  projects: [], prereqCodes: ["fde2"],
  modules: [],
});
'''
m = find_block(src, "sa1")
src = src[:m.end()] + pending_g + src[m.end():]
write("data8.js", src)
ops.append("data8: fde1 merged G1, fde3 merged G3, bus1/tw1/cap1 removed, career1 patched, pending mlp1/cvnlp1/ent1/deploy1/pm1")

print("\n".join(ops))
print("MIGRATION OK")
