"""Generate the FDE Academy content status report (DOCX)."""
from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
import datetime

doc = Document()

# base styles
st = doc.styles['Normal']
st.font.name = 'Calibri'
st.font.size = Pt(10.5)

def h1(t):
    p = doc.add_heading(t, level=1)
    return p

def h2(t):
    return doc.add_heading(t, level=2)

def para(t, bold=False, size=None):
    p = doc.add_paragraph()
    r = p.add_run(t)
    r.bold = bold
    if size: r.font.size = Pt(size)
    return p

def bullets(items):
    for it in items:
        doc.add_paragraph(it, style='List Bullet')

def table(headers, rows, widths=None):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = 'Light Grid Accent 1'
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    hdr = t.rows[0].cells
    for i, h in enumerate(headers):
        hdr[i].text = ''
        r = hdr[i].paragraphs[0].add_run(h)
        r.bold = True
        r.font.size = Pt(9.5)
    for row in rows:
        cells = t.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = ''
            r = cells[i].paragraphs[0].add_run(str(v))
            r.font.size = Pt(9.5)
    return t

# ---------- Title ----------
title = doc.add_heading('FDE Academy — Content Status Report', level=0)
para('Live site audit, resumed authorship and the forward work queue', size=12)
para('Date: 6 December 2026    Source of truth: https://forward-deployment-engineer.vercel.app (verified this session)')

# ---------- 1. Summary ----------
h1('1. Summary')
para('The live site was audited in full: its embedded curriculum data — 18 stages, 52 courses, all syllabi and all 34 entered lessons — was extracted and verified against the platform\u2019s own load-time validator. The first incomplete course in the catalogue sequence is lit1 (Computer Literacy and Digital Fundamentals, Stage 1): its complete textbook plan of 6 modules, 38 chapters and 114 lessons is registered, but 0 lessons had been entered. Its syllabus note states that interactive lessons are being entered module by module. This session delivered exactly one module, per the agreed working pace: Module 1, Getting to Know Computers — 15 interactive lessons across 5 chapters, in the platform\u2019s exact data format, ready to paste in.')

# ---------- 2. Current state ----------
h1('2. What Is Created (verified on the live site)')
para('The platform currently carries 8 courses with real interactive lessons — 34 lessons in total, every one with knowledge checks:')
table(
    ['#', 'Course id', 'Title', 'Stage', 'Lessons', 'Status'],
    [
        [1, 'start', 'Start Here: Study Skills & Orientation', 's1', '3', 'Published'],
        [2, 'fm', 'Foundation Mathematics', 's2', '6', 'Published'],
        [3, 'algebra', 'Algebra: From Expressions to Quadratics', 's3', '4', 'Published'],
        [4, 'logic', 'Logic, Sets and Proof', 's4', '4', 'Published'],
        [5, 'ps', 'Mathematical Problem Solving', 's5', '4', 'Published'],
        [6, 'graphs', 'Graphs and Networks', 's5', '4', 'Published'],
        [7, 'prog1', 'JavaScript and TypeScript', 's10', '5', 'In progress'],
        [8, 'ai1', 'Generative AI and Large Language Models', 's16', '4', 'In progress'],
    ])
para('')
para('In addition: the six books, the 15 portfolio projects (P1.1 through P7-4), six topic tests, and the 110-term glossary are live. After this session\u2019s file is integrated, the platform will carry 49 interactive lessons.')

h2('2.1 The status model the platform enforces')
bullets([
    'Published — the course\u2019s syllabus lists exactly the lessons it has; complete.',
    'In progress — lessons exist; the syllabus must cover all of them (real lessons ≤ listed).',
    'Planned — no real lessons yet; the syllabus may carry the approved future structure.',
    'The load-time validator checks every contract above and fails loudly on authoring errors; the new lessons in this delivery were validated against the same rules and pass.',
])

# ---------- 3. Resume rule ----------
h1('3. The Resume Rule (agreed working method)')
para('For every future "next / continue" prompt, the following rule is applied, in this order:')
bullets([
    'Work proceeds in catalogue order (course sort 0 → 51, stages s1 → s18).',
    'Find the first course whose chapters and lessons are not all completed.',
    'If that course has un-entered modules, enter the next un-entered module — exactly one module per session ("season").',
    'Only when every module of that course is entered does the sequence move to the next course.',
    'No previously completed chapter or lesson is ever repeated or regenerated.',
])
para('Today the rule resolves to: lit1 is the first incomplete course (sort 1); its Module 1 is the next un-entered module — hence this session\u2019s delivery. The next "next" prompt will produce lit1 Module 2, Understanding Computer Hardware.', bold=False)

