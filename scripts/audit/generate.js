// generate.js — FDE Master Curriculum Quality Audit Report (docx)
// Skill compliance: R1 cover recipe, 3-section architecture (cover / TOC / body),
// heading styles for TOC, tableHeader+cantSplit, percentage widths, CLEAR shading.
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  ImageRun, PageBreak, Header, Footer, PageNumber, NumberFormat,
  AlignmentType, HeadingLevel, WidthType, BorderStyle, ShadingType,
  TableLayoutType, SectionType, TableOfContents,
} = require("docx");
const fs = require("fs");
const path = require("path");

const STATS = JSON.parse(fs.readFileSync(path.join(__dirname, "stats.json"), "utf-8"));
const OUT = "/home/z/my-project/download/FDE_Master_Curriculum_Audit_Report.docx";

// ---------------- palette (project design: navy / teal / white) ----------------
const PAL = {
  primary: "16243A",   // navy headings
  body: "1F2937",
  secondary: "5B6B7D",
  accent: "0E7490",    // teal
  surface: "F1F6F9",   // alternating row tint
  codeBg: "F5F7FA",
  gray: "808080",
};
const COVER = {
  bg: "16243A", titleColor: "FFFFFF", subtitleColor: "C7D5E2",
  metaColor: "E8EEF4", accent: "3FB6C9", footerColor: "8FA3B8",
};

const FONT = { ascii: "Calibri", hAnsi: "Calibri", eastAsia: "Microsoft YaHei" };
const MONO = { ascii: "Consolas", hAnsi: "Consolas", eastAsia: "Consolas" };

// ---------------- inline mini-markup: **bold** ----------------
function runs(text, base) {
  const parts = String(text).split(/\*\*/);
  const out = [];
  for (let i = 0; i < parts.length; i++) {
    if (!parts[i]) continue;
    out.push(new TextRun(Object.assign({}, base, { text: parts[i], bold: i % 2 === 1 ? true : base.bold })));
  }
  return out.length ? out : [new TextRun(Object.assign({}, base, { text: "" }))];
}

// ---------------- block builders ----------------
function h(level, text) {
  const map = { 1: HeadingLevel.HEADING_1, 2: HeadingLevel.HEADING_2, 3: HeadingLevel.HEADING_3 };
  return new Paragraph({
    heading: map[level],
    spacing: { before: level === 1 ? 400 : level === 2 ? 280 : 220, after: 140, line: 312 },
    keepNext: true,
    children: runs(text, {
      bold: true, size: level === 1 ? 32 : level === 2 ? 26 : 23,
      color: PAL.primary, font: FONT,
    }),
  });
}

function bodyP(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: 140, line: 312 },
    children: runs(text, { size: 22, color: PAL.body, font: FONT }),
  });
}

function bullet(text) {
  return new Paragraph({
    bullet: { level: 0 },
    alignment: AlignmentType.LEFT,
    spacing: { after: 80, line: 312 },
    children: runs(text, { size: 22, color: PAL.body, font: FONT }),
  });
}

function caption(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 60, after: 240, line: 280 },
    children: runs(text, { italics: true, size: 18, color: PAL.secondary, font: FONT }),
  });
}

const TBL_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 6, color: PAL.primary },
  bottom: { style: BorderStyle.SINGLE, size: 6, color: PAL.primary },
  left: { style: BorderStyle.NONE },
  right: { style: BorderStyle.NONE },
  insideHorizontal: { style: BorderStyle.SINGLE, size: 2, color: "C9D6DF" },
  insideVertical: { style: BorderStyle.NONE },
};

function cellPara(text, opts) {
  const o = opts || {};
  return new Paragraph({
    alignment: o.align || AlignmentType.LEFT,
    spacing: { line: 276, after: 20 },
    children: runs(text, {
      size: o.size || 19, bold: o.bold || false,
      color: o.color || PAL.body, font: FONT,
    }),
  });
}

function dataTable(spec, fontSize) {
  const fs_ = fontSize || 19;
  const widths = spec.widths;
  const headerRow = new TableRow({
    tableHeader: true, cantSplit: true,
    children: spec.headers.map((t, i) => new TableCell({
      width: { size: widths[i], type: WidthType.PERCENTAGE },
      shading: { type: ShadingType.CLEAR, fill: PAL.primary },
      margins: { top: 70, bottom: 70, left: 110, right: 110 },
      children: [cellPara(t, { bold: true, color: "FFFFFF", size: fs_ })],
    })),
  });
  const rows = spec.rows.map((r, ri) => new TableRow({
    cantSplit: true,
    children: r.map((t, i) => new TableCell({
      width: { size: widths[i], type: WidthType.PERCENTAGE },
      shading: { type: ShadingType.CLEAR, fill: ri % 2 === 0 ? "FFFFFF" : PAL.surface },
      margins: { top: 60, bottom: 60, left: 110, right: 110 },
      children: [cellPara(t, { size: fs_ })],
    })),
  }));
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TBL_BORDERS,
    rows: [headerRow].concat(rows),
  });
}

