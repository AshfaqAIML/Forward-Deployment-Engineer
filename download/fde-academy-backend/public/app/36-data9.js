/* ============ FDE Academy — data part 9: prerequisite DAG + load-time validation ============
   Runs after all courses and syllabi are registered (data1-8). Any authoring
   error — unknown ids, cycles, empty chapters, status mismatches, school/phase
   inconsistency, invented modules on a pending syllabus — must fail the build
   loudly. */
"use strict";

/* ---- Course prerequisite DAG (machine-checkable edges) ----
   Every edge is course -> required course. The DAG is validated at load:
   unknown ids or cycles are authoring bugs and must fail loudly. */
const COURSE_PREREQS = [
  /* School A */
  ["lit1", "start"], ["fm", "start"], ["algebra", "fm"],
  ["logic", "algebra"], ["graphs", "logic"], ["ps", "graphs"], ["stat1", "ps"],
  ["lin1", "algebra"], ["lin1", "stat1"], ["calc1", "algebra"],
  /* School B */
  ["ct1", "ps"], ["py1", "ct1"], ["oop1", "py1"],
  ["tools1", "py1"], ["cs1", "py1"], ["algo1", "cs1"],
  /* School C */
  ["prog1", "ps"], ["web1", "prog1"], ["web1", "tools1"], ["react1", "web1"], ["react1", "prog1"],
  ["db1", "py1"], ["api1", "db1"], ["api1", "web1"], ["swe1", "api1"],
  ["auth1", "api1"], ["auth1", "swe1"], ["sec1", "net1"], ["sec1", "auth1"],
  /* School D */
  ["net1", "cs1"], ["cloud1", "net1"], ["cloud1", "swe1"],
  ["docker1", "cloud1"], ["ops1", "cloud1"], ["ops1", "docker1"],
  ["sysd1", "ops1"], ["sysd1", "swe1"], ["obs1", "ops1"],
  /* School E */
  ["da1", "py1"], ["da1", "stat1"], ["de1", "db1"], ["de1", "py1"],
  ["bi1", "da1"], ["bi1", "de1"], ["dq1", "de1"], ["dq1", "da1"],
  /* School F */
  ["ml1", "de1"], ["ml1", "stat1"], ["mlp1", "ml1"], ["dl1", "ml1"], ["cvnlp1", "dl1"],
  ["ai1", "ml1"], ["gen1", "ai1"], ["gen1", "dl1"], ["rag1", "gen1"], ["ag1", "rag1"],
  ["eth1", "py1"], ["pev1", "rag1"], ["pev1", "obs1"],
  /* School G */
  ["fde1", "prog1"], ["fde2", "fde1"], ["fde3", "fde2"],
  ["ent1", "auth1"], ["ent1", "fde2"],
  ["sa1", "cloud1"], ["sa1", "de1"], ["sa1", "pev1"],
  ["deploy1", "cloud1"], ["deploy1", "fde3"], ["pm1", "fde2"],
  ["career1", "sa1"], ["career1", "fde3"],
  /* 2026 FDE programme (new curriculum): A2 requires A1, per the master
     curriculum's course prerequisite specification. Later courses join the
     DAG as their schools open. */
  ["fde_a2", "fde_a1"],
  ["fde_b1", "fde_a2"],
];
DATA.coursePrereqs = COURSE_PREREQS;
DATA.prereqsOf = id => COURSE_PREREQS.filter(([, c]) => c === id).map(([course]) => course);
DATA.unlocksOf = id => COURSE_PREREQS.filter(([course]) => course === id).map(([, c]) => c);