# ---------- 4. This session's deliverable ----------
h1('4. Delivered This Session: lit1 — Module 1, "Getting to Know Computers"')
para('File: lit1_module1_lessons.js — 15 lesson() definitions (li-1 … li-15), 5 chapters × 3 lessons, 30 minutes per lesson, 7.5 study hours. Titles and chapter names are the syllabus\u2019s own, verbatim; ids collide with nothing on the site; blocks use only existing renderer types (paragraph, list, table, callout, exercise); every lesson has three knowledge-check questions with explanations.')
table(
    ['Lesson ids', 'Chapter (syllabus title)', 'Lessons'],
    [
        ['li-1 … li-3', 'What Is a Computer?', 'What a computer really does · Hardware and software: the two halves · The operating system: your computer\u2019s manager'],
        ['li-4 … li-6', 'Why Do We Use Computers?', 'Four big reasons people use computers · The partnership: what machines do best, what people do best · The honest price: costs, dependence, and safety'],
        ['li-7 … li-9', 'How Does a Computer Work?', 'The instruction cycle: the processor\u2019s routine · Switches and the binary system: how a machine counts · From list to app: one program\u2019s journey'],
        ['li-10 … li-12', 'Input, Processing, Output and Storage', 'Input and processing: the front of the house · Output and storage: the back of the house, and its arithmetic · The four stages as one journey, and its limits'],
        ['li-13 … li-15', 'Different Types of Computers', 'The four personal shapes · Beyond your pocket: servers, hidden computers, and the cloud · The module\u2019s close: one story, and what comes next'],
    ])
para('')
para('Quality checks run before delivery (all passed): JavaScript syntax; the platform\u2019s lesson-count contract (15 real ≤ 114 listed for an in-progress course); module and chapter titles match the lit1 syllabus verbatim; quiz answer indexes within range; no markdown symbols, placeholders or template-interpolation other than the glossary term helper; no duplicate lesson titles; content follows the site\u2019s established voice (the bakery story, verification habit, honest-cost framing).')

h2('4.1 Integration — two small steps')
bullets([
    'Step 1: paste the contents of lit1_module1_lessons.js into the data part where Stage-1 lessons live, after the "start" course lessons and before the data9 validator runs.',
    'Step 2: in the lit1 syllabus, change status: "planned" to status: "live". The validator requires a syllabus with real lessons to be marked live; no other change is needed.',
])

# ---------- 5. Remaining work ----------
h1('5. What Remains To Be Created')
h2('5.1 lit1 — the remaining 5 modules (99 lessons)')
table(
    ['Module', 'Chapters', 'Lessons', 'Session'],
    [
        ['1. Getting to Know Computers', '5', '15', 'Delivered this session'],
        ['2. Understanding Computer Hardware', '6', '18', 'Next'],
        ['3. Understanding Software', '5', '15', 'Then'],
        ['4. Working with Files and Folders', '7', '21', 'Then'],
        ['5. Understanding the Internet', '8', '24', 'Then'],
        ['6. Digital Safety and Productivity', '7', '21', 'Then'],
    ])
para('')
para('Note: some modules are larger than others; a module always completes within its session, and the sequence never moves on while a module is half-entered.', size=9.5)

h2('5.2 After lit1 — the wider queue (43 planned courses)')
para('By the same resume rule, after lit1 the sequence continues through the planned courses in catalogue order. Thirty-one planned courses already have approved syllabus structures with listed lessons (stat1, ct1, py1, algo1, tools1, cs1, web1, api1, auth1, db1, swe1, sec1, net1, cloud1, ops1, obs1, bi1, de1, dq1, ml1, dl1, gen1, rag1, ag1, eth1, pev1, fde1, fde2, fde3, sa1, career1). Twelve planned courses still need their detailed syllabus plans authored before lesson entry can begin: lin1, calc1, oop1, react1, docker1, sysd1, da1, mlp1, cvnlp1, ent1, deploy1 and pm1.')
para('Two courses sit at in_progress with their current syllabus fully built — prog1 (JavaScript and TypeScript, s10) and ai1 (Generative AI and LLMs, s16): every lesson their live syllabi list has been entered. Extending either course means extending its syllabus with new modules first, then entering those lessons. They do not block the lit1 sequence.')

# ---------- 6. Closing ----------
h1('6. Next Session')
para('On the next "next / continue" prompt, the work will resume exactly where this session ends: lit1 Module 2, "Understanding Computer Hardware" — 6 chapters, 18 lessons (What Is Computer Hardware? · The CPU · RAM and Memory · Hard Drives, SSDs and Storage · Input and Output Devices · Ports, Cables and Other Parts), delivered in the same validated format.')

doc.save('/home/z/my-project/download/FDE_Academy_Content_Status_Report.docx')
print('saved FDE_Academy_Content_Status_Report.docx')
