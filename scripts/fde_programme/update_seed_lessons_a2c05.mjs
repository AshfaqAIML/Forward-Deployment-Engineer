// update_seed_lessons_a2c05.mjs — add the 2026-programme lessons A2-C05-L01 (fdb-15),
// A2-C05-L02 (fdb-16) and A2-C05-L03 (fdb-17) to the backend seed payload, in the
// seed's own schema (plain-text content without glossary buttons; quiz in the seed's
// richer format). Follows update_seed_lessons_a2c04.mjs exactly. Chapter A2-C05 is
// the second chapter of module A2-M02 in Course A2 — the course record is already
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
  "fdb-15": [
    { simplerExample: "Reread the two surfaced rows as the whole argument for grids over prose: 'map the renewal-pack document fields' had been read two ways for two polite weeks — the vendor saw the bank's data team doing it, the bank saw the vendor — and every email survived both readings; the grid asked one question ('whose phone rings if this goes wrong?') and the row with no Accountable owner anywhere could not hide.",
      nextChallenge: "Next challenge: take any group you belong to — study team, project group, even household chores — and draw a three-row RACI for this week's tasks; find the row with no A or with two, and name the fix out loud to the group: 'this one is mine now' or 'this one needs an owner, who takes it?'" },
    { simplerExample: "Reread the disagreement as two questions, not one: Wei Chen's question is 'does this serve the portfolio?' and Imani's is 'does this serve the engagement?' — both correct, both owned. Naming the collision as a peer negotiation between owned consequences (visible to the sponsor who owns the budget) is what turns it from a volume contest into a decision with evidence.",
      nextChallenge: "Next challenge: write down the one question each person at your next group disagreement is actually optimising for — study speed, schedule fairness, quality bar — and see whether the disagreement survives being stated that way; most dissolve into a scheduling problem once the questions are named." },
    { simplerExample: "Reread the double-A row as the alibi machine it is: two Accountable owners means each can truthfully say they believed the other had it, which is exactly how the mapping row failed — the vendor-assumed-bank, bank-assumed-vendor loop was a double-A in prose form, two Consulted flags and no owner.",
      nextChallenge: "Next challenge: audit one recurring task in your life this week — a shared assignment, a household bill, a team report — and ask who the single Accountable owner is; if the honest answer is 'both of us' or 'not sure', the task already has zero owners and is waiting for a name." },
  ],
  "fdb-16": [
    { simplerExample: "Reread the room's reflex at the signature row: when the hard question broke, the three people physically together leaned towards each other and started a side conversation — the default hybrid failure firing in real time — and Rafael's one rehearsed sentence ('tiles first') put the question back on the grid, where Berlin's answer became the session's decisive contribution.",
      nextChallenge: "Next challenge: at your next meeting with any remote participants, count the speaking turns for one ten-minute stretch — room versus tiles — and if the room is winning, try the one move that rebalances: call on a remote voice by name first on the next two questions." },
    { simplerExample: "Reread the raw recording as a transferred cost: ninety minutes posted with no summary makes every member re-attend the meeting to find the five minutes that concern them, and the one who pays hardest is the member furthest from the meeting's time zone — which is why the squad's norm is minutes within the hour and the five-line summary at the top.",
      nextChallenge: "Next challenge: the next time you post or forward a long recording or article, write the two-line summary first — what it decides, who it affects — and notice how the replies arrive faster and better, because you carried the reading cost instead of transferring it." },
    { simplerExample: "Reread 'see the doc' as the test of a complete sentence: the working-norms thread worked because Alan's Thursday question ('what did the squad agree about meeting times?') was answered with one URL and one line — the five lines at the top were the agreement; the same decision in chat would have needed the scroll archaeology no one does.",
      nextChallenge: "Next challenge: start one shared doc for a decision your group keeps re-litigating, and enforce a single rule for a week — every decision gets a dated line in the doc; when someone asks 'what did we decide', the only permitted answer is the link." },
  ],
  "fdb-17": [
    { simplerExample: "Reread the inbox arithmetic as the tip of the fragmentation iceberg: twenty-seven visits at four minutes is nearly two hours, but the real cost is twenty-seven context switches — twenty-seven resets of the deep-work state the focus blocks exist to reach — which is why the admin rule is batching (three runs a day), not speed.",
      nextChallenge: "Next challenge: for one day, log every time you check messages (a tally mark is enough), then batch tomorrow into three deliberate runs at fixed times; compare the tallies and your ability to concentrate in the long gap between runs — the difference is the argument." },
    { simplerExample: "Reread the geometry as the burnout mechanism in slow motion: with no shared working hour, every live meeting costs somebody's evening, and the unmanaged default bills the same somebody every time — Wei Chen's 21:00, once by agreement, twice in a formation week, indefinitely unless the cost is capped, named, compensated and rotated.",
      nextChallenge: "Next challenge: look at your recurring commitments for the silent tax — the standing call that always lands at your dinner, the group that always meets at your bad hour — and apply the squad's fix once: name the cost out loud, propose the cap or rotation, and see what a named boundary changes." },
    { simplerExample: "Reread the four moves aimed at a time slot: the unburied no on the block, the structural reason (the readout depends on these hours), real alternatives (doc reply by noon, 14:30 live, the interrupt line), the open door — and notice what it never does: it never squeezes, never apologises, and never bends once, because the first 'just this once' teaches the calendar that green is negotiable.",
      nextChallenge: "Next challenge: write your own focus-block reply now, before you need it — one for the 'quick thirty minutes' and one for the all-hands invite — with the four moves filled in; the hallway is a bad place to improvise boundaries, same as it was for noes and escalations." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fdb-15", "fdb-16", "fdb-17"];
for (const id of IDS) {
  seed.lessons = seed.lessons.filter(x => x.code !== id);
  seed.quizzes = seed.quizzes.filter(x => x.code !== `quiz-${id}`);
}

// register the chapter in moduleChapters (the lessons-only skeleton ships with
// empty lessonCodes; the seed inserts lessons — and resolves quiz lesson_id —
// from this structure)
{
  const ch = seed.moduleChapters["fde_a2"][1].chapters[1];
  if (ch.title !== "Delivery Teams, Remote Collaboration and Time Management") throw new Error("unexpected chapter order in fde_a2");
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
