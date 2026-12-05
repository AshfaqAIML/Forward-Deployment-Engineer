// scripts/web/apply_to_seed.mjs — regenerate the canonical seed payload
// (download/fde-academy-backend/seed/content.json) from the SPA data parts,
// which are the single source of truth for the curriculum registry.
// Lessons/books/glossary keep their existing rich content: only registry
// data (schools, subjects, stages, courses, coursePrereqs, moduleChapters,
// projects) is derived here.
import vm from "node:vm";
import fs from "node:fs";

const WEB = "/home/z/my-project/scripts/web";
const OUT = "/home/z/my-project/download/fde-academy-backend/seed/content.json";

const ctx = vm.createContext({ console, FDE: { term: (k, l) => ({ k, l }), DATA: null } });
for (const f of ["data1.js", "data2.js", "data3.js", "data4.js", "data5.js", "data6.js", "data7.js", "data8.js", "data9.js"]) {
  vm.runInContext(fs.readFileSync(`${WEB}/${f}`, "utf8"), ctx, { filename: f });
}

const D = vm.runInContext("FDE.DATA", ctx);
const old = JSON.parse(fs.readFileSync(OUT, "utf8"));

const schools = D.schools.map((s, i) => ({ key: s.key, name: s.name, purpose: s.purpose, position: i }));
const subjects = D.subjects.map((s, i) => ({ key: s.key, name: s.name, position: i }));
const stages = D.stages.map(s => ({
  number: s.n, phase: s.phase, title: s.title, meta: s.meta,
}));
const courses = D.courses.map((c, i) => ({
  code: c.id, title: c.title, subjectKey: c.subjectKey, stageNumber: parseInt(c.stage.slice(1), 10),
  difficulty: c.difficulty, blurb: c.blurb, objectives: c.objectives, prereqNote: c.prereq,
  sortOrder: c.sort ?? i, status: c.status,
  catalogueCode: c.code || null, availability: c.status, optional: !!c.optional, schoolKey: c.school,
}));
const coursePrereqs = D.coursePrereqs;

// moduleChapters: always rebuilt from the syllabus so the database mirrors the
// SPA exactly. Real lessons are attached by matching (moduleTitle, chapterTitle)
// — the live syllabi mirror their real lessons, so every real lesson must land
// in a chapter or the build fails. Pending syllabi (detailed syllabus not yet
// approved) contribute NO module/chapter records — nothing is invented.
const lessonsByCourse = {};
for (const l of old.lessons) (lessonsByCourse[l.courseCode] ||= []).push(l);
const moduleChapters = {};
let placedTotal = 0;
for (const c of D.courses) {
  const syl = D.syllabi[c.id];
  if (!syl || syl.pending) continue;
  const real = lessonsByCourse[c.id] || [];
  const built = syl.modules.map((m, mi) => ({
    position: mi + 1,
    title: m.title,
    chapters: m.chapters.map((ch, ci) => ({
      position: ci + 1,
      title: ch.title,
      lessonCodes: real.filter(l => l.moduleTitle === m.title && l.chapterTitle === ch.title).map(l => l.code),
    })),
  }));
  const placed = built.reduce((n, m) => n + m.chapters.reduce((k, ch) => k + ch.lessonCodes.length, 0), 0);
  if (placed !== real.length) {
    throw new Error(`course ${c.id}: placed ${placed} of ${real.length} real lessons — module/chapter titles must match the syllabus`);
  }
  placedTotal += placed;
  moduleChapters[c.id] = built;
}
if (placedTotal !== old.lessons.length) {
  throw new Error(`placed ${placedTotal} of ${old.lessons.length} lessons overall`);
}

// projects: regenerate from the SPA registry (ids map to codes; stages are
// the SPA stage numbers). Keep seed field names.
const projects = D.projects.map(p => ({
  code: p.id, level: p.level, stageNumber: parseInt(p.stage.slice(1), 10),
  title: p.title, customer: p.customer, brief: p.brief, steps: p.steps,
  demoChecklist: p.demo.map(label => ({ label })), concepts: p.concepts,
}));

const out = {
  ...old,
  schools, subjects, stages, courses, coursePrereqs, moduleChapters, projects,
};
fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
console.log("seed regenerated:");
console.log("  schools:", schools.length, " subjects:", subjects.length, " stages:", stages.length);
console.log("  courses:", courses.length, " coursePrereqs:", coursePrereqs.length);
console.log("  coursesWithModules:", Object.keys(moduleChapters).length, " lessons attached:", placedTotal);
console.log("  lessons (unchanged):", old.lessons.length, " books:", old.books.length,
  " projects:", projects.length, " glossary:", old.glossary.length);
