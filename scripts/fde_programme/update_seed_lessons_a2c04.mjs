// update_seed_lessons_a2c04.mjs — add the 2026-programme lessons A2-C04-L01 (fdb-12),
// A2-C04-L02 (fdb-13) and A2-C04-L03 (fdb-14) to the backend seed payload, in the
// seed's own schema (plain-text content without glossary buttons; quiz in the seed's
// richer format). Follows update_seed_lessons_a2c03.mjs exactly. Chapter A2-C04 is
// the first chapter of module A2-M02 in Course A2 — the course record is already
// in_progress, so only the chapter's lessonCodes entry is filled.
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
  "fdb-12": [
    { simplerExample: "Reread the ladder's currencies as the pilot lived them: reliability moved the vendor's account manager to trusted supplier — pleasant, responsive, never once said no — and there he plateaued; what moved Imani to the partner rung was demonstrated candour — the nine-thousand-pack line, delivered first, with evidence, at the exact moment the analysts could have punished it.",
      nextChallenge: "Next challenge: name your current rung on each relationship you care about — study peer, instructor, teammate, manager — and one observed behaviour that put you there; then pick the cheapest currency for the next rung (kept small promises beat grand gestures every time) and spend it deliberately this week." },
    { simplerExample: "Reread how the homework was sized, not just done: five minutes of review for a routine touch, an evening's unrequested page for the CFO's preview — preparedness is proportional to stakes, and the form the homework took (the refreshed scorecard) was chosen because it answered the question the room was about to discover, not the one it had asked.",
      nextChallenge: "Next challenge: for your next meeting of any kind, write the one question the room has not yet discovered it should ask — then bring the one-page answer; if the meeting ends without the question being asked, you have still learned its decision shape better than the minutes did." },
    { simplerExample: "Reread the promise ledger in action: forty updates of dated asks and dated answers meant that when week 10's slip arrived, 'slip' cost one morning of schedule and nothing else — because the room's model of the bringer said 'when she says Thursday, she means Thursday', and models like that are built from micro-commitments, one at a time.",
      nextChallenge: "Next challenge: for one week, log every micro-commitment you speak out loud — 'I'll send it this afternoon', 'by Friday' — and mark each kept, broken forward, or dissolved silently; the count of dissolved ones is the exact rate at which the people around you are learning to pad your estimates." },
  ],
  "fdb-13": [
    { simplerExample: "Reread the three prices of the CR-122 estimate: the vendor's desk said three working days (their best case), the median of real experience said four, and the conservative case — priced with the known queues — said five; Imani's Thursday update planned against five, said so, and the quote landed Friday, on the cushioned side of the stated basis, which is the only side anyone remembers.",
      nextChallenge: "Next challenge: take the next three estimates you give anyone — a task, a reply, a study session — and quote the conservative case out loud, with its basis ('vendor queue plus one day of margin'); notice how it feels to under-promise on purpose, and whether the upside, when it lands, feels like a gift or a loss." },
    { simplerExample: "Reread the Monday timeline as an exercise in what delay would have cost: at 09:15 the slip cost only schedule; by Thursday it would have cost the bank's planning built on silence, the FDE's credibility ('what else is she sitting on'), and the recovery options themselves — CR-123 filed on day one is a decision, filed on day eight it is an emergency with a shrinking calendar.",
      nextChallenge: "Next challenge: recall the last piece of bad news you sat on — a late task, a broken commitment, a failing number — and write down what each day of delay added to its price; then set the rule for the next one: the message goes out the day the news is found, before the story finishes writing itself." },
    { simplerExample: "Reread the reset's trick on the room: a naked slip asks 'who is to blame and what do we do', but the five-part anatomy — situation, blast radius, blameless cause, two costed options with the recommendation first, dated ask — asks only 'which option', and a room answering the second question has already stopped asking the first.",
      nextChallenge: "Next challenge: watch one real meeting this week for the question the room is actually asking — blame or choice — and notice how the form of the information brought to the table set that question before the discussion began; then design the next thing you bring as a decision offered, not a status reported." },
  ],
  "fdb-14": [
    { simplerExample: "Reread the no that kept the relationship: the request (run our renewal packs before the readout) was impossible, but the need (his desk wants the automation story too) was entirely servable — so the answer led with the unburied no, gave the structural reason, and spent its real energy on three genuine alternatives, ending with 'worth doing properly, and this is the route that makes it reviewable'.",
      nextChallenge: "Next challenge: identify the last request you answered with a bare yes or a bare no — and rewrite it now in the four-move pattern, giving the need behind the request one real alternative you would be glad to receive; notice what the rewrite does to the relationship's temperature." },
    { simplerExample: "Reread the redirect as the honest middle path: the coffee machine wanted a decision the coffee machine cannot make, so the request moved to change control — CR-124, scoped, priced, owned by the desk head who owns the budget — and by Friday the free favour had become a paid change order, with nobody having said anything harder than 'worth doing properly'.",
      nextChallenge: "Next challenge: find one scope-creep invitation in your current week — the 'quick favour' that crosses a boundary — and write the single redirect sentence that moves it to the route that makes it reviewable; say it out loud once before the situation arrives, because the hallway is a bad place to improvise." },
    { simplerExample: "Reread what the tried-paragraph bought: two chases dated, both organisations' replies attached, the misrouting visible as a structure that failed two teams at once — the duty manager granted the scoped approval without asking anyone a single question, and ended by thanking the escalation, because due diligence reads differently from impatience even when it requests the same thing.",
      nextChallenge: "Next challenge: draft your standing escalation skeleton now — situation, consequence, tried, options with recommendation, pre-brief line — with the blanks unfilled; the next blocked thing will arrive without notice, and the anatomy works best when it is already on your disk." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fdb-12", "fdb-13", "fdb-14"];
for (const id of IDS) {
  seed.lessons = seed.lessons.filter(x => x.code !== id);
  seed.quizzes = seed.quizzes.filter(x => x.code !== `quiz-${id}`);
}

// register the chapter in moduleChapters (the lessons-only skeleton ships with
// empty lessonCodes; the seed inserts lessons — and resolves quiz lesson_id —
// from this structure)
{
  const ch = seed.moduleChapters["fde_a2"][1].chapters[0];
  if (ch.title !== "The Consulting Mindset: Expectations, Trust and Difficult Conversations") throw new Error("unexpected chapter order in fde_a2");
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
