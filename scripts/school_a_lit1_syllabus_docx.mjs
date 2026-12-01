// scripts/school_a_lit1_syllabus_docx.mjs — Course 1 detailed syllabus (docx).
// PROMPT 3 deliverable for lit1 (Computer Literacy and Digital Fundamentals).
// Structure per PROMPT 3: course introduction, learning information, complete
// module structure, detailed chapter syllabus (11 elements each), lesson
// breakdown, practical and assessment structure, prerequisite checking,
// quality compliance. Data: scripts/curriculum_data/school_a_lit1_syllabus.js
// (machine-verified against the Round-13 master curriculum).
// docx skill: R1 cover, WM-1 palette, 3-section architecture (cover / TOC / body).
import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, PageNumber, NumberFormat, AlignmentType, HeadingLevel,
  WidthType, BorderStyle, ShadingType, TableLayoutType, SectionType,
  TableOfContents,
} from "docx";
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const S = require("/home/z/my-project/scripts/curriculum_data/school_a_lit1_syllabus.js");

const OUT = "/home/z/my-project/download/FDE_Academy_School_A_C1_Computer_Literacy_Syllabus.docx";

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

// ---------- design-system helpers (skill code, English-width variant) ----------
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
  const charWidth = pt => pt * 10;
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
function multiLineCell(lines) {
  return lines.map((t, i) => new Paragraph({
    spacing: { line: 276, after: i < lines.length - 1 ? 40 : 0 },
    children: [new TextRun({ text: t, size: 18, color: "26313A", font: EN })] }));
}

// ---------- assemble body ----------
const B = [];
const C = S.course;

// ===== 1. Course introduction =====
B.push(h1("1. Course Introduction"));
B.push(h2("1.1 What this course is about"));
S.intro.about.forEach(p => B.push(body(p)));
B.push(h2("1.2 Why the subject matters"));
S.intro.whyItMatters.forEach(p => B.push(body(p)));
B.push(h2("1.3 Where it is used"));
S.intro.whereUsed.forEach(p => B.push(body(p)));
B.push(h2("1.4 Why an aspiring engineer needs it"));
S.intro.whyEngineer.forEach(p => B.push(body(p)));

// ===== 2. Learning information =====
B.push(h1("2. Learning Information"));
B.push(h2("2.1 Target learner"));
B.push(body(S.learningInfo.targetLearner));
B.push(h2("2.2 Prerequisites"));
B.push(body(S.learningInfo.prerequisites));
B.push(h2("2.3 Course objectives"));
S.learningInfo.objectives.forEach(o => B.push(bullet(o)));
B.push(h2("2.4 Expected learning outcomes"));
S.learningInfo.outcomes.forEach(o => B.push(bullet(o)));
B.push(h2("2.5 Required tools and materials"));
S.learningInfo.tools.forEach(t => B.push(bullet(t)));
B.push(h2("2.6 Estimated learning effort"));
B.push(caption("Table 1: Where the 40 guided hours go"));
B.push(makeTable(["Activity", "Hours"],
  [...S.learningInfo.effort.map(([a, h]) => [a, h.toFixed(1)]), ["Total", S.learningInfo.effortTotal.toFixed(1)]],
  [80, 20]));
B.push(body(S.learningInfo.effortNote));

// ===== 3. Complete module structure =====
B.push(h1("3. Complete Module Structure"));
B.push(body(`The course is organised into ${C.modules} modules and ${C.chapters} chapters containing ${C.lessons} lessons. Modules are the large steps; chapters are the weekly units; lessons are the 30-minute sittings. The table shows the whole structure at a glance; each module is then specified in full.`));
B.push(caption("Table 2: The course at a glance — modules, chapters, lessons"));
B.push(makeTable(["Module", "Title", "Chapters", "Lessons", "Theme"],
  S.modules.map(m => [`Module ${m.no}`, m.title,
    m.chapters.map(c => `Ch. ${c}`).join(", "),
    String(S.lessons.filter(l => m.chapters.includes(l.ch)).length),
    m.introduction.split(".")[0] + "."]),
  [11, 22, 18, 10, 39], { small: true }));
for (const m of S.modules) {
  B.push(h2(`3.${m.no} Module ${m.no} — ${m.title}`));
  B.push(h3("Module introduction"));
  B.push(body(m.introduction));
  B.push(h3("Learning objectives"));
  m.objectives.forEach(o => B.push(bullet(o)));
  B.push(h3("Chapters included"));
  m.chapters.forEach(cn => {
    const ch = S.chapters.find(c => c.no === cn);
    B.push(bullet(`Chapter ${ch.no}: ${ch.title}`, `Chapter ${ch.no}`));
  });
  B.push(h3("Expected skills"));
  m.expectedSkills.forEach(o => B.push(bullet(o)));
}

