/* Build the FDE Master Curriculum Architecture document (docx-js).
 *
 * Structure: Section 1 R1 cover (DS-1 navy/teal), Section 2 front matter with
 * automatic TOC (Roman numerals), Section 3 body (Arabic from 1).
 * Fonts: Calibri body, Calibri Light headings (user-specified).
 */

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  ImageRun, PageBreak, Header, Footer, PageNumber, NumberFormat,
  AlignmentType, HeadingLevel, WidthType, BorderStyle, ShadingType,
  TableOfContents, SectionType, TableLayoutType, VerticalAlign, ExternalHyperlink,
} = require("docx");
const fs = require("fs");
const path = require("path");

const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, "curriculum.json"), "utf-8"));
const DIAG = "/home/z/my-project/download/diagrams";
const OUT = "/home/z/my-project/download/FDE_Curriculum_Architecture.docx";

/* ---------- palette: DS-1 Deep Sea (navy / teal / white) ---------- */
const P = {
  bg: "0B1C2C", titleColor: "FFFFFF", subtitleColor: "B0B8C0",
  metaColor: "90989F", footerColor: "687078", accent: "529286",
  primary: "0B1C2C", primary2: "14324F", body: "1A2733", secondary: "5A6B77",
  tableHeaderBg: "529286", tableHeaderText: "FFFFFF", tableLine: "BECFCC",
  tableSurface: "E8ECEB", innerLine: "D5DEE2",
};
const BODY_FONT = { ascii: "Calibri", hAnsi: "Calibri", eastAsia: "Calibri" };
const HEAD_FONT = { ascii: "Calibri Light", hAnsi: "Calibri Light", eastAsia: "Calibri Light" };
const CONTENT_W = (11906 - 1701 - 1417) / 1440 * 96; // 585 px at 96 dpi

/* ---------- shared table bits ---------- */
const NB = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: NB, bottom: NB, left: NB, right: NB };
const allNoBorders = { ...noBorders, insideHorizontal: NB, insideVertical: NB };

/* =================== cover (Recipe R1, ported) =================== */

function splitTitleLines(title, charsPerLine) {
  if (title.length <= charsPerLine) return [title];
  const breakAfter = new Set([..."，。、；：！？", ..."的与和及之在于为", ..."-_—–·/", " ", "\t"]);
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

function calcTitleLayoutEn(title, maxWidthTwips, preferredPt = 40, minPt = 24) {
  // Latin glyph width ~= pt * 11 twips (vs pt * 20 for CJK)
  const charsPerLine = (pt) => Math.floor(maxWidthTwips / (pt * 11));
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
  const {
    titleLineCount = 1, titlePt = 36, hasSubtitle = false, hasEnglishLabel = false,
    metaLineCount = 0, fixedHeight = 800, pageHeight = 16838,
    marginTop = 0, marginBottom = 0,
  } = params;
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
  const { titlePt, titleLines } = calcTitleLayoutEn(config.title, availableWidth, 40, 24);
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
      children: [new TextRun({
        text: config.englishLabel.split("").join("  "),
        size: 18, color: C.accent, font: BODY_FONT, characterSpacing: 40,
      })],
    }));
  }
  for (let i = 0; i < titleLines.length; i++) {
    children.push(new Paragraph({
      indent: { left: padL },
      spacing: { after: i < titleLines.length - 1 ? 100 : 300, line: Math.ceil(titlePt * 23), lineRule: "atLeast" },
      children: [new TextRun({ text: titleLines[i], size: titleSize, bold: true, color: C.titleColor, font: HEAD_FONT })],
    }));
  }
  if (config.subtitle) {
    children.push(new Paragraph({
      indent: { left: padL }, spacing: { after: 800 },
      children: [new TextRun({ text: config.subtitle, size: 24, color: C.subtitleColor, font: BODY_FONT })],
    }));
  }
  for (const line of (config.metaLines || [])) {
    children.push(new Paragraph({
      indent: { left: padL + 200 }, spacing: { after: 80 },
      border: { left: accentLeft },
      children: [new TextRun({ text: line, size: 22, color: C.metaColor, font: BODY_FONT })],
    }));
  }
  children.push(new Paragraph({ spacing: { before: spacing.bottomSpacing } }));
  children.push(new Paragraph({
    indent: { left: padL, right: padR },
    border: { top: { style: BorderStyle.SINGLE, size: 2, color: C.accent, space: 8 } },
    spacing: { before: 200 },
    children: [
      new TextRun({ text: config.footerLeft || "", size: 16, color: C.footerColor, font: BODY_FONT }),
      new TextRun({ text: "                                                  ", font: BODY_FONT }),
      new TextRun({ text: config.footerRight || "", size: 16, color: C.footerColor, font: BODY_FONT }),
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
        children,
      })],
    })],
  })];
}

/* =================== content helpers =================== */

let tableNo = 0, figNo = 0;

function h1(text, { first = false } = {}) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    pageBreakBefore: !first,
    spacing: { before: first ? 120 : 360, after: 200, line: 312 },
    children: [new TextRun({ text, bold: true, size: 32, color: P.primary, font: HEAD_FONT })],
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 300, after: 140, line: 312 },
    children: [new TextRun({ text, bold: true, size: 27, color: P.primary2, font: HEAD_FONT })],
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 240, after: 100, line: 312 },
    children: [new TextRun({ text, bold: true, size: 23, color: "1B5E51", font: HEAD_FONT })],
  });
}

