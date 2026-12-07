// generate_course1_book.js — FDE Academy Course 1 single-volume course book.
//
// One professional volume: designed cover (recipe R1, palette WM-1 Warm Teal),
// front matter (About / How to use / At a glance / TOC), six module parts with
// divider pages, all 38 chapters (globally renumbered 1-38, figures renumbered
// per chapter), and a compiled A-Z glossary of the course terminology.
//
// Section architecture (3 sections): cover (margin 0) / front matter (Roman) /
// body (Arabic from 1). TOC field range 1-2 (parts + chapters).
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  ImageRun, Header, Footer, PageNumber, NumberFormat, AlignmentType,
  HeadingLevel, WidthType, BorderStyle, ShadingType, SectionType,
  TableOfContents, TableLayoutType, PageBreak,
} = require("docx");
const fs = require("fs");
const path = require("path");
const lib = require("./course1_book_lib.js");

const OUT = "/home/z/my-project/download/FDE_Academy_Course_1_Book_Computer_Literacy.docx";
const ASSETS = lib.ASSETS;

// ---------------------------------------------------------------- palette WM-1 (Warm Teal — education)
const P = {
  bg: "F4F1E9", primary: "15857A", accent: "FF6A3B", ink: "1A2B32", body: "26313A",
  secondary: "5A6570",
  cover: { titleColor: "15857A", subtitleColor: "606060", metaColor: "707070", footerColor: "A0A0A0" },
  table: { headerBg: "15857A", headerText: "FFFFFF", accentLine: "15857A", innerLine: "D5D0C8", surface: "F0EDE5" },
};
const EN = { ascii: "Times New Roman", eastAsia: "Times New Roman" };
const ENH = { ascii: "Arial", eastAsia: "Arial" };
const NB = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: NB, bottom: NB, left: NB, right: NB };
const allNoBorders = { ...noBorders, insideHorizontal: NB, insideVertical: NB };
const CELLM = { top: 60, bottom: 60, left: 110, right: 110 };

function safeText(v, ph) {
  if (v === undefined || v === null || v === "" || String(v) === "NaN" || String(v) === "undefined") return ph || "";
  return String(v);
}

// ---------------------------------------------------------------- cover helpers (design-system, English width variant)
function splitTitleLines(title, charsPerLine) {
  if (title.length <= charsPerLine) return [title];
  const breakAfter = new Set([...",.;:!?", ..." -_/·—–"]);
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
  const charWidth = (pt) => pt * 11; // Latin ~55% of CJK width
  const charsPerLine = (pt) => Math.floor(maxWidthTwips / charWidth(pt));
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
      children: [new TextRun({ text: config.englishLabel.split("").join("  "), size: 18, color: P.primary, font: ENH, characterSpacing: 40 })],
    }));
  }
  for (let i = 0; i < titleLines.length; i++) {
    children.push(new Paragraph({
      indent: { left: padL },
      spacing: { after: i < titleLines.length - 1 ? 100 : 300, line: Math.ceil(titlePt * 23), lineRule: "atLeast" },
      children: [new TextRun({ text: titleLines[i], size: titleSize, bold: true, color: P.cover.titleColor, font: ENH })],
    }));
  }
  if (config.subtitle) {
    children.push(new Paragraph({
      indent: { left: padL }, spacing: { after: 800 },
      children: [new TextRun({ text: config.subtitle, size: 24, color: P.cover.subtitleColor, font: ENH })],
    }));
  }
  for (const line of (config.metaLines || [])) {
    children.push(new Paragraph({
      indent: { left: padL + 200 }, spacing: { after: 80 },
      border: { left: accentLeft },
      children: [new TextRun({ text: line, size: 24, color: P.cover.metaColor, font: ENH })],
    }));
  }
  children.push(new Paragraph({ spacing: { before: spacing.bottomSpacing } }));
  children.push(new Paragraph({
    indent: { left: padL, right: padR },
    border: { top: { style: BorderStyle.SINGLE, size: 2, color: P.accent, space: 8 } },
    spacing: { before: 200 },
    children: [
      new TextRun({ text: config.footerLeft || "", size: 16, color: P.cover.footerColor, font: ENH }),
      new TextRun({ text: "                                        " }),
      new TextRun({ text: config.footerRight || "", size: 16, color: P.cover.footerColor, font: ENH }),
    ],
  }));
  return [new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: allNoBorders,
    rows: [new TableRow({
      height: { value: 16838, rule: "exact" },
      children: [new TableCell({
        shading: { type: ShadingType.CLEAR, fill: P.bg }, borders: noBorders, verticalAlign: "top",
        children,
      })],
    })],
  })];
}

