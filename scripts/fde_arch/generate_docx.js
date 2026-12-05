/* Build FDE_Master_Curriculum_v1.0.docx - the corrected master curriculum (source of truth).
 *
 * Structure: Section 1 R1 cover (DS-1 navy/teal), Section 2 front matter (document
 * control + how to use + automatic TOC, Roman numerals), Section 3 body (Arabic from 1).
 * Fonts: Calibri body / Calibri Light headings (user-specified).
 * Cover: validated recipe R1 from the docx design system (calcTitleLayout + calcCoverSpacing).
 */
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  ImageRun, PageBreak, Header, Footer, PageNumber, NumberFormat,
  AlignmentType, HeadingLevel, WidthType, BorderStyle, ShadingType,
  TableOfContents, SectionType, TableLayoutType,
} = require("docx");
const fs = require("fs");
const path = require("path");

const HERE = __dirname;
const DATA = JSON.parse(fs.readFileSync(path.join(HERE, "curriculum_v1.json"), "utf-8"));
const DIAG = "/home/z/my-project/download/diagrams_v1";
const OUT = "/home/z/my-project/download/FDE_Master_Curriculum_v1.0.docx";

/* ---------- palette: DS-1 Deep Sea (navy / teal / white) ---------- */
const P = {
  bg: "0B1C2C", titleColor: "FFFFFF", subtitleColor: "B0B8C0",
  metaColor: "90989F", footerColor: "687078", accent: "529286",
  primary: "16324F", body: "1A2733", secondary: "5A6B77",
  tHeaderBg: "529286", tHeaderText: "FFFFFF", tInner: "BECFCC", tSurface: "E8ECEB",
};
const FONT = { ascii: "Calibri", hAnsi: "Calibri", eastAsia: "Microsoft YaHei" };
const FONT_H = { ascii: "Calibri Light", hAnsi: "Calibri Light", eastAsia: "Microsoft YaHei" };

const NB = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: NB, bottom: NB, left: NB, right: NB };
const allNoBorders = { top: NB, bottom: NB, left: NB, right: NB, insideHorizontal: NB, insideVertical: NB };

/* ---------- cover recipe helpers (design-system R1) ---------- */
function splitTitleLines(title, charsPerLine) {
  if (title.length <= charsPerLine) return [title];
  const breakAfter = new Set([..."-_/ \t", ...",.;:"]);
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
    lines[lines.length - 1] += last;
  }
  return lines;
}

function calcTitleLayout(title, maxWidthTwips, preferredPt = 40, minPt = 24, widthFactor = 11) {
  const charsPerLine = (pt) => Math.floor(maxWidthTwips / (pt * widthFactor));
  let titlePt = preferredPt, lines;
  while (titlePt >= minPt) {
    const cpl = charsPerLine(titlePt);
    if (cpl < 2) { titlePt -= 2; continue; }
    lines = splitTitleLines(title, cpl);
    if (lines.length <= 3) break;
    titlePt -= 2;
  }
  if (!lines || lines.length > 3) {
    lines = splitTitleLines(title, charsPerLine(minPt));
    titlePt = minPt;
  }
  return { titlePt, titleLines: lines };
}

function calcCoverSpacing(params) {
  const { titleLineCount = 1, titlePt = 36, hasSubtitle = false, hasEnglishLabel = false,
    metaLineCount = 0, fixedHeight = 800, pageHeight = 16838, marginTop = 0, marginBottom = 0 } = params;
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

function buildCoverR1(config) {
  const C = config.palette;
  const padL = 1200, padR = 800;
  const availableWidth = 11906 - padL - padR - 300;
  const { titlePt, titleLines } = calcTitleLayout(config.title, availableWidth, 40, 24, 11);
  const titleSize = titlePt * 2;
  const spacing = calcCoverSpacing({
    titleLineCount: titleLines.length, titlePt,
    hasSubtitle: !!config.subtitle, hasEnglishLabel: !!config.englishLabel,
    metaLineCount: (config.metaLines || []).length, fixedHeight: 400,
  });
  const accentLeft = { style: BorderStyle.SINGLE, size: 8, color: C.accent, space: 12 };
  const children = [];
  children.push(new Paragraph({ spacing: { before: spacing.topSpacing } }));
  if (config.englishLabel) {
    children.push(new Paragraph({
      indent: { left: padL, right: padR }, spacing: { after: 500 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: C.accent, space: 8 } },
      children: [new TextRun({ text: config.englishLabel.split("").join("  "),
        size: 18, color: C.accent, font: { ascii: "Calibri", eastAsia: "SimHei" }, characterSpacing: 40 })],
    }));
  }
  for (let i = 0; i < titleLines.length; i++) {
    children.push(new Paragraph({
      indent: { left: padL },
      spacing: { after: i < titleLines.length - 1 ? 100 : 300, line: Math.ceil(titlePt * 23), lineRule: "atLeast" },
      children: [new TextRun({ text: titleLines[i], size: titleSize, bold: true,
        color: C.titleColor, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })],
    }));
  }
  if (config.subtitle) {
    children.push(new Paragraph({
      indent: { left: padL, right: padR }, spacing: { after: 800 },
      children: [new TextRun({ text: config.subtitle, size: 24, color: C.subtitleColor, font: FONT })],
    }));
  }
  for (const line of (config.metaLines || [])) {
    children.push(new Paragraph({
      indent: { left: padL + 200 }, spacing: { after: 80 },
      border: { left: accentLeft },
      children: [new TextRun({ text: line, size: 24, color: C.metaColor, font: FONT })],
    }));
  }
  children.push(new Paragraph({ spacing: { before: spacing.bottomSpacing } }));
  children.push(new Paragraph({
    indent: { left: padL, right: padR },
    border: { top: { style: BorderStyle.SINGLE, size: 2, color: C.accent, space: 8 } },
    spacing: { before: 200 },
    children: [
      new TextRun({ text: config.footerLeft || "", size: 16, color: C.footerColor, font: { ascii: "Arial" } }),
      new TextRun({ text: "                                        " }),
      new TextRun({ text: config.footerRight || "", size: 16, color: C.footerColor, font: { ascii: "Arial" } }),
    ],
  }));
  return [new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: allNoBorders,
    rows: [new TableRow({
      height: { value: 16838, rule: "exact" },
      children: [new TableCell({
        shading: { type: ShadingType.CLEAR, fill: C.bg }, borders: noBorders,
        verticalAlign: "top",
        children,
      })],
    })],
  })];
}

