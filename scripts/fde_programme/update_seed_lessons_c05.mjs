// update_seed_lessons_c05.mjs — add the 2026-programme lessons A1-C05-L01 (fda-13),
// A1-C05-L02 (fda-14) and A1-C05-L03 (fda-15) to the backend seed payload, in the
// seed's own schema (plain-text content without glossary buttons; quiz in the
// seed's richer format). Follows update_seed_lessons_c04.mjs (the fda-10/11/12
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
  "fda-13": [
    { simplerExample: "Reread the pilot definition: a pilot is a small, bounded trial of a candidate use case on real or realistic data, run to learn before committing, with success criteria defined before the trial starts — while a proof of concept is the barest demonstration that the technology can work at all.",
      nextChallenge: "Next challenge: from the four-stage table, name each stage's exit test — awareness exits with a chosen use case and shortlist, pilot with criteria met and evidence written, proof of value with a signed contract, and production never fully exits because it matures." },
    { simplerExample: "Reread the insurer's Q2 row: extraction accuracy at or above 85% on a frozen sample of 500 historical claims, and processing time per claim cut by at least 30% versus the human baseline, agreed and signed before the first run — the sample, the threshold and the measurement method, all in writing.",
      nextChallenge: "Next challenge: draft success criteria of your own for a six-week pilot on supplier-invoice matching — name the frozen sample, the measurable threshold and the human baseline you would measure against, in one sentence." },
    { simplerExample: "Reread the proof-of-value paragraph: when the customer asks for security documentation, a data processing agreement, reference customers and finance-shaped pricing, the question has changed from 'does it work?' to 'can we defend this purchase?' — and the FDE's job changes with it.",
      nextChallenge: "Next challenge: match each of the four stages to the one question it is trying to answer, then check your diagnosis habit — the metrics an enterprise already tracks tell you where it sits." },
  ],
  "fda-14": [
    { simplerExample: "Reread the pharmaceutical demonstration: four months of stall because the validation evidence did not exist, then six weeks to unblock once the scoping call produced the quality team's checklist and the evidence pack was assembled against it — the barrier was organisational, not technical.",
      nextChallenge: "Next challenge: from the mitigation-play catalogue, name the deliverable each play ends in — the data-readiness audit, the error analysis, the enablement sprint's runbook, the evidence pack and the co-authored validation protocol." },
    { simplerExample: "Reread the play-versus-promise rule: a play is a named, bounded engagement activity aimed at one specific barrier, scoped to two to four weeks, repeatable, and ending in an artefact the customer owns — an audit, an analysis, a runbook, a pack, a protocol.",
      nextChallenge: "Next challenge: close the chapter's barrier map — list the four recurring barriers (data readiness, trust and governance, skills, compliance) and say which play you would run first for each, and what deliverable proves the play ran." },
    { simplerExample: "Reread the retailer example: plausible-but-unverifiable results from supplier catalogues that disagree on core product attributes are the signature of quality debt — the data problems predate AI, so the first play is the data-readiness audit, then a scoped clean-up of the fields the matcher touches, fixed with a data contract.",
      nextChallenge: "Next challenge: say what the data contract in that play fixes and for whom — the bounded fields, the owner, and the check that keeps the clean-up from eroding the week after you leave." },
  ],
  "fda-15": [
    { simplerExample: "Reread the four pattern tests: frequency (how often the work happens), ground truth (the correct answer is on the page), unit economics (minutes saved × volume × fully loaded cost) and proprietary data (the corpus is the customer's own) — apply them in order and the ranking writes itself.",
      nextChallenge: "Next challenge: run the four tests on one use case from your own workplace or a company you know — say which test it fails first, and what that failure means for its production chances." },
    { simplerExample: "Reread the proprietary-data paragraph: if the value lives in the model, every competitor can rent the same commodity and the advantage rents to zero; if it lives in the customer's own corpus — documents, tickets, code, transactions — the capability is grounded on something nobody else has.",
      nextChallenge: "Next challenge: take the ranking demonstration's four use cases (A document extraction, B demo generation, C support triage, D board summarisation) and say for each where the value lives — in the model, in the workflow, or in the corpus." },
    { simplerExample: "Reread the showcase paragraph: a demo runs on curated data and a single scenario, with no integration, no change management, no ground truth and no unit economics — applause is not a metric, so there is nothing for the ROI case to measure.",
      nextChallenge: "Next challenge: close the chapter — the next chapter (A1-C06, 'Knowing Your Customer: Personas and Stakeholders') begins with the buyer personas who sign for exactly the use cases you have just learned to rank; carry your top two use-case cards with you." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fda-13", "fda-14", "fda-15"];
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