// ---------------------------------------------------------------- body element helpers
const body = (t, opts = {}) => new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { line: 312, before: opts.before || 0, after: opts.after === undefined ? 130 : opts.after },
  keepNext: !!opts.keepNext,
  children: [new TextRun({ text: safeText(t), size: 22, color: P.body, font: EN, italics: !!opts.italics })],
});
const bullet = (t) => new Paragraph({
  bullet: { level: 0 }, alignment: AlignmentType.LEFT,
  spacing: { line: 312, after: 60 },
  children: [new TextRun({ text: safeText(t), size: 22, color: P.body, font: EN })],
});
const labeled = (label, text) => new Paragraph({
  alignment: AlignmentType.LEFT, spacing: { line: 312, after: 60 }, indent: { left: 240 },
  children: [
    new TextRun({ text: label + " — ", bold: true, size: 22, color: P.primary, font: EN }),
    new TextRun({ text: safeText(text), size: 22, color: P.body, font: EN }),
  ],
});
const numbered = (n, t) => new Paragraph({
  indent: { left: 360, hanging: 280 }, spacing: { line: 312, after: 60 },
  children: [
    new TextRun({ text: `${n}. `, bold: true, size: 22, color: P.primary, font: EN }),
    new TextRun({ text: safeText(t), size: 22, color: P.body, font: EN }),
  ],
});
const hintPara = (t) => new Paragraph({
  spacing: { line: 312, after: 120 }, indent: { left: 240 },
  border: { left: { style: BorderStyle.SINGLE, size: 8, color: P.accent, space: 10 } },
  children: [
    new TextRun({ text: "Hint: ", bold: true, size: 22, color: P.accent, font: EN }),
    new TextRun({ text: safeText(t), italics: true, size: 22, color: "4A545C", font: EN }),
  ],
});
// bold lead-in line (concept terms, worked-example titles, activity titles, answer labels)
const lead = (t, opts = {}) => new Paragraph({
  keepNext: true, spacing: { before: opts.before === undefined ? 200 : opts.before, after: 80, line: 312 },
  children: [new TextRun({ text: safeText(t), bold: true, size: opts.size || 22, color: opts.color || P.ink, font: EN })],
});

// section heading (H3): numbered anatomy section inside a chapter
const h3 = (t, opts = {}) => new Paragraph({
  heading: HeadingLevel.HEADING_3, keepNext: true,
  spacing: { before: opts.before === undefined ? 300 : opts.before, after: 120, line: 330, lineRule: "atLeast" },
  children: [new TextRun({ text: safeText(t), bold: true, size: 25, color: P.primary, font: ENH })],
});

// styled table (horizontal-only, WM-1 tokens, zebra surface)
function makeTable(headers, rows, widths, opts = {}) {
  const hs = opts.small ? 19 : 20;
  const headerRow = new TableRow({
    tableHeader: true, cantSplit: true,
    children: headers.map((text, i) => new TableCell({
      children: [new Paragraph({ spacing: { line: 276 },
        children: [new TextRun({ text: safeText(text), bold: true, size: hs, color: P.table.headerText, font: EN })] })],
      shading: { type: ShadingType.CLEAR, fill: P.table.headerBg },
      margins: CELLM,
      width: { size: widths[i], type: WidthType.PERCENTAGE },
    })),
  });
  const dataRows = rows.map((r, ri) => new TableRow({
    cantSplit: true,
    children: r.map((cell, i) => new TableCell({
      children: [new Paragraph({ spacing: { line: 276 },
        children: [new TextRun({ text: safeText(cell), size: hs, color: P.body, font: EN })] })],
      shading: ri % 2 === 1 ? { type: ShadingType.CLEAR, fill: P.table.surface } : undefined,
      margins: CELLM,
      width: { size: widths[i], type: WidthType.PERCENTAGE },
    })),
  }));
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: P.table.accentLine },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: P.table.accentLine },
      left: NB, right: NB,
      insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: P.table.innerLine },
      insideVertical: NB,
    },
    rows: [headerRow, ...dataRows],
  });
}