/* ---------- content helpers ---------- */
function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 420, after: 200, line: 312 },
    children: [new TextRun({ text, bold: true, size: 32, color: P.primary, font: FONT_H })],
  });
}
function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 320, after: 160, line: 312 },
    children: [new TextRun({ text, bold: true, size: 26, color: P.primary, font: FONT_H })],
  });
}
function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 260, after: 120, line: 312 },
    children: [new TextRun({ text, bold: true, size: 23, color: P.primary, font: FONT_H })],
  });
}
function h4(text, color) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_4,
    spacing: { before: 200, after: 100, line: 312 },
    children: [new TextRun({ text, bold: true, size: 21, color: color || P.accent, font: FONT_H })],
  });
}
function body(text, opts) {
  const o = opts || {};
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: o.after != null ? o.after : 120, line: 312 },
    indent: o.indent ? { left: o.indent } : undefined,
    children: [new TextRun({ text, size: o.size || 22, color: o.color || P.body, font: FONT,
      italics: !!o.italics, bold: !!o.bold })],
  });
}
function metaLine(text) {
  return new Paragraph({
    spacing: { after: 100, line: 312 },
    children: [new TextRun({ text, size: 20, color: P.secondary, italics: true, font: FONT })],
  });
}
function tableCaption(text) {
  return new Paragraph({
    keepNext: true,
    spacing: { before: 140, after: 80, line: 312 },
    children: [new TextRun({ text, bold: true, size: 20, color: P.primary, font: FONT })],
  });
}
function cell(text, o) {
  const opts = o || {};
  return new TableCell({
    width: { size: opts.w, type: WidthType.PERCENTAGE },
    shading: opts.header ? { type: ShadingType.CLEAR, fill: P.tHeaderBg }
      : (opts.fill ? { type: ShadingType.CLEAR, fill: opts.fill } : undefined),
    margins: { top: 50, bottom: 50, left: 110, right: 110 },
    children: [new Paragraph({
      alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
      spacing: { line: 312 },
      children: [new TextRun({ text: String(text), bold: !!opts.header || !!opts.bold,
        size: opts.size || 19, color: opts.header ? P.tHeaderText : (opts.color || P.body), font: FONT })],
    })],
  });
}
function makeTable(headers, widths, rows, opts) {
  const o = opts || {};
  const headerRow = new TableRow({
    tableHeader: true, cantSplit: true,
    children: headers.map((t, i) => cell(t, { w: widths[i], header: true, center: o.centerHeader })),
  });
  const dataRows = rows.map((r, ri) => new TableRow({
    cantSplit: true,
    children: r.map((t, i) => cell(t, { w: widths[i], fill: o.zebra && ri % 2 === 1 ? P.tSurface : undefined,
      bold: o.boldCols ? o.boldCols.includes(i) : false })),
  }));
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: P.accent },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: P.accent },
      left: NB, right: NB,
      insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: P.tInner },
      insideVertical: NB,
    },
    rows: [headerRow, ...dataRows],
  });
}
function figure(pngPath, displayWidth, captionText) {
  const _is = require("image-size");
  const sizeOf = typeof _is === "function" ? _is : _is.imageSize;
  const buf = fs.readFileSync(pngPath);
  const dim = sizeOf(buf);
  const h = Math.round(displayWidth * dim.height / dim.width);
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 160, after: 60 },
      children: [new ImageRun({ data: buf, transformation: { width: displayWidth, height: h }, type: "png" })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER, spacing: { after: 200, line: 312 },
      children: [new TextRun({ text: captionText, size: 18, color: P.secondary, italics: true, font: FONT })],
    }),
  ];
}

/* ---------- data ---------- */
const SCHOOLS = DATA.schools;
const N = { courses: 0, modules: 0, chapters: 0, lessons: 0 };
for (const s of SCHOOLS) for (const c of s.courses) {
  N.courses++; N.modules += c.modules.length;
  for (const m of c.modules) { N.chapters += m.chapters.length; for (const ch of m.chapters) N.lessons += ch.lessons.length; }
}
const HLO = SCHOOLS.reduce((a, s) => a + s.courses.reduce((b, c) => b + c.hours_lo, 0), 0);
const HHI = SCHOOLS.reduce((a, s) => a + s.courses.reduce((b, c) => b + c.hours_hi, 0), 0);

