// scripts/school_a_master_curriculum_docx.mjs — School A Master Curriculum (docx).
// Architecture-phase deliverable: course designs (14 points each), dependency
// map, learning progression, catalogue, preservation/change register, and the
// brief-coverage appendix. Consumes the verified data files; writes only the
// report. docx skill: R1 cover, WM-1 palette, 3-section architecture.
import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  ImageRun, PageBreak, Header, Footer, PageNumber, NumberFormat,
  AlignmentType, HeadingLevel, WidthType, BorderStyle, ShadingType,
  TableLayoutType, SectionType, TableOfContents,
} from "docx";
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { COURSES_1_5, COURSES_6_10, EXTRAS, PROGRESSION, COUNTS } =
  require("/home/z/my-project/scripts/curriculum_data/school_a_master.js");
const COVERAGE = require("/home/z/my-project/scripts/curriculum_data/school_a_topic_coverage.js");

const OUT = "/home/z/my-project/download/FDE_Academy_School_A_Master_Curriculum.docx";

// ---------- palette (WM-1 Warm Teal — education) ----------
const P = {
  bg: "F4F1E9", primary: "15857A", accent: "FF6A3B",
  cover: { titleColor: "15857A", subtitleColor: "606060", metaColor: "707070", footerColor: "A0A0A0" },
  table: { headerBg: "15857A", headerText: "FFFFFF", accentLine: "15857A", innerLine: "D5D0C8", surface: "F0EDE5" },
};
const INK = "1A2B32";
const allNoBorders = {
  top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
  left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
  insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE },
};
const noBorders = {
  top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
  left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
};