// figure embed: reads PNG dims from the buffer, preserves aspect ratio
function pngSize(file) {
  const b = fs.readFileSync(path.join(ASSETS, file));
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), buf: b };
}
function figure(file, captionText) {
  const { w, h, buf } = pngSize(file);
  const dw = 530;
  const dh = Math.round(dw * h / w);
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER, spacing: { before: 160, after: 60 }, keepNext: true,
      children: [new ImageRun({ data: buf, transformation: { width: dw, height: dh }, type: "png" })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER, spacing: { after: 180, line: 276 },
      children: [new TextRun({ text: safeText(captionText), italics: true, size: 19, color: P.secondary, font: EN })],
    }),
  ];
}

// ---------------------------------------------------------------- load all data (renumbered)
const { inv, dicts } = lib.buildInventory();
const CHAPTERS = []; // {mod, ch, global, title, moduleTitle, D}
for (const M of lib.MODULES) {
  for (let ch = 1; ch <= M.nCh; ch++) {
    const D = lib.loadChapter(M.no, ch, dicts);
    CHAPTERS.push({
      mod: M.no, ch, global: ch + lib.OFFSET[M.no],
      title: lib.chapterTitle(D), moduleTitle: M.title, D,
    });
  }
}
const byGlobal = new Map(CHAPTERS.map((c) => [c.global, c]));

// glossary: first occurrence (document order) wins, case-insensitive dedupe
const glossary = [];
const glossarySeen = new Set();
for (const C of CHAPTERS) {
  for (const [term, def] of C.D.terminology || []) {
    const key = String(term).toLowerCase();
    if (glossarySeen.has(key)) continue;
    glossarySeen.add(key);
    glossary.push([term, def, C.global]);
  }
}
glossary.sort((a, b) => String(a[0]).localeCompare(String(b[0]), "en", { sensitivity: "base" }));

// ---------------------------------------------------------------- front matter
const syllabus = lib.loadSyllabus();
const FM = [];
const fmTitle = (t) => new Paragraph({
  alignment: AlignmentType.CENTER, spacing: { before: 480, after: 300, line: 380, lineRule: "atLeast" },
  children: [new TextRun({ text: t, bold: true, size: 32, color: P.primary, font: ENH })],
});

FM.push(fmTitle("About This Course"));
for (const p of syllabus.intro.about) FM.push(body(p));
for (const p of syllabus.intro.whyItMatters) FM.push(body(p));
FM.push(lead("Where these skills are used", { before: 240 }));
for (const p of syllabus.intro.whereUsed) FM.push(bullet(p));
FM.push(lead("Why an engineer needs this course"));
for (const p of syllabus.intro.whyEngineer) FM.push(body(p));

