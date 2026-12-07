// Course 1 (lit1) — Module 2 Chapter 2 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures anchor this chapter. The first shows the CPU physically at home — on the motherboard, in its socket, under its cooler, between its helpers — and it is the mental map to which every hardware conversation returns. The second is the in-tray picture of cores: the one image that prevents the most expensive misunderstanding in computer shopping.",
    figures: [
      { number: "Figure 2.3", ref: "Lesson 1", note: "The CPU at home: on the motherboard (the foundation board), in its socket (its permanent seat), with memory (the desk) close by and the drive (the cabinet) farther off — the cooler as the hat above the worker." },
      { number: "Figure 2.4", ref: "Lesson 3", note: "Cores: one worker with one in-tray (tasks one by one) versus four workers sharing one in-tray (tasks four at a time) — and the lesson line: a single big task still waits for one worker; many small tasks spread across all of them." },
    ],
    tables: [
      "One table supports this chapter: the specification-translation worksheet in Guided practice, where you turn a real shop page's processor line (and its helpers) into honest plain-English sentences. The table's columns are the chapter's three numbers plus the helpers — filling it once teaches more than reading ten reviews.",
    ],
  },

  practical: [
    "Reading advertisements: you can now translate the shouted number — 2.5 GHz means two and a half billion beats per second, a rhythm fact — and you know the three blind spots it hides: work per beat (generation), workers (cores), and the helpers. Adverts inform you; they no longer steer you.",
    "Buying decisions: the work question comes first. A life of one steady program wants rhythm and generation; a life of twenty things at once wants workers; every life wants the current generation and honest helpers. You can hold that frame calmly in any shop, for any budget.",
    "Helping relatives choose: the three-person matching exercise is a template you will use for real — sort the person's life (one-thing, many-things, or steady), then let the matching number decide, then check generation. Teaching it once makes you the household's trusted buyer.",
    "Understanding your own machine: open your device's settings and find its processor line. Translate it fully — workers, rhythm, generation if stated — and then watch the fan behaviour under load: the sprint you learned about (boost), made audible.",
    "Reading technology news: stories about new processor generations, core counts, and speeds are now plain sentences about workers, rhythms, and beats. You have joined the small group of readers who understand what the numbers in the headline actually claim — and what they carefully do not.",
  ],

  mistakes: [
    { mistake: "Treating GHz as a single score for the whole machine.", why: "One loud number on every box trains buyers to rank by it — and the number measures only the rhythm, while experience is decided by work-per-beat, workers, and the helpers. The costly form: refusing a better new machine because an old one shows a bigger number.", fix: "Say the chapter's sentence before every comparison: GHz compares rhythms; it does not compare machines. Then ask the three questions — what generation (what is a beat worth), how many workers, and can the desk and cabinet keep up. Same-generation comparisons only; cross-generation needs measured tests, not label arithmetic." },
    { mistake: "Buying cores you cannot use.", why: "More workers looks like more of a good thing, so buyers pay for eight or sixteen workers and then run one program at a time. The extra workers idle — money spent on capacity that never meets a task.", fix: "Match workers to the life, using the in-tray picture: many-things-at-once lives want workers; one-heavy-thing lives want per-beat strength; steady light lives want simply a current-generation machine. Ask of your own screen time: how many programs genuinely run at once? The honest answer sets the budget." },
    { mistake: "Expecting more cores to make one task faster.", why: "The word processor speed suggests everything about the part speeds up. But a single task is a single sheet in the tray — one worker takes it, and the rest wait. The disappointment then wrongly blames the machine or the shop.", fix: "Carry the two-sided sentence: workers scale the many, rhythm scales the one. Before paying for speed on a specific heavy task — video export, a huge file, a demanding game — ask whether that task can even use the workers, and let rhythm and generation answer." },
    { mistake: "Believing boost speeds are the machine's speed.", why: "Boxes lead with the biggest number, and boost is always bigger — so beginners take the sprint as the promise. The sprint is real but borrowed: it lasts only while the chip is cool, then the rhythm settles.", fix: "Read specification lines as pace then sprint: the first number is the sustainable all-day rhythm (the promise), the second the burst (the bonus). If a sheet shows only the boost figure, treat the machine as unknown until you find its base rhythm." },
    { mistake: "Ignoring the cooler and then wondering about slowness and noise.", why: "The cooler is invisible in specification lists, so beginners forget it exists — until a machine throttles in summer, or a laptop's fan roars under light work, and both seem like faults in the processor.", fix: "Remember the mechanism: heat is the budget, the cooler is the bank, and the rhythm spends. Keep vents clear, let the fan rise under load without alarm, and treat persistent roaring under light work as a cooling problem (dust, a blocked vent, a hot room) — not a reason to buy a new chip." },
  ],

  guided: [
    {
      title: "Activity 1 — The specification-translation worksheet (15 minutes)",
      text: "Find one real shop page or specification sheet for any computer or phone (an online store, a retailer's printed sheet, or your own machine's settings page). Copy its processor line and helper lines into the table, then complete the translation column in your own words. Row one is a completed pattern.",
      tableNote: "Table 1 — Translating a real specification",
      headers: ["Line on the sheet", "The part", "My honest translation"],
      widths: [30, 20, 50],
      rows: [
        ["8 cores, 2.4 GHz (boost 4.6 GHz)", "The CPU", "Eight workers; all-day rhythm 2.4 billion beats per second; bursts to 4.6 billion when cool."],
        ["(your sheet's rhythm and workers line)", "(fill in)", "(fill in)"],
        ["(your sheet's memory line)", "(fill in)", "(fill in)"],
        ["(your sheet's storage line)", "(fill in)", "(fill in)"],
        ["(your sheet's screen or ports line)", "(fill in)", "(fill in)"],
      ],
      tableAfter: "When your table is full, read the translation column aloud as one paragraph: that is the machine, honestly said. Then the buying question: whose work does this paragraph serve? If you cannot answer, the sheet has done its job of informing you — and your answer decides whether it deserves your money.",
    },
    {
      title: "Activity 2 — Hear the sprint (5 minutes)",
      text: "On a laptop or desktop, open something genuinely heavy — a video call, a big file, a game — and listen to the fan rise over the first minute. What you hear is the boost mechanism from Lesson 2: heavy work arrives, the cooler has headroom, the rhythm sprints, heat builds, the fan answers. When the work ends, listen for the quiet: the rhythm settling back. This activity costs nothing and permanently attaches sound to mechanism.",
    },
    {
      title: "Activity 3 — The in-tray on your own screen (10 minutes)",
      text: "Count your open programs and browser tabs right now — the real number, not the tidy one. That count is your in-tray. Say aloud which of the chapter's machines serves it: one strong worker, four workers, or a whole team. Then close what you are not truly using and notice any difference in calm — the free upgrade the manager (the operating system) performs when the tray shortens. Your typical tab-count, honestly known, is worth more to your next purchase than any number on a box.",
    },
  ],
};
