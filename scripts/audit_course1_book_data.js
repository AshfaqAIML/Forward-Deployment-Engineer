// Audit all 38 lit1 chapters: schema, figures, terminology, titles, word counts.
const fs = require("fs");
const path = require("path");
const DIR = path.join(__dirname, "curriculum_data");
const ASSETS = path.join(__dirname, "assets");

const MODS = { 1: [5, "lit1_ch"], 2: [6, "lit1_m2_ch"], 3: [5, "lit1_m3_ch"], 4: [7, "lit1_m4_ch"], 5: [8, "lit1_m5_ch"], 6: [7, "lit1_m6_ch"] };

const report = { chapters: 0, figRefs: 0, missingFigFiles: [], lessonFigTotal: 0, terms: [], titles: [], introsNoOpen: 0, words: 0, schemaIssues: [] };
const figJSONCache = {};

for (const [mod, [nCh, prefix]] of Object.entries(MODS)) {
  for (let ch = 1; ch <= nCh; ch++) {
    const parts = ["a", "b", "c", "d", "e"].map((p) => `${prefix}${ch}_content_${p}.js`).filter((f) => fs.existsSync(path.join(DIR, f)));
    const D = parts.map((f) => require(path.join(DIR, f))).reduce((acc, d) => ({
      ...acc, ...d,
      worked: [...(acc.workedExamples || acc.worked || []), ...(d.workedExamples || d.worked || [])],
      lessons: [...(acc.lessons || []), ...(d.lessons || [])],
      answers: [...(acc.answers || []), ...(d.answers || [])],
    }), {});
    if (D.introduction && !D.intro) D.intro = { para: D.introduction[0], para2: D.introduction[1], para3: D.introduction[2] };
    if (D.practicalApplication && !D.practical) D.practical = D.practicalApplication;
    if (D.commonMistakes && !D.mistakes) D.mistakes = D.commonMistakes;
    if (D.visualLearning && !D.visual) D.visual = D.visualLearning;
    if (D.engineeringConnection && !D.engineering) D.engineering = D.engineeringConnection;
    if (D.guidedPractice && !D.guided) D.guided = D.guidedPractice;
    const M = D.meta;
    report.chapters++;
    report.titles.push({ mod: +mod, ch, title: M.chapter || M.coverTitle, module: M.module });
    if (!M.intro || !M.intro.open) report.introsNoOpen++;

    const fjName = mod == 1 ? `lit1_ch${ch}_figs.json` : `lit1_m${mod}_ch${ch}_figs.json`;
    if (!figJSONCache[fjName]) figJSONCache[fjName] = JSON.parse(fs.readFileSync(path.join(ASSETS, fjName), "utf8"));
    const figs = figJSONCache[fjName];

    for (const L of (D.lessons || [])) {
      if (L.figure) {
        report.lessonFigTotal++; report.figRefs++;
        if (!figs[L.figure.file]) report.schemaIssues.push(`fig not in json: m${mod}ch${ch} ${L.figure.file}`);
        if (!fs.existsSync(path.join(ASSETS, L.figure.file))) report.missingFigFiles.push(L.figure.file);
      }
    }
    if (D.terminology) {
      const t0 = D.terminology[0];
      if (!Array.isArray(t0)) report.schemaIssues.push(`terminology not pair-array m${mod}ch${ch}: ${typeof t0}`);
      else report.terms.push(...D.terminology.map((t) => t[0]));
    }
    report.words += JSON.stringify(D).split(/\s+/).length;
    for (const k of ["objectives", "familiar", "exercises", "revision", "engineering", "answers", "worked", "guided", "mistakes", "visual", "practical"])
      if (!D[k] || (Array.isArray(D[k]) && !D[k].length)) report.schemaIssues.push(`missing/empty ${k} in m${mod}ch${ch}`);
    // exercise counts per band
    const ex = D.exercises || {};
    for (const b of ["beginner", "intermediate", "challenging"])
      if (!ex[b] || ex[b].length !== 3) report.schemaIssues.push(`band ${b} != 3 in m${mod}ch${ch} (${(ex[b] || []).length})`);
    if ((D.answers || []).length !== 9) report.schemaIssues.push(`answers != 9 in m${mod}ch${ch} (${(D.answers || []).length})`);
  }
}

console.log("chapters:", report.chapters);
console.log("lesson figures:", report.lessonFigTotal, "| missing files:", report.missingFigFiles.length);
console.log("intros without open:", report.introsNoOpen);
console.log("terms total:", report.terms.length, "| unique:", new Set(report.terms.map((t) => t.toLowerCase())).size);
const dup = report.terms.filter((t, i, a) => a.map((x) => x.toLowerCase()).indexOf(t.toLowerCase()) !== i);
console.log("duplicate term occurrences:", dup.length, "| sample:", [...new Set(dup)].slice(0, 10));
console.log("schema issues:", report.schemaIssues.length, report.schemaIssues.slice(0, 8));
console.log("approx words in data:", report.words);
console.log("module titles:", [...new Set(report.titles.map((t) => t.module))]);
console.log("title uniqueness ok:", new Set(report.titles.map((t) => t.title)).size === report.titles.length);
console.log("sample titles:", report.titles.slice(0, 3).map((t) => `${t.mod}.${t.ch} ${t.title}`));
fs.writeFileSync(path.join(__dirname, "course1_book_audit.json"), JSON.stringify(report, null, 2));
console.log("audit saved to scripts/course1_book_audit.json");
