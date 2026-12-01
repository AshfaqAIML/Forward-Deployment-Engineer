/* ============ FDE Academy — data part 9: prerequisite DAG + load-time validation ============
   Runs after all courses and syllabi are registered (data1-8). Any authoring
   error — unknown ids, cycles, empty chapters, live/planned mismatches,
   school/phase inconsistency — must fail the build loudly. */
"use strict";

/* ---- Course prerequisite DAG (machine-checkable edges) ----
   Every edge is course -> required course. The DAG is validated at load:
   unknown ids or cycles are authoring bugs and must fail loudly. */
const COURSE_PREREQS = [
  /* School A */
  ["lit1", "start"], ["fm", "start"], ["dlit1", "fm"], ["spr1", "fm"],
  ["algebra", "fm"], ["ct1", "algebra"], ["logic", "algebra"],
  ["graphs", "logic"], ["ps", "graphs"], ["stat1", "ps"],
  /* School B */
  ["prog1", "ps"], ["py1", "prog1"], ["py2", "py1"], ["tools1", "py1"],
  ["cs1", "py2"], ["algo1", "cs1"],
  /* School C */
  ["db1", "py2"], ["web1", "prog1"], ["web1", "tools1"],
  ["api1", "db1"], ["api1", "web1"], ["swe1", "api1"], ["auth1", "api1"],
  ["int1", "api1"], ["int1", "swe1"],
  /* School D */
  ["net1", "cs1"], ["sec1", "net1"], ["sec1", "auth1"],
  ["cloud1", "net1"], ["cloud1", "swe1"], ["ops1", "cloud1"], ["obs1", "ops1"],
  /* School E */
  ["de1", "db1"], ["de1", "py2"], ["sqla1", "db1"], ["sqla1", "de1"],
  ["bi1", "de1"], ["bi1", "dlit1"], ["dq1", "de1"], ["dq1", "sqla1"],
  /* School F */
  ["ml1", "de1"], ["ml1", "stat1"], ["dl1", "ml1"], ["ai1", "ml1"],
  ["gen1", "ai1"], ["gen1", "dl1"], ["rag1", "gen1"], ["ag1", "rag1"],
  ["pev1", "rag1"], ["pev1", "obs1"],
  /* School G */
  ["fde1", "prog1"], ["fde2", "fde1"], ["fde3", "fde2"],
  ["sa1", "cloud1"], ["sa1", "de1"], ["sa1", "pev1"],
  ["eth1", "py2"], ["bus1", "fm"], ["tw1", "tools1"],
  ["cap1", "sa1"], ["cap1", "pev1"], ["cap1", "fde3"], ["career1", "cap1"],
];
DATA.coursePrereqs = COURSE_PREREQS;
DATA.prereqsOf = id => COURSE_PREREQS.filter(([, c]) => c === id).map(([course]) => course);
DATA.unlocksOf = id => COURSE_PREREQS.filter(([course]) => course === id).map(([, c]) => c);

/* Load-time validation: fail loudly on authoring errors. */
(function validateCurriculum() {
  const ids = new Set(COURSES.map(c => c.id));
  const errs = [];
  if (ids.size !== COURSES.length) errs.push("duplicate course ids");
  for (const c of COURSES) {
    if (!STAGES.some(s => s.id === c.stage)) errs.push(c.id + ": bad stage " + c.stage);
    if (!SYLLABI[c.id]) errs.push(c.id + ": no syllabus");
    if (c.status !== "live" && c.status !== "planned") errs.push(c.id + ": bad status");
  }
  for (const s of Object.values(SYLLABI)) {
    if (!ids.has(s.id)) errs.push("syllabus for unknown course " + s.id);
    if (s.status !== "live" && s.status !== "planned") errs.push(s.id + " syllabus: bad status");
    if (!s.audience || !s.outcomes?.length || !s.modules?.length) errs.push(s.id + " syllabus: incomplete");
    for (const m of s.modules) for (const ch of m.chapters) {
      if (!ch.lessons?.length) errs.push(s.id + "/" + m.title + "/" + ch.title + ": empty chapter");
    }
  }
  const stageByIdNum = n => STAGES.find(s => s.n === n);
  for (const [course, pre] of COURSE_PREREQS) {
    if (!ids.has(course)) errs.push("prereq edge: unknown course " + course);
    if (!ids.has(pre)) errs.push("prereq edge: " + course + " needs unknown course " + pre);
  }
  /* acyclicity (DFS) */
  const color = {};
  const adj = {};
  for (const [c, p] of COURSE_PREREQS) (adj[p] = adj[p] || []).push(c);
  function visit(n) {
    if (color[n] === 1) { errs.push("prereq cycle through " + n); return; }
    if (color[n] === 2) return;
    color[n] = 1;
    for (const m of (adj[n] || [])) visit(m);
    color[n] = 2;
  }
  for (const c of COURSES) visit(c.id);
  /* live courses must have live syllabi and every lesson covered */
  for (const c of COURSES.filter(x => x.status === "live")) {
    if (SYLLABI[c.id].status !== "live") errs.push(c.id + ": course live but syllabus not marked live");
    const real = LESSONS.filter(l => l.course === c.id).length;
    const listed = SYLLABI[c.id].modules.reduce((n, m) => n + m.chapters.reduce((k, ch) => k + ch.lessons.length, 0), 0);
    if (real !== listed) errs.push(c.id + ": syllabus lists " + listed + " lessons but course has " + real);
  }
  /* planned courses must not claim live status */
  for (const c of COURSES.filter(x => x.status !== "live")) {
    if (SYLLABI[c.id].status === "live") errs.push(c.id + ": planned course has live syllabus");
  }
  /* stage/school consistency */
  for (const c of COURSES) {
    const st = STAGES.find(s => s.id === c.stage);
    if (st && st.phase !== c.school) errs.push(c.id + ": school " + c.school + " != stage phase " + st.phase);
  }
  if (errs.length) throw new Error("Curriculum validation failed:\n  - " + errs.join("\n  - "));
})();