// ---------- design-system helpers (from the skill, English-width variant) ----------
function splitTitleLines(title, charsPerLine) {
  if (title.length <= charsPerLine) return [title];
  const breakAfter = new Set([..."，。、；：！？", ..."的与和及之在于为", ..."-_—–·/", ..." \t"]);
  const lines = [];
  let remaining = title;
  while (remaining.length > charsPerLine) {
    let breakAt = -1;
    for (let i = charsPerLine; i >= Math.floor(charsPerLine * 0.6); i--) {
      if (i < remaining.length && breakAfter.has(remaining[i - 1])) { breakAt = i; break; }
    }
    if (breakAt === -1) {
      const limit = Math.min(remaining.length, Math.ceil(charsPerLine * 1.3));
      for (let i = charsPerLine + 1; i < limit; i++) {
        if (breakAfter.has(remaining[i - 1])) { breakAt = i; break; }
      }
    }
    if (breakAt === -1) breakAt = charsPerLine;
    lines.push(remaining.slice(0, breakAt).trim());
    remaining = remaining.slice(breakAt).trim();
  }
  if (remaining) lines.push(remaining);
  if (lines.length > 1 && lines[lines.length - 1].length <= 2) {
    const last = lines.pop();
    lines[lines.length - 1] += " " + last;
  }
  return lines;
}
function calcTitleLayout(title, maxWidthTwips, preferredPt = 40, minPt = 24) {
  const charWidth = pt => pt * 10; // English average
  const charsPerLine = pt => Math.floor(maxWidthTwips / charWidth(pt));
  let titlePt = preferredPt, lines;
  while (titlePt >= minPt) {
    const cpl = charsPerLine(titlePt);
    if (cpl < 2) { titlePt -= 2; continue; }
    lines = splitTitleLines(title, cpl);
    if (lines.length <= 3) break;
    titlePt -= 2;
  }
  if (!lines || lines.length > 3) { lines = splitTitleLines(title, charsPerLine(minPt)); titlePt = minPt; }
  return { titlePt, titleLines: lines };
}
function calcCoverSpacing(params) {
  const { titleLineCount = 1, titlePt = 36, hasSubtitle = false, hasEnglishLabel = false,
          metaLineCount = 0, fixedHeight = 800, pageHeight = 16838 } = params;
  const SAFETY = 1200;
  const usableHeight = pageHeight - SAFETY;
  const titleHeight = titleLineCount * (titlePt * 23 + 200);
  const subtitleHeight = hasSubtitle ? (12 * 23 + 600) : 0;
  const englishLabelHeight = hasEnglishLabel ? (9 * 23 + 600) : 0;
  const metaHeight = metaLineCount * (10 * 23 + 100);
  const implicitParaHeight = 3 * 300;
  const contentHeight = titleHeight + subtitleHeight + englishLabelHeight + metaHeight + fixedHeight + implicitParaHeight;
  const safeRemaining = Math.max(usableHeight - contentHeight, 400);
  const FOOTER_MIN = 800;
  const rawTop = Math.floor(safeRemaining * 0.45);
  const rawBottom = Math.floor(safeRemaining * 0.45);
  const bottomSpacing = Math.max(rawBottom, FOOTER_MIN);
  const topSpacing = Math.max(rawTop - Math.max(0, FOOTER_MIN - rawBottom), 400);
  return { topSpacing, midSpacing: Math.max(safeRemaining - topSpacing - bottomSpacing, 0), bottomSpacing };
}
function buildCoverR1(config) {
  const padL = 1200, padR = 800;
  const availableWidth = 11906 - padL - padR - 300;
  const { titlePt, titleLines } = calcTitleLayout(config.title, availableWidth, 40, 24);
  const titleSize = titlePt * 2;
  const spacing = calcCoverSpacing({
    titleLineCount: titleLines.length, titlePt,
    hasSubtitle: !!config.subtitle, hasEnglishLabel: !!config.englishLabel,
    metaLineCount: (config.metaLines || []).length, fixedHeight: 400,
  });
  const accentLeft = { style: BorderStyle.SINGLE, size: 8, color: P.accent, space: 12 };
  const children = [];
  children.push(new Paragraph({ spacing: { before: spacing.topSpacing } }));
  if (config.englishLabel) {
    children.push(new Paragraph({
      indent: { left: padL, right: padR }, spacing: { after: 500 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: P.accent, space: 8 } },
      children: [new TextRun({ text: config.englishLabel.split("").join("  "),
        size: 18, color: P.primary, font: { ascii: "Calibri", eastAsia: "SimHei" }, characterSpacing: 40 })],
    }));
  }
  for (let i = 0; i < titleLines.length; i++) {
    children.push(new Paragraph({
      indent: { left: padL },
      spacing: { after: i < titleLines.length - 1 ? 100 : 300, line: Math.ceil(titlePt * 23), lineRule: "atLeast" },
      children: [new TextRun({ text: titleLines[i], size: titleSize, bold: true,
        color: P.cover.titleColor, font: { eastAsia: "SimHei", ascii: "Arial" } })],
    }));
  }
  if (config.subtitle) {
    children.push(new Paragraph({
      indent: { left: padL }, spacing: { after: 800 },
      children: [new TextRun({ text: config.subtitle, size: 24, color: P.cover.subtitleColor,
        font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })],
    }));
  }
  for (const line of (config.metaLines || [])) {
    children.push(new Paragraph({
      indent: { left: padL + 200 }, spacing: { after: 80 },
      border: { left: accentLeft },
      children: [new TextRun({ text: line, size: 24, color: P.cover.metaColor,
        font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })],
    }));
  }
  children.push(new Paragraph({ spacing: { before: spacing.bottomSpacing } }));
  children.push(new Paragraph({
    indent: { left: padL, right: padR },
    border: { top: { style: BorderStyle.SINGLE, size: 2, color: P.accent, space: 8 } },
    spacing: { before: 200 },
    children: [
      new TextRun({ text: config.footerLeft || "", size: 16, color: P.cover.footerColor, font: { ascii: "Arial" } }),
      new TextRun({ text: "                                        " }),
      new TextRun({ text: config.footerRight || "", size: 16, color: P.cover.footerColor, font: { ascii: "Arial" } }),
    ],
  }));
  return [new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: allNoBorders,
    rows: [new TableRow({
      height: { value: 16838, rule: "exact" },
      children: [new TableCell({
        shading: { type: ShadingType.CLEAR, fill: P.bg }, borders: noBorders, children,
      })],
    })],
  })];
}

// ---------- body helpers ----------
const EN = { ascii: "Calibri", eastAsia: "Microsoft YaHei" };
const h1 = t => new Paragraph({
  heading: HeadingLevel.HEADING_1, spacing: { before: 360, after: 160, line: 312 },
  children: [new TextRun({ text: t, bold: true, size: 32, color: P.primary, font: EN })] });