function body(text, opts = {}) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: opts.after ?? 120, line: 312 },
    children: [new TextRun({ text, size: 22, color: P.body, font: BODY_FONT, italics: !!opts.italic })],
  });
}

function bodyRuns(runs, opts = {}) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: opts.after ?? 120, line: 312 },
    children: runs,
  });
}

function run(text, o = {}) {
  return new TextRun({ text, size: o.size || 22, bold: !!o.bold, italics: !!o.italic,
    color: o.color || P.body, font: BODY_FONT });
}

function note(text, opts = {}) {
  return new Paragraph({
    spacing: { after: opts.after ?? 160, line: 288 },
    children: [new TextRun({ text, size: 19, italics: true, color: P.secondary, font: BODY_FONT })],
  });
}

function cellPara(text, o = {}) {
  return new Paragraph({
    alignment: o.align || AlignmentType.LEFT,
    spacing: { line: 264, after: 0 },
    children: [new TextRun({ text: String(text), size: o.size || 20, bold: !!o.bold,
      color: o.color || P.body, font: BODY_FONT })],
  });
}

function tCaption(text) {
  tableNo += 1;
  return [
    new Paragraph({
      keepNext: true,
      spacing: { before: 160, after: 80 },
      children: [new TextRun({ text: `Table ${tableNo}: ${text}`, bold: true, size: 20, color: P.primary2, font: BODY_FONT })],
    }),
  ];
}

function makeTable(headers, rows, widths, opts = {}) {
  const dataSize = opts.size || 20;
  const headerRow = new TableRow({
    tableHeader: true, cantSplit: true,
    children: headers.map((h, i) => new TableCell({
      width: { size: widths[i], type: WidthType.PERCENTAGE },
      shading: { type: ShadingType.CLEAR, fill: P.tableHeaderBg },
      margins: { top: 70, bottom: 70, left: 110, right: 110 },
      verticalAlign: VerticalAlign.CENTER,
      children: [cellPara(h, { bold: true, color: P.tableHeaderText, size: dataSize, align: opts.headerAlign || AlignmentType.LEFT })],
    })),
  });
  const dataRows = rows.map((r, idx) => new TableRow({
    cantSplit: true,
    children: r.map((cell, i) => new TableCell({
      width: { size: widths[i], type: WidthType.PERCENTAGE },
      shading: { type: ShadingType.CLEAR, fill: idx % 2 === 0 ? "FFFFFF" : P.tableSurface },
      margins: { top: 60, bottom: 60, left: 110, right: 110 },
      children: [cellPara(cell, { size: dataSize, bold: opts.boldCols ? opts.boldCols.includes(i) : false })],
    })),
  }));
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: P.accent },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: P.accent },
      left: NB, right: NB,
      insideHorizontal: { style: BorderStyle.SINGLE, size: 2, color: P.innerLine },
      insideVertical: NB,
    },
    rows: [headerRow, ...dataRows],
  });
}

function pngSize(buf) {
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

function figure(file, caption, widthPx = 585) {
  figNo += 1;
  const buf = fs.readFileSync(path.join(DIAG, file));
  const { w, h } = pngSize(buf);
  const width = widthPx;
  const height = Math.round(width * (h / w));
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      keepNext: true,
      spacing: { before: 120, after: 40 },
      children: [new ImageRun({ data: buf, transformation: { width, height }, type: "png" })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [new TextRun({ text: `Figure ${figNo}: ${caption}`, bold: true, size: 20, color: P.primary2, font: BODY_FONT })],
    }),
  ];
}

/* profile table (2-col label/value) */
function profileTable(pairs) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: P.accent },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: P.accent },
      left: NB, right: NB,
      insideHorizontal: { style: BorderStyle.SINGLE, size: 2, color: P.innerLine },
      insideVertical: NB,
    },
    rows: pairs.map(([label, value], idx) => new TableRow({
      cantSplit: true,
      children: [
        new TableCell({
          width: { size: 26, type: WidthType.PERCENTAGE },
          shading: { type: ShadingType.CLEAR, fill: idx % 2 === 0 ? "FFFFFF" : P.tableSurface },
          margins: { top: 60, bottom: 60, left: 110, right: 110 },
          children: [cellPara(label, { bold: true, color: P.primary2 })],
        }),
        new TableCell({
          width: { size: 74, type: WidthType.PERCENTAGE },
          shading: { type: ShadingType.CLEAR, fill: idx % 2 === 0 ? "FFFFFF" : P.tableSurface },
          margins: { top: 60, bottom: 60, left: 110, right: 110 },
          children: [cellPara(value)],
        }),
      ],
    })),
  });
}

/* ---------- curriculum section builders ---------- */

function chapterBlock(cid, ch) {
  const tag = ch.tag !== "Core" ? `  [${ch.tag}]` : "";
  const els = [];
  els.push(new Paragraph({
    keepNext: true,
    spacing: { before: 150, after: 40 },
    border: { left: { style: BorderStyle.SINGLE, size: 10, color: P.accent, space: 8 } },
    indent: { left: 60 },
    children: [
      new TextRun({ text: `${cid}  ${ch.title}`, bold: true, size: 21, color: P.primary2, font: BODY_FONT }),
      new TextRun({ text: `${tag}  -  ${ch.hours} h`, bold: false, size: 19, color: P.secondary, font: BODY_FONT }),
    ],
  }));
  const line = (label, text) => new Paragraph({
    keepNext: true,
    indent: { left: 90 },
    spacing: { after: 20, line: 264 },
    children: [
      new TextRun({ text: `${label}: `, bold: true, size: 19, color: "1B5E51", font: BODY_FONT }),
      new TextRun({ text, size: 19, color: P.body, font: BODY_FONT }),
    ],
  });
  els.push(line("Scope", ch.scope));
  els.push(line("Outcome", ch.outcome));
  els.push(line("Exercise", ch.exercise));
  els.push(new Paragraph({
    indent: { left: 90 },
    spacing: { after: 110, line: 264 },
    children: [
      new TextRun({ text: `Lessons (${ch.lessons.length}): `, bold: true, size: 19, color: "1B5E51", font: BODY_FONT }),
      new TextRun({ text: ch.lessons.map(l => l.title).join("  ·  "), size: 19, italics: true, color: P.secondary, font: BODY_FONT }),
    ],
  }));
  return els;
}

