// scripts/web/validate_curriculum.mjs — run the real SPA data files in a VM
// and verify the load-time curriculum validation passes, then print the
// audit counts used by the missing-content report.
import vm from "node:vm";
import fs from "node:fs";

const WEB = "/home/z/my-project/scripts/web";
const ctx = vm.createContext({
  console,
  FDE: { term: (k, l) => ({ k, l }), DATA: null },
});
for (const f of ["data1.js", "data2.js", "data3.js", "data4.js", "data5.js", "data6.js", "data7.js", "data8.js", "data9.js"]) {
  vm.runInContext(fs.readFileSync(`${WEB}/${f}`, "utf8"), ctx, { filename: f });
}

const out = vm.runInContext(`(() => {
  const D = FDE.DATA || DATA;
  const byStage = {};
  for (const c of D.courses) {
    byStage[c.stage] = byStage[c.stage] || [];
    byStage[c.stage].push(c.id);
  }
  const syllabusLessons = id => D.syllabi[id].modules.reduce((n, m) => n + m.chapters.reduce((k, ch) => k + ch.lessons.length, 0), 0);
  const syllabusMinutes = id => D.syllabi[id].modules.reduce((n, m) => n + m.chapters.reduce((k, ch) => k + ch.lessons.reduce((s, l) => s + l.m, 0), 0), 0);
  const realMinutes = id => D.lessons.filter(l => l.course === id).reduce((s, l) => s + l.minutes, 0);
  return {
    validation: "PASSED (no throw)",
    schools: D.schools.length,
    courses: D.courses.length,
    live: D.courses.filter(c => c.status === "live").length,
    planned: D.courses.filter(c => c.status === "planned").length,
    syllabi: Object.keys(D.syllabi).length,
    prereqEdges: D.coursePrereqs.length,
    stages: D.stages.length,
    stagesWithCourses: Object.keys(byStage).length,
    emptyStages: D.stages.filter(s => !byStage[s.id]).map(s => s.n),
    lessonsReal: D.lessons.length,
    bySchool: D.schools.map(s => ({ key: s.key, courses: D.courses.filter(c => c.school === s.key).length, live: D.courses.filter(c => c.school === s.key && c.status === "live").length })),
    liveCheck: D.courses.filter(c => c.status === "live").map(c => ({ id: c.id, real: D.lessons.filter(l => l.course === c.id).length, listed: syllabusLessons(c.id), realMin: realMinutes(c.id), listedMin: syllabusMinutes(c.id) })),
    plannedHours: D.courses.filter(c => c.status !== "live").reduce((s, c) => s + D.syllabi[c.id].hours, 0),
    tracks: { core: D.courses.filter(c => c.track === "core").length, advanced: D.courses.filter(c => c.track === "advanced").length, elective: D.courses.filter(c => c.track === "elective").length },
    projects: D.projects.length,
  };
})()`, ctx);
console.log(JSON.stringify(out, null, 1));
