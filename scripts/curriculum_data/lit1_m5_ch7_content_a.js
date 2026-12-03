// Course 1 (lit1) — Module 5 Chapter 7 content, part A.
// Chapter: "Email and Online Communication" (Module 5 — Understanding the Internet).
// Chapter 7 of 8 — the writing half of the family's online voice.
// Arithmetic in scripts/lit1_m5_math_check.py (anatomy=4; checks=3).
// Source of truth: school_a_lit1_syllabus.js — Module 2, Lesson 12
// "Email and digital communication that gets read".

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Understanding the Internet",
    chapter: "Email and Online Communication",
    coverTitle: "Email and Online Communication",
    coverMeta: [
      "Module 5 — Understanding the Internet · Chapter 7 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 4's checklist and the shelf; Chapter 3's window",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 5, Chapter 7: Email and online communication · FDE Academy",
    intro: {
      para: "Three chapters taught the family to read the internet: the roads under it, the window onto it, the judgement inside it. This chapter turns the family around — from reader to writer — because email is where the household speaks, and most email, honestly written, is never read. Not because the postman fails: Chapter 1's roads carry it fine. Because the letter itself is hard to read — the envelope with no label ('hi', or worse, '(no subject)'), the body asking five things at once, the parcel attached that nobody agreed to receive. The craft of getting read is small, learnable, and rare enough to be a professional advantage from the first week.",
      para: "The chapter's design brief is one sentence, and it is worth memorising: a busy stranger, opening your email once, should be able to tell in five seconds who it is from, what it wants, and what to do next. Every rule in the chapter is that sentence wearing different clothes — the subject that says the job, the body that asks one thing, the greeting and sign-off that carry the manners, the attachment that was agreed before it was attached. The syllabus's own summary is the same craft: meaningful subjects, clear bodies, correct attachments — and the rules of tone, which are the difference between a letter that gets answered and a letter that gets archived.",
      para2: "Email is also where the road meets the letter, and the chapter keeps the module's honesty about it: every message rides Chapter 1's roads as packets, every inbox is a desk on the keeper, and every message that arrives wearing urgency is Chapter 4's checklist wearing an envelope. The receiving side of email — the unexpected parcel, the too-urgent notice — gets its discipline here in working clothes, with the full anatomy of the trick explicitly promised to the safety module. This chapter teaches the refusal; that one teaches the scammer's whole playbook.",
      para3: "Three lessons carry the chapter. Lesson 1 draws the anatomy: the subject line (the envelope's label), the To and Cc line (the corridor rule), the greeting, the one-job body, and the sign-off — each part given its rule, and the whole tested by the five-second stranger. Lesson 2 teaches the parcel discipline: what an attachment honestly is, the three checks before sending, the trust side of receiving, and the big-file question that points forward to Chapter 8's cloud. Lesson 3 walks the inbox in the wild: the desk and its routine, the messages that arrive uninvited, and the module's road ahead — the family's online voice nearly complete, with one skill left (the keeping and sharing) for the chapter that closes the module.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The anatomy's parts — subject, body, sign-off, attachment — and the inbox's furniture — threads, the junk folder, reply-all — are the daily vocabulary of the family's written voice; the safety module will assume them all.",
    workedIntro: "The worked examples run the craft until it is boring: one real email written deliberately, part by part; the attachment round trip, sent and verified; and the suspicious email refused with Chapter 4's checklist — the reading skills, met at the inbox door.",
  },

  objectives: [
    "Write a subject line that earns its opening — the job said in about six plain words, never 'hi', never '(no subject)' — and understand it as the envelope's label.",
    "Keep the one-job rule: one email asks one thing, so the reader can answer in one line — and split five wants into five emails.",
    "Apply the corridor rule to To and Cc: the one reader who must answer goes in To; only who must watch goes in Cc; reply-all is used almost never, on purpose.",
    "Greet by name and sign with your name and a way back — the letter's manners, carrying its tone.",
    "Attach by the three checks: named plainly, right format for the job, and agreed in the body first — a parcel nobody expects reads as a trick.",
    "Receive by the same discipline: open only what is named, right-sized, and expected; let the unexpected wait for the ten-minute question, and know the safety module carries the full anatomy.",
    "Keep an inbox as a desk: a five-minute routine, the junk folder used without fear, and the family's written voice — plain, polite, short — as its standing signature.",
  ],

  familiar: {
    paras: [
      "Every house knows the letter that gets read, because the town's postwoman knows the families' envelopes by heart. The doctor's letter arrives with the practice's name in the window, the matter said on the front ('appointment change — Thursday'), and inside: one page, one subject, one ask, signed by a hand with a telephone number under it. It gets read on the doorstep. The other kind arrives too: the envelope with no label, or a label shouting in capitals, stuffed with three different matters and a bundle of loose papers nobody mentioned — and that one sits on the hall table for a week, because nobody can tell, from the outside, whether opening it starts five minutes of work or an afternoon.",
      "The town's offices show the same law from the desk side. The clerk who answers letters all day answers the good ones first — not because she likes the writers, but because the good letters let her: the matter is in the first line, the ask is one thing, the papers are named and attached, and the reply is one sentence long. The letter asking five things across four pages, with the real question hiding in paragraph six, waits for the afternoon it deserves — and the writer learns, from the silence, that length is not thoroughness; it is a tax on the reader, paid in delay.",
      "And one likeness for the parcels that arrive unasked: the neighbour who leaves a parcel on your step with no note — kindly, probably — teaches the whole street a habit nobody wanted: parcels nobody was expecting get regarded before they get opened. That is not rudeness; it is the street's immune system, and it is exactly right. The discipline, on both sides of the door, is the same: send only parcels that are named, sized, and expected — and regard the rest.",
    ],
    transition: "We begin with the anatomy: the parts of the letter, each given its one job.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The anatomy of an email that gets read",
      paras: [
        "An email is a letter, and a letter has parts, and the parts have jobs. This lesson draws the whole anatomy once — the label, the corridor, the greeting, the body, the signature, the parcel — and gives each part its rule. The rules are small enough to learn in a sitting and rare enough in the wild to be remarkable; the family that runs them writes letters that get read on the doorstep, exactly like the doctor's.",
      ],
      concepts: [
        {
          term: "The subject line — the envelope's label",
          what: "The subject line is the one line the reader sees before deciding to open — the label on the envelope, written in the shop's window. Its rule: say the job, in about six plain words, specific enough that the reader knows the matter and the action ('Parents' evening: Thursday slot request'; 'Meter reading — flat 4, corrected'). Its two disqualifications, absolute: never 'hi', 'quick question', or '(no subject)' — labels that say nothing are the reason the hall-table letter waits a week.",
          why: "Because the reader's first decision is made on the label: open now, open later, or never. The inbox is a desk (Lesson 3), and the desk is triaged by subject — a specific label books its reading; a vague one competes with the weather for attention and usually loses. The label also earns its keep twice: months later, the family searching the sent folder finds the letter by its label ('Thursday slot request' is findable; 'hi' is every letter ever written). The subject is the cheapest line in the email and the one with the most jobs.",
          how: "Write the subject first — before the body, as a promise the body will keep — and test it against one question: 'does the label say the job?' The craft is nouns and the distinguishing word (Chapter 3's search craft, returned): 'Invoice 204 query', not 'a problem'; 'Saturday walk: meeting point', not 'Saturday'. Six words is a guide, not a law — the law is the job, said. And when the thread's subject stops matching the matter (a reply chain that drifted from 'roof repair' to 'garden party'), change the label — 'was: roof repair — now: garden party' — because the label is a promise to the next reader, not a fossil.",
          where: "Every email the family ever writes — the label is the letter's first and longest-serving sentence.",
          connects: "Chapter 3's search-word craft (nouns plus the distinguishing word) is the same skill aimed at labels; Lesson 3's inbox desk is where the label is triaged; and the family's own searching (the history habit's mail cousin) finds letters by label years later.",
        },
        {
          term: "The corridor rule — To, Cc, and the reply-all reflex",
          what: "The address line is a corridor, and the rule is corridor discipline: To carries the one reader (or the few) who must answer — the letter is theirs; Cc carries only who must watch — kept informed, not asked to act; reply-all is a reflex to be switched off, because copying every corridor member with 'thanks, got it' is noise delivered to desks that did not ask. The rule's heart: every extra reader is a desk the letter lands on, and desks are where letters wait.",
          why: "Because the corridor multiplies both cost and confusion. Cost: a letter to six people gets six kinds of waiting (who answers? everybody assumes somebody). Confusion: the reply-all storm — twenty desks replying 'me too' — is the office's most reliable time sink, and the beginner's most common accidental contribution. The corridor rule also protects the writer: a letter addressed honestly (one asker, named watchers) cannot be 'lost between departments', because the corridor said exactly who owned it.",
          how: "Three habits, all small. Fill To last, not first — after the body exists, so the corridor is chosen by the job, not by habit. Ask the Cc question aloud: 'must this person watch, or might they like to?' — might is not must, and Cc is for must. And the reply-all check: before the group reply, ask 'does my answer need the corridor, or the writer?' — ninety percent of answers need the writer; the corridor gets the decision, not the nod.",
          where: "Every letter; every group thread; every family loop that ever descended into 'please stop replying all'.",
          connects: "Chapter 8's sharing uses the same discipline one door over (share with exactly the right permission — the corridor rule, applied to documents); the syllabus's tone rules ride the corridor too (the manners are visible to every watcher).",
        },
        {
          term: "The one-job body — and the greet-and-sign that carry it",
          what: "The body's rule is the chapter's core: one email asks one thing. The letter opens by greeting the reader by name ('Dear Mrs Adeyemi'), states the job in the first two lines (context, then the ask), keeps every paragraph doing that job, and closes by signing with the writer's name and a way back ('K. Adeyemi, Tobi's dad, 07xx xxx xxxx'). Five wants is five emails — sent together, labelled honestly, each answerable in one line.",
          why: "Because the reader answers letters, and a letter with one job is answerable; a letter with five jobs is five decisions wearing one envelope, and decisions queue. The first-two-lines rule matters as much: the reader's attention is highest at the top, so the job goes there — the background can follow, but never before the ask (the beginner's classic is three paragraphs of weather before 'can we move the lesson?'). The greet-and-sign are not ceremony: they are the letter's manners and its return address — the tone rides them, and the way-back is how the answer finds the writer.",
          how: "The build order, taught once: label (the job, six words) — then the body's first two lines (greet, then the job: 'Dear Mrs Adeyemi — could we take the 4:30 parents'-evening slot?'), then the one paragraph of context the reader needs and not the paragraph they don't, then the sign-off with the way-back. Then the test, before sending: 'could a busy stranger, opening this once, tell in five seconds who it is from, what it wants, and what to do next?' — if any of the three answers is no, the letter is not finished. The split-the-wants move: listing five asks is not a failure; sending them in one letter is — five small letters, one label each, get five one-line answers by Friday.",
          where: "Every letter; and the family's other writing — messages, notes, later modules' reports — all inherit the shape.",
          connects: "Module 6's documents chapter is this discipline at file scale (one document, one job); the syllabus's tone rules live here; and the five-second stranger is the whole craft's test — Lesson 2 attaches the parcel, Lesson 3 faces the desk.",
        },
        {
          term: "The tone rules — plain, polite, short (and the angry-draft law)",
          what: "The syllabus's 'rules of tone', made concrete: plain words over impressive ones (the reader wants the matter, not the vocabulary); polite without decoration ('please' and 'thank you' carry more than adjectives); short without curtness (the job said, the manners kept, the door left open: 'if Thursday is full, any Friday slot also suits us'). And the law for the hard letters: the angry draft is written, saved, and waited on — an hour minimum — then read once more before sending, because the letter that leaves the house represents the family, and it cannot be called back.",
          why: "Because tone is the part of the letter that decides how the ask is received — the same request, plainly and politely made, gets answers the sarcastic version never does — and because email's weaknesses are tone's enemies: no face, no voice, no take-backs. The reader hears the letter in their own mood; the plainer and politer the words, the less room the mood has to darken them. The angry-draft law exists because the ten-minute rule (Chapter 4's) applies to the writer's own fingers: the letter written hot is the letter read cold — and it reads worse than it felt.",
          how: "Three moves. The plainness move: write the way the family talks at the table, minus the filler ('I'm writing to ask whether...' becomes 'could we...?'). The politeness move: greet by name, thank by name, and put the ask as a question, not a demand ('could we take the 4:30 slot?' lands better and costs the same ink). The hot-letter move: when the letter is angry, save it as a draft, set the hour, come back, read it once as the recipient would — and usually send the shorter, politer second draft. The letter that must be firm can still be calm: firm states the facts and the ask; only the costume shouts.",
          where: "Every letter, especially the hard ones — the school, the landlord, the company that got it wrong.",
          connects: "Chapter 4's ten-minute rule, aimed inward at the writer's own send button; the five-second stranger (the craft's test) includes tone — 'what to do next' reads calmer when the letter does; and the family's standing signature is the tone rules, kept.",
        },
      ],
      figure: {
        file: "lit1_m5_ch7_fig1_anatomy.png",
        caption: "Figure 5.13 — An email, drawn: the To and Cc corridor, the subject as the envelope's label, the greet-and-sign, the one-job body, and the attachment with its three-check label — every part with its rule, and the five-second stranger's test beneath.",
        reading: [
          "Reading the picture: one real-shaped letter, annotated part by part. The corridor (To: one named reader; Cc: nobody, unless they must watch) — the corridor rule drawn as it is lived. The subject in orange — the envelope's label ('Parents' evening: Thursday slot request') — the job, said in six words. The body: greet by name, the ask in the first two lines, one job, the sign-off with the way-back. The attachment strip: named, right format, expected — Lesson 2's three checks, printed on the parcel.",
          "Read the rules panel on the right as the chapter on one card: the subject (the label that earns the opening), the one-job body (five wants = five emails), the greet-and-sign (the manners and the way-back), the corridor rule (To answers, Cc watches, reply-all almost never), and the tone rule (plain, polite, short — and the angry draft waits an hour). The panel is the family's writing card; the figure is the letter that obeys it.",
          "Use the picture as the pre-send checklist: whatever the family is about to send, find it on the drawing — is the label a job? is the body one job? is the reader named and the way-back signed? is the parcel expected? The five-second stranger's test sits at the bottom, and it is the test the whole drawing was built to pass.",
        ],
      },
      exercise: {
        title: "Exercise — The anatomy, named and applied",
        task: "Part one: name the anatomy's parts, in order, with each one's rule in a line. Part two: this letter arrives — 'hi. also the roof thing, and can you send that file, and what time saturday, and about the money we said' — say what is wrong with it (the label, the jobs, the manners) and rewrite its subject line properly. Part three: recite the five-second stranger's test, and say which three questions it asks.",
        hint: "Label, corridor, greeting, one-job body, sign-off, parcel. The arrived letter: no label, five jobs, no greeting, no sign-off. The test: who is it from, what does it want, what to do next — knowable in five seconds.",
        solution: [
          "The anatomy, in order: the subject — the envelope's label; the job, said in about six plain words, never 'hi' or '(no subject)'. The corridor — To carries the reader who must answer; Cc only who must watch; reply-all almost never. The greeting — the reader, by name. The body — one job, the ask in the first two lines, context after. The sign-off — the writer's name and a way back. The parcel (the attachment) — named, right format, expected.",
          "The arrived letter, diagnosed: the label ('hi') says nothing — the hall-table letter, waiting a week by design; the body asks five things in one envelope (the roof, the file, Saturday, the money — five decisions wearing one label, so all five wait); the manners are missing (no greeting, no sign-off — the tone and the way-back both gone). The rewrite's subject line: 'Saturday walk time + roof quote + the file — four quick asks' — no: the honest fix is the split — four small letters ('Saturday walk: what time?'; 'Roof quote — could you send it?'), each labelled with its job, each answerable in one line. If one letter it must be, the label names the bundle and the first two lines list the four asks — but the split is the craft.",
          "The test, recited: could a busy stranger, opening this once, tell in five seconds who it is from (the sign-off, the corridor), what it wants (the label, the first two lines), and what to do next (the one job, the ask)? Three questions, five seconds — and a letter that passes gets read on the doorstep, like the doctor's.",
        ],
      },
    },
  ],

};