const VERSIONS = [
  ["Python", "3.13.x (3.12+ supported)", "C2, D, E, F, G, H, I, J, K, L"],
  ["PostgreSQL", "16 or later (reference: 17/18)", "E2, F4, K2, M3, R4"],
  ["FastAPI", "0.165.x (0.115+ supported)", "F4, H4, J3, M3"],
  ["React", "19.x", "F3"],
  ["TypeScript", "5.x", "F2"],
  ["Node.js", "24 LTS (22 LTS acceptable)", "F2, F3 toolchain"],
  ["PyTorch", "2.15.x (2.4+ supported)", "I2"],
  ["scikit-learn", "1.x", "H3, H4"],
  ["Docker Engine / Desktop", "27.x / 4.x", "M2, M3, R1, R2, R4"],
  ["Docker Compose", "v2 (CLI plugin)", "M2"],
  ["Git", "2.45+", "D2, R3"],
  ["GitHub Actions", "current", "M4"],
  ["pgvector", "0.8.x", "K2"],
  ["psycopg", "3.x", "E2"],
  ["SQLAlchemy", "2.x", "F4"],
  ["Alembic", "1.x", "F4, M3"],
  ["Terraform", "1.x", "M4"],
  ["VS Code", "current stable", "C2, D, R1"],
];

const CORRECTIONS = [
  ["C-01", "P0", "One ID and listing convention document-wide; Course A2 rewritten (audit 9.1)", "Applied"],
  ["C-02", "P0", "Chapter and lesson breakdowns completed for all 61 courses (598 chapters, 1,353 lessons)", "Applied"],
  ["C-03", "P0", "Lesson IDs applied to every lesson list", "Applied"],
  ["C-04", "P0", "C2-M05 re-scoped with a local-only programme note (audit 9.3, Option B)", "Applied"],
  ["C-05", "P0", "E2-M04 / F4-M05 split by context: script-level connectivity vs web ORM (audit 9.4)", "Applied"],
  ["C-06", "P0", "Course O3 re-scoped to engagement-level solution design (audit 9.5)", "Applied"],
  ["C-07", "P0", "R4 defined: chapters, pass criteria, entry rules, retake policy (audit 9.7)", "Applied"],
  ["C-08", "P0", "Copy-paste artifacts removed; School K index title aligned with the body title", "Applied"],
  ["C-09", "P0", "Alignment claims converted to a pre-publication verification step (audit 9.11)", "Applied"],
  ["C-10", "P1", "D1 rewritten: SSH, scp, rsync added; concept-led lessons; scripting consolidated (audit 9.2)", "Applied"],
  ["C-11", "P1", "Data privacy and PII module added (E3-M06)", "Applied"],
  ["C-12", "P1", "Big-O efficiency lessons added to C1-M04 (audit 9.9)", "Applied"],
  ["C-13", "P1", "Team working methods added to D3-M01 (audit 9.8)", "Applied"],
  ["C-14", "P1", "Regular expressions lesson added (E3-M03)", "Applied"],
  ["C-15", "P1", "Spiral boundaries documented for testing, RCA, authentication, error handling, F4/G1 (findings D-03 to D-08)", "Applied"],
  ["C-16", "P1", "Hour ranges per module; totals per course and school", "Applied"],
  ["C-17", "P1", "Programme-wide assessment model defined; rubric dimensions on every project", "Applied"],
  ["C-18", "P1", "Version pinning table added (Section 1.4)", "Applied"],
  ["C-19", "P1", "Lesson template upgraded to the ten-field specification (audit 9.12, Section 2.2)", "Applied"],
  ["C-20", "P1", "Prerequisites declared per course and per school; reference lab environment stated; C2 troubleshooting lesson added", "Applied"],
  ["C-21", "P2", "Precision fixes: FAISS taxonomy (9.6); FULL OUTER JOIN and UNION ALL (9.10); ML task/algorithm split; RAM vs storage rename; FDE origins rename", "Applied"],
  ["C-22", "P2", "Enrichment: NoSQL awareness module; responsible-AI module; HTTP caching lesson; fine-tuning on the optional list", "Partially applied (HTTP caching and CDN lesson in M3-M03; fine-tuning on the optional list; two modules scheduled post-approval)"],
  ["C-23", "P2", "Per-school official-documentation reference lists; programme glossary", "Scheduled post-approval"],
  ["C-24", "P2", "Module tagging (core/extension/optional); customer-touchpoint exercises in E/F/G school projects", "Partially applied (L3-M04 tagged advanced; remainder scheduled post-approval)"],
];

const SCHOOL_PREREQ = { A: "-", B: "A", C: "B", D: "C", E: "D", F: "E", G: "F", H: "E", I: "H",
  J: "I", K: "J", L: "K", M: "L", N: "M", O: "A", P: "G", Q: "P", R: "A-Q (all schools)" };

