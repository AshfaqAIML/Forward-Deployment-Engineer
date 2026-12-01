// scripts/school_a_audit_report.mjs — School A Content Audit Report (docx-js).
// READ-ONLY audit of existing content; this generator writes only the report.
// Follows docx skill: R1 cover recipe, WM-1 palette, 3-section architecture
// (cover / front matter with TOC / body), report scene Template E structure
// mapped onto the user's 8-part deliverable spec.
import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  ImageRun, PageBreak, Header, Footer, PageNumber, NumberFormat,
  AlignmentType, HeadingLevel, WidthType, BorderStyle, ShadingType,
  TableLayoutType, SectionType, TableOfContents,
} from "docx";
import fs from "node:fs";

const AUDIT = JSON.parse(fs.readFileSync("/tmp/school_a_audit.json", "utf8"));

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

// ---------- design-system helpers (mandatory) ----------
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
    if (breakAt === -1) {
      breakAt = charsPerLine;
      const prev = remaining[breakAt - 1], next = remaining[breakAt];
      if (prev && next && !breakAfter.has(prev) && !breakAfter.has(next) &&
          /[\u4e00-\u9fff]/.test(prev) && /[\u4e00-\u9fff]/.test(next)) breakAt -= 1;
    }
    lines.push(remaining.slice(0, breakAt).trim());
    remaining = remaining.slice(breakAt).trim();
  }
  if (remaining) lines.push(remaining);
  if (lines.length > 1 && lines[lines.length - 1].length <= 2) {
    const last = lines.pop();
    lines[lines.length - 1] += last;
  }
  return lines;
}
function calcTitleLayout(title, maxWidthTwips, preferredPt = 40, minPt = 24) {
  // English title: average char width ~pt*10 twips (narrower than CJK pt*20)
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
          metaLineCount = 0, fixedHeight = 800, pageHeight = 16838,
          marginTop = 0, marginBottom = 0 } = params;
  const SAFETY = 1200;
  const usableHeight = pageHeight - marginTop - marginBottom - SAFETY;
  const titleHeight = titleLineCount * (titlePt * 23 + 200);
  const subtitleHeight = hasSubtitle ? (12 * 23 + 600) : 0;
  const englishLabelHeight = hasEnglishLabel ? (9 * 23 + 600) : 0;
  const metaHeight = metaLineCount * (10 * 23 + 100);
  const implicitParaHeight = 3 * 300;
  const contentHeight = titleHeight + subtitleHeight + englishLabelHeight + metaHeight + fixedHeight + implicitParaHeight;
  const remainingSpace = usableHeight - contentHeight;
  const safeRemaining = Math.max(remainingSpace, 400);
  const FOOTER_MIN = 800;
  const rawTop = Math.floor(safeRemaining * 0.45);
  const rawBottom = Math.floor(safeRemaining * 0.45);
  const bottomSpacing = Math.max(rawBottom, FOOTER_MIN);
  const topSpacing = Math.max(rawTop - Math.max(0, FOOTER_MIN - rawBottom), 400);
  const midSpacing = Math.max(safeRemaining - topSpacing - bottomSpacing, 0);
  return { topSpacing, midSpacing, bottomSpacing };
}

// ---------- R1 cover (light-bg variant per WM-1) ----------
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
        shading: { type: ShadingType.CLEAR, fill: P.bg }, borders: noBorders,
        children,
      })],
    })],
  })];
}

// ---------- body helpers ----------
const safeText = (v, ph) => (v === undefined || v === null || v === "" || String(v) === "NaN" || String(v) === "undefined")
  ? (ph || "【Please fill in】") : String(v);