const h2 = t => new Paragraph({
  heading: HeadingLevel.HEADING_2, spacing: { before: 260, after: 120, line: 312 },
  children: [new TextRun({ text: t, bold: true, size: 26, color: INK, font: EN })] });
const h3 = t => new Paragraph({
  heading: HeadingLevel.HEADING_3, spacing: { before: 200, after: 100, line: 312 },
  children: [new TextRun({ text: t, bold: true, size: 23, color: INK, font: EN })] });
const body = (t, o = {}) => new Paragraph({
  alignment: AlignmentType.JUSTIFIED, spacing: { line: 312, after: 120 },
  children: [new TextRun({ text: t, size: 22, color: "26313A", font: EN, bold: !!o.bold })] });
const bullet = (t, bold0) => new Paragraph({
  bullet: { level: 0 }, spacing: { line: 312, after: 80 },
  children: bold0 ? [
    new TextRun({ text: bold0, bold: true, size: 22, color: "26313A", font: EN }),
    new TextRun({ text: " — " + t, size: 22, color: "26313A", font: EN }),
  ] : [new TextRun({ text: t, size: 22, color: "26313A", font: EN })] });
const caption = t => new Paragraph({
  keepNext: true, spacing: { before: 160, after: 80 },
  children: [new TextRun({ text: t, bold: true, size: 20, color: "5A6570", font: EN })] });
function makeTable(headers, rows, widths, opts = {}) {
  const hs = opts.small ? 18 : 19;
  const headerRow = new TableRow({
    tableHeader: true, cantSplit: true,
    children: headers.map((text, i) => new TableCell({
      children: [new Paragraph({ spacing: { line: 276 },
        children: [new TextRun({ text, bold: true, size: hs, color: P.table.headerText, font: EN })] })],
      shading: { type: ShadingType.CLEAR, fill: P.table.headerBg },
      margins: { top: 70, bottom: 70, left: 110, right: 110 },
      width: { size: widths[i], type: WidthType.PERCENTAGE },
    })),
  });
  const dataRows = rows.map((r, ri) => new TableRow({
    cantSplit: true,
    children: r.map((cell, i) => new TableCell({
      children: [new Paragraph({ spacing: { line: 276 },
        children: [new TextRun({ text: String(cell), size: hs, color: "26313A", font: EN })] })],
      shading: ri % 2 === 1 ? { type: ShadingType.CLEAR, fill: P.table.surface } : undefined,
      margins: { top: 60, bottom: 60, left: 110, right: 110 },
      width: { size: widths[i], type: WidthType.PERCENTAGE },
    })),
  }));
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: P.table.accentLine },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: P.table.accentLine },
      left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: P.table.innerLine },
      insideVertical: { style: BorderStyle.NONE },
    },
    rows: [headerRow, ...dataRows],
  });
}
function figure(path, displayWidth, title, px) {
  const buf = fs.readFileSync(path);
  const [w, h] = px;
  const dh = Math.round(displayWidth * h / w);
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER, spacing: { before: 140, after: 40 }, keepNext: true,
      children: [new ImageRun({ data: buf, transformation: { width: displayWidth, height: dh }, type: "png" })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER, spacing: { after: 160 },
      children: [new TextRun({ text: title, italics: true, size: 18, color: "707880", font: EN })],
    }),
  ];
}

const ALL = [...COURSES_1_5, ...COURSES_6_10];
const statusLabel = { live: "Live", planned: "Planned", new: "New" };

// ---------- assemble body ----------
const B = [];

// ===== 1. Purpose =====
B.push(h1("1. Purpose, Scope and Design Principles"));
B.push(body(
  "This document is the complete master curriculum for School A — Mathematics and Digital Foundations — the first of the FDE Academy's seven schools. Its purpose is to give absolute beginners the mathematical and digital knowledge needed for programming, computer science, data engineering, artificial intelligence and Forward Deployed Engineering. It is an architecture-phase deliverable: it defines every course, its purpose, learner, objectives, outcomes, modules, chapters, lessons, activities, exercises, assessments, projects, backward knowledge requirements and forward connections — and it deliberately stops before detailed syllabuses and textbook chapters, which follow in the next phase."));