/* ---------- front matter ---------- */
function frontMatter() {
  const out = [];
  out.push(new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 200, after: 260 },
    children: [new TextRun({ text: "Document Control", bold: true, size: 28, color: P.primary, font: FONT_H })],
  }));
  out.push(tableCaption("Table 1: Document control"));
  out.push(makeTable(
    ["Version", "Date", "Status", "Change summary"],
    [12, 16, 22, 50],
    [
      ["v0.9", "4 December 2026", "Foundation draft", "The submitted master curriculum proposal (854 lines): 18 schools, 61 courses, 299 modules; 14 courses carried chapter/lesson detail"],
      ["Audit", "4 December 2026", "Quality audit issued", "Six-dimension audit of the proposal: not approved as source of truth; 9 P0, 11 P1 and 4 P2 corrections registered with rewrites"],
      ["v1.0", "6 December 2026", "This document", "All P0 and P1 corrections applied plus the P2 precision fixes; breakdowns completed for all courses; hours, prerequisites, assessment model and version pinning added"],
    ]));
  out.push(body("This document is the master curriculum: the single source of truth against which lessons, labs, assessments and projects are produced. It supersedes the v0.9 proposal and incorporates every P0 and P1 correction from the quality audit of 4 December 2026, using the audit's Section 9 rewrites verbatim where they exist. The audit report remains the authoritative record of what changed and why.", { after: 200 }));

  out.push(new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 260, after: 260 },
    children: [new TextRun({ text: "How to Use This Document", bold: true, size: 28, color: P.primary, font: FONT_H })],
  }));
  out.push(body("Structure. The programme has seven levels: Programme, School, Course, Module, Chapter, Lesson and the subtopics inside each lesson. Everything is addressed by the unified ID scheme (Section 1.2): for example A1-M01 is a module, A1-C01 is a chapter and A1-C01-L01 is a lesson."));
  out.push(body("Planning. Estimated hours are ranges (Section 1.5). Prerequisites are declared per course in Parts I to III and summarised per school in the master index (Section 3). Tool versions are pinned in Section 1.4 and must be re-verified when production starts."));
  out.push(body("Production. Every lesson is written to the ten-field lesson template (Section 2.2) and assessed under the programme-wide assessment model (Section 2.3). The correction register (Section 7) records the quality-audit status of every change; the companion spreadsheet carries the complete machine-readable matrix (all 1,353 lessons), and the two diagrams visualise the programme architecture and the ID scheme."));
  out.push(body("Reading order for course authors: Sections 1 and 2 first, then the course you are assigned from Parts I to III, checking its prerequisites and boundary notes before writing.", { after: 200 }));

  out.push(new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 480, after: 360 },
    children: [new TextRun({ text: "Table of Contents", bold: true, size: 32, color: P.primary, font: FONT_H })],
  }));
  out.push(new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-2" }));
  out.push(new Paragraph({
    spacing: { before: 200 },
    children: [new TextRun({
      text: "Note: this table of contents is generated via field codes. To ensure page number accuracy after editing, right-click the table and select \"Update Field\".",
      italics: true, size: 18, color: "888888", font: FONT })],
  }));
  return out;
}