// ===== 4. Detailed chapter syllabus =====
B.push(h1("4. Detailed Chapter Syllabus"));
B.push(body(`Each of the eight chapters is specified below by its eleven design elements: purpose, topics and subtopics, important terminology, concepts requiring special attention, everyday examples, worked examples required, practical activities, exercises (guided and independent), and revision requirements. Together these elements are the contract for the textbook chapters that follow in the authoring phase.`));
for (const ch of S.chapters) {
  B.push(h2(`4.${ch.no} Chapter ${ch.no} — ${ch.title}`));
  B.push(h3("Purpose"));
  B.push(body(ch.purpose));
  B.push(h3("Topics and subtopics"));
  B.push(caption(`Table ${ch.no + 2}: Chapter ${ch.no} topics with subtopics`));
  B.push(new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: P.table.accentLine },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: P.table.accentLine },
      left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: P.table.innerLine },
      insideVertical: { style: BorderStyle.NONE },
    },
    rows: [
      new TableRow({
        tableHeader: true, cantSplit: true,
        children: ["Topic", "Subtopics"].map((text, i) => new TableCell({
          children: [new Paragraph({ spacing: { line: 276 },
            children: [new TextRun({ text, bold: true, size: 18, color: P.table.headerText, font: EN })] })],
          shading: { type: ShadingType.CLEAR, fill: P.table.headerBg },
          margins: { top: 70, bottom: 70, left: 110, right: 110 },
          width: { size: i === 0 ? 30 : 70, type: WidthType.PERCENTAGE },
        })),
      }),
      ...ch.topics.map((t, ti) => new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            children: [new Paragraph({ spacing: { line: 276 },
              children: [new TextRun({ text: t, size: 18, color: "26313A", font: EN })] })],
            shading: ti % 2 === 1 ? { type: ShadingType.CLEAR, fill: P.table.surface } : undefined,
            margins: { top: 60, bottom: 60, left: 110, right: 110 },
            width: { size: 30, type: WidthType.PERCENTAGE },
          }),
          new TableCell({
            children: ch.subtopics[t].map((st, i) => new Paragraph({
              spacing: { line: 276, after: i < ch.subtopics[t].length - 1 ? 40 : 0 },
              children: [new TextRun({ text: "• " + st, size: 18, color: "26313A", font: EN })] })),
            shading: ti % 2 === 1 ? { type: ShadingType.CLEAR, fill: P.table.surface } : undefined,
            margins: { top: 60, bottom: 60, left: 110, right: 110 },
            width: { size: 70, type: WidthType.PERCENTAGE },
          }),
        ],
      })),
    ],
  }));
  B.push(h3("Important terminology"));
  B.push(caption(`Table ${ch.no + 10}: Chapter ${ch.no} terminology for the glossary`));
  B.push(makeTable(["Term", "Plain-words definition"], ch.terminology, [26, 74], { small: true }));
  if (ch.terminologyNotes) B.push(body(ch.terminologyNotes));
  B.push(h3("Concepts requiring special attention"));
  ch.specialAttention.forEach(a => B.push(bullet(a)));
  B.push(h3("Everyday examples to use"));
  ch.everydayExamples.forEach(a => B.push(bullet(a)));
  B.push(h3("Worked examples required"));
  ch.workedExamples.forEach(a => B.push(bullet(a)));
  B.push(h3("Practical activities"));
  ch.practicalActivities.forEach(a => B.push(bullet(a)));
  B.push(h3("Exercises"));
  B.push(body("Guided exercises (with hint and full solution, house style):"));
  ch.exercises.guided.forEach(a => B.push(bullet(a)));
  B.push(body("Independent exercises (hint in brackets; full solutions at chapter end):"));
  ch.exercises.independent.forEach(a => B.push(bullet(a)));
  B.push(h3("Revision requirements"));
  ch.revision.forEach(a => B.push(bullet(a)));
}

