// update_seed_lessons_a2c06.mjs — add the 2026-programme lessons A2-C06-L01 (fdb-18),
// A2-C06-L02 (fdb-19) and A2-C06-L03 (fdb-20) to the backend seed payload, in the
// seed's own schema (plain-text content without glossary buttons; quiz in the seed's
// richer format). Follows update_seed_lessons_a2c05.mjs exactly. Chapter A2-C06 is
// the third and final chapter of module A2-M02 in Course A2 — completing it closes
// module A2-M02, Course A2 (20 of 20) and School A (45 of 45).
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
  "fdb-18": [
    { simplerExample: "Reread the two versions of the same message: 'you're always late, and it's disrespectful' is unfalsifiable (one exception wins the argument) and invisible on any recording (respect is an interpretation); 'Monday, Tuesday and today, you joined at 08:09, 08:11 and 08:08' is locatable and deniable by nobody — which is why the exchange ended in a schedule fix instead of a defence.",
      nextChallenge: "Next challenge: catch one verdict sentence this week — your own or one you hear — and rebuild it as SBI on paper: a dated situation, what a camera would have shown, who paid what cost. Notice how the rebuilt version gives the receiver something to do instead of something to deny." },
    { simplerExample: "Reread Imani's clarifying question as the hinge of the whole reception: 'which two numbers does the CFO's office need on page one?' — it interrogates the fix, not the claim, and converts the feedback into design input for page one; the notes bought the alarm system two seconds, the thanks closed the loop, and the restructured draft made the reception real.",
      nextChallenge: "Next challenge: the next time you receive feedback, run the four moves in order — write it down, ask one question aimed at using it, thank the giver in one line, and ship the visible act within a day — then notice which move you skipped first, because that one is your defensiveness signature." },
    { simplerExample: "Reread the rubric as the debrief's agenda rather than a grade: the rows that scored 0 are the entire debrief and the rows that scored 2 are skipped, which keeps the observer reporting structure instead of impressions — 'the impact row scored 0 because no cost was stated' is debriefable, 'it felt harsh' is not.",
      nextChallenge: "Next challenge: lend your eyes once — ask a friend to give you feedback on something real while you simply watch, and score the exchange silently against the five rows (situation, behaviour, impact, request, reception); you will learn more from the outside chair than either participant does." },
  ],
  "fdb-19": [
    { simplerExample: "Reread the direction of the request as the grey: it was the customer asking, about the customer's own people, for a purpose nobody doubted — and still the MSA's data schedule excluded it, because the analysts' privacy interest is not the CFO's office's to waive; the fix was never 'no', it was the decile view that answered the same question with no names attached.",
      nextChallenge: "Next challenge: take any project you touch — study group, coursework, a job — and sort its data into the four classes (personal data, business data, engagement artefacts, credentials), then write one line for each: what may leave, to whom, under what instrument; the grey case meets a prepared mind." },
    { simplerExample: "Reread the candour line as an ethics test rather than a tactic: 'below about nine thousand packs a month the manual process is cheaper' is unwelcome to the vendor and inconvenient for the pilot's own story — but the steering group's scale-hold-walk decision is built on it, and one softened number would discount every number the engineer reports again; the same readout states the accuracy win as the median of thirty packs, honestly scoped.",
      nextChallenge: "Next challenge: apply the reader's test to your next write-up — would the number's most affected reader call it complete? Check your latest report, CV line or project description for one number that flatters by omission, and scope it honestly." },
    { simplerExample: "Reread the Miami invitation as geometry rather than character: the benefit (flights-included summit) lands exactly on the judgement Alan owes the bank the week of the scale decision — the minutes test ('read aloud at the next steering group, is everyone comfortable?') catches it every time; the position kept the legitimate intent and declined the setting — the roadmap call, in daylight, with Marco present.",
      nextChallenge: "Next challenge: run the minutes test on one arrangement in your own week — a freebie, a discount, a favour from someone whose judgement you affect — and if it fails, keep the conversation and decline the setting; the sentence 'the rule is the policy, the intent is the call' writes itself." },
  ],
  "fdb-20": [
    { simplerExample: "Reread the wiki plan as the difference between an estate and a working set: four thousand mostly-stale pages cannot be read, only worked, and the five documents that mattered (runbook, README, two decision records, the naming index) plus a dozen people carried more usable stack knowledge than a month of reading would have — Sofia's day-one pipeline run was worth more than orientation decks twice over.",
      nextChallenge: "Next challenge: pick a domain you are joining new — a course, a codebase, a job — and write your working set: the five documents you will read first and the people who own them; then test it by trying to do one real thing in week one, however small." },
    { simplerExample: "Reread ownership as a declared row rather than a feeling: 'Sofia owns the nightly export check from Monday; Peter remains consulted' is what turns an intention into something others can plan around — undeclared ownership is indistinguishable from helping, and the 02:00 message still routes to your predecessor.",
      nextChallenge: "Next challenge: write the declaration for one thing you already hold — a chore, a group task, a study thread — in the team's channel or the family's chat: who owns it, from when, who remains consulted; watch how differently people plan around a named row." },
    { simplerExample: "Reread the three mentors as three currencies: Marco reviews the work because he manages it, Imani reviews the judgement because that is what seniority is for ('bring me the question you couldn't ask in the meeting'), and Peter holds the craft knowledge no document carries — the 02:00 temperament — paid for in presence at the bad hours.",
      nextChallenge: "Next challenge: make one specific mentor ask this week — not 'any advice?' but one question, one person, fifteen minutes ('how do you open your readout?'), and close the loop afterwards with what you did; the return mentors actually want is the reported result." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fdb-18", "fdb-19", "fdb-20"];
for (const id of IDS) {
  seed.lessons = seed.lessons.filter(x => x.code !== id);
  seed.quizzes = seed.quizzes.filter(x => x.code !== `quiz-${id}`);
}

// register the chapter in moduleChapters (the lessons-only skeleton ships with
// empty lessonCodes; the seed inserts lessons — and resolves quiz lesson_id —
// from this structure)
{
  const ch = seed.moduleChapters["fde_a2"][1].chapters[2];
  if (ch.title !== "Feedback, Ethics and Your First 90 Days") throw new Error("unexpected chapter order in fde_a2");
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