FM.push(new Paragraph({ children: [new PageBreak()] }));
FM.push(fmTitle("How This Book Works"));
FM.push(body("This book is the whole of Course 1 — Computer Literacy and Digital Fundamentals — in one volume. It has six module parts and thirty-eight chapters, and every chapter has exactly three lessons. Chapters are numbered in one continuous sequence, 1 to 38, across the whole book: Chapter 12 is the first chapter of Module 2, and Chapter 31 is the last chapter of Module 5. Figures are numbered by chapter, so Figure 12.3 means the third figure of Chapter 12."));
FM.push(body("Each chapter follows the same sixteen-part shape, in the same order. You always know where you are:"));
FM.push(bullet("1. Chapter Introduction and 2. Learning Objectives set out what the chapter promises."));
FM.push(bullet("3. Starting Point begins from a familiar example before any new words appear."));
FM.push(bullet("4-6. The three Lessons carry the teaching. Each new idea is defined five ways: what it means, why it is needed, how it works, where it is used, and how it connects to what you already know."));
FM.push(bullet("7. Important Terminology collects every new word in one table, defined in easy English."));
FM.push(bullet("8. Worked Examples solve real problems one step at a time."));
FM.push(bullet("9. Visual Learning lists the chapter's figures and what each one shows."));
FM.push(bullet("10. Practical Application names where the ideas pay off in the coming week."));
FM.push(bullet("11. Common Mistakes lists the traps beginners fall into, why they happen, and the fix."));
FM.push(bullet("12. Guided Practice gives small, supported activities."));
FM.push(bullet("13. Independent Exercises pose nine questions in three bands: B (beginner), I (intermediate) and C (challenging)."));
FM.push(bullet("14. Revision Summary compresses the chapter into a few lines."));
FM.push(bullet("15. Engineering Connection links the chapter to the work this academy trains you for."));
FM.push(bullet("16. Answer Key holds the worked answers to the independent exercises, kept at the very end of the chapter on purpose: attempt first, read after."));
FM.push(body("A hint follows every exercise question. It is a nudge, not an answer — read it only if you are stuck, and still write your own attempt before you turn to the key."));
FM.push(body("The course assumes no prior knowledge. If you have used a phone more than a computer, this book was written for you. Read the chapters in order: every module stands on the one before it, and the last module — safety, productivity and the command line — is the reward for the five that come first."));

FM.push(new Paragraph({ children: [new PageBreak()] }));
FM.push(fmTitle("The Course at a Glance"));
FM.push(body("Six modules, thirty-eight chapters, one hundred and fourteen lessons. Each module ends with a short assessment in the chapter that closes it."));
FM.push(makeTable(
  ["Module", "Title", "Chapters"],
  lib.MODULES.map((M) => [
    String(M.no),
    M.title,
    `${lib.OFFSET[M.no] + 1} to ${lib.OFFSET[M.no] + M.nCh} (${M.nCh} chapters)`,
  ]),
  [12, 58, 30]
));
FM.push(body("A complete A-to-Z glossary of every term defined in the course closes the book.", { before: 160 }));