function moduleBlock(m, cid) {
  const els = [];
  const tag = m.tag !== "Core" ? `  [${m.tag}]` : "";
  els.push(new Paragraph({
    keepNext: true,
    spacing: { before: 230, after: 60 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: P.innerLine, space: 4 } },
    children: [
      new TextRun({ text: `${cid}-${m.id.split("-").slice(-2)[0]}  ${m.title}`, bold: true, size: 22, color: "1B5E51", font: BODY_FONT }),
      new TextRun({ text: `${tag}  -  ${m.hours} h`, size: 19, color: P.secondary, font: BODY_FONT }),
    ],
  }));
  for (const ch of m.chapters) els.push(...chapterBlock(`${ch.id}`, ch));
  return els;
}

function courseBlock(c) {
  const els = [];
  const tag = c.tag !== "Core" ? `  [${c.tag}]` : "";
  els.push(h3(`${c.id}  ${c.title}${tag}`));
  els.push(body(`${c.desc} The course runs ${c.modules.length} modules and approximately ${c.hours} hours.`, { after: 80 }));
  els.push(new Paragraph({
    spacing: { after: 60, line: 288 },
    indent: { left: 60 },
    children: [
      new TextRun({ text: "Course objectives - the learner will be able to:", bold: true, size: 20, color: P.primary2, font: BODY_FONT }),
    ],
  }));
  c.objectives.forEach((o, i) => {
    els.push(new Paragraph({
      spacing: { after: 30, line: 288 },
      indent: { left: 320, hanging: 200 },
      children: [new TextRun({ text: `${i + 1}.  ${o}`, size: 20, color: P.body, font: BODY_FONT })],
    }));
  });
  for (const m of c.modules) els.push(...moduleBlock(m, c.id));
  return els;
}

function schoolBlock(s) {
  const els = [];
  els.push(h2(`School ${s.num} - ${s.name}`));
  els.push(body(`${s.purpose} ${s.why}`, { after: 140 }));
  els.push(...tCaption(`School ${s.num} profile at a glance`));
  els.push(profileTable([
    ["Identification", `${s.id} - ${s.name}`],
    ["Stage", `Stage ${s.stage} - ${DATA.stages[s.stage - 1].name}`],
    ["Prerequisites", s.prereq_label === "None" ? "None - first school of the programme" : `${s.prereq_label} (${s.prereq_ids.join(", ")})`],
    ["Volume", `${s.courses ? s.courses.length : 0} courses - ${s.chapter_count} chapters - ${s.lesson_count} lessons - ${s.hours} learning hours`],
    ["Learning outcomes", s.outcomes.join(";  ") + "."],
    ["Required tools", s.tools.join("; ") + "."],
    ["School project", `${s.project.name}. ${s.project.what}`],
    ["Skills acquired", s.skills.join("; ") + "."],
  ]));
  els.push(new Paragraph({ spacing: { after: 60 } }));
  for (const c of s.courses) els.push(...courseBlock(c));
  return els;
}

/* =================== body assembly =================== */

const B = [];
const T = DATA.totals;

/* ---- 1. Executive Summary ---- */
B.push(h1("Executive Summary", { first: true }));
B.push(body(
  `This document is the master curriculum architecture for the Forward Deployed Engineer (FDE) learning programme, a complete path that takes a learner with basic computer knowledge and no professional engineering experience to entry-level, job-ready capability. Its purpose is review and approval: nothing in this architecture proceeds to lesson writing until it has been signed off. The programme exists because a specific gap in the software industry now has a name - engineers who are deployed alongside customers, who can discover requirements, design solutions, build and integrate applications, deploy them to production, and communicate engineering decisions to non-technical stakeholders. Product engineering academies teach how to build inside a team; this programme additionally teaches how to deliver into a customer's world.`));
B.push(body(
  `The curriculum is organized as four stages and eighteen schools, and every school, course, module, chapter and lesson carries a hierarchical identification code. Stage 1 builds absolute-beginner foundations: the role itself, how computers and the internet work, programming with Python, the command line and Linux, Git and GitHub, and the mathematics and statistics AI work depends on. Stage 2 builds the professional engineering core: data structures and problem solving, SQL and relational databases, frontend development with JavaScript, TypeScript and React, backend development and REST APIs, data handling and integration, and system design. Stage 3 turns the core onto AI application engineering: machine learning foundations, generative AI and large language models, prompt engineering with structured outputs, embeddings and vector databases, retrieval-augmented generation, agents and tool calling, enterprise integration, full-stack AI application development, evaluation, and production deployment with Docker, CI/CD, security and monitoring. Stage 4 concentrates the customer-facing half of the role and ends in a simulated-customer capstone built to production standards.`));