/* ---------- body sections ---------- */
function sectionOverview() {
  const out = [h1("1. Programme Overview")];
  out.push(h2("1.1 Mission and Learner Profile"));
  out.push(body("The programme takes a learner with basic computer skills (browsing, typing, installing applications) and no professional software engineering experience to entry-level job readiness as a Forward Deployed Engineer: an engineer who works directly with customers to build, deploy and operate AI-powered software inside real businesses. The curriculum progresses from computing fundamentals through software engineering, AI application development and production deployment to customer-facing engineering."));
  out.push(body("Important career distinction: this is an entry-level learning programme, not a guarantee of qualifying for every FDE vacancy. Some current FDE positions require several years of engineering experience. The programme therefore builds the foundations first and progressively develops production-level capabilities."));
  out.push(body("Every course mixes technical foundations with practical, business-relevant application. The programme should ultimately demonstrate the complete FDE lifecycle: discovery, requirements, architecture, development, integration, evaluation, production deployment and adoption."));
  out.push(h2("1.2 The Seven Levels and the ID Convention"));
  out.push(body("The hierarchy has seven levels. The first six are structural; the seventh is the subtopic detail carried inside every lesson by the lesson template (Section 2.2)."));
  out.push(tableCaption("Table 2: The seven-level hierarchy"));
  out.push(makeTable(
    ["Level", "Meaning", "ID / reference", "Worked example"],
    [16, 34, 24, 26],
    [
      ["Programme", "The complete learning system", "(named)", "Forward Deployed Engineer - Entry-Level to Job-Ready Programme"],
      ["School", "A major learning domain", "Letter A-R", "School A - Introduction to Forward Deployed Engineering"],
      ["Course", "A complete subject", "[School][N]", "Course A1 - Foundations of Forward Deployed Engineering"],
      ["Module", "A major topic within a course", "[Course]-M[NN]", "Module A1-M01 - Understanding FDE"],
      ["Chapter", "A focused learning unit", "[Course]-C[NN]", "Chapter A1-C01 - Introduction to FDE"],
      ["Lesson", "An individual teaching unit", "[Course]-C[NN]-L[NN]", "Lesson A1-C01-L01 - What Is a Forward Deployed Engineer?"],
      ["Subtopics", "Topics inside each lesson", "(lesson template, field 4)", "The worked example's twelve syllabus points"],
    ], { zebra: true }));
  out.push(body("ID rules (audit correction C-01): chapters are numbered continuously within each course (module A1-M01 holds chapters A1-C01 to A1-C02, A1-M02 holds A1-C03 and A1-C04, and so on); lessons are numbered within each chapter; every ID is unique, immutable and never reused, and retired content keeps its ID reserved so history remains traceable. The full anatomy is visualised in Figure 1."));
  out.push(...figure(path.join(DIAG, "FDE_ID_Scheme_Anatomy_v1.0.png"), 560,
    "Figure 1: The seven levels and the identification code scheme (example chain A1-M01 / A1-C01 / A1-C01-L01)."));

  out.push(h2("1.3 Reference Lab Environment"));
  out.push(body("Reference environment (audit correction C-20): a 64-bit machine running Windows 10/11, macOS 13 or later, or Ubuntu 22.04 LTS or later, with Python 3.13, VS Code (current stable) and a current Chrome or Edge browser. Lessons that involve terminal commands must include the Windows, macOS and Linux variants wherever they differ, and the first Python environment chapter (C2-C01) includes a dedicated troubleshooting lesson for the most common installation failures on each operating system."));

  out.push(h2("1.4 Tool Version Pinning"));
  out.push(body("Versions were verified in December 2026 and must be re-verified when lesson production starts and after every major release (audit correction C-18)."));
  out.push(tableCaption("Table 3: Pinned tool versions"));
  out.push(makeTable(["Tool", "Pinned version", "Used in"], [26, 32, 42], VERSIONS, { zebra: true }));

  out.push(h2("1.5 Estimated Hours and the Hour Model"));
  out.push(body("Hour ranges follow the audit's requirement (correction C-16): every module carries an hour range, and course, school and programme totals are the sums of those ranges. The model is transparent and conservative: standard lessons are estimated at 45 to 75 minutes; project lessons in Courses R1 and R2 at 90 to 150 minutes; and assessment lessons in Course R4 at 90 to 180 minutes. A module's range is the sum of its lessons' durations, so ranges grow with lesson count and reflect practice time rather than lecture time alone."));
  out.push(body(`Programme total: ${HLO.toLocaleString("en-US")} to ${HHI.toLocaleString("en-US")} study hours across ${N.courses} courses. At 12 to 15 hours per week the programme runs in roughly 18 to 24 months; at 25 hours per week, in roughly 9 to 12 months. School-level totals appear in the master index (Section 3); module-level ranges appear with every module in Parts I to III.`));

  out.push(h2("1.6 Programme Statistics"));
  const stages = ["Orientation", "Beginner", "Core", "Intermediate", "Advanced", "Job readiness"];
  const stageRows = stages.map((st) => {
    const ss = SCHOOLS.filter((s) => s.stage === st);
    const cs = ss.reduce((a, s) => a + s.courses.length, 0);
    const ms = ss.reduce((a, s) => a + s.courses.reduce((b, c) => b + c.modules.length, 0), 0);
    const ls = ss.reduce((a, s) => a + s.courses.reduce((b, c) => b + c.modules.reduce((x, m) => x + m.chapters.reduce((y, ch) => y + ch.lessons.length, 0), 0), 0), 0);
    const lo = ss.reduce((a, s) => a + s.courses.reduce((b, c) => b + c.hours_lo, 0), 0);
    const hi = ss.reduce((a, s) => a + s.courses.reduce((b, c) => b + c.hours_hi, 0), 0);
    return [st, ss.map((s) => s.letter).join(", "), cs, ms, ls, `${lo} - ${hi}`];
  });
  out.push(tableCaption("Table 4: Programme statistics by stage"));
  out.push(makeTable(
    ["Stage", "Schools", "Courses", "Modules", "Lessons", "Hours"],
    [18, 22, 13, 13, 13, 21],
    [...stageRows, ["Total", "A-R", N.courses, N.modules, N.lessons, `${HLO} - ${HHI}`]],
    { zebra: true, boldCols: [0] }));
  return out;
}

