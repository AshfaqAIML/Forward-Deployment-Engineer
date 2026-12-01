// scripts/lit1_ch1_textbook_docx.mjs — Course 1, Chapter 1 textbook (docx).
// PROMPT 4 deliverable: complete teaching content for Chapter 1 "What a
// computer is" (Module 1, lessons 1-3). Data: lit1_ch1_content_{a,b,c,d}.js.
// docx skill: R1 cover, WM-1 palette, 3 sections (cover / TOC / body),
// 3 embedded figures (matplotlib, manifest-driven), answer key separate.
import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  ImageRun, Header, Footer, PageNumber, NumberFormat, AlignmentType,
  HeadingLevel, WidthType, BorderStyle, ShadingType, TableLayoutType,
  SectionType, TableOfContents,
} from "docx";
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const A = require("/home/z/my-project/scripts/curriculum_data/lit1_ch1_content_a.js");
const Bd = require("/home/z/my-project/scripts/curriculum_data/lit1_ch1_content_b.js");
const Cc = require("/home/z/my-project/scripts/curriculum_data/lit1_ch1_content_c.js");
const D = require("/home/z/my-project/scripts/curriculum_data/lit1_ch1_content_d.js");
const FIGS = JSON.parse(fs.readFileSync("/home/z/my-project/scripts/assets/lit1_ch1_figs.json", "utf8"));

const OUT = "/home/z/my-project/download/FDE_Academy_C1_Ch1_What_a_Computer_Is.docx";
const ASSETS = "/home/z/my-project/scripts/assets";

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
const body = t => new Paragraph({
  alignment: AlignmentType.JUSTIFIED, spacing: { line: 312, after: 120 },
  children: [new TextRun({ text: t, size: 22, color: "26313A", font: EN })] });
const labeled = (label, text) => new Paragraph({
  alignment: AlignmentType.JUSTIFIED, spacing: { line: 312, after: 100 },
  indent: { left: 240 },
  children: [
    new TextRun({ text: label + " — ", bold: true, size: 22, color: P.primary, font: EN }),
    new TextRun({ text, size: 22, color: "26313A", font: EN }),
  ] });
const bullet = t => new Paragraph({
  bullet: { level: 0 }, spacing: { line: 312, after: 80 },
  children: [new TextRun({ text: t, size: 22, color: "26313A", font: EN })] });
const numbered = (n, t) => new Paragraph({
  indent: { left: 360, hanging: 280 }, spacing: { line: 312, after: 80 },
  children: [
    new TextRun({ text: `${n}. `, bold: true, size: 22, color: P.primary, font: EN }),
    new TextRun({ text: t, size: 22, color: "26313A", font: EN }),
  ] });
const hintPara = t => new Paragraph({
  spacing: { line: 312, after: 120 }, indent: { left: 240 },
  border: { left: { style: BorderStyle.SINGLE, size: 8, color: P.accent, space: 10 } },
  children: [
    new TextRun({ text: "Hint: ", bold: true, size: 22, color: P.accent, font: EN }),
    new TextRun({ text: t, italics: true, size: 22, color: "4A545C", font: EN }),
  ] });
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
function figure(file, displayWidth, captionText) {
  const [w, h] = FIGS[file];
  const dh = Math.round(displayWidth * h / w);
  const buf = fs.readFileSync(`${ASSETS}/${file}`);
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER, spacing: { before: 140, after: 40 }, keepNext: true,
      children: [new ImageRun({ data: buf, transformation: { width: displayWidth, height: dh }, type: "png" })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER, spacing: { after: 160 },
      children: [new TextRun({ text: captionText, italics: true, size: 18, color: "707880", font: EN })],
    }),
  ];
}

// ---------- assemble body ----------
const B = [];
const M = A.meta;

// header block
B.push(h1("1. Chapter Introduction"));
B.push(body(`You are starting ${M.course}, ${M.courseId}. This is ${M.chapter}, the first chapter of ${M.module}. It contains three lessons: ${M.lessons.join("; ")}.`));
A.introduction.forEach(p => B.push(body(p)));

B.push(h1("2. Learning Objectives"));
B.push(body("By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest with yourself about any line that still feels shaky."));
A.objectives.forEach(o => B.push(bullet(o)));

B.push(h1("3. Starting Point: A Familiar Example"));
A.familiar.paras.forEach(p => B.push(body(p)));
B.push(body(A.familiar.transition));

// lessons
const ALL_LESSONS = [...A.lessons, ...Bd.lessons];
for (const L of ALL_LESSONS) {
  B.push(h1(`${3 + L.no}. ${L.title.replace(/^Lesson \d+ — /, `Lesson ${L.no} — `)}`));
  L.paras.forEach(p => B.push(body(p)));
  for (const c of L.concepts) {
    B.push(h2(c.term));
    B.push(labeled("What it means", c.what));
    B.push(labeled("Why it is needed", c.why));
    B.push(labeled("How it works", c.how));
    B.push(labeled("Where it is used", c.where));
    B.push(labeled("How it connects", c.connects));
  }
  B.push(...figure(L.figure.file, 560, L.figure.caption));
  B.push(h2("Reading the picture"));
  L.figure.reading.forEach(p => B.push(body(p)));
  B.push(h2(L.exercise.title.replace(/^Your exercise for /, "Exercise — ")));
  B.push(body(L.exercise.task));
  B.push(hintPara(L.exercise.hint));
  B.push(body("Try it now, before you read on. Then compare your attempt with the solution below — the attempt is the learning; the comparison is the correction."));
  B.push(body("Solution:"));
  L.exercise.solution.forEach(s => B.push(bullet(s)));
}

