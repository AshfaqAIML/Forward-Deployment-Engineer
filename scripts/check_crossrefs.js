// Count and sample "Chapter N" / "Module N" / "Figure N" cross-references in lit1 data
// (outside meta.intro, which the builder rewrites anyway).
const fs = require("fs");
const path = require("path");
const DIR = path.join(__dirname, "curriculum_data");
const MODS = { 1: [5, "lit1_ch"], 2: [6, "lit1_m2_ch"], 3: [5, "lit1_m3_ch"], 4: [7, "lit1_m4_ch"], 5: [8, "lit1_m5_ch"], 6: [7, "lit1_m6_ch"] };

const chapRef = /\b[Cc]hapter\s+(\d+)/g;
const modRef = /\bModule\s+(\d+)/g;
const figRef = /\b[Ff]igure\s+(\d+)/g;
const lessonRef = /\bLesson\s+(\d+)/g;

const stats = { chapterRefs: [], moduleRefs: 0, figureRefs: 0, lessonRefs: 0 };
for (const [mod, [nCh, prefix]] of Object.entries(MODS)) {
  for (let ch = 1; ch <= nCh; ch++) {
    const parts = ["a", "b", "c", "d", "e"].map((p) => `${prefix}${ch}_content_${p}.js`).filter((f) => fs.existsSync(path.join(DIR, f)));
    const D = parts.map((f) => require(path.join(DIR, f))).reduce((acc, d) => ({ ...acc, ...d }), {});
    // walk all string values except meta
    const walk = (obj, keyPath) => {
      for (const [k, v] of Object.entries(obj || {})) {
        if (keyPath === "" && k === "meta") continue;
        if (typeof v === "string") {
          let m;
          const src = `m${mod}ch${ch} ${keyPath}.${k}`;
          while ((m = chapRef.exec(v))) stats.chapterRefs.push({ src, n: +m[1], ctx: v.slice(Math.max(0, m.index - 60), m.index + 60).replace(/\s+/g, " ") });
          stats.moduleRefs += (v.match(modRef) || []).length;
          stats.figureRefs += (v.match(figRef) || []).length;
          stats.lessonRefs += (v.match(lessonRef) || []).length;
        } else if (v && typeof v === "object") walk(v, `${keyPath}.${k}`);
      }
    };
    walk(D, "");
  }
}
console.log("chapter refs:", stats.chapterRefs.length);
console.log("module refs:", stats.moduleRefs, "| figure refs:", stats.figureRefs, "| lesson refs:", stats.lessonRefs);
// distribution of referenced chapter numbers per module context
const byRefModule = {};
for (const r of stats.chapterRefs) {
  const mod = +r.src.slice(1, r.src.indexOf("c"));
  byRefModule[mod] = byRefModule[mod] || {};
  byRefModule[mod][r.n] = (byRefModule[mod][r.n] || 0) + 1;
}
console.log("ref-number distribution by source module (module -> {refN: count}):");
console.log(JSON.stringify(byRefModule, null, 1));
console.log("--- sample refs with context ---");
for (const r of stats.chapterRefs.slice(0, 25)) console.log(`  [${r.src}] Chapter ${r.n}: ...${r.ctx}...`);
// Which refs point OUTSIDE the module's own chapter range?
const outOfRange = stats.chapterRefs.filter((r) => {
  const mod = +r.src.slice(1, r.src.indexOf("c"));
  return r.n > MODS[mod][0];
});
console.log("refs pointing beyond own module's chapter count:", outOfRange.length);
for (const r of outOfRange.slice(0, 15)) console.log(`  [${r.src}] Chapter ${r.n}: ...${r.ctx}...`);
