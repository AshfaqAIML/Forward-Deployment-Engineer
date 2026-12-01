// Course 1 (lit1) — Chapter 2 content, part C: visual learning, practical
// application, common mistakes, guided practice, independent exercises,
// revision summary, engineering connection.

module.exports = {

  visual: {
    intro: "This chapter uses two pictures. The first carries the chapter's arithmetic — the writing race — and the second carries its main idea, the partnership. Read both slowly; every label is explained below. The partnership picture in particular is worth remembering verbatim: it is the frame this whole course uses whenever a new tool appears.",
    figures: [
      { number: "Figure 2.1", ref: "Lesson 1", note: "The writing race: the same 900-word essay takes about 45 minutes by hand (about 20 words per minute) and about 22.5 minutes typed (about 40 words per minute). The arrow marks the 22.5 minutes saved — time returned, not skill added." },
      { number: "Figure 2.2", ref: "Lesson 2", note: "The partnership: computers' strengths (speed, exact memory, endless repetition, precision) beside people's strengths (choosing goals, judgement, meaning, care), joined in one sentence — people decide what and why, computers handle how fast and how many." },
    ],
    tables: [
      "One table supports this chapter: the benefits-and-costs worksheet in Guided practice. Its columns are deliberately the chapter's two sides — what the machine gives and what it takes — so that filling it in is the decision-making skill itself, practised on paper.",
    ],
  },

  practical: [
    "Deciding before buying: the four reasons are a checklist. If a new device cannot serve at least one of them better than your current tool, the kitchen test says keep your money.",
    "Choosing what to learn next: learning time is a real cost, so spend it where your own life has the biggest gap. If you write often, typing practice pays like nothing else — this chapter showed the saving is measurable.",
    "Protecting your attention: knowing that notifications are designed to pull you lets you decide, not react. Silence them for a work period and keep the machine as the servant of your purpose.",
    "Talking to older relatives: the grandmother example is a template. Name the need (usually connection), budget the learning time as real family time, and the decision makes itself.",
    "Reading the news about AI and automation with calm: every such story is a partnership story — which half of a job is being handed over? You now have the words to ask that question, and the question is the whole analysis.",
  ],

  mistakes: [
    { mistake: "Believing the computer understands you.", why: "Machines respond so smoothly that beginners credit them with understanding. But Chapter 1's clerk is literal: it follows instructions; it does not grasp meaning. The suggestion machine offers a word because of a pattern, not because it knows what you meant.", fix: "Treat every smart-seeming output as a fast, literal answer you must judge. Ask of each suggestion: does this fit what I mean? That question is the human half of the partnership, and it is never optional." },
    { mistake: "Judging a computer by speed alone.", why: "Speed is the loudest promise, so beginners buy the fastest and expect happiness. But speed without memory, safety, or a clear purpose is just faster confusion.", fix: "Use the four reasons as a checklist, not a single number. Ask what the machine is fast at, and whether that work is what you actually need done." },
    { mistake: "Handing everything over and letting skills fade.", why: "The machine's convenience makes delegation automatic, and each small surrender feels free. Dependence grows one comfortable step at a time until the human half is out of practice.", fix: "Keep the could-I-still-do-it-slowly test alive for the important things: estimate before the till confirms, read a map occasionally, draft a sentence alone before asking for suggestions. The partnership stays healthy only if you keep your half strong." },
    { mistake: "Believing free things online are free.", why: "Many services charge no money and still make a living — from attention, or from information about their users. Beginners who never ask how a service earns often pay without knowing it.", fix: "Ask one quiet question about every free service: if I am not paying money, what am I paying? Sometimes the answer is fine; sometimes it should change your choice. Asking is the skill." },
    { mistake: "Ignoring backups until the day they are needed.", why: "Storage feels permanent until it fails, and failure always arrives unscheduled. The day a phone is lost is the wrong day to learn the lesson.", fix: "Make one backup this week — a second copy of your most precious files somewhere else — and put a monthly reminder beside it. Chapter 1 taught that drives are hardware; hardware can break. The backup habit is simply believing your own chapter." },
  ],

  guided: [
    {
      title: "Activity 1 — The benefit-and-cost worksheet (15 minutes)",
      text: "Fill in the worksheet below for the computer or phone you use most. Row one is completed as a pattern; complete the rest with your own honest entries. Two columns, the chapter's two sides.",
      tableNote: "Table 1 — Benefits and costs of my machine",
      headers: ["What it gives me (which reason?)", "What it costs me"],
      widths: [58, 42],
      rows: [
        ["Video calls with my sister abroad (connection)", "About 15 minutes of scrolling I did not plan"],
        ["My photos from five years, findable in seconds (memory)", "The monthly internet plan"],
        ["(your own entry)", "(your own entry)"],
        ["(your own entry)", "(your own entry)"],
      ],
      tableAfter: "When your worksheet is full, read it as one sentence: this machine gives me these things and takes those. If the giving column is stronger, keep the machine happily. If not, you have found your next improvement project.",
    },
    {
      title: "Activity 2 — The notification diary (one day)",
      text: "For one day, each time a notification pulls you into your device, put a small mark on paper. At day's end, count the marks and note how many pulled you toward something you actually valued. This is attention — the chapter's sneakiest cost — measured honestly. No guilt is involved; measurement is the whole activity.",
    },
    {
      title: "Activity 3 — Teach the partnership to someone (10 minutes)",
      text: "Explain Figure 2.2 to a family member in your own words: what machines do best, what people do best, and why both halves matter. Teaching is the strongest test of understanding — if you can carry the idea across the kitchen table without the picture, the idea is yours.",
    },
  ],

  exercises: {
    intro: "Try every exercise before looking at any answer — the attempt is where the learning happens. The nine questions below cover all three lessons. Answers are collected in the Answer Key section at the very end of this chapter, kept separate so your eyes cannot accidentally read them first.",
    beginner: [
      { q: "B1. Name the four big reasons people use computers.", hint: "Lesson 1 lists them; the first letters spell a friendly pattern: S-M-T-C (speed, memory, tirelessness, connection)." },
      { q: "B2. A friend types about 30 words per minute. Roughly how long will a 600-word letter take them?", hint: "Time = work divided by speed: 600 divided by 30." },
      { q: "B3. Which is a machine strength and which is a human strength: remembering a photo exactly; choosing a birthday gift?", hint: "Lesson 2's two cards are your sorting guide." },
    ],
    intermediate: [
      { q: "I1. A colleague says: the computer made a mistake — it added my column wrong! Using the idea of the literal clerk, give two different explanations of what most likely happened.", hint: "The machine adds exactly. So where could the wrong total truly come from? Think about what was typed, and about the instructions it was given." },
      { q: "I2. Name two everyday tasks where you would deliberately keep a human in charge, and say why the machine's strengths do not help there.", hint: "Tasks needing judgement, meaning, or care — the right-hand card of Figure 2.2." },
      { q: "I3. What are the four real costs of computer use named in this chapter? Give a one-line example of each from your own life.", hint: "Money, learning time, attention, and one more that arrives monthly for services." },
    ],
    challenging: [
      { q: "C1. A school principal wants to replace a school librarian with a search system, saying: the machine finds any book faster. Using the partnership, write the strongest argument for keeping the librarian — and one honest job the machine should still take over.", hint: "Ask what a librarian does that finding is only a small part of. Then ask which parts of the library's work are pure speed, memory, and repetition." },
      { q: "C2. Your uncle, 61, refuses all computers, saying they make people stupid. Using the chapter's ideas, write three sentences to him: one thing he is right about, one thing the machine genuinely offers his life, and one condition that makes the offer worth accepting.", hint: "Dependence gives him his rightness; connection (and what it would mean at 61) gives the offer; the condition rhymes with budgeted learning time and the partnership staying intact." },
      { q: "C3. A message arrives saying you have won a prize — click within 24 hours or lose it. Name the safety ideas this chapter gives you, and explain the trick in partnership terms: which half of your thinking is the message attacking?", hint: "The rush is the warning (careful clicking). The trick works by offering to do your judgement for you — it wants you to skip the human half." },
    ],
  },

  revision: [
    "Four big reasons people use computers: speed, memory, tirelessness, connection. Every computer use you will ever see belongs to at least one of them.",
    "Speed is measurable, not magical: at 20 words per minute by hand a 900-word essay takes 45 minutes; typed at 40 words per minute it takes 22.5. The machine returns time — it does not add skill.",
    "The machine's strengths all come from one source: the fast, literal clerk — billions of exact steps per second, seen from four angles.",
    "The partnership: people decide what and why; machines handle how fast and how many. Neither half is optional, and the human half is yours.",
    "The real costs are money, learning time, attention, and dependence. Reading both columns — earnings and costs — is the grown-up way to decide.",
    "Five safety habits: strong passwords, careful clicking (the rush is the warning), backups, updates, and asking for help early.",
    "Before moving on, test yourself without notes: name the four reasons, explain the partnership in one sentence, and list the costs. If any of the three is shaky, re-read that lesson tonight.",
  ],

  engineering: [
    "Programming: every program is a partnership document. The coder supplies the what and why (which problem, which users, which behaviour); the machine supplies the how-fast and how-many. When you write your first programs in later schools, you will feel this split directly: your ideas, its speed.",
    "Data work: an analyst never trusts output just because it arrived instantly. The numbers in this chapter's worked examples were checked two ways before being believed — that habit, verification, is the core discipline of everyone who works with data in this academy.",
    "Artificial intelligence: an AI tool is still the literal clerk, now following instructions so long and layered that its outputs can surprise even its makers. The partnership question never goes away: which half of this task belongs to a human? Asking it well is most of the ethics and most of the engineering of AI.",
    "FDE work (Forward Deployed Engineering): our engineers install and adapt software at customer sites, and the first conversation is always this chapter: what does the customer actually need (purpose), what can the machine genuinely take over (strengths), what will it cost them (honest price). The four reasons and the partnership are the vocabulary of that first meeting.",
    "Your next step in this course: Chapter 3 opens the machine's inner story — how a computer actually works, from switches to instructions. Everything you learned here (the clerk, the four stages, the partnership) is waiting there to be deepened.",
  ],
};