// terminology
B.push(h1("7. Important Terminology"));
B.push(body("Every new word from this chapter, in one place, defined in easy English. Words marked with an abbreviation also list what the letters stand for. Keep this table; it is the beginning of your glossary for the whole course, and later chapters use these words without redefining them."));
B.push(makeTable(["Term", "Easy-English definition"], Cc.terminology, [28, 72], { small: true }));

// worked examples
B.push(h1("8. Worked Examples"));
B.push(body("Three worked examples follow, each solved one step at a time, with the answer verified at the end. Watch how each step names the idea from the lessons — that naming habit is exactly what you should copy in your own answers."));
for (const ex of Cc.workedExamples) {
  B.push(h2(ex.title));
  B.push(body(ex.setup));
  ex.steps.forEach((s, i) => B.push(numbered(i + 1, s)));
}

// visual learning
B.push(h1("9. Visual Learning"));
B.push(body(Cc.visualLearning.intro));
B.push(caption("The three figures of this chapter, at a glance"));
B.push(makeTable(["Figure", "Where", "What it shows"],
  Cc.visualLearning.figures.map(f => [f.number, f.ref, f.note]), [14, 14, 72], { small: true }));
Cc.visualLearning.tables.forEach(t => B.push(body(t)));

// practical application
B.push(h1("10. Practical Application"));
B.push(body("This chapter's ideas leave the classroom quickly. Here are five places they pay off this week:"));
Cc.practicalApplication.forEach(p => B.push(bullet(p)));

// common mistakes
B.push(h1("11. Common Mistakes"));
B.push(body("Five mistakes almost every beginner makes with these ideas. Each one is listed with why it happens and how to avoid it — read the mistake, smile if you have made it, and take the fix."));
B.push(makeTable(["The mistake", "Why it happens", "How to avoid it"],
  Cc.commonMistakes.map(m => [m.mistake, m.why, m.fix]), [26, 34, 40], { small: true }));

// guided practice
B.push(h1("12. Guided Practice"));
B.push(body("Three small activities, with support built in. Do them with this book open and Figure 1.1 in reach. None takes more than ten minutes."));
for (const g of Cc.guidedPractice) {
  B.push(h2(g.title));
  B.push(body(g.text));
}
B.push(caption(Cc.guidedPractice[0].tableNote + " — a completed example (the photo you sent today)"));
B.push(makeTable(Cc.guidedPractice[0].headers, [
  ["Input", "I tapped the camera button, then the shutter button", "The touchscreen"],
  ["Processing", "The phone turned the light into a picture file and prepared it for the screen", "The processor"],
  ["Output", "The photo appeared on the screen", "The screen"],
  ["Storage", "The photo was saved as a file on the phone, so it will still be there tomorrow", "The phone's drive"],
], [16, 52, 32], { small: true }));
B.push(body("Now repeat the table on paper for your own action. Filling in all three columns for one action of your own is the real activity; the example above only shows the shape."));

// independent exercises
B.push(h1("13. Independent Exercises"));
B.push(body(Cc.exercises.intro));
B.push(h2("Beginner questions"));
Cc.exercises.beginner.forEach(e => { B.push(body(e.q)); B.push(hintPara(e.hint)); });
B.push(h2("Intermediate questions"));
Cc.exercises.intermediate.forEach(e => { B.push(body(e.q)); B.push(hintPara(e.hint)); });
B.push(h2("Challenging questions"));
Cc.exercises.challenging.forEach(e => { B.push(body(e.q)); B.push(hintPara(e.hint)); });

// revision summary
B.push(h1("14. Revision Summary"));
B.push(body("The whole chapter in seven lines. If you can read this list and nod at each line without looking back, the chapter is yours."));
Cc.revision.forEach(r => B.push(bullet(r)));

// engineering connection
B.push(h1("15. Engineering Connection"));
B.push(body("Where this chapter's ideas surface in the work this academy trains you for:"));
Cc.engineeringConnection.forEach(p => B.push(body(p)));

// answer key (separate section)
B.push(h1("16. Answer Key — Independent Exercises"));
B.push(body("The answers to the nine independent exercises, kept at the very end of the chapter on purpose. Go back now, attempt any question you skipped, and return here only when you have written something — a wrong attempt you can correct teaches more than a right answer you only read."));
for (const a of D.answers) {
  B.push(h2(`Answer ${a.ref}`));
  a.answer.forEach(p => B.push(body(p)));
}

// ---------- footers/headers ----------
const footer = () => new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
  children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "808080", font: EN })] })] });
const bodyHeader = new Header({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: "Course 1 · Computer Literacy and Digital Fundamentals — Chapter 1: What a computer is · FDE Academy", size: 18, color: "808080", font: EN })] })] });

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: EN, size: 22, color: "26313A" }, paragraph: { spacing: { line: 312 } } },
      heading1: { run: { font: EN, size: 32, bold: true, color: P.primary },
        paragraph: { spacing: { before: 360, after: 160, line: 312 }, outlineLevel: 0 } },
      heading2: { run: { font: EN, size: 26, bold: true, color: INK },
        paragraph: { spacing: { before: 260, after: 120, line: 312 }, outlineLevel: 1 } },
    },
  },
  sections: [
    { properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, bottom: 0, left: 0, right: 0 } } },
      children: buildCoverR1({
        title: "What a Computer Is",
        subtitle: "Course 1 · Computer Literacy and Digital Fundamentals — Chapter 1 of 8 · Complete textbook content",
        englishLabel: "FDE ACADEMY · TEXTBOOK",
        metaLines: [
          "Module 1 — The machine in front of you · Lessons 1-3",
          "Learner: absolute beginner — very easy English throughout",
          "Basis: the approved Course 1 syllabus (Round 14)",
          "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
        ],
        footerLeft: "FDE Academy — Internal curriculum document",
        footerRight: "School A — Mathematics and Digital Foundations",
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
        new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-2" }),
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