function codeBlock(text) {
  const lines = String(text).split("\n");
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: {
      top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
      left: { style: BorderStyle.SINGLE, size: 12, color: PAL.accent },
      insideHorizontal: { style: BorderStyle.NONE },
      insideVertical: { style: BorderStyle.NONE },
    },
    rows: [new TableRow({
      cantSplit: false,
      children: [new TableCell({
        width: { size: 100, type: WidthType.PERCENTAGE },
        shading: { type: ShadingType.CLEAR, fill: PAL.codeBg },
        margins: { top: 90, bottom: 90, left: 160, right: 140 },
        children: lines.map((ln) => new Paragraph({
          alignment: AlignmentType.LEFT,
          spacing: { line: 252, after: 0 },
          children: [new TextRun({ text: ln.length ? ln : " ", size: 17, color: "24313F", font: MONO })],
        })),
      })],
    })],
  });
}

function callout(text) {
  const lines = String(text).split("\n");
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 12, color: PAL.accent },
      bottom: { style: BorderStyle.SINGLE, size: 12, color: PAL.accent },
      left: { style: BorderStyle.SINGLE, size: 12, color: PAL.accent },
      right: { style: BorderStyle.SINGLE, size: 12, color: PAL.accent },
      insideHorizontal: { style: BorderStyle.NONE },
      insideVertical: { style: BorderStyle.NONE },
    },
    rows: [new TableRow({
      cantSplit: true,
      children: [new TableCell({
        width: { size: 100, type: WidthType.PERCENTAGE },
        shading: { type: ShadingType.CLEAR, fill: PAL.primary },
        margins: { top: 140, bottom: 140, left: 200, right: 200 },
        children: lines.map((ln) => new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { line: 300, after: 40 },
          children: runs(ln, { bold: true, size: 22, color: "FFFFFF", font: FONT }),
        })),
      })],
    })],
  });
}

function imageBlock(spec) {
  const buf = fs.readFileSync(spec.path);
  const dim = { w: 1720, h: 1280 };
  const w = spec.width || 470;
  const hgt = Math.round(w * dim.h / dim.w);
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 40 },
    children: [new ImageRun({ data: buf, transformation: { width: w, height: hgt }, type: "png" })],
  });
}

// Appendix A: course inventory from stats
function courseInventoryTable() {
  const rows = STATS.course_list.map((c) => {
    let detail, chap;
    if (c.detail === "full-id") { detail = "Modules + coded chapters + lessons"; chap = c.chapters_id + " coded"; }
    else if (c.detail === "full-noid") { detail = "Modules + chapters + lessons (IDs missing)"; chap = c.chapters_uncoded + " listed"; }
    else { detail = "Module level only"; chap = "-"; }
    return [c.code, c.title, String(c.modules), chap, detail];
  });
  return dataTable({
    headers: ["Course", "Title", "Mods", "Chapters", "Detail level"],
    widths: [8, 35, 9, 13, 35],
    rows: rows,
  }, 17);
}

// ---------------- block renderer ----------------
function render(blocks) {
  const out = [];
  for (const b of blocks) {
    if (b.h1 !== undefined) out.push(h(1, b.h1));
    else if (b.h2 !== undefined) out.push(h(2, b.h2));
    else if (b.h3 !== undefined) out.push(h(3, b.h3));
    else if (b.p !== undefined) out.push(bodyP(b.p));
    else if (b.bullets !== undefined) b.bullets.forEach((x) => out.push(bullet(x)));
    else if (b.caption !== undefined) out.push(caption(b.caption));
    else if (b.table !== undefined) {
      if (b.table.caption) {
        out.push(new Paragraph({
          keepNext: true, spacing: { before: 160, after: 90, line: 300 },
          children: runs(b.table.caption, { bold: true, size: 20, color: PAL.primary, font: FONT }),
        }));
      }
      out.push(dataTable(b.table));
      out.push(new Paragraph({ spacing: { after: 120 }, children: [] }));
    }
    else if (b.code !== undefined) {
      out.push(codeBlock(b.code));
      out.push(new Paragraph({ spacing: { after: 100 }, children: [] }));
    }
    else if (b.callout !== undefined) {
      out.push(callout(b.callout));
      out.push(new Paragraph({ spacing: { after: 100 }, children: [] }));
    }
    else if (b.image !== undefined) out.push(imageBlock(b.image));
    else if (b.courseTable !== undefined) {
      out.push(new Paragraph({
        keepNext: true, spacing: { before: 160, after: 90, line: 300 },
        children: runs("Table 6: Course-level structure inventory (verified)", { bold: true, size: 20, color: PAL.primary, font: FONT }),
      }));
      out.push(courseInventoryTable());
    }
  }
  return out;
}