function sectionRules() {
  const out = [h1("2. Content Production Rules")];
  out.push(h2("2.1 Production Rules"));
  out.push(body("These are planning ranges, not quotas. Do not split a simple topic into unnecessary lessons just to increase the content count. Keep Python, SQL, APIs, Git, full-stack development and basic deployment as compulsory foundations; treat the optional specialisations listed in Section 2.5 as later depth."));
  out.push(tableCaption("Table 5: Production rules (levels and structure)"));
  out.push(makeTable(
    ["Level", "Recommended structure"],
    [26, 74],
    [
      ["Programme", "1 complete learning programme"],
      ["Schools", "18 major learning domains"],
      ["Courses", "Multiple complete subjects per School (this edition: 2 to 4)"],
      ["Modules", "4 to 6 modules per course, depending on scope (planning range)"],
      ["Chapters", "2 to 8 chapters per module, depending on complexity (this edition: 2 to 4)"],
      ["Lessons", "2 to 6 lessons per chapter, depending on concept depth"],
      ["Assessments", "Module quizzes and labs; course projects; R4 assessment gates (Section 2.3)"],
      ["Projects", "Practical projects at course, School and programme levels"],
    ]));

  out.push(h2("2.2 The Lesson Template (ten fields, mandatory)"));
  out.push(body("The audit upgraded the original twelve-point topic list into a ten-field production specification (correction C-19, audit rewrite 9.12). The twelve points are kept unchanged as the Topics field. Every lesson produced from this curriculum must complete all ten fields:"));
  out.push(tableCaption("Table 6: The ten-field lesson template, applied to the worked example"));
  out.push(makeTable(
    ["Field", "Worked example: A1-C01-L01 - What Is a Forward Deployed Engineer?"],
    [30, 70],
    [
      ["1. Title", "A1-C01-L01 - What Is a Forward Deployed Engineer?"],
      ["2. Learning objectives", "Explain what an FDE is and how the role differs from a software engineer and a solutions architect."],
      ["3. Prerequisites", "None (first lesson of the programme)."],
      ["4. Key terms", "Forward deployment, customer-facing engineering, adoption."],
      ["5. Topics and subtopics", "The original twelve syllabus points, unchanged: definition and meaning; why the role emerged; FDE vs traditional development; working with customer teams; understanding business problems before writing code; translating requirements into software; the relationship between software engineering, AI engineering and FDE; a typical day; real-world scenarios; skills required; common misconceptions; the practical exercise."],
      ["6. Worked example", "One real engagement story, from discovery to handover."],
      ["7. Hands-on activity", "Identify a business problem and propose an engineering solution."],
      ["8. Common mistakes", "Drawn from the misconceptions point of the original syllabus."],
      ["9. Knowledge check", "Five questions on role boundaries and responsibilities."],
      ["10. Expected outcome and duration", "The learner can describe the FDE lifecycle in their own words and name three FDE responsibilities; 45 to 60 minutes."],
    ]));

  out.push(h2("2.3 The Assessment Model"));
  out.push(body("Assessment types, weights, pass criteria and the retake policy are defined programme-wide (correction C-17). Every assessment publishes its rubric in advance; project rubrics use five dimensions scored 1 to 4, with a pass at an average of 3 or higher and no dimension below 2."));
  out.push(tableCaption("Table 7: Programme-wide assessment model"));
  out.push(makeTable(
    ["Assessment", "Level", "What it is", "Pass criterion / retake", "Weight"],
    [17, 10, 27, 30, 16],
    [
      ["Knowledge check", "Lesson", "Three to five formative questions in each lesson", "No gate; self-check", "-"],
      ["Module quiz", "Module", "Multiple-choice quiz on the module's content", "80% to advance; retake after review", "30% of course"],
      ["Module lab", "Module", "Hands-on exercise completing the module's practical work", "Complete; resubmit within one week", "30% of course"],
      ["Course project", "Course", "Project marked against the published rubric", "Average >= 3, no dimension below 2; revise once within two weeks", "40% of course"],
      ["School project", "School", "The school's capstone project (see each school)", "Rubric published in advance; counted within the school's final course", "Within course project"],
      ["R4 gates", "Programme", "Seven job-readiness gates defined in Course R4", "Per-gate pass criteria in Course R4; one retake per gate after remediation", "Job-readiness gate"],
    ]));

  out.push(h2("2.4 Duplication Boundaries"));
  out.push(body("Several topics appear at rising depth across the programme. This is deliberate (a spiral curriculum), and each layer's boundary is now documented (correction C-15, audit findings D-03 to D-08). Authors must stay inside their layer's boundary."));
  out.push(tableCaption("Table 8: Documented spiral boundaries"));
  out.push(makeTable(
    ["Topic", "Boundary by course"],
    [24, 76],
    [
      ["Testing", "C2-M05: run and write a first test only. D3-M03: systematic unit and integration testing as a habit. N1: professional QA including end-to-end, performance and AI-specific testing."],
      ["Shell scripting", "Consolidated in D1-M04 (removed from D1-M03)."],
      ["Root cause analysis", "A2-M03: faults in logic. O1-M03: business-process problems. N3-M04: production incidents. Lifecycles: A1-M03 customer engagement; D3-M01 engineering process; N3-M04 incident lifecycle."],
      ["Authentication", "F4-M04: server implementation. G1-M03: client and third-party integration. N2-M02: attack surface. P3-M02: enterprise identity architecture."],
      ["Error handling", "C1-M04 and C2-M04: language mechanics. D3-M04: engineering practice. F4-M03: web error responses. G1-M05: API client resilience. N4-M02: production failure handling (timeouts, retries, circuit breakers)."],
      ["FastAPI vs API engineering", "F4 constructs API servers. G1 designs, documents, consumes and hardens external APIs; pagination is taught in G1-M02 and cross-referenced from F4."],
    ]));

  out.push(h2("2.5 Optional Specialisations"));
  out.push(body("The following are later or optional specialisations, not core requirements: Kubernetes and container orchestration; advanced cloud networking and multi-region architecture; multi-agent orchestration at scale (introduced and tagged advanced in L3-M04); advanced machine learning and model fine-tuning; and specific enterprise platform certifications. LLM fine-tuning is deliberately excluded from the core programme."));

  out.push(h2("2.6 Closing Recommendation"));
  out.push(body("The programme should ultimately demonstrate the complete FDE lifecycle: discovery, requirements, architecture, development, integration, evaluation, production deployment and adoption. Before publication, alignment must be verified against at least three current FDE job descriptions (for example from OpenAI, Palantir and one enterprise AI vendor) and cited in the programme overview, so the claim is checkable rather than asserted (audit rewrite 9.11).", { after: 200 }));
  return out;
}