const EN = { ascii: "Calibri", eastAsia: "Microsoft YaHei" };

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 160, line: 312 },
    children: [new TextRun({ text: safeText(text), bold: true, size: 32, color: P.primary, font: EN })],
  });
}
function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 260, after: 120, line: 312 },
    children: [new TextRun({ text: safeText(text), bold: true, size: 26, color: INK, font: EN })],
  });
}
function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 100, line: 312 },
    children: [new TextRun({ text: safeText(text), bold: true, size: 23, color: INK, font: EN })],
  });
}
function body(text, opts = {}) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { line: 312, after: 120 },
    children: [new TextRun({ text: safeText(text), size: 22, color: "26313A", font: EN, bold: !!opts.bold })],
  });
}
function bullet(text, bold0) {
  const runs = [];
  if (bold0) {
    runs.push(new TextRun({ text: safeText(bold0), bold: true, size: 22, color: "26313A", font: EN }));
    runs.push(new TextRun({ text: " — " + safeText(text), size: 22, color: "26313A", font: EN }));
  } else {
    runs.push(new TextRun({ text: safeText(text), size: 22, color: "26313A", font: EN }));
  }
  return new Paragraph({ bullet: { level: 0 }, spacing: { line: 312, after: 80 }, children: runs });
}
function caption(text) {
  return new Paragraph({
    keepNext: true, spacing: { before: 160, after: 80 },
    children: [new TextRun({ text: safeText(text), bold: true, size: 20, color: "5A6570", font: EN })],
  });
}
function makeTable(headers, rows, widths) {
  const headerRow = new TableRow({
    tableHeader: true, cantSplit: true,
    children: headers.map((text, i) => new TableCell({
      children: [new Paragraph({ spacing: { line: 276 }, children: [new TextRun({ text: safeText(text), bold: true, size: 19, color: P.table.headerText, font: EN })] })],
      shading: { type: ShadingType.CLEAR, fill: P.table.headerBg },
      margins: { top: 70, bottom: 70, left: 110, right: 110 },
      width: { size: widths[i], type: WidthType.PERCENTAGE },
    })),
  });
  const dataRows = rows.map((r, ri) => new TableRow({
    cantSplit: true,
    children: r.map((cell, i) => new TableCell({
      children: [new Paragraph({ spacing: { line: 276 }, children: [new TextRun({ text: safeText(cell), size: 19, color: "26313A", font: EN })] })],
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
  // dimensions fixed by the chart script (1393x612 / 1393x884 at dpi 170)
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

// ---------- derived audit numbers ----------
const byId = Object.fromEntries(AUDIT.schoolA.map(c => [c.id, c]));
const ORDER = ["start", "lit1", "fm", "dlit1", "spr1", "algebra", "ct1", "logic", "graphs", "ps", "stat1"];
const liveIds = AUDIT.schoolA.filter(c => c.status === "live").map(c => c.id);
const totalLiveLessons = AUDIT.schoolA.reduce((n, c) => n + c.lessons.length, 0);
const totalLiveMinutes = AUDIT.schoolA.reduce((n, c) => n + c.lessons.reduce((s, l) => s + l.minutes, 0), 0);
const allWords = AUDIT.schoolA.flatMap(c => c.lessons.map(l => l.words));
const meanWords = Math.round(allWords.reduce((a, b) => a + b, 0) / Math.max(1, allWords.length));
const minL = allWords.length ? Math.min(...allWords) : 0, maxL = allWords.length ? Math.max(...allWords) : 0;
const totalEx = AUDIT.schoolA.reduce((n, c) => n + c.lessons.reduce((s, l) => s + l.exercises, 0), 0);
const totalQuiz = AUDIT.schoolA.reduce((n, c) => n + c.lessons.reduce((s, l) => s + l.quizQuestions, 0), 0);

const DOC_TITLE = "School A Content Audit Report";

// ---------- section 2 content: per-course tables ----------
function courseRow(c) {
  const lessons = c.lessons.length;
  const mins = c.lessons.reduce((s, l) => s + l.minutes, 0);
  const ex = c.lessons.reduce((s, l) => s + l.exercises, 0);
  const qz = c.lessons.reduce((s, l) => s + l.quizQuestions, 0);
  const status = c.status === "live" ? "Live" : "Planned";
  return [c.id, c.title, `Stage ${c.stageN}`, status,
          lessons ? String(lessons) : "0", lessons ? String(mins) : "—",
          lessons ? String(ex) : "—", lessons ? String(qz) : "—"];
}

// ---------- build the document ----------
const pgSize = { width: 11906, height: 16838 };
const pgMargin = { top: 1440, bottom: 1440, left: 1701, right: 1417 };

const bodyChildren = [];

// ===== 1. Executive summary =====
bodyChildren.push(h1("1. Executive Summary"));
bodyChildren.push(body(
  "This report audits the real teaching content of School A — Mathematics and Digital Foundations — as it exists " +
  "today in the FDE Academy codebase, database seed, curriculum source files and companion books. The audit " +
  "inspected every course record, chapter, lesson, exercise, quiz, book, lab and project registered against the " +
  "school, and measured the written depth of every live lesson. No content was modified, deleted or created."));
bodyChildren.push(body(
  `The headline finding is a two-sided picture. On one side, the school's structure is strong: eleven registered ` +
  `courses, a validated prerequisite graph, six companion books, two Level-1 projects and an assessment ladder that ` +
  `runs from lesson knowledge checks to a 12-question mock exam. On the other side, teaching depth is thin: the ` +
  `${totalLiveLessons} live lessons carry on average only ${meanWords} words of teaching prose each, several core ` +
  `topics (probability, quadratics in lessons, order of operations, unit conversion) are missing from the lesson ` +
  `layer even though some exist in the companion books, and five of the ten proposed courses exist only as approved ` +
  `syllabi. The school is therefore best described as structurally complete but pedagogically shallow: it is ready ` +
  `to be filled, and this report defines exactly what to fill first.`));
bodyChildren.push(body(
  "Classification summary: one course is complete for its narrow scope (Start Here); five live courses require " +
  "revision for depth (Foundation Mathematics, Algebra, Logic & Proof, Graphs & Networks, Problem Solving); five " +
  "proposed courses are not yet created but have complete approved syllabi (Computer Literacy, Data Literacy, " +
  "Spreadsheet Engineering, Computational Thinking, Business Statistics); and two proposed courses — Linear Algebra " +
  "for AI and Calculus for AI and Optimisation — do not exist in the registry in any form. The recommended creation " +
  "order at the end of this report sequences all work by learner impact and prerequisite safety."));

// ===== 2. Existing courses =====
bodyChildren.push(h1("2. Existing Courses and Registry State"));
bodyChildren.push(body(
  "The curriculum registry (scripts/web/data1.js, mirrored into the database seed) is the single source of truth " +
  "for what exists. School A currently spans stages 1–5 and holds eleven course records: six live (published " +
  "lessons exist and are tracked by the backend) and five planned (complete syllabus, no lessons yet — hidden from " +
  "students by design). The user-facing catalogue lists six of these as the school's foundation courses; the " +
  "remaining five are registry entries created in the Round-11 architecture work."));
bodyChildren.push(caption("Table 1: School A course inventory (registry state, verified " +
  `${new Date().toISOString().slice(0, 10)})`));
bodyChildren.push(makeTable(
  ["Code", "Course title", "Stage", "Status", "Lessons", "Minutes", "Exercises", "Quiz Qs"],
  ORDER.map(id => courseRow(byId[id])),
  [8, 34, 9, 11, 10, 10, 9, 9]));
bodyChildren.push(body(
  `Reading the table honestly: ${totalLiveLessons} live lessons totalling ${Math.round(totalLiveMinutes / 60 * 10) / 10} guided hours ` +
  `sit against 69 planned lessons across the five planned courses. Every live lesson carries exactly one practical ` +
  `exercise with both a hint and a full solution, and every quiz question explains its answer (the "why" field) — ` +
  `this is unusually disciplined for generated content and worth preserving as the house style in all new lessons.`));
bodyChildren.push(...figure("/tmp/school_a_fig1.png", 560,
  "Figure 1: Live (published) versus planned lessons per course — the five planned courses hold 69 future lessons.",
  [1393, 612]));

// ===== 3. Existing lessons and chapters =====
bodyChildren.push(h1("3. Existing Lessons, Chapters and Their Content"));
bodyChildren.push(body(
  "Each live course is organised as modules → chapters → lessons; lessons are the unit of teaching, and each one " +
  "carries structured content blocks (prose, worked steps, interactive widgets, tables, one exercise, a knowledge " +
  "check). The full lesson-by-lesson inventory follows, with the module and chapter each lesson belongs to."));
for (const id of ["start", "fm", "algebra", "logic", "graphs", "ps"]) {
  const c = byId[id];
  bodyChildren.push(h2(`${c.title} (${c.id}) — ${c.lessons.length} lessons, ${c.lessons.reduce((s, l) => s + l.minutes, 0)} minutes`));
  bodyChildren.push(makeTable(
    ["Lesson", "Module / Chapter", "Min", "Words", "Blocks"],
    c.lessons.map(l => [l.id + " — " + l.title, l.module + " / " + l.chapter, String(l.minutes), String(l.words),
      Object.entries(l.blockTypes).map(([k, v]) => k + "×" + v).join(" ")]),
    [30, 32, 7, 9, 22]));
}
bodyChildren.push(body(
  "Content quality at lesson level is consistent: no lesson is empty, every lesson states objectives, uses at " +
  "least two explanation blocks plus one interactive element, and ends with a quiz whose every question carries an " +
  "explained answer. The weakness is volume of explanation, quantified in Section 5."));

// ===== 4. Content completeness =====
bodyChildren.push(h1("4. Content Completeness Classification"));
bodyChildren.push(body(
  "The five classifications requested are applied to each of the ten proposed courses, plus the one extra " +
  "registry course (Start Here) and two unplanned-but-registered electives. A course is judged complete only when " +
  "its lessons, exercises, answers, quizzes and practical activities all exist and match its syllabus — a website " +
  "card alone never counts, per the audit rules."));
bodyChildren.push(caption("Table 2: Completeness classification of the proposed School A courses"));
bodyChildren.push(makeTable(
  ["Proposed course", "Exists as", "Classification", "Basis"],
  [
    ["1. Computer Literacy and Digital Fundamentals", "Registry course (lit1), stage 1, planned", "Not yet created",
     "Complete 25-hour syllabus with 11 planned lessons exists; zero lessons, exercises or quizzes authored."],
    ["2. Foundation Mathematics", "Registry course (fm), stage 2, live", "Requires revision (partially complete)",
     "6 lessons, 6 exercises, 18 quiz Qs, topic test, 61-page book all exist; missing order of operations, negative numbers, unit conversion and rounding as explicit lessons; lessons are thin for a 25-minute target."],
    ["3. Algebra: From Expressions to Quadratics", "Registry course (algebra), stage 3, live", "Requires revision (partially complete)",
     "4 lessons live but stop at straight-line graphs; quadratics exist only in the 72-page companion book (chapters 6–7), not in lessons; title promises more than lessons deliver."],
    ["4. Logic, Sets and Proof", "Registry course (logic), stage 4, live", "Requires revision (partially complete)",
     "4 lessons cover statements, connectives, if-then, direct proof, cases, quantifiers; sets/Venn depth exists in the companion book but only one lesson touches sets; no lesson on proof by contradiction."],
    ["5. Mathematical Problem Solving", "Registry course (ps), stage 5, live", "Requires revision (partially complete)",
     "4 lessons teach the four-step method, underspecified problems, Fermi estimation and tables/charts; sound but brief; no lesson on choosing representations or error budgets."],
    ["6. Graphs and Networks", "Registry course (graphs), stage 5, live", "Requires revision (partially complete)",
     "4 lessons: modelling, shortest paths, connectivity, flows; no lesson on trees/minimum spanning trees or Euler paths, both standard for network thinking and both absent from the book as well."],
    ["7. Probability and Statistics", "Split across two registry courses", "Not yet created",
     "stat1 (Business Statistics & Estimation, stage 5, planned, 20 h) covers statistics half with an 8-lesson syllabus; the probability half has no course, no syllabus and no lesson anywhere in School A."],
    ["8. Linear Algebra for AI", "Nothing in the registry", "Not yet created",
     "No course record, no syllabus, no lesson; vectors and matrices appear only as passing words inside later schools' courses; the deepest gap for the AI-bound learner."],
    ["9. Calculus for AI and Optimisation (optional)", "Nothing in the registry", "Not yet created (optional)",
     "No course record, no syllabus; acceptable as optional, but should be registered as a planned elective before School F courses reference gradients."],
    ["10. FDE Project Handbook", "Companion resource, not a course", "Requires revision (content exists)",
     "26,000-word handbook with 16 project chapters and evaluation rubrics exists; but it predates the Round-11 expansion: the 3 new projects (PE-1 dashboard, PF-1 churn sprint, P7-4 ten-checkpoint capstone) are absent from it."],
    ["(extra) Start Here: Study Skills & Orientation", "Registry course (start), stage 1, live", "Complete for its scope",
     "3 lessons, 9 quiz Qs, all explanations present; scope is deliberately narrow (orientation), and it fully covers that scope."],
    ["(extra, elective) Data Literacy (dlit1) / Spreadsheet Engineering (spr1)", "Registry courses, planned", "Not yet created",
     "Round-11 electives with approved 15 h / 18 h syllabi; no lessons yet. They complement, not duplicate, the proposed list."],
  ],
  [22, 20, 15, 43]));
bodyChildren.push(body(
  "One structural note the classification exposes: the proposed list's course 7 (Probability and Statistics) is " +
  "currently half-present — statistics has a planned course, probability has nothing — and course 10 (FDE Project " +
  "Handbook) is a resource, not a course, and needs a registration decision rather than authoring from scratch. " +
  "These are the two mismatches between the proposed architecture and the registry that any creation plan must " +
  "resolve first."));

// ===== 5. beginner-friendliness =====
bodyChildren.push(h1("5. Beginner-Friendliness Findings"));
bodyChildren.push(body(
  "Language quality was measured across all " + totalLiveLessons + " live lessons (average sentence length, share of " +
  "sentences over 25 words, average word length) and verified by reading lesson openings. The findings are " +
  "strongly positive on clarity of language and weak on volume of explanation."));
bodyChildren.push(caption("Table 3: Readability of live course prose (target learner: high-school level or less)"));
bodyChildren.push(makeTable(
  ["Course", "Words", "Avg sentence", "Sentences > 25 words", "Verdict"],
  AUDIT.schoolA.filter(c => c.lessons.length).map(c => [
    c.title, String(c.courseReadability.words),
    c.courseReadability.avgSentenceWords + " words",
    c.courseReadability.pctSentencesOver25 + "%",
    c.courseReadability.avgSentenceWords <= 18 && c.courseReadability.pctSentencesOver25 <= 20
      ? "Suitable for beginners" : "Needs shorter sentences",
  ]),
  [30, 10, 15, 18, 27]));
bodyChildren.push(body(
  `Three findings matter. First, sentence-level language is genuinely beginner-friendly: averages run 14.8–17.7 ` +
  `words per sentence, only 7–18% of sentences exceed 25 words, vocabulary stays concrete (rolls, crates, stalls, ` +
  `routes), and every technical term is introduced in plain words before use — the house style works. Second, ` +
  `lesson depth is the real problem: live lessons average ${meanWords} words of teaching prose (range ${minL}–${maxL} ` +
  `words). A 25–30 minute lesson needs roughly 2,000–3,000 words of explanation plus worked examples; the current ` +
  `lessons would finish reading in under five minutes. The widgets and exercises partly compensate interactively, ` +
  `but a learner who reads only the prose will not meet the topic often enough to retain it. Third, dependencies on ` +
  `unwritten background are rare but real: Lesson al-3 (solving linear equations) has only 57 words of prose and ` +
  `implicitly assumes comfort with negative-number arithmetic, which no lesson teaches.`));
bodyChildren.push(...figure("/tmp/school_a_fig2.png", 560,
  `Figure 2: Teaching prose per live lesson — the mean is ${meanWords} words against a 2,000–3,000-word target for the stated lesson minutes.`,
  [1393, 884]));

// ===== 6. missing topics =====
bodyChildren.push(h1("6. Missing Topics and Missing Prerequisites"));
bodyChildren.push(body(
  "Topic coverage was tested by searching the live lesson layer, the planned syllabi and the companion books for " +
  "each core School A concept. The table lists every gap that matters for the target learner, where (if anywhere) " +
  "the topic currently lives, and which course should own it."));
bodyChildren.push(caption("Table 4: Missing or misplaced topics with recommended ownership"));
bodyChildren.push(makeTable(
  ["Topic", "Evidence", "Gap type", "Recommended owner"],
  [
    ["Order of operations (BIDMAS/PEMDAS)", "0 mentions in lessons; not in fm syllabus or book TOC", "Missing prerequisite",
     "Foundation Mathematics — insert before fractions; every later arithmetic step silently depends on it."],
    ["Negative numbers and temperature/depth models", "32 mentions in the FM book only; no lesson in fm; al-3 assumes it", "Missing prerequisite",
     "Foundation Mathematics — needed before algebra lesson al-3."],
    ["Units and unit conversion (currency, metric)", "Book has rich coverage (93 mentions of 'unit'); lessons have none", "Missing topic in lessons",
     "Foundation Mathematics or Data Literacy — pick one owner to avoid duplication."],
    ["Rounding and estimation of results", "19 mentions across lessons but no dedicated lesson", "Missing topic",
     "Foundation Mathematics — small explicit lesson; currently implied only."],
    ["Quadratics: patterns of x², factorising, discriminant", "Book chapters 6–7 fully cover them; lessons stop at straight lines", "Book-only topic",
     "Algebra lessons — the course title promises quadratics; add 2–3 lessons mirroring the book."],
    ["Simultaneous equations", "Book has a 'Simultaneous thinking' chapter; zero lessons", "Book-only topic",
     "Algebra — natural extension after linear equations; also prerequisites several School C data-modelling ideas."],
    ["Inequalities and ranges", "Workbook has a full chapter; no lesson anywhere", "Book-only topic",
     "Algebra — needed later for constraints and feasibility thinking in FDE scoping."],
    ["Sets and Venn diagrams (deep treatment)", "19 'Venn' mentions in the combined book; one lesson (lo-4) touches sets", "Under-represented",
     "Logic, Sets and Proof — expand to a full lesson; the book material already exists to draw from."],
    ["Proof by contradiction", "Absent from lessons, syllabus and book", "Missing topic",
     "Logic, Sets and Proof — one lesson; classical and used across computing arguments."],
    ["Trees and minimum spanning trees", "No lesson; 1 'spanning' mention in book", "Missing topic",
     "Graphs and Networks — required for network redundancy thinking; no material exists to reuse."],
    ["Euler paths and circuits", "Absent everywhere", "Missing topic",
     "Graphs and Networks — optional enrichment lesson."],
    ["Probability basics: chance, sample space, expected value", "0 mentions in any School A lesson or syllabus; 2 passing mentions in the FM book", "Missing course-level topic",
     "New Probability course (see Section 9) or fold into stat1 before statistics makes sense."],
    ["Data summaries: mean/median/mode, spread", "Planned syllabus only (stat1, dlit1)", "Awaiting authoring",
     "stat1 / dlit1 authoring round."],
    ["Vectors, matrices, dot products", "Only passing words in later schools' course descriptions", "Missing course",
     "Linear Algebra for AI — not in registry at all; blocks honest ML readiness claims."],
    ["Rates of change, derivatives intuition, gradient descent story", "Nothing in School A; 'gradient' appears 11× in later-school contexts", "Missing course (optional)",
     "Calculus for AI and Optimisation — register as planned elective."],
    ["Computer-literacy topics: files, settings, safety, installs", "Syllabus only (lit1, 11 planned lessons)", "Awaiting authoring",
     "lit1 authoring round — the single highest-impact gap for true beginners."],
  ],
  [20, 26, 13, 41]));
bodyChildren.push(body(
  "Missing prerequisites deserve their own emphasis because they are invisible in a syllabus review: order of " +
  "operations, negative numbers and rounding are assumed by at least six live lessons but taught by none. For a " +
  "learner who has forgotten school mathematics — the stated target — these three are the most likely silent " +
  "failure points in the whole school."));

// ===== 7. duplicates =====
bodyChildren.push(h1("7. Duplicate and Overlapping Content"));
bodyChildren.push(body(
  "Duplication was assessed within the school and across school boundaries. Genuinely harmful duplication is low; " +
  "the findings below are mostly healthy book/lesson pairing (same topic, different depth) plus two real overlaps " +
  "to watch during authoring."));
bodyChildren.push(caption("Table 5: Overlap analysis"));
bodyChildren.push(makeTable(
  ["Overlap", "Where", "Assessment"],
  [
    ["Lesson ↔ companion book coverage (fm, algebra, logic, graphs, ps each have one)", "Six books map one-to-one onto the six live courses",
     "Healthy by design — books are the deep layer, lessons the guided layer. No action; keep chapter and lesson titles aligned."],
    ["Tables and charts topic", "ps-4 (Tables and charts that answer questions) vs planned dlit1 (Reading pictures module)",
     "Real overlap risk when dlit1 is authored. Recommendation: ps-4 keeps 'build a table to solve a problem'; dlit1 owns 'read and criticise charts'."],
    ["Percentages", "fm-5 vs the maths-percent lab vs everyday book chapters",
     "Intentional practice pairing, not duplication — lesson teaches, lab drills. Keep."],
    ["Fractions", "fm-2 + maths-fraction lab + book chapters",
     "Same as above; keep."],
    ["Estimation", "ps-3 (Fermi) vs stat1 planned 'Estimation' in title",
     "Named overlap: rename stat1's framing to 'uncertainty and comparison' in lessons so Fermi estimation stays ps-owned."],
    ["Break-even modelling", "fm-6 + project p1-1 + handbook chapter",
     "Correct layering: lesson → project → handbook detail. Keep."],
    ["Logic connectives vs ct1 'Rules as conditions'", "lo-1/lo-2 vs planned ct1 chapter 12",
     "Mild conceptual overlap (if-then). Keep logic on truth/falsity, ct1 on process instructions; cross-link, do not merge."],
  ],
  [26, 30, 44]));

// ===== 8. corrections + creation order =====
bodyChildren.push(h1("8. Recommended Corrections and Creation Order"));
bodyChildren.push(h2("8.1 Corrections to existing content (revision, not deletion)"));
bodyChildren.push(body(
  "All corrections respect the audit restrictions: nothing is deleted or overwritten; existing lessons are " +
  "extended, and gaps are filled by additions. Corrections are ordered by risk to the learner."));
[
  ["Insert the three missing arithmetic prerequisites into Foundation Mathematics", 
   "Add lessons for order of operations, negative numbers, and rounding/estimation before or alongside the fractions chapter; reuse the companion book's existing material (it already covers negatives 40 times). Priority 1 — six live lessons silently assume these."],
  ["Bring quadratics into the Algebra lessons",
   "Add 2–3 lessons mirroring book chapters 6–7 (patterns of x², factorising, the discriminant and honest roots) plus one on simultaneous equations; the course title currently overpromises. Priority 2."],
  ["Deepen thin lessons across all live courses",
   `Target 1,800–2,500 words of teaching prose per lesson (currently mean ${meanWords}); add worked examples using the existing story characters (Amara, Bella) so continuity is preserved. Priority 2 — applies to all ${totalLiveLessons} lessons; al-3 (57 words) first.`],
  ["Expand sets/Venn to a full lesson in Logic",
   "One new lesson drawing on the combined book's 19 Venn references; add proof by contradiction in the same round. Priority 3."],
  ["Add trees and minimum spanning trees to Graphs & Networks",
   "One new lesson; no existing material to reuse, so this is fresh authoring. Priority 3."],
  ["Register the two architecture mismatches",
   "Add a planned 'Probability' course (or extend stat1's syllabus to include it explicitly), and register Calculus for AI as a planned elective; decide the FDE Project Handbook's status (companion resource stays, but add its three missing Round-11 projects: PE-1, PF-1, P7-4). Priority 1 — registry-level, cheap, unblocks planning."],
  ["Register Linear Algebra for AI",
   "New planned course in School A (advanced track) with a full syllabus in the Round-11 style; needed before School F's ml1/dl1 make gradient claims. Priority 2."],
].forEach(([t, d]) => bodyChildren.push(bullet(d, t)));
bodyChildren.push(h2("8.2 Recommended creation order (next authoring rounds)"));
bodyChildren.push(body(
  "The order below sequences work by prerequisite safety and learner impact: true beginners get their computer " +
  "comfort and arithmetic gaps closed first; the live-but-thin courses are deepened before new subjects open; and " +
  "the AI-facing mathematics arrives only after the school's core is sound. Each round should end with the same " +
  "verification loop used in Round 11 (build, sync, seed regeneration, full backend tests, browser smoke)."));
bodyChildren.push(caption("Table 6: Recommended creation and revision order"));
bodyChildren.push(makeTable(
  ["Round", "Work", "Why this position"],
  [
    ["A1", "Registry fixes: register Probability course + Calculus elective + Linear Algebra for AI (planned, full syllabi); add PE-1/PF-1/P7-4 to the FDE Project Handbook", "Cheap, unblocks everything below, fixes the proposed-list mismatches before any authoring."],
    ["A2", "Author lit1 (Computer Literacy, 11 lessons) — the school's only stage-1 teaching course", "Highest-impact gap for the stated learner; no prerequisites; unblocks true beginners immediately."],
    ["A3", "Revise fm: insert order-of-operations, negative numbers, rounding lessons; deepen existing 6 lessons", "Closes the silent-prerequisite failures that affect every later course."],
    ["A4", "Revise algebra: add quadratics and simultaneous-equations lessons; deepen al-3", "Makes the course match its title before learners rely on it for graphs and later modelling."],
    ["A5", "Author ct1 (Computational Thinking, 9 lessons) and dlit1 (Data Literacy, 8 lessons)", "Both are stage-2/3 bridges to programming and data; ct1 feeds School B, dlit1 feeds School E."],
    ["A6", "Revise logic (sets/Venn + contradiction lesson) and graphs (trees/MST lesson); deepen ps", "Completes the five foundation courses at target depth."],
    ["A7", "Author stat1 (8 lessons) extended with probability basics, or split into stat1 + new probability course per A1 decision", "Statistics and probability together unlock School F's honest-evaluation claims."],
    ["A8", "Author spr1 (elective, 8 lessons) and the Linear Algebra for AI course", "Spr1 is a low-risk elective; linear algebra arrives exactly when the learner is ready for ML."],
    ["A9", "Author Calculus for AI (optional elective) last", "Optional by the brief; smallest audience; benefits from all prior material existing."],
  ],
  [8, 52, 40]));
bodyChildren.push(h2("8.3 Verification of this audit"));
bodyChildren.push(bullet(
  "Curriculum data was read directly from the canonical sources (scripts/web/data1–9.js) and the database seed " +
  "(fde-academy-backend/seed/content.json) by a read-only script (scripts/school_a_audit_stats.mjs); companion " +
  "documents were opened and their heading trees counted (scripts/school_a_audit_docx.py). No content file was modified."));
bodyChildren.push(bullet(
  `Counts verified: 11 School A course records (6 live, 5 planned); ${totalLiveLessons} live lessons; ${totalEx} exercises ` +
  `(all with hint and solution); ${totalQuiz} quiz questions (all with explained answers); 6 books; 2 Level-1 projects; ` +
  `5 topic tests; 3 maths labs; readability computed over every live lesson's prose blocks.`));
bodyChildren.push(bullet(
  "Cross-checks: lesson↔syllabus equality for live courses is enforced by the registry's load-time validator " +
  "(Round 11); keyword coverage greps ran against all lesson sources (results in Table 4)."));

// ---------- footers ----------
const romanFooter = new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
  children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "808080", font: EN })] })] });