B.push(body(
  `The numbers: ${T.courses} courses, ${T.modules} modules, ${T.chapters} chapters and ${T.lessons} lessons, in a ${T.hours}-hour learning budget (${T.core_hours} core hours plus ${T.optional_hours} optional and ${T.specialization_hours} specialization hours). Every chapter is specified in this document with its scope, intended outcome and a named practical exercise, and the same inventory is delivered as a filterable companion workbook. Assessment runs on published rubrics at five levels, from end-of-chapter knowledge checks to the capstone examination. The programme is deliberately vendor-neutral: deployment labs run on local machines and one free-tier platform-as-a-service, model access works through any OpenAI-compatible endpoint plus local models, and every technology choice is justified and mapped for transferability.`));
B.push(...tCaption("The programme at a glance"));
B.push(makeTable(
  ["Stage", "Name", "Schools", "Chapters", "Hours", "What the stage establishes"],
  DATA.stages.map(st => [
    String(st.num), st.name, st.schools, String(st.chapter_count), `${st.hours} h`,
    st.intent.split(". ")[0].replace(/^[A-Z]/, c => c.toLowerCase()) + ".",
  ]),
  [9, 23, 11, 12, 11, 34]));
B.push(note("All figures in this document are computed directly from the curriculum data files and cross-checked by live formulas in the companion workbook."));

/* ---- 2. How This Curriculum Is Organized ---- */
B.push(h1("How This Curriculum Is Organized"));
B.push(body(
  `The programme uses a five-level hierarchy: Schools contain Courses; Courses contain Modules; Modules contain Chapters; Chapters contain Lessons. A School is the largest unit - a major competence area with its own purpose, prerequisites, project and assessment identity. A Course is a coherent block of skill that can be assessed as a whole. A Module is the planning and hour-budget unit: a themed group of chapters that a learner can schedule and review together. A Chapter is the study unit: two to four hours of work consisting of three to four lessons plus one named practical exercise. A Lesson is a single focused session of roughly thirty to fifty minutes.`));
B.push(body(
  `Every unit carries a hierarchical identification code that is used consistently in this document, in the companion workbook and in every future lesson document. The code reads from the largest unit to the smallest, so any content in the programme can be located from its identifier alone. Figure 1 shows how a code decomposes.`));
B.push(...figure("D5_id_scheme.png", "How curriculum identification codes decompose", 560));
B.push(body(
  `Content is tagged at three levels of priority. Core content is required for job-readiness and drives the stage gates. Optional content is valuable but skippable without breaking dependencies - recommended on a second pass or when a learner targets a specific strength. Specialization content is role-specific depth, best deferred until the learner's target role is clear. In this document, tags appear in square brackets next to the unit they qualify; in the workbook they can be filtered directly.`));
B.push(...tCaption("Content tags and their meaning"));
B.push(makeTable(
  ["Tag", "Meaning", "Volume in this programme"],
  [
    ["Core", "Required for job-readiness; assessed at stage gates.", `${T.core_hours} hours across the stages`],
    ["Optional", "Valuable enrichment; skippable without breaking prerequisites.", `${T.optional_hours} hours total`],
    ["Specialization", "Role-specific depth for particular career directions.", `${T.specialization_hours} hours total`],
  ],
  [14, 56, 30]));
B.push(body(
  `Learning hours are budgeted per module and stated per chapter, rather than per calendar week: the programme is deliberately pace-flexible. A chapter budget of three hours means three hours of study including its exercise, not including optional revisiting. Each school profile in Part B states its own totals, and the workbook recomputes every total live. As orientation only: at fifteen hours per week the programme takes roughly eighteen months; at twenty-five hours per week, about eleven months.`, { after: 140 }));

/* ---- 3. Programme Architecture ---- */
B.push(h1("Programme Architecture and the Four Stages"));
B.push(h2("The Four Stages"));
for (const st of DATA.stages) {
  B.push(bodyRuns([
    run(`Stage ${st.num} - ${st.name} (Schools ${st.schools}). `, { bold: true }),
    run(`${st.intent} Stage gate: ${st.gate}`),
  ], { after: 140 }));
}
B.push(h2("Programme Architecture at a Glance"));
B.push(body(
  `Figure 2 shows the full architecture: four stage bands, the eighteen schools inside them, each school's hour weight and its course and chapter volume. The intended reading is top to bottom, left to right within a stage. The visual weight is deliberate: the AI application engineering stage carries the largest single share of hours, but it stands on the complete software and data engineering core beneath it.`));
B.push(...figure("D1_programme_architecture.png", "The complete programme architecture: four stages, eighteen schools"));
B.push(h2("The Eighteen Schools"));
B.push(...tCaption("Complete school list with volume and hour budget"));
B.push(makeTable(
  ["ID", "School", "Stage", "Courses", "Chapters", "Hours"],
  DATA.schools.map(s => [s.id, s.name, String(s.stage),
    String(s.courses.length), String(s.chapter_count), `${s.hours} h`]),
  [7, 45, 11, 13, 13, 11], { boldCols: [1] }));
B.push(body(
  `Full profiles - purpose, FDE relevance, prerequisites, outcomes, tools, projects and skills - follow in Part B of this document, one section per stage and per school.`, { after: 140 }));
B.push(h2("Subject-Area Coverage Traceability"));
B.push(body(
  `The programme brief named thirty-two subject areas. Each has exactly one home in the architecture, recorded below. Where a subject was merged, split or re-sequenced, the note states why; the design decisions are consolidated in the next section.`));