function sectionMasterIndex() {
  const out = [h1("3. Master Index")];
  out.push(body("The master index lists the 18 schools with their stages, prerequisites, course counts and hour totals. Course-level prerequisites (authoritative) are declared in each course listing in Parts I to III and in the companion spreadsheet."));
  const rows = SCHOOLS.map((s) => {
    const cs = s.courses.length;
    const ms = s.courses.reduce((b, c) => b + c.modules.length, 0);
    const ls = s.courses.reduce((b, c) => b + c.modules.reduce((x, m) => x + m.chapters.reduce((y, ch) => y + ch.lessons.length, 0), 0), 0);
    const lo = s.courses.reduce((b, c) => b + c.hours_lo, 0);
    const hi = s.courses.reduce((b, c) => b + c.hours_hi, 0);
    return [s.letter, s.title, s.stage, SCHOOL_PREREQ[s.letter], cs, ms, ls, `${lo} - ${hi}`];
  });
  out.push(tableCaption("Table 9: Master index - the 18 schools"));
  out.push(makeTable(
    ["ID", "School title", "Stage", "Prereq. schools", "Courses", "Modules", "Lessons", "Hours"],
    [6, 34, 12, 12, 9, 9, 9, 15],
    rows, { zebra: true, boldCols: [0] }));
  out.push(...figure(path.join(DIAG, "FDE_Programme_Architecture_Map_v1.0.png"), 576,
    "Figure 2: The programme architecture - 18 schools across six stages, with courses, lesson counts and hour ranges."));
  return out;
}

function schoolBlock(s) {
  const out = [];
  const lo = s.courses.reduce((b, c) => b + c.hours_lo, 0);
  const hi = s.courses.reduce((b, c) => b + c.hours_hi, 0);
  out.push(h2(`School ${s.letter} - ${s.title}`));
  out.push(metaLine(`Stage: ${s.stage}  |  Prerequisite schools: ${SCHOOL_PREREQ[s.letter]}  |  ${s.courses.length} courses  |  ${lo} - ${hi} hours`));
  out.push(body(`School objective: ${s.objective}`));
  out.push(body(`${s.project.name}: ${s.project.brief}`, { italics: true }));
  out.push(body(`Project rubric (each dimension scored 1-4; pass = average 3+, no dimension below 2): ${s.project.rubric.join("; ")}.`, { size: 20, color: P.secondary }));

  for (const c of s.courses) {
    const ls = c.modules.reduce((x, m) => x + m.chapters.reduce((y, ch) => y + ch.lessons.length, 0), 0);
    out.push(h3(`Course ${c.code} - ${c.title}`));
    out.push(metaLine(`Prerequisites: ${c.prereq}  |  ${c.modules.length} modules  |  ${c.modules.reduce((b, m) => b + m.chapters.length, 0)} chapters  |  ${ls} lessons  |  ${c.hours_lo} - ${c.hours_hi} hours`));
    if (c.note) out.push(body(c.note, { size: 20, color: P.secondary, italics: true }));
    for (const m of c.modules) {
      out.push(h4(`${m.code} - ${m.title}  (${m.hours_lo} - ${m.hours_hi} h)`, P.primary));
      if (m.note) out.push(body(m.note, { size: 19, color: P.secondary, italics: true, after: 80 }));
      for (const ch of m.chapters) {
        out.push(new Paragraph({
          keepNext: true,
          spacing: { before: 90, after: 40, line: 312 },
          indent: { left: 220 },
          children: [new TextRun({ text: `${ch.code} - ${ch.title}`, bold: true, size: 20, color: P.accent, font: FONT })],
        }));
        for (const l of ch.lessons) {
          out.push(new Paragraph({
            spacing: { after: 20, line: 312 },
            indent: { left: 620 },
            children: [new TextRun({ text: `${l.code} - ${l.title}`, size: 20, color: P.body, font: FONT })],
          }));
        }
      }
    }
  }
  return out;
}

function sectionParts() {
  const out = [];
  const parts = [
    ["4. Part I - Foundations and Core Engineering (Schools A to H)", ["A", "B", "C", "D", "E", "F", "G", "H"],
     "Part I builds the absolute foundations: the FDE profession, computing and networking, programming and Python engineering, professional developer tooling, data and SQL, full-stack web development, API and enterprise integration, and the mathematics and machine-learning core."],
    ["5. Part II - AI Engineering and Production Systems (Schools I to N)",
     ["I", "J", "K", "L", "M", "N"],
     "Part II develops the AI engineering stack and the production disciplines: deep learning, generative AI and LLM engineering, embeddings and RAG, AI agents, cloud deployment and DevOps, and production engineering with security and observability."],
    ["6. Part III - Customer Engineering and Professional Delivery (Schools O to R)",
     ["O", "P", "Q", "R"],
     "Part III is the FDE differentiator: customer discovery and requirements, engagement-level solution design, system architecture, industry applications, and the capstone engagements, portfolio and job-readiness assessment gates."],
  ];
  for (const [title, letters, intro] of parts) {
    out.push(h1(title));
    out.push(body(intro));
    for (const L of letters) {
      const s = SCHOOLS.find((x) => x.letter === L);
      out.push(...schoolBlock(s));
    }
  }
  return out;
}