FM.push(new Paragraph({ children: [new PageBreak()] }));
FM.push(fmTitle("Table of Contents"));
FM.push(new Paragraph({
  spacing: { after: 160 }, alignment: AlignmentType.CENTER,
  children: [new TextRun({
    text: "Note: this table of contents is generated via field codes. To refresh the page numbers after editing, right-click it and choose Update Field.",
    italics: true, size: 18, color: "888888", font: EN,
  })],
}));
FM.push(new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-2" }));

// ---------------------------------------------------------------- body: parts and chapters
const B = [];
const ROMAN = ["", "One", "Two", "Three", "Four", "Five", "Six"];

for (let mi = 0; mi < lib.MODULES.length; mi++) {
  const M = lib.MODULES[mi];
  const partChapters = CHAPTERS.filter((c) => c.mod === M.no);

  // ---- part divider page
  B.push(new Paragraph({
    heading: HeadingLevel.HEADING_1,
    pageBreakBefore: true,
    alignment: AlignmentType.LEFT,
    spacing: { before: 2200, after: 100, line: 560, lineRule: "atLeast" },
    children: [new TextRun({ text: `Module ${M.no} — ${M.title}`, bold: true, size: 40, color: P.primary, font: ENH })],
  }));
  B.push(new Paragraph({
    spacing: { after: 360 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: P.accent, space: 10 } },
    children: [new TextRun({ text: `M O D U L E   ${ROMAN[M.no].toUpperCase()}`, size: 20, color: P.secondary, font: ENH, characterSpacing: 40 })],
  }));
  B.push(body(M.abstract, { after: 300 }));
  B.push(lead("In this module", { before: 300 }));
  for (const c of partChapters) {
    B.push(new Paragraph({
      spacing: { line: 312, after: 40 }, indent: { left: 240 },
      children: [
        new TextRun({ text: `Chapter ${c.global}`, bold: true, size: 22, color: P.primary, font: EN }),
        new TextRun({ text: `  ·  ${c.title}`, size: 22, color: P.body, font: EN }),
      ],
    }));
  }

  // ---- chapters
  for (const C of partChapters) {
    const D = C.D;
    const Mmeta = D.meta;

    // chapter opener (H2, new page)
    B.push(new Paragraph({
      heading: HeadingLevel.HEADING_2, pageBreakBefore: true, keepNext: true,
      spacing: { before: 0, after: 80, line: 440, lineRule: "atLeast" },
      children: [new TextRun({ text: `Chapter ${C.global}`, bold: true, size: 44, color: P.accent, font: ENH })],
    }));
    B.push(new Paragraph({
      heading: HeadingLevel.HEADING_2, keepNext: true,
      spacing: { before: 0, after: 60, line: 400, lineRule: "atLeast" },
      children: [new TextRun({ text: C.title, bold: true, size: 33, color: P.ink, font: ENH })],
    }));
    B.push(new Paragraph({
      spacing: { after: 240 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: P.primary, space: 8 } },
      children: [new TextRun({ text: `Module ${M.no} — ${M.title}`, size: 21, color: P.secondary, font: ENH })],
    }));

    // 1. Chapter Introduction
    B.push(h3("1. Chapter Introduction", { before: 120 }));
    const lessonNames = (D.lessons || []).map((L) => L.title).join("; ");
    const opener = Mmeta.intro && Mmeta.intro.open
      ? Mmeta.intro.open
      : `You are continuing Computer Literacy and Digital Fundamentals. This is Chapter ${C.global}, with the title ${C.title}. It contains three lessons: ${lessonNames}.`;
    B.push(body(opener));
    const ip = Mmeta.intro || {};
    [ip.para, ip.para2, ip.para3].filter(Boolean).forEach((p) => B.push(body(p)));

    // 2. Learning Objectives
    B.push(h3("2. Learning Objectives"));
    B.push(body("By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky."));
    (D.objectives || []).forEach((o) => B.push(bullet(o)));

    // 3. Starting Point
    B.push(h3("3. Starting Point: A Familiar Example"));
    (D.familiar.paras || []).forEach((p) => B.push(body(p)));
    if (D.familiar.transition) B.push(body(D.familiar.transition));

    // 4-6. Lessons
    let sn = 3;
    for (const L of D.lessons || []) {
      sn += 1;
      B.push(h3(`${sn}. ${L.title}`));
      (L.paras || []).forEach((p) => B.push(body(p)));
      for (const c of L.concepts || []) {
        B.push(lead(c.term, { before: 220 }));
        B.push(labeled("What it means", c.what));
        B.push(labeled("Why it is needed", c.why));
        B.push(labeled("How it works", c.how));
        B.push(labeled("Where it is used", c.where));
        B.push(labeled("How it connects", c.connects));
      }
      if (L.figure) {
        B.push(...figure(L.figure.file, L.figure.caption));
        if (L.figure.reading && L.figure.reading.length) {
          B.push(lead("Reading the picture", { before: 120 }));
          L.figure.reading.forEach((p) => B.push(body(p)));
        }
      }
      if (L.exercise) {
        B.push(lead(L.exercise.title, { before: 220 }));
        B.push(body(L.exercise.task));
        B.push(hintPara(L.exercise.hint));
        B.push(body("Try it now, before you read on. Then compare your attempt with the solution below — the attempt is the learning; the comparison is the correction."));
        B.push(body("Solution:"));
        (L.exercise.solution || []).forEach((s) => B.push(bullet(s)));
      }
    }

    // 7. Important Terminology
    sn += 1;
    B.push(h3(`${sn}. Important Terminology`));
    B.push(body("Every new word from this chapter, in one place, defined in easy English. The full course glossary at the end of the book collects these tables in one A-to-Z list."));
    B.push(makeTable(["Term", "Easy-English definition"], D.terminology, [26, 74], { small: true }));

    // 8. Worked Examples
    sn += 1;
    B.push(h3(`${sn}. Worked Examples`));
    B.push(body(Mmeta.workedIntro || "The worked examples follow, each solved one step at a time. Watch how each step names the idea from the lessons — copy that naming habit in your own answers."));
    for (const ex of D.worked || []) {
      B.push(lead(ex.title, { before: 220 }));
      B.push(body(ex.setup));
      (ex.steps || []).forEach((s, i) => B.push(numbered(i + 1, s)));
    }

    // 9. Visual Learning
    sn += 1;
    B.push(h3(`${sn}. Visual Learning`));
    B.push(body(D.visual.intro));
    B.push(lead("The figures of this chapter, at a glance", { before: 160 }));
    B.push(makeTable(
      ["Figure", "Where", "What it shows"],
      (D.visual.figures || []).map((f) => [f.number, f.ref, f.note]),
      [14, 14, 72], { small: true }
    ));
    (D.visual.tables || []).forEach((t) => B.push(body(t)));

    // 10. Practical Application
    sn += 1;
    B.push(h3(`${sn}. Practical Application`));
    B.push(body("This chapter's ideas leave the classroom quickly. Here is where they pay off this week:"));
    (D.practical || []).forEach((p) => B.push(bullet(p)));

    // 11. Common Mistakes
    sn += 1;
    B.push(h3(`${sn}. Common Mistakes`));
    B.push(body("The mistakes almost every beginner makes with these ideas. Read the mistake, smile if you have made it, and take the fix."));
    B.push(makeTable(
      ["The mistake", "Why it happens", "How to avoid it"],
      (D.mistakes || []).map((m) => [m.mistake, m.why, m.fix]),
      [26, 34, 40], { small: true }
    ));

    // 12. Guided Practice
    sn += 1;
    B.push(h3(`${sn}. Guided Practice`));
    B.push(body("Small activities, with support built in. Do them with this book open and the nearest figure in reach."));
    for (const g of D.guided || []) {
      B.push(lead(g.title, { before: 220 }));
      B.push(body(g.text));
      if (g.tableNote) {
        B.push(lead(g.tableNote + " — a completed example (adapt as you wish)", { before: 120 }));
        B.push(makeTable(g.headers, g.rows, g.widths || [16, 52, 32], { small: true }));
        if (g.tableAfter) B.push(body(g.tableAfter));
      }
    }

    // 13. Independent Exercises
    sn += 1;
    B.push(h3(`${sn}. Independent Exercises`));
    B.push(body(D.exercises.intro));
    const bandTitle = { beginner: "Beginner questions", intermediate: "Intermediate questions", challenging: "Challenging questions" };
    for (const band of ["beginner", "intermediate", "challenging"]) {
      B.push(lead(bandTitle[band], { before: 200 }));
      for (const e of D.exercises[band]) {
        const m = String(e.q).match(/^([BIC]\d+)\.\s*([\s\S]*)$/);
        if (m) {
          B.push(new Paragraph({
            keepNext: true, spacing: { line: 312, after: 40 },
            children: [
              new TextRun({ text: m[1] + ". ", bold: true, size: 22, color: P.primary, font: EN }),
              new TextRun({ text: m[2], size: 22, color: P.body, font: EN }),
            ],
          }));
        } else B.push(body(e.q, { keepNext: true, after: 40 }));
        B.push(hintPara(e.hint));
      }
    }

    // 14. Revision Summary
    sn += 1;
    B.push(h3(`${sn}. Revision Summary`));
    B.push(body("The whole chapter in a few lines. If you can nod at each line without looking back, the chapter is yours."));
    (D.revision || []).forEach((r) => B.push(bullet(r)));

    // 15. Engineering Connection
    sn += 1;
    B.push(h3(`${sn}. Engineering Connection`));
    B.push(body("Where this chapter's ideas surface in the work this academy trains you for:"));
    (D.engineering || []).forEach((p) => B.push(body(p)));

    // 16. Answer Key
    sn += 1;
    B.push(h3(`${sn}. Answer Key — Independent Exercises`));
    B.push(body("The answers to the independent exercises, kept at the very end of the chapter on purpose. Go back, attempt any question you skipped, and return here only when you have written something."));
    for (const a of D.answers || []) {
      B.push(lead(`Answer ${a.ref}`, { before: 200 }));
      (a.answer || []).forEach((p) => B.push(body(p)));
    }
  }
}

