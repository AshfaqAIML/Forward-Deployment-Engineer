// update_seed_lessons_c04.mjs — add the 2026-programme lessons A1-C04-L01 (fda-10),
// A1-C04-L02 (fda-11) and A1-C04-L03 (fda-12) to the backend seed payload, in the
// seed's own schema (plain-text content without glossary buttons; quiz in the
// seed's richer format). Follows update_seed_lessons_c03.mjs (the fda-7/8/9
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
  "fda-10": [
    { simplerExample: "Reread the power-station sentence: the foundation layer sells intelligence itself — a model trained once at enormous cost, then sold by the token through an inference API, like electricity by the kilowatt-hour.",
      nextChallenge: "Next challenge: from the provider list in topic one, say which companies serve proprietary APIs and which publish open weights — and what each one's flagship family is called today." },
    { simplerExample: "Reread the pricing-page table: 30,000 requests became 60M input + 15M output tokens, priced separately at each provider — $405.00 versus $180.00 for identical work.",
      nextChallenge: "Next challenge: recompute the same workload with output tokens doubled to 1,000 per request, and say which provider's bill grows faster and why." },
    { simplerExample: "Reread the open-weight paragraph: control means self-hosting, data residency and version pinning; responsibility means GPUs, scaling and upgrades become the customer's workload — the cost moves from invoice to operations.",
      nextChallenge: "Next challenge: name the three facts about an API every FDE quotes from memory — the unit of metering, the pricing split, and the two limits that break deployments after the demo." },
  ],
  "fda-11": [
    { simplerExample: "Reread the one-sentence rule: the platform sells machinery to teams who build; the SaaS product sells finished outcomes — drafted emails, resolved tickets — to businesses who would rather buy the answer.",
      nextChallenge: "Next challenge: from the platforms paragraph, name the three capabilities the syllabus lists — and say which one grounds answers in the customer's own documents." },
    { simplerExample: "Reread the copilot-pattern paragraph: the assistant is embedded beside the human inside the tool they already use — Microsoft 365 Copilot and Google Workspace's Gemini are the canonical pair, and that is why enterprise AI often arrives through software already on the invoice.",
      nextChallenge: "Next challenge: from the product-page table, say who signs, who types and who configures — and which of the three roles is the FDE-shaped job." },
    { simplerExample: "Reread the vertical-AI paragraph: Harvey in legal and Abridge in clinical documentation win by workflow depth and systems of record, not by the model — the wrapper metaphor is exactly backwards.",
      nextChallenge: "Next challenge: take any AI product page you can find and mark the four annotations — target buyer, user, deployment needs, layer — in under five minutes." },
  ],
  "fda-12": [
    { simplerExample: "Reread the comparison table's last row: neither offer is better — the big-four offer buys organisational cover and capacity, the embedded service buys velocity and residue; the choice is fit, not quality.",
      nextChallenge: "Next challenge: from the statement-of-work paragraph, list what the document fixes — and name the clause that decides whether day two is survivable." },
    { simplerExample: "Reread the system-integrator paragraph: the reseller ecosystem is why one invoice often carries three layers' line items — licence, metered usage, integration services — from companies the customer has never heard of.",
      nextChallenge: "Next challenge: from the in-house paragraph, name the three questions that tip the build-or-buy decision — recurring volume, urgency, and what is strategic to keep." },
    { simplerExample: "Reread the exercise solution's hiring marks: heaviest at SaaS deployment teams and large-consultancy AI practices, deepest-role at boutiques and model providers' forward-deployed teams, lightest at GPU clouds and managed operations.",
      nextChallenge: "Next challenge: close the chapter — 'The Adoption Curve: Awareness, Pilot, Proof and Production Scale' (A1-C05-L01): watch each layer's buyers move along the curve, and see where they stall." },
  ],
};

const seed = JSON.parse(fs.readFileSync(SEED, "utf8"));

const IDS = ["fda-10", "fda-11", "fda-12"];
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
