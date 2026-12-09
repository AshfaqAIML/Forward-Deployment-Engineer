// update_seed_lessons_c03.mjs — add the 2026-programme lessons A1-C03-L01 (fda-7),
// A1-C03-L02 (fda-8) and A1-C03-L03 (fda-9) to the backend seed payload, in the
// seed's own schema (plain-text content without glossary buttons; quiz in the
// seed's richer format). Follows update_seed_lessons_c02.mjs (the fda-4/5/6
// script) exactly; run apply_to_seed.mjs afterwards to regenerate the registry
// parts and re-attach lessons to their chapters.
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
  "fda-7": [
    { simplerExample: "Reread the deliverable definition: an artefact the customer can use without the FDE present — the demo is evidence, the deliverable is what keeps working after you leave.",
      nextChallenge: "Next challenge: from the taxonomy table, name the five deliverable families and the typical consumer of each." },
    { simplerExample: "Reread the redacted runbook's owner line: the audience is the night-shift operations team and the maintenance owner is the customer's ops lead, named inside the artefact — consumer and moment of use come first.",
      nextChallenge: "Next challenge: take the five request sentences from the choosing table and say which family each one needs, without looking." },
    { simplerExample: "Reread the fifteen-artefact sort: the hardest calls (the Monday query pack, the escalation poster, the CIO comparison) were decided by naming the consumer and the moment of use, not the file format.",
      nextChallenge: "Next challenge: sort the five extra chapter-exercise items — the saved-filter dashboard, the one-off migration script, the decision-record minutes, the quarterly health-check list, the closing demo recording — and justify the runbook and non-deliverable calls." },
  ],
  "fda-8": [
    { simplerExample: "Reread the two-engine table: the same template-rename need ran as a six-month product feature (design, beta, staged rollout) and a two-week site solution (fix staged day one, Priya's review, Friday's re-run, handover).",
      nextChallenge: "Next challenge: from the ownership paragraph, say who owns product code and who owns site code after the FDE flies home — and what the one-page write-up is for." },
    { simplerExample: "Reread the pull-in table's first row: the snapshot connector was product territory, so the case day booked a bounded hour with Marcus and kept the snapshot fallback — instead of building an unmaintained fork inside the bank.",
      nextChallenge: "Next challenge: recite the two quality bars in one sentence each — what product code must survive, and what site code must survive — then check them against the table row that says 'different, not lower'." },
    { simplerExample: "Reread the career-movement paragraph: each crossing carries its own gap — the SWE joining the pod learns to ship in a week with the customer watching; the FDE joining product learns the design-doc month and the review discipline.",
      nextChallenge: "Next challenge: close the chapter — 'FDE versus Data Scientist, ML Engineer and Implementation Consultant' (A1-C03-L03): complete the matrix and map the programme outcomes." },
  ],
  "fda-9": [
    { simplerExample: "Reread the three-responses table: 'make the model work on our data' is a data-quality question to the data scientist, an adoption plan to the consultant, and a site problem to the FDE — who reproduces it on real records the same day.",
      nextChallenge: "Next challenge: from the hybrid paragraph, say what the FDE trades for breadth — and name the three neighbours whose single columns are deeper than yours." },
    { simplerExample: "Reread the expectations table: FDEs build integrations, configurations, findings, runbooks and enablement; product-core changes go to the product team as write-ups, and the will/will-not list is stated at kickoff in writing.",
      nextChallenge: "Next challenge: from the eight-outcome mapping, say which outcome each case-study artefact evidenced — the scope table, the site fix, the re-run, the runbook, the findings deck." },
    { simplerExample: "Reread the excluded-outcomes paragraph: LLM application engineering, agentic workflows and cloud deployment are the specialist-platform outcomes — senior level or platform-heavy deployments; entry level configures and integrates around them, and Schools F and D teach them later.",
      nextChallenge: "Next challenge: Module A1-M02 opens — 'The Foundation Layer: Model Providers and GPU Infrastructure' (A1-C04-L01): meet the layer the product side of everything you configure comes from." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fda-7", "fda-8", "fda-9"];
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
