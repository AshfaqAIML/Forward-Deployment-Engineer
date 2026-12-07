// Validation harness for lit1_module1_lessons.js
// Simulates the platform: defines lesson() and T(), loads the data file,
// then applies the site's own validation contract plus schema checks.
const fs = require('fs');
const file = '/home/z/my-project/download/lit1_module1_lessons.js';
const src = fs.readFileSync(file, 'utf8');

const LESSONS = [];
function lesson(l) { LESSONS.push(l); }
const T = (key, label) => `GLO(${key}:${label || key})`;
const SYLLABUS = {
  id: 'lit1', status: 'planned', hours: 57,
  modules: [
    { title: 'Getting to Know Computers', chapters: [
      { title: 'What Is a Computer?', count: 3 },
      { title: 'Why Do We Use Computers?', count: 3 },
      { title: 'How Does a Computer Work?', count: 3 },
      { title: 'Input, Processing, Output and Storage', count: 3 },
      { title: 'Different Types of Computers', count: 3 } ] },
  ],
};

try {
  eval(src);
} catch (e) {
  console.error('SYNTAX/EVAL ERROR:', e.message);
  process.exit(1);
}

const errs = [];
const warns = [];
const OK = (m) => console.log('  OK  ' + m);
const ERR = (m) => { errs.push(m); console.log('  ERR ' + m); };
const WARN = (m) => { warns.push(m); console.log('  WARN ' + m); };

console.log(`\nLoaded ${LESSONS.length} lessons (expect 15)\n`);

// --- site validator contract (subset that applies to a lesson add) ---
const ids = new Set();
for (const l of LESSONS) {
  if (!l.id || !l.course || !l.stage || !l.module || !l.chapter || !l.title || !l.minutes) ERR((l.id || '??') + ': missing core field');
  if (ids.has(l.id)) ERR('duplicate lesson id ' + l.id); ids.add(l.id);
  if (l.course !== 'lit1') ERR(l.id + ': course is ' + l.course);
  if (l.stage !== 's1') ERR(l.id + ': stage is ' + l.stage + ', expected s1');
}
// module/chapter must match syllabus exactly
for (const l of LESSONS) {
  if (l.module !== 'Getting to Know Computers') ERR(l.id + ': module mismatch: ' + l.module);
  const ch = SYLLABUS.modules[0].chapters.find((c) => c.title === l.chapter);
  if (!ch) ERR(l.id + ': chapter not in syllabus: ' + l.chapter);
}
// per-chapter counts = 3, in order li-1..li-15
const expectOrder = [
  'What Is a Computer?', 'What Is a Computer?', 'What Is a Computer?',
  'Why Do We Use Computers?', 'Why Do We Use Computers?', 'Why Do We Use Computers?',
  'How Does a Computer Work?', 'How Does a Computer Work?', 'How Does a Computer Work?',
  'Input, Processing, Output and Storage', 'Input, Processing, Output and Storage', 'Input, Processing, Output and Storage',
  'Different Types of Computers', 'Different Types of Computers', 'Different Types of Computers',
];
LESSONS.forEach((l, i) => {
  if (l.chapter !== expectOrder[i]) ERR(l.id + ': chapter order mismatch at position ' + (i + 1));
  if (l.id !== 'li-' + (i + 1)) WARN(l.id + ': id not sequential at position ' + (i + 1));
  if (l.minutes !== 30) WARN(l.id + ': minutes ' + l.minutes + ' (syllabus says 30)');
});

// --- schema checks modeled on existing lessons ---
const BLOCK_TYPES = new Set(['p', 'ul', 'table', 'callout', 'code', 'exercise', 'math', 'nl', 'plot', 'ieq', 'frac', 'pct', 'geom', 'steps']);
const existing = new Set(['st-1','st-2','st-3','fm-1','fm-2','fm-3','fm-4','fm-5','fm-6','al-1','al-2','al-3','al-4','lo-1','lo-2','lo-3','lo-4','gr-1','gr-2','gr-3','gr-4','ps-1','ps-2','ps-3','ps-4','pg-1','pg-2','pg-3','pg-4','pg-5','ai-1','ai-2','ai-3','ai-4']);
for (const l of LESSONS) {
  if (existing.has(l.id)) ERR(l.id + ': collides with existing site lesson id');
  if (!Array.isArray(l.objectives) || l.objectives.length < 2 || l.objectives.length > 4) WARN(l.id + ': objectives count ' + (l.objectives || []).length);
  if (!Array.isArray(l.blocks) || l.blocks.length < 3) WARN(l.id + ': blocks count ' + (l.blocks || []).length);
  for (const b of l.blocks || []) {
    if (!BLOCK_TYPES.has(b.t)) ERR(l.id + ': unknown block type ' + b.t);
    if (b.t === 'p' && typeof b.x !== 'string') ERR(l.id + ': p block without x');
    if (b.t === 'ul' && !Array.isArray(b.items)) ERR(l.id + ': ul without items');
    if (b.t === 'table' && (!Array.isArray(b.headers) || !Array.isArray(b.rows))) ERR(l.id + ': table missing headers/rows');
    if (b.t === 'callout' && typeof b.x !== 'string') ERR(l.id + ': callout without x');
    if (b.t === 'exercise' && typeof b.prompt !== 'string') ERR(l.id + ': exercise without prompt');
  }
  if (!Array.isArray(l.quiz) || l.quiz.length < 3) WARN(l.id + ': quiz has ' + (l.quiz || []).length + ' questions');
  for (const q of l.quiz || []) {
    if (!Array.isArray(q.options) || q.options.length < 3) ERR(l.id + ': quiz q with < 3 options');
    if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) ERR(l.id + ': quiz answer out of range');
    if (typeof q.why !== 'string' || q.why.length < 10) ERR(l.id + ': quiz missing why');
  }
}

// --- prose quality: no markdown symbols that would render literally ---
for (const l of LESSONS) {
  const all = JSON.stringify(l.blocks) + JSON.stringify(l.quiz);
  if (all.includes('**')) ERR(l.id + ': markdown bold ** in strings');
  if (/#/.test(all)) WARN(l.id + ': possible markdown heading # in strings');
  if (all.includes('TODO') || all.includes('XXX')) ERR(l.id + ': placeholder text');
  if (/\$\{/.test(JSON.stringify(l.blocks).replace(/\$\{T\(/g, ''))) WARN(l.id + ': unexpected template interpolation (only T() allowed)');
}

// --- duplicate lesson title check within course ---
const titles = LESSONS.map((l) => l.title);
const dup = titles.filter((t, i) => titles.indexOf(t) !== i);
if (dup.length) ERR('duplicate lesson titles: ' + dup.join(', '));

console.log('\n--- VERDICT ---');
if (errs.length) { console.log('FAILURES: ' + errs.length); process.exit(1); }
console.log('PASS: 15 lessons, all schema and contract checks clean (' + warns.length + ' warnings).');
console.log('\nLesson inventory:');
for (const l of LESSONS) console.log('  ' + l.id.padEnd(6) + '| ' + l.chapter.padEnd(38) + '| ' + l.title);
