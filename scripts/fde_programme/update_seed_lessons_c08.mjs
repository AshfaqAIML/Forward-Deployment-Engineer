// update_seed_lessons_c08.mjs — add the 2026-programme lessons A1-C08-L01 (fda-23),
// A1-C08-L02 (fda-24) and A1-C08-L03 (fda-25) to the backend seed payload, in
// the seed's own schema (plain-text content without glossary buttons; quiz in
// the seed's richer format). Follows update_seed_lessons_c07.mjs (the
// fda-19/20/21/22 script) exactly. Chapter A1-C08 is the second chapter of
// module A1-M03 (Programme Roadmap, Portfolio-First Learning and Personal
// Study System) and the final chapter of Course A1 — it closes the course.
import vm from "node:vm";
import fs from "node:fs";

const WEB = "/home/z/my-project/scripts/web";
const SEED = "/home/z/my-project/download/fde-academy-backend/seed/content.json";

const ctx = vm.createContext({ console, FDE: { term: (k, l) => ({ k, l }), DATA: null } });
for (const f of ["data1.js", "data2.js", "data3.js", "data4.js", "data5.js", "data6.js", "data7.js", "data8.js", "data9.js"]) {
  vm.runInContext(fs.readFileSync(`${WEB}/${f}`, "utf8"), ctx, { filename: f });
}
const D = vm.runInContext("FDE.DATA", ctx);

const stripTerms = s => String(s).replace(/<button class="glossterm"[^>]*>([^<]*)<\/button>/g, "$1");

const ENRICH = {
  "fda-23": [
    { simplerExample: "Reread the loop in one breath: plan the week on Monday, learn the lessons, build the artefact while the learning is fresh, reflect in the log (planned, actual, blocked, one change), publish something public — and notice the reflection entry is Monday's planning input, which is what makes it a loop.",
      nextChallenge: "Next challenge: map the FDE's delivery week from lessons A1-C02-L01 to A1-C02-L03 onto the loop — the Monday stand-up and check-ins are the Plan step, the midweek integration and investigation work is Learn-and-Build, and the Friday status report is Reflect-and-Publish aimed at a customer — then say in one sentence what that mapping proves about the study system." },
    { simplerExample: "Reread the arithmetic: 1,130 guided hours across 48 weeks is about 23.5 — call it 24 — and the honest template counts only hours that genuinely exist, with blocks that move but are never silently deleted.",
      nextChallenge: "Next challenge: a learner reaches 21.5 honest hours against the 24 design pace — compute what that does to stage one (270 hours ÷ 21.5 ≈ 12.6 weeks, so about 13), then say which document states that conclusion in week one so the plan never discovers it in week nine." },
    { simplerExample: "Reread the failed-week protocol: diagnose before repairing — name what broke, find the root cause (imported work stress, not 'laziness'), make exactly one change, then cut scope, not the week.",
      nextChallenge: "Next challenge: write the actual log entry for a week whose Saturday build died to a family emergency — planned, actual, blocked, one change — and check your entry names a root cause rather than a symptom and ends with the artefact landing at reduced scope by Sunday." },
  ],
  "fda-24": [
    { simplerExample: "Reread the three demands on a notes tool — instant search, plain text in Markdown, clean export — and the structure that uses the programme's own codes as addresses, so A1-C08-L02 is a place, not a label.",
      nextChallenge: "Next challenge: name the two habits that keep a knowledge base alive (the weekly inbox-zero processing and the spaced reread schedule), then say which one carries the chapter term spaced repetition — and what a knowledge base without them becomes (a write-only graveyard)." },
    { simplerExample: "Reread the two kanban disciplines: every card carries a definition of done — a finished state a stranger could check ('template saved, filled for next week, committed') — and at most two cards sit in Doing at once.",
      nextChallenge: "Next challenge: take one real card from your own board (or write one for this week's build) and rewrite its definition of done so it names the finished state rather than the activity — then explain to yourself why 'work on the poster' can linger for weeks while feeling productive." },
    { simplerExample: "Reread the reference rule: every captured source records the URL, the access date, and one line on what the source supports — captured at read time, because browser history is not a reference manager.",
      nextChallenge: "Next challenge: take one named company or claim from your industry map poster and write its reference entry in the three-part form — then say which buyer-persona demand from lesson A1-C06-L01 this habit satisfies (the CIO's audit-ready documentation)." },
  ],
  "fda-25": [
    { simplerExample: "Reread the two goal forms side by side: 'learn Python' is a topic, while 'by week 12, a GitHub Pages portfolio with a study journal and three published foundation artefacts, each with a write-up' is a SMART goal — specific, measurable, achievable, relevant, time-bound, and checkable by a stranger.",
      nextChallenge: "Next challenge: take your own stage-one goal and rewrite it until it names its evidence and date — then apply the test from the lesson: if the goal cannot fail, it cannot guide." },
    { simplerExample: "Reread the checkpoint agenda in order: hours actual versus planned (rereading the month's reflection-log entries), artefacts published versus targets, a system audit of the loop and boards, one written decision, and the plan updated with its version noted.",
      nextChallenge: "Next challenge: place your first three checkpoint dates on a real calendar (the first Sunday of each month, say), then name what the weekly reflection logs supply to agenda item one — and what the stage-gate portfolio reviews are at stage scale (the same discipline, one level up)." },
    { simplerExample: "Reread the critique protocol: three questions in order — where could this plan fail, what is missing, what would you steal — and the two commitment devices: the critique held on a date, and the published copy that makes quiet abandonment visible.",
      nextChallenge: "Next challenge: state the change protocol's revision rule (a named trigger fires, scope and dates are revised, the goal only ever changes by full rewrite, every change logged with a date) — then check Imani's week-six entry against it: hours restated, target date moved two weeks, goal unchanged." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fda-23", "fda-24", "fda-25"];
for (const id of IDS) {
  seed.lessons = seed.lessons.filter(x => x.code !== id);
  seed.quizzes = seed.quizzes.filter(x => x.code !== `quiz-${id}`);
}

for (const id of IDS) {
  const l = D.lessons.find(x => x.id === id);
  if (!l) throw new Error(`SPA lesson ${id} not found`);
  const inChapter = seed.lessons.filter(
    x => x.courseCode === l.course && x.moduleTitle === l.module && x.chapterTitle === l.chapter
  ).length;
  const content = l.blocks.map(b => (b.t === "p" ? { t: "p", x: stripTerms(b.x) } : b));
  const quiz = l.quiz.map((q, i) => ({
    position: i + 1,
    prompt: q.q,
    options: q.options,
    answerIdx: q.answer,
    explanation: q.why,
    simplerExample: ENRICH[id][i].simplerExample,
    nextChallenge: ENRICH[id][i].nextChallenge,
  }));
  seed.lessons.push({
    code: l.id, courseCode: l.course, stageNumber: 19,
    moduleTitle: l.module, chapterTitle: l.chapter, title: l.title,
    minutes: l.minutes, objectives: l.objectives, content, quiz,
    position: inChapter + 1,
  });
  if (!seed.quizzes.some(x => x.code === `quiz-${id}`)) {
    seed.quizzes.push({
      code: `quiz-${id}`, kind: "lesson_check", lessonCode: id,
      title: `Knowledge check — ${l.title}`, passPct: 70, questions: quiz,
    });
  }
  console.log(`seed lesson added: ${id} (${l.minutes} min, position ${inChapter + 1} in chapter)`);
}

fs.writeFileSync(SEED, JSON.stringify(seed, null, 2) + "\n");
console.log("seed lessons total:", seed.lessons.length, "| quizzes total:", seed.quizzes.length);