B.push(...tCaption("Subject-area traceability: all thirty-two required areas and their homes"));
B.push(makeTable(
  ["Subject area", "Home", "Coverage decision"],
  DATA.subject_areas.map(a => [a.area, a.home, a.note]),
  [30, 8, 62], { size: 19 }));
B.push(h2("Design Decisions and Gap Corrections"));
B.push(body(
  `Consolidating thirty-two subject areas into eighteen schools required deliberate corrections. These are the decisions a reviewer should examine first, because they define the architecture's shape.`));
const decisions = [
  ["Programming and Python merged into one school", "A language-agnostic programming-fundamentals course followed by a Python course would double study time while teaching transferable syntax twice. School 3 teaches programming through Python from the first chapter, and the transferable concepts are named as they appear."],
  ["Cosine similarity taught in Stage 1 mathematics", "Embeddings and vector search (School 14, School 15) depend on vector similarity. Teaching dot products and cosine similarity in School 6 means the AI schools never pause for mathematics; they apply what is already known."],
  ["HTTP fundamentals front-loaded into internet fundamentals", "Backend development, API consumption and webhooks all assume HTTP. School 2 teaches the request-response model, methods, status codes and HTTPS once, so School 10 can spend its hours on design and security rather than networking basics."],
  ["Deep learning at working depth, not research depth", "School 13's second course trains intuition about neural networks and competence with pretrained models and embeddings, which is what FDE work requires. Fine-tuning theory is tagged [Specialization]; production AI work today composes pretrained services far more often than it trains models."],
  ["Component-based UI (React) added beyond the original list", "The original thirty-two areas name HTML, CSS and frontend fundamentals only. A single compact React course (School 9, Course 3) was added because the AI application project and the capstone require component-based interface literacy, and job postings for FDE-adjacent roles consistently expect it. Scope is deliberately capped at working depth."],
  ["Enterprise integration anchored in the AI school", "Integration engineering (CRMs, ERPs, OAuth2, sync patterns) lives in School 15, Course 3 rather than in the data school, because modern FDE integration work is inseparable from AI application delivery. The original data-handling area (area 11) keeps pipelines and ETL; enterprise patterns moved to where they are applied."],
  ["Security, privacy and responsible AI as a production course", "School 17, Course 4 anchors the topic, while its threads appear earlier exactly where they are used: secrets in backend configuration, authorization in multi-tenant APIs, prompt injection where models meet untrusted content. A single isolated security school would arrive too late to shape habits."],
  ["Customer discovery appears twice, deliberately flagged", "School 1 gives an awareness-level preview of the engagement lifecycle; School 18, Course 1 does the working-depth work of discovery, interviews and requirements. The split is explicit so the two do not duplicate: School 1 stays conceptual and vocabulary-building."],
  ["Monitoring and observability placed after deployment", "School 17, Course 5 teaches operations after learners have deployed something worth operating. Debugging habits themselves are introduced progressively from School 3 (debugging your first programs) onward."],
  ["Evaluation positioned after systems exist to evaluate", "Testing and evaluation of AI systems (School 16) follows RAG and agents (School 15), so golden sets and judges are built against systems the learner has already constructed rather than hypotheticals."],
  ["Tool interoperability taught through MCP as one example of a pattern", "The Model Context Protocol is included in School 15 as an open-standard illustration of how models connect to tools and data sources; the teaching point is the pattern, not the protocol."],
  ["Node.js included as optional, not core", "Some customer stacks are JavaScript. A two-chapter optional module in School 10 gives recognition literacy without making a second backend language a job-ready requirement."],
];
for (const [t, d] of decisions) {
  B.push(bodyRuns([run(`${t}. `, { bold: true, color: P.primary2 }), run(d)], { after: 100 }));
}

/* ---- 4-7. Stage parts with schools ---- */
const stageIntros = {
  1: `Stage 1 carries the learner from basic computer knowledge to working technical foundations. Its schools are deliberately ordered: the role and its habits first, so every skill lands in a customer context; then machines, networks and the web; then programming with Python as the single largest foundation school; then the terminal, Linux and remote work; then Git and GitHub; and finally the mathematics and statistics that Stage 3 will lean on. The stage gate asks for a small tested program in a managed repository and a spoken explanation of how it runs on a machine and over the internet.`,
  2: `Stage 2 builds the professional engineering core. Problem solving and data structures come first so that every later school can reason about cost of operations; databases and SQL precede backend development because APIs persist to databases; the frontend school and the backend school can interleave in study, and both feed the full-stack work of Stage 3; data handling supplies the pipelines that make customer data usable; and system design closes the stage by teaching the learner to defend the architectures they can now build. The stage gate asks for a schema, a secured documented API over it, a component-based frontend, a repeatable data load, and a written design defense.`,
  3: `Stage 3 is the AI application engineering spine and the most dependency-dense part of the programme. Machine learning foundations precede generative AI; prompting, structured outputs, embeddings and vector databases precede retrieval-augmented generation; RAG and tool calling precede the full-stack AI application project; evaluation is built against systems the learner has already shipped; and the production school turns the running application into a deployed, observed, secured one. The stage gate asks for a grounded AI application, deployed on public infrastructure with tests, monitoring and a runbook.`,
  4: `Stage 4 concentrates the customer-facing half of the FDE role into one unbroken block. Discovery feeds requirements, requirements feed the solution design, the design governs three capstone build sprints, and the career course converts the whole programme into a portfolio and interview capability while the capstone is fresh. The stage gate is the capstone examination itself: a deployed, documented, demonstrated system delivered to a simulated customer.`,
};
const stageHeaders = {
  1: "Part B1. Stage 1 - Absolute Beginner Foundations (Schools 1-6)",
  2: "Part B2. Stage 2 - Core Software and Data Engineering (Schools 7-12)",
  3: "Part B3. Stage 3 - AI Application Engineering and Deployment (Schools 13-17)",
  4: "Part B4. Stage 4 - Customer-Facing Engineering and Production Projects (School 18)",
};
for (const st of DATA.stages) {
  B.push(h1(stageHeaders[st.num]));
  B.push(body(stageIntros[st.num], { after: 160 }));
  B.push(...tCaption(`Stage ${st.num} school inventory`));
  B.push(makeTable(
    ["ID", "School", "Chapters", "Hours"],
    DATA.schools.filter(s => s.stage === st.num)
      .map(s => [s.id, s.name, String(s.chapter_count), `${s.hours} h`]),
    [8, 62, 15, 15]));
  for (const s of DATA.schools.filter(s => s.stage === st.num)) {
    B.push(...schoolBlock(s));
  }
}

