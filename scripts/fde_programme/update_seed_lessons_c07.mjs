// update_seed_lessons_c07.mjs — add the 2026-programme lessons A1-C07-L01 (fda-19),
// A1-C07-L02 (fda-20), A1-C07-L03 (fda-21) and A1-C07-L04 (fda-22) to the backend
// seed payload, in the seed's own schema (plain-text content without glossary
// buttons; quiz in the seed's richer format). Follows update_seed_lessons_c06.mjs
// (the fda-16/17/18 script) exactly. Chapter A1-C07 is the first chapter of
// module A1-M03 (Programme Roadmap, Portfolio-First Learning and Personal Study
// System) and the first four-lesson chapter of the programme.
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
  "fda-19": [
    { simplerExample: "Reread the ladder of counts: 4 stages hold 18 schools, which hold 42 courses, which hold 109 modules, 288 chapters and 988 lessons — and 1,130 guided hours over 48 weeks. Every level has a stable code, so A1-C07-L01 is an address, not a label.",
      nextChallenge: "Next challenge: locate three codes on the map unaided — the flagship RAG build course (K2, week 29, School K, stage three), the programme's core language course (C1, weeks 6–8, School C, stage one) and the capstone (R1, weeks 44–47, School R, stage four) — then say what each one's placement proves about the no-skipped-prerequisites design." },
    { simplerExample: "Reread the hour arithmetic: 270 + 220 + 405 + 235 = 1,130 hours, and 1,130 ÷ 48 is about 23.5 hours a week — no stage strays far from that band (22.5, 24.4, 23.8, 23.5), which is the even-pace design working as intended.",
      nextChallenge: "Next challenge: state which single stage holds roughly 36 percent of the programme's hours (stage three, 405 of 1,130) and which school is the largest (School C, 105 hours), then explain why the three-week Python block in weeks 6–8 is the foundation everything else stands on." },
    { simplerExample: "Reread the demonstration walk's spacing: Python begins in stage one (C1–C3, weeks 6–10), SQL arrives in stage two (E1–E3, weeks 13–15), and RAG is staged three's flagship (K1–K2, weeks 28–29) — each mark sits on the prerequisites the earlier marks planted.",
      nextChallenge: "Next challenge: name the prerequisite chain under week-29 RAG in order — Python (week 6), SQL (week 13), APIs (G1, week 20), LLM engineering (J1–J2, weeks 26–27), embeddings and vector databases (K1, week 28) — then say in one sentence what would collapse first if the chain were skipped." },
  ],
  "fda-20": [
    { simplerExample: "Reread the four stage sentences: after S1 you can write and manage real programs, in the terminal, in Git; after S2 you can build a working system — schema, API, frontend, pipeline; after S3 you can build, evaluate and deploy a grounded AI application with tests, monitoring and a runbook; after S4 you have run discovery through demo day.",
      nextChallenge: "Next challenge: write your own one-sentence version of what changes at each stage transition — program, system, deployed system, customer engagement — then check each sentence names an artefact a stranger could inspect, not a topic you studied." },
    { simplerExample: "Reread the capstone definition: Course R1, weeks 44–47 — an end-to-end customer solution for a simulated customer, defended at a demo day against the published five-dimension rubric (discovery and scoping 15%, solution architecture 15%, implementation quality 35%, quality and security 15%, delivery and communication 20%).",
      nextChallenge: "Next challenge: from the rubric's weights, say which two dimensions together carry 55 percent (implementation quality plus delivery and communication) and what that tells you about what the programme believes makes an FDE employable — then note the pass rule: at least 60 percent overall with no dimension below 40." },
    { simplerExample: "Reread the job-ready list's shape: eleven capabilities, each phrased as an inspectable verb — translate, build, design, deploy, evaluate, monitor, communicate — and each backed by a portfolio artefact rather than a certificate claim.",
      nextChallenge: "Next challenge: pick any three clauses from the capability list and name the artefact that would evidence each (for example, 'engineer LLM applications' is evidenced by the week-37 deployed RAG assistant with its evaluation table and runbook), then check your own annotated map for where those artefacts get built." },
  ],
  "fda-21": [
    { simplerExample: "Reread the six levels as one ladder: lesson (hands-on activity and knowledge checks), chapter (2–4 exercises), module (laboratory and competencies checklist), course (2–4 assignments plus a final assessment), stage (the stage-gate portfolio review), programme (capstone, documentation package, demo day) — continuous, practical, cumulative.",
      nextChallenge: "Next challenge: place Course A1's own instruments on the ladder — 25 lesson checks, eight chapters' exercises, three module checkpoints, three assignments plus one written-with-plan final — then say which single instrument decides the course (the final assessment) and which one decides the stage (the portfolio review)." },
    { simplerExample: "Reread the formative-versus-summative split: the knowledge check is short, frequent and low-stakes — a wrong answer costs a minute of review; the final assessment closes the course as a project, presentation or written exam and feeds the portfolio the gates inspect.",
      nextChallenge: "Next challenge: name Course A1's final-assessment format from its syllabus (a written assessment combining short-answer questions with submission of the personal learning plan) and explain why that combination matches what this course teaches — knowledge claims plus a working artefact." },
    { simplerExample: "Reread the gate scenario: Daniel fails the data-engineering module's final assessment because the pipeline does not run end to end — the module is retaken, the checklist re-evidenced, the final re-submitted against the same bar, because the gate signs off only what the learner can present and defend.",
      nextChallenge: "Next challenge: state the programme-level pass rule in three parts (a complete capstone — at least 60 percent overall, no dimension below 40; the seventeen-project portfolio; the stage-gate record signed off across all four stages) and explain why honesty is structural rather than moral — the credential is inspectable evidence, so unownable work fails exactly where it is tested." },
  ],
  "fda-22": [
    { simplerExample: "Reread the evidence logic: a certificate signals attendance and a passed test; an artefact signals a specific thing that exists, runs and can be judged — and hiring runs the same buyer-persona logic as enterprise AI purchases, where every persona demanded evidence before commitment.",
      nextChallenge: "Next challenge: for each of the three artefact forms (project, write-up, demo), say which hiring question it answers — can you build it, can you reason about it, can you show it working — then name the publishing service the programme uses to put all three on the public internet (GitHub Pages, from the same account that hosts the code)." },
    { simplerExample: "Reread the exemplar's structure: an about page naming the switch in three sentences, four stage sections mirroring the programme's growth arc, nine artefacts each paired with reasoning, one honest failure note per stage, and no certificate wall anywhere on the front page.",
      nextChallenge: "Next challenge: run the evidence audit on the data-analyst exemplar — business questions, measured answers, sourced charts, but no deployed application and no demo — and say in one sentence why that missing third form is a rejection reason for an FDE role specifically." },
    { simplerExample: "Reread the habit list: publish from week one (a seeded portfolio with a study journal and a first published artefact), finish visibly (assignment in a folder is homework; assignment in a repository with a readme is evidence), write the write-up while the work is fresh, demo on a schedule, keep the journal running.",
      nextChallenge: "Next challenge: convert two of the five model teardown patterns into calendar commitments — when, in your actual week, each happens — then note how the orientation pack (map, letter, assessment map, teardown notes) feeds the Personal Learning Plan that Course A1's final assessment asks you to submit." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fda-19", "fda-20", "fda-21", "fda-22"];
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
