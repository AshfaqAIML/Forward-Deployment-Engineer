// update_seed_lessons_c02.mjs — add the 2026-programme lessons A1-C02-L01 (fda-4),
// A1-C02-L02 (fda-5) and A1-C02-L03 (fda-6) to the backend seed payload, in the
// seed's own schema (plain-text content without glossary buttons; quiz in the
// seed's richer format). Follows update_seed_lessons.mjs (the fda-2/3 script)
// exactly; run apply_to_seed.mjs afterwards to regenerate the registry parts
// and re-attach lessons to their chapters.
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
  "fda-4": [
    { simplerExample: "Reread the 90-second table: outcome, intent, blocker-with-ask — one sentence each. The outcome is what changed, the intent is what you will make true today, and the blocker carries the ask.",
      nextChallenge: "Next challenge: from the recorded stand-up, find the sentence where the FDE attaches the ask to the blocker — and name its three parts (person, bound, fallback)." },
    { simplerExample: "Reread the annotated stand-up: the ask named Marcus, bounded the help at one hour, and proposed the snapshot fallback — a blocker with an ask, never a complaint.",
      nextChallenge: "Next challenge: walk the four-rung escalation ladder from memory, then check yourself against the ladder table." },
    { simplerExample: "Reread the three-line plan table: customer-facing, technical, coordination and reporting — written after the check-in and revisited at day's end.",
      nextChallenge: "Next challenge: continue the day — 'Midday Deep Work' (A1-C02-L02): the working session the morning plan reserved." },
  ],
  "fda-5": [
    { simplerExample: "Reread the deep-work paragraph: the working session is a named, defended calendar block, defended as firmly as a customer meeting — the midday is the only part of the day the FDE fully controls.",
      nextChallenge: "Next challenge: from the anatomy table, name the six elements of the day's integration task, in order." },
    { simplerExample: "Reread the ticket's last row: the template rename broke the name mapping and the position fallback silently read the new 'Channel' column — a mislabelled column, found by reproduce-scope-compare-trace-isolate.",
      nextChallenge: "Next challenge: say the five steps of the investigation method from memory, then check against the method paragraph." },
    { simplerExample: "Reread the debugging-in-public paragraph: narrate hypotheses, name what you are ruling out, timebox each hypothesis, and never bluff.",
      nextChallenge: "Next challenge: close the day — 'Afternoon Demos, Handovers and the End-of-Day Status Report' (A1-C02-L03)." },
  ],
  "fda-6": [
    { simplerExample: "Reread the annotated status email: progress (specific and dated), plan (owned and dated), risks (if/then with mitigation), asks (named person, one action).",
      nextChallenge: "Next challenge: from the demo script table, name the four beats of the 15-minute demo and what each is for." },
    { simplerExample: "Reread the demo script's middle beat: the one real thing is the import fix re-run on the operations team's real files — with what is real and what is mocked said out loud.",
      nextChallenge: "Next challenge: list the five things a handover note carries, then check yourself against the handover table." },
    { simplerExample: "Reread the risk-flag table's first row: if the archive access is not granted by Wednesday close of business, Thursday's pilot review slips a week — the mitigation (the snapshot workaround) and the ask (Dana's chase) travel with it.",
      nextChallenge: "Next challenge: Chapter A1-C03 — 'Deliverable Types' (A1-C03-L01): name the artefacts today's activities fed." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fda-4", "fda-5", "fda-6"];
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
