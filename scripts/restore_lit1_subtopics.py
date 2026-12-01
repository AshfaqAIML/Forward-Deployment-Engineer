#!/usr/bin/env python3
"""Restore the subtopics content of school_a_lit1_syllabus.js.
A previous edit broke every subtopics block into bare key lines. This script
replaces each block with the authored content, keyed by the chapter's exact
topic strings (which survived intact)."""
import json
import re

P = "scripts/curriculum_data/school_a_lit1_syllabus.js"

SUB = {
 1: {
  "What a computer does: input, processing, output, storage": [
   "pressing a key and seeing a letter, traced stage by stage",
   "why 'very fast and very literal' explains most computer behaviour",
   "computers hiding inside phones, tills and washing machines"],
  "Hardware: the parts you can touch": [
   "screen, keyboard, mouse or trackpad",
   "the processor (CPU) as the clerk",
   "memory (RAM) as the desk",
   "storage (drive) as the filing cabinet",
   "input and output devices named and sorted"],
  "Software: the instructions you cannot touch": [
   "programs as recipes: a list of steps the clerk follows",
   "applications you use vs the system that runs them",
   "why software cannot be touched but is still real"],
  "The operating system: the manager that runs everything": [
   "the manager that hands out desk space and filing permits",
   "meeting Windows and macOS side by side, no favourites",
   "why phones have operating systems too"],
 },
 2: {
  "What a file really is": [
   "a named container of information",
   "every file has a name, a type and a size",
   "the same photo can be many files in many places"],
  "Folders (directories) and subfolders: the tree": [
   "folders as drawers, subfolders as dividers",
   "why one flat list of thousands fails",
   "opening and closing folders; where 'up' goes"],
  "Drives: where trees live": [
   "the main drive versus USB sticks and external drives",
   "drive letters on Windows, one root on macOS",
   "plugging and unplugging drives safely"],
  "File names and extensions: what a name tells you": [
   "the dot and the extension as a type label (.jpg photo, .pdf document, .xlsx table)",
   "why systems hide extensions by default — and how to show them",
   "renaming without breaking the extension"],
  "Paths: a file's full address": [
   "reading a path like a postal address, folder by folder",
   "the separator character (/ or \\) as a staircase",
   "two files with the same name in different folders are different files"],
  "Finding files: walking the tree, searching, sorting": [
   "search by name or by type",
   "sorting by date or size",
   "the downloads folder as the junk drawer that needs regular tidying"],
 },
 3: {
  "Memory (RAM) versus storage: the desk and the cabinet, now with numbers": [
   "reading a storage summary in gigabytes",
   "why a full drive misbehaves",
   "why closing programs frees the desk",
   "restarting as the tidy-up that clears the desk"],
  "Units of size: kilobytes, megabytes, gigabytes (gently; Foundation Mathematics does powers properly later)": [
   "a byte as one letter; a page as a few kilobytes; a photo as a few megabytes; a drive as hundreds of gigabytes",
   "the letter counts, not the arithmetic"],
  "What 'saving' actually does": [
   "the move from desk (temporary) to cabinet (permanent)",
   "why unsaved work dies when power dies",
   "the autosave habit"],
  "The settings you actually need": [
   "display brightness and text size",
   "wifi and sound",
   "default apps (which program opens which file)",
   "where to find settings on both systems",
   "what not to change without reading"],
  "Installing and removing software safely": [
   "where downloads land and why that matters",
   "reading what an installer asks (location, shortcuts, extras)",
   "the untick-the-extras habit",
   "uninstalling through the system, not by deleting a folder",
   "permissions prompts and why the system asks"],
 },
 4: {
  "What the internet is: cables, computers and an agreed language": [
   "many separate computers, connected",
   "information cut into letters (packets) that find their way",
   "no single owner of the whole thing"],
  "What happens when a website opens": [
   "your computer (the customer) asks a server (the shop) for a page",
   "the letter travels, the page comes back in pieces and is assembled",
   "why a page sometimes half-loads"],
  "The browser: your window, not the internet": [
   "the program that shows pages (a window, not the world)",
   "tabs, history, bookmarks",
   "the address bar versus the search box — the most confused pair on the screen"],
  "Web addresses (URLs), read part by part": [
   "https:// as the envelope type; the padlock means a private line, not an honest shop",
   "the domain name as the shop's name; the path as the aisle inside",
   "spotting lookalike domains (paypa1, extra hyphens)"],
  "Search engines and search results": [
   "how results get ordered; what 'sponsored' means",
   "choosing better search words",
   "opening a result in a new tab deliberately"],
  "Judging what a website tells you": [
   "who wrote this, and why",
   "date, source, spelling, wild claims, urgency",
   "checking a second source before believing a big claim"],
 },
 5: {
  "Cloud storage: what it is, honestly": [
   "a server (Chapter 4's shop computer) that keeps your files",
   "uploading and downloading",
   "what free tiers give and take"],
  "Sync: how the same file appears on every machine": [
   "the background copying that keeps copies identical",
   "what happens offline",
   "why deleting on one machine deletes everywhere (usually)"],
  "The cloud is someone else's computer": [
   "the honest sentence, calmly stated",
   "what this means for privacy and for backups",
   "why the 3-2-1 rule of Chapter 7 does not retire just because the cloud exists"],
  "Sharing: view, comment and edit permissions": [
   "view = can read; comment = can talk; edit = can change",
   "share links and who can open them",
   "un-sharing, and why 'anyone with the link' is a big door"],
  "Collaboration: comments, suggestions and version history": [
   "comments anchored to a sentence",
   "suggesting rather than overwriting",
   "version history: the time machine for documents",
   "two people in one document at once"],
 },
 6: {
  "What a spreadsheet is: rows, columns, cells": [
   "the grid; the cell address (B3) as a name",
   "why tables beat prose for numbers",
   "headers as promises about the column below"],
  "Entering data and writing a first formula (SUM)": [
   "typing numbers and text",
   "=SUM(B2:B7) read aloud as 'add B2 to B7'",
   "changing a number and watching the total move",
   "one more formula: multiplying price by quantity"],
  "What a formula is: an instruction that recalculates": [
   "a stored instruction, recalculated whenever inputs change",
   "the connection to Chapter 1's 'literal clerk': the formula does what it says",
   "the first meeting with 'the machine does the work'"],
  "File formats: CSV, PDF, DOCX and XLSX — what each is for": [
   "CSV: plain rows of text, universal but plain (formatting and formulas lost)",
   "PDF: a print-out that looks the same everywhere, but hard to change",
   "DOCX: a word-processor document, editable, with formatting",
   "XLSX: the spreadsheet's own format, formulas included",
   "what is lost when converting (formulas, formatting) and what survives (numbers, words)"],
  "Choosing the right format for the job": [
   "archive or official: PDF; further editing: DOCX; data exchange between programs: CSV; live calculations: XLSX",
   "why 'send me the Excel' and 'send me the PDF' are different requests"],
 },
 7: {
  "Threats in plain words: phishing, scams, malware": [
   "phishing: a forged letter asking for keys",
   "urgency and fear as the scammer's tools",
   "malware: unwanted programs that arrive by trickery",
   "the warning-sign checklist (unknown sender, urgency, odd address, asking for secrets, too good to be true)"],
  "Passwords: strength, reuse, and passphrases": [
   "length beats cleverness: 'correct horse battery staple' thinking",
   "why reuse is the real danger (one leak opens every door)",
   "passphrases: four random ordinary words"],
  "Password managers": [
   "one strong master passphrase guarding unique passwords",
   "the vault metaphor",
   "what to do when the manager offers to save a password"],
  "Two-step login (two-factor authentication) and recovery codes": [
   "something you know plus something you have",
   "codes by app or message",
   "recovery codes: printed on paper, stored somewhere safe",
   "the day you lose your phone"],
  "Backups and the 3-2-1 rule": [
   "3 total copies, 2 different media, 1 off-site",
   "what counts as different media and as off-site (the cloud counts as one, not all three)",
   "a backup is not a backup until a restore has been tested"],
  "Privacy: what you share, and with whom": [
   "what your data trail looks like",
   "permission prompts on phones and browsers",
   "deciding what to share, deliberately"],
 },
 8: {
  "What the terminal is: talking by typing instead of clicking": [
   "the same computer, addressed by typed words",
   "command as a short verb phrase: 'list this folder'",
   "why engineers use it: exact, repeatable, scriptable",
   "the prompt as the machine's raised eyebrow, waiting"],
  "Opening a terminal on Windows and macOS": [
   "Windows: Start menu, type 'terminal'; macOS: Applications → Utilities → Terminal",
   "the window is a program, not a different computer"],
  "Five commands: list (dir/ls), change folder (cd), make folder (mkdir), copy (copy/cp), get help": [
   "dir (Windows) / ls (macOS): show the folder's contents",
   "cd Documents: walk into a folder; cd .. : walk up",
   "mkdir FDE-Practice: make a folder in the current one",
   "copy a.txt b.txt (Windows) / cp a.txt b.txt (macOS)",
   "help (Windows) / man ls (macOS): the built-in manual"],
  "Reading the screen: what a command's answer looks like": [
   "the answer lists names, sizes, dates",
   "case matters: Documents is not documents",
   "spaces in names need quotes — met gently, not mastered"],
  "Error messages as information, not judgement": [
   "'file not found' as the machine answering precisely",
   "reading before reacting; copying the exact words into the journal",
   "the Chapter 1 promise harvested: the machine is literal — you typed what you did not mean"],
  "The troubleshooting journal: writing problems down like a professional": [
   "date, what I did, what happened, what fixed it",
   "why the journal is an asset: the fix you wrote down is the fix you own",
   "the habit that marks a professional, started in Chapter 3 and completed here"],
 },
}

