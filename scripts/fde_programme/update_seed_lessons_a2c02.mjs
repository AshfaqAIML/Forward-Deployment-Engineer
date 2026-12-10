// update_seed_lessons_a2c02.mjs — add the 2026-programme lessons A2-C02-L01 (fdb-5),
// A2-C02-L02 (fdb-6), A2-C02-L03 (fdb-7) and A2-C02-L04 (fdb-8) to the backend
// seed payload, in the seed's own schema (plain-text content without glossary
// buttons; quiz in the seed's richer format). Follows update_seed_lessons_a2c01.mjs
// exactly. Chapter A2-C02 is the second chapter of Course A2 (module A2-M01) —
// the course record is already in_progress, so only the chapter's lessonCodes
// entry is filled.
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
  "fdb-5": [
    { simplerExample: "Reread the finish-line test that separates outcomes from topics: what is true when we leave the room that is not true now? 'Discuss validation numbers' is a territory; 'decide whether the appraisal-field target moves to 88 percent' is a destination — and only destinations let a meeting end at twenty-two minutes.",
      nextChallenge: "Next challenge: take any meeting invitation currently sitting in your own calendar and run the test on its agenda (or its absence): can you state the purpose in one sentence, and the two or three decisions it exists to produce? If not, you have found either a topic-list meeting or one of the pointless ones — draft what its agenda should say, or the channel that should replace it." },
    { simplerExample: "Reread why the pre-read halves meeting length: most meetings spend their first half transferring information, so a thirty-minute meeting is a ten-minute decision wearing twenty minutes of narration — the R-08 option paper moved the narration before the meeting, and the twelve-minute decision block closed in seven because the arithmetic was already shared ground.",
      nextChallenge: "Next challenge: the checkpoint's option paper carried a decision frame at the top, the accuracy numbers by document type, the two options and the recommendation — write the one-page pre-read for Diane Kessler's readout-preview call in week 10, remembering from the persona work what a CFO reads for: commitments, dates and costs." },
    { simplerExample: "Reread the three questions that decide whether a meeting should exist: what decision does it produce, who owns that decision, does it need live presence — five people for thirty minutes weekly is 130 person-hours a year, and Marco's daily triage call and the vendor's platform-health call both failed them and were reshaped into threads.",
      nextChallenge: "Next challenge: a stakeholder proposes a fortnightly 45-minute 'alignment call' with no agenda attached, and you cannot name the decision it would produce. Draft the polite decline in two sentences: the meeting declined, the replacement offered in the same breath, and the live huddle kept for the day a decision actually needs one." },
  ],
  "fdb-6": [
    { simplerExample: "Reread the captured D1 wording and its correction: the projected line first read 'target moves to 88 percent', and Nadia corrected it in the room to '88 percent for the appraisal fields — the pack-level target stays at 92' — six words of correction caught live, which would otherwise have surfaced a week later as a dispute between two teams reading the same minutes differently.",
      nextChallenge: "Next challenge: at your next meeting (or the replay of the checkpoint transcript), capture with the template pre-loaded, then count your '??' marks and close every one within the hour — and notice which gap type survives the longest: the unowned action, the missing date, or the reason behind a decision." },
    { simplerExample: "Reread the itemised readback of Marco's fast-talk bundle: 'engineering is comfortable with B, I'll file the quote request as CR-122, and someone should tell the vendor the pilot isn't taking the step' became, through the readback, one comfort statement, one owned action with a date, and one rider folded onto that action — three rows where one uncapturable blend was heading.",
      nextChallenge: "Next challenge: the owner question turns unowned halves into tracked items — practise on the phrase 'we should really get Diane's office involved at some point': convert it at capture time into either a named action or an open question with a name on it, and say which the room's answer forces." },
    { simplerExample: "Reread the dependency that the capture marked: Marco's reviewer-accounts action depended on Nadia's Thursday-noon names, so the capture wrote the dependency into the row's wording — an action with a hidden dependency is a future surprise, and the surprise arrived on schedule the following week when the batch automation failed.",
      nextChallenge: "Next challenge: audit your own action list (study plan, work, or this course's assignments) for hidden dependencies — find one action whose deadline assumes another person's earlier delivery, and restate its row with the dependency visible and a date that can actually be met." },
  ],
  "fdb-7": [
    { simplerExample: "Reread the chase that got an answer in six hours: the consequence stated in the owner's arithmetic (the readout's production recommendation is unpriced without the quote), the re-ask with a realistic date, and the offer of help ('I can take the confirmation thread with Anjali's team directly') — no 'just checking in', no 'as per my last message', and the reply was a decision, not an apology.",
      nextChallenge: "Next challenge: take the overdue action currently nearest in your own life and draft its chase with the three parts in order — consequence, re-ask, offer — then check it against the test of a good chase: the reply it invites is an answer, not an apology." },
    { simplerExample: "Reread the model escalation's four parts: the situation (CR-122's confirmation at day four, owner, original deadline, chases sent), the consequence (the readout's recommendation unpriced, the dry run competing for the same team), what was tried, and three options with a recommendation — and the closing line 'Marco has seen this entry' is what makes the whole thing a tool the owner shares rather than a betrayal.",
      nextChallenge: "Next challenge: rewrite the blame-language escalation 'Priya, Marco has not replied about CR-122 for the fourth day running' into the four-part anatomy — then check that the load is described, the person stays intact, and the owner saw it first." },
    { simplerExample: "Reread the loop that closes in public: the chase lands, the quote arrives Friday 10:00, the board card moves to done, and the W08 update's Progress line credits the mover by name — 'CR-122 confirmed Thursday (thank you, Marco)' — because an update that credits the movers trains its readers that answering works.",
      nextChallenge: "Next challenge: run the ten-minute Friday sweep on your own task board: every card touched, every slipped date re-stated with its reason, every dead card closed with one line — then write the two Progress lines your next weekly update owes to the cards that moved." },
  ],
  "fdb-8": [
    { simplerExample: "Reread the routing test that assigns the channel: who needs it (one person, the team, or the record), must it persist, does it need real-time — a decision the sponsor must grant is email with one ask; work that needs a queue is a ticket; a question the team shares goes in the thread, never a DM, because the DM lets the answer die where only one person can find it.",
      nextChallenge: "Next challenge: take yesterday's own messages across all channels and re-route each with the test — find the decision you left in a chat scroll, the team answer you sent as a DM, and the evolving plan that lives in three separate threads; then name where each should have landed." },
    { simplerExample: "Reread the state line that carries the whole sync: 'Validation 486 of 500 packs, cumulative field accuracy 91.3 percent against the 92 percent target — the drag is known and decisioned. CR-122 quoted: $4,800 one-off, five working days. One extraction pattern under vendor review. UAT on plan' — one sentence, always current, readable by a sponsor in five seconds.",
      nextChallenge: "Next challenge: run the overlap arithmetic for your own team's zones — name the one window all working days share, whose evening it eats, and the rotation that would share the cost; then write the response-time promise your channels can actually keep, and check it against the replies you actually give." },
    { simplerExample: "Reread what made the written sync a conversation rather than three monologues: Nadia's request (older-appraisal packs first while attention is fresh) was answered in Marco's post, and scheduled in the state line — each post written having read the ones before it, which is only possible because the zones sequence the posting order for free.",
      nextChallenge: "Next challenge: draft the Friday edition of the platform-health sync's state line from these facts — 500 of 500 packs processed, PLAT-2311 fixed and re-run confirmed for the ten older packs, UAT live review complete Wednesday, findings consolidation Friday — and keep it to one sentence that survives a sponsor's five seconds." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fdb-5", "fdb-6", "fdb-7", "fdb-8"];
for (const id of IDS) {
  seed.lessons = seed.lessons.filter(x => x.code !== id);
  seed.quizzes = seed.quizzes.filter(x => x.code !== `quiz-${id}`);
}

// register the chapter in moduleChapters (the lessons-only skeleton ships with
// empty lessonCodes; the seed inserts lessons — and resolves quiz lesson_id —
// from this structure)
{
  const ch = seed.moduleChapters["fde_a2"][0].chapters[1];
  if (ch.title !== "Meeting Preparation, Notes and Action-First Follow-Up") throw new Error("unexpected chapter order in fde_a2");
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