// ---------------- cover (Recipe R1, English-width aware) ----------------
function splitTitleLines(title, charsPerLine) {
  if (title.length <= charsPerLine) return [title];
  const breakAfter = new Set([..."-_/", ..." \t"]);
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
  if (lines.length > 1 && lines[lines.length - 1].length <= 3) {
    const last = lines.pop();
    lines[lines.length - 1] += " " + last;
  }
  return lines;
}

function calcTitleLayout(title, maxWidthTwips, preferredPt, minPt, widthFactor) {
  const wf = widthFactor || 20; // CJK default; ~11 for Calibri English
  const charWidth = (pt) => pt * wf;
  const charsPerLine = (pt) => Math.floor(maxWidthTwips / charWidth(pt));
  let titlePt = preferredPt; let lines;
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

function calcCoverSpacing(p) {
  const { titleLineCount = 1, titlePt = 36, hasSubtitle = false, hasEnglishLabel = false,
          metaLineCount = 0, fixedHeight = 800, pageHeight = 16838 } = p;
  const SAFETY = 1200;
  const usable = pageHeight - SAFETY;
  const titleH = titleLineCount * (titlePt * 23 + 200);
  const subH = hasSubtitle ? (12 * 23 + 600) + 500 : 0; // +500: long subtitle may wrap
  const engH = hasEnglishLabel ? (9 * 23 + 600) : 0;
  const metaH = metaLineCount * (12 * 23 + 120);
  const implicit = 3 * 300;
  const content = titleH + subH + engH + metaH + fixedHeight + implicit;
  const remaining = Math.max(usable - content, 400);
  const FOOTER_MIN = 800;
  const rawTop = Math.floor(remaining * 0.45);
  const rawBottom = Math.floor(remaining * 0.45);
  const bottomSpacing = Math.max(rawBottom, FOOTER_MIN);
  const topSpacing = Math.max(rawTop - Math.max(0, FOOTER_MIN - rawBottom), 400);
  return { topSpacing, bottomSpacing };
}

function buildCoverR1(config) {
  const P = config.palette;
  const padL = 1200, padR = 800;
  const availableWidth = 11906 - padL - padR - 300;
  const { titlePt, titleLines } = calcTitleLayout(config.title, availableWidth, 36, 24, 11);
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
      children: [new TextRun({
        text: config.englishLabel.split("").join("  "),
        size: 18, color: P.accent, font: { ascii: "Calibri", eastAsia: "SimHei" }, characterSpacing: 40,
      })],
    }));
  }
  for (let i = 0; i < titleLines.length; i++) {
    children.push(new Paragraph({
      indent: { left: padL },
      spacing: { after: i < titleLines.length - 1 ? 100 : 300, line: Math.ceil(titlePt * 23), lineRule: "atLeast" },
      children: [new TextRun({
        text: titleLines[i], size: titleSize, bold: true,
        color: P.titleColor, font: { eastAsia: "Microsoft YaHei", ascii: "Calibri" },
      })],
    }));
  }
  if (config.subtitle) {
    children.push(new Paragraph({
      indent: { left: padL, right: padR }, spacing: { after: 800, line: 340, lineRule: "atLeast" },
      children: [new TextRun({
        text: config.subtitle, size: 24, color: P.subtitleColor,
        font: { eastAsia: "Microsoft YaHei", ascii: "Calibri" },
      })],
    }));
  }
  for (const line of (config.metaLines || [])) {
    children.push(new Paragraph({
      indent: { left: padL + 200, right: padR }, spacing: { after: 80, line: 300 },
      border: { left: accentLeft },
      children: [new TextRun({
        text: line, size: 22, color: P.metaColor,
        font: { eastAsia: "Microsoft YaHei", ascii: "Calibri" },
      })],
    }));
  }
  children.push(new Paragraph({ spacing: { before: spacing.bottomSpacing } }));
  children.push(new Paragraph({
    indent: { left: padL, right: padR },
    border: { top: { style: BorderStyle.SINGLE, size: 2, color: P.accent, space: 8 } },
    spacing: { before: 200 },
    children: [
      new TextRun({ text: config.footerLeft || "", size: 16, color: P.footerColor, font: { ascii: "Calibri" } }),
      new TextRun({ text: "                                        " }),
      new TextRun({ text: config.footerRight || "", size: 16, color: P.footerColor, font: { ascii: "Calibri" } }),
    ],
  }));
  return [new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: allNoBorders,
    rows: [new TableRow({
      height: { value: 16838, rule: "exact" },
      children: [new TableCell({
        shading: { type: ShadingType.CLEAR, fill: P.bg },
        borders: noBorders,
        margins: { left: 0, right: 0 },
        children,
      })],
    })],
  })];
}