function sectionRegister() {
  const out = [h1("7. Correction Register and Re-Audit Statement")];
  out.push(h2("7.1 Correction Register"));
  out.push(body("The register consolidates every quality-audit correction with its status in this version. All P0 and P1 corrections are applied; P2 corrections with supplied rewrites are applied, and the remainder are scheduled for the post-approval revision cycle, exactly as the audit's recommended path specifies."));
  out.push(tableCaption("Table 10: Correction register (audit of 4 December 2026)"));
  out.push(makeTable(
    ["ID", "Priority", "Correction", "Status in v1.0"],
    [7, 9, 44, 40],
    CORRECTIONS, { zebra: true, boldCols: [0] }));
  out.push(h2("7.2 Re-Audit Statement"));
  out.push(body(`Re-audit against the audit's approval conditions: (1) every P0 correction is closed - one ID and listing convention document-wide, breakdowns completed for all 61 courses (${N.chapters} chapters, ${N.lessons} lessons), C2-M05 sequencing resolved, the E2-M04/F4-M05 and O3/School P boundaries fixed, R4 defined, artifacts absent, the index aligned with body titles, and claims made checkable; (2) every P1 correction is closed - SSH, data privacy, algorithmic complexity, team methods and regex added, spiral boundaries documented, hour ranges estimated, the assessment model defined, versions pinned, the lesson template upgraded and prerequisites declared; (3) structure verified - ${SCHOOLS.length} schools, ${N.courses} courses and ${N.modules} modules match the audited source counts exactly, every lesson ID follows the [Course]-C[NN]-L[NN] convention, and all prerequisite references point to earlier courses. No new defects were introduced: all source lesson titles were preserved verbatim where the audit required them, and every rewrite was taken from the audit's Section 9 verbatim.`));
  out.push(body("On this basis the document meets the audit's conditions for approval as v1.0, with the remaining P2 enrichment items (C-22 partially, C-23 and the remainder of C-24) scheduled for the normal post-approval revision cycle. The ID convention is frozen from this version forward: it is the one thing that must never change after lesson production starts.", { after: 200 }));
  return out;
}

/* ---------- footers / headers ---------- */
function pageFooter() {
  return new Footer({
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: P.secondary, font: FONT })],
    })],
  });
}
function bodyHeader() {
  return new Header({
    children: [new Paragraph({
      alignment: AlignmentType.RIGHT,
      border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: P.tInner, space: 4 } },
      children: [new TextRun({ text: "FDE Master Curriculum v1.0", size: 16, color: "9AA7B5", font: FONT })],
    })],
  });
}

/* ---------- assemble ---------- */
const pgSize = { width: 11906, height: 16838 };
const pgMargin = { top: 1440, bottom: 1440, left: 1701, right: 1417 };

const doc = new Document({
  creator: "FDE Learning Academy",
  title: "FDE Master Curriculum v1.0",
  description: "Forward Deployed Engineer - Entry-Level to Job-Ready Programme: Master Curriculum v1.0",
  styles: {
    default: {
      document: {
        run: { font: FONT, size: 22, color: P.body },
        paragraph: { spacing: { line: 312 } },
      },
      heading1: { run: { font: FONT_H, size: 32, bold: true, color: P.primary }, paragraph: { spacing: { before: 420, after: 200, line: 312 } } },
      heading2: { run: { font: FONT_H, size: 26, bold: true, color: P.primary }, paragraph: { spacing: { before: 320, after: 160, line: 312 } } },
      heading3: { run: { font: FONT_H, size: 23, bold: true, color: P.primary }, paragraph: { spacing: { before: 260, after: 120, line: 312 } } },
      heading4: { run: { font: FONT_H, size: 21, bold: true, color: P.accent }, paragraph: { spacing: { before: 200, after: 100, line: 312 } } },
    },
  },
  sections: [
    { // Section 1: cover - margin 0, no footer
      properties: { page: { size: pgSize, margin: { top: 0, bottom: 0, left: 0, right: 0 } } },
      children: buildCoverR1({
        title: "Forward Deployed Engineer - Entry-Level to Job-Ready Programme",
        subtitle: "Master Curriculum v1.0 - the corrected source of truth",
        englishLabel: "MASTER CURRICULUM",
        metaLines: [
          "Version 1.0 - 6 December 2026",
          "18 schools, 61 courses, 299 modules, 598 chapters, 1,353 lessons",
          "Built from the approved curriculum proposal and the quality-audit corrections",
          "FDE Learning Academy",
        ],
        footerLeft: "FDE Master Curriculum",
        footerRight: "Version 1.0",
        palette: P,
      }),
    },
    { // Section 2: front matter - Roman numerals
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: pgSize, margin: pgMargin, pageNumbers: { start: 1, formatType: NumberFormat.UPPER_ROMAN } },
      },
      footers: { default: pageFooter() },
      children: frontMatter(),
    },
    { // Section 3: body - Arabic from 1
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: pgSize, margin: pgMargin, pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } },
      },
      headers: { default: bodyHeader() },
      footers: { default: pageFooter() },
      children: [
        ...sectionOverview(),
        ...sectionRules(),
        ...sectionMasterIndex(),
        ...sectionParts(),
        ...sectionRegister(),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(OUT, buf);
  console.log("wrote", OUT, Math.round(buf.length / 1024) + " KB");
});