B.push(body(
  "The design stands on the Round-12 content audit. That audit found a school that is structurally sound but pedagogically shallow: 11 registered courses, 25 published lessons of high stylistic quality but thin depth (124 words of teaching prose per lesson on average), 44 approved-but-unwritten syllabus lessons, and three real gaps — probability (absent everywhere), linear algebra (absent from the registry), and calculus (absent and optional). This curriculum preserves everything useful, names every addition, and sequences the work."));
B.push(body(
  "Five design principles govern every decision that follows. First, the absolute beginner is the design target: very easy English, no unexplained jargon, every abstraction introduced through a concrete story first. Second, existing content and identifiers are preserved: every live lesson title in this document is verbatim from the registry, every planned syllabus lesson is carried forward, and no course, lesson or book is deleted or renamed destructively. Third, the website card is never the truth: a course counts as existing only if its teaching content exists, so this document distinguishes live, planned and new content everywhere it appears. Fourth, the school's famous discipline — every exercise carries a hint and a full solution, every quiz question explains its answer — is the house style for all 78 new lessons. Fifth, the architecture precedes authoring: nothing in this phase writes content into the platform."));

// ===== 2. At a glance =====
B.push(h1("2. The School at a Glance"));
B.push(body(
  `After this design, School A offers ten courses (plus the Start Here orientation and three unchanged electives), ${COUNTS.allSchoolALessons} lessons, and about ${COUNTS.totalHours} guided hours. Of the ${COUNTS.newLessonTotals} lessons across the ten courses, 38 already exist as live or planned syllabus lessons and 78 are new. The table separates what exists from what is proposed — the distinction the brief asks every statement to make.`));
B.push(caption("Table 1: School A after this design — existing versus proposed content"));
B.push(makeTable(
  ["No.", "Course", "Stage", "Lessons", "Existing", "New", "Hours", "Status after design"],
  ALL.map(c => {
    const status = c.id === "handbook" ? "Companion resource" :
      c.status.startsWith("live") ? "Live + expansion" :
      c.id === "stat1" ? "Planned + redesign" :
      c.status.includes("new") ? "New course" : c.status;
    return [String(c.catalogNo), c.title, c.stage ? "Stage " + c.stage : "—",
      c.id === "handbook" ? "—" : String(c.lessonCount),
      c.id === "handbook" ? "16 chapters" : String(c.existingLessons),
      c.id === "handbook" ? "3 chapters" : String(c.newLessons),
      c.id === "handbook" ? "—" : String(c.hours), status];
  }),
  [5, 27, 8, 9, 11, 8, 8, 24]));
B.push(body(
  "Alongside these ten, three unchanged electives keep their approved syllabi (Data Literacy, Spreadsheet Engineering, Computational Thinking — 25 lessons between them), Start Here keeps its three live orientation lessons, six companion books keep their role as the school's deep layer, and the practical workbook keeps its role as the drill layer. The FDE Project Handbook is the tenth item: a companion resource rather than a course, kept as the brief requires and extended by three chapters in the implementation phase."));

// ===== 3. Dependency map =====
B.push(h1("3. Course Dependency Map"));
B.push(body(
  "The map below shows the whole school as five stages, left to right, with each course marked by its real status. Solid reading order inside a stage is top to bottom; the arrows between stages mark the gates. The full-resolution figure is delivered alongside this document as a PNG for zooming and for use in course pages."));
B.push(...figure("/home/z/my-project/scripts/assets/school_a_depmap.png", 560,
  "Figure 1: School A course dependency map — five stages, status badges, and the registry-edge panel (existing, proposed and advisory).",
  [2688, 2284]));
B.push(body(
  "The prerequisite chain inside School A is preserved exactly as registered: start opens lit1 and fm; fm opens algebra and the two stage-2 electives; algebra opens logic and ct1; logic opens graphs; graphs opens ps; ps opens stat1. The design adds three new edges for the two new courses (algebra → linalg1, algebra → calc1) and makes one deliberate change: School B's entry course prog1 currently requires ps — the very top of the School A chain — which contradicts the brief's second progression rule (programming must not wait for all advanced mathematics). The design replaces ps → prog1 with algebra → prog1. This single edge swap is the only change to existing database relationships anywhere in this curriculum; every other existing edge, identifier and course record is preserved."));