def js(items, indent):
    pad = " " * indent
    lines = [pad + "["]
    for it in items:
        lines.append(pad + "  " + json.dumps(it, ensure_ascii=False) + ",")
    lines.append(pad + "],")
    return "\n".join(lines)

s = open(P).read()
fixed = 0
for ch_no, mapping in SUB.items():
    # find the chapter's topics block to sanity-check parity
    chpat = re.compile(r"no: %d, module: \d+, title:.*?subtopics: \{\n(.*?)\n      \}," % ch_no, re.S)
    m = chpat.search(s)
    assert m, f"chapter {ch_no} subtopics block not found"
    keys = re.findall(r'"(.*)": \[', m.group(1))
    assert set(keys) == set(mapping.keys()), f"chapter {ch_no}: file keys {sorted(keys)} != mapping keys {sorted(mapping)}"
    block = "      subtopics: {\n"
    for k in mapping:
        block += f'        {json.dumps(k, ensure_ascii=False)}: ' + js(mapping[k], 10).lstrip() + "\n"
    # rebuild carefully: each entry as key + array
    lines = ["      subtopics: {"]
    for k in mapping:
        arr = json.dumps(mapping[k], ensure_ascii=False)
        lines.append(f"        {json.dumps(k, ensure_ascii=False)}: {arr},")
    lines.append("      },")
    new_block = "\n".join(lines)
    s = s[:m.start(1) - len("      subtopics: {\n")] if False else s
    s = s.replace(m.group(0), new_block, 1)
    fixed += 1

open(P, "w").write(s)
print(f"restored subtopic blocks: {fixed}/8")