/* ---- 8. Dependency map ---- */
B.push(h1("Part C1. Prerequisite Dependency Map"));
B.push(body(
  `The architecture enforces one rule without exception: every prerequisite references an earlier school, and every later school names exactly what it assumes. Figure 3 shows the dependency structure in study order: arrows connect consecutive-school prerequisites, and each school's 'needs' pill lists its remaining earlier-school prerequisites. The full data view follows in Table 6 and in the workbook's Dependency Map sheet.`));
B.push(...figure("D2_prerequisite_map.svg".replace("svg", "png"), "Prerequisite dependencies across the eighteen schools"));
B.push(...tCaption("Complete prerequisite listing"));
B.push(makeTable(
  ["School", "Prerequisites", "Why those prerequisites"],
  DATA.schools.map(s => [
    `${s.id} - ${s.name}`,
    s.prereq_label === "None" ? "None" : s.prereq_label,
    s.purpose.split(". ")[0] + ".",
  ]),
  [31, 18, 51], { size: 19 }));
B.push(note("Dependency rationale in this table states each school's core purpose; the fuller argument for each dependency appears in the school's own profile in Part B."));

/* ---- 9. Competency map ---- */
B.push(h1("Part C2. Skills-to-Role Competency Map"));
B.push(body(
  `The programme targets entry-level Forward Deployed Engineer capability, which is a broad, integration-shaped profile rather than a deep specialist one. Table 7 states, for every skill area the programme teaches, the depth an entry-level FDE should reach and the depth a learner would hold for four adjacent roles. Depth levels: Core means performing independently at entry level; Working means performing with occasional guidance; Aware means understanding concepts and vocabulary with limited hands-on.`));
B.push(...tCaption("Skills-to-role competency map"));
B.push(makeTable(
  ["Skill area", ...DATA.role_map.roles],
  DATA.role_map.rows.map(r => r.map(String)),
  [25, 15, 15, 15, 15, 15], { size: 19, headerAlign: AlignmentType.CENTER }));
B.push(body(
  `Two readings of this map matter for review. First, the target role's column is dominated by Core entries in the integration-shaped skills - SQL, APIs, LLM application work, RAG, deployment, discovery and design - and by Working entries in the specialist edges, which is the intended shape of an entry-level generalist. Second, the [Specialization] modules in the curriculum (fine-tuning theory, model serving formats, advanced query transformation, agent deep-dives) exist precisely to lift learners from Working toward Core for the AI/ML Engineer column, and should be recommended to learners based on target role, not completed by default.`, { after: 140 }));

/* ---- 10. Project map ---- */
B.push(h1("Part C3. Project Progression Map"));
B.push(body(
  `Every school ends in one flagship project, and the projects are designed as a ladder: each artifact is committed to the portfolio repository created in School 1, and later projects deliberately reuse earlier ones. The support-ticket domain introduced in School 8 is served by an API in School 10, given a frontend in School 9, modeled in School 13, enriched with retrieval and tools in School 15, assembled into a full-stack copilot in School 16, deployed in School 17 and re-scoped for the capstone in School 18. Figure 4 shows the ladder; Table 8 gives the full descriptions.`));
B.push(...figure("D3_project_ladder.png", "The project ladder: eighteen cumulative flagship projects"));
B.push(...tCaption("Complete project listing with skills proven"));
B.push(makeTable(
  ["Project", "School", "What the learner builds", "Skills proven"],
  DATA.schools.map(s => [
    `${s.project.name}`,
    `${s.id} - ${s.name}`,
    s.project.what,
    s.project.skills.join("; ") + ".",
  ]),
  [18, 20, 40, 22], { size: 19, boldCols: [0] }));
B.push(body(
  `The complexity ramp is deliberate: the first project is a repository and a written analysis; the last is a deployed, monitored, documented AI application delivered through a simulated customer engagement. Reviewers should check the ladder for two properties: that no project requires skills the curriculum has not yet taught, and that every project produces portfolio evidence a hiring reviewer can inspect.`, { after: 140 }));

/* ---- 11. Assessment ---- */
B.push(h1("Part D. Assessment Strategy"));
B.push(body(DATA.assessment.philosophy));
B.push(...tCaption("The five assessment levels"));
B.push(makeTable(
  ["Level", "Scope", "Form", "Rubric basis"],
  DATA.assessment.levels.map(l => [
    l.name, l.scope, l.form, l.rubric,
  ]),
  [17, 15, 36, 32], { size: 19, boldCols: [0] }));