B.push(body(
  "Two kinds of new edges are distinguished. Required edges (algebra → linalg1, algebra → calc1) are enforced by the platform as normal prerequisites. Advisory edges (linalg1 → dl1, linalg1 → rag1 into School F) are shown on the dependency map and recommended on course pages, but enforced by nothing — so a learner who skips linear algebra still reaches the AI school, exactly as the brief's spirit requires, while a learner who wants the mathematical parts of AI gets an honest, visible signpost."));

// ===== 4. Progression =====
B.push(h1("4. Learning Progression"));
B.push(body(
  "The brief's five progression rules are the school's spine. Each rule is made concrete below — what it changes, what it preserves, and the gate it produces. The rules are numbered as in the brief; the gates A1–A5 are the checkpoints a learner passes on the way out of the school."));
B.push(...figure("/home/z/my-project/scripts/assets/school_a_progression.png", 560,
  "Figure 2: The five progression rules mapped onto stages and gates.",
  [2688, 1242]));
B.push(caption("Table 2: Stages, contents and gates"));
B.push(makeTable(
  ["Stage", "Theme", "Courses", "Gate at the top of the stage"],
  PROGRESSION.stages.map(s => [s.stage, s.theme, s.courses.join("; "), s.gate]),
  [7, 16, 42, 35]));
B.push(h2("4.1 The programming-entry decision, explained"));
B.push(body(
  "The single most consequential decision in this curriculum deserves its own paragraph. Today, prog1 (Programming Foundations I, School B) requires ps, which sits behind graphs, logic and the whole School A chain — a learner must finish five mathematics courses before writing a first line of code. The brief rules this out: 'Introduce programming in School B without forcing learners to complete all advanced mathematics.' The design moves the requirement to algebra: after computer literacy, foundation mathematics and basic algebra, a learner has everything programming needs (arithmetic, order of operations, variables, expressions, equations) and can start School B while logic, graphs, problem solving and statistics continue in parallel."));
B.push(body(
  "What makes the change safe: nothing downstream loses its ground. The AI track's gate is stat1 → ml1, not prog1 → ml1, so probability and statistics still precede machine learning exactly as the brief demands. The replaced edge is not deleted silently — it is listed in the change register (Section 7) with its reason, so the implementation phase can apply it as a single, reviewable database migration. And learners who prefer the old strict order lose nothing: the chain still exists; it is simply no longer compulsory for everyone."));

// ===== 5. The ten courses =====
B.push(h1("5. The Ten Courses"));
B.push(body(
  "Each course below is defined by the fourteen points the brief requires: purpose, target learner, prerequisites, learning objectives, learning outcomes, modules, chapters, lessons, practical activities, exercises, assessments, projects, required knowledge from previous courses, and connections to future schools. Existing lesson titles are shown exactly as they appear in the registry; new lessons are marked. Nothing in this section is authored content — it is architecture: the shape each course must be filled into."));