// ---------------------------------------------------------------- glossary
B.push(new Paragraph({
  heading: HeadingLevel.HEADING_1, pageBreakBefore: true,
  alignment: AlignmentType.LEFT,
  spacing: { before: 2200, after: 100, line: 560, lineRule: "atLeast" },
  children: [new TextRun({ text: "Glossary", bold: true, size: 40, color: P.primary, font: ENH })],
}));
B.push(new Paragraph({
  spacing: { after: 360 },
  border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: P.accent, space: 10 } },
  children: [new TextRun({ text: "E V E R Y   T E R M   T H E   C O U R S E   T E A C H E S", size: 20, color: P.secondary, font: ENH, characterSpacing: 30 })],
}));
B.push(body(`Every term defined in the thirty-eight chapters, in one alphabetical list — ${glossary.length} entries. Each definition is the one given where the term first appears; the chapter column says where that is.`));
B.push(makeTable(
  ["Term", "Easy-English definition", "Chapter"],
  glossary.map(([t, d, chNo]) => [t, d, String(chNo)]),
  [22, 66, 12], { small: true }
));

// ---------------------------------------------------------------- document
const footer = () => new Footer({
  children: [new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "808080", font: EN })],
  })],
});
const bodyHeader = new Header({
  children: [new Paragraph({
    alignment: AlignmentType.CENTER,
    border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: P.table.innerLine, space: 4 } },
    children: [new TextRun({ text: "Computer Literacy and Digital Fundamentals · FDE Academy", size: 16, color: "8A8A8A", font: ENH })],
  })],
});