const arabicFooter = new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
  children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "808080", font: EN })] })] });
const bodyHeader = new Header({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: DOC_TITLE, size: 18, color: "808080", font: EN })] })] });

// ---------- TOC section children ----------
const tocChildren = [
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 480, after: 360 },
    children: [new TextRun({ text: "Table of Contents", bold: true, size: 32, font: { eastAsia: "SimHei", ascii: "Times New Roman" } })],
  }),
  new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-3" }),
  new Paragraph({
    spacing: { before: 200 },
    children: [new TextRun({
      text: "Note: This Table of Contents is generated via field codes. To ensure page number accuracy after editing, please right-click the TOC and select \"Update Field.\"",
      italics: true, size: 18, color: "888888", font: EN })],
  }),
  // NOTE: no trailing PageBreak here — the body lives in its own NEXT_PAGE
  // section, and PageBreak + section break together produce a blank page
  // (caught by postcheck blank-pages rule).
];

// ---------- assemble ----------
const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: EN, size: 22, color: "26313A" },
        paragraph: { spacing: { line: 312 } },
      },
      heading1: { run: { font: EN, size: 32, bold: true, color: P.primary },
        paragraph: { spacing: { before: 360, after: 160, line: 312 }, outlineLevel: 0 } },
      heading2: { run: { font: EN, size: 26, bold: true, color: INK },
        paragraph: { spacing: { before: 260, after: 120, line: 312 }, outlineLevel: 1 } },
      heading3: { run: { font: EN, size: 23, bold: true, color: INK },
        paragraph: { spacing: { before: 200, after: 100, line: 312 }, outlineLevel: 2 } },
    },
  },
  sections: [
    { // Section 1: cover — margin 0, no footer
      properties: { page: { size: pgSize, margin: { top: 0, bottom: 0, left: 0, right: 0 } } },
      children: buildCoverR1({
        title: DOC_TITLE,
        subtitle: "Mathematics and Digital Foundations — existing content, completeness, gaps and creation plan",
        englishLabel: "FDE ACADEMY",
        metaLines: [
          "School A — Mathematics and Digital Foundations",
          "Prepared for: FDE Academy curriculum team",
          "Audit scope: registry, lessons, books, exercises, quizzes, projects",
          "Date: 1 December 2026 · Version 1.0",
        ],
        footerLeft: "FDE Academy — Internal curriculum audit",
        footerRight: "Read-only audit · no content modified",
      }),
    },
    { // Section 2: front matter (TOC) — Roman numerals
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: pgSize, margin: pgMargin, pageNumbers: { start: 1, formatType: NumberFormat.UPPER_ROMAN } },
      },
      footers: { default: romanFooter },
      children: tocChildren,
    },
    { // Section 3: body — Arabic from 1
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: pgSize, margin: pgMargin, pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } },
      },
      headers: { default: bodyHeader },
      footers: { default: arabicFooter },
      children: bodyChildren,
    },
  ],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/home/z/my-project/download/FDE_Academy_School_A_Content_Audit_Report.docx", buf);
  console.log("report written:", buf.length, "bytes");
});