for (const c of ALL) {
  B.push(h2(`5.${c.catalogNo} Course ${c.catalogNo} — ${c.title}`));
  B.push(body(`${c.subtitle}. Registry record: ${c.registryTitle} (${c.id}). ${c.id === "handbook" ? "Companion resource, not a course." : `Stage ${c.stage}, ${c.track} track, ${c.hours} hours, ${c.lessonCount} lessons (${c.existingLessons} existing, ${c.newLessons} new).`} Current status: ${c.status}.`, { bold: false }));
  B.push(h3("Purpose"));
  B.push(body(c.purpose));
  B.push(h3("Target learner"));
  B.push(body(c.targetLearner));
  B.push(h3("Prerequisites"));
  B.push(body(`${c.prereqNote} ${c.prereqs.length ? "Required before this course: " + c.prereqs.join(", ") + "." : "No course prerequisites."}`));
  B.push(h3("Learning objectives"));
  c.objectives.forEach(o => B.push(bullet(o)));
  B.push(h3("Learning outcomes"));
  c.outcomes.forEach(o => B.push(bullet(o)));
  B.push(h3("Modules, chapters and lessons"));
  if (c.modules.length === 0) {
    B.push(body(c.modulesNote));
  } else {
    B.push(caption(`Table ${c.catalogNo + 2}: ${c.id} — module and chapter architecture with lesson status`));
    const rows = [];
    for (const m of c.modules) {
      for (const ch of m.chapters) {
        ch.lessons.forEach((l, i) => rows.push([
          i === 0 ? m.title : "", i === 0 ? ch.title : "",
          (l.code ? l.code + " · " : "") + l.title,
          l.minutes + " min",
          statusLabel[l.status] || (l.status.startsWith("new (") ? "Carried over" : l.status),
        ]));
      }
    }
    B.push(makeTable(["Module", "Chapter", "Lesson", "Time", "Status"], rows, [20, 18, 42, 8, 12], { small: true }));
  }
  B.push(h3("Practical activities"));
  c.activities.forEach(a => B.push(bullet(a)));
  B.push(h3("Exercises"));
  B.push(body(c.exercises));
  B.push(h3("Assessments"));
  B.push(body(c.assessments));
  B.push(h3("Projects"));
  B.push(body(c.projects));
  B.push(h3("Required knowledge from previous courses"));
  c.requiredKnowledge.forEach(k => B.push(bullet(k)));
  B.push(h3("Connections to future schools"));
  c.connections.forEach(k => B.push(bullet(k)));
}

// ===== 6. Catalogue =====
B.push(h1("6. Course Catalogue"));
B.push(body(
  "The catalogue presents the school as a learner meets it: the order, the promise, the effort, and the status of each item. It is also delivered as a spreadsheet for filtering and planning. Existing catalogue items keep their registry identifiers; new items appear with their proposed identifiers."));
B.push(caption("Table 13: School A course catalogue (as designed)"));
B.push(makeTable(
  ["No.", "Code", "Course title", "Promise (one line)", "Lessons", "Hours", "Track", "Status"],
  ALL.map(c => {
    const promise = {
      lit1: "Use a computer with confidence and stay safe and recoverable",
      fm: "Everyday numbers, rebuilt from the ground up",
      algebra: "Letters, equations and curves, one honest step at a time",
      logic: "Say exactly what you mean, and know why you are right",
      ps: "A method for problems nobody has handed you before",
      graphs: "Connections between things, as mathematics",
      stat1: "Data, chance, and honest conclusions",
      linalg1: "Vectors and matrices: the language models speak",
      calc1: "How learning curves find their valley (optional)",
      handbook: "Where foundations meet real engineering problems",
    }[c.id];
    return [String(c.catalogNo), c.id, c.title, promise,
      c.id === "handbook" ? "—" : String(c.lessonCount),
      c.id === "handbook" ? "—" : String(c.hours),
      c.track, c.status.split(" (")[0]];
  }),
  [4, 8, 24, 30, 8, 7, 10, 9]));
B.push(body(
  "The orientation course (start) and the three electives (dlit1 Data Literacy, spr1 Spreadsheet Engineering, ct1 Computational Thinking) remain in the registry unchanged and appear in the platform catalogue as they do today; they are omitted from the ten-course table only because the brief's list defines the school's core."));

// ===== 7. Preservation and change register =====
B.push(h1("7. Preservation and Change Register"));
B.push(body(
  "This section is the contract with the existing platform: an explicit list of what is preserved, what is added, and the single relationship that changes. The implementation phase should be able to tick each line off against a database migration."));