const pgSize = { width: 11906, height: 16838 };
const pgMargin = { top: 1440, bottom: 1440, left: 1701, right: 1417 };

const doc = new Document({
  creator: "FDE Academy",
  title: "Computer Literacy and Digital Fundamentals — The Complete Course Book",
  description: "FDE Academy Course 1: 6 modules, 38 chapters, 114 lessons.",
  styles: {
    default: {
      document: { run: { font: EN, size: 22, color: P.body }, paragraph: { spacing: { line: 312 } } },
      heading1: {
        run: { font: ENH, size: 40, bold: true, color: P.primary },
        paragraph: { spacing: { before: 360, after: 160, line: 312 }, outlineLevel: 0 },
      },
      heading2: {
        run: { font: ENH, size: 33, bold: true, color: P.ink },
        paragraph: { spacing: { before: 260, after: 120, line: 312 }, outlineLevel: 1 },
      },
      heading3: {
        run: { font: ENH, size: 25, bold: true, color: P.primary },
        paragraph: { spacing: { before: 300, after: 120, line: 312 }, outlineLevel: 2 },
      },
    },
  },
  sections: [
    { // Section 1: cover — margin 0, no footer
      properties: { page: { size: pgSize, margin: { top: 0, bottom: 0, left: 0, right: 0 } } },
      children: buildCoverR1({
        title: "Computer Literacy and Digital Fundamentals",
        subtitle: "The Complete Course Book — from first keypress to the command line",
        englishLabel: "FDE ACADEMY · COURSE 1",
        metaLines: [
          "School A — Mathematics and Digital Foundations",
          "Course 1 of 10 · Six modules · 38 chapters · 114 lessons",
          "Written in very easy English for the absolute beginner",
          "First edition · December 2026",
        ],
        footerLeft: "FDE Academy",
        footerRight: "Computer Literacy and Digital Fundamentals",
      }),
    },
    { // Section 2: front matter — Roman numerals
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: pgSize, margin: pgMargin, pageNumbers: { start: 1, formatType: NumberFormat.UPPER_ROMAN } },
      },
      footers: { default: footer() },
      children: FM,
    },
    { // Section 3: body — Arabic from 1
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: pgSize, margin: pgMargin, pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL } },
      },
      headers: { default: bodyHeader },
      footers: { default: footer() },
      children: B,
    },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(OUT, buf);
  console.log(`written: ${OUT}`);
  console.log(`bytes: ${buf.length}`);
  console.log(`chapters: ${CHAPTERS.length} | glossary entries: ${glossary.length}`);
  console.log(`paragraphs (body array): ${B.length} | front matter: ${FM.length}`);
}).catch((e) => { console.error(e); process.exit(1); });