// ===== 5. Lesson breakdown =====
B.push(h1("5. Lesson Breakdown"));
B.push(body(`The ${C.lessons} lessons follow the master curriculum's order and titles exactly. Each lesson has one clear learning purpose and builds on the lessons before it; the prerequisite column names what each lesson assumes, so an author can see the chain at a glance.`));
B.push(caption("Table 19: The 21 lessons, their purposes and their immediate prerequisites"));
{
  const rows = S.lessons.map(l => {
    const ch = S.chapters.find(c => c.no === l.ch);
    return [String(l.no), `Ch. ${l.ch}`, l.title, l.purpose, l.prior];
  });
  B.push(makeTable(["No.", "Ch.", "Lesson title", "Learning purpose", "Assumes"], rows,
    [5, 7, 22, 44, 22], { small: true }));
}
B.push(body("Sequencing note: within each chapter the lessons move from model to practice — first the mental picture, then the hands-on skill, then the habit that keeps it. Lesson 1 must exist before anything else, and the two Chapter 8 lessons deliberately come last so that every command typed in the terminal is a command the learner has already performed with a mouse."));

// ===== 6. Practical and assessment structure =====
B.push(h1("6. Practical and Assessment Structure"));
B.push(h2("6.1 Guided practice"));
B.push(body(S.assessment.guidedPractice));
B.push(h2("6.2 Independent exercises"));
B.push(body(S.assessment.independentExercises));
B.push(h2("6.3 Chapter assessments"));
B.push(body(S.assessment.chapterAssessments));
B.push(h2("6.4 Module assessments"));
B.push(body(S.assessment.moduleAssessments));
B.push(h2("6.5 Practical tasks"));
S.assessment.practicalTasks.forEach(t => B.push(bullet(t)));
B.push(h2("6.6 Final course assessment"));
B.push(body(S.assessment.finalAssessment));
B.push(h2("6.7 Final project"));
B.push(body(S.assessment.finalProject));
B.push(body(S.assessment.rubricNote));

// ===== 7. Prerequisite checking =====
B.push(h1("7. Prerequisite Checking"));
B.push(body(S.prerequisiteChecking.philosophy));
B.push(caption("Table 20: Readiness gates — what is checked before each chapter begins"));
B.push(makeTable(["Gate (before)", "Requires", "The check"],
  S.prerequisiteChecking.gates.map(g => [g.before, g.requires, g.check]),
  [24, 30, 46], { small: true }));
B.push(h2("7.1 Topics needing revision from earlier courses"));
S.prerequisiteChecking.revisionFromEarlier.forEach(t => B.push(bullet(t)));

// ===== 8. Quality compliance =====
B.push(h1("8. Quality Compliance"));
B.push(body("The five quality rules of the syllabus brief are answered point by point; each names the concrete mechanism in this syllabus that satisfies it, so a reviewer can check the claim against the chapters above."));
B.push(bullet(S.quality.noSkippedFoundations, "Do not skip foundational concepts"));
B.push(bullet(S.quality.noUnexplainedSymbols, "Do not introduce advanced symbols without explanation"));
B.push(bullet(S.quality.noDuplicateChapters, "Avoid duplicate chapters"));
B.push(bullet(S.quality.noVagueHeadings, "Do not use vague chapter headings"));
B.push(bullet(S.quality.supportsTextbook, "Ensure the syllabus can support a complete textbook"));
B.push(body("This syllabus deliberately stops here, as the brief requires: it is the complete design of the course, not the textbook itself. Content authoring — writing the 21 lessons at the academy's house standards (every exercise with hint and full solution, every quiz answer explained, 1,800–2,500 words of teaching prose per lesson) — begins only after this syllabus is approved, one chapter at a time, in the order the readiness gates define."));

// ---------- footers/headers ----------
const footer = () => new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
  children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "808080", font: EN })] })] });
const bodyHeader = new Header({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: "Course 1 Detailed Syllabus — Computer Literacy and Digital Fundamentals · FDE Academy", size: 18, color: "808080", font: EN })] })] });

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
        title: "Course 1 — Computer Literacy and Digital Fundamentals",
        subtitle: "Detailed course syllabus · 4 modules · 8 chapters · 21 lessons · 40 guided hours",
        englishLabel: "FDE ACADEMY · SCHOOL A",
        metaLines: [
          "School A — Mathematics and Digital Foundations · Course 1 of 10",
          "Basis: the approved School A Master Curriculum (Round 13)",
          "Learner: absolute beginner — very easy English throughout",
          "Date: 1 December 2026 · Version 1.0 · Syllabus phase (precedes authoring)",
        ],
        footerLeft: "FDE Academy — Internal curriculum document",
        footerRight: "Syllabus only · no content authored in this phase",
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
