// Analyze renumbering edge cases for the single-volume book:
//  1. M6 references to "Chapter 8" (module 6 has only 7 chapters) — cross-module?
//  2. Figure reference locality (are "Figure M.N" refs always own-module?)
//  3. meta.intro paras also contain refs (the earlier scan skipped meta)
//  4. Plural forms "Figures M.N ..."
//  5. Any "Chapters N–M" ranges
const fs = require("fs");
const path = require("path");
const DIR = path.join(__dirname, "curriculum_data");
const MODS = { 1: [5, "lit1_ch"], 2: [6, "lit1_m2_ch"], 3: [5, "lit1_m3_ch"], 4: [7, "lit1_m4_ch"], 5: [8, "lit1_m5_ch"], 6: [7, "lit1_m6_ch"] };
const OFFSET = { 1: 0, 2: 5, 3: 11, 4: 16, 5: 23, 6: 31 }; // global = local + offset

const chapRe = /\b[Cc]hapters?\s+(\d+)(\s*(?:and|to|–|-)\s*(\d+))?/g;
const figRe = /\b[Ff]igures?\s+(\d+)\.(\d+)/g;

const findings = { m6ch8: [], foreignFigRefs: [], metaChapRefs: 0, pluralFigures: 0, ranges: [], chapRefsTotal: 0, figRefsByModule: {}, nonNumericChapter: [] };
for (const [mod, [nCh, prefix]] of Object.entries(MODS)) {
  for (let ch = 1; ch <= nCh; ch++) {
    const parts = ["a", "b", "c", "d", "e"].map((p) => `${prefix}${ch}_content_${p}.js`).filter((f) => fs.existsSync(path.join(DIR, f)));
    const D = parts.map((f) => require(path.join(DIR, f))).reduce((acc, d) => ({ ...acc, ...d }), {});
    const src = `m${mod}ch${ch}`;
    const walk = (obj, keyPath, inMeta) => {
      for (const [k, v] of Object.entries(obj || {})) {
        if (typeof v === "string") {
          if (k === "headerLine") continue; // not used in the book
          let m;
          chapRe.lastIndex = 0;
          while ((m = chapRe.exec(v))) {
            findings.chapRefsTotal++;
            if (inMeta) findings.metaChapRefs++;
            if (m[3]) findings.ranges.push({ src, txt: m[0] });
            const n = +m[1];
            if (+mod === 6 && n === 8) findings.m6ch8.push({ src, path: `${keyPath}.${k}`, ctx: v.slice(Math.max(0, m.index - 100), m.index + 120).replace(/\s+/g, " ") });
          }
          figRe.lastIndex = 0;
          while ((m = figRe.exec(v))) {
            const fm = +m[1];
            findings.figRefsByModule[mod] = findings.figRefsByModule[mod] || { own: 0, foreign: [] };
            if (/Figures\s/.test(m[0])) findings.pluralFigures++;
            if (String(fm) === String(mod)) findings.figRefsByModule[mod].own++;
            else findings.figRefsByModule[mod].foreign.push({ src, ref: m[0], ctx: v.slice(Math.max(0, m.index - 60), m.index + 60).replace(/\s+/g, " ") });
          }
        } else if (v && typeof v === "object") walk(v, `${keyPath}.${k}`, inMeta || keyPath === "" && k === "meta");
      }
    };
    walk(D, "", false);
    walk(D.meta || {}, "meta", true);
  }
}
console.log("total chapter refs (incl meta):", findings.chapRefsTotal, "| inside meta:", findings.metaChapRefs);
console.log("chapter ranges found:", findings.ranges.length, findings.ranges.slice(0, 8).map(r => `${r.src}: ${r.txt}`));
console.log("\nM6 'Chapter 8' references:", findings.m6ch8.length);
for (const r of findings.m6ch8) console.log(`  [${r.src} ${r.path}] ...${r.ctx}...`);
console.log("\nfigure refs by module (own-module vs foreign):");
for (const [m, d] of Object.entries(findings.figRefsByModule)) {
  console.log(`  M${m}: own=${d.own} foreign=${d.foreign.length}`);
  for (const f of d.foreign.slice(0, 5)) console.log(`     FOREIGN [${f.src}] ${f.ref}: ...${f.ctx}...`);
}
console.log("plural 'Figures M.N':", findings.pluralFigures);
