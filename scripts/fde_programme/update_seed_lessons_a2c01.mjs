// update_seed_lessons_a2c01.mjs — add the 2026-programme lessons A2-C01-L01 (fdb-1),
// A2-C01-L02 (fdb-2), A2-C01-L03 (fdb-3) and A2-C01-L04 (fdb-4) to the backend
// seed payload, in the seed's own schema (plain-text content without glossary
// buttons; quiz in the seed's richer format). Follows update_seed_lessons_c08.mjs
// (the fda-23/24/25 script) exactly. Chapter A2-C01 is the first chapter of
// Course A2 (module A2-M01, Engineering Communication and Documentation
// Fundamentals) — the first course chapter authored after Course A1 completed.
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
  "fdb-1": [
    { simplerExample: "Reread the forty-word email and its subject line: 'Sandbox API access for Meridian pilot — need by Thursday 5pm' already states topic, engagement, action and deadline, so Marco could triage the whole message from a locked phone screen — and the reply arrived in nine minutes because the one ask carried its own owner and date.",
      nextChallenge: "Next challenge: take the last email you sent that went unanswered for more than two days and find its failure mode — buried ask, rambling middle, or three asks stacked — then rewrite it with the four-part anatomy and note which single ask you would have sent instead of the three." },
    { simplerExample: "Reread the failure-mode tell for burying: locate your ask; if it is not in the subject line and the first two sentences, it is buried — the reader who stops at paragraph three never met it, and the sender reads silence as rejection when it is only burial.",
      nextChallenge: "Next challenge: run the same tell on the 139-word kickoff draft — count the decisions it asks Priya for (approve, chase, confirm) and say which single decision actually blocked the pilot's start, then check the model rewrite parks the other two on their own tracks in one context sentence." },
    { simplerExample: "Reread the working follow-up: 'We lose a day on the build if access lands after Monday — is Thursday still realistic?' states the consequence and re-states the ask instead of asking why you were ignored; three working days is the default, and it stays in the same thread.",
      nextChallenge: "Next challenge: write the follow-up for Imani's sandbox-access email if Marco had NOT replied by the Friday deadline — one line, in the same thread, naming the consequence of another missed day (the Monday build start) — then check it carries no reproach and still only one ask." },
  ],
  "fdb-2": [
    { simplerExample: "Reread the loop that makes the update honest: this week's Plan becomes next week's Progress, so you are always reporting against commitments you wrote yourself, in public, seven days earlier — which is why 'validation started Thursday, three working days after the planned Monday' is a Progress line and not an apology.",
      nextChallenge: "Next challenge: take the W05 Plan section ('validation starts Monday 10:00; first throughput checkpoint Wednesday; first-60 numbers next week') and write the three Progress lines the W06 update owes against it — one per promised item, each with a number or a date." },
    { simplerExample: "Reread the risk-register anatomy in one breath: name, likelihood, impact in days not adjectives, what is already being done, what is needed from whom — R-07 carried all five parts in three sentences, which is why the slip felt managed rather than discovered.",
      nextChallenge: "Next challenge: draft the R-08 entry the way the register wants it — the appraisal-scan risk after Wednesday's numbers confirm it: likelihood, impact on the week-12 readout arithmetic, one action already moving, and the ask with its owner and date." },
    { simplerExample: "Reread the three depths of one fact set: the working team gets the full four sections, the executive layer gets the same update plus a one-line summary readable on a phone, and the frontline gets plan-and-actions in the channel where they already live — one set of facts, three renderings.",
      nextChallenge: "Next challenge: take the W06 summary line ('validation running after sandbox cap raised; no impact to week-9 acceptance or the week-12 readout') and render it twice more — as a channel post for Nadia's reviewers telling them what Wednesday looks like, and as a steering-group paragraph in a CFO's vocabulary." },
  ],
  "fdb-3": [
    { simplerExample: "Reread the CFO rendering of the rate limit: 'a system setting that would have slowed the full data run' — a mechanism translated into business vocabulary without losing the commitment, because register changes the rendering, never the truth.",
      nextChallenge: "Next challenge: render the R-08 scope decision the same way — 'extend the pilot three weeks to add a preprocessing step, or hold the twelve weeks and set the appraisal-field accuracy target at 88 percent' — once for Marco's engineers (mechanism and numbers) and once for the steering group (commitments, dates, costs)." },
    { simplerExample: "Reread the four audit dispositions in order of preference: cut it (the sentence works without the term), replace it with the everyday word ('the corpus' becomes 'the 500 real loan packs'), define it at first use (KYC — the identity-verification forms), or keep it (the audience shares it).",
      nextChallenge: "Next challenge: run the eleven-item audit from the W06 engineering post on a DIFFERENT audience — Diane the CFO — and note which dispositions change: 'docs/hr' now replaces, 'UAT' now defines, and one item you kept for the engineers gets cut entirely." },
    { simplerExample: "Reread the international-room rules as one test: the fastest reader in the room should not be the only one moving at full speed — no idioms, one term per thing (the cap is never a limit on Wednesday), 'Thursday 12 March' never '03/12', and named actors instead of passive voice.",
      nextChallenge: "Next challenge: find the two idioms in 'the numbers landed well, so we're in the ballpark for the W7 checkpoint' and replace each with its plain double — then say which rule the date form '03/12' breaks, and for which half of the world's offices." },
  ],
  "fdb-4": [
    { simplerExample: "Reread the two-question cut test on every sentence: does the reader lose a fact if I cut this? does the reader lose an action? Both no, and it goes — the 150-word W06 draft reached ninety words at a forty-percent cut without losing one number, date, ask or risk.",
      nextChallenge: "Next challenge: take the 139-word kickoff draft from lesson A2-C01-L01 and run the two-question test on it sentence by sentence — count the sentences that carry a fact or an action (there are three) and confirm the rest is greeting ritual, restatement and hedge." },
    { simplerExample: "Reread the proofread that caught three real errors: reading aloud caught 'the the' (the ear trips over what the eye repaired), and the numbers-and-names check caught 'Monday' for Thursday and 'week 21' for week 12 — both correctly-spelled wrong words the spellchecker blesses.",
      nextChallenge: "Next challenge: explain to yourself why the editing pass refuses to proofread first — cutting changes what there is to format, and formatting changes what there is to proofread; then name which of the eight checklist items the W06 'week 21' error belongs to, and what source it is checked against." },
    { simplerExample: "Reread the five-second glance: reader sees only the subject line, the bold spans and the bullet points — if that skeleton alone tells the story, the formatting has done its job; bold that marks everything marks nothing.",
      nextChallenge: "Next challenge: strip the ninety-word W06 result down to its skeleton (subject + bold spans + bullet leads) and check a stranger could still answer: did the pilot slip, was it projected, is the readout safe? Then do the same for your own W06 draft and see which fact goes missing." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fdb-1", "fdb-2", "fdb-3", "fdb-4"];
for (const id of IDS) {
  seed.lessons = seed.lessons.filter(x => x.code !== id);
  seed.quizzes = seed.quizzes.filter(x => x.code !== `quiz-${id}`);
}

// register the chapter in moduleChapters (the lessons-only skeleton ships with
// empty lessonCodes; the seed inserts lessons — and resolves quiz lesson_id —
// from this structure)
{
  const ch = seed.moduleChapters["fde_a2"][0].chapters[0];
  if (ch.title !== "Writing Emails and Status Updates That Customers Read") throw new Error("unexpected chapter order in fde_a2");
  ch.lessonCodes = IDS;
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
