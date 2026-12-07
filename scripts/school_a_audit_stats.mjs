// scripts/school_a_audit_stats.mjs — School A content audit (READ-ONLY).
// Extracts the real content inventory for School A (Mathematics and Digital
// Foundations) from the canonical SPA sources + seed: courses, lessons,
// exercise/quiz coverage, answer explanations, block types, readability.
import vm from "node:vm";
import fs from "node:fs";

const WEB = "/home/z/my-project/scripts/web";
const SEED = "/home/z/my-project/download/fde-academy-backend/seed/content.json";

const ctx = vm.createContext({ console, FDE: { term: (k, l) => ({ k, l }), DATA: null } });
for (const f of ["data1.js", "data2.js", "data3.js", "data4.js", "data5.js", "data6.js", "data7.js", "data8.js", "data9.js"]) {
  vm.runInContext(fs.readFileSync(`${WEB}/${f}`, "utf8"), ctx, { filename: f });
}
const D = vm.runInContext("DATA", ctx);
const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const STAGES_A = ["s1", "s2", "s3", "s4", "s5"];
const stripT = s => String(s).replace(/\$\{[^}]*\}/g, "term");
function sentences(text) { return stripT(text).split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.split(/\s+/).length > 2); }
function readability(text) {
  const t = stripT(text);
  const sents = sentences(t);
  const words = t.split(/\s+/).filter(Boolean);
  const long = sents.filter(s => s.split(/\s+/).length > 25).length;
  return {
    words: words.length,
    sentences: sents.length,
    avgSentenceWords: sents.length ? +(words.length / sents.length).toFixed(1) : 0,
    pctSentencesOver25: sents.length ? +(100 * long / sents.length).toFixed(0) : 0,
    avgWordChars: words.length ? +(words.reduce((a, w) => a + w.replace(/[^A-Za-z]/g, "").length, 0) / words.length).toFixed(1) : 0,
  };
}

const courses = D.courses.filter(c => c.school === "A").map(c => {
  const ls = D.lessons.filter(l => l.course === c.id);
  const syl = D.syllabi[c.id];
  return {
    id: c.id, title: c.title, stage: c.stage, stageN: parseInt(c.stage.slice(1), 10),
    status: c.status, track: c.track, difficulty: c.difficulty, subject: c.subject,
    prereqCodes: D.coursePrereqs.filter(([, p]) => p === c.id).map(([cc]) => cc),
    unlocks: D.coursePrereqs.filter(([cc]) => cc === c.id).map(([, p]) => p),
    lessons: ls.map(l => {
      const prose = l.blocks.filter(b => b.t === "p").map(b => b.x).join(" ");
      const blockTypes = {};
      l.blocks.forEach(b => { blockTypes[b.t] = (blockTypes[b.t] || 0) + 1; });
      return {
        id: l.id, title: l.title, minutes: l.minutes, module: l.module, chapter: l.chapter,
        exercises: l.blocks.filter(b => b.t === "exercise").length,
        exercisesWithHintSolution: l.blocks.filter(b => b.t === "exercise" && b.hint && b.solution).length,
        quizQuestions: (l.quiz || []).length,
        quizWithWhy: (l.quiz || []).filter(q => q.why).length,
        blockTypes, ...readability(prose),
      };
    }),
    courseReadability: readability(ls.map(l => l.blocks.filter(b => b.t === "p").map(b => b.x).join(" ")).join(" ")),
    syllabus: syl ? {
      hours: syl.hours, audience: syl.audience, assessment: syl.assessment,
      tools: syl.tools, projects: syl.projects, outcomes: syl.outcomes,
      plannedLessons: syl.modules.reduce((n, m) => n + m.chapters.reduce((k, ch) => k + ch.lessons.length, 0), 0),
      modules: syl.modules.map(m => ({ title: m.title, chapters: m.chapters.map(ch => ({ title: ch.title, lessons: ch.lessons.map(x => x.t) })) })),
    } : null,
  };
});

