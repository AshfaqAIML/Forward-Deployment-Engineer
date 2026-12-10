// update_seed_lessons_a2c03.mjs — add the 2026-programme lessons A2-C03-L01 (fdb-9),
// A2-C03-L02 (fdb-10) and A2-C03-L03 (fdb-11) to the backend seed payload, in the
// seed's own schema (plain-text content without glossary buttons; quiz in the seed's
// richer format). Follows update_seed_lessons_a2c02.mjs exactly. Chapter A2-C03 is
// the third and final chapter of module A2-M01 in Course A2 — the course record is
// already in_progress, so only the chapter's lessonCodes entry is filled.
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
  "fdb-9": [
    { simplerExample: "Reread the three planning questions that choose the type: who is the reader (newcomer, operator under pressure, or late-arriving challenger), what is their moment of use (first morning, incident night, reopened argument), and what must be true when they finish (running, recovered, convinced) — the answers, never the author's preference, select README, runbook or decision record.",
      nextChallenge: "Next challenge: take the three documents you have written most recently — for this course, for work, for anything — and run the planning questions on each: who was the reader, what was their moment, what had to be true? Name the type each one actually was, and the type each one should have been; the gaps you find are next week's rewrites." },
    { simplerExample: "Reread how DR-01 ended the UAT-kickoff argument: an engineer proposed re-adding the preprocessing step — the exact question that reopens R-08 — Marco read the two paragraphs aloud, and the discussion lasted ninety seconds, because the decision, its date, its rejected alternative and its reason were already in the room's record rather than in anyone's memory.",
      nextChallenge: "Next challenge: capture one technical choice from your own week as a short decision record, while the reasons are still in the room — context in one paragraph, the decision with its date, the rejected alternative in one line, the consequences; then show it to someone who was not there and check they can retell the decision without asking you anything." },
    { simplerExample: "Reread the structural comparison that ends the demonstration: title, audience line, time to first action, steps, warnings, expected output, placeholders, escalation — the strong one-page runbook wins on every field, and none of the eight is about writing talent: they are structure, and structure is what a stressed reader can use.",
      nextChallenge: "Next challenge: find the worst document you own — the one you would be embarrassed to hand a colleague — and score it against the eight structural fields from the comparison table; the field with the lowest score is where your next thirty minutes of editing goes." },
  ],
  "fdb-10": [
    { simplerExample: "Reread the restructure's order of passes: skeleton first (the four headings, nothing else), then the step list (every action out of the prose, numbered, one per step), then warnings (each moved above its step), then placeholders and code blocks, then search — the order is the method, and prose is never allowed into the skeleton stage because structure must come first or it never comes.",
      nextChallenge: "Next challenge: take the longest email you have sent this month and run the five passes on it as if it were a runbook — what survives? Most working emails carry one decision and one action list wearing three hundred words of narration; find yours, and note what the skeleton would have kept." },
    { simplerExample: "Reread the warning placement rule as the airbag: the wall of text put its one caution — do not stop the database service — in a parenthetical two sentences after the restart instruction it should have guarded, and a caution that arrives after the damage is possible is a memoir, not a safeguard; warnings precede the actions they protect, in bold, every time.",
      nextChallenge: "Next challenge: open any recipe, assembly instruction or setup guide within reach and audit its warnings — count how many cautions arrive after the action they should have guarded, then rewrite one of them into the correct position; the habit of noticing bad warning placement is faster to build than any other in this chapter." },
    { simplerExample: "Reread the peer test that closes the demonstration: Wei Chen took the one-pager cold, walked it against the test environment, and finished without asking a single question — eighteen steps, four checks confirmed by expected output, twenty-six minutes — because the runbook's structure carried all the context the reader needed; the empty question log is the acceptance test.",
      nextChallenge: "Next challenge: run a peer test on a document you rely on — hand it to someone who has never seen it, sit silently, and log every question they have to ask; each question marks a line missing its own context, and the count is your document's honest grade before the rewrite." },
  ],
  "fdb-11": [
    { simplerExample: "Reread the two moves and their timing: capture raw and immediately — thirty seconds, date, people, ticket number, verbatim where words matter — because the moment you demand polish at capture time, capture stops happening; organise later and weekly, because the moment it depends on feeling like it, the pile becomes a project.",
      nextChallenge: "Next challenge: for one full day, capture every lesson your day teaches you — every fix, decision, contact and number — as a raw thirty-second note; at the day's end, count the notes you would otherwise have lost, and pick the one that would have hurt most to lose." },
    { simplerExample: "Reread the four team norms that keep a shared base from becoming a swamp: one single source of truth (everything else links), the naming convention (system and verb), the owner rule (a named document owner and last-verified date on every page), and update-or-mark-stale when facts change — four norms, each one line, and together they are the whole maintenance layer of every document this chapter built.",
      nextChallenge: "Next challenge: audit the knowledge you depend on most — your team's wiki, your course notes, your project files — against the four norms: how many pages carry an owner line and a last-verified date? Pick the five pages you would bet on being stale, and check one." },
    { simplerExample: "Reread the habit loop as it actually ran at Meridian: the cue was the recurring Friday 16:30 calendar entry, the routine was three fixed moves (empty the captures, update the owned, write one), and the reward was the pilot's runbook, README and DR-01 all produced in half-hour tranches — nobody at Meridian ever saw a documentation project, only a habit with a calendar line.",
      nextChallenge: "Next challenge: name your slot's first four Fridays right now — date, time, the three-move routine — and pick the peer who will ask you about it in a month; the loop survives on the cue firing without you and on the reward you feel when your own search comes back answered, so give both a real start date this week." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fdb-9", "fdb-10", "fdb-11"];
for (const id of IDS) {
  seed.lessons = seed.lessons.filter(x => x.code !== id);
  seed.quizzes = seed.quizzes.filter(x => x.code !== `quiz-${id}`);
}

// register the chapter in moduleChapters (the lessons-only skeleton ships with
// empty lessonCodes; the seed inserts lessons — and resolves quiz lesson_id —
// from this structure)
{
  const ch = seed.moduleChapters["fde_a2"][0].chapters[2];
  if (ch.title !== "Engineer Documentation: Runbooks, READMEs and Knowledge Habits") throw new Error("unexpected chapter order in fde_a2");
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
