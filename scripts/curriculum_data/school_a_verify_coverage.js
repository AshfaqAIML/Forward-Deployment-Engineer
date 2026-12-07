// Verify the brief-coverage map against the master curriculum data:
// every mapped lesson reference must exist verbatim in its course.
const { COURSES_1_5, COURSES_6_10 } = require("./school_a_master.js");
const COVERAGE = require("./school_a_topic_coverage.js");

const lessonsByCourse = {};
for (const c of [...COURSES_1_5, ...COURSES_6_10]) {
  lessonsByCourse[c.id] = new Set(
    c.modules.flatMap(m => m.chapters.flatMap(ch => ch.lessons.map(l => l.title))));
}

// lesson titles contain colons ("Hardware and software: the two halves"),
// so split each reference on the FIRST colon only
function parseRef(ref) {
  const i = ref.indexOf(":");
  return [ref.slice(0, i), ref.slice(i + 1)];
}

let errors = [];
let mappedTopics = 0;
for (const [cid, rows] of Object.entries(COVERAGE)) {
  if (!lessonsByCourse[cid]) { errors.push(`unknown course ${cid}`); continue; }
  for (const [topic, refs] of rows) {
    mappedTopics += 1;
    for (const ref of refs.split(";").map(s => s.trim())) {
      const [rcid, title] = parseRef(ref);
      if (rcid !== cid) errors.push(`[${topic}] ref course mismatch: ${ref}`);
      else if (!lessonsByCourse[cid].has(title)) errors.push(`[${topic}] lesson not found: ${ref}`);
    }
  }
}

// also check every NEW/PLANNED lesson is referenced at least once (no orphans)
const referenced = new Set();
for (const rows of Object.values(COVERAGE)) {
  for (const [, refs] of rows) {
    for (const ref of refs.split(";").map(s => s.trim())) {
      const [rcid, title] = parseRef(ref);
      referenced.add(rcid + ":" + title);
    }
  }
}
const orphans = [];
for (const c of [...COURSES_1_5, ...COURSES_6_10]) {
  for (const m of c.modules) for (const ch of m.chapters) for (const l of ch.lessons) {
    if (l.status === "live") continue; // live lessons keep their scope by definition
    if (!referenced.has(c.id + ":" + l.title)) orphans.push(c.id + ":" + l.title);
  }
}

console.log(`brief topics mapped: ${mappedTopics}`);
console.log(`distinct lessons referenced: ${referenced.size}`);
if (orphans.length) console.log("unreferenced non-live lessons (acceptable if deliberate):\n  " + orphans.join("\n  "));
if (errors.length) {
  console.log("ERRORS:\n" + errors.join("\n"));
  process.exit(1);
}
console.log("COVERAGE MAP VERIFIED — every brief topic maps to a real lesson ✓");