const NONE = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const allNoBorders = { top: NONE, bottom: NONE, left: NONE, right: NONE, insideHorizontal: NONE, insideVertical: NONE };
const noBorders = { top: NONE, bottom: NONE, left: NONE, right: NONE };

// ---------------- headers / footers ----------------
function runningHeader() {
  return new Header({
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: "C9D6DF", space: 4 } },
      spacing: { after: 0, line: 240 },
      children: [new TextRun({
        text: "FDE Master Curriculum - Quality Audit Report",
        size: 18, color: PAL.gray, font: FONT,
      })],
    })],
  });
}
function pageFooter() {
  return new Footer({
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { line: 240 },
      children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: PAL.gray, font: FONT })],
    })],
  });
}

// ---------------- assemble ----------------
const content = [].concat(
  require("./content1.js"),
  require("./content2.js"),
  require("./content3.js")
);

const coverConfig = {
  title: "FDE Master Curriculum Quality Audit Report",
  subtitle: "Quality audit of the Master Curriculum Proposal - Schools A to R",
  englishLabel: "QUALITY ASSURANCE",
  metaLines: [
    "Material audited: FDE Master Curriculum Proposal (854 lines)",
    "Coverage: 18 Schools / 61 Courses / 299 Modules",
    "Audit type: six-dimension curriculum quality review",
    "Verdict: not approved as master - conditionally accepted as draft v0.9",
  ],
  footerLeft: "FDE Learning Academy",
  footerRight: "4 December 2026",
  palette: COVER,
};

const doc = new Document({
  creator: "FDE Learning Academy - Curriculum Quality Assurance",
  title: "FDE Master Curriculum Quality Audit Report",
  description: "Quality audit of the FDE Master Curriculum Proposal",
  styles: {
    default: {
      document: {
        run: { font: FONT, size: 22, color: PAL.body },
        paragraph: { spacing: { line: 312 } },
      },
      heading1: {
        run: { font: FONT, size: 32, bold: true, color: PAL.primary },
        paragraph: { spacing: { before: 400, after: 160, line: 312 }, outlineLevel: 0 },
      },
      heading2: {
        run: { font: FONT, size: 26, bold: true, color: PAL.primary },
        paragraph: { spacing: { before: 280, after: 130, line: 312 }, outlineLevel: 1 },
      },
      heading3: {
        run: { font: FONT, size: 23, bold: true, color: "24425E" },
        paragraph: { spacing: { before: 220, after: 110, line: 312 }, outlineLevel: 2 },
      },
    },
  },
  sections: [
    { // Section 1: cover - margin 0, no header/footer, no page numbers
      properties: {
        page: { size: { width: 11906, height: 16838 }, margin: { top: 0, bottom: 0, left: 0, right: 0 } },
      },
      children: buildCoverR1(coverConfig),
    },
    { // Section 2: front matter (TOC) - no page numbers on TOC (allowed by report scene)
      properties: {
        type: SectionType.NEXT_PAGE,
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1440, bottom: 1440, left: 1701, right: 1417 },
        },
      },
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 480, after: 360 },
          children: [new TextRun({ text: "Table of Contents", bold: true, size: 32, color: PAL.primary, font: FONT })],
        }),
        new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-3" }),
        new Paragraph({
          spacing: { before: 200 },
          children: [new TextRun({
            text: "Note: this table of contents is generated via field codes. After opening the document, right-click the table and select \"Update Field\" to refresh page numbers.",
            italics: true, size: 18, color: "888888", font: FONT,
          })],
        }),
      ],
    },
    { // Section 3: body - Arabic page numbers starting at 1
      properties: {
        type: SectionType.NEXT_PAGE,
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1440, bottom: 1440, left: 1701, right: 1417 },
          pageNumbers: { start: 1, formatType: NumberFormat.DECIMAL },
        },
      },
      headers: { default: runningHeader() },
      footers: { default: pageFooter() },
      children: render(content),
    },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(OUT, buf);
  console.log("WROTE", OUT, buf.length, "bytes");
});