B.push(body(
  `Figure 5 shows how the levels stack: each level of the content hierarchy ends in its own check, and each level's artifacts feed the next. The stage-gate walkthrough is deliberately oral - the learner records a walkthrough of the stage's portfolio and answers 'why' questions - because customer-facing explanation is itself a program outcome that written tests cannot measure.`));
B.push(...figure("D4_assessment_framework.png", "The five-level assessment framework"));
B.push(body(DATA.assessment.rubric_scale));
B.push(body(DATA.assessment.ai_use_policy));
B.push(body(
  `Answer keys and worked solutions are produced during lesson writing (the next phase of this programme), not in this architecture document. The architecture fixes what each assessment must measure; lesson documents fix the exact items.`, { after: 140 }));

/* ---- 12. Study sequence ---- */
B.push(h1("Part E. Suggested Study Sequence"));
B.push(body(
  `The programme is pace-flexible, but its order is not. The sequence below is the recommended path through the schools, including the two deliberate parallel tracks and the checkpoints that protect against advancing on shaky foundations.`));
B.push(...tCaption("Recommended sequence and checkpoints"));
B.push(makeTable(
  ["Step", "Sequence decision", "Guidance"],
  DATA.study_sequence.map(s => [String(s.step), s.title, s.detail]),
  [7, 30, 63], { size: 19, boldCols: [1] }));
B.push(body(DATA.placement_note));
B.push(...tCaption("Pacing orientation (indicative only)"));
B.push(makeTable(
  ["Study intensity", "Approximate programme duration", "Suits"],
  [
    ["15 hours per week", "about 18 months", "learners working full time"],
    ["20 hours per week", "about 14 months", "learners working part time"],
    ["25 hours per week", "about 11 months", "focused career switchers"],
    ["30 hours per week", "about 9 months", "full-time intensive study"],
  ],
  [26, 34, 40]));
B.push(note("The programme itself carries no calendar; these durations exist only to help learners plan. The workbook's hour budgets are the authoritative reference."));

/* ---- 13. Technology choices ---- */
B.push(h1("Part F1. Technology Choices and Vendor Neutrality"));
B.push(body(
  `The programme teaches through specific tools because competence requires practice, but it is designed so that no job outcome depends on any single vendor. Table 11 records every choice, its rationale and its transfer. Deployment labs run on the learner's own machine and one free-tier platform-as-a-service; model access works through any OpenAI-compatible endpoint and through local models via Ollama; the vector stores, databases and frameworks are open-source. Learners meet commercial cloud consoles conceptually in School 17 and map the same deployment steps to major-cloud equivalents during exercises, so the vocabulary transfers without the curriculum depending on any provider's free-tier policies.`));
B.push(...tCaption("Technology choices, rationale and transferability"));
B.push(makeTable(
  ["Area", "Choice", "Rationale", "Transferability"],
  DATA.tech_choices.map(t => [t.area, t.choice, t.why, t.transfer]),
  [15, 22, 40, 23], { size: 19, boldCols: [1] }));

/* ---- 14. References ---- */
B.push(h1("Part F2. References and Official Documentation"));
B.push(body(
  `Lesson content in the next phase cites these sources. They are the official documentation entry points for each technology and framework in the programme, listed by domain. All are public, current and vendor-maintained.`));
for (const grp of DATA.references) {
  B.push(new Paragraph({
    keepNext: true,
    spacing: { before: 220, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: P.innerLine, space: 4 } },
    children: [new TextRun({ text: grp.group, bold: true, size: 23, color: "1B5E51", font: HEAD_FONT })],
  }));
  for (const item of grp.items) {
    B.push(new Paragraph({
      spacing: { after: 40, line: 288 },
      indent: { left: 320, hanging: 200 },
      children: [
        new TextRun({ text: `${item.name}. `, size: 20, color: P.body, font: BODY_FONT }),
        new ExternalHyperlink({
          link: item.url,
          children: [new TextRun({ text: item.url, size: 20, color: "1B5E8C", underline: {}, font: BODY_FONT })],
        }),
      ],
    }));
  }
}

/* ---- 15. Appendix A ---- */
B.push(h1("Appendix A. Companion Workbook Guide"));
B.push(body(
  `The Excel workbook delivered alongside this document (FDE_Curriculum_Inventory.xlsx) contains the same architecture in filterable form. Reviewers are encouraged to review in both places: this document for reading, the workbook for checking. The workbook's totals are live formulas, and its Review sheet cross-checks this document's headline numbers automatically - all checks currently pass.`));
B.push(...tCaption("Workbook sheets and how to use them during review"));
B.push(makeTable(
  ["Sheet", "Contents", "How reviewers should use it"],
  [
    ["Overview", "Programme totals, hours by stage, hours by tag (live formulas).", "Verify headline numbers at a glance."],
    ["Curriculum Inventory", "One row per chapter: IDs, titles, hours, tag, scope, outcome, exercise, lesson count.", "Filter by Stage, School, Tag or Module to review any slice; sort by hours to audit effort distribution."],
    ["Lesson Inventory", "One row per lesson with its full code and title.", "Check lesson granularity and naming quality."],
    ["School Summary", "Per-school profile: prerequisites, purpose, project, skills, hours.", "Review school identities and hour balance."],
    ["Dependency Map", "Every school with its prerequisites and stage gate.", "Check for cycles or missing prerequisites."],
    ["Competency Map", "Skill-by-role depth matrix.", "Judge the entry-level FDE target shape."],
    ["Project Map", "All eighteen projects with descriptions and skills.", "Review the progression ramp."],
    ["References", "All official documentation sources with URLs.", "Verify source quality."],
    ["Review", "Live integrity cross-checks between sheets.", "Confirm all rows read PASS before relying on totals."],
  ],
  [17, 42, 41], { size: 19, boldCols: [0] }));