const books = D.books.filter(b => STAGES_A.includes(b.stage)).map(b => ({
  id: b.id, title: b.title, pages: b.pages, stage: b.stage, course: b.course,
  chapters: b.chapters.map(c => c.t),
}));
const projects = D.projects.filter(p => STAGES_A.includes(p.stage)).map(p => ({
  id: p.id, level: p.level, stage: p.stage, title: p.title, customer: p.customer, concepts: p.concepts,
}));
const tests = D.tests.map(t => ({
  id: t.id, course: t.course, title: t.title, pass: t.pass, minutes: t.minutes,
  questions: t.questions.length, withWhy: t.questions.filter(q => q.why).length,
}));
const mock = { title: D.mock.title, pass: D.mock.pass, minutes: D.mock.minutes, questions: D.mock.questions.length };
const labs = D.labs.map(l => ({ id: l.id, title: l.title, keys: Object.keys(l).join(",") }));
const mathEx = seed.mathExercises.map(e => ({ code: e.code, title: e.title, lesson: e.linkedLessonCode, hasSolution: !!e.solution }));
const codingEx = seed.codingExercises.map(e => ({ code: e.code, title: e.title, lesson: e.linkedLessonCode }));

const out = {
  generatedFor: "School A Content Audit (read-only)",
  schoolA: courses, books, projects, tests, mock, labs, mathEx, codingEx,
  totals: {
    schoolACourses: courses.length,
    live: courses.filter(c => c.status === "live").length,
    liveLessons: courses.reduce((n, c) => n + c.lessons.length, 0),
    plannedLessons: courses.reduce((n, c) => n + (c.syllabus ? c.syllabus.plannedLessons : 0), 0),
  },
};
fs.writeFileSync("/tmp/school_a_audit.json", JSON.stringify(out, null, 1));

/* readable summary */
console.log("=== SCHOOL A COURSES (registry) ===");
for (const c of courses) {
  console.log(`\n${c.id} [${c.status}] ${c.title} — stage s${c.stageN}, ${c.track}, ${c.difficulty}, prereqs: ${c.prereqCodes.join(",") || "none"}`);
  if (c.lessons.length) {
    console.log(`  LIVE: ${c.lessons.length} lessons, ${c.lessons.reduce((s, l) => s + l.minutes, 0)} min, ` +
      `${c.lessons.reduce((s, l) => s + l.exercises, 0)} exercises (all hint+solution: ${c.lessons.every(l => l.exercises === l.exercisesWithHintSolution)}), ` +
      `${c.lessons.reduce((s, l) => s + l.quizQuestions, 0)} quiz Qs (${c.lessons.reduce((s, l) => s + l.quizWithWhy, 0)} with why)`);
    console.log(`  readability: ${c.lessons.length ? c.courseReadability.words + " words, avg sentence " + c.courseReadability.avgSentenceWords + " words, " + c.courseReadability.pctSentencesOver25 + "% >25w, avg word " + c.courseReadability.avgWordChars + " chars" : "n/a"}`);
    c.lessons.forEach(l => console.log(`    ${l.id} (${l.minutes}m, ${l.words}w, ${l.blockTypes ? Object.entries(l.blockTypes).map(([k, v]) => k + "×" + v).join(" ") : ""}) ${l.title}`));
  } else if (c.syllabus) {
    console.log(`  PLANNED syllabus: ${c.syllabus.hours}h, ${c.syllabus.plannedLessons} lessons, ${c.syllabus.modules.length} modules`);
    c.syllabus.modules.forEach(m => console.log(`    M: ${m.title} :: ${m.chapters.map(ch => ch.title + " [" + ch.lessons.length + "]").join(" / ")}`));
  }
}
console.log("\n=== BOOKS (stages 1-5) ===");
books.forEach(b => console.log(`  ${b.id} (${b.pages}p, ${b.stage}, course=${b.course}): ${b.chapters.join(" | ")}`));
console.log("\n=== PROJECTS (stages 1-5) ===");
projects.forEach(p => console.log(`  ${p.id} L${p.level} ${p.stage}: ${p.title} — ${p.customer}`));
console.log("\n=== TOPIC TESTS ===");
tests.forEach(t => console.log(`  ${t.id} (${t.course}): ${t.questions} Qs, ${t.withWhy} with why, pass ${t.pass}%`));
console.log(`  MOCK: ${mock.title} — ${mock.questions} Qs, pass ${mock.pass}%, ${mock.minutes} min`);
console.log("\n=== LABS ===");
labs.forEach(l => console.log(`  ${l.id}: ${l.title} [${l.keys}]`));
console.log("\n=== SEED EXERCISES ===");
mathEx.forEach(e => console.log(`  ${e.code} (${e.lesson}): ${e.title} solution=${e.hasSolution}`));
codingEx.forEach(e => console.log(`  ${e.code} (${e.lesson}): ${e.title}`));
console.log("\nTOTALS:", JSON.stringify(out.totals));