/* Load-time validation: fail loudly on authoring errors. */
(function validateCurriculum() {
  const STATUSES = new Set(["published", "in_progress", "planned"]);
  const ids = new Set(COURSES.map(c => c.id));
  const errs = [];
  if (ids.size !== COURSES.length) errs.push("duplicate course ids");
  const CODES = COURSES.filter(c => c.code).map(c => c.code);
  if (new Set(CODES).size !== CODES.length) errs.push("duplicate catalogue codes");
  for (const c of COURSES) {
    if (!STAGES.some(s => s.id === c.stage)) errs.push(c.id + ": bad stage " + c.stage);
    if (!SYLLABI[c.id]) errs.push(c.id + ": no syllabus");
    if (!STATUSES.has(c.status)) errs.push(c.id + ": bad status " + c.status);
    if (c.code && !/^[A-G](?:[1-9]|10)$/.test(c.code)) errs.push(c.id + ": bad catalogue code " + c.code);
  }
  /* exactly the approved catalogue codes A1…G8, and exactly 51 of them */
  const want = { A: 9, B: 6, C: 8, D: 6, E: 4, F: 10, G: 8 };
  const have = {};
  for (const code of CODES) have[code[0]] = (have[code[0]] || 0) + 1;
  for (const k of Object.keys(want)) if (have[k] !== want[k]) errs.push("school " + k + ": expected " + want[k] + " catalogue codes, found " + (have[k] || 0));
  if (CODES.length !== 51) errs.push("expected 51 catalogue courses, found " + CODES.length);
  for (const s of Object.values(SYLLABI)) {
    if (!ids.has(s.id)) errs.push("syllabus for unknown course " + s.id);
    if (s.status !== "live" && s.status !== "planned") errs.push(s.id + " syllabus: bad status");
    if (s.pending) {
      /* pending = detailed syllabus not yet approved: no invented structure allowed */
      if (s.modules && s.modules.length) errs.push(s.id + " syllabus: pending but has modules (invented structure)");
      const c = COURSES.find(x => x.id === s.id);
      if (c && c.status !== "planned") errs.push(s.id + " syllabus: pending but course is " + c.status);
      if (!s.audience) errs.push(s.id + " syllabus: pending without audience");
    } else {
      if (!s.audience || !s.outcomes?.length || !s.modules?.length) errs.push(s.id + " syllabus: incomplete");
      for (const m of s.modules) for (const ch of m.chapters) {
        if (!ch.lessons?.length) errs.push(s.id + "/" + m.title + "/" + ch.title + ": empty chapter");
      }
    }
  }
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
  /* the syllabus lesson-count contract:
     - published courses: the syllabus lists EXACTLY the course's real lessons
     - in_progress courses with real lessons: the syllabus must COVER them all
     - any course with real lessons has a live-marked syllabus; without, planned */
  for (const c of COURSES) {
    const real = LESSONS.filter(l => l.course === c.id).length;
    const syl = SYLLABI[c.id];
    const listed = syl.modules.reduce((n, m) => n + m.chapters.reduce((k, ch) => k + ch.lessons.length, 0), 0);
    if (c.status === "published" && real !== listed) errs.push(c.id + ": published course lists " + listed + " lessons but has " + real);
    if (c.status === "in_progress" && real > listed) errs.push(c.id + ": in-progress course has " + real + " real lessons but syllabus lists only " + listed);
    if (real > 0 && syl.status !== "live") errs.push(c.id + ": has real lessons but syllabus not marked live");
    if (real === 0 && syl.status !== "planned") errs.push(c.id + ": no real lessons but syllabus marked live");
    if (c.status === "published" && real === 0) errs.push(c.id + ": published course with no real lessons");
  }
  /* stage/school consistency */
  for (const c of COURSES) {
    const st = STAGES.find(s => s.id === c.stage);
    const assignedSchool = c.schoolKey || (st && st.phase);
    if (st && assignedSchool !== c.school) errs.push(c.id + ": school " + c.school + " != assigned school " + assignedSchool);
    if (c.schoolKey && !SCHOOLS.some(s => s.key === c.schoolKey)) errs.push(c.id + ": unknown curriculum school " + c.schoolKey);
  }
  /* optional flag sanity: only planned courses may be optional */
  for (const c of COURSES.filter(x => x.optional)) {
    if (c.status !== "planned") errs.push(c.id + ": optional but not planned");
  }
  if (errs.length) throw new Error("Curriculum validation failed:\n  - " + errs.join("\n  - "));
})();