/* ---- 16. Appendix B ---- */
B.push(h1("Appendix B. Review, Approval and What Happens Next"));
B.push(body(
  `This architecture is submitted for review in six parts. Part A (the programme overview, organization, architecture and design decisions) defines intent. Part B (the four stage sections with all eighteen schools, courses, modules, chapters and lessons) defines content. Part C (dependency, competency and project maps) defines structure. Part D defines assessment. Part E defines the study pathway. Part F defines technology choices and sources.`));
B.push(body(
  `Suggested review questions: Is any prerequisite missing or too strong anywhere in Table 6? Does the hour balance across stages (Table 1) match your expectation of an entry-level profile? Are the eighteen flagship projects the right artifacts for a hiring portfolio? Is anything in the tag set wrongly optional - or wrongly core? Comments against chapter rows are easiest to give through the workbook's Curriculum Inventory sheet, filtered to the school in question.`));
B.push(body(
  `After approval, the next phase is lesson writing: for each of the 393 chapters, a full lesson document following the standard lesson structure - introduction and FDE relevance, learning objectives and prerequisites, detailed explanations and terminology, step-by-step demonstrations, diagrams, runnable code with expected output, real-world applications and common mistakes, troubleshooting, exercises with knowledge checks, and summary takeaways. Lessons are written school by school in dependency order, beginning with School 1, and each batch is delivered for the same review loop before the next begins.`, { after: 200 }));

/* =================== document =================== */

const pgSize = { width: 11906, height: 16838 };
const pgMargin = { top: 1440, bottom: 1440, left: 1701, right: 1417 };

function pageNumFooter() {
  return new Footer({
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "808080", font: BODY_FONT })],
    })],
  });
}

function docHeader() {
  return new Header({
    children: [new Paragraph({
      alignment: AlignmentType.RIGHT,
      border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: P.innerLine, space: 4 } },
      children: [new TextRun({
        text: "Forward Deployed Engineer - Master Curriculum Architecture (v1.0 for review)",
        size: 16, color: "808080", font: BODY_FONT,
      })],
    })],
  });
}

const doc = new Document({
  creator: "Z.ai",
  title: "Forward Deployed Engineer - Master Curriculum Architecture",
  styles: {
    default: {
      document: {
        run: { font: BODY_FONT, size: 22, color: P.body },
        paragraph: { spacing: { line: 312 } },
      },
      heading1: {
        run: { font: HEAD_FONT, size: 32, bold: true, color: P.primary },
        paragraph: { spacing: { before: 360, after: 200, line: 312 }, outlineLevel: 0 },
      },
      heading2: {
        run: { font: HEAD_FONT, size: 27, bold: true, color: P.primary2 },
        paragraph: { spacing: { before: 300, after: 140, line: 312 }, outlineLevel: 1 },
      },
      heading3: {
        run: { font: HEAD_FONT, size: 23, bold: true, color: "1B5E51" },
        paragraph: { spacing: { before: 240, after: 100, line: 312 }, outlineLevel: 2 },
      },
    },
  },
  sections: [
    { /* Section 1: cover - margin 0, no header/footer */
      properties: {
        page: { size: pgSize, margin: { top: 0, bottom: 0, left: 0, right: 0 } },
      },
      children: buildCoverR1({
        englishLabel: "MASTER CURRICULUM ARCHITECTURE",
        title: "Forward Deployed Engineer",
        subtitle: "Complete Entry-Level to Job-Ready Learning Programme - Master Curriculum Architecture, Version 1.0",
        metaLines: [
          "Structure: 4 stages  -  18 schools  -  39 courses  -  121 modules",
          "Content: 393 chapters  -  1,572 lessons",
          "Learning-hour budget: 1,169 hours (flexible, self-paced)",
          "Status: submitted for architecture review - December 2026",
        ],
        footerLeft: "Forward Deployed Engineer Learning Programme",
        footerRight: "December 2026",
        palette: P,
      }),
    },
    { /* Section 2: front matter - Roman numerals, TOC */
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: pgSize, margin: pgMargin,
          pageNumbers: { start: 1, formatType: NumberFormat.UPPER_ROMAN } },
      },
      footers: { default: pageNumFooter() },
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 480, after: 360 },
          children: [new TextRun({ text: "Table of Contents", bold: true, size: 32, color: P.primary, font: HEAD_FONT })],
        }),
        new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-3" }),
        new Paragraph({
          spacing: { before: 200 },
          children: [new TextRun({
            text: "Note: This Table of Contents is generated via field codes. To ensure page number accuracy after editing, please right-click the TOC and select \"Update Field\".",
            italics: true, size: 18, color: "888888", font: BODY_FONT,
          })],
        }),
      ],
    },
    { /* Section 3: body - Arabic from 1 */
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: pgSize, margin: pgMargin,
          pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } },
      },
      headers: { default: docHeader() },
      footers: { default: pageNumFooter() },
      children: B,
    },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(OUT, buf);
  console.log(`Saved ${OUT} (${Math.round(buf.length / 1024)} KB)`);
  console.log(`Tables: ${tableNo}, Figures: ${figNo}`);
});