B.push(h2("7.1 Preserved exactly (no changes)"));
[
  ["All 11 existing course records and identifiers", "start, lit1, fm, dlit1, spr1, algebra, ct1, logic, graphs, ps, stat1 keep their ids, stages, tracks and titles. Where a title is widened (for example 'Algebra Essentials' becomes 'Algebra: From Expressions to Quadratics'), the registry title is kept as an alias during transition, not overwritten."],
  ["All 25 live lessons, verbatim", "Every published lesson keeps its id, title, position and content. The 78 new lessons are additions; none replaces an existing lesson."],
  ["All 44 planned-syllabus lessons", "lit1's 11, dlit1's 8, spr1's 8, ct1's 9 and stat1's approved chapters are carried forward (stat1's redesign reuses five of its eight planned lessons as-is or split)."],
  ["All six companion books and the practical workbook", "The book layer and drill layer keep their roles; new lessons cite them rather than duplicating them."],
  ["All existing prerequisite edges inside School A", "start→lit1/fm, fm→algebra/dlit1/spr1, algebra→logic/ct1, logic→graphs, graphs→ps, ps→stat1 — untouched."],
  ["All existing cross-school gates except one", "stat1→ml1, fm→bus1, dlit1→bi1 and every School B–G edge not named below — untouched."],
  ["Assessment architecture", "Topic tests, the mock exam, lesson knowledge checks, the pass-mark convention (75%) and the hint-plus-solution exercise convention all continue."],
  ["Website design and application architecture", "This phase changes no page, component or route; course cards will reflect new content through the existing data pipeline only when lessons are authored."],
].forEach(([t, d]) => B.push(bullet(d, t)));
B.push(h2("7.2 Added by this design"));
[
  ["Two new courses", "linalg1 (Linear Algebra for AI, 13 lessons) and calc1 (Calculus for AI and Optimisation, 10 lessons, optional) — new registry records with full architecture defined in Section 5."],
  ["78 new lessons across eight courses", "lit1 +10, fm +7, algebra +6, logic +5, ps +7, graphs +7, stat1 +13, linalg1 +13, calc1 +10 — every one mapped to at least one brief topic in Appendix A."],
  ["Two new required edges", "algebra→linalg1 and algebra→calc1."],
  ["Two advisory edges", "linalg1→dl1 and linalg1→rag1 (School F): visible, recommended, unenforced."],
  ["One title clarification", "stat1's catalogue promise widens from 'Business Statistics & Estimation' to 'Probability and Statistics'; the registry title remains during transition."],
  ["Three handbook chapters (implementation phase)", "PE-1, PF-1 and P7-4 join the FDE Project Handbook's sixteen chapters, following the established twenty-section structure."],
].forEach(([t, d]) => B.push(bullet(d, t)));
B.push(h2("7.3 The one relationship change"));
B.push(body(
  "Replaced edge: ps → prog1 becomes algebra → prog1. Reason: the brief's second progression rule — programming entry must not require the whole School A chain. Migration shape: delete the [prog1, ps] prerequisite pair, insert [prog1, algebra]. Risk assessed: none downstream, because the AI gate is stat1 → ml1 and is untouched; the ps course loses no prerequisites of its own and keeps feeding stat1. This change is proposed here and applied only in the implementation phase, as a single reviewable migration."));

// ===== 8. Next phase =====
B.push(h1("8. From Architecture to Syllabuses"));
B.push(body(
  "This document finishes the architecture phase, as the brief requires. The next phase writes detailed syllabuses course by course, in the order the Round-12 audit recommended and this design confirms: first the registry changes (two new courses, one edge swap), then lit1's authoring (the school's only stage-1 teaching course), then fm's prerequisite gap lessons, then algebra's quadratics, then the rest in stage order. Each authoring round ends with the verification loop the platform already enforces: registry validation, seed regeneration, the full backend test suite, and a browser smoke check."));
B.push(body(
  "Authoring standards carry over unchanged from the audit's findings: the beginner-friendly house voice (14–17-word average sentences), the every-exercise-has-hint-and-solution rule, the every-quiz-answer-explained rule, and a new target the audit set — 1,800 to 2,500 words of teaching prose per lesson, worked examples included, so that a 30-minute lesson takes thirty minutes to read and work through. Detailed syllabuses for each course follow as separate deliverables in that phase; this document is their common ground."));

// ===== Appendices =====
B.push(h1("Appendix A — Brief Coverage Map"));
B.push(body(
  "Every topic the brief lists for each course, mapped to the lesson (or lessons) that will teach it. This map is machine-verified: each referenced lesson exists in the course architecture of Section 5, and every one of the brief's topics has at least one entry. It is the acceptance test for the authoring phase."));
let tno = 0;
for (const [cid, rows] of Object.entries(COVERAGE)) {
  const c = ALL.find(x => x.id === cid);
  B.push(h2(`A.${ALL.findIndex(x => x.id === cid) + 1} ${c.title} (${cid}) — ${rows.length} brief topics`));
  B.push(makeTable(["Brief topic", "Taught by lesson(s)"],
    rows.map(([topic, refs]) => [topic, refs.split(";").map(s => s.trim()).join("\n")]),
    [30, 70], { small: true }));
  tno += rows.length;
}
B.push(body(`Total: ${tno} brief topics, all mapped.`));

