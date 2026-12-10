// update_seed_lessons_c06.mjs — add the 2026-programme lessons A1-C06-L01 (fda-16),
// A1-C06-L02 (fda-17) and A1-C06-L03 (fda-18) to the backend seed payload, in the
// seed's own schema (plain-text content without glossary buttons; quiz in the
// seed's richer format). Follows update_seed_lessons_c05.mjs (the fda-13/14/15
// script) exactly; run apply_to_seed.mjs afterwards to regenerate the registry
// parts and re-attach lessons to their chapters.
// Also carries one erratum from the C05 round: quiz-fda-15's third nextChallenge
// quoted the next chapter's title as 'Knowing Your Customer: Personas and
// Stakeholders' — the master curriculum's own title is 'Buyers, Users and
// Stakeholders in Enterprise AI Purchases', and the string is corrected here.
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
  "fda-16": [
    { simplerExample: "Reread the card definition: a buyer persona card carries six fields — role and context, three goals, three fears, the evidence required before signature, what yes sounds like in their own voice, and the kill switch — every field traceable to a job-ad pattern or a published interview pattern.",
      nextChallenge: "Next challenge: from the four buyer types of this lesson (CIO, innovation lead, line-of-business VP, procurement and legal reviewers), name in one line each the defining evidence they require before signature — governance documentation, proof on the bank's own data, baseline metrics with a projected movement, and attestations with a DPA and an exit clause." },
    { simplerExample: "Reread the champion paragraph: the champion is the internal advocate who sells your project in rooms you are not in and can greenlight a pilot, while only the decision maker — the budget owner — can say yes to a contract.",
      nextChallenge: "Next challenge: for the Meridian Bank pilot, say who plays the champion and who the decision maker (the innovation lead and the CIO, respectively), and name one piece of evidence you would hand each — a pilot story for the first, audit-ready paperwork for the second." },
    { simplerExample: "Reread the procurement psychology paragraph: the reviewing functions are rewarded for risk avoided, not value created — a reviewer who waves a vendor through and is later embarrassed pays with their credibility, while a slow review costs the vendor time, not the reviewer.",
      nextChallenge: "Next challenge: list the four evidence-pack items (security questionnaire answers, compliance attestations, model documentation, DPA draft with exit clause) and say at which engagement week each should reach its reviewer — the answer is while the pilot still runs, because their queues are measured in weeks." },
  ],
  "fda-17": [
    { simplerExample: "Reread the arithmetic: a tool that saves six minutes per case but adds 20 seconds of review costs the analyst 20 minutes taken from the busiest hour of the day — 20 seconds across 60 cases is 20 minutes — while the saving lives on a spreadsheet the analyst has never seen.",
      nextChallenge: "Next challenge: run the same arithmetic for the bank's document operations analyst at 45 packets a day — 20 seconds per packet is 15 minutes at the morning queue's worst hour; say whether the card's adoption drivers survive that arithmetic or not." },
    { simplerExample: "Reread the spectrum: enthusiastic adoption, instrumental adoption, compliance, the workaround, quiet rejection, active sabotage — and the adoption rate that distinguishes them counts completed cases handled with the system, never logins.",
      nextChallenge: "Next challenge: name the workaround signals an FDE watches for (the private spreadsheet, the second window, the old tool never uninstalled) and say which spectrum stage each one announces." },
    { simplerExample: "Reread the trust instruments: explanations surface the reasoning — the fields, the matched clause, the confidence — so a wrong answer is correctable in seconds, and overrides make disagreement cheap, so users adopt early and every override teaches the system where it struggles.",
      nextChallenge: "Next challenge: match each instrument to the adoption-module barrier it resolves — explanations answer the trust barrier's fluent-nonsense fear, overrides answer the workflow-fit fear, and the exception queue bounds the error risk — then check you can define human in the loop in one sentence." },
  ],
  "fda-18": [
    { simplerExample: "Reread the five walks: money (who pays and can stop the spend), work (who uses it and whose team's workload changes), rules (compliance, legal, security, data protection), project (customer PM, IT owners, you and your PM), adjacency (neighbouring systems, audit, works councils) — that is how eleven names, not five, appear on the Meridian map.",
      nextChallenge: "Next challenge: run the five walks on an engagement you know or have read about, then say which names the org chart alone would have missed — the middle manager and the floor are the ones every org-chart-only list forgets." },
    { simplerExample: "Reread the two honest readings of the grid: influence is not seniority — a DPO with one blocking gate outranks a senior title with none, and quadrant placements spike when gates open — and the grid under-weights the floor, because the analyst who plots low-influence is the person whose adoption decides the pilot.",
      nextChallenge: "Next challenge: take the eleven Meridian stakeholders and say whose quadrant placement changes when — the compliance officer at his review, the procurement manager at signature — and why the map is re-read monthly rather than framed once." },
    { simplerExample: "Reread the two RACI rules: exactly one Accountable per task — when two are accountable neither is — and Consulted is before while Informed is after; the difference is timing, not politeness, and the customer owns outcomes while the vendor does the work.",
      nextChallenge: "Next challenge: from the five Meridian tasks, name each Accountable in order — the operations VP for the sample and criteria, the operations manager for training, the VP again for the weekly review, the CIO for the contract close, and the CIO for go/no-go — and say in one sentence why the FDE is Responsible for almost everything and Accountable for nothing on the customer's side." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fda-16", "fda-17", "fda-18"];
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

// erratum from the C05 round: quiz-fda-15 quoted the next chapter's title
// incorrectly; corrected to the master curriculum's own title.
const fda15 = seed.quizzes.find(x => x.code === "quiz-fda-15");
if (fda15) {
  const q3 = fda15.questions[2];
  q3.nextChallenge = q3.nextChallenge.replace(
    "the next chapter (A1-C06, 'Knowing Your Customer: Personas and Stakeholders')",
    "the next chapter (A1-C06, 'Buyers, Users and Stakeholders in Enterprise AI Purchases')"
  );
  console.log("quiz-fda-15 next-chapter title erratum corrected");
}

fs.writeFileSync(SEED, JSON.stringify(seed, null, 2) + "\n");
console.log("seed lessons total:", seed.lessons.length, "| quizzes total:", seed.quizzes.length);
