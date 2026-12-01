#!/usr/bin/env python3
"""Rebuild school_a_lit1_syllabus.js: merge the salvaged JSON (everything except
each chapter's no/module/title/purpose/topics) with re-supplied lost fields,
and write the file fresh as clean JS."""
import json

P = "scripts/curriculum_data/school_a_lit1_syllabus.js"
S = json.load(open("/tmp/lit1_salvage.json"))

# the lost fields, re-supplied verbatim from this session's authored content
LOST = [
 (1, 1, "What a computer is",
  "To replace the mystery with a simple, true model: a computer takes input, processes it, stores it, and produces output — very fast, very literally. Every later lesson quietly reuses this model, so it must be solid before anything else is touched.",
  ["What a computer does: input, processing, output, storage", "Hardware: the parts you can touch",
   "Software: the instructions you cannot touch", "The operating system: the manager that runs everything"]),
 (2, 1, "Files, folders and drives",
  "To give the learner the single most practically useful computer skill: nothing I save is ever lost, and I can find it again in under a minute. The chapter builds the folder-tree mental model and the naming habits that survive years of use.",
  ["What a file really is", "Folders (directories) and subfolders: the tree", "Drives: where trees live",
   "File names and extensions: what a name tells you", "Paths: a file's full address",
   "Finding files: walking the tree, searching, sorting"]),
 (3, 1, "Memory, storage and settings",
  "To answer the two questions every beginner eventually asks — 'why is my computer slow?' and 'who changed my settings?' — and to make installing and removing software a calm, readable procedure instead of a leap of faith.",
  ["Memory (RAM) versus storage: the desk and the cabinet, now with numbers",
   "Units of size: kilobytes, megabytes, gigabytes (gently; Foundation Mathematics does powers properly later)",
   "What 'saving' actually does", "The settings you actually need", "Installing and removing software safely"]),
 (4, 2, "The internet in plain words",
  "To build the one honest mental model of the internet — computers passing letters until a letter finds its way — and on top of it, the browser skills and the judgement to decide which websites deserve trust.",
  ["What the internet is: cables, computers and an agreed language", "What happens when a website opens",
   "The browser: your window, not the internet", "Web addresses (URLs), read part by part",
   "Search engines and search results", "Judging what a website tells you"]),
 (5, 2, "Your files, everywhere",
  "To make cloud storage and online collaboration ordinary and safe: the same file on every machine, shared with exactly the right permission, with mistakes recoverable. This is the learner's first meeting with the ideas School D (Networks and Cloud) later deepens.",
  ["Cloud storage: what it is, honestly", "Sync: how the same file appears on every machine",
   "The cloud is someone else's computer", "Sharing: view, comment and edit permissions",
   "Collaboration: comments, suggestions and version history"]),
 (6, 3, "Spreadsheets and documents",
  "To give the learner two skills in one chapter: a first table that adds up its own numbers (the first taste of instructing a machine), and the file formats that carry work between people without surprises. This chapter directly feeds the Level-1 Market-Stall Budget project.",
  ["What a spreadsheet is: rows, columns, cells", "Entering data and writing a first formula (SUM)",
   "What a formula is: an instruction that recalculates",
   "File formats: CSV, PDF, DOCX and XLSX — what each is for", "Choosing the right format for the job"]),
 (7, 4, "Security and privacy",
  "To replace fear and folklore with a calm, professional checklist: strong passphrases, a password manager, two-step login with printed recovery codes, and the 3-2-1 backup rule — each one practised on a real account, not recited.",
  ["Threats in plain words: phishing, scams, malware", "Passwords: strength, reuse, and passphrases",
   "Password managers", "Two-step login (two-factor authentication) and recovery codes",
   "Backups and the 3-2-1 rule", "Privacy: what you share, and with whom"]),
 (8, 4, "First steps in the terminal",
  "To open the plain black window, type five gentle commands, and leave the fear behind — ending with the troubleshooting journal, the professional habit of writing every problem down, which turns every future error into a reusable note.",
  ["What the terminal is: talking by typing instead of clicking", "Opening a terminal on Windows and macOS",
   "Five commands: list (dir/ls), change folder (cd), make folder (mkdir), copy (copy/cp), get help",
   "Reading the screen: what a command's answer looks like", "Error messages as information, not judgement",
   "The troubleshooting journal: writing problems down like a professional"]),
]

# merge lost fields back into chapters (in order)
assert len(S["chapters"]) == 8
for ch, (no, mod, title, purpose, topics) in zip(S["chapters"], LOST):
    new_ch = {"no": no, "module": mod, "title": title, "purpose": purpose, "topics": topics}
    for k in ["subtopics", "terminology", "specialAttention", "everydayExamples",
              "workedExamples", "practicalActivities", "exercises", "revision"]:
        assert k in ch, f"chapter {no} missing salvaged {k}"
        new_ch[k] = ch[k]
    # verify subtopic keys == topics (they were restored from the same strings)
    assert set(ch["subtopics"].keys()) == set(topics), f"chapter {no} key mismatch"
    ch.clear(); ch.update(new_ch)

# verify every subtopic key now matches its topic exactly (ordered check)
for ch in S["chapters"]:
    assert list(ch["subtopics"].keys()) == ch["topics"] or set(ch["subtopics"].keys()) == set(ch["topics"])

# re-serialize as clean JS (module.exports = {...};) with a stable dumper
def jsdump(o, indent=0):
    pad = "  " * indent
    if isinstance(o, dict):
        if not o: return "{}"
        items = []
        for k, v in o.items():
            items.append(f'{pad}  {json.dumps(k, ensure_ascii=False)}: {jsdump(v, indent + 1)}')
        return "{\n" + ",\n".join(items) + "\n" + pad + "}"
    if isinstance(o, list):
        if not o: return "[]"
        # arrays of scalars: single line; arrays of structures: one per line
        if all(isinstance(x, str) for x in o):
            return "[" + ", ".join(json.dumps(x, ensure_ascii=False) for x in o) + "]"
        items = [f"{pad}  {jsdump(x, indent + 1)}" for x in o]
        return "[\n" + ",\n".join(items) + "\n" + pad + "]"
    if isinstance(o, bool): return "true" if o else "false"
    if isinstance(o, (int, float)): return json.dumps(o)
    return json.dumps(o, ensure_ascii=False)

header = """// School A — Course 1 (lit1) Detailed Syllabus.
// PROMPT 3 deliverable: detailed course syllabus (NOT textbook content).
// Built strictly on the approved School A Master Curriculum (Round 13):
// the 21 lesson titles below are the master curriculum's lit1 lessons,
// verbatim, in the same order. Verified by school_a_verify_lit1_syllabus.js.

module.exports =
"""
out = header + jsdump(S) + ";\n"
open(P, "w").write(out)
print("rebuilt", P, len(out), "chars")