B.push(h1("Appendix B — Verification of This Design"));
B.push(bullet(
  "Source of truth: the design data files (scripts/curriculum_data/school_a_master.js and school_a_topic_coverage.js) were verified programmatically — lesson counts, status counts and hours per course match the declared fields; all 24 live lesson titles match the registry verbatim; all 116 brief topics map to existing lessons; totals: 116 lessons across the ten courses (38 existing + 78 new), 119 lessons school-wide with Start Here, 223 guided hours."));
B.push(bullet(
  "Audit continuity: every preservation rule in Section 7 traces to a Round-12 audit finding; the change register is complete — one edge replaced, two courses and five edges added, nothing deleted."));
B.push(bullet(
  "Figures: the dependency map and progression diagram were generated from the same data files, so the figures cannot disagree with the tables in this document. Full-resolution PNGs are delivered alongside this document."));
B.push(bullet(
  "Restrictions honoured: no existing content was modified, no lessons overwritten, no duplicate courses created, no website or architecture changes made — this deliverable is a document plus design data only."));

// ---------- footers/headers ----------
const footer = () => new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
  children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "808080", font: EN })] })] });
const bodyHeader = new Header({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: "School A Master Curriculum — FDE Academy", size: 18, color: "808080", font: EN })] })] });

const DOC_TITLE = "School A Master Curriculum";
const doc = new Document({
  styles: {
    default: {
      document: { run: { font: EN, size: 22, color: "26313A" }, paragraph: { spacing: { line: 312 } } },
      heading1: { run: { font: EN, size: 32, bold: true, color: P.primary },
        paragraph: { spacing: { before: 360, after: 160, line: 312 }, outlineLevel: 0 } },
      heading2: { run: { font: EN, size: 26, bold: true, color: INK },
        paragraph: { spacing: { before: 260, after: 120, line: 312 }, outlineLevel: 1 } },
      heading3: { run: { font: EN, size: 23, bold: true, color: INK },
        paragraph: { spacing: { before: 200, after: 100, line: 312 }, outlineLevel: 2 } },
    },
  },
  sections: [
    { properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, bottom: 0, left: 0, right: 0 } } },
      children: buildCoverR1({
        title: DOC_TITLE,
        subtitle: "School A — Mathematics and Digital Foundations: courses, dependency map, learning progression and catalogue",
        englishLabel: "FDE ACADEMY",
        metaLines: [
          "School A — Mathematics and Digital Foundations",
          "Phase: curriculum architecture (precedes detailed syllabuses)",
          "Basis: Round-12 content audit + the existing curriculum registry",
          "Date: 1 December 2026 · Version 1.0",
        ],
        footerLeft: "FDE Academy — Internal curriculum document",
        footerRight: "Design only · no platform changes in this phase",
      }) },
    { properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: { width: 11906, height: 16838 },
          margin: { top: 1440, bottom: 1440, left: 1701, right: 1417 },
          pageNumbers: { start: 1, formatType: NumberFormat.UPPER_ROMAN } } },
      footers: { default: footer() },
      children: [
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 480, after: 360 },
          children: [new TextRun({ text: "Table of Contents", bold: true, size: 32,
            font: { eastAsia: "SimHei", ascii: "Times New Roman" } })] }),
        new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-3" }),
        new Paragraph({ spacing: { before: 200 },
          children: [new TextRun({
            text: "Note: This Table of Contents is generated via field codes. To ensure page number accuracy after editing, please right-click the TOC and select \"Update Field.\"",
            italics: true, size: 18, color: "888888", font: EN })] }),
        // no trailing PageBreak: body is its own NEXT_PAGE section
      ] },
    { properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: { width: 11906, height: 16838 },
          margin: { top: 1440, bottom: 1440, left: 1701, right: 1417 },
          pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } } },
      headers: { default: bodyHeader },
      footers: { default: footer() },
      children: B },
  ],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(OUT, buf);
  console.log("written:", OUT, buf.length, "bytes");
});
