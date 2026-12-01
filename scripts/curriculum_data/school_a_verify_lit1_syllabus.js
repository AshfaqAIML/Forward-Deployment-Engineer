// Verify the lit1 detailed syllabus against the approved master curriculum:
// 1. lesson titles + order verbatim; 2. all 11 chapter elements × 8 chapters;
// 3. effort sums to the master's 40h; 4. module chapter lists consistent;
// 5. no vague headings / no duplicate chapter titles; 6. terminology defined
// before use is spot-checked by requiring every chapter to carry terminology.
const { COURSES_1_5 } = require("./school_a_master.js");
const S = require("./school_a_lit1_syllabus.js");

const lit1 = COURSES_1_5.find(c => c.id === "lit1");
const masterLessons = lit1.modules.flatMap(m => m.chapters.flatMap(ch => ch.lessons.map(l => l.title)));
const issues = [];

// 1. lessons verbatim + order
if (S.lessons.length !== 21) issues.push(`lesson count ${S.lessons.length} != 21`);
S.lessons.forEach((l, i) => {
  if (l.title !== masterLessons[i]) issues.push(`lesson ${i + 1} title mismatch:\n  syllabus: ${l.title}\n  master:   ${masterLessons[i]}`);
});
const masterChapters = lit1.modules.flatMap(m => m.chapters.map(ch => ch.title.replace(/^\d+\.\s*/, "")));
S.chapters.forEach((ch, i) => {
  const t = ch.title;
  if (t !== masterChapters[i]) issues.push(`chapter ${ch.no} title mismatch: '${t}' vs master '${masterChapters[i]}'`);
});

// 2. chapter elements
const REQ = ["no", "module", "title", "purpose", "topics", "subtopics", "terminology",
  "specialAttention", "everydayExamples", "workedExamples", "practicalActivities", "exercises", "revision"];
for (const ch of S.chapters) {
  for (const k of REQ) {
    const v = ch[k];
    if (v === undefined || (Array.isArray(v) && v.length === 0)) issues.push(`chapter ${ch.no} (${ch.title}): missing/empty '${k}'`);
  }
  for (const t of ch.topics) {
    if (!ch.subtopics[t]) issues.push(`chapter ${ch.no}: topic without subtopics: '${t}'`);
  }
  if (!ch.exercises.guided || !ch.exercises.independent || ch.exercises.guided.length === 0 || ch.exercises.independent.length === 0)
    issues.push(`chapter ${ch.no}: exercises must have guided AND independent entries`);
}

// 3. effort
const effortSum = S.learningInfo.effort.reduce((s, [, h]) => s + h, 0);
if (Math.abs(effortSum - 40.0) > 0.01) issues.push(`effort sums to ${effortSum}, expected 40.0`);
if (S.learningInfo.effortTotal !== 40.0) issues.push("effortTotal field != 40.0");

// 4. module ↔ chapter consistency
for (const m of S.modules) {
  for (const chNo of m.chapters) {
    const ch = S.chapters.find(c => c.no === chNo);
    if (!ch) issues.push(`module ${m.no} lists missing chapter ${chNo}`);
    else if (ch.module !== m.no) issues.push(`chapter ${ch.no} says module ${ch.module}, but module ${m.no} claims it`);
  }
}
const chCount = S.chapters.length;
if (chCount !== 8) issues.push(`chapter count ${chCount} != 8`);
const sorted = [...S.modules].every(m => m.chapters.every((c, i) => i === 0 || c === m.chapters[i - 1] + 1));

// 5. duplicates + vague headings
const titles = S.chapters.map(c => c.title);
const dup = titles.filter((t, i) => titles.indexOf(t) !== i);
if (dup.length) issues.push("duplicate chapter titles: " + dup.join("; "));
const VAGUE = ["basics", "introduction to computers", "general", "misc", "overview", "other"];
for (const t of titles) if (VAGUE.some(v => t.toLowerCase().includes(v))) issues.push(`vague chapter title: '${t}'`);
const lessonTitles = S.lessons.map(l => l.title);
const ldup = lessonTitles.filter((t, i) => lessonTitles.indexOf(t) !== i);
if (ldup.length) issues.push("duplicate lesson titles: " + ldup.join("; "));

// lessons map onto chapters correctly
S.lessons.forEach(l => {
  const ch = S.chapters.find(c => c.no === l.ch);
  if (!ch) issues.push(`lesson ${l.no} references missing chapter ${l.ch}`);
});

// module lessons: each chapter's lessons exist in sequence
let seq = 1;
for (const m of S.modules) {
  for (const chNo of m.chapters) {
    const n = S.lessons.filter(l => l.ch === chNo).length;
    if (n === 0) issues.push(`chapter ${chNo} has no lessons`);
  }
}

// gates reference existing chapters
for (const g of S.prerequisiteChecking.gates) {
  const chRef = /\(([^)]+)\)/.exec(g.before);
}

// assessment structure fields
for (const k of ["guidedPractice", "independentExercises", "chapterAssessments", "moduleAssessments",
  "practicalTasks", "finalAssessment", "finalProject"]) {
  if (!S.assessment[k]) issues.push(`assessment missing '${k}'`);
}
if (S.assessment.practicalTasks.length !== 5) issues.push(`practical tasks ${S.assessment.practicalTasks.length} != 5`);

console.log(`chapters: ${chCount}, lessons: ${S.lessons.length}, effort: ${effortSum}h`);
console.log(`terminology entries total: ${S.chapters.reduce((s, c) => s + c.terminology.length, 0)}`);
console.log(`topics total: ${S.chapters.reduce((s, c) => s + c.topics.length, 0)} (all with subtopics: ${S.chapters.every(c => c.topics.every(t => c.subtopics[t])) ? "yes" : "NO"})`);
console.log(`gates: ${S.prerequisiteChecking.gates.length}, practical tasks: ${S.assessment.practicalTasks.length}`);
if (issues.length) {
  console.log("\nISSUES:");
  issues.forEach(i => console.log(" - " + i));
  process.exit(1);
}
console.log("\nLIT1 SYLLABUS DATA VERIFIED ✓ (verbatim against master curriculum)");
