// scripts/web/apply_to_seed.mjs — regenerate the canonical seed payload
// (download/fde-academy-backend/seed/content.json) from the SPA data parts,
// which are now the single source of truth for the curriculum registry.
// Lessons/books/glossary keep their existing rich content: only registry
// data (subjects, stages, courses, coursePrereqs) is derived here.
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

const subjects = D.subjects.map((s, i) => ({ key: s.key, name: s.name, position: i }));
const stages = D.stages.map(s => ({
  number: s.n, phase: s.phase, title: s.title, meta: s.meta,
}));
const courses = D.courses.map((c, i) => ({
  code: c.id, title: c.title, subjectKey: c.subjectKey, stageNumber: parseInt(c.stage.slice(1), 10),
  difficulty: c.difficulty, blurb: c.blurb, objectives: c.objectives, prereqNote: c.prereq,
  sortOrder: c.sort ?? i, status: c.status,
}));
const coursePrereqs = D.coursePrereqs;

// moduleChapters: live courses keep their REAL structure from the old seed
// (lesson codes must match the lessons array); planned courses get their
// authored syllabus structure with placeholder-free chapter titles.
const moduleChapters = {};
for (const c of D.courses) {
  if (c.status === "live") {
    const prev = old.moduleChapters[c.id];
    if (!prev) throw new Error("live course missing from old seed: " + c.id);
    moduleChapters[c.id] = prev;
  } else {
    const syl = D.syllabi[c.id];
    moduleChapters[c.id] = syl.modules.map((m, mi) => ({
      position: mi + 1,
      title: m.title,
      chapters: m.chapters.map((ch, ci) => ({
        position: ci + 1,
        title: ch.title,
        lessonCodes: [],   // planned: no lessons exist yet — honest
      })),
    }));
  }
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
  subjects, stages, courses, coursePrereqs, moduleChapters, projects,
};
fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
console.log("seed regenerated:");
console.log("  subjects:", subjects.length, " stages:", stages.length);
console.log("  courses:", courses.length, " coursePrereqs:", coursePrereqs.length);
console.log("  lessons (unchanged):", old.lessons.length, " books:", old.books.length,
  " projects:", projects.length, " glossary:", old.glossary.length);
